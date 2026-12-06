import { expect, it } from "vitest";
import { z } from "zod";
import { FiscalDecimal } from "@/domain/money";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { calculateGrossFromNet } from "@/domain/payroll/calculate-gross";
import { payrollCoverage, selectPayrollRules } from "@/domain/payroll/coverage";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";
import { additionalPayrollRules } from "@/domain/regulations/payroll-additional-rules";
import {
  contributionBasisRules, contributionCaps, contributionRates, isrMethodRules, isrScales,
  type Period,
} from "@/domain/regulations/payroll-rules";
import { payrollSources } from "@/domain/regulations/payroll-sources";

const dateSchema = z.iso.date();
const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true,
  estimateMode: "standard", sectorMinimumMonthly: null,
} satisfies DirectPayrollInput["context"];

function includesDate(period: Period, date: string) {
  return period.from <= date && (period.untilExclusive === null || date < period.untilExclusive);
}

function expectOrderedPeriods(periods: readonly Period[]) {
  for (const [index, { from, untilExclusive }] of periods.entries()) {
    expect(dateSchema.safeParse(from).success).toBe(true);
    const next = periods.at(index + 1);
    if (untilExclusive !== null) {
      expect(dateSchema.safeParse(untilExclusive).success).toBe(true);
      expect(from < untilExclusive).toBe(true);
    }
    if (next) expect(untilExclusive).toBe(next.from);
  }
}

it("links every rule to uniquely identified official sources with reviewed metadata", () => {
  const rules = [
    ...contributionBasisRules, ...isrMethodRules, ...contributionCaps, ...isrScales, ...Object.values(contributionRates),
    ...Object.values(additionalPayrollRules).map(({ ruleId: id, sourceIds }) => ({ id, sourceIds })),
  ];
  expect(new Set(rules.map(({ id }) => id)).size).toBe(rules.length);
  for (const { id, sourceIds } of rules) {
    expect(sourceIds.length, id).toBeGreaterThan(0);
    expect(new Set(sourceIds).size, id).toBe(sourceIds.length);
  }
  expect([...new Set(rules.flatMap<string>(({ sourceIds }) => sourceIds))].sort())
    .toEqual(Object.keys(payrollSources).sort());

  for (const [id, source] of Object.entries(payrollSources)) {
    expect(id).toMatch(/^S\d{2}$/);
    expect(source.jurisdiction).toBe("DO");
    expect(dateSchema.safeParse(source.consultedOn).success).toBe(true);
    expect(dateSchema.safeParse(source.verifiedOn).success).toBe(true);
    expect(source.consultedOn <= source.verifiedOn).toBe(true);
    expect(source.title.trim()).not.toBe("");
    expect(source.section.trim()).not.toBe("");
    expect(source.issued.trim()).not.toBe("");
    const url = new URL(source.url);
    expect(url.protocol).toBe("https:");
    const officialHosts = ["cnss.gob.do", "tss.gob.do", "dgii.gov.do", "digepres.gob.do", "camaradecuentas.gob.do", "poderjudicial.gob.do", "sb.gob.do"];
    expect(officialHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))).toBe(true);
    if (source.validity.kind === "legal-period") expectOrderedPeriods(source.validity.periods);
    else expect(source.validity.scope.trim()).not.toBe("");
  }
  expect(contributionBasisRules.find(({ id }) => id === "TSS-PISO")?.sourceIds).toContain("S06");
});

it("keeps legal periods ordered and selects exactly one cap and one scale each covered day", () => {
  expectOrderedPeriods(contributionCaps.map(({ period }) => period));
  expectOrderedPeriods(isrScales.map(({ period }) => period));
  expectOrderedPeriods([payrollCoverage]);
  expect(payrollCoverage).toEqual({ from: "2026-01-01", untilExclusive: "2027-01-01" });
  const first = Date.parse(payrollCoverage.from);
  const end = Date.parse(payrollCoverage.untilExclusive);
  let days = 0;
  for (let time = first; time < end; time += 86_400_000) {
    const date = new Date(time).toISOString().slice(0, 10);
    const caps = contributionCaps.filter(({ period }) => includesDate(period, date));
    const scales = isrScales.filter(({ period }) => includesDate(period, date));
    expect(caps, date).toHaveLength(1);
    expect(scales, date).toHaveLength(1);
    expect(selectPayrollRules(date), date).toEqual({ caps: caps[0], isrScale: scales[0] });
    days++;
  }
  expect(days).toBe(365);
  for (const date of ["2025-12-31", "2027-01-01", "2027-12-31", "2028-01-01"]) {
    expect(selectPayrollRules(date)).toBeNull();
  }
});

it("reconciles published rates, cap multiples and effective periods", () => {
  expect(contributionRates.afp.rate).toBe("0.0287");
  expect(contributionRates.sfs.rate).toBe("0.0304");
  expect(contributionCaps.map(({ afpCap, sfsCap }) => [afpCap, sfsCap]))
    .toEqual([["433496.00", "216748.00"], ["464460.00", "232230.00"]]);
  expect(contributionCaps.map(({ period }) => period)).toEqual(payrollSources.S02.validity.periods);
  expect(isrScales.map(({ period }) => period))
    .toEqual([...payrollSources.S10.validity.periods, ...payrollSources.S13.validity.periods]);
  for (const { nationalMinimumForCaps, afpCap, sfsCap } of contributionCaps) {
    const smn = new FiscalDecimal(nationalMinimumForCaps);
    expect(smn.times(20).toFixed(2)).toBe(afpCap);
    expect(smn.times(10).toFixed(2)).toBe(sfsCap);
  }
});

it("keeps tax brackets contiguous at the cent, with published nondecreasing rates and explicit anchors", () => {
  expect(isrScales.map(({ brackets }) => brackets.map(({ rate }) => rate)))
    .toEqual([["0", "0.15", "0.20", "0.25"], ["0", "0.15", "0.20", "0.25", "0.27"]]);
  for (const { brackets } of isrScales) {
    expect(brackets[0]).toMatchObject({ from: "0.00", fixed: "0.00", excessOver: null });
    expect(brackets.at(-1)?.through).toBeNull();
    for (const [index, bracket] of brackets.entries()) {
      const lower = new FiscalDecimal(bracket.from);
      expect(new FiscalDecimal(bracket.fixed).gte(0)).toBe(true);
      if (index > 0) expect(bracket.excessOver).toBe(bracket.from);
      if (bracket.through !== null) {
        expect(lower.lte(bracket.through)).toBe(true);
        expect(brackets.at(index + 1)?.from).toBe(new FiscalDecimal(bracket.through).plus("0.01").toFixed(2));
      }
    }
  }
});

it.each([
  ["2026-01-31", "500000.00", "12441.34", "6589.14", "108825.32", "372144.20"],
  ["2026-02-01", "500000.00", "13330.00", "7059.79", "108485.49", "371124.72"],
  ["2026-02-01", "50000.00", "1435.00", "1520.00", "1854.00", "45191.00"],
  ["2026-02-01", "50150.00", "1439.31", "1524.56", "1875.17", "45310.96"],
  ["2026-02-01", "36700.00", "1053.29", "1115.68", "0.00", "34531.03"],
])("matches the independent calculation on %s for gross %s and round-trips the net",
  (date, grossMonthly, afp, sfs, isr, netMonthly) => {
    const payroll = calculatePayroll({ date, context, grossMonthly });
    expect(payroll).toMatchObject({
      status: "ok", netMonthly,
      components: { afp: { amount: afp }, sfs: { amount: sfs }, isr: { amount: isr } },
    });
    const inverse = calculateGrossFromNet({ date, context, targetNetMonthly: netMonthly });
    expect(inverse.status).toBe("ok");
    if (inverse.status !== "ok") throw new Error("El neto de referencia es alcanzable.");
    expect(new FiscalDecimal(inverse.payroll.grossMonthly).lte(grossMonthly)).toBe(true);
    expect(calculatePayroll({ date, context, grossMonthly: inverse.payroll.grossMonthly })).toMatchObject({
      status: "ok", netMonthly,
    });
  },
);
