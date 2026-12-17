# PROGRESS — Registro vivo

Fecha inicial: 2026-12-05. Última actualización: 2026-12-17. Etapa 01 aprobada e integrada en main mediante PR #1 (merge 396e1d3), con 2/2 checks de GitHub Actions exitosos. El propietario aprobó formalmente N05, G02 y la Etapa 02 el 2026-12-05. N01 y N02 están cerrados. N03 y N04 cuentan con aprobación del propietario.

| Etapa | Estado | Evidencia | Aprobación propietario |
|---|---|---|---|
| 01 | APPROVED | B01–B04 + 17/17 hallazgos resueltos + revisión diferencial final Claude Code (`PASS CON OBSERVACIONES`, recomienda aprobar `G01`: 23/23 unitarias, 6/6 E2E, `npm ci`, lint, typecheck, build, `npm audit` 0 vulnerabilidades) + `G01-R18` mitigado por validación manual en Edge + cierre `O1`, `O3`, `O5` | Aprobado — 2026-12-05 |
| 02 | APPROVED | N01 y N02 cerrados. N03 a N05 `APPROVED`. G02 `APPROVED` tras auditoría independiente y revisión focalizada con `PASS CON OBSERVACIONES`. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md) | Aprobación explícita del propietario — 2026-12-05 |
| 03 | APPROVED | S01–S05 `APPROVED`. S05 obtuvo `PASS` independiente y G03 obtuvo `PASS CON OBSERVACIONES`, con 10/10 criterios y 8/8 comprobaciones independientes de navegador. [Cierre de la etapa 03](#etapa-03--aprobación-formal-de-s05-y-g03) | S01–S05 y G03 aprobados por el propietario. Cierre de etapa — 2026-12-06. |
| 04 | APPROVED | L01–L06 and G04 approved. AGY’s final verdict was `PASS WITH OBSERVATIONS`. [Formal Stage 04 closure](#stage-04--formal-owner-closure) | Owner approval of L06, G04 and Stage 04 on 2026-12-17. Git integration and deployment pending. |
| 05 | TODO | Unstarted. Safari/WebKit carried forward to G05 release readiness. | Pending |

## Estado actual
The owner approved L06, G04 and Stage 04 on 2026-12-17. L01–L05 and G01–G03 retain their approvals. Git integration and deployment are pending on `feat/04-labor` at baseline `553a06e`. Stage 05 remains unstarted. Safari/WebKit verification is assigned to Stage 05 / G05 release readiness. Payroll coverage remains limited to 2026.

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
  - `npm ci` en una copia aislada eliminada tras la prueba: exit 0 — 465 paquetes instalados, 472 auditados, 0 vulnerabilidades.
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
- **Verificación final con Node 26.13.0 y npm 11.20.0.** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`, `npm run test:e2e` y `npm audit --cache "$(mktemp -d)"` terminaron con exit 0. Vitest pasó 134/134. Cobertura global de 92.01% en sentencias, 80.26% en ramas, 88.04% en funciones y 92.80% en líneas. Dominio de nómina con 100% en sentencias, funciones y líneas y 98% en ramas. Turbopack prerenderizó las rutas. Chromium pasó 21/21. La auditoría npm reportó 0 vulnerabilidades.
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
| `npm audit --fetch-retries=0 --fetch-timeout=15000 --cache "$(mktemp -d)"` | Exit 0, 0 vulnerabilidades reportadas por npm. El primer intento sin permiso adicional falló por DNS. |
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

## Etapa 04 — checkpoint L01

- **Fecha, ID y estado.** 2026-12-07, L01, `READY_FOR_REVIEW`. Rama `feat/04-labor`, base `553a06e`, árbol limpio al iniciar. G01–G03 `APPROVED`. El propietario autorizó solo L01.
- **Modelo y agentes.** Claude Code con Opus 5.5 como agente principal, por selección de la sesión. AGENT_STRATEGY recomienda Sonnet Medium. Tres subagentes de investigación de solo lectura con Sonnet, uno por ámbito:
  - A: regalía, vacaciones y prestaciones.
  - B: jornada, horas extra, nocturna y bonificación.
  - C: costo patronal y tratamiento fiscal.
  El agente principal verificó directamente el Código de Trabajo (arts. 76, 80, 82–86, 95, 147–165, 177–183, 203–205 y 219–227), las imágenes del Reglamento 258-93 (arts. 14, 32, 34 y 36–38), la Ley 87-01 (arts. 17, 18, 56, 57, 140, 199 y 201), la FAQ de la TSS (preguntas 13, 14 y 20), la CNSS 72-03 y la Ley 30-26 (arts. 16, 33 y 62). Cuota restante no disponible en esta sesión.
- **Alcance real.** L01 contiene:
  - registro de 18 fuentes con fecha de consulta, hash y estado de acceso;
  - matriz de reglas por herramienta con estados VERIFIED, PARTIALLY_VERIFIED y UNVERIFIED;
  - tratamiento ISR, TSS e INFOTEP;
  - cobertura y exclusiones;
  - integración con la proyección y el comparador sin doble conteo;
  - dependencias;
  - 18 hallazgos y 8 decisiones del propietario;
  - casos de referencia independientes;
  - contratos documentales para L02–L05.
  No hay calculadoras, UI, algoritmos ni cambios al motor fiscal.
- **Archivos.**
  - Nuevos: `docs/LABOR_L01_EVIDENCE.md`, `docs/LABOR_L01_FIXTURES.md` y `docs/LABOR_L01_CONTRACTS.md`.
  - Modificados: `docs/CALCULATION_SPEC.md` (enlace en §4), `PROGRESS.md` y `CHANGELOG.md`.
- **Fuentes y fixtures.**
  - Divisor 23.83 verificado en el Reglamento 258-93.
  - Tasas patronales AFP 7.10 % y SFS 7.09 %, SRL con cuota fija del 1 % y tope SRL de 4 SMN (86,699.20 y 92,892.00).
  - Exenciones del art. 86 del Código de Trabajo y del art. 299 k), y de la Ley 30-26 en sus arts. 16 y 33.
  - Los fixtures se derivaron con `decimal` de Python (precisión 40, mitad hacia arriba) sin código de Devengo, con tolerancia RD$0.00. Los casos frontera sin decisión quedan `BLOCKED_DECISION`.
- **Comandos.** No se ejecutaron lint, typecheck, test ni build porque L01 no modifica código. `git status --short` y `git diff --stat` revisados al cerrar.
- **Fuentes no accesibles.**
  - Calculadora del Ministerio de Trabajo: error de certificado. No se desactivó la verificación TLS.
  - Índice de resoluciones del Ministerio de Trabajo y CNS-01-2025: HTTP 473.
  - SIL del Congreso, Consultoría Jurídica y Gaceta Oficial: no consultados.
  - Guía 11 de la DGII: 404.
  - Instructivos antiguos de la TSS: 404.
  - Ley 187-07 oficial y Ley 116-80 oficial: solo copias secundarias.
- **Hallazgos principales.**
  - Sin contraste oficial ejecutado (F-01).
  - Convención de fechas (F-02) y definición de salario ordinario respecto de comisiones (F-04).
  - Superposiciones de tramos en 6 meses, 1 año y 5 años (F-05, F-07).
  - Acumulación del recargo nocturno con horas extra sin regla (F-12).
  - Reforma laboral no promulgada según la prensa, pendiente de confirmación oficial (F-17).
  [Matriz y decisiones](docs/LABOR_L01_EVIDENCE.md#disposición-de-hallazgos)
- **Límites preservados.** La nómina de 2027 y el paquete fiscal 2027 siguen bloqueados. La cobertura laboral propuesta es 2026. Se conservan las limitaciones aceptadas en G02 y G03.
- **Revisión independiente.** Codex, primera revisión: `BLOCKED` con 5 hallazgos altos y 3 medios ([revisión](docs/reviews/L01_CODEX_REVIEW.md)). **Aprobación del propietario.** Pendiente.

### L01 — remediación R1 (2026-12-07)

- **Estado.** `READY_FOR_REVIEW`. Remediación documental dirigida, sin subagentes. La revisión original se conserva sin cambios (SHA-256 `500a2563dec0cd5111c7cfaa72393bc5d67a2bafad181509255270f59402a60b`).
- **Fuentes primarias verificadas.** El agente principal verificó las fuentes citadas por el revisor:
  - SCJ 2011 (Tercera Sala), SCJ 2015 (Salas Reunidas) y SCJ-TS-22-1008;
  - Decreto 287-26 (G.O. 11239) y el aviso de Presidencia del 2026-06-02;
  - G.O. 11247 y el art. 1 del Código Civil;
  - Decreto 565-99 en la compilación de EGEHID;
  - Ley 187-07 en Consultoría (texto parcial);
  - Ley 116-80 en el sitio de INFOTEP (sin capa de texto, cotejada con la copia SITEAL).

  Quedan sin acceso para el agente principal la guía y la calculadora del Ministerio (TLS) y el texto de la DGII Consulta 14-2023.
- **Correcciones.**
  - **Regalía.** Sin tope duro ni selector de salario mínimo. Lectura de la duodécima parte completa, con cuarentena por encima de RD$79,301.60 (D-01).
  - **Vacaciones.** Elegibilidad del art. 179, salario del mes y derecho posterior al primer año como «no calculado».
  - **Horas extra.** Exceso diario con umbral cronológico de 68 h y límite trimestral no evaluado.
  - **SRL.** Régimen 548-03 / 287-26 con prima notificada obligatoria o N/D. INFOTEP 1 % patronal y retención del 0.5 % separada.
  - **L03.** Limitado al desahucio lícito, con protecciones del art. 75, la Ley 187-07 y estados por componente.
  - **Fechas.** Convención LAB-FECHA con exclusión de los bordes ajustados.
  - **Ley 30-26.** Conocida el 2026-06-20 en el Distrito Nacional y el 2026-06-21 en las provincias.
  - **Comisiones.** Devuelven `unsupported` explícito.
  - **Profit sharing.** Antigüedad al cierre o a la salida, fondo cero frente a fondo ausente y art. 38.d.
  - **Provisión.** Se elimina la provisión de vacaciones.
- **Fixtures corregidos.**
  - REG-06, INT-02 e INT-04 pasan a `blocked` con referencias de duodécima parte completa.
  - VAC-11 pasa de 8182.96 a 8812.42.
  - PRE-05 pasa de bloqueado a 17624.84.
  - HEX-06 pasa a HEXP-01 con 5728.08 (D-04).
  - EMP-07 pasa a N/D.
- **Fixtures nuevos.**
  - REG-07/07B, REG-09 a REG-12;
  - VAC-12 a VAC-15;
  - PRE-05B y PRE-10;
  - CES-13, CES-15 y CES-16;
  - L03-X01 a L03-X07 y MIX-01/02 (subtotal 147114.98);
  - HEXD-01 a HEXD-08 y NOC-01 (188.84);
  - BON-08 a BON-13;
  - EMP-07B, EMP-09 y EMP-10;
  - INT-05 (neto 46274.45) a INT-08;
  - DATE-01 a DATE-05;
  - pruebas de doble conteo.
- **Hallazgos nuevos.** F-19, por el conflicto en la fecha de vigencia del Decreto 287-26 (sin efecto en el cálculo), y F-20, por la mención del preaviso en el art. 32 frente al art. 14.
- **Archivos.** Reescritos `docs/LABOR_L01_EVIDENCE.md`, `docs/LABOR_L01_FIXTURES.md` y `docs/LABOR_L01_CONTRACTS.md`. Actualizados `docs/CALCULATION_SPEC.md` §4, `PROGRESS.md` y `CHANGELOG.md`. `docs/reviews/L01_CODEX_REVIEW.md` no se modificó.
- **Comandos.** `git status --short` y `git diff --check`. No se ejecutaron lint, typecheck, test ni build porque no hay cambios de código.
- **Pendiente.** Nueva revisión independiente y decisiones D-01 a D-08. L02 no se inició. No se marcó `APPROVED`.

### L01 — remediación R2 (2026-12-07)

- **Estado.** `READY_FOR_REVIEW`. Remediación dirigida de los bloqueadores L02 de la [re-revisión R1](docs/reviews/L01_CODEX_R1_REVIEW.md) (`BLOCKED`), sin nueva investigación amplia ni subagentes. Ambas revisiones se conservan sin cambios (SHA-256 `500a2563…f59402a60b` y `d100d547…082becb3b`).
- **L02.**
  - Se retira la cuarentena de RD$79,301.60: duodécima parte completa con la tensión del art. 219 documentada.
  - Se aceptan comisiones ordinarias confirmadas en la regalía (REG-11 = 30500.00).
  - Resultados `actual`, `forecast` y `payable` separados, con corte real, sin solapamiento, devengos hasta la salida confirmados y historial de pago de cuatro estados (`unknown` → N/D).
  - Vacaciones por período identificado con fechas de acumulación, historial de disfrute aparte y remuneración habitual aparte del pago parcial final.
  - La regalía queda ligada a la oferta y a sus meses de devengo; la proyección usa el pronóstico anual, no el saldo.
- **Fixtures.**
  - Corregidos: REG-06 (200000.00), REG-07B, INT-02 (4954516.12) e INT-04 B (4876516.12) pasan a `ok`; REG-11 pasa a 30500.00; DATE-01 a DATE-03 se reescriben.
  - Nuevos: REG-09B/09C, REG-10B, REG-11B, REG-13, REG-15 a REG-17, VAC-08B, VAC-16 a VAC-18, INT-04B, INT-09, DATE-06, EMP-11 y BON-14.
  - Condicionales: PRE-09, HEXD-04, HEXD-07, INT-05 (vínculo), EMP-07B y BON-14.
- **Condiciones bloqueantes.** C-L03-01 a 05, C-L04-01 a 04 y C-L05-01 a 04 quedan registradas en la matriz; esos contratos no están listos para implementar.
- **Archivos.** Actualizados los tres documentos L01, `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`. Las revisiones no se modificaron.
- **Comandos.** `git status --short` y `git diff --check`. No se ejecutaron lint, typecheck, test ni build porque no hay cambios de código.
- **Pendiente.** Nueva revisión independiente y decisiones del propietario. L02 no se inició. No se marcó `APPROVED`.

### L01 — remediación R3 (2026-12-07)

- **Estado.** `READY_FOR_REVIEW`. Remediación dirigida de la [re-revisión R2](docs/reviews/L01_CODEX_R2_REVIEW.md) (`BLOCKED`), sin investigación jurídica nueva ni subagentes. La política de regalía y comisiones no se reabrió. Las tres revisiones se conservan sin cambios (SHA-256 `500a2563…f59402a60b`, `d100d547…082becb3b` y `e73c0f25…98621e41`).
- **H1 (regalía).** Escenario canónico de filas de devengo con intervalo civil, cobertura exacta hasta el corte, ceros confirmados frente a meses ausentes, sin solapes ni días fuera del empleo o posteriores al corte, corte igual a la salida y pronóstico solo de meses cerrados. Resultados `accrued`, `annual` y `payable` separados, con historial `none-paid`, `partially-paid`, `fully-paid` o `unknown`.
- **H2 (vacaciones).** Fecha de referencia obligatoria; período completo a esa fecha; régimen ordinario exigible; uso `wholly-unused`, `partially-used` (días restantes verificados) o `unknown`; remuneración durante el empleo separada de la compensación en la terminación.
- **H3 (integración).** `projectAnnualWithChristmas` (L02) deriva la nómina ordinaria y la regalía del mismo escenario, con estados `invalid`, `unsupported`, `complete` y `partial`, y admite doce meses reales sin pronóstico.
- **M1.** La tabla de compuertas por checkpoint es autoritativa; LAB-FECHA, contratos y fixtures DATE alineados; la exclusión D-02 de 5 años se conserva; las 13 condiciones de L03–L05 siguen aisladas.
- **Fixtures.**
  - Regalía (sección reescrita): REG-09/09B/09C/09D, REG-10 a REG-10D, REG-11 a REG-11C, REG-15 a REG-15C y REG-16 a REG-22.
  - Vacaciones (sección reescrita): VAC-17B, VAC-18B, VAC-19/19B, VAC-20, VAC-21 a VAC-21C, VAC-22 y VAC-23/23B.
  - Integración: INT-01B, INT-03, INT-04B a INT-04E, INT-09 e INT-10.
  - Fechas: DATE-07.
- **Archivos.** Actualizados los tres documentos L01, `docs/CALCULATION_SPEC.md`, `PROGRESS.md` y `CHANGELOG.md`. Las revisiones no se modificaron.
- **Comandos.** `git status --short` y `git diff --check`. No se ejecutaron lint, typecheck, test ni build porque no hay cambios de código.
- **Pendiente.** Nueva revisión independiente y decisiones del propietario. L02 no se inició. No se marcó `APPROVED`.

## Etapa 04 — cierre de L01

- **Fecha y decisión.** 2026-12-07. El propietario registró L01 como `APPROVED` bajo validación por etapas y autorizó solo el cierre de L01 y L02.
- **Revisión independiente.** R3: `PASS CON OBSERVACIONES`, con las observaciones de aceptación L02-OBS-01 (orden de fechas antes de la cobertura de intervalos y precedencia determinista) y L02-OBS-02 (corrección de VAC-09). El dictamen se conserva tal como lo reportó el propietario; no hay archivo de revisión R3 en `docs/reviews/`.
- **Políticas aprobadas.** D-01 (duodécima parte completa con la tensión del art. 219 documentada), D-02 (exclusión de fronteras sin resolver; vacaciones con cierre en exactamente 5 años bloqueado), D-03 (fechas civiles, aniversarios anclados y ventanas de ambigüedad), D-04 (precisión completa y redondeo mitad hacia arriba por componente) y D-07 (comisiones ordinarias confirmadas solo en la regalía).
- **Abiertos.** D-05, D-06, D-08 y las 13 condiciones C-L03-01 a C-L05-04.

## Etapa 04 — L02 regalía pascual y vacaciones

- **Estado.** `READY_FOR_REVIEW`. Rama `feat/04-labor`, base `553a06e`. Claude Code, Sonnet 5.5, sin subagentes. Cuota restante no disponible en esta sesión.
- **L02-A regalía.** `calculateChristmasSalary` con el escenario canónico de devengos: cobertura civil exacta, filas reales y pronosticadas separadas, cero confirmado frente a mes ausente, comisiones ordinarias confirmadas, `accrued` / `annual` / `payable`, cuatro estados del historial, pago el 20 de diciembre y constancia con salida, exención ISR y no cotizable, advertencia `art-219-textual-tension`.
- **L02-B vacaciones.** `calculateVacation` con período anclado completo a la fecha de referencia, remuneración habitual ÷ 23.83, días restantes verificados, proporción del primer año en desahucio del empleador, remuneración durante el empleo separada de la compensación en la terminación, proporción posterior `not-calculated` y casos no soportados o ambiguos explícitos. `completedServicePeriods` ofrece al formulario solo períodos identificables.
- **L02-C UI e integración.** Páginas `/calculadoras/regalia` y `/calculadoras/vacaciones` con el sistema de diseño existente, preguntas Sí/No/No sé (el «No sé» nunca equivale a «No»), estados pendientes, no disponibles y bloqueados con mensajes en español. `projectAnnualWithChristmas` integra la regalía en la proyección anual (opción en año calendario 2026) y en el comparador (confirmación por oferta), derivada del mismo sueldo mediante un único escenario; la base ISR mensual, la proyección ordinaria, los resultados parciales y el escenario con bono no cambian. Sin confirmación la regalía sigue N/D. Catálogo, metodología y avisos actualizados.
- **Precedencia y observaciones.** L02-OBS-01: orden de fechas (I2) antes de la cobertura de intervalos (I5); salida anterior al ingreso, cortes fuera del empleo y empleos sin días en 2026 nunca devuelven `ok`; REG-10B devuelve solo `cutoff-must-equal-exit`. L02-OBS-02: VAC-09 corregido (ingreso 2020-01-01, período 2024-01-01 → 2024-12-31) → `blocked` D-02; la redacción anterior devuelve `accrual-period-mismatch`. Detalle en [CALCULATION_SPEC §4](docs/CALCULATION_SPEC.md#implementación-l02).
- **Conciliación de fixtures.** Ejecutables y coincidentes a RD$0.00: REG-01 a REG-22, REG-INV, REG-2027; VAC-01 a VAC-23B (VAC-09 corregido); INT-01, INT-01B, INT-02, INT-03, INT-04, INT-04B a INT-04E, INT-08 (sin línea de vacaciones), INT-09, INT-10; DATE-07 y los aniversarios de DATE-01 a DATE-04. Fuera de L02: INT-05 a INT-07 (L04), PRE, CES, HEX, NOC, BON, EMP, MIX y L03-X. No hubo discrepancias con los oráculos.
- **Comandos.**
  - `npm run lint`: exit 0. `npm run typecheck`: exit 0. `git diff --check`: sin errores.
  - `npm run test` / `npm run test:coverage`: 16 archivos, 293/293 (212 previas + 81 nuevas).
  - Cobertura de dominio (`src/domain/**`): 99.57 % sentencias, 98.24 % ramas, 100 % funciones, 100 % líneas. `domain/labor`: 99.73 / 98.71 / 100 / 100.
  - `npm run build`: exit 0, 15 rutas estáticas, incluidas `/calculadoras/regalia` y `/calculadoras/vacaciones`.
  - `npx playwright test --project=chromium`: 58/58 (45 previas + 13 nuevas de `tests/e2e/labor-l02.spec.ts`).
- **Accesibilidad y capturas.** axe con `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` sin violaciones graves ni críticas en ambas páginas, ambos temas, a 320, 375 y 1440 px; sin desbordamiento horizontal ni errores de consola. Teclado: radios nativos con flechas y anillo de foco, relleno con Enter. Capturas locales (ignoradas por Git) en `test-results/l02-screenshots/{regalia,vacaciones}-{light,dark}-{320,375,1440}.png`. No se afirma cumplimiento WCAG completo; falta la validación manual con lector de pantalla y zoom al 200 %.
- **Privacidad.** Cálculo local; prueba E2E sin solicitudes de otro origen, sin POST ni datos en URL, sin almacenamiento salvo el tema. Las respuestas de elegibilidad de la regalía no se guardan en simulaciones (esquema v1 sin cambios).
- **Preservado.** Nómina ordinaria, inverso, proyección parcial, ISR mensual, bloqueo de 2027, salvaguardas de doble conteo y mitigación G01-R18 (`Header.tsx`, `ToolCard.tsx` y `globals.css` sin cambios).
- **Archivos nuevos.** `src/domain/labor/{contracts,dates,christmas,vacation,annual-christmas}.ts`, `src/domain/regulations/{labor-sources,labor-rules}.ts`, `src/components/labor/{ChoiceGroup,ChristmasQuestions,ChristmasCalculator,VacationCalculator}.tsx`, `src/components/labor/labor-messages.ts`, `src/app/calculadoras/{regalia,vacaciones}/page.tsx`, `tests/unit/labor-{christmas,vacation,annual,registry}.test.ts`, `tests/e2e/labor-l02.spec.ts`.
- **Archivos modificados.** `src/domain/simulations/compare-offers.ts`, `src/components/calculators/SalaryProjection.tsx`, `src/components/simulators/{OfferSimulator,OfferResults}.tsx`, `src/lib/navigation.ts`, `src/app/calculadoras/page.tsx`, `src/app/metodologia/page.tsx`, `docs/{CALCULATION_SPEC,ARCHITECTURE,LABOR_L01_EVIDENCE,LABOR_L01_FIXTURES,LABOR_L01_CONTRACTS}.md`, `PROGRESS.md`, `CHANGELOG.md`.
- **Limitaciones.** Paridad con la calculadora del Ministerio y con SUIR no verificada (D-08 pendiente). Un solo período de vacaciones; proporción posterior al primer año no calculada; terminación por otras causas `unsupported`; pronóstico solo de meses completos; regalía en proyección/comparador solo para sueldo fijo uniforme de todo 2026. Cobertura de componentes de UI laboral no medida por pruebas unitarias (cubierta por E2E). WebKit/Firefox no ejecutados.
- **Commit sugerido.** `feat: add christmas salary and vacation calculators`
- **Revisión independiente.** Pendiente. **Aprobación del propietario.** Pendiente.

## Etapa 04 — remediación L02

- **Estado.** Revisión Codex de L02: `BLOCKED` ([informe](docs/reviews/L02_CODEX_REVIEW.md), sin cambios). Remediación `READY_FOR_REVIEW`. L01 y sus políticas aprobadas no cambian. Claude Code, Sonnet 5.5, sin subagentes. Cuota restante no disponible en esta sesión.
- **H1 — comisiones desconocidas.** El formulario solo fija las comisiones en cero con un «No» explícito. «No sé» suprime devengado, anual y saldo con un mensaje propio. Regresiones: unitaria Sí → No sé → No → Sí (20,400.00 → sin importe → 20,000.00 → 20,400.00) y E2E de la misma transición.
- **H2 — identidad del intervalo.** Borradores y confirmaciones de cero ligados a `kind|from|to`. Un cambio de intervalo descarta solo la fila afectada, conserva las demás y nunca prorratea. Regresiones: 31 ago → 14 ago (enero–julio conservados, agosto vacío, sin importe), 14 ago → 31 ago (el parcial de 14,000.00 no se reutiliza), confirmación de cero, real → pronóstico, fecha transitoriamente inválida y relleno solo de meses completos; E2E de ida y vuelta.
- **M1 — corte vacío frente a inválido.** `readDate` distingue `blank`, `valid` e `invalid`; `DateInput` informa `validity.badInput` mediante `onIncompleteChange` opcional. Un corte inválido suprime filas, pronóstico y resultados. Regresiones: año 10000 y fecha incompleta (unitarias y E2E en Chromium con teclado), recuperación al vaciar el campo.
- **M2 — pares de aniversario.** `servicePeriods` devuelve pares por convención (ajustada, desbordamiento). Regresiones: contraejemplo del revisor (ingreso 2024-02-29, evaluación 2026-03-01, período 2025-02-28 → 2026-02-28) → `accrual-period-mismatch`; par inverso rechazado; ambos pares válidos del año 2 y del año 1 → 14 días; período ordinario sin cambios.
- **M3 — simulaciones guardadas.** Aviso en el diálogo de guardado (si se respondió la regalía) y en la simulación reabierta (proyección y ofertas). Esquema v1 y guardado explícito sin cambios; E2E verifica que el registro guardado contiene solo `grossMonthly`, `horizon` y `minimum`.
- **M4 — advertencia D-01.** `projectAnnualWithChristmas` (complete y partial) y la regalía `complete` de cada oferta llevan `warnings: ["art-219-textual-tension"]`. Se muestra junto a los importes en proyección, comparador (una vez si aplica a A y B) y calculadora. Regresiones unitarias (200,000.00) y E2E.
- **M5 — anuncios.** La región `status` de la proyección y del comparador incluye la regalía, el total anual con regalía o el estado N/D, con el retardo existente. E2E: importe → N/D → importe al cambiar «pagos variables».
- **B1 — vacaciones.** El componente `not-calculated` explica que la proporción posterior al primer año está fuera del alcance de esta versión. Regresiones unitaria y E2E.
- **Comandos.**
  - `npm run lint`: exit 0. `npm run typecheck`: exit 0. `git diff --check`: sin errores.
  - `npm run test:coverage`: 17 archivos, 308/308 (293 previas + 15 nuevas en `labor-christmas-form`, `labor-vacation` y `labor-annual`).
  - Cobertura de dominio (`src/domain/**`): 99.57 % sentencias, 98.25 % ramas, 100 % funciones, 100 % líneas. `domain/labor`: 99.73 / 98.73 / 100 / 100. `christmas-form.ts`: 100 / 85.36 / 100 / 100.
  - `npm run build`: exit 0, mismas 15 rutas.
  - `npx playwright test --project=chromium`: 64/64 (58 previas + 6 nuevas). axe `wcag22aa` sin violaciones graves ni críticas en la proyección con advertencia, el comparador con regalía N/D y el corte inválido (`aria-invalid="true"`); se repitió la auditoría de ambos temas a 320/375/1440 px.
- **Preservado.** L02-OBS-01 y L02-OBS-02, fixtures y montos aprobados, nómina e ISR mensual, integración de fuente única, aislamiento A/B, esquema v1, procesamiento local, mitigación G01-R18, las 13 condiciones y el bloqueo de 2027.
- **Archivos nuevos.** `src/components/labor/christmas-form.ts`, `tests/unit/labor-christmas-form.test.ts`.
- **Archivos modificados.** `src/domain/labor/{vacation,annual-christmas,christmas}.ts`, `src/domain/simulations/compare-offers.ts`, `src/components/labor/{ChristmasCalculator,VacationCalculator}.tsx`, `src/components/labor/labor-messages.ts`, `src/components/calculators/{DateInput,SalaryProjection}.tsx`, `src/components/scenarios/SaveScenario.tsx`, `src/components/simulators/{OfferSimulator,OfferResults}.tsx`, `tests/unit/labor-{vacation,annual}.test.ts`, `tests/e2e/labor-l02.spec.ts`, `docs/CALCULATION_SPEC.md`, `PROGRESS.md`, `CHANGELOG.md`.
- **Limitaciones.** En Chromium, una fecha a medio escribir en un campo vacío no emite eventos hasta salir del control; se detecta al perder el foco. La detección de entrada incompleta se aplicó a las fechas de la regalía, no a las de vacaciones (allí las fechas son obligatorias y un vacío ya bloquea). Lector de pantalla real, zoom al 200 %, Firefox y WebKit siguen sin verificar.
- **Revisión independiente.** Pendiente (nueva ronda). **Aprobación del propietario.** Pendiente.

## Etapa 04 — remediación L02 R2

- **Estado de entrega.** `READY_FOR_REVIEW` el 2026-12-07, rama `feat/04-labor`, base `553a06e`. La revisión independiente de R1 mantuvo el bloqueo de L02 y dejó tres hallazgos parcialmente abiertos. R2 espera revisión independiente y decisión del propietario.
- **H2.** La sincronización omitía calendarios de cero filas. Al borrar el corte volvían el cero confirmado y el saldo de RD$17,500.00. Al volver a activar un pronóstico sin salarios reales reaparecían RD$30,000.00. Las dos regresiones fallaron sobre R1 y pasan en R2. Un calendario vacío válido descarta los borradores. Una fecha transitoriamente inválida conserva el último calendario válido y un cambio que deja intervalos intactos conserva sus salarios.
- **M1.** Chromium podía cambiar `validity.badInput` sin cambiar el valor serializado del control. La regresión falló mientras el campo conservaba el foco y el pronóstico seguía visible. R2 escucha entrada y fin de pulsación en los controles de fecha que solicitan esa validación, conserva la comprobación al salir del campo y valida las fechas con el esquema civil del dominio. Pasan las pruebas de campo incompleto antes de perder el foco, año de cinco cifras, borrado, recuperación y fechas de nómina y simuladores.
- **M5.** El anuncio dependía solo del devengado. La regresión esperaba el saldo N/D y seguía recibiendo el devengado de RD$20,000.00. R2 anuncia los cambios del devengado, el importe anual y el saldo por separado, incluidos los N/D. La prueba verifica las transiciones de ida y vuelta del anual y del saldo con devengado constante y sin reanunciar ese importe.
- **Pruebas.** Cuatro regresiones E2E escritas antes del cambio fallaron sobre R1 y pasaron sobre R2. `npm run lint`, `npm run typecheck`, `npm run test` (309/309), `npm run test:coverage -- --coverage.include='src/domain/**/*.ts'` (99.57 % sentencias, 98.25 % ramas, 100 % funciones, 100 % líneas), `npm run build` (15 salidas estáticas), `npm run test:e2e -- --project=chromium --retries=0` (68/68) y `git diff --check` pasaron. L02-OBS-01 y L02-OBS-02 pasaron 10/10 pruebas focalizadas.
- **Preservado.** H1, M2, M3, M4 y B1, las fuentes y fixtures aprobados, las fórmulas de nómina e ISR, el esquema v1, el procesamiento local, la mitigación G01-R18, el bloqueo de 2027 y las 13 condiciones posteriores.
- **Archivos.** `DateInput.tsx`, `ChristmasCalculator.tsx`, `christmas-form.ts`, `labor-l02.spec.ts`, `labor-christmas-form.test.ts`, `CALCULATION_SPEC.md`, `CHANGELOG.md` y este registro. Capturas Chromium en `test-results/l02-screenshots/`. Lector de pantalla real, zoom nativo al 200 %, Firefox y WebKit siguen sin verificar.
- **Commit sugerido.** `fix: complete regalía form and announcement regressions`.
- **Pulido visual de regalía.** «Rellenar meses» mide 48 px como el campo. Chromium confirmó la alineación a 768 y 1440 px y el apilado a ancho completo a 320 y 375 px. El foco visible con Tab y la activación con Enter funcionaron en los cuatro anchos. Lint, typecheck, build y 23/23 regresiones Chromium de L02 completados. Capturas antes y después en `test-results/regalia-fill-alignment/`.

## Stage 04 — L02 R2 closure

- **Owner decision (2026-12-07).** L02 R2 `APPROVED` following AGY's independent `PASS WITH OBSERVATIONS` as communicated by the owner. The earlier review and remediation records above preserve the state at each round. The project has no separate AGY R2 report file to cite.
- **“Rellenar meses” verification.** The adjustment is consistent with presentation-only source inspection and the saved before/after Chromium captures. The grid/subgrid, sizing and alignment are CSS classes on the group, field wrapper and button. Existing labels, disabled predicate, onClick and `fillFullMonths` contract are intact. The component predates Git tracking on this branch, so the exact pre-adjustment source is unavailable for a literal Git comparison. Reviewed saved 768 px before/after and 320 px after captures. The visual follow-up above records 320, 375, 768 and 1440 px and 23/23 Chromium L02 tests.
- **Fresh component probes.** Vitest/jsdom 2/2 against an isolated copy of the current component. Tab/Enter and pointer activate the same handler. Invalid amount disables the action. Full actual and forecast months populate, a partial-month draft retains its amount, and the actual/annual figures reconcile to RD$20,000.00 and RD$30,000.00. The probes provide interaction evidence. Saved Chromium captures provide layout evidence.
- **Fresh gates (Node 26.13.0).** `npm run lint`, `npm run typecheck`, `npm run test` and `npm run test:coverage -- --coverage.include='src/domain/**/*.ts'` exited 0. Vitest and coverage each passed 309/309 in 17 files. Domain coverage 99.57% statements, 98.25% branches, 100% functions and 100% lines. Vitest emitted the existing Vite config loader warning. `npm run build` exited 1 before compilation completed because Turbopack could not bind a port (`EPERM`), including the execution-permission retry. The `npm run build -- --webpack` fallback exited 1 while Next parsed TypeScript `--showConfig`; standalone typecheck passed. `npm run test:e2e -- --project=chromium --retries=0` exited 1 before tests when its server failed to start. A direct Chromium probe also failed on a restricted socket operation. The prior production build and Chromium counts above are historical. Fresh build and real-browser execution remain unverified in this session.
- **Remaining L06/G04 verification.** Live Ministerio calculator parity and SUIR remain unverified. D-08 still requires an owner decision on fallback evidence. Manual screen reader and native zoom at 200%, Firefox/WebKit and stage-wide regression/accessibility remain pending. The fiscal engine, 2027 block, privacy, schema v1, prior approvals and historical reviews are preserved.

## Stage 04 — L03 pre-implementation

- **State.** `READY_FOR_REVIEW` for AGY. Implementation remains gated. Branch `feat/04-labor`, HEAD/baseline `553a06e`, 2026-12-07. Codex / GPT-6.2 Sol / High as assigned by the owner. Preparation role.
- **IDs.** C-L03-01 through C-L03-05 have proposed contract dispositions. D-06 and the cesantía portion of D-02 await the owner's decision after AGY review. Retain all four cesantía boundary exclusions and the insufficient-notice exclusion. The approved L02 vacation exclusion is preserved.
- **Evidence and deliverables.** New [preparation dossier](docs/LABOR_L03_PREPARATION.md) and [fixtures](docs/LABOR_L03_FIXTURES.md). Updated this record, `CHANGELOG.md`, `docs/CALCULATION_SPEC.md` and the three L01 reference documents. Targeted sources include CT arts. 75–86, Ley 135-11 art. 8, Ley 187-07 arts. 1–2 and the cited SCJ/TC judgments. The independent Python Decimal oracle and civil-date checks ran against the documented inputs. The 57 acceptance cases specify expected results for implementation. No L03 executable tests exist yet.
- **Integrity and next gate.** Scoped `git diff --check` and whitespace checks for the five edited/new untracked labor documents passed. Whole-tree `git diff --check 553a06e` reports pre-existing trailing Markdown whitespace at `AGENT_STRATEGY.md:4`; its hash matches the session start. Session comparison verified hashes for source, tests, dependencies, prompts, instructions and archived reviews. No Git writes, app changes or deployment. The eight L04/L05 blockers and L06/G04 requirements remain open. Stop for independent AGY review and owner decision before implementation.
- **Suggested commit.** `docs: record L02 approval and prepare L03 contracts`.

## Stage 04 — L03 owner decisions and contract closure

- **2026-12-07.** The owner approved L03 preparation after AGY's `PASS WITH OBSERVATIONS` and authorized L03 implementation. D-06 covers lawful employer `desahucio`; the cesantía part of D-02 excludes the four unresolved art. 80 boundaries. C-L03-05 excludes insufficient/unverified notice. L03-AUD-M1, M2 and M3 are mandatory. L03-AUD-L1 is incorporated in the contract and acceptance cases. [Independent audit](docs/reviews/L03_AGY_PREPARATION_REVIEW.md)
- **L02 outstanding checks closed by AGY.** Independent L02 verdict `PASS`: lint and typecheck passed, Vitest 309/309, production build 15 static outputs, full Chromium 68/68 and separate “Rellenar meses” Chromium probe 13/13 across two themes and 320, 375, 768 and 1440 px. An observed warm-cache Turbopack panic was non-fatal and remains an L06/G04 monitoring item (L03-AUD-L2). Historical limitations from the earlier Codex run are retained as session evidence. L06/G04 official comparisons, manual screen-reader speech, native 200% zoom, Firefox and WebKit remain pending.

## Stage 04 — L03 implementation

- **Handoff.** `READY_FOR_REVIEW` on 2026-12-07, `feat/04-labor`, HEAD/baseline `553a06e`. Codex / GPT-6.2 Sol / High as assigned. Independent AGY review under Audit Standard v1.1 and owner approval remain pending for implementation.
- **Delivery.** `/calculadoras/prestaciones` covers ordinary private nonsectorized indefinite employment ending by a confirmed, lawful and undisputed employer `desahucio` in 2026. Calculates omitted/sufficient preaviso, cesantía and three acquired-rights lines through L02. Credits are scoped to one right and period. An unresolved line withholds the full pending total. The form clears payment confirmations on edits to eligibility or entitlement inputs. It only keeps applicable real earnings on a changed exit date and clears them on a replaced employment start or empty valid schedule.
- **Excluded.** Protected/disputed or unconfirmed cases, complex settlement and pre-1992 history, the four art. 80 overlaps and insufficient, unverified, cross-band or special notice. No variable-pay indemnity valuation, post-first-year vacation proportion, multi-period vacation cash compensation, ordinary wages, late penalties, reassessed 2027 amounts or net settlement. [Owner decisions and primary sources](docs/LABOR_L03_PREPARATION.md)
- **Test-first evidence.** Contract and fixture changes preceded code. The new Vitest suite failed before the L03 entry point existed. A later M2 regression demonstrated that a missing regalía month could suppress otherwise valid contrary salary evidence. It failed before the correction and passed after it, including disjoint slices, duplicate-date protection and unrelated periods. The executable matrix covers the 57 original case IDs plus the audit additions. [Fixtures and acceptance matrix](docs/LABOR_L03_FIXTURES.md)
- **Independent amounts.** Python Decimal (60 digits, half-up) and stdlib civil dates ran without application imports. The SHORT fixture reconciled to RD$64,062.11, the payment mix to RD$34,196.18, and MIX to RD$147,114.98. Cent-level rounding, leap/month-end dates and all tested neighboring brackets matched the acceptance fixtures. Full L02 and payroll/simulator regressions passed.
- **Final quality gates (Node 26.13.0).** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage -- --coverage.include='src/domain/**/*.ts' --coverage.reporter=text`, `npm run build`, `npm run test:e2e -- --project=chromium --retries=0` and `git diff --check` exited 0. Vitest 364/364 in 18 files (55 new L03 domain tests). Domain coverage 99.24% statements, 97.46% branches, 100% functions and 99.76% lines. Turbopack generated 16 static outputs, including the new route. Chromium 75/75 (7 new L03 cases). Vitest logged the existing config-loader warning. The final build completed cleanly after the earlier cache was regenerated.
- **Browser evidence.** Chromium verified local-only processing, reset/reload and route remount, loss of stale payment confirmations, exact balances and partial labeling, keyboard/visible focus, invalid dates and result announcements. Axe WCAG 2.2 AA reported no serious or critical findings in two themes at 320/375/768/1440 px with reduced motion and zero horizontal overflow. Captures and logs were local audit artifacts outside the published repository. L06/G04 retain D-08/official calculator and SUIR parity, actual screen-reader speech, native 200% zoom, Firefox and WebKit.
- **Inventory.** New `src/app/calculadoras/prestaciones/page.tsx`; `src/domain/labor/termination{,-input,-result,-indemnities,-payments}.ts`; `src/components/labor/{TerminationCalculator,TerminationFields,TerminationPayments,TerminationResults}.tsx` and `termination-form.ts`; `tests/unit/labor-termination.test.ts` and `tests/e2e/labor-l03.spec.ts`. Updated the catalog and methodology pages, `src/lib/navigation.ts`, regulations `labor-rules.ts` and `labor-sources.ts`, this record, `CHANGELOG.md`, `docs/CALCULATION_SPEC.md`, the L03 contract/fixtures and L01 cross-references.
- **Integrity.** `git diff --check 553a06e` and new-file whitespace checks passed. Hash comparison against the session start verified historical reviews, L02 calculators and domain, the fiscal engine, schema v1, dependencies and G01-R18 files. L01/L02 and G01–G03 approvals and all eight L04/L05 blockers are preserved. No Git writes or deployment. Suggested commit `feat: estimate employment termination benefits`.

## Stage 04 — L03 R1 remediation

- **Handoff.** `READY_FOR_REVIEW` on 2026-12-07, branch `feat/04-labor`, HEAD `553a06e`. Implementer assignment Codex / GPT-6.2 Sol / High. The pre-remediation baseline is the intentional uncommitted Stage 04 working tree. [Independent implementation audit and blocked verdict](docs/reviews/L03_AGY_IMPLEMENTATION_REVIEW.md)
- **L03-IMPL-M1 and M2.** Different fixed ordinary monthly rates at exit invalidate the indemnities that use the salary base. Statutory zeros and independently valid components survive. Unknown earnings retain the separate unclassified variable-pay declaration. The domain invalidates dependent indemnities and gives regalía an unavailable reason without requiring a hidden schedule.
- **L03-IMPL-M3 and M4.** Invalid payment or salary entries cannot submit as unknown. Invalid submissions clear stale totals and announce «Hay datos por corregir.». The error adapter resolves the domain credit index through the submitted credit ID and component, maps sums to their contributing amounts and associates date, vacation-day and earnings errors with their controls. Chromium verified visible inline errors, accessible descriptions, expanded sections, keyboard focus, correction and removal. [Adapter tests](tests/unit/labor-termination-form.test.ts) · [Chromium tests](tests/e2e/labor-l03.spec.ts)
- **L03-IMPL-L1(a–c).** Both ordinary salary and commissions are excluded as evidence when their row contradicts a zero confirmation. Incomplete commissions affect the result only in applicable actual intervals, including when ordinary earnings for the same row are missing. The 19 adapter tests exercise form mapping without invoking the domain engine.
- **RED/GREEN.** The same initial tests produced 20 unit failures and six Chromium failures against the unmodified application baseline, then 78/78 unit and 6/6 Chromium passes after the correction. Supplemental RED/GREEN probes recorded an intermediate incomplete-commission regression and an earnings-row error association regression and verified both fixes. The evidence package holds the commands, exit codes, source overlays, screenshots and SHA-256 manifest outside the publication set. [L03 R1 evidence inventory](docs/LABOR_G04_ARCHIVE.md#repository-local-evidence)
- **Final gates (Node 26.13.0, npm 11.20.0).** Lint, typecheck, full unit suite (391/391 in 19 files, including 63 L03 domain and 19 adapter tests), production build (16 static outputs), Chromium (82/82, zero retries) and Git whitespace checks passed. Domain coverage was 99.43% statements, 97.82% branches, 100% functions and 99.88% lines. Isolated `termination-form.ts` coverage was 87.41%, 75.49%, 92.30% and 96.55% respectively. The sandboxed Turbopack production attempt failed on port access. A fresh generated cache and localhost-authorized runs completed the baseline and final builds. Vitest retained its existing config loader warning.
- **Integrity and scope.** The working-tree hash comparison found changes only in L03 source, tests and the handoff/contracts. L02 standalone, fiscal code, schema v1, explicit saving, local-only processing, 2027 coverage and L04/L05 blockers remain governed by their existing contracts. Protected files and historical reviews matched the session baseline. No Git writes or deployment.
- **Remaining review.** The seven new Chromium cases use black-box assertions on the production route. Focused independent AGY closure and owner approval remain pending. Native screen-reader speech, native zoom at 200%, Firefox/WebKit, D-08 and official calculator/SUIR comparison remain with L06/G04. Suggested commit `fix: remediate L03 termination validation and error mapping`.

## Stage 04 — L03 R1 owner approval

- **2026-12-07.** The owner explicitly approved L03 R1 under AGY's focused `PASS WITH OBSERVATIONS`. L03 is **`APPROVED`**. The audit closed `L03-IMPL-M1` through `M4` and `L1`; the reported gates included 391/391 units and 82/82 zero-retry Chromium tests. Prior closure and RED/GREEN logs remain historical evidence. The local archive `tmp/l03-r1-evidence/SHA256SUMS` independently reported 60 files in AGY's review and passed its integrity check in this preparation session. [R1 audit](docs/reviews/L03_AGY_R1_REVIEW.md)
- **L06/G04.** Live Ministerio/SUIR parity and D-08, manual screen-reader speech, native 200% zoom, Firefox/WebKit and stage-wide regression/accessibility remain pending. AGY's low-risk uncovered fallback branches in `termination-form.ts` remain observations. [R1 evidence and limitations](docs/reviews/L03_AGY_R1_REVIEW.md#8-repository-integrity-remaining-limitations--evidence-index)

## Stage 04 — L04 pre-implementation

- **2026-12-07 · Handoff.** Documentation and research on `feat/04-labor`, HEAD `553a06e`, from the existing intentional working tree. Assignment was Codex / GPT-6.2 Sol / High. Preparation `READY_FOR_REVIEW`; implementation `BLOCKED` pending AGY review and owner adoption of P-L04-01 through P-L04-04.
- **C-L04-01–04.** Proposed default Saturday-noon interval and a complete documented workweek or internally reconciled preclassification. Excluded scheduled ordinary time past 68 hours; the Decimal breakdown reconciles both historical HEXD-04 gross figures. Default Sunday HEXD-07 is a weekly-rest case; INT-05 depends on independent paid receipt evidence for the covered N04 direct month. For bonificación, require 2026 fiscal overlap, supported eligibility and internally consistent company data to calculate positive allocations. Distinguish cap, gross, worker INFOTEP, ISR and net; 2027 ISR/net N/D. [Decision matrix and primary sources](docs/LABOR_L04_PREPARATION.md)
- **Evidence.** G.O. versions of CT and Decreto 258-93, SCJ judgments, DGII guidance, direct official Ley 116-80 and the published 2026 holiday announcement index. The full Ministerio calendar should be checked independently before freezing the registry. Live calculator/help and SUIR operations were unavailable. The matrix walks 90 boundary and adversarial cases through expected states and includes dedicated financial form-adapter tests and durable RED/GREEN instructions. The extracted Python oracle passed 70 monetary, 16 civil time/date and 3 Fraction cross-checks. L04 feature tests and browser evidence await implementation. [Fixtures, command and exact expectations](docs/LABOR_L04_FIXTURES.md)
- **Baseline quality.** Node 26.13.0 / npm 11.20.0. `npm run lint`, `npm run typecheck`, `npm run test` exited 0 (19 files, 391 tests). `npm run build` exited 1 on Turbopack's local CSS-worker port bind (`Operation not permitted`), including with a local-bind permission request. `npm run build -- --webpack` exited 1 because Next.js could not parse TypeScript's `--showConfig` output. Existing build and Chromium results in the approved L03 R1 review remain the historical evidence. No new L04 route exists for E2E, coverage or captures.
- **Files and scope.** New `docs/LABOR_L04_PREPARATION.md` and `docs/LABOR_L04_FIXTURES.md`. Updated this record, `CHANGELOG.md`, `docs/CALCULATION_SPEC.md`, `docs/TEST_PLAN.md` and the three L01 reference documents. No application or test source, dependencies, Git state, reviews, or deployment changed. The prior approvals, fiscal engine, G01-R18, schema v1, explicit saving, local privacy and 2027 payroll/combined block remain intact. All four L05 blockers, D-05, D-08 and L06/G04 limitations remain pending. `git diff --check`, `git diff --check 553a06e` and untracked whitespace checks passed. Hashes matched the session baseline for all 165 pre-existing files outside the seven documentation edits.
- **Handoff.** Independent AGY pre-implementation evidence/contract review, followed by owner decision. Suggested commit `docs: record L03 approval and prepare L04 contracts`.

## Stage 04 — L04 owner decisions and implementation

- The owner approved L04 preparation under AGY’s `PASS WITH OBSERVATIONS`, adopted P-L04-01 through P-L04-04, and made L04-AUD-M1–M4 and L1(a–d) mandatory. AGY reconciled the 12 observed holidays and ran all baseline gates. [Independent audit](docs/reviews/L04_AGY_PREPARATION_REVIEW.md) · [Contract amendments](docs/LABOR_L04_PREPARATION.md) · [Amended fixtures](docs/LABOR_L04_FIXTURES.md#mandatory-audit-additions)
- Implementation started on `feat/04-labor` at `553a06e`, with intentional Stage 04 changes. Internal blocks are A (working time), B (bonificación), C (paid overtime and final quality gates). D-05/D-08, all four L05 blockers and L06/G04 verification remain pending.
- **L04-A implemented.** Default Saturday-noon workweek, reviewed 2026 holiday registry, detailed template with explicit confirmation and exceptions, exact preclassified bounds (M2), full ordinary day before excess (M1), narrow ordinary-after-68 exclusion, pure ordinary night tool, and separate base/premium/gross lines. Added `/calculadoras/horas-extra`. Focused Vitest recorded 23 assertion failures against pre-implementation entry points and 23 passes with the same expectations. Block B follows.
- **L04-B implemented.** Added `/calculadoras/bonificacion` with a first-class cap-only path, verified allocation, distinct unknown/confirmed-zero/rounded-zero states and separate worker INFOTEP. M4 covers sub-cent cap, cap-only before close after an eligible exit, and nonpositive-profit payment-date rejection. L1 covers December salary after a fixed raise, withholding cent boundaries and individual rounding disclosure. Focused Vitest passed 22 tests. Block C follows.
- **L04-C integrated.** Added a volatile receipt form in the N04 direct salary route. It validates the full existing and prospective payroll, then changes only `paid-overtime` with explicit acceptance. The receipt, confirmations and provenance are held locally in memory. Focused Vitest recorded 8 expectation failures before the adapter and 8 passes with it. Final browser and coverage verification in progress.

### Stage 04 — L04 implementation verification

**`BLOCKED` at the final production/browser gate.** Blocks A–C are implemented and available for review. AGY implementation review remains pending. No L04 checkpoint approval was recorded.

| Condition | Implementation evidence and remaining verification |
|---|---|
| C-L04-01 | `working-time.ts` and the `horas-extra` route enforce the complete default week, 12 verified holidays, exact intervals and documented preclassification. M1 rejects a same-day extension after partial ordinary work. M2 rejects both impossible tail profiles and the closed-Saturday contradiction. W/H domain and adapter suites pass. |
| C-L04-02 | The 68-hour neighboring-second/minute cases and narrow `ordinary-after-68` exclusion pass. The standalone night shift checks actual overlap before shift scope (L1b). Overtime rounded zero and the 51-week coverage disclosure address L1a/d. HEXD-04's alternate totals remain arithmetic references. |
| C-L04-03 | Sunday HEXD-07 remains separate from the verified receipt behind INT-05. N04 direct receipt tests verify one replacement, complete proposed-pay validation, union overflow and malformed or unconfirmed unrelated fields (M3). The rendered DOM probe verifies edit/revert staleness, single application, and month-change removal after equivalent display formatting. Production lifecycle/browser tests remain pending. |
| C-L04-04 | The `bonificacion` route distinguishes a maximum cap from gross, INFOTEP, and net. M4 verifies the zero-rounded positive raw cap, cap-only after a covered exit before close, and rejected payment dates with nonpositive profits. L1a/c/d cover the INFOTEP half-cent threshold, fixed December wage after a raise and individual rounding. ISR/net stay N/D. |

- **Test-first evidence.** Replayed unchanged final focused assertions against provisional entry points in an isolated copy. A 41 RED/41 GREEN, B 36/36, C 9/9. The RED builds reach assertions and contain no import or compilation failure. Three additional rendered-DOM tests cover labelled errors, focus, clearing stale amounts, cap-only and local receipt lifecycle. Fixtures and obligations are in [LABOR_L04_FIXTURES.md](docs/LABOR_L04_FIXTURES.md). The independent Python replay passed 70 Decimal, 16 civil time/date and 3 Fraction checks, plus 7 new audit-boundary Decimal checks.
- **Gates.** Node 26.13.0 and npm 11.20.0. `npm run lint` and `npm run typecheck` exited 0. `npm run test` passed 480/480 in 25 suites. Exact domain coverage was **99.20% statements, 98.07% branches, 100% functions, 99.75% lines**. Adapter-only coverage (statements / branches / functions / lines): working time **96.92 / 92.59 / 100 / 100%**, profit sharing **93.93 / 90.90 / 100 / 98.21%**, paid-overtime transfer **98.43 / 93.50 / 100 / 100%** (20 tests).
- **Production and browser.** Default `npm run build` exited 1 with Turbopack's Geist CSS-worker port bind `Operation not permitted` under both the default and local-bind permission runs. Webpack exited 1 on TypeScript `--showConfig` parsing. The full `npm run test:e2e -- --project=chromium --retries=0` exited 1 before running tests because the production server could not find a build. Discovery lists 86 Chromium tests, including four L04 cases covering M3, keyboard and stale inputs, both themes and 320–1440px, WCAG 2.2 AA axe, and privacy. Production browser results and screenshots remain unverified. Logs and exact commands are retained below.
- **Inventory.** New routes `src/app/calculadoras/{horas-extra,bonificacion}/page.tsx`; new UI `src/components/labor/{L04Fields,WorkingTimeCalculator,ProfitSharingCalculator}.tsx` and `{working-time-form,profit-sharing-form}.ts`; new receipt UI/adapter `src/components/calculators/{PaidOvertimeTransfer.tsx,paid-overtime-form.ts}`; new domain `src/domain/labor/{l04-contracts,working-time,profit-sharing}.ts` and `src/domain/regulations/l04-rules.ts`; six new `tests/unit/labor-l04-*` files and `tests/e2e/labor-l04.spec.ts`. Updated the existing calculator catalog and salary pages, methodology, salary form component, navigation, the two L04 dossiers, calculation spec, changelog and this record.
- **Integrity and handoff.** The session inventory confirms protected fiscal formulas, schema v1, G01-R18, dependency files and historical reviews match their starting hashes. L03 R1 archive integrity passed. `git diff --check`, baseline diff and new-file whitespace checks passed. No Git writes or deployment. The evidence package is `tmp/l04-implementation/` with replay instructions and SHA-256 manifest. D-05, D-08, the four L05 blockers and L06/G04 limitations remain pending. Suggested commit `feat: add 2026 overtime and profit sharing calculators`.

### Stage 04 — L04 recovery and implementation handoff

**2026-12-17 · `feat/04-labor` · base `553a06e` · `READY_FOR_REVIEW`.** L04-A (working time), L04-B (bonificación) and L04-C (N04 receipt transfer and integrated verification) are implemented. All three implementations, the approved L01–L03 work and four L04 browser tests were already in the recovered tree. The independent AGY implementation audit and owner decision are pending.

| IDs | Verified implementation evidence |
|---|---|
| C-L04-01 / P-L04-01 / M1 | The 8/44 schedule template requires confirmation. A partial ordinary day followed by a later extension yields `schedule-deviation`. Chromium also exercises a valid ordinary night shift, actual holiday overlap at midnight and no-night confirmation after an invalid hidden wage (H11/H13/A02/A08). |
| C-L04-02 / P-L04-02 / M2 / L1(a,b,d) | Unit tests cover neighboring seconds and minutes at 68 hours, the narrow ordinary-tail exclusion, the three impossible preclassified profiles, and a positive overtime amount rounded to zero. H13 now specifies that a short or mixed shift ending at midnight does not overlap the holiday. The page discloses the 51 full covered weeks. |
| C-L04-03 / P-L04-03 / M3 | Unit and Chromium tests apply one live receipt and reject a stale preview, union-dues overflow, malformed commission and unconfirmed incentive. Chromium confirms that back-navigation clears the receipt and a month change removes the imported amount. Repeated receipt entry leaves the direct net at RD$46,274.45. I11/I14 keep the ordinary 2026 projection at RD$542,292.00 and 2027 payroll unavailable. The independent actual-month fixture totals RD$601,274.65 gross once. |
| C-L04-04 / P-L04-04 / M4 / L1(a,c,d) | Tests distinguish the cap, unknown/confirmed/rounded zero, early-exit cap before close and a contradictory payment date with nonpositive profit. The December fixed-wage case and INFOTEP cent boundary pass. The UI discloses company rounding residuals, keeps ISR/net N/D, and preserves a verified cap when the company aggregate has malformed active fields (A06/B24). |

- **Changes during recovery.** Fixed two L04 form defects and added their unit/component regressions. Added two Chromium cases for ordinary night work and the annual projection boundary. Corrected the L04 navigation waits and theme checks, and made the L02 browser selector distinguish visible feedback from its live-region copy. No approved L01–L03 application contract, payroll formula, dependency or storage schema changed during recovery.
- **Fresh automated gates.** Node 26.13.0, npm 11.20.0. Lint and typecheck exited 0. Vitest passed **482/482 in 25 suites**. Domain coverage was **99.20 / 98.07 / 100 / 99.75%** (statements / branches / functions / lines). Dedicated adapters passed **21/21 in 3 suites**, with combined coverage **96.41 / 92.27 / 100 / 99.35%**. npm audit reported zero advisories. The final default Turbopack build exited 1 on the Geist CSS worker port bind (`Operation not permitted`). The webpack production build passed with **18/18 static outputs** and its production server supported Chromium.
- **Browser gates.** **88/88 Chromium tests**, including six L04 cases, with zero retries. The L04 responsive probe ran 24 overflow checks at widths 320, 375, 768 and 1440 px, 12 axe scans with zero serious or critical findings, and saved 12 distinct light/dark captures. It also checked privacy and browser errors. The first recovered run had 84/86 passes. Its two failures were caused by selector ambiguity and a missing navigation wait. A separate theme probe reproduced that changing media preference after load left the application theme unchanged. The final proof uses the theme control and asserts the applied theme.
- **Replay and integrity.** Replayed the original acceptance payloads against the archived provisional implementations and the initial recovered implementations in disposable copies: A **41 RED / 41 GREEN**, B **36 / 36**, C **9 / 9**. Both recovery defect assertions failed on the recovered source and passed on the corrected source. Replayed **70 Decimal**, **16 civil date/time**, **3 Fraction** and **7 audit-boundary** checks. The original archive's referenced manifest and inventory were missing at start. A new SHA-256 manifest seals the observed original files. The local recovery package holds logs, inventory, checksums, reproduction commands and screenshots. [Recovery evidence inventory](docs/LABOR_L04_ARCHIVE.md) The L03 R1 archive verified **60/60** checksums.
- **Handoff.** AGY can audit this same working tree, including its untracked files. L05 remains blocked under C-L05-01 through C-L05-04. D-05, D-08, official Ministerio/SUIR parity, manual speech and native 200% zoom, Firefox/WebKit and remaining L06/G04 verification are open. No Git writes or deployment. Suggested commit `feat: add 2026 overtime and profit sharing calculators`.

### Stage 04 — L04 formal owner closure

**2026-12-17 · L04-A, L04-B and L04-C `APPROVED` by the owner.** The owner confirmed successful manual visual and responsive verification and accepted all three non-blocking observations and the deferred checkpoints. AGY’s independent implementation verdict remains **`PASS WITH OBSERVATIONS`**. AGY recorded 482/482 unit tests, 88/88 zero-retry Chromium tests against Turbopack, 16/16 independent browser probes, and 18/18 static outputs from both production builds. The earlier recovery-only Turbopack restriction remains in the historical log. [Independent implementation review](docs/reviews/L04_AGY_IMPLEMENTATION_REVIEW.md)

| Observation | Owner disposition |
|---|---|
| L04-IMPL-L1 | Accepted with documented reconstructed RED/GREEN provenance. Recovery replayed the archived provisional entry points and preserved the original assertion logs. Recovery-generated checksums identify the observed artifacts and date from recovery. |
| L04-IMPL-L2 | Accepted and deferred to L06 for targeted defensive-branch tests in the working-time, bonificación and paid-overtime form adapters. AGY measured 92.27% combined adapter branch coverage and 98.07% domain branch coverage. |
| L04-IMPL-L3 | Resolved by synchronizing the current summary and Stage 04 status table with the owner decision, independent verdict and remaining checkpoints. |

- **Evidence retention.** The owner chose to retain recovery and independent audit evidence in an owner-controlled archive outside the repository. The recovery directory and original overlays remain in place. The inventory distinguishes locally verified files from the scratch artifacts identified by AGY. [Archive inventory and instructions](docs/LABOR_L04_ARCHIVE.md)
- **Deferred checkpoints.** C-L05-01 through C-L05-04, D-05 and D-08 remain unresolved. Official Ministerio/SUIR parity, native screen-reader speech, native 200% zoom and the Firefox/WebKit runs remain with L06/G04. Stage 04 continues with L05 preparation only.

### Stage 04 — L05 preparation handoff

**2026-12-17 · `feat/04-labor` · base `553a06e`.** L05 preparation is `READY_FOR_REVIEW` for AGY. Implementation remains `BLOCKED`. The owner authorized preparation only. The dossier records the proposed owner decisions `P-L05-01..04`. No production or test code changes.

- **Deliverables.** [L05 preparation dossier](docs/LABOR_L05_PREPARATION.md) and [independent fixtures](docs/LABOR_L05_FIXTURES.md) cover monthly employer cost, statutory incidence and rate periods, the reported SRL premium, the separate L02 provision, verified calendar-month overtime for projection and offer comparison, privacy and v1 persistence boundaries.
- **Source findings.** Verified the 2026 ceiling periods against TSS Res. 01-2025 and the four-SMN predecessor rule in CNSS Res. 151-10. The fixed-salary basis avoids the scope difference between the INFOTEP statute and SUIR guidance for commissions. For SRL, the official gazette date and June notice establish a regulatory transition and do not establish the first billing month or the applicable employer rate. The proposal leaves May and June regime attribution unresolved and uses a confirmed total rate separately. The technical band, monthly attribution and exact covered integrations await independent review and owner decisions.
- **Verification.** The embedded Python oracle passed **52 assertions** (39 employer amounts/bases, 4 provision, 6 N04/annual and 3 rational cross-checks). Tracked whitespace checks, new document whitespace and relative-link checks, archive script syntax and recovery/implementation checksums passed. Runtime regressions and the L04 implementation audit were not rerun for documentation-only preparation. Historical AGY records, application source, tests and dependencies matched their session-entry hashes.
- **Blocking conditions and handoff.** C-L05-01 through C-L05-04 and D-05 remain unresolved. D-08 and official Ministerio/SUIR parity remain at G04. Manual assistive technology, native 200% zoom, Firefox/WebKit and L04-IMPL-L2 remain deferred. AGY should independently challenge the source eligibility limits, proposed SRL attribution and fixture calculations before owner decisions and any L05 implementation authorization. G04 and Stage 05 have not started.

### Stage 04 — L05 owner authorization

**2026-12-17 · `feat/04-labor` · base `553a06e` · `IN_PROGRESS`.** The owner adopted P-L05-01..04 with L05-AUD-M1..M3 and L1(a–b), following AGY’s unchanged preparation verdict `PASS WITH OBSERVATIONS`. C-L05-01..03 have adopted bounded implementation contracts. C-L05-04 requires executable transition and range evidence. D-05 adopts employer-and-month confirmation with an inclusive technical band of 1.00%–1.60%; the operational SUIR billing effective month remains unverified. D-08 and all previously deferred validation outside L05 remain open. [Authorized contracts and traceability](docs/LABOR_L05_PREPARATION.md) · [Independent review](docs/reviews/L05_AGY_PREPARATION_REVIEW.md)

### Stage 04 — L05 implementation handoff

**2026-12-17 · `feat/04-labor` · base `553a06e` · `READY_FOR_REVIEW`.** Owner adoption and authorization are recorded above. The historical preparation verdict remains `PASS WITH OBSERVATIONS`. This is the implementation handoff. Independent AGY implementation review and formal owner approval are pending.

| Work package and IDs | Implemented and verified |
|---|---|
| L05-A · P-L05-01/02, C-L05-01/02/04, D-05, L05-AUD-M1, M2(a,c), L1(b) | New employer-cost route, versioned rates and exact fixed-payroll estimates for 2026. E/V fixtures verify employee/employer separation, January and February caps and neighbors, positive-to-zero flags, non-profit exclusion and SRL confirmation. Legal labels are January–April 548-03, May transition, June–December 287-26. N/D without a confirmed rate and operational SUIR billing uncertainty across May–December are visible. February RD$50,000.00 at 1.10% yields employer contributions RD$8,145.00, total cost RD$58,145.00 and employee net RD$45,191.00. |
| L05-B · P-L05-03/04, C-L05-03, L05-AUD-M2(b,c), M3, L1(a) | P fixtures reuse the L02 entitlement and allocate cumulative cent differences with zero residual. RD$50,000.00 gives RD$4,166.67 in January and RD$4,166.66 in February; RD$0.01 produces one cent in June. I/F fixtures enforce the exact closed-month predicate, verified receipt month and January–February caps. A single verified Feb receipt of RD$1,274.65 contributes once. The complete synthetic actual-year net is RD$543,375.45 versus the ordinary RD$542,292.00. Chromium verifies A/B isolation, invalid-row isolation, shared-scope clearing, minimum edits, actual-row remount on both saved consumers and no storage of receipt data. Existing formula modules, statutory registry for N04, schema v1 and all prior test sources are preserved. L04 direct transfer calls the same predicates moved to a shared module with its existing semantics verified. |
| L05-C · C-L05-04, F03–F05 | Full production gates passed. Accepted transition, below-floor, jurisdictional scope and isolation cases are executable. C-L05-01..04 and D-05 are addressed within the adopted scope for review. This does not resolve the operational billing calendar or official parity. |

- **Quality gates.** Node 26.13.0, npm 11.20.0. Lint and typecheck exited 0. Unit/integration **532/532 across 27 suites**. Domain coverage **98.79% statements (1,633/1,653), 97.56% branches (1,484/1,521), 100% functions (288/288), 99.46% lines (1,303/1,310)**. Focused adapters and retained transfer regression **59/59 across three suites**; L05 adapter coverage **100 / 97.56 / 100 / 100%**. Default Next.js 16.5.0 Turbopack passed with **19/19 static outputs**. Chromium production **92/92 with zero retries**, including four L05 cases, **24 overflow checks**, **12 axe scans** with zero serious or critical findings and **12 captures**. npm audit reported zero advisories. The first full browser pass had 82/92 passes: new accessible markup and a source link caused selector ambiguity. The final application and scoped new assertions resolved those collisions without editing prior tests.
- **Independent arithmetic and RED/GREEN.** The Decimal/Fraction oracle passed **64 assertions** (48 employer/base, 5 provision, 8 payroll/annual, 3 rational). Initial A/B test runs stopped at missing imports before the new entry points existed. The exact date-shape and open-month regressions reproduced two assertion failures and passed after correction. The disposable overlay replay reproduced **2 RED / 2 GREEN** on the same assertions. The local evidence package holds the replay commands and manifest. [L05 evidence inventory](docs/LABOR_L05_ARCHIVE.md)
- **Repository integrity.** No staged paths. HEAD, main and origin/main are `553a06e`. Prior review reports, scenario schema, payroll engine and dependency manifests match session-entry hashes. The local L05 evidence package holds the complete list of new and modified files. Tracked and untracked whitespace checks passed.
- **Deferred.** D-08, official Ministerio/SUIR parity, the operational SRL billing effective month, native screen-reader speech, native 200% zoom, Firefox/WebKit and L04-IMPL-L2 remain open at their documented checkpoints. No L06/G04 or Stage 05 work. Suggested commit `feat: add 2026 employer costs and verified annual payroll`.

### Stage 04 — L05 formal owner closure

**2026-12-17 · L05-A, L05-B and L05-C `APPROVED` by the owner.** The owner confirmed successful manual visual and responsive verification. AGY’s independent implementation verdict remains **`PASS WITH OBSERVATIONS`**. The review reported 532/532 unit and integration tests, 92/92 production Chromium tests, 19/19 static outputs and 6/6 independent browser probes. [Independent implementation review](docs/reviews/L05_AGY_IMPLEMENTATION_REVIEW.md)

| Observation | Owner disposition |
|---|---|
| L05-IMPL-L1 | Accepted. The initial A/B RED logs capture import-resolution stops before any tests ran. The two substantive date and closed-month assertions recorded separate behavioral RED/GREEN results and were replayed with 2 failures and 2 passes respectively. Preserve both forms of evidence with that distinction. |
| L05-IMPL-L2 | Accepted and assigned to L06 for targeted actual-payroll defensive coverage. |
| L04-IMPL-L2 | Remains assigned to L06 for meaningful work-form, profit-form and paid-transfer adapter cases, with independent verification pending. |

- **Retention.** The owner chose an owner-controlled archive outside tracked source. Local L05 and L04 manifests verified. The scratch copy at the owner’s destination was not verified. [Exact evidence inventory and copy procedure](docs/LABOR_L05_ARCHIVE.md)
- **Deferred.** D-08, official Ministerio/SUIR parity, operational SRL billing effective-month uncertainty, native speech, native zoom at 200%, Firefox/WebKit and independent G04 review continue under their documented assignments. No approval of L06 or G04 was recorded.

### Stage 04 — L06 quality and G04 readiness handoff

**2026-12-17 · `feat/04-labor` · base `553a06e` · `READY_FOR_REVIEW`.** Completed automated consolidation and the targeted L04/L05 coverage work with eight additional tests. No production or normative contract changes. Owner manual evidence and D-08 remain required before final G04 closure. [Consolidated checklist, manual checks and evidence index](docs/LABOR_L06_QUALITY.md)

- **Coverage dispositions.** Local tests cover the reachable L04 adapter defenses and all four L05 actual-payroll lines identified by AGY. The independent verification of L04-IMPL-L2 and L05-IMPL-L2 passes to G04. The new tests passed on existing behavior. [Defensive coverage and unreachable paths](docs/LABOR_L06_QUALITY.md#targeted-technical-remediation)
- **Current gates.** Lint and typecheck exited 0; **540/540 unit tests in 27 suites** and **79/79 focused tests in five suites**. Domain coverage **99.09 / 97.89 / 100 / 99.77%** (statements / branches / functions / lines). Default Turbopack **19/19 static outputs**, Chromium **92/92** and focused Firefox **8/8** with zero retries. WebKit was unavailable. L04/L05 each passed 24 overflow checks and 12 axe scans with no serious/critical findings. npm audit reported zero advisories. Exact-reference runs passed **179 assertions**. The run logs and commands are local evidence. [L06 quality report and evidence index](docs/LABOR_L06_QUALITY.md#evidence-index)
- **Preservation and handoff.** Verified 265 entries across the four earlier evidence manifests (93 L05, 75 L04 recovery, 37 original L04, 60 L03 R1), along with the current checksums and file inventories. Source, dependencies, schema v1 and historic AGY reports are unchanged. Native keyboard, speech, 200% zoom and Firefox/WebKit interaction are assigned to owner verification. Official parity, D-08 and operational SRL billing timing remain unresolved under the documented boundaries. AGY remains the independent G04 reviewer. Suggested commit `test: consolidate Stage 04 labor verification`.

### Stage 04 — L06 owner verification and G04 handoff

**2026-12-17 · L06 `READY_FOR_REVIEW`.** The owner approves the documented D-08 alternative evidence for covered clean cases, subject to independent G04 review. Official Ministerio/SUIR parity and the operational SRL billing effective month remain unverified. The existing scope exclusions, May–December 2026 uncertainty disclosures and employer-and-month SRL confirmation requirement still apply.

- **Owner-reported PASS.** Native keyboard navigation in Edge on Windows, native speech in Edge with Windows Narrator, native 200% zoom in Edge on Windows, and native Firefox interaction. Browser and OS versions were not recorded.
- **Screenshot context.** The owner reported that the speech screenshot shows December 2026 instead of the prescribed February reference month, and the zoom screenshot shows Offer B at RD$600,000 instead of RD$60,000. The reported PASS results cover the observed interaction. The screenshots leave the prescribed reference inputs and outcomes unconfirmed.
- **Safari/WebKit NOT TESTED.** Native Safari/WebKit was unavailable to the owner and automated WebKit was unavailable during L06. AGY should review this evidence gap at G04. The recorded checks support only the tested environments.
- **Independent G04 handoff.** Review the bounded D-08 evidence, manual results and their limitations, the Safari/WebKit gap, and the targeted L04-IMPL-L2 and L05-IMPL-L2 dispositions. Prior automated results are indexed in the quality report. This documentation update did not rerun gates. L06 and G04 remain subject to the independent review and owner approval. [L06 quality report and G04 evidence index](docs/LABOR_L06_QUALITY.md)

### Stage 04 — Formal owner closure

**2026-12-17 · L06, G04 and Stage 04 `APPROVED` by the owner.** AGY’s independent G04 verdict remains `PASS WITH OBSERVATIONS`. Git integration and deployment are pending. Stage 05 remains unstarted. [Independent G04 review](docs/reviews/G04_AGY_FINAL_REVIEW.md) · [Quality record](docs/LABOR_L06_QUALITY.md)

| Item | Final Stage 04 disposition |
|---|---|
| L04-IMPL-L2 and L05-IMPL-L2 | **CLOSED.** AGY independently verified the targeted defensive tests through G04. |
| D-08 | **Accepted for bounded covered clean cases.** Official Ministerio/SUIR parity remains unverified. |
| G04-OBS-L1 | **Accepted.** Safari/WebKit remains unverified and is assigned to Stage 05 / G05 release readiness. |
| G04-OBS-L2 | **Accepted.** Browser and OS versions were unrecorded. The speech screenshot used December instead of February 2026 and the zoom screenshot showed Offer B at RD$600,000 instead of RD$60,000. The manual interaction results are owner-reported. |
| G04-OBS-L3 | **Accepted. Archival confirmation resolved during publication preparation.** The private destination was independently verified. |

- **Regulatory boundaries.** The May–December 2026 operational SUIR billing effective month remains unverified. Disclosures and explicit employer-and-month SRL rate confirmation remain mandatory. The 2027 payroll block and all approved normative exclusions remain in force.
- **Independent G04 baseline.** 540/540 unit and integration tests in 27 suites, 79/79 focused defensive tests, 92/92 Chromium and 8/8 focused Firefox E2E tests, 179/179 calculation checks, 19/19 production static outputs and zero npm advisories. Domain coverage was 99.09% statements, 97.89% branches, 100% functions and 99.77% lines. Product gates were not rerun for documentation closure. [Independent results and limitations](docs/reviews/G04_AGY_FINAL_REVIEW.md#4-independent-automated-gate-results)
- **Evidence custody.** All 339 local manifest entries verified during G04 and documentation closure. Publication preparation checked the 339 entries again at the private destination and independently verified all 12 original audit reports byte-for-byte against the pre-publication SHA-256 inventory, plus the copy manifests for all 12 evidence trees. [Archive inventory and copy verification](docs/LABOR_G04_ARCHIVE.md)

### Stage 04 — Governance adoption and public evidence preparation

**Owner adoption dated 2026-12-17.** The owner adopted the updated development instructions, Agent Strategy 2.0 and Audit Standard 1.1. Codex handled L06 consolidation and AGY conducted the independent G04 review. Stage 05 assignments remain provisional and Stage 05 remains unstarted. [Development instructions](AGENTS.md) · [Agent strategy](AGENT_STRATEGY.md) · [Audit standard](docs/AUDIT_STANDARD.md)

The 12 original Stage 04 audit reports are retained byte-for-byte in the independently verified private archive. Each published report is labeled as a sanitized publication copy. Stage 04 approval and historical audit outcomes are recorded above. [Archive procedure](docs/LABOR_G04_ARCHIVE.md)
