import type { ReactNode } from "react";
import { BreakdownBar } from "./BreakdownBar";
import { EmptyState } from "./EmptyState";
import { ResultPanel } from "./ResultPanel";
import { SourceNote } from "./SourceNote";
import type { InversePayrollResult } from "@/domain/payroll/calculate-gross";
import type { PayrollEstimate } from "@/domain/payroll/calculate-payroll";
import { equivalentMonthlyAmount } from "@/domain/payroll/frequency";
import type { Period } from "@/domain/regulations/payroll-rules";
import { payrollSources } from "@/domain/regulations/payroll-sources";
import { formatCivilDateEsDo } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";
import type { FrequencyOption } from "@/types/preview";

const deductionLabels = { afp: "AFP", sfs: "SFS", isr: "ISR" } as const;
const deductionDescriptions = {
  afp: "Administradora de Fondos de Pensiones. Aporte del empleado al seguro de pensiones.",
  sfs: "Seguro Familiar de Salud. Aporte del empleado a la cobertura de salud.",
  isr: "Impuesto sobre la Renta. Retención sobre la base imponible del salario.",
} as const;
const deductionIds = ["afp", "sfs", "isr"] as const;
const percent = new Intl.NumberFormat("es-DO", { style: "percent", maximumFractionDigits: 2 });

function dop(amount: string) {
  return formatDopPreview(Number(amount));
}

function describePeriod(period: Period) {
  const from = formatCivilDateEsDo(period.from);
  return period.untilExclusive
    ? `Desde ${from} hasta antes de ${formatCivilDateEsDo(period.untilExclusive)}.`
    : `Desde ${from}, sujeto a cambios de TSS.`;
}

export function SalaryResult({
  payroll, inverse, primaryLabel, primaryValue, frequency, feedback, announcement, action,
}: {
  payroll: PayrollEstimate | null;
  inverse: Extract<InversePayrollResult, { status: "ok" }> | null;
  primaryLabel: string;
  primaryValue: string | null;
  frequency: FrequencyOption;
  feedback: string;
  announcement: string;
  action?: ReactNode;
}) {
  const additionalIncome = payroll?.additionalItems.filter(({ treatment }) => treatment !== "net-deduction") ?? [];
  const grossLabel = additionalIncome.length ? "Total de ingresos brutos" : "Bruto mensual";
  const secondaryMetrics = payroll ? [
    { label: inverse ? "Objetivo neto mensual" : grossLabel, value: dop(inverse?.targetNetMonthly ?? payroll.grossMonthly) },
    ...(inverse ? [{ label: "Neto mensual alcanzado", value: dop(payroll.netMonthly) }] : []),
    { label: "Deducciones mensuales", value: dop(payroll.totalDeductionsMonthly) },
    ...(payroll.additionalDeductionsMonthly !== "0.00"
      ? [{ label: "Deducciones obligatorias", value: dop(payroll.mandatoryDeductionsMonthly) }] : []),
    { label: "Tasa efectiva de deducciones", value: payroll.effectiveDeductionRate === null
      ? "No aplica" : percent.format(Number(payroll.effectiveDeductionRate)) },
  ] : undefined;

  return (
    <ResultPanel
      badgeLabel="Estimación · 2026"
      title={primaryLabel}
      primaryValue={primaryValue === null ? "RD$ —" : dop(primaryValue)}
      primaryCaption={
        payroll && inverse?.excessNetMonthly !== undefined && inverse.excessNetMonthly !== "0.00"
          ? `El neto alcanzado supera el objetivo en ${dop(inverse.excessNetMonthly)}.`
          : "AFP, SFS e ISR del empleado."
      }
      secondaryMetrics={secondaryMetrics}
      action={action}
      statusAnnouncement={announcement}
      footer={payroll ? <SalarySources payroll={payroll} /> : undefined}
    >
      {payroll ? (
        <div className="space-y-5">
          {frequency !== "monthly" ? (
            <section aria-label="Equivalencia de montos" className="space-y-2 rounded-xl border border-hero-border bg-hero-surface/70 p-3">
              <h3 className="text-sm font-medium">
                {frequency === "biweekly" ? "Equivalente quincenal" : "Equivalente semanal a ritmo mensual constante"}
              </h3>
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-hero-muted">Bruto equivalente</dt>
                  <dd className="break-words font-mono">{dop(equivalentMonthlyAmount(payroll.grossMonthly, frequency))}</dd>
                </div>
                <div>
                  <dt className="text-xs text-hero-muted">Neto equivalente</dt>
                  <dd className="break-words font-mono">{dop(equivalentMonthlyAmount(payroll.netMonthly, frequency))}</dd>
                </div>
              </dl>
              <p className="text-xs text-hero-muted">
                {frequency === "biweekly" ? "Importe mensual ÷ 2." : "Importe mensual × 12 ÷ 52."} La retención del desglose corresponde al mes completo.
              </p>
            </section>
          ) : null}

          <BreakdownBar
            caption="Distribución y deducciones mensuales"
            items={[
              { id: "net", label: "Salario neto", amount: payroll.netMonthly, displayValue: dop(payroll.netMonthly), colorToken: "var(--color-hero-chart-net)" },
              ...deductionIds.map((id) => ({
                id, label: deductionLabels[id], amount: payroll.components[id].amount,
                displayValue: dop(payroll.components[id].amount), colorToken: `var(--color-hero-chart-${id})`,
              })),
              ...payroll.additionalItems.filter(({ treatment }) => treatment === "net-deduction").map(({ kind, label, amount }) => ({
                id: kind, label, amount, displayValue: dop(amount), colorToken: "var(--color-hero-muted)",
              })),
            ]}
          />

          {additionalIncome.length > 0 ? (
            <dl aria-label="Ingresos del mes" className="grid grid-cols-2 gap-2 rounded-xl border border-hero-border p-3 text-xs">
              <div>
                <dt>Sueldo fijo</dt>
                <dd className="mt-1 font-mono">{dop(payroll.ordinarySalaryMonthly)}</dd>
              </div>
              {additionalIncome.map(({ kind, label, amount }) => (
                <div key={kind}>
                  <dt>{label}</dt>
                  <dd className="mt-1 font-mono">{dop(amount)}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="space-y-1 rounded-lg border border-hero-border bg-hero-surface/70 px-3 py-2 text-xs leading-relaxed text-hero-muted">
            <p>{payroll.contributionBaseBasis === "ordinary-gross-and-commission-before-caps"
              ? "La base cotizable antes de topes incluye el sueldo fijo y las comisiones salariales."
              : "Se toma el bruto fijo como base cotizable antes de aplicar los topes."}</p>
            <p>{payroll.estimateMode === "standard"
              ? "Mínimo sectorial sin verificar. La estimación no acredita que el salario cumpla el mínimo legal."
              : `Mínimo sectorial declarado por ti: ${dop(payroll.sectorMinimumMonthly)}. Devengo no verifica su validez legal.`}</p>
            <p>Redondeo estimado al centavo. El volante de pago puede diferir.</p>
            {payroll.warnings.includes("synthetic-zero") ? <p>El cero es un caso matemático de referencia.</p> : null}
          </div>
        </div>
      ) : (
        <EmptyState
          title={feedback ? "Resultado no disponible" : "Ingresa un monto mensual"}
          description={feedback || "El desglose aparecerá cuando ingreses un monto y una fecha con cobertura."}
        />
      )}
    </ResultPanel>
  );
}

function SalarySources({ payroll }: { payroll: PayrollEstimate }) {
  return (
    <SourceNote summary={`Nómina del ${formatCivilDateEsDo(payroll.date)}. Cálculo local.`}>
      <div className="space-y-3">
        {deductionIds.map((id) => {
          const component = payroll.components[id];
          return (
            <section key={id} aria-label={`Fuentes de ${deductionLabels[id]}`} className="space-y-1.5">
              <h3 className="font-semibold text-hero-ink">{deductionLabels[id]}</h3>
              <p>{deductionDescriptions[id]}</p>
              <p>{describePeriod(component.period)}</p>
              {"cap" in component ? (
                <p>Base cotizada {dop(component.base)} · Tope mensual {dop(component.cap)} · Tasa del empleado {percent.format(Number(component.rate))}</p>
              ) : (
                <p>Base imponible mensual {dop(component.monthlyBase)} · Tasa marginal {percent.format(Number(component.bracket.rate))}</p>
              )}
              <ul className="list-disc space-y-0.5 pl-4">
                {component.sourceIds.map((sourceId) => {
                  const source = payrollSources[sourceId];
                  return (
                    <li key={sourceId}>
                      <a href={source.url} target="_blank" rel="noreferrer" className="inline-block min-h-6 py-1 text-hero-accent underline underline-offset-2">
                        {source.authority} · {source.title}
                      </a>
                      <span className="block">{source.section}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        {payroll.additionalItems.map(({ kind, label, sourceIds }) => (
          <section key={kind} aria-label={`Fuentes de ${label.toLowerCase()}`} className="space-y-1.5">
            <h3 className="font-semibold text-hero-ink">{label}</h3>
            <ul className="list-disc space-y-0.5 pl-4">
              {sourceIds.map((sourceId) => (
                <li key={sourceId}>
                  <a href={payrollSources[sourceId].url} target="_blank" rel="noreferrer"
                    className="inline-block min-h-6 py-1 text-hero-accent underline underline-offset-2">
                    {payrollSources[sourceId].authority} · {payrollSources[sourceId].title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SourceNote>
  );
}
