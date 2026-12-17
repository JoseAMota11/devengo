import { z } from "zod";
import { calculatePayroll, type PayrollEstimate } from "../payroll/calculate-payroll";
import { money, validatePayrollContext } from "../payroll/contracts";
import { projectionInput } from "../payroll/project-payroll";
import { FiscalDecimal } from "../money";
import { tri } from "./contracts";
import { monthEnd, monthStart } from "./dates";
import { invalidL05Schema, laborMonth } from "./l05-contracts";
import { invalidL04, issue, unavailable } from "./l04-contracts";
import { paidOvertimeFacts, verifyPaidOvertimeEvidence } from "./paid-overtime-evidence";

export const actualPayrollMonths = Array.from({ length: 12 }, (_, index) => `2026-${String(index + 1).padStart(2, "0")}`);
const actualMonth = z.strictObject({
  month: laborMonth,
  profile: tri,
  payment: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("unknown") }),
    z.strictObject({ kind: z.literal("none") }),
    paidOvertimeFacts.extend({ kind: z.literal("paid"), amount: money.nullable(), date: z.union([z.iso.date(), z.literal("")]) }),
  ]),
});
export type ActualMonth = z.output<typeof actualMonth>;
const actualInput = projectionInput.extend({
  grossMonthly: money.refine((amount) => amount !== "0.00"),
  asOf: z.iso.date(),
  rows: z.array(actualMonth).max(12),
});

export function projectActualPayroll(raw: unknown) {
  const parsed = actualInput.safeParse(raw);
  if (!parsed.success) return invalidL05Schema(parsed.error);
  const { rows, asOf, grossMonthly, context, horizon } = parsed.data;
  if (horizon.type !== "calendar-year" || horizon.year !== 2026) return unavailable("unsupported", "coverage", "horizon");
  const eligibility = validatePayrollContext(context);
  if (eligibility.status !== "ok") return eligibility;

  const issues: ReturnType<typeof issue>[] = [];
  const months: { month: string; payroll: PayrollEstimate }[] = [];
  const pending: Record<string, string> = {};
  const seen = new Set<string>();

  rows.forEach(({ month, profile, payment }, index) => {
    const path = `rows.${index}`;
    if (seen.has(month)) {
      issues.push(issue("duplicate-month", `${path}.month`));
      return;
    }
    seen.add(month);
    if (!actualPayrollMonths.includes(month)) {
      issues.push(issue("month-outside-coverage", `${path}.month`));
      return;
    }
    if (profile === "no") issues.push(issue("employment-scope", `${path}.profile`));
    if (asOf < monthEnd(month)) {
      issues.push(issue("month-not-closed", `${path}.month`));
    }

    const receipt = payment.kind === "paid" ? verifyPaidOvertimeEvidence(payment.amount, payment, asOf) : null;
    if (receipt && (receipt.status === "invalid" || receipt.status === "unsupported")) {
      issues.push(issue(receipt.reason, `${path}.payment.${receipt.path ?? "kind"}`));
    }
    if (receipt?.status === "verified" && receipt.month !== month) {
      issues.push(issue("receipt-month-mismatch", `${path}.payment.date`));
    }
    if (issues.some((entry) => entry.path.startsWith(`${path}.`))) return;

    if (profile !== "yes" || (payment.kind !== "none" && receipt?.status !== "verified")) {
      pending[month] = profile !== "yes" ? "employment-unconfirmed" : "payment-unverified";
      return;
    }
    const additionalItems = receipt?.status === "verified" ? [{ kind: "paid-overtime" as const, amount: receipt.amount }] : [];
    const payroll = calculatePayroll({ date: monthStart(month), context, grossMonthly, additionalItems });
    if (payroll.status !== "ok") {
      issues.push(issue(payroll.status === "unsupported" ? payroll.reason : "payroll-invalid", `${path}.payment.amount`));
      return;
    }
    months.push({ month, payroll });
  });

  if (issues.length) return invalidL04(issues);
  months.sort((a, b) => a.month.localeCompare(b.month));
  const missing = actualPayrollMonths.filter((month) => !months.some((entry) => entry.month === month))
    .map((month) => ({ month, reason: pending[month] ?? (asOf < monthEnd(month) ? "month-not-closed" : "unentered") }));
  if (!months.length) return { status: "unknown" as const, months, missing, totals: null };
  const sum = (select: (payroll: PayrollEstimate) => string) =>
    months.reduce((total, { payroll }) => total.plus(select(payroll)), new FiscalDecimal(0)).toFixed(2);
  return {
    status: missing.length ? "partial" as const : "complete" as const, months, missing,
    totals: { gross: sum((p) => p.grossMonthly), isr: sum((p) => p.components.isr.amount), net: sum((p) => p.netMonthly) },
  };
}
