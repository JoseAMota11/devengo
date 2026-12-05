# Prompt 02 — Motor y calculadora salarial

## Instrucciones comunes
Lee AGENTS.md, START_HERE.md, PLAN.md, PROGRESS.md y las especificaciones de docs/ antes de editar. Inspecciona el estado real del repositorio, rama, archivos y cambios ajenos. Ejecuta solo esta etapa. Si existe una aprobación previa requerida, compruébala en PROGRESS; si falta, detente y reporta. Propón subtareas y asigna roles si hay subagentes disponibles; si no, trabaja secuencialmente. No agregues agentes/modelos como autores/coautores/contribuidores ni trailers de atribución. No hagas git add, commit, push, merge ni deploy sin autorización explícita; no modifiques configuración de Git. No introduzcas servicios pagados ni BD. No inventes resultados ni fuentes.


## Objetivo
Tras G01 aprobado, entregar calculadora salarial confiable y verificable. Reutilizar el diseño aprobado.

## Tareas
- N01: investiga DGII, TSS/CNSS y fuentes vigentes conforme CALCULATION_SPEC. Completa registro de fuentes y reglas por fecha; verificar enero/febrero 2026 y transición 2027, no asumir cifras del prototipo. Define alcance explícito de asalariado régimen contributivo/un empleador, tratamiento por partida y redondeo. Revisión de investigación antes de codificar reglas.
- N02: implementa motor puro directo e inverso con Decimal, schemas, resultados tipados, trazabilidad y límites. Fixtures independientes y tests de tramos/topes/vigencias. No duplicar lógica en UI.
- N03: conecta inicio y rutas de salario, frecuencia y neto a bruto; panel neto, desglose, tasa efectiva, fuentes y errores. Actualización instantánea, sin enviar datos al servidor. Accesibilidad y estados inválidos.
- N04: proyección anual ordinaria por meses cubiertos, conversiones promedio explícitas, descuentos adicionales e ingresos variables solo si clasificación y retención verificadas. Regalía pendiente de etapa 04: indicar límite. Copia local de resumen básico si útil; export completo en 05.
- N05: compara fixtures con referencia oficial o cálculo independiente, tests de ida/vuelta, casos extremos y no soportados; página metodología. Revisa regresión visual, rendimiento y privacidad. No publicar reglas no verificadas.

## Gate G02
Todos los casos de referencia aprobados, discrepancias explicadas, fechas cubiertas explícitas, fuentes por partida, neto reconcilia, inverso cumple contrato, pruebas dominio y UI pasan. Revisión independiente fiscal. No avanzar si no se puede verificar regla crítica.

## Entrega y parada obligatoria
Ejecuta checks aplicables según TEST_PLAN, registra resultados reales y archivos en PROGRESS/CHANGELOG. Entrega resumen por ID, comandos y salida, evidencia visual/legal cuando aplique, hallazgos y bloqueadores, estado READY_FOR_REVIEW o BLOCKED, mensaje de commit sugerido sin atribuciones y checklist para el propietario. Solicita revisión independiente (o deja pendiente si no hay revisor). No marques APPROVED, no ejecutes el siguiente prompt y no publiques automáticamente.
