# Changelog

Formato inspirado en Keep a Changelog. No inventar versiones, fechas de lanzamiento, commits ni despliegues. El propietario decide tags/releases. No añadir firmas de agentes ni atribución automática.

## [Unreleased]
### Added
- Paquete inicial de documentación del producto, arquitectura, diseño, normativa, datos, pruebas y cinco etapas de trabajo (2026-12-05).
- **Etapa 01 (B01):** Base técnica Next.js 16.5.0 (App Router, Turbopack), React 19.3.1, TypeScript 5.9.3 estricto, Tailwind CSS 4.3.5, ESLint 10.16.0, fuentes autoalojadas `geist` 1.9.2 y fijación de Node 26.13.0 en `.node-version` y `package.json`.
- **Etapa 01 (B02):** Sistema de diseño con tokens claro/oscuro (contraste de pares de color y controles verificado mediante cálculo de ratio y chequeo automatizado `axe-core` WCAG 2.2 AA en Chromium), cambio de tema sin flash (`THEME_INIT_SCRIPT` + `ThemeToggle` tolerante a `localStorage` bloqueado), logo tipográfico provisional `devengo.`, layout accesible (`AppShell`, `Header`, `MobileNav`, `Footer`) y componentes compartidos de interfaz y calculadora.
- **Etapa 01 (B03):** Inicio (`/`) con prototipo visual de calculadora salarial marcado como «Vista previa de diseño; cálculo no disponible» (sin cifras fiscales reales) y catálogo navegable (`/calculadoras`) sin enlaces rotos.
- **Etapa 01 (B04):** Suite de pruebas unitarias/componentes (Vitest + RTL), pruebas E2E y auditoría `axe-core` sobre build de producción (Playwright), pipeline CI en `.github/workflows/ci.yml` y `README.md` técnico.

### Changed
- **Etapa 01 (refinamientos pre-revisión):** Resultado principal fijo en `RD$ —` separado del estado de vista previa; fechas visibles localizadas en `es-DO` conservando ISO internamente; mayor contraste visual del estado seleccionado en `FrequencySelector` (claro/oscuro); formateo de montos válidos al perder foco (`onBlur`) en `MoneyInput`; desglose ilustrativo simplificado con aviso general explícito sin repetición por fila.

- **Etapa 01 (ronda consolidada post-auditoría `M1–M7`, `B1–B10`):** Telemetría de Next.js desactivada de forma reproducible y multiplataforma (`NEXT_TELEMETRY_DISABLED=1` en `scripts/run-next.mjs`, `playwright.config.ts` y CI); `engines.node` ajustado a `26.x` en `package.json`/`package-lock.json`/`README.md`; `FrequencySelector` migrado a radios nativos accesibles; `ResultPanel` con región `aria-live` acotada con debounce y token de foco de alto contraste para panel oscuro (`--color-hero-focus-ring`); tokens semánticos compartidos para bordes de controles, placeholder y variantes del panel oscuro; fecha inicial civil de República Dominicana (`America/Santo_Domingo`) con validación sin desplazamiento UTC ni desajuste de hidratación y altura mínima de 44px; estructura de desglose visual sin porcentajes ilustrativos (importes `RD$ —` y barra neutral); textos de `navigation.ts` alineados al alcance real de Etapa 01; CI reforzado con `test:coverage`, `npm audit --audit-level=high` y `timeout-minutes: 15`.
- **Etapa 01 (intervención `G01-R18`, mitigado mediante validación manual en Edge):** Retirado `backdrop-blur-sm` y fondo translúcido en `Header` (`bg-surface` sólido); sustituido `transition-all` por `transition-colors` y retirado `opacity-90`/`bg-surface/70` en `ToolCard` (usando superficie sólida `bg-surface-subtle` para tarjetas inactivas). El propietario no logró reproducir el síntoma en Microsoft Edge tras estas intervenciones (sin afirmar aislamiento de causa raíz).
- **Etapa 01 (cierre `O1`, `O3`, `O5`):** Propagación de señales `SIGINT`/`SIGTERM`/`SIGHUP` (según plataforma) en `scripts/run-next.mjs` asegurando liberación limpia del servidor y del puerto; terminología unificada a «estructura visual (sin cálculo)» en `SalaryPreviewCalculator`; registro de revisión diferencial final (`PASS CON OBSERVACIONES`) y observaciones no bloqueantes.

### Fixed
- **Etapa 01 (`M2`, `B2`, `B3`, `B9`):** Rechazo estricto de espacios internos y agrupaciones ambiguas en `parseMoneyInput`; nombre accesible propio (`Menú de navegación`) en el diálogo de `MobileNav`; eliminación de `aria-pressed` redundante con etiqueta dinámica en `ThemeToggle`; aserciones exactas de día, mes y año en pruebas de fechas.

### Security
- Política inicial: cálculos privados, sin BD en v1 y control humano de Git.
- **Etapa 01:** Rutas de vista previa excluidas de indexación (`noindex, nofollow`), cabecera `X-Powered-By` deshabilitada (`poweredByHeader: false`) y CI sin secretos.

## Convención
Al terminar cada etapa, añadir entradas verificables en Added/Changed/Fixed/Security, con ID de tarea cuando aporte claridad. No declarar funcionalidades completas sin evidencia de gate. Mantener Unreleased hasta aprobación y publicación real.
