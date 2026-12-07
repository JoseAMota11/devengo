import { z } from "zod";
import type Decimal from "decimal.js";
import { FiscalDecimal, quantizeMoney } from "../money";
import { calculateGrossFromNet } from "../payroll/calculate-gross";
import { calculatePayroll } from "../payroll/calculate-payroll";
import { invalidPayroll, money, ordinaryPayrollInput } from "../payroll/contracts";

const rate = z.string().regex(/^-?(?:0|[1-9]\d{0,8})\.\d{2}$/, "Usa un porcentaje con hasta dos decimales.");

export const raiseInput = ordinaryPayrollInput.extend({
  change: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("amount"), value: money }),
    z.strictObject({ kind: z.literal("percent"), value: rate.refine((value) => new FiscalDecimal(value).gte(0), "El aumento debe ser mayor o igual a cero.") }),
    z.strictObject({ kind: z.literal("target"), value: money }),
  ]),
  inflation: rate.refine((value) => new FiscalDecimal(value).gt(-100), "La inflación debe ser mayor que −100 %.").nullable(),
  monthlyExpenses: money.nullable(),
});

function rounded(value: Decimal) {
  const amount = quantizeMoney(value);
  return amount.isZero() ? "0.00" : amount.toFixed(2);
}

function changeBetween(before: string, after: string) {
  const base = new FiscalDecimal(before);
  const change = new FiscalDecimal(after).minus(base);
  return {
    amount: rounded(change),
    percent: base.gt(0) ? rounded(change.times(100).div(base)) : null,
  };
}

export function compareRaise(input: unknown) {
  const parsed = raiseInput.safeParse(input);
  if (!parsed.success) return invalidPayroll(parsed.error);

  const { date, context, grossMonthly, change, inflation, monthlyExpenses } = parsed.data;
  const before = calculatePayroll({ date, context, grossMonthly });
  if (before.status !== "ok") return before;

  const inverse = change.kind === "target" ? calculateGrossFromNet({ date, context, targetNetMonthly: change.value }) : null;
  if (inverse && inverse.status !== "ok") return inverse;

  const gross = new FiscalDecimal(grossMonthly);
  const after = inverse?.payroll ?? calculatePayroll({
    date, context,
    grossMonthly: rounded(change.kind === "percent"
      ? gross.times(new FiscalDecimal(change.value).div(100).plus(1)) : gross.plus(change.value)),
  });
  if (after.status !== "ok") return after;

  const grossChange = changeBetween(before.grossMonthly, after.grossMonthly);
  const netChange = changeBetween(before.netMonthly, after.netMonthly);
  const deductionsChange = changeBetween(before.totalDeductionsMonthly, after.totalDeductionsMonthly).amount;
  const inflationFactor = inflation === null ? null : new FiscalDecimal(inflation).div(100).plus(1);
  const netInBasePrices = inflationFactor === null ? null : new FiscalDecimal(after.netMonthly).div(inflationFactor);
  const baseNet = new FiscalDecimal(before.netMonthly);

  return {
    status: "ok" as const,
    before, after, grossChange, netChange, deductionsChange,
    marginalDeductionsPercent: grossChange.amount === "0.00"
      ? null : rounded(new FiscalDecimal(deductionsChange).times(100).div(grossChange.amount)),
    objective: inverse && { target: inverse.targetNetMonthly, excess: inverse.excessNetMonthly },
    real: netInBasePrices === null ? null : {
      net: rounded(netInBasePrices),
      percent: baseNet.gt(0) ? rounded(netInBasePrices.div(baseNet).minus(1).times(100)) : null,
    },
    savings: monthlyExpenses === null ? null : {
      before: rounded(baseNet.minus(monthlyExpenses)),
      after: rounded(new FiscalDecimal(after.netMonthly).minus(monthlyExpenses)),
    },
  };
}
