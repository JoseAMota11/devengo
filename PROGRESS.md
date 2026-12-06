# PROGRESS — Registro vivo

Fecha inicial: 2026-12-05. Última actualización: 2026-12-05. Etapa 01 aprobada e integrada en main mediante PR #1 (merge 396e1d3), con 2/2 checks de GitHub Actions exitosos. El propietario aprobó formalmente N05, G02 y la Etapa 02 el 2026-12-05. N01 y N02 están cerrados. N03 y N04 cuentan con aprobación del propietario.

| Etapa | Estado | Evidencia | Aprobación propietario |
|---|---|---|---|
| 01 | APPROVED | B01–B04 + 17/17 hallazgos resueltos + revisión diferencial final Claude Code (`PASS CON OBSERVACIONES`, recomienda aprobar `G01`: 23/23 unitarias, 6/6 E2E, `npm ci`, lint, typecheck, build, `npm audit` 0 vulnerabilidades) + `G01-R18` mitigado por validación manual en Edge + cierre `O1`, `O3`, `O5` | Aprobado — 2026-12-05 |
| 02 | APPROVED | N01 y N02 cerrados. N03 a N05 `APPROVED`. G02 `APPROVED` tras auditoría independiente y revisión focalizada con `PASS CON OBSERVACIONES`. [Expediente G02](docs/PAYROLL_G02_EVIDENCE.md) | Aprobación explícita del propietario — 2026-12-05 |
| 03 | TODO | — | pendiente |
| 04 | TODO | — | pendiente |
| 05 | TODO | — | pendiente |

## Etapa activa
Etapa 02 (`feat/02-payroll`, base `396e1d3`) y G02 `APPROVED` por el propietario el 2026-12-05. Cierre documental de la etapa. Etapa 03 `TODO`.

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
