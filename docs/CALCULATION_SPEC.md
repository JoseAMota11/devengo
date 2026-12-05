# Especificación fiscal y laboral — contrato previo a implementación

**Estado:** borrador de ingeniería; no es tabla legal certificada. Las referencias iniciales se localizaron el 05-12-2026. Los agentes deberán abrir fuentes oficiales, verificar contenido completo y crear un registro de evidencia antes de habilitar cálculos. No copiar valores del prototipo conversacional ni constantes de terceros. Sin una regla verificada, devolver `unsupported`.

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

## 3. Simulaciones (no duplicar motor fiscal)
Ofertas A/B: igual fecha y horizonte por defecto, usar motor fiscal por escenario; bruto/neto ordinario, extraordinarios monetarios verificados, costos personales fuera de nómina, beneficios no monetarios en columna independiente. No sumar seguro/beneficios en especie al efectivo disponible. Total disponible = neto monetario verificado − gastos declarados; bonificación variable en escenarios identificados y no garantizada. Ingreso efectivo/hora = disponible / horas en el período (desplazamiento opcional separado). Divisor cero => no disponible. Delta porcentual cuando base positiva; de lo contrario N/D.
Aumento: nuevo bruto = base × (1 + aumento/100); usar ambos netos y comparar variación absoluta/relativa. Aumento real = (1+g)/(1+inflación)−1, mismas unidades/horizonte, inflación >−100%. Ahorro opcional = disponible − gastos adicionales, no restar gastos dos veces. Comparación 2026/2027 solo con reglas completas; mantener montos y contexto constantes y distinguir cambios de vigencia.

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
