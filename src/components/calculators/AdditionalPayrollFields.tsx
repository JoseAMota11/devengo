"use client";

import { AdvancedFields } from "./AdvancedFields";
import { MoneyInput } from "./MoneyInput";
import { canonicalSalaryAmount } from "./salary-form";
import { additionalPayrollRules } from "@/domain/regulations/payroll-additional-rules";
import type { AdditionalPayrollItem } from "@/domain/payroll/contracts";

const descriptions = {
  commission: "Total de las comisiones salariales en efectivo pagadas por tu empleador en el mes seleccionado.",
  "paid-overtime": "Ingresa solo horas extra trabajadas, liquidadas y pagadas en ese mes. Los pagos fijos que encubren sueldo cotizan a AFP y SFS.",
  "union-dues": "Cuota descontada del líquido del mes, con tu autorización por escrito.",
};
type Kind = AdditionalPayrollItem["kind"];

export const emptyAdditionalDraft = {
  commission: "",
  "paid-overtime": "",
  "union-dues": "",
  authorizedInWriting: false,
};

type AdditionalDraft = typeof emptyAdditionalDraft;

export function readAdditionalDraft(draft: AdditionalDraft) {
  const items: AdditionalPayrollItem[] = [];
  const fields = (["commission", "paid-overtime", "union-dues"] as const).map((kind) => ({
    kind,
    ...canonicalSalaryAmount(draft[kind]),
  }));
  let needsAuthorization = false;
  for (const { kind, value } of fields) {
    if (value === null || value === "0.00") continue;
    if (kind === "union-dues") {
      if (draft.authorizedInWriting) items.push({ kind, amount: value, authorizedInWriting: true });
      else needsAuthorization = true;
    } else {
      items.push({ kind, amount: value });
    }
  }
  return { items, fields, needsAuthorization, hasErrors: fields.some(({ error }) => error !== null) };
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
