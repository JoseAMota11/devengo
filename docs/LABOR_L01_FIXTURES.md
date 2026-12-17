# L01 — Casos de referencia laborales

**Revisión R3.** Corrige las versiones bloqueadas por las revisiones de Codex [original](reviews/L01_CODEX_REVIEW.md), [R1](reviews/L01_CODEX_R1_REVIEW.md) y [R2](reviews/L01_CODEX_R2_REVIEW.md). Los casos de L02 (regalía y vacaciones) son oráculos propuestos. Los casos de L03–L05 marcados **condicional** dependen de las condiciones abiertas de la [matriz](LABOR_L01_EVIDENCE.md#condiciones-bloqueantes-por-checkpoint) y no son oráculos definitivos. Los casos se asocian a la [matriz normativa L01](LABOR_L01_EVIDENCE.md) y los importes están en DOP con datos sintéticos.

**L04 handoff (2026-12-07).** The [L04 fixtures](LABOR_L04_FIXTURES.md) add dated and attested cases, identify historical arithmetic-only cases including HEXD-04 and HEXP-01, and decouple HEXD-07 from INT-05. The figures and condition labels below record the original L01 work.

**Cálculo independiente.** Los resultados se obtuvieron sustituyendo valores en el texto legal y se comprobaron con la biblioteca `decimal` de Python (precisión 40, `ROUND_HALF_UP`), sin importar código de Devengo. Ningún caso se generó con el motor que se probará.

**Tolerancia.** RD$0.00 por componente cuantizado. También deben coincidir de forma exacta los días, el tramo, el estado, el motivo y las reglas.

**Estado L02 (2026-12-07).** El propietario aprobó L01 bajo validación por etapas y las decisiones D-01, D-02 (vacaciones), D-03, D-04 y D-07. Los casos de regalía, vacaciones, integración (salvo INT-05 a INT-07, de L04) y DATE-07 son pruebas ejecutables en `tests/unit/labor-*.test.ts`. Los casos de L03–L05 siguen condicionales.

**Convenciones aprobadas** (D-03, D-04):
- **Redondeo.** Precisión completa durante el cálculo. Cada componente pagadero se cuantiza al centavo con mitad hacia arriba. El total es la suma de los componentes mostrados.
- **Fechas** (LAB-FECHA). `startDate` es el primer día y `endDate` el último día trabajado, ambos inclusive. «N meses exactos» significa `endDate + 1 día = aniversario(N)`. Por ejemplo, del 2026-01-01 al 2026-03-31 son 3 meses exactos.
- **Columna «Alt».** Muestra el resultado de redondear primero el SDP. Solo sirve para explicar diferencias con calculadoras externas; no es otra tolerancia.

**Parámetros comunes.**
- Salario mensual fijo `M = 30000.00`.
- `SDP = M ÷ 23.83 = 1258.917331095258…`
- Hora normal con jornada de 8 h: `h = 157.364666386907…` (Reglamento 258-93, arts. 14, 32 y 34.d).
- Con sueldo fijo, el SDP de terminación (promedio anual) y el SDP del mes coinciden.

**Estados** (contratos):
- `ok`: importe calculado.
- `invalid`: datos inconsistentes.
- `unsupported`: variante excluida, con motivo tipificado.
- `blocked`: decisión jurídica pendiente, con `decisionId`. Puede mostrar valores de referencia rotulados, nunca como resultado.

## Regalía pascual (LAB-REG-*)

**Supuestos comunes** (salvo indicación): `EarningsScenario` con régimen `private-non-sectorized-indefinite` e ingreso anterior a 2026, sin salida, `actualCutoff = 2026-12-31`, una fila `actual` por mes civil completo y `paymentHistory = none-paid`. La regalía es la **duodécima parte completa**, sin umbral. Cada resultado se expresa como `accrued` / `annual` / `payable`.

| ID | Insumos | Derivación | Esperado |
|---|---|---|---|
| REG-01 | 12 filas de 30000.00 | 360000 ÷ 12 | `ok`: accrued 30000.00; annual 30000.00 (`actual`); payable `due` 30000.00 |
| REG-02 | Ingreso 2026-07-01, 6 filas de 30000.00 (jul–dic) | Reglamento art. 37 | `ok` 15000.00 / 15000.00 / `due` 15000.00 |
| REG-03 | Ene–jun 30000.00, jul–dic 36000.00 | 396000 ÷ 12 | `ok` 33000.00 |
| REG-04 | 12 × 30000.00; 50000.00 de horas extra no forman parte de las filas | Horas extra excluidas | `ok` 30000.00 |
| REG-05 | Ingreso 2026-03-16. Fila 2026-03-16 → 2026-03-31 de 15000.00 y abr–dic 9 × 30000.00 | 285000 ÷ 12 | `ok` 23750.00 |
| REG-06 | 12 × 200000.00 | Duodécima parte completa | `ok` 200000.00, advertencia `art-219-textual-tension` |
| REG-07 / 07B / 13 | 12 × 79301.60 / 79301.61 / 80000.00 | Sin umbral | `ok` 79301.60 / 79301.61 / 80000.00 |
| REG-08 | Neto de REG-01 | Exenta y no cotizable | Neto 30000.00, aportes 0.00, ISR 0.00 |
| REG-09 | REG-01, `partially-paid` 10000.00 | 30000 − 10000 | payable `partially-paid`: pagado 10000.00, saldo 20000.00 |
| REG-09B | REG-01, `fully-paid` | — | payable `already-paid` 0.00; accrued 30000.00 |
| REG-09C | REG-01, `unknown` | Nunca cero | payable `unknown` N/D; accrued 30000.00 |
| REG-09D | REG-01, `partially-paid` 30000.00 | No es parcial | `invalid` (`partial-payment-not-below-accrued`) |
| REG-10 | Salida y corte 2026-08-14. Ene–jul 7 filas de 30000.00 y fila 2026-08-01 → 2026-08-14 de 15000.00 | 225000 ÷ 12 | `ok`: accrued 18750.00; annual 18750.00 (`actual`); `due` 18750.00; `paymentDueDate` 2026-12-20; constancia requerida |
| REG-10B | REG-10 con `actualCutoff` 2026-08-10 | Corte distinto de la salida | `invalid` (`cutoff-must-equal-exit`) |
| REG-10C | **Contraejemplo del 14 de agosto:** REG-10 con la fila de agosto 2026-08-01 → 2026-08-31 | La fila cubre días posteriores al corte | `invalid` (`earnings-after-cutoff`) |
| REG-10D | REG-10 con fila `forecast` de septiembre | Pronóstico tras la salida | `invalid` (`forecast-after-exit`) |
| REG-11 | 12 filas de 30000.00 con `ordinaryCommissions` 500.00 cada una (6000.00 en total), `commissionsConfirmedOrdinary = true` | 366000 ÷ 12 | `ok` 30500.00 |
| REG-11B | Incentivo no clasificado (`hasUnclassifiedVariablePay = yes` o `unknown`) | — | `unsupported` (`unclassified-variable-pay`) |
| REG-11C | Comisiones > 0 con `commissionsConfirmedOrdinary = false` | — | `unsupported` (`unclassified-variable-pay`) |
| REG-12 | `regime = "other"` (doméstico, tiempo determinado, obra, destajo, sectorizado) | — | `unsupported` (`employment-type`) |
| REG-15 | Corte 2026-08-31: ene–ago 8 filas reales de 30000.00 y sep–dic 4 filas `forecast` de 30000.00 | Devengado 240000 ÷ 12; anual 360000 ÷ 12 | `ok`: accrued 20000.00; annual 30000.00 (`actual+forecast`); `due` 20000.00 |
| REG-15B | Corte 2026-08-14 sin salida y con pronóstico desde el 15 de agosto | Pronóstico a mitad de mes | `unsupported` (`forecast-requires-closed-month`) |
| REG-15C | REG-15 sin filas `forecast` | Año no cubierto | `ok`: accrued 20000.00; annual `annual-incomplete`; `due` 20000.00 |
| REG-16 | REG-15 con una fila `forecast` adicional de agosto | Solapa con lo real | `invalid` (`earnings-overlap`) |
| REG-17 | Fila real de septiembre con corte 2026-08-31 | Posterior al corte | `invalid` (`earnings-after-cutoff`) |
| REG-18 | **Contraejemplo del julio ausente:** REG-01 sin la fila de julio | Sin la validación, daría 27500.00 en silencio | `invalid` (`earnings-gap`, intervalo 2026-07-01 → 2026-07-31) |
| REG-19 | REG-01 con julio 0.00 y `zeroConfirmed = true` (licencia no remunerada) | 330000 ÷ 12 | `ok` 27500.00 |
| REG-20 | Fila de julio 0.00 sin `zeroConfirmed` | — | `invalid` (`unconfirmed-zero`) |
| REG-21 | Fila 2026-07-15 → 2026-08-14 | Cruza de mes | `invalid` (`row-crosses-month`) |
| REG-22 | Ingreso 2026-03-16 con una fila desde 2026-03-01 | Antes del empleo | `invalid` (`earnings-outside-employment`) |
| REG-INV | Importe negativo o fila con `to < from` | — | `invalid` |
| REG-2027 | `year` 2027 o filas en 2027 | — | `unsupported` (`coverage`); fecha fuera de rango: `invalid` |

## Vacaciones (LAB-VAC-*)

**Valor** = días × **remuneración mensual habitual** ÷ 23.83 (Reglamento art. 32.d; CT art. 181), nunca el último pago parcial.

**Supuestos comunes** (salvo indicación):
- Régimen `ordinary` y contrato `indefinite`.
- `assessment = termination` por `employer-desahucio`, con `endDate` igual al último día indicado.
- Remuneración habitual 30000.00, historial completo y período pendiente `wholly-unused`.

Cada período se identifica por `accrualStart` → `accrualEnd` (año de servicio anclado) y debe estar completo a la fecha de referencia `R`.

| ID | Hechos (ingreso → R) | Días | Esperado | Alt |
|---|---|---:|---:|---:|
| VAC-01 | 2026-01-01 → 2026-05-31 (5 meses exactos) | 0 | proporción `ok` 0.00, `zeroReason` «no supera 5 meses» | — |
| VAC-02 | 2026-01-01 → 2026-06-01 | 6 | `ok` 7553.50 | 7553.52 |
| VAC-03 | → 2026-08-31 | 8 | `ok` 10071.34 | 10071.36 |
| VAC-04 | → 2026-09-10 | 9 | `ok` 11330.26 | 11330.28 |
| VAC-05 | → 2026-12-01 | 12 | `ok` 15107.01 | 15107.04 |
| VAC-05X | Misma duración con R = 2025-12-01 | — | `unsupported` (`coverage`) | — |
| VAC-06 | 2025-02-01 → 2026-01-31; período 2025-02-01 → 2026-01-31 | 14 | cash-compensation `ok` 17624.84 | 17624.88 |
| VAC-07 | 2021-03-01 → 2026-01-31; período 2024-03-01 → 2025-02-28; disfrutes anteriores declarados | 14 | `ok` 17624.84; proporción posterior `not-calculated` | 17624.88 |
| VAC-08 | 2020-01-01 → 2026-01-31; período 2025-01-01 → 2025-12-31 | 18 | `ok` 22660.51; proporción posterior `not-calculated` | 22660.56 |
| VAC-08B | 2020-01-01 → 2026-01-31; período 2023-01-01 → 2023-12-31 | 14 | `ok` 17624.84 | 17624.88 |
| VAC-09 | 2020-01-01 → 2026-01-31; período 2024-01-01 → 2024-12-31 (quinto año de servicio: su cierre completa exactamente 5 años). Corregido por L02-OBS-02: la redacción anterior «2020-01-01 → 2024-12-31» no era un año de servicio anclado | 14 o 18 | `blocked` D-02 (exclusión conservada), también durante el empleo y con uso parcial válido | — |
| VAC-10 | 3 años y 2 meses, tercer período disfrutado | — | proporción `not-calculated` (`post-first-year-proportion`) | — |
| VAC-11 | 2026-01-01 → 2026-07-31 (7 meses); habitual 30000.00, antes 25000.00 | 7 | `ok` 8812.42 | — |
| VAC-16 | VAC-11 con `finalPartialPaycheck` 15000.00 | 7 | `ok` 8812.42 (base habitual) | — |
| VAC-12 | VAC-11 con causa `other` | — | `unsupported` (`termination-cause`) | — |
| VAC-13 | Remuneración variable | — | `unsupported` (`variable-pay`) | — |
| VAC-14 | Dos períodos pendientes | — | `unsupported` (`multiple-pending-periods`) | — |
| VAC-15 | Vacaciones disfrutadas en el mes | — | 0.00 adicional, sin línea de integración | — |
| VAC-17 | `accrualHistory.state = "unknown"` o `actualVacations = "unknown"` | — | `unsupported` (`vacation-history-incomplete`) | — |
| VAC-17B | Período sin `accrualStart` o `accrualEnd` | — | `invalid` (`missing-accrual-dates`) | — |
| VAC-18 | Período 2025-03-01 → 2026-02-28 con ingreso 2025-02-01 | No anclado | `invalid` (`accrual-period-mismatch`) | — |
| VAC-18B | Fechas de disfrute anteriores al ingreso o posteriores a R | — | `invalid` (`vacation-dates-out-of-range`) | — |
| VAC-19 | **Contraejemplo del período futuro anclado:** 2025-01-01 → 2026-06-30; período 2026-01-01 → 2026-12-31 | — | `invalid` (`accrual-not-completed`) | — |
| VAC-19B | VAC-19 con período 2025-01-01 → 2025-12-31 | 14 | cash-compensation `ok` 17624.84; proporción `not-calculated` | 17624.88 |
| VAC-20 | **Borde estricto de 5 meses:** ingreso 2026-01-31. Aniversario ajustado 2026-06-30 y desbordado 2026-07-01 | 0 / — / 6 | R 2026-06-28: `ok` 0.00. R 2026-06-29 y 2026-06-30: `unsupported` (`date-convention-edge`). R 2026-07-01: `ok` 7553.50 | — |
| VAC-21 | VAC-06 con `partially-used`, 5 días restantes verificados | 5 | `ok` 6294.59 | — |
| VAC-21B | `partially-used` con 14 o 0 días restantes | — | `invalid` (`remaining-days-out-of-range`) | — |
| VAC-21C | Uso del período `unknown` | — | `unsupported` (`vacation-history-incomplete`) | — |
| VAC-22 | Régimen `domestic` u `other-special` | — | `unsupported` (`vacation-regime`) | — |
| VAC-23 | **Durante el empleo:** ingreso 2025-02-01, `assessmentDate` 2026-03-15, período 2025-02-01 → 2026-01-31 | 14 | vacation-remuneration `ok` 17624.84, que sustituye el salario; proporción `null`; sin integración anual | — |
| VAC-23B | VAC-23 con período 2026-02-01 → 2027-01-31 | — | `invalid` (`accrual-not-completed`) | — |

## Preaviso (LAB-PRE-*)

Desahucio lícito del empleador (LAB-DES-ELEG superado) en contrato por tiempo indefinido. Valor = días × SDP de terminación. The original L01 examples are retained here. The [L03 acceptance matrix](LABOR_L03_FIXTURES.md) supplies the active proposed inputs and states, including PRE-09 as an exclusion with no expected partial amount.

| ID | Antigüedad | Días | Esperado | Alt |
|---|---|---:|---:|---:|
| PRE-01 | 2 meses y 30 días (2026-01-01 → 2026-03-30) | 0 | `ok` 0.00 | — |
| PRE-02 | 3 meses exactos (→ 2026-03-31) | 7 | `ok` 8812.42 | 8812.44 |
| PRE-03 | 6 meses exactos (→ 2026-06-30) | 7 («de tres a seis meses» incluidos) | `ok` 8812.42 | 8812.44 |
| PRE-04 | 6 meses y 1 día (→ 2026-07-01) | 14 | `ok` 17624.84 | 17624.88 |
| PRE-05 | 1 año exacto (2025-02-01 → 2026-01-31) | 14 («no mayor de un año») | `ok` 17624.84. Corrige el `blocked` del borrador | 17624.88 |
| PRE-05B | 1 año y 1 día | 28 | `ok` 35249.69 | 35249.76 |
| PRE-06 | 4 años | 28 | `ok` 35249.69 | 35249.76 |
| PRE-07 | 4 años, último año 6 × 30000.00 + 6 × 36000.00 | Variable | `unsupported` (`variable-pay`). Referencia: promedio 396000 ÷ 12 ÷ 23.83 × 28 = 38774.65 | — |
| PRE-08 | 1 año y 2 meses, preaviso otorgado de 28 días | 0 faltantes | `ok` 0.00 | — |
| PRE-09 | 1 año y 2 meses, preaviso otorgado de 10 días | 18 faltantes | **Condicional** (C-L03-05): `unsupported` (`insufficient-notice-unverified`) hasta verificar. Referencia 22660.51 | — |
| PRE-10 | Preaviso ya pagado | — | `already-paid`, 0.00 adicional | — |

## Auxilio de cesantía (LAB-CES-*)

| ID | Antigüedad | Cómputo | Días | Esperado |
|---|---|---|---:|---|
| CES-01 | 2 meses y 30 días | Menos de 3 meses | 0 | `ok` 0.00 |
| CES-02 | 3 meses exactos | Ordinal 1 | 6 | `ok` 7553.50 |
| CES-03 | 5 meses | Ordinal 1 | 6 | `ok` 7553.50 |
| CES-04 | 6 meses exactos | 6 o 13 | — | `blocked` D-02 |
| CES-05 | 6 meses y 1 día | Ordinal 2 | 13 | `ok` 16365.93 |
| CES-06 | 1 año exacto | 13 o 21 | — | `blocked` D-02 |
| CES-07 | 4 años y 3 meses exactos | 4 × 21, fracción no mayor de 3 meses | 84 | `ok` 105749.06 |
| CES-08 | 4 años, 3 meses y 1 día | 4 × 21 + 6 | 90 | `ok` 113302.56 |
| CES-09 | 4 años y 8 meses | 4 × 21 + 13 | 97 | `ok` 122114.98 |
| CES-10 | 5 años exactos | 5 × 21 o 5 × 23 | — | `blocked` D-02 (referencias 132186.32 y 144775.49) |
| CES-11 | 7 años y 2 meses | 7 × 23 | 161 | `ok` 202685.69 |
| CES-12 | 7 años y 7 meses | 7 × 23 + 13 | 174 | `ok` 219051.62 |
| CES-13 | 2 años y 6 meses exactos | 42 + 6 o 42 + 13 (fracción de exactamente 6 meses) | — | `blocked` D-02 (referencias 60428.03 y 69240.45) |
| CES-14 | Ingreso 1990-03-01 | Años anteriores a 1992 | — | `unsupported` (`pre-1992-service`) |
| CES-15 | Ingreso 2003-05-01, liquidaciones anuales desconocidas | Ley 187-07 | — | `unsupported` (`law-187-07`) |
| CES-16 | 2003-05-01 → 2026-01-31 (22 años y 9 meses), declaración de que no hubo liquidaciones anuales | 22 × 23 + 13 | 519 | `ok` 653378.09 |
| CES-17 | Despido, dimisión, obra, doméstico | Fuera de L03 v1 | — | `unsupported` |

Con sueldo variable, CES-13 (borrador) pasa a `unsupported` (`variable-pay`).

## Elegibilidad L03 y exclusiones (LAB-DES-ELEG)

| ID | Hecho declarado | Esperado |
|---|---|---|
| L03-X01 | Trabajadora en gestación o dentro de 3 meses tras el parto (art. 232) | `unsupported` (`desahucio-without-effect`), sin importes |
| L03-X02 | Fuero sindical (art. 392) | Igual que L03-X01 |
| L03-X03 | Trabajador de vacaciones o con contrato suspendido (art. 75) | Igual que L03-X01 |
| L03-X04 | Respuesta «no sé» a cualquier protección | `unsupported` (`eligibility-unknown`) |
| L03-X05 | Ingreso antes de 2005 con liquidaciones de la Ley 187-07 «no sé» | `unsupported` (`law-187-07`) |
| L03-X06 | Cesantía ya pagada | Componente `already-paid`; los demás se calculan |
| L03-X07 | Terminación en 2025 o 2027 | `unsupported` (`coverage`) |

## Mezcla L03 por componente

| ID | Hechos | Esperado |
|---|---|---|
| MIX-01 | 2024-02-01 → 2026-10-31 (2 años y 9 meses), M = 30000.00, desahucio del empleador sin preaviso, período adquirido el 2026-02-01 no disfrutado, regalía 2026 pendiente | Preaviso 28 d = 35249.69. Cesantía 42 + 13 = 55 d = 69240.45. Vacaciones 14 d = 17624.84. Proporción posterior `not-calculated`. Regalía 300000 ÷ 12 = 25000.00, con pago a más tardar el 2026-12-20. **Subtotal de componentes calculados 147114.98** |
| MIX-02 | MIX-01 con regalía ya pagada | Regalía `already-paid`. Subtotal 122114.98 |

## Horas extra (LAB-HEX-*)

Jornada contractual de 8 h de lunes a viernes y 4 h el sábado (44 h). Exceso diario frente a la jornada programada. El tramo del 35 % aplica hasta la hora acumulada 68 de la semana; después aplica el del 100 %. El total es la suma de los tramos cuantizados.

| ID | Semana (programado / trabajado) | Horas 35 % / 100 % | 35 % | 100 % | Total |
|---|---|---|---:|---:|---:|
| HEXD-01 | Lunes 8/9, sábado 4/3, resto 8/8 (44 h en total) | 1 / 0 | 212.44 | 0.00 | 212.44 |
| HEXD-02 | Lunes a viernes 8/10, sábado 4/4 (54 h) | 10 / 0 | 2124.42 | 0.00 | 2124.42 |
| HEXD-03 | Lunes a viernes 8/12, sábado 4/9 (69 h) | 24 / 1 | 5098.62 | 314.73 | 5413.35 |
| HEXD-04 | Lunes a viernes 8/13, sábado 4/4 (69 h; la hora 69 es ordinaria del sábado) | **Condicional** (C-L04-02): 25 / 0 = 5311.06, o 25 / 0 + hora 69 al 100 % = 5625.79 (lectura del art. 203.2 según R1) | — | — | sin oráculo |
| HEXD-05 | Total semanal de 44 h sin detalle diario | — | — | — | `invalid` (`daily-detail-required`): el total semanal no basta |
| HEXD-06 | Lunes 8/6, martes 8/10 (44 h) | 2 / 0, sin compensación | 424.88 | 0.00 | 424.88 |
| HEXD-07 | Lunes a viernes 8/8, sábado 4/4, domingo no programado 0/6 | **Condicional** (C-L04-01): domingo puede ser descanso o caer en otra semana | 1274.65 | 0.00 | sin oráculo |
| HEXD-08 | Lunes a viernes 8/14, sábado 4/14 (84 h; cruza la hora 68 a mitad de semana) | 28 / 12 | 5948.38 | 3776.75 | 9725.13 |
| HEXP-01 | Preclasificadas: 24 h al 35 % y 2 h al 100 % | 24 / 2 | 5098.62 | 629.46 | 5728.08 (D-04: corrige 5728.07) |
| HEXP-02 | Preclasificadas: 0.01 h al 35 % | 0.01 / 0 | 2.12 | 0.00 | 2.12 |
| HEX-07 | Director o representante (art. 150) | — | — | — | `unsupported` (`art-150`) |
| HEX-08 | Contrato de 40 h o jornada distinta de 8/44 | — | — | — | `unsupported` (`schedule`) |
| HEX-09 | Cualquier caso válido | — | — | — | `quarterlyLimit: "not-assessed"` |

HEXD-01 (212.44) es el caso de regresión preservado. HEXD-04, HEXD-07 y cualquier semana que cruce el cierre del sábado a mediodía (art. 147) no son oráculos hasta resolver C-L04-01/02.

## Jornada nocturna (LAB-NOC-15)

| ID | Hechos | Esperado |
|---|---|---|
| NOC-01 | Turno ordinario de 8 h de 22:00 a 06:00, sin horas extra | Prima 8 × h × 0.15 = 188.84, separada del salario |
| NOC-02 | Turno de 18:00 a 02:00 (jornada mixta o reputada nocturna) | `unsupported` (`mixed-shift`) |
| NOC-03 | Horas extra nocturnas | `unsupported` (F-12) |
| DES-01 | Trabajo en descanso semanal o en un feriado | `unsupported` (F-13); la tasa es 200 % bruto |

## Participación en los beneficios (LAB-BON-*)

| ID | Insumos (ejercicio 2026) | Derivación | Esperado (tope) |
|---|---|---|---:|
| BON-01 | 8 meses, 8 × 30000.00, menos de 1 año | 240000 ÷ 12 ÷ 23.83 × 45 (38.a) | 37767.52 |
| BON-02 | 6 meses, 6 × 30000.00 | 38.a | 28325.64 |
| BON-03 | 2 años y 11 meses al cierre | 30000 ÷ 23.83 × 45 (38.b) | 56651.28 |
| BON-04 | 3 años exactos al cierre (ingreso 2024-01-01) | × 60 (38.c) | 75535.04 |
| BON-05 | BON-03, fondo 100000.00 y Σ topes 250000.00 | 38.e | 22660.51 |
| BON-06 | Zona franca | Art. 226 | `unsupported` |
| BON-07 | Contrato por obra | Art. 223 | `unsupported` |
| BON-08 | 1 año exacto al cierre (ingreso 2026-01-01, cierre 2026-12-31) | 38.b | 56651.28 |
| BON-09 | Salida el 2026-08-31 con 3 años o más, 8 × 30000.00 en el ejercicio | 240000 ÷ 12 ÷ 23.83 × 60 (38.d) | 50356.69 |
| BON-10 | BON-03 con fondo declarado de 0.00 | 38.e | Estimado 0.00, tope 56651.28 |
| BON-11 | BON-03 sin fondo declarado | — | Solo el tope, estimado N/D |
| BON-12 | Σ topes declarada 50000.00 < tope individual | — | `invalid` (`aggregate-below-individual`) |
| BON-13 | Retención INFOTEP sobre la estimación de BON-05 | 22660.51 × 0.5 % | 113.30. Neto: siempre N/D (pago en 2027, C-L04-04) |
| BON-14 | Servicio sin solapamiento con el ejercicio 2026 | — | `invalid` (`no-fiscal-year-overlap`), condicional C-L04-04 |

## Costo empresarial (EMP-*)

AFP 7.10 % y SFS 7.09 % con topes. INFOTEP 1 % sin tope. **Tasa SRL total notificada declarada por el usuario.** Los porcentajes SRL de las filas son ejemplos sintéticos, no tasas oficiales. Topes de enero de 2026: AFP 433496.00, SFS 216748.00 y SRL 86699.20. Desde febrero: 464460.00, 232230.00 y 92892.00. Provisión de regalía = M ÷ 12 en una línea separada, sin provisión de vacaciones.

| ID | Mes | Salario | SRL notificada | AFP | SFS | SRL | INFOTEP | Aportes | Costo total |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| EMP-01 | 2026-02 | 50000.00 | 1.10 % | 3550.00 | 3545.00 | 550.00 | 500.00 | 8145.00 | 58145.00 |
| EMP-02 | 2026-02 | 500000.00 | 1.10 % | 32976.66 | 16465.11 | 1021.81 | 5000.00 | 55463.58 | 555463.58 |
| EMP-03 | 2026-01 | 120000.00 | 1.10 % | 8520.00 | 8508.00 | 953.69 | 1200.00 | 19181.69 | 139181.69 |
| EMP-04 | 2026-02 | 120000.00 | 1.30 % | 8520.00 | 8508.00 | 1207.60 | 1200.00 | 19435.60 | 139435.60 |
| EMP-05a | 2026-02 | 92891.99 | 1.10 % | 6595.33 | 6586.04 | 1021.81 | 928.92 | 15132.10 | 108024.09 |
| EMP-05b | 2026-02 | 92892.00 | 1.10 % | 6595.33 | 6586.04 | 1021.81 | 928.92 | 15132.10 | 108024.10 |
| EMP-05c | 2026-02 | 92892.01 | 1.10 % | 6595.33 | 6586.04 | 1021.81 | 928.92 | 15132.10 | 108024.11 |
| EMP-06 | 2026-01 | 500000.00 | 1.20 % | 30778.22 | 15367.43 | 1040.39 | 5000.00 | 52186.04 | 552186.04 |
| EMP-07 | 2026-02 | 50000.00 | Sin declarar | 3550.00 | 3545.00 | N/D | 500.00 | N/D | **N/D**: corrige el `invalid` por rango de la tasa variable del borrador |
| EMP-07B | 2026-02 | 50000.00 | 0.50 %, 0 % o > 1.6 % | — | — | — | — | — | **Condicional** (C-L05-02): `invalid` (`srl-rate-range`); el límite inferior debe reflejar la cuota fija de 1 % del art. 199 |
| EMP-08 | 2027-01 | 50000.00 | — | — | — | — | — | — | `unsupported` (`coverage`) |
| EMP-09 | 2026-02 | 50000.00 | 1.10 % | — | — | — | — | Provisión de regalía 4166.67 en una línea separada, sin provisión de vacaciones | — |
| EMP-11 | Año 2026 | 50000.00 | — | — | — | — | — | Provisión acumulada por diferencias: Q(k·M/12) − Q((k−1)·M/12) = 4166.67, 4166.66, 4166.67… Σ = 50000.00 (12 × 4166.67 daría 50000.04) | Condicional C-L05-03 |
| EMP-10 | 2026-02 | Entidad sin fines de lucro | — | — | — | — | — | — | `unsupported` (`infotep-exempt`) |

**Lado del empleado, solo para el desglose.** Fixtures aprobados de nómina ORD-02 con 50000.00: AFP 1435.00, SFS 1520.00, ISR 1854.00 y neto 45191.00. La retención INFOTEP del 0.5 % solo afecta la bonificación (BON-13).

## Integración anual (F04 / S01 / N04)

| ID | Caso | Esperado |
|---|---|---|
| INT-01 | `projectAnnualWithChristmas`: 12 filas `forecast` de 50000.00, `actualCutoff = null`, empleo desde antes de 2026 | `complete`: neto ordinario 542292.00 (PROY); regalía 50000.00 (`actual+forecast`); total con regalía 592292.00. La base ISR mensual no cambia |
| INT-01B | 12 filas `actual` de 50000.00, corte 2026-12-31, sin pronóstico | `complete`: regalía 50000.00 (`actual`); total 592292.00 |
| INT-02 | INT-01 con 500000.00 | `complete`: neto ordinario 4454516.12; regalía 500000.00; total 4954516.12 |
| INT-03 | Horizonte móvil desde 2026-07 | `unsupported` (`horizon-not-calendar-2026`) |
| INT-04 | S01-BASE: A y B llaman al adaptador cada uno con su propio escenario (50000.00 y 500000.00) | A: regalía 50000.00, disponible con regalía 580292.00. B: regalía 500000.00, disponible con regalía 4876516.12 |
| INT-04B | Llamada de B con un campo extra `christmas` (resultado calculado con los salarios de A) | `invalid` (`unexpected-field`). La regalía ajena no es representable |
| INT-04C | Ene–jun 50000.00 y jul–dic 60000.00 | `unsupported` (`non-uniform-earnings`) |
| INT-04D | Filas con `ordinaryCommissions` > 0 | `unsupported` (`commissions-not-in-projection`) |
| INT-04E | Ingreso 2026-03-01 o salida en 2026 | `unsupported` (`employment-not-full-year`) |
| INT-09 | Escenario de REG-15 (sueldo 30000.00) con historial de pago `unknown` | `calculateChristmasSalary`: accrued 20000.00, annual 30000.00, payable `unknown` N/D. Adaptador: regalía 30000.00 (el historial de pago no es entrada) |
| INT-10 | Escenario de REG-15C (ene–ago reales, sin pronóstico) en el adaptador | `partial` (`annual-earnings-incomplete`): regalía devengada 20000.00, anual N/D, neto ordinario `null` |
| INT-05 | Importe declarado 1274.65 (vínculo con HEXD-07 condicional) transferido de forma explícita a `paid-overtime` de febrero de 2026 con sueldo 50000.00 | Coincide con N04 directo: bruto 51274.65, AFP 1435.00, SFS 1520.00, base ISR mensual 48319.65, ISR 2045.20, **neto 46274.45** |
| INT-06 | Transferencia con `paid-overtime` ya presente en el mes | Requiere la elección explícita de reemplazar; nunca suma |
| INT-07 | Prima nocturna NOC-01 | No se transfiere a N04 (clasificación de nómina no verificada) |
| INT-08 | Vacaciones disfrutadas en un año proyectado | Sin línea adicional |

## Fechas (LAB-FECHA)

| ID | Hechos | Esperado |
|---|---|---|
| DATE-01 | Ingreso 2026-03-31, último día 2026-06-29. Aniversario de 3 meses ajustado 2026-06-30 y desbordado 2026-07-01. Ventana [2026-06-29, 2026-06-30] | L03 (preaviso y cesantía): `unsupported` (`date-convention-edge`) |
| DATE-02 | Ingreso 2024-02-29, último día 2026-02-27 o 2026-02-28. Aniversario de 2 años ajustado 2026-02-28 y desbordado 2026-03-01. Ventana [2026-02-27, 2026-02-28] | L03 (cesantía 34 o 42 días): `unsupported` (`date-convention-edge`) |
| DATE-03 | Ingreso 2025-11-30. Aniversario de 3 meses ajustado 2026-02-28 y desbordado 2026-03-02. Ventana [2026-02-27, 2026-03-01] | L03. 2026-02-26: `ok`, preaviso y cesantía 0.00. 2026-02-27 a 2026-03-01: `unsupported` (`date-convention-edge`). 2026-03-02: `ok`, preaviso 8812.42 y cesantía 7553.50 |
| DATE-04 | Ingreso 2026-01-15, último día 2026-04-14 | L03, sin ajuste: preaviso 7 d `ok` 8812.42, cesantía 6 d `ok` 7553.50 |
| DATE-05 | `endDate < startDate`, fecha imposible o zona horaria | `invalid`; fechas civiles, sin desplazamiento UTC |
| DATE-06 | Borde ajustado con fecha fuera de 2026 | Precedencia `invalid` > `coverage` > `date-convention-edge` > demás: `unsupported` (`coverage`) |
| DATE-07 | VAC-20 (L02): ingreso 2026-01-31, umbral estricto de 5 meses | Ventana [2026-06-29, 2026-06-30]: `date-convention-edge`; 2026-06-28: 0.00; 2026-07-01: 7553.50 |

**Ventana de ambigüedad (LAB-FECHA, D-03).** Para cada umbral de N meses o años relevante para la herramienta: si el día de ingreso no existe en el mes destino, se calculan el aniversario ajustado (último día del mes) y el desbordado (días sobrantes en el mes siguiente). Un último día o fecha de referencia dentro de `[ajustado − 1 día, desbordado − 1 día]` devuelve `date-convention-edge`, con la precedencia indicada.

## Doble conteo (pruebas obligatorias de L06)

- La regalía nunca entra en la base ISR mensual ni en el neto ordinario (INT-01).
- Las vacaciones disfrutadas nunca se suman al salario (VAC-15 e INT-08), y el costo empresarial no provisiona vacaciones (EMP-09).
- Las horas extra solo se transfieren a N04 por acción explícita, con reemplazo y no con suma (INT-05 e INT-06). Nunca entran en la regalía (REG-04).
- Un componente ya pagado no se paga de nuevo (REG-09, REG-09B, PRE-10, L03-X06 y MIX-02). Un historial desconocido nunca se trata como cero (REG-09C, VAC-17, VAC-21C) y un mes ausente nunca equivale a cero (REG-18).
- Lo real y lo proyectado no se solapan (REG-16), la regalía y la nómina anual salen del mismo escenario (INT-04B) y la proyección usa el derecho anual, no el saldo pendiente (INT-09).
- Las vacaciones durante el empleo sustituyen el salario y no se suman (VAC-23).
- La bonificación no entra en la proyección anual.
