import { FiscalDecimal, quantizeMoney } from "../money";
import { laborParameters } from "../regulations/labor-rules";
import { trace, type LaborIssue } from "./contracts";
import { addDays, dayIndex, thresholdPosition } from "./dates";
import type { ParsedTermination } from "./termination-input";
import type { Boundary, Entitlement, ZeroReason } from "./termination-result";

const noticeRules = trace(["LAB-PRE-PLAZOS", "LAB-PRE-PAGO", "LAB-SDP-TERM", "TAX-PREST", "LAB-FECHA", "LAB-REDONDEO"]);
const severanceRules = trace(["LAB-CES-DIAS", "LAB-ANT", "LAB-SDP-TERM", "TAX-PREST", "LAB-FECHA", "LAB-REDONDEO"]);
const tax = { isrExempt: true, tssContributory: false } as const;

function zero(zeroReason: ZeroReason) {
  return { state: "zero", gross: "0.00", zeroReason, ...tax } as const;
}

function baseContradiction(): { state: "invalid"; issues: LaborIssue[] } {
  return { state: "invalid", issues: [{ code: "termination-base-contradiction", path: "terminationBase" }] };
}

function valueDays(days: number, salary: string) {
  const gross = quantizeMoney(new FiscalDecimal(salary).times(days).div(laborParameters.dailySalaryDivisor)).toFixed(2);
  return gross === "0.00" ? zero("rounded-to-cent-zero") : { state: "valued", gross, ...tax } as const;
}

function noticeBracket(start: string, end: string) {
  const [three, six, year] = [3, 6, 12].map((months) => thresholdPosition(start, end, months));
  const scale = laborParameters.noticeDays;
  if ([three, six, year].includes("ambiguous")) return null;
  if (three === "before") return 0;
  if (six !== "after") return scale.fromThreeMonths;
  if (year !== "after") return scale.overSixMonths;
  return scale.overOneYear;
}

export function noticeEntitlement(data: ParsedTermination, salary: string | null, contradictoryBase: boolean): Entitlement {
  const { notice, startDate, exerciseDate, endDate } = data;
  const elapsed = dayIndex(endDate) - dayIndex(exerciseDate);
  if ((notice.state === "omitted" && elapsed !== 0) || (notice.state === "given" && notice.verifiedDays > elapsed)) {
    return { state: "invalid", issues: [{ code: "notice-dates-conflict", path: "notice" }], ...noticeRules };
  }
  const requiredDays = noticeBracket(startDate, endDate);
  const earlierDays = notice.state === "omitted" ? requiredDays : noticeBracket(startDate, addDays(exerciseDate, -1));
  const verifiedDays = notice.state === "given" ? notice.verifiedDays : notice.state === "omitted" ? 0 : null;
  const detail = { requiredDays, verifiedDays, days: null, compensableDays: null, ...noticeRules };
  const termsConfirmed = notice.state === "given" && notice.obligationsContinued === "yes" && notice.specialArrangement === "no";
  if (requiredDays === earlierDays && requiredDays !== null) {
    if (requiredDays === 0) return { ...detail, ...zero("below-three-months"), days: 0, compensableDays: 0 };
    if (notice.state === "given" && termsConfirmed && notice.verifiedDays >= requiredDays) {
      return { ...detail, ...zero("notice-satisfied"), days: 0, compensableDays: 0 };
    }
  }
  if (contradictoryBase) return { ...detail, ...baseContradiction() };
  if (requiredDays === null || earlierDays === null) return { ...detail, state: "unavailable", reason: "date-convention-edge" };
  if (notice.state === "unknown") return { ...detail, state: "unavailable", reason: "notice-unknown" };
  if (earlierDays !== requiredDays) return { ...detail, state: "unavailable", reason: "notice-threshold-crossing" };
  if (notice.state === "given") {
    return { ...detail, state: "unavailable", reason: termsConfirmed ? "insufficient-notice-unverified" : "notice-terms-unverified" };
  }
  if (salary === null) return { ...detail, state: "unavailable", reason: "termination-base-unverified" };
  return { ...detail, ...valueDays(requiredDays, salary), days: requiredDays, compensableDays: requiredDays };
}

type SeveranceBand =
  | { days: number; completedYears: number; remainderBand?: "at-most-three" | "over-three-under-six" | "over-six" }
  | { boundary: Boundary }
  | { dateEdge: true };

function severanceBand(start: string, end: string): SeveranceBand {
  const scale = laborParameters.severanceDays;
  const position = (months: number) => thresholdPosition(start, end, months);
  const yearsByCalendar = Number(addDays(end, 1).slice(0, 4)) - Number(start.slice(0, 4));
  const yearPosition = position(12 * yearsByCalendar);
  if (yearPosition === "ambiguous") return { dateEdge: true };
  const completedYears = yearPosition === "before" ? yearsByCalendar - 1 : yearsByCalendar;

  if (completedYears === 0) {
    const three = position(3);
    const six = position(6);
    if (three === "ambiguous" || six === "ambiguous") return { dateEdge: true };
    if (six === "exact") return { boundary: "initial-six-months" };
    const days = three === "before" ? 0 : six === "before" ? scale.fromThreeMonths : scale.overSixMonths;
    return { days, completedYears };
  }
  // The calendar candidate may be next year's anniversary. Compare actual service.
  const exactYear = position(12 * completedYears) === "exact";
  if (exactYear && completedYears === 1) return { boundary: "one-year" };
  if (exactYear && completedYears === 5) return { boundary: "five-years" };

  const three = position(12 * completedYears + 3);
  const six = position(12 * completedYears + 6);
  if (three === "ambiguous" || six === "ambiguous") return { dateEdge: true };
  if (six === "exact") return { boundary: "remainder-six-months" };
  const perYear = completedYears < 5 ? scale.perYearThroughFive : scale.perYearOverFive;
  const base = completedYears * perYear;
  if (three !== "after") return { days: base, completedYears, remainderBand: "at-most-three" };
  if (six === "before") return { days: base + scale.fromThreeMonths, completedYears, remainderBand: "over-three-under-six" };
  return { days: base + scale.overSixMonths, completedYears, remainderBand: "over-six" };
}

export function severanceEntitlement(data: ParsedTermination, salary: string | null, contradictoryBase: boolean): Entitlement {
  const band = severanceBand(data.startDate, data.endDate);
  if ("days" in band && band.days === 0) return { ...severanceRules, ...band, ...zero("below-three-months") };
  if (contradictoryBase) return { ...severanceRules, ...baseContradiction() };
  if ("dateEdge" in band) return { ...severanceRules, state: "unavailable", reason: "date-convention-edge" };
  if (salary === null) return { ...severanceRules, state: "unavailable", reason: "termination-base-unverified" };
  if ("boundary" in band) return { ...severanceRules, ...band, state: "blocked", decisionId: "D-02" };
  return { ...severanceRules, ...band, ...valueDays(band.days, salary) };
}
