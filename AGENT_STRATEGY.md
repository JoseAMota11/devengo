# AGENT_STRATEGY.md — Estrategia de agentes y revisión

**Proyecto:** Devengo  
**Versión 2.0 · Adoptada por el propietario el 2026-12-17.**

## 1. Objetivo y autoridad

Optimizar el costo total del desarrollo, incluyendo retrabajo y auditorías, sin sacrificar exactitud, calidad ni privacidad. La incorporación de servicios o recursos de pago requiere autorización del propietario.

Este documento complementa `AGENTS.md`, `START_HERE.md`, `PLAN.md`, `docs/TEST_PLAN.md` y `docs/AUDIT_STANDARD.md`; no los sustituye. Mantener las cinco etapas, IDs, gates y alcance de v1. El propietario decide asignaciones, cambios de alcance, aprobaciones y acciones Git. Los agentes no se atribuyen autoría ni se aprueban a sí mismos. `PROGRESS.md` registra el estado real; esta estrategia no modifica aprobaciones históricas ni autoriza por sí sola iniciar tareas.

## 2. Roles y modelos

| Agente | Modelo habitual | Rol activo | Esfuerzo |
|---|---|---|---|
| Codex | GPT-6.2 Sol | Investigación, contratos, arquitectura, implementación, pruebas y correcciones | High para trabajo crítico; Medium para tareas acotadas |
| Google Antigravity (AGY) | Gemini 4 Neon | Auditoría independiente normativa y técnica, recálculo, navegador, accesibilidad y regresiones | High para auditorías complejas; Medium para cierres focalizados |
| ChatGPT | Según configuración disponible | Coordinación, planificación, evaluación de informes y preparación de prompts | Según complejidad |
| Claude Code | Sonnet 5.5 / Opus 5.5 | Temporalmente en pausa | No asignar sin autorización del propietario |

El propietario conserva la decisión final. ChatGPT evalúa la evidencia entregada y la revisión independiente corresponde al auditor asignado.

Los modelos ligeros se reservan para tareas mecánicas autorizadas. Para validar cálculos, seguridad, arquitectura crítica o gates, asignar el nivel de razonamiento adecuado a la evidencia y al riesgo. Cualquier cambio de proveedor, escalamiento o reactivación de Claude Code requiere autorización del propietario.

## 3. Asignación por etapa y checkpoint

| Etapa | Agente principal | Revisor independiente | Gate | Política |
|---|---|---|---|---|
| 01 Foundation | Según registro histórico | Según registro histórico | G01 | Aprobaciones preservadas |
| 02 Payroll | Según registro histórico | Según registro histórico | G02 | Aprobaciones preservadas |
| 03 Simulators | Según registro histórico | Según registro histórico | G03 | Aprobaciones preservadas |
| 04 Labor | Codex / Sol High para trabajo crítico | AGY / Neon High o Medium según alcance | G04 | Estrategia activa, sujeta a aprobación por checkpoint |
| 05 Observatory & Release | AGY / Neon, provisional | Codex / Sol, provisional | G05 | Pendiente de confirmación explícita del propietario |

### Alcance de las etapas (sin cambios)

- **01 — B01–B04:** sistema visual, navegación, preview y checks base. No implementar cálculo fiscal real en esta etapa.
- **02 — N01–N05:** motor directo/inverso, integración y pruebas; evidencia normativa y fixtures independientes.
- **03 — S01–S05:** simuladores reutilizando el motor; reconciliación matemática, privacidad local, flujos, accesibilidad y regresión visual.
- **04 — L01–L06:** herramientas laborales y costo empresarial; verificación normativa independiente obligatoria.
- **05 — D01–D05:** checkpoints A (datos/contenido) y B (release readiness); ETL, consistencia estadística, regresión, seguridad, privacidad y preparación del lanzamiento. No publicar automáticamente.

### Asignaciones de la etapa 04

| Checkpoint | Principal | Revisor | Esfuerzo recomendado |
|---|---|---|---|
| L01 | Registro histórico | Registro histórico | No reabrir sin evidencia material |
| L02 R2 | Codex / GPT-6.2 Sol | AGY / Gemini 4 Neon | High / Medium (configuración utilizada) |
| L03 | Codex / GPT-6.2 Sol | AGY / Gemini 4 Neon | High / High |
| L04 | Codex / GPT-6.2 Sol | AGY / Gemini 4 Neon | High / High |
| L05 | Codex / GPT-6.2 Sol | AGY / Gemini 4 Neon | High / High |
| L06 | Codex, consolidación y verificación | AGY, verificación independiente en G04 | Según alcance |
| G04 | — | AGY / Gemini 4 Neon | Medium (configuración utilizada) |

El [cierre de la etapa 04](PROGRESS.md#stage-04--formal-owner-closure) registra las aprobaciones del propietario. La asignación de Stage 05 sigue provisional hasta que el propietario la confirme expresamente.

Claude Code permanece en pausa para implementación. El propietario prevé recurrir a Claude Code para un futuro rediseño de identidad visual y experiencia de usuario tras completar el alcance funcional original. Esa intención requiere autorización separada y queda fuera del plan vigente de cinco etapas.

## 4. Coordinación, contexto y escalamiento

1. Utilizar un principal y un revisor independiente por checkpoint. Priorizar búsquedas, diffs, compiladores, tests y otras herramientas deterministas.
2. Reservar mayor esfuerzo para investigación normativa compleja, cálculos críticos, auditorías iniciales y errores recurrentes. Si persiste un bloqueo tras uno o dos intentos dirigidos, registrar evidencia para que el propietario decida si aumenta el esfuerzo, transfiere la tarea o cambia la asignación.
3. Mantener una revisión independiente del implementador. Paralelizar con autorización y solo cuando las tareas, los contratos y la responsabilidad sobre archivos estén definidos.
4. Conservar las pruebas y la evidencia normativa y de privacidad requeridas. Mantener los datos operativos de asignación o acceso en los registros privados del propietario.

## 5. Metodología y protocolo de ejecución

### 5.1 Validación por checkpoints

1. El propietario selecciona agente, modelo, esfuerzo y alcance; prepara o autoriza la rama según `START_HERE.md`.
2. El principal lee `AGENTS.md`, este archivo, `START_HERE.md`, `PLAN.md`, `PROGRESS.md`, el prompt activo y las specs pertinentes. Inspecciona rama, base, diff y gate previo.
3. Resolver bloqueadores normativos y de contrato del checkpoint antes de implementar. Si hay investigación pendiente, entregar evidencia, fuentes, fixtures y exclusiones para revisión independiente y decisión del propietario. No implementar sobre un contrato materialmente bloqueado.
4. Mantener aisladas las condiciones de checkpoints posteriores. No reabrir decisiones aprobadas sin evidencia material nueva. No eliminar exclusiones por conveniencia técnica.
5. Implementar únicamente el alcance autorizado, seguir el protocolo test-first y ejecutar los controles de `docs/TEST_PLAN.md`. Actualizar `PROGRESS.md` y `CHANGELOG.md` con evidencia; detenerse en `READY_FOR_REVIEW` o `BLOCKED`.
6. El propietario abre revisión independiente sobre la misma rama y árbol (incluidos archivos nuevos no rastreados) o una copia equivalente. El auditor debe cumplir `docs/AUDIT_STANDARD.md`, trabajar en solo lectura respecto al repositorio y entregar su dictamen.
7. Ante hallazgos, transferir IDs, reproducciones, impacto y evidencia. Corregir y verificar mediante revisión focalizada, incluyendo regresiones y nuevos riesgos materiales. Reutilizar la verificación manual del propietario salvo cambio material, evidencia contradictoria o requisito obligatorio del gate.
8. Solo el propietario marca `APPROVED` y gestiona Git y despliegue según `AGENTS.md`. No iniciar el checkpoint siguiente sin su autorización. El gate de etapa permanece obligatorio; no sustituirlo por aprobaciones parciales.

### 5.2 Desarrollo test-first

- Comprender contratos, reglas, estados, exclusiones y riesgos antes de editar.
- Diseñar resultados esperados independientes y pruebas adversariales: fronteras, datos inválidos o desconocidos, transiciones repetidas y regresiones de componentes compartidos.
- En correcciones, reproducir el defecto y demostrar que una prueba falla antes del cambio (RED); implementar y demostrar que pasa después (GREEN). Si no es reproducible, registrar la limitación y no fingir evidencia RED.
- Para nuevas funcionalidades, definir pruebas de aceptación antes de implementar cuando sea viable. No utilizar el motor bajo prueba como único oráculo de sus resultados.
- Verificar los casos vecinos, no solo el contraejemplo original. Confirmar que los cambios no debilitan pruebas existentes.
- Ejecutar los checks aplicables y entregar evidencia antes/después, comandos, resultados y limitaciones. Cobertura elevada no equivale a corrección funcional.

### 5.3 Independencia de auditoría

Todo revisor debe leer y cumplir `docs/AUDIT_STANDARD.md`. Las reglas de auditoría, evidencia, severidad y dictamen se definen allí; las exigencias específicas de cada checkpoint también son obligatorias.

El implementador no puede ser su único auditor. Si Codex implementa, AGY revisa; si AGY implementa, Codex revisa. En cambios con múltiples autores, garantizar independencia respecto a cada alcance auditado. El auditor no corrige el código ni modifica aprobaciones sin nueva autorización explícita; puede ejecutar checks y guardar evidencias fuera del repositorio o en rutas generadas permitidas, sin modificar entregables.

Dictámenes: `PASS`, `PASS WITH OBSERVATIONS` (equivalente a `PASS CON OBSERVACIONES`) o `BLOCKED`. Ningún dictamen sustituye la aprobación del propietario. No diferir un hallazgo material sin resolver; las observaciones no bloqueantes deben quedar trazadas con su checkpoint de atención.

### 5.4 Handoff mínimo (registrar en PROGRESS.md)

- Etapa, IDs, estado, rama, base real y roles de implementación y revisión cuando sean pertinentes.
- Archivos creados/modificados, alcance y decisiones.
- Comandos ejecutados, resultados reales, pruebas pendientes y capturas si aplican.
- Fuentes oficiales, vigencias, conflictos y fixtures cuando corresponda.
- Hallazgos, bloqueadores, condiciones posteriores, próximos pasos y gate pendiente.
- Referencias a informes independientes y decisión del propietario, separadas.

No copiar conversaciones completas ni registrar secretos, credenciales o datos salariales personales. El repositorio y sus documentos son la memoria compartida del proyecto. Conservar los originales de auditoría como evidencia histórica inmutable. Identificar cualquier copia pública saneada y verificar el original en un archivo privado externo antes de sustituirlo. Documentar correcciones sustantivas en informes posteriores.

## 6. Mejora continua de la revisión

Evaluar hallazgos materiales en primera revisión, cierre por ronda, regresiones, pruebas independientes, precisión, reproducibilidad, cumplimiento de alcance y retrabajo.

Aplicar la matriz ponderada de [evaluación de auditoría](docs/AUDIT_STANDARD.md#6-continuous-improvement). Distinguir resultados verificados de afirmaciones y comparar tareas de riesgo y complejidad similares. Una valoración individual queda en los registros privados del propietario. El dictamen depende de la evidencia del producto.

## 7. Prompts reutilizables

Los prompts y los informes de agentes se redactan preferentemente en inglés; conservar terminología jurídica española, textos de UI y convenciones de idioma de los documentos existentes.

### Inicio de checkpoint — agente principal

> Read AGENTS.md, AGENT_STRATEGY.md, START_HERE.md, PLAN.md, PROGRESS.md, the active stage prompt and relevant specifications. Confirm branch, baseline, authorization and prior gate. Execute only the authorized checkpoint and resolve its blocking conditions before implementation. Follow test-first development, preserve existing behavior and report actual evidence. Run applicable checks and stop at READY_FOR_REVIEW or BLOCKED. No unauthorized dependencies, subagents, Git writes, approval changes or subsequent checkpoint work.

### Revisión independiente — otro agente

> Perform a read-only independent review of the authorized checkpoint. Read AGENTS.md, AGENT_STRATEGY.md, docs/AUDIT_STANDARD.md, PROGRESS.md, relevant specifications and historical reviews. Comply with the audit standard and checkpoint-specific requirements. Inspect tracked and untracked changes, independently verify calculations and applicable legal evidence, challenge adversarial states, reproduce relevant checks and report evidence, limitations and findings. Conclude PASS, PASS WITH OBSERVATIONS or BLOCKED. Do not edit source, change approvals, perform Git writes, deploy or advance the checkpoint.

### Reanudación o cambio de proveedor

> Resume only the authorized checkpoint. Read mandatory documents and the latest PROGRESS.md entry. Verify branch, baseline, diff, completed tasks, evidence and actual blockers. Preserve existing changes and historical reviews. Continue from the first authorized pending task; do not repeat verified work without reason or advance scope. Report contradictions or missing critical evidence.

En cada prompt concreto indicar rol, rama, base, permisos, alcance y entregable. Obtener el nombre real del prompt de etapa de `PLAN.md` o `START_HERE.md`.

## 8. Referencias de modelos y mantenimiento

Referencias históricas del documento anterior (consultadas el 2026-12-05 según ese documento; no revalidadas en esta actualización):

- Claude: https://platform.claude.com/docs/en/build-with-claude/effort
- Claude Code: https://code.claude.com/docs/en/how-claude-code-works
- OpenAI: https://developers.openai.com/api/docs/guides/model-selection
- OpenAI: https://developers.openai.com/api/docs/models
- AGY: https://antigravity.google/docs/models

Revisar esta estrategia cuando cambien las necesidades de revisión o la disponibilidad. No cambiar stack, alcance, gates ni aprobaciones históricas por un cambio de modelo. Registrar reasignaciones y excepciones aprobadas en `PROGRESS.md`.
