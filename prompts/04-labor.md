# Prompt 04 — Derechos laborales y costo empresarial

## Instrucciones comunes
Lee AGENTS.md, START_HERE.md, PLAN.md, PROGRESS.md y las especificaciones de docs/ antes de editar. Inspecciona el estado real del repositorio, rama, archivos y cambios ajenos. Ejecuta solo esta etapa. Si existe una aprobación previa requerida, compruébala en PROGRESS; si falta, detente y reporta. Propón subtareas y asigna roles si hay subagentes disponibles; si no, trabaja secuencialmente. No agregues agentes/modelos como autores/coautores/contribuidores ni trailers de atribución. No hagas git add, commit, push, merge ni deploy sin autorización explícita; no modifiques configuración de Git. No introduzcas servicios pagados ni BD. No inventes resultados ni fuentes.


## Objetivo
Tras G03 aprobado, implementar suite laboral y completar dependencias de proyección anual y comparador.

## Tareas
- L01: investigar Código de Trabajo vigente, reglamento, resoluciones, DGII/TSS/CNSS y Ministerio de Trabajo. Completar matriz legal por herramienta, cobertura, exclusiones, tasas, fechas, ejemplos y fuentes. Revisar antes de implementar. No pedir PII; validación oficial con datos sintéticos.
- L02: regalía pascual y vacaciones con salarios devengados, antigüedad, fechas, elegibilidad y proporcionalidad verificadas. Separar derechos adquiridos de montos netos/tributación según evidencia.
- L03: preaviso, cesantía y prestaciones/derechos adquiridos; diferenciar terminación y régimen, salarios variables, caso protegido/no cubierto, derechos y desglose. No presentar estimación como determinación oficial.
- L04: horas extra, nocturna y bonificación legal con elegibilidad, recargos, solapes y requisitos comprobados. Si datos insuficientes, mostrar no disponible o explicación, no fabricar importe.
- L05: costo empresarial con tasas/topes patronales y clase de riesgo aplicable, desglose empleado/empresa, costos obligatorios vs opcionales; integrar regalía y extraordinarios verificados en proyección/comparador sin doble conteo. UI consistente.
- L06: tests por fechas/antigüedad/tramos/tipo de contrato y casos de exclusión, contraste oficial independiente, regresión de nómina/simuladores, accesibilidad y metodología por herramienta.

## Gate G04
Matriz normativa y fixtures aprobables, elegibilidad explícita, comparación oficial o alternativa documentada, resultados trazables y no engañosos, integración anual sin duplicados, tests pasan. Si una variante no se puede verificar, deshabilitarla y pedir decisión del propietario sobre el alcance antes de siguiente etapa.

## Entrega y parada obligatoria
Ejecuta checks aplicables según TEST_PLAN, registra resultados reales y archivos en PROGRESS/CHANGELOG. Entrega resumen por ID, comandos y salida, evidencia visual/legal cuando aplique, hallazgos y bloqueadores, estado READY_FOR_REVIEW o BLOCKED, mensaje de commit sugerido sin atribuciones y checklist para el propietario. Solicita revisión independiente (o deja pendiente si no hay revisor). No marques APPROVED, no ejecutes el siguiente prompt y no publiques automáticamente.
