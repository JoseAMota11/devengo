import { contributionCaps, isrScales } from "../regulations/payroll-rules";
import type { Period } from "../regulations/payroll-rules";

function covers(period: Period, date: string) {
  return date >= period.from && (period.untilExclusive === null || date < period.untilExclusive);
}

// Combined product coverage. A legally open TSS interval may outlast this coverage.
export const payrollCoverage = {
  from: "2026-01-01",
  untilExclusive: "2027-01-01",
} as const satisfies Period;

// Move back one civil day from the exclusive boundary, using UTC only for date arithmetic.
const lastCoveredDate = new Date(Date.parse(payrollCoverage.untilExclusive) - 86_400_000)
  .toISOString().slice(0, 10);

export function initialPayrollDate(today: string) {
  return !today || covers(payrollCoverage, today) ? today : lastCoveredDate;
}

export function selectPayrollRules(date: string) {
  if (!covers(payrollCoverage, date)) return null;

  const caps = contributionCaps.find(({ period }) => covers(period, date));
  const isrScale = isrScales.find(({ period }) => covers(period, date));
  return caps && isrScale ? { caps, isrScale } : null;
}

export type PayrollRules = NonNullable<ReturnType<typeof selectPayrollRules>>;
