import { z } from "zod";
import { FiscalDecimal } from "../money";
import { calculatePayroll } from "./calculate-payroll";
import type { PayrollEstimate } from "./calculate-payroll";
import { invalidPayroll, ordinaryPayrollInput, validatePayrollContext } from "./contracts";
import type { InvalidPayroll, UnsupportedPayroll } from "./contracts";
import { averageWeeklyAmount } from "./frequency";

const horizonSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("calendar-year"), year: z.int().min(1000).max(9998) }),
  z.strictObject({ type: z.literal("rolling-12-months"), startMonth: z.string().regex(/^[1-9]\d{3}-(0[1-9]|1[0-2])$/).refine(
    (month) => month.slice(0, 4) !== "9999", "Elige un mes inicial anterior al año 9999.",
  ) }),
]);

export const projectionInput = ordinaryPayrollInput.omit({ date: true }).extend({ horizon: horizonSchema });

type Month =
  | { month: string; status: "covered"; payroll: PayrollEstimate }
  | { month: string; status: "uncovered"; reason: "date-outside-coverage" };

function civilMonth(index: number) {
  return `${Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, "0")}`;
}

function sumMonths(payrolls: PayrollEstimate[]) {
  // Add the same cent amounts that were used to reconcile each monthly estimate.
  const sum = (amount: (payroll: PayrollEstimate) => string) =>
    payrolls.reduce((total, payroll) => total.plus(amount(payroll)), new FiscalDecimal(0)).toFixed(2);

  return {
    gross: sum(({ grossMonthly }) => grossMonthly),
    afp: sum(({ components }) => components.afp.amount),
    sfs: sum(({ components }) => components.sfs.amount),
    isr: sum(({ components }) => components.isr.amount),
    deductions: sum(({ totalDeductionsMonthly }) => totalDeductionsMonthly),
    net: sum(({ netMonthly }) => netMonthly),
  };
}

type ProjectionDetails = {
  horizon: { type: z.output<typeof horizonSchema>["type"]; from: string; through: string };
  grossMonthly: string;
  context: z.output<typeof projectionInput>["context"];
  months: Month[];
  coveredMonths: string[];
  uncoveredMonths: string[];
  ruleIds: string[];
  sourceIds: PayrollEstimate["sourceIds"];
  warnings: (PayrollEstimate["warnings"][number] | "partial-coverage" | "flows-not-annual-isr-return" | "christmas-pay-stage-04")[];
};

export type PayrollProjection = ProjectionDetails & (
  | { status: "complete"; totals: ReturnType<typeof sumMonths>; averageWeeklyNet: string }
  | { status: "partial"; coveredSubtotal: ReturnType<typeof sumMonths> }
  | { status: "uncovered" }
);

export function projectOrdinaryPayroll(input: unknown): PayrollProjection | InvalidPayroll | UnsupportedPayroll {
  const parsed = projectionInput.safeParse(input);
  if (!parsed.success) return invalidPayroll(parsed.error);

  const { horizon, ...monthlyInput } = parsed.data;
  const eligibility = validatePayrollContext(monthlyInput.context);
  if (eligibility.status === "unsupported") return eligibility;

  const start = horizon.type === "calendar-year" ? `${horizon.year}-01` : horizon.startMonth;
  const startIndex = Number(start.slice(0, 4)) * 12 + Number(start.slice(5, 7)) - 1;
  const months: Month[] = [];
  const payrolls: PayrollEstimate[] = [];
  const coveredMonths: string[] = [];
  const uncoveredMonths: string[] = [];

  for (let offset = 0; offset < 12; offset++) {
    const index = startIndex + offset;
    const month = civilMonth(index);
    const payroll = calculatePayroll({ ...monthlyInput, date: `${month}-01` });
    if (payroll.status === "ok") {
      payrolls.push(payroll);
      months.push({ month, status: "covered", payroll });
      coveredMonths.push(month);
    } else if (payroll.status === "unsupported" && payroll.reason === "date-outside-coverage") {
      months.push({ month, status: "uncovered", reason: payroll.reason });
      uncoveredMonths.push(month);
    } else {
      return payroll;
    }
  }

  const warnings: ProjectionDetails["warnings"] = [
    ...new Set(payrolls.flatMap((payroll) => payroll.warnings)),
    "flows-not-annual-isr-return",
    "christmas-pay-stage-04",
  ];
  if (uncoveredMonths.length) warnings.push("partial-coverage");

  const details: ProjectionDetails = {
    ...monthlyInput,
    horizon: { type: horizon.type, from: start, through: civilMonth(startIndex + 11) },
    months, coveredMonths, uncoveredMonths, warnings,
    sourceIds: [...new Set(payrolls.flatMap((payroll) => payroll.sourceIds))],
    ruleIds: [...new Set(payrolls.flatMap((payroll) =>
      Object.values(payroll.components).flatMap(({ ruleIds }) => ruleIds),
    ))],
  };

  if (!payrolls.length) return { ...details, status: "uncovered" };
  const totals = sumMonths(payrolls);
  if (uncoveredMonths.length) return { ...details, status: "partial", coveredSubtotal: totals };
  return { ...details, status: "complete", totals, averageWeeklyNet: averageWeeklyAmount(totals.net) };
}
