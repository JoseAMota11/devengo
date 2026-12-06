import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import { FiscalDecimal, quantizeMoney } from "@/domain/money";
import { calculateGrossFromNet } from "@/domain/payroll/calculate-gross";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";
import { selectPayrollRules } from "@/domain/payroll/coverage";
import { isr2026, isr2027 } from "@/domain/regulations/payroll-rules";
import { payrollSources } from "@/domain/regulations/payroll-sources";
import { annualIsr, findIsrBracket } from "@/domain/taxes/salary-isr";
import {
  annualThresholds, contributionThresholds, inversePayroll, ordinaryPayroll,
} from "../fixtures/payroll-reference";

const date = "2026-02-01";
const context = {
  contributory: true,
  singleEmployer: true,
  fullMonth: true,
  fixedCashSalary: true,
  residentOrDomiciled: true,
  contributionBaseMatchesGross: true,
  estimateMode: "confirmed",
  sectorMinimumMonthly: "25000.00",
} satisfies DirectPayrollInput["context"];

function cents(amount: string) {
  return BigInt(amount.replace(".", ""));
}

function amount(cents: bigint) {
  const digits = cents.toString().padStart(3, "0");
  return digits.slice(0, -2) + "." + digits.slice(-2);
}

describe("direct payroll", () => {
  it.each(ordinaryPayroll)("%s calculates the reference amounts", (_, date, gross, afp, sfs, base, isr, net) => {
    const result = calculatePayroll({ date, context, grossMonthly: gross });
    expect(result.status).toBe("ok");
    if (result.status !== "ok") throw new Error("Expected a supported payroll");
    expect(result).toMatchObject({
      date, currency: "DOP", grossMonthly: gross, netMonthly: net,
      totalDeductionsMonthly: amount(cents(afp) + cents(sfs) + cents(isr)),
      components: { afp: { amount: afp }, sfs: { amount: sfs }, isr: { amount: isr, monthlyBase: base } },
    });
    expect(cents(gross)).toBe(cents(result.totalDeductionsMonthly) + cents(net));
  });

  it.each(contributionThresholds)("%s applies each cap independently", (_, date, fund, cap, deductions, otherBases, otherDeduction) => {
    const other = fund === "afp" ? "sfs" : "afp";
    const top = cents(cap);
    for (const [index, gross] of [top - 1n, top, top + 1n].entries()) {
      const result = calculatePayroll({ date, context, grossMonthly: amount(gross) });
      expect(result.status).toBe("ok");
      if (result.status !== "ok") throw new Error("Expected a supported payroll");
      expect(result.components[fund]).toMatchObject({
        baseBeforeCap: amount(gross),
        base: amount(gross < top ? gross : top),
        cap,
        amount: deductions[index],
      });
      expect(result.components[other]).toMatchObject({
        base: otherBases[index], amount: otherDeduction,
      });
    }
  });

  it("reports effective rates, sources, rules and validity for each deduction", () => {
    const decimalSettings = [Decimal.precision, Decimal.rounding];
    const result = calculatePayroll({ date, context, grossMonthly: "50000.00" });
    expect(result).toMatchObject({
      effectiveDeductionRate: "0.09618000",
      rounding: "ROUND_HALF_UP_CENT_PER_CONTRIBUTION_AND_MONTHLY_ISR",
      warnings: ["estimate-rounding-not-certified"],
      verifiedCoverage: { from: "2026-01-01", untilExclusive: "2027-01-01" },
      sectorMinimumMonthly: "25000.00",
      nationalMinimumForCaps: "23223.00",
      components: {
        afp: {
          ruleIds: ["TSS-BASE", "TSS-PISO", "AFP-TASA", "TSS-TOPE-II"],
          sourceIds: ["S01", "S04", "S05", "S06", "S02", "S03"], rate: "0.0287",
          period: { from: "2026-02-01", untilExclusive: null },
        },
        sfs: { ruleIds: ["TSS-BASE", "TSS-PISO", "SFS-TASA", "TSS-TOPE-II"], rate: "0.0304" },
        isr: {
          ruleIds: ["ISR-BASE", "ISR-MES", "ISR-26"],
          sourceIds: ["S01", "S08", "S09", "S12", "S11", "S10", "S20", "S23"],
          annualBase: "564540.00", annualTaxBeforeRounding: "22247.9985",
          bracket: { rate: "0.15", excessOver: "416220.01" },
        },
      },
    });
    if (result.status !== "ok") throw new Error("Expected a supported payroll");
    for (const id of result.sourceIds) expect(payrollSources[id].url).toMatch(/^https:\/\//);
    expect([Decimal.precision, Decimal.rounding]).toEqual(decimalSettings);
  });

  it("uses civil dates and keeps regulatory validity separate from product coverage", () => {
    expect(selectPayrollRules("2026-01-01")?.caps.id).toBe("TSS-TOPE-I");
    expect(selectPayrollRules("2026-01-31")?.caps.id).toBe("TSS-TOPE-I");
    expect(selectPayrollRules(date)?.caps.id).toBe("TSS-TOPE-II");
    expect(selectPayrollRules("2026-12-31")?.isrScale.id).toBe("ISR-26");
    expect(selectPayrollRules(isr2027.period.from)).toBeNull();
  });

  it("checks the declared sector floor without substituting the national minimum used for caps", () => {
    const input = { date, context, grossMonthly: "24999.99" };
    expect(calculatePayroll(input)).toEqual({ status: "unsupported", reason: "below-sector-minimum" });
    expect(calculatePayroll({ ...input, grossMonthly: "25000.00" }).status).toBe("ok");
    expect(calculatePayroll({ ...input, grossMonthly: "0.00" })).toMatchObject({
      effectiveDeductionRate: null, warnings: ["estimate-rounding-not-certified", "synthetic-zero"],
    });
    expect(calculatePayroll({ ...input, context: { ...context, sectorMinimumMonthly: "20000.00" } }).status).toBe("ok");
  });
});

describe("validation shared by both operations", () => {
  it.each(["2025-12-31", "2027-01-01", "2028-01-01", "2028-02-29"])("rejects valid civil dates outside coverage, %s", (date) => {
    const unsupported = { status: "unsupported", reason: "date-outside-coverage" };
    expect(calculatePayroll({ date, context, grossMonthly: "50000.00" })).toEqual(unsupported);
    expect(calculateGrossFromNet({ date, context, targetNetMonthly: "0.00" })).toEqual(unsupported);
  });

  it.each(["2026-02-29", "2026-04-31", "2026-2-01", "2026-01-01T00:00:00Z", " 2026-01-01"])("rejects invalid dates, %s", (date) => {
    expect(calculatePayroll({ date, context, grossMonthly: "50000.00" })).toMatchObject({
      status: "invalid", issues: [{ path: "date" }],
    });
    expect(calculateGrossFromNet({ date, context, targetNetMonthly: "0.00" }).status).toBe("invalid");
  });

  it.each(["", "-0.01", "-0.00", "1.001", "050000.00", "1e4", "100,000.00", "100.00\n", "100000000.01", "9".repeat(1024), 50000, NaN, Infinity])(
    "rejects noncanonical or out-of-range amounts",
    (money) => {
      expect(calculatePayroll({ date, context, grossMonthly: money })).toMatchObject({
        status: "invalid", issues: [{ path: "grossMonthly" }],
      });
      expect(calculateGrossFromNet({ date, context, targetNetMonthly: money })).toMatchObject({
        status: "invalid", issues: [{ path: "targetNetMonthly" }],
      });
    },
  );

  it.each([
    ["contributory", false], ["singleEmployer", false], ["fullMonth", false],
    ["fixedCashSalary", false], ["residentOrDomiciled", false], ["contributionBaseMatchesGross", false],
  ] as const)("requires supported context for %s", (key, value) => {
    const unsupported = { status: "unsupported", reason: "context-outside-coverage" };
    const input = { date, context: { ...context, [key]: value } };
    expect(calculatePayroll({ ...input, grossMonthly: "50000.00" })).toEqual(unsupported);
    expect(calculateGrossFromNet({ ...input, targetNetMonthly: "0.00" })).toEqual(unsupported);
  });

  it("rejects extraneous earnings and malformed sector minimums", () => {
    expect(calculatePayroll({ date, context, grossMonthly: "50000.00", earnings: [] }).status).toBe("invalid");
    expect(calculatePayroll({ date, context: { ...context, sectorMinimumMonthly: "0.00" }, grossMonthly: "0.00" }).status).toBe("invalid");
    expect(calculateGrossFromNet({ date, context: { ...context, sectorMinimumMonthly: "x" }, targetNetMonthly: "0.00" }).status).toBe("invalid");
  });
});

describe("published ISR scales", () => {
  it.each(annualThresholds)("%s preserves anchors and rates on adjacent annual cents", (_, year, upper, before, after, annual, monthly) => {
    const { brackets } = year === 2026 ? isr2026 : isr2027;
    const limit = cents(upper);
    for (const [index, value] of [limit - 1n, limit, limit + 1n].entries()) {
      const base = new FiscalDecimal(amount(value));
      const bracket = findIsrBracket(base, brackets);
      const tax = annualIsr(base, bracket);
      expect(bracket.rate).toBe(index === 2 ? after : before);
      expect(tax.toFixed(4)).toBe(annual[index]);
      expect(quantizeMoney(tax.div(12)).toFixed(2)).toBe(monthly[index]);
    }
  });

  it("applies the new top rate to the excess only and rejects an out-of-scale base", () => {
    const base = new FiscalDecimal("4800000.02");
    expect(annualIsr(base, findIsrBracket(base, isr2027.brackets)).toFixed(4)).toBe("1048250.0027");
    expect(() => findIsrBracket(base.neg(), isr2027.brackets)).toThrow(RangeError);
  });
});

describe("global inverse", () => {
  it.each(inversePayroll)("%s finds the minimum gross within the admissible domain", (_, targetNetMonthly, grossMonthly, netMonthly) => {
    expect(calculateGrossFromNet({ date, context, targetNetMonthly })).toMatchObject({
      status: "ok", targetNetMonthly,
      excessNetMonthly: amount(cents(netMonthly) - cents(targetNetMonthly)),
      payroll: { grossMonthly, netMonthly },
    });
  });

  it("starts positive-target searches at the sector minimum even if a lower gross could reach the target", () => {
    expect(calculateGrossFromNet({ date, context, targetNetMonthly: "1.00" })).toMatchObject({
      status: "ok", payroll: { grossMonthly: "25000.00", netMonthly: "23522.50" },
    });
  });

  it("returns no solution for the first unreachable cent at the production maximum", () => {
    expect(calculateGrossFromNet({ date, context, targetNetMonthly: "74996124.73" })).toEqual({
      status: "no-solution", reason: "target-unreachable-in-range", maximumGrossMonthly: "100000000.00",
    });
  });
});

// An independent test oracle uses bigint cents and integer fractions from the
// published 2026 table. It enumerates only the small windows selected below.
function referenceNet(gross: bigint, january: boolean) {
  const afpCap = january ? 43349600n : 46446000n;
  const sfsCap = january ? 21674800n : 23223000n;
  const afp = ((gross < afpCap ? gross : afpCap) * 287n + 5000n) / 10000n;
  const sfs = ((gross < sfsCap ? gross : sfsCap) * 304n + 5000n) / 10000n;
  const base = gross - afp - sfs;
  const year = base * 12n;

  let taxInTenThousandths = 0n;
  if (year >= 86712301n) taxInTenThousandths = 797760000n + 25n * (year - 86712301n);
  else if (year >= 62432901n) taxInTenThousandths = 312160000n + 20n * (year - 62432901n);
  else if (year >= 41622001n) taxInTenThousandths = 15n * (year - 41622001n);

  return base - (taxInTenThousandths + 600n) / 1200n;
}

describe("inverse vs independent enumeration in small windows", () => {
  it.each([
    ["2026-02-01", 3001167n], // Both contributions change together.
    ["2026-02-01", 5529538n], // ISR decreases at a bracket boundary.
    ["2026-02-01", 7679908n], // ISR increases enough to reduce net.
    ["2026-02-01", 23223000n],
    ["2026-02-01", 46446000n],
    ["2026-01-31", 21674800n],
    ["2026-01-31", 43349600n],
    ["2026-02-01", 9999999970n],
  ] as const)("matches the first reachable cent near %s at %s cents", (date, center) => {
    const start = center - 12n;
    const cases = Array.from({ length: 27 }, (_, index) => {
      const gross = start + BigInt(index);
      return { gross, net: referenceNet(gross, date === "2026-01-31") };
    });
    for (const { net } of cases.slice(0, 24)) {
      const expected = cases.find((candidate) => candidate.net >= net);
      expect(calculateGrossFromNet({
        date, context: { ...context, sectorMinimumMonthly: amount(start) }, targetNetMonthly: amount(net),
      })).toMatchObject({ status: "ok", payroll: { grossMonthly: amount(expected!.gross) } });
    }
  });
});

describe("standard and declared sector minimum contexts", () => {
  const standard = { ...context, estimateMode: "standard", sectorMinimumMonthly: null } as const;

  it("allows small positive amounts while reporting the unverified minimum and assumed base", () => {
    expect(calculatePayroll({ date, context: standard, grossMonthly: "0.17" })).toMatchObject({
      status: "ok", estimateMode: "standard", sectorMinimumMonthly: null,
      contributionBaseBasis: "ordinary-gross-before-caps",
      netMonthly: "0.16", warnings: ["estimate-rounding-not-certified", "sector-minimum-not-verified"],
    });
    expect(calculatePayroll({ date, context, grossMonthly: "0.17" })).toEqual({
      status: "unsupported", reason: "below-sector-minimum",
    });
  });

  it("searches the mathematical domain from a cent, including rounded plateaus", () => {
    for (const [targetNetMonthly, grossMonthly] of [["0.01", "0.01"], ["0.17", "0.19"]]) {
      expect(calculateGrossFromNet({ date, context: standard, targetNetMonthly })).toMatchObject({
        status: "ok", payroll: { estimateMode: "standard", grossMonthly, netMonthly: targetNetMonthly },
      });
    }
    expect(calculateGrossFromNet({ date, context, targetNetMonthly: "0.01" })).toMatchObject({
      status: "ok", payroll: { estimateMode: "confirmed", grossMonthly: "25000.00" },
    });
  });

  it("preserves synthetic zero in standard mode", () => {
    expect(calculateGrossFromNet({ date, context: standard, targetNetMonthly: "0.00" })).toMatchObject({
      status: "ok", payroll: { grossMonthly: "0.00", effectiveDeductionRate: null,
        warnings: ["estimate-rounding-not-certified", "sector-minimum-not-verified", "synthetic-zero"] },
    });
  });

  it("rejects contradictory modes in both entry points", () => {
    for (const badContext of [{ ...context, sectorMinimumMonthly: null }, { ...standard, sectorMinimumMonthly: "23000.00" }]) {
      expect(calculatePayroll({ date, context: badContext, grossMonthly: "50000.00" })).toMatchObject({
        status: "invalid", issues: [{ path: "context.sectorMinimumMonthly" }],
      });
      expect(calculateGrossFromNet({ date, context: badContext, targetNetMonthly: "0.00" }).status).toBe("invalid");
    }
  });

  it("rejects incompatible standard context and unreachable standard targets", () => {
    expect(calculatePayroll({ date, context: { ...standard, contributionBaseMatchesGross: false }, grossMonthly: "50000.00" })).toEqual({
      status: "unsupported", reason: "context-outside-coverage",
    });
    expect(calculateGrossFromNet({ date, context: { ...standard, singleEmployer: false }, targetNetMonthly: "100.00" })).toEqual({
      status: "unsupported", reason: "context-outside-coverage",
    });
    expect(calculateGrossFromNet({ date, context: standard, targetNetMonthly: "74996124.73" }).status).toBe("no-solution");
  });
});
