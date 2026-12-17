"use client";

import { ActualPayrollSupplement } from "@/components/labor/ActualPayrollSupplement";
import { ACTUAL_NOT_SAVED } from "@/components/labor/actual-month-form";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BreakdownSegments } from "./BreakdownBar";
import { cn } from "@/lib/cn";
import { CalculatorLayout } from "./CalculatorLayout";
import { EmptyState } from "./EmptyState";
import { MoneyInput } from "./MoneyInput";
import { ResultPanel } from "./ResultPanel";
import { SectorMinimumFields } from "./SectorMinimumFields";
import { SourceNote } from "./SourceNote";
import { SaveScenario } from "@/components/scenarios/SaveScenario";
import { draftMoney, useRecoveredDraft } from "@/components/scenarios/useRecoveredDraft";
import { buildSalaryContext, canonicalSalaryAmount } from "./salary-form";
import { projectOrdinaryPayroll, type PayrollProjection } from "@/domain/payroll/project-payroll";
import { fixedSalaryForecastScenario, projectAnnualWithChristmas, type ChristmasWarning } from "@/domain/labor/annual-christmas";
import { ChristmasQuestions, christmasConfirmation, emptyChristmasAnswers } from "@/components/labor/ChristmasQuestions";
import {
  CHRISTMAS_NOT_RESTORED, CHRISTMAS_NOT_SAVED, christmasWarningMessages, issueMessage, unsupportedMessages,
} from "@/components/labor/labor-messages";
import { payrollSources } from "@/domain/regulations/payroll-sources";
import { formatDopPreview } from "@/lib/format/money";
import type { ScenarioData } from "@/lib/storage/scenario-schema";

const monthFormatter = new Intl.DateTimeFormat("es-DO", {
  month: "long", year: "numeric", timeZone: "UTC",
});

const amountFormatter = new Intl.NumberFormat("es-DO", {
  minimumFractionDigits: 2, maximumFractionDigits: 2,
});
const exclusions = "El neto ordinario no incluye el salario de Navidad (regalía pascual) ni el ajuste anual del ISR.";

type ChristmasLine =
  | { status: "complete"; amount: string; total: string; warnings: ChristmasWarning[] }
  | { status: "pending" | "unavailable"; message: string };
const distribution = [
  { id: "net", label: "Neto" },
  { id: "afp", label: "AFP" },
  { id: "sfs", label: "SFS" },
  { id: "isr", label: "ISR" },
] as const;

type ProjectionTotals = Extract<PayrollProjection, { status: "complete" }>["totals"];

function monthLabel(month: string) {
  return monthFormatter.format(new Date(`${month}-01T00:00:00Z`));
}

function dop(amount: string) {
  return formatDopPreview(Number(amount));
}

type SavedProjection = Extract<ScenarioData, { kind: "projection" }>["inputs"];

export function SalaryProjection({ initial, onDirtyChange }: { initial?: SavedProjection; onDirtyChange?: (dirty: boolean) => void }) {
  const year = initial?.horizon.type === "calendar-year" ? initial.horizon.year : 2026;
  const [salary, setSalary] = useState(initial?.grossMonthly ?? "");
  const [rolling, setRolling] = useState(initial?.horizon.type === "rolling-12-months");
  const [startMonth, setStartMonth] = useState(initial?.horizon.type === "rolling-12-months" ? initial.horizon.startMonth : "2026-01");
  const [useMinimum, setUseMinimum] = useState(Boolean(initial?.minimum));
  const [minimum, setMinimum] = useState(initial?.minimum ?? "");
  const [includeChristmas, setIncludeChristmas] = useState(false);
  const [christmasAnswers, setChristmasAnswers] = useState(emptyChristmasAnswers);
  useRecoveredDraft(onDirtyChange, () => [draftMoney(salary), rolling, startMonth, useMinimum, draftMoney(minimum)]);

  const monthlySalary = canonicalSalaryAmount(salary);
  const sectorMinimum = canonicalSalaryAmount(minimum);
  const minimumError = sectorMinimum.value === "0.00" ? "Ingresa un salario mínimo mayor que cero." : sectorMinimum.error;
  const projection = useMemo(() => {
    if (monthlySalary.value === null) return null;
    const context = buildSalaryContext(useMinimum, sectorMinimum.value);
    if (!context) return null;
    return projectOrdinaryPayroll({
      grossMonthly: monthlySalary.value,
      context,
      horizon: rolling ? { type: "rolling-12-months", startMonth } : { type: "calendar-year", year },
    });
  }, [monthlySalary.value, rolling, sectorMinimum.value, startMonth, useMinimum, year]);

  // L02: the Christmas salary is derived from the same fixed salary through one canonical scenario.
  const christmas = useMemo((): ChristmasLine | null => {
    if (rolling || !includeChristmas || monthlySalary.value === null) return null;
    const answer = christmasConfirmation(christmasAnswers);
    if (answer.status !== "ready") return answer;
    const context = buildSalaryContext(useMinimum, sectorMinimum.value);
    if (!context) return null;
    const { regime, hasUnclassifiedVariablePay } = answer.confirmation;
    const result = projectAnnualWithChristmas({
      context,
      horizon: { type: "calendar-year", year },
      scenario: fixedSalaryForecastScenario({ grossMonthly: monthlySalary.value, regime, hasUnclassifiedVariablePay }),
    });
    if (result.status === "complete") {
      return { status: "complete", amount: result.christmas.amount, total: result.annualNetWithChristmas, warnings: result.warnings };
    }
    return {
      status: "unavailable",
      message: result.status === "unsupported" ? unsupportedMessages[result.reason]
        : result.status === "invalid" ? issueMessage(result.issues) : "La regalía anual no está disponible.",
    };
  }, [rolling, includeChristmas, monthlySalary.value, christmasAnswers, useMinimum, sectorMinimum.value, year]);

  const displayedMonth = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(startMonth) ? monthLabel(startMonth) : null;
  const coveredProjection = projection && "months" in projection ? projection : null;
  const totals = coveredProjection?.status === "complete" ? coveredProjection.totals
    : coveredProjection?.status === "partial" ? coveredProjection.coveredSubtotal : null;

  const form = (
    <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-ink">Parámetros de la proyección</h2>
        <p className="text-sm text-muted">
          Para residentes o domiciliados en RD con sueldo fijo de un mes completo, un empleador y régimen contributivo.
        </p>
      </div>
      <MoneyInput id="proyeccion-salario" label="Salario bruto mensual" value={salary}
        onValueChange={setSalary} error={monthlySalary.error} helperText="Se usa el mismo monto en todos los meses del período." />
      <div className="space-y-2">
        <label htmlFor="proyeccion-horizonte" className="block text-sm font-medium text-ink">Horizonte</label>
        <select id="proyeccion-horizonte" value={rolling ? "rolling" : "calendar"}
          onChange={(event) => setRolling(event.target.value === "rolling")}
          className="min-h-11 w-full rounded-xl border border-control-line bg-surface px-3 text-sm text-ink">
          <option value="calendar">Año calendario {year}</option>
          <option value="rolling">12 meses desde un mes elegido</option>
        </select>
      </div>
      {rolling ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="proyeccion-mes" className="block text-sm font-medium text-ink">Mes inicial</label>
            {displayedMonth ? (
              <time id="proyeccion-mes-civil" dateTime={startMonth} className="font-mono text-xs text-muted">
                {displayedMonth}
              </time>
            ) : null}
          </div>
          <input id="proyeccion-mes" type="month" value={startMonth} onChange={(event) => setStartMonth(event.target.value)}
            aria-describedby={displayedMonth ? "proyeccion-mes-civil proyeccion-mes-ayuda" : "proyeccion-mes-ayuda"}
            placeholder="AAAA-MM"
            aria-invalid={projection?.status === "invalid" || undefined}
            className="min-h-11 w-full min-w-0 rounded-xl border border-control-line bg-surface px-3 text-sm text-ink" />
          <p id="proyeccion-mes-ayuda" className="text-xs text-muted">El formato depende del navegador y de su configuración regional. La cobertura de nómina abarca 2026.</p>
        </div>
      ) : null}
      <SectorMinimumFields enabled={useMinimum} onEnabledChange={setUseMinimum} value={minimum}
        onValueChange={setMinimum} error={minimumError} />
      {!rolling ? (
        <div className="space-y-4 rounded-xl border border-line bg-surface-subtle p-4">
          <label htmlFor="proyeccion-regalia" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-medium text-ink">
            <input id="proyeccion-regalia" type="checkbox" checked={includeChristmas}
              onChange={(event) => setIncludeChristmas(event.target.checked)} className="mt-1 size-4 accent-[var(--color-primary)]" />
            <span>Incluir la regalía pascual de {year} en una línea separada</span>
          </label>
          {initial ? <p className="text-sm text-muted">{CHRISTMAS_NOT_RESTORED}</p> : null}
          {includeChristmas ? <ChristmasQuestions name="proyeccion-regalia" answers={christmasAnswers} onChange={setChristmasAnswers} /> : null}
        </div>
      ) : null}
    </div>
  );

  const feedback = projection?.status === "invalid" ? "Revisa el mes inicial del horizonte."
    : projection?.status === "unsupported" ? (
      projection.reason === "below-sector-minimum" ? "El bruto es inferior al salario mínimo que indicaste."
        : "El contexto indicado está fuera de la cobertura de la proyección."
    ) : useMinimum && buildSalaryContext(useMinimum, sectorMinimum.value) === null
      ? "Ingresa el salario mínimo aplicable en las opciones avanzadas." : "Ingresa un monto mensual válido.";

  return (
    <div className="space-y-6 lg:space-y-8">
      <CalculatorLayout form={form} result={
        <ProjectionResult projection={coveredProjection} totals={totals} christmas={christmas}
          emptyState={<EmptyState title={projection ? "Resultado no disponible" : "Proyección pendiente"} description={feedback} />}
          action={<SaveScenario notice={includeChristmas && !rolling ? `${CHRISTMAS_NOT_SAVED} ${ACTUAL_NOT_SAVED}` : ACTUAL_NOT_SAVED}
            data={totals && monthlySalary.value !== null ? { kind: "projection", inputs: {
            grossMonthly: monthlySalary.value, minimum: useMinimum ? sectorMinimum.value : null,
            horizon: rolling ? { type: "rolling-12-months", startMonth } : { type: "calendar-year", year },
          } } : null} />} />
      } />
      {coveredProjection ? <ProjectionTable projection={coveredProjection} totals={totals} /> : null}
      <ActualPayrollSupplement id="actual-projection" title="Meses reales de la proyección"
        scope={JSON.stringify([year, rolling, startMonth, initial])} gross={monthlySalary.value}
        context={buildSalaryContext(useMinimum, sectorMinimum.value)} available={!rolling && year === 2026}
        restored={Boolean(initial)} />
    </div>
  );
}

function ProjectionResult({ projection, totals, christmas, emptyState, action }: {
  projection: PayrollProjection | null;
  totals: ProjectionTotals | null;
  christmas: ChristmasLine | null;
  emptyState: ReactNode;
  action: ReactNode;
}) {
  const [announcement, setAnnouncement] = useState("");
  const complete = projection?.status === "complete";
  const metrics = totals ? [
    { label: "Bruto acumulado", value: dop(totals.gross) },
    { label: "AFP acumulada", value: dop(totals.afp) },
    { label: "SFS acumulado", value: dop(totals.sfs) },
    { label: "ISR retenido estimado", value: dop(totals.isr) },
    { label: "Deducciones acumuladas", value: dop(totals.deductions) },
    ...(complete ? [{ label: "Promedio semanal del horizonte", value: dop(projection.averageWeeklyNet) }] : []),
    ...(complete && christmas?.status === "complete" ? [
      { label: "Regalía pascual (línea separada)", value: dop(christmas.amount) },
      { label: "Neto anual con regalía", value: dop(christmas.total) },
    ] : []),
  ] : undefined;
  const caption = projection
    ? `${monthLabel(projection.horizon.from)} a ${monthLabel(projection.horizon.through)} · ${projection.coveredMonths.length} de 12 meses cubiertos.`
    : exclusions;
  const title = !projection || complete ? "Neto ordinario anual" : "Subtotal neto de meses cubiertos";
  // L02-REV-M5: the regalía line (amount or N/D) is part of the same polite announcement, once per change.
  const christmasAnnouncement = !complete || !christmas ? ""
    : christmas.status === "complete" ? ` Regalía pascual: ${dop(christmas.amount)}. Neto anual con regalía: ${dop(christmas.total)}.`
    : ` Regalía pascual N/D. ${christmas.message}`;
  const nextAnnouncement = totals ? `${title}: ${dop(totals.net)}. ${caption}${christmasAnnouncement}` : projection ? caption : "";
  useEffect(() => {
    const timeout = window.setTimeout(() => setAnnouncement(nextAnnouncement), 450);
    return () => window.clearTimeout(timeout);
  }, [nextAnnouncement]);

  return (
    <ResultPanel
      title={title}
      badgeLabel={!projection ? "Estimación · 2026" : complete ? "Horizonte completo" : projection.status === "partial" ? "Cobertura parcial" : "Sin cobertura"}
      primaryValue={totals ? dop(totals.net) : "RD$ —"}
      primaryCaption={caption}
      secondaryMetrics={metrics}
      statusAnnouncement={announcement === nextAnnouncement ? announcement : ""}
      action={action}
      footer={projection ? (
        <SourceNote title="Metodología y fuentes" summary="Vigencias, redondeo y equivalentes semanales.">
          <p>Se calcula cada mes con la vigencia aplicable y se suman los importes estimados. El resultado refleja flujos mensuales y no corresponde a una declaración anual.</p>
          <p>El sueldo fijo es la base cotizable antes del tope de cada aporte. Se redondean AFP, SFS e ISR al centavo por mes.</p>
          <p>En un horizonte completo, el promedio semanal divide el neto acumulado entre 52. El equivalente semanal de un mes se calcula como neto mensual × 12 ÷ 52. Ambas cifras son referencias y pueden diferir de los pagos reales.</p>
          {projection.ruleIds.length ? <p className="break-words">{projection.ruleIds.join(" · ")}</p> : null}
          {projection.sourceIds.length ? (
            <ul className="list-disc space-y-1 pl-4">
              {projection.sourceIds.map((id) => (
                <li key={id}>
                  <a className="inline-block min-h-6 py-1 text-hero-accent underline underline-offset-2"
                    href={payrollSources[id].url} target="_blank" rel="noreferrer">{payrollSources[id].title}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </SourceNote>
      ) : undefined}
    >
      {projection ? <div className="space-y-3 text-xs leading-relaxed text-hero-muted">
        {totals ? (
          <div className="space-y-2">
            <BreakdownSegments items={distribution.map(({ id }) => ({
              id, amount: totals[id], colorToken: `var(--color-hero-chart-${id})`,
            }))} />
            <ul aria-label="Distribución del bruto" className="flex flex-wrap gap-x-4 gap-y-1">
              {distribution.map(({ id, label }) => (
                <li key={id} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: `var(--color-hero-chart-${id})` }} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {projection.status === "partial" ? (
          <p className="rounded-lg border border-hero-border p-3 text-sm text-hero-ink">Total de 12 meses no disponible. El subtotal incluye los meses cubiertos.</p>
        ) : null}
        {projection.status === "uncovered" ? (
          <p className="rounded-lg border border-hero-border p-3 text-sm text-hero-ink">El horizonte no incluye meses con nómina verificada.</p>
        ) : null}
        <p>{exclusions}</p>
        {complete && christmas?.status === "complete" ? (
          <div className="space-y-2">
            <p>La regalía es la duodécima parte de los 12 sueldos pronosticados. Es exenta de ISR, no cotizable y no cambia la retención mensual. Estimación; no es una determinación oficial.</p>
            {christmas.warnings.map((warning) => (
              <p key={warning} className="rounded-lg border border-hero-border p-3 text-sm text-hero-ink">
                <span className="font-medium">Advertencia sobre la regalía: </span>{christmasWarningMessages[warning]}
              </p>
            ))}
          </div>
        ) : null}
        {complete && christmas && christmas.status !== "complete" ? (
          <p className="rounded-lg border border-hero-border p-3 text-sm text-hero-ink">Regalía pascual N/D. {christmas.message}</p>
        ) : null}
        <p>{projection.context.estimateMode === "standard" ? "Mínimo sectorial sin verificar."
          : `Mínimo sectorial declarado por ti: ${dop(projection.context.sectorMinimumMonthly)}. Devengo usa ese importe como referencia.`}</p>
        {projection.warnings.includes("synthetic-zero") ? <p>El cero es un caso matemático de referencia.</p> : null}
      </div> : emptyState}
    </ResultPanel>
  );
}

const columns = [
  { id: "gross", label: "Bruto" },
  { id: "afp", label: "AFP" },
  { id: "sfs", label: "SFS" },
  { id: "isr", label: "ISR" },
  { id: "net", label: "Neto" },
] as const;

function ProjectionAmounts({ amounts }: { amounts: Record<(typeof columns)[number]["id"], string> }) {
  return columns.map(({ id }) => (
    <td key={id} className={cn("px-3 py-3 text-right font-mono tabular-nums whitespace-nowrap",
      id === "net" && "font-semibold text-brand-soft-ink")}>
      {amountFormatter.format(Number(amounts[id]))}
    </td>
  ));
}

function ProjectionTable({ projection, totals }: { projection: PayrollProjection; totals: ProjectionTotals | null }) {
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h2 id="desglose-mensual-titulo" className="text-lg font-semibold text-ink">Desglose mensual</h2>
      <p id="desglose-mensual-moneda" className="mt-1 text-sm text-muted">Importes en pesos dominicanos (RD$).</p>
      <p className="mt-1 text-xs text-muted sm:hidden">Desplaza la tabla lateralmente para ver todas las columnas.</p>
      <div className="mt-4 overflow-x-auto rounded-lg" tabIndex={0} role="region"
        aria-labelledby="desglose-mensual-titulo" aria-describedby="desglose-mensual-moneda">
        <table className="w-full border-collapse text-sm text-ink">
          <caption className="sr-only">Montos del horizonte por mes</caption>
          <thead className="border-b border-line bg-surface-subtle text-muted">
            <tr>
              <th scope="col" className="px-3 py-3 text-left font-medium">Mes</th>
              {columns.map(({ id, label }) => (
                <th key={id} scope="col" className={cn("px-3 py-3 text-right font-medium",
                  id === "net" && "font-semibold text-brand-soft-ink")}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {projection.months.map((month) => (
              <tr key={month.month}>
                <th scope="row" className="px-3 py-3 text-left font-medium whitespace-nowrap">{monthLabel(month.month)}</th>
                {month.status === "uncovered" ? (
                  <td colSpan={5} className="px-3 py-3 text-muted">Sin cobertura</td>
                ) : (
                  <ProjectionAmounts amounts={{
                    gross: month.payroll.grossMonthly,
                    afp: month.payroll.components.afp.amount,
                    sfs: month.payroll.components.sfs.amount,
                    isr: month.payroll.components.isr.amount,
                    net: month.payroll.netMonthly,
                  }} />
                )}
              </tr>
            ))}
          </tbody>
          {totals ? (
            <tfoot className="border-t border-control-line bg-surface-subtle font-semibold">
              <tr>
                <th scope="row" className="px-3 py-3 text-left">
                  {projection.status === "partial" ? "Subtotal de meses cubiertos" : "Total del horizonte"}
                </th>
                <ProjectionAmounts amounts={totals} />
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
    </section>
  );
}
