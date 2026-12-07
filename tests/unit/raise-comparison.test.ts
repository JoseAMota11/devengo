import { describe, expect, it } from "vitest";
import { compareRaise } from "@/domain/simulations/compare-raise";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";

const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true, estimateMode: "standard", sectorMinimumMonthly: null,
} satisfies DirectPayrollInput["context"];

const input = { date: "2026-02-01", context, grossMonthly: "50000.00",
  change: { kind: "amount", value: "5000.00" }, inflation: "5.00", monthlyExpenses: "48000.00" };

function successful(result: ReturnType<typeof compareRaise>) {
  if (result.status !== "ok") throw new Error(`Se esperaba éxito, resultado ${result.status}`);
  return result;
}

describe("S02 · aumento, objetivo y poder adquisitivo", () => {
  it.each([{ kind: "amount", value: "5000.00" }, { kind: "percent", value: "10.00" }])(
    "concilia el mismo aumento por $kind", (change) => {
      const result = successful(compareRaise({ ...input, change }));
      expect([result.before.netMonthly, result.after.netMonthly]).toEqual(["45191.00", "49189.83"]);
      expect(result.grossChange).toEqual({ amount: "5000.00", percent: "10.00" });
      expect(result.netChange).toEqual({ amount: "3998.83", percent: "8.85" });
      expect(result.deductionsChange).toBe("1001.17");
      expect(result.marginalDeductionsPercent).toBe("20.02");
      expect(result.real).toEqual({ net: "46847.46", percent: "3.67" });
      expect(result.savings).toEqual({ before: "-2809.00", after: "1189.83" });
    },
  );

  it("alcanza un objetivo inferior al neto actual con el mínimo bruto y cambio negativo", () => {
    const result = successful(compareRaise({
      ...input, grossMonthly: "55000.00", change: { kind: "target", value: "45191.00" },
      inflation: null, monthlyExpenses: null,
    }));
    expect(result.after.grossMonthly).toBe("50000.00");
    expect(result.objective).toEqual({ target: "45191.00", excess: "0.00" });
    expect(result.netChange).toEqual({ amount: "-3998.83", percent: "-8.13" });
    expect(result.real).toBeNull();
    expect(result.savings).toBeNull();
  });

  it("redondea un aumento porcentual de medio centavo antes de estimar la nómina", () => {
    const result = successful(compareRaise({ ...input, grossMonthly: "0.05", change: { kind: "percent", value: "10.00" } }));
    expect(result.after.grossMonthly).toBe("0.06");
  });

  it("mantiene base cero, aumento cero y gastos cero diferenciados de ausencia", () => {
    const result = successful(compareRaise({
      ...input, grossMonthly: "0.00", change: { kind: "amount", value: "0.00" }, monthlyExpenses: "0.00",
    }));
    expect(result.grossChange).toEqual({ amount: "0.00", percent: null });
    expect(result.netChange).toEqual({ amount: "0.00", percent: null });
    expect(result.marginalDeductionsPercent).toBeNull();
    expect(result.real).toEqual({ net: "0.00", percent: null });
    expect(result.savings).toEqual({ before: "0.00", after: "0.00" });
  });

  it.each([
    { inflation: "-2.00", net: "50193.70", percent: "11.07" },
    { inflation: "0.00", net: "49189.83", percent: "8.85" },
    { inflation: "-99.99", net: "491898300.00", percent: "1088387.31" },
  ])("valora el poder adquisitivo con inflación $inflation", ({ inflation, net, percent }) => {
    expect(successful(compareRaise({ ...input, inflation })).real).toEqual({ net, percent });
  });

  it.each([
    { inflation: "-100.00" }, { inflation: "-100.01" }, { monthlyExpenses: "-0.01" },
    { change: { kind: "percent", value: "-0.01" } }, { grossMonthly: "100000000.00" },
    { date: "2026-02-30" }, { date: "2026-02-01", additionalItems: [] },
  ])("bloquea entradas fuera del contrato %o", (overrides) => {
    expect(compareRaise({ ...input, ...overrides })).toMatchObject({ status: "invalid" });
  });

  it("bloquea nómina 2027 y distingue un objetivo inalcanzable", () => {
    expect(compareRaise({ ...input, date: "2027-01-01" })).toEqual({ status: "unsupported", reason: "date-outside-coverage" });
    expect(compareRaise({ ...input, change: { kind: "target", value: "100000000.00" } }))
      .toMatchObject({ status: "no-solution", reason: "target-unreachable-in-range" });
  });
});
