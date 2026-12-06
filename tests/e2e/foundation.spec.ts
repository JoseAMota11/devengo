import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SCREENSHOT_DIR = path.join(
  process.cwd(),
  "test-results",
  "n03-screenshots"
);

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

async function assertNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(hasOverflow).toBe(false);
}

test.describe("Etapa 01 — Foundation & Design", () => {
  test("home and catalog load cleanly with noindex, zero console errors, and no dead ends", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "Entiende lo que ganas." })
    ).toBeVisible();
    await expect(
      page.getByText("Ingresa un monto mensual")
    ).toBeVisible();

    const robotsMeta = await page
      .locator('meta[name="robots"]')
      .getAttribute("content");
    expect(robotsMeta).toContain("noindex");
    expect(robotsMeta).toContain("nofollow");

    // Navigate to /calculadoras via header link
    await page
      .getByRole("navigation", { name: "Navegación principal" })
      .getByRole("link", { name: "Calculadoras" })
      .click();

    await expect(page).toHaveURL(/\/calculadoras$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Calculadoras y herramientas",
      })
    ).toBeVisible();

    // Open the salary calculator from the catalog
    await page
      .getByRole("link", { name: /Salario bruto a neto/i })
      .click();
    await expect(page).toHaveURL(/\/calculadoras\/salario$/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("theme toggle switches light/dark and persists across reload", async ({
    page,
  }) => {
    await page.goto("/");

    const html = page.locator("html");
    const initialTheme = await html.getAttribute("data-theme");
    expect(initialTheme === "light" || initialTheme === "dark").toBe(true);

    const toggleButton = page.getByRole("button", {
      name: /Cambiar a tema (oscuro|claro)/i,
    });
    await toggleButton.click();

    const expectedAfterToggle = initialTheme === "dark" ? "light" : "dark";
    await expect(html).toHaveAttribute("data-theme", expectedAfterToggle);

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", expectedAfterToggle);
  });

  test("interactive payroll, validation, reset and keyboard focus work", async ({ page }) => {
    await page.goto("/");
    const dateInput = page.getByLabel("Fecha de nómina");
    await dateInput.fill("2026-02-01");

    const salaryInput = page.getByLabel("Sueldo base mensual");
    await salaryInput.fill("65 00");
    const fieldError = page.locator("#salario-bruto-error");
    await expect(fieldError).toContainText("espacios");
    await salaryInput.fill("65,00");
    await expect(fieldError).toContainText("ambiguo");

    await salaryInput.fill("50000");
    await salaryInput.blur();
    await expect(fieldError).toHaveCount(0);
    await expect(salaryInput).toHaveValue("50,000.00");
    await expect(page.getByRole("row", { name: "Salario neto RD$ 45,191.00" })).toBeVisible();

    const monthlyRadio = page.getByRole("radio", { name: "Mensual", exact: true });
    await monthlyRadio.focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: "Quincenal" })).toBeChecked();
    await expect(page.getByText("RD$ 22,595.50", { exact: true })).toBeVisible();
    expect((await dateInput.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);

    const sourceNote = page.getByRole("button", { name: "Base legal y vigencia" });
    await sourceNote.focus();
    await expect(sourceNote).toHaveCSS("outline-color", "rgb(110, 214, 170)");
    await expect(sourceNote).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("region", { name: "Fuentes de ISR" })).toBeVisible();

    const reset = page.getByRole("button", { name: "Restablecer" });
    await reset.click();
    await expect(salaryInput).toHaveValue("");
    await expect(reset).toBeFocused();
    await expect(page.getByRole("status")).toHaveText("Formulario restablecido.");
    await expect(page.getByRole("table")).toHaveCount(0);
  });

  test("honors prefers-reduced-motion in browser", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const durations = await page.evaluate(() => {
      const button = document.querySelector("button");
      if (!button) return null;
      const styles = getComputedStyle(button);
      return {
        transitionDuration: styles.transitionDuration,
        animationDuration: styles.animationDuration,
      };
    });

    expect(durations).not.toBeNull();
    expect(Number.parseFloat(durations?.transitionDuration ?? "1")).toBeLessThanOrEqual(
      0.001
    );
    expect(Number.parseFloat(durations?.animationDuration ?? "1")).toBeLessThanOrEqual(
      0.001
    );
  });

  test("mobile navigation drawer opens and closes via Escape without overflow at 320px and 768px", async ({
    page,
  }) => {
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      await assertNoHorizontalOverflow(page);

      if (width < 768) {
        await page
          .getByRole("button", { name: "Abrir menú de navegación" })
          .click();
        await expect(
          page.getByRole("dialog", { name: "Menú de navegación" })
        ).toBeVisible();
        await expect(
          page.getByRole("navigation", { name: "Navegación móvil" })
        ).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(
          page.getByRole("navigation", { name: "Navegación móvil" })
        ).toHaveCount(0);
      }
    }
  });

  test("audits populated payroll and captures desktop and mobile in both themes", async ({ page }) => {
    const routes = [
      { path: "/", slug: "bruto-a-neto", input: "Sueldo base mensual", amount: "50000" },
      { path: "/calculadoras/neto-a-bruto", slug: "neto-a-bruto", input: "Objetivo neto mensual", amount: "49426.08" },
    ] as const;
    const viewports = [
      { width: 1440, height: 900 },
      { width: 375, height: 812 },
    ] as const;

    for (const route of routes) {
      for (const theme of ["light", "dark"] as const) {
        for (const vp of viewports) {
          await page.emulateMedia({ colorScheme: theme });
          await page.setViewportSize(vp);
          await page.goto(route.path);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          await page.getByLabel("Fecha de nómina").fill("2026-02-01");
          await page.getByLabel(route.input).fill(route.amount);
          await expect(page.getByRole("table")).toBeVisible();
          await assertNoHorizontalOverflow(page);

          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, `${route.slug}-${theme}-${vp.width}x${vp.height}.png`),
            fullPage: true,
          });

          await page.getByRole("button", { name: /Opciones avanzadas/ }).click();
          await page.getByRole("checkbox", { name: /Conozco el salario mínimo/ }).check();
          await page.getByLabel("Salario mínimo aplicable").fill("23000");
          await page.getByRole("button", { name: "Base legal y vigencia" }).click();
          await expect(page.getByText(/Administradora de Fondos de Pensiones/)).toBeVisible();
          await expect(page.getByText(/Seguro Familiar de Salud\. Aporte/)).toBeVisible();
          await expect(page.getByText(/Impuesto sobre la Renta\. Retención/)).toBeVisible();
          await assertNoHorizontalOverflow(page);
          const axe = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze();
          expect(axe.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);

          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, `${route.slug}-${theme}-${vp.width}x${vp.height}-detalles.png`),
            fullPage: true,
          });
        }
      }
    }

    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/calculadoras/salario");
    await page.getByLabel("Fecha de nómina").fill("2026-02-01");
    await page.getByLabel("Sueldo base mensual").fill("100000000");
    await expect(page.getByRole("row", { name: "Salario neto RD$ 74,996,124.72" })).toBeVisible();
    await assertNoHorizontalOverflow(page);
  });
});
