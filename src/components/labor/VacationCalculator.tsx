"use client";

import { useEffect, useMemo, useState } from "react";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { DateInput } from "@/components/calculators/DateInput";
import { EmptyState } from "@/components/calculators/EmptyState";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { ResultPanel } from "@/components/calculators/ResultPanel";
import { SourceNote } from "@/components/calculators/SourceNote";
import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import type { Tri } from "@/domain/labor/contracts";
import { calculateVacation, completedServicePeriods, type VacationComponent, type VacationInput, type VacationResult } from "@/domain/labor/vacation";
import { laborSources } from "@/domain/regulations/labor-sources";
import { formatCivilDateEsDo, validateCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import { ChoiceGroup, triOptions } from "./ChoiceGroup";
import { issueMessage, notCalculatedMessages, OFFICIAL_DISCLAIMER, unsupportedMessages } from "./labor-messages";

type Moment = "during-employment" | "termination" | "";
type PendingAnswer = "none" | "some" | "unknown" | "";
type HistoryAnswer = "listed" | "none" | "unknown" | "";
type UsageChoice = "wholly-unused" | "partially-used" | "unknown";
type PeriodDraft = { usage: UsageChoice; remaining: string };

const controlClass = "min-h-11 w-full min-w-0 rounded-xl border border-control-line bg-surface px-3 text-base text-ink";
const sourceIds = ["L-S01", "L-S02", "L-S21", "L-S10", "L-S06"] as const;
const MAX_VACATION_RANGES = 10;
const dailyFormatter = new Intl.NumberFormat("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 6 });

function dop(amount: string) {
  return formatDopPreview(Number(amount));
}

function checkedDate(raw: string) {
  const result = raw ? validateCivilDate(raw) : null;
  return { value: result?.status === "valid" ? result.isoDate : null, error: result && result.status !== "valid" ? result.reason : null };
}

function periodLabel(start: string, end: string) {
  return `${formatCivilDateEsDo(start)} – ${formatCivilDateEsDo(end)}`;
}

export function VacationCalculator() {
  const [regime, setRegime] = useState<VacationInput["regime"] | "">("");
  const [contract, setContract] = useState<VacationInput["contractType"] | "">("");
  const [startDate, setStartDate] = useState("");
  const [moment, setMoment] = useState<Moment>("");
  const [referenceDate, setReferenceDate] = useState("");
  const [cause, setCause] = useState<"employer-desahucio" | "other" | "">("");
  const [monthly, setMonthly] = useState("");
  const [variablePay, setVariablePay] = useState<Tri | "">("");
  const [finalPaycheck, setFinalPaycheck] = useState("");
  const [pending, setPending] = useState<PendingAnswer>("");
  const [selected, setSelected] = useState<Record<string, PeriodDraft>>({});
  const [history, setHistory] = useState<HistoryAnswer>("");
  const [ranges, setRanges] = useState<{ id: number; from: string; to: string }[]>([]);
  const [announcement, setAnnouncement] = useState("");

  const start = checkedDate(startDate);
  const reference = checkedDate(referenceDate);
  const salary = canonicalSalaryAmount(monthly);
  const finalAmount = canonicalSalaryAmount(finalPaycheck);
  const periods = useMemo(() => start.value && reference.value ? completedServicePeriods(start.value, reference.value) : [],
    [start.value, reference.value]);
  const chosen = periods.filter(({ accrualStart }) => selected[accrualStart]);
  const rangeDates = ranges.map((range) => ({ ...range, fromDate: checkedDate(range.from), toDate: checkedDate(range.to) }));
  const remainingErrors = chosen.map(({ accrualStart }) => {
    const draft = selected[accrualStart]!;
    return draft.usage === "partially-used" && !/^\d{1,3}$/.test(draft.remaining.trim()) ? "Indica los días restantes con un número entero." : null;
  });

  const missing = !regime ? "Indica el régimen laboral."
    : !contract ? "Indica el tipo de contrato."
    : !start.value ? "Indica la fecha de ingreso."
    : !moment ? "Indica si la evaluación es durante el empleo o al terminar el contrato."
    : !reference.value ? (moment === "termination" ? "Indica el último día trabajado." : "Indica la fecha de evaluación.")
    : moment === "termination" && !cause ? "Indica la causa de terminación."
    : salary.value === null ? "Indica la remuneración mensual habitual."
    : !variablePay ? "Indica si tu remuneración incluye pagos variables."
    : finalPaycheck.trim() && finalAmount.value === null ? "Revisa el último pago parcial."
    : !pending ? "Indica si tienes un período de vacaciones completo sin disfrutar."
    : pending === "some" && !chosen.length ? "Selecciona el período pendiente."
    : remainingErrors.some(Boolean) ? "Indica los días restantes verificados."
    : !history ? "Indica las vacaciones que disfrutaste."
    : history === "listed" && (!ranges.length || rangeDates.some(({ fromDate, toDate }) => !fromDate.value || !toDate.value))
      ? "Completa las fechas de las vacaciones disfrutadas."
    : null;

  const result = useMemo(() => {
    if (missing) return null;
    const input: VacationInput = {
      regime: regime as VacationInput["regime"],
      contractType: contract as VacationInput["contractType"],
      startDate: start.value!,
      assessment: moment === "termination"
        ? { kind: "termination", endDate: reference.value!, cause: cause as "employer-desahucio" | "other" }
        : { kind: "during-employment", assessmentDate: reference.value! },
      habitualMonthlyRemuneration: { kind: "fixed-monthly", monthly: salary.value!, hasVariablePay: variablePay as Tri },
      ...(finalAmount.value !== null ? { finalPartialPaycheck: finalAmount.value } : {}),
      accrualHistory: {
        state: pending === "unknown" ? "unknown" : "complete",
        outstanding: pending === "some" ? chosen.map(({ accrualStart, accrualEnd }) => {
          const draft = selected[accrualStart]!;
          return {
            accrualStart, accrualEnd,
            usage: draft.usage === "partially-used"
              ? { state: draft.usage, verifiedRemainingDays: Number(draft.remaining.trim()) }
              : { state: draft.usage },
          };
        }) : [],
      },
      actualVacations: history === "unknown" ? "unknown"
        : history === "none" ? [] : rangeDates.map(({ fromDate, toDate }) => ({ from: fromDate.value!, to: toDate.value! })),
    };
    return calculateVacation(input);
  }, [missing, regime, contract, start.value, moment, reference.value, cause, salary.value, variablePay, finalAmount.value, pending, chosen, selected, history, rangeDates]);

  const ok = result?.status === "ok" ? result : null;
  const feedback = missing ?? (result?.status === "invalid" ? issueMessage(result.issues)
    : result?.status === "unsupported" ? unsupportedMessages[result.reason]
    : result?.status === "blocked" ? "El período cierra exactamente a los 5 años de servicio. El Código admite leerlo como 14 o 18 días y la decisión jurídica sigue pendiente (D-02). No se muestra un importe."
    : "");
  const nextAnnouncement = ok ? `Vacaciones: ${dop(ok.subtotalCalculated)}.` : feedback;
  useEffect(() => {
    const timeout = window.setTimeout(() => setAnnouncement(nextAnnouncement), 450);
    return () => window.clearTimeout(timeout);
  }, [nextAnnouncement]);

  function togglePeriod(accrualStart: string, checked: boolean) {
    setSelected((previous) => {
      const next = { ...previous };
      if (checked) next[accrualStart] = { usage: "wholly-unused", remaining: "" };
      else delete next[accrualStart];
      return next;
    });
  }

  const form = (
    <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-ink">Contrato y fechas</h2>
        <p className="text-sm text-muted">No pedimos nombre, cédula ni empresa. Los datos no salen de tu navegador.</p>
      </div>
      <div className="grid gap-4">
        <div className="space-y-1.5">
          <label htmlFor="vacaciones-regimen" className="block text-sm font-medium text-ink">Régimen laboral</label>
          <select id="vacaciones-regimen" value={regime} onChange={(event) => setRegime(event.target.value as VacationInput["regime"] | "")} className={controlClass}>
            <option value="">Selecciona</option>
            <option value="ordinary">Ordinario del Código de Trabajo</option>
            <option value="domestic">Trabajo doméstico</option>
            <option value="other-special">Otro régimen especial</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="vacaciones-contrato" className="block text-sm font-medium text-ink">Tipo de contrato</label>
          <select id="vacaciones-contrato" value={contract} onChange={(event) => setContract(event.target.value as VacationInput["contractType"] | "")} className={controlClass}>
            <option value="">Selecciona</option>
            <option value="indefinite">Por tiempo indefinido</option>
            <option value="other">Por tiempo determinado, obra u otro</option>
          </select>
        </div>
      </div>
      <DateInput id="vacaciones-ingreso" label="Fecha de ingreso" value={startDate} onValueChange={setStartDate} error={start.error} />
      <ChoiceGroup name="vacaciones-momento" legend="¿Cuándo se evalúan las vacaciones?" value={moment} onChange={setMoment}
        options={[{ value: "during-employment", label: "Durante el empleo" }, { value: "termination", label: "Al terminar el contrato" }]} />
      {moment ? (
        <DateInput id="vacaciones-referencia" label={moment === "termination" ? "Último día trabajado" : "Fecha de evaluación"}
          value={referenceDate} onValueChange={setReferenceDate} error={reference.error}
          helperText="Debe estar en 2026. Los períodos se cuentan por años de servicio desde la fecha de ingreso." />
      ) : null}
      {moment === "termination" ? (
        <ChoiceGroup name="vacaciones-causa" legend="Causa de terminación" value={cause} onChange={setCause}
          options={[{ value: "employer-desahucio", label: "Desahucio del empleador" }, { value: "other", label: "Otra causa" }]} />
      ) : null}
      <div className="space-y-4 border-t border-line pt-4">
        <MoneyInput id="vacaciones-salario" label="Remuneración mensual habitual" value={monthly} onValueChange={setMonthly} error={salary.error}
          helperText="El sueldo fijo de un mes ordinario, no el último pago parcial." />
        <ChoiceGroup name="vacaciones-variable" legend="¿Tu remuneración incluye comisiones, incentivos u otros pagos variables?"
          value={variablePay} options={triOptions} onChange={setVariablePay} />
        <MoneyInput id="vacaciones-pago-final" label="Último pago parcial (opcional, informativo)" value={finalPaycheck}
          onValueChange={setFinalPaycheck} error={finalPaycheck.trim() ? finalAmount.error : null} helperText="No se usa como base del cálculo." />
      </div>
      <div className="space-y-4 border-t border-line pt-4">
        <ChoiceGroup name="vacaciones-pendiente" legend="¿Tienes un período anual de vacaciones completo sin disfrutar?" value={pending} onChange={setPending}
          options={[{ value: "none", label: "No" }, { value: "some", label: "Sí" }, { value: "unknown", label: "No sé" }]} />
        {pending === "some" ? (
          periods.length ? (
            <fieldset className="min-w-0 space-y-3">
              <legend className="mb-1 text-sm font-medium text-ink">Períodos completos a la fecha de referencia</legend>
              {periods.map(({ serviceYear, accrualStart, accrualEnd }) => {
                const id = `vacaciones-periodo-${accrualStart}`;
                const draft = selected[accrualStart];
                const errorIndex = chosen.findIndex((period) => period.accrualStart === accrualStart);
                return (
                  <div key={accrualStart} className="space-y-2 rounded-xl border border-line p-3">
                    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
                      <input id={id} type="checkbox" checked={Boolean(draft)} onChange={(event) => togglePeriod(accrualStart, event.target.checked)}
                        className="mt-1 size-4 accent-[var(--color-primary)]" />
                      <span>Año de servicio {serviceYear}: {periodLabel(accrualStart, accrualEnd)}</span>
                    </label>
                    {draft ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <label htmlFor={`${id}-uso`} className="block text-sm font-medium text-ink">Uso del período</label>
                          <select id={`${id}-uso`} value={draft.usage} className={controlClass}
                            onChange={(event) => setSelected((previous) => ({ ...previous, [accrualStart]: { ...draft, usage: event.target.value as UsageChoice } }))}>
                            <option value="wholly-unused">Sin usar</option>
                            <option value="partially-used">Usado en parte</option>
                            <option value="unknown">No sé</option>
                          </select>
                        </div>
                        {draft.usage === "partially-used" ? (
                          <div className="space-y-1.5">
                            <label htmlFor={`${id}-dias`} className="block text-sm font-medium text-ink">Días restantes verificados</label>
                            <input id={`${id}-dias`} type="text" inputMode="numeric" autoComplete="off" value={draft.remaining} className={controlClass}
                              aria-invalid={Boolean(remainingErrors[errorIndex]) || undefined}
                              aria-describedby={remainingErrors[errorIndex] ? `${id}-dias-error` : undefined}
                              onChange={(event) => setSelected((previous) => ({ ...previous, [accrualStart]: { ...draft, remaining: event.target.value } }))} />
                            <InlineError id={`${id}-dias-error`} message={draft.remaining.trim() ? remainingErrors[errorIndex] : null} />
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </fieldset>
          ) : (
            <p className="text-sm text-muted">{start.value && reference.value ? "Ningún año de servicio está completo a la fecha de referencia." : "Indica la fecha de ingreso y la de referencia para ver los períodos."}</p>
          )
        ) : null}
        <ChoiceGroup name="vacaciones-disfrutadas" legend="Vacaciones disfrutadas desde el ingreso" value={history} onChange={setHistory}
          options={[{ value: "listed", label: "Las indico" }, { value: "none", label: "No he tomado" }, { value: "unknown", label: "No sé" }]}
          helperText="Las vacaciones disfrutadas sustituyen el salario de su período; no se suman como ingreso adicional." />
        {history === "listed" ? (
          <div className="space-y-3">
            {rangeDates.map(({ id, from, to, fromDate, toDate }, index) => (
              <fieldset key={id} className="min-w-0 space-y-2 rounded-xl border border-line p-3">
                <legend className="px-1 text-sm font-medium text-ink">Vacaciones {index + 1}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <DateInput id={`vacaciones-desde-${id}`} label="Desde" value={from} error={fromDate.error}
                    onValueChange={(value) => setRanges((previous) => previous.map((range) => range.id === id ? { ...range, from: value } : range))} />
                  <DateInput id={`vacaciones-hasta-${id}`} label="Hasta" value={to} error={toDate.error}
                    onValueChange={(value) => setRanges((previous) => previous.map((range) => range.id === id ? { ...range, to: value } : range))} />
                </div>
                <Button variant="ghost" size="sm" onClick={() => setRanges((previous) => previous.filter((range) => range.id !== id))}>
                  Quitar vacaciones {index + 1}
                </Button>
              </fieldset>
            ))}
            <Button disabled={ranges.length >= MAX_VACATION_RANGES}
              onClick={() => setRanges((previous) => [...previous, { id: (previous.at(-1)?.id ?? 0) + 1, from: "", to: "" }])}>
              Agregar vacaciones disfrutadas
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );

  return (
    <CalculatorLayout form={form} result={<VacationResultPanel result={ok} feedback={feedback}
      announcement={announcement === nextAnnouncement ? announcement : ""} blocked={Boolean(result && !ok)} />} />
  );
}

function ComponentRow({ title, component }: { title: string; component: VacationComponent }) {
  return (
    <div className="rounded-lg border border-hero-border p-3 text-sm">
      <p className="font-medium text-hero-ink">{title}</p>
      {component.state === "calculated" ? (
        <p className="mt-1 font-mono tabular-nums text-hero-ink">
          {component.days} {component.days === 1 ? "día" : "días"} · {dop(component.amount)}
        </p>
      ) : (
        <p className="mt-1 text-hero-muted">{notCalculatedMessages[component.reason]}</p>
      )}
      {component.accrualPeriod ? <p className="mt-1 text-xs text-hero-muted">Período {periodLabel(...component.accrualPeriod)}</p> : null}
      {component.state === "calculated" && component.zeroReason ? <p className="mt-1 text-xs text-hero-muted">Cero legal: el servicio no supera cinco meses.</p> : null}
    </div>
  );
}

function VacationResultPanel({ result, feedback, announcement, blocked }: {
  result: VacationResult | null; feedback: string; announcement: string; blocked: boolean;
}) {
  const acquiredTitle = result?.acquired?.kind === "vacation-remuneration"
    ? "Remuneración de vacaciones (sustituye el salario del período)"
    : "Compensación por vacaciones no disfrutadas";
  return (
    <ResultPanel
      title="Vacaciones estimadas"
      badgeLabel={result ? "Estimación · 2026" : blocked ? "No disponible" : "Pendiente"}
      primaryValue={result ? dop(result.subtotalCalculated) : "RD$ —"}
      primaryCaption={result ? (result.complete ? "Total de componentes calculados." : "Subtotal de componentes calculados.") : OFFICIAL_DISCLAIMER}
      statusAnnouncement={announcement}
      secondaryMetrics={result ? [
        { label: "Fecha de referencia", value: formatCivilDateEsDo(result.referenceDate) ?? result.referenceDate },
        { label: "Salario diario (mensual ÷ 23.83)", value: `RD$ ${dailyFormatter.format(Number(result.dailySalary))}` },
      ] : undefined}
      footer={result ? (
        <SourceNote title="Metodología y fuentes" summary="Días × remuneración mensual habitual ÷ 23.83, redondeado al centavo por componente.">
          <p>Con al menos un año de servicio corresponden 14 días por período y 18 días con más de cinco años. El cierre en exactamente cinco años queda sin importe hasta una decisión jurídica.</p>
          <p>En la terminación por desahucio del empleador antes del primer año, la proporción aplica cuando el servicio supera cinco meses: de 6 a 12 días según los meses cumplidos.</p>
          <p>Las fechas se cuentan por aniversarios civiles desde el ingreso. Si una fecha cae en un fin de mes ambiguo, no se muestra un importe.</p>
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
        <div className="space-y-3">
          {result.acquired ? <ComponentRow title={acquiredTitle} component={result.acquired.component} /> : null}
          {result.proportional ? <ComponentRow title="Vacaciones proporcionales" component={result.proportional} /> : null}
          {!result.acquired && !result.proportional ? <p className="text-sm text-hero-muted">No hay un período pendiente declarado.</p> : null}
          <div className="space-y-2 text-sm text-hero-muted">
            <p>Gravadas por ISR y cotizables a la TSS. El importe es bruto.</p>
            {result.acquired?.kind === "vacation-remuneration" ? <p>No es un ingreso adicional: sustituye el salario del período de vacaciones.</p> : null}
            {result.acquired?.kind === "cash-compensation" ? <p>Es un derecho adquirido, distinto de las indemnizaciones por terminación (preaviso y cesantía), que no se calculan aquí.</p> : null}
            <p>{OFFICIAL_DISCLAIMER}</p>
          </div>
        </div>
      ) : (
        <EmptyState title={blocked ? "Resultado no disponible" : "Vacaciones pendientes"} description={feedback} />
      )}
    </ResultPanel>
  );
}
