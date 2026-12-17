"use client";

import { ActualPayrollSupplement } from "@/components/labor/ActualPayrollSupplement";
import { ACTUAL_NOT_SAVED } from "@/components/labor/actual-month-form";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { DateInput } from "@/components/calculators/DateInput";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { SaveScenario } from "@/components/scenarios/SaveScenario";
import { draftMoney, useRecoveredDraft } from "@/components/scenarios/useRecoveredDraft";
import { buildSalaryContext, canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import { initialPayrollDate, payrollCoverage } from "@/domain/payroll/coverage";
import { compareOffers, weeklyHours, weeklyHoursTotalError, type OfferComparison } from "@/domain/simulations/compare-offers";
import { getCurrentRdCivilDate, validateCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import type { ScenarioData } from "@/lib/storage/scenario-schema";
import { OfferResults } from "./OfferResults";
import { ChristmasQuestions, christmasConfirmation, emptyChristmasAnswers, type ChristmasAnswers } from "@/components/labor/ChristmasQuestions";
import { CHRISTMAS_NOT_RESTORED, CHRISTMAS_NOT_SAVED } from "@/components/labor/labor-messages";

const emptyOffer = {
  grossMonthly: "",
  modality: "",
  netCashBenefitMonthly: "",
  nonCashBenefitMonthly: "",
  expensesMonthly: "",
  possibleNetBonus: "",
  workHoursWeekly: "",
  commuteHoursWeekly: "",
};

type OfferDraft = typeof emptyOffer;
type Horizon = "calendar-year" | "rolling-12-months";
type SavedOffers = Extract<ScenarioData, { kind: "offers" }>["inputs"];

const moneyFields = [
  { key: "netCashBenefitMonthly", label: "Beneficios netos en efectivo al mes",
    help: "Pagos con neto confirmado, fuera de la nómina ordinaria." },
  { key: "nonCashBenefitMonthly", label: "Valor mensual de beneficios en especie",
    help: "Por ejemplo, seguro o equipos. Su valor se muestra aparte." },
  { key: "expensesMonthly", label: "Gastos mensuales de la oferta",
    help: "Transporte, comida u otros gastos de tu bolsillo. Cuenta cada gasto una vez." },
  { key: "possibleNetBonus", label: "Bono neto posible (un solo pago)",
    help: "Monto neto confirmado por separado. Se suma solo en el escenario con bono." },
] as const;

const hourFields = [
  { key: "workHoursWeekly", label: "Horas de trabajo por semana",
    placeholder: "Ej. 40", help: "Total de horas trabajadas en una semana típica. Si necesitas decimales, usa punto." },
  { key: "commuteHoursWeekly", label: "Horas de traslado por semana",
    placeholder: "Ej. 5", help: "Suma la ida y vuelta de todos los días presenciales de la semana." },
] as const;

const controlClass = "min-h-11 w-full min-w-0 rounded-xl border border-control-line bg-surface px-3 text-base text-ink";
const modalities: Record<string, string> = { presencial: "Presencial", hibrida: "Híbrida", remota: "Remota" };

function subscribeToDate() {
  return () => {};
}

function readServerDate() {
  return "";
}

function offerModality(value: string): SavedOffers["modalityA"] {
  return value === "presencial" || value === "hibrida" || value === "remota" ? value : "";
}

function restoreOffer(offer: SavedOffers["a"], modality: SavedOffers["modalityA"]): OfferDraft {
  return { ...offer, modality, workHoursWeekly: offer.workHoursWeekly ?? "", commuteHoursWeekly: offer.commuteHoursWeekly ?? "" };
}

function offerDraftFields(draft: OfferDraft) {
  return [draft.modality, draftMoney(draft.grossMonthly),
    ...moneyFields.map(({ key }) => draftMoney(draft[key])),
    ...hourFields.map(({ key }) => draft[key])];
}

function readOptionalMoney(raw: string) {
  if (!raw.trim()) return { value: "0.00", error: null };
  const amount = canonicalSalaryAmount(raw);
  return { value: amount.value ?? "0.00", error: amount.value === null ? amount.error ?? "Ingresa un monto." : null };
}

function readHours(raw: string) {
  const value = raw.trim();
  if (!value) return { value: null, error: null };
  const parsed = weeklyHours.safeParse(value);
  return parsed.success ? { value: parsed.data, error: null } : { value: null, error: parsed.error.issues[0]?.message ?? "Revisa las horas indicadas." };
}

function readOffer(draft: OfferDraft) {
  const grossMonthly = canonicalSalaryAmount(draft.grossMonthly);
  const netCashBenefitMonthly = readOptionalMoney(draft.netCashBenefitMonthly);
  const nonCashBenefitMonthly = readOptionalMoney(draft.nonCashBenefitMonthly);
  const expensesMonthly = readOptionalMoney(draft.expensesMonthly);
  const possibleNetBonus = readOptionalMoney(draft.possibleNetBonus);
  const workHoursWeekly = readHours(draft.workHoursWeekly);
  const commuteHoursWeekly = readHours(draft.commuteHoursWeekly);
  const hoursTotalError = workHoursWeekly.error || commuteHoursWeekly.error
    ? null : weeklyHoursTotalError(workHoursWeekly.value, commuteHoursWeekly.value);
  const values = {
    grossMonthly, netCashBenefitMonthly, nonCashBenefitMonthly, expensesMonthly, possibleNetBonus, workHoursWeekly, commuteHoursWeekly,
  };
  const invalid = hoursTotalError !== null || Object.values(values).some(({ error }) => error !== null);
  const input = !invalid && grossMonthly.value !== null
    ? {
      grossMonthly: grossMonthly.value, netCashBenefitMonthly: netCashBenefitMonthly.value,
      nonCashBenefitMonthly: nonCashBenefitMonthly.value, expensesMonthly: expensesMonthly.value,
      possibleNetBonus: possibleNetBonus.value, workHoursWeekly: workHoursWeekly.value, commuteHoursWeekly: commuteHoursWeekly.value,
    }
    : null;

  return { values, invalid, input, hoursTotalError };
}

// L02-REV-M5: regalía amounts, annual cash with regalía and N/D states join the existing announcement.
function christmasAnnouncement(result: OfferComparison, notes: readonly (string | null)[]) {
  return (["a", "b"] as const).map((key, index) => {
    const offer = result[key];
    const label = key.toUpperCase();
    if (offer.christmas.status === "complete") {
      return ` Regalía de la oferta ${label}, ${formatDopPreview(Number(offer.christmas.amount))}; efectivo anual con regalía, ${
        offer.availableWithChristmas === null ? "N/D" : formatDopPreview(Number(offer.availableWithChristmas))}.`;
    }
    return offer.christmas.status === "unavailable" || notes[index] ? ` Regalía de la oferta ${label} N/D.` : "";
  }).join("");
}

function christmasFor(answers: ChristmasAnswers) {
  if (!answers.contract && !answers.fullYear && !answers.variablePay) return { confirmation: null, note: null };
  const answer = christmasConfirmation(answers);
  return answer.status === "ready" ? { confirmation: answer.confirmation, note: null } : { confirmation: null, note: answer.message };
}

function OfferFields({ offer, draft, fields, hoursTotalError, onChange, christmas, onChristmasChange }: {
  offer: "A" | "B";
  draft: OfferDraft;
  fields: ReturnType<typeof readOffer>["values"];
  hoursTotalError: string | null;
  onChange: (key: keyof OfferDraft, value: string) => void;
  christmas: ChristmasAnswers;
  onChristmasChange: (answers: ChristmasAnswers) => void;
}) {
  const id = `oferta-${offer.toLowerCase()}`;
  const hoursTotalErrorId = `${id}-horas-total-error`;
  const hasOptionalError = hoursTotalError || [...moneyFields, ...hourFields].some(({ key }) => fields[key].error);

  return (
    <fieldset className="min-w-0 rounded-2xl border border-line bg-surface px-4 pb-4 sm:px-5 sm:pb-5">
      <legend className="px-2 text-lg font-semibold text-ink">Oferta {offer}</legend>
      <div className="mt-2 space-y-4">
        <MoneyInput id={`${id}-bruto`} label="Sueldo bruto mensual" value={draft.grossMonthly}
          onValueChange={(value) => onChange("grossMonthly", value)} error={fields.grossMonthly.error}
          helperText="Sueldo fijo, antes de deducciones, sin los pagos que declares abajo." />
        <div className="space-y-1.5">
          <label htmlFor={`${id}-modalidad`} className="block text-sm font-medium text-ink">Modalidad</label>
          <select id={`${id}-modalidad`} value={draft.modality}
            onChange={(event) => onChange("modality", event.target.value)} className={controlClass}>
            <option value="">Sin indicar</option>
            {Object.entries(modalities).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <details className="group rounded-xl border border-line bg-surface-subtle">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
            <span>
              Detalles opcionales
              {hasOptionalError ? <span className="ml-2 text-[var(--color-error)]">Revisa los campos</span> : null}
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
          </summary>
          <div className="space-y-4 border-t border-line px-3 py-4">
            <p className="text-sm text-muted">
              Completa solo lo que aplique. Declara una sola vez cada pago.
            </p>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold text-ink">Beneficios, gastos y bono</legend>
              <div className="grid gap-3 lg:grid-cols-2">
                {moneyFields.map(({ key, label, help }) => (
                  <MoneyInput key={key} id={`${id}-${key}`} label={label} helperText={help} value={draft[key]}
                    placeholder="Ej. 2,500.00" error={fields[key].error} onValueChange={(value) => onChange(key, value)} />
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold text-ink">Horas semanales</legend>
              <div className="grid gap-3 lg:grid-cols-2">
                {hourFields.map(({ key, label, placeholder, help }) => {
                  const inputId = `${id}-${key}`;
                  const helpId = `${inputId}-ayuda`;
                  const errorId = `${inputId}-error`;
                  const error = fields[key].error;
                  const description = error ? `${errorId} ${helpId}`
                    : hoursTotalError ? `${hoursTotalErrorId} ${helpId}` : helpId;
                  return (
                    <div key={key} className="space-y-1.5">
                      <label htmlFor={inputId} className="block text-sm font-medium text-ink">{label}</label>
                      <input id={inputId} inputMode="decimal" type="text" autoComplete="off" value={draft[key]} placeholder={placeholder}
                        aria-invalid={Boolean(error || hoursTotalError) || undefined} aria-describedby={description}
                        onChange={(event) => onChange(key, event.target.value)} className={controlClass} />
                      <InlineError id={errorId} message={error} />
                      <p id={helpId} className="text-xs leading-relaxed text-muted">{help}</p>
                    </div>
                  );
                })}
              </div>
              <InlineError id={hoursTotalErrorId} message={hoursTotalError} />
            </fieldset>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold text-ink">Regalía pascual de 2026</legend>
              <p className="mb-3 text-sm text-muted">Opcional. Se calcula con el sueldo bruto de esta oferta en el año calendario 2026.</p>
              <ChristmasQuestions name={`${id}-regalia`} answers={christmas} onChange={onChristmasChange} />
            </fieldset>
          </div>
        </details>
      </div>
    </fieldset>
  );
}

export function OfferSimulator({ initial, onDirtyChange }: { initial?: SavedOffers; onDirtyChange?: (dirty: boolean) => void }) {
  const today = useSyncExternalStore(subscribeToDate, getCurrentRdCivilDate, readServerDate);
  const [chosenDate, setChosenDate] = useState<string | null>(initial?.date ?? null);
  const [horizon, setHorizon] = useState<Horizon>(initial?.horizon ?? "calendar-year");
  const [first, setFirst] = useState(() => initial ? restoreOffer(initial.a, initial.modalityA) : emptyOffer);
  const [second, setSecond] = useState(() => initial ? restoreOffer(initial.b, initial.modalityB) : emptyOffer);
  const [christmasA, setChristmasA] = useState(emptyChristmasAnswers);
  const [christmasB, setChristmasB] = useState(emptyChristmasAnswers);
  const [announcement, setAnnouncement] = useState("");
  useRecoveredDraft(onDirtyChange, () => [chosenDate, horizon, offerDraftFields(first), offerDraftFields(second)]);

  const date = chosenDate ?? initialPayrollDate(today);
  const checkedDate = date || chosenDate !== null ? validateCivilDate(date) : null;
  const outsideCoverage = checkedDate?.status === "valid" && (date < payrollCoverage.from || date >= payrollCoverage.untilExclusive);
  const dateError = checkedDate && checkedDate.status !== "valid" ? checkedDate.reason
    : outsideCoverage ? "La fecha queda fuera de la cobertura de nómina de 2026." : null;
  const a = useMemo(() => readOffer(first), [first]);
  const b = useMemo(() => readOffer(second), [second]);
  const christmas = useMemo(() => [christmasFor(christmasA), christmasFor(christmasB)] as const, [christmasA, christmasB]);
  const result = useMemo(() => {
    if (!date || dateError || !a.input || !b.input) return null;
    return compareOffers({ date, horizon, context: buildSalaryContext(false, null), a: a.input, b: b.input },
      { a: christmas[0].confirmation, b: christmas[1].confirmation });
  }, [date, dateError, horizon, a.input, b.input, christmas]);

  const ready = result?.status === "ok";
  const feedback = dateError ? "Revisa la fecha compartida para comparar las ofertas."
    : a.invalid || b.invalid || result ? "Revisa los campos de ambas ofertas."
    : "Ingresa los dos sueldos brutos mensuales para comparar.";
  const christmasAnswered = [christmasA, christmasB].some(({ contract, fullYear, variablePay }) => contract || fullYear || variablePay);
  const nextAnnouncement = ready
    ? `Efectivo mensual disponible. Oferta A, ${formatDopPreview(Number(result.a.monthly.available))}. Oferta B, ${formatDopPreview(Number(result.b.monthly.available))}. ${result.a.coveredMonths.length} de 12 meses cubiertos.`
      + christmasAnnouncement(result, [christmas[0].note, christmas[1].note])
    : feedback;

  useEffect(() => {
    const timeout = window.setTimeout(() => setAnnouncement(nextAnnouncement), 350);
    return () => window.clearTimeout(timeout);
  }, [nextAnnouncement]);

  function reset() {
    setChosenDate(null);
    setHorizon("calendar-year");
    setFirst(emptyOffer);
    setSecond(emptyOffer);
    setChristmasA(emptyChristmasAnswers);
    setChristmasB(emptyChristmasAnswers);
  }

  return (
    <div className="space-y-6">
      <section aria-labelledby="periodo-ofertas" className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="periodo-ofertas" className="text-lg font-semibold text-ink">Período de comparación</h2>
          <Button onClick={reset} variant="ghost" size="sm">Restablecer ofertas</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <DateInput id="ofertas-fecha" value={date} onValueChange={setChosenDate}
            label="Fecha de nómina compartida" error={dateError} helperText="Determina las reglas del mes para ambas ofertas." />
          <div className="space-y-1.5">
            <label htmlFor="ofertas-horizonte" className="block text-sm font-medium text-ink">Horizonte compartido</label>
            <select id="ofertas-horizonte" value={horizon} aria-describedby="ofertas-horizonte-ayuda"
              onChange={(event) => setHorizon(event.target.value === "calendar-year" ? "calendar-year" : "rolling-12-months")}
              className={controlClass + " min-h-12"}>
              <option value="calendar-year">Año calendario 2026</option>
              <option value="rolling-12-months">12 meses desde el mes elegido</option>
            </select>
            <p id="ofertas-horizonte-ayuda" className="text-xs text-muted">La nómina se calcula solo para los meses cubiertos de 2026.</p>
          </div>
        </div>
        {chosenDate === null && today && date !== today ? (
          <p className="text-sm text-muted">La fecha inicial corresponde al último día cubierto.</p>
        ) : null}
        {initial ? <p className="text-sm text-muted">{CHRISTMAS_NOT_RESTORED}</p> : null}
        <p className="text-sm leading-relaxed text-muted">
          Estimación para residentes o domiciliados en RD, con un empleador, régimen contributivo y sueldo fijo de mes completo.
          Se usa el sueldo bruto como base cotizable antes de topes. El mínimo sectorial queda sin verificar.
        </p>
      </section>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <OfferFields offer="A" draft={first} fields={a.values} hoursTotalError={a.hoursTotalError}
          onChange={(key, value) => setFirst((prev) => ({ ...prev, [key]: value }))} christmas={christmasA} onChristmasChange={setChristmasA} />
        <OfferFields offer="B" draft={second} fields={b.values} hoursTotalError={b.hoursTotalError}
          onChange={(key, value) => setSecond((prev) => ({ ...prev, [key]: value }))} christmas={christmasB} onChristmasChange={setChristmasB} />
      </div>
      <p role="status" className="sr-only">{announcement === nextAnnouncement ? announcement : ""}</p>
      <OfferResults result={ready ? result : null} referenceMonth={date.slice(0, 7)} feedback={feedback}
        christmasNotes={[christmas[0].note, christmas[1].note]}
        modalities={[modalities[first.modality] ?? "Sin indicar", modalities[second.modality] ?? "Sin indicar"]}
        action={<SaveScenario surface="default" notice={christmasAnswered ? `${CHRISTMAS_NOT_SAVED} ${ACTUAL_NOT_SAVED}` : ACTUAL_NOT_SAVED} data={ready && a.input && b.input ? { kind: "offers", inputs: {
          date, horizon, a: a.input, b: b.input, modalityA: offerModality(first.modality), modalityB: offerModality(second.modality),
        } } : null} />} />
      <div className="grid items-start gap-4 md:grid-cols-2">
        <ActualPayrollSupplement id="actual-offer-a" title="Meses reales · Oferta A"
          scope={JSON.stringify([date, horizon, initial])} gross={a.values.grossMonthly.value}
          context={buildSalaryContext(false, null)} available={Boolean(date) && !dateError && horizon === "calendar-year"}
          restored={Boolean(initial)} />
        <ActualPayrollSupplement id="actual-offer-b" title="Meses reales · Oferta B"
          scope={JSON.stringify([date, horizon, initial])} gross={b.values.grossMonthly.value}
          context={buildSalaryContext(false, null)} available={Boolean(date) && !dateError && horizon === "calendar-year"}
          restored={Boolean(initial)} />
      </div>
      <p className="text-sm text-muted">Los datos del formulario son temporales.</p>
    </div>
  );
}
