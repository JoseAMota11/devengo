import { describe, expect, it } from "vitest";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { calculateGrossFromNet } from "@/domain/payroll/calculate-gross";
import { projectOrdinaryPayroll } from "@/domain/payroll/project-payroll";

const context = {
  contributory: true, singleEmployer: true, fullMonth: true, fixedCashSalary: true,
  residentOrDomiciled: true, contributionBaseMatchesGross: true,
  estimateMode: "standard", sectorMinimumMonthly: null,
};
const salary = { date: "2026-02-01", grossMonthly: "50000.00", context };
const incentive = { kind: "performance-incentive", amount: "10000.00", reportedAsOtherRemuneration: true };
const commission = { kind: "commission", amount: "10000.00" };
const overtime = { kind: "paid-overtime", amount: "10000.00" };

describe("S03 · nómina directa con un incentivo clasificado", () => {
  it("incluye el incentivo una vez en el ISR y mantiene las bases de AFP y SFS", () => {
    expect(calculatePayroll({ ...salary, additionalItems: [incentive] })).toMatchObject({
      status: "ok", grossMonthly: "60000.00", netMonthly: "53440.15",
      components: { afp: { base: "50000.00", amount: "1435.00" }, sfs: { base: "50000.00", amount: "1520.00" },
        isr: { monthlyBase: "57045.00", amount: "3604.85" } },
      additionalItems: [{ kind: incentive.kind, ruleId: "ISR-ADIC-PERFORMANCE-INCENTIVE", sourceIds: ["S04", "S09", "S11"] }],
    });
  });

  it("combina las tres partidas sin repetir el incentivo en la base cotizable", () => {
    expect(calculatePayroll({ ...salary, additionalItems: [commission, overtime, incentive] })).toMatchObject({
      status: "ok", grossMonthly: "80000.00", netMonthly: "68757.56",
      components: { afp: { base: "60000.00", amount: "1722.00" }, sfs: { base: "60000.00", amount: "1824.00" },
        isr: { monthlyBase: "76454.00", amount: "7696.44" } },
    });
    expect(calculatePayroll({
      ...salary, additionalItems: [commission, overtime, incentive, { kind: "union-dues", amount: "1500.00", authorizedInWriting: true }],
    })).toMatchObject({ status: "ok", netMonthly: "67257.56" });
  });

  it.each([
    { date: "2026-01-31", afp: "12441.34", sfs: "6589.14", net: "379644.20" },
    { date: "2026-02-01", afp: "13330.00", sfs: "7059.79", net: "378624.72" },
  ])("mantiene los topes del $date al combinar las tres partidas", ({ date, afp, sfs, net }) => {
    expect(calculatePayroll({
      ...salary, date, grossMonthly: "450000.00", additionalItems: [{ ...commission, amount: "30000.00" }, { ...overtime, amount: "20000.00" }, incentive],
    })).toMatchObject({ status: "ok", netMonthly: net, components: { afp: { amount: afp }, sfs: { amount: sfs } } });
  });

  it.each([
    { additionalItems: [{ kind: incentive.kind, amount: incentive.amount }] },
    { additionalItems: [{ ...incentive, reportedAsOtherRemuneration: false }] },
    { additionalItems: [{ ...incentive, kind: "bonus" }] },
    { additionalItems: [incentive, incentive] },
  ])("rechaza una clasificación no confirmada, desconocida o duplicada", ({ additionalItems }) => {
    expect(calculatePayroll({ ...salary, additionalItems })).toMatchObject({ status: "invalid" });
  });

  it("limita el incentivo al directo de 2026 con sueldo fijo positivo", () => {
    expect(calculatePayroll({ ...salary, grossMonthly: "0.00", additionalItems: [incentive] })).toMatchObject({ status: "invalid" });
    expect(calculatePayroll({ ...salary, date: "2027-01-01", additionalItems: [incentive] }))
      .toEqual({ status: "unsupported", reason: "date-outside-coverage" });
    expect(calculateGrossFromNet({ date: salary.date, context, targetNetMonthly: "50000.00", additionalItems: [incentive] }))
      .toMatchObject({ status: "invalid" });
    expect(projectOrdinaryPayroll({
      context, grossMonthly: "50000.00", horizon: { type: "calendar-year", year: 2026 }, additionalItems: [incentive],
    })).toMatchObject({ status: "invalid" });
  });
});
