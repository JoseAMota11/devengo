# Prompt 05 — Observatorio y excelencia de producto

## Instrucciones comunes
Lee AGENTS.md, START_HERE.md, PLAN.md, PROGRESS.md y las especificaciones de docs/ antes de editar. Inspecciona el estado real del repositorio, rama, archivos y cambios ajenos. Ejecuta solo esta etapa. Si existe una aprobación previa requerida, compruébala en PROGRESS; si falta, detente y reporta. Propón subtareas y asigna roles si hay subagentes disponibles; si no, trabaja secuencialmente. No agregues agentes/modelos como autores/coautores/contribuidores ni trailers de atribución. No hagas git add, commit, push, merge ni deploy sin autorización explícita; no modifiques configuración de Git. No introduzcas servicios pagados ni BD. No inventes resultados ni fuentes.


## Objetivo
Tras G04 aprobado, incorporar inteligencia salarial oficial, contenidos, exportación/PWA y preparar v1 para lanzamiento. Dos checkpoints internos, sin publicar automáticamente.

## Checkpoint A — Datos y contenido
- D01: inventariar fuentes BCRD ENCFT/IPC, CNS/Ministerio y ONE según disponibilidad. Verificar definiciones, licencia, granularidad y comparabilidad; pipeline reproducible según DATA_SPEC, hashes, catálogo, pruebas de esquema y validación contra tablas. No descargar microdatos identificables ni usar mocks como datos reales.
- D02: observatorio con filtros, gráficos y tablas accesibles, fecha, unidad, universo, fuente, nominal/real, salario mínimo por clasificación. Mostrar únicamente cortes soportados; N/D y nota si falta evidencia; no inventar percentiles. Comparación salarial solo con unidades/universos compatibles.
- D03: centro Aprende y metodología por módulo, fuentes oficiales, vigencias, supuestos, alcance, privacidad; contenido claro, original y verificable. Revisar todo lo entregado en A y registrar checkpoint antes de B; si faltan datos, documentar alcance y bloqueador.

## Checkpoint B — Release readiness
- D04: export local CSV/impresión PDF y copia de resumen; escapar CSV (incluida formula injection), respetar locale y fuentes, compartir ruta sin datos personales. Manifest, iconos originales, instalación y offline verificado con aviso de versión normativa, actualizar caché, no almacenar datos personales. SEO: metadata/canonical/sitemap/robots, excluir rutas privadas y previews no aptos, sin promesas de indexación.
- D05: auditoría de regresión total, fuentes vigentes, exactitud, privacidad, accesibilidad, navegadores, mobile/desktop, screenshots, Lighthouse, dependencia y build. Preparar README de uso/desarrollo, política de privacidad fiel, instrucciones de actualización de normativa/datos y checklist Vercel Hobby. Eliminar placeholders, links muertos y referencias ficticias; documentar todo lo no ejecutado. Si no existe preview conectado, no inventar URL. Revisar costos y evitar introducir servicios externos.

## Gate G05
Datasets reproducibles con procedencia, funcionalidades verificadas, PWA/offline comprobados, exportaciones correctas, pruebas y metas de calidad documentadas, revisión independiente sin bloqueadores críticos. Solicitar al propietario aprobación de alcance, marca y publicación. No crear tags, release, commit, push ni despliegue por iniciativa propia. Si un objetivo no se mide, declararlo pendiente, no aprobado. Entregar checklist de lanzamiento y mantenimiento.

## Entrega y parada obligatoria
Ejecuta checks aplicables según TEST_PLAN, registra resultados reales y archivos en PROGRESS/CHANGELOG. Entrega resumen por ID, comandos y salida, evidencia visual/legal cuando aplique, hallazgos y bloqueadores, estado READY_FOR_REVIEW o BLOCKED, mensaje de commit sugerido sin atribuciones y checklist para el propietario. Solicita revisión independiente (o deja pendiente si no hay revisor). No marques APPROVED, no ejecutes el siguiente prompt y no publiques automáticamente.
