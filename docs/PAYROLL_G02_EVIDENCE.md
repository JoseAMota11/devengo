# G02 — Expediente de auditoría y cierre de nómina

Fecha de corte: 2026-12-05, República Dominicana. Rama de trabajo `feat/02-payroll`, base `396e1d3`. El propietario aprobó formalmente N05, G02 y la Etapa 02 el 2026-12-05. N05 contó con 5/5 verificaciones manuales del propietario. N04 se aprobó con 14/14 comprobaciones manuales, 5/5 verificaciones visuales finales y aceptación de N04-O1 a O8.

La auditoría independiente de Claude Code emitió **PASS CON OBSERVACIONES**. Reportó 0 hallazgos críticos, 0 altos, 3 medios y 7 bajos. Reprodujo 133/133 pruebas unitarias y 19/19 E2E y reportó aproximadamente 161,794 comprobaciones matemáticas independientes sin discrepancias.

## Dictamen focalizado y aprobación

Claude Code emitió **PASS CON OBSERVACIONES** en la revisión focalizada. Los hallazgos originales M1–M3 y B1–B7 quedaron atendidos, sin hallazgos críticos, altos ni medios pendientes de corrección. El auditor reprodujo 134/134 pruebas unitarias y 21/21 E2E en Chromium, comprobó 19/19 URLs normativas accesibles durante la revisión y reportó lint, typecheck y build satisfactorios. [Matriz de resolución](../PROGRESS.md#etapa-02--correcciones-de-auditoría-g02)

| Cobertura global reproducida | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Revisión focalizada | 92.01% | 80.26% | 88.04% | 92.80% |

El propietario aceptó expresamente las seis limitaciones residuales y dejó N05, G02 y la Etapa 02 en estado `APPROVED` el 2026-12-05. La aprobación se limita al cierre de la etapa, sin certificación fiscal ni autorización de publicación.

### Limitaciones aceptadas y seguimiento

| Limitación aceptada | Seguimiento |
|---|---|
| Paridad operativa del redondeo con SUIR/IR-4 pendiente. | Cotejar con una instancia de prueba autorizada o con casos oficiales anonimizados. Los máximos observados se limitan a la muestra y las convenciones examinadas. |
| Acción constitucional TC-01-2026-0010. | Consultar el expediente y el registro de sentencias para identificar una decisión definitiva publicada y determinar su alcance. |
| Verificación pendiente con lector de pantalla real, Firefox, WebKit, Lighthouse y Vercel. | La evidencia de accesibilidad y navegador se limita a los escenarios comprobados en Chromium. Los tiempos de carga registrados corresponden al laboratorio local. |
| El modo estándar no garantiza cumplimiento del mínimo sectorial. El inverso puede devolver importes inferiores al mínimo legal. | Mantener explícita la distinción entre el mínimo declarado por la persona usuaria y el mínimo sectorial que le corresponda legalmente. |
| Nómina integral 2027 deshabilitada y aporte voluntario AFP excluido. | La cobertura operativa se limita a 2026. Cualquier ampliación exige su propia verificación normativa y operativa. |
| El implementador verificó textualmente el artículo 201.2. El auditor no reprodujo esa lectura de forma independiente. | Conservar el enlace y la trazabilidad de la lectura del implementador. El acceso a una URL y la reproducción textual son comprobaciones distintas. |

Se conservan el aviso informativo de Vite sobre la carga futura de la configuración, el aviso de Node sobre el color de consola y los límites documentales del expediente, incluido el cotejo indirecto de la Resolución 72-03. [Verificaciones e incidencias](../PROGRESS.md#etapa-02--correcciones-de-auditoría-g02)

### O2 — seguimiento de TC-01-2026-0010

- **Extracto oficial.** El expediente identifica la acción directa contra el artículo 45 de la Ley 99-25, de Presupuesto General del Estado para 2026. [Extracto del Tribunal Constitucional](https://www.tribunalconstitucional.gob.do/consultas/secretar%C3%ADa/extractos/acciones-directas-de-inconstitucionalidad/tc-01-2026-0010/)
- **Audiencia del 17 de junio de 2026.** Clave Informativa DR reportó que el expediente quedó en estado de fallo. El comunicado del Tribunal Constitucional del mismo día confirma que el pleno se reservó el fallo. [Reporte de prensa](https://claveinformativadr.com/el-tc-deja-en-estado-de-fallo-recurso-de-indexacion-salarial/), [comunicado del Tribunal Constitucional](https://www.tribunalconstitucional.gob.do/sala-de-prensa/noticias/tc-marca-un-hito-al-conocer-21-acciones-directas-de-inconstitucionalidad-en-una-sola-audiencia-p%C3%BAblica/)
- **Sentencia definitiva.** Al corte del 2026-12-05 no se localizó una sentencia definitiva publicada para ese expediente. La observación queda registrada y el seguimiento permanece abierto. [Registro oficial de sentencias](https://www.tribunalconstitucional.gob.do/consultas/secretar%C3%ADa/sentencias/)

## Expediente

| Evidencia | Ubicación |
|---|---|
| Fuentes oficiales, capítulos, vigencias, alcance y discrepancias N01–N05 | [Registro de evidencia](PAYROLL_N01_EVIDENCE.md), [registro de fuentes](../src/domain/regulations/payroll-sources.ts), [reglas y tasas](../src/domain/regulations/payroll-rules.ts), [partidas tipadas](../src/domain/regulations/payroll-additional-rules.ts) |
| Contratos, fórmulas e inverso de mínimo global | [Especificación de cálculo](CALCULATION_SPEC.md), [contratos](../src/domain/payroll/contracts.ts), [selector de vigencias](../src/domain/payroll/coverage.ts) |
| Casos esperados independientes, tramos, topes, cotizaciones y proyecciones parciales | [Fixtures N01/N04](PAYROLL_N01_FIXTURES.md), [fixtures TypeScript](../tests/fixtures/payroll-reference.ts), [casos N05](../tests/unit/payroll-registry.test.ts) y tabla inferior |
| Metodología para usuarios | [Página estática](../src/app/metodologia/page.tsx) en `/metodologia` |
| Archivos, comandos, métricas, capturas y pendientes | [PROGRESS](../PROGRESS.md#etapa-02--correcciones-de-auditoría-g02), [plan de pruebas](TEST_PLAN.md) |

## Contraste documental de parámetros oficiales

| Fuente pública | Resultado observado |
|---|---|
| [TSS, Resolución 01-2025, dispositivos primero a cuarto](https://tss.gob.do/wp-content/uploads/2026/01/reso01-2025.pdf#page=5) | Topes AFP/SFS de RD$433,496.00 / RD$216,748.00 para enero y RD$464,460.00 / RD$232,230.00 a partir del 1 de febrero de 2026. |
| [TSS, preguntas 13, 14 y 20](https://tss.gob.do/preguntas-frecuentes/) | Aportes del empleado de 2.87% para pensiones y 3.04% para salud. Confirma los topes de febrero y el registro de remuneraciones. |
| [DGII, DDG-AR1-2026-00001, dispositivo quinto](https://dgii.gov.do/legislacion/resoluciones/Documents/DDG-%20AR1-2026-00001.pdf#page=3) y [escala de retención salarial](https://dgii.gov.do/cicloContribuyente/obligacionesTributarias/principalesImpuestos/Paginas/impuestoSobreRenta.aspx) | Tramos y tasas 2026, fijos de RD$31,216.00 y RD$79,776.00, anclas inclusivas de la resolución y exención anual de RD$416,220.00. La respuesta de ayuda CA4598 muestra RD$34,700.00 como orientación mensual. Para el cálculo se usa RD$34,685.00 (RD$416,220.00 ÷ 12). |
| [DGII, respuesta CA5106](https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca5106-cules-son-los-ingresos-de-los-asalariados-que-se-encuentra-exentos-del-impuesto-sobre-la-renta-isr/65cab0193d6e2044fc4bece7) y [Guía de retenciones, p. 6](https://dgii.gov.do/publicacionesOficiales/bibliotecaVirtual/contribuyentes/retencionesRetribucionesComplementarias/Documents/2-Guia-11-Retenciones%20del%20Impuesto%20Sobre%20la%20Renta.pdf#page=6) | La DGII describe la exclusión de aportes obligatorios al aplicar el ISR y la inclusión en la retención de las comisiones y horas extra pagadas. La guía documenta el flujo IR-4/IR-3. |
| [DGII, calculadora de retenciones](https://dgii.gov.do/app/WebApps/Calculadoras/retenciones/calcretencion.htm) y [formulario IR-4](https://dgii.gov.do/herramientas/formularios/formularioDeclaraciones/Paginas/impuestosRetencionesyRetribuciones.aspx) | La consulta inicial de ambos recursos devolvió HTTP 403. Durante la auditoría independiente, Claude Code reportó HTTP 200 para la calculadora, con períodos seleccionables de 2012 a 2016 solamente. El ZIP IR-4 siguió devolviendo HTTP 403. Estos resultados de acceso son reportados por la auditoría y no aportan una salida operativa de 2026. |
| [DGII, consulta de IR-4](https://ayuda.dgii.gov.do/conversations/oficina-virtual-ofv-y-dispositivos-de-seguridad/ca3357-cmo-puedo-consultar-el-ir4-detalle-de-los-empleados-que-componen-su-ir3-a-travs-de-la-oficina-virtual/5f3c175a8cd858ce8798bbf8) y [TSS, pregunta 8](https://tss.gob.do/preguntas-frecuentes/) | La consulta operativa requiere acceso de empleador o de su representante. No se inició sesión, transmitieron identificadores ni presentaron registros. Queda pendiente cotejar las salidas operativas en una instancia autorizada de prueba o con casos oficiales anonimizados. |

### Recálculo independiente con datos sintéticos

Se transcribieron los parámetros de TSS y DGII en un cálculo separado con `decimal.Decimal` de Python. Cada aporte resulta de multiplicar la menor cifra entre el bruto y su tope por la tasa, cuantizada al centavo. La base de ISR se obtiene al restar ambos aportes; se anualiza, aplica el fijo más el marginal sobre el excedente del tramo correspondiente, se divide entre 12 y se cuantiza. Se aplicó mitad hacia arriba por ser la convención de Devengo. Los cinco casos coincidieron al centavo con el dominio. En la tabla, la tolerancia es cero.

| Fecha civil | Bruto (DOP) | AFP | SFS | Base mensual ISR | ISR | Neto |
|---|---:|---:|---:|---:|---:|---:|
| 2026-01-31 | 500,000.00 | 12,441.34 | 6,589.14 | 480,969.52 | 108,825.32 | 372,144.20 |
| 2026-02-01 | 500,000.00 | 13,330.00 | 7,059.79 | 479,610.21 | 108,485.49 | 371,124.72 |
| 2026-02-01 | 50,000.00 | 1,435.00 | 1,520.00 | 47,045.00 | 1,854.00 | 45,191.00 |
| 2026-02-01 | 50,150.00 | 1,439.31 | 1,524.56 | 47,186.13 | 1,875.17 | 45,310.96 |
| 2026-02-01 | 36,700.00 | 1,053.29 | 1,115.68 | 34,531.03 | 0.00 | 34,531.03 |

Ejemplo de cálculo de ISR para RD$50,000.00. La base anual es RD$47,045.00 × 12 = RD$564,540.00. El 15% del excedente sobre RD$416,220.01, dividido entre 12, produce RD$1,853.999875 antes del redondeo mensual.

En el caso de RD$50,150.00 la AFP antes de cuantizar es RD$1,439.305. Mitad hacia arriba da RD$1,439.31, mientras que mitad al par daría RD$1,439.30 y cambiaría el neto de RD$45,310.96 a RD$45,310.97. Es una diferencia entre dos convenciones simuladas. La regla de empate y el orden de cuantización de SUIR/IR-4 siguen sin verificación operativa. La evidencia documental y la concordancia con el recálculo sustentan la revisión de la estimación de 2026.

### Sensibilidad al redondeo reportada por la auditoría independiente

Claude Code reportó las siguientes comparaciones con la convención de Devengo en los brutos examinados de RD$0.01 a RD$900,000, con los topes de febrero de 2026. Se conservan como resultados reportados, sin reproducción propia en esta corrección.

| Convención comparada | Diferencia máxima observada | Brutos examinados con diferencia |
|---|---:|---:|
| Mitad al par | RD$0.01 | Sin porcentaje informado |
| No redondear los aportes antes del ISR | RD$0.01 | 13.67% |
| Truncamiento | RD$0.05 | 65.67% |

Los máximos observados se limitan a los datos y convenciones examinados. No constituyen una cota universal. La minimalidad del inverso se demuestra para la convención de Devengo. Con otro redondeo, el bruto estimado podría quedar por debajo del neto objetivo en la nómina real o podría existir un bruto menor que también lo alcance. El contraste operativo con SUIR/IR-4 sigue pendiente.

### Fuentes revisadas en la corrección

- **S01.** Se abrió con HTTP 200 la compilación de julio de 2020 en la Superintendencia de Bancos. La portada identifica las leyes 397-19 y 13-20. Se leyeron los arts. 15 y 17 (exención y base), 56 y 57 (aporte de pensiones y límites) y 140 y 143 (aporte de salud y tope). La búsqueda posterior en el índice del CNSS y la corroboración con la TSS no mostraron cambios aplicables a las tasas del trabajador o su base en este alcance. El Decreto 287-26 modifica el reglamento de riesgos laborales, con cotización a cargo del empleador. Los topes monetarios de 2026 se contrastan por separado con la TSS. [Compilación de la Ley 87-01](https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf), [base legal del CNSS](https://cnss.gob.do/transparencia/base-legal-de-la-institucion/base-legal-de-la-institucion-leyes/), [Decreto 287-26, art. 15](https://cnss.gob.do/wp-content/uploads/2023/06/Decreto-no.-287-26-que-modifica-el-Reglamento-de-Seguros-de-Riesgos-Laborables_1.pdf#page=15), [topes TSS](https://tss.gob.do/tss-informa-nuevos-topes-de-cotizacion-del-regimen-contributivo-del-sdss/).
- **S05–S07 y S21.** Se consultó el texto indexado oficial de las resoluciones 380-02 y 390-01. El PDF directo de la 72-03 no se pudo recuperar. Su enumeración se consultó en la cita de la 390-01 y se contrastó con la TSS. Se leyó el numeral 2 del artículo 201 en las copias indexadas del Ministerio de Trabajo, Poder Judicial y ProDominicana. El acceso directo al enlace del Ministerio devolvió HTTP 404. Las copias del Poder Judicial y ProDominicana devolvieron HTTP 200 y coincidieron byte a byte. S07 enlaza a la p. 70 del PDF del Poder Judicial. Exige autorización previa y escrita del trabajador para descontar la cuota sindical. La conclusión es sobre la autorización laboral del descuento. [Resolución 380-02](https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/18-resoluciones_sesion_380_modif.pdf#page=1), [Resolución 390-01](https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/9-Resoluciones-390-CNSS-VF.pdf#page=7), [Código de Trabajo, art. 201.2](https://poderjudicial.gob.do/wp-content/uploads/2021/06/Codigo_Trabajo.pdf#page=70).
- **Referencias tributarias.** Se leyeron los arts. 296, 299(o) y 307 en el Código Tributario y los arts. 65 y 67 en la copia DGII del Reglamento 139-98. Este último corrobora la agregación mensual de pagos gravados y el uso de la proporción de la exención anual. La resolución DGII de 2026, CA687 y el instructivo IR-3 confirman los fijos y las anclas del ejercicio. La Guía 11 menciona comisiones y horas extra como ingresos gravados. CA4598 ofrece el umbral mensual orientativo documentado arriba. El PDF presupuestario de S20 devolvió HTTP 200 en el reintento directo y la copia DGII de la Ley 30-26 devolvió HTTP 403. Se leyeron en las copias de la Consultoría Jurídica el art. 45 de la Ley 99-25, que suspende el ajuste inflacionario de la escala durante 2026, y los arts. 10–11 de la Ley 30-26. El art. 10 ubica el cambio de escala en 2027, en concordancia con el Aviso DGII 10-26. La Ley 35-26 deroga el art. 61 de la Ley 30-26 sobre un régimen sectorial distinto. [Ley 99-25, art. 45](https://www.consultoria.gov.do/api/document/3404066#page=41), [Ley 30-26, arts. 10–11](https://www.consultoria.gov.do/api/document/3405887#page=9), [Aviso 10-26](https://www.dgii.gov.do/publicacionesOficiales/avisosInformativos/Documents/2026/10-26.pdf#page=1), [Ley 35-26, art. 3](https://www.consultoria.gov.do/api/document/3406077#page=26).

## Checklist original para el revisor de G02

- [ ] Contrastar la jurisdicción, fechas, secciones y asociaciones de las fuentes con cada regla. Revisar especialmente TSS-PISO y la distinción entre mínimo sectorial declarado y salario mínimo nacional usado en topes.
- [ ] Verificar ambas vigencias TSS, los tramos publicados y la selección de un único tope y escala por cada día de 2026. Confirmar la exclusión de fechas fuera de cobertura, aunque exista una escala legal de ISR para 2027.
- [ ] Recalcular los fixtures sin usar el código bajo prueba. Revisar reconciliación al centavo, umbrales, anclas, discontinuidades y mínimos globales del inverso. Evaluar el caso de empate RD$50,150.00 y documentar cualquier divergencia operativa.
- [ ] Revisar las partidas AD-01 a AD-03, su imputación en el mes de pago, las bases contributivas y de ISR, y la cuota máxima que permite el líquido. Mantener pendiente el límite del aporte voluntario AFP.
- [ ] Revisar proyección completa y parcial, equivalentes, supuestos, fuentes y exclusiones publicadas en `/metodologia`. Confirmar que la suma acumula flujos mensuales y que la cobertura parcial omite total anual y promedio semanal.
- [ ] Repetir lint, typecheck, pruebas, cobertura, build y E2E. Revisar privacidad, navegación por teclado, ambos temas, zoom, contraste y anuncios. Considerar las limitaciones de motores de navegador y rendimiento documentadas en PROGRESS.
- [ ] Emitir dictamen fiscal y técnico independiente. Registrar discrepancias y su severidad, incluido el contraste pendiente con SUIR/IR-4. Reservar la decisión final de G02 al propietario.
