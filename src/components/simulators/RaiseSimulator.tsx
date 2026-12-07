"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AdvancedFields } from "@/components/calculators/AdvancedFields";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { DateInput } from "@/components/calculators/DateInput";
import { EmptyState } from "@/components/calculators/EmptyState";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { ResultPanel } from "@/components/calculators/ResultPanel";
import { buildSalaryContext, canonicalSalaryAmount } from "@/components/calculators/salary-form";
import { SaveScenario } from "@/components/scenarios/SaveScenario";
import { draftMoney, useRecoveredDraft } from "@/components/scenarios/useRecoveredDraft";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import { FiscalDecimal } from "@/domain/money";
import { initialPayrollDate, payrollCoverage } from "@/domain/payroll/coverage";
import { compareRaise } from "@/domain/simulations/compare-raise";
import { getCurrentRdCivilDate, validateCivilDate } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import type { ScenarioData } from "@/lib/storage/scenario-schema";

const modes = { amount: "Aumento en pesos", percent: "Aumento porcentual", target: "Objetivo de sueldo neto" };
const emptyChanges = { amount: "", percent: "", target: "" };
type Mode = keyof typeof modes;
type SavedRaise = Extract<ScenarioData, { kind: "raise" }>["inputs"];

type Comparison = Extract<ReturnType<typeof compareRaise>, { status: "ok" }>;
const controls = "min-h-11 w-full rounded-xl border border-control-line bg-surface px-3 text-base text-ink";
const twoDecimals = new Intl.NumberFormat("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function subscribeToDate() {
  return () => {};
}

function readServerDate() {
  return "";
}

function dop(value: string, signed = false) {
  return `${signed && Number(value) > 0 ? "+" : ""}${formatDopPreview(Number(value))}`;
}

function percent(value: string | null, signed = false) {
  if (value === null) return "N/D";
  const number = Number(value);
  return `${signed && number > 0 ? "+" : ""}${twoDecimals.format(number)} %`;
}

function readPercent(raw: string, inflation = false) {
  const value = raw.trim();
  if (!value) return { value: null, error: null };
  if (!/^-?\d{1,9}(?:\.\d{1,2})?$/.test(value)) return { value: null, error: "Usa números y hasta dos decimales con punto." };
  const amount = new FiscalDecimal(value);
  if (inflation ? amount.lte(-100) : amount.lt(0)) {
    return { value: null, error: inflation ? "Ingresa una inflación mayor que −100 %." : "Ingresa un aumento mayor o igual a cero." };
  }
  return { value: amount.toFixed(2), error: null };
}

function PercentField({ id, label, value, onChange, help, error }: {
  id: string; label: string; value: string; onChange: (value: string) => void; help: string; error: string | null;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-ink" htmlFor={id}>{label}</label>
      <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value}
        onChange={(event) => onChange(event.target.value)} className={controls}
        aria-invalid={Boolean(error) || undefined} aria-describedby={error ? `${id}-error ${id}-help` : `${id}-help`} />
      <InlineError id={`${id}-error`} message={error} />
      <p id={`${id}-help`} className="text-xs leading-relaxed text-muted">{help}</p>
    </div>
  );
}

function Details({ result: { before, after, grossChange, netChange, deductionsChange, marginalDeductionsPercent, real, savings } }: { result: Comparison }) {
  const changes = [
    { label: "Bruto nominal", percent: grossChange.percent, amount: dop(grossChange.amount, true) },
    { label: "Neto nominal", percent: netChange.percent, amount: dop(netChange.amount, true) },
  ];
  if (real) changes.push({ label: "Neto real en 12 meses", percent: real.percent, amount: "" });
  const hasUnavailablePercent = changes.some((change) => change.percent === null);
  const rows: [string, string, string][] = [
    ["Sueldo bruto", before.grossMonthly, after.grossMonthly],
    ["AFP", before.components.afp.amount, after.components.afp.amount],
    ["SFS", before.components.sfs.amount, after.components.sfs.amount],
    ["ISR", before.components.isr.amount, after.components.isr.amount],
    ["Total deducciones", before.totalDeductionsMonthly, after.totalDeductionsMonthly],
    ["Sueldo neto", before.netMonthly, after.netMonthly],
  ];
  if (savings) rows.push(["Saldo después de gastos", savings.before, savings.after]);
  return (
    <div className="space-y-4 text-hero-ink">
      <div className="rounded-lg border border-hero-border bg-hero-surface p-3 text-sm">
        <h3 className="font-semibold">Variación del sueldo</h3>
        <dl className="mt-1 divide-y divide-hero-border">
          {changes.map((change) => (
            <div key={change.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2">
              <dt className="text-hero-muted">{change.label}</dt>
              <dd className="ml-auto flex min-w-0 flex-wrap items-baseline justify-end gap-x-3 text-right tabular-nums">
                {change.amount ? <span>{change.amount}</span> : null}
                <strong className="wrap-anywhere">{percent(change.percent, true)}</strong>
              </dd>
            </div>
          ))}
        </dl>
        {real ? (
          <p className="text-xs text-hero-muted">
            Neto propuesto a precios del año base <span className="font-medium text-hero-ink tabular-nums">{dop(real.net)}</span>
          </p>
        ) : null}
        {hasUnavailablePercent ? <p className="mt-1 text-xs text-hero-muted">N/D: no disponible con una base de cero.</p> : null}
      </div>
      <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-hero-muted">Cambio de deducciones</dt>
          <dd className="font-semibold tabular-nums">{dop(deductionsChange, true)}</dd>
        </div>
        <div>
          <dt className="text-hero-muted">Deducciones como % del cambio de bruto</dt>
          <dd className="font-semibold tabular-nums">{percent(marginalDeductionsPercent)}</dd>
        </div>
      </dl>
      <div className="overflow-x-auto rounded-lg border border-hero-border" tabIndex={0} role="region" aria-label="Desglose mensual en pesos dominicanos">
        <table className="w-full text-left text-sm">
          <caption className="px-2 py-2 text-left text-xs text-hero-muted">Importes mensuales en RD$</caption>
          <thead className="bg-hero-surface text-hero-muted">
            <tr>
              <th scope="col" className="px-2 py-2 font-medium">Concepto</th>
              <th scope="col" className="px-2 py-2 text-right font-medium">Actual</th>
              <th scope="col" className="px-2 py-2 text-right font-medium">Propuesto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hero-border">
            {rows.map(([label, current, next]) => (
              <tr key={label}>
                <th scope="row" className="px-2 py-2 font-medium">{label}</th>
                <td className="px-2 py-2 text-right tabular-nums whitespace-nowrap">{twoDecimals.format(Number(current))}</td>
                <td className="px-2 py-2 text-right tabular-nums whitespace-nowrap">{twoDecimals.format(Number(next))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function RaiseSimulator({ initial, onDirtyChange }: { initial?: SavedRaise; onDirtyChange?: (dirty: boolean) => void }) {
  const today = useSyncExternalStore(subscribeToDate, getCurrentRdCivilDate, readServerDate);
  const [chosenDate, setChosenDate] = useState<string | null>(initial?.date ?? null);
  const [mode, setMode] = useState<Mode>(initial?.change.kind ?? "amount");
  const [changes, setChanges] = useState(() => initial ? { ...emptyChanges, [initial.change.kind]: initial.change.value } : emptyChanges);
  const [salary, setSalary] = useState(initial?.grossMonthly ?? "");
  const [inflation, setInflation] = useState(initial?.inflation ?? "");
  const [expenses, setExpenses] = useState(initial?.monthlyExpenses ?? "");
  const [announcement, setAnnouncement] = useState("");
  useRecoveredDraft(onDirtyChange, () => [
    chosenDate, mode, draftMoney(changes.amount), changes.percent, draftMoney(changes.target),
    draftMoney(salary), inflation, draftMoney(expenses),
  ]);

  const date = chosenDate ?? initialPayrollDate(today);
  const civilDate = chosenDate === null && !date ? null : validateCivilDate(date);
  const validDate = civilDate?.status === "valid" ? civilDate.isoDate : null;
  const outsideCoverage = validDate !== null && (validDate < payrollCoverage.from || validDate >= payrollCoverage.untilExclusive);
  const dateError = civilDate && civilDate.status !== "valid" ? civilDate.reason
    : outsideCoverage ? "La nómina está disponible para fechas de 2026." : null;
  const salaryInput = canonicalSalaryAmount(salary);
  const changeInput = mode === "percent" ? readPercent(changes[mode]) : canonicalSalaryAmount(changes[mode]);
  const inflationInput = readPercent(inflation, true);
  const expensesInput = canonicalSalaryAmount(expenses);
  const expensesError = expenses.trim() && expensesInput.value === null
    ? expensesInput.error ?? "Ingresa un monto válido." : null;
  const hasOptionalErrors = Boolean(inflationInput.error || expensesError);
  const errors = Boolean(dateError || salaryInput.error || changeInput.error || hasOptionalErrors);
  const result = useMemo(() => {
    if (errors || !validDate || salaryInput.value === null || changeInput.value === null) return null;
    return compareRaise({
      date: validDate, context: buildSalaryContext(false, null), grossMonthly: salaryInput.value,
      change: { kind: mode, value: changeInput.value }, inflation: inflationInput.value, monthlyExpenses: expensesInput.value,
    });
  }, [errors, validDate, salaryInput.value, changeInput.value, mode, inflationInput.value, expensesInput.value]);

  const ready = result?.status === "ok" ? result : null;
  const objective = ready?.objective;
  const feedback = result?.status === "no-solution" ? "El objetivo neto supera el rango de la calculadora."
    : result?.status === "unsupported" ? "Elige una fecha de 2026 dentro de la cobertura de nómina."
      : result?.status === "invalid" ? result.issues[0]?.message ?? "Revisa los importes."
        : errors ? "Revisa los campos señalados." : "Ingresa el sueldo actual y el aumento u objetivo.";
  const nextAnnouncement = ready
    ? objective
      ? `Sueldo bruto mensual necesario ${dop(ready.after.grossMonthly)}. Neto alcanzado ${dop(ready.after.netMonthly)}. Excedente sobre el objetivo ${dop(objective.excess)}.`
      : `Neto mensual propuesto ${dop(ready.after.netMonthly)}. Cambio ${dop(ready.netChange.amount, true)}.`
    : feedback;
  useEffect(() => {
    const timeout = window.setTimeout(() => setAnnouncement(nextAnnouncement), 350);
    return () => window.clearTimeout(timeout);
  }, [nextAnnouncement]);

  function reset() {
    setChosenDate(null);
    setMode("amount");
    setChanges(emptyChanges);
    setSalary("");
    setInflation("");
    setExpenses("");
  }

  return (
    <CalculatorLayout form={
      <section aria-labelledby="aumento-datos" className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="aumento-datos" className="text-lg font-semibold">Datos de la comparación</h2>
          <Button variant="ghost" size="sm" onClick={reset}>Restablecer</Button>
        </div>
        <DateInput id="aumento-fecha" label="Fecha de nómina compartida" value={date} onValueChange={setChosenDate}
          error={dateError}
          helperText={chosenDate === null && today && date !== today ? "La fecha inicial es el último día cubierto."
            : "Ambos sueldos usan la misma vigencia fiscal de 2026."} />
        <MoneyInput id="aumento-base" label="Sueldo bruto mensual actual" value={salary} onValueChange={setSalary} error={salaryInput.error} />
        <div className="space-y-1.5">
          <label htmlFor="aumento-tipo" className="block text-sm font-medium text-ink">Tipo de comparación</label>
          <div className="relative">
            <select id="aumento-tipo" value={mode} className={`${controls} appearance-none pe-10 forced-colors:appearance-auto`}
              onChange={(event) => setMode(event.target.value as Mode)}>
              {Object.entries(modes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted forced-colors:hidden" />
          </div>
        </div>
        {mode === "percent" ? (
          <PercentField id="aumento-porcentaje" label="Aumento (%)" value={changes.percent} error={changeInput.error}
            onChange={(value) => setChanges((previous) => ({ ...previous, percent: value }))} help="Por ejemplo, 10 para aumentar el bruto en 10 %." />
        ) : (
          <MoneyInput id="aumento-monto" label={mode === "target" ? "Objetivo neto mensual" : "Monto bruto del aumento"}
            value={changes[mode]} error={changeInput.error} onValueChange={(value) => setChanges((previous) => ({ ...previous, [mode]: value }))}
            helperText={mode === "target" ? "Se busca el menor bruto que alcance el objetivo." : undefined} />
        )}
        <AdvancedFields id="aumento-opcionales" title="Inflación y gastos" subtitle="Opcional" hasError={hasOptionalErrors}>
          <div className="space-y-4">
            <PercentField id="aumento-inflacion" label="Inflación acumulada en 12 meses (%)" value={inflation}
              onChange={setInflation} error={inflationInput.error}
              help="Usa la variación de precios entre el sueldo base y el propuesto. Por ejemplo, −2 si bajaron 2 %." />
            <MoneyInput id="aumento-gastos" label="Gastos mensuales" value={expenses} onValueChange={setExpenses} error={expensesError}
              helperText="Se resta el mismo total una vez de cada neto. El saldo puede ser negativo." />
          </div>
        </AdvancedFields>
        <p className="text-sm text-muted">
          Estimación de sueldo fijo de mes completo, un empleador y régimen contributivo para residentes o domiciliados en RD.
          El mínimo sectorial queda sin verificar. Los datos del formulario son temporales.
        </p>
      </section>
    } result={
      <ResultPanel title={mode === "target" ? "Sueldo bruto mensual necesario" : "Neto mensual propuesto"} badgeLabel="Estimación · 2026"
        primaryValue={ready ? dop(objective ? ready.after.grossMonthly : ready.after.netMonthly) : "RD$ —"}
        primaryCaption={ready && objective
          ? `Neto alcanzado ${dop(ready.after.netMonthly)} · Objetivo ${dop(objective.target)} · Excedente sobre el objetivo ${dop(objective.excess)}`
          : "Sueldo ordinario en pesos dominicanos."}
        statusAnnouncement={announcement === nextAnnouncement ? announcement : ""}
        action={<SaveScenario data={ready && validDate && salaryInput.value !== null && changeInput.value !== null
          ? { kind: "raise", inputs: {
            date: validDate, grossMonthly: salaryInput.value, change: { kind: mode, value: changeInput.value },
            inflation: inflationInput.value, monthlyExpenses: expensesInput.value,
          } } : null} />}
        footer={<Link href="/metodologia" className="text-sm text-hero-accent underline underline-offset-2">Metodología y fuentes de nómina</Link>}>
        {ready ? <Details result={ready} /> : <EmptyState title="Comparación pendiente" description={feedback} />}
      </ResultPanel>
    } />
  );
}
