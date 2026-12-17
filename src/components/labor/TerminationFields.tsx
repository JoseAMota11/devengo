import type { ReactNode } from "react";
import { canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { DateInput } from "@/components/calculators/DateInput";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import { formatCivilDateEsDo } from "@/lib/format/date";
import { emptyRow, fillFullMonths, isFullMonth, rowKey, type DateDraft } from "./christmas-form";
import { dateHandlers, newPeriod, terminationEarningsTemplate, type AccrualDraft, type DateKey, type FormErrors,
  type PeriodDraft, type TerminationDraft } from "./termination-form";

export const answerOptions = [["unknown", "No sé"], ["yes", "Sí"], ["no", "No"]] as const;
const selectClass = "w-full min-h-12 rounded-xl border border-control-line bg-surface px-3 text-sm text-ink";
const grid = "grid gap-3 sm:grid-cols-2";

export function TerminationSelect<V extends string>({ id, label, value, options, onChange, help, error }: {
  id: string; label: string; value: V; options: ReadonlyArray<readonly [V, string]>;
  onChange: (value: V) => void; help?: string; error?: string;
}) {
  const describedBy = [error && `${id}-error`, help && `${id}-help`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <select id={id} className={selectClass} value={value} onChange={(event) => {
        const selected = options.find(([option]) => option === event.currentTarget.value);
        if (selected) onChange(selected[0]);
      }} aria-invalid={Boolean(error) || undefined} aria-describedby={describedBy}>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
      <InlineError id={`${id}-error`} message={error} />
      {help && <p id={`${id}-help`} className="text-xs leading-relaxed text-muted">{help}</p>}
    </div>
  );
}

export function TerminationSection({ label, children, open }: { label: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="min-w-0 rounded-2xl border border-line bg-surface px-4 sm:px-5">
      <summary className="min-h-12 cursor-pointer py-3 text-base font-semibold text-ink">{label}</summary>
      <div className="space-y-4 pb-5 pt-1">{children}</div>
    </details>
  );
}

const dateLabels: Record<DateKey, string> = {
  startDate: "Fecha de ingreso",
  exerciseDate: "Fecha de comunicación del desahucio",
  endDate: "Último día con el contrato vigente",
  asOf: "Fecha de corte de los pagos recibidos",
};

const protections = [
  ["art26", "¿Había una garantía vigente de empleo por un plazo determinado?"],
  ["workerSuspension", "¿Estaba suspendido el contrato por una causa propia de la persona trabajadora?"],
  ["vacation", "¿Estabas de vacaciones cuando te comunicaron el desahucio?"],
  ["art232", "¿Aplicaba la protección de maternidad del art. 232?"],
  ["art392", "¿Aplicaba el fuero sindical?"],
] as const;

type FieldProps = {
  draft: TerminationDraft;
  change: (patch: Partial<TerminationDraft>) => void;
  errors: FormErrors;
};

export function TerminationEligibilityFields({ draft, change, errors, updateDate, historicCutoff }: FieldProps & {
  updateDate: (key: DateKey, change: (value: DateDraft) => DateDraft) => void; historicCutoff: string;
}) {
  return (
    <TerminationSection label="Empleo y terminación" open>
      <div className={grid}>
        {Object.entries(dateLabels).map(([name, label]) => {
          const key = name as DateKey;
          return <DateInput key={key} id={`l03-${key}`} label={label} error={errors[key]}
            {...dateHandlers(draft.dates[key], (update) => updateDate(key, update))}
            helperText={key === "exerciseDate" ? "Si el cese fue inmediato, usa la misma fecha del último día con contrato vigente."
              : key === "asOf" ? "Incluye solo los pagos comprobados hasta esa fecha de 2026." : undefined} />;
        })}
        <TerminationSelect id="l03-regime" label="Régimen laboral" value={draft.regime}
          options={[["unknown", "No sé"], ["ordinary-private-nonsectorized", "Privado no sectorizado"], ["other", "Público, doméstico u otro régimen"]]}
          onChange={regime => change({ regime })} />
        <TerminationSelect id="l03-contractType" label="Tipo de contrato" value={draft.contractType}
          options={[["unknown", "No sé"], ["indefinite", "Por tiempo indefinido"], ["other", "Por tiempo determinado, por obra u otro"]]}
          onChange={contractType => change({ contractType })} />
        <TerminationSelect id="l03-cause" label="Forma de terminación" value={draft.cause}
          options={[["unknown", "No sé"], ["employer-desahucio", "Desahucio del empleador"], ["other", "Despido, dimisión, renuncia u otra causa"]]}
          onChange={cause => change({ cause })} />
        <TerminationSelect id="l03-continuousSingleEmployer" label="¿Fue un empleo continuo con el mismo empleador?"
          value={draft.continuousSingleEmployer} options={answerOptions} onChange={continuousSingleEmployer => change({ continuousSingleEmployer })} />
        <TerminationSelect id="l03-completionConfirmed" label="¿El contrato terminó en la fecha indicada?"
          value={draft.completionConfirmed} options={answerOptions} onChange={completionConfirmed => change({ completionConfirmed })} />
        <TerminationSelect id="l03-writtenCommunication" label="¿Te comunicaron el desahucio por escrito?"
          value={draft.writtenCommunication} options={answerOptions} onChange={writtenCommunication => change({ writtenCommunication })} />
        <TerminationSelect id="l03-authorityReportedWithin48h" label="¿El empleador informó a la autoridad laboral dentro de 48 horas?"
          value={draft.authorityReportedWithin48h} options={answerOptions} onChange={authorityReportedWithin48h => change({ authorityReportedWithin48h })} />
        {draft.dates.startDate.raw && draft.dates.startDate.raw <= historicCutoff && (
          <TerminationSelect id="l03-historical" label="¿Hubo liquidaciones anuales hasta el 1 de enero de 2005?"
            value={draft.historical} options={answerOptions} error={errors.priorAnnualSettlements}
            onChange={historical => change({ historical })} />
        )}
        <TerminationSelect id="l03-nonstandardTermsOrAdvances" label="¿Hubo otros anticipos de prestaciones, liquidaciones o condiciones especiales?"
          value={draft.nonstandardTermsOrAdvances} options={answerOptions} onChange={nonstandardTermsOrAdvances => change({ nonstandardTermsOrAdvances })} />
      </div>
      <fieldset className="min-w-0 border-t border-line pt-3">
        <legend className="text-sm font-semibold text-ink">Protecciones y disputas</legend>
        <p className="mb-3 text-xs text-muted">Responde según la situación cuando te comunicaron el desahucio. No necesitas indicar detalles personales.</p>
        <div className={grid}>
          {protections.map(([key, label]) => (
            <TerminationSelect key={key} id={`l03-${key}`} label={label} value={draft.protections[key]} options={answerOptions}
              onChange={value => change({ protections: { ...draft.protections, [key]: value } })} />
          ))}
          <TerminationSelect id="l03-otherProhibitionOrDispute" label="¿Hubo otra protección legal o una disputa sobre la terminación?"
            value={draft.otherProhibitionOrDispute} options={answerOptions} onChange={otherProhibitionOrDispute => change({ otherProhibitionOrDispute })}
            help="Incluye protecciones que surgieron entre la comunicación y el último día con contrato vigente." />
        </div>
      </fieldset>
    </TerminationSection>
  );
}

export function TerminationNoticeFields({ draft, change, errors }: FieldProps) {
  return (
    <TerminationSection label="Preaviso y salario ordinario" open>
      <div className={grid}>
        <TerminationSelect id="l03-notice" label="¿Se otorgó preaviso?" value={draft.notice}
          options={[["unknown", "No sé"], ["given", "Sí, se otorgó"], ["omitted", "No, el cese fue inmediato"]]}
          error={errors.notice}
          onChange={notice => change({ notice, noticeDays: "", obligations: "unknown", arrangement: "unknown" })}
          help="Si el tramo cambia entre el día anterior al aviso y el último día con contrato vigente, el importe queda N/D." />
        {draft.notice === "given" && (
          <>
            <DayInput id="l03-notice-days" label="Días de preaviso verificados" value={draft.noticeDays}
              error={errors["notice.verifiedDays"]} onChange={noticeDays => change({ noticeDays })} />
            <TerminationSelect id="l03-notice-obligations" label="¿Continuaron el salario y las demás obligaciones del contrato?"
              value={draft.obligations} options={answerOptions} onChange={obligations => change({ obligations })} />
            <TerminationSelect id="l03-notice-arrangement" label="¿Hubo interrupción, renuncia al plazo u otro acuerdo sobre el preaviso?"
              value={draft.arrangement} options={answerOptions} onChange={arrangement => change({ arrangement })} />
          </>
        )}
        <TerminationSelect id="l03-fixed" label="¿Tu sueldo ordinario mensual fue fijo e invariable?"
          value={draft.fixed} options={answerOptions} error={errors.terminationBase} onChange={fixed => change({ fixed, monthly: "" })}
          help="Confirma el último año, o todo el empleo si duró menos. Excluye comisiones, pagos variables y en especie." />
        {draft.fixed === "yes" && <MoneyInput id="l03-monthly" label="Sueldo ordinario mensual fijo" value={draft.monthly}
          error={errors["terminationBase.monthly"]} onValueChange={monthly => change({ monthly })} />}
      </div>
    </TerminationSection>
  );
}

function DayInput({ id, label, value, onChange, error }: {
  id: string; label: string; value: string; onChange: (value: string) => void; error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <input id={id} className={selectClass} type="text" inputMode="numeric" value={value}
        onChange={(event) => onChange(event.target.value)} aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined} />
      {error && <InlineError id={`${id}-error`} message={error} />}
    </div>
  );
}

function PeriodFields({ id, label, index, period, errors, fromPath, toPath, update, remove }: {
  id: string; label: string; index: number; period: PeriodDraft; errors: FormErrors; fromPath: string; toPath: string;
  update: (field: "from" | "to", change: (date: DateDraft) => DateDraft) => void; remove: () => void;
}) {
  return (
    <div className="space-y-2">
      <div className={grid}>
        <DateInput id={`${id}-from`} label={`Inicio · ${label} ${index + 1}`}
          {...dateHandlers(period.from, change => update("from", change))} error={errors[fromPath]} />
        <DateInput id={`${id}-to`} label={`Fin · ${label} ${index + 1}`}
          {...dateHandlers(period.to, change => update("to", change))} error={errors[toPath]} />
      </div>
      <Button size="sm" variant="ghost" onClick={remove} aria-label={`Quitar ${label} ${index + 1}`}>Quitar período</Button>
    </div>
  );
}

export function TerminationVacationFields({ draft, change, errors, reserveId, updatePeriod, updateAccrual }: FieldProps & {
  reserveId: () => string;
  updatePeriod: (group: "ranges" | "accruals", id: string, field: "from" | "to", change: (date: DateDraft) => DateDraft) => void;
  updateAccrual: (id: string, patch: Partial<AccrualDraft>) => void;
}) {
  const nextAccrual = (): AccrualDraft => ({ ...newPeriod(reserveId()), usage: "unknown", remaining: "" });
  return (
    <>
      <TerminationSection label="Vacaciones disfrutadas" open>
        <TerminationSelect id="l03-ranges" label="¿Conoces las fechas de las vacaciones disfrutadas?"
          value={draft.rangesState} options={[["unknown", "No sé"], ["known", "Sí, puedo confirmarlas o no disfruté vacaciones"]]}
          onChange={rangesState => change({ rangesState, ...(draft.ranges.length && rangesState === "unknown" ? {
            ranges: [], protections: { ...draft.protections, vacation: "unknown" }, otherProhibitionOrDispute: "unknown",
          } : {}) })}
          help="Incluye los períodos que coincidieron con la comunicación o con el preaviso. Si no hubo vacaciones, deja la lista vacía." />
        {draft.rangesState === "known" && (
          <>
            {draft.ranges.map((period, index) => (
              <PeriodFields key={period.id} id={`l03-range-${index}`} label="vacaciones disfrutadas" index={index}
                fromPath={`actualVacationRanges.${index}.from`} toPath={`actualVacationRanges.${index}.to`} errors={errors} period={period}
                update={(field, value) => updatePeriod("ranges", period.id, field, value)}
                remove={() => change({ ranges: draft.ranges.filter(({ id }) => id !== period.id) })} />
            ))}
            <Button size="sm" onClick={() => change({ ranges: [...draft.ranges, newPeriod(reserveId())] })}>Añadir período disfrutado</Button>
          </>
        )}
      </TerminationSection>
      <TerminationSection label="Vacaciones por compensar">
        <div className={grid}>
          <TerminationSelect id="l03-accrual-history" label="¿Conoces todos los períodos adquiridos con días por compensar?"
            value={draft.accrualHistory} options={[["unknown", "No sé"], ["complete", "Sí, conozco el historial completo"]]}
            onChange={accrualHistory => change({ accrualHistory, accruals: [] })}
            help="Incluye los días que quedaban justo antes de registrar los pagos en efectivo. Deja la lista vacía si no quedaban días." />
          <MoneyInput id="l03-habitual" label="Remuneración habitual mensual al terminar" value={draft.habitual}
            helperText="Déjala en blanco si no puedes confirmar el importe."
            onValueChange={habitual => change({ habitual })} error={errors["vacation.habitualMonthlyRemuneration.monthly"]} />
          <TerminationSelect id="l03-vac-variable" label="¿La remuneración habitual incluía pagos variables?"
            value={draft.vacationVariable} options={answerOptions} onChange={vacationVariable => change({ vacationVariable })} />
        </div>
        {draft.accrualHistory === "complete" && (
          <>
            {draft.accruals.map((period, index) => {
              const field = `vacation.accrualHistory.outstanding.${index}`;
              return (
                <div key={period.id} className="space-y-2 rounded-xl border border-line p-3">
                  <PeriodFields id={`l03-accrual-${index}`} label="período adquirido" index={index} errors={errors} period={period}
                    fromPath={`${field}.accrualStart`} toPath={`${field}.accrualEnd`}
                    update={(date, value) => updatePeriod("accruals", period.id, date, value)}
                    remove={() => change({ accruals: draft.accruals.filter(({ id }) => id !== period.id) })} />
                  <div className={grid}>
                    <TerminationSelect id={`l03-accrual-${index}-usage`} label={`Días disfrutados · período ${index + 1}`}
                      value={period.usage} options={[["unknown", "No sé"], ["wholly-unused", "Sin disfrutar"], ["partially-used", "Disfruté una parte"]]}
                      error={errors[`${field}.usage`]}
                      onChange={usage => updateAccrual(period.id, { usage, remaining: "" })} />
                    {period.usage === "partially-used" && <DayInput id={`l03-accrual-${index}-remaining`}
                      label={`Días pendientes verificados · período ${index + 1}`} value={period.remaining}
                      onChange={remaining => updateAccrual(period.id, { remaining })}
                      error={errors[`${field}.usage.verifiedRemainingDays`]} />}
                  </div>
                </div>
              );
            })}
            <Button size="sm" onClick={() => change({ accruals: [...draft.accruals, nextAccrual()] })}>Añadir período adquirido</Button>
          </>
        )}
      </TerminationSection>
    </>
  );
}

export function TerminationChristmasFields({ draft, change, errors, fill, setFill }: FieldProps & {
  fill: string; setFill: (value: string) => void;
}) {
  const template = terminationEarningsTemplate(draft.dates);
  return (
    <TerminationSection label="Regalía pascual devengada">
      <div className={grid}>
        <TerminationSelect id="l03-earnings" label="¿Tienes tus salarios ordinarios devengados en 2026?"
          value={draft.earnings} options={[["unknown", "No puedo confirmarlos"], ["provided", "Sí, ingresar por período"]]}
          onChange={earnings => change({ earnings, rows: {}, commissions: "unknown", commissionsConfirmed: false })} />
        <TerminationSelect id="l03-variable" label="¿Hubo pagos variables sin clasificar como salario ordinario?"
          value={draft.variable} options={answerOptions} onChange={variable => change({ variable })} />
        {draft.earnings === "provided" && (
          <TerminationSelect id="l03-commissions" label="¿Hubo comisiones en esos períodos?"
            value={draft.commissions} options={answerOptions}
            onChange={commissions => change({ commissions, commissionsConfirmed: false,
              rows: Object.fromEntries(Object.entries(draft.rows).map(([key, row]) => [key, { ...row, commissions: "", zeroConfirmed: false }])) })} />
        )}
      </div>
      {draft.earnings === "provided" && <>
        {draft.commissions === "yes" && <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={draft.commissionsConfirmed}
            onChange={(event) => change({ commissionsConfirmed: event.target.checked })} />
          Confirmo que las comisiones son salario ordinario devengado.
        </label>}
        {template.length > 0 ? <>
          <div className={grid}>
            <MoneyInput id="l03-earnings-fill" label="Salario ordinario de un mes completo" value={fill} onValueChange={setFill}
              helperText="Puedes rellenar los meses completos. Revisa cada período y completa los meses parciales." />
            <Button className="self-center" disabled={canonicalSalaryAmount(fill).value === null}
              onClick={() => {
                const rows = fillFullMonths(draft.rows, template, fill);
                if (canonicalSalaryAmount(fill).value !== "0.00") {
                  for (const row of template.filter(isFullMonth)) {
                    const key = rowKey(row);
                    rows[key] = { ...rows[key]!, zeroConfirmed: false };
                  }
                }
                change({ rows });
              }}>Rellenar meses completos</Button>
          </div>
          <ul className="space-y-2">
            {template.map((row, index) => {
              const key = rowKey(row);
              const current = draft.rows[key] ?? emptyRow;
              const label = `${formatCivilDateEsDo(row.from)} a ${formatCivilDateEsDo(row.to)}`;
              const zeroError = errors[`christmas.rows.${index}.zeroConfirmed`];
              const zeroErrorId = `l03-zero-${row.from}-error`;
              const update = (patch: Partial<typeof current>) => change({ rows: { ...draft.rows, [key]: { ...current, ...patch } } });
              return (
                <li key={key} className="space-y-2 rounded-xl border border-line p-3">
                  <div className={grid}>
                    <MoneyInput id={`l03-earnings-${row.from}`} label={`Salario ordinario · ${label}`}
                      error={errors[`christmas.rows.${index}.ordinary`]} value={current.ordinary}
                      onValueChange={ordinary => update({ ordinary, zeroConfirmed: false })} />
                    {draft.commissions === "yes" && <MoneyInput id={`l03-commissions-${row.from}`} label={`Comisiones ordinarias · ${label}`}
                      error={errors[`christmas.rows.${index}.ordinaryCommissions`]} value={current.commissions}
                      onValueChange={commissions => update({ commissions, zeroConfirmed: false })} />}
                  </div>
                  <label className="flex min-h-11 items-center gap-2 text-sm">
                    <input type="checkbox" checked={current.zeroConfirmed}
                      aria-invalid={zeroError ? true : undefined} aria-describedby={zeroError ? zeroErrorId : undefined}
                      onChange={(event) => {
                        update(event.target.checked ? { ordinary: "0.00", commissions: draft.commissions === "yes" ? "0.00" : "", zeroConfirmed: true }
                          : { zeroConfirmed: false });
                      }} aria-label={`Confirmar cero devengado · ${label}`} />
                    Confirmar cero devengado
                  </label>
                  <InlineError id={zeroErrorId} message={zeroError} />
                </li>
              );
            })}
          </ul>
        </> : <p className="text-sm text-muted">Completa las fechas de ingreso y terminación para ver los períodos.</p>}
      </>}
    </TerminationSection>
  );
}
