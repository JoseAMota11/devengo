# Devengo

Plataforma personal y gratuita de inteligencia salarial para República Dominicana (`es-DO`, `DOP`).

> **Estado actual** · El propietario cerró la etapa 03 el 2026-12-06. S01–S05 y G03 están `APPROVED`. La revisión independiente emitió **PASS** para S05 y **PASS CON OBSERVACIONES** para G03. Las herramientas siguen en vista previa con `noindex, nofollow`. [Cierre de la etapa 03](PROGRESS.md#etapa-03--aprobación-formal-de-s05-y-g03) · [Limitaciones de nómina](docs/PAYROLL_G02_EVIDENCE.md#limitaciones-aceptadas-y-seguimiento)

## Herramientas disponibles

- `/calculadoras/salario` estima el neto mensual a partir del bruto y desglosa AFP, SFS e ISR. Admite comisiones, horas extra ya liquidadas, incentivos de desempeño confirmados como Otras remuneraciones y cuota sindical autorizada por escrito.
- `/calculadoras/neto-a-bruto` estima el bruto mensual mínimo para un objetivo neto de sueldo fijo ordinario.
- `/calculadoras/frecuencias` muestra equivalentes quincenales y semanales a partir de montos mensuales.
- `/simuladores/proyeccion-anual` suma flujos de 12 meses de sueldo fijo. Con cobertura parcial, presenta solo el subtotal de los meses cubiertos.
- `/simuladores/ofertas` compara el efectivo disponible de dos ofertas de empleo después de los gastos declarados.
- `/simuladores/aumentos` estima el cambio de sueldo por monto, porcentaje u objetivo neto. Admite inflación manual y gastos opcionales.
- `/mis-simulaciones` permite volver a abrir y administrar las simulaciones guardadas explícitamente en el navegador.
- `/metodologia` explica los supuestos, la escala ISR, el redondeo, las partidas y las fuentes oficiales.

La cobertura va de enero a diciembre de 2026 y supone un empleador, un mes completo y afiliación al Régimen Contributivo. Los cálculos se hacen en el navegador. Quedan fuera la nómina integral de 2027, la regalía, la retención por cheque, el aporte voluntario AFP y los ajustes anuales. El contraste operativo de redondeo con SUIR/IR-4 sigue pendiente. Los resultados son estimaciones informativas y no sustituyen asesoría profesional. [Evidencia de G02](docs/PAYROLL_G02_EVIDENCE.md)

## Requisitos de entorno

- **Node.js:** `26.13.0` (fijado en `.node-version`; rango soportado `26.x` en `package.json`)
- **npm:** `11.20.0` (`package-lock.json`)

## Stack principal

- **Next.js** `16.5.0` (App Router, Turbopack) + **React** `19.3.1`
- **TypeScript** `5.9.3` (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Tailwind CSS** `4.3.5` + variables CSS semánticas (`src/app/globals.css`)
- **Tipografía:** `geist` `1.9.2` (autoalojada, sin dependencia de red en build)
- **Dominio de nómina:** `decimal.js` y `zod`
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
  app/                 # Layout raíz, tokens CSS y rutas de calculadoras, simuladores y metodología
  components/
    ui/                # Primitivos reutilizables (Button, Badge, Notice, InlineError)
    layout/            # AppShell, Header, MobileNav, Footer, ThemeToggle, BrandLogo
    calculators/       # Formularios, resultados y componentes compartidos
  domain/              # Cálculo de nómina y registro de reglas y fuentes
  lib/                 # Utilidades de tema, navegación y formateo/parseo visual RD$
  types/               # Tipos de vista previa y navegación
tests/
  unit/                # Pruebas Vitest + React Testing Library
  e2e/                 # Pruebas Playwright + axe-core sobre build de producción
docs/                  # Especificaciones del producto, arquitectura, diseño y pruebas
```

## Documentación del proyecto

Consultar `START_HERE.md`, `PLAN.md`, `PROGRESS.md`, `CHANGELOG.md` y la carpeta `docs/` para el alcance, reglas normativas, plan de pruebas y criterios de cada etapa.
