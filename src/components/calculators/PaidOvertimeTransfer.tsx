"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { focusL04Field, L04Field, L04Select, L04Tri } from "@/components/labor/L04Fields";
import { getCurrentRdCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import { applyPaidOvertimeTransfer, emptyPaidOvertimeDraft, preparePaidOvertimeTransfer,
  type OvertimeTarget, type PaidOvertimeDraft, type TransferPreview } from "./paid-overtime-form";

const messages: Record<string, string> = {
  "payment-unverified": "Completa los datos del pago confirmado.",
  "payment-conflict": "El pago informado contiene datos incompatibles.",
  "payment-coverage": "Solo se puede usar un pago recibido en un mes cubierto de 2026.",
  "target-month-or-employment": "El pago debe corresponder al mismo empleador y al mes del cálculo de nómina.",
  "payment-scope": "El pago descrito queda fuera del alcance de esta transferencia.",
  "stale-confirmation": "El formulario cambió. Revisa el importe de nuevo antes de aplicarlo.",
  "target-draft": "Revisa los datos y las confirmaciones de la nómina antes de aplicar el pago.",
  destination: "Esta opción requiere el cálculo de bruto a neto.",
};

const questions = [
  ["sameEmployer", "¿Corresponde al mismo empleador de este cálculo?"],
  ["completeMonth", "¿Es el total de horas extra ya liquidadas y pagadas en este mes?"],
  ["coveredOvertime", "¿El registro respalda horas extra diurnas en la jornada cubierta, sin recargos nocturnos, de fiesta o de descanso ni pagos fijos encubiertos?"],
  ["separateFromSalary", "¿Incluye la base y el recargo extraordinarios, separados del sueldo y demás partidas?"],
] as const;

function eligible(value: TransferPreview | null): value is Extract<TransferPreview, { targetSnapshot: string }> {
  return value?.status === "ready" || value?.status === "replace-required";
}

export function PaidOvertimeTransfer({ target, onApply, onChangeEmployer, imported }: {
  target: OvertimeTarget; imported: boolean;
  onApply: (amount: string, month: string) => void; onChangeEmployer: () => void;
}) {
  const [source, setSource] = useState(emptyPaidOvertimeDraft);
  const [preview, setPreview] = useState<TransferPreview | null>(null);
  const [message, setMessage] = useState("");
  const consumed = useRef(false);
  const stale = eligible(preview) && preview.targetSnapshot !== JSON.stringify(target);

  function edit(value: Partial<PaidOvertimeDraft>) {
    setSource((current) => ({ ...current, ...value }));
    setPreview(null);
    setMessage("");
    consumed.current = true;
  }

  useEffect(() => {
    // Clear volatile form and confirmation even when the browser restores from bfcache.
    function expire() {
      consumed.current = true;
      setPreview(null);
      setSource(emptyPaidOvertimeDraft);
      setMessage("");
    }
    window.addEventListener("pagehide", expire);
    window.addEventListener("popstate", expire);
    return () => {
      window.removeEventListener("pagehide", expire);
      window.removeEventListener("popstate", expire);
    };
  }, []);

  function review() {
    const next = preparePaidOvertimeTransfer(source, target, getCurrentRdCivilDate());
    consumed.current = false;
    setPreview(next);
    setMessage(next.status === "confirmed-zero" ? "Sin pago de horas extra confirmado para transferir."
      : next.status === "already-applied" ? "El importe ya figura en esta nómina."
        : "path" in next ? next.message ?? messages[next.reason] ?? "Revisa los datos del pago." : "");
    if ("path" in next && next.path) requestAnimationFrame(() => focusL04Field(`receipt-${next.path}`));
  }

  function accept() {
    if (!preview || consumed.current) return;
    consumed.current = true;
    const result = applyPaidOvertimeTransfer(preview, source, target, getCurrentRdCivilDate());
    if (result.status === "applied") {
      onApply(result.amount, result.month);
      setSource(emptyPaidOvertimeDraft);
      setMessage("Importe aplicado a Horas extra pagadas.");
      requestAnimationFrame(() => document.getElementById("l04-review-paid-overtime")?.focus());
    } else {
      setMessage("reason" in result ? messages[result.reason] ?? messages["stale-confirmation"]! : messages["stale-confirmation"]!);
    }
    setPreview(null);
  }

  const fieldError = (key: string) => preview && "path" in preview && preview.path === key ? message : undefined;

  return (
    <details id="horas-extra-pagadas" onToggle={(event) => {
      if (!event.currentTarget.open) edit(emptyPaidOvertimeDraft);
    }} className="rounded-xl border border-line px-3 open:pb-3">
      <summary className="flex min-h-11 cursor-pointer items-center font-medium text-ink">Usar un pago confirmado de horas extra</summary>
      <div className="space-y-3">
        <p className="text-sm text-muted">Usa el importe bruto real del comprobante de nómina. La estimación de horas trabajadas se mantiene separada.</p>
        <L04Select name="receipt-evidence" label="Estado del pago" value={source.evidence}
          choices={[["unknown", "Sin confirmar"], ["paid", "Pago liquidado y recibido"], ["none", "Confirmé que no hubo pago"]]}
          error={fieldError("evidence")} onChange={(evidence) => edit({ ...emptyPaidOvertimeDraft, evidence })} />
        {source.evidence === "paid" && <>
          <L04Field name="receipt-amount" label="Monto bruto pagado de horas extra (RD$)" value={source.amount} error={fieldError("amount")}
            inputMode="decimal" onChange={(event) => edit({ amount: event.target.value, completeMonth: "unknown", separateFromSalary: "unknown" })} />
          <L04Field name="receipt-date" label="Última fecha de pago de horas extra del mes" type="date" value={source.date} error={fieldError("date")}
            onChange={(event) => edit({ date: event.target.value, sameEmployer: "unknown", completeMonth: "unknown" })} />
          {questions.map(([name, label]) => <L04Tri key={name} name={`receipt-${name}`} label={label} value={source[name]}
            onChange={(value) => edit({ [name]: value })} error={fieldError(name)} />)}
        </>}
        <Button id="l04-review-paid-overtime" type="button" variant="secondary" onClick={review}>Revisar pago</Button>
        {imported && <Button type="button" variant="secondary" onClick={() => { edit(emptyPaidOvertimeDraft); onChangeEmployer(); }}>Cambiar de empleador</Button>}
        {eligible(preview) && (stale
          ? <div className="space-y-2">
            <p role="status" className="text-sm text-muted">{messages["stale-confirmation"]}</p>
            <Button type="button" variant="secondary" onClick={() => edit(emptyPaidOvertimeDraft)}>Cancelar</Button>
          </div>
          : <div className="space-y-2">
            <p role="status" className="text-sm text-ink">
              Mes {preview.month}. Importe actual {preview.current ? formatDopPreview(Number(preview.current)) : "sin partida"}.
              Importe propuesto {formatDopPreview(Number(preview.amount))}.
              Neto propuesto {formatDopPreview(Number(preview.payroll.netMonthly))}.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={accept}>{preview.status === "replace-required" ? "Reemplazar horas extra pagadas" : "Aplicar horas extra pagadas"}</Button>
              <Button type="button" variant="secondary" onClick={() => edit(emptyPaidOvertimeDraft)}>Cancelar</Button>
            </div>
          </div>)}
        <p role="status" className="text-sm text-muted">{message}</p>
      </div>
    </details>
  );
}
