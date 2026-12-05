# Prompt 01 — Foundation & Design

## Instrucciones comunes
Lee AGENTS.md, START_HERE.md, PLAN.md, PROGRESS.md y las especificaciones de docs/ antes de editar. Inspecciona el estado real del repositorio, rama, archivos y cambios ajenos. Ejecuta solo esta etapa. Si existe una aprobación previa requerida, compruébala en PROGRESS; si falta, detente y reporta. Propón subtareas y asigna roles si hay subagentes disponibles; si no, trabaja secuencialmente. No agregues agentes/modelos como autores/coautores/contribuidores ni trailers de atribución. No hagas git add, commit, push, merge ni deploy sin autorización explícita; no modifiques configuración de Git. No introduzcas servicios pagados ni BD. No inventes resultados ni fuentes.


## Objetivo
Construir base Next.js y una experiencia visual navegable y revisable, sin motor fiscal de producción. No requiere etapa anterior.

## Tareas
- B01: inspecciona si existe scaffold. Si existe, reutilízalo; si no, inicializa Next.js App Router + TS + Tailwind + ESLint + src/ con versiones estables compatibles. No ejecutar generador destructivo sobre carpeta con documentación; si requiere carpeta vacía, usar scaffold temporal y copiar solo archivos necesarios tras comparar. Documenta Node/npm/lockfile. Preserva archivos del propietario.
- B02: implementa tokens, layout, navegación, footer, tema claro/oscuro sin flash evitable, responsive, componentes base y accesibilidad según DESIGN_SYSTEM. Usa logo provisional original, no assets copiados.
- B03: implementa inicio con jerarquía y prototipo de calculadora claramente marcado «Vista previa de diseño; cálculo no disponible». Usa estado vacío o cifras de ejemplo etiquetadas, no ISR/AFP/SFS ficticios como reales. Navegación solo a páginas existentes, futuras herramientas como no disponibles sin enlaces rotos. El propietario debe poder revisar escritorio/móvil y ambos temas.
- B04: configura scripts lint/typecheck/test/build, Vitest, Playwright y CI. Añade pruebas reales de navegación, tema, estados base y accesibilidad; actualiza README técnico sin borrar documentación existente. No crear páginas completas de fases futuras.

## Gate G01
Build limpio, tests base, capturas 375/1440 ambos temas y revisión 320px, navegación sin dead ends, tokens compartidos, sin resultados fiscales presentados como reales. Documenta versiones elegidas y limitaciones del entorno. Propietario aprueba identidad visual antes de etapa 02; preview no implica producción.

## Entrega y parada obligatoria
Ejecuta checks aplicables según TEST_PLAN, registra resultados reales y archivos en PROGRESS/CHANGELOG. Entrega resumen por ID, comandos y salida, evidencia visual/legal cuando aplique, hallazgos y bloqueadores, estado READY_FOR_REVIEW o BLOCKED, mensaje de commit sugerido sin atribuciones y checklist para el propietario. Solicita revisión independiente (o deja pendiente si no hay revisor). No marques APPROVED, no ejecutes el siguiente prompt y no publiques automáticamente.
