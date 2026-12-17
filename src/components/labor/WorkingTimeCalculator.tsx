"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { calculateNightShift, calculateOvertime } from "@/domain/labor/working-time";
import { l04Rules } from "@/domain/regulations/l04-rules";
import { formatDopPreview } from "@/lib/format/money";
import { RD_TIME_ZONE } from "@/lib/format/date";
import { focusL04Field, L04Field, L04Select, L04Tri } from "./L04Fields";
import { deriveWorkingTime, emptyWorkDraft, workFieldForIssue, workScheduleTemplate, type WorkDraft } from "./working-time-form";

const methods = [
  ["detailed", "Horario diurno detallado"], ["preclassified", "Horas extra ya clasificadas"],
  ["shift", "Turno ordinario nocturno"], ["no-night", "Semana sin trabajo nocturno"],
] as const;

const regimeQuestions = [
  ["standardRegime", "¿Aplica el régimen privado ordinario de 8 h diarias y 44 h semanales?"],
  ["exemptRole", "¿Aplica una excepción del artículo 150 (dirección, inspección, representación o labor intermitente, entre otras)?"],
  ["alternativeSchedule", "¿Aplica una jornada reducida, especial, continua, promediada o una resolución de cierre distinta?"],
  ["enhancedRateOrBanking", "¿Aplica un convenio con un recargo mayor, banco de horas o sustitución de pago?"],
  ["defaultRest", "¿Tu descanso semanal es el ordinario del sábado al mediodía al lunes a las 00:00?"],
] as const;

const messages: Record<string, string> = {
  coverage: "La semana debe estar completa dentro de la cobertura de 2026.",
  "incomplete-week": "Confirma el horario y el trabajo efectivo de toda la semana, después de su cierre.",
  "working-regime-unknown": "Falta confirmar las condiciones de tu jornada.",
  "ordinary-rate-unknown": "Falta confirmar el sueldo fijo ordinario.",
  "calendar-unknown": "Confirma los días no laborables adicionales de esta semana.",
  "art-150": "La jornada de las funciones exceptuadas por el artículo 150 queda fuera de cobertura.",
  schedule: "La jornada informada queda fuera del horario ordinario cubierto.",
  "alternate-weekly-rest": "Los descansos semanales acordados en otro horario quedan fuera de cobertura.",
  "weekly-rest-work": "Hay trabajo durante el descanso semanal. Su compensación requiere otra evaluación.",
  "holiday-work": "Hay trabajo en un feriado nacional. Su compensación requiere otra evaluación.",
  "local-nonworking-day": "Hay trabajo durante un día no laborable adicional.",
  "night-or-mixed-overtime-week": "Hay trabajo nocturno o mixto en la semana diurna.",
  "schedule-deviation": "El exceso posterior exige haber trabajado todo el horario ordinario de ese día, respetando los tramos del horario.",
  "ordinary-after-68": "Hay tiempo ordinario después de 68 horas efectivas. El importe de esa semana queda N/D.",
  "preclassified-overlap": "El registro incluye un horario o pago fuera del alcance de la estimación.",
  "preclassification-unverified": "Completa las cuatro duraciones y confirma el registro que clasifica las horas.",
  "mixed-shift": "Los turnos mixtos o reputados nocturnos quedan fuera de cobertura.",
  "night-overtime": "La estimación nocturna requiere un turno íntegramente ordinario de ocho horas.",
  "incomplete-shift": "Faltan tramos o confirmaciones del turno y de la semana.",
};
const issuesText: Record<string, string> = {
  "week-start-saturday": "Elige un sábado.",
  "interval-order": "El tramo debe terminar después de empezar.",
  "overlapping-intervals": "Revisa los tramos superpuestos.",
  "outside-week": "El tramo rebasa el límite de la semana o del día.",
  "preclassified-inconsistent": "Las duraciones contradicen la jornada o el tramo declarado.",
  "actual-after-assessment": "El tramo informado como trabajado termina en el futuro.",
  "local-day-outside-or-duplicate": "Usa fechas distintas y dentro de la semana.",
  "shift-exceeds-week": "El total semanal es inferior al tiempo trabajado en el turno.",
};
const stampFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone: RD_TIME_ZONE,
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
type WorkResult = ReturnType<typeof calculateOvertime> | ReturnType<typeof calculateNightShift>;

function money(amount: string) {
  return formatDopPreview(Number(amount));
}

function WorkResultPanel({ result, attempted }: { result: WorkResult | null; attempted: boolean }) {
  if (!result || result.status !== "ok") {
    const status = result && "reason" in result ? messages[result.reason] : attempted ? "Hay datos por corregir." : "Completa la jornada para estimar el importe.";
    return <p role="status" className="text-muted">{status}</p>;
  }
  if ("band35" in result) {
    return (
      <div role="status" className="space-y-3">
        <p><strong>Compensación bruta adicional</strong> <span className="block text-2xl font-semibold tabular-nums">{money(result.total.amount)}</span></p>
        {result.total.state === "confirmed-zero" && <p>No se registraron horas extra.</p>}
        {result.total.state === "calculated" && result.total.roundedToZero && <p>Importe positivo redondeado a cero.</p>}
        <dl className="space-y-2 text-sm">
          <div><dt>Equivalente a tarifa ordinaria de las horas extra</dt><dd>{money(result.ordinaryRateEquivalent)}</dd></div>
          <div><dt>Recargo extraordinario</dt><dd>{money(result.premium)}</dd></div>
          {([["35 %", result.band35], ["100 %", result.band100]] as const).map(([label, band]) => (
            <div key={String(label)}><dt>Tramo {String(label)}</dt><dd>{(band.seconds / 3600).toLocaleString("es-DO", { maximumFractionDigits: 4 })} h · {money(band.grossAdditional)}{band.roundedToZero ? " (redondeado a cero)" : ""}</dd></div>
          ))}
        </dl>
        <p className="text-sm text-muted">El sueldo ordinario se mantiene separado. La estimación no evalúa el límite trimestral.</p>
      </div>
    );
  }
  return (
    <div role="status" className="space-y-2">
      <p><strong>Prima nocturna bruta adicional</strong> <span className="block text-2xl font-semibold tabular-nums">{money(result.nightPremium.amount)}</span></p>
      {result.grossShiftValue && result.ordinaryRateEquivalent
        ? <p>Equivalente ordinario incluido en el sueldo {money(result.ordinaryRateEquivalent)}. Valor de referencia del turno {money(result.grossShiftValue)}.</p>
        : <p>Sin trabajo nocturno confirmado.</p>}
    </div>
  );
}

export function WorkingTimeCalculator() {
  const [draft, setDraft] = useState(emptyWorkDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<WorkResult | null>(null);
  const [attempted, setAttempted] = useState(false);

  function change(values: Partial<WorkDraft>) {
    setDraft((current) => ({ ...current, ...values }));
    setErrors({});
    setResult(null);
    setAttempted(false);
  }

  function text(key: keyof WorkDraft & ("salary" | "weekStart" | "localDays" | "extra35" | "extra100" | "ordinaryTail" | "total" | "plannedNight" | "workedNight"),
    label: string, options: { type?: string; help?: string } = {}) {
    return <L04Field name={key} label={label} value={draft[key]} error={errors[key]} {...options}
      onChange={(event) => change(key === "weekStart"
        ? { weekStart: event.target.value, schedule: [], scheduleConfirmed: false, localConfirmed: false, recordVerified: "unknown", ordinaryVerified: "unknown" }
        : { [key]: event.target.value, ...(key === "localDays" ? { localConfirmed: false } : {}) })} />;
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const mapped = deriveWorkingTime(draft, stampFormatter.format(new Date()).replace(" ", "T"));
    const next = mapped.input && (mapped.input.mode === "shift" || mapped.input.mode === "no-night"
      ? calculateNightShift(mapped.input) : calculateOvertime(mapped.input));
    const validation = { ...mapped.errors };
    if (next?.status === "invalid") {
      for (const issue of next.issues) {
        const field = workFieldForIssue(issue.path ?? "");
        if (field) validation[field] = issuesText[issue.code] ?? "Revisa este dato.";
      }
    }
    if (next?.status === "unknown" && next.path) {
      validation[workFieldForIssue(next.path)] ??= messages[next.reason] ?? "Completa este dato.";
    }
    setResult(next);
    setErrors(validation);
    setAttempted(true);
    requestAnimationFrame(() => focusL04Field(Object.keys(validation)[0]));
  }

  return (
    <CalculatorLayout form={
      <form onSubmit={submit} noValidate className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <L04Select name="method" label="Tipo de estimación" value={draft.mode} choices={methods}
          onChange={(mode) => change({ mode, scheduleConfirmed: false, recordVerified: "unknown", ordinaryVerified: "unknown", total: "" })} />
        {text("weekStart", "Sábado de inicio de la semana", { type: "date", help: "De sábado a sábado, con cierre al mediodía." })}
        {draft.mode !== "no-night" && text("salary", "Sueldo fijo ordinario mensual (RD$)")}
        {regimeQuestions.map(([key, label]) => (
          <L04Tri key={key} name={key} label={label} value={draft[key]} error={errors[key]} onChange={(value) => change({ [key]: value })} />
        ))}
        {text("localDays", "Días no laborables adicionales", { help: "Si aplica, escribe las fechas AAAA-MM-DD separadas por comas. Los feriados nacionales se incluyen automáticamente." })}
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input id="l04-localDaysConfirmed" type="checkbox" checked={draft.localConfirmed} onChange={(event) => change({ localConfirmed: event.target.checked })} />
          Confirmo si hubo días no laborables adicionales en esta semana.
        </label>
        {draft.mode === "detailed" && (
          <fieldset className="space-y-3">
            <legend className="font-semibold">Horario y tiempo efectivo</legend>
            <Button type="button" variant="secondary" onClick={() => change({ schedule: workScheduleTemplate(draft.weekStart), scheduleConfirmed: false })}>Cargar plantilla 8/44</Button>
            <p className="text-sm text-muted">Edita los días que difieran de la plantilla. Usa HH:mm-HH:mm separado por comas y deja vacío un día sin trabajo. La confirmación aplica a los ocho tramos de fechas.</p>
            {draft.schedule.map((row, index) => (
              <fieldset key={row.date} className="min-w-0 space-y-2 border-t border-line pt-2">
                <legend className="text-sm font-medium">{row.date}{index === 0 ? " desde las 12:00" : index === 7 ? " hasta las 12:00" : ""}</legend>
                {(["scheduled", "worked"] as const).map((kind) => (
                  <L04Field key={kind} name={`days.${index}.${kind}`} label={kind === "scheduled" ? "Horario ordinario" : "Tiempo trabajado"}
                    value={row[kind]} error={errors[`days.${index}.${kind}`]} onChange={(event) => change({
                      scheduleConfirmed: false, schedule: draft.schedule.map((entry, position) => position === index ? { ...entry, [kind]: event.target.value } : entry),
                    })} />
                ))}
              </fieldset>
            ))}
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input id="l04-scheduleConfirmed" type="checkbox" checked={draft.scheduleConfirmed} disabled={draft.schedule.length !== 8}
                onChange={(event) => change({ scheduleConfirmed: event.target.checked })} />
              Confirmo los tramos programados y el trabajo efectivo de toda la semana.
            </label>
          </fieldset>
        )}
        {draft.mode === "preclassified" && <>
          {text("total", "Horas efectivas de toda la semana", { help: "Usa horas decimales con hasta dos decimales o H:MM:SS para segundos exactos." })}
          {text("extra35", "Horas extra al 35 %")}
          {text("extra100", "Horas extra al 100 %")}
          {text("ordinaryTail", "Horas ordinarias después de la hora 68")}
          <L04Tri name="excludedWork" label="¿El registro incluye feriado, descanso, turno mixto/nocturno o un pago especial?"
            value={draft.excludedWork} onChange={(excludedWork) => change({ excludedWork })} />
        </>}
        {(draft.mode === "preclassified" || draft.mode === "no-night") && (
          <L04Tri name="recordVerified" label={draft.mode === "no-night" ? "¿Un registro completo confirma que no hubo trabajo nocturno?"
            : "¿El registro completo confirma el exceso diario y el límite de esta semana?"}
            value={draft.recordVerified} onChange={(recordVerified) => change({ recordVerified })} error={errors.recordVerified} />
        )}
        {draft.mode === "shift" && <>
          {text("plannedNight", "Tramos programados del turno", { help: "Usa AAAA-MM-DDTHH:mm/AAAA-MM-DDTHH:mm. Separa los tramos por comas." })}
          {text("workedNight", "Tramos trabajados del turno")}
          {text("total", "Horas efectivas de toda la semana, incluido el turno", { help: "Usa horas decimales o H:MM:SS." })}
          <L04Tri name="ordinaryVerified" label="¿El registro completo confirma que todo el turno fue ordinario?"
            value={draft.ordinaryVerified} onChange={(ordinaryVerified) => change({ ordinaryVerified })} />
        </>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Estimar compensación</Button>
          <Button type="button" variant="secondary" onClick={() => change(emptyWorkDraft)}>Restablecer</Button>
        </div>
      </form>
    } result={
      <section className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 text-ink sm:p-6" aria-label="Resultado de compensación">
        <h2 className="text-lg font-semibold">Estimación de compensación</h2>
        <WorkResultPanel result={result} attempted={attempted} />
        <p className="text-sm text-muted">Cobertura de {l04Rules.fullWeeks} semanas completas en 2026, entre el 3 de enero y el 26 de diciembre al mediodía.</p>
        <Link href="/calculadoras/salario#horas-extra-pagadas" className="inline-flex min-h-11 items-center text-sm font-medium underline">Declarar horas extra ya pagadas en nómina</Link>
      </section>
    } />
  );
}
