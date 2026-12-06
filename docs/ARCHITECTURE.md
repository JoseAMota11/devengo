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

En N04, la navegación principal enlaza a `/simuladores` y tanto esa sección como el catálogo enlazan a `/simuladores/proyeccion-anual`, una ruta estática con formulario cliente. El enlace de retorno de la proyección lleva a `/simuladores`. El dominio proyecta el sueldo ordinario invocando el estimador directo por mes y acumula resultados cuantizados. La calculadora mensual comparte los controles de contexto y clasifica sus partidas en el dominio. Los escenarios viven en el estado local de cada formulario, sin persistencia ni envío de datos salariales.

En N05, `/metodologia` sirve una página estática enlazada desde inicio, el pie y el menú móvil. Usa referencias institucionales del registro sin recibir datos salariales.

N03 habilita las equivalencias en `/calculadoras/frecuencias`. Inicio, salario directo, inverso y equivalencias comparten un único componente cliente. Cada ruta aporta la selección inicial y mantiene el monto y la fecha en estado local de la instancia. El cálculo se basa en valores mensuales y las rutas conservan la política de indexación de la vista previa.

## Fronteras y contratos
- Server Components por defecto para layout, contenido, metadata y datasets pequeños; client boundary alrededor de formularios/tema/gráficos. No marcar toda la app `use client`.
- UI -> validación -> función pura del dominio -> resultado estructurado -> presentación. Dominio no importa React, DOM, almacenamiento ni Next. Configuración seleccionada explícitamente por fecha; reglas externas validadas antes de compilar/publicar.
- Representar montos de frontera como cadenas decimales canónicas o enteros en centavos, no floats binarios para cálculo fiscal. Decimal.js en dominio, serialización estable, Intl.NumberFormat('es-DO',{currency:'DOP',style:'currency'}) con presentación RD$ coherente. Fechas civiles `YYYY-MM-DD`, zona America/Santo_Domingo para fecha de referencia.
- Resultado incluye componentes, bases, vigencia, fuentes, advertencias, estado, redondeo; error tipado sin NaN/Infinity. Ver CALCULATION_SPEC.
- Persistencia local: clave `devengo:scenarios:v1`, esquema versionado, Zod, tamaño y cantidad acotados (propuesta 50 escenarios), migración explícita, fallo recuperable y limpieza. No guardar al teclear. No usar parámetros de URL con salarios. Tema separado. No PII.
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
