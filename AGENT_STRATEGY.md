# AGENT_STRATEGY.md — Estrategia de agentes y consumo de cuota

**Proyecto:** Devengo  
**Fecha:** 2026-12-05  
**Estado:** propuesta operativa para aprobación del propietario.

## 1. Objetivo y autoridad

Aprovechar las suscripciones de Claude Code, Codex y Google Antigravity (AGY) sin concentrar el consumo en un único proveedor ni sacrificar calidad, exactitud o privacidad. Usar las suscripciones existentes; no activar APIs de pago, créditos adicionales ni servicios externos de pago sin autorización.

Este documento complementa `AGENTS.md`, `START_HERE.md` y `PLAN.md`; no los sustituye. Mantener las cinco etapas, los IDs de tareas, los gates y el alcance de v1. El propietario decide asignaciones, cambios de alcance, aprobaciones y acciones Git. Los agentes no se atribuyen autoría ni se aprueban a sí mismos.

## 2. Roles y modelos

| Herramienta | Rol principal | Modelo habitual | Tareas acotadas | Escalamiento excepcional |
|---|---|---|---|---|
| Claude Code | Arquitectura, implementación compleja y revisión técnica | Claude Sonnet 5.5 — Medium | Claude Haiku 5.5 — Low/Medium | Sonnet High; luego Opus 5.5 |
| Codex | Ingeniería, dominio matemático, pruebas, debugging y auditoría | GPT-6.2 Sol — Medium | GPT-6 Luna — Low/Medium | Sol High; luego GPT-6.2 Astra |
| AGY | Frontend, UX, navegador, investigación y visualización de datos | Gemini 4 Neon — Medium | Gemini 4 Hydrogen — Low/Medium | Neon High; luego Gemini 4 Carbon si disponible |

Los nombres y esfuerzos son recomendaciones, no requisitos del stack. Confirmar disponibilidad en el selector de cada suscripción y elegir el equivalente más eficiente si cambia el catálogo. No asumir que una suscripción incluye todos los modelos ni que el consumo es comparable entre proveedores. No usar High, Extra High, Max ni modelos de máxima capacidad por defecto.

AGY: seleccionar Neon directamente para mantener un solo modelo cuando convenga. El modo Orchestrator con Neon como planificador e Hydrogen como ejecutor es opcional para tareas largas y separables; verificar configuración y consumo, no activarlo automáticamente. Los otros agentes se coordinan mediante archivos del repositorio y el propietario; no se presume integración automática entre proveedores.

## 3. Asignación por etapa

| Etapa | Agente principal | Apoyo opcional | Revisor independiente | Gate |
|---|---|---|---|---|
| 01 Foundation | AGY / Neon Medium | Claude Code: consulta de arquitectura si hace falta | Claude Code / Sonnet Medium | G01 |
| 02 Payroll | Codex / Sol Medium | AGY: investigación de fuentes oficiales | Claude Code / Sonnet Medium | G02 |
| 03 Simulators | Codex / Sol Medium | Ninguno por defecto | AGY / Neon Medium | G03 |
| 04 Labor | Claude Code / Sonnet Medium | AGY: investigación normativa si hace falta | Codex / Sol Medium | G04 |
| 05 Observatory & Release | AGY / Neon Medium | Claude Code: arquitectura o ETL si hace falta | Codex / Sol Medium | G05 |

### Alcance de cada asignación

- **01 — B01–B04:** AGY inspecciona/scaffoldea el proyecto, implementa el sistema visual, navegación, preview y checks base. Claude revisa arquitectura, calidad y cumplimiento del diseño. No implementar cálculo fiscal real.
- **02 — N01–N05:** Codex dirige el motor directo/inverso, integración y pruebas. Si AGY investiga, entrega fuentes, vigencias, artículos, exclusiones y conflictos; Codex verifica antes de implementar. Claude contrasta reglas y fixtures de forma independiente, sin dar por correcta la evidencia del implementador.
- **03 — S01–S05:** Codex implementa simuladores reutilizando el motor. AGY revisa también reconciliación matemática, privacidad local, flujos, accesibilidad y regresión visual.
- **04 — L01–L06:** Claude investiga e implementa herramientas laborales y costo empresarial. Codex revisa reglas, elegibilidad, casos límite, cálculos y regresión. Verificación normativa independiente obligatoria.
- **05 — D01–D05:** AGY ejecuta los checkpoints A (datos/contenido) y B (release readiness). Codex audita ETL, consistencia estadística, regresión, seguridad, privacidad, pruebas y preparación del lanzamiento. No publicar automáticamente.

Los modelos habituales se aplican también al apoyo, salvo tareas mecánicas que admitan modelos ligeros. Los roles son flexibles; si una cuota se agota, el propietario puede reasignar la etapa sin modificar su alcance. No delegar la revisión independiente al mismo agente que implementó el cambio revisado.

## 4. Política de consumo y escalamiento

1. Usar un agente principal por etapa y un revisor independiente al cerrar el gate. El tercero permanece disponible; no es obligatorio utilizarlo.
2. Usar herramientas deterministas primero: búsqueda de archivos, diff, linters, compilador, scripts, tests y ETL. Evitar relecturas completas, análisis duplicado y logs extensos innecesarios.
3. Modelos ligeros para inventarios, documentación mecánica, cambios pequeños, búsqueda y clasificación. No delegarles como única validación cálculos fiscales/laborales, seguridad, arquitectura crítica ni gates.
4. Empezar tareas de implementación y revisión en Medium; subir a High solo cuando exista complejidad concreta o evidencia de que Medium no basta. Antes de escalar, reproducir el problema, acotar archivos y registrar intentos.
5. Si persiste un bloqueo tras uno o dos intentos dirigidos, detener repeticiones, registrar evidencia y solicitar decisión del propietario: aumentar esfuerzo, transferir a otro proveedor o reservar un modelo superior. No escalar automáticamente a un modelo premium.
6. Mantener sesiones por etapa; reutilizar el contexto útil durante la etapa y abrir sesión nueva al cambiar de etapa, rol o cuando el contexto sea ineficiente. Leer documentación común obligatoria y specs pertinentes; no volver a pegar el repositorio entero.
7. No iniciar equipos permanentes de subagentes. Paralelizar solo cuando las tareas sean independientes, con ownership de archivos explícito, contratos definidos y sin edición concurrente de los mismos archivos. La investigación externa se transfiere como evidencia, no como implementación implícita.
8. Consultar los indicadores reales de cuota antes de trabajos extensos y registrar, si están disponibles, consumo observado y reinicio de cuota. No inventar porcentajes ni costos. No reducir cobertura de pruebas, evidencia legal o privacidad para ahorrar cuota.

## 5. Protocolo de ejecución y transferencia

1. El propietario selecciona agente, modelo y etapa. Prepara o autoriza la rama de etapa según `START_HERE.md`.
2. El principal lee `AGENTS.md`, este archivo, `START_HERE.md`, `PLAN.md`, `PROGRESS.md`, el prompt activo y las especificaciones pertinentes. Inspecciona el repositorio y confirma el gate previo, si aplica.
3. Ejecuta únicamente las tareas de la etapa. Actualiza `PROGRESS.md` por subtarea y `CHANGELOG.md` al cerrar, con evidencia verificable. Ejecuta los checks de `docs/TEST_PLAN.md` que correspondan. Deja estado `READY_FOR_REVIEW` o `BLOCKED` y se detiene.
4. El propietario abre el revisor en una sesión independiente, sobre la misma rama y árbol de trabajo (incluidos archivos nuevos no rastreados), o sobre una copia equivalente del diff. El revisor actúa en solo lectura, ejecuta checks sin alterar código y reporta `PASS`, `PASS CON OBSERVACIONES` o `BLOCKED`.
5. Si hay hallazgos, el propietario devuelve al implementador únicamente los IDs, archivos y evidencia correspondientes. Tras corregirlos, el revisor valida los cambios y regresiones pertinentes. No repetir la auditoría completa sin motivo.
6. Solo el propietario marca `APPROVED`, gestiona commits, push, merge y despliegue según `AGENTS.md`. No avanzar al siguiente prompt hasta que se apruebe el gate.

### Handoff mínimo (registrar en PROGRESS.md)

- Etapa, IDs, estado, rama y base real; modelo/esfuerzo si se conoce.
- Archivos creados/modificados, alcance y decisiones.
- Comandos ejecutados, resultados reales, pruebas pendientes y capturas si aplican.
- Fuentes oficiales, vigencias y fixtures cuando corresponda.
- Hallazgos, bloqueadores, próximos pasos y gate pendiente.
- Revisión independiente y decisión del propietario, separadas.

No copiar conversaciones completas ni registrar secretos, credenciales o datos salariales personales. El repositorio y sus documentos son la memoria compartida del proyecto.

## 6. Prompts reutilizables

### Inicio de etapa — agente principal

> Lee AGENTS.md, AGENT_STRATEGY.md, START_HERE.md, PLAN.md y PROGRESS.md, más las especificaciones pertinentes de docs/. Inspecciona el repositorio antes de editar. Ejecuta únicamente prompts/XX-etapa.md y comprueba el gate anterior si aplica. Trabaja con el modelo habitual; no escales ni abras subagentes innecesarios. Registra evidencia por tarea, ejecuta checks y detente en READY_FOR_REVIEW o BLOCKED. No hagas acciones Git reservadas al propietario ni avances a otra etapa.

Sustituir `XX-etapa.md` por el nombre real del prompt en `PLAN.md` o `START_HERE.md`.

### Revisión independiente — otro agente

> Actúa como revisor de solo lectura. Lee AGENTS.md, AGENT_STRATEGY.md, PLAN.md, PROGRESS.md, el prompt activo y sus specs. Inspecciona el diff y archivos nuevos, verifica evidencia y ejecuta los checks disponibles. Para reglas fiscales/laborales, contrasta fuentes y casos independientes; no reutilices el motor para generar sus propios valores esperados. Reporta hallazgos por severidad, ruta/línea, reproducción, impacto y corrección propuesta. Concluye PASS, PASS CON OBSERVACIONES o BLOCKED. No modifiques la implementación ni apruebes la etapa. No hagas commit, push, merge ni deploy.

### Reanudación o cambio de proveedor

> Retoma exclusivamente la etapa activa leyendo los documentos obligatorios y el último registro de PROGRESS.md. Comprueba rama, diff, tareas terminadas, pruebas y bloqueadores reales. Preserva cambios ajenos. Continúa desde el primer pendiente autorizado; no repitas trabajo verificado ni avances a otra etapa. Si hay contradicción o falta evidencia crítica, reporta el bloqueo.

## 7. Referencias de modelos y mantenimiento

Documentación de referencia consultada el 2026-12-05:

- Claude: https://platform.claude.com/docs/en/build-with-claude/effort
- Claude Code: https://code.claude.com/docs/en/how-claude-code-works
- OpenAI: https://developers.openai.com/api/docs/guides/model-selection
- OpenAI: https://developers.openai.com/api/docs/models
- AGY: https://antigravity.google/docs/models

Revisar este documento cuando cambien modelos, cuotas o disponibilidad. No cambiar el stack ni los gates por un cambio de modelo. Registrar reasignaciones y excepciones aprobadas en PROGRESS.md; no modificar decisiones históricas sin trazabilidad.
