# Test plan y definición de terminado

## Comandos de referencia (crear scripts reales en etapa 01)
`npm ci`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`, `npm run test:e2e`. Playwright puede requerir instalar navegadores/dependencias, documentar comando y no fingir ejecución si falta entorno. `npm run test` no debe quedar en watch. CI ejecuta checks sin secrets, producción build. Añadir `npm run dev` y `npm start`. No desactivar reglas para pasar.

## Matriz de pruebas
| Área | Unit / integración | E2E / manual |
|---|---|---|
| Base | schemas, format, fechas, UI utilities | inicio, navegación, tema, responsive, teclado, zoom, estados vacíos |
| Nómina | tasas/topes/tramos y límites por fecha, redondeo, composición, inverso, invariantes, fuentes | escribir/pegar montos, frecuencia, cambio de fecha, avanzados, error, proyección y metodología |
| Simuladores | delta, divisor cero, inflación, costos, composición, validación y migración local | A/B, reset, guardar opt-in, renombrar, borrar, almacenamiento bloqueado y sin requests de datos |
| Laboral | elegibilidad por tipo, antigüedad, tramos, fechas y salarios variables, casos protegidos/no cubiertos | flujos de regalía/prestaciones/vacaciones/horas/bonificación/costo; límites visibles |
| Datos | schema, duplicados, períodos, IPC, universo, transformaciones independientes | filtros, tabla, N/D, fuente, descarga, datos coherentes |
| Release | manifest/config, caching, metadata | offline/actualización PWA, SEO, export local, accesibilidad, regresión y Vercel Preview |

## Casos de referencia y propiedades
- Fixture fiscal/laboral esperado independiente del motor, fuente exacta, fecha, inputs, resultado, redondeo y tolerancia explícita. Revisar CALCULATION_SPEC; comparaciones externas con datos sintéticos. Ninguna tolerancia oculta discrepancia de regla.
- Identidades: suma componentes y neto reconcilia con bruto; tasas/topes respetados; ISR nunca negativo para casos válidos; cambios de vigencia seleccionan regla correcta; inverso cumple su contrato; no NaN/Infinity; inválidos no generan resultado aparentemente legal. Si una propiedad no aplica por particularidad normativa, documentar por qué.
- Adversariales: strings largos, NaN/Infinity, negativos, separadores ambiguos, fechas imposibles, almacenamiento JSON corrupto, falta de red, ausencia de datos y cambios de esquema. XSS en nombre de escenario como texto escapado, no HTML.

## Metas medibles y evidencia
- Cobertura del dominio >=95% statements/lines/functions/branches como objetivo de gate; no usar cobertura global como sustituto. 100% fixtures de referencia aprobados, ningún error fiscal conocido. Si cobertura o referencia no logra meta, registrar bloqueador y obtener aprobación explícita antes de release.
- Lighthouse objetivo >=95 Performance, Accessibility, SEO en rutas principales indexables, con pruebas móviles en build de producción o preview representativo, tres ejecuciones y mediana reportada, condiciones y versión. No fabricar scores. Core Web Vitals objetivo LCP <=2.5s, CLS <=0.1, INP <=200ms al percentil 75 de usuarios reales si existen datos de campo; laboratorio no demuestra INP poblacional, reportar proxy/ausencia.
- WCAG 2.2 AA objetivo: axe sin violaciones críticas/graves y auditoría manual teclado, foco, etiquetas, contraste, zoom 200%, reduced motion, gráfico con tabla. Cero errores de consola relevantes y de TS. Cero vulnerabilidades críticas conocidas no mitigadas; ejecutar auditoría, valorar alcance, no `npm audit fix --force` automático.
- Probar Chromium, WebKit y Firefox para flujos críticos si disponible; capturas visuales 375/1440 ambos temas, 320/768 para overflow, entradas monetarias largas. Probar Vercel Preview solo si propietario conecta repo; reportar URL real o pendiente.

## Gates por etapa
G01 foundation: build, scripts/CI, navegación, tema, tokens, capturas aprobadas. Mock explícito en preview; no producción fiscal.
G02 payroll: fuentes y reglas aprobadas, fixtures y umbrales, ida/vuelta, período no cubierto, accesibilidad, export/proyección ordinaria según alcance; revisión independiente de dominio. Sin discrepancia crítica.
G03 simulations: reuso motor, A/B reconciliable, ahorro/inflación etiquetados, opt-in y borrado local, tests de privacidad.
G04 labor: matriz legal y casos por módulo aprobados, comparación con referencia oficial o alternativa justificada, exclusiones explícitas, regresión de nómina.
G05 release: datasets reproducibles y atribuibles, contenidos, accesibilidad/rendimiento, PWA verificada, sin placeholders, README y checklist de lanzamiento, revisión final y autorización explícita del propietario. Si Vercel/entorno no disponible, no afirmar despliegue.

### L04 test-first acceptance

Implement the [L04 acceptance matrix](LABOR_L04_FIXTURES.md) only after independent preparation review and owner adoption. Run dedicated unit tests of the working-time, night, bonificación and paid overtime form adapters separately from domain fixtures. Exercise active/inactive input, exact conversions, stable errors, stale results and receipt replacement in Chromium. Use the independent Decimal oracle and exact cent tolerance. Archive replayable RED/GREEN evidence for the same assertions, exact commands, outputs and a hash manifest. G04 official comparisons and existing L06 limitations continue to apply.

### L05 test-first acceptance

Use the [adopted L05 contracts](LABOR_L05_PREPARATION.md) and [fixtures](LABOR_L05_FIXTURES.md). Exercise SRL transition and invalid rates, independently reconcile the provision, and verify month-by-month extraordinary earnings and ordinary forecast and schema v1 isolation. Cover saved scenario remounts, shared edits, adverse rows and A/B isolation in Chromium, with the remaining L06/G04 checks tracked separately.

### Seguimiento de G04 en G05

El propietario aprobó G04 el 2026-12-17. Safari/WebKit sigue sin verificar y se incorpora a la verificación de flujos críticos de Stage 05 / G05 antes del lanzamiento público. La aceptación acotada de D-08 conserva como no verificadas la paridad Ministerio/SUIR y la fecha operativa de facturación SRL. [Cierre de G04](../PROGRESS.md#stage-04--formal-owner-closure)

## Plantilla de reporte
Etapa/commit base; sistema/Node/npm; comandos y salida resumida real (pass/fail/not run); número de tests/cobertura; fuentes y fixtures revisados; capturas/rutas; hallazgos por severidad; limitaciones; gate propuesto READY_FOR_REVIEW/BLOCKED; decisión del propietario separada. No marcar aprobado por autovalidación.
