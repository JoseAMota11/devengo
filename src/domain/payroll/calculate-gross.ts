import type Decimal from "decimal.js";
import { CENT, FiscalDecimal } from "../money";
import { MONTHS, monthlyIsr } from "../taxes/salary-isr";
import { payrollAmounts, payrollEstimate, unroundedTaxableBase } from "./calculate-payroll";
import type { PayrollEstimate } from "./calculate-payroll";
import { invalidPayroll, inversePayrollInput, MAX_PAYROLL_AMOUNT, validatePayrollContext } from "./contracts";
import type { InvalidPayroll, NoPayrollSolution, UnsupportedPayroll } from "./contracts";
import { selectPayrollRules } from "./coverage";
import type { PayrollRules } from "./coverage";

const maximum = new FiscalDecimal(MAX_PAYROLL_AMOUNT);
const zero = new FiscalDecimal("0.00");

// For a nondecreasing predicate on a cent grid, return the first passing point,
// or one cent beyond the interval if every point fails.
function firstCent(low: Decimal, high: Decimal, passes: (value: Decimal) => boolean) {
  let left = low;
  let right = high.plus(CENT);
  while (left.lt(right)) {
    const middle = left.plus(right).times(50).floor().div(100);
    if (passes(middle)) right = middle;
    else left = middle.plus(CENT);
  }
  return left;
}

function minimumGrossForTarget(target: Decimal, minimum: Decimal, rules: PayrollRules) {
  let best: Decimal | null = null;

  for (const bracket of rules.isrScale.brackets) {
    const from = new FiscalDecimal(bracket.from).times(100).div(MONTHS).ceil().div(100);
    const through = bracket.through === null
      ? maximum
      : new FiscalDecimal(bracket.through).times(100).div(MONTHS).floor().div(100);

    // Within a bracket, raising B by one cent raises rounded ISR by at most one cent.
    const requiredBase = firstCent(from, through, (base) => base.minus(monthlyIsr(base, bracket)).gte(target));
    if (requiredBase.gt(through)) continue;

    const upperGross = best === null ? maximum : best.minus(CENT);
    const firstPossible = firstCent(
      minimum, upperGross,
      (gross) => unroundedTaxableBase(gross, rules).gte(requiredBase.minus(CENT)),
    );

    // The two rounded contributions shift the base by at most one cent.
    // B0 grows by >= 0.9409 cents per gross cent. See CALCULATION_SPEC for the five-point bound.
    const lastCandidate = FiscalDecimal.min(upperGross, firstPossible.plus("0.04"));
    for (let candidate = firstPossible; candidate.lte(lastCandidate); candidate = candidate.plus(CENT)) {
      const { monthlyBase, net } = payrollAmounts(candidate, rules);
      if (monthlyBase.gte(requiredBase) && monthlyBase.lte(through) && net.gte(target)) {
        best = candidate;
        break;
      }
    }
  }
  return best;
}

export type InversePayrollResult =
  | { status: "ok"; targetNetMonthly: string; excessNetMonthly: string; payroll: PayrollEstimate }
  | InvalidPayroll
  | UnsupportedPayroll
  | NoPayrollSolution;

export function calculateGrossFromNet(input: unknown): InversePayrollResult {
  const parsed = inversePayrollInput.safeParse(input);
  if (!parsed.success) return invalidPayroll(parsed.error);

  const { date, context, targetNetMonthly } = parsed.data;
  const rules = selectPayrollRules(date);
  if (!rules) return { status: "unsupported", reason: "date-outside-coverage" };

  const eligibility = validatePayrollContext(context);
  if (eligibility.status !== "ok") return eligibility;

  const target = new FiscalDecimal(targetNetMonthly);
  const gross = target.isZero() ? zero : minimumGrossForTarget(target, eligibility.minimumGross, rules);
  if (gross === null) {
    return { status: "no-solution", reason: "target-unreachable-in-range", maximumGrossMonthly: MAX_PAYROLL_AMOUNT };
  }

  const payroll = payrollEstimate(date, gross, eligibility.estimateContext, rules);
  return {
    status: "ok",
    targetNetMonthly,
    excessNetMonthly: new FiscalDecimal(payroll.netMonthly).minus(target).toFixed(2),
    payroll,
  };
}
