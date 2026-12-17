"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { actualPayrollMonths, projectActualPayroll } from "@/domain/labor/actual-payroll";
import type { DirectPayrollInput } from "@/domain/payroll/contracts";
import { getCurrentRdCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import { L04Field, L04Select, L04Tri } from "./L04Fields";
import { ACTUAL_NOT_RESTORED, emptyActualMonth, readActualMonths, resetActualMonths, type ActualMonthDraft } from "./actual-month-form";

const subscribe = () => () => {};
const serverDate = () => "";
const formatMonth = new Intl.DateTimeFormat("es-DO", { month: "long", timeZone: "UTC" });
const monthName = (month: string) => formatMonth.format(new Date(`${month}-01T12:00:00Z`));
const dop = (amount: string) => formatDopPreview(Number(amount));
const months = [["", "Selecciona un mes"], ...actualPayrollMonths.map((month) => [month, monthName(month)] as const)] as const;
const receiptQuestions = [
  ["sameEmployer", "¿El pago corresponde a este mismo empleador?"],
  ["completeMonth", "¿El importe incluye todos los pagos de horas extra del mes?"],
  ["coveredOvertime", "¿Es un pago liquidado por horas extra diurnas cubiertas?"],
  ["separateFromSalary", "¿El importe bruto incluye base y recargo por separado del sueldo?"],
] as const;

const messages: Record<string, string> = {
  "duplicate-month": "El mes ya está registrado.",
  "month-not-closed": "El mes aún no ha cerrado. Revisa el mes seleccionado.",
  "receipt-month-mismatch": "La fecha de pago debe corresponder al mes registrado.",
  "target-month-or-employment": "El pago debe corresponder al mismo empleador.",
  "payment-coverage": "La fecha de pago debe corresponder a 2026.",
  "payment-conflict": "Revisa el importe positivo o la fecha de pago. La fecha efectiva no puede ser futura.",
  "payment-scope": "El pago indicado queda fuera del alcance de este registro.",
  "employment-scope": "El registro requiere el mismo sueldo, un empleo cubierto y un mes completo.",
  "payroll-invalid": "El bruto de este mes supera el límite o contiene datos incompatibles.",
  "below-sector-minimum": "El sueldo está por debajo del mínimo declarado.",
};
const missingMessages: Record<string, string> = {
  "month-not-closed": "Mes aún abierto",
  "employment-unconfirmed": "Condiciones del empleo sin confirmar",
  "payment-unverified": "Pago sin verificar",
  unentered: "Mes sin registrar",
};

export function ActualPayrollSupplement({ id, title, scope, gross, context, available, restored }: {
  id: string; title: string; scope: string; gross: string | null;
  context: DirectPayrollInput["context"] | null; available: boolean; restored: boolean;
}) {
  const asOf = useSyncExternalStore(subscribe, getCurrentRdCivilDate, serverDate);
  const contextKey = JSON.stringify([scope, gross, context, available]);
  const [state, setState] = useState(() => ({ scope: contextKey, rows: [] as ActualMonthDraft[], notice: "" }));
  const [selected, setSelected] = useState("");
  if (state.scope !== contextKey) {
    setState(resetActualMonths(state, contextKey));
    setSelected("");
  }

  const { rows } = state;
  const mapped = readActualMonths(rows);
  const result = asOf && available && gross && context && rows.length && !Object.keys(mapped.errors).length
    ? projectActualPayroll({ asOf, grossMonthly: gross, context, horizon: { type: "calendar-year", year: 2026 }, rows: mapped.rows })
    : null;
  const totals = result && "totals" in result ? result.totals : null;
  const errors = { ...mapped.errors };
  if (result && result.status === "invalid") {
    for (const entry of result.issues) errors[entry.path ?? ""] = messages[entry.code] ?? "Revisa el valor ingresado.";
  }
  const update = (month: string, values: Partial<ActualMonthDraft>) =>
    setState((current) => ({ ...current, rows: current.rows.map((row) => row.month === month ? { ...row, ...values } : row) }));

  function addMonth() {
    if (!selected || rows.some(({ month }) => month === selected)) return;
    setState((current) => ({ ...current, notice: "", rows: [...current.rows, emptyActualMonth(selected)] }));
    setSelected("");
  }

  return (
    <section aria-label={title} className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <details>
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-ink">{title}</summary>
        <div className="space-y-4 pt-3">
          <p className="text-sm text-muted">Registra meses cerrados de 2026 con el sueldo fijo indicado. Solo se incluye el pago bruto de horas extra diurnas verificadas en el mes en que se recibió.</p>
          {!available || !gross || !context || !asOf || gross === "0.00" ? (
            <p className="text-sm text-muted">N/D. Elige el calendario 2026 y confirma un sueldo mensual válido.</p>
          ) : <>
            <div className="flex flex-wrap items-end gap-2">
              <L04Select name={`${id}-month`} label="Mes a registrar" choices={months.filter(([month]) => !rows.some((row) => row.month === month))}
                value={selected} onChange={setSelected} />
              <Button type="button" variant="secondary" disabled={!selected} onClick={addMonth}>Agregar mes</Button>
            </div>
            {rows.map((row, index) => {
              const prefix = `rows.${index}`;
              const name = `${id}-${row.month}`;
              const error = (key: string) => errors[`${prefix}.${key}`];
              const fieldError = (key: string) => error(`payment.${key}`) ?? error(key);
              return (
                <fieldset key={row.month} className="min-w-0 space-y-3 rounded-xl border border-line p-3">
                  <legend className="px-1 text-sm font-semibold capitalize">{monthName(row.month)} de 2026</legend>
                  {error("month") && <p role="status" className="text-sm text-[var(--color-error)]">{error("month")}</p>}
                  <L04Tri name={`${name}-profile`} label="¿Confirmas mes completo, mismo empleador y sueldo, sin otras partidas fuera de cobertura?"
                    value={row.profile} error={error("profile")} onChange={(profile) => update(row.month, { ...emptyActualMonth(row.month), profile })} />
                  <L04Select name={`${name}-evidence`} label="Estado del pago de horas extra" value={row.evidence}
                    error={fieldError("kind")} choices={[["unknown", "Sin confirmar"], ["none", "Confirmé que no hubo pago"], ["paid", "Pago liquidado y recibido"]]}
                    onChange={(evidence) => update(row.month, { ...emptyActualMonth(row.month), profile: row.profile, evidence })} />
                  {row.evidence === "paid" && <>
                    <L04Field name={`${name}-amount`} label="Importe bruto de horas extra pagadas (RD$)" inputMode="decimal" value={row.amount}
                      error={fieldError("amount")} onChange={(event) => update(row.month, {
                        amount: event.target.value, completeMonth: "unknown", separateFromSalary: "unknown",
                      })} />
                    <L04Field name={`${name}-date`} label="Última fecha de pago del mes" type="date" value={row.date}
                      error={fieldError("date")} onChange={(event) => update(row.month, {
                        date: event.target.value, sameEmployer: "unknown", completeMonth: "unknown",
                      })} />
                    {receiptQuestions.map(([key, label]) => (
                      <L04Tri key={key} name={`${name}-${key}`} label={label} value={row[key]}
                        error={fieldError(key)} onChange={(value) => update(row.month, { [key]: value })} />
                    ))}
                  </>}
                  <Button type="button" variant="ghost" onClick={() => setState((current) => ({
                    ...current, rows: current.rows.filter(({ month }) => month !== row.month),
                  }))}>Quitar {monthName(row.month)}</Button>
                </fieldset>
              );
            })}
            <div role="status" aria-label="Resultado de meses reales" className="space-y-2 text-sm">
              {totals && result && "months" in result ? <>
                <p className="font-semibold">{result.status === "complete" ? "Total de meses reales verificados" : "Subtotal de meses reales verificados"} · {result.months.length} de 12</p>
                <p>Bruto {dop(totals.gross)} · ISR estimado {dop(totals.isr)} · Neto {dop(totals.net)}</p>
                <p className="text-muted">Meses incluidos: {result.months.map(({ month }) => monthName(month)).join(", ")}.</p>
              </> : (
                <p className="text-muted">{Object.keys(errors).length ? "Hay datos por corregir. Total de meses reales N/D."
                  : result && "reason" in result && messages[result.reason] ? messages[result.reason] : "Sin meses reales verificados. Total N/D."}</p>
              )}
            </div>
            {result && "missing" in result && (result.months.length > 0 || rows.length > 0) && (
              <details className="text-sm">
                <summary className="flex min-h-11 cursor-pointer items-center font-medium">Detalle por mes</summary>
                <ul className="space-y-1">
                  {result.months.map(({ month, payroll }) => (
                    <li key={month}><span className="capitalize">{monthName(month)}</span> · Bruto {dop(payroll.grossMonthly)}
                      {" · "}ISR {dop(payroll.components.isr.amount)} · Neto {dop(payroll.netMonthly)}</li>
                  ))}
                  {result.missing.map(({ month, reason }) => (
                    <li key={month} className="text-muted"><span className="capitalize">{monthName(month)}</span> · {missingMessages[reason]}</li>
                  ))}
                </ul>
              </details>
            )}
          </>}
        </div>
      </details>
      {restored && <p className="mt-2 text-sm text-muted">{ACTUAL_NOT_RESTORED}</p>}
      <p aria-live="polite" aria-atomic="true" className={state.notice ? "mt-2 text-sm text-muted" : "sr-only"}>{state.notice}</p>
    </section>
  );
}
