import { z } from "zod";
import { FiscalDecimal, quantizeMoney } from "../money";
import { calculatePayroll } from "../payroll/calculate-payroll";
import { invalidPayroll, money, ordinaryPayrollInput } from "../payroll/contracts";
import { projectOrdinaryPayroll } from "../payroll/project-payroll";
import { fixedSalaryForecastScenario, projectAnnualWithChristmas, type ChristmasWarning } from "../labor/annual-christmas";
import { schemaInvalid, tri } from "../labor/contracts";

const HOURS_IN_WEEK = 7 * 24;

export const weeklyHours = z.string()
  .regex(/^\d{1,3}(?:\.\d{1,2})?$/, { error: "Usa números y hasta dos decimales con punto.", abort: true })
  .refine((hours) => new FiscalDecimal(hours).lte(HOURS_IN_WEEK), {
    error: `Ingresa entre 0 y ${HOURS_IN_WEEK} horas.`, abort: true,
  });

export function weeklyHoursTotalError(work: string | null, commute: string | null) {
  return new FiscalDecimal(work ?? 0).plus(commute ?? 0).gt(HOURS_IN_WEEK)
    ? `Las horas de trabajo y traslado juntas no pueden superar las ${HOURS_IN_WEEK} horas de una semana.`
    : null;
}

const offerInput = z.strictObject({
  grossMonthly: money,
  netCashBenefitMonthly: money,
  nonCashBenefitMonthly: money,
  expensesMonthly: money,
  possibleNetBonus: money,
  workHoursWeekly: weeklyHours.nullable(),
  commuteHoursWeekly: weeklyHours.nullable(),
}).superRefine(({ workHoursWeekly, commuteHoursWeekly }, ctx) => {
  const message = weeklyHoursTotalError(workHoursWeekly, commuteHoursWeekly);
  if (message) ctx.addIssue({ code: "custom", message });
});

export const comparisonInput = ordinaryPayrollInput.omit({ grossMonthly: true }).extend({
  horizon: z.enum(["calendar-year", "rolling-12-months"]),
  a: offerInput,
  b: offerInput,
});

// Optional per-offer confirmations for the 2026 Christmas salary (L02). They are kept outside
// `comparisonInput` so saved simulations keep their schema; each offer builds its own scenario.
const christmasConfirmation = z.strictObject({
  regime: z.enum(["private-non-sectorized-indefinite", "other"]),
  hasUnclassifiedVariablePay: tri,
  fullYear2026: z.literal(true),
});
const christmasConfirmations = z.strictObject({ a: christmasConfirmation.nullable(), b: christmasConfirmation.nullable() });

export type OfferChristmasConfirmation = z.input<typeof christmasConfirmation>;

type OfferInput = z.output<typeof offerInput>;
type ComparisonContext = Pick<z.output<typeof comparisonInput>, "date" | "context" | "horizon">;
type Confirmation = z.output<typeof christmasConfirmation> | null;

export type OfferChristmas =
  | { status: "not-requested" }
  | { status: "complete"; amount: string; basis: "actual" | "actual+forecast"; warnings: ChristmasWarning[] }
  | { status: "unavailable"; reason: string };

function offerChristmas(offer: OfferInput, { date, context, horizon }: ComparisonContext, confirmation: Confirmation): OfferChristmas {
  if (!confirmation) return { status: "not-requested" };
  const result = projectAnnualWithChristmas({
    context,
    horizon: horizon === "calendar-year"
      ? { type: horizon, year: Number(date.slice(0, 4)) }
      : { type: horizon, startMonth: date.slice(0, 7) },
    scenario: fixedSalaryForecastScenario({
      grossMonthly: offer.grossMonthly,
      regime: confirmation.regime,
      hasUnclassifiedVariablePay: confirmation.hasUnclassifiedVariablePay,
    }),
  });
  if (result.status === "complete") return { status: "complete", ...result.christmas, warnings: result.warnings };
  return { status: "unavailable", reason: result.status === "unsupported" ? result.reason : result.status };
}

function cashFlow(offer: OfferInput, gross: string, net: string, months: number) {
  const netCashBenefit = new FiscalDecimal(offer.netCashBenefitMonthly).times(months);
  const expenses = new FiscalDecimal(offer.expensesMonthly).times(months);
  const available = new FiscalDecimal(net).plus(netCashBenefit).minus(expenses);

  return {
    gross,
    net,
    netCashBenefit: netCashBenefit.toFixed(2),
    nonCashBenefit: new FiscalDecimal(offer.nonCashBenefitMonthly).times(months).toFixed(2),
    expenses: expenses.toFixed(2),
    available: available.toFixed(2),
  };
}

function hourlyAvailable(available: string, work: string | null, commute: string | null) {
  const workHours = new FiscalDecimal(work ?? 0);
  if (workHours.isZero()) return { work: null, withCommute: null };

  const annualizedCash = new FiscalDecimal(available).times(12);
  const perHour = (hours: typeof workHours) => {
    const rounded = quantizeMoney(annualizedCash.div(hours.times(52)));
    return rounded.isZero() ? "0.00" : rounded.toFixed(2);
  };
  return {
    work: perHour(workHours),
    withCommute: commute === null ? null : perHour(workHours.plus(commute)),
  };
}

function evaluateOffer(offer: OfferInput, { date, context, horizon }: ComparisonContext, confirmation: Confirmation = null) {
  const input = { grossMonthly: offer.grossMonthly, context };
  const payroll = calculatePayroll({ ...input, date });
  if (payroll.status !== "ok") return payroll;

  const projection = projectOrdinaryPayroll({
    ...input,
    horizon: horizon === "calendar-year"
      ? { type: horizon, year: Number(date.slice(0, 4)) }
      : { type: horizon, startMonth: date.slice(0, 7) },
  });
  if (projection.status === "invalid" || projection.status === "unsupported") return projection;
  if (projection.status === "uncovered") return { status: "unsupported", reason: "date-outside-coverage" } as const;

  const monthly = cashFlow(offer, payroll.grossMonthly, payroll.netMonthly, 1);
  const totals = projection.status === "complete" ? projection.totals : projection.coveredSubtotal;
  const horizonCash = cashFlow(offer, totals.gross, totals.net, projection.coveredMonths.length);
  const christmas = offerChristmas(offer, { date, context, horizon }, confirmation);
  const christmasPay = christmas.status === "complete" ? christmas.amount : null;

  return {
    status: "ok" as const,
    monthly,
    horizonCash,
    period: projection.horizon,
    coveredMonths: projection.coveredMonths,
    hourly: hourlyAvailable(monthly.available, offer.workHoursWeekly, offer.commuteHoursWeekly),
    possibleNetBonus: offer.possibleNetBonus,
    withPossibleBonus: projection.status === "complete"
      ? new FiscalDecimal(horizonCash.available).plus(offer.possibleNetBonus).toFixed(2)
      : null,
    christmas,
    christmasPay,
    availableWithChristmas: christmasPay !== null && projection.status === "complete"
      ? new FiscalDecimal(horizonCash.available).plus(christmasPay).toFixed(2)
      : null,
  };
}

function delta(a: string, b: string) {
  const base = new FiscalDecimal(a);
  const difference = new FiscalDecimal(b).minus(base);
  const percent = base.gt(0) ? difference.times(100).div(base).toFixed(2) : null;
  return { amount: difference.toFixed(2), percent: percent === "-0.00" ? "0.00" : percent };
}

export function compareOffers(input: unknown, christmas: unknown = { a: null, b: null }) {
  const parsed = comparisonInput.safeParse(input);
  if (!parsed.success) return invalidPayroll(parsed.error);
  const confirmations = christmasConfirmations.safeParse(christmas);
  if (!confirmations.success) {
    return { status: "invalid" as const, issues: schemaInvalid(confirmations.error).issues.map(({ path = "", message = "" }) => ({ path, message })) };
  }

  const { a: first, b: second, ...shared } = parsed.data;
  const a = evaluateOffer(first, shared, confirmations.data.a);
  if (a.status !== "ok") return a;
  const b = evaluateOffer(second, shared, confirmations.data.b);
  if (b.status !== "ok") return b;

  return {
    status: "ok" as const,
    a,
    b,
    deltas: {
      monthly: delta(a.monthly.available, b.monthly.available),
      horizon: delta(a.horizonCash.available, b.horizonCash.available),
    },
  };
}

export type OfferComparison = Extract<ReturnType<typeof compareOffers>, { status: "ok" }>;
