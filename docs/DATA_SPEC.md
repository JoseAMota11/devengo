# Observatorio salarial — especificación de datos

## Fuente y alcance
Primaria: BCRD, Encuesta Nacional Continua de Fuerza de Trabajo (ENCFT), https://www.bancentral.gov.do/a/d/2541-encuesta-nacional-continua-de-fuerza-de-trabajo-encft . Complementarias: https://www.bancentral.gov.do/ (IPC), https://www.one.gob.do/ (estadísticas pertinentes), https://mt.gob.do/ (salarios mínimos y resoluciones del Comité Nacional de Salarios). Usar tablas/microdatos oficiales según disponibilidad y licencia; no asumir que cada corte estadístico existe. Registrar URL específica de archivo, publicación, descarga y derechos de reutilización. No scrapeo agresivo ni APIs no documentadas. No redistribuir microdatos sensibles o no autorizados.

## Indicadores priorizados
| Indicador | Dimensiones candidatas | Condición |
|---|---|---|
| Ingreso laboral promedio | período, actividad, ocupación, sexo si existe | Definición exacta de universo y unidad; no confundir hora, mes, ingreso total y salario bruto. |
| Evolución nominal/real | período, IPC | Mismo universo, periodicidad y año base; sin empalmes arbitrarios. |
| Salario mínimo | sector, tamaño/clasificación, fecha de vigencia | Citar resolución CNS; no una tarifa universal. |
| Contexto del usuario | comparación con promedio comparable | Aclarar universo, no declarar rango/percentil si no existe distribución oficial. |
| Distribución/brechas | dimensiones disponibles | Solo con datos y metodología suficientes, ponderadores de encuesta si corresponden. |

## ETL reproducible, no parte del runtime
1. Inventario de fuentes: verificar cobertura, unidad, definiciones, revisión, licencia, fecha de acceso; crear catálogo. Descargar a carpeta raw ignorada por Git si son grandes/restringidos; preservar hash SHA-256. No subir archivos con datos identificables.
2. Python/DuckDB o script TS según formato; si se elige Python, fijar dependencias en requirements, instrucciones claras y comando reproducible. Parsear números/fechas y diccionario de columnas; no convertir faltantes a cero. No depender de recursos remotos durante build ordinario.
3. Normalizar tabla larga, conservar universo, moneda, unidad (DOP/hora, DOP/mes, índice), nominal/real, periodicidad y base. Revisar duplicados, rangos, períodos faltantes, revisiones, consistencia de agregaciones y cambios de clasificación. No calcular promedio simple de promedios sin pesos válidos.
4. Exportar JSON compacto versionado en `src/data/statistics/` y catálogo de fuentes. Reportar filas de entrada/salida, faltantes, checks, diferencias respecto a tabla oficial. Test reproducible de esquema y dataset pequeño.
5. UI: filtros válidos, períodos claros, última publicación y fecha de actualización, notas y descarga de tabla pública si permitido. Mostrar N/D ante datos ausentes. Las comparaciones de bruto/neto solo se habilitan con variable compatible. No mandar salario al servidor.

## Esquema conceptual
```json
{
  "indicatorId": "income-example",
  "period": "YYYY-Qn",
  "frequency": "quarterly",
  "dimensions": {},
  "value": null,
  "unit": "DOP/month",
  "universe": "TO_VERIFY",
  "priceBasis": "nominal",
  "sourceId": "TO_VERIFY",
  "publicationDate": null,
  "status": "missing"
}
```
Ejemplo de estructura, no registro estadístico. No publicar registros `TO_VERIFY`. Catálogo incluye definiciones, denominador, metodología de ponderación, URL, licencia, revisión y hash. Datos comparables a salario del usuario requieren mismo tipo de ingreso y periodicidad; si no, mostrar contexto separado. Salario real con IPC compatible: nominal × IPC_base / IPC_periodo; expresar año base y fuente; no usar inflación mensual como anual. Brecha porcentual identifica denominador y no infiere causalidad.

## Mantenimiento
Actualización manual reproducible, sin cron ni costos; cada revisión es un PR con diff de datos y validación. Si fuente cae, conservar última versión con fecha/aviso y no fabricar actualización. No afirmar «tiempo real». Si no se logra obtener serie usable, entregar inventario y marcar indicador no disponible; propietario aprueba el alcance reducido antes de release.
