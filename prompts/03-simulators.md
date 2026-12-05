# Prompt 03 — Simuladores y escenarios

## Instrucciones comunes
Lee AGENTS.md, START_HERE.md, PLAN.md, PROGRESS.md y las especificaciones de docs/ antes de editar. Inspecciona el estado real del repositorio, rama, archivos y cambios ajenos. Ejecuta solo esta etapa. Si existe una aprobación previa requerida, compruébala en PROGRESS; si falta, detente y reporta. Propón subtareas y asigna roles si hay subagentes disponibles; si no, trabaja secuencialmente. No agregues agentes/modelos como autores/coautores/contribuidores ni trailers de atribución. No hagas git add, commit, push, merge ni deploy sin autorización explícita; no modifiques configuración de Git. No introduzcas servicios pagados ni BD. No inventes resultados ni fuentes.


## Objetivo
Tras G02 aprobado, habilitar decisiones de ingresos y ofertas sin perder simplicidad ni privacidad.

## Tareas
- S01: comparador A/B de ofertas con salario, gastos, beneficios, bonos y modalidad; neto del motor, anual ordinario, costos y efectivo por hora. Diferenciar efectivo, beneficio no monetario y supuestos; no confundir bruto con disponible. No tratar regalía no implementada como cero.
- S02: simulador de aumentos y objetivo neto; inflación manual y salario real con horizonte consistente; ahorro opcional, deltas y bases de comparación. No recomendar inversión ni inferir información del usuario.
- S03: completar extras fiscales verificados (comisiones/incentivos/horas como monto de entrada, no recargo laboral aún); comparar 2026/2027 únicamente si ambas reglas completas y verificadas. No habilitar futuros incompletos.
- S04: mis simulaciones localStorage opt-in, schema versionado, límites, guardado, duplicado, renombre, eliminación/limpieza y estado de almacenamiento bloqueado. No login ni datos en URL/telemetría. Respetar tema y navegación.
- S05: pruebas matemáticas, A/B, porcentajes con base cero, costos sin doble conteo, inflación negativa válida, guardado/borrado y privacidad (inspección de requests), E2E y visual.

## Gate G03
Reutilización del motor, escenarios reproducibles y reconciliables, montos y supuestos visibles, inputs inválidos no producen resultados engañosos, ningún dato personal enviado ni guardado sin acción, tests pasan. Los extraordinarios pendientes permanecen identificados. No rediseñar el producto.

## Entrega y parada obligatoria
Ejecuta checks aplicables según TEST_PLAN, registra resultados reales y archivos en PROGRESS/CHANGELOG. Entrega resumen por ID, comandos y salida, evidencia visual/legal cuando aplique, hallazgos y bloqueadores, estado READY_FOR_REVIEW o BLOCKED, mensaje de commit sugerido sin atribuciones y checklist para el propietario. Solicita revisión independiente (o deja pendiente si no hay revisor). No marques APPROVED, no ejecutes el siguiente prompt y no publiques automáticamente.
