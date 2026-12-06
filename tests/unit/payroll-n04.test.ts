import { describe, expect, it } from "vitest";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { calculateGrossFromNet } from "@/domain/payroll/calculate-gross";
import { projectOrdinaryPayroll } from "@/domain/payroll/project-payroll";
import { FiscalDecimal } from "@/domain/money";

const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true,
  estimateMode: "standard", sectorMinimumMonthly: null,
} as const;

const calendar = { type: "calendar-year", year: 2026 };
const rolling = (startMonth: string) => ({ type: "rolling-12-months", startMonth });

describe("proyección ordinaria mensual", () => {
  it("PROY-01 suma los meses con topes distintos y distingue el promedio semanal", () => {
    const result = projectOrdinaryPayroll({ context, grossMonthly: "500000.00", horizon: calendar });
    expect(result.status).toBe("complete");
    if (result.status !== "complete") return;
    expect(result.horizon).toEqual({ type: "calendar-year", from: "2026-01", through: "2026-12" });
    expect(result.coveredMonths).toHaveLength(12);
    expect(result.uncoveredMonths).toEqual([]);
    expect(result.totals).toEqual({
      gross: "6000000.00", afp: "159071.34", sfs: "84246.83",
      isr: "1302165.71", deductions: "1545483.88", net: "4454516.12",
    });
    expect(result.averageWeeklyNet).toBe("85663.77"); // Monthly February pace would give 85644.17.
    expect(result.ruleIds).toEqual(expect.arrayContaining(["TSS-TOPE-I", "TSS-TOPE-II", "ISR-26"]));
    expect(result.sourceIds).toContain("S02");
    expect(result.warnings).toContain("flows-not-annual-isr-return");
    for (const [index, row] of result.months.entries()) {
      expect(row.status).toBe("covered");
      if (row.status === "covered") {
        expect(row.payroll.netMonthly).toBe(index === 0 ? "372144.20" : "371124.72");
        expect(new FiscalDecimal(row.payroll.grossMonthly).minus(row.payroll.totalDeductionsMonthly).toFixed(2)).toBe(row.payroll.netMonthly);
      }
    }
    expect(new FiscalDecimal(result.totals.gross).minus(result.totals.deductions).toFixed(2)).toBe(result.totals.net);
  });

  it("PROY-02 respeta el mínimo declarado y reconcilia la renta ordinaria de un año completo", () => {
    expect(projectOrdinaryPayroll({
      context: { ...context, estimateMode: "confirmed", sectorMinimumMonthly: "25000.00" },
      grossMonthly: "50000.00", horizon: calendar,
    })).toMatchObject({
      status: "complete", averageWeeklyNet: "10428.69",
      totals: { gross: "600000.00", afp: "17220.00", sfs: "18240.00", isr: "22248.00", deductions: "57708.00", net: "542292.00" },
    });
  });

  it("PROY-PARCIAL solo devuelve el subtotal de diciembre", () => {
    const result = projectOrdinaryPayroll({ context, grossMonthly: "500000.00", horizon: rolling("2026-12") });
    expect(result).toMatchObject({
      status: "partial", coveredMonths: ["2026-12"],
      uncoveredMonths: Array.from({ length: 11 }, (_, i) => `2027-${String(i + 1).padStart(2, "0")}`),
      horizon: { type: "rolling-12-months", from: "2026-12", through: "2027-11" },
      coveredSubtotal: { gross: "500000.00", afp: "13330.00", sfs: "7059.79", isr: "108485.49", net: "371124.72" },
    });
    expect(result).not.toHaveProperty("totals");
    expect(result).not.toHaveProperty("averageWeeklyNet");
  });

  it("conserva los meses anteriores al primer período cubierto", () => {
    expect(projectOrdinaryPayroll({ context, grossMonthly: "50000.00", horizon: rolling("2025-12") })).toMatchObject({
      status: "partial", uncoveredMonths: ["2025-12"], coveredSubtotal: { net: "497101.00" },
    });
  });

  it("informa un horizonte sin cobertura sin importes ni fuentes aplicadas", () => {
    const result = projectOrdinaryPayroll({ context, grossMonthly: "50000.00", horizon: rolling("2027-01") });
    expect(result).toMatchObject({ status: "uncovered", coveredMonths: [], sourceIds: [], ruleIds: [] });
    expect(result).not.toHaveProperty("totals");
    expect(result).not.toHaveProperty("coveredSubtotal");
  });

  it("rechaza un contexto incompatible incluso si ningún mes del horizonte está cubierto", () => {
    expect(projectOrdinaryPayroll({
      context: { ...context, singleEmployer: false },
      grossMonthly: "50000.00",
      horizon: rolling("2027-01"),
    })).toEqual({ status: "unsupported", reason: "context-outside-coverage" });
  });

  it("admite el cero sintético y respeta el máximo mensual", () => {
    expect(projectOrdinaryPayroll({ context, grossMonthly: "0.00", horizon: calendar })).toMatchObject({
      status: "complete", totals: { gross: "0.00", deductions: "0.00", net: "0.00" },
      warnings: expect.arrayContaining(["synthetic-zero"]),
    });
    expect(projectOrdinaryPayroll({ context, grossMonthly: "100000000.00", horizon: calendar })).toMatchObject({
      status: "complete", totals: { gross: "1200000000.00" },
    });
    expect(projectOrdinaryPayroll({ context, grossMonthly: "100000000.01", horizon: calendar }).status).toBe("invalid");
  });

  it("rechaza meses inválidos, partidas e incompatibilidades de contexto", () => {
    const input = { context, grossMonthly: "50000.00", horizon: calendar };
    expect(projectOrdinaryPayroll({ ...input, horizon: rolling("2026-13") }).status).toBe("invalid");
    expect(projectOrdinaryPayroll({ ...input, horizon: rolling("9999-12") }).status).toBe("invalid");
    expect(projectOrdinaryPayroll({ ...input, additionalItems: [] }).status).toBe("invalid");
    expect(projectOrdinaryPayroll({ ...input, context: { ...context, fullMonth: false } })).toEqual({
      status: "unsupported", reason: "context-outside-coverage",
    });
    expect(projectOrdinaryPayroll({
      ...input, context: { ...context, estimateMode: "confirmed", sectorMinimumMonthly: "51000.00" },
    })).toEqual({ status: "unsupported", reason: "below-sector-minimum" });
  });
});

const february = { context, date: "2026-02-01", grossMonthly: "50000.00" };
const commission = { kind: "commission", amount: "10000.00" };
const overtime = { kind: "paid-overtime", amount: "10000.00" };
const dues = { kind: "union-dues", amount: "1500.00", authorizedInWriting: true };

describe("partidas del mes verificadas", () => {
  it.each([
    ["AD-01", commission, "60000.00", "60000.00", "1722.00", "1824.00", "3486.65", "0.00", "52967.35"],
    ["AD-02", overtime, "60000.00", "50000.00", "1435.00", "1520.00", "3604.85", "0.00", "53440.15"],
    ["AD-03", dues, "50000.00", "50000.00", "1435.00", "1520.00", "1854.00", "1500.00", "43691.00"],
  ] as const)("%s mantiene bases independientes y el líquido esperado", (_, item, gross, contributionBase, afp, sfs, isr, postTax, net) => {
    expect(calculatePayroll({ ...february, additionalItems: [item] })).toMatchObject({
      status: "ok", ordinarySalaryMonthly: "50000.00", grossMonthly: gross,
      taxableIncomeMonthly: gross, netMonthly: net, additionalDeductionsMonthly: postTax,
      components: {
        afp: { baseBeforeCap: contributionBase, amount: afp },
        sfs: { baseBeforeCap: contributionBase, amount: sfs }, isr: { amount: isr },
      },
    });
  });

  it("aplica ambas bases y la cuota una sola vez en un mes combinado", () => {
    expect(calculatePayroll({ ...february, additionalItems: [commission, overtime, dues] })).toMatchObject({
      status: "ok", grossMonthly: "70000.00", netMonthly: "59467.35",
      mandatoryDeductionsMonthly: "9032.65", totalDeductionsMonthly: "10532.65",
      sourceIds: expect.arrayContaining(["S05", "S07", "S11"]),
      components: {
        afp: { base: "60000.00", amount: "1722.00" },
        sfs: { base: "60000.00", amount: "1824.00" },
        isr: { monthlyBase: "66454.00", amount: "5486.65" },
      },
    });
  });

  it("aplica cada tope a sueldo más comisión y deja las horas extra fuera de la base cotizable", () => {
    expect(calculatePayroll({
      ...february, grossMonthly: "450000.00", additionalItems: [
        { ...commission, amount: "30000.00" }, { ...overtime, amount: "20000.00" },
      ],
    })).toMatchObject({
      status: "ok", grossMonthly: "500000.00", netMonthly: "371124.72",
      components: {
        afp: { baseBeforeCap: "480000.00", base: "464460.00", amount: "13330.00" },
        sfs: { baseBeforeCap: "480000.00", base: "232230.00", amount: "7059.79" },
      },
    });
  });

  it.each([
    ["4982.41", "52027.41", "2601.36", "49426.05"],
    ["4982.42", "52027.42", "2601.33", "49426.09"],
  ])("preserva los tramos de ISR con horas extras por %s", (amount, monthlyBase, isr, netMonthly) => {
    expect(calculatePayroll({ ...february, additionalItems: [{ ...overtime, amount }] })).toMatchObject({
      status: "ok", components: { isr: { monthlyBase, amount: isr } }, netMonthly,
    });
  });

  it("admite una cuota igual al líquido y rechaza el centavo que lo excede", () => {
    expect(calculatePayroll({ ...february, additionalItems: [{ ...dues, amount: "45191.00" }] })).toMatchObject({
      status: "ok", netMonthly: "0.00", totalDeductionsMonthly: "50000.00",
    });
    expect(calculatePayroll({ ...february, additionalItems: [{ ...dues, amount: "45191.01" }] })).toMatchObject({
      status: "invalid", issues: [{ path: "additionalItems", message: expect.stringContaining("excede") }],
    });
  });

  it("rechaza partidas desconocidas, duplicadas, superiores al límite y descuentos sin autorización", () => {
    for (const additionalItems of [
      [{ ...dues, authorizedInWriting: false }], [overtime, overtime],
      [{ kind: "voluntary-afp", amount: "500.00" }], [{ ...commission, amount: "100.001" }],
      [{ ...commission, amount: "100000000.00" }],
    ]) {
      expect(calculatePayroll({ ...february, additionalItems }).status).toBe("invalid");
    }
    expect(calculatePayroll({ ...february, grossMonthly: "0.00", additionalItems: [commission] }).status).toBe("invalid");
    expect(calculatePayroll({ ...february, additionalItems: [{ ...commission, amount: "0.00" }] })).toEqual(calculatePayroll(february));
    expect(calculateGrossFromNet({ date: february.date, context, targetNetMonthly: "45191.00", additionalItems: [commission] }).status).toBe("invalid");
    expect(calculateGrossFromNet({ date: february.date, context, targetNetMonthly: "45191.00" })).toMatchObject({
      status: "ok", payroll: { grossMonthly: "50000.00", additionalItems: [] },
    });
  });
});
