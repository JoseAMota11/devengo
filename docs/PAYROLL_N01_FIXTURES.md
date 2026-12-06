# N01 — Casos de referencia para nómina

Propuesta de pruebas con datos sintéticos, asociada al [registro normativo N01](PAYROLL_N01_EVIDENCE.md). Resultados en DOP. Los ejemplos se derivaron mediante sustitución en las fuentes y se comprobaron con la biblioteca estándar `decimal` de Python, sin importar código de Devengo. Se comparan con tolerancia de **0.00 DOP** en importes finales y bases a centavos, coincidencia exacta de regla, tramo, vigencia y estado, y valores decimales exactos en la columna anual sin cuantizar. La convención propuesta `Q` es mitad hacia arriba al centavo, por aporte y al terminar el ISR mensual. Un futuro contraste externo puede registrar diferencias observadas de centavos con su causa. Este registro no otorga una tolerancia general para discrepancias con SUIR o DGII.

## Nómina ordinaria y selección por fecha

Todas las filas positivas declaran mes completo, un empleador, Régimen Contributivo ordinario y base cotizable igual al salario antes de topes. Usan AFP-TASA, SFS-TASA, ISR-BASE, ISR-MES, ISR-26 y el juego de topes de su mes. Sin partidas adicionales. El cero es una prueba aritmética.

| ID | Fecha civil | Bruto | AFP | SFS | Base ISR mensual | ISR mensual | Neto |
|---|---|---:|---:|---:|---:|---:|---:|
| ORD-00 | 2026-02-01 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| ORD-01 | 2026-02-01 | 30000.00 | 861.00 | 912.00 | 28227.00 | 0.00 | 28227.00 |
| ORD-02 | 2026-02-01 | 50000.00 | 1435.00 | 1520.00 | 47045.00 | 1854.00 | 45191.00 |
| ORD-03 | 2026-02-01 | 75000.00 | 2152.50 | 2280.00 | 70567.50 | 6309.35 | 64258.15 |
| ORD-04 | 2026-01-31 | 500000.00 | 12441.34 | 6589.14 | 480969.52 | 108825.32 | 372144.20 |
| ORD-05 | 2026-02-01 | 500000.00 | 13330.00 | 7059.79 | 479610.21 | 108485.49 | 371124.72 |
| ORD-06 | 2026-12-31 | 500000.00 | 13330.00 | 7059.79 | 479610.21 | 108485.49 | 371124.72 |

- **ORD-02.** RD$50,000 × 0.0287 = RD$1,435 y × 0.0304 = RD$1,520. La base anualizada es RD$564,540. La retención es Q((564540.00 − 416220.01) × 0.15 / 12) = RD$1,854. El neto es RD$45,191.
- **ORD-03.** La base anualizada es RD$846,810. Aplicar Q((31216.00 + (846810.00 − 624329.01) × 0.20) / 12) = RD$6,309.35.
- **ORD-04/05.** En enero, Q(433496.00 × 0.0287) = 12441.34 y Q(216748.00 × 0.0304) = 6589.14. Desde febrero, Q(464460.00 × 0.0287) = 13330.00 y Q(232230.00 × 0.0304) = 7059.79. En ambos meses usar el fijo 79776.00 con ancla 867123.01 y tasa 25% sobre el excedente anualizado.
- **ORD-06.** Comprueba que diciembre aún selecciona ISR-26. Su contraparte del 1 de enero de 2027 aparece en la tabla de entradas sin cobertura.

## Topes por seguro

Cada fila representa tres entradas en orden: tope − 0.01, exactamente el tope y tope + 0.01. Para el seguro nombrado comprobar base seleccionada `[tope − 0.01, tope, tope]` y los montos indicados. Para el otro seguro comprobar base y aporte por separado. Los días se fijan en el último día de enero o el primero de febrero para detectar un error de vigencia.

| ID | Fecha | Seguro | Tope | Aporte del seguro | Base seleccionada del otro seguro | Aporte del otro seguro |
|---|---|---|---:|---|---|---|
| TOPE-01 | 2026-01-31 | SFS | 216748.00 | 6589.14 / 6589.14 / 6589.14 | 216747.99 / 216748.00 / 216748.01 | 6220.67 / 6220.67 / 6220.67 |
| TOPE-02 | 2026-01-31 | AFP | 433496.00 | 12441.33 / 12441.34 / 12441.34 | 216748.00 en las tres | 6589.14 en las tres |
| TOPE-03 | 2026-02-01 | SFS | 232230.00 | 7059.79 / 7059.79 / 7059.79 | 232229.99 / 232230.00 / 232230.01 | 6665.00 en las tres |
| TOPE-04 | 2026-02-01 | AFP | 464460.00 | 13330.00 / 13330.00 / 13330.00 | 232230.00 en las tres | 7059.79 en las tres |

En TOPE-02, el producto exacto de la base AFP inferior por 0.0287 es 12441.334913 y el del tope es 12441.3352. Diferenciar bases incluso cuando las tres cuotas coinciden al centavo.

## Umbrales de ISR

Pruebas directas de la escala aislada. L es el último centavo del tramo saliente. Cada celda de resultados sigue el orden L − 0.01, L y L + 0.01. Los dos primeros importes pertenecen al tramo saliente y el tercero al entrante. Comprobar el tramo aunque el importe cuantizado sea igual. La columna anual aplica el fijo, ancla y tasa publicados sin redondear. La columna mensual divide por 12 y cuantiza al centavo. Estas bases anuales sintéticas pueden quedar entre valores alcanzables a partir de un mes expresado en centavos. Las filas 2027 comprueban **solo la escala legal**, con fecha de referencia 2027-01-01, aunque la nómina combinada de 2027 siga fuera de cobertura.

| ID | Regla | L en DOP/año | ISR anual sin cuantizar | ISR mensual propuesto |
|---|---|---:|---|---|
| TR-26-1 | ISR-26 | 416220.00 | 0 / 0 / 0 | 0.00 / 0.00 / 0.00 |
| TR-26-2 | ISR-26 | 624329.00 | 31216.3470 / 31216.3485 / 31216.0000 | 2601.36 / 2601.36 / 2601.33 |
| TR-26-3 | ISR-26 | 867123.00 | 79774.7960 / 79774.7980 / 79776.0000 | 6647.90 / 6647.90 / 6648.00 |
| TR-27-1 | ISR-27 | 480000.00 | 0 / 0 / 0 | 0.00 / 0.00 / 0.00 |
| TR-27-2 | ISR-27 | 685000.00 | 30749.9970 / 30749.9985 / 30750.0000 | 2562.50 / 2562.50 / 2562.50 |
| TR-27-3 | ISR-27 | 910000.00 | 75749.9960 / 75749.9980 / 75750.0000 | 6312.50 / 6312.50 / 6312.50 |
| TR-27-4 | ISR-27 | 4800000.00 | 1048249.9950 / 1048249.9975 / 1048250.0000 | 87354.17 / 87354.17 / 87354.17 |

En TR-26-2, el límite exacto da (624329.00 − 416220.01) × 0.15 = 31216.3485. Un centavo más aplica directamente el fijo 31216.00. En TR-27-4, un centavo después de entrar al tramo superior, A = 4800000.02 produce 1048250.0027, lo que comprueba la tasa 27% aun si el redondeo mensual no revela el cambio. Aplicar la misma comprobación a cada inicio de tramo si se prueba la selección por ancla.

| ID | Bruto mensual el 2026-02-01 | Base mensual | Base anualizada | ISR | Neto |
|---|---:|---:|---:|---:|---:|
| SAL-TR-2a | 55295.37 | 52027.41 | 624328.92 | 2601.36 | 49426.05 |
| SAL-TR-2b | 55295.38 | 52027.42 | 624329.04 | 2601.33 | 49426.09 |
| SAL-TR-3a | 76799.07 | 72260.25 | 867123.00 | 6647.90 | 65612.35 |
| SAL-TR-3b | 76799.08 | 72260.26 | 867123.12 | 6648.00 | 65612.26 |

Prueba aislada del umbral mensual exento: bases mensuales 34684.99, 34685.00 y 34685.01 anualizan a 416219.88, 416220.00 y 416220.12. El primer y segundo caso son exentos. El tercero entra al 15% con valor anual exacto 0.0165 y cuota mensual cuantizada 0.00.

## Proyección, frecuencia y entradas sin cobertura

| ID | Entrada | Resultado de referencia |
|---|---|---|
| PROY-01 | Año calendario 2026, bruto fijo 500000.00 por mes | 12 meses. Bruto 6000000.00, AFP 159071.34, SFS 84246.83, ISR 1302165.71, neto 4454516.12 |
| FREC-01 | Neto de ORD-05 para equivalente quincenal y neto total de PROY-01 para promedio semanal | 185562.36 por quincena y 85663.77 por semana promedio anual. Conservar el bruto/neto mensual y anual canónicos |
| FREC-02 | Neto de ORD-05 como ritmo mensual constante | Q(371124.72 × 12 / 52) = 85644.17 por semana equivalente de ese mes, distinto de FREC-01 |
| NO-01 | Nómina del 2025-12-31, bruto 500000.00 | `unsupported`, fecha anterior a cobertura |
| NO-02 | Nómina del 2027-01-01, bruto 500000.00, mismo contexto que ORD-06 | `unsupported`, paquete combinado de 2027 pendiente |
| NO-03 | Nómina del 2028-01-01, bruto 500000.00 | `unsupported`, ejercicio sin reglas verificadas |
| NO-04 | Horizonte diciembre 2026 a noviembre 2027, bruto fijo 500000.00 | Parcial. Un mes cubierto con neto 371124.72, once meses sin cobertura y sin total anual |
| NO-05 | Fecha 2026-02-29, o bruto vacío, negativo o con fracción de centavo | Entrada inválida. El cero explícito de ORD-00 se trata por separado |
| NO-06 | 2026-02-01, bruto 15000.00 inferior al mínimo aplicable declarado, sin base confirmada | `unsupported` por TSS-PISO. Nunca imputar el SMN de topes como mínimo sectorial |
| NO-07 | 2026-02-01, 50000.00 con segundo empleador, per cápita, descuento desconocido, beneficio en especie o cheque semanal real | `unsupported` por el contexto indicado, sin omitir la partida o el segundo empleador para producir un neto |

PROY-01 se obtiene sumando ORD-04 una vez y ORD-05 once veces, columna por columna. La proyección reconcilia 6000000.00 − 159071.34 − 84246.83 − 1302165.71 = 4454516.12. FREC-01 usa 4454516.12 / 52 con cuantización sólo de presentación. Un importe mensual de 45191.01 permite añadir una comprobación de residuo: su promedio quincenal redondeado es 22595.51, y el total canónico permanece en 45191.01.

## Partidas identificadas para revisión de alcance en N04

Usar por separado con salario ordinario RD$50,000.00 el 2026-02-01. Aplican ISR-ADIC, ISR-VOL y las fuentes S04, S05, S07, S09, S11 y S15 según la partida. Se comprueba la estimación de un mes. Los importes adicionales son entradas sintéticas ya liquidadas.

| ID | Partida | Bruto | AFP | SFS | Base ISR mensual | ISR | Descuento del líquido | Neto |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| AD-01 | Comisión salarial monetaria 10000.00 | 60000.00 | 1722.00 | 1824.00 | 56454.00 | 3486.65 | 0.00 | 52967.35 |
| AD-02 | Remuneración de horas extra 10000.00 | 60000.00 | 1435.00 | 1520.00 | 57045.00 | 3604.85 | 0.00 | 53440.15 |
| AD-03 | Cuota sindical autorizada por escrito 1500.00 | 50000.00 | 1435.00 | 1520.00 | 47045.00 | 1854.00 | 1500.00 | 43691.00 |

La comisión entra en ambas bases. Las horas extra aumentan el efectivo gravado y dejan la base previa a topes en RD$50,000. Ambas bases fiscales anualizadas pasan al tramo con fijo 31216.00. La cuota sindical conserva los valores de ORD-02 hasta la deducción final. Dependientes adicionales y vacaciones de ley tienen evidencia de clasificación pero quedan excluidos de los casos de importe hasta verificar sus detalles operativos.

## Inverso de sueldo fijo

Casos del 2026-02-01, con las reglas ordinarias. El objetivo es el bruto de menor valor a precisión de centavos cuyo neto alcanza o supera el objetivo dentro del dominio admisible. No se supone monotonicidad del bruto al neto.

| ID | Objetivo neto | Bruto mínimo esperado | Verificación |
|---|---:|---:|---|
| INV-00 | 0.00 | 0.00 | Caso aritmético sin cuota ni cálculo de mínimo laboral |
| INV-01 | 28227.00 | 30000.00 | El previo 29999.99 da 28226.99 en un contexto sintético que admite ambos brutos |
| INV-02 | 45191.00 | 50000.00 | El previo 49999.99 da 45190.99 |
| INV-03 | 49426.08 | 55295.38 | El previo da 49426.05, el mínimo alcanza 49426.09. Caso de salto que sobrepasa el objetivo |
| INV-04 | 65612.35 | 76799.07 | El previo 76799.06 da 65612.34. El posterior 76799.08 baja a 65612.26. Un segundo bruto 76799.22 también alcanza el objetivo |
| INV-05 | −0.01 | — | Objetivo inválido |
| INV-06 | 45191.01 con tope técnico de prueba 50000.00 | — | Sin solución en ese rango. El tope de prueba sirve para aislar el caso |
| INV-07 | 45191.00 para 2027-01-01 | — | `unsupported` por vigencia antes de buscar |

Derivación de la minimalidad para los casos positivos. Antes de ambos topes la base sin cuantizar es `0.9409 × bruto`. Cada uno de los dos aportes introduce un error máximo de RD$0.005 al cuantizar. Para descartar todos los brutos hasta un valor dado, usar como cota de base `0.9409 × bruto + 0.01`. Dentro de un tramo, el neto sin redondear en función de B es afín con pendiente `1 − tasa` y el redondeo mensual de ISR puede añadir como máximo RD$0.005 al neto. Para INV-01, la cota para brutos hasta 29999.98 es inferior al objetivo y el centavo restante se evalúa explícitamente. En INV-02, la cota para brutos hasta 49999.98 en el tramo de 15% es 45190.99762970, inferior al objetivo. El tramo exento tiene un máximo de 34685.00.

Para INV-03, todo bruto hasta 55295.36 tiene B ≤ 52027.41 con la misma cota y la granularidad de B. El neto máximo del tramo saliente allí es 49426.05, ya que con B ascendente por centavos el impuesto cuantizado de un mismo tramo sube a lo sumo un centavo por paso. El siguiente bruto se comprueba en SAL-TR-2a. Para INV-04, todo bruto hasta 76799.05 tiene B ≤ 72260.23, con neto máximo 65612.33 en el tramo de 20%. El máximo antes de ese tramo es menor que el objetivo. Evaluar explícitamente 76799.06 y 76799.07. La caída posterior obliga a revisar el candidato global antes de aceptar cualquier búsqueda local. Para INV-06, INV-02 e importe directo en el tope demuestran que el máximo del dominio de prueba es 45191.00. Comparar el criterio de alcance al centavo exacto, sin tolerancia sobre el bruto mínimo.

## Regresión requerida por el propietario para N02

Fecha 2026-02-01, mismo contexto ordinario con mínimo sectorial sintético confirmado de RD$25,000.00.

| ID | Bruto | AFP | SFS | ISR | Neto |
|---|---:|---:|---:|---:|---:|
| RED-01A | 30011.67 | 861.33 | 912.35 | 0.00 | 28237.99 |
| RED-01B | 30011.68 | 861.34 | 912.36 | 0.00 | 28237.98 |

Los productos exactos de AFP son 861.334929 y 861.335216. Los de SFS son 912.354768 y 912.355072. Los dos aportes suben un centavo a la vez. La base mensual y el neto caen un centavo mientras continúan en el tramo exento. **RED-INV-01** exige bruto mínimo 30011.67 para el objetivo 28237.99. Para todos los brutos hasta 30011.66, la cota de B antes de la retención es `30011.66 × 0.9409 + 0.01`, que es inferior a 28237.99. Eso descarta los brutos previos independientemente del caso B.

**MAX-01** usa bruto 100000000.00 con las cuotas máximas de febrero. La base es 99979610.21, el ISR mensual es 24983485.49 y el neto 74996124.72. **INV-MAX** usa ese neto como objetivo y espera el bruto máximo. El objetivo 74996124.73 es inalcanzable. Se aplica el límite técnico real de N02 en lugar del tope aislado de ejemplo de INV-06.

## Referencias independientes de N04

Resultados al centavo, sin tolerancia. Las expectativas de prueba se fijan a partir de los casos del propietario, las referencias N01 y las operaciones indicadas.

| Caso | Derivación | Resultado esperado |
|---|---|---|
| PROY-01 | Sueldo RD$500,000.00. Enero aporta AFP/SFS/ISR de RD$12,441.34 / RD$6,589.14 / RD$108,825.32 y neto RD$372,144.20. Cada mes de febrero a diciembre aporta RD$13,330.00 / RD$7,059.79 / RD$108,485.49 y neto RD$371,124.72. Sumar enero y once veces febrero por columna. | Bruto RD$6,000,000.00, AFP RD$159,071.34, SFS RD$84,246.83, ISR RD$1,302,165.71, deducciones RD$1,545,483.88 y neto RD$4,454,516.12. Promedio semanal RD$85,663.77 frente a RD$85,644.17 a ritmo de febrero. |
| PROY-02 | Sueldo RD$50,000.00 por mes. Los aportes quedan por debajo de ambos topes en los doce meses. AFP/SFS/ISR mensuales de RD$1,435.00 / RD$1,520.00 / RD$1,854.00 y neto RD$45,191.00. | Bruto RD$600,000.00, AFP RD$17,220.00, SFS RD$18,240.00, ISR RD$22,248.00, deducciones RD$57,708.00 y neto RD$542,292.00. Promedio semanal RD$10,428.69. |
| PROY-PARCIAL | Desde diciembre de 2026 hasta noviembre de 2027 con sueldo de RD$500,000.00. Solo diciembre reúne reglas verificadas. | 1 de 12 meses cubiertos, subtotal neto RD$371,124.72 y once meses marcados individualmente. Total de 12 meses y promedio semanal ausentes. |
| PROY-FUERA / CERO / MÁXIMO | Enero a diciembre de 2027. Cero explícito de enero a diciembre de 2026. Bruto mensual máximo de RD$100,000,000.00 en 2026. | Doce meses sin cobertura en 2027. Cero sintético y deducciones cero durante los doce meses de 2026. Bruto acumulado máximo de RD$1,200,000,000.00 y reconciliación exacta. |
| AD-01 / AD-02 / AD-03 | Referencias N01 con sueldo de RD$50,000.00, base cotizable de RD$60,000.00 para la comisión y RD$50,000.00 para horas extra y cuota. | AFP/SFS/ISR/neto en RD$. AD-01: 1,722.00 / 1,824.00 / 3,486.65 / 52,967.35. AD-02: 1,435.00 / 1,520.00 / 3,604.85 / 53,440.15. AD-03: 1,435.00 / 1,520.00 / 1,854.00 / 43,691.00. |
| AD-COMBINADO | RD$50,000.00 de sueldo, RD$10,000.00 de comisión, RD$10,000.00 de horas extra y RD$1,500.00 de cuota. Base cotizable de RD$60,000.00. Base mensual de ISR de RD$70,000.00 − RD$1,722.00 − RD$1,824.00 = RD$66,454.00. | ISR RD$5,486.65, deducciones obligatorias RD$9,032.65, descuentos del líquido RD$1,500.00 y neto RD$59,467.35. |
| AD-TOPES | En febrero, sueldo RD$450,000.00, comisión RD$30,000.00 y horas extra RD$20,000.00. Base cotizable RD$480,000.00, limitada a RD$464,460.00 (AFP) y RD$232,230.00 (SFS). | AFP RD$13,330.00, SFS RD$7,059.79 y neto RD$371,124.72. |
| AD-ISR | Sueldo RD$50,000.00 con horas extra de RD$4,982.41 o RD$4,982.42. Restar los aportes de RD$2,955.00 y anualizar para elegir el tramo. | Bases mensuales RD$52,027.41 y RD$52,027.42. ISR RD$2,601.36 y RD$2,601.33. Neto RD$49,426.05 y RD$49,426.09. |
| AD-LÍQUIDO | Sueldo RD$50,000.00 y líquido antes de la cuota RD$45,191.00. Aplicar cuotas autorizadas de RD$45,191.00 y RD$45,191.01 en escenarios separados. | Neto RD$0.00 para la primera cuota. Entrada inválida para la segunda. |
