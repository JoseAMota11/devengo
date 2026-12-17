# L01 — Matriz normativa laboral y registro de fuentes

**Corte de consulta** · 2026-12-07, America/Santo_Domingo. **Jurisdicción** · República Dominicana. **Moneda** · DOP.

**Estado** · L01 `APPROVED` por el propietario bajo validación por etapas el 2026-12-07. La revisión independiente R3 dictaminó `PASS CON OBSERVACIONES` (L02-OBS-01 y L02-OBS-02, atendidas en L02). Decisiones aprobadas: D-01, D-02 (exclusión de vacaciones), D-03, D-04 y D-07. D-05, D-06, D-08 y las 13 condiciones de L03–L05 siguen abiertas. Historial: revisión R3 `READY_FOR_REVIEW`. Las revisiones independientes de Codex [original](reviews/L01_CODEX_REVIEW.md), [R1](reviews/L01_CODEX_R1_REVIEW.md) y [R2](reviews/L01_CODEX_R2_REVIEW.md) devolvieron `BLOCKED` y se conservan sin cambios. La política de regalía (duodécima parte completa y comisiones ordinarias confirmadas) pasó la revisión R2 y no se reabre. R3 cierra los hallazgos altos H1–H3 y el medio M1 de R2. Los hallazgos de L03–L05 siguen como [condiciones bloqueantes](#condiciones-bloqueantes-por-checkpoint): esos contratos **no están listos para implementar**.

**Políticas de producto** (provisionales hasta la aprobación del propietario):
- Solo se soportan variantes verificadas.
- Se excluyen las fronteras monetarias sin resolver.
- El cálculo usa precisión completa y redondea cada componente pagadero a centavos, con mitad hacia arriba.
- L03 empieza por el desahucio lícito del empleador.
- Nunca se omite en silencio una remuneración variable.
- La paridad en vivo con el Ministerio y con SUIR queda no verificada.
- Se mantiene el bloqueo de la nómina de 2027.

[Casos de referencia](LABOR_L01_FIXTURES.md) · [Contratos propuestos L02–L05](LABOR_L01_CONTRACTS.md)

**Estados de regla.**
- **VERIFIED:** texto leído en una fuente oficial o en una copia institucional identificada que cubre la regla completa.
- **PARTIALLY_VERIFIED:** texto leído, con un aspecto pendiente de interpretación, aplicación, vigencia o calidad del texto.
- **UNVERIFIED:** sin fuente primaria leída.

Ninguna regla UNVERIFIED ni ningún caso `blocked` produce importes.

**L03 update (2026-12-07).** The [L03 dossier](LABOR_L03_PREPARATION.md) records the owner’s D-06 and cesantía D-02 decisions and L03 implementation evidence for C-L03-01 through C-L03-05. AGY R1 returned `PASS WITH OBSERVATIONS` and the owner [approved L03 R1](../PROGRESS.md#stage-04--l03-r1-owner-approval). The rows below preserve the L01 checkpoint findings.

**L04 update (2026-12-07).** The [L04 dossier](LABOR_L04_PREPARATION.md) records proposed dispositions of C-L04-01 through C-L04-04, including direct reading of Ley 116-80 art. 24(b). The bounded proposal awaits independent review and owner adoption. Historical approvals, conditions and research below are retained.

## Hallazgos principales tras R1

1. **Regalía: duodécima parte completa, sin tope ni cuarentena.** La SCJ (Tercera Sala, 28-09-2011) resolvió que la Ley 204-97 «dejó sin efecto la limitación en el pago del salario navideño que establecía el artículo 219» y confirmó una condena superior a cinco mínimos; las Salas Reunidas reiteraron ese razonamiento en 2014 (citada por R1). Para el ISR, las Salas Reunidas (15-07-2015) y la Ley 30-26, art. 33, eximen la duodécima parte aunque supere cinco mínimos. **Tensión residual:** el texto del art. 219 y el art. 36 del Reglamento no se han modificado y no se localizó jurisprudencia laboral posterior a la Ley 30-26. El resultado lleva la advertencia `art-219-textual-tension`. R2 retira la cuarentena de RD$79,301.60 de R1, que no tenía base legal.
2. **Vacaciones.**
   - La proporción del art. 179 exige contrato por tiempo indefinido y que el trabajador no complete el año «sin culpa alguna de su parte».
   - La valoración usa el salario del mes según Reglamento art. 32.d y CT art. 181 («remuneración habitual»), no el promedio anual de la cesantía.
   - La SCJ (SCJ-TS-22-1008) reconoce la proporción posterior al primer año y exige la fecha del último período disfrutado.
3. **Horas extra.** El exceso se determina por día frente a la jornada programada. El umbral de 68 h semanales solo selecciona el recargo. Se suprime el contrato basado únicamente en el total semanal.
4. **SRL.** El Decreto 287-26 (G.O. 11239, 2026-05-01) sustituye el Decreto 548-03. Su art. 16 dispone que la prima se aprueba por resolución del CNSS según la categoría de riesgo. No se localizó una tabla vigente, así que el costo patronal exige la prima notificada al empleador y, sin ella, el total queda N/D.
5. **L03 se acota** al desahucio lícito del empleador. Se excluyen los trabajadores protegidos (art. 75: arts. 26, 232, 392, suspensión y vacaciones) y las historias afectadas por la Ley 187-07. Cada derecho se marca como calculado, cero legal, ya pagado o no calculado.
6. **Ley 30-26.** Publicada en G.O. 11247 del 2026-06-19. Conforme al Código Civil art. 1, se reputa conocida el **2026-06-20 en el Distrito Nacional** y el **2026-06-21 en las provincias**.

## Registro de fuentes

**Consulta** indica quién abrió la fuente: P es el agente principal, A, B y C son los subagentes de la primera versión y R el revisor independiente. Los hashes SHA-256 corresponden a las copias descargadas el 2026-12-07. «No accesible» significa que la fuente no se presenta como consultada.

| ID | Autoridad y referencia | Fecha y vigencia | Secciones | Consulta / estado |
|---|---|---|---|---|
| L-S01 | Congreso Nacional / Poder Judicial, [Código de Trabajo, Ley 16-92](https://poderjudicial.gob.do/wp-content/uploads/2021/06/Codigo_Trabajo.pdf) | 1992-05-29. Notas de las leyes 97-97, 204-97, 25-98 y 103-99 | Arts. 26, 32, 75–86, 95, 147–165, 177–192, 203–205, 219–227, 232–233, 258–263, 309–311 y 390–392 | P, A, B. `23ff0b0b…53893`. La copia del MT citada por R (`/publicaciones/codigo-de-trabajo.pdf`) devolvió 404 a P |
| L-S02 | Ministerio de Trabajo, [Reglamento 258-93](https://transparencia.mt.gob.do/images/docs/base_legal/decretos/decreto-258-93-aplicacion-ct.pdf) | 1993, con arts. 14 y 32 modificados por el Decreto 565-99 | Arts. 14, 25–26, 32, 34 y 36–38 | A, P. `9daaa6fb…de510`. P leyó las imágenes |
| L-S02b | Poder Ejecutivo, Decreto 565-99, en la [compilación del Código y normas complementarias](https://egehid.gob.do/descarga/492/leyes/25053/ley-num-16-92-codigo-de-trabajo-de-la-republica-dominicana.pdf#page=227) | 1999-12-30 | Modifica la parte introductoria y el literal a) de los arts. 14 y 32 (remuneración por hora × horas de la jornada normal). El literal d) mensual con 23.83 no cambia | P, R. Texto con glifos desplazados, decodificado por P |
| L-S03 | Superintendencia de Bancos, [Ley 87-01 y modificaciones](https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf) | Compilación a julio de 2020 | Arts. 14, 17, 18, 56, 57, 140, 143, 199–201 | P, C. `92ee070f…7d906e9` |
| L-S04 | TSS, [Resolución 01-2025](https://tss.gob.do/wp-content/uploads/2026/01/reso01-2025.pdf) | Firma 2025-03-11. Topes desde 2025-04-01 y 2026-02-01 | Tarifas no sectorizadas, SMN, topes y CNSS 151-10 | C, R |
| L-S05 | TSS, [Preguntas frecuentes](https://tss.gob.do/preguntas-frecuentes/) | Consulta 2026-12-07 | 13, 14, 20 y 27 | C, P |
| L-S06 | CNSS, [Res. 72-03](https://dida.panel-dev-pys.ogtic.gob.do/wp-content/uploads/2024/05/Res.-CNSS-72-03-Salario-Cotizable-para-fines-de-aportes-a-la-Seguridad-Social.pdf) y su cita en la [Res. 390-01](https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/9-Resoluciones-390-CNSS-VF.pdf#page=7) | 2003-04-29/30 | Artículo único | B, C, P. `cf7ef2da…bde48`. La procedencia de la copia directa es una limitación documental |
| L-S07 | DGII, [Código Tributario, Título II](https://dgii.gov.do/legislacion/codigoTributario/Cdigo%20Tributario/Titulo2.pdf) | Anterior a la Ley 30-26 | Art. 299 g), k), l), o) | C |
| L-S08 | Congreso Nacional, [Ley 30-26](https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf) y [G.O. 11247](https://consultoria.gov.do/api/document/3405843#page=1) | Senado 2026-06-17. Cámara y Poder Ejecutivo 2026-06-18. Publicada en G.O. 11247 el 2026-06-19 | Arts. 16, 33 y 62 | C, P, R. `755b032c…720ed39`. P confirmó la fecha y la entrada en el índice de la G.O. R leyó la firma visualmente |
| L-S08b | Poder Judicial, [Código Civil, art. 1](https://transparencia.poderjudicial.gob.do/documentos/PDF/codigos/CodigoCivil.pdf#page=26) | Ley 1930 de 1949 | Ley conocida en el Distrito Nacional el día siguiente a la publicación y en las provincias el segundo día | P, R |
| L-S09 | DGII, [Aviso 10-26](https://dgii.gov.do/publicacionesOficiales/avisosInformativos/Documents/2026/10-26.pdf) | 2026-06-26 | Sin fecha propia para el art. 299 k) ni para el art. 33 | C, R |
| L-S10 | DGII, [CA5106](https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca5106-cules-son-los-ingresos-de-los-asalariados-que-se-encuentra-exentos-del-impuesto-sobre-la-renta-isr/65cab0193d6e2044fc4bece7) | Editada después de la Ley 30-26 | Exenciones y partidas gravadas del asalariado | C, R |
| L-S11 | DGII, [Consulta 19](https://dgii.gov.do/legislacion/consultas/Documents/Julio/Consulta%2019-%20ISR%20en%20salario%20de%20navidad.pdf) | Posterior al 2021-06-11 | P. 1 | C |
| L-S12 | DGII, [Ley 204-97](https://ws945695e.dgii.gov.do/legislacion/leyesTributarias/Documents/Codigo%20Tributario%20y%20Leyes%20que%20lo%20modifican%20y%20complementan/204-97.pdf) | 1997. Modificada por la Ley 30-26 | Artículo único | C |
| L-S13 | INFOTEP, [Ley 116-80](https://infotep.gob.do/wp-content/uploads/2026/03/Ley-116-80.pdf) | G.O. 9522 del 1980-01-20 | Art. 24 a) y b) | P localizó la copia oficial. Su capa de texto no es legible por máquina, así que el contenido se cotejó con la [copia SITEAL](https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/11237.pdf) (C). R reporta lectura oficial y cobro por SUIR. La página de financiamiento de INFOTEP devolvió 403 a P |
| L-S14 | DGII, [El salario de Navidad y su exención fiscal](https://dgii.gov.do/legislacion/editorialJuridico/Paginas/salario-navidad-y-exencion-fiscal.aspx) | 2022-12-08 | Exención hasta la duodécima parte. Excepciones de la Ley 5235 | A, R |
| L-S15 | Ministerio de Trabajo, [Res. CNS-03-2023](https://transparencia.mt.gob.do/images/docs/base_legal/resoluciones/CNS/2023/Resolucion%20CNS-03-2023.pdf) | 2023 | Divisor 23.83 ÷ 8 en su ámbito | B |
| L-S16 | Ministerio de Trabajo, [Calculadora](https://calculo.mt.gob.do/) y [guía de ayuda](https://calculo.mt.gob.do/files/ayuda.pdf#page=7) | — | Guía pp. 7–8 | **No accesible a P** (`curl (60)`, emisor local no verificado). R leyó la guía indexada, pero tampoco obtuvo un resultado en vivo. La guía se usa solo como referencia citada por R |
| L-S17 | Comité Nacional de Salarios, CNS-01-2025 | Escalones 2025-04-01 y 2026-02-01 | Tarifas no sectorizadas | No accesible en el MT. Montos tomados de L-S04 (TSS), corroborados por R |
| L-S18 | Congreso Nacional, [Ley 187-07 en Consultoría Jurídica](https://www.consultoria.gov.do/api/document/3347674) | Promulgada 2007-08-06 | Título y considerandos: las sumas «recibidas y aceptadas» cada año hasta el 2005-01-01 son saldo definitivo | P, R. Los artículos se extrajeron de forma incompleta: PARTIALLY_VERIFIED |
| L-S19 | SCJ, Tercera Sala, [sentencia del 28-09-2011, núm. 51](https://transparencia.poderjudicial.gob.do/documentos/pdf/BoletinJudicialIndividual/121040051.pdf#page=5) | 2011 | Ley 204-97 frente al tope del art. 219 | P, R |
| L-S20 | SCJ, Salas Reunidas, [sentencia del 15-07-2015, núm. 9](https://transparencia.poderjudicial.gob.do/documentos/pdf/BoletinJudicialIndividual/125650009.pdf#page=7) | 2015 | Exención ISR de la duodécima parte aunque supere cinco mínimos | P, R |
| L-S21 | SCJ, Tercera Sala, [SCJ-TS-22-1008](https://transparencia.poderjudicial.gob.do/consultasSCJ/documentos/pdf/BoletinJudicialIndividual/134241008.pdf#page=9) | 2022-09-30 | Vacaciones proporcionales posteriores al primer año y fecha del último período | P, R |
| L-S22 | Poder Ejecutivo, [Decreto 287-26, Reglamento del SRL](https://cnss.gob.do/wp-content/uploads/2023/06/Decreto-no.-287-26-que-modifica-el-Reglamento-de-Seguros-de-Riesgos-Laborables_1.pdf) | Dado 2026-04-27. G.O. 11239 del 2026-05-01. Deroga el Decreto 548-03 | Arts. 16–21 y 70 | P, R |
| L-S23 | Presidencia, [Nuevo reglamento del SRL](https://presidencia.gob.do/noticias/nuevo-reglamento-del-seguro-de-riesgos-laborales-amplia-cobertura-y-fortalece-derechos-de) | 2026-06-02 | El CNSS «informó la entrada en vigor». Se mantienen los aportes patronales y mejora la clasificación de riesgos | P, R |
| L-S24 | DGII, [Consulta técnica 14 de abril de 2023](https://dgii.gov.do/legislacion/consultas/Consultas%20Tecnicas%202023/Abril/Consulta%2014-Retenci%C3%B3n%20ISR.pdf#page=1) | 2023 | Comisiones | R. P descargó el PDF, pero no extrajo texto: solo se cita como referencia del revisor |
| L-S25 | SCJ, Salas Reunidas, [Boletín de julio de 2014](https://transparencia.poderjudicial.gob.do/documentos/PDF/boletines/2014/Julio.pdf#page=71) | 2014 | Reitera el desplazamiento del tope del art. 219 | R1. No releída por P en R2: referencia del revisor |
| L-S26 | Congreso Nacional, [Ley 135-11, art. 8](https://www.conavihsida.gob.do/transparencia/phocadownload/BaseLegal/Leyes/ley%20135-11.pdf#page=10) | 2011 | Ejemplo de terminación prohibida por ley especial (C-L03-01) | R1. Referencia del revisor |

Fuentes secundarias usadas solo para descubrir información: prensa sobre la reforma laboral, incluido un [reportaje de Diario Libre del 2026-10-07](https://www.diariolibre.com/amp/politica/congreso-nacional/2026/10/07/reforma-laboral-y-su-futuro-incierto-en-el-congreso-nacional/3680772) citado por R, EY, dr1.com y vLex (SCJ, 26-05-1999, citada por R para F-08).

## Matriz de reglas por herramienta

### Base común

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-ANT | CT arts. 76, 80 y 84 | Trabajo continuo, incluidas las suspensiones del art. 51, el descanso y las vacaciones. | VERIFIED. Aritmética de fechas: convención LAB-FECHA |
| LAB-FECHA | Convención (D-03) | `startDate` es el primer día de servicio y `endDate` (o la fecha de referencia) el último, ambos incluidos. La antigüedad se mide por aniversarios anclados en el día de ingreso; «N meses exactos» significa `endDate + 1 día = aniversario(N)`. **Ventana de ambigüedad:** para cada umbral relevante cuyo día de ingreso no exista en el mes destino, se calculan el aniversario ajustado (último día del mes) y el desbordado (días sobrantes en el mes siguiente). Una fecha en `[ajustado − 1 día, desbordado − 1 día]` devuelve `unsupported` (`date-convention-edge`). **Precedencia:** `invalid` > `coverage` > `date-convention-edge` > demás motivos. | Convención técnica sin referencia oficial. Fixtures DATE-01 a DATE-07 y VAC-20 |
| LAB-SDP-TERM | CT art. 85; Reglamento art. 14 modificado por el Decreto 565-99 | Preaviso, cesantía y asistencia económica: promedio de salarios de horas ordinarias del último año o fracción que vence en la fecha exacta de terminación. Mensual: Σ ÷ meses trabajados ÷ 23.83. | VERIFIED para salario mensual fijo e invariable (SDP = M ÷ 23.83). Salario variable: F-03 |
| LAB-SDP-MES | Reglamento art. 32.d; CT art. 181 | Vacaciones y participación en los beneficios: salario devengado en el mes ÷ 23.83 (remuneración habitual). El art. 32 también menciona el preaviso, pero para el preaviso prevalecen el art. 85 del CT y el art. 14 del Reglamento. | VERIFIED para salario mensual fijo. Especie y destajo excluidos |
| LAB-HORA | Reglamento art. 34.d | Hora normal = salario mensual ÷ 23.83 ÷ horas diarias de la jornada normal. | VERIFIED con jornada de 8 h y 44 h |
| LAB-SAL-ORD | CT arts. 85, 192, 219, 311 y 312; L-S06; L-S24 | Salario ordinario de horas ordinarias, sin horas extra ni participación. El art. 311 incluye las comisiones regulares de vendedores y viajantes; el art. 312 fija cuándo nace el derecho. DGII Consulta 14 (vía R1) trata las comisiones de su caso como salario para el «salario 13». | VERIFIED para comisiones ordinarias **confirmadas y devengadas** en la regalía (LAB-REG-COM). Para vacaciones y terminación, la remuneración variable sigue `unsupported` (`variable-pay`), nunca omitida |
| LAB-REDONDEO | Convención (D-04) | Precisión completa. Cada componente pagadero se redondea a centavos con mitad hacia arriba y el total es la suma de los componentes mostrados. | Sin paridad verificada con el Ministerio ni con SUIR |

### Regalía pascual (salario de Navidad) — L02

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-REG-BASE | CT art. 219; Reglamento art. 37 | Duodécima parte del salario ordinario devengado en el año calendario. Excluye horas extra y participación. Se usan solo los salarios efectivamente devengados, incluidos los meses parciales, separados de los salarios proyectados. | VERIFIED |
| LAB-REG-COM | CT arts. 219, 311 y 312; L-S24 (vía R1) | Las comisiones ordinarias confirmadas por el usuario como salario devengado del mes entran en la base. Incentivos no clasificados o comisiones disputadas: `unsupported` (`unclassified-variable-pay`). Independiente de la cobertura de vacaciones y L03. | PARTIALLY_VERIFIED (comisiones del art. 311 verificadas; otras ordinarias por calificación del usuario) |
| LAB-REG-PAGO | CT arts. 220–221 | Se paga a más tardar el 20 de diciembre, aunque el contrato haya terminado antes y sea cual fuere la causa. Al terminar el contrato, el empleador entrega una constancia escrita de la suma. | VERIFIED. Se corrige la regla de pago en la terminación del borrador |
| LAB-REG-TOPE | CT art. 219; Reglamento art. 36; Ley 204-97; L-S19; L-S20; SCJ SR 2014 (vía R1); Ley 30-26 art. 33 | Sin tope: duodécima parte completa de lo devengado (lectura SCJ). | **PARTIALLY_VERIFIED con tensión textual documentada.** Se calcula para el caso ordinario verificado con advertencia `art-219-textual-tension`. Pagos por encima de la duodécima parte y elegibilidad no verificada: excluidos |
| LAB-REG-REAL | CT arts. 219–221; Reglamento art. 37 | Escenario canónico de filas de devengo con intervalo civil cubierto (dentro de un mes), clase `actual` o `forecast` y cero confirmado explícito. Las filas reales cubren exactamente el empleo de 2026 hasta `actualCutoff`, sin huecos, solapes ni días fuera del empleo o posteriores al corte; con salida, el corte es la salida. En v1 el pronóstico solo admite meses cerrados. Resultados separados: `accrued` (real ÷ 12), `annual` (año cubierto, con base `actual` o `actual+forecast`, o `annual-incomplete`) y `payable` (sobre `accrued`). | Convención de producto |
| LAB-REG-DUP | CT arts. 220–221 | Historial de pago: `none-paid`, `partially-paid` (importe verificado menor que `accrued`), `fully-paid` o `unknown`. Salida: `due`, `partially-paid`, `already-paid` o `unknown` (N/D), nunca cero por omisión. | Convención de producto |
| TAX-REG-ISR | CT art. 222; Ley 204-97; Ley 30-26 art. 33; L-S20 | Exenta de ISR hasta la duodécima parte, aunque supere cinco mínimos. | VERIFIED para el importe legal. Pagos mayores: excluidos |
| TSS-REG | L-S06; L-S05 pregunta 20 | No cotizable. | PARTIALLY_VERIFIED por exclusión de una lista expresa |
| LAB-REG-EXC | CT art. 263; Ley 5235 art. 7 (vía L-S14); CT art. 733 | Doméstico (régimen propio), contratos por tiempo determinado, obra y destajo con excepciones propias. | Excluidos de v1 sin negar el derecho |

### Vacaciones — L02

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-VAC-DIAS | CT arts. 177–178 | 14 días de salario ordinario con al menos 1 año continuo y no más de 5. 18 días con al menos 5 años. | VERIFIED. Exactamente 5 años: `blocked` (F-05) |
| LAB-VAC-PROP | CT arts. 179–180 | Contrato por tiempo indefinido y año no completado «sin culpa alguna de su parte»: proporción si el servicio es mayor de 5 meses, según la escala de 6 a 12 días. | VERIFIED. v1 solo considera acreditada la elegibilidad en la terminación por desahucio del empleador. Otras causas: `unsupported` |
| LAB-VAC-POST | L-S21 | Si dura más de un año, la proporción se mide desde el último período disfrutado hasta la terminación. | VERIFIED como derecho. Excluido de v1 por falta de hechos, y se muestra como «no calculado», nunca como cero |
| LAB-VAC-COMP | CT arts. 182 y 184 | La compensación por vacaciones adquiridas no disfrutadas se paga sea cual fuere la causa. Valor = días × remuneración mensual habitual ÷ 23.83. | VERIFIED para un período adquirido completo con sueldo fijo. Varios períodos pendientes: no calculado |
| LAB-VAC-PER | CT arts. 177–178, 181, 182 y 184 | Fecha de referencia obligatoria (terminación o evaluación durante el empleo). Cada período pendiente coincide con un año de servicio anclado y está **completo a esa fecha**. Su uso se declara como `wholly-unused`, `partially-used` con días restantes verificados, o `unknown` (no disponible). Solo régimen ordinario. Durante el empleo, el resultado es remuneración de vacaciones que sustituye el salario; en la terminación, compensación en efectivo. Días según la antigüedad al cierre del período; exactamente 5 años `blocked` D-02. | VERIFIED para la regla de días. Identificación y uso del período: convención de producto |
| LAB-VAC-HAB | Reglamento art. 32.d; CT art. 181 | Se usa la remuneración mensual habitual declarada, no el último pago parcial de la salida. | VERIFIED para sueldo fijo |
| LAB-VAC-PAGO | CT art. 181 | Las vacaciones disfrutadas sustituyen el salario del período. | VERIFIED. No son ingreso adicional |
| TAX-VAC | L-S10; L-S06 | Gravadas por ISR y cotizables. | VERIFIED |

### Preaviso, cesantía y derechos en la terminación — L03

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-DES-ELEG | CT arts. 26, 75, 232, 392 | El desahucio del empleador no surte efecto durante la garantía del art. 26, una suspensión por causa del trabajador, las vacaciones, la gestación y hasta tres meses después del parto (art. 232), ni con fuero sindical (art. 392). | VERIFIED. Si se declara alguna de esas situaciones o no se sabe: `unsupported` (`desahucio-without-effect`) |
| LAB-PRE-PLAZOS | CT art. 76 | 7 días de 3 a 6 meses incluidos. 14 días si excede 6 meses y no es mayor de 1 año (incluye exactamente 1 año). 28 días después de 1 año. | VERIFIED. F-07 resuelto para el preaviso |
| LAB-PRE-PAGO | CT arts. 79 y 85 | Preaviso omitido: días × SDP-TERM. Art. 79 also requires substitute indemnity for insufficient notice. | VERIFIED for omission. Insufficient-notice valuation remains unavailable in the proposed L03 scope. |
| LAB-CES-DIAS | CT art. 80 | 6 días (≥3 a ≤6 meses), 13 días (≥6 meses a ≤1 año), 21 días por año (≥1 a ≤5 años) y 23 días por año (≥5 años). Fracción mayor de 3 meses según los ordinales 1 y 2. | VERIFIED fuera de las superposiciones. Exactamente 6 meses, 1 año, 5 años, o un resto de exactamente 6 meses: `blocked` (F-07) |
| LAB-CES-23 | CT art. 80.4; SCJ No. 67 (1999-05-26), B.J. 1062 | Más de 5 años: 23 días por cada año completo, más la regla de la fracción. | Primary judgment located in L03 preparation. It discusses longer tenure and leaves the exact boundaries unresolved. |
| LAB-CES-PRE92 | CT art. 80 | Años anteriores a 1992-05-29: 15 días por año. | Excluido |
| LAB-CES-187 | L-S18 | Sumas «recibidas y aceptadas» cada año hasta el 2005-01-01 como saldo definitivo. | PARTIALLY_VERIFIED. Con ingreso antes del 2005-01-01: `unsupported` salvo que se declare que no hubo liquidaciones anuales. Si no se sabe, `unsupported` |
| LAB-ASIST, LAB-ART95, LAB-ART86 | CT arts. 82, 95.3 y 86 | Asistencia económica, indemnización procesal y penalidad por retraso. | VERIFIED. Excluidas del cálculo y mencionadas en el texto |
| LAB-DER-ESTADO | Convención | Estado de cada derecho: `calculated` (incluye cero legal con su motivo), `already-paid`, `not-calculated` (falta un hecho o la variante está excluida) o `blocked`. El total se rotula «subtotal de componentes calculados» si alguno no está calculado. | Convención de producto |
| TAX-PREST | CT art. 86; CT art. 299 k) y Ley 30-26 art. 16 | Preaviso y cesantía legales exentos y no cotizables. La asistencia económica es exenta desde 2026-06-20 (Distrito Nacional) o 2026-06-21 (provincias). | VERIFIED para el preaviso y la cesantía legales. Asistencia económica anterior a esas fechas y excedentes: excluidos |

### Horas extra, jornada nocturna y descanso — L04

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-JOR-ORD / LAB-JOR-EXCL | CT arts. 147–150; Reglamento art. 25 | Jornada del contrato, como máximo 8 h y 44 h. Excluidos: art. 150 e intermitentes. | VERIFIED |
| LAB-HEX-DIA | CT arts. 147, 156 y 203 | Hora extra = cada hora o fracción trabajada en exceso de la jornada programada del día. Un día no programado cuenta entero como exceso. No hay compensación entre días. | VERIFIED para el exceso diario. La falta de compensación entre días es la lectura textual y queda como convención revisable |
| LAB-HEX-35 / LAB-HEX-100 | CT art. 203 | 35 % hasta 68 h semanales y 100 % para las horas extra trabajadas después de la hora 68 de la semana, en orden cronológico. Dentro de cada día, las horas programadas van antes que el exceso. | VERIFIED para los recargos. Asignación cronológica: convención |
| LAB-HEX-PRE | Convención | Modo alternativo: horas ya clasificadas al 35 % y al 100 %, sin repetir horas del modo diario. | Convención de producto |
| LAB-HEX-LIM | CT arts. 153–155 | 80 h trimestrales en caso de aumento extraordinario de trabajo. | VERIFIED. **No evaluado**: el contrato semanal no tiene historial. Se informa `quarterlyLimit: "not-assessed"` |
| LAB-NOC-15 | CT arts. 149 y 204; Reglamento art. 34 | Turno ordinario íntegramente nocturno (21:00–07:00), sin horas extra: recargo 15 % × hora normal, como prima bruta separada. | VERIFIED. Turnos mixtos, turnos reputados nocturnos y horas extra nocturnas: excluidos (F-12) |
| LAB-DES-100 / LAB-FER-100 | CT arts. 164, 165 y 205 | «Aumentado en un ciento por ciento» = 200 % bruto, del que 100 % es incremental si la base ya se pagó. | VERIFIED para la tasa (F-13). Excluido en v1 por las opciones y superposiciones |
| TAX-HEX | L-S10; L-S06 | Gravadas por ISR y no cotizables. La prima nocturna ordinaria no tiene clasificación verificada en nómina. | VERIFIED para las horas extra. Prima nocturna: no transferible a N04 |

### Participación en los beneficios — L04

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| LAB-BON-ELEG | CT arts. 223, 224, 226 y 227 | Trabajadores por tiempo indefinido en empresas no exceptuadas. Fondo del 10 % de los beneficios netos anuales. Pago entre 90 y 120 días tras el cierre del ejercicio. | VERIFIED |
| LAB-BON-TOPE | CT art. 223; Reglamento art. 38 a)–d) | Antigüedad valorada al cierre del ejercicio o en la salida. Menos de 1 año: Σ salarios ordinarios del ejercicio ÷ 12 ÷ 23.83 × 45. De 1 año a menos de 3: salario del mes ÷ 23.83 × 45. 3 años o más: × 60. Salida con 3 años o más: Σ ejercicio ÷ 12 ÷ 23.83 × 60. | VERIFIED |
| LAB-BON-PRORR | Reglamento art. 38.e | Participación = fondo ÷ Σ topes × tope individual, como máximo el tope. Fondo declarado en cero: estimado 0.00. Fondo no declarado: solo el tope. Tope individual mayor que Σ topes: `invalid`. | VERIFIED. Requiere datos de la empresa |
| TAX-BON | L-S10; L-S06; L-S13 | Gravada por ISR y no cotizable. INFOTEP retiene al trabajador 0.5 %, que no es costo patronal ni deducción de ISR. | VERIFIED (ISR) y PARTIALLY_VERIFIED (INFOTEP, por la copia legible) |

### Costo empresarial — L05

| ID | Fuente | Regla | Estado |
|---|---|---|---|
| EMP-AFP-PAT / EMP-SFS-PAT | L-S03 arts. 56, 57, 140 y 143 | 7.10 % y 7.09 % sobre la base cotizable con topes AFP y SFS. | VERIFIED |
| EMP-SRL-I | Ley 87-01 art. 199; Decreto 548-03 (art. 21 según R) | Hasta la vigencia del Decreto 287-26: cuota fija de 1 % más una variable por categoría. | PARTIALLY_VERIFIED. P no leyó el 548-03 |
| EMP-SRL-II | L-S22 arts. 16–21 y 70; L-S23 | Desde la vigencia del Decreto 287-26: prima por categoría de riesgo, aprobada por resolución del CNSS, con tope fijo del CNSS. Las categorías y el catálogo los fija el Ministerio de Trabajo. | VERIFIED para el marco. No se localizó una tabla vigente. Fecha de transición: F-19 |
| EMP-SRL-PRIMA | Política (D-05) | El usuario declara la tasa total SRL notificada para el mes. Sin ella, SRL y el costo total quedan N/D. Solo se valida el rango técnico (0 < tasa ≤ 1.6 %, el límite legal de 1 % + 0.6 %), no la legalidad de la tasa notificada. | Política provisional |
| EMP-SRL-TOPE | L-S03 art. 201 y nota 49; L-S04 | 4 SMN: RD$86,699.20 hasta el 2026-01-31 y RD$92,892.00 desde el 2026-02-01. | VERIFIED |
| EMP-INFOTEP-1 | L-S13 art. 24 a); L-S05 pregunta 20 | 1 % del empleador con fines de lucro sobre el Salario INFOTEP (salario ordinario + comisiones). Se cobra por SUIR según R. | VERIFIED para la tasa. Canal: PARTIALLY_VERIFIED |
| EMP-PROV | CT arts. 219 y 181 | Provisión separada de regalía = duodécima parte mensual, con el mismo estado del derecho anual y sin umbral (C-L05-03). Las vacaciones disfrutadas ya están en el salario y no se provisionan aparte. La bonificación no se estima. | Corrige el doble conteo del borrador |

## Matriz de cobertura

La cobertura es 2026: las fechas de devengo, pago, terminación o costo deben estar en `[2026-01-01, 2027-01-01)`. La participación cubre el ejercicio civil 2026 aunque se pague en 2027. 2027 queda `unsupported` y se mantiene el bloqueo fiscal de 2027.

| Herramienta | Soportado (provisional) | Excluido o bloqueado |
|---|---|---|
| Regalía | Empleo privado no sectorizado por tiempo indefinido; sueldo fijo y comisiones ordinarias confirmadas en filas canónicas con cobertura exacta hasta el corte; pronóstico de meses cerrados; historial de pago de cuatro estados; duodécima parte completa sin umbral | Incentivos no clasificados, comisiones disputadas, sectorizados, doméstico, tiempo determinado, obra y destajo, pagos mayores por acuerdo, pronóstico a mitad de mes, huecos o ceros sin confirmar |
| Vacaciones | Régimen ordinario; un período adquirido completo a la fecha de referencia, sin usar o con días restantes verificados, con historial completo; proporción del primer año en desahucio del empleador; remuneración habitual fija; evaluación durante el empleo o en la terminación | Período cuyo cierre completa exactamente 5 años (D-02), proporción posterior al primer año, varios períodos, uso o historial desconocido, otras causas para la proporción, variables, regímenes especiales y bordes de fecha ajustados |
| Preaviso y cesantía | Desahucio lícito del empleador, contrato por tiempo indefinido, sin protección del art. 75, servicio desde 1992-05-29 y, si el ingreso es anterior a 2005, sin liquidaciones anuales | Fronteras de cesantía, bordes de fecha ajustados, despido, dimisión, art. 95.3, asistencia económica, jubilación, variables |
| Horas extra | Jornada de 8/44, entrada diaria (programada y trabajada) u horas preclasificadas | Personal del art. 150, otras jornadas, turnos mixtos o reputados nocturnos, horas extra nocturnas, descanso semanal y feriados, límite trimestral (no evaluado) |
| Nocturna | Turno ordinario íntegramente nocturno | Ver horas extra |
| Bonificación | Tope y, opcionalmente, prorrateo con datos declarados, para el ejercicio 2026 | Empresas exceptuadas, contratos no indefinidos, pago real sin fondo |
| Costo empresarial | Meses de 2026 con prima SRL notificada, INFOTEP con fines de lucro y provisión de regalía | Prima desconocida (N/D), entidades sin fines de lucro, regímenes especiales |

## Integración anual sin doble conteo

1. **Proyección y comparador (L02).** `projectAnnualWithChristmas` recibe un único escenario canónico de 2026 y deriva de él la nómina ordinaria (F04) y la regalía; no acepta regalías calculadas por separado. `complete` exige empleo en todo el año, filas de mes completo uniformes sin comisiones y doce meses cubiertos (reales, pronosticados o ambos). Si faltan meses sin pronóstico, el resultado es `partial`. Usa el derecho anual (`annual`), nunca el saldo pendiente. La regalía va en una línea separada y no entra en la base ISR mensual. El horizonte móvil es `unsupported`.
2. **Vacaciones.** Las disfrutadas no suman nada porque están dentro del salario. La compensación de una terminación pertenece a L03.
3. **Horas extra.** Solo el importe de horas extra confirmado se transfiere a `paid-overtime` de N04, por acción explícita del usuario. Si ya existe un importe, se debe elegir reemplazarlo. No se suma automáticamente. La prima nocturna no se transfiere.
4. **Bonificación.** El derecho del ejercicio se mantiene separado del pago en efectivo del año siguiente. No entra en la proyección.

## Disposición de hallazgos

| ID | Severidad R | Disposición R1 |
|---|---|---|
| Alto 1, F-18, D-01 | Alta | R1: se eliminan el tope duro y el selector de mínimo. R2: se retira la cuarentena; duodécima parte completa con tensión textual documentada. REG-06, REG-07B, INT-02 e INT-04 pasan a `ok` |
| Alto 2, F-03, F-06 | Alta | Elegibilidad del art. 179, valoración por salario del mes, derecho posterior al primer año reconocido pero no calculado, estados por derecho. VAC-11 corregido |
| Alto 3, F-11 | Alta | Entrada diaria o preclasificada, exceso diario, umbral cronológico de 68 h, límite trimestral declarado no evaluado |
| Alto 4, D-05 | Alta | SRL versionado (EMP-SRL-I/II), prima notificada obligatoria o N/D. INFOTEP con fuente oficial y retención del 0.5 % fuera del costo |
| Alto 5, D-06 | Alta | L03 limitado al desahucio lícito. Protecciones del art. 75, Ley 187-07 por hechos, estados por derecho |
| Medio 1 | Media | Fechas separadas de devengo, pago (20 de diciembre) y constancia. Devengado frente a proyectado e importe ya pagado |
| Medio 2 | Media | Contratos de integración y transferencia a N04 corregidos. Provisión de vacaciones eliminada. Prima nocturna separada |
| Medio 3 | Media | Elegibilidad por ejercicio, valoración al cierre o salida, fondo cero frente a fondo ausente, agregado inválido, art. 38.d |
| F-01 | — | Sigue abierto. Paridad en vivo no verificada. La alternativa es la guía (vía R), los casos Decimal y la SCJ (D-08) |
| F-02, D-03 | — | LAB-FECHA definida. Bordes ajustados excluidos |
| F-04, D-07 | — | R2: comisiones ordinarias confirmadas soportadas en la regalía (LAB-REG-COM). Vacaciones y L03 siguen con `unsupported` explícito ante variables. F-20 resuelto para este alcance |
| F-05 | — | Abierto: exactamente 5 años en vacaciones `blocked` |
| F-07, D-02 | — | Preaviso: 7 días a 6 meses y 14 días a 1 año. Cesantía: 6 meses, 1 año, 5 años y resto de 6 meses `blocked`. Estados unificados |
| F-08 | — | Adoptado: 23 días por año desde más de 5 años |
| F-09, F-10 | — | Alcance de producto (8/44, desahucio) |
| F-12, F-13 | — | Turno nocturno puro soportado. Resto excluido. Tasa de descanso y feriado aclarada (200 % bruto) |
| F-14 | — | Resuelto: G.O. 11247, Código Civil art. 1 |
| F-15 | — | Copia oficial localizada. Retención del 0.5 % separada |
| F-16 | — | Limitación documental conservada |
| F-17 | — | Parcial. Sin reforma promulgada localizada. R reporta caducidad en julio, reintroducción en agosto y retiro posterior. Revisar el SIL y la Gaceta antes del release |
| F-19 (nuevo) | Media | SRL: la G.O. es del 2026-05-01 (con el Código Civil art. 1 sería efectiva el 2/3 de mayo) y Presidencia comunica la entrada en vigor el 2026-06-02. No afecta al cálculo porque la prima se declara. Solo afecta la atribución de la fuente |
| F-20 (nuevo) | Baja | Reglamento art. 32 menciona el preaviso y el art. 14 lo regula con el promedio anual. Prevalecen CT art. 85 y Reglamento art. 14. Idéntico con sueldo fijo |

## Cierre de bloqueadores L02 (R2)

| Hallazgo R1 | Corrección R2 | Estado |
|---|---|---|
| Cuarentena de RD$79,301.60 sin base legal (Alto 1, D-01) | Retirada. Duodécima parte completa con advertencia `art-219-textual-tension`. L05 ya no aplica umbral a la provisión | Cerrado, pendiente D-01 |
| Comisiones ordinarias para la regalía (D-07) | LAB-REG-COM: comisiones confirmadas en la base; incentivos no clasificados `unsupported`. REG-11 = 30500.00 | Cerrado, pendiente D-07 |
| La regalía puede convertir hechos desconocidos o proyectados en saldo (Alto nuevo, Medio 1) | LAB-REG-REAL y LAB-REG-DUP: `actual`, `forecast` y `payable` separados, `actualCutoff`, sin solapamiento, devengos hasta la salida confirmados, elegibilidad por tipo de empleo, historial de pago de cuatro estados (`unknown` → payable N/D) | Cerrado |
| Un conteo de períodos no elige 14 o 18 días (Alto nuevo, Alto 2) | LAB-VAC-PER: período identificado por fechas de acumulación; historial de acumulación separado de las fechas de disfrute; historial incompleto `unsupported` | Cerrado |
| Pago parcial final frente a remuneración habitual | LAB-VAC-HAB: remuneración habitual declarada aparte (VAC-16) | Cerrado |
| Regalía no ligada a la oferta (Medio 2) | Vínculo por datos de la oferta y los meses; proyección con `forecast`, nunca con `payable` (INT-04B, INT-09) | Cerrado |
| Elegibilidad de regalía y vacaciones exigible desde L03 | Los contratos L02 validan sus propias condiciones; L03 los reutiliza sin sustituir la validación | Cerrado |
| Fechas: DATE-01 sin último día, DATE-02 fuera de cobertura, DATE-03 sin lados | Fixtures reescritos con ventana de ambigüedad y precedencia de estados | Cerrado, pendiente D-03 |

## Cierre de hallazgos R2 (R3)

| Hallazgo R2 | Corrección R3 | Contraejemplo comprobado | Estado |
|---|---|---|---|
| H1 · Una fila mensual no hace cumplir el corte civil; un mes ausente pasa | Filas canónicas con intervalo civil, cobertura exacta del empleo hasta el corte, cero confirmado frente a ausente, sin solapes ni días fuera del empleo o posteriores al corte, corte igual a la salida, pronóstico solo de meses cerrados. Estado de saldo `already-paid` representable | REG-10C (agosto completo con corte el 14) → `invalid`; REG-18 (julio ausente) → `invalid` en lugar de 27500.00 silencioso; REG-19 (cero confirmado) → 27500.00; REG-15B → `unsupported`; REG-09B → `already-paid` | Cerrado |
| H2 · Un período anclado puede no estar adquirido | Fecha de referencia obligatoria; `accrualEnd ≤ R`; régimen ordinario exigible; uso del período `wholly-unused`, `partially-used` o `unknown`; remuneración durante el empleo separada de la compensación en la terminación; base habitual conservada | VAC-19 (período 2026 con salida el 2026-06-30) → `invalid`; VAC-20 borde estricto de 5 meses; VAC-21/21B/21C; VAC-22; VAC-23/23B | Cerrado |
| H3 · El adaptador anual no puede verificar la oferta | Fuente única: el adaptador deriva la nómina ordinaria y la regalía del mismo escenario; resultados tipados `invalid`, `unsupported`, `complete` y `partial`; caso totalmente real sin pronóstico; usa el derecho anual, nunca el saldo | INT-04B → `invalid` (`unexpected-field`); INT-01B (12 meses reales) → 592292.00; INT-09 corregido con el escenario de REG-15; INT-10 → `partial` | Cerrado |
| M1 · Compuertas contradictorias | La tabla de compuertas por checkpoint es autoritativa; se elimina la frase global; el adaptador anual se asigna a L02; LAB-FECHA, contratos y DATE alineados con la ventana y la precedencia; exclusión D-02 de 5 años conservada; las 13 condiciones siguen aisladas en L03–L05 | DATE-01 a DATE-07 | Cerrado |

## Condiciones bloqueantes por checkpoint

Mientras sigan abiertas, los contratos del checkpoint **no están listos para implementar**. Proceden de la [revisión R1](reviews/L01_CODEX_R1_REVIEW.md).

| ID | Checkpoint | Condición abierta |
|---|---|---|
| C-L03-01 | L03 | Declaración genérica local de terminación prohibida o disputada por otras leyes (p. ej. Ley 135-11 art. 8), sin diagnóstico médico; `unknown` → no disponible |
| C-L03-02 | L03 | Historial de pago por componente: `fully-paid`, importe verificado o `unknown` (sustituye los booleanos) |
| C-L03-03 | L03 | Motivo obligatorio para el cero legal; completitud y totales derivados de los estados de componentes |
| C-L03-04 | L03 | Superposiciones de cesantía (6 meses, 1 año, 5 años, resto de 6 meses) excluidas hasta D-02 |
| C-L03-05 | L03 | Preaviso insuficiente (PRE-09) no verificado: condicional o no disponible |
| C-L04-01 | L04 | Cierre de la semana laboral (art. 147: sábado a mediodía salvo excepción), días no laborables, descanso real y feriados; la entrada diaria debe cubrir la semana completa |
| C-L04-02 | L04 | Tratamiento de las horas programadas después de la hora 68 (art. 203.2): HEXD-04 5311.06 frente a 5625.79 |
| C-L04-03 | L04 | HEXD-07 e INT-05: vínculo condicional hasta resolver C-L04-01 |
| C-L04-04 | L04 | Participación: servicio solapado con el ejercicio civil 2026, agregado positivo y coherente para fondo no nulo, retirar el insumo de neto (neto 2027 siempre N/D); INFOTEP 0.5 % disponible (BON-13 = 113.30) |
| C-L05-01 | L05 | F-19: atribución de régimen SRL `unresolved` permitida en el mes de transición, con la prima notificada confirmada |
| C-L05-02 | L05 | Rango de la tasa SRL total coherente con la cuota fija de 1 % del art. 199 (rechazar p. ej. 0.50 %) |
| C-L05-03 | L05 | Provisión de regalía sin umbral, con el mismo estado del derecho anual y reconciliación por diferencias acumuladas (EMP-11) |
| C-L05-04 | L05 | Casos de transición SRL y de tasa por debajo de la cuota fija |

## Incertidumbres jurídicas restantes

1. Tensión textual del art. 219 frente a la SCJ, sin jurisprudencia laboral posterior a la Ley 30-26 (D-01; el cálculo sigue la SCJ).
2. Superposiciones del art. 80 (6 meses, 1 año, 5 años, resto de 6 meses) y del art. 177 (5 años).
3. Valoración de comisiones y remuneración variable fuera del art. 311.
4. Cómputo de fechas en fin de mes y 29 de febrero.
5. Prima SRL vigente y fecha exacta de transición del Decreto 287-26.
6. Acumulación de recargos nocturnos y de horas extra, y clasificación de la prima nocturna en nómina.
7. Estado oficial de la reforma laboral.
8. Paridad en vivo con la calculadora del Ministerio y con SUIR.

## Decisiones del propietario

**2026-12-07.** Aprobadas para L02: D-01, D-02 (exclusión de 5 años en vacaciones), D-03, D-04 y D-07. Pendientes: D-05 (L05), D-06 y la parte de cesantía de D-02 (L03) y D-08 (G04). Lista original:

- **D-01:** aprobar la duodécima parte completa sin umbral, con la tensión del art. 219 documentada (recomendación R1).
- **D-02:** mantener `blocked` las superposiciones de cesantía y vacaciones.
- **D-03:** aprobar LAB-FECHA con la ventana de ambigüedad y la precedencia de estados.
- **D-04:** aprobar el redondeo por componente y el total como suma mostrada.
- **D-05:** aprobar la prima SRL notificada obligatoria y N/D en su ausencia.
- **D-06:** aprobar L03 solo con desahucio lícito.
- **D-07:** aprobar comisiones ordinarias confirmadas en la regalía y `unsupported` explícito para variables en vacaciones y L03.
- **D-08:** aceptar la alternativa documentada para G04 en casos limpios.

**2026-12-17 — D-05 adoptada para L05.** Confirmación de la tasa total por empleador y mes, rango técnico inclusivo de 1.00%–1.60% y N/D para SRL y el costo total en ausencia de confirmación. El mes de aplicación operativa en SUIR sigue sin verificarse. [Contrato y condiciones adoptadas](LABOR_L05_PREPARATION.md)

**Asignación por checkpoint.** L02: D-01, D-02 (exclusión de 5 años en vacaciones), D-03, D-04 y D-07. L03: D-06 y la parte de cesantía de D-02. L05: D-05. G04: D-08.
