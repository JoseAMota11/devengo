import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { money } from "@/domain/payroll/contracts";
import { verifyPaidOvertimeEvidence } from "@/domain/labor/paid-overtime-evidence";
import { validateCivilDate } from "@/lib/format/date";
import type { Tri } from "@/domain/labor/contracts";
import { emptyAdditionalDraft, readAdditionalDraft } from "./AdditionalPayrollFields";
import { buildSalaryContext, canonicalSalaryAmount } from "./salary-form";

export type PaidOvertimeDraft = {
  evidence: "unknown" | "paid" | "none";
  amount: string;
  date: string;
  sameEmployer: Tri;
  completeMonth: Tri;
  coveredOvertime: Tri;
  separateFromSalary: Tri;
};
export const emptyPaidOvertimeDraft: PaidOvertimeDraft = {
  evidence: "unknown", amount: "", date: "", sameEmployer: "unknown",
  completeMonth: "unknown", coveredOvertime: "unknown", separateFromSalary: "unknown",
};

export type OvertimeTarget = {
  mode: "gross" | "net";
  date: string;
  gross: string;
  useSectorMinimum: boolean;
  minimum: string;
  additional: typeof emptyAdditionalDraft;
  revision: number;
};

function problem(status: "unknown" | "invalid" | "unsupported", reason: string, path?: keyof PaidOvertimeDraft, message?: string) {
  return { status, reason, path, message } as const;
}

export function readPaidOvertimeReceipt(source: PaidOvertimeDraft, today: string) {
  if (source.evidence === "unknown") return problem("unknown", "payment-unverified", "evidence");
  if (source.evidence === "none") return { status: "confirmed-zero", reason: "no-paid-overtime" } as const;
  const parsed = canonicalSalaryAmount(source.amount);
  if (parsed.error || (parsed.value !== null && !money.safeParse(parsed.value).success)) {
    return problem("invalid", "payment-conflict", "amount", parsed.error ?? "El monto queda fuera del rango.");
  }
  return verifyPaidOvertimeEvidence(parsed.value, source, today);
}

export function preparePaidOvertimeTransfer(source: PaidOvertimeDraft, target: OvertimeTarget, today: string) {
  const receipt = readPaidOvertimeReceipt(source, today);
  if (receipt.status !== "verified") return receipt;
  if (target.mode !== "gross") return problem("unsupported", "destination");
  const date = validateCivilDate(target.date);
  if (date.status !== "valid") return problem("invalid", "target-draft", undefined, "Revisa la fecha de nómina.");
  if (date.isoDate.slice(0, 7) !== receipt.month) return problem("invalid", "target-month-or-employment", "date");

  const current = readAdditionalDraft(target.additional);
  const gross = canonicalSalaryAmount(target.gross).value;
  const minimum = canonicalSalaryAmount(target.minimum).value;
  const context = buildSalaryContext(target.useSectorMinimum, minimum);
  if (!gross || gross === "0.00" || !context || current.hasErrors || current.needsAuthorization || current.needsIncentiveConfirmation) {
    return problem("invalid", "target-draft", undefined, "Completa el sueldo y corrige o confirma las partidas del formulario de nómina.");
  }
  const payrollInput = { date: date.isoDate, context, grossMonthly: gross };
  const active = calculatePayroll({ ...payrollInput, additionalItems: current.items });
  if (active.status !== "ok") return problem("invalid", "target-draft", undefined,
    active.status === "invalid" ? active.issues[0]?.message : "El cálculo activo queda fuera de cobertura.");

  const overtime = current.items.find(({ kind }) => kind === "paid-overtime")?.amount ?? null;
  if (overtime === receipt.amount) return { status: "already-applied", amount: overtime } as const;
  const additional = { ...target.additional, "paid-overtime": receipt.amount };
  const payroll = calculatePayroll({ ...payrollInput, additionalItems: readAdditionalDraft(additional).items });
  if (payroll.status !== "ok") return problem("invalid", "target-draft", undefined,
    payroll.status === "invalid" ? payroll.issues[0]?.message : "La nómina propuesta queda fuera de cobertura.");

  return {
    status: overtime === null ? "ready" as const : "replace-required" as const,
    amount: receipt.amount, current: overtime, month: receipt.month,
    sourceSnapshot: JSON.stringify(source), targetSnapshot: JSON.stringify(target), payroll, additional,
  };
}
export type TransferPreview = ReturnType<typeof preparePaidOvertimeTransfer>;

export function applyPaidOvertimeTransfer(preview: TransferPreview, source: PaidOvertimeDraft, target: OvertimeTarget, today: string) {
  if (preview.status !== "ready" && preview.status !== "replace-required") return problem("invalid", "stale-confirmation");
  if (preview.sourceSnapshot !== JSON.stringify(source) || preview.targetSnapshot !== JSON.stringify(target)) {
    return problem("invalid", "stale-confirmation");
  }
  const live = preparePaidOvertimeTransfer(source, target, today);
  if (live.status !== "ready" && live.status !== "replace-required") return live;
  return { status: "applied" as const, additional: live.additional, payroll: live.payroll, month: live.month, amount: live.amount };
}
