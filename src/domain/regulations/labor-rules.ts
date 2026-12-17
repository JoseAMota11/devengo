import type { LaborSourceId } from "./labor-sources";

// Rules and parameters for the available labor tools. Statuses mirror docs/LABOR_L01_EVIDENCE.md.
// CONVENTION marks product conventions approved by the owner.

type LaborRule = Readonly<{
  title: string;
  status: "VERIFIED" | "PARTIALLY_VERIFIED" | "CONVENTION";
  sourceIds: readonly LaborSourceId[];
  decisionIds?: readonly OwnerDecisionId[];
}>;

// Owner decisions approved on 2026-12-07 for L02 and the L03 scope.
export const approvedOwnerDecisions = {
  "D-01": "Duodécima parte completa en casos ordinarios verificados, con la tensión del art. 219 documentada.",
  "D-02": "Se excluyen las fronteras sin resolver; vacaciones en exactamente 5 años y las cuatro fronteras de cesantía.",
  "D-03": "Fechas civiles, aniversarios anclados y ventanas de ambigüedad documentadas.",
  "D-04": "Precisión completa y redondeo mitad hacia arriba por componente pagadero.",
  "D-06": "Alcance de prestaciones limitado al desahucio lícito del empleador.",
  "D-07": "Comisiones ordinarias confirmadas solo en la regalía.",
} as const;

export type OwnerDecisionId = keyof typeof approvedOwnerDecisions;

export const laborRules = {
  "LAB-ANT": { title: "Antigüedad por trabajo continuo", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-FECHA": { title: "Fechas civiles y ventana de ambigüedad", status: "CONVENTION", sourceIds: [], decisionIds: ["D-03"] },
  "LAB-REDONDEO": { title: "Redondeo por componente pagadero", status: "CONVENTION", sourceIds: [], decisionIds: ["D-04"] },
  "LAB-SDP-MES": { title: "Salario diario del mes (÷ 23.83)", status: "VERIFIED", sourceIds: ["L-S02", "L-S01"] },
  "LAB-DES-ELEG": { title: "Desahucio del empleador y protecciones", status: "VERIFIED", sourceIds: ["L-S01", "L-S26"], decisionIds: ["D-06"] },
  "LAB-TERM-187": { title: "Liquidaciones anuales y continuidad", status: "VERIFIED", sourceIds: ["L-S18"], decisionIds: ["D-06"] },
  "LAB-PRE-PLAZOS": { title: "Plazos del preaviso y comunicación", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-PRE-PAGO": { title: "Indemnización por omisión del preaviso", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-CES-DIAS": { title: "Tramos del auxilio de cesantía y fronteras excluidas", status: "VERIFIED", sourceIds: ["L-S01", "L-S27"], decisionIds: ["D-02"] },
  "LAB-SDP-TERM": { title: "Salario diario para indemnizaciones (÷ 23.83)", status: "VERIFIED", sourceIds: ["L-S01", "L-S02"] },
  "LAB-TERM-PAYMENT": { title: "Conciliación de pagos por componente", status: "CONVENTION", sourceIds: [] },
  "TAX-PREST": { title: "Preaviso y cesantía legales exentos y no cotizables", status: "VERIFIED", sourceIds: ["L-S01", "L-S06", "L-S08"] },
  "LAB-REG-BASE": { title: "Duodécima parte del salario ordinario devengado", status: "VERIFIED", sourceIds: ["L-S01", "L-S02"] },
  "LAB-REG-COM": { title: "Comisiones ordinarias confirmadas", status: "PARTIALLY_VERIFIED", sourceIds: ["L-S01", "L-S24"], decisionIds: ["D-07"] },
  "LAB-REG-PAGO": { title: "Pago a más tardar el 20 de diciembre y constancia", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-REG-TOPE": { title: "Sin tope: duodécima parte completa", status: "PARTIALLY_VERIFIED", sourceIds: ["L-S01", "L-S02", "L-S19", "L-S20", "L-S08"], decisionIds: ["D-01"] },
  "LAB-REG-REAL": { title: "Escenario canónico de devengos", status: "CONVENTION", sourceIds: ["L-S01", "L-S02"] },
  "LAB-REG-DUP": { title: "Historial de pago de cuatro estados", status: "CONVENTION", sourceIds: ["L-S01"] },
  "LAB-REG-EXC": { title: "Regímenes excluidos de v1", status: "CONVENTION", sourceIds: ["L-S01"] },
  "TAX-REG-ISR": { title: "Exenta de ISR hasta la duodécima parte", status: "VERIFIED", sourceIds: ["L-S01", "L-S08", "L-S20", "L-S14"] },
  "TSS-REG": { title: "No cotizable", status: "PARTIALLY_VERIFIED", sourceIds: ["L-S06", "L-S05"] },
  "LAB-VAC-DIAS": { title: "14 o 18 días según antigüedad", status: "VERIFIED", sourceIds: ["L-S01"], decisionIds: ["D-02"] },
  "LAB-VAC-PROP": { title: "Proporción del primer año", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-VAC-POST": { title: "Proporción posterior al primer año", status: "VERIFIED", sourceIds: ["L-S21"] },
  "LAB-VAC-COMP": { title: "Compensación de vacaciones no disfrutadas", status: "VERIFIED", sourceIds: ["L-S01"] },
  "LAB-VAC-PER": { title: "Período adquirido a la fecha de referencia", status: "CONVENTION", sourceIds: ["L-S01"] },
  "LAB-VAC-HAB": { title: "Remuneración mensual habitual", status: "VERIFIED", sourceIds: ["L-S02", "L-S01"] },
  "LAB-VAC-PAGO": { title: "Las vacaciones disfrutadas sustituyen el salario", status: "VERIFIED", sourceIds: ["L-S01"] },
  "TAX-VAC": { title: "Gravadas por ISR y cotizables", status: "VERIFIED", sourceIds: ["L-S10", "L-S06"] },
} as const satisfies Record<string, LaborRule>;

export type LaborRuleId = keyof typeof laborRules;

export const laborParameters = {
  coverage: { from: "2026-01-01", untilExclusive: "2027-01-01" },
  christmasYear: 2026,
  christmasDivisor: "12",
  christmasPaymentDueDate: "2026-12-20",
  dailySalaryDivisor: "23.83",
  historicalSettlementCutoff: "2005-01-01",
  laborCodePromulgation: "1992-05-29",
  noticeDays: { fromThreeMonths: 7, overSixMonths: 14, overOneYear: 28 },
  severanceDays: { fromThreeMonths: 6, overSixMonths: 13, perYearThroughFive: 21, perYearOverFive: 23 },
  vacationDays: { fromOneYear: 14, overFiveYears: 18, blockedServiceYear: 5 },
  // Art. 180 as adopted in L01: more than N months of service grants N + 1 days.
  proportionalScale: [
    { moreThanMonths: 5, days: 6 },
    { moreThanMonths: 6, days: 7 },
    { moreThanMonths: 7, days: 8 },
    { moreThanMonths: 8, days: 9 },
    { moreThanMonths: 9, days: 10 },
    { moreThanMonths: 10, days: 11 },
    { moreThanMonths: 11, days: 12 },
  ],
} as const;

export function laborSourceIds(ruleIds: readonly LaborRuleId[]): LaborSourceId[] {
  return [...new Set(ruleIds.flatMap((id) => laborRules[id].sourceIds))];
}
