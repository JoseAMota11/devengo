import type { ChristmasWarning } from "@/domain/labor/annual-christmas";
import type { LaborIssue, UnsupportedReason } from "@/domain/labor/contracts";

// Spanish explanations for typed labor results. Display text only; no calculation.

export const unsupportedMessages: Record<UnsupportedReason, string> = {
  coverage: "La fecha o el año quedan fuera de la cobertura de 2026.",
  "date-convention-edge": "La fecha cae en un borde de fin de mes en el que el cómputo de la antigüedad es ambiguo. No se muestra un importe.",
  "employment-type": "Solo se cubren contratos por tiempo indefinido con empleadores privados no sectorizados. Quedan fuera el trabajo doméstico, los contratos por tiempo determinado, por obra o a destajo y los sectores con régimen propio.",
  "unclassified-variable-pay": "Hay incentivos o comisiones que no están confirmados como salario ordinario. Este caso no se estima.",
  "forecast-requires-closed-month": "El pronóstico solo admite meses completos. Usa como fecha de corte el último día de un mes.",
  "variable-pay": "La remuneración variable o no confirmada no se estima en esta herramienta.",
  "vacation-regime": "Solo se cubre el régimen ordinario del Código de Trabajo.",
  "vacation-history-incomplete": "Falta el historial de vacaciones o el uso del período. Un dato desconocido nunca se trata como cero.",
  "multiple-pending-periods": "Hay más de un período pendiente. Esta versión calcula un solo período.",
  "termination-cause": "La proporción del primer año solo se calcula en contratos por tiempo indefinido terminados por desahucio del empleador.",
  "horizon-not-calendar-2026": "La regalía solo se integra en el año calendario 2026.",
  "employment-not-full-year": "La integración anual requiere empleo con el mismo empleador durante todo 2026.",
  "non-uniform-earnings": "La integración anual requiere el mismo sueldo fijo en los doce meses.",
  "commissions-not-in-projection": "La proyección no incluye comisiones. Usa la calculadora de regalía.",
  "context-outside-coverage": "El contexto indicado está fuera de la cobertura de nómina.",
  "below-sector-minimum": "El bruto es inferior al salario mínimo que indicaste.",
};

const issueMessages: Record<string, string> = {
  "exit-before-hire": "La fecha de salida es anterior a la fecha de ingreso.",
  "cutoff-outside-employment": "La fecha de corte queda fuera del período de empleo.",
  "row-dates-reversed": "Un período de salario termina antes de empezar.",
  "row-crosses-month": "Cada salario debe corresponder a un solo mes.",
  "unconfirmed-zero": "Confirma los meses sin salario. Un mes vacío no se trata como cero.",
  "zero-confirmation-mismatch": "Un mes con salario no puede marcarse como sin salario.",
  "cutoff-must-equal-exit": "Con salida, la fecha de corte debe ser el último día trabajado.",
  "forecast-after-exit": "No se pronostica después de la salida.",
  "earnings-outside-employment": "Hay salarios fuera del período de empleo.",
  "earnings-after-cutoff": "Hay salarios reales posteriores a la fecha de corte.",
  "earnings-overlap": "Hay períodos de salario repetidos.",
  "earnings-gap": "Falta el salario de algún período. Ingrésalo o confirma que fue cero.",
  "partial-payment-not-below-accrued": "El pago parcial debe ser menor que la regalía devengada. Si ya cubre todo, elige «Ya la recibí completa».",
  "reference-before-hire": "La fecha de referencia es anterior a la fecha de ingreso.",
  "accrual-dates-reversed": "El período de vacaciones termina antes de empezar.",
  "accrual-period-mismatch": "El período no coincide con un año de servicio contado desde el ingreso.",
  "accrual-not-completed": "El período aún no está completo en la fecha de referencia.",
  "missing-accrual-dates": "Indica las fechas del período de vacaciones.",
  "remaining-days-out-of-range": "Los días restantes deben ser más de cero y menos que los días del período.",
  "vacation-dates-reversed": "Unas vacaciones disfrutadas terminan antes de empezar.",
  "vacation-dates-out-of-range": "Las vacaciones disfrutadas deben estar entre el ingreso y la fecha de referencia.",
  "unexpected-field": "Hay un dato que no corresponde a esta herramienta.",
};

export function issueMessage(issues: LaborIssue[]) {
  const unique = [...new Set(issues.map(({ code }) => issueMessages[code] ?? "Revisa los datos ingresados."))];
  return unique.join(" ");
}

export const OFFICIAL_DISCLAIMER = "Estimación; no es una determinación oficial. Para un caso particular, consulta al Ministerio de Trabajo.";

// D-01: shown next to every Christmas amount (standalone, annual projection and offers).
export const christmasWarningMessages: Record<ChristmasWarning, string> = {
  "art-219-textual-tension": "Se aplica la duodécima parte completa, conforme a la Suprema Corte de Justicia. El texto del art. 219 del Código de Trabajo y el art. 36 de su Reglamento mantienen un tope que la jurisprudencia considera desplazado; esa tensión no está resuelta por una norma posterior.",
};

// L02-REV-M3: saved simulations keep schema v1, so the regalía choice and its answers are not stored.
export const CHRISTMAS_NOT_SAVED = "La regalía pascual y sus respuestas de elegibilidad no se guardan. Al reabrir la simulación tendrás que confirmarlas de nuevo.";
export const CHRISTMAS_NOT_RESTORED = "Esta simulación guardada no conserva la regalía pascual ni sus respuestas de elegibilidad. Confírmalas de nuevo para incluirla.";

// L02-REV-B1: a component that is never calculated in this checkpoint states the scope limit, not missing data.
export const notCalculatedMessages: Record<"post-first-year-proportion", string> = {
  "post-first-year-proportion": "No calculado: esta versión no estima la proporción de vacaciones posterior al primer año de servicio. Agregar fechas u otros datos no producirá un importe para esta parte.",
};
