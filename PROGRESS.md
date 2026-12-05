# PROGRESS — Registro vivo

Fecha inicial: 2026-12-05. Última actualización: 2026-12-05. Estado real: Etapa 01 completada y aprobada por el propietario (Gate G01 — APPROVED). Auditoría independiente PASS CON OBSERVACIONES, 17/17 hallazgos resueltos y G01-R18 mitigado mediante validación manual. Pendiente de integración en main y validación remota de GitHub Actions. Sin despliegue ni motor fiscal activo.

| Etapa | Estado | Evidencia | Aprobación propietario |
|---|---|---|---|
| 01 | APPROVED | B01–B04 + 17/17 hallazgos resueltos + revisión diferencial final Claude Code (`PASS CON OBSERVACIONES`, recomienda aprobar `G01`: 23/23 unitarias, 6/6 E2E, `npm ci`, lint, typecheck, build, `npm audit` 0 vulnerabilidades) + `G01-R18` mitigado por validación manual en Edge + cierre `O1`, `O3`, `O5` | Aprobado — 2026-12-05 |
| 02 | TODO | — | pendiente |
| 03 | TODO | — | pendiente |
| 04 | TODO | — | pendiente |
| 05 | TODO | — | pendiente |

## Etapa activa
Etapa 01 (`feat/01-foundation`, base `52cb652`) — `APPROVED` por el propietario. Pendiente de commit, push, validación remota de CI e integración en `main`. La Etapa 02 no ha iniciado.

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