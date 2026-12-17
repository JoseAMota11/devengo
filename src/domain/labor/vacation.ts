import { z } from "zod";
import { FiscalDecimal, quantizeMoney } from "../money";
import { laborParameters, type LaborRuleId } from "../regulations/labor-rules";
import {
  civilDate, invalid, money, schemaInvalid, trace, tri, unsupported, ZERO,
  type LaborBlocked, type LaborInvalid, type LaborIssue, type LaborUnsupported, type Trace,
} from "./contracts";
import { addDays, anniversary, thresholdPosition } from "./dates";

// L02-B — Vacations: one acquired period completed at a reference date, plus the
// first-year proportion on employer desahucio (LAB-VAC-*).

const positiveMoney = money.refine((amount) => amount !== "0.00", "La remuneración habitual debe ser mayor que cero.");

const usage = z.discriminatedUnion("state", [
  z.strictObject({ state: z.literal("wholly-unused") }),
  z.strictObject({ state: z.literal("partially-used"), verifiedRemainingDays: z.int().min(0).max(366) }),
  z.strictObject({ state: z.literal("unknown") }),
]);

export const vacationInput = z.strictObject({
  regime: z.enum(["ordinary", "domestic", "other-special"]),
  contractType: z.enum(["indefinite", "other"]),
  startDate: civilDate,
  assessment: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("termination"), endDate: civilDate, cause: z.enum(["employer-desahucio", "other"]) }),
    z.strictObject({ kind: z.literal("during-employment"), assessmentDate: civilDate }),
  ]),
  habitualMonthlyRemuneration: z.strictObject({ kind: z.literal("fixed-monthly"), monthly: positiveMoney, hasVariablePay: tri }),
  finalPartialPaycheck: money.optional(),
  accrualHistory: z.strictObject({
    state: z.enum(["complete", "unknown"]),
    outstanding: z.array(z.strictObject({
      accrualStart: civilDate.optional(),
      accrualEnd: civilDate.optional(),
      usage,
    })).max(60),
  }),
  actualVacations: z.union([z.array(z.strictObject({ from: civilDate, to: civilDate })).max(200), z.literal("unknown")]),
});

export type VacationInput = z.input<typeof vacationInput>;

export type CalculatedComponent = {
  state: "calculated"; days: number; amount: string; zeroReason?: "not-more-than-five-months";
};
export type VacationComponent = (CalculatedComponent | { state: "not-calculated"; reason: "post-first-year-proportion" }) & {
  ruleIds: LaborRuleId[];
  isrExempt: false;
  tssContributory: true;
  accrualPeriod?: [string, string];
};

export type VacationResult = Trace & {
  status: "ok";
  referenceDate: string;
  dailySalary: string;
  acquired: { kind: "vacation-remuneration" | "cash-compensation"; serviceYear: number; component: VacationComponent } | null;
  proportional: VacationComponent | null;
  serviceYear: number | null;
  subtotalCalculated: string;
  complete: boolean;
  finalPartialPaycheck: string | null;
  taxable: true;
  tssContributory: true;
};

type Period = { accrualStart: string; accrualEnd: string };

// Anchored service year k: [anniversary(12(k-1)), anniversary(12k) - 1]. When an anniversary
// does not exist (29 February), either convention identifies the period (LAB-FECHA), but the
// same convention must anchor both the start and the end: mixed pairs match no convention.
// The first entry is always the adjusted (end-of-month) convention.
function servicePeriods(startDate: string, serviceYear: number): Period[] {
  const first = anniversary(startDate, 12 * (serviceYear - 1));
  const close = anniversary(startDate, 12 * serviceYear);
  const adjusted = { accrualStart: first.adjusted, accrualEnd: addDays(close.adjusted, -1) };
  const overflow = { accrualStart: first.overflow, accrualEnd: addDays(close.overflow, -1) };
  const same = adjusted.accrualStart === overflow.accrualStart && adjusted.accrualEnd === overflow.accrualEnd;
  return same ? [adjusted] : [adjusted, overflow];
}

function matchServiceYear(startDate: string, accrualStart: string, accrualEnd: string) {
  const estimate = Number(accrualStart.slice(0, 4)) - Number(startDate.slice(0, 4)) + 1;
  for (const serviceYear of [estimate - 1, estimate, estimate + 1]) {
    if (serviceYear < 1) continue;
    const matches = servicePeriods(startDate, serviceYear)
      .some((period) => period.accrualStart === accrualStart && period.accrualEnd === accrualEnd);
    if (matches) return serviceYear;
  }
  return null;
}

// Completed anchored periods at a reference date, most recent first. Used by the form to
// offer identifiable periods; the engine still validates whatever is declared.
export function completedServicePeriods(startDate: string, referenceDate: string, limit = 10) {
  const result: { serviceYear: number; accrualStart: string; accrualEnd: string }[] = [];
  if (!civilDate.safeParse(startDate).success || !civilDate.safeParse(referenceDate).success || referenceDate < startDate) {
    return result;
  }
  for (let serviceYear = 1; serviceYear <= 120; serviceYear++) {
    const { accrualStart, accrualEnd } = servicePeriods(startDate, serviceYear)[0]!;
    if (accrualEnd > referenceDate) break;
    result.push({ serviceYear, accrualStart, accrualEnd });
  }
  return result.reverse().slice(0, limit);
}

function legalDays(serviceYear: number) {
  const { fromOneYear, overFiveYears, blockedServiceYear } = laborParameters.vacationDays;
  if (serviceYear === blockedServiceYear) return null;
  return serviceYear < blockedServiceYear ? fromOneYear : overFiveYears;
}

const coverage = laborParameters.coverage;
const componentTraits = { isrExempt: false, tssContributory: true } as const;

// Precedence: schema → missing dates → ordering → period/date consistency → coverage →
// date-convention-edge → unsupported variants → blocked D-02 (documented in CALCULATION_SPEC §4).
export function calculateVacation(input: unknown): VacationResult | LaborInvalid | LaborUnsupported | LaborBlocked {
  const parsed = vacationInput.safeParse(input);
  if (!parsed.success) return schemaInvalid(parsed.error);
  const data = parsed.data;
  const { startDate, assessment, accrualHistory, actualVacations } = data;
  const termination = assessment.kind === "termination";
  const reference = assessment.kind === "termination" ? assessment.endDate : assessment.assessmentDate;
  const vacations = actualVacations === "unknown" ? [] : actualVacations;

  const missing = accrualHistory.outstanding.flatMap((period, index) =>
    period.accrualStart === undefined || period.accrualEnd === undefined
      ? [{ code: "missing-accrual-dates", path: `accrualHistory.outstanding.${index}` }] : []);
  if (missing.length) return invalid(missing);
  const periods = accrualHistory.outstanding.map((period) => ({
    ...period, accrualStart: period.accrualStart!, accrualEnd: period.accrualEnd!,
  }));

  const ordering: LaborIssue[] = [];
  if (reference < startDate) ordering.push({ code: "reference-before-hire", path: termination ? "assessment.endDate" : "assessment.assessmentDate" });
  periods.forEach((period, index) => {
    if (period.accrualEnd < period.accrualStart) ordering.push({ code: "accrual-dates-reversed", path: `accrualHistory.outstanding.${index}` });
  });
  vacations.forEach((range, index) => {
    if (range.to < range.from) ordering.push({ code: "vacation-dates-reversed", path: `actualVacations.${index}` });
  });
  if (ordering.length) return invalid(ordering);

  const consistency: LaborIssue[] = [];
  const serviceYears = periods.map((period, index) => {
    const path = `accrualHistory.outstanding.${index}`;
    const serviceYear = matchServiceYear(startDate, period.accrualStart, period.accrualEnd);
    if (serviceYear === null) {
      consistency.push({ code: "accrual-period-mismatch", path });
      return null;
    }
    if (period.accrualEnd > reference) consistency.push({ code: "accrual-not-completed", path });
    if (period.usage.state === "partially-used") {
      const maximum = legalDays(serviceYear) ?? laborParameters.vacationDays.overFiveYears;
      const remaining = period.usage.verifiedRemainingDays;
      if (remaining <= 0 || remaining >= maximum) consistency.push({ code: "remaining-days-out-of-range", path: `${path}.usage` });
    }
    return serviceYear;
  });
  vacations.forEach((range, index) => {
    if (range.from < startDate || range.to > reference) consistency.push({ code: "vacation-dates-out-of-range", path: `actualVacations.${index}` });
  });
  if (consistency.length) return invalid(consistency);

  if (reference < coverage.from || reference >= coverage.untilExclusive) return unsupported("coverage", ["LAB-VAC-PER"]);

  const monthThresholds: number[] = termination ? [...laborParameters.proportionalScale.map(({ moreThanMonths }) => moreThanMonths), 12] : [];
  const closeThresholds = serviceYears.map((serviceYear) => 12 * serviceYear!);
  if ([...monthThresholds, ...closeThresholds].some((months) => thresholdPosition(startDate, reference, months) === "ambiguous")) {
    return unsupported("date-convention-edge", ["LAB-FECHA"]);
  }

  if (data.regime !== "ordinary") return unsupported("vacation-regime", ["LAB-VAC-PER"]);
  if (data.habitualMonthlyRemuneration.hasVariablePay !== "no") return unsupported("variable-pay", ["LAB-VAC-HAB"]);
  if (accrualHistory.state === "unknown" || actualVacations === "unknown" || periods.some(({ usage: { state } }) => state === "unknown")) {
    return unsupported("vacation-history-incomplete", ["LAB-VAC-PER"]);
  }
  if (periods.length > 1) return unsupported("multiple-pending-periods", ["LAB-VAC-COMP"]);
  if (assessment.kind === "termination" && (data.contractType !== "indefinite" || assessment.cause !== "employer-desahucio")) {
    return unsupported("termination-cause", ["LAB-VAC-PROP"]);
  }
  if (serviceYears.some((serviceYear) => legalDays(serviceYear!) === null)) {
    return { status: "blocked", decisionId: "D-02", ruleIds: ["LAB-VAC-DIAS"] };
  }

  const dailySalary = new FiscalDecimal(data.habitualMonthlyRemuneration.monthly).div(laborParameters.dailySalaryDivisor);
  const pay = (days: number) => quantizeMoney(dailySalary.times(days)).toFixed(2);
  const ruleIds: LaborRuleId[] = ["LAB-VAC-PER", "LAB-VAC-HAB", "LAB-SDP-MES", "TAX-VAC", "LAB-ANT", "LAB-FECHA", "LAB-REDONDEO"];

  let acquired: VacationResult["acquired"] = null;
  const period = periods[0];
  const serviceYear = serviceYears[0];
  if (period && serviceYear) {
    const days = period.usage.state === "partially-used" ? period.usage.verifiedRemainingDays : legalDays(serviceYear)!;
    const rule: LaborRuleId = termination ? "LAB-VAC-COMP" : "LAB-VAC-PAGO";
    ruleIds.push("LAB-VAC-DIAS", rule);
    acquired = {
      kind: termination ? "cash-compensation" : "vacation-remuneration",
      serviceYear,
      component: {
        state: "calculated", days, amount: pay(days), ...componentTraits,
        ruleIds: ["LAB-VAC-DIAS", rule, "LAB-VAC-HAB", "LAB-SDP-MES"],
        accrualPeriod: [period.accrualStart, period.accrualEnd],
      },
    };
  }

  let proportional: VacationComponent | null = null;
  if (termination) {
    if (thresholdPosition(startDate, reference, 12) === "before") {
      const days = laborParameters.proportionalScale.reduce((current, step) =>
        thresholdPosition(startDate, reference, step.moreThanMonths) === "after" ? step.days : current, 0);
      ruleIds.push("LAB-VAC-PROP");
      proportional = {
        state: "calculated", days, amount: pay(days), ...componentTraits,
        ...(days === 0 ? { zeroReason: "not-more-than-five-months" as const } : {}),
        ruleIds: ["LAB-VAC-PROP", "LAB-VAC-HAB", "LAB-SDP-MES"],
      };
    } else {
      ruleIds.push("LAB-VAC-POST");
      proportional = { state: "not-calculated", reason: "post-first-year-proportion", ...componentTraits, ruleIds: ["LAB-VAC-POST"] };
    }
  }

  const components = [acquired?.component, proportional].filter((component) => component !== undefined && component !== null);
  const subtotal = components.reduce((total, component) =>
    component.state === "calculated" ? total.plus(component.amount) : total, ZERO);

  return {
    status: "ok",
    referenceDate: reference,
    dailySalary: dailySalary.toFixed(6),
    acquired,
    proportional,
    serviceYear: acquired?.serviceYear ?? null,
    subtotalCalculated: subtotal.toFixed(2),
    complete: components.every((component) => component.state === "calculated"),
    finalPartialPaycheck: data.finalPartialPaycheck ?? null,
    taxable: true,
    tssContributory: true,
    ...trace(ruleIds),
  };
}
