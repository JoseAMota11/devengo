import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SCREENSHOT_DIR = path.join(
  process.cwd(),
  "test-results",
  "g01-screenshots"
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
      page.getByText("Vista previa de diseño; cálculo no disponible").first()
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

    // Navigate back to / via preview card
    await page
      .getByRole("link", { name: /Salario bruto a neto/i })
      .click();
    await expect(page).toHaveURL(/\/$/);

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

  test("interactive preview states, validation, and keyboard navigation work", async ({
    page,
  }) => {
    await page.goto("/");

    const salaryInput = page.getByLabel("Salario bruto mensual");
    await salaryInput.fill("65 00");
    const fieldError = page.locator("#salario-bruto-error");
    await expect(fieldError).toContainText("espacios");

    await salaryInput.fill("65,00");
    await expect(fieldError).toContainText("ambiguo");

    await salaryInput.fill("95000.5");
    await salaryInput.blur();
    await expect(fieldError).toHaveCount(0);
    await expect(salaryInput).toHaveValue("95,000.50");
    await expect(
      page.getByText("RD$ 95,000.50", { exact: true })
    ).toBeVisible();
    await expect(page.getByText("RD$ —", { exact: true })).toBeVisible();

    // Native radio keyboard navigation
    const monthlyRadio = page.getByRole("radio", { name: /Mensual/i });
    const biweeklyRadio = page.getByRole("radio", { name: /Quincenal/i });
    await monthlyRadio.focus();
    await page.keyboard.press("ArrowRight");
    await expect(biweeklyRadio).toBeChecked();

    // Date input minimum 44px height
    const dateInputBox = await page
      .getByLabel("Fecha de vigencia")
      .boundingBox();
    expect(dateInputBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    // Dark hero focus ring contrast token in light theme
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-theme", "light");
    });
    const sourceNoteBtn = page.getByRole("button", {
      name: /Base legal y vigencia/i,
    });
    await sourceNoteBtn.focus();
    const heroOutlineColor = await sourceNoteBtn.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--color-hero-focus-ring").trim()
    );
    expect(heroOutlineColor).toBe("#6ed6aa");

    await page
      .getByRole("button", {
        name: /Ver estructura visual \(sin cálculo\)/i,
      })
      .click();
    const breakdownTable = page.getByRole("table", {
      name: /Estructura visual del desglose/i,
    });
    await expect(breakdownTable).toBeVisible();
    await expect(breakdownTable).not.toContainText("%");

    await page
      .getByRole("button", { name: /Opciones avanzadas de nómina/i })
      .click();
    await expect(
      page.getByText(/ingresos adicionales \(comisiones, incentivos/i)
    ).toBeVisible();

    await page.getByRole("button", { name: /Restablecer/i }).click();
    await expect(salaryInput).toHaveValue("");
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

  test("passes axe-core WCAG 2.2 AA checks and captures G01 visual evidence (375/1440, light/dark)", async ({
    page,
  }) => {
    const routes = [
      { path: "/", slug: "home" },
      { path: "/calculadoras", slug: "calculadoras" },
    ] as const;

    const viewports = [
      { width: 1440, height: 900, label: "1440x900" },
      { width: 375, height: 812, label: "375x812" },
    ] as const;

    const themes = ["light", "dark"] as const;

    for (const route of routes) {
      for (const theme of themes) {
        for (const vp of viewports) {
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.addInitScript((t) => {
            window.localStorage.setItem("devengo:theme", t);
          }, theme);

          await page.goto(route.path);
          await expect(page.locator("html")).toHaveAttribute(
            "data-theme",
            theme
          );
          await assertNoHorizontalOverflow(page);

          // On home desktop/mobile, also activate illustrative preview for visual review?
          // Keep default state clean on /calculadoras and default + illustrative on /
          if (vp.width === 1440) {
            const axeResults = await new AxeBuilder({ page })
              .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
              .analyze();

            const criticalOrSerious = axeResults.violations.filter(
              (v) => v.impact === "critical" || v.impact === "serious"
            );
            expect(criticalOrSerious).toEqual([]);
          }

          await page.screenshot({
            path: path.join(
              SCREENSHOT_DIR,
              `${route.slug}-${theme}-${vp.label}.png`
            ),
            fullPage: true,
          });
        }
      }
    }

    // Extra illustrative-state capture on desktop (1440x900, light)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => {
      window.localStorage.setItem("devengo:theme", "light");
    });
    await page.goto("/");
    await page
      .getByRole("button", {
        name: /Ver estructura visual \(sin cálculo\)/i,
      })
      .click();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-light-1440x900-illustrative.png"),
      fullPage: true,
    });
  });
});
