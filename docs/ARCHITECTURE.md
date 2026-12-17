# Arquitectura y decisiones técnicas

## ADR-001 — Monolito modular
Next.js App Router, React, TypeScript strict, Tailwind, shadcn/ui (componentes seleccionados), Geist mediante next/font o fuente local licenciada, Lucide, Motion, Recharts, Zod, Decimal.js, Vitest, Playwright. Usar npm y package-lock.json salvo que el repositorio ya tenga otro gestor; no mezclar. Fijar Node LTS compatible con Next/Vercel (documentar versión y engines); elegir versiones estables comprobadas durante etapa 01, no asumir latest seguro. Zustand solo si estado compartido justifica su uso. No añadir ORM, SDK de BD ni backend separado.

## ADR-002 — Sin base de datos en v1
Datos oficiales y reglas en archivos versionados; contenido Markdown/MDX estático de confianza; cálculo en navegador, localStorage opt-in para escenarios y tema. Vercel Functions tiene FS de solo lectura y /tmp efímero por instancia, por tanto no usar SQLite local persistente en producción. Si el propietario aprueba persistencia futura: evaluar SQLite/libSQL hospedado (p.ej. Turso) y Route Handlers de Next.js, costos, auth y migraciones. No crear esa integración ahora. Hobby es solo personal no comercial; verificar límites antes de activar servicios.

## Estructura orientativa
```text
src/
  app/                       # layouts, rutas, metadata, manifest
  components/{ui,layout,calculators,charts}/
  domain/{payroll,taxes,labor,simulations,regulations}/
  data/{regulations,statistics}/
  content/                   # guías y metodología
  lib/{format,storage,validation}/
  hooks/
  types/
  styles/
 scripts/data/               # ETL reproducible (fuera de runtime)
 tests/{unit,integration,e2e,fixtures}/
 docs/
 prompts/
 .github/workflows/
```
Las rutas usan slugs en español: `/`, `/calculadoras`, `/calculadoras/salario`, `/calculadoras/neto-a-bruto`, `/calculadoras/regalia`, `/calculadoras/vacaciones`, `/calculadoras/prestaciones`, `/calculadoras/horas-extras`, `/calculadoras/bonificacion`, `/calculadoras/costo-empresarial`, `/simuladores`, `/simuladores/ofertas`, `/simuladores/aumentos`, `/simuladores/poder-adquisitivo`, `/simuladores/proyeccion-anual`, `/observatorio`, `/mis-simulaciones`, `/aprende`, `/metodologia`. La página inicial reutiliza el componente salarial. Jornada nocturna se integra a horas extra con desglose. Evitar rutas duplicadas indexables; decidir canonical y metadata por contenido.

En N04, la navegación principal enlaza a `/simuladores` y tanto esa sección como el catálogo enlazan a `/simuladores/proyeccion-anual`, una ruta estática con formulario cliente. El enlace de retorno de la proyección lleva a `/simuladores`. El dominio proyecta el sueldo ordinario invocando el estimador directo por mes y acumula resultados cuantizados. La calculadora mensual comparte los controles de contexto y clasifica sus partidas en el dominio. Las entradas del formulario son temporales. S04 añade la opción de guardar una copia local.

En N05, `/metodologia` sirve una página estática enlazada desde inicio, el pie y el menú móvil. Usa referencias institucionales del registro sin recibir datos salariales.

N03 habilita las equivalencias en `/calculadoras/frecuencias`. Inicio, salario directo, inverso y equivalencias comparten un único componente cliente. Cada ruta aporta la selección inicial y mantiene el monto y la fecha en estado local de la instancia. El cálculo se basa en valores mensuales y las rutas conservan la política de indexación de la vista previa.

## Fronteras y contratos
- Server Components por defecto para layout, contenido, metadata y datasets pequeños; client boundary alrededor de formularios/tema/gráficos. No marcar toda la app `use client`.
- UI -> validación -> función pura del dominio -> resultado estructurado -> presentación. Dominio no importa React, DOM, almacenamiento ni Next. Configuración seleccionada explícitamente por fecha; reglas externas validadas antes de compilar/publicar.
- Representar montos de frontera como cadenas decimales canónicas o enteros en centavos, no floats binarios para cálculo fiscal. Decimal.js en dominio, serialización estable, Intl.NumberFormat('es-DO',{currency:'DOP',style:'currency'}) con presentación RD$ coherente. Fechas civiles `YYYY-MM-DD`, zona America/Santo_Domingo para fecha de referencia.
- Resultado incluye componentes, bases, vigencia, fuentes, advertencias, estado, redondeo; error tipado sin NaN/Infinity. Ver CALCULATION_SPEC.
- Persistencia local: una clave, `devengo:scenarios:v1`, con envoltorio `{ version: 1, scenarios: [...] }`, validación estricta Zod, máximo de 50 escenarios, nombres de 1 a 60 unidades UTF-16 tras recortar espacios y máximo de 128,000 unidades UTF-16 de JSON. Cada escenario guarda un ID local, nombre, tipo e inputs canónicos. Se guardan la fecha fiscal o el horizonte, las opciones de cálculo, el mínimo sectorial cuando se declara y las confirmaciones pertinentes. Los supuestos fijos se reconstruyen a partir del tipo de escenario v1. Los resultados se recalculan al abrir. El esquema v1 es el primero y las versiones desconocidas se conservan hasta que se confirme su borrado.
- `/mis-simulaciones` lista, abre, renombra, duplica y elimina escenarios en una frontera cliente. Cada apertura monta una copia temporal nueva con las entradas persistidas y enfoca el encabezado. Reabrir, cambiar de escenario o cerrar pide confirmación si se perderán cambios temporales. El título sigue el nombre guardado al renombrar y el formulario conserva sus entradas. El aviso de guardado se vincula a la copia de las entradas del último guardado explícito. La eliminación individual y la limpieza total piden confirmación y se limitan a la clave propia. La fecha fiscal, el identificador, el nombre y las cifras quedan fuera de la URL y las solicitudes.
- Las mutaciones releen la colección, validan el registro y reemplazan el valor en una sola escritura. Web Locks serializa las operaciones entre pestañas cuando está disponible. Como respaldo se vuelve a comprobar el valor antes de escribir. Ese respaldo no puede garantizar escrituras simultáneas entre pestañas. La lista escucha cambios de almacenamiento y la confirmación de limpieza comprueba que la colección siga siendo la que se mostró al abrir el diálogo. Los errores de acceso, cuota e incompatibilidad dejan disponibles las herramientas de cálculo. El tema y las demás claves permanecen separados.
- Laboral (L02): `src/domain/labor/` contiene fechas civiles, el escenario canónico de devengos, la regalía, las vacaciones y el adaptador anual; fuentes y parámetros en `src/domain/regulations/labor-{sources,rules}.ts`. La proyección y el comparador obtienen la regalía solo mediante `projectAnnualWithChristmas`, a partir de un escenario construido con el mismo sueldo. Las respuestas de elegibilidad de la regalía no se guardan en las simulaciones (esquema v1 sin cambios).
- L05 implementa funciones de dominio para costo patronal, provisión de regalía y meses reales verificados. Ambas vistas anuales mantienen borradores temporales por consumidor y reutilizan N04/L02. El esquema v1 conserva sus entradas existentes. La vista de meses reales se reinicia al restaurar una simulación o cambiar el contexto aplicable. [Contratos y fronteras](LABOR_L05_PREPARATION.md)
- Route Handlers solo si hay necesidad demostrada, no para cálculos que pueden ser locales. No usar APIs externas en cada interacción. Datos estáticos reproducibles y cacheables; evitar importar todo el dataset al bundle.

## Infra y seguridad
- GitHub Actions (CI sin secretos: npm ci, lint, typecheck, test, build, E2E según disponibilidad). Scripts npm coherentes. Dependabot opcional sujeto a aprobación; ningún bot de contribución IA.
- Vercel preview por rama/PR si conectado; main solo cuando propietario habilite. Sin env vars necesarias en v1; documentar configuración sin secretos. No instalar Vercel CLI ni crear recursos externos automáticamente.
- No contenido HTML arbitrario, no eval, no secretos, no analytics por defecto. Si MDX, solo contenido revisado del repositorio. CSP y headers compatibles con Next/PWA: verificar en preview, evitar políticas débiles injustificadas. Enlaces externos seguros. No almacenar datos de usuario en caché de service worker.
- Manifest/PWA en etapa 05; app shell y assets estáticos con caché versionada y estrategia de actualización verificable; no cachear resultados personalizados ni APIs privadas; mostrar versión normativa offline. No afirmar PWA offline si no se probó.

## Referencias iniciales
- https://nextjs.org/docs/app/getting-started
- https://nextjs.org/docs/app/getting-started/deploying
- https://vercel.com/docs/functions/runtimes#file-system-support
- https://vercel.com/docs/plans/hobby
Consultar documentación oficial correspondiente a versiones instaladas. Registrar decisiones posteriores como ADR con fecha, motivo, opciones descartadas y aprobación si cambia alcance.
