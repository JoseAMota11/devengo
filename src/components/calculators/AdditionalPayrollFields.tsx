"use client";

import { AdvancedFields } from "./AdvancedFields";
import { MoneyInput } from "./MoneyInput";
import { canonicalSalaryAmount } from "./salary-form";
import { additionalPayrollRules } from "@/domain/regulations/payroll-additional-rules";
import type { AdditionalPayrollItem } from "@/domain/payroll/contracts";

const descriptions = {
  commission: "Total de las comisiones salariales en efectivo pagadas por tu empleador en el mes seleccionado.",
  "paid-overtime": "Ingresa solo horas extra trabajadas, liquidadas y pagadas en ese mes. Los pagos fijos que encubren sueldo cotizan a AFP y SFS.",
  "performance-incentive": "Solo incentivos monetarios de desempeño pagados por el mismo empleador en el mes e identificados en Otras remuneraciones.",
  "union-dues": "Cuota descontada del líquido del mes, con tu autorización por escrito.",
};
type Kind = AdditionalPayrollItem["kind"];

export const emptyAdditionalDraft = {
  commission: "",
  "paid-overtime": "",
  "performance-incentive": "",
  "union-dues": "",
  authorizedInWriting: false,
  reportedAsOtherRemuneration: false,
};

type AdditionalDraft = typeof emptyAdditionalDraft;

export function readAdditionalDraft(draft: AdditionalDraft) {
  const items: AdditionalPayrollItem[] = [];
  const fields = (["commission", "paid-overtime", "performance-incentive", "union-dues"] as const).map((kind) => ({
    kind,
    ...canonicalSalaryAmount(draft[kind]),
  }));
  let needsAuthorization = false;
  let needsIncentiveConfirmation = false;
  for (const { kind, value } of fields) {
    if (value === null || value === "0.00") continue;
    if (kind === "union-dues") {
      if (draft.authorizedInWriting) items.push({ kind, amount: value, authorizedInWriting: true });
      else needsAuthorization = true;
    } else if (kind === "performance-incentive") {
      if (draft.reportedAsOtherRemuneration) items.push({ kind, amount: value, reportedAsOtherRemuneration: true });
      else needsIncentiveConfirmation = true;
    } else {
      items.push({ kind, amount: value });
    }
  }
  return { items, fields, needsAuthorization, needsIncentiveConfirmation, hasErrors: fields.some(({ error }) => error !== null) };
}

export function AdditionalPayrollFields({
  draft, parsed, onChange,
}: {
  draft: AdditionalDraft;
  parsed: ReturnType<typeof readAdditionalDraft>;
  onChange: (draft: AdditionalDraft) => void;
}) {
  const showAuthorization = parsed.fields.some(({ kind, value }) =>
    kind === "union-dues" && value !== null && value !== "0.00",
  );
  const showIncentiveConfirmation = parsed.fields.some(({ kind, value }) =>
    kind === "performance-incentive" && value !== null && value !== "0.00",
  );

  function field(kind: Kind, error: string | null) {
    return (
      <MoneyInput key={kind} id={`salary-${kind}`} label={additionalPayrollRules[kind].label}
        value={draft[kind]} onValueChange={(value) => onChange({ ...draft, [kind]: value })}
        error={error} placeholder="Monto en DOP" helperText={descriptions[kind]} />
    );
  }

  return (
    <AdvancedFields id="partidas-del-mes" title="Ingresos y descuentos adicionales">
      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="font-medium text-ink">Ingresos adicionales</h3>
          {parsed.fields.filter(({ kind }) => kind !== "union-dues").map(({ kind, error }) => field(kind, error))}
          {showIncentiveConfirmation ? (
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
              <input type="checkbox" className="size-4 shrink-0 accent-brand" checked={draft.reportedAsOtherRemuneration}
                onChange={(event) => onChange({ ...draft, reportedAsOtherRemuneration: event.target.checked })} />
              Confirmo que el incentivo figura en Otras remuneraciones y está separado del sueldo y las comisiones.
            </label>
          ) : null}
        </div>
        <div className="space-y-3 border-t border-line pt-4">
          <h3 className="font-medium text-ink">Descuentos del líquido</h3>
          {parsed.fields.filter(({ kind }) => kind === "union-dues").map(({ kind, error }) => field(kind, error))}
          {showAuthorization ? (
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-ink">
              <input type="checkbox" className="size-4 shrink-0 accent-brand" checked={draft.authorizedInWriting}
                onChange={(event) => onChange({ ...draft, authorizedInWriting: event.target.checked })} />
              Autoricé por escrito la cuota sindical.
            </label>
          ) : null}
        </div>
      </div>
    </AdvancedFields>
  );
}
