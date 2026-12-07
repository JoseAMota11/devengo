# PROGRESS — Registro vivo

Fecha inicial: 2026-12-05. Última actualización: 2026-12-06. Etapa 01 aprobada e integrada en main mediante PR #1 (merge 396e1d3), con 2/2 checks de GitHub Actions exitosos. El propietario aprobó formalmente N05, G02 y la Etapa 02 el 2026-12-05. N01 y N02 están cerrados. N03 y N04 cuentan con aprobación del propietario.

| Etapa | Estado | Evidencia | Aprobación propietario |
|---|---|---|---|
| 01 | APPROVED | B01–B04 + 17/17 hallazgos resueltos + revisión diferencial final Claude Code (`PASS CON OBSERVACIONES`, recomienda aprobar `G01`: 23/23 unitarias, 6/6 E2E, `npm ci`, lint, typecheck, build, `npm audit` 0 vulnerabilidades) + `G01-R18` mitigado por validación manual en Edge + cierre `O1`, `O3`, `O5` | Aprobado — 2026-12-05 |
| 02 | APPROVED | N01 y N02 cerrados. N03 a N05 `APPROVED`. G02 `APPROVED` tras auditoría independiente y revisión focalizada con `PASS CON OBSERVACIONES`. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md) | Aprobación explícita del propietario — 2026-12-05 |
| 03 | APPROVED | S01–S05 `APPROVED`. S05 obtuvo `PASS` independiente y G03 obtuvo `PASS CON OBSERVACIONES`, con 10/10 criterios y 8/8 comprobaciones independientes de navegador. [Cierre de la etapa 03](#etapa-03--aprobación-formal-de-s05-y-g03) | S01–S05 y G03 aprobados por el propietario. Cierre de etapa — 2026-12-06. |
| 04 | TODO | — | pendiente |
| 05 | TODO | — | pendiente |

## Estado actual
Etapa 03 cerrada documentalmente en `feat/03-simulators`, base `3e62fab`. La implementación está en `bbbfb90`. S01–S05 y G03 están `APPROVED` por decisión del propietario. La etapa 04 sigue `TODO`. Las herramientas permanecen en vista previa.

## Registro por tarea (añadir entradas, no borrar historial)
- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / B01
- Estado y alcance real: Completada (`IN_PROGRESS` de etapa). Scaffold no destructivo de Next.js 16.5.0 (App Router, Turbopack), React 19.3.1, TypeScript 5.9.3 (`strict` + `noUncheckedIndexedAccess`), Tailwind CSS 4.3.5, ESLint 10.16.0 (`eslint-config-next@16.5.0`), fuentes autoalojadas `geist@1.9.2`, y fijación de Node 26.13.0 mediante `.node-version` y `engines`. Preservados toda la documentación y `.gitignore` existente.
- Archivos modificados/nuevos: `.node-version`, `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`.
- Comandos y resultado comprobado:
  - `npm install` (Node `v26.13.0`, npm `11.20.0`): exit 0, 466 paquetes añadidos, 0 vulnerabilidades.
  - `npm run build`: exit 0, compilado en 1.89s, prerender estático `/` y `/_not-found`.
  - `npm run typecheck`: exit 0, 0 errores.
  - `npm run lint`: exit 0, 0 errores/advertencias.
- Fuentes/fixtures y vigencia (si aplica): N/A (sin reglas fiscales en etapa 01).
- Capturas / preview (si existe): Pendiente en B04.
- Hallazgos o bloqueadores: `eslint-config-next@16.5.0` requiere `typescript >=4.8.4 <6.1.0`; se fijó `typescript@^5.9.3` (evitando conflicto con `7.0.2`).
- Decisiones y supuestos: Node `26.13.0` verificado compatible con todo el stack; `geist@1.9.2` autoalojado permite build 100% offline; `robots: { index: false, follow: false }` activo en `layout.tsx`.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): no ejecutada (al cerrar G01).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (gestión de Git por el propietario).
- Aprobación del propietario (pendiente por defecto): pendiente.

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / B02
- Estado y alcance real: Completada (`IN_PROGRESS` de etapa). Sistema de diseño completo en `globals.css` con tokens claro/oscuro verificados matemáticamente para WCAG AA (contraste mínimo medido 4.96:1 en `primary`/`on-primary`, 5.99–16.44:1 en textos y superficies), tema sin flash (script `THEME_INIT_SCRIPT` + `ThemeToggle` con `useSyncExternalStore` y tolerancia a `localStorage` bloqueado), logo tipográfico original `devengo.`, shell (`AppShell`, `Header`, `MobileNav` con Radix Dialog, `Footer`), primitivos `ui/` y componentes compartidos `calculators/`.
- Archivos modificados/nuevos: `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/cn.ts`, `src/lib/theme.ts`, `src/lib/navigation.ts`, `src/lib/format/money.ts`, `src/types/preview.ts`, `src/components/ui/{Button,Badge,Notice,InlineError}.tsx`, `src/components/layout/{BrandLogo,ThemeToggle,MobileNav,Header,Footer,AppShell}.tsx`, `src/components/calculators/{MoneyInput,DateInput,FrequencySelector,AdvancedFields,BreakdownBar,EmptyState,SourceNote,ResultPanel,ToolCard,CalculatorLayout}.tsx`.
- Comandos y resultado comprobado:
  - Cálculo de ratios de contraste WCAG AA sobre pares claro/oscuro/hero/error/warning: todos >= 4.96:1.
  - `npm run typecheck`: exit 0.
  - `npm run lint`: exit 0 (eliminado warning de `aria-disabled` en elementos no interactivos).
- Fuentes/fixtures y vigencia (si aplica): N/A (sin reglas fiscales en etapa 01).
- Capturas / preview (si existe): Pendiente en B04.
- Hallazgos o bloqueadores: Ninguno.
- Decisiones y supuestos: Se usó `useSyncExternalStore` en `ThemeToggle` para sincronización sin `useEffect` ni desactivación de reglas de ESLint.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): no ejecutada (al cerrar G01).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente.
- Aprobación del propietario (pendiente por defecto): pendiente.

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / B03
- Estado y alcance real: Completada (`IN_PROGRESS` de etapa). Inicio `/` con hero compacto («Entiende lo que ganas.»), prototipo interactivo `SalaryPreviewCalculator` marcado permanentemente como «Vista previa de diseño; cálculo no disponible» (estado inicial vacío, validación de entrada monetaria sin convertir vacío en cero, ejemplo visual ilustrativo opt-in explícitamente no legal, `BreakdownBar` con tabla equivalente y `SourceNote` expandible), herramientas planificadas y resumen de metodología/privacidad. Catálogo `/calculadoras` navegable con enlace activo a `/` y futuras herramientas marcadas «No disponible aún» sin enlaces rotos.
- Archivos modificados/nuevos: `src/components/calculators/SalaryPreviewCalculator.tsx`, `src/app/page.tsx`, `src/app/calculadoras/page.tsx`.
- Comandos y resultado comprobado:
  - `npm run build`: exit 0 (compilado en 850ms; rutas estáticas `/`, `/calculadoras`, `/_not-found`).
  - `npm run typecheck`: exit 0.
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
- Fuentes/fixtures y vigencia (si aplica): N/A (ningún cálculo fiscal real ni cifra ficticia presentada como legal).
- Capturas / preview (si existe): Se generarán en B04 sobre el build de producción.
- Hallazgos o bloqueadores: Ninguno.
- Decisiones y supuestos: El ejemplo visual ilustrativo muestra proporciones de diseño con estado «Pendiente (Etapa 02)» en lugar de cifras monetarias falsas de AFP/SFS/ISR.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): no ejecutada (al cerrar G01).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente.
- Aprobación del propietario (pendiente por defecto): pendiente.

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / B04
- Estado y alcance real: `READY_FOR_REVIEW` (cierre de Etapa 01 / Gate `G01`). Scripts npm configurados (`dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:coverage`, `test:e2e`), Vitest + React Testing Library + cobertura v8, Playwright + `@axe-core/playwright` ejecutado sobre build de producción (`npm run start`), workflow CI `.github/workflows/ci.yml` alineado con `.node-version`, `README.md` técnico y actualización de `CHANGELOG.md`.
- Archivos modificados/nuevos: `vitest.config.ts`, `playwright.config.ts`, `tests/setup.ts`, `tests/unit/money.test.ts`, `tests/unit/theme.test.ts`, `tests/unit/preview-components.test.tsx`, `tests/e2e/foundation.spec.ts`, `.github/workflows/ci.yml`, `README.md`, `PROGRESS.md`, `CHANGELOG.md` (más ajustes de contraste y responsive en `src/app/globals.css`, `src/components/ui/Badge.tsx`, `src/components/layout/{Header,MobileNav}.tsx`, `src/components/calculators/FrequencySelector.tsx`).
- Comandos y resultado comprobado (Node `v26.13.0`, npm `11.20.0`, modelo Gemini 4 Neon — Medium):
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
  - `npm run typecheck`: exit 0 (0 errores).
  - `npm run test`: exit 0 — 3 archivos, 13/13 pruebas aprobadas.
  - `npm run test:coverage`: exit 0 — `lib/format/money.ts` 94.73% stmts / 100% funcs, `components/ui` 100% stmts, `SalaryPreviewCalculator` 95.83% stmts.
  - `npm run build`: exit 0 — Next.js 16.5.0 (Turbopack), compilado en 215ms, rutas estáticas `/`, `/calculadoras`, `/_not-found`.
  - `npm run test:e2e`: exit 0 — 5/5 pruebas Chromium aprobadas sobre build de producción (0 errores de consola/página, `noindex/nofollow`, navegación sin dead ends, persistencia de tema, teclado/Escape en `MobileNav`, 0 overflow horizontal en 320px/375px/768px/1440px, 0 violaciones críticas/graves en `axe-core` WCAG 2.2 AA en ambos temas).
- Fuentes/fixtures y vigencia (si aplica): N/A (sin reglas fiscales en etapa 01).
- Capturas / preview (si existe): 9 capturas generadas en `test-results/g01-screenshots/` (excluido por `.gitignore`): `home-{light,dark}-{375x812,1440x900}.png`, `home-light-1440x900-illustrative.png`, `calculadoras-{light,dark}-{375x812,1440x900}.png`. Revisadas visualmente.
- Hallazgos o bloqueadores:
  - Resuelto durante B04: `axe-core` detectó contraste `4.38:1` en `bg-brand-soft` + `text-brand`; se añadió `--color-primary-soft-text` (`#05614d` claro / `#8ce2be` oscuro) logrando >6:1 y 0 violaciones.
  - Resuelto durante B04: overflow horizontal en 768px con navegación de escritorio; se ajustó el breakpoint de navegación de escritorio a `lg` (`1024px`) y `FrequencySelector` a `min-[360px]:grid-cols-3`, logrando 0 overflow desde 320px.
  - Nota menor no bloqueante: E2E ejecutado en Chromium (WebKit y Firefox no instalados/ejecutados en esta etapa); advertencia informativa de Vitest 5 sobre `vitest.config.ts` sin `"type": "module"`.
- Decisiones y supuestos: Todas las rutas permanecen con `robots: { index: false, follow: false }` hasta que exista cálculo fiscal verificado y aprobación de publicación.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): no ejecutada (pendiente de revisión por Claude Code / Sonnet Medium).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (commit sugerido: `feat: establish Devengo foundation`).
- Aprobación del propietario (pendiente por defecto): pendiente.

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / Refinamientos pre-revisión (B02–B04)
- Estado y alcance real: `READY_FOR_REVIEW`. Aplicados los 5 refinamientos solicitados por el propietario tras la revisión visual: (1) resultado monetario principal fijo en `RD$ —` separado del estado de vista previa; (2) fechas visibles localizadas con `es-DO` (`formatCivilDateEsDo`, sin desplazamiento UTC, manteniendo ISO `YYYY-MM-DD` internamente); (3) mayor distinción visual del estado seleccionado en `FrequencySelector` en tema claro y oscuro con contraste AA; (4) formateo en `onBlur` de `MoneyInput` (`formatMoneyInputOnBlur`) preservando escritura, precisión, validación y distinción entre vacío y cero; (5) desglose ilustrativo simplificado a 2 columnas sin repetición de «Pendiente (Etapa 02)» y con aviso general explícito de proporciones ilustrativas no verificadas.
- Archivos modificados/nuevos: `src/lib/format/date.ts` (nuevo), `src/lib/format/money.ts`, `src/types/preview.ts`, `src/components/calculators/{MoneyInput,DateInput,FrequencySelector,BreakdownBar,SalaryPreviewCalculator}.tsx`, `tests/unit/date.test.ts` (nuevo), `tests/unit/money.test.ts`, `tests/unit/preview-components.test.tsx`, `tests/e2e/foundation.spec.ts`, `PROGRESS.md`, `CHANGELOG.md`.
- Comandos y resultado comprobado (Node `v26.13.0`, npm `11.20.0`, modelo Gemini 4 Neon — Medium):
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
  - `npm run typecheck`: exit 0 (0 errores).
  - `npm run test:coverage`: exit 0 — 4 archivos, 19/19 pruebas aprobadas (`lib/format/date.ts` 100%, `lib/format/money.ts` 95.23% stmts / 100% funcs, `SalaryPreviewCalculator` 96% stmts).
  - `npm run build`: exit 0 — Next.js 16.5.0 (Turbopack), compilado en 758ms.
  - `npm run test:e2e`: exit 0 — 5/5 pruebas Chromium aprobadas sobre build de producción (incluyendo formateo `onBlur`, `RD$ —` intacto, 0 overflow 320–1440px, 0 violaciones críticas/graves `axe-core` WCAG 2.2 AA en claro y oscuro).
- Fuentes/fixtures y vigencia (si aplica): N/A (sin fuentes ni reglas fiscales verificadas todavía).
- Capturas / preview (si existe): 9 capturas regeneradas y verificadas en `test-results/g01-screenshots/` (excluido por `.gitignore`).
- Hallazgos o bloqueadores: Ninguno.
- Decisiones y supuestos: El selector nativo `<input type="date">` conserva ISO `YYYY-MM-DD` y su máscara depende del locale del navegador; se acompaña de lectura localizada `es-DO` junto a la etiqueta y en el panel de resultados sin dependencias adicionales.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): no ejecutada (lista para revisión por Claude Code / Sonnet Medium).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (commit sugerido: `feat: establish Devengo foundation`).
- Aprobación del propietario (pendiente por defecto): dirección visual aprobada; aprobación final de Gate G01 pendiente de revisión independiente.

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / Auditoría independiente y ronda consolidada de correcciones (`M1–M7`, `B1–B10`)
- Estado y alcance real: `READY_FOR_REVIEW`. La auditoría técnica independiente de Claude Code concluyó `PASS CON OBSERVACIONES` (19/19 unitarias, 5/5 E2E Chromium, lint/typecheck/build en verde, `npm audit` 0 vulnerabilidades, 0 hallazgos críticos/altos). En una única ronda consolidada autorizada por el propietario se resolvieron los 7 hallazgos medios (`M1–M7`) y los 10 bajos (`B1–B10`) sin rediseñar la interfaz ni ampliar el alcance de la Etapa 01:
  - `M1`: `NEXT_TELEMETRY_DISABLED=1` multiplataforma mediante `scripts/run-next.mjs` en `dev`/`build`/`start`, `playwright.config.ts` (`webServer.env`) y `.github/workflows/ci.yml` (sin dependencias adicionales ni cambios globales).
  - `M2`: `src/lib/format/money.ts` rechaza espacios internos (`"65 00"`, `"1 2 3.5"`) y agrupaciones ambiguas (`"0,000"`, `"1,23,456"`), preservando vacío, cero, centavos y formateo `onBlur`, con pruebas de regresión.
  - `M3`: `FrequencySelector` migrado a `<input type="radio">` nativos con navegación por flechas, selección por teclado, foco visible y salida en un solo `Tab`, preservando apariencia.
  - `M4`: Retirado `aria-live` de todo `ResultPanel`; reemplazo por región `role="status"` pequeña y concisa con debounce (450 ms) para cambios significativos.
  - `M5`: Token semántico `--color-hero-focus-ring` (`#6ed6aa`, contraste >6.6:1 sobre `--color-hero` y `--color-hero-surface`) aplicado a `[data-surface="hero"]` y `Button` variante `hero` incluso en tema claro.
  - `M6`: `engines.node` ajustado a `"26.x"` en `package.json`, sincronizado en `package-lock.json` y documentado en `README.md`, manteniendo `.node-version` en `26.13.0` sin actualizar versiones de dependencias.
  - `M7`: Encabezado de `PROGRESS.md` actualizado preservando historial, redacción de `CHANGELOG.md` acotada a verificaciones demostradas y registro completo de auditoría y correcciones.
  - `B1–B10`: Contraste de placeholder (`placeholder:text-muted`) y bordes semánticos de control (`--color-control-border`, `--color-hero-control-border`, >=3:1) (`B1`); nombre accesible propio `"Menú de navegación"` en el diálogo de `MobileNav` (`B2`); `ThemeToggle` con etiqueta dinámica sin `aria-pressed` (`B3`); fecha inicial civil de RD vía `America/Santo_Domingo` con `useSyncExternalStore` (sin hidratación inconsistente ni desplazamiento UTC) y validación de vacías/inválidas (`B4`); altura mínima `min-h-11` (44 px) en el `<input type="date">` (`B5`); hexadecimales dispersos en `Button`, `EmptyState` y `SourceNote` migrados a tokens semánticos (`B6`); textos de `navigation.ts` ajustados para no prometer normativa vigente aún no validada (`B7`); porcentajes fiscales ilustrativos eliminados de `BreakdownBar`/`SalaryPreviewCalculator`, mostrando estructura con importes `RD$ —` y barra neutral (`B8`); pruebas de fecha fortalecidas verificando día, mes y año exactos (`B9`); CI en `.github/workflows/ci.yml` actualizado con `test:coverage`, `npm audit --audit-level=high` y `timeout-minutes: 15` (`B10`).
- Archivos modificados/nuevos: `scripts/run-next.mjs` (nuevo), `package.json`, `package-lock.json`, `playwright.config.ts`, `.github/workflows/ci.yml`, `README.md`, `src/app/globals.css`, `src/lib/format/money.ts`, `src/lib/format/date.ts`, `src/lib/navigation.ts`, `src/types/preview.ts`, `src/components/ui/Button.tsx`, `src/components/layout/{MobileNav,ThemeToggle}.tsx`, `src/components/calculators/{FrequencySelector,MoneyInput,DateInput,EmptyState,SourceNote,ResultPanel,BreakdownBar,SalaryPreviewCalculator}.tsx`, `tests/unit/{money,date}.test.ts`, `tests/unit/preview-components.test.tsx`, `tests/e2e/foundation.spec.ts`, `PROGRESS.md`, `CHANGELOG.md`.
- Comandos y resultado comprobado (Node `v26.13.0`, npm `11.20.0`, modelo Gemini 4 Neon — Medium):
  - `node scripts/run-next.mjs telemetry status`: exit 0 (`Status: Disabled`).
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
  - `npm run typecheck`: exit 0 (0 errores).
  - `npm run test:coverage`: exit 0 — 4 archivos, 23/23 pruebas aprobadas (`lib/format/date.ts` 96.77%, `lib/format/money.ts` 97.67%, `BreakdownBar`/`FrequencySelector`/`DateInput`/`MoneyInput`/`ResultPanel` 100%).
  - `npm run build`: exit 0 — Next.js 16.5.0 (Turbopack) vía `scripts/run-next.mjs`, compilado en 995ms, rutas estáticas `/`, `/calculadoras`, `/_not-found`.
  - `npm run test:e2e`: exit 0 — 6/6 pruebas Chromium sobre build de producción (incluyendo `prefers-reduced-motion`, radios nativos por teclado, diálogo móvil con nombre propio, campo de fecha >=44px, token de foco en panel oscuro, desglose sin `%`, 0 overflow 320–1440px, 0 violaciones críticas/graves `axe-core` WCAG 2.2 AA en claro y oscuro).
  - `npm ci` en copia aislada (`/tmp/devengo-npm-ci-test`, eliminada tras la prueba): exit 0 — 465 paquetes instalados, 472 auditados, 0 vulnerabilidades.
- Fuentes/fixtures y vigencia (si aplica): N/A (sin motor fiscal ni cifras normativas en Etapa 01).
- Capturas / preview (si existe): Capturas G01 regeneradas en `test-results/g01-screenshots/` (excluido por `.gitignore`); revisadas visualmente `home-light-1440x900.png` y `home-light-1440x900-illustrative.png`.
- Hallazgos o bloqueadores:
  - Pendiente de verificación manual: zoom real del navegador al 200% (Playwright Chromium headless no expone zoom real de escritorio equivalente sin emularlo reduciendo viewport o aplicando CSS `zoom`; se deja registrado como verificación manual pendiente).
- Decisiones y supuestos: Se preservó intacto `AGENTS.md` con las modificaciones del propietario. Ninguna versión de dependencia fue actualizada.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): `PASS CON OBSERVACIONES` (Claude Code); correcciones `M1–M7` y `B1–B10` listas para verificación final del revisor/propietario.
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (gestión de Git por el propietario; commit sugerido: `feat: establish Devengo foundation`).
- Aprobación del propietario (pendiente por defecto): pendiente (Gate `G01`).

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / Intervención `G01-R18` (aislamientos A y B — pendiente de validación manual)
- Estado y alcance real: `READY_FOR_REVIEW` (intervención pendiente de validación manual en navegador real; hallazgo `G01-R18` **no** declarado resuelto). Tras investigar la desaparición intermitente de contenido en `Header` y `ToolCard` bajo zoom real + scroll en Chromium/Edge, se aplicaron únicamente los aislamientos reversibles A y B autorizados por el propietario, preservando `overflow-x: clip` en `globals.css` y todas las correcciones `M1–M7` y `B1–B10`:
  - Aislamiento A (`Header.tsx`): eliminado `backdrop-blur-sm` (sin efecto visual al ser `position: static`) y sustituido `bg-surface/95` por `bg-surface` sólido.
  - Aislamiento B (`ToolCard.tsx`): sustituido `transition-all` por `transition-colors` en la tarjeta activa (`<Link>`); eliminado `opacity-90` y `bg-surface/70` en tarjetas inactivas (`<article>`), usando superficie sólida semántica `bg-surface-subtle`.
- Archivos modificados/nuevos: `src/components/layout/Header.tsx`, `src/components/calculators/ToolCard.tsx`, `PROGRESS.md`, `CHANGELOG.md`.
- Comandos y resultado comprobado (Node `v26.13.0`, npm `11.20.0`, modelo Gemini 4 Neon — Medium):
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
  - `npm run typecheck`: exit 0 (0 errores).
  - `npm run build`: exit 0 — Next.js 16.5.0 (Turbopack), compilado en 1342ms.
  - `npm run test:e2e`: exit 0 — 6/6 pruebas Chromium aprobadas sobre build de producción (incluye `axe-core` WCAG 2.2 AA en claro y oscuro sobre `/` y `/calculadoras`, 0 overflow y `prefers-reduced-motion`).
- Fuentes/fixtures y vigencia (si aplica): N/A.
- Capturas / preview (si existe): Capturas G01 regeneradas en `test-results/g01-screenshots/` durante `test:e2e`.
- Hallazgos o bloqueadores: `G01-R18` permanece **abierto y pendiente de validación manual** por el propietario en Microsoft Edge con zoom real. Si el síntoma persiste, se evaluará el aislamiento C (`overflow-x: clip` en `body`).
- Decisiones y supuestos: Sin hacks de repintado JS, sin hacks globales de GPU y sin cambios de dependencias.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): pendiente de revalidación tras confirmación manual del propietario en Edge.
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (gestión de Git por el propietario).
- Aprobación del propietario (pendiente por defecto): pendiente (Gate `G01`).

- Fecha / etapa / ID: 2026-12-05 / Etapa 01 / Revisión diferencial final y ajustes de cierre (`O1`, `O3`, `O5`)
- Estado y alcance real: `READY_FOR_REVIEW`.
  - **Validación manual de `G01-R18`:** El propietario no logró reproducir `G01-R18` en Microsoft Edge tras las intervenciones A (`Header`) y B (`ToolCard`). El hallazgo queda clasificado como **mitigado mediante validación manual**, sin afirmar que se aisló la causa raíz.
  - **Revisión diferencial final independiente (Claude Code):** Dictamen **`PASS CON OBSERVACIONES`** con recomendación de aprobar `G01`. Los 17 hallazgos originales (`M1–M7`, `B1–B10`) se verificaron resueltos junto con 23/23 pruebas unitarias, 6/6 E2E, `npm ci`, `lint`, `typecheck`, `build` y `npm audit` (0 vulnerabilidades).
  - **Ajustes de cierre aplicados:**
    - `O1` (`scripts/run-next.mjs`): propagación de `SIGINT`, `SIGTERM` y `SIGHUP` (según soporte de plataforma) al proceso hijo preservando códigos de salida, compatibilidad multiplataforma y `NEXT_TELEMETRY_DISABLED=1`, sin dependencias adicionales.
    - `O3` (`PROGRESS.md`, `CHANGELOG.md`): registro de la mitigación por validación manual de `G01-R18`, dictamen final independiente y observaciones no bloqueantes.
    - `O5` (`SalaryPreviewCalculator.tsx` y pruebas asociadas): terminología unificada en torno a «estructura visual (sin cálculo)», manteniendo explícito que aún no existe cálculo fiscal.
- Archivos modificados/nuevos: `scripts/run-next.mjs`, `src/components/calculators/SalaryPreviewCalculator.tsx`, `tests/unit/preview-components.test.tsx`, `tests/e2e/foundation.spec.ts`, `PROGRESS.md`, `CHANGELOG.md`.
- Comandos y resultado comprobado (Node `v26.13.0`, npm `11.20.0`, modelo Gemini 4 Neon — Medium):
  - `node scripts/run-next.mjs telemetry status`: exit 0 (`Status: Disabled`).
  - `npm run lint`: exit 0 (0 errores, 0 advertencias).
  - `npm run typecheck`: exit 0 (0 errores).
  - `npm run test`: exit 0 — 4 archivos, 23/23 pruebas aprobadas.
  - `npm run build`: exit 0 — Next.js 16.5.0 (Turbopack), compilado en 475ms.
  - Verificación de señales en `scripts/run-next.mjs`: `SIGTERM` → exit 143 con puerto 3017 liberado; `SIGINT` → exit 130 con puerto 3018 liberado (sin proceso servidor huérfano).
  - `npm run test:e2e`: exit 0 — 6/6 pruebas Chromium aprobadas sobre build de producción.
- Fuentes/fixtures y vigencia (si aplica): N/A (sin motor fiscal en Etapa 01).
- Capturas / preview (si existe): Capturas G01 actualizadas en `test-results/g01-screenshots/` durante `test:e2e`.
- Observaciones pendientes no bloqueantes registradas:
  - `O2`: mejorar la gestión del anuncio de restablecimiento en la Etapa 02.
  - `O4`: fortalecer la prueba del color efectivo del anillo de foco en la Etapa 02.
  - `O6`: advertencia peer de ESLint 10 (se mantiene sin actualizar dependencias para eliminarla).
  - Verificaciones de navegadores adicionales, lectores de pantalla, Lighthouse y cabeceras de seguridad según el plan de etapas.
  - Zoom real al 200% pendiente de confirmación explícita del propietario.
  - Validación remota de GitHub Actions antes del merge.
- Decisiones y supuestos: Sin actualización de dependencias, sin acciones Git y preservando `AGENTS.md` intacto.
- Revisión independiente (PASS / PASS CON OBSERVACIONES / BLOCKED / no ejecutada): `PASS CON OBSERVACIONES` (Claude Code, revisión diferencial final; recomienda aprobar `G01`).
- Commit SHA/PR solo si existe y propietario lo confirma: pendiente (gestión de Git por el propietario; commit sugerido: `feat: establish Devengo foundation`).
- Aprobación del propietario (pendiente por defecto): pendiente (Gate `G01`).

## Decisiones iniciales pendientes
- Nombre Devengo y dirección visual: aprobación del propietario durante etapa 01; dominio/marca no verificados.
- Versiones exactas de stack, Node y repositorio: inspeccionar y documentar en etapa 01.
- Normativa completa y casos de referencia: investigación y validación en etapas 02/04; no aprobados todavía.
- Dataset y cobertura real del observatorio: etapa 05.
- Conexión GitHub/Vercel, URL y publicación: a cargo del propietario; no configuradas por este paquete.

## Aprobación del propietario — Gate G01

- Fecha: 2026-12-05.
- Etapa: 01 — Foundation & Design.
- Estado: APPROVED.
- Dirección visual e identidad provisional: aprobadas.
- Auditoría independiente: PASS CON OBSERVACIONES.
- Hallazgos originales: 17/17 resueltos.
- Pruebas finales: 23/23 unitarias y 6/6 E2E.
- G01-R18: no reproducido tras las intervenciones A y B.
  Causa raíz no aislada.
- Zoom real al 200%: verificado satisfactoriamente por el propietario.
- Observaciones pendientes no bloqueantes: aceptadas
  conforme al registro de seguimiento.
- GitHub Actions remoto: pendiente de validación antes del merge.
- Se autoriza el cierre de la etapa 01.
- La etapa 02 podrá iniciarse tras integrar la etapa 01 en main.

## Cierre e integración — Etapa 01

- Fecha: 2026-12-05.
- Gate: G01 — APPROVED.
- Commit de implementación: 4545b45.
- Pull Request: #1.
- Merge commit: 396e1d3.
- GitHub Actions remoto: 2/2 checks exitosos.
- Integración en main: completada.
- Repositorio local sincronizado.
- Etapa 02 autorizada para iniciar.

## Etapa 02 — checkpoint N01

- Fecha / etapa / ID: 2026-12-05 / Etapa 02 / N01.
- Entrada: `feat/02-payroll` y las referencias locales `main` y `origin/main` apuntan al merge `396e1d3`. El historial contiene `4545b45`. G01 aprobado y 2/2 checks remotos según el cierre del propietario. La inspección de `src/` confirmó la vista previa y ausencia de motor fiscal activo. El único cambio previo era el registro legítimo en `PROGRESS.md`.
- Estado y alcance: N01 `READY_FOR_REVIEW`. Investigación, fuentes, vigencias, reglas, discrepancias y casos sintéticos. Etapa 02 `IN_PROGRESS`, con G02 pendiente.
- Archivos nuevos: `docs/PAYROLL_N01_EVIDENCE.md` y `docs/PAYROLL_N01_FIXTURES.md`. Modificados: `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`.
- Fuentes y vigencia: Ley 87-01, Resolución TSS 01-2025, resoluciones y guías CNSS/TSS, DDG-AR1-2026-00001, Régimen ISR del Código Tributario y Reglamento 139-98, Ley 30-26 y calendario DGII. Enero de 2026 y febrero a diciembre usan topes distintos. Escala legal de 2027 verificada como futura, paquete combinado pendiente.
- Comandos con Node `v26.13.0` y npm `11.20.0`:
  - `npm run lint` y `npm run typecheck`: exit 0.
  - `npm run test`: exit 0, 23/23 en 4 archivos. Vite emitió una advertencia sobre la futura carga nativa de configuración ESM.
  - `npm run build`: exit 1, Turbopack falló al intentar abrir un puerto local (`Operation not permitted`). El reintento con permiso adicional devolvió el mismo error.
  - `npm run build -- --webpack`: exit 1, Next.js no pudo interpretar la salida de `tsc --showConfig`.
  - Aritmética cotejada con `decimal` y `fractions` de Python. 52 filas o subcasos de importes contrastados, más la proyección y sus conversiones. `git diff --check`, enlaces internos y columnas Markdown verificados. E2E, cobertura fiscal y capturas no aplican a este cambio documental.
- Decisiones y pendientes: Proponer únicamente estimación ordinaria de sueldo fijo 2026 para N02, con un empleador, base cotizable confirmada y período completo. Validar redondeo con referencia oficial, revisar discontinuidades del inverso y revalidar 2027 antes de habilitarlo. Los casos con partidas adicionales son propuestas para revisión de N04.
- Revisión independiente: pendiente. Decisión del propietario: pendiente para N02 y G02. N02–N05 pendientes. Commit sugerido `docs: record payroll regulatory evidence`.

## Etapa 02 — autorización del propietario y checkpoint N02

- Fecha / etapa / ID: 2026-12-05 / Etapa 02 / N02. Rama `feat/02-payroll`, base `396e1d3`.
- N01: el propietario emitió `PASS CON OBSERVACIONES`, contrastó las reglas críticas y recalculó los fixtures con Python Decimal. Autorizó el motor puro 2026 y la convención provisional ROUND_HALF_UP al centavo por aporte y al finalizar el ISR mensual.
- N02: `READY_FOR_REVIEW`. Estimación de sueldo fijo, mes completo, un empleador, Régimen Contributivo y mínimo sectorial confirmado. Motor directo e inverso puros, trazabilidad de deducciones, validación Zod y Decimal.js con configuración aislada. Separados los topes de enero y febrero, y la cobertura operativa de la escala legal futura. Inverso con dos búsquedas binarias por tramo y un máximo de cinco candidatos exactos por tramo.
- Archivos nuevos de N02: `src/domain/money.ts`, `src/domain/payroll/{contracts,coverage,calculate-payroll,calculate-gross}.ts`, `src/domain/regulations/{payroll-rules,payroll-sources}.ts`, `src/domain/taxes/salary-isr.ts`, `tests/fixtures/payroll-reference.ts` y `tests/unit/payroll.test.ts`. Modificados: `package.json`, `package-lock.json`, `docs/CALCULATION_SPEC.md`, `docs/PAYROLL_N01_EVIDENCE.md`, `docs/PAYROLL_N01_FIXTURES.md`, `PROGRESS.md` y `CHANGELOG.md`.
- Comandos con Node `v26.13.0` y npm `11.20.0`:
  - `npm run lint` y `npm run typecheck`: exit 0.
  - `npm run test`: exit 0, 99/99 pruebas, 76 de nómina. El oráculo de centavos enteros contrastó 192 objetivos en ocho ventanas. El regresivo RED-01A/B verifica el retroceso de RD$0.01 en el tramo exento.
  - `npm run test:coverage -- --coverage.include="src/domain/**/*.ts" --coverage.reporter=text`: exit 0. Dominio fiscal con 100% statements (121/121), funciones (24/24) y líneas (107/107), y 98.41% ramas (62/63). Rama pendiente: falta de topes dentro de un período de cobertura, configuración que los datos actuales excluyen.
  - `npm run build`: exit 1, Turbopack no pudo abrir un puerto local al procesar CSS de Geist (`Operation not permitted`).
  - `npm install --offline --ignore-scripts --no-audit --no-fund --save-exact decimal.js@10.6.0 zod@4.6.7` y `npm ci --dry-run --offline --ignore-scripts --no-audit --no-fund`: exit 1, caché de metadatos npm incompleta (`ENOTCACHED`). Se promovieron a dependencias directas las dos versiones exactas ya instaladas y fijadas en el lockfile. Se comprobó su clasificación de producción y que el resto del lockfile coincide con la base. La instalación limpia normal queda pendiente.
- Pendientes: contraste con SUIR/IR-4, revalidación de nómina 2027, revisión fiscal independiente final y build en un entorno que permita el puerto local de Turbopack. E2E fiscal, capturas y conexión a la interfaz corresponden a su alcance posterior. Etapa 02 sigue `IN_PROGRESS`. G02 pendiente. N03 requiere revisión y decisión del propietario.
- Commit sugerido `feat: implement 2026 payroll domain`.

### Revisión del propietario y cobertura estándar de N02

- Dictamen documental y estático del propietario: `PASS CON OBSERVACIONES`. La demostración de minimalidad global del inverso recibió revisión favorable.
- Validación confirmada por el propietario en WSL: lint y typecheck satisfactorios, 99/99 pruebas unitarias y 76/76 específicas de nómina. Build de producción con Turbopack y generación estática de rutas satisfactorios. El fallo de apertura del puerto local registrado arriba no se reprodujo en WSL.
- Al iniciar esta intervención, `vitest.config.ts` ya incluía `src/domain/**/*.ts` en `coverage.include`, junto con `src/lib/**/*.{ts,tsx}` y `src/components/**/*.{ts,tsx}`. Se conservó esa configuración.
- `npm run test:coverage`: exit 0, 99/99 pruebas en 5 archivos. La cobertura global corresponde a los tres patrones configurados. La cobertura fiscal se obtiene sumando los contadores del reporte HTML de `src/domain/` y sus subdirectorios en la misma ejecución estándar.

| Alcance | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 86.36% (323/374) | 72.43% (226/312) | 75.25% (73/97) | 87.57% (303/346) |
| Dominio fiscal | 100% (121/121) | 98.41% (62/63) | 100% (24/24) | 100% (107/107) |

- La rama fiscal sin cubrir corresponde a la ausencia de topes dentro de un período cubierto. Vite volvió a emitir la advertencia informativa sobre la futura carga nativa de configuración ESM.
- Pendientes: confirmación explícita de instalación limpia con `npm ci`, contraste del redondeo con SUIR/IR-4, revalidación de la nómina integral de 2027, revisión independiente final de G02 y decisión de experiencia de usuario sobre el mínimo sectorial para N03.
- Estado: N02 `READY_FOR_REVIEW`, Etapa 02 `IN_PROGRESS`, G02 pendiente.

## Etapa 02 — cierre de N02 y checkpoint N03

- Fecha / etapa / IDs: 2026-12-05 / Etapa 02 / N03-A a N03-D. Rama `feat/02-payroll`, base `396e1d3`.
- Cierre de N02: el propietario emitió `PASS CON OBSERVACIONES` tras revisar el contrato, la demostración de mínimo global, los módulos auxiliares y las pruebas fiscales. Confirmó `npm ci` satisfactorio con cero vulnerabilidades reportadas, lint, typecheck, build estático, 99/99 pruebas y las coberturas del checkpoint N02. Autorizó solo N03 y la estimación estándar con mínimo sectorial desconocido.
- N03-A: `estimateMode` discrimina `standard` con mínimo desconocido y `confirmed` con mínimo positivo declarado. La búsqueda estándar parte de RD$0.01 para objetivos positivos. La confirmada usa el mínimo declarado. Ambas usan la estrategia de mínimo global aprobada en N02 y preservan el cero sintético, los rechazos por contexto y la cobertura 2026.
- N03-B/C/D: `/`, `/calculadoras/salario`, `/calculadoras/neto-a-bruto` y `/calculadoras/frecuencias` reutilizan el formulario salarial. El catálogo enlaza las herramientas activas. El resultado muestra montos mensuales, AFP/SFS/ISR, tasa efectiva de deducciones, base, tasa marginal, fuentes y vigencias. Las equivalencias del bruto y neto se redondean al mostrarse. Identidad, temas, layout base, estilos sólidos de G01-R18 y política de indexación preservados. El restablecimiento conserva el foco y comunica el cambio en la región de estado. El valor mostrado visualmente es inmediato y su anuncio se difiere 450 ms.
- Archivos nuevos de N03: `src/app/calculadoras/{salario,neto-a-bruto,frecuencias}/page.tsx`, `src/components/calculators/{SalaryCalculator,SalaryCalculatorPage,SalaryResult}.tsx` y `tests/e2e/payroll.spec.ts`. Se reemplazó `SalaryPreviewCalculator.tsx` y se actualizaron los componentes de campos, frecuencias, desglose, fuentes y tarjetas. También se actualizaron inicio, catálogo, metadatos del layout, navegación, textos de pie y menú, `src/types/preview.ts`, los contratos y entradas directo/inverso en `src/domain/payroll/`, las pruebas G01 afectadas por el paso de prototipo a cálculo y `tests/unit/payroll.test.ts`. Documentación actualizada en `docs/ARCHITECTURE.md`, `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`.
- Comandos con Node `v26.13.0` y npm `11.20.0`: `npm run lint` y `npm run typecheck` exit 0. `npm run test` y `npm run test:coverage` exit 0 con 105/105 pruebas en 5 archivos. `npm run build` exit 0 con las rutas de N03 prerenderizadas. Los dos intentos iniciales de Turbopack fallaron al abrir un puerto local. Se preservó la caché generada por esos intentos y se compiló con caché limpia y permiso local. `npm run test:e2e` exit 0 con 9/9 pruebas en Chromium sobre el build de producción. El primer inicio E2E quedó sin build válido y en el primer pase sobre producción se corrigieron dos selectores para activar radios por teclado. Vite volvió a emitir la advertencia informativa sobre carga nativa futura de configuración.
- Cobertura del comando estándar, con dominio fiscal agregado a partir de los contadores HTML de `coverage/domain/`:

| Alcance | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 88.31% (378/428) | 79.27% (329/415) | 80.90% (89/110) | 89.51% (350/391) |
| Dominio fiscal | 100% (124/124) | 98.50% (66/67) | 100% (24/24) | 100% (109/109) |

- Evidencia: ocho capturas en `test-results/n03-screenshots/` para directo e inverso en 375×812 y 1440×900, temas claro y oscuro. Chromium verificó ausencia de desbordamiento en esos tamaños y en 320 px con el importe máximo, recorrido del menú en 320 y 768 px, foco efectivo del control de fuentes, teclado, reset, temas y reduced motion. Axe no encontró infracciones críticas o graves en las ocho combinaciones probadas. Se verificaron los flujos directo e inverso y el neto de RD$45,191.00 para RD$50,000.00 en febrero de 2026. La prueba de privacidad comprobó ausencia del monto y fecha de prueba en solicitudes observadas, URL y almacenamiento y el borrado del monto al recargar.
- Pendientes: N02-O2 (metadatos del registro y trazabilidad del mínimo) y N02-O4 (integridad del registro) se mantienen para N05. N02-O3 (selección generalizada de escalas) y validación integral de 2027 siguen pendientes. N02-O5 (advertencia Vite), contraste operativo del redondeo con SUIR/IR-4 y auditoría fiscal independiente de G02 permanecen abiertos. La evidencia automática de accesibilidad se circunscribe a Chromium y a los escenarios probados.
- Estado: N03 `READY_FOR_REVIEW`, Etapa 02 `IN_PROGRESS`, G02 pendiente. Commit sugerido `feat: integrate 2026 salary calculators`.

### Validación manual del propietario

- [ ] Abrir inicio, catálogo y las tres rutas salariales. Confirmar jerarquía visual, temas y legibilidad del desglose en escritorio y móvil.
- [ ] Ingresar RD$50,000 en febrero de 2026 y comprobar RD$45,191 netos. Probar RD$500,000 a ambos lados del 1 de febrero y verificar que enero de 2027 conserva la fecha y muestra el aviso.
- [ ] En inverso, ingresar RD$49,426.08 y verificar bruto RD$55,295.38 y neto alcanzado RD$49,426.09. Probar un mínimo declarado superior al monto.
- [ ] Revisar con teclado y lector de pantalla el foco, la distinción del cero, el anuncio final de resultado, el restablecimiento y las fuentes. Confirmar el zoom real al 200% y el comportamiento en Edge.
- [ ] Revisar las equivalencias y sus etiquetas de ritmo. Confirmar que cambiar la frecuencia conserva el monto mensual canónico.

### Validación manual confirmada y ajustes N03-O1 a N03-O5

- **Validación del propietario (2026-12-05):** 12/12 comprobaciones satisfactorias y dictamen `PASS CON OBSERVACIONES`. Verificó ambos sentidos del cálculo, excedente de RD$0.01, frecuencias, cambio de topes, bloqueo de 2027 y recuperación en 2026, opciones avanzadas, restablecimiento, ambos temas, zoom real al 200% y visualización móvil. No se identificaron errores aritméticos ni regresiones visuales bloqueantes en ese recorrido.

| Comprobación del propietario | Resultado confirmado |
|---|---|
| Bruto RD$50,000.00 | Neto RD$45,191.00 |
| Objetivo neto RD$45,191.00 | Bruto RD$50,000.00 |
| Objetivo neto RD$49,426.08 | Bruto RD$55,295.38, neto alcanzado RD$49,426.09 |
| Bruto RD$500,000.00 al 31/01/2026 | Neto RD$372,144.20 |
| Bruto RD$500,000.00 al 01/02/2026 | Neto RD$371,124.72 |

| ID | Ajuste y evidencia |
|---|---|
| N03-O1 | Las rutas de bruto a neto y neto a bruto toman el encabezado y la descripción de la modalidad activa del formulario. Inicio y equivalencias conservan sus títulos generales. Las pruebas verifican el cambio en ambos sentidos y la conservación de URL, importes por modalidad, fecha, frecuencia y mínimo declarado. |
| N03-O2 | «Opciones avanzadas» comienza colapsada y el salario mínimo es opcional. La casilla explica las condiciones fiscales que confirma y el campo describe el piso de la estimación y de la búsqueda inversa. La prueba comprueba el mínimo declarado, su desactivación y el retorno al modo estándar. |
| N03-O3 | Se conserva `input[type=date]` con valor ISO. El texto auxiliar en español dominicano se asocia al campo como descripción. El orden visible del control nativo depende del navegador y su configuración regional. Se comprobó el valor y la descripción en Chromium. [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date), [Microsoft Edge](https://learn.microsoft.com/en-us/microsoft-edge/web-platform/os-regional-settings). |
| N03-O4 | «Mes completo», «2 pagos al mes» y «Promedio semanal» acompañan las opciones Mensual, Quincenal y Semanal. Los detalles conservan mensual ÷ 2 y mensual × 12 ÷ 52 y explican el período mensual de la retención. |
| N03-O5 | El desplegable de fuentes explica AFP, SFS e ISR en texto visible y accesible por teclado. Conserva los enlaces, bases, tasas y vigencias por componente. |

- Archivos de esta intervención: `src/app/calculadoras/{salario,neto-a-bruto,frecuencias}/page.tsx`, `src/components/calculators/{SalaryCalculator,SalaryCalculatorPage,SalaryResult,DateInput,FrequencySelector}.tsx`, `tests/unit/preview-components.test.tsx`, `tests/e2e/{payroll,foundation}.spec.ts`, `PROGRESS.md` y `CHANGELOG.md`.
- Verificaciones con Node 26.13.0 y npm 11.20.0: `npm run lint`, `npm run typecheck`, `npm run test:coverage`, `npm run build` y `npm run test:e2e` exit 0. Vitest ejecutó 106/106 pruebas. Turbopack generó las rutas estáticas y Playwright aprobó 10/10 E2E en Chromium. La advertencia informativa de Vite sigue registrada.

| Cobertura | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 88.94% (386/434) | 79.38% (335/422) | 81.81% (90/110) | 90.17% (358/397) |
| Dominio fiscal | 100% (124/124) | 98.50% (66/67) | 100% (24/24) | 100% (109/109) |

- Evidencia: 16 capturas en `test-results/n03-screenshots/` para directo e inverso en 375×812 y 1440×900, claro y oscuro, con detalles cerrados y abiertos. Axe no detectó infracciones críticas o graves en las ocho combinaciones con opciones avanzadas y fuentes abiertas. Se comprobó ausencia de desbordamiento en esas combinaciones y a 320 px con el importe máximo.
- Pendientes: confirmación final del propietario para N03, contraste de redondeo con SUIR/IR-4, revalidación integral de 2027 y revisión independiente final de G02. La variante regional de Edge permanece como característica del selector nativo. N03 sigue `READY_FOR_REVIEW`, Etapa 02 `IN_PROGRESS` y G02 pendiente. Commit sugerido `fix: refine 2026 salary calculator experience`.

## Etapa 02 — aprobación de N03 y checkpoint N04

- **Cierre de N03, 2026-12-05.** El propietario aprobó N03 y aceptó las resoluciones N03-O1 a O5, incluida la variación regional del selector nativo de fecha. Confirmó 12/12 comprobaciones manuales, 4/4 comprobaciones visuales finales, 106/106 pruebas Vitest, 10/10 pruebas E2E Chromium y lint, typecheck y build satisfactorios.
- **N04-A.** La proyección de sueldo fijo delega cada mes al motor de 2026 y suma los flujos en Decimal. Admite contextos estándar y con mínimo declarado. El horizonte móvil identifica inicio y fin, contabiliza meses cubiertos y ofrece únicamente subtotales si hay meses sin vigencia. El promedio semanal se calcula para horizontes completos. Se distingue de mensual × 12 ÷ 52 y del pago efectivo por cheque.
- **N04-B.** Comisiones salariales monetarias, horas extra previamente liquidadas y pagadas, y cuota sindical autorizada por escrito están habilitadas en el directo. Se distingue el bruto de las bases, las deducciones obligatorias y los descuentos del líquido. Se rechaza la cuota que supera el líquido después de AFP/SFS/ISR. La proyección y el inverso admiten sueldo ordinario. El aporte voluntario AFP queda pendiente de validación del límite operativo. [Matriz y fuentes](docs/PAYROLL_N01_EVIDENCE.md#n04--verificación-de-partidas-para-el-cálculo-directo)
- **N04-C.** `/simuladores/proyeccion-anual` se abre desde el catálogo. Presenta cobertura, supuestos, desglose mensual, reglas y distinción entre flujos proyectados y ajuste anual de ISR. La regalía queda en Etapa 04. Las partidas aparecen en un desplegable opcional cerrado al inicio. El estado de cálculo vive en el formulario del navegador. Las pruebas comprobaron URL, solicitudes y almacenamiento con datos sintéticos.
- **Archivos nuevos.** `src/domain/payroll/project-payroll.ts`, `src/domain/regulations/payroll-additional-rules.ts`, `src/app/simuladores/proyeccion-anual/page.tsx`, `src/components/calculators/{AdditionalPayrollFields,SalaryProjection,SectorMinimumFields}.tsx`, `src/components/calculators/salary-form.ts`, `tests/unit/payroll-n04.test.ts`, `tests/unit/payroll-n04-components.test.tsx`, `tests/e2e/payroll-n04.spec.ts`.
- **Archivos actualizados.** `src/domain/payroll/{calculate-payroll,contracts}.ts`, `src/domain/regulations/payroll-sources.ts`, `src/components/calculators/{SalaryCalculator,SalaryResult}.tsx`, `src/lib/navigation.ts`, `PROGRESS.md`, `CHANGELOG.md`, `docs/{ARCHITECTURE,CALCULATION_SPEC,PAYROLL_N01_EVIDENCE,PAYROLL_N01_FIXTURES}.md`. Los cambios preexistentes de N01–N03 siguen en la rama del propietario.
- **Comandos con Node v26.13.0 y npm 11.20.0.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build` y `npm run test:e2e` con exit 0 en la versión final. Vitest pasó 124/124 (18 nuevas pruebas y 106 existentes). Turbopack prerenderizó la ruta de proyección. Playwright aprobó 16/16 E2E en Chromium (6 nuevas y 10 existentes). Un primer typecheck detectó una tupla de rutas inferida como arreglo de longitud variable en un test, ya corregida. En los fixtures, el primer pase detectó un error de transcripción en la suma de deducciones anuales, corregido verificando bruto menos neto y la suma de componentes.
- **Casos al centavo.** PROY-01 produjo RD$4,454,516.12 netos, PROY-02 RD$542,292.00 y PROY-PARCIAL RD$371,124.72 de subtotal para diciembre de 2026, con los once meses restantes fuera de cobertura. AD-01/02/03 produjeron RD$52,967.35 / RD$53,440.15 / RD$43,691.00. [Derivaciones y casos adicionales](docs/PAYROLL_N01_FIXTURES.md#referencias-independientes-de-n04)
- **Evidencia visual.** Ocho capturas en `test-results/n04-screenshots/` para proyección y partidas, en 375×812 y 1440×900, temas claro y oscuro. Las ocho comprobaciones con axe en Chromium registraron cero infracciones críticas o graves y cero errores de consola. Pasaron el foco navegable y la revisión de desbordamiento de página. La tabla permite desplazamiento horizontal dentro de su contenedor.
- **Límites y pendientes.** Contraste del redondeo con SUIR/IR-4, revalidación integral de 2027, N02-O2 y N02-O4 reservadas para N05, N02-O3 antes de habilitar 2027, aviso informativo de Vite y auditoría fiscal y técnica independiente de G02. Playwright también emitió un aviso informativo de Node sobre `NO_COLOR` con `FORCE_COLOR`. El control nativo conserva los formatos regionales del navegador. La revisión de accesibilidad se circunscribe a los escenarios de Chromium.
- **Estado.** N04 `READY_FOR_REVIEW`. Etapa 02 `IN_PROGRESS`. G02 pendiente. Commit sugerido `feat: add ordinary payroll projection and verified items`.

| Cobertura estándar | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 91.46% (557/609) | 81.40% (451/554) | 86.78% (151/174) | 92.30% (504/546) |
| Dominio fiscal | 100% (205/205) | 98.98% (98/99) | 100% (48/48) | 100% (180/180) |

### Validación manual de N04 para el propietario

- [ ] Abrir la proyección desde el catálogo. Probar RD$500,000.00 y RD$50,000.00 para 2026 y contrastar PROY-01 y PROY-02, incluido el cambio de topes de enero a febrero.
- [ ] Elegir diciembre de 2026 como mes inicial. Revisar el subtotal, los once meses sin cobertura y la ausencia del promedio semanal. Cambiar el inicio a enero de 2027 y revisar los doce meses sin importes.
- [ ] Comparar el promedio semanal de PROY-01 (RD$85,663.77) con el equivalente a ritmo de febrero (RD$85,644.17). Revisar las aclaraciones sobre ajuste anual, regalía y mínimo declarado.
- [ ] En bruto a neto, ensayar AD-01, AD-02 y AD-03 por separado. Revisar la autorización escrita, la cuota excesiva y la exclusión de partidas en el inverso. Volver al directo y verificar los valores. Restablecer el formulario.
- [ ] Revisar los dos formularios en escritorio y móvil, ambos temas, por teclado y con zoom real al 200%. Verificar desplazamiento de la tabla, el foco y la lectura de la cobertura parcial.

### Validación manual del propietario y ajustes N04-O1 a N04-O8

El propietario confirmó 14/14 verificaciones manuales satisfactorias y emitió `PASS CON OBSERVACIONES`. La revisión funcional queda registrada. La conformidad visual final del propietario sigue pendiente.

| Observación | Resolución |
|---|---|
| N04-O1 | La navegación principal de escritorio y móvil abre `/simuladores`. La sección muestra únicamente la proyección disponible. El catálogo conserva el enlace y el retorno desde la proyección lleva a Simuladores. Se verificó el estado activo en la sección y en la herramienta. |
| N04-O2 | Parámetros y resumen conservan las dos columnas en escritorio. La tabla mensual ocupa el ancho completo en una superficie neutra, con RD$ indicado en el subtítulo, valores tabulares alineados a la derecha y neto destacado. La fila final distingue total de subtotal. Cada mes sin cobertura aparece sin importes. Se reutiliza la barra de neto, AFP, SFS e ISR con sus colores existentes. |
| N04-O3 | La proyección explica que excluye el salario de Navidad (regalía pascual) y el ajuste anual del ISR. Las herramientas futuras se identifican como «Próximamente». |
| N04-O4 | Horizonte, cobertura, advertencias, exclusiones y mínimo sectorial siguen visibles. Las bases, el redondeo, la distinción entre declaración y flujos de nómina, los equivalentes semanales y las fuentes quedan en «Metodología y fuentes». |
| N04-O5 | El control nativo de mes conserva su comportamiento. El mes civil en español dominicano aparece junto a la etiqueta y se anuncia como descripción. El formato del control depende de la configuración regional del navegador. |
| N04-O6 | «Ingresos y descuentos adicionales» abre el mismo desplegable, cerrado inicialmente, con ayudas y autorización escrita para la cuota sindical. |
| N04-O7 | «Sueldo base mensual» identifica el importe del directo. La ayuda aclara que las comisiones y horas extra declaradas aparte quedan excluidas de ese campo. |
| N04-O8 | «Total de ingresos brutos» aparece cuando hay comisiones u horas extra, con el desglose de ingresos y la distinción entre deducciones obligatorias y descuentos adicionales. |

- **Archivos.** Nueva ruta `src/app/simuladores/page.tsx`. Cambios en `src/app/{calculadoras,simuladores/proyeccion-anual}/page.tsx`, `src/lib/navigation.ts`, `src/components/layout/{Header,MobileNav}.tsx`, `src/components/calculators/{AdditionalPayrollFields,BreakdownBar,SalaryCalculator,SalaryProjection,SalaryResult}.tsx`, `tests/e2e/{foundation,payroll,payroll-n04}.spec.ts`, `tests/unit/{payroll-n04-components,preview-components}.test.tsx`, `docs/{ARCHITECTURE,CALCULATION_SPEC}.md`, `PROGRESS.md` y `CHANGELOG.md`.
- **Comandos.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build` y `npm run test:e2e` finalizaron con exit 0 usando Node v26.13.0 y npm 11.20.0. Se conservaron las 124 pruebas de Vitest y las 16 E2E, con una E2E focalizada adicional para navegación. El build prerenderizó ambas rutas de Simuladores. Las pruebas comprobaron PROY-01, PROY-PARCIAL, ausencia de subtotales sin cobertura y regresión del inverso ordinario.
- **Cobertura.** Global de 91.78% en sentencias (570/621), 80.47% en ramas (470/584), 87.64% en funciones (156/178) y 92.63% en líneas (516/557). Dominio fiscal de 100% en sentencias (205/205), funciones (48/48) y líneas (180/180), y 98.98% en ramas (98/99).
- **Evidencia visual.** Ocho capturas de la versión ajustada en escritorio de 1440×900 y móvil de 375×812, temas claro y oscuro, y cuatro adicionales con zoom nativo de Chromium al 200%, en `test-results/n04-screenshots/`. Axe registró cero infracciones críticas o graves en las ocho vistas estándar. Se comprobó ausencia de desbordamiento de página, ausencia de scroll de tabla en escritorio y desplazamiento por teclado dentro de la tabla móvil. La comprobación al 200% confirmó el ancho CSS de 720 px y ausencia de desbordamiento en ambas herramientas y temas.
- **Estado.** N04 `READY_FOR_REVIEW`. Etapa 02 `IN_PROGRESS`, G02 pendiente. Se mantienen el contraste SUIR/IR-4, la revalidación integral de 2027, la revisión operativa del aporte voluntario AFP, N02-O2 a O4, el aviso de Vite y la auditoría independiente de G02. La verificación visual automatizada corresponde a Chromium. Commit sugerido `fix: refine annual payroll projection UX`.

## Etapa 02 — cierre de N04 y checkpoint N05

- **Cierre N04, 2026-12-05.** El propietario aprobó N04 y las ocho correcciones N04-O1 a O8. Confirmó 14/14 validaciones manuales, 5/5 verificaciones visuales finales, 124/124 pruebas Vitest y 17/17 E2E reportadas. N04 `APPROVED`.
- **N02-O2.** El registro de fuentes de las reglas implementadas consigna autoridad, jurisdicción, emisión o publicación, consulta, verificación documental, sección, URL y vigencia o ámbito verificado. Las bases, tasas, topes, escalas y partidas enlazan sus fuentes. TSS-PISO enlaza específicamente al criterio sectorial del CNSS.
- **N02-O4.** La prueba de integridad comprueba referencias oficiales, unicidad, intervalos y cobertura diaria, tasas, multiplicadores de topes, anclas y continuidad al centavo de los tramos. Los casos de nómina anteriores continúan en la suite.
- **N02-O3.** La selección consulta el intervalo de cada escala después de validar la cobertura operativa de nómina. Enero a diciembre de 2026 siguen siendo los únicos meses cubiertos. La escala legal 2027 se mantiene para trazabilidad y pruebas aisladas. Fórmulas e inverso de N02 conservados.
- **Contraste.** Cinco casos coinciden al centavo con un recálculo independiente usando parámetros oficiales DGII/TSS y la convención de Devengo. Se documentó la diferencia entre el umbral mensual de RD$34,685.00 y la orientación de RD$34,700.00 en CA4598. Una comparación de convenciones de empate dio RD$0.01 de diferencia. La calculadora pública DGII y el ZIP IR-4 devolvieron HTTP 403 en la consulta directa. La consulta operativa SUIR/IR-4 requiere acceso autorizado y queda pendiente. [Resultados y checklist de auditoría](docs/PAYROLL_G02_EVIDENCE.md)
- **Metodología y privacidad.** La ruta estática `/metodologia` consolida cobertura, cálculo directo e inverso, partidas, frecuencia, proyección, fuentes y privacidad. La proyección funcionó con red desactivada y almacenamiento bloqueado, sin enviar ni conservar los datos sintéticos.
- **Comandos con Node v26.13.0 y npm 11.20.0.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`, `npm run test:e2e` y `npm audit` finalizaron con exit 0. Vitest 133/133 en ocho archivos, Chromium 19/19, nueva ruta prerenderizada, auditoría npm con cero vulnerabilidades reportadas. El primer pase detectó un sufijo incorrecto para el dominio institucional DGII en una aserción y un supuesto de recarga de tema en la E2E. Ambos quedaron corregidos en las pruebas.
- **Accesibilidad y capturas.** Axe sin infracciones graves o críticas en los escenarios auditados. Se comprobó el foco y teclado, ausencia de desbordamiento de página y zoom nativo al 200% para metodología, cálculo directo y proyección en ambos temas. Evidencia en `test-results/n05-screenshots/` y las capturas de regresión `test-results/n03-screenshots/` y `test-results/n04-screenshots/`.
- **Rendimiento local.** Chromium headless, build de producción local, viewport de 375×812, tres navegaciones por ruta y caché HTTP desactivada por CDP. Medianas de `DOMContentLoadedEventEnd`: sueldo 20 ms (26/20/20), proyección 21 ms (22/19/21) y metodología 30 ms (43/30/21). Son mediciones de laboratorio sin latencia simulada. Lighthouse no estaba instalado y las rutas siguen en vista previa con `noindex`. Firefox y WebKit no estaban instalados. Sin mediciones de campo ni Vercel Preview para este alcance.
- **Archivos nuevos.** `src/app/metodologia/page.tsx`, `tests/unit/payroll-registry.test.ts`, `tests/e2e/payroll-n05.spec.ts` y `docs/PAYROLL_G02_EVIDENCE.md`.
- **Archivos actualizados.** `src/app/page.tsx`, `src/lib/navigation.ts`, `src/domain/payroll/{calculate-payroll,coverage}.ts`, `src/domain/regulations/{payroll-rules,payroll-sources}.ts`, `tests/unit/payroll.test.ts`, `docs/{CALCULATION_SPEC,ARCHITECTURE,PAYROLL_N01_EVIDENCE}.md`, `PROGRESS.md` y `CHANGELOG.md`.
- **Pendientes.** El cotejo operativo de redondeo SUIR/IR-4, la revalidación integral de 2027, el límite operativo del aporte voluntario AFP, la auditoría fiscal y técnica independiente de G02 y el aviso informativo no bloqueante de Vite. Se mantienen las herramientas de la Etapa 02 en vista previa.
- **Estado al entregar el checkpoint.** N05 `READY_FOR_REVIEW`, Etapa 02 `IN_PROGRESS`, G02 pendiente de dictamen independiente. Commit sugerido en ese checkpoint `feat: document and verify 2026 payroll methodology`.

### Cobertura histórica del checkpoint N05

Resultados de la ejecución previa a las correcciones de G02, con 133 pruebas Vitest. La cobertura global del cierre figura en la sección de aprobación formal.

| Cobertura histórica N05 | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 91.96% (584/635) | 80.47% (470/584) | 87.97% (161/183) | 92.76% (526/567) |
| Dominio fiscal | 100% (219/219) | 98.98% (98/99) | 100% (53/53) | 100% (190/190) |

## Etapa 02 — correcciones de auditoría G02

2026-12-05 · `feat/02-payroll`, base `396e1d3` · N01–N05. El propietario aprobó N05 tras 5/5 verificaciones manuales. La auditoría independiente de Claude Code emitió **PASS CON OBSERVACIONES** con 0 hallazgos críticos, 0 altos, 3 medios y 7 bajos. Reportó 133/133 pruebas unitarias, 19/19 E2E y aproximadamente 161,794 comprobaciones matemáticas independientes sin discrepancias. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md)

| ID | Estado | Archivos y cambio | Evidencia y pruebas |
|---|---|---|---|
| M1 | Corregido | `payroll-sources.ts`, evidencia N01/G02. S01 enlaza a la compilación oficial de la Superintendencia de Bancos. | HTTP 200 con PDF y lectura de los seis artículos aplicables. Contraste con CNSS y TSS para 2026, integridad del registro y enlace en Chromium. |
| M2 | Corregido | `metodologia/page.tsx`, `AdditionalPayrollFields.tsx`. Escala, exención, ejemplo, pasos, redondeo, bases y advertencia de pagos fijos que encubren sueldo. | Resolución DGII S10, Guía 11 S22 y CNSS 390-01 S21. Ejemplo de RD$50,000 cotejado en Vitest. Tabla, ejemplo y descripción del campo en E2E. |
| M3 | Corregido | `Footer.tsx`. Aviso general sobre el carácter informativo de las estimaciones, determinación oficial y alcance de la asesoría profesional. | Presencia visible en el pie de página de metodología en Chromium. |
| B1 | Corregido con límite documental | `payroll-sources.ts`, `payroll-rules.ts`, `payroll-additional-rules.ts`, evidencia N01/G02. S11 identifica CA4598, S21 la 390-01, S22 la Guía 11 y S23 CA687. S06 enlaza al texto de la 380-02 y S07 a la p. 70 del PDF del Poder Judicial. | S05 se cita a través de su reproducción en la 390-01. El PDF directo de la 72-03 quedó sin cotejar. Vitest valida metadatos y asociaciones. |
| B2 | Documentado con contraste pendiente | Evidencia N01/G02 y `CALCULATION_SPEC.md`. Se verificó el art. 201.2 en texto legible y se revisaron las referencias tributarias. Se consignaron los resultados reportados por la auditoría, el alcance de la muestra y el efecto sobre la minimalidad. | Art. 201.2 en edición del Poder Judicial con HTTP 200. Código Tributario, Reglamento 139-98, resolución DGII de 2026, instructivo IR-3 y Guía 11. Paridad operativa con SUIR/IR-4 pendiente. |
| B3 | Corregido | `README.md`. Rutas reales, cobertura 2026, limitaciones y estado del gate. | Rutas verificadas en build/E2E y estado contrastado con el expediente G02. |
| B4 | Corregido | `coverage.ts`, `SalaryCalculator.tsx`, `CALCULATION_SPEC.md`. Fecha inicial derivada del cierre de cobertura, con aviso al usar el período anterior. | Reloj simulado en Chromium antes y después de medianoche dominicana, rechazo de una fecha manual de 2027 y restablecimiento. |
| B5 | Corregido | `frequency.ts`, `project-payroll.ts`, `SalaryResult.tsx`, `metodologia/page.tsx`. Conversión decimal compartida y tablas derivadas del registro. | Regresiones existentes de equivalencias y proyección, y tabla de ISR verificada en E2E. |
| B6 | Corregido, verificado en el DOM | `SalaryCalculator.tsx`. Se conserva el mensaje vigente cuando el importe solo cambia de formato. | Chromium comprueba una región de estado y ausencia de mutaciones o duplicados al salir del campo. Queda pendiente escucha con lector de pantalla real. |
| B7 | Corregido | `project-payroll.ts`, `CALCULATION_SPEC.md`. Se rechaza el contexto no admitido antes de recorrer el horizonte. | Vitest verifica `context-outside-coverage` sin cifras para un horizonte 2027 enteramente fuera de cobertura. La proyección sin meses válidos con contexto admitido sigue cubierta por una prueba existente. |

- **Archivo nuevo.** `src/domain/payroll/frequency.ts`. Regresiones añadidas en las suites existentes `payroll-n04.test.ts` y `payroll-n05.spec.ts`. Se actualizaron las expectativas de trazabilidad en `payroll-registry.test.ts` y `payroll.test.ts`.
- **Verificación final con Node 26.13.0 y npm 11.20.0.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`, `npm run test:e2e` y `npm audit --cache /tmp/devengo-g02-npm-cache` terminaron con exit 0. Vitest pasó 134/134. Cobertura global de 92.01% en sentencias, 80.26% en ramas, 88.04% en funciones y 92.80% en líneas. Dominio de nómina con 100% en sentencias, funciones y líneas y 98% en ramas. Turbopack prerenderizó las rutas. Chromium pasó 21/21. La auditoría npm reportó 0 vulnerabilidades.
- **Incidencias de verificación.** El primer build falló al abrir el puerto interno de Turbopack. Se preservó la caché de ese intento y el build pasó con caché limpia y permiso de red local. El primer acceso de npm al registro falló por DNS y se completó con permiso de red. Se corrigieron el importe esperado, calculado aparte con Decimal, y el selector del nuevo E2E de horas extra. Se mantienen los avisos informativos de Vite y Node sobre configuración y color de consola.
- **Evidencia visual.** `/metodologia` en Chromium sin desbordamiento a 375 y 1440 px, con axe sin hallazgos serios ni críticos en los escenarios probados. Capturas inspeccionadas en `test-results/n05-screenshots/metodologia-dark-375.png` y `test-results/n05-screenshots/metodologia-light-1440.png`.
- **Estado al entregar las correcciones.** `READY_FOR_REVIEW` para el dictamen focalizado y la decisión del propietario. Los pendientes se registran en el cierre formal.

## Etapa 02 — aprobación formal de G02

El 2026-12-05 el propietario aprobó expresamente N05, G02 y la Etapa 02 y aceptó las seis limitaciones residuales del dictamen focalizado. N05 conserva las 5/5 verificaciones manuales del propietario. La aprobación se limita al cierre de la etapa y el producto sigue en vista previa. [Dictamen, limitaciones y seguimiento](docs/PAYROLL_G02_EVIDENCE.md#dictamen-focalizado-y-aprobación)

La auditoría independiente y la revisión focalizada de Claude Code emitieron `PASS CON OBSERVACIONES`. Los hallazgos M1–M3 y B1–B7 quedaron atendidos, sin hallazgos críticos, altos ni medios pendientes de corrección. El auditor reportó 134/134 pruebas unitarias, 21/21 E2E en Chromium, 19/19 URLs normativas accesibles durante la revisión y resultados satisfactorios de lint, typecheck y build.

| Cobertura final reproducida por el auditor | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Global | 92.01% | 80.26% | 88.04% | 92.80% |

- **O1 cerrado.** La tabla histórica volvió al checkpoint N05 y quedó rotulada con su alcance.
- **O2 documentado, seguimiento abierto.** La prensa reportó que TC-01-2026-0010 quedó en estado de fallo el 17 de junio de 2026. El Tribunal Constitucional confirmó que se reservó el fallo. Al corte no se localizó una sentencia definitiva publicada. [Fuentes del expediente](docs/PAYROLL_G02_EVIDENCE.md#o2--seguimiento-de-tc-01-2026-0010)
- **Cierre documental.** `PROGRESS.md`, `CHANGELOG.md`, `README.md` y `docs/PAYROLL_G02_EVIDENCE.md`. Se conservan los resultados previos de pruebas y los avisos informativos de Vite y Node. Commit consolidado sugerido `feat: add verified payroll calculations`.

## Etapa 03 — checkpoint S01

- **2026-12-06 · S01 `READY_FOR_REVIEW`.** `feat/03-simulators`, base `3e62fab`, árbol limpio al iniciar. G02 aprobado según el cierre formal de Etapa 02. G03 y S02–S05 quedan pendientes.
- **Alcance.** F06 en `/simuladores/ofertas`, accesible desde el catálogo. Fecha y horizonte compartidos, motor directo por fecha, proyección ordinaria por mes y cifras en DOP. Disponible después de gastos, beneficios en especie por separado, diferencias B − A, efectivo por hora con traslado opcional y escenario de bono neto de un solo pago. El estándar de nómina 2026 conserva sus bases y vigencias y mantiene el mínimo sectorial sin verificar. Una fecha de 2027 queda fuera de cobertura. Un horizonte parcial presenta solo el subtotal cubierto y deja el total y el escenario con bono como N/D. La regalía queda N/D.
- **Fuentes y referencia.** Se reutilizan las reglas y fuentes aprobadas de G02. Los pagos monetarios adicionales se admiten como netos declarados con tratamiento ya confirmado. La composición se cotejó independientemente con `decimal` de Python a tolerancia RD$0.00, sobre ORD-02/04/05 y PROY-01/02. Disponible sintético de A/B de RD$44,191.00 / RD$364,624.72 al mes y RD$530,292.00 / RD$4,376,516.12 en el año. [Cálculo y fixture S01](docs/CALCULATION_SPEC.md#s01--comparación-de-ofertas-en-2026) · [Fuentes de nómina](docs/PAYROLL_N01_EVIDENCE.md)
- **Archivos nuevos.** `src/app/simuladores/ofertas/page.tsx`, `src/components/simulators/OfferSimulator.tsx`, `src/components/simulators/OfferResults.tsx`, `src/domain/simulations/compare-offers.ts`, `tests/unit/offer-comparison.test.ts` y `tests/e2e/offer-comparison.spec.ts`.
- **Archivos modificados.** `src/lib/navigation.ts`, `tests/e2e/payroll-n04.spec.ts` (expectativa de navegación que dependía de un catálogo con una sola herramienta), `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`.

### Verificación de S01

Node 26.13.0, npm 11.20.0 y Chromium local, sobre build de producción.

| Comando | Resultado |
|---|---|
| `npm run lint` | Exit 0 |
| `npm run typecheck` | Exit 0 |
| `npm run test` | 154/154, incluidas 20 de S01 |
| `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 154/154 con cobertura del dominio |
| `npm run build` | Exit 0. `/simuladores/ofertas` prerenderizada. Los primeros intentos devolvieron `Operation not permitted` al abrir el puerto interno de Turbopack. Se preservó el directorio de build previo y se compiló con caché limpia y permiso local. |
| `npm run test:e2e -- tests/e2e/offer-comparison.spec.ts tests/e2e/payroll-n04.spec.ts tests/e2e/foundation.spec.ts --grep 'S01\|simulators navigation\|home and catalog' --workers=2` | 8/8, seis de S01 y dos regresiones focalizadas de catálogo y navegación. |
| `git diff --check` | Exit 0 |

| Cobertura | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Dominio | 99.25 % (268/270) | 97.08 % (133/137) | 100 % (63/63) | 100 % (232/232) |
| Comparador S01 | 95.34 % (41/43) | 93.33 % (28/30) | 100 % (7/7) | 100 % (35/35) |

Los avisos de Vite sobre configuración ESM y de Node sobre color de consola siguen siendo informativos.

- **Privacidad.** Chromium inspeccionó método, URL, origen y cuerpo de las solicitudes observadas. Los datos de prueba quedaron fuera de las solicitudes y URL, con localStorage, sessionStorage, IndexedDB y cookies vacíos. El comparador funcionó tras la carga con red desconectada y escrituras de Storage bloqueadas. Recargar limpió la simulación.
- **Validación visual y de interacción agrupada.** Cuatro combinaciones de tema/tamaño (375×812 y 1440×900). Se inspeccionaron las capturas en móvil y escritorio, se comprobó teclado y foco, estado vacío, corrección de campo inválido, restablecimiento, reduced motion, tablas completas a 375 px para el fixture y ausencia de desbordamiento de página a 320/768 px con importes grandes. A 320 px la tabla se pudo desplazar con flechas. Axe reportó cero hallazgos graves o críticos en las cuatro combinaciones y la consola quedó sin errores en esas pruebas. Capturas en `test-results/s01-screenshots/ofertas-{light,dark}-{375,1440}.png` (artefactos locales ignorados por Git).

### S01-O1 — Ramas sin cubrir

La ejecución focalizada de `npm run test:coverage -- tests/unit/offer-comparison.test.ts --coverage.include=src/domain/simulations/compare-offers.ts --coverage.reporter=text --coverage.reporter=json` pasó las 20 pruebas de S01 y reprodujo la cobertura del comparador de la tabla anterior. El informe JSON de V8 identificó dos salidas sin ejecutar.

| Salida | Alcanzabilidad con el contrato actual | Riesgo |
|---|---|---|
| [`invalid` o `unsupported` de la proyección](src/domain/simulations/compare-offers.ts#L68) | Inalcanzable después de un cálculo mensual válido. Bruto y contexto son los mismos, el horizonte se deriva de una fecha de 2026 y el sueldo se evalúa sin partidas adicionales. El mínimo declarado es el mismo durante la proyección. Los meses sin reglas se tratan como meses sin cobertura en la proyección. | Si cambian los contratos o aparecen restricciones por mes, podría interrumpirse una comparación. La salida devuelve el error y evita presentar importes parciales como completos. |
| [`uncovered` de la proyección](src/domain/simulations/compare-offers.ts#L69) | Inalcanzable con las vigencias actuales. Ambos horizontes contienen el mes de la fecha validada. La cobertura y sus cambios empiezan el día 1, que es la fecha que consulta la proyección. Como mínimo, ese mes aporta al subtotal. | Una futura cobertura que empiece a mitad de mes podría admitir la fecha elegida y dejar un horizonte sin meses calculables. La salida devuelve «fuera de cobertura» sin cifras. |

Las dos salidas se conservan como defensas de integración. Los casos alcanzables de entrada inválida, mes sin cobertura, contexto no admitido y proyección parcial ya tienen pruebas. No se añadieron casos simulados para las ramas defensivas.

### S01-O2 — Inventario E2E

El **8/8 de Chromium** fue una ejecución focalizada de los seis E2E de S01 y dos regresiones previas de catálogo y navegación. Playwright `--list`, con la configuración y archivos de la base `3e62fab` en una copia temporal y luego en el árbol actual, confirmó lo siguiente por proyecto, archivo y título completo.

| Archivo | Base G02 | Actual |
|---|---:|---:|
| `foundation.spec.ts` | 6 | 6 |
| `payroll.spec.ts` | 4 | 4 |
| `payroll-n04.spec.ts` | 7 | 7 |
| `payroll-n05.spec.ts` | 4 | 4 |
| `offer-comparison.spec.ts` | — | 6 |
| **Total Chromium** | **21** | **27** |

Se conservan los 21 casos de G02. El caso de navegación de N04 mantiene su título y comprueba que la proyección sigue disponible en el catálogo ampliado. Esa regresión pasó en el 8/8. `--list` solo recopiló las pruebas, por lo que 27 es el inventario actual.

### Checklist manual agrupado para el propietario

Usar `/simuladores/ofertas` y los datos del [fixture sintético S01](docs/CALCULATION_SPEC.md#fixtures-sintéticos-de-s01). Este checklist queda pendiente de revisión del propietario.

- [ ] **Cálculo y vigencias.** Cargar S01-BASE. Verificar disponibilidad mensual A/B de RD$44,191.00 / RD$364,624.72 y diferencia anual de RD$3,846,224.12. Cambiar solo el beneficio en especie de A y verificar que cambia su fila y el disponible conserva el mismo importe. Subir el bono de A de RD$8,000 a RD$9,000 y comprobar que el efectivo con bono de A aumenta a RD$539,292.00. Restaurar S01-BASE, correr S01-VIGENCIA y S01-PARCIAL y verificar 1 de 12 meses cubiertos y total de 12 meses N/D. Probar S01-FUERA y comprobar que desaparecen las cifras.
- [ ] **Entradas, teclado y presentación.** Repetir S01-CERO y S01-NEGATIVO y verificar el porcentaje N/D y los cocientes esperados. Con S01-INVÁLIDO en horas, usar Tab para recorrer los controles y Enter para abrir los campos opcionales y restablecer. Confirmar que el error está asociado a su campo, corregir con `40.5` y comprobar que vuelven los resultados. Revisar ambas columnas a 375 px en claro y oscuro, y probar el desplazamiento de la tabla con flechas a 320 px con sueldos de RD$100,000,000 y RD$99,999,999.99. Completar el recorrido con zoom nativo al 200 %, lector de pantalla, Firefox y WebKit.
- [ ] **Privacidad y restablecimiento.** En una ventana privada, abrir Red y Almacenamiento de DevTools. Ingresar fecha `2026-04-17`, sueldos `73912.34` / `84523.45` y gasto A `9674.56`. Verificar que no aparecen en URL, solicitudes o almacenamiento. Desconectar la red tras cargar, ingresar un bono de A de `18765.43` y verificar que aparece el importe en el escenario. Reconectar y recargar. El comparador vuelve al estado pendiente con ambos sueldos vacíos.
- [ ] **Dictamen.** Solicitar la revisión independiente de solo lectura y registrar la decisión del propietario. S01 sigue `READY_FOR_REVIEW`. Commit sugerido `feat: add job offer comparison simulator`.

### S01 — Refinamientos UX01–UX05

**2026-12-06 · `READY_FOR_REVIEW`.** Rama `feat/03-simulators`, base `3e62fab`.

| ID | Resultado |
|---|---|
| UX01 | Un desplegable por oferta agrupa beneficios, gastos y bono por un lado y horas por el otro. Ayudas más cortas y aviso si un campo opcional requiere corrección. |
| UX02/03 | Resumen de efectivo A/B y diferencias B − A antes de las tablas. Muestra ceros, saldos y diferencias negativos, porcentaje N/D cuando A no es positiva, y subtotal explícito cuando faltan meses. Con cobertura parcial, el total y la diferencia anual quedan N/D. |
| UX04 | Las horas de trabajo y traslado tienen ejemplos de 40 y 5, respectivamente, y ayudas vinculadas al control. Se explica cómo sumar ida y vuelta en días presenciales. |
| UX05 | Las dos tarjetas conservan su altura natural. Chromium midió la altura de la tarjeta cerrada antes y después de abrir su vecina, en ambos sentidos y temas. |

- **Archivos de la ronda.** `src/components/simulators/OfferSimulator.tsx`, `src/components/simulators/OfferResults.tsx`, `tests/e2e/offer-comparison.spec.ts`, `PROGRESS.md` y `CHANGELOG.md`. La huella SHA-256 de `compare-offers.ts` coincidió antes y después. El motor fiscal, las reglas, `Header.tsx`, `ToolCard.tsx` y `globals.css` coincidieron con la base. Las superficies sólidas y el recorte horizontal global de G01-R18 se conservan.
- **Checks.** Con Node 26.13.0 y npm 11.20.0, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` y `git diff --check` terminaron con exit 0. Vitest pasó 154/154. `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` reprodujo para el dominio 99.25 % de sentencias, 97.08 % de ramas, 100 % de funciones y 100 % de líneas. La cobertura de S01 conserva los cuatro valores de S01-O1.
- **Regresiones focalizadas.** Chromium pasó 11/11 sobre el build de producción. Se ejecutaron los seis E2E de S01 (incluida privacidad) y cinco regresiones de catálogo, navegación, temas y movimiento reducido. Selección reproducible con `npm run test:e2e -- tests/e2e/offer-comparison.spec.ts tests/e2e/payroll-n04.spec.ts tests/e2e/foundation.spec.ts --grep 'S01|simulators navigation|home and catalog|theme toggle|honors prefers-reduced-motion|mobile navigation drawer' --workers=2`.
- **Validación visual agrupada.** Capturas en claro y oscuro a 375×812 y 1440×900, más detalle abierto en escritorio y caso parcial en móvil oscuro. Se verificaron foco, ayudas accesibles, desplazamiento interno con teclado y ausencia de desbordamiento de página a 320/768 px con importes grandes. La primera pasada de axe detectó contraste 4.43:1 en las diferencias del tema claro. Se aplicó el token de texto del sistema y la pasada final tuvo cero hallazgos graves o críticos en las cuatro combinaciones y con el detalle abierto en ambos temas. Sin errores de consola en los casos visuales probados.
- **Capturas locales.** `test-results/s01-ux-screenshots/ofertas-{light,dark}-{375,1440}.png`, `ofertas-detalles-light-1440.png` y `ofertas-parcial-dark-375.png`.
- **Pendientes del propietario.** Revisar las capturas con el checklist agrupado. Quedan pendientes la revisión independiente y las comprobaciones con zoom nativo al 200 % en Edge, lector de pantalla, Firefox y WebKit. G03 queda pendiente. Commit sugerido `feat: refine offer comparison experience`.

### S01 — Revisión independiente de AGY y correcciones B1/B2

**2026-12-06 · S01 `READY_FOR_REVIEW`.** El propietario comunicó el dictamen independiente de AGY **`PASS CON OBSERVACIONES`**, con dos hallazgos de severidad baja. El detalle de comandos, conteos y demás resultados de la revisión original queda pendiente de adjuntar. Los resultados de verificación que siguen corresponden a esta ronda de correcciones.

| Hallazgo de AGY | Corrección y evidencia de la ronda |
|---|---|
| **S01-REV-B1** · El efectivo por hora podía conservar un cero negativo tras el redondeo. | Se cuantiza al centavo y se devuelve `0.00` si el resultado es cero. Se conserva el signo de los negativos distintos de cero. Cinco pruebas cubren el cero exacto, los importes cercanos al cero y los empates de medio centavo, con y sin traslado. Chromium verificó `0.00` y `-0.01` en las dos filas. |
| **S01-REV-B2** · Las horas de trabajo y traslado podían sumar más de las horas que tiene una semana. | El dominio y el formulario aplican el límite físico de 168 h por oferta con aritmética decimal. Cinco pruebas cubren 167.99, 168.00, 168.01 y el límite con una entrada omitida. Chromium comprobó un único mensaje asociado a ambos campos con `aria-describedby` y `aria-invalid`, y la recuperación del cálculo al corregir cualquiera de las horas. |

- **Checks de la ronda.** Con Node 26.13.0 y npm 11.20.0 pasaron `npm run lint`, `npm run typecheck`, `npm run test` (164/164, 30 de S01), `npm run build` y `git diff --check`. `npm run test -- tests/unit/offer-comparison.test.ts` pasó 30/30. `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` reportó para S01 95.91 % de sentencias, 95.00 % de ramas, 100 % de funciones y 100 % de líneas. Permanecen las dos salidas defensivas descritas en S01-O1.
- **Regresiones.** `npm run test:e2e -- tests/e2e/offer-comparison.spec.ts tests/e2e/payroll-n04.spec.ts tests/e2e/foundation.spec.ts --grep 'S01|simulators navigation|home and catalog' --workers=2` pasó 9/9 en Chromium sobre el build de producción, siete casos de S01 y dos regresiones focalizadas de catálogo y navegación. El motor fiscal, las reglas, el módulo de ISR y la utilidad monetaria compartida coinciden con la base `3e62fab`.
- **Archivos de la ronda.** `src/domain/simulations/compare-offers.ts`, `src/components/simulators/OfferSimulator.tsx`, `tests/unit/offer-comparison.test.ts`, `tests/e2e/offer-comparison.spec.ts`, `docs/CALCULATION_SPEC.md`, `CHANGELOG.md` y `PROGRESS.md`. [Fixtures de frontera](docs/CALCULATION_SPEC.md#fixtures-sintéticos-de-s01)
- **Pendientes del propietario.** Verificar las dos correcciones con los fixtures de frontera y registrar el dictamen focalizado y la decisión. Quedan pendientes las comprobaciones manuales de zoom nativo al 200 % en Edge, lector de pantalla, Firefox y WebKit registradas en la ronda UX. G03 queda pendiente. Commit sugerido `fix: normalize hourly cash and validate weekly hours`.

### S01 — Aprobación formal del propietario

- **Revisión independiente inicial de AGY.** `PASS CON OBSERVACIONES`, 0 críticos, 0 altos, 0 medios y 2 bajos. Vitest 154/154, Chromium focalizado 11/11 y checklist independiente de navegador 13/13. UX01–UX05 y S01-O1/O2 verificadas. Privacidad, cálculos independientes e integridad fiscal confirmados.
- **Correcciones y dictamen focalizado.** S01-REV-B1 y S01-REV-B2 resueltos. Codex comprobó Vitest 164/164 y Chromium focalizado 9/9. AGY emitió `PASS` con 30/30 unitarias focalizadas y 1/1 E2E focalizada. Cobertura del comparador 95.91 % sentencias, 95 % ramas, 100 % funciones y 100 % líneas. Guardas defensivas conservadas y motor fiscal intacto respecto a `3e62fab` al cierre de S01. Cero hallazgos abiertos.
- **Validación del propietario.** Edge con zoom nativo al 200 % 4/4, Firefox 4/4 y Narrador de Windows 7/7. Total 15/15 PASS, sin observaciones adicionales. La evidencia cubre los escenarios probados de S01. WebKit queda pendiente para release.
- **Decisión.** S01 `APPROVED` por el propietario. Procede únicamente S02 y S03 del bloque B. S04, S05 y G03 quedan pendientes.

## Etapa 03 — Bloque B, S02 y S03

**2026-12-06 · S02 y S03 `READY_FOR_REVIEW`.** Rama `feat/03-simulators`, base `3e62fab`. Empezó con los cambios de S01 aprobados en el árbol de trabajo.

- **S02 · F07/F08.** `/simuladores/aumentos` reúne la comparación de sueldo bruto mensual actual, aumento en pesos o porcentaje y objetivo neto por F02. Muestra los cambios de bruto/neto, las deducciones y su variación marginal. La inflación acumulada manual tiene horizonte explícito de 12 meses y se aplica con vigencia fiscal compartida. Los gastos opcionales se restan una vez de cada neto, en pesos nominales. Hay N/D para porcentaje con base cero y tasa marginal con diferencia bruta cero. [Especificación y fixtures](docs/CALCULATION_SPEC.md#s02--aumento-objetivo-neto-e-inflación-manual)
- **S03 · F05 avanzado.** `/calculadoras/salario` habilita el incentivo monetario de desempeño pagado y confirmado como Otras remuneraciones. Reutiliza la clasificación existente de ingresos gravados. Se aplica solo en el cálculo directo de 2026 con sueldo ordinario positivo. Las comisiones y horas extra admitidas conservan sus bases y el recargo laboral sigue fuera del alcance. El inverso, la proyección y S01 conservan su contrato. La comparación 2026/2027 queda N/D hasta validar el paquete combinado. [Evidencia TSS y DGII](docs/PAYROLL_N01_EVIDENCE.md#s03--incentivo-monetario-identificado) · [Especificación y fixtures](docs/CALCULATION_SPEC.md#s03--incentivo-monetario-de-desempeño-en-la-nómina-directa)
- **Archivos nuevos.** `src/app/simuladores/aumentos/page.tsx`, `src/components/simulators/RaiseSimulator.tsx`, `src/domain/simulations/compare-raise.ts`, `tests/unit/raise-comparison.test.ts`, `tests/unit/payroll-s03.test.ts` y `tests/e2e/simulators-block-b.spec.ts`.
- **Archivos modificados.** `src/lib/navigation.ts`, `src/app/metodologia/page.tsx`, `src/components/calculators/AdditionalPayrollFields.tsx`, `src/components/calculators/SalaryCalculator.tsx`, `src/domain/payroll/contracts.ts`, `src/domain/regulations/payroll-additional-rules.ts`, `tests/e2e/payroll-n04.spec.ts`, `docs/CALCULATION_SPEC.md`, `docs/PAYROLL_N01_EVIDENCE.md`, `PROGRESS.md` y `CHANGELOG.md`. Los algoritmos directo e inverso, el selector de vigencias, la proyección, los parámetros fiscales y las dependencias coinciden con la base. S03 amplía el contrato y el registro de partidas.

### Evidencia del bloque B

- **Node 26.13.0 y npm 11.20.0.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` y `git diff --check` pasaron. Vitest 189/189, con 25 casos nuevos (16 de S02 y 9 de S03). Se cotejaron los importes con `decimal` de Python. La primera ejecución detectó una expectativa aritmética transcrita incorrectamente para −99.99 % de inflación. El primer build también detectó la forma de declarar un conjunto parametrizado; se corrigieron ambos casos y las corridas finales pasaron.
- **Cobertura del dominio.** `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` pasó 189/189. 99.34 % de sentencias (304/306), 97.79 % de ramas (177/181), 100 % de funciones (70/70) y 100 % de líneas (264/264). El dominio de nómina conserva 98 % de ramas y 100 % en las otras tres métricas.
- **Chromium focalizado 7/7.** Cuatro E2E del bloque B y tres regresiones de navegación, partidas existentes y S01. Comando `npm run test:e2e -- tests/e2e/simulators-block-b.spec.ts tests/e2e/payroll-n04.spec.ts tests/e2e/offer-comparison.spec.ts --grep 'S02|S03|simulators navigation|additional items|S01 concilia' --workers=2`. Se verificó que los datos observados no aparecen en URL, solicitudes ni almacenamiento y que S02 se limpia al recargar. En S02, axe sin hallazgos críticos o graves en claro/oscuro a 375 y 1440 px y sin desbordamiento de página a 320 px. Verificados teclado, foco y errores de entrada relevantes.
- **Capturas.** `test-results/block-b-screenshots/aumentos-{light,dark}-{375,1440}.png` y `test-results/block-b-screenshots/nomina-incentivo-1440.png`. Son artefactos locales ignorados por Git.

### Checklist del propietario y límites

- [ ] Contrastar S02 con su fixture. Cargar fecha 2026-02-01, bruto RD$50,000, 10 % de aumento, inflación manual 5 % y gastos RD$48,000. Verificar neto propuesto RD$49,189.83, cambio real 3.67 % y saldos −RD$2,809.00 / RD$1,189.83. Cambiar a objetivo RD$45,191.00 y verificar bruto mínimo RD$50,000.00. Probar inflación −100 % y fecha de 2027 para verificar el bloqueo.
- [ ] Contrastar S03 por partida y con la combinación del fixture. Verificar que el resultado se suspende antes de confirmar la clasificación, que el neto combinado de febrero es RD$68,757.56 y que 2027 sigue fuera de cobertura. Revisar la trazabilidad en metodología.
- [ ] Revisar independientemente ambos IDs y registrar el dictamen. Validaciones manuales con Edge, Firefox y Narrador de S01 aplican solo a S01. Los flujos del bloque B tienen evidencia local en Chromium. WebKit queda pendiente para release. S04, S05 y G03 quedan pendientes. Commit sugerido `feat: add salary raise and verified incentive simulations`.

### Bloque B — Revisión independiente de AGY y S02-REV-B1

**2026-12-06 · S02 y S03 `READY_FOR_REVIEW`.** El propietario comunicó los siguientes resultados de la revisión independiente.

- **S02:** `PASS CON OBSERVACIONES`, un hallazgo bajo, **S02-REV-B1**. Al colapsar «Inflación y gastos» con una entrada inválida, el encabezado no indicaba que había un error.
- **S03:** `PASS`, cero hallazgos. AGY verificó de forma independiente las fuentes DGII/TSS y confirmó que los cambios fiscales de S03 están acotados al contrato de nómina directa y al registro de partidas.
- **Evidencia de AGY:** Vitest 189/189, E2E focalizadas 8/8, comprobaciones independientes de navegador 22/23 y 32 E2E inventariadas. Dominio con 99.34 % de sentencias, 97.79 % de ramas y 100 % de funciones y líneas. Comparador S02 con 100 % en las cuatro métricas.
- **Notas:** S02-NOTE-1 es pulido opcional reservado para S05. S03-NOTE-1 es una nota de trazabilidad y se conservan los registros históricos. Ambas quedan fuera de la corrección actual.

**Corrección de S02-REV-B1.** Si la inflación o los gastos son inválidos, el botón «Inflación y gastos» muestra «Revisa los campos» en su nombre accesible, incluso al colapsar. Al reabrir, cada entrada conserva su error asociado. Corregir los valores restablece el subtítulo «Opcional» y los resultados. El cambio solo se activa en S02. Archivos de esta ronda: `src/components/calculators/AdvancedFields.tsx`, `src/components/simulators/RaiseSimulator.tsx`, `tests/e2e/simulators-block-b.spec.ts`, `CHANGELOG.md` y `PROGRESS.md`.

- **Verificación de la corrección:** `npm run lint`, `npm run typecheck`, `npm run test` (189/189), `npm run build` y `git diff --check` pasaron. Chromium pasó 8/8 E2E focalizadas con el filtro del bloque B, incluida la nueva regresión que introduce inflación de −100 % y gastos negativos por separado, colapsa con teclado, comprueba el indicador visible y el nombre accesible, reabre y confirma la recuperación del resultado. `npm run test:e2e -- --list` inventarió 33 pruebas después de añadir la regresión.
- **Cobertura focalizada de S02:** `npm run test:coverage -- tests/unit/raise-comparison.test.ts --coverage.include='src/domain/simulations/compare-raise.ts' --coverage.reporter=text` pasó 16/16 y reprodujo 100 % de sentencias (30/30), ramas (34/34), funciones (5/5) y líneas (26/26). La corrección se limita a presentación y pruebas de navegador.
- **Límites y pendientes:** La regresión de esta ronda se verificó en Chromium. Pendientes la comprobación focalizada del revisor, la aprobación del propietario y la validación del bloque B en Edge con zoom nativo, Firefox, WebKit y lector de pantalla real. La evidencia manual de S01 aplica exclusivamente a ese módulo. Sigue pendiente el contraste operativo externo con SUIR/IR-4 y la validación combinada de nómina de 2027. S04, S05 y G03 quedan pendientes.

### Cierre formal del bloque B por el propietario

- **S02 y S03 `APPROVED`.** AGY confirmó S02-REV-B1 resuelto con dictamen `PASS`, 12/12 comprobaciones de navegador y 1/1 E2E focalizada. El propietario verificó aumento en pesos, aumento porcentual con inflación, objetivo neto e incentivo de desempeño. Conciliación y revisión visual satisfactorias.
- **Registro para S05:** S02-UX01, destacar la comparación de bruto, neto y real. S02-UX02, priorizar el bruto necesario al elegir objetivo neto. S02-NOTE-1, espaciado del selector.
- Se conservan los límites de navegadores, lector de pantalla, contraste externo y cobertura fiscal documentados para el bloque B. S03-NOTE-1 sigue como nota de trazabilidad. La autorización de esta ronda cubre exclusivamente S04/F09.

## Etapa 03 — S04/F09, Mis simulaciones

**2026-12-06 · S04 `READY_FOR_REVIEW`.** Rama `feat/03-simulators`, base `3e62fab`, con S01–S03 aprobados por el propietario en el árbol de trabajo.

- **Flujo.** Nómina directa e inversa, equivalencias, proyección anual, ofertas y aumentos permiten guardar un escenario calculable al indicar un nombre y confirmar «Guardar en este navegador». En `/mis-simulaciones` se puede abrir una copia temporal que recalcula con la fecha fiscal o el horizonte guardado, renombrar, guardar un duplicado, eliminar un registro o limpiar la colección con confirmación. Las entradas de un formulario y los cambios en una copia abierta permanecen temporales hasta un nuevo guardado explícito.
- **Contrato.** Zod y versión 1 bajo la clave `devengo:scenarios:v1`. Máximo de 50 escenarios, nombres de hasta 60 unidades UTF-16 y colección de hasta 128,000 unidades UTF-16 de JSON. Guardado de entradas canónicas, opciones, supuestos y confirmaciones necesarios. Los resultados se recalculan y no se persisten. Los datos de simulación quedan fuera de URL, solicitudes y registros de aplicación. Los textos explican que el perfil de navegador puede acceder a los datos y que no hay sincronización.
- **Fallos y concurrencia.** Los datos corruptos y de versión desconocida se conservan y pueden eliminarse mediante confirmación. Las operaciones fallidas muestran un error y permiten seguir calculando. El tema y otras claves permanecen intactos. Web Locks serializa mutaciones cuando está disponible. El respaldo relee la colección antes de escribir y no puede garantizar dos escrituras exactamente simultáneas. [Contrato de almacenamiento](docs/ARCHITECTURE.md#fronteras-y-contratos)
- **Archivos nuevos de S04.** `src/app/mis-simulaciones/page.tsx`, `src/components/scenarios/{SaveScenario,SavedScenarios,ScenarioDialog}.tsx`, `src/lib/storage/{scenario-schema,scenario-storage}.ts`, `tests/unit/scenario-storage.test.ts` y `tests/e2e/saved-scenarios.spec.ts`.
- **Archivos modificados en S04.** `src/components/calculators/{SalaryCalculator,SalaryProjection}.tsx`, `src/components/simulators/{OfferSimulator,RaiseSimulator}.tsx`, `src/components/ui/Button.tsx`, `src/domain/payroll/project-payroll.ts`, `src/domain/simulations/{compare-offers,compare-raise}.ts`, `src/app/page.tsx`, `src/app/{metodologia,simuladores}/page.tsx`, `src/lib/navigation.ts`, `docs/ARCHITECTURE.md`, `PROGRESS.md` y `CHANGELOG.md`. El dominio solo expone esquemas existentes. Se conservan los algoritmos fiscales, las dependencias y los archivos de la mitigación G01-R18.

### Evidencia de S04

- **Checks.** Node 26.13.0/npm 11.20.0. `npm run lint`, `npm run typecheck`, `npm run test`, cobertura, `npm run build` y `git diff --check` pasaron. Vitest 200/200, con 11 casos de almacenamiento. `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.include='src/lib/storage/*.ts' --coverage.reporter=text` midió 97.56 % de sentencias, 93.79 % de ramas, 98.85 % de funciones y 98.55 % de líneas entre dominio y almacenamiento. En `lib/storage` por separado, 92.38 % de sentencias, 84.41 % de ramas, 94.11 % de funciones y 93.90 % de líneas. Parte de la integración de navegador se ejecutó en Chromium por fuera de la instrumentación de Vitest.
- **Chromium focalizado 12/12.** Siete casos de S04 y cinco regresiones de catálogo, navegación, S01, S02-REV-B1 y S03. Se comprobaron el consentimiento, la ausencia de guardado al cancelar, editar, navegar o recargar, el recálculo con entradas recuperadas, la confirmación de borrado, datos corruptos y desconocidos, almacenamiento bloqueado, cuota agotada y ausencia de los datos sintéticos en las solicitudes observadas. En la primera pasada se corrigió la identificación de excepciones DOM entre entornos y se limitó el selector de avisos a la región de la biblioteca.
- **Visual.** Chromium en claro/oscuro a 375 y 1440 px y comprobación de desbordamiento a 320 px. Axe sin hallazgos graves o críticos en las cuatro combinaciones. Capturas locales en `test-results/s04-screenshots/mis-simulaciones-{light,dark}-{375,1440}.png`.

### Checklist del propietario para S04

- [ ] Calcular una oferta de enero de 2026 con bruto A RD$500,000. Cancelar un intento de guardado y recargar para verificar que la lista queda vacía. Confirmar un segundo intento, abrir desde Mis simulaciones y comprobar la fecha fiscal y el neto A de RD$372,144.20. Editar la copia a febrero y volver a abrir para comprobar que el registro sigue en enero.
- [ ] Renombrar, duplicar, cancelar un borrado y confirmar el borrado individual. Confirmar «Limpiar todo» y verificar que el tema y otras claves se conservan. Repetir con datos corruptos o una versión desconocida. Con almacenamiento bloqueado o sin cuota, comprobar el aviso y la disponibilidad del cálculo.
- [ ] Solicitar revisión independiente y verificar teclado y lector de pantalla real, además de Edge, Firefox y WebKit. La evidencia de navegador de esta ronda es de Chromium. S05 y G03 quedan pendientes. Commit sugerido `feat: save simulations locally with explicit consent`.

### S04 — Revisión independiente de AGY y correcciones focalizadas

**2026-12-06 · S04 `READY_FOR_REVIEW`.** AGY emitió `PASS CON OBSERVACIONES`, con 0 hallazgos críticos, 0 altos, 1 medio y 2 bajos. Antes de esta corrección reportó Vitest 200/200, unitarias de S04 11/11, Chromium S04 7/7 y 40 E2E inventariadas. Verificó 30 o más escenarios independientes en navegador y confirmó privacidad, consentimiento, límites, recuperación, datos corruptos y concurrencia.

| Hallazgo | Corrección y regresión |
|---|---|
| S04-REV-M1 | Cada apertura vuelve a leer las entradas persistidas, monta una copia nueva, recalcula y enfoca el encabezado. Reabrir, cambiar de escenario o cerrar con cambios temporales muestra una confirmación. Cancelar conserva el formulario y devuelve el foco al disparador. El borrado de un escenario abierto y la limpieza total también advierten si se perderán cambios temporales. Regresión sobre la misma simulación, con reapertura limpia y con cambios, cancelación, confirmación, recálculo y foco. |
| S04-REV-B1 | El título de la copia abierta se deriva del registro guardado. El cambio de nombre conserva la instancia del formulario y sus cambios temporales. La regresión verifica el nuevo título, el resultado editado y las entradas persistidas. |
| S04-REV-B2 | El aviso se vincula a las entradas del último guardado explícito. Al editar queda oculto y al volver exactamente a esas entradas vuelve a aparecer. La regresión cubre entradas válidas diferentes, un estado sin resultado y la vuelta al mismo importe con otro formato. El registro persistido conserva el mismo contenido. |

- **Cobertura de almacenamiento.** La inicial reportada por AGY se reprodujo con la suite previa. Se añadieron pruebas sobre títulos y validación de cada clase relevante de escenario, IDs duplicados, excepciones de cuota y seguridad, lectura bloqueada, Web Locks y operaciones desactualizadas. `scenario-schema.ts` quedó al 100 % en las cuatro métricas. En `scenario-storage.ts` se conservan dos ramas defensivas sin pruebas artificiales. El respaldo para excepciones sin nombre no corresponde a los errores nativos habituales. El límite de tamaño al escribir no se alcanza con la cantidad y los campos acotados de v1. La lectura de colecciones sobredimensionadas sí se prueba.

| Almacenamiento | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Antes de las correcciones | 92.38 % | 84.41 % | 94.11 % | 93.90 % |
| Después de las correcciones | 99.04 % (104/105) | 97.40 % (75/77) | 100 % (17/17) | 100 % (82/82) |

- **Checks de la ronda.** Lint, typecheck, Vitest 212/212, build y `git diff --check` pasaron. Cobertura focalizada con `npm run test:coverage -- tests/unit/scenario-storage.test.ts --coverage.include='src/lib/storage/*.ts' --coverage.reporter=text` pasó 23/23. Chromium focalizado pasó 15/15 sobre el build de producción, con 10 casos de S04 y cinco regresiones de catálogo, navegación, S01, S02-REV-B1 y S03. El inventario actual es de 43 E2E tras añadir las tres regresiones.
- **Archivos de la ronda.** `src/components/scenarios/{SavedScenarios,SaveScenario}.tsx`, `src/components/scenarios/useRecoveredDraft.ts`, `src/components/calculators/{SalaryCalculator,SalaryProjection}.tsx`, `src/components/simulators/{OfferSimulator,RaiseSimulator}.tsx`, `tests/e2e/saved-scenarios.spec.ts`, `tests/unit/scenario-storage.test.ts`, `docs/ARCHITECTURE.md`, `PROGRESS.md` y `CHANGELOG.md`. Los módulos de almacenamiento y los contratos fiscales se conservan. G01-R18 y las dependencias coinciden con la base.
- **Límites y pendientes.** Pendientes de rango S04 la revisión focalizada independiente, la decisión del propietario y la verificación con Edge, Firefox, WebKit y lector de pantalla real. Las pruebas de esta ronda son en Chromium. Sin Web Locks, la lectura previa a la escritura detecta cambios observados, con la limitación de escrituras exactamente simultáneas ya documentada. S05 y G03 quedan pendientes.

### S04 — Aprobación formal del propietario

- **2026-12-06 · S04 `APPROVED` por decisión del propietario.** AGY emitió el dictamen final `PASS` con cero hallazgos abiertos. S04-REV-M1, S04-REV-B1 y S04-REV-B2 quedaron resueltos.
- **Evidencia independiente de AGY.** 23/23 unitarias de S04, 10/10 E2E de S04 y 6/6 comprobaciones focalizadas independientes. Inventario de 43 E2E al cierre de S04. Confirmó la integridad fiscal, el almacenamiento y las dependencias.
- **Cobertura de almacenamiento confirmada.** 99.04 % de sentencias, 97.40 % de ramas y 100 % de funciones y líneas. `scenario-schema.ts` al 100 % en las cuatro métricas. Las dos ramas defensivas restantes conservan la justificación de la revisión focalizada.
- **Alcance de la evidencia.** Las pruebas automatizadas de S04 corresponden a Chromium. Quedan pendientes las verificaciones de S04 en Edge con zoom nativo, Firefox, WebKit y lector de pantalla real. Las verificaciones manuales del propietario registradas para S01 se limitan a S01. La decisión autoriza continuar con S05 y deja G03 pendiente.

## Etapa 03 — S05, verificación integrada para G03

**2026-12-06 · S05 `READY_FOR_REVIEW`.** Rama `feat/03-simulators`, base `3e62fab`. S01–S04 aprobados por el propietario. Esta ronda parte de sus cambios locales, incluidos los archivos aún sin seguimiento. El dictamen independiente de G03 y la decisión del propietario quedan pendientes. Commit sugerido para la rama `feat: add salary decision simulators`.

### S05-A — Pulido visual

- **S02-UX01.** Aumentos agrupa bruto nominal, neto nominal y neto real en 12 meses. El cambio real aparece al introducir inflación, incluido 0 %. Los negativos conservan su signo, el cero se distingue de N/D y se explica el porcentaje con base cero.
- **S02-UX02.** Objetivo neto coloca el bruto mensual necesario como cifra principal. Conserva el neto alcanzado, el objetivo y el excedente. La región de estado anuncia el bruto, el neto alcanzado y el excedente después de actualizar el cálculo.
- **S02-NOTE-1.** El selector nativo reserva espacio para el indicador y recupera el indicador del navegador en colores forzados. Se conservaron los tokens, el flujo de teclado y los archivos de mitigación de G01-R18, verificados contra `3e62fab`. Esta ronda modifica la presentación de aumentos y sus E2E. El motor, las reglas, el almacenamiento y las dependencias quedaron intactos durante S05.
- **Archivos de la ronda.** `src/components/simulators/RaiseSimulator.tsx`, `tests/e2e/{simulators-block-b,saved-scenarios}.spec.ts`, `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`. Los tres archivos de código y pruebas ya existían sin seguimiento al inicio. Los reportes, capturas y la cobertura se generan en carpetas ignoradas por Git.

### S05-B — QA integrado

Entorno WSL2, Node 26.13.0, npm 11.20.0, Next.js 16.5.0 y Playwright 1.65.2. Se usó Chromium sobre el build de producción.

| Comando | Resultado |
|---|---|
| `npm run lint`, `npm run typecheck`, `git diff --check` | Exit 0. |
| `npm run test` | 212/212, 12 archivos. |
| `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.include='src/lib/storage/*.ts' --coverage.reporter=text --coverage.reporter=json --coverage.reporter=html` | 212/212. Cobertura conjunta y reporte en `coverage/`. |
| `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text` | 212/212. Reprodujo las métricas del dominio por separado. |
| `npm run build` | Exit 0 al recompilar con caché limpia y permiso de red local. Dos intentos iniciales fallaron en el puerto interno de Turbopack con `Operation not permitted`. Se preservó la caché generada antes de recompilar. |
| `npm audit --fetch-retries=0 --fetch-timeout=15000 --cache /tmp/devengo-s05-npm-cache` | Exit 0, 0 vulnerabilidades reportadas por npm. El primer intento sin permiso adicional falló por DNS. |
| `npm run test:e2e -- --list` | 45 casos en 7 archivos. |
| `npm run test:e2e -- --project=chromium --workers=2` | 45/45 en 35.4 s en la ejecución final. |

| Cobertura | Sentencias | Ramas | Funciones | Líneas |
|---|---:|---:|---:|---:|
| Dominio y almacenamiento | 99.27 % (408/411) | 97.67 % (252/258) | 100 % (87/87) | 100 % (346/346) |
| Dominio | 99.34 % (304/306) | 97.79 % (177/181) | 100 % (70/70) | 100 % (264/264) |
| Almacenamiento | 99.04 % (104/105) | 97.40 % (75/77) | 100 % (17/17) | 100 % (82/82) |
| `scenario-schema.ts` | 100 % | 100 % | 100 % | 100 % |

**Inventario.** Comparación por proyecto, archivo y título con Playwright `--list` de un archivo temporal de `3e62fab`: 21/21 casos G01/G02 conservados, 6 de Foundation y 15 de nómina. Los dos ajustes de S01–S03 en `payroll-n04.spec.ts` corresponden al catálogo ampliado y a la descripción de partidas. A los 43 casos del cierre de S04 se suman dos de S05. Distribución actual: 6 Foundation, 4 nómina, 7 N04, 4 N05, 7 ofertas, 6 bloque B y 11 escenarios guardados.

**Regresión y privacidad.** Las aserciones cubren nómina directa e inversa, topes por fecha, proyección ordinaria y parcial, extras confirmados, conciliación A/B y beneficios separados, aumentos, gastos, inflación negativa, cero, N/D y bloqueo de 2027. Se observaron URL, solicitudes y cuerpos de petición, `localStorage` y `sessionStorage` en flujos con datos sintéticos. Se comprobó que los borradores permanecen temporales y que la clave de escenarios cambia por acciones explícitas. Las pruebas cubren guardar, cancelar, recuperar, volver a abrir, renombrar, duplicar, eliminar, limpiar, datos incompatibles, almacenamiento bloqueado y cuota. Dos pestañas de Chromium comprobaron guardados concurrentes con Web Locks y el rechazo de una limpieza desactualizada. El respaldo sin Web Locks conserva el límite de escrituras exactamente simultáneas documentado en la arquitectura.

**Accesibilidad y visual.** Los 8 escaneos axe de aumentos y objetivo neto en temas claro y oscuro a 375 y 1440 px quedaron sin hallazgos graves o críticos. Se verificaron foco, teclado, estados vacío e inválido, colores forzados en el selector y ausencia de errores de consola en los recorridos instrumentados. El panel con un objetivo de RD$68,275,193.17 no desbordó a 320 ni a 768 px, con el desglose en su propia región desplazable. La primera corrida completa quedó 44/45 por una lectura separada de ancho al redimensionar. La prueba ahora comprueba el ancho de la página y el desbordamiento del panel en la misma lectura. Las dos auditorías visuales pasaron tres veces cada una con `npm run test:e2e -- tests/e2e/simulators-block-b.spec.ts --grep 'auditoría visual' --workers=2 --repeat-each=3`, además de la corrida completa final.

**Evidencia local.** Ocho capturas nuevas en `test-results/s05-screenshots/{aumentos,objetivo}-{light,dark}-{375,1440}.png`. La corrida final regeneró también las capturas de ofertas, proyección, nómina y biblioteca en `test-results/`. El informe HTML de Chromium quedó en `playwright-report/index.html`.

**Límites de entorno.** Los ejecutables compatibles con Playwright de Firefox y WebKit no están instalados en este entorno. La verificación se limita a Chromium y los casos ejecutados. Se conservan los avisos informativos de Vite sobre la carga de su configuración y de Node sobre el color de consola.

### S05-C — Expediente para la revisión independiente de G03

- **Alcance fiscal.** La revisión debe usar los fixtures y fuentes ya registrados, reproducir la conciliación de los simuladores y verificar los límites visibles de cada herramienta. La nómina integral de 2027 sigue deshabilitada. La comparación 2026/2027 y la regalía siguen N/D. Un horizonte parcial muestra solo el subtotal de los meses cubiertos. Permanecen pendientes el contraste operativo de redondeo con SUIR/IR-4 y el seguimiento documental de TC-01-2026-0010 y de la Resolución 72-03. Sigue sin verificarse el mínimo sectorial en el contexto estándar. [Fixtures S01–S03](docs/CALCULATION_SPEC.md#s01--comparación-de-ofertas-en-2026) · [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md#limitaciones-aceptadas-y-seguimiento) · [Fuentes y alcance del incentivo](docs/PAYROLL_N01_EVIDENCE.md#s03--incentivo-monetario-identificado)
- **Revisión independiente.** Reproducir los checks integrados, contrastar el fixture S02 con la presentación en ambos modos, revisar el árbol incluido lo que está sin seguimiento, y verificar reconciliación, errores y privacidad. Registrar el dictamen de G03 por separado. Quedan pendientes WebKit, Lighthouse y Vercel Preview para el alcance aplicable de release.

#### Checklist de referencia de la validación del propietario

El resultado general comunicado por el propietario consta en el registro siguiente.

- [ ] **Edge con zoom nativo al 200 %.** Alternar temas en `/simuladores/aumentos`, comparar monto y objetivo, y recorrer los campos y el desglose con Tab. Verificar cifras legibles, foco visible, scroll confinado a la tabla y que el encabezado y las tarjetas sigan visibles al desplazarse, como regresión de G01-R18.
- [ ] **Firefox.** Usar el fixture S02 con bruto RD$50,000, aumento 10 % e inflación 5 %. Verificar +10.00 %, +8.85 % y +3.67 %. Cambiar a objetivo RD$45,191.00 y comprobar bruto RD$50,000.00, neto alcanzado y excedente cero. Guardar una simulación, recargar, recuperarla y confirmar su eliminación.
- [ ] **Narrador de Windows.** Navegar el selector por teclado, escuchar el anuncio del bruto necesario en objetivo y leer los rótulos de la comparación, incluidos 0 % y N/D. Introducir inflación −100 %, comprobar el aviso al colapsar y corregir el dato. Cancelar un guardado y verificar el retorno del foco.

### G03 — Dictamen independiente y ajustes finales

- **Dictamen comunicado por el propietario.** AGY emitió `PASS` para S05 y `PASS CON OBSERVACIONES` para G03, con 10/10 criterios de G03 aprobados en la revisión. Reportó 212/212 unitarias, 45/45 E2E en Chromium y 8/8 comprobaciones independientes de navegador.
- **Cobertura confirmada por AGY.** En orden de sentencias, ramas, funciones y líneas, el dominio registró 99.34 %, 97.79 %, 100 % y 100 %. El almacenamiento registró 99.04 %, 97.40 %, 100 % y 100 %.
- **Validación del propietario.** Reportó satisfactorias las pruebas manuales en Edge con zoom nativo al 200 %, Firefox y Narrador, y la revisión visual. El reporte corresponde al árbol revisado antes de estos ajustes finales. La decisión formal se registró en el cierre de la etapa.
- **G03-OBS-B1.** S02 incorpora `wcag22aa` en los escaneos axe de aumentos y objetivo neto de la auditoría visual.
- **S04-UX01.** «Guardar simulación» se integra en el resumen de nómina directa e inversa, proyección, ofertas y aumentos como acción secundaria con un icono decorativo de marcador. Se conserva el diálogo de confirmación, el retorno de foco y el aviso de guardado al recuperar las mismas entradas después de un borrador inválido. En resultados sin cálculo válido se oculta la acción.
- **Límites y release.** Continúan los pendientes de WebKit, Lighthouse y Vercel Preview y los límites fiscales, documentales y del almacenamiento sin Web Locks. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md#limitaciones-aceptadas-y-seguimiento) · [Arquitectura](docs/ARCHITECTURE.md#fronteras-y-contratos)

**Verificación de los ajustes.** En WSL2 con Node 26.13.0 y npm 11.20.0 pasaron `npm run lint`, `npm run typecheck`, `npm run test` (212/212), `npm run build` (Turbopack con caché limpia), `git diff --check` y `npm run test:e2e -- --project=chromium --workers=2` (45/45 en 33.6 s sobre producción). Con `wcag22aa` se ejecutaron los ocho escaneos de S02 a 375 y 1440 px en ambos temas y un escaneo adicional del estado guardado a 320 px en oscuro. Cero hallazgos graves o críticos en esos escaneos. Las regresiones comprobaron el botón dentro del resultado en las cinco vistas, el retorno de foco al cancelar y guardar, y la recuperación del aviso sin reescritura tras volver a los valores guardados. Los ejecutables de Playwright para Firefox y WebKit siguen ausentes en este entorno.

**Evidencia visual.** Estado guardado de aumentos a 320 px en `test-results/g03-screenshots/aumento-guardado-dark-320.png`. La ejecución final actualizó las capturas de nómina en `test-results/n03-screenshots/`, proyección en `test-results/n04-screenshots/`, ofertas en `test-results/s01-ux-screenshots/` y aumentos y objetivo en `test-results/s05-screenshots/`. Informe en `playwright-report/index.html`.

**Archivos de la ronda.** `src/components/scenarios/SaveScenario.tsx`, `src/components/calculators/{ResultPanel,SalaryCalculator,SalaryResult,SalaryProjection}.tsx`, `src/components/simulators/{OfferResults,OfferSimulator,RaiseSimulator}.tsx`, `tests/e2e/{saved-scenarios,simulators-block-b}.spec.ts`, `PROGRESS.md` y `CHANGELOG.md`. Los archivos de simuladores, guardado y sus regresiones ya estaban sin seguimiento. La ronda no añade archivos de código ni dependencias.

## Etapa 03 — Aprobación formal de S05 y G03

**2026-12-06.** El propietario aprobó formalmente S05 y G03 y cerró documentalmente la etapa 03. S01–S05 y G03 quedan `APPROVED`. La aprobación corresponde a la etapa de simuladores en vista previa. La etapa 04 sigue `TODO` y la publicación queda pendiente.

- **Dictamen independiente.** S05 obtuvo `PASS`. G03 obtuvo `PASS CON OBSERVACIONES`, con 10/10 criterios aprobados y 8/8 comprobaciones independientes de navegador. Estos dictámenes se conservan como resultados de la revisión. [Dictamen y ajustes finales](#g03--dictamen-independiente-y-ajustes-finales)
- **Ajustes de cierre.** G03-OBS-B1 se atendió con la etiqueta `wcag22aa` en los escaneos axe de S02. S04-UX01 integró «Guardar simulación» como acción secundaria con marcador. La ejecución de Codex verificó el consentimiento explícito, el retorno del foco, el aviso de guardado y el comportamiento a 320 px.
- **Evidencia final.** Pasaron 212/212 unitarias y 45/45 E2E en Chromium sobre el build de producción, incluidas las 21 de G01/G02. El propietario reportó satisfactorias sus validaciones manuales en Edge al 200 %, Firefox y Narrador y su revisión visual. La cobertura previamente verificada fue 99.34 % de sentencias y 97.79 % de ramas en dominio, y 99.04 % de sentencias y 97.40 % de ramas en almacenamiento. Ambos registraron 100 % en funciones y líneas. Se usó la evidencia existente en este cierre documental.
- **Límites y pendientes.** La nómina integral de 2027 sigue deshabilitada. La regalía y la comparación de vigencias 2026/2027 siguen N/D. Permanece pendiente el contraste operativo con SUIR/IR-4, el seguimiento de TC-01-2026-0010 y el cotejo directo de la Resolución 72-03. El contexto estándar mantiene el mínimo sectorial sin verificar. Sin Web Locks, el respaldo tiene el límite documentado para escrituras simultáneas. Quedan pendientes WebKit, Lighthouse y Vercel Preview para el alcance aplicable de release. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md#limitaciones-aceptadas-y-seguimiento) · [Arquitectura](docs/ARCHITECTURE.md#fronteras-y-contratos)

### Inventario del commit de etapa 03

Rama `feat/03-simulators`, base `3e62fab`. El commit `bbbfb90` ya integra 41 archivos con el mensaje sugerido `feat: add salary decision simulators`. El cierre documental pendiente en el árbol de trabajo comprende `CHANGELOG.md`, `PROGRESS.md` y `README.md`. El inventario de abajo incluye ambos conjuntos, con 42 archivos distintos frente a la base. Los reportes de Playwright, las capturas de prueba y la cobertura se mantienen como evidencia local en directorios ignorados por Git.

**21 archivos modificados frente a la base**

```text
CHANGELOG.md
PROGRESS.md
README.md
docs/ARCHITECTURE.md
docs/CALCULATION_SPEC.md
docs/PAYROLL_N01_EVIDENCE.md
src/app/metodologia/page.tsx
src/app/page.tsx
src/app/simuladores/page.tsx
src/components/calculators/AdditionalPayrollFields.tsx
src/components/calculators/AdvancedFields.tsx
src/components/calculators/ResultPanel.tsx
src/components/calculators/SalaryCalculator.tsx
src/components/calculators/SalaryProjection.tsx
src/components/calculators/SalaryResult.tsx
src/components/ui/Button.tsx
src/domain/payroll/contracts.ts
src/domain/payroll/project-payroll.ts
src/domain/regulations/payroll-additional-rules.ts
src/lib/navigation.ts
tests/e2e/payroll-n04.spec.ts
```

**21 archivos añadidos frente a la base, incluidos en `bbbfb90`**

```text
src/app/mis-simulaciones/page.tsx
src/app/simuladores/aumentos/page.tsx
src/app/simuladores/ofertas/page.tsx
src/components/scenarios/SaveScenario.tsx
src/components/scenarios/SavedScenarios.tsx
src/components/scenarios/ScenarioDialog.tsx
src/components/scenarios/useRecoveredDraft.ts
src/components/simulators/OfferResults.tsx
src/components/simulators/OfferSimulator.tsx
src/components/simulators/RaiseSimulator.tsx
src/domain/simulations/compare-offers.ts
src/domain/simulations/compare-raise.ts
src/lib/storage/scenario-schema.ts
src/lib/storage/scenario-storage.ts
tests/e2e/offer-comparison.spec.ts
tests/e2e/saved-scenarios.spec.ts
tests/e2e/simulators-block-b.spec.ts
tests/unit/offer-comparison.test.ts
tests/unit/payroll-s03.test.ts
tests/unit/raise-comparison.test.ts
tests/unit/scenario-storage.test.ts
```
