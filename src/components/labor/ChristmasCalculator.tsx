"use client";

import { useEffect, useState } from "react";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { DateInput } from "@/components/calculators/DateInput";
import { EmptyState } from "@/components/calculators/EmptyState";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { ResultPanel } from "@/components/calculators/ResultPanel";
import { SourceNote } from "@/components/calculators/SourceNote";
import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { Button } from "@/components/ui/Button";
import { calculateChristmasSalary, type ChristmasSalaryResult } from "@/domain/labor/christmas";
import type { Tri } from "@/domain/labor/contracts";
import { laborSources } from "@/domain/regulations/labor-sources";
import { formatCivilDateEsDo } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import { ChoiceGroup, triOptions } from "./ChoiceGroup";
import {
  blankDate, deriveChristmasForm, emptyRow, fillFullMonths, isFullMonth, retainDrafts, rowKey, type DateDraft, type PaymentChoice, type RowDraft,
} from "./christmas-form";
import { christmasWarningMessages, issueMessage, OFFICIAL_DISCLAIMER, unsupportedMessages } from "./labor-messages";

const monthFormatter = new Intl.DateTimeFormat("es-DO", { month: "long", year: "numeric", timeZone: "UTC" });
const sourceIds = ["L-S01", "L-S02", "L-S19", "L-S20", "L-S08", "L-S06", "L-S14"] as const;

const paymentOptions = [
  { value: "none-paid", label: "No he recibido pagos" },
  { value: "partially-paid", label: "Recibí un pago parcial" },
  { value: "fully-paid", label: "Ya la recibí completa" },
  { value: "unknown", label: "No sé" },
] as const;

function dop(amount: string) {
  return formatDopPreview(Number(amount));
}

function rowLabel(from: string, to: string) {
  return isFullMonth({ from, to }) ? monthFormatter.format(new Date(`${from}T00:00:00Z`)) : `${formatCivilDateEsDo(from)} – ${formatCivilDateEsDo(to)}`;
}

export function ChristmasCalculator() {
  const [contract, setContract] = useState<Tri | "">("");
  const [startDate, setStartDate] = useState<DateDraft>(blankDate);
  const [exited, setExited] = useState<"yes" | "no" | "">("");
  const [exitDate, setExitDate] = useState<DateDraft>(blankDate);
  const [cutoff, setCutoff] = useState<DateDraft>(blankDate);
  const [includeForecast, setIncludeForecast] = useState(false);
  const [hasCommissions, setHasCommissions] = useState<Tri | "">("");
  const [commissionsConfirmed, setCommissionsConfirmed] = useState(false);
  const [variablePay, setVariablePay] = useState<Tri | "">("");
  const [rows, setRows] = useState<Record<string, RowDraft>>({});
  const [fill, setFill] = useState("");
  const [payment, setPayment] = useState<PaymentChoice>("");
  const [paid, setPaid] = useState("");
  const [announcement, setAnnouncement] = useState({ values: ["", "", ""], text: "" });

  const derived = deriveChristmasForm({
    contract, startDate, exited, exitDate, cutoff, includeForecast, hasCommissions, commissionsConfirmed, variablePay, rows, payment, paid,
  });
  const { start, exit, template, scheduleReady, rows: parsedRows, paid: paidAmount, withCommissions, missing, input } = derived;

  // A valid schedule can remove every interval. While a date is unresolved, retain the last valid schedule's drafts.
  const signature = scheduleReady ? template.map(rowKey).join(",") : null;
  const [syncedSignature, setSyncedSignature] = useState<string | null>(null);
  if (signature !== null && signature !== syncedSignature) {
    setSyncedSignature(signature);
    setRows((previous) => retainDrafts(previous, template));
  }

  // At most 13 rows: recomputing on each render is cheap and avoids memoizing a derived object.
  const result = input ? calculateChristmasSalary(input) : null;

  const ok = result?.status === "ok" ? result : null;
  const feedback = missing ?? (result?.status === "invalid" ? issueMessage(result.issues)
    : result?.status === "unsupported" ? unsupportedMessages[result.reason] : "");
  const accruedAnnouncement = ok ? `Regalía devengada: ${dop(ok.accrued.amount)}.` : feedback;
  const annualAnnouncement = ok ? `Regalía anual: ${ok.annual.amount === null ? "N/D" : dop(ok.annual.amount)}.` : "";
  const payableAnnouncement = ok ? `Saldo pendiente: ${ok.payable.balance === "N/D" ? "N/D" : dop(ok.payable.balance)}.` : "";
  useEffect(() => {
    const values = [accruedAnnouncement, annualAnnouncement, payableAnnouncement];
    const timeout = window.setTimeout(() => setAnnouncement((previous) => {
      if (values.every((value, index) => value === previous.values[index])) return previous;
      const text = values.filter((value, index) => value && value !== previous.values[index]).join(" ");
      return { values, text };
    }), 450);
    return () => window.clearTimeout(timeout);
  }, [accruedAnnouncement, annualAnnouncement, payableAnnouncement]);

  function updateRow(key: string, patch: Partial<RowDraft>) {
    setRows((previous) => ({ ...previous, [key]: { ...(previous[key] ?? emptyRow), ...patch } }));
  }

  function fillMonths() {
    if (canonicalSalaryAmount(fill).value === null) return;
    setRows((previous) => fillFullMonths(previous, template, fill));
  }

  const dateHandlers = (setter: (update: (previous: DateDraft) => DateDraft) => void) => ({
    onValueChange: (raw: string) => setter((previous) => previous.raw === raw ? previous : { ...previous, raw }),
    onIncompleteChange: (incomplete: boolean) => setter((previous) => previous.incomplete === incomplete ? previous : { ...previous, incomplete }),
  });

  const form = (
    <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-ink">Empleo y salarios de 2026</h2>
        <p className="text-sm text-muted">No pedimos nombre, cédula ni empresa. Los datos no salen de tu navegador.</p>
      </div>
      <ChoiceGroup name="regalia-contrato" legend="¿Tu contrato es por tiempo indefinido con un empleador privado no sectorizado?"
        value={contract} options={triOptions} onChange={setContract}
        helperText="Quedan fuera el trabajo doméstico, los contratos por tiempo determinado, por obra o a destajo y los sectores con régimen propio." />
      <DateInput id="regalia-ingreso" label="Fecha de ingreso" value={startDate.raw} {...dateHandlers(setStartDate)} error={start.error} />
      <ChoiceGroup name="regalia-salida" legend="¿La relación laboral terminó en 2026?" value={exited}
        options={[{ value: "no", label: "No, sigo trabajando" }, { value: "yes", label: "Sí" }]} onChange={setExited} />
      {exited === "yes" ? (
        <DateInput id="regalia-salida-fecha" label="Último día trabajado" value={exitDate.raw} {...dateHandlers(setExitDate)} error={exit.error}
          helperText="También es la fecha de corte de los salarios reales." />
      ) : null}
      {exited === "no" ? (
        <div className="space-y-3">
          <DateInput id="regalia-corte" label="Último día con salario real (opcional)" value={cutoff.raw} {...dateHandlers(setCutoff)} error={derived.cutoff.error}
            helperText="Déjalo vacío si solo quieres pronosticar el año. Los salarios hasta esta fecha cuentan como devengados." />
          <label htmlFor="regalia-pronostico" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
            <input id="regalia-pronostico" type="checkbox" checked={includeForecast} onChange={(event) => setIncludeForecast(event.target.checked)}
              className="mt-1 size-4 accent-[var(--color-primary)]" />
            <span>Completar el resto del año con un pronóstico de meses completos</span>
          </label>
        </div>
      ) : null}
      <ChoiceGroup name="regalia-variable" legend="¿Recibes incentivos o pagos variables que no estén clasificados como salario ordinario?"
        value={variablePay} options={triOptions} onChange={setVariablePay} />
      <ChoiceGroup name="regalia-comisiones" legend="¿Recibes comisiones?" value={hasCommissions} options={triOptions} onChange={setHasCommissions} />
      {withCommissions ? (
        <label htmlFor="regalia-comisiones-confirmadas" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
          <input id="regalia-comisiones-confirmadas" type="checkbox" checked={commissionsConfirmed}
            onChange={(event) => setCommissionsConfirmed(event.target.checked)} className="mt-1 size-4 accent-[var(--color-primary)]" />
          <span>Confirmo que son comisiones ordinarias devengadas como parte de mi salario.</span>
        </label>
      ) : null}
      {template.length ? (
        <fieldset className="min-w-0 space-y-4 border-t border-line pt-4">
          <legend className="text-base font-semibold text-ink">Salario ordinario devengado por período</legend>
          <p className="text-sm text-muted">Sin horas extra ni participación en los beneficios. Cada importe es lo devengado en esas fechas.</p>
          <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-3 sm:gap-y-0">
            <MoneyInput id="regalia-rellenar" label="Salario de un mes completo" value={fill} onValueChange={setFill}
              helperText="Rellena los meses completos. Los meses parciales se completan a mano."
              className="sm:row-span-3 sm:grid sm:grid-rows-subgrid" />
            <Button onClick={fillMonths} disabled={canonicalSalaryAmount(fill).value === null}
              className="min-h-12 w-full sm:col-start-2 sm:row-start-2 sm:w-auto sm:whitespace-nowrap">
              Rellenar meses
            </Button>
          </div>
          <ul className="space-y-4">
            {parsedRows.map(({ key, from, to, kind, draft, ordinary, commissions, zero }) => (
              <li key={key} className="space-y-2 rounded-xl border border-line p-3">
                <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-ink">
                  <span className="first-letter:uppercase">{rowLabel(from, to)}</span>
                  <span className="rounded-full bg-surface-subtle px-2 py-0.5 text-xs text-muted">{kind === "actual" ? "Real" : "Pronóstico"}</span>
                </p>
                <MoneyInput id={`regalia-${kind}-${from}`} label={`Salario ordinario, ${rowLabel(from, to)}`} value={draft.ordinary}
                  onValueChange={(value) => updateRow(key, { ordinary: value })} error={ordinary.error} placeholder="Ej. 30,000.00" />
                {withCommissions ? (
                  <MoneyInput id={`regalia-${kind}-${from}-comisiones`} label={`Comisiones ordinarias, ${rowLabel(from, to)}`} value={draft.commissions}
                    onValueChange={(value) => updateRow(key, { commissions: value })} error={commissions.error} placeholder="Ej. 0.00" />
                ) : null}
                {zero ? (
                  <label htmlFor={`regalia-${kind}-${from}-cero`} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
                    <input id={`regalia-${kind}-${from}-cero`} type="checkbox" checked={draft.zeroConfirmed}
                      onChange={(event) => updateRow(key, { zeroConfirmed: event.target.checked })} className="mt-1 size-4 accent-[var(--color-primary)]" />
                    <span>Confirmo que no hubo salario en este período (por ejemplo, licencia no remunerada).</span>
                  </label>
                ) : null}
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}
      <div className="space-y-3 border-t border-line pt-4">
        <ChoiceGroup name="regalia-pago" legend="Pagos de regalía de 2026 recibidos" value={payment} options={paymentOptions} onChange={setPayment} />
        {payment === "partially-paid" ? (
          <MoneyInput id="regalia-pagado" label="Importe ya pagado" value={paid} onValueChange={setPaid} error={paidAmount.error} />
        ) : null}
      </div>
    </div>
  );

  return (
    <CalculatorLayout form={form} result={<ChristmasResult result={ok} feedback={feedback}
      announcement={ok || announcement.values[0] === feedback ? announcement.text : ""}
      blocked={Boolean(result && !ok)} />} />
  );
}

const payableLabels = {
  due: "Saldo pendiente de pago",
  "partially-paid": "Saldo tras el pago parcial",
  "already-paid": "Saldo pendiente (ya pagada)",
  unknown: "Saldo pendiente",
} as const;

function ChristmasResult({ result, feedback, announcement, blocked }: {
  result: ChristmasSalaryResult | null; feedback: string; announcement: string; blocked: boolean;
}) {
  const annual = result?.annual.amount === null ? "N/D" : result ? dop(result.annual.amount) : "";
  const annualLabel = result?.annual.amount === null ? "Regalía anual (año incompleto)"
    : result?.annual.basis === "actual+forecast" ? "Regalía anual con pronóstico" : "Regalía anual";
  return (
    <ResultPanel
      title="Regalía pascual devengada"
      badgeLabel={result ? "Estimación · 2026" : blocked ? "No disponible" : "Pendiente"}
      primaryValue={result ? dop(result.accrued.amount) : "RD$ —"}
      primaryCaption={result
        ? result.accrued.through ? `Salarios reales hasta el ${formatCivilDateEsDo(result.accrued.through)} ÷ 12.` : "Sin salarios reales todavía."
        : OFFICIAL_DISCLAIMER}
      statusAnnouncement={announcement}
      secondaryMetrics={result ? [
        { label: annualLabel, value: annual },
        { label: payableLabels[result.payable.state], value: result.payable.balance === "N/D" ? "N/D" : dop(result.payable.balance) },
        ...(result.payable.state === "partially-paid" ? [{ label: "Pagado", value: dop(result.payable.paid) }] : []),
        { label: "Pago a más tardar", value: formatCivilDateEsDo(result.paymentDueDate) ?? result.paymentDueDate },
        { label: "Salarios reales sumados", value: dop(result.earnings.actual) },
        { label: "Salarios pronosticados sumados", value: dop(result.earnings.forecast) },
      ] : undefined}
      footer={result ? (
        <SourceNote title="Metodología y fuentes" summary="Duodécima parte del salario ordinario devengado en el año calendario.">
          <p>La regalía devengada usa solo salarios reales. La anual suma además el pronóstico, si cubre el resto del año. El saldo se calcula sobre lo devengado. Cada importe se redondea al centavo, mitad hacia arriba.</p>
          <p>Se aplica la duodécima parte completa, conforme a la Suprema Corte de Justicia. El texto del art. 219 y el art. 36 del Reglamento mantienen un tope que la jurisprudencia considera desplazado; esa tensión queda documentada.</p>
          <ul className="list-disc space-y-1 pl-4">
            {sourceIds.map((id) => (
              <li key={id}>
                <a className="inline-block min-h-6 py-1 text-hero-accent underline underline-offset-2" href={laborSources[id].url} target="_blank" rel="noreferrer">
                  {laborSources[id].authority} · {laborSources[id].title}
                </a>
              </li>
            ))}
          </ul>
        </SourceNote>
      ) : undefined}
    >
      {result ? (
        <div className="space-y-2 text-sm text-hero-muted">
          <p>Exenta de ISR y no cotizable a la TSS: el neto es igual al importe legal.</p>
          {result.warnings.map((warning) => (
            <p key={warning} className="rounded-lg border border-hero-border p-3 text-sm text-hero-ink">
              <span className="font-medium">Advertencia: </span>{christmasWarningMessages[warning]}
            </p>
          ))}
          {result.payable.state === "unknown" ? <p>Sin el historial de pagos, el saldo queda N/D. No se supone que sea cero.</p> : null}
          {result.annual.amount === null ? <p>El año no está cubierto. Agrega un pronóstico de meses completos para ver la regalía anual.</p> : null}
          {result.certificateRequired ? <p>Al terminar el contrato, el empleador entrega una constancia escrita de la suma. La regalía se paga a más tardar el 20 de diciembre, sea cual fuere la causa de la terminación.</p> : null}
          <p>{OFFICIAL_DISCLAIMER}</p>
        </div>
      ) : (
        <EmptyState title={blocked ? "Resultado no disponible" : "Regalía pendiente"} description={feedback} />
      )}
    </ResultPanel>
  );
}
