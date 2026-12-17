import { describe, expect, it } from "vitest";
import { fixedSalaryForecastScenario, projectAnnualWithChristmas } from "@/domain/labor/annual-christmas";
import { calculateChristmasSalary, type EarningsRow, type EarningsScenario } from "@/domain/labor/christmas";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { compareOffers } from "@/domain/simulations/compare-offers";

// INT-* expected values from docs/LABOR_L01_FIXTURES.md; ordinary nets from PROY-01/02.

const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true,
  estimateMode: "standard", sectorMinimumMonthly: null,
} as const;
const horizon = { type: "calendar-year", year: 2026 } as const;

const pad = (month: number) => String(month).padStart(2, "0");
function month(monthNumber: number, ordinary: string, kind: EarningsRow["kind"]): EarningsRow {
  const last = new Date(Date.UTC(2026, monthNumber, 0)).getUTCDate();
  return { from: `2026-${pad(monthNumber)}-01`, to: `2026-${pad(monthNumber)}-${last}`, kind, ordinary, ordinaryCommissions: "0.00", zeroConfirmed: false };
}
function months(from: number, through: number, ordinary: string, kind: EarningsRow["kind"]) {
  return Array.from({ length: through - from + 1 }, (_, index) => month(from + index, ordinary, kind));
}
function scenario(overrides: Partial<EarningsScenario> = {}, employment: Partial<EarningsScenario["employment"]> = {}): EarningsScenario {
  return {
    year: 2026,
    employment: { regime: "private-non-sectorized-indefinite", startDate: "2023-03-01", exitDate: null, ...employment },
    actualCutoff: null,
    rows: months(1, 12, "50000.00", "forecast"),
    commissionsConfirmedOrdinary: false,
    hasUnclassifiedVariablePay: "no",
    ...overrides,
  };
}

function reason(input: unknown) {
  const result = projectAnnualWithChristmas(input);
  return result.status === "unsupported" ? result.reason : result.status;
}

describe("L02-C integración anual con fuente única", () => {
  it("INT-01: 12 filas pronosticadas; la regalía va en una línea separada", () => {
    const result = projectAnnualWithChristmas({ horizon, context, scenario: scenario() });
    expect(result).toMatchObject({
      status: "complete",
      christmas: { amount: "50000.00", basis: "actual+forecast" },
      annualNetWithChristmas: "592292.00",
    });
    if (result.status !== "complete") throw new Error("complete expected");
    expect(result.ordinary.totals.net).toBe("542292.00");
    // The monthly ISR base does not change: every month equals the standalone payroll estimate.
    const standalone = calculatePayroll({ date: "2026-02-01", context, grossMonthly: "50000.00" });
    expect(standalone.status === "ok" && standalone.components.isr.amount).toBe("1854.00");
    const february = result.ordinary.months[1];
    expect(february?.status === "covered" && february.payroll.components.isr.amount).toBe("1854.00");
  });

  it("INT-01B: 12 filas reales sin pronóstico", () => {
    expect(projectAnnualWithChristmas({ horizon, context, scenario: scenario({ actualCutoff: "2026-12-31", rows: months(1, 12, "50000.00", "actual") }) }))
      .toMatchObject({ status: "complete", christmas: { amount: "50000.00", basis: "actual" }, annualNetWithChristmas: "592292.00" });
  });

  it("INT-02: sueldo alto sin umbral", () => {
    const result = projectAnnualWithChristmas({ horizon, context, scenario: scenario({ rows: months(1, 12, "500000.00", "forecast") }) });
    expect(result).toMatchObject({ status: "complete", christmas: { amount: "500000.00" }, annualNetWithChristmas: "4954516.12" });
    expect(result.status === "complete" && result.ordinary.totals.net).toBe("4454516.12");
  });

  it("INT-03: horizonte móvil", () => {
    expect(reason({ horizon: { type: "rolling-12-months", startMonth: "2026-07" }, context, scenario: scenario() })).toBe("horizon-not-calendar-2026");
    expect(reason({ horizon: { type: "calendar-year", year: 2027 }, context, scenario: scenario() })).toBe("horizon-not-calendar-2026");
  });

  it("INT-04B: una regalía calculada por separado no es representable", () => {
    expect(projectAnnualWithChristmas({ horizon, context, scenario: scenario(), christmas: { amount: "50000.00" } }))
      .toMatchObject({ status: "invalid", issues: [{ code: "unexpected-field", path: "christmas" }] });
  });

  it("INT-04C/D/E: salarios no uniformes, comisiones y empleo parcial", () => {
    expect(reason({ horizon, context, scenario: scenario({ rows: [...months(1, 6, "50000.00", "forecast"), ...months(7, 12, "60000.00", "forecast")] }) }))
      .toBe("non-uniform-earnings");
    const commissions = months(1, 12, "50000.00", "forecast").map((row) => ({ ...row, ordinaryCommissions: "100.00" }));
    expect(reason({ horizon, context, scenario: scenario({ rows: commissions, commissionsConfirmedOrdinary: true }) })).toBe("commissions-not-in-projection");
    expect(reason({ horizon, context, scenario: scenario({ rows: months(3, 12, "50000.00", "forecast") }, { startDate: "2026-03-01" }) }))
      .toBe("employment-not-full-year");
    expect(reason({ horizon, context, scenario: scenario({ actualCutoff: "2026-08-31", rows: months(1, 8, "50000.00", "actual") }, { exitDate: "2026-08-31" }) }))
      .toBe("employment-not-full-year");
    const zeroJuly = months(1, 12, "50000.00", "forecast").map((row) => row.from.startsWith("2026-07") ? { ...row, ordinary: "0.00", zeroConfirmed: true } : row);
    expect(reason({ horizon, context, scenario: scenario({ rows: zeroJuly }) })).toBe("non-uniform-earnings");
  });

  it("INT-09: el adaptador usa el derecho anual, no el saldo ni el historial de pago", () => {
    const reg15 = scenario({ actualCutoff: "2026-08-31", rows: [...months(1, 8, "30000.00", "actual"), ...months(9, 12, "30000.00", "forecast")] });
    expect(calculateChristmasSalary({ scenario: reg15, paymentHistory: { state: "unknown" } })).toMatchObject({
      status: "ok", accrued: { amount: "20000.00" }, annual: { amount: "30000.00" }, payable: { state: "unknown", balance: "N/D" },
    });
    expect(projectAnnualWithChristmas({ horizon, context, scenario: reg15 })).toMatchObject({ status: "complete", christmas: { amount: "30000.00" } });
    expect(projectAnnualWithChristmas({ horizon, context, scenario: reg15, paymentHistory: { state: "unknown" } }).status).toBe("invalid");
  });

  it("L02-REV-M4: el adaptador anual y el comparador conservan la advertencia D-01", () => {
    const result = projectAnnualWithChristmas({ horizon, context, scenario: fixedSalaryForecastScenario({
      grossMonthly: "200000.00", regime: "private-non-sectorized-indefinite", hasUnclassifiedVariablePay: "no",
    }) });
    expect(result).toMatchObject({ status: "complete", christmas: { amount: "200000.00" }, warnings: ["art-219-textual-tension"] });
    const offers = compareOffers({
      date: "2026-06-15", horizon: "calendar-year", context,
      a: { grossMonthly: "200000.00", netCashBenefitMonthly: "0.00", nonCashBenefitMonthly: "0.00", expensesMonthly: "0.00",
        possibleNetBonus: "0.00", workHoursWeekly: null, commuteHoursWeekly: null },
      b: { grossMonthly: "50000.00", netCashBenefitMonthly: "0.00", nonCashBenefitMonthly: "0.00", expensesMonthly: "0.00",
        possibleNetBonus: "0.00", workHoursWeekly: null, commuteHoursWeekly: null },
    }, { a: { regime: "private-non-sectorized-indefinite", hasUnclassifiedVariablePay: "no", fullYear2026: true }, b: null });
    if (offers.status !== "ok") throw new Error("offers");
    expect(offers.a.christmas).toEqual({ status: "complete", amount: "200000.00", basis: "actual+forecast", warnings: ["art-219-textual-tension"] });
    expect(offers.b.christmas).toEqual({ status: "not-requested" });
  });

  it("INT-10: año incompleto sin pronóstico devuelve parcial", () => {
    expect(projectAnnualWithChristmas({ horizon, context, scenario: scenario({ actualCutoff: "2026-08-31", rows: months(1, 8, "30000.00", "actual") }) }))
      .toEqual({
        status: "partial", ordinary: null, christmas: { accruedToDate: "20000.00", annual: "N/D" },
        annualNetWithChristmas: "N/D", reason: "annual-earnings-incomplete", warnings: ["art-219-textual-tension"],
      });
  });

  it("propaga invalid, cobertura y contexto de nómina sin cifras", () => {
    expect(projectAnnualWithChristmas({ horizon, context, scenario: scenario({ rows: months(1, 11, "50000.00", "forecast") }) }))
      .toMatchObject({ status: "invalid", issues: [{ code: "earnings-gap", interval: ["2026-12-01", "2026-12-31"] }] });
    expect(reason({ horizon, context, scenario: scenario({ year: 2027 }) })).toBe("coverage");
    expect(reason({ horizon, context: { ...context, fullMonth: false }, scenario: scenario() })).toBe("context-outside-coverage");
    expect(reason({ horizon, context: { ...context, estimateMode: "confirmed", sectorMinimumMonthly: "60000.00" }, scenario: scenario() }))
      .toBe("below-sector-minimum");
    expect(reason({ horizon, context, scenario: scenario({}, { regime: "other" }) })).toBe("employment-type");
    expect(projectAnnualWithChristmas({ horizon: { type: "calendar-year", year: "2026" }, context, scenario: scenario() }).status).toBe("invalid");
  });

  it("el constructor de escenario fijo marca el cero explícito como confirmado", () => {
    const zero = fixedSalaryForecastScenario({ grossMonthly: "0.00", regime: "private-non-sectorized-indefinite", hasUnclassifiedVariablePay: "no" });
    expect(zero.rows).toHaveLength(12);
    expect(zero.rows.every(({ zeroConfirmed, kind }) => zeroConfirmed && kind === "forecast")).toBe(true);
    expect(projectAnnualWithChristmas({ horizon, context, scenario: zero }))
      .toMatchObject({ status: "complete", christmas: { amount: "0.00" }, annualNetWithChristmas: "0.00" });
  });
});

describe("L02-C comparador de ofertas (INT-04)", () => {
  const offer = (gross: string, benefit: string, inKind: string, expenses: string, bonus: string, work: string, commute: string) => ({
    grossMonthly: gross, netCashBenefitMonthly: benefit, nonCashBenefitMonthly: inKind, expensesMonthly: expenses,
    possibleNetBonus: bonus, workHoursWeekly: work, commuteHoursWeekly: commute,
  });
  const base = {
    date: "2026-02-01", horizon: "calendar-year", context,
    a: offer("50000.00", "2500.00", "4000.00", "3500.00", "8000.00", "40", "5"),
    b: offer("500000.00", "1750.00", "9000.00", "8250.00", "12000.00", "44", "8"),
  } as const;
  const confirmed = { regime: "private-non-sectorized-indefinite", hasUnclassifiedVariablePay: "no", fullYear2026: true } as const;

  it("cada oferta deriva su propia regalía de su propio escenario", () => {
    const result = compareOffers(base, { a: confirmed, b: confirmed });
    if (result.status !== "ok") throw new Error(JSON.stringify(result));
    expect([result.a.christmasPay, result.b.christmasPay]).toEqual(["50000.00", "500000.00"]);
    expect([result.a.availableWithChristmas, result.b.availableWithChristmas]).toEqual(["580292.00", "4876516.12"]);
    // Ordinary and bonus scenarios keep their S01 values.
    expect([result.a.horizonCash.available, result.b.horizonCash.available]).toEqual(["530292.00", "4376516.12"]);
    expect([result.a.withPossibleBonus, result.b.withPossibleBonus]).toEqual(["538292.00", "4388516.12"]);
    expect(result.deltas.horizon.amount).toBe("3846224.12");
  });

  it("sin confirmación la regalía queda N/D y el resultado S01 no cambia", () => {
    const result = compareOffers(base);
    if (result.status !== "ok") throw new Error(JSON.stringify(result));
    expect(result.a.christmas).toEqual({ status: "not-requested" });
    expect([result.a.christmasPay, result.b.availableWithChristmas]).toEqual([null, null]);
    const onlyB = compareOffers(base, { a: null, b: confirmed });
    expect(onlyB.status === "ok" && [onlyB.a.christmasPay, onlyB.b.christmasPay]).toEqual([null, "500000.00"]);
  });

  it("horizonte móvil, régimen no cubierto y confirmaciones inválidas", () => {
    const rolling = compareOffers({ ...base, horizon: "rolling-12-months" }, { a: confirmed, b: confirmed });
    expect(rolling.status === "ok" && rolling.a.christmas).toEqual({ status: "unavailable", reason: "horizon-not-calendar-2026" });
    const other = compareOffers(base, { a: { ...confirmed, regime: "other" }, b: confirmed });
    expect(other.status === "ok" && other.a.christmas).toEqual({ status: "unavailable", reason: "employment-type" });
    const variable = compareOffers(base, { a: { ...confirmed, hasUnclassifiedVariablePay: "unknown" }, b: confirmed });
    expect(variable.status === "ok" && variable.a.availableWithChristmas).toBeNull();
    expect(compareOffers(base, { a: { ...confirmed, fullYear2026: false }, b: null }).status).toBe("invalid");
    expect(compareOffers(base, { a: confirmed }).status).toBe("invalid");
  });
});
