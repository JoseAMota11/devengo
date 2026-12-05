# Devengo — Inicio rápido

**Versión del paquete:** 1.0 · 2026-12-05  
**Estado:** especificación inicial; ningún código implementado ni prueba ejecutada.

Devengo es el nombre provisional de una plataforma personal y gratuita de inteligencia salarial para República Dominicana. Este paquete es el contrato de trabajo para los agentes, no una aplicación terminada. No sustituye el README del proyecto existente.

## Preparación por el propietario

1. Crea una carpeta `devengo`, o usa el proyecto Next.js que ya creaste. Extrae el contenido del ZIP **directamente en la raíz** (donde estará `package.json` y `.git`). No crees una carpeta anidada `devengo-agent-kit`.
2. Si hay archivos homónimos, revisa y combina su contenido antes de sobrescribirlos. Si la carpeta está vacía, deja que la etapa 01 inicialice el proyecto. No ejecutes el scaffold dos veces.
3. Inicializa Git si aún no existe (`git init -b main`) y configura tu propia identidad si no está configurada. Los agentes no deben tocar esa configuración.
4. Revisa los documentos, guarda tu baseline documental con un commit propio si lo deseas y abre el agente de desarrollo desde esa raíz. No es necesario crear todos los agentes por separado.
5. Envía el contenido de `prompts/01-foundation.md`. Revisa el resultado, solicita una revisión independiente y aprueba antes de pasar al siguiente prompt. Repite el proceso hasta 05. No envíes todos los prompts simultáneamente.

## Primer mensaje al agente

> Lee `AGENTS.md`, `START_HERE.md`, `PLAN.md`, `PROGRESS.md` y los documentos de `docs/`. Ejecuta únicamente las instrucciones de `prompts/01-foundation.md`. Inspecciona el repositorio antes de modificarlo. No realices commits, push ni despliegues sin mi autorización. Detente al entregar la etapa.

## Orden de lectura y autoridad

`AGENTS.md` define reglas obligatorias. `docs/PRD.md` establece alcance; `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/CALCULATION_SPEC.md`, `docs/DATA_SPEC.md` y `docs/TEST_PLAN.md` detallan implementación. `PLAN.md` define etapas; `PROGRESS.md` registra lo realmente comprobado; `CHANGELOG.md` registra cambios. Si se contradicen, no improvises: documenta el conflicto y solicita decisión. Las fuentes oficiales prevalecen en materia legal; un cambio de alcance/arquitectura necesita aprobación.

## Flujo Git recomendado

Una rama por etapa, creada a partir de `main` actualizado y aprobado. Ejemplo para etapa 01: `git switch -c feat/01-foundation`. En repositorios sin commits, primero el propietario crea el commit inicial. No es obligatorio usar GitHub CLI. El propietario revisa `git status`, `git diff` y los archivos nuevos, y decide qué incluir. Después de aprobar:

```bash
# Ejemplo: ejecutado por el propietario, tras revisar el contenido.
git add <archivos-revisados>
git commit -m "feat: establish Devengo foundation"
git push -u origin feat/01-foundation
```

Si se utiliza GitHub, abrir PR contra main, comprobar CI y Vercel Preview cuando esté conectado; hacer merge solo al aprobar. Si aún no existe remoto, omitir push y preview; registrarlos como pendientes. No desplegar públicamente resultados fiscales no validados. Antes de la siguiente rama, actualizar main sin sobrescribir trabajo local. Vercel puede desplegar main automáticamente: el propietario decide cuándo habilitar producción. El agente no se agrega como contribuidor ni coautor.

## Revisión independiente (reutilizable)

> Actúa como revisor de solo lectura. Lee AGENTS.md, la etapa activa en PLAN.md y sus especificaciones. Revisa el diff completo, nuevos archivos y pruebas; comprueba corrección, fuentes, accesibilidad, rendimiento, privacidad, alcance y ausencia de atribución de agentes. Ejecuta los checks disponibles sin modificar archivos. Reporta hallazgos por severidad con ruta/línea, reproducción, impacto y recomendación. Distingue hechos verificados de supuestos. Concluye PASS, PASS CON OBSERVACIONES o BLOCKED. No hagas commit, push, merge ni cambies la implementación.

## Etapas (una a la vez)

| Etapa | Prompt | Resultado |
|---|---|---|
| 01 | `prompts/01-foundation.md` | Base técnica, sistema visual y preview de navegación |
| 02 | `prompts/02-payroll.md` | Calculadora salarial validada y proyección ordinaria |
| 03 | `prompts/03-simulators.md` | Comparaciones y simulaciones privadas |
| 04 | `prompts/04-labor.md` | Herramientas laborales y costo empresarial |
| 05 | `prompts/05-observatory-release.md` | Datos oficiales, contenidos, PWA y lanzamiento |

Cada etapa admite subtareas internas y revisiones; ninguna autoriza avanzar sola. Si el contexto se pierde, iniciar una nueva sesión con AGENTS.md, PROGRESS.md, PLAN.md y el mismo prompt de la etapa.
