# PLAN — Cinco etapas incrementales

Estados: TODO, IN_PROGRESS, READY_FOR_REVIEW, BLOCKED, APPROVED (solo propietario). Todas empiezan TODO. Un prompt por etapa, múltiples subtareas internas; no saltar gates. Roles sugeridos: orquestación (coordina), arquitectura/UX, dominio/investigación, datos, frontend, QA y revisor independiente. No es obligatorio abrir 8 sesiones. No se autorizan acciones Git remotas.

| Etapa | Dependencia | Tareas | Gate | Rama / commit sugerido |
|---|---|---|---|---|
| 01 Base | ninguna | B01 inspección/scaffold; B02 tokens/layout/navegación; B03 prototipo visual; B04 scripts/CI/tests/documentación | G01 | `feat/01-foundation` / `feat: establish Devengo foundation` |
| 02 Nómina | G01 aprobado | N01 investigación y registro; N02 motor directo/inverso; N03 UI y frecuencia; N04 proyección y extras verificados; N05 pruebas y metodología | G02 | `feat/02-payroll` / `feat: add verified payroll calculations` |
| 03 Simuladores | G02 aprobado | S01 comparador; S02 aumentos/IPC/ahorro; S03 extras fiscales comprobados y comparación de vigencia; S04 escenarios locales; S05 QA | G03 | `feat/03-simulators` / `feat: add salary decision simulators` |
| 04 Laboral | G03 aprobado | L01 matriz legal; L02 regalía/vacaciones; L03 prestaciones; L04 horas/nocturna/bonificación; L05 costo empresarial e integración anual; L06 QA | G04 | `feat/04-labor` / `feat: add labor rights calculators` |
| 05 Observatorio y release | G04 aprobado | D01 catálogo/ETL; D02 observatorio; D03 aprende/metodología; D04 export/PWA/SEO; D05 auditoría y release checklist | G05 | `feat/05-observatory-release` / `feat: add salary observatory and release readiness` |

## Alcance por incremento
01: solo preview; interfaz y sistema visual completos para flujo base, sin cálculo fiscal sin validar. Navegación solo rutas disponibles o estados claramente identificados como preview. El propietario aprueba dirección visual.
02: primera funcionalidad utilizable (bruto/neto, inverso, frecuencia y proyección ordinaria, deducciones/ingresos solo verificados). No estimar regalía todavía; indicarlo. Gate fiscal antes de publicación.
03: comparaciones y toma de decisiones; guardado local opcional, no cuentas. Comparador deja extraordinarios no verificados como N/D o supuestos explícitos, nunca como dato legal.
04: herramientas laborales, costo patronal, completar regalía en proyección/comparador y bonos verificados; mantener regímenes no cubiertos deshabilitados.
05: observatorio con fuentes, educación, export, PWA, pulido y verificación final. Dos checkpoints internos (datos/contenido, luego release), sin sexto prompt. No crear contenido o gráficos ficticios por falta de datos. Producción solo tras aprobación.

## Reglas de seguimiento
Después de cada subtarea actualizar PROGRESS con estado y evidencia; después de cada etapa entregar reporte, cambios pequeños y revisables. Si se bloquea una variante, aislarla, registrar impacto y continuar solo tareas de la etapa que no dependan de ella. Si bloquea gate, no avanzar automáticamente. El propietario puede autorizar excepción documentada no crítica; nunca falsear un cálculo ni reducir privacidad. Changelog bajo Unreleased hasta decisión de release. Ver START_HERE para flujo Git y revisión.
