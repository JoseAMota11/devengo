import { FiscalDecimal, quantizeMoney } from "../money";
import { projectAnnualWithChristmas } from "./annual-christmas";

export function calculateChristmasProvision(raw: unknown) {
  const annual = projectAnnualWithChristmas(raw);
  if (annual.status !== "complete") return annual;

  const entitlement = new FiscalDecimal(annual.christmas.amount);
  const allocations = Array.from({ length: 12 }, (_, index) => {
    const cumulative = quantizeMoney(entitlement.times(index + 1).div(12));
    const previous = quantizeMoney(entitlement.times(index).div(12));
    return { month: index + 1, amount: cumulative.minus(previous).toFixed(2) };
  });
  return { status: "complete" as const, christmas: annual.christmas, warnings: annual.warnings, allocations };
}
