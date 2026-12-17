import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { emptyPaidOvertimeDraft, type PaidOvertimeDraft } from "@/components/calculators/paid-overtime-form";
import type { ActualMonth } from "@/domain/labor/actual-payroll";
import type { Tri } from "@/domain/labor/contracts";
import { money } from "@/domain/payroll/contracts";

export type ActualMonthDraft = PaidOvertimeDraft & { month: string; profile: Tri };
export const ACTUAL_NOT_SAVED = "Los meses reales verificados no se guardan en la simulación.";
export const ACTUAL_NOT_RESTORED = "Los meses reales verificados están vacíos al abrir una simulación guardada.";

export function emptyActualMonth(month: string): ActualMonthDraft {
  return { ...emptyPaidOvertimeDraft, month, profile: "unknown" };
}

export function readActualMonths(drafts: ActualMonthDraft[]) {
  const errors: Record<string, string> = {};
  const rows: ActualMonth[] = drafts.map(({ month, profile, evidence, amount, date, sameEmployer, completeMonth, coveredOvertime, separateFromSalary }, index) => {
    if (evidence !== "paid") return { month, profile, payment: { kind: evidence } };
    const parsed = canonicalSalaryAmount(amount);
    if (parsed.error || (parsed.value !== null && !money.safeParse(parsed.value).success)) {
      errors[`rows.${index}.amount`] = parsed.error ?? "Ingresa un importe dentro del rango de nómina.";
    }
    return { month, profile, payment: { kind: "paid", amount: parsed.value, date, sameEmployer, completeMonth, coveredOvertime, separateFromSalary } };
  });
  return { errors, rows };
}

export type ActualMonthState = { scope: string; rows: ActualMonthDraft[]; notice: string };

export function resetActualMonths(state: ActualMonthState, scope: string): ActualMonthState {
  if (state.scope === scope) return state;
  return { scope, rows: [], notice: state.rows.length ? "Se borraron los meses reales al cambiar los datos de esta estimación." : state.notice };
}
