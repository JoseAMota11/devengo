# Changelog

Formato inspirado en Keep a Changelog. No inventar versiones, fechas de lanzamiento, commits ni despliegues. El propietario decide tags/releases. No añadir firmas de agentes ni atribución automática.

## [Unreleased]

### Stage 04 formal closure

- The owner approved L06, G04 and Stage 04 on 2026-12-17 following AGY’s independent `PASS WITH OBSERVATIONS`. Closed `L04-IMPL-L2` and `L05-IMPL-L2` and recorded bounded D-08 acceptance and all three G04 observation dispositions. Safari/WebKit is assigned to Stage 05 / G05 release readiness. The owner’s private archive was independently verified during publication preparation, resolving the archival confirmation in `G04-OBS-L3`. Git integration and deployment are pending. Stage 05 remains unstarted. [Formal closure](PROGRESS.md#stage-04--formal-owner-closure)

### L06 quality consolidation

- Added eight targeted L04/L05 defensive tests with existing calculation behavior preserved. Verified 540 unit tests, 92 production Chromium tests and eight focused Firefox tests. The consolidation supplied the automated evidence for the owner’s subsequent L06 and G04 approvals. [Quality report and checklist](docs/LABOR_L06_QUALITY.md)

### L05 formal closure

- The owner approved L05-A, L05-B and L05-C on 2026-12-17 following AGY’s `PASS WITH OBSERVATIONS` and successful owner visual and responsive checks. Accepted the RED/GREEN provenance distinction and assigned `L05-IMPL-L2` to L06 alongside `L04-IMPL-L2`. [Formal closure](PROGRESS.md#stage-04--l05-formal-owner-closure) · [Evidence inventory](docs/LABOR_L05_ARCHIVE.md)

### L05 employer cost and verified payroll months

- Added 2026 monthly employer-cost estimates, separate employee deductions, month-specific confirmed SRL and a regalía planning provision that reconciles to the existing annual entitlement. The SRL legal framework is disclosed separately from the unverified SUIR operational billing month.
- Added local, verified actual-month payroll views in projection and per offer. Paid overtime enters the verified receipt month once and remains separate from the ordinary forecast, regalía and offer deltas. Existing saved scenarios retain schema v1.
- Verified 532 unit/integration tests, a clean default Turbopack build and 92 zero-retry Chromium tests. L05 is `READY_FOR_REVIEW` for independent AGY implementation audit. [L05 handoff](PROGRESS.md#stage-04--l05-implementation-handoff)

### L05 preparation

- Documented the bounded 2026 employer-cost estimate, proposed SRL transition and verified-rate rules, reconciled regalía provision, and calendar integration for paid overtime. The independent arithmetic oracle passed 52 assertions. AGY returned `PASS WITH OBSERVATIONS` on the preparation dossier. The owner adopted the amendments and authorized implementation on 2026-12-17. [Preparation dossier](docs/LABOR_L05_PREPARATION.md) · [Acceptance fixtures](docs/LABOR_L05_FIXTURES.md)

### L04 formal closure

- The owner approved L04-A, L04-B and L04-C on 2026-12-17 after successful manual visual and responsive checks. AGY’s implementation verdict remains `PASS WITH OBSERVATIONS`. The closure records all three observation dispositions and the decision to retain evidence outside the repository. [Formal closure](PROGRESS.md#stage-04--l04-formal-owner-closure)

### L04 labor calculators

- Added 2026 overtime and ordinary night compensation with a confirmed schedule template, exact-second threshold splitting, verified preclassification and distinct compensation components.
- Added 2026 bonificación cap and verified allocation estimates with separate worker INFOTEP and N/D for 2027 ISR and net.
- Added explicit paid-overtime replacement inside N04 direct with same-employer/month verification, full payroll validation and volatile receipt state. A confirmed receipt stays outside the ordinary annual projection. [L04 owner decisions and implementation](PROGRESS.md#stage-04--l04-owner-decisions-and-implementation)
- Fixed hidden-wage validation in the no-night-work form and preserved the verified bonificación cap when company aggregate input is malformed. Recovery verified 482 unit tests and 88 zero-retry Chromium tests on the webpack production build. The recovery environment hit a Turbopack CSS-worker port restriction. AGY later completed both production builds and ran Chromium against Turbopack. [L04 recovery and implementation handoff](PROGRESS.md#stage-04--l04-recovery-and-implementation-handoff)

### L03 approval and L04 preparation

- Recorded the owner's L03 R1 approval under AGY's `PASS WITH OBSERVATIONS`. Preserved the archived RED/GREEN evidence and the L06/G04 verification items. [Owner approval record](PROGRESS.md#stage-04--l03-r1-owner-approval)
- Documented the four L04 blocker dispositions, proposed owner decisions, hourly compensation and paid overtime transfer contracts, and 2026 bonificación allocation with worker INFOTEP and 2027 ISR/net N/D. The Decimal oracle passed 70 monetary, 16 civil-date/time and 3 rational cross-checks. Lint, typecheck and 391 existing unit tests passed. The default build failed on loopback binding; the webpack fallback failed at TypeScript configuration parsing. L04 preparation awaits AGY review. [Dossier](docs/LABOR_L04_PREPARATION.md) · [Fixtures](docs/LABOR_L04_FIXTURES.md) · [Quality log](PROGRESS.md#stage-04--l04-pre-implementation)

### L03 R1 remediation

- Reconciled conflicting fixed monthly salary declarations and preserved independent statutory zeros and usable balances. Unknown earnings can carry an unclassified variable-pay declaration without building an empty regalía schedule.
- Rejected malformed or unverified payment and salary entries, removed stale totals, and associated reconciliation errors with the active receipt, vacation, or earnings control. Validation opens affected sections and announces «Hay datos por corregir.». [R1 evidence and review status](PROGRESS.md#stage-04--l03-r1-remediation)

### Prestaciones laborales (L03)

- Added the 2026 employer `desahucio` calculator for preaviso, cesantía, regalía and acquired/proportional vacation compensation. It shows each gross right, verified payments and outstanding balance, with a named subtotal when any line is unresolved. Inputs and receipt confirmations stay in browser memory.
- Recorded owner approval of D-06, the four cesantía exclusions under D-02, and the C-L03-05 notice exclusions. Implemented L03-AUD-M1/M2/M3 and L1. The final build, 364 unit tests, and 75 Chromium tests passed. L03 is ready for independent AGY review. [Checkpoint record](PROGRESS.md#stage-04--l03-implementation)

### L02 R2 closure and L03 preparation

- The owner approved L02 R2 after AGY's independent `PASS WITH OBSERVATIONS`. Source inspection, two component probes and the saved Chromium captures support the presentation-only «Rellenar meses» adjustment. Lint, typecheck, Vitest (309/309) and domain coverage passed. The current environment blocked a fresh Turbopack build and Chromium E2E. [Closure evidence](PROGRESS.md#stage-04--l02-r2-closure)
- L03 preparation specifies the five blocker dispositions, the D-06 scope and D-02 exclusions, credit attribution, L02 adapters and completeness. The Python Decimal fixtures and adversarial cases are ready for AGY review and owner decision. [Preparation](docs/LABOR_L03_PREPARATION.md) · [Fixtures](docs/LABOR_L03_FIXTURES.md)

### Remediación L02 R2

- Regalía descarta importes y confirmaciones de cero cuando una edición válida elimina todas las filas. Una fecha incompleta conserva los borradores y oculta el resultado durante la edición.
- La calculadora de regalía anuncia los cambios en el devengado, el importe anual y el saldo pendiente, incluidos los estados N/D.
- El botón «Rellenar meses» tiene la misma altura que el campo de salario. Se alinea con el campo en pantallas amplias y ocupa el ancho disponible en pantallas estrechas.

### Remediación L02

- La revisión independiente de L02 fue `BLOCKED`. La primera remediación abordó ocho hallazgos y su revisión dejó H2, M1 y M5 parcialmente abiertos.
- Regalía: «No sé» en comisiones ya no se trata como cero; los salarios quedan ligados a su intervalo exacto y no se reutilizan al cambiar fechas; una fecha de corte inválida o incompleta ya no equivale a un corte vacío.
- Vacaciones: el período del 29 de febrero debe usar la misma convención al inicio y al cierre; el motivo de la proporción no calculada indica el límite de alcance.
- Proyección y comparador: la advertencia del art. 219 acompaña a la regalía, los cambios de regalía se anuncian a lectores de pantalla y se avisa al guardar y reabrir que la regalía no se conserva.
- 308/308 unitarias y 64/64 E2E en Chromium. [Evidencia](PROGRESS.md#etapa-04--remediación-l02)

### Regalía pascual y vacaciones (L02)

- El propietario aprobó L01 bajo validación por etapas; la revisión R3 independiente fue `PASS CON OBSERVACIONES`. Decisiones aprobadas: D-01, D-02 (vacaciones), D-03, D-04 y D-07.
- Nueva calculadora de regalía pascual de 2026: salarios devengados por período, pronóstico de meses completos, comisiones ordinarias confirmadas, devengado, anual y saldo según los pagos recibidos. Exenta de ISR y no cotizable.
- Nueva calculadora de vacaciones: período anual completo, días restantes verificados, proporción del primer año en desahucio del empleador y casos no soportados o ambiguos explícitos. El período que cierra exactamente a los 5 años queda bloqueado.
- La proyección anual y el comparador de ofertas pueden mostrar la regalía en una línea separada, derivada del mismo sueldo; sin confirmación sigue N/D.
- Validación con precedencia determinista de errores (L02-OBS-01) y fixture VAC-09 corregido (L02-OBS-02). 293/293 unitarias, 58/58 E2E en Chromium y cobertura de dominio 99.57 % / 98.24 % / 100 % / 100 %. [Evidencia L02](PROGRESS.md#etapa-04--l02-regalía-pascual-y-vacaciones)

### Investigación normativa laboral (L01)

- Matriz normativa de regalía pascual, vacaciones, preaviso, cesantía, horas extra, jornada nocturna, participación en los beneficios y costo empresarial, con 18 fuentes registradas y estado por regla. Incluye el divisor 23.83 del Reglamento 258-93, las tasas patronales y el tope SRL de 4 SMN, y las exenciones del Código de Trabajo y de la Ley 30-26.
- Casos de referencia derivados de forma independiente con tolerancia RD$0.00, matriz de cobertura y exclusiones, integración de la regalía con la proyección y el comparador sin doble conteo, y contratos documentales para L02–L05.
- L01 queda `READY_FOR_REVIEW` con 8 decisiones pendientes del propietario. No se implementaron cálculos. La calculadora del Ministerio de Trabajo no fue accesible para contraste. [Matriz L01](docs/LABOR_L01_EVIDENCE.md) · [Casos](docs/LABOR_L01_FIXTURES.md) · [Contratos](docs/LABOR_L01_CONTRACTS.md)
- La revisión independiente devolvió `BLOCKED`. La [revisión](docs/reviews/L01_CODEX_REVIEW.md) se conserva sin cambios. La remediación R1 queda `READY_FOR_REVIEW` con estos cambios:
  - Regalía sin tope de cinco salarios en el caso ordinario, conforme a la SCJ, con cuarentena por encima de RD$79,301.60.
  - Vacaciones con elegibilidad del art. 179 y valoradas con el salario del mes.
  - Horas extra por exceso diario.
  - SRL según el Decreto 287-26, con la prima notificada como dato obligatorio.
  - L03 limitado al desahucio lícito, con trabajadores protegidos excluidos.
  - Convención de fechas.
  - Fixtures corregidos y casos nuevos de frontera, exclusión y doble conteo.
- La re-revisión R1 también devolvió `BLOCKED` ([revisión R1](docs/reviews/L01_CODEX_R1_REVIEW.md), conservada sin cambios). La remediación R2 queda `READY_FOR_REVIEW`:
  - Regalía por duodécima parte completa sin umbral, con comisiones ordinarias confirmadas y resultados real, pronóstico y saldo separados; un historial de pago desconocido no se trata como cero.
  - Vacaciones por período de acumulación identificado y remuneración habitual.
  - Condiciones bloqueantes registradas para L03, L04 y L05.
- La re-revisión R2 devolvió `BLOCKED` ([revisión R2](docs/reviews/L01_CODEX_R2_REVIEW.md), conservada sin cambios). La remediación R3 queda `READY_FOR_REVIEW`:
  - Escenario canónico de devengos con cobertura exacta hasta el corte; un mes ausente ya no equivale a cero.
  - Vacaciones por período adquirido a una fecha de referencia, con uso verificado.
  - Integración anual de la regalía en L02 a partir de la misma fuente que la nómina.
  - Compuertas de implementación por checkpoint.

### Cierre de la etapa 03

- El propietario aprobó formalmente S05 y G03 el 2026-12-06. S01–S05 y G03 quedan `APPROVED`. Se conservan el `PASS` independiente de S05 y el `PASS CON OBSERVACIONES` de G03, con 10/10 criterios y 8/8 comprobaciones independientes de navegador.
- El cierre registra 212/212 unitarias, 45/45 E2E en Chromium, las validaciones manuales satisfactorias del propietario y la cobertura previamente verificada. G03-OBS-B1 quedó atendido con `wcag22aa` y S04-UX01 quedó verificado en la regresión de guardado. Continúan los límites fiscales y los pendientes de release. [Evidencia final e inventario](PROGRESS.md#etapa-03--aprobación-formal-de-s05-y-g03)

### Pulido y verificación integrada (S05)

- Aumentos reúne las variaciones del bruto nominal, neto nominal y neto real en 12 meses cuando se indica inflación. El resumen conserva importes nominales, signos, ceros y porcentajes N/D.
- La modalidad de objetivo neto destaca el sueldo bruto mensual necesario y conserva el neto alcanzado y el excedente. El selector gana espacio entre el texto y su indicador y mantiene el control nativo por teclado.
- Dos regresiones de Chromium cubren la presentación de cambios negativos, cero y N/D, y el guardado desde dos pestañas con protección contra una limpieza desactualizada.
- S05 quedó `READY_FOR_REVIEW` tras 212/212 unitarias y 45/45 E2E en Chromium, incluidas las 21 de G01/G02. El expediente registra cobertura, capturas y validación del propietario. [Evidencia S05](PROGRESS.md#etapa-03--s05-verificación-integrada-para-g03)
- AGY emitió `PASS` para S05 y `PASS CON OBSERVACIONES` para G03, con 10/10 criterios de revisión aprobados. El propietario reportó satisfactorias sus comprobaciones en Edge al 200 %, Firefox y Narrador y la revisión visual. S02 añade `wcag22aa` a su auditoría axe. [Dictamen y ajustes finales](PROGRESS.md#g03--dictamen-independiente-y-ajustes-finales)

### Mis simulaciones (S04)

- El propietario aprobó formalmente S04 tras el dictamen final `PASS` de AGY, con REV-M1, REV-B1 y REV-B2 resueltos y cero hallazgos abiertos.
- Guardado local explícito para nómina, proyección, ofertas y aumentos. Mis simulaciones abre y recalcula los escenarios con su fecha fiscal o horizonte, permite renombrarlos y duplicarlos, y pide confirmación para eliminarlos o limpiar la colección.
- La colección local versionada conserva entradas y supuestos. Se señalan fallos de acceso, cuota y datos incompatibles, y la limpieza se limita a la clave propia.
- Reabrir un escenario recupera las entradas persistidas y pide confirmación si se perderán cambios temporales. Renombrar conserva la copia abierta y el aviso de guardado se muestra mientras sus entradas coincidan con la copia guardada.
- «Guardar simulación» se muestra en el resumen de resultados de cada herramienta como acción secundaria con marcador. El guardado conserva la confirmación explícita.

### Simuladores de aumento y partidas de nómina (S02/S03)

- El propietario aprobó S02 y S03 tras el dictamen focalizado `PASS` de AGY y la conciliación manual de los aumentos, el objetivo neto y el incentivo de desempeño.
- `/simuladores/aumentos` compara sueldos mensuales con aumento en pesos, porcentaje u objetivo neto. Incluye inflación manual acumulada en 12 meses y saldo opcional después de gastos.
- El encabezado «Inflación y gastos» indica si hay campos por corregir, incluso cuando la sección está colapsada.
- La nómina directa de 2026 admite incentivos monetarios de desempeño pagados y confirmados como Otras remuneraciones. Mantiene las partidas ya verificadas y sus bases. La comparación de vigencias 2026/2027 queda pendiente de validación operativa.

### Comparador de ofertas (S01)

- El propietario aprobó formalmente S01 con 15/15 comprobaciones manuales en Edge, Firefox y Narrador de Windows. La revisión focalizada independiente de AGY emitió `PASS` tras corregir S01-REV-B1/B2. WebKit queda pendiente para release.
- Disponible en `/simuladores/ofertas`. Compara dos sueldos fijos con fecha y horizonte compartidos, disponible mensual y anual, gastos, beneficios, modalidad y efectivo por hora. El bono neto posible tiene un escenario separado. Los meses sin cobertura y la regalía se indican como N/D. El cálculo usa el motor y la proyección ordinarios de 2026 y se ejecuta en el navegador.
- El resumen de efectivo A/B y sus diferencias aparece antes del desglose. Los detalles opcionales se agrupan por importes y horas, con ejemplos semanales y tarjetas de altura independiente.
- El efectivo por hora muestra `0.00` cuando el importe redondeado es cero, incluso si el cociente original era negativo. Cada oferta admite hasta 168 horas semanales combinadas de trabajo y traslado. Un error accesible asociado a ambos campos indica cuándo se excede ese límite físico.

### Cierre de auditoría G02

- El 2026-12-05 el propietario aprobó formalmente N05, G02 y la Etapa 02 y aceptó las seis limitaciones residuales. N05 conserva las 5/5 verificaciones manuales del propietario. La auditoría independiente y la revisión focalizada emitieron `PASS CON OBSERVACIONES`. Los hallazgos originales M1–M3 y B1–B7 quedaron atendidos, sin hallazgos críticos, altos ni medios pendientes de corrección.
- **M1 corregido.** S01 enlaza al PDF oficial y accesible de la Ley 87-01 en la Superintendencia de Bancos. **M2 corregido.** Metodología pública con escala ISR, exención, ejemplo, redondeo y clasificación de partidas. Advertencia sobre pagos fijos que encubren sueldo junto al campo de horas extra. **M3 corregido.** Aviso legal visible en el pie del sitio.
- **B1 corregido con límite documental.** Identificadores y enlaces conciliados para S06/S07, CA4598, CA687, CNSS 390-01 y Guía 11 DGII. S05 usa la cita reproducida en la 390-01. El PDF directo de la 72-03 sigue sin cotejo. **B2 documentado con contraste pendiente.** Artículo 201.2 verificado en texto legible, referencias tributarias contrastadas y resultados de redondeo atribuidos a la auditoría. Sigue pendiente la comparación operativa con SUIR/IR-4.
- **B3 corregido.** README con las herramientas reales y límites de 2026. **B4 corregido.** Fecha inicial derivada del último día cubierto y aviso visible para el período anterior. La selección manual se valida tal como se ingresó. **B5 corregido.** Equivalencias en dominio y cifras de metodología tomadas del registro.
- **B6 corregido y verificado en el DOM.** El reformateo de horas extra conserva el anuncio sin repetirlo. Pendiente escucha con lector de pantalla real. **B7 corregido.** Una proyección de contexto no admitido devuelve `unsupported` sin cifras aunque todos los meses estén fuera de cobertura.
- La revisión focalizada reportó 134/134 pruebas unitarias, 21/21 E2E en Chromium, 19/19 URLs normativas accesibles y lint, typecheck y build satisfactorios. Cobertura global reproducida de 92.01% en sentencias, 80.26% en ramas, 88.04% en funciones y 92.80% en líneas. La auditoría npm de la verificación de implementación había reportado 0 vulnerabilidades.
- **O1 cerrado.** La cobertura histórica volvió al checkpoint N05. **O2 documentado.** Se registró el estado de fallo reportado el 17 de junio de 2026 para TC-01-2026-0010. Sigue pendiente localizar una sentencia definitiva publicada. Se conserva el aviso informativo de Vite. [Cierre y verificaciones](PROGRESS.md#etapa-02--aprobación-formal-de-g02), [limitaciones y seguimiento](docs/PAYROLL_G02_EVIDENCE.md#dictamen-focalizado-y-aprobación).

### Added
- **Etapa 02 (N05):** Página `/metodologia` con cobertura, supuestos, reglas, equivalencias, proyección, exclusiones, privacidad y fuentes. Paquete para la auditoría independiente de G02 con cinco cotejos sintéticos al centavo y el contraste operativo SUIR/IR-4 pendiente.
- **Etapa 02 (N04):** Proyección ordinaria de sueldo fijo para el calendario 2026 o un horizonte móvil de 12 meses con inicio explícito. El desglose usa la vigencia de cada mes y reporta subtotales cuando hay cobertura parcial. El cálculo directo incorpora comisiones salariales, horas extra monetarias liquidadas y cuota sindical autorizada por escrito. El aporte voluntario AFP queda pendiente de contraste operativo. Lint, typecheck y build satisfactorios, 124/124 pruebas Vitest y 16/16 E2E Chromium. Cobertura global de 91.46% en sentencias, 81.40% en ramas, 86.78% en funciones y 92.30% en líneas. El dominio alcanzó 100% en sentencias, funciones y líneas y 98.98% en ramas. N04 `READY_FOR_REVIEW`.
- **Etapa 02 (N03):** Calculadora salarial de 2026 en inicio y en las rutas de bruto a neto, neto a bruto y equivalencias. El formulario compartido calcula en el navegador y muestra deducciones mensuales, fuentes por componente, incidencias de cobertura y equivalentes quincenal y semanal.
- **Etapa 02 (N01):** Registro normativo de nómina con fuentes oficiales, dos vigencias TSS en 2026, transición legal del ISR a 2027, modelo ordinario propuesto y casos de referencia al centavo para revisión independiente. Los documentos registran límites de cobertura, discrepancias y la convención de redondeo pendiente de contraste operativo.
- **Etapa 02 (N02):** Motor puro directo e inverso para estimar sueldo fijo mensual de 2026, con Decimal.js y validación Zod. Incluye verificación del contexto y mínimo sectorial, trazabilidad por deducción, reglas por fecha e inverso de mínimo global acotado por tramo. Los casos de regresión cubren saltos de ISR y redondeos simultáneos. La escala legal 2027 se registra para pruebas aisladas.
- Paquete inicial de documentación del producto, arquitectura, diseño, normativa, datos, pruebas y cinco etapas de trabajo (2026-12-05).
- **Etapa 01 (B01):** Base técnica Next.js 16.5.0 (App Router, Turbopack), React 19.3.1, TypeScript 5.9.3 estricto, Tailwind CSS 4.3.5, ESLint 10.16.0, fuentes autoalojadas `geist` 1.9.2 y fijación de Node 26.13.0 en `.node-version` y `package.json`.
- **Etapa 01 (B02):** Sistema de diseño con tokens claro/oscuro (contraste de pares de color y controles verificado mediante cálculo de ratio y chequeo automatizado `axe-core` WCAG 2.2 AA en Chromium), cambio de tema sin flash (`THEME_INIT_SCRIPT` + `ThemeToggle` tolerante a `localStorage` bloqueado), logo tipográfico provisional `devengo.`, layout accesible (`AppShell`, `Header`, `MobileNav`, `Footer`) y componentes compartidos de interfaz y calculadora.
- **Etapa 01 (B03):** Inicio (`/`) con prototipo visual de calculadora salarial marcado como «Vista previa de diseño; cálculo no disponible» (sin cifras fiscales reales) y catálogo navegable (`/calculadoras`) sin enlaces rotos.
- **Etapa 01 (B04):** Suite de pruebas unitarias/componentes (Vitest + RTL), pruebas E2E y auditoría `axe-core` sobre build de producción (Playwright), pipeline CI en `.github/workflows/ci.yml` y `README.md` técnico.

### Changed
- **Etapa 02 (cierre N04):** El propietario aprobó las ocho correcciones de UX y confirmó 14/14 validaciones manuales, 5/5 verificaciones visuales finales, 124/124 pruebas Vitest y 17/17 E2E reportadas. N04 `APPROVED`.
- **Etapa 02 (N05, N02-O2/O3/O4):** Fuentes con metadatos y asociación por regla, trazabilidad específica del mínimo sectorial, y selección por fecha civil de las escalas de ISR dentro de la cobertura vigente de 2026. Se añadieron pruebas de integridad del registro, fechas, tasas, topes y regresión. Lint, typecheck y build satisfactorios, 133/133 pruebas Vitest y 19/19 E2E. N05 `READY_FOR_REVIEW`, Etapa 02 `IN_PROGRESS` y G02 pendiente de auditoría independiente.
- **Etapa 02 (revisión N04):** El propietario confirmó 14/14 comprobaciones manuales y emitió `PASS CON OBSERVACIONES`. Lint, typecheck y build satisfactorios, 124/124 pruebas Vitest y 17/17 E2E en Chromium. Se comprobó el zoom nativo al 200% en ambos temas. N04 sigue `READY_FOR_REVIEW` para la confirmación visual final del propietario.
- **N04-O1.** Se habilitó Simuladores en la navegación y se verificaron los estados activos y el retorno desde la proyección.
- **N04-O2.** La proyección muestra una tabla neutra de ancho completo con totales o subtotales y una barra de neto, AFP, SFS e ISR en el resumen.
- **N04-O3.** El resumen explica la exclusión del salario de Navidad y el ajuste anual del ISR en lenguaje de usuario.
- **N04-O4.** El desplegable «Metodología y fuentes» reúne las explicaciones y referencias, con cobertura y restricciones esenciales visibles en el resumen.
- **N04-O5.** El mes inicial se muestra en español dominicano junto al selector nativo, que conserva el formato regional del navegador.
- **N04-O6.** El desplegable «Ingresos y descuentos adicionales» conserva las ayudas y la autorización sindical.
- **N04-O7.** El directo identifica «Sueldo base mensual» y aclara que los ingresos declarados aparte quedan fuera de ese importe.
- **N04-O8.** El resultado muestra «Total de ingresos brutos» cuando hay comisiones u horas extra.
- **Etapa 02 (cierre N03):** El propietario aprobó N03 tras 12/12 comprobaciones manuales y 4/4 comprobaciones visuales finales. Aceptó la variación regional del control nativo de fecha y cerró N03-O1 a O5. Etapa 02 `IN_PROGRESS`, con G02 pendiente.
- **Etapa 02 (N03-O1 a O5):** Encabezado y descripción sincronizados con la modalidad, opciones avanzadas con lenguaje más simple y confirmación fiscal explícita, fecha civil dominicana asociada al control nativo, etiquetas de frecuencia simplificadas y siglas AFP, SFS e ISR explicadas en los detalles de fuentes. El propietario reportó `PASS CON OBSERVACIONES` y 12/12 comprobaciones manuales antes de estos ajustes. La revisión posterior pasó con 106/106 pruebas de Vitest, build estático y 10/10 E2E en Chromium.
- **Etapa 02 (N03):** Contexto estándar condicionado sin mínimo sectorial verificado y contexto avanzado con mínimo declarado. El inverso aplica su búsqueda de mínimo global desde RD$0.01 en modo estándar o desde el piso declarado. N02 cerrado por el propietario con `PASS CON OBSERVACIONES` y `npm ci` confirmado en WSL. N03 comprobado con 105 pruebas unitarias y de componentes, build estático de Turbopack y 9 E2E en Chromium.
- **Etapa 02 (N02, revisión):** Verificada la inclusión del dominio fiscal en la cobertura estándar de Vitest. `npm run test:coverage` pasó con 99/99 pruebas. Cobertura global de 86.36% en sentencias, 72.43% en ramas, 75.25% en funciones y 87.57% en líneas. El dominio fiscal obtuvo 100% en sentencias, funciones y líneas, y 98.41% en ramas. El propietario emitió `PASS CON OBSERVACIONES`, revisó favorablemente la minimalidad del inverso y confirmó en WSL 76/76 pruebas de nómina, lint, typecheck, build Turbopack y generación estática. Quedan pendientes `npm ci` limpio, contraste con SUIR/IR-4, revalidación integral de 2027, revisión independiente final de G02 y decisión de experiencia de usuario sobre el mínimo sectorial en N03.

- **Etapa 01 (refinamientos pre-revisión):** Resultado principal fijo en `RD$ —` separado del estado de vista previa; fechas visibles localizadas en `es-DO` conservando ISO internamente; mayor contraste visual del estado seleccionado en `FrequencySelector` (claro/oscuro); formateo de montos válidos al perder foco (`onBlur`) en `MoneyInput`; desglose ilustrativo simplificado con aviso general explícito sin repetición por fila.

- **Etapa 01 (ronda consolidada post-auditoría `M1–M7`, `B1–B10`):** Telemetría de Next.js desactivada de forma reproducible y multiplataforma (`NEXT_TELEMETRY_DISABLED=1` en `scripts/run-next.mjs`, `playwright.config.ts` y CI); `engines.node` ajustado a `26.x` en `package.json`/`package-lock.json`/`README.md`; `FrequencySelector` migrado a radios nativos accesibles; `ResultPanel` con región `aria-live` acotada con debounce y token de foco de alto contraste para panel oscuro (`--color-hero-focus-ring`); tokens semánticos compartidos para bordes de controles, placeholder y variantes del panel oscuro; fecha inicial civil de República Dominicana (`America/Santo_Domingo`) con validación sin desplazamiento UTC ni desajuste de hidratación y altura mínima de 44px; estructura de desglose visual sin porcentajes ilustrativos (importes `RD$ —` y barra neutral); textos de `navigation.ts` alineados al alcance real de Etapa 01; CI reforzado con `test:coverage`, `npm audit --audit-level=high` y `timeout-minutes: 15`.
- **Etapa 01 (intervención `G01-R18`, mitigado mediante validación manual en Edge):** Retirado `backdrop-blur-sm` y fondo translúcido en `Header` (`bg-surface` sólido); sustituido `transition-all` por `transition-colors` y retirado `opacity-90`/`bg-surface/70` en `ToolCard` (usando superficie sólida `bg-surface-subtle` para tarjetas inactivas). El propietario no logró reproducir el síntoma en Microsoft Edge tras estas intervenciones (sin afirmar aislamiento de causa raíz).
- **Etapa 01 (cierre `O1`, `O3`, `O5`):** Propagación de señales `SIGINT`/`SIGTERM`/`SIGHUP` (según plataforma) en `scripts/run-next.mjs` asegurando liberación limpia del servidor y del puerto; terminología unificada a «estructura visual (sin cálculo)» en `SalaryPreviewCalculator`; registro de revisión diferencial final (`PASS CON OBSERVACIONES`) y observaciones no bloqueantes.

### Fixed
- **Etapa 01 (`M2`, `B2`, `B3`, `B9`):** Rechazo estricto de espacios internos y agrupaciones ambiguas en `parseMoneyInput`; nombre accesible propio (`Menú de navegación`) en el diálogo de `MobileNav`; eliminación de `aria-pressed` redundante con etiqueta dinámica en `ThemeToggle`; aserciones exactas de día, mes y año en pruebas de fechas.

### Security
- Política inicial: cálculos privados, sin BD en v1 y control humano de Git.
- **Etapa 01:** Rutas de vista previa excluidas de indexación (`noindex, nofollow`), cabecera `X-Powered-By` deshabilitada (`poweredByHeader: false`) y CI sin secretos.

## Convención
Al terminar cada etapa, añadir entradas verificables en Added/Changed/Fixed/Security, con ID de tarea cuando aporte claridad. No declarar funcionalidades completas sin evidencia de gate. Mantener Unreleased hasta aprobación y publicación real.
