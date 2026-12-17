# L01 — Contratos de dominio propuestos para L02–L05

**Estado.** Revisión R3, aprobada por el propietario el 2026-12-07 bajo validación por etapas (R3 independiente: `PASS CON OBSERVACIONES`). L02 está implementado en `src/domain/labor/`; las precisiones de implementación (precedencia de errores L02-OBS-01, corrección de VAC-09 L02-OBS-02) están en [CALCULATION_SPEC §4](CALCULATION_SPEC.md#implementación-l02). L03 R1 was approved by the owner after independent review. L04 is owner-approved. L05 is authorized for implementation under the bounded conditions in its dossier. Corrige las versiones bloqueadas por las revisiones [original](reviews/L01_CODEX_REVIEW.md), [R1](reviews/L01_CODEX_R1_REVIEW.md) y [R2](reviews/L01_CODEX_R2_REVIEW.md).

**Compuertas por checkpoint (autoritativas).** Cada checkpoint se implementa cuando el propietario aprueba L01 y resuelve **solo** lo que su fila indica. Ninguna otra frase de este documento añade requisitos de compuerta.

| Checkpoint | Estado del contrato |
|---|---|
| L02 (regalía, vacaciones e integración anual de la regalía) | Implementable tras aprobar L01 y decidir D-01, D-02 (se conserva la exclusión de exactamente 5 años en vacaciones), D-03, D-04 y D-07. No depende de las condiciones C-L03, C-L04 ni C-L05 |
| L03 | Owner-approved R1 under the existing D-06, cesantía D-02 and C-L03-05 scope. [Approval](../PROGRESS.md#stage-04--l03-r1-owner-approval) |
| L04 | Owner-approved on 2026-12-17 following AGY’s implementation `PASS WITH OBSERVATIONS`. [Formal closure](../PROGRESS.md#stage-04--l04-formal-owner-closure) |
| L05 | Autorizado el 2026-12-17 bajo las condiciones del dictamen de preparación de AGY. [Contrato adoptado](LABOR_L05_PREPARATION.md) |
| G04 | D-08 (aceptación de la evidencia alternativa a la paridad oficial) |

Las condiciones están en la [matriz](LABOR_L01_EVIDENCE.md#condiciones-bloqueantes-por-checkpoint).

**Casos de prueba.** En [LABOR_L01_FIXTURES](LABOR_L01_FIXTURES.md).

## Principios comunes

- **Ubicación**
  - Funciones puras en `src/domain/labor/`.
  - Fuentes y parámetros en `src/domain/regulations/labor-sources.ts` y `labor-rules.ts`, con IDs `L-S##` y las reglas de la matriz.
  - Sin React, reloj, red ni almacenamiento.
  - El ISR y la TSS se delegan al motor de nómina existente; las fórmulas no se duplican.
- **Entrada** (validada con Zod)
  - Fechas civiles `YYYY-MM-DD` según LAB-FECHA, sin UTC.
  - Importes en DOP como cadena con dos decimales, con un máximo técnico de RD$100,000,000.00 por mes.
  - Horas con hasta dos decimales.
  - Se rechazan los campos extra.
  - Un campo vacío nunca equivale a cero.
  - Las preguntas de elegibilidad aceptan `"yes" | "no" | "unknown"`. La respuesta `unknown` nunca se trata como `no`.
- **Resultado.** Unión discriminada con cuatro estados:
  - `ok`;
  - `invalid`;
  - `unsupported`, con motivo tipado;
  - `blocked`, con `decisionId` y `referenceValues` opcionales rotulados «no es resultado».
  - Los motivos de `unsupported` son: `coverage`, `contract-type`, `termination-cause`, `desahucio-without-effect`, `eligibility-unknown`, `law-187-07`, `pre-1992-service`, `boundary-pending-decision`, `date-convention-edge`, `variable-pay`, `excluded-worker`, `art-150`, `schedule`, `mixed-shift`, `night-overtime-stacking`, `rest-day-premium`, `exempt-employer`, `infotep-exempt`, `multiple-pending-periods`, `post-first-year-proportion`, `employment-type`, `unclassified-variable-pay`, `forecast-requires-closed-month`, `vacation-regime`, `vacation-history-incomplete`, `horizon-not-calendar-2026`, `employment-not-full-year`, `non-uniform-earnings` y `commissions-not-in-projection`. Precedencia de estados: `invalid` > `coverage` > `date-convention-edge` > demás motivos.
- **Componentes.** En L03 y L05, cada derecho o aporte lleva su propio estado: `calculated` (incluye el cero legal con su motivo), `already-paid`, `not-calculated` (con motivo) o `blocked` (con `decisionId`). El total se rotula «subtotal de componentes calculados» cuando alguno no está calculado.
- **Aritmética** (D-04). Decimal.js con precisión 40. Cada componente pagadero se cuantiza al centavo con `ROUND_HALF_UP`. El total es la suma de los componentes cuantizados.
- **Cobertura.** Las fechas de devengo, pago, terminación o mes de costo deben estar en `[2026-01-01, 2027-01-01)`. Se mantiene el bloqueo de 2027.
- **Remuneración variable** (D-07). Las comisiones ordinarias confirmadas solo se admiten en la regalía. En las demás herramientas, la remuneración variable declarada devuelve `unsupported` (`variable-pay`). Nunca se omite en silencio y el formulario pregunta siempre si existe.
- **Privacidad.** No se piden nombre, cédula ni empresa. Las entradas no salen del navegador. El guardado solo se hace por acción explícita (S04).
- **Presentación.** El resultado separa:
  - elegibilidad, importe, fecha de devengo y fecha de pago;
  - bruto legal y neto;
  - derecho adquirido e indemnización;
  - costo patronal y retención al trabajador.

  Incluye el aviso «Estimación; no es una determinación oficial».

```ts
type Money = string;          // "12345.67"
type CivilDate = string;      // "2026-03-31"
type Hours = string;          // "8.00"
type Tri = "yes" | "no" | "unknown";
type Tenure = { years: number; months: number; days: number; clampedEdge: boolean }; // LAB-FECHA
type LaborStatus<T> =
  | ({ status: "ok" } & T & Trace)
  | { status: "invalid"; fields: string[] }
  | { status: "unsupported"; reason: UnsupportedReason; ruleIds: string[] }
  | { status: "blocked"; decisionId: `D-0${number}`; ruleIds: string[];
      referenceValues?: { label: string; amount: Money }[] };
type ComponentStatus =
  | { state: "calculated"; days: number | null; amount: Money; zeroReason?: string }
  | { state: "already-paid"; amountPaid: Money | null }
  | { state: "not-calculated"; reason: UnsupportedReason }
  | { state: "blocked"; decisionId: string; referenceValues?: { label: string; amount: Money }[] };
type Component = ComponentStatus & { ruleIds: string[]; isrExempt: boolean; tssContributory: boolean;
                                     accrualPeriod?: [CivilDate, CivilDate]; paymentDueDate?: CivilDate };
type Trace = { ruleIds: string[]; sourceIds: string[]; warnings: string[]; conventions: string[] };
type SalaryInput = { kind: "fixed-monthly"; monthly: Money; hasVariablePay: Tri };
```

## Compartido (L02/L03)

```ts
computeTenure({ startDate, endDate }): LaborStatus<{ tenure: Tenure }>
terminationDailySalary(salary: SalaryInput): LaborStatus<{ sdp: string; divisor: "23.83" }> // LAB-SDP-TERM
monthDailySalary(salary: SalaryInput): LaborStatus<{ sdp: string; divisor: "23.83" }>       // LAB-SDP-MES
```

- **Salario fijo.** Con `hasVariablePay` distinto de `"no"`, ambos SDP devuelven `unsupported` (`variable-pay`). Con sueldo fijo los dos SDP coinciden, pero se mantienen como funciones separadas porque provienen de reglas distintas.
- **Bordes de fecha** (LAB-FECHA, D-03). Para cada umbral de N meses o años relevante para la herramienta, si el día de ingreso no existe en el mes destino se calculan el aniversario ajustado (último día del mes) y el desbordado (días sobrantes en el mes siguiente). Si `endDate` (o la fecha de referencia) cae en `[ajustado − 1 día, desbordado − 1 día]`, el resultado es `unsupported` (`date-convention-edge`). Se respeta la precedencia de estados.

## L02 — Regalía pascual, vacaciones e integración anual de la regalía

L02 es dueño de tres funciones: `calculateChristmasSalary`, `calculateVacation` y `projectAnnualWithChristmas`. La integración anual de la regalía pertenece a L02, no a L05.

### Escenario canónico de devengos (fuente única)

```ts
type EarningsRow = {
  from: CivilDate; to: CivilDate;           // intervalo cubierto, ambos inclusive, dentro de un mismo mes civil
  kind: "actual" | "forecast";
  ordinary: Money;                          // salario ordinario devengado en el intervalo
  ordinaryCommissions: Money;               // comisiones ordinarias confirmadas (LAB-REG-COM)
  zeroConfirmed: boolean;                   // obligatorio true si ordinary + ordinaryCommissions = 0.00
};
type EarningsScenario = {
  year: 2026;
  employment: { regime: "private-non-sectorized-indefinite" | "other";
                startDate: CivilDate; exitDate: CivilDate | null };
  actualCutoff: CivilDate | null;           // último día con devengo real; null = sin devengo real
  rows: EarningsRow[];
  commissionsConfirmedOrdinary: boolean;    // false con comisiones > 0 → unsupported
  hasUnclassifiedVariablePay: Tri;          // yes/unknown → unsupported
};
```

- **Intervalo aplicable.** `E = [max(startDate, 2026-01-01), min(exitDate ?? 2026-12-31, 2026-12-31)]`. El tramo real es `A = [inicio de E, actualCutoff]` y el tramo pronosticado es `F = [actualCutoff + 1, fin de E]`. Con `actualCutoff = null`, `A` está vacío y `F = E`.
- **Validación**, en este orden de precedencia: `invalid` > `coverage` > `date-convention-edge` > `unsupported`.
  1. Ninguna fila cruza un mes civil (`row-crosses-month`) ni tiene `to < from`.
  2. Las filas `actual` cubren `A` exactamente: sin huecos (`earnings-gap`, con el intervalo faltante), sin solapes (`earnings-overlap`), sin días fuera del empleo (`earnings-outside-employment`) ni posteriores a `actualCutoff` (`earnings-after-cutoff`).
  3. Con `exitDate`, se exige `actualCutoff = exitDate` (`cutoff-must-equal-exit`) y no se admiten filas `forecast` (`forecast-after-exit`).
  4. Un importe 0.00 sin `zeroConfirmed` es `invalid` (`unconfirmed-zero`). Un mes que falta nunca equivale a cero.
  5. Las filas `forecast`, si existen, cubren `F` exactamente con las mismas reglas de hueco y solape. **En v1 el pronóstico solo admite meses cerrados**: `actualCutoff` debe ser fin de mes (o `null`) y cada fila `forecast` debe ser un mes civil completo. Si no, `unsupported` (`forecast-requires-closed-month`).
  6. `regime = "other"` devuelve `unsupported` (`employment-type`). Un año distinto de 2026 devuelve `unsupported` (`coverage`).
- **Confirmación por fila.** Cada fila afirma que su importe es exactamente lo devengado en `[from, to]`. Así el corte civil de la salida o de un mes parcial se puede verificar.

### Regalía

```ts
type PaymentHistory =
  | { state: "none-paid" }
  | { state: "partially-paid"; amount: Money }   // 0 < amount < accrued, verificado
  | { state: "fully-paid" }                      // cubre lo devengado
  | { state: "unknown" };                        // nunca equivale a cero

calculateChristmasSalary(input: { scenario: EarningsScenario; paymentHistory: PaymentHistory }):
  LaborStatus<{
    accrued: { amount: Money; through: CivilDate | null };          // Σ filas actual ÷ 12
    annual:  { amount: Money; basis: "actual" | "actual+forecast" }
           | { amount: null; reason: "annual-incomplete" };         // resultado parcial tipado
    payable:
      | { state: "due"; balance: Money }                            // none-paid
      | { state: "partially-paid"; paid: Money; balance: Money }
      | { state: "already-paid"; balance: "0.00" }
      | { state: "unknown"; balance: "N/D" };
    paymentDueDate: "2026-12-20"; certificateRequired: boolean;     // art. 221 con salida
    isrExempt: true; tssContributory: false;
    warnings: ("art-219-textual-tension")[];
  }>
```

- **Importes.** `accrued = Σ(actual) ÷ 12`, sin tope ni umbral (D-01).
- **Importe anual.** `annual` existe cuando las filas cubren todo `E`:
  - `basis = "actual"` si todo `E` es real, incluido el año completo sin pronóstico o una salida;
  - `basis = "actual+forecast"` si hay pronóstico.
  Si `E` no queda cubierto (corte a mitad de año sin pronóstico), el resultado es `annual-incomplete`.
- **Saldo.** El saldo pendiente se calcula siempre sobre `accrued`. Con `partially-paid`, un importe ≥ `accrued` es `invalid` (`partial-payment-not-below-accrued`).
- **Neto.** Neto = importe legal (exento y no cotizable). Pagos superiores a la duodécima parte: fuera de alcance.

### Vacaciones

```ts
type PeriodUsage =
  | { state: "wholly-unused" }
  | { state: "partially-used"; verifiedRemainingDays: number }   // 0 < días < días legales
  | { state: "unknown" };

calculateVacation({
  regime: "ordinary" | "domestic" | "other-special",        // ≠ ordinary → unsupported (vacation-regime)
  contractType: "indefinite" | "other",
  startDate: CivilDate,
  assessment:
    | { kind: "termination"; endDate: CivilDate; cause: "employer-desahucio" | "other" }
    | { kind: "during-employment"; assessmentDate: CivilDate },
  habitualMonthlyRemuneration: SalaryInput,                  // Reglamento art. 32.d
  finalPartialPaycheck?: Money,                              // informativo; nunca es la base
  accrualHistory: { state: "complete" | "unknown";
    outstanding: { accrualStart: CivilDate; accrualEnd: CivilDate; usage: PeriodUsage }[] },
  actualVacations: { from: CivilDate; to: CivilDate }[] | "unknown",
}): LaborStatus<{
  acquired:
    | { kind: "vacation-remuneration"; component: Component }   // durante el empleo: sustituye el salario (art. 181)
    | { kind: "cash-compensation"; component: Component }       // en la terminación (arts. 182 y 184)
    | null;
  proportional: Component | null;     // solo en la terminación; art. 179
  serviceYear: number | null; taxable: true; tssContributory: true;
}>
```

- **Fecha de referencia.** `R = endDate` o `assessmentDate`. Es obligatoria y debe estar en 2026 (si no, `coverage`).
- **Período.** Cada `outstanding` debe:
  - coincidir con un año de servicio anclado en `startDate` (`accrual-period-mismatch`);
  - estar completo a la fecha `R`, es decir `accrualEnd ≤ R` (`accrual-not-completed`).

  Más de un período es `unsupported` (`multiple-pending-periods`).
- **Uso del período.**
  - `wholly-unused`: los días legales.
  - `partially-used`: `verifiedRemainingDays` (> 0 y menor que los días legales; si no, `invalid` `remaining-days-out-of-range`).
  - `unknown`: `unsupported` (`vacation-history-incomplete`).
- **Historial.**
  - `accrualHistory.state = "unknown"` o `actualVacations = "unknown"`: `unsupported` (`vacation-history-incomplete`).
  - Una fila de período sin fechas es `invalid` (`missing-accrual-dates`).
  - Fechas de disfrute fuera del empleo o posteriores a `R`: `invalid` (`vacation-dates-out-of-range`).
- **Días.** 14 si el cierre del período completa ≥ 1 y < 5 años y 18 si completa > 5 años. **Exactamente 5 años: `blocked` D-02 (exclusión conservada).**
- **Proporción** (solo con `termination`). Exige `contractType = "indefinite"` y `cause = "employer-desahucio"`; si no, `unsupported` (`termination-cause`). Es estrictamente «más de cinco meses». Después del primer año, `not-calculated` (`post-first-year-proportion`).
- **Durante el empleo.** El resultado es remuneración de vacaciones que sustituye el salario del período: no es ingreso adicional ni pasa a la integración anual.
- **Fechas y base.** Se aplica LAB-FECHA con su ventana de ambigüedad a los umbrales de 5 meses, de 1 año y de cada cierre de período. La base es siempre la remuneración mensual habitual ÷ 23.83.

### Integración anual de la regalía (F04 / S01)

```ts
projectAnnualWithChristmas(input: {
  horizon: { type: "calendar-year"; year: 2026 };
  context: OrdinaryProjectionContext;          // el mismo contexto de F04
  scenario: EarningsScenario;                  // fuente única
}):
  | { status: "invalid"; fields: string[]; reason: string }
  | { status: "unsupported"; reason: "horizon-not-calendar-2026" | "employment-not-full-year"
        | "non-uniform-earnings" | "commissions-not-in-projection" | "coverage" | UnsupportedReason }
  | { status: "complete"; ordinary: PayrollProjectionComplete; christmas: { amount: Money; basis: "actual" | "actual+forecast" };
      annualNetWithChristmas: Money }
  | { status: "partial"; ordinary: null; christmas: { accruedToDate: Money; annual: "N/D" };
      annualNetWithChristmas: "N/D"; reason: "annual-earnings-incomplete" }
```

- **Resultado parcial.** Si las filas reales terminan antes del 2026-12-31 y no hay pronóstico de meses cerrados que complete el año, el adaptador no inventa los meses restantes: devuelve `partial` con la regalía devengada a la fecha y la proyección anual en N/D. Como la cobertura de nómina abarca todo 2026, F04 no puede quedar parcial dentro de este adaptador.

- **Fuente única.** El adaptador valida `scenario` con las reglas canónicas y **deriva** de él:
  - la entrada de `projectOrdinaryPayroll`: `grossMonthly` = importe común de las filas;
  - la regalía: `annual.amount` de `calculateChristmasSalary`.

  No acepta un resultado de regalía calculado por separado. Un campo extra es `invalid` (`unexpected-field`), así que una regalía de otra oferta no se puede representar.
- **Condiciones v1.**
  - El empleo cubre 2026-01-01 a 2026-12-31, sin salida (`employment-not-full-year`).
  - Filas de mes completo con el mismo `ordinary` (`non-uniform-earnings`), porque F04 proyecta un sueldo fijo. Para `complete`, los doce meses deben quedar cubiertos con filas reales y/o pronosticadas.
  - `ordinaryCommissions = 0.00` (`commissions-not-in-projection`), porque F04 no proyecta comisiones.
  - Se admite el caso totalmente real de doce meses sin pronóstico.
- **Importes.**
  - Usa `annual.amount` (derecho anual completo) y nunca `payable` ni el historial de pago, que no son entradas del adaptador.
  - La regalía va en una línea separada y la base ISR mensual no cambia.
  - Las horas extra, la participación y las vacaciones no se suman.
- **S01.** Cada escenario A y B llama al adaptador con su propio `scenario`, sin compartir resultados.

## L03 — Desahucio del empleador

The [L03 pre-implementation contract](LABOR_L03_PREPARATION.md) supersedes the initial L01 proposal for this checkpoint. It retains the approved shared rules and L02 contracts. It specifies what suppresses the whole result, what blocks individual components, how balances reconcile, and which variants require further evidence. The [test-first expectations](LABOR_L03_FIXTURES.md) link to the executable tests.

## L04 — Horas extra, prima nocturna y tope de participación (no listo: C-L04-01 a C-L04-04)

**Historical L01 proposal.** The [L04 dossier](LABOR_L04_PREPARATION.md) supplies the current proposal for review, including the statutory week, verified receipt handoff, aggregate requirements and removal of the net-pay input. The original contracts below are retained for traceability.

```ts
calculateOvertime({
  weekStartDate: CivilDate, monthlySalary: Money, hasVariablePay: Tri,
  schedule: "8x44",                                     // otros → unsupported (schedule)
  excludedRole: Tri,                                    // art. 150; yes/unknown → unsupported
  input:
    | { mode: "daily"; days: { date: CivilDate; scheduled: Hours; worked: Hours;
                               shift: "day" | "full-night" }[] }       // 1..7 días consecutivos
    | { mode: "preclassified"; hours35: Hours; hours100: Hours },
}): LaborStatus<{
  hourlyRate: string; overtime35: Component; overtime100: Component;
  nightPremium: Component;          // solo turnos ordinarios íntegramente nocturnos
  total: Money;                     // horas extra, sin la prima nocturna
  quarterlyLimit: "not-assessed";
  warnings: string[];
}>
```

- **Modo diario** (LAB-HEX-DIA, LAB-HEX-35/100).
  - Exceso por día = max(0, trabajado − programado).
  - Un día no programado cuenta entero como exceso.
  - No hay compensación entre días.
  - Asignación cronológica: dentro de cada día, primero las horas ordinarias y después el exceso. Las horas extra que superan el acumulado de 68 h van al 100 %.
- **Restricciones.** No se acepta un total semanal sin detalle diario (`invalid`). Los turnos mixtos y las horas extra nocturnas devuelven `unsupported`. El trabajo en el descanso semanal y en feriados queda fuera.
- **Integración con N04.** La acción explícita «Usar en bruto a neto» copia `total` a `paid-overtime` de N04. Si ya hay un valor, exige elegir reemplazarlo; nunca suma. La prima nocturna no se transfiere.

```ts
calculateProfitSharingCap({
  fiscalYear: 2026, startDate: CivilDate, exitDate: CivilDate | null,
  contractType: "indefinite", exemptEmployer: Tri,
  fiscalYearOrdinarySalaries: Money,            // Σ del ejercicio (38.a y 38.d)
  lastMonthSalary: Money,                       // 38.b y 38.c
  hasVariablePay: Tri,
  companyPool?: { tenPercentPool: Money | null; sumOfCaps: Money },  // null = no declarado
  payrollContextForNet?: PayrollMonthInput,     // ISR en el mes de pago; si falta, neto N/D
}): LaborStatus<{
  tenureAt: CivilDate; capDays: 45 | 60; capRule: "38.a" | "38.b" | "38.c" | "38.d"; cap: Money;
  estimate: Money | null;              // fondo 0 → "0.00"; no declarado → null
  infotepWithholding: Money | null;    // 0.5 % trabajador; no es costo patronal ni deducción ISR
  isrTaxable: true; tssContributory: false; isTheAmountToReceive: false;
}>
```

- **Antigüedad.** Se mide al cierre del ejercicio o a la salida.
- **Suma de topes.** Si `sumOfCaps < cap`, el resultado es `invalid`.
- **Momento del pago.** El derecho pertenece al ejercicio 2026 y el pago ocurre entre 90 y 120 días después del cierre. No entra en la proyección.

## L05 — Costo empresarial (no listo: C-L05-01 a C-L05-04)

**Historical L01 proposal.** The [L05 preparation dossier](LABOR_L05_PREPARATION.md) proposes dispositions for the SRL range, transition, separate provision and verified annual integration. The owner adopted the amended L05 dossier on 2026-12-17. The original draft below remains for traceability.

```ts
calculateEmployerCost({
  month: "YYYY-MM", grossMonthly: Money, hasVariablePay: Tri,
  employerType: "for-profit" | "non-profit",       // non-profit → unsupported (infotep-exempt)
  srlNotifiedTotalRate: string | null,             // tasa total notificada; null → SRL N/D
  includeChristmasProvision: boolean,
}): LaborStatus<{
  employee: PayrollResult;                          // motor existente
  employer: { afp: Component; sfs: Component; srl: Component; infotep: Component };
  contributions: Money | "N/D"; totalMonthlyCost: Money | "N/D";
  christmasProvision: Money | null;                 // línea separada, mismo estado que el derecho anual (C-L05-03)
  srlRegime: "decree-548-03" | "decree-287-26";     // solo informativo (F-19)
  notIncluded: ("vacation-provision" | "profit-sharing" | "severance" | "complementary-insurance")[];
}>
```

- **SRL.** `srlNotifiedTotalRate` debe cumplir 0 < tasa ≤ 0.016; fuera de ese rango, `invalid`. No hay una tabla de tasas «variables» en el código. Sin tasa, el componente SRL es `not-calculated` y los totales son `N/D`.
- **Provisiones.** No se provisionan vacaciones, porque las disfrutadas ya están en el salario. La provisión de regalía no tiene umbral; propuesta por diferencias acumuladas para que la suma anual cuadre (EMP-11, C-L05-03).

- **Integración anual de la regalía.** Pertenece a L02 (`projectAnnualWithChristmas`), no a L05.

## Pruebas exigidas en L06

- **Fixtures.** Todos los fixtures R3 no condicionales, con tolerancia RD$0.00 y coincidencia exacta de días, tramo, estado, motivo y estado de cada componente.
- **Fronteras de antigüedad.** −1 día, exacto y +1 día para 3, 5 y 6 meses y para 1, 3 y 5 años. Fracción de exactamente 6 meses. Bordes ajustados LAB-FECHA (DATE-01 a DATE-04).
- **Regalía.** Sin umbral (REG-07, REG-07B, REG-13), filas canónicas con cobertura exacta, huecos frente a ceros confirmados, corte civil, pronóstico de meses cerrados y los cuatro estados de pago.
- **Vacaciones.** Período completado a la fecha de referencia, uso del período, régimen y borde estricto de 5 meses.
- **Integración.** Fuente única, caso totalmente real y rechazo de entradas externas.
- **Horas extra.** Cruce de la hora 68 dentro de un día, día no programado y ausencia de compensación.
- **Elegibilidad.** Cada protección del art. 75 en `yes` y en `unknown`, la Ley 187-07 y los componentes ya pagados.
- **Doble conteo.** Las pruebas de la sección de doble conteo de los fixtures.
- **Validación de entrada.** Fechas imposibles, inversión de fechas, horas por encima de 24 por día, campos vacíos, valores negativos, `NaN` e `Infinity`.
- **Integridad del registro.** Cada regla cita una fuente existente. Ninguna regla `blocked` o UNVERIFIED produce un importe que no esté rotulado como referencia.
- **Regresión.** Los 212 tests unitarios y los 45 E2E de G03.
