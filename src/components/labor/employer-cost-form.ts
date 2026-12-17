import { buildSalaryContext, canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { laborMonth } from "@/domain/labor/l05-contracts";
import type { Tri } from "@/domain/labor/contracts";
import { FiscalDecimal } from "@/domain/money";
import { money } from "@/domain/payroll/contracts";
import { employerCostRules } from "@/domain/regulations/l05-rules";

export type EmployerDraft = {
  month: string; gross: string; employer: "unknown" | "for-profit" | "non-profit" | "other";
  employment: Tri; fixedWage: Tri; srlPercent: string; rateVerified: Tri;
  minimumEnabled: boolean; minimum: string;
};

export const emptyEmployerDraft: EmployerDraft = {
  month: "", gross: "", employer: "unknown", employment: "unknown", fixedWage: "unknown",
  srlPercent: "", rateVerified: "unknown", minimumEnabled: false, minimum: "",
};

export function readEmployerCost(draft: EmployerDraft) {
  const errors: Record<string, string> = {};
  if (!laborMonth.safeParse(draft.month).success) errors.month = "Indica un mes válido.";
  const gross = canonicalSalaryAmount(draft.gross);
  if (!money.safeParse(gross.value).success || gross.value === "0.00") errors.gross = gross.error ?? "Indica un sueldo positivo dentro del rango.";
  const minimum = canonicalSalaryAmount(draft.minimum);
  const context = buildSalaryContext(draft.minimumEnabled, minimum.value);
  if (!context || draft.minimumEnabled && !money.safeParse(minimum.value).success) {
    errors.minimum = minimum.error ?? "Indica un salario mínimo válido.";
  }

  const percent = draft.srlPercent.trim();
  let srl: { kind: "unknown" } | { kind: "notified"; rate: string; applicable: Tri } = { kind: "unknown" };
  if (percent) {
    if (!/^\d{1,3}(?:\.\d{1,4})?$/.test(percent)) {
      errors.srlPercent = "Ingresa el porcentaje con punto y hasta cuatro decimales.";
    } else {
      const rate = new FiscalDecimal(percent).div(100);
      if (rate.lt(employerCostRules.srlMinimumRate) || rate.gt(employerCostRules.srlMaximumRate)) {
        errors.srlPercent = "La tasa total debe estar entre 1.00% y 1.60%.";
      } else {
        srl = { kind: "notified", rate: rate.toString(), applicable: draft.rateVerified };
      }
    }
  }

  return { errors, input: Object.keys(errors).length || !context || !gross.value ? null : {
    month: draft.month, grossMonthly: gross.value, context,
    employer: draft.employer, employment: draft.employment, fixedWage: draft.fixedWage, srl,
  } };
}
