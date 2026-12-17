import { describe, expect, it } from "vitest";
import { calculateChristmasSalary, type EarningsRow, type EarningsScenario, type PaymentHistory } from "@/domain/labor/christmas";

// Expected values come from docs/LABOR_L01_FIXTURES.md (independent Python decimal derivation,
// precision 40, ROUND_HALF_UP, tolerance RD$0.00). They are not produced by the engine.

const pad = (month: number) => String(month).padStart(2, "0");
const lastDay = (month: number) => new Date(Date.UTC(2026, month, 0)).getUTCDate();

function month(monthNumber: number, ordinary: string, kind: EarningsRow["kind"] = "actual", extra: Partial<EarningsRow> = {}): EarningsRow {
  return {
    from: `2026-${pad(monthNumber)}-01`, to: `2026-${pad(monthNumber)}-${lastDay(monthNumber)}`,
    kind, ordinary, ordinaryCommissions: "0.00", zeroConfirmed: false, ...extra,
  };
}

function months(from: number, through: number, ordinary: string, kind: EarningsRow["kind"] = "actual") {
  return Array.from({ length: through - from + 1 }, (_, index) => month(from + index, ordinary, kind));
}

function scenario(overrides: Partial<EarningsScenario> = {}, employment: Partial<EarningsScenario["employment"]> = {}): EarningsScenario {
  return {
    year: 2026,
    employment: { regime: "private-non-sectorized-indefinite", startDate: "2024-05-01", exitDate: null, ...employment },
    actualCutoff: "2026-12-31",
    rows: months(1, 12, "30000.00"),
    commissionsConfirmedOrdinary: false,
    hasUnclassifiedVariablePay: "no",
    ...overrides,
  };
}

function run(input: EarningsScenario, paymentHistory: PaymentHistory = { state: "none-paid" }) {
  return calculateChristmasSalary({ scenario: input, paymentHistory });
}

function ok(input: EarningsScenario, paymentHistory?: PaymentHistory) {
  const result = run(input, paymentHistory);
  if (result.status !== "ok") throw new Error(`Expected ok, got ${JSON.stringify(result)}`);
  return result;
}

function codes(input: EarningsScenario, paymentHistory?: PaymentHistory) {
  const result = run(input, paymentHistory);
  if (result.status !== "invalid") throw new Error(`Expected invalid, got ${JSON.stringify(result)}`);
  return result.issues.map(({ code }) => code);
}

function reason(input: unknown) {
  const result = calculateChristmasSalary(input);
  return result.status === "unsupported" ? result.reason : result.status;
}

const reg10Rows = [...months(1, 7, "30000.00"), { ...month(8, "15000.00"), to: "2026-08-14" }];
const reg10 = scenario({ actualCutoff: "2026-08-14", rows: reg10Rows }, { exitDate: "2026-08-14" });
const reg15 = scenario({ actualCutoff: "2026-08-31", rows: [...months(1, 8, "30000.00"), ...months(9, 12, "30000.00", "forecast")] });
const reg15c = scenario({ actualCutoff: "2026-08-31", rows: months(1, 8, "30000.00") });

describe("L02-A regalía pascual — fixtures REG", () => {
  it.each([
    ["REG-01", scenario(), "30000.00"],
    ["REG-02", scenario({ rows: months(7, 12, "30000.00") }, { startDate: "2026-07-01" }), "15000.00"],
    ["REG-03", scenario({ rows: [...months(1, 6, "30000.00"), ...months(7, 12, "36000.00")] }), "33000.00"],
    ["REG-04 (horas extra fuera de las filas)", scenario(), "30000.00"],
    ["REG-05", scenario({ rows: [{ ...month(3, "15000.00"), from: "2026-03-16" }, ...months(4, 12, "30000.00")] }, { startDate: "2026-03-16" }), "23750.00"],
    ["REG-06", scenario({ rows: months(1, 12, "200000.00") }), "200000.00"],
    ["REG-07", scenario({ rows: months(1, 12, "79301.60") }), "79301.60"],
    ["REG-07B", scenario({ rows: months(1, 12, "79301.61") }), "79301.61"],
    ["REG-13", scenario({ rows: months(1, 12, "80000.00") }), "80000.00"],
  ])("%s", (_id, input, expected) => {
    const result = ok(input);
    expect(result.accrued).toEqual({ amount: expected, through: "2026-12-31" });
    expect(result.annual).toEqual({ amount: expected, basis: "actual" });
    expect(result.payable).toEqual({ state: "due", balance: expected });
    expect(result.warnings).toEqual(["art-219-textual-tension"]);
  });

  it("REG-08: exenta de ISR y no cotizable; el neto equivale al importe legal", () => {
    const result = ok(scenario());
    expect(result).toMatchObject({ isrExempt: true, tssContributory: false, paymentDueDate: "2026-12-20" });
    expect(result.ruleIds).toEqual(expect.arrayContaining(["TAX-REG-ISR", "TSS-REG", "LAB-REG-TOPE"]));
    expect(result.sourceIds).toEqual(expect.arrayContaining(["L-S01", "L-S02", "L-S08", "L-S20"]));
  });

  it("REG-09/09B/09C/09D: cuatro estados del historial de pago", () => {
    expect(ok(scenario(), { state: "partially-paid", amount: "10000.00" }).payable)
      .toEqual({ state: "partially-paid", paid: "10000.00", balance: "20000.00" });
    const fully = ok(scenario(), { state: "fully-paid" });
    expect(fully.payable).toEqual({ state: "already-paid", balance: "0.00" });
    expect(fully.accrued.amount).toBe("30000.00");
    const unknown = ok(scenario(), { state: "unknown" });
    expect(unknown.payable).toEqual({ state: "unknown", balance: "N/D" });
    expect(unknown.accrued.amount).toBe("30000.00");
    expect(codes(scenario(), { state: "partially-paid", amount: "30000.00" })).toEqual(["partial-payment-not-below-accrued"]);
    expect(codes(scenario(), { state: "partially-paid", amount: "30000.01" })).toEqual(["partial-payment-not-below-accrued"]);
    expect(run(scenario(), { state: "partially-paid", amount: "0.00" }).status).toBe("invalid");
  });

  it("REG-10: salida con corte civil, pago el 20 de diciembre y constancia", () => {
    const result = ok(reg10);
    expect(result.accrued).toEqual({ amount: "18750.00", through: "2026-08-14" });
    expect(result.annual).toEqual({ amount: "18750.00", basis: "actual" });
    expect(result.payable).toEqual({ state: "due", balance: "18750.00" });
    expect(result).toMatchObject({ paymentDueDate: "2026-12-20", certificateRequired: true });
    expect(ok(scenario()).certificateRequired).toBe(false);
  });

  it("REG-10B/10C/10D: corte, filas posteriores y pronóstico tras la salida", () => {
    expect(codes({ ...reg10, actualCutoff: "2026-08-10" })).toEqual(["cutoff-must-equal-exit"]);
    expect(codes({ ...reg10, rows: [...months(1, 7, "30000.00"), month(8, "30000.00")] })).toEqual(["earnings-after-cutoff"]);
    expect(codes({ ...reg10, rows: [...reg10Rows, month(9, "30000.00", "forecast")] })).toEqual(["forecast-after-exit"]);
  });

  it("REG-11/11B/11C: comisiones ordinarias confirmadas e incentivos no clasificados", () => {
    const rows = months(1, 12, "30000.00").map((row) => ({ ...row, ordinaryCommissions: "500.00" }));
    const result = ok(scenario({ rows, commissionsConfirmedOrdinary: true }));
    expect(result.accrued.amount).toBe("30500.00");
    expect(result.ruleIds).toContain("LAB-REG-COM");
    expect(reason({ scenario: scenario({ hasUnclassifiedVariablePay: "yes" }), paymentHistory: { state: "none-paid" } })).toBe("unclassified-variable-pay");
    expect(reason({ scenario: scenario({ hasUnclassifiedVariablePay: "unknown" }), paymentHistory: { state: "none-paid" } })).toBe("unclassified-variable-pay");
    expect(reason({ scenario: scenario({ rows }), paymentHistory: { state: "none-paid" } })).toBe("unclassified-variable-pay");
  });

  it("REG-12: otros regímenes quedan fuera", () => {
    expect(reason({ scenario: scenario({}, { regime: "other" }), paymentHistory: { state: "none-paid" } })).toBe("employment-type");
  });

  it("REG-15/15B/15C: devengado, pronóstico de meses cerrados y año incompleto", () => {
    const forecast = ok(reg15);
    expect(forecast.accrued).toEqual({ amount: "20000.00", through: "2026-08-31" });
    expect(forecast.annual).toEqual({ amount: "30000.00", basis: "actual+forecast" });
    expect(forecast.payable).toEqual({ state: "due", balance: "20000.00" });
    expect(forecast.earnings).toEqual({ actual: "240000.00", forecast: "120000.00", employmentFrom: "2026-01-01", employmentThrough: "2026-12-31" });

    const midMonth = scenario({
      actualCutoff: "2026-08-14",
      rows: [...months(1, 7, "30000.00"), { ...month(8, "15000.00"), to: "2026-08-14" },
        { ...month(8, "15000.00", "forecast"), from: "2026-08-15" }, ...months(9, 12, "30000.00", "forecast")],
    });
    expect(reason({ scenario: midMonth, paymentHistory: { state: "none-paid" } })).toBe("forecast-requires-closed-month");

    const incomplete = ok(reg15c);
    expect(incomplete.accrued.amount).toBe("20000.00");
    expect(incomplete.annual).toEqual({ amount: null, reason: "annual-incomplete" });
    expect(incomplete.payable).toEqual({ state: "due", balance: "20000.00" });
  });

  it("REG-16/17: solapes y filas reales posteriores al corte", () => {
    expect(codes({ ...reg15, rows: [...reg15.rows, month(8, "30000.00", "forecast")] })).toEqual(["earnings-overlap"]);
    expect(codes({ ...reg15c, rows: [...reg15c.rows, month(9, "30000.00")] })).toEqual(["earnings-after-cutoff"]);
    const duplicated = codes(scenario({ rows: [...months(1, 12, "30000.00"), month(3, "1.00")] }));
    expect(duplicated).toEqual(["earnings-overlap"]);
    expect(run(scenario({ rows: [...months(1, 12, "30000.00"), month(3, "1.00")] }))).toMatchObject({
      issues: [{ code: "earnings-overlap", interval: ["2026-03-01", "2026-03-31"] }],
    });
  });

  it("REG-18/19/20: mes ausente frente a cero confirmado", () => {
    const withoutJuly = months(1, 12, "30000.00").filter(({ from }) => !from.startsWith("2026-07"));
    expect(run(scenario({ rows: withoutJuly }))).toEqual({
      status: "invalid", issues: [{ code: "earnings-gap", interval: ["2026-07-01", "2026-07-31"] }],
    });
    const zeroJuly = months(1, 12, "30000.00").map((row) => row.from.startsWith("2026-07") ? { ...row, ordinary: "0.00", zeroConfirmed: true } : row);
    expect(ok(scenario({ rows: zeroJuly })).accrued.amount).toBe("27500.00");
    const unconfirmed = zeroJuly.map((row) => ({ ...row, zeroConfirmed: false }));
    expect(codes(scenario({ rows: unconfirmed }))).toEqual(["unconfirmed-zero"]);
    const contradictory = months(1, 12, "30000.00").map((row, index) => index === 0 ? { ...row, zeroConfirmed: true } : row);
    expect(codes(scenario({ rows: contradictory }))).toEqual(["zero-confirmation-mismatch"]);
  });

  it("REG-21/22: fila que cruza de mes y días anteriores al ingreso", () => {
    const crossing = { ...month(7, "30000.00"), from: "2026-07-15", to: "2026-08-14" };
    expect(codes(scenario({ rows: [...months(1, 6, "30000.00"), crossing] }))).toContain("row-crosses-month");
    expect(codes(scenario({ rows: [month(3, "30000.00"), ...months(4, 12, "30000.00")] }, { startDate: "2026-03-16" })))
      .toEqual(["earnings-outside-employment"]);
  });

  it("REG-INV: importes negativos, campos extra, fechas imposibles y filas invertidas", () => {
    const negative = months(1, 12, "30000.00").map((row, index) => index === 0 ? { ...row, ordinary: "-1.00" } : row);
    expect(run(scenario({ rows: negative })).status).toBe("invalid");
    expect(run(scenario({ rows: [{ ...month(1, "30000.00"), from: "2026-02-30" }] })).status).toBe("invalid");
    expect(calculateChristmasSalary({ scenario: { ...scenario(), extra: true }, paymentHistory: { state: "none-paid" } }))
      .toMatchObject({ status: "invalid", issues: [{ code: "unexpected-field", path: "scenario.extra" }] });
    for (const value of [Number.NaN, Number.POSITIVE_INFINITY, "", "30000", "30,000.00", "100000000.01"]) {
      const rows = months(1, 12, "30000.00").map((row, index) => index === 0 ? { ...row, ordinary: value } : row);
      expect(calculateChristmasSalary({ scenario: scenario({ rows: rows as EarningsRow[] }), paymentHistory: { state: "none-paid" } }).status).toBe("invalid");
    }
    const reversed = { ...month(5, "30000.00"), from: "2026-05-31", to: "2026-05-01" };
    expect(codes(scenario({ rows: [...months(1, 4, "30000.00"), reversed, ...months(6, 12, "30000.00")] }))).toEqual(["row-dates-reversed"]);
  });

  it("REG-2027: año o filas fuera de 2026 devuelven cobertura", () => {
    expect(reason({ scenario: scenario({ year: 2027 }), paymentHistory: { state: "none-paid" } })).toBe("coverage");
    const rows2027 = [...months(1, 12, "30000.00"), { ...month(1, "30000.00"), from: "2027-01-01", to: "2027-01-31" }];
    expect(reason({ scenario: scenario({ rows: rows2027 }), paymentHistory: { state: "none-paid" } })).toBe("coverage");
    expect(reason({ scenario: scenario({ year: 2025 }), paymentHistory: { state: "none-paid" } })).toBe("coverage");
    expect(reason({ scenario: scenario({ actualCutoff: "2027-01-15", rows: months(1, 12, "30000.00") }, { exitDate: "2027-01-15" }), paymentHistory: { state: "none-paid" } }))
      .toBe("coverage");
  });

  it("sin devengo real: corte nulo con o sin pronóstico", () => {
    const none = ok(scenario({ actualCutoff: null, rows: [] }));
    expect(none.accrued).toEqual({ amount: "0.00", through: null });
    expect(none.annual).toEqual({ amount: null, reason: "annual-incomplete" });
    const forecastOnly = ok(scenario({ actualCutoff: null, rows: months(1, 12, "50000.00", "forecast") }));
    expect(forecastOnly.accrued.amount).toBe("0.00");
    expect(forecastOnly.annual).toEqual({ amount: "50000.00", basis: "actual+forecast" });
    expect(codes(scenario({ actualCutoff: null, rows: months(1, 11, "50000.00", "forecast") }))).toEqual(["earnings-gap"]);
    expect(codes(scenario({ actualCutoff: null, rows: [month(1, "1.00")] }))).toEqual(["earnings-after-cutoff"]);
  });

  it("redondeo por componente al centavo, mitad hacia arriba", () => {
    // 12 × 0.01 + 0.06 = 0.18 → 0.015 → 0.02 (half-up)
    const rows = months(1, 12, "0.01").map((row, index) => index === 0 ? { ...row, ordinary: "0.07" } : row);
    expect(ok(scenario({ rows })).accrued.amount).toBe("0.02");
  });
});

describe("L02-OBS-01 — orden de fechas antes de la cobertura de intervalos", () => {
  it("rechaza la salida anterior al ingreso aunque la cobertura quede vacía", () => {
    const input = scenario({ actualCutoff: null, rows: [] }, { startDate: "2026-06-01", exitDate: "2026-05-01" });
    expect(codes(input)).toEqual(["exit-before-hire"]);
  });

  it("una salida anterior al ingreso nunca devuelve ok por conjunto vacío", () => {
    const vacuous = scenario({ actualCutoff: "2026-05-01", rows: [] }, { startDate: "2026-06-01", exitDate: "2026-05-01" });
    const result = run(vacuous);
    expect(result.status).toBe("invalid");
    expect(codes(vacuous)).toEqual(["exit-before-hire", "cutoff-outside-employment"]);
  });

  it("rechaza cortes fuera del empleo, antes del ingreso o después de la salida", () => {
    expect(codes(scenario({ actualCutoff: "2026-02-28", rows: [] }, { startDate: "2026-03-01" }))).toEqual(["cutoff-outside-employment"]);
    expect(codes({ ...reg10, actualCutoff: "2026-08-20" })).toEqual(["cutoff-outside-employment"]);
  });

  it("un empleo sin solapamiento con 2026 es cobertura, no ok", () => {
    expect(reason({ scenario: scenario({ actualCutoff: "2025-06-30", rows: [] }, { startDate: "2020-01-01", exitDate: "2025-06-30" }), paymentHistory: { state: "none-paid" } }))
      .toBe("coverage");
    expect(reason({ scenario: scenario({ actualCutoff: null, rows: [] }, { startDate: "2027-02-01" }), paymentHistory: { state: "none-paid" } }))
      .toBe("coverage");
    expect(reason({ scenario: scenario({ actualCutoff: "2025-12-31", rows: [] }), paymentHistory: { state: "none-paid" } })).toBe("coverage");
  });

  it("precedencia determinista: orden > filas > salida > cobertura > intervalos > variantes", () => {
    // Ordering issues win over row structure and exit consistency.
    const reversed = { ...month(8, "15000.00"), from: "2026-08-14", to: "2026-08-01" };
    expect(codes({ ...reg10, actualCutoff: "2026-08-10", rows: [...months(1, 7, "30000.00"), reversed] })).toEqual(["row-dates-reversed"]);
    // Row structure wins over exit consistency.
    const unconfirmed = { ...month(8, "0.00"), to: "2026-08-14" };
    expect(codes({ ...reg10, actualCutoff: "2026-08-10", rows: [...months(1, 7, "30000.00"), unconfirmed] })).toEqual(["unconfirmed-zero"]);
    // REG-10B: exit consistency wins over interval coverage (the August row also passes the 10th).
    expect(codes({ ...reg10, actualCutoff: "2026-08-10" })).toEqual(["cutoff-must-equal-exit"]);
    expect(codes({ ...reg10, actualCutoff: null })).toEqual(["cutoff-must-equal-exit"]);
    // Exit consistency wins over coverage.
    expect(codes(scenario({ year: 2027, actualCutoff: "2026-08-10", rows: reg10Rows }, { exitDate: "2026-08-14" })))
      .toEqual(["cutoff-must-equal-exit"]);
    // Coverage wins over interval gaps that would be evaluated against the wrong year.
    expect(reason({ scenario: scenario({ year: 2027, rows: months(1, 6, "30000.00") }), paymentHistory: { state: "none-paid" } })).toBe("coverage");
    // Interval invalids win over unsupported variants.
    expect(codes(scenario({ rows: months(1, 6, "30000.00") }, { regime: "other" }))[0]).toBe("earnings-gap");
    // Interval issue order within the stage.
    const mixed = scenario({ rows: [month(3, "1.00"), ...months(5, 12, "30000.00"), month(12, "1.00")] }, { startDate: "2026-03-16" });
    expect(codes(mixed)).toEqual(["earnings-outside-employment", "earnings-overlap", "earnings-gap"]);
  });
});

describe("plantilla de filas para el formulario", () => {
  it("divide el empleo de 2026 por mes y por corte real", async () => {
    const { earningsRowTemplate } = await import("@/domain/labor/christmas");
    const exit = earningsRowTemplate({ startDate: "2026-03-16", exitDate: "2026-05-10", actualCutoff: "2026-05-10", includeForecast: false });
    expect(exit).toEqual([
      { from: "2026-03-16", to: "2026-03-31", kind: "actual" },
      { from: "2026-04-01", to: "2026-04-30", kind: "actual" },
      { from: "2026-05-01", to: "2026-05-10", kind: "actual" },
    ]);
    const split = earningsRowTemplate({ startDate: "2020-01-01", exitDate: null, actualCutoff: "2026-11-14", includeForecast: true });
    expect(split).toHaveLength(13);
    expect(split.slice(-3)).toEqual([
      { from: "2026-11-01", to: "2026-11-14", kind: "actual" },
      { from: "2026-11-15", to: "2026-11-30", kind: "forecast" },
      { from: "2026-12-01", to: "2026-12-31", kind: "forecast" },
    ]);
    expect(earningsRowTemplate({ startDate: "2020-01-01", exitDate: null, actualCutoff: null, includeForecast: true })).toHaveLength(12);
    expect(earningsRowTemplate({ startDate: "2020-01-01", exitDate: null, actualCutoff: null, includeForecast: false })).toEqual([]);
    expect(earningsRowTemplate({ startDate: "2027-01-01", exitDate: null, actualCutoff: null, includeForecast: true })).toEqual([]);
    expect(earningsRowTemplate({ startDate: "2026-02-30", exitDate: null, actualCutoff: null, includeForecast: true })).toEqual([]);
    expect(earningsRowTemplate({ startDate: "2020-01-01", exitDate: "2027-03-01", actualCutoff: "2027-03-01", includeForecast: false })).toHaveLength(12);
    // A template built from valid dates is accepted by the engine once amounts are entered.
    const rows = split.map((row) => ({ ...row, ordinary: "1000.00", ordinaryCommissions: "0.00", zeroConfirmed: false }));
    expect(reason({ scenario: scenario({ actualCutoff: "2026-11-14", rows }), paymentHistory: { state: "none-paid" } })).toBe("forecast-requires-closed-month");
  });
});
