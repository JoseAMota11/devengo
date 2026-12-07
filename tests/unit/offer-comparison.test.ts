import { describe, expect, it } from "vitest";
import { compareOffers } from "@/domain/simulations/compare-offers";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";

const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true,
  estimateMode: "standard", sectorMinimumMonthly: null,
} satisfies DirectPayrollInput["context"];

const first = {
  grossMonthly: "50000.00", netCashBenefitMonthly: "2500.00",
  nonCashBenefitMonthly: "4000.00", expensesMonthly: "3500.00",
  possibleNetBonus: "8000.00", workHoursWeekly: "40", commuteHoursWeekly: "5",
};

const second = {
  grossMonthly: "500000.00", netCashBenefitMonthly: "1750.00",
  nonCashBenefitMonthly: "9000.00", expensesMonthly: "8250.00",
  possibleNetBonus: "12000.00", workHoursWeekly: "44", commuteHoursWeekly: "8",
};

const input = { a: first, b: second, context, date: "2026-02-01", horizon: "calendar-year" } as const;

function requireComparison(result: ReturnType<typeof compareOffers>) {
  expect(result.status).toBe("ok");
  if (result.status !== "ok") throw new Error("Se esperaba una comparación válida.");
  return result;
}

// Importes de nómina ORD-02/04/05 y PROY-01/02. Composición y expectativas
// de S01 calculadas de forma independiente, ver CALCULATION_SPEC §3.
describe("S01 · comparación de ofertas", () => {
  it("reconcilia efectivo mensual, año calendario, beneficio en especie y bono único", () => {
    const { a, b, deltas } = requireComparison(compareOffers(input));
    expect(a.monthly).toEqual({
      gross: "50000.00", net: "45191.00", netCashBenefit: "2500.00",
      nonCashBenefit: "4000.00", expenses: "3500.00", available: "44191.00",
    });
    expect(b.monthly).toEqual({
      gross: "500000.00", net: "371124.72", netCashBenefit: "1750.00",
      nonCashBenefit: "9000.00", expenses: "8250.00", available: "364624.72",
    });
    expect(a.horizonCash).toEqual({
      gross: "600000.00", net: "542292.00", netCashBenefit: "30000.00",
      nonCashBenefit: "48000.00", expenses: "42000.00", available: "530292.00",
    });
    expect(b.horizonCash).toEqual({
      gross: "6000000.00", net: "4454516.12", netCashBenefit: "21000.00",
      nonCashBenefit: "108000.00", expenses: "99000.00", available: "4376516.12",
    });
    expect(deltas).toEqual({
      monthly: { amount: "320433.72", percent: "725.11" },
      horizon: { amount: "3846224.12", percent: "725.30" },
    });
    expect(a.hourly).toEqual({ work: "254.95", withCommute: "226.62" });
    expect(b.hourly).toEqual({ work: "1912.37", withCommute: "1618.16" });
    expect([a.withPossibleBonus, b.withPossibleBonus]).toEqual(["538292.00", "4388516.12"]);
    expect([a.christmasPay, b.christmasPay]).toEqual([null, null]);
  });

  it("aplica la fecha civil exacta y conserva la vigencia mensual de enero en el año", () => {
    const january = requireComparison(compareOffers({ ...input, date: "2026-01-31" }));
    expect(january.b.monthly.net).toBe("372144.20");
    expect(january.b.horizonCash.net).toBe("4454516.12");
  });

  it("limita el subtotal al intervalo cubierto y evita imputar el bono en 2027", () => {
    const { a, b, deltas } = requireComparison(compareOffers({
      ...input, date: "2026-12-31", horizon: "rolling-12-months",
    }));
    expect(a.period).toEqual({ type: "rolling-12-months", from: "2026-12", through: "2027-11" });
    expect(a.coveredMonths).toEqual(["2026-12"]);
    expect(b.coveredMonths).toEqual(["2026-12"]);
    expect(b.horizonCash).toEqual(b.monthly);
    expect(deltas.horizon).toEqual({ amount: "320433.72", percent: "725.11" });
    expect([a.withPossibleBonus, b.withPossibleBonus]).toEqual([null, null]);
    expect(b.possibleNetBonus).toBe("12000.00");
  });

  it("distingue cero y ausencia de horas y no calcula porcentaje con base A cero o negativa", () => {
    const zero = { ...first, expensesMonthly: "47691.00", workHoursWeekly: "0" };
    const { a, b, deltas } = requireComparison(compareOffers({
      ...input, a: zero, b: { ...second, workHoursWeekly: null, commuteHoursWeekly: null },
    }));
    expect(a.monthly.available).toBe("0.00");
    expect(deltas.monthly).toEqual({ amount: "364624.72", percent: null });
    expect(a.hourly).toEqual({ work: null, withCommute: null });
    expect(b.hourly).toEqual({ work: null, withCommute: null });

    const negative = requireComparison(compareOffers({
      ...input, a: { ...zero, expensesMonthly: "47692.00", workHoursWeekly: "40", commuteHoursWeekly: null },
    }));
    expect(negative.a.monthly.available).toBe("-1.00");
    expect(negative.a.hourly).toEqual({ work: "-0.01", withCommute: null });
    expect(negative.deltas.horizon).toEqual({ amount: "4376528.12", percent: null });
  });

  it("conserva diferencias negativas y redondea un porcentaje próximo a cero sin signo residual", () => {
    const result = requireComparison(compareOffers({
      ...input, a: { ...first, commuteHoursWeekly: "0.00" }, b: { ...first, expensesMonthly: "3500.01" },
    }));
    expect(result.a.hourly).toEqual({ work: "254.95", withCommute: "254.95" });
    expect(result.deltas.monthly).toEqual({ amount: "-0.01", percent: "0.00" });
  });

  it.each([
    { expense: "47691.00", work: "0.00", withCommute: "0.00" },
    { expense: "47691.25", work: "0.00", withCommute: "0.00" },
    { expense: "47691.26", work: "-0.01", withCommute: "0.00" },
    { expense: "47691.51", work: "-0.01", withCommute: "0.00" },
    { expense: "47691.52", work: "-0.01", withCommute: "-0.01" },
  ])("S01-REV-B1 normaliza el cero al centavo con gasto de $expense", ({ expense, work, withCommute }) => {
    // Disponible = 47691 − gasto. Con 12 h de trabajo y 12 h de traslado,
    // los divisores mensuales son 52 y 104 h. Los empates son −0.26 y −0.52.
    const { a } = requireComparison(compareOffers({
      ...input, a: { ...first, expensesMonthly: expense, workHoursWeekly: "12", commuteHoursWeekly: "12" },
    }));
    expect(a.hourly).toEqual({ work, withCommute });
  });

  it.each([
    { work: "120.10", commute: "47.89", expectedWithCommute: "60.71" },
    { work: "120.10", commute: "47.90", expectedWithCommute: "60.70" },
    { work: "168", commute: null, expectedWithCommute: null },
    { work: null, commute: "168", expectedWithCommute: null },
  ])("S01-REV-B2 acepta $work y $commute horas dentro del límite", ({ work, commute, expectedWithCommute }) => {
    const { a } = requireComparison(compareOffers({
      ...input, a: { ...first, workHoursWeekly: work, commuteHoursWeekly: commute },
    }));
    expect(a.hourly.withCommute).toBe(expectedWithCommute);
  });

  it("S01-REV-B2 rechaza 168.01 horas en cada oferta e identifica ambas", () => {
    expect(compareOffers({
      ...input,
      a: { ...first, workHoursWeekly: "120.10", commuteHoursWeekly: "47.91" },
      b: { ...second, workHoursWeekly: "168", commuteHoursWeekly: "0.01" },
    })).toEqual({
      status: "invalid",
      issues: ["a", "b"].map((path) => ({
        path,
        message: "Las horas de trabajo y traslado juntas no pueden superar las 168 horas de una semana.",
      })),
    });
  });

  it.each([
    { date: "2025-12-31" }, { date: "2027-01-01" },
    { date: "2027-01-01", horizon: "rolling-12-months" },
  ])("bloquea fechas sin cobertura %o", (override) => {
    expect(compareOffers({ ...input, ...override })).toEqual({ status: "unsupported", reason: "date-outside-coverage" });
  });

  it("bloquea contextos y bases ajenos a las reglas admitidas del motor", () => {
    expect(compareOffers({ ...input, context: { ...context, fullMonth: false } }))
      .toEqual({ status: "unsupported", reason: "context-outside-coverage" });
    expect(compareOffers({
      ...input, a: second, b: first,
      context: { ...context, estimateMode: "confirmed", sectorMinimumMonthly: "60000.00" },
    })).toEqual({ status: "unsupported", reason: "below-sector-minimum" });
  });

  it.each([
    { date: "2026-02-30" }, { horizon: "2027" }, { a: { ...first, grossMonthly: "" } },
    { a: { ...first, expensesMonthly: "100000000.01" } }, { b: { ...second, expensesMonthly: "-1.00" } },
    { a: { ...first, workHoursWeekly: "168.01" } }, { a: { ...first, workHoursWeekly: "40,5" } },
    { a: { ...first, commuteHoursWeekly: Infinity } }, { b: { ...second, netCashBenefitMonthly: "NaN" } },
    { a: { ...first, possibleNetBonus: "1".repeat(250) } },
    { a: { ...first, additionalItems: [{ kind: "commission", amount: "100.00" }] } },
  ])("rechaza entradas inválidas sin cifras %o", (override) => {
    expect(compareOffers({ ...input, ...override })).toMatchObject({ status: "invalid", issues: expect.any(Array) });
  });
});
