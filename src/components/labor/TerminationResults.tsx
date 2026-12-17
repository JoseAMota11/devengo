import Link from "next/link";
import type { LaborIssue } from "@/domain/labor/contracts";
import { terminationComponentKeys, type ComponentKey } from "@/domain/labor/termination-input";
import type { Boundary, ComponentReason, ComponentResult, GlobalReason, TerminationResult, ZeroReason } from "@/domain/labor/termination-result";
import { formatCivilDateEsDo } from "@/lib/format/date";
import { formatDopPreview } from "@/lib/format/money";

export const terminationLabels: Record<ComponentKey, string> = {
  notice: "Indemnización por preaviso",
  severance: "Auxilio de cesantía",
  christmas: "Regalía pascual",
  vacationAcquired: "Vacaciones adquiridas",
  vacationProportional: "Vacaciones proporcionales",
};

export const exclusionText: Record<GlobalReason, string> = {
  coverage: "La fecha de terminación y la fecha de corte deben estar en 2026.",
  "desahucio-without-effect": "Una protección vigente al comunicar el desahucio impide estimar las prestaciones en este caso.",
  "prohibition-or-dispute": "Este caso tiene una prohibición, una disputa o una protección durante el preaviso que requiere revisión.",
  "eligibility-unknown": "Confirma si había protecciones o disputas para determinar si el caso está cubierto.",
  "employment-type": "Solo se cubre el régimen privado no sectorizado.",
  "contract-type": "Solo se cubren los contratos por tiempo indefinido.",
  "termination-cause": "Solo se cubre el desahucio del empleador. El despido, la dimisión y las demás causas requieren otro análisis.",
  "pre-1992-service": "El servicio anterior al 29 de mayo de 1992 tiene reglas diferentes.",
  "law-187-07": "Las liquidaciones anuales hasta el 1 de enero de 2005 pueden cambiar los años que se deben considerar.",
  "complex-history": "Los anticipos, liquidaciones o condiciones especiales requieren revisar el historial laboral.",
  "continuity-unconfirmed": "Confirma que el empleo fue continuo y con el mismo empleador.",
  "termination-unconfirmed": "Confirma que el contrato terminó en la fecha indicada.",
  "formality-unconfirmed": "Confirma la comunicación escrita y el aviso a la autoridad laboral dentro de 48 horas.",
};

const componentText: Record<ComponentReason, string> = {
  coverage: "El período informado está fuera de la cobertura de 2026.",
  "date-convention-edge": "La fecha cae en un límite de fin de mes o de año bisiesto con más de una convención posible.",
  "termination-base-unverified": "Falta confirmar el salario ordinario mensual fijo del período aplicable.",
  "notice-threshold-crossing": "El tramo cambia entre el día anterior al aviso y el fin del contrato.",
  "notice-terms-unverified": "Falta confirmar las condiciones del preaviso o hubo una interrupción o acuerdo especial.",
  "insufficient-notice-unverified": "El art. 79 prevé una indemnización por preaviso insuficiente. El importe para un aviso parcial requiere revisión.",
  "notice-unknown": "Falta confirmar si se otorgó preaviso.",
  "christmas-earnings-unknown": "Faltan datos de los salarios ordinarios devengados en 2026.",
  "unclassified-variable-pay": "Falta identificar cuáles pagos o comisiones cuentan como salario ordinario.",
  "vacation-history-incomplete": "Falta confirmar el historial de períodos adquiridos o de vacaciones disfrutadas.",
  "vacation-remuneration-unknown": "Falta confirmar la remuneración habitual al terminar el contrato.",
  "variable-pay": "La valoración de vacaciones con remuneración variable requiere revisión.",
  "multiple-pending-periods": "Hay varios períodos de vacaciones pendientes. Se cubre un solo período adquirido.",
  "post-first-year-proportion": "La proporción de vacaciones después del primer año queda fuera de esta estimación.",
  "vacation-adapter-blocked": "La evaluación de vacaciones quedó bloqueada por el cierre exacto del quinto año.",
};

const boundaryText: Record<Boundary, string> = {
  "initial-six-months": "Seis meses exactos",
  "one-year": "Un año exacto",
  "five-years": "Cinco años exactos",
  "remainder-six-months": "Fracción de seis meses exactos después de años completos",
  "vacation-service-year-five": "Período que termina justo al completar cinco años",
};

const zeroText: Record<ZeroReason, string> = {
  "below-three-months": "La antigüedad confirmada es menor de tres meses.",
  "notice-satisfied": "Se otorgó el preaviso completo. No corresponde indemnización sustitutiva.",
  "no-outstanding-acquired-period": "No quedaron períodos adquiridos con días por compensar.",
  "not-more-than-five-months": "La antigüedad del primer año no supera cinco meses.",
  "confirmed-no-ordinary-earnings": "Se confirmó que no hubo salario ordinario devengado en los períodos informados.",
  "rounded-to-cent-zero": "El importe calculado se redondea a cero centavos.",
};

const issueText: Record<string, string> = {
  "exercise-outside-employment": "La comunicación debe estar entre la fecha de ingreso y el último día con contrato vigente.",
  "assessment-outside-range": "La fecha de corte debe estar entre el fin del contrato y hoy.",
  "annual-settlement-applicability": "Confirma el historial de liquidaciones según la fecha de ingreso.",
  "vacation-range-outside-employment": "Revisa el orden de las fechas de vacaciones y que estén dentro del empleo.",
  "vacation-ranges-overlap-or-order": "Ordena los períodos de vacaciones por fecha y verifica que no se solapen.",
  "notice-dates-conflict": "Revisa las fechas y los días otorgados. Los días verificados deben caber entre la comunicación y el fin del contrato.",
  "termination-base-contradiction": "Los salarios o las comisiones declarados contradicen el sueldo ordinario fijo confirmado.",
  "credit-period-mismatch": "El comprobante debe corresponder al período de este derecho.",
  "credit-after-assessment": "La fecha del pago es posterior al corte.",
  "credit-amount-required": "Indica el importe bruto de cada pago. Solo una confirmación de pago completo admite un importe desconocido.",
  "payment-against-zero": "Se declaró un pago para un derecho cuyo importe calculado es cero.",
  "payment-exceeds-entitlement": "La suma de los pagos supera el importe calculado para este derecho.",
  "partial-payment-not-below-entitlement": "El pago parcial debe ser menor que el importe calculado.",
  "full-payment-not-equal-entitlement": "Los importes declarados para el pago completo deben sumar el importe calculado.",
  "accrual-period-mismatch": "El período adquirido debe corresponder a un año de servicio desde la fecha de ingreso.",
  "accrual-not-completed": "El período adquirido debe completar un año de servicio antes o al terminar.",
  "accrual-dates-reversed": "El fin del período adquirido no puede ser anterior al inicio.",
  "remaining-days-out-of-range": "Los días que quedaban deben ser mayores que cero y menores que los días del período.",
  "earnings-gap": "Completa todos los períodos de salario ordinario devengado. Puedes confirmar un período sin salario.",
  "unconfirmed-zero": "Confirma el período sin salario ordinario devengado.",
  "zero-confirmation-mismatch": "Quita la confirmación de cero si registraste salario o comisiones.",
  "earnings-overlap": "Cada período de salario ordinario se declara una sola vez.",
  "earnings-after-cutoff": "Los salarios devengados deben corresponder a fechas hasta el último día de empleo.",
  schema: "Revisa el formato y los campos requeridos.",
};

export function terminationIssueText(issue: LaborIssue) {
  return issueText[issue.code] ?? issue.message ?? "Revisa los datos informados para este cálculo.";
}

export function amountText(amount: string | null) {
  return amount === null ? "N/D" : formatDopPreview(Number(amount));
}

function componentDescription(line: ComponentResult) {
  switch (line.state) {
    case "blocked":
      return `${boundaryText[line.boundary]}. El texto del art. ${line.boundary === "vacation-service-year-five" ? "177" : "80"} superpone dos tramos.`;
    case "invalid": return line.issues.map(terminationIssueText).join(" ");
    case "unavailable": return componentText[line.reason];
    case "zero": return zeroText[line.zeroReason];
    case "already-paid": return "Pago completo confirmado.";
    case "balance-unknown": return line.reason === "history-unknown" ? "Falta confirmar los pagos recibidos."
      : "El comprobante corresponde a una fecha fuera del intervalo admitido.";
    default: return null;
  }
}

function ComponentCard({ name, line }: { name: string; line: ComponentResult }) {
  const description = componentDescription(line);
  const paid = line.state === "partially-paid" ? amountText(line.applied)
    : line.state === "already-paid" ? (line.paid === null ? "Completo, monto sin confirmar" : amountText(line.paid))
      : line.state === "due" ? "RD$ 0.00" : "—";
  return (
    <li className="min-w-0 space-y-2 rounded-xl border border-line bg-surface p-3 sm:p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <h3 className="font-semibold text-ink">{name}</h3>
        {typeof line.days === "number" && line.days > 0 && <span className="text-xs text-muted">{line.days} días</span>}
      </div>
      <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
        {[
          ["Importe calculado", amountText("gross" in line ? line.gross : null)],
          ["Pagos confirmados", paid],
          ["Saldo pendiente", amountText("balance" in line ? line.balance : null)],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="break-words font-medium tabular-nums text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      {description && <p className="text-sm leading-relaxed text-muted">{description}</p>}
      {line.isrExempt !== undefined && <p className="text-xs text-muted">
        {line.isrExempt ? "Exento de ISR y no cotizable." : "Gravable por ISR y cotizable. Importe bruto."}
      </p>}
      {line.paymentDueDate && <p className="text-xs text-muted">
        Pago hasta el {formatCivilDateEsDo(line.paymentDueDate)}. {line.certificateRequired && "El empleador debe entregar una constancia."}
      </p>}
      {line.warnings?.includes("art-219-textual-tension") &&
        <p className="text-xs text-muted">Se usa la duodécima parte completa según la jurisprudencia sobre el art. 219.</p>}
    </li>
  );
}

export function TerminationResults({ result, edited, hasFieldErrors }: {
  result: TerminationResult | null; edited: boolean; hasFieldErrors: boolean;
}) {
  const aggregate = result?.status === "ok" ? result.aggregate : null;
  const title = aggregate?.kind === "complete" ? "Total pendiente de los componentes evaluados"
    : aggregate?.kind === "partial" ? "Subtotal pendiente de componentes calculados" : "Saldo pendiente de los componentes evaluados";
  const amount = aggregate?.kind === "complete" ? aggregate.totalPending : aggregate?.kind === "partial" ? aggregate.subtotalPending : null;
  const hasErrors = hasFieldErrors || result?.status === "invalid" ||
    (result?.status === "ok" && Object.values(result.components).some(line => line.state === "invalid"));
  const announcement = hasErrors ? "Hay datos por corregir."
    : result?.status === "ok" ? `Resultado actualizado. ${title}: ${amountText(amount)}.`
      : result?.status === "unsupported" ? `Resultado no disponible. ${exclusionText[result.reason]}`
        : edited ? "Datos modificados. Calcula de nuevo." : "";
  return (
    <section aria-labelledby="l03-result-title" className="min-w-0 space-y-4">
      <div className="rounded-2xl bg-hero p-4 text-hero-ink sm:p-6">
        <h2 id="l03-result-title" className="mb-2 text-lg font-semibold">Resultado de prestaciones</h2>
        {result?.status === "ok" ? (
          <>
            <p className="text-sm text-hero-muted">{title}</p>
            <p className="break-words text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{amountText(amount)}</p>
            <p className="mt-2 text-xs text-hero-muted">Corte al {formatCivilDateEsDo(result.asOf)}.</p>
          </>
        ) : <p className="text-sm text-hero-muted">
          {result?.status === "unsupported" ? exclusionText[result.reason]
            : result?.status === "invalid" ? "Corrige los datos señalados para poder estimar." : "Completa los datos y selecciona Calcular prestaciones."}
        </p>}
        <p className="mt-3 text-xs text-hero-muted">Estimación de componentes legales según los datos declarados.</p>
      </div>
      <p role="status" aria-atomic="true" className="sr-only">{announcement}</p>
      {result?.status === "invalid" && (
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
          {[...new Set(result.issues.map(terminationIssueText))].map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
      )}
      {result?.status === "ok" && (
        <>
          {result.aggregate.kind !== "complete" && <p className="text-sm text-muted">
            Componentes sin saldo determinado: {result.aggregate.unresolvedKeys.map((key) => terminationLabels[key]).join(", ")}.
          </p>}
          <ul aria-label="Componentes de la terminación" className="space-y-3">
            {terminationComponentKeys.map(key => <ComponentCard key={key} name={terminationLabels[key]} line={result.components[key]} />)}
          </ul>
        </>
      )}
      <p className="text-sm leading-relaxed text-muted">
        Quedan fuera el sueldo pendiente, la participación en los beneficios, la asistencia económica y las penalidades o indemnizaciones judiciales.
        Para un caso particular, consulta al Ministerio de Trabajo.
      </p>
      <Link href="/metodologia#prestaciones" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-soft-ink underline underline-offset-4">
        Consultar reglas y fuentes
      </Link>
    </section>
  );
}
