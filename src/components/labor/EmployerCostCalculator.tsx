"use client";

import { useState } from "react";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { SectorMinimumFields } from "@/components/calculators/SectorMinimumFields";
import { Button } from "@/components/ui/Button";
import { calculateEmployerCost } from "@/domain/labor/employer-cost";
import { calculateChristmasProvision } from "@/domain/labor/christmas-provision";
import { fixedSalaryForecastScenario } from "@/domain/labor/annual-christmas";
import { formatDopPreview } from "@/lib/format/money";
import { ChristmasQuestions, christmasConfirmation, emptyChristmasAnswers } from "./ChristmasQuestions";
import { christmasWarningMessages, unsupportedMessages } from "./labor-messages";
import { focusL04Field, L04Field, L04Select, L04Tri } from "./L04Fields";
import { emptyEmployerDraft, readEmployerCost, type EmployerDraft } from "./employer-cost-form";

const dop = (amount: string | null) => amount === null ? "N/D" : formatDopPreview(Number(amount));
const percent = new Intl.NumberFormat("es-DO", { style: "percent", maximumFractionDigits: 4 });
const costMessages: Record<string, string> = {
  coverage: "Elige un mes de 2026.",
  "employer-scope": "La estimación de costo empresarial queda N/D para empleadores sin fines de lucro, exentos o fuera del régimen cubierto.",
  "employment-scope": "La estimación requiere un solo empleador y un mes completo en el régimen contributivo ordinario.",
  "wage-scope": "La estimación cubre un sueldo ordinario fijo sin partidas variables.",
  "eligibility-unverified": "Falta confirmar la empresa o las condiciones del empleo.",
  "below-sector-minimum": "El sueldo está por debajo del mínimo declarado.",
};
const regimes = {
  "decree-548-03": "Decreto 548-03",
  "transition-may-2026": "Transición normativa de mayo de 2026",
  "decree-287-26": "Decreto 287-26",
};
const components = [
  ["afp", "Pensiones (AFP)"], ["sfs", "Seguro Familiar de Salud (SFS)"],
  ["srl", "Seguro de Riesgos Laborales (SRL)"], ["infotep", "INFOTEP del empleador"],
] as const;

export function EmployerCostCalculator() {
  const [draft, setDraft] = useState(emptyEmployerDraft);
  const [submitted, setSubmitted] = useState(false);
  const [includeProvision, setIncludeProvision] = useState(false);
  const [answers, setAnswers] = useState(emptyChristmasAnswers);
  const prepared = submitted ? readEmployerCost(draft) : null;
  const errors = prepared?.errors ?? {};
  const result = prepared?.input ? calculateEmployerCost(prepared.input) : null;
  const cost = result?.status === "ok" || result?.status === "partial" ? result : null;
  const confirmation = christmasConfirmation(answers);
  const provision = includeProvision && cost && prepared?.input && confirmation.status === "ready"
    ? calculateChristmasProvision({
      context: prepared.input.context, horizon: { type: "calendar-year", year: 2026 },
      scenario: fixedSalaryForecastScenario({ grossMonthly: cost.grossMonthly, ...confirmation.confirmation }),
    }) : null;
  const allocation = provision?.status === "complete" && cost
    ? provision.allocations.find(({ month }) => month === Number(cost.month.slice(5))) : null;

  function change(values: Partial<EmployerDraft>) {
    setDraft((current) => ({ ...current, ...values }));
    setSubmitted(false);
  }

  return (
    <CalculatorLayout form={
      <form noValidate className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6" onSubmit={(event) => {
        event.preventDefault();
        const { errors: nextErrors } = readEmployerCost(draft);
        setSubmitted(true);
        const field = Object.keys(nextErrors)[0];
        if (field === "minimum") document.getElementById("minimo-sectorial")?.focus();
        else if (field) focusL04Field(`employer-${field}`);
      }}>
        <L04Field name="employer-month" label="Mes de nómina" type="month" value={draft.month} error={errors.month}
          onChange={(event) => change({ month: event.target.value, rateVerified: "unknown" })} />
        <L04Field name="employer-gross" label="Sueldo bruto mensual (RD$)" inputMode="decimal" value={draft.gross} error={errors.gross}
          onChange={(event) => { change({ gross: event.target.value }); setAnswers(emptyChristmasAnswers); }} />
        <L04Select name="employer-type" label="Tipo de empleador" value={draft.employer}
          choices={[["unknown", "Sin confirmar"], ["for-profit", "Privado con fines de lucro"],
            ["non-profit", "Sin fines de lucro o exento"], ["other", "Otro régimen"]]}
          onChange={(employer) => { change({ employer, rateVerified: "unknown" }); setAnswers(emptyChristmasAnswers); }} />
        <L04Tri name="employer-employment" label="¿Aplica el régimen contributivo ordinario con un solo empleador y un mes completo?"
          value={draft.employment} onChange={(employment) => { change({ employment, rateVerified: "unknown" }); setAnswers(emptyChristmasAnswers); }} />
        <L04Tri name="employer-fixedWage" label="¿Se trata de sueldo ordinario fijo, sin partidas adicionales en este mes?"
          value={draft.fixedWage} onChange={(fixedWage) => { change({ fixedWage }); setAnswers(emptyChristmasAnswers); }} />
        <L04Field name="employer-srlPercent" label="Tasa total SRL notificada (%)" inputMode="decimal" value={draft.srlPercent}
          error={errors.srlPercent} help="Ingresa la tasa total del aviso, por ejemplo 1.10. Sin confirmación, el costo total queda N/D."
          onChange={(event) => change({ srlPercent: event.target.value, rateVerified: "unknown" })} />
        <L04Tri name="employer-rateVerified" label="¿La tasa corresponde a una sola prima notificada para este empleador y mes?"
          value={draft.rateVerified} onChange={(rateVerified) => change({ rateVerified })} />
        <SectorMinimumFields enabled={draft.minimumEnabled} value={draft.minimum} error={errors.minimum ?? null}
          onEnabledChange={(minimumEnabled) => change({ minimumEnabled })} onValueChange={(minimum) => change({ minimum })} />
        <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
          <input type="checkbox" checked={includeProvision} className="size-4 accent-brand"
            onChange={(event) => { setIncludeProvision(event.target.checked); setAnswers(emptyChristmasAnswers); }} />
          Mostrar la provisión de regalía por separado
        </label>
        {includeProvision && <ChristmasQuestions name="costo-regalia" answers={answers} onChange={setAnswers} />}
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Estimar costo empresarial</Button>
          <Button type="button" variant="secondary" onClick={() => {
            change(emptyEmployerDraft); setIncludeProvision(false); setAnswers(emptyChristmasAnswers);
          }}>Restablecer</Button>
        </div>
      </form>
    } result={
      <section role="status" aria-label="Resultado de costo empresarial" className="min-w-0 space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <h2 className="text-lg font-semibold">Costo mensual estimado</h2>
        {cost ? <>
          <p className="text-2xl font-semibold tabular-nums">{dop(cost.monthlyCost)}</p>
          <dl className="space-y-2 text-sm">
            <div><dt>Sueldo bruto mensual</dt><dd>{dop(cost.grossMonthly)}</dd></div>
            {components.map(([key, label]) => {
              const line = cost.employer[key];
              return (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{"amount" in line ? dop(line.amount) : "N/D"}
                    {"roundedToZero" in line && line.roundedToZero ? " (aporte positivo redondeado a cero)" : ""}
                  </dd>
                  <dd className="text-muted">
                    {"base" in line ? `Base ${dop(line.base)} · Tasa ${percent.format(Number(line.rate))}` : "Tasa pendiente de confirmación"}
                    {line.cap ? ` · Tope ${dop(line.cap)}` : ""}
                  </dd>
                </div>
              );
            })}
            <div><dt>Aportes totales del empleador</dt><dd>{dop(cost.contributions)}</dd></div>
          </dl>
          {cost.status === "partial" && <p className="text-sm text-muted">Falta confirmar la prima SRL de este empleador para el mes seleccionado.</p>}
          <p className="text-sm text-muted">Marco del SRL: {regimes[cost.regime]}. {cost.billingUnverified
            ? "El mes de aplicación operativa en la facturación SUIR y la vigencia de una nueva tabla del CNSS siguen sin verificarse." : ""}</p>
          <div className="space-y-1 border-t border-line pt-3 text-sm">
            <h3 className="font-semibold">Nómina del trabajador</h3>
            <p>AFP {dop(cost.employee.components.afp.amount)} · SFS {dop(cost.employee.components.sfs.amount)} · ISR {dop(cost.employee.components.isr.amount)}</p>
            <p>Neto mensual estimado {dop(cost.employee.netMonthly)}</p>
            {cost.employee.warnings.includes("sector-minimum-not-verified") && <p className="text-muted">Mínimo sectorial sin verificar.</p>}
          </div>
        </> : <p className="text-muted">{result && "reason" in result ? costMessages[result.reason] ?? "La estimación queda N/D."
          : submitted ? "Hay datos por corregir." : "Completa los datos del mes para ver la estimación."}</p>}
        {includeProvision && <div className="space-y-1 border-t border-line pt-3 text-sm">
          <h3 className="font-semibold">Provisión mensual de regalía</h3>
          <p>{dop(allocation?.amount ?? null)}</p>
          <p className="text-muted">Asignación de presupuesto de la regalía anual. Se muestra fuera del costo mensual y del efectivo pagado.</p>
          {confirmation.status !== "ready" && <p>{confirmation.message}</p>}
          {provision?.status === "unsupported" && <p>{unsupportedMessages[provision.reason]}</p>}
          {allocation && provision?.status === "complete" && provision.warnings.map((warning) =>
            <p className="text-muted" key={warning}>{christmasWarningMessages[warning]}</p>)}
        </div>}
        <p className="text-sm text-muted">El aporte patronal de INFOTEP del 1% corresponde al empleador privado con fines de lucro cubierto por la Ley 116-80, art. 24(a). La herramienta excluye a empleadores sin fines de lucro o exentos.</p>
        <p className="text-sm text-muted">El alcance es el mes ordinario. Bonificación, prestaciones, seguros complementarios y pagos adicionales quedan fuera de este costo.</p>
      </section>
    } />
  );
}
