import { FiscalDecimal, quantizeMoney } from "../money";

export function averageWeeklyAmount(annual: string) {
  return quantizeMoney(new FiscalDecimal(annual).div(52)).toFixed(2);
}

export function equivalentMonthlyAmount(monthly: string, frequency: "biweekly" | "weekly") {
  const amount = new FiscalDecimal(monthly);
  return frequency === "biweekly"
    ? quantizeMoney(amount.div(2)).toFixed(2)
    : averageWeeklyAmount(amount.times(12).toFixed());
}
