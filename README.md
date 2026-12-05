# Devengo

Plataforma personal y gratuita de inteligencia salarial para República Dominicana (`es-DO`, `DOP`).

> **Estado actual:** Etapa 01 — Vista previa de diseño y base técnica. No incluye motor fiscal real (AFP, SFS, ISR) ni páginas de producción. Las rutas están marcadas con `noindex, nofollow`.

## Requisitos de entorno

- **Node.js:** `26.13.0` (fijado en `.node-version`; rango soportado `26.x` en `package.json`)
- **npm:** `11.20.0` (`package-lock.json`)

## Stack principal (Etapa 01)

- **Next.js** `16.5.0` (App Router, Turbopack) + **React** `19.3.1`
- **TypeScript** `5.9.3` (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Tailwind CSS** `4.3.5` + variables CSS semánticas (`src/app/globals.css`)
- **Tipografía:** `geist` `1.9.2` (autoalojada, sin dependencia de red en build)
- **UI y accesibilidad:** `lucide-react`, `@radix-ui/react-dialog`, `clsx`, `tailwind-merge`
- **Pruebas y calidad:** `eslint` `10.16.0` (`eslint-config-next@16.5.0`), `vitest` `5.1.2`, `@testing-library/react`, `@playwright/test` `1.65.2`, `@axe-core/playwright`

## Comandos

```bash
npm ci                 # Instalar dependencias desde package-lock.json
npm run dev            # Servidor de desarrollo local
npm run build          # Build de producción
npm run start          # Servidor sobre build de producción
npm run lint           # Verificación ESLint
npm run typecheck      # Verificación TypeScript (tsc --noEmit)
npm run test           # Pruebas unitarias y de componentes (Vitest)
npm run test:coverage  # Cobertura de pruebas unitarias (v8)
npm run test:e2e       # Pruebas E2E y accesibilidad sobre build de producción
```

Para ejecutar `npm run test:e2e` en un entorno nuevo, instalar primero Chromium para Playwright:

```bash
npx playwright install chromium
```

## Estructura principal

```text
src/
  app/                 # Layout raíz, tokens CSS y rutas activas (/, /calculadoras)
  components/
    ui/                # Primitivos reutilizables (Button, Badge, Notice, InlineError)
    layout/            # AppShell, Header, MobileNav, Footer, ThemeToggle, BrandLogo
    calculators/       # Componentes compartidos y prototipo visual de calculadora
  lib/                 # Utilidades de tema, navegación y formateo/parseo visual RD$
  types/               # Tipos de vista previa y navegación
tests/
  unit/                # Pruebas Vitest + React Testing Library
  e2e/                 # Pruebas Playwright + axe-core sobre build de producción
docs/                  # Especificaciones del producto, arquitectura, diseño y pruebas
```

## Documentación del proyecto

Consultar `START_HERE.md`, `PLAN.md`, `PROGRESS.md`, `CHANGELOG.md` y la carpeta `docs/` para el alcance, reglas normativas, plan de pruebas y criterios de cada etapa.
