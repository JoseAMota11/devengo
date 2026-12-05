# PRD — Devengo v1

## Producto
**Promesa:** Entiende lo que ganas. Ayuda a trabajadores dominicanos a comprender sus ingresos, derechos y alternativas laborales sin registros ni fricción. Inspiración funcional: https://tunominard.com/; no replicar marca, UI ni código. Nombre, dominio y logo pendientes de aprobación y verificación de disponibilidad.

**Usuarios:** asalariado que consulta su neto; profesional que evalúa aumento/oferta; trabajador que estima derechos; persona que contextualiza ingresos; pequeño empleador que estima costo (secundario). No es un ERP de nómina ni asesoría legal/tributaria individual.

## Historias y alcance de v1
| ID | Capacidad | Criterio funcional |
|---|---|---|
| F01 | Salario bruto a neto | Entrada monetaria mensual y fecha; AFP/SFS/ISR separados, otras deducciones, neto, % y explicación con fuente. |
| F02 | Neto a bruto | Objetivo neto, mismo contexto; bruto mínimo factible a la precisión monetaria definida, con verificación directa y error si no hay solución. |
| F03 | Frecuencia | Mensual, dos quincenas/mes, semanal promedio anual (52); declarar conversión y no confundir con nómina semanal real. |
| F04 | Proyección anual | 12 meses de flujo ordinario; desglose y separación explícita de regalía/extraordinarios; variaciones de regla por fecha. |
| F05 | Variables de nómina | Comisiones, incentivos, horas extra, descuentos adicionales clasificados según normativa; limitar tipos no verificados. |
| F06 | Comparar ofertas | A/B, bruto/neto, beneficios en efectivo y no monetarios separados, gastos recurrentes, bonos, modalidad y horas; delta mensual/anual y efectivo por hora. |
| F07 | Aumento y negociación | Monto o %, cambio neto y marginal de deducciones; objetivo neto reutiliza F02. |
| F08 | Poder adquisitivo y ahorro | Inflación introducida o serie IPC verificable, período visible, aumento real; ahorro opcional después de gastos declarados. |
| F09 | Escenarios | Guardado local opt-in, renombrar, duplicar, eliminar, limpiar todo; no cuentas ni sincronización. |
| F10 | Derechos laborales | Regalía, vacaciones, preaviso, cesantía, derechos adquiridos; separar elegibilidad de monto; fecha y salarios variables. |
| F11 | Horas extra/nocturna | Cantidad, jornada, tipo y recargo; declarar reglas y límites; no sumas duplicadas. |
| F12 | Bonificación legal | Participación en beneficios solo si existen datos y condiciones suficientes; no confundir con bono discrecional. |
| F13 | Costo empresarial | Empleado vs empleador: cotizaciones y partidas verificadas; supuestos y rubros no incluidos. |
| F14 | Observatorio | Ingresos por período/sector/ocupación según disponibilidad, salario mínimo por clasificación, IPC; comparabilidad explícita. |
| F15 | Aprende / metodología | Contenido oficial explicativo, fuente, vigencia, ejemplo y enlaces a calculadoras. |
| F16 | Compartir y exportar | Copiar resumen y descargar CSV/impresión PDF local; compartir URL de herramienta sin datos personales. |
| F17 | Experiencia PWA | Manifest, iconos propios, instalación si compatible, offline para herramientas verificadas y aviso de vigencia/actualización. |

## Flujos
- Inicio: calculadora de salario inmediatamente utilizable (F01), resultado destacado, opciones avanzadas colapsadas, acceso a metodología. Sin onboarding obligatorio.
- Calculadoras: catálogo con rutas propias y agrupación laboral/fiscal. Simuladores: elegir escenario, completar, comparar y guardar solo si lo desea.
- Observatorio: seleccionar indicador, período, filtros compatibles; gráfico + tabla + fuente; mostrar dato ausente como no disponible.
- Mis simulaciones: lista local, estado vacío útil, eliminación confirmada, exportación opcional.
- Aprende: textos breves vinculados a cálculo. Metodología: registro de fuentes y vigencias y explicación por herramienta.

## Priorización
- Etapa 01: base navegable en preview. Etapa 02: F01–F05 básico. Etapa 03: F06–F09 y F05 avanzado verificado. Etapa 04: F10–F13 y completar dependencias de regalía/proyección/comparador. Etapa 05: F14–F17, revisión de toda v1.
- No lanzar un cálculo parcial como completo. Si la evidencia legal no permite completar una variante, ocultar o indicar explícitamente «No disponible para este caso» y registrar limitación. Propietario decide si bloquea lanzamiento.
- Futuro, fuera de v1: multiempleo real, OCR de volante, cuentas, sincronización, comparación salarial colaborativa, API pública, widgets externos, monetización, IA conversacional. Verificación manual de volante puede proponerse después del lanzamiento, no se introduce sin aprobación.

## Requisitos no funcionales
Privacidad local, costos cero dentro de condiciones Hobby, accesibilidad WCAG 2.2 AA objetivo, responsive 320px en adelante, sin desplazamiento horizontal, teclado completo, resultados instantáneos, tolerancia a offline/almacenamiento bloqueado, SEO sin indexar simulaciones privadas, soporte de navegadores modernos Chromium/Firefox/WebKit.

## Éxito y límites
Validar con 5 tareas de usabilidad (calcular, invertir, comparar, estimar regalía, encontrar fuente); objetivo 4/5 usuarios completan cada tarea sin ayuda si se dispone de participantes. Sin participantes: inspección heurística y E2E, sin inventar validación. Indicadores de rendimiento y calidad en TEST_PLAN. No recolectar analítica de usuarios para medirlos sin aprobación. Toda pantalla de cálculo incluye advertencia de estimación y alcance; las cifras no son determinación oficial.
