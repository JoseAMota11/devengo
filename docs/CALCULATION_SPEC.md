# Especificación fiscal y laboral — contrato previo a implementación

**Estado:** borrador de ingeniería; no es tabla legal certificada. Las referencias iniciales se localizaron el 05-12-2026. Los agentes deberán abrir fuentes oficiales, verificar contenido completo y crear un registro de evidencia antes de habilitar cálculos. No copiar valores del prototipo conversacional ni constantes de terceros. Sin una regla verificada, devolver `unsupported`.

La investigación N01 del 2026-12-05 está en el [registro de evidencia de nómina](PAYROLL_N01_EVIDENCE.md) y los [casos de referencia independientes](PAYROLL_N01_FIXTURES.md). Consultar allí las dos vigencias TSS de 2026, la escala ISR de 2027, las discrepancias y la cobertura propuesta. El propietario cerró N01 y N02 con `PASS CON OBSERVACIONES` y autorizó integrar la estimación de sueldo fijo mensual de 2026. La revisión fiscal independiente final sigue pendiente para G02.

## Fuentes prioritarias
| ID semilla | Fuente | Uso |
|---|---|---|
| DGII-ISR-26 | https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca687-cul-es-la-escala-salarial-correspondiente-al-ao-2026-del-impuesto-sobre-la-renta-isr/696a664277932619036537b8 | Escala 2026 y transición 2027 |
| DGII-RET | https://ayuda.dgii.gov.do/conversations/retenciones-y-retribuciones-complementarias/ca4598-a-partir-de-qu-monto-los-empleadores-deben-efectuar-retencin-del-impuesto-sobre-la-renta-a-los-salarios-que-devengan-sus-empleados/610c4ce43afb293080e72dd6 | Ingresos sujetos a retención |
| DGII-LEY | https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf | Ley 30-26, confirmar artículos y vigencia |
| TSS-TOPES | https://tss.gob.do/tss-informa-nuevos-topes-de-cotizacion-del-regimen-contributivo-del-sdss/ | Topes desde 2026-02-01 |
| TSS-FAQ | https://tss.gob.do/preguntas-frecuentes/ | Bases, tasas y reglas contributivas |
| CNSS | https://www.cnss.gob.do/ | Resoluciones y marco seguridad social |
| MT-COD | https://mt.gob.do/transparencia/images/docs/publicaciones/codigo-de-trabajo.pdf | Código de Trabajo; confirmar modificaciones y reglamento |
| MT-CALC | https://calculo.mt.gob.do/ | Referencia de validación prestaciones |

DGII confirma nueva escala a partir del ejercicio 2027 y TSS informa cambio de topes desde 1 de febrero 2026. No extender una tabla anual a todo 2026 sin distinguir enero. Confirmar norma más reciente al implementar. Para 2027, no asumir que los topes de TSS o instrucciones operativas ya son definitivos. Exponer período futuro solo si cobertura completa, etiquetado «futuro» y fuente verificable. Las páginas semilla no equivalen a revisión legal completa. En caso de discrepancia, documentar texto legal/resolución y guía de aplicación; bloquear el caso hasta resolver.

## 1. Registro y vigencia
Cada parámetro tiene id, autoridad, título, URL canónica, artículo/página/sección, fecha de publicación si disponible, fecha de consulta, vigencia desde/hasta (intervalo semiabierto), jurisdicción DO, régimen/población, unidad, notas y estado `draft|verified|superseded`. Las reglas se seleccionan por fecha civil y alcance; evitar solapes/gaps dentro de períodos ofrecidos. No usar silenciosamente última tabla al no encontrar período. Fuentes y reglas separadas; agregar tests de integridad del registro. `effectiveUntilExclusive:null` solo si la norma no tiene fin conocido, no garantiza actualización futura. Guardar `verifiedAt` y política de advertencia por antigüedad (propuesta 90 días, revisar al release y cambios legales).

Ejemplo de esquema conceptual (sin cifras inventadas):
```ts
type Money = string; // decimal canónico, dominio usa Decimal
type EffectiveRule = { id: string; from: string; untilExclusive: string | null;
  scope: string; status: 'draft' | 'verified' | 'superseded'; sourceIds: string[]; verifiedAt: string };
type PayrollInput = { date: string; grossMonthly: Money; earnings: Earning[]; deductions: Deduction[]; };
type PayrollResult = { status: 'ok'; gross: Money; taxableBase: Money; net: Money;
  components: Component[]; ruleIds: string[]; sourceIds: string[]; warnings: string[]; };
// La implementación incluye unión discriminada para invalid/unsupported/no-solution.
```
`superseded` puede seguir siendo válido para fechas históricas cubiertas. No usar `draft` en resultado público. Fuentes múltiples por componente, no solo por bundle. No almacenar fórmulas fiscales en componentes React.

## 2. Nómina ordinaria (régimen contributivo, asalariado, un empleador)
1. Validar monto >=0, escala de centavos, fecha, frecuencia, tipos de ingreso y descuentos; límites explícitos (p.ej. máximo técnico RD$100 millones, sujeto a revisión), no coerción ambigua. Vacío no es cero. Permitir cero explícito sin dividir por cero.
2. Determinar ingresos brutos y bases AFP/SFS/ISR por partida según norma. Los topes pueden ser distintos; no usar mismo tope para todo ni confundir salario mínimo de cotización con salario mínimo sectorial. No cotizar partidas exentas por analogía. Cada ingreso adicional tiene clasificación legal comprobada.
3. AFP y SFS empleado: aplicar tasa vigente a base cotizable y tope, redondear en etapa definida por regla. Documentar fuente de tasas, topes, exclusiones y redondeo. Cotizaciones patronales independientes.
4. ISR: definir base imponible neta fiscal, deducciones legalmente admisibles y método de retención; calcular escala progresiva oficial (tramo base + tasa marginal sobre excedente según instrucciones oficiales). No aplicar tasa marginal a todo el ingreso. No confundir proyección anual del salario fijo con cálculo de meses variables, acumulados, reliquidación o multiempleo. Si no se verifica método especial, limitar y etiquetar estimación.
5. Neto = ingresos monetarios menos deducciones obligatorias y adicionales aplicables. Descuentos voluntarios no reducen base ISR por defecto; evitar doble conteo. Si neto negativo por descuentos, mostrar advertencia/valor o caso inválido conforme a política documentada, no truncar silenciosamente.
6. Resultado de dinero en DOP, desglose por partida, base, tope, tasa marginal vs efectiva, norma, advertencias. Totales deben reconciliar al centavo, con política de redondeo central: preferir Decimal y cuantización explícita según norma; si no especificada, documentar convención y tolerancia en validación externa. No redondear prematuramente.

### Frecuencias y proyecciones
- Entrada base mensual, salidas mensual, quincenal (2 pagos/mes), semanal promedio (anual ordinario / 52), no equiparar pago real semanal a 4 semanas/mes. Si dividir montos genera centavos residuales, mostrar promedio y conservar total mensual como canónico. No simular retención individual por cheque sin regla validada.
- Proyección anual ordinaria: sumar 12 meses usando reglas de cada fecha si disponibles. Declarar si es año calendario o próximos 12 meses. Si algún mes carece de regla, no inventar anual completo; devolver meses cubiertos y aviso. Regalía, comisiones, bonus y otros extraordinarios separados y calculados con reglas propias; no multiplicar neto por 13.
- Neto a bruto: búsqueda sobre centavos/intervalos verificados para contexto fijo, acotada y determinista; comprobar monotonicidad en límites/redondeos (puede haber pequeñas irregularidades). Preferir resolver por tramos o búsqueda con verificación de frontera local/global según propiedad demostrada. Devolver bruto mínimo que alcanza objetivo o error explícito; validar bruto−un centavo cuando sea aplicable, no prometer exactitud si hay saltos. Objetivo cero, inalcanzable, negativos y topes de rango tienen tests.

### Contrato de nómina integrada

- `calculatePayroll` acepta `{ date, context, grossMonthly }`. `calculateGrossFromNet` acepta `{ date, context, targetNetMonthly }`. Ambos validan con Zod la fecha civil ISO de República Dominicana y cadenas canónicas en DOP con dos decimales. El máximo para bruto, objetivo y mínimo sectorial es RD$100,000,000.00. Los importes anuales de trazabilidad pueden exceder el máximo mensual.
- El discriminante `estimateMode` separa `standard`, que requiere `sectorMinimumMonthly: null`, de `confirmed`, que requiere un mínimo sectorial positivo declarado por el llamador. En modo estándar se aplica el modelo matemático condicionado y se reporta `sector-minimum-not-verified`. En modo confirmado se rechazan los brutos positivos inferiores al mínimo declarado. El motor registra la declaración del llamador, cuya validez jurídica queda fuera del cálculo.
- Ambos modos requieren `contributory`, `singleEmployer`, `fullMonth`, `fixedCashSalary`, `residentOrDomiciled` y `contributionBaseMatchesGross`. La interfaz estándar presenta el contexto ordinario como supuesto y su opción avanzada permite confirmarlo y declarar un mínimo. El bruto fijo se toma como base previa a topes. El cero sintético conserva la validación de fecha y contexto y devuelve tasa efectiva nula.
- `ok` reporta modo, montos, bases, topes, tasas, tramo, reglas, vigencias y fuentes por componente. El inverso incluye el bruto en el resultado de nómina, el objetivo y el excedente alcanzado. `invalid` identifica campos rechazados, incluidos datos contradictorios con el modo. `unsupported` identifica fecha, contexto o bruto positivo bajo el piso declarado. `no-solution` aplica cuando el objetivo válido es inalcanzable en su dominio.
- La cobertura de producto es `[2026-01-01, 2027-01-01)`. La primera tabla de topes se usa hasta el 31 de enero y la segunda desde el 1 de febrero. La escala 2027 se registra y prueba de forma aislada. La nómina combinada de 2027 sigue `unsupported`.
- La fecha inicial de la calculadora usa el día civil de República Dominicana si está cubierto. Fuera de cobertura usa el último día del intervalo de producto y muestra un aviso. Una fecha ingresada manualmente se valida tal como se eligió.
- Decimal.js usa una configuración propia de precisión 40 y `ROUND_HALF_UP`. Se cuantizan AFP y SFS individualmente al centavo y se cuantiza el ISR mensual al final. Con los tramos publicados, el impuesto anual exacto tiene a lo sumo cuatro decimales. Aunque su duodécima parte puede ser periódica, la distancia mínima de un valor mensual exacto distinto de un empate al medio centavo es de 1/120,000 DOP, suficiente para cuantizar con la precisión elegida en todo el rango. El redondeo es una convención de estimación autorizada provisionalmente. Sigue pendiente la paridad con SUIR/IR-4.
- `src/domain/regulations/` guarda el catálogo de fuentes y los parámetros legales. `src/domain/taxes/` selecciona y evalúa el tramo. `src/domain/payroll/` valida cobertura y contexto y expone las operaciones puras. El motor recibe fechas explícitas y opera sin React, reloj, red ni almacenamiento.

### Prueba de minimalidad del inverso

El dominio positivo va desde RD$0.01 en modo estándar o desde el piso declarado en modo confirmado hasta el máximo técnico, inclusive. El objetivo cero devuelve el cero sintético. Sean **B(g)** el bruto menos ambos aportes redondeados y **B₀(g)** el mismo cálculo antes de cuantizar. Cada aporte cambia a lo sumo en medio centavo, así que `|B − B₀| ≤ 0.01`. La pendiente mínima de B₀ es 0.9409 en todos los intervalos definidos por los topes, pues la suma de las tasas es 0.0591. B₀ es continua y creciente aunque B caiga en cuantizaciones simultáneas.

1. Examinar cada tramo de ISR por separado. Convertir sus extremos anuales inclusivos a bases mensuales de centavos con techo para el inicio y piso para el final. Dentro de un tramo, cuando B sube un centavo el ISR mensual no cuantizado aumenta a la tasa marginal. El ISR cuantizado sube a lo sumo un centavo y **B menos ISR(B)** es no decreciente en B. Una búsqueda binaria encuentra la primera base **L** que alcanza el objetivo. En ese tramo una solución debe tener B entre L y el límite superior mensual **U**.
2. Buscar el primer bruto admisible **g₀** que cumple `B₀(g₀) ≥ L − 0.01`. Todo bruto inferior queda descartado. Evaluar exactamente g₀ y hasta los cuatro centavos siguientes de bruto que entren en el rango. Si existe g₀ + 0.03, su B₀ supera L + 0.01 porque aumenta al menos `3 × 0.009409`. Por tanto, su B alcanza L. Si ese punto tampoco sirve, B excede U en al menos un centavo y B₀ es como mínimo U. En g₀ + 0.05 B₀ supera U + 0.01 y desde entonces B permanece por encima de U. Así quedan como máximo cinco candidatos. Si termina antes el rango, se revisan sus puntos restantes.
3. Conservar el menor candidato de todos los tramos. La evaluación exacta aplica los saltos de ISR y la cuantización de los aportes, incluidos los retrocesos de B. Al hallar un candidato, se acota la búsqueda restante a brutos estrictamente menores. Si ningún tramo aporta candidato, devolver `no-solution`.

Con cuatro tramos y hasta 10,000,000,001 puntos de centavo, cada una de las dos búsquedas binarias por tramo requiere hasta 34 iteraciones. Hay hasta 20 evaluaciones exactas de candidatos más una evaluación final. Para las tablas fijas del producto, el tiempo es `O(log N)` respecto al número N de centavos del rango y el espacio adicional es constante. Las pruebas contrastan ventanas pequeñas con un oráculo independiente de enteros, además de los resultados fijos de referencia.

### Frecuencias en N03

El formulario y el desglose conservan los montos mensuales. La vista de equivalencias divide bruto y neto entre dos para quincenal o usa mensual × 12 ÷ 52 para semanal a ritmo mensual constante. Cada equivalente se redondea al centavo al mostrarlo. El bruto, las deducciones y el neto mensuales siguen reconciliando al centavo. La retención por cheque depende del período de pago real.


### Proyección anual y partidas adicionales en N04

- `projectOrdinaryPayroll` recibe `grossMonthly`, uno de los dos contextos de N03 y `horizon`. Se admite `{type: "calendar-year", year}` o `{type: "rolling-12-months", startMonth: "AAAA-MM"}`. El valor inicial de la interfaz es el año calendario 2026. El dominio fija el sueldo de los doce meses, usa el primer día civil de cada mes para elegir la vigencia y delega cada cálculo al estimador directo.
- Los resultados incluyen meses individuales, contexto, importe constante, extremos del horizonte, advertencias y referencias aplicadas. `complete` incluye totales en Decimal y el promedio semanal del neto acumulado entre 52, con presentación al centavo. `partial` incluye únicamente `coveredSubtotal`. `uncovered` identifica los doce meses sin importes. No se extrapolan reglas ni se completa 2027 con vigencias anteriores. Las retenciones sumadas representan flujos mensuales estimados. Ajuste, reliquidación, declaración anual y regalía (Etapa 04) quedan fuera de la proyección.
- Tras validar la estructura de entrada, la proyección rechaza un contexto no admitido antes de recorrer el horizonte. Esta prioridad también aplica cuando ningún mes está cubierto. El resultado `unsupported` carece de cifras estimadas.
- El cálculo directo admite hasta una partida agregada por clase en `additionalItems`: `commission`, `paid-overtime`, `union-dues`. La última exige `authorizedInWriting: true`. La fecha selecciona el mes de pago por el mismo empleador. Cada importe es DOP canónico al centavo. Cero no agrega una partida activa. Se rechazan categorías desconocidas, campos adicionales y partidas duplicadas. Con partidas activas se requiere sueldo ordinario positivo. El mínimo declarado se contrasta con ese sueldo. El bruto total conserva el máximo técnico de RD$100,000,000.00.
- Sueldo más comisión forman la base contributiva previa a topes. Se aplica individualmente el tope AFP y el tope SFS, con cuantización al centavo por aporte. Sueldo, comisión y horas extra pagadas forman los ingresos sujetos a ISR. La base imponible resta los dos aportes obligatorios. Se conserva la selección de tramo y la cuantización mensual de ISR del cálculo ordinario. El efectivo bruto, las bases contributivas, los aportes obligatorios, los descuentos y el neto permanecen distinguibles en el resultado.
- Se admite en el campo de horas extra el importe real ya liquidado y pagado. En el caso resuelto por la CNSS 390-01, los pagos fijos presentados como horas extra sin respaldo suficiente se trataron como salario cotizable. [Matriz de partidas y fuentes](PAYROLL_N01_EVIDENCE.md#n04--verificación-de-partidas-para-el-cálculo-directo)
- La cuota autorizada se descuenta una vez del líquido obtenido tras AFP, SFS e ISR. Si iguala ese líquido, el neto es cero. Si lo supera, la estimación devuelve entrada inválida. El aporte voluntario a AFP queda fuera de cobertura mientras se valida el límite operativo. También quedan fuera bonos genéricos, vacaciones, dependientes adicionales, beneficios en especie, préstamos, anticipos, gastos educativos, descuentos sin clasificación y recargos de horas extra por calcular.
- El selector nativo de mes mantiene el valor civil `AAAA-MM`. El orden y el idioma del control dependen del navegador y su configuración regional. La representación auxiliar en español dominicano está asociada al control como descripción. El desglose visual identifica el total del horizonte o el subtotal de los meses cubiertos. Los meses sin cobertura aparecen sin importes.
- El inverso conserva el contrato de sueldo ordinario y la demostración de N02. La proyección solo admite sueldo ordinario. Las fuentes, imputación y límites constan en [la matriz N04](PAYROLL_N01_EVIDENCE.md#n04--verificación-de-partidas-para-el-cálculo-directo), con [resultados de referencia](PAYROLL_N01_FIXTURES.md#referencias-independientes-de-n04).


### Selección de vigencia y metodología pública en N05

El selector consulta por fecha civil las colecciones de topes TSS y escalas ISR. El intervalo operativo de nómina se comprueba primero y sigue siendo del 1 de enero de 2026 incluido al 1 de enero de 2027 excluido. La escala legal 2027 se registra para trazabilidad y pruebas aisladas. Los días cubiertos tienen una sola regla de topes y una sola escala aplicables, verificados en las pruebas de integridad.

La página `/metodologia` reúne alcance, bases, tasas, topes, redondeo, partidas, frecuencias, proyección, privacidad y fuentes. El [expediente G02](PAYROLL_G02_EVIDENCE.md) conserva los contrastes y el estado de la revisión independiente.

## 3. Simulaciones (no duplicar motor fiscal)
Ofertas A/B: igual fecha y horizonte por defecto, usar motor fiscal por escenario; bruto/neto ordinario, extraordinarios monetarios verificados, costos personales fuera de nómina, beneficios no monetarios en columna independiente. No sumar seguro/beneficios en especie al efectivo disponible. Total disponible = neto monetario verificado − gastos declarados; bonificación variable en escenarios identificados y no garantizada. Ingreso efectivo/hora = disponible / horas en el período (desplazamiento opcional separado). Divisor cero => no disponible. Delta porcentual cuando base positiva; de lo contrario N/D.
Aumento: nuevo bruto = base × (1 + aumento/100); usar ambos netos y comparar variación absoluta/relativa. Aumento real = (1+g)/(1+inflación)−1, mismas unidades/horizonte, inflación >−100%. Ahorro opcional = disponible − gastos adicionales, no restar gastos dos veces. Comparación 2026/2027 solo con reglas completas; mantener montos y contexto constantes y distinguir cambios de vigencia.

### S01 — Comparación de ofertas en 2026

- La fecha civil del mes y el horizonte se comparten entre A y B. Por defecto se usa el año calendario 2026. El horizonte alterno abarca 12 meses desde el mes de la fecha seleccionada. Se estima el sueldo fijo con el motor ordinario y se acumula el bruto y el neto con la proyección por mes. Si hay cobertura parcial, el disponible, los gastos, los beneficios y la diferencia acumulada corresponden solo a esos meses. El total completo es N/D.
- Los beneficios monetarios recurrentes y el bono se admiten como importes netos declarados con tratamiento ya confirmado, fuera del cálculo de la nómina ordinaria. Los importes en blanco se omiten y los pagos ya incluidos en el sueldo se declaran una sola vez. Un beneficio en especie se muestra como valor separado del efectivo. La modalidad laboral describe la oferta y las horas y gastos se declaran de forma explícita. Se mantiene el contexto estándar y el mínimo sectorial queda sin verificar.
- Disponible ordinario = neto ordinario + beneficios netos en efectivo − gastos personales. La alternativa con bono agrega un único cobro neto posible al disponible del horizonte completo. En cobertura parcial se muestra el importe declarado del bono y el efectivo con bono queda N/D. La regalía se muestra como N/D.
- El efectivo por hora usa el disponible del mes × 12 ÷ (52 × horas semanales de trabajo). El traslado tiene una segunda métrica con sus horas añadidas al divisor cuando se declaran. Sin horas de trabajo o con cero, ambas métricas quedan N/D. Se redondean al centavo los cocientes monetarios, representando cualquier cero cuantizado como `0.00` y conservando el signo de los importes negativos distintos de cero.
- Por oferta, la suma semanal de trabajo y traslado admite hasta 168 horas inclusive, el límite físico de 7 × 24 horas. Si la suma lo excede, se suspende la comparación y un único error queda asociado a ambos campos.
- La diferencia de efectivo se presenta como B − A y (B − A) ÷ A × 100 si A es positiva. El porcentaje se redondea a dos decimales.

#### Fixtures sintéticos de S01

**S01-BASE.** Usar el 1 de febrero de 2026 y el año calendario 2026 con el contexto ordinario estándar. A es híbrida y B es presencial. Los netos corresponden a ORD-02/04/05 y PROY-01/02. La aritmética se cotejó con `decimal` de Python usando los topes, tasas y tramos de esas referencias, con redondeo mitad hacia arriba y tolerancia de RD$0.00 en resultados a centavos. [Fixtures de nómina](PAYROLL_N01_FIXTURES.md) · [Evidencia de fuentes](PAYROLL_N01_EVIDENCE.md)

| Entrada | A | B |
|---|---:|---:|
| Sueldo bruto mensual | 50,000.00 | 500,000.00 |
| Beneficios netos en efectivo al mes | 2,500.00 | 1,750.00 |
| Beneficios en especie al mes | 4,000.00 | 9,000.00 |
| Gastos al mes | 3,500.00 | 8,250.00 |
| Horas de trabajo / traslado por semana | 40 / 5 | 44 / 8 |
| Bono eventual neto | 8,000.00 | 12,000.00 |

| Resultado esperado | A | B |
|---|---:|---:|
| Sueldo neto ordinario del mes | 45,191.00 | 371,124.72 |
| Disponible del mes = neto + efectivo − gastos | 44,191.00 | 364,624.72 |
| Disponible por hora de trabajo / con traslado | 254.95 / 226.62 | 1,912.37 / 1,618.16 |
| Sueldo bruto anual | 600,000.00 | 6,000,000.00 |
| Sueldo neto ordinario anual | 542,292.00 | 4,454,516.12 |
| Beneficios netos en efectivo anuales | 30,000.00 | 21,000.00 |
| Beneficios en especie anuales | 48,000.00 | 108,000.00 |
| Gastos anuales | 42,000.00 | 99,000.00 |
| Disponible anual usando los 12 netos | 530,292.00 | 4,376,516.12 |
| Disponible anual si se cobra el bono | 538,292.00 | 4,388,516.12 |
| Regalía pascual | N/D | N/D |

Mensual B − A = RD$320,433.72 y 725.11 %. Anual B − A = RD$3,846,224.12 y 725.30 %. Cada variante siguiente parte de S01-BASE y cambia únicamente la entrada indicada.

| Caso | Cambio de entrada | Resultado esperado |
|---|---|---|
| S01-VIGENCIA | Cambiar la fecha al 31 de enero de 2026. | Neto mensual de B RD$372,144.20 y disponible mensual de B RD$365,644.20. El neto anual de B sigue en RD$4,454,516.12. |
| S01-PARCIAL | Elegir el 31 de diciembre de 2026 y «12 meses desde el mes elegido». | Solo diciembre de 2026 aporta al horizonte diciembre 2026–noviembre 2027. Subtotales disponibles A/B RD$44,191.00 / RD$364,624.72. Diferencia RD$320,433.72 y 725.11 %. Total de 12 meses y efectivo con bono N/D. |
| S01-CERO | En A, subir gastos mensuales a RD$47,691.00 y escribir 0 horas de trabajo. En B, borrar las dos entradas de horas. | A dispone de RD$0.00 y B de RD$364,624.72 al mes. Diferencia RD$364,624.72 y porcentaje N/D. Las dos métricas por hora quedan N/D en ambas ofertas. |
| S01-NEGATIVO | En A, subir gastos mensuales a RD$47,692.00 y borrar el traslado. | A dispone de −RD$1.00 al mes y −RD$12.00 al año. Efectivo por hora de trabajo de A −RD$0.01 y con traslado N/D. Diferencia anual RD$4,376,528.12 y porcentaje N/D. |
| S01-CENTAVO | Copiar las entradas de A a B y cambiar los gastos de B a RD$3,500.01. En A, escribir 0 horas de traslado. | Diferencia mensual −RD$0.01 y 0.00 %. Las dos métricas por hora de A valen RD$254.95. |
| S01-FUERA | Probar 31 de diciembre de 2025 y 1 de enero de 2027. | Fecha fuera de cobertura y ninguna cifra de comparación. |
| S01-INVÁLIDO | Probar por separado un salario vacío, un gasto negativo o `40,5` horas. | Ninguna cifra de comparación. Salario vacío deja el estado pendiente. Gasto negativo y horas ambiguas muestran el error en el campo. |
| S01-REV-B1 | En A, escribir 12 horas semanales de trabajo y 12 de traslado. Probar gastos mensuales de RD$47,691.25, RD$47,691.26, RD$47,691.51 y RD$47,691.52. | Efectivo por hora de trabajo / con traslado, respectivamente, de `0.00 / 0.00`, `-0.01 / 0.00`, `-0.01 / 0.00` y `-0.01 / -0.01`. Los divisores equivalen a 52 y 104 horas mensuales. |
| S01-REV-B2 | En A, escribir 120.10 horas semanales de trabajo y probar 47.89, 47.90 y 47.91 de traslado. | Para 167.99 y 168.00, el efectivo por hora con traslado es RD$60.71 y RD$60.70. Con 168.01, ambos campos quedan vinculados al mismo error y se oculta el resultado. |

Los casos del contrato de dominio también comprueban la fecha civil imposible `2026-02-30`, un horizonte ajeno al contrato, montos que exceden el máximo técnico, horas mayores de 168, `NaN`, `Infinity` y partidas adicionales ajenas a S01. Todos devuelven `invalid` sin importes. Un contexto de mes incompleto o un sueldo inferior al mínimo declarado devuelve `unsupported` sin importes. El mínimo declarado se verifica en el contrato de dominio y queda fuera de los controles de S01.

### S02 — Aumento, objetivo neto e inflación manual

- Sueldo fijo mensual. Ambos escenarios se calculan en la misma fecha civil de 2026 y con el mismo contexto contributivo ordinario. El aumento se introduce como monto bruto o porcentaje no negativo. El nuevo bruto se redondea al centavo antes de estimar nómina. El objetivo neto usa el inverso de F02 y muestra el menor bruto que lo alcanza y el excedente al centavo. Un objetivo inferior al actual puede dar un cambio negativo.
- Variación de bruto y neto = propuesto − actual. El porcentaje requiere base actual positiva. Las deducciones marginales se muestran como diferencia de deducciones y como porcentaje de la diferencia de bruto. Con cambio de bruto cero, la segunda medida queda N/D.
- El escenario de poder adquisitivo usa inflación manual acumulada para 12 meses, con el sueldo actual a precios del año base y el propuesto al final del escenario. La inflación debe superar −100 %. Neto propuesto real = neto propuesto ÷ (1 + inflación/100). Cambio real del neto = (neto propuesto real ÷ neto actual − 1) × 100 cuando el neto actual es positivo. Se calcula el porcentaje antes de redondear el neto real. La vigencia fiscal se mantiene fija para aislar el efecto del aumento y los precios.
- La presentación de S05 reúne las variaciones nominales del bruto y el neto con la variación real en 12 meses cuando se declara inflación, incluso si es 0 %. Los cambios conservan su signo, cero se muestra sin signo y los porcentajes con base cero se indican como N/D. En objetivo neto, la cifra principal es el bruto mensual necesario y debajo se muestran el neto alcanzado, el objetivo y el excedente.
- Si se declaran gastos mensuales, se resta el mismo importe una vez de cada neto y se muestra el saldo nominal, incluso si es negativo. Inflación y gastos en blanco dejan fuera sus resultados. Ninguna entrada se envía ni se guarda.

**Fixture S02.** Febrero de 2026, bruto mensual actual RD$50,000 y aumento RD$5,000 o 10 %. Bruto propuesto RD$55,000, AFP RD$1,578.50, SFS RD$1,672.00 e ISR RD$2,559.67. Los netos actual y propuesto son RD$45,191.00 y RD$49,189.83. La diferencia neta es RD$3,998.83 (8.85 %) y las deducciones suben RD$1,001.17, un 20.02 % del aumento bruto. Inflación 5 % produce neto real RD$46,847.46 y cambio real 3.67 %. Inflación −2 % produce RD$50,193.70 y 11.07 %. Con gastos RD$48,000 los saldos son −RD$2,809.00 y RD$1,189.83. Objetivo RD$45,191.00 requiere bruto mínimo RD$50,000.00. Importes cotejados con `decimal` de Python y el fixture INV de nómina, a tolerancia RD$0.00. [Fixtures de nómina](PAYROLL_N01_FIXTURES.md)

### S03 — Incentivo monetario de desempeño en la nómina directa

- En bruto a neto, el incentivo de desempeño exige un importe monetario pagado por el mismo empleador en el mes y confirmación de que figura aparte como Otras remuneraciones. Se incluye una vez en el ingreso gravado por ISR y se conserva la base ordinaria de AFP/SFS, con las comisiones cotizables cuando correspondan. La etiqueta «incentivo» por sí sola es insuficiente. Quedan fuera pagos fijos que integren sueldo, comisiones mal clasificadas, bonos genéricos y beneficios en especie.
- Se conservan la comisión salarial en las tres bases y las horas extra como importe ya liquidado y pagado, sin cálculo del recargo. El incentivo nuevo se limita a la nómina directa de 2026. El inverso, la proyección ordinaria y S01 conservan su contrato.
- La comparación 2026/2027 queda N/D. La escala ISR 2027 está documentada y falta validar el paquete combinado TSS/retención de 2027. [Evidencia y alcance de S03](PAYROLL_N01_EVIDENCE.md#s03--incentivo-monetario-identificado)

**Fixtures S03.** Febrero de 2026, sueldo RD$50,000 e incentivo confirmado RD$10,000. Bruto RD$60,000, AFP RD$1,435.00, SFS RD$1,520.00, base mensual ISR RD$57,045.00, ISR RD$3,604.85 y neto RD$53,440.15. Si se añaden RD$10,000 de comisión y RD$10,000 de horas extra, la base previa a topes es RD$60,000, el bruto RD$80,000, la base mensual ISR RD$76,454.00 y el neto RD$68,757.56. Para sueldo RD$450,000, comisión RD$30,000, horas extra RD$20,000 e incentivo RD$10,000, el neto es RD$379,644.20 el 31 de enero y RD$378,624.72 el 1 de febrero. Contraste independiente con `decimal` de Python, redondeo mitad hacia arriba al centavo y tolerancia RD$0.00.

## 4. Laboral (etapa 04)
No programar constantes de días, divisores, tasas, recargos o límites sin verificar artículo vigente, reglamento y excepción. Preparar matriz de investigación por módulo:
| Módulo | Entradas mínimas y decisiones a verificar |
|---|---|
| Regalía | Salarios ordinarios devengados por mes, fecha de inicio/fin, exclusiones, fracción anual, límite/excepciones y tratamiento tributario. |
| Vacaciones | Antigüedad, período trabajado, disfrute/pago, salario relevante, días y proporcionalidad, tipo de jornada, derechos adquiridos. |
| Preaviso/cesantía | Tipo de contrato, causa de terminación, fechas, preaviso dado, salarios ordinarios del período legal, base diaria, tramos/antigüedad, exclusiones y casos protegidos. |
| Horas extra/nocturna | Jornada ordinaria, horas por tramo, recargos por tipo, feriados/descanso, solapes y elegibilidad; no duplicar recargo sin base. |
| Bonificación legal | Empresa elegible, beneficios/distribución o monto base verificable, tiempo laborado, límites y exclusiones; si faltan datos, no presentar estimación exacta. |
| Costo empresarial | Base y topes de cotización patronal, riesgos laborales según clase aplicable, otras cargas verificadas; separar costo obligatorio mensual y provisiones/beneficios opcionales. |

Separar monto de elegibilidad; no afirmar derecho en despido/renuncia sin distinguir régimen, causa, protección y condiciones. Mostrar exclusiones y sugerir Ministerio de Trabajo para caso particular. No pedir cédula, nombre ni empresa. Para referencia usar calculadora oficial con datos sintéticos, sin transmitir información real; si no es posible contrastar, registrar pruebas manuales independientes y solicitar revisión.

## 5. Validación obligatoria
Crear fixtures con ID, insumos, fecha, regla, fuente, resultado esperado calculado independientemente y tolerancia justificada. Cubrir cada umbral −0.01 / exacto / +0.01 (bases imponibles y topes, no solo bruto); 31-01/01-02-2026 y 31-12/01-01-2027; salarios 0/bajo/medio/alto; adicionales y descuentos; períodos no cubiertos; fechas inválidas/bisiestas; fracciones de antigüedad y causas de terminación. Comparar referencias oficiales con datos sintéticos. Nunca generar expected values llamando a la misma función probada. Registrar resultados y divergencias. Revisión independiente previa a exposición pública.
