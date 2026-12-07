import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const projectionPath = "/simuladores/proyeccion-anual";
const salaryPath = "/calculadoras/salario";

test("simulators navigation follows the active section on desktop and mobile", async ({ page }) => {
  await page.goto("/");
  const desktopLink = page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Simuladores" });
  await desktopLink.click();
  await expect(desktopLink).toHaveAttribute("aria-current", "page");
  const tools = page.getByRole("region", { name: "Simuladores disponibles" });
  await expect(tools.getByRole("link", { name: /Proyección anual/ })).toBeVisible();
  await tools.getByRole("link", { name: /Proyección anual/ }).click();
  await expect(page).toHaveURL(new RegExp(projectionPath + "$"));
  await expect(desktopLink).toHaveAttribute("aria-current", "location");
  await page.getByRole("link", { name: "Todos los simuladores" }).click();
  await expect(page).toHaveURL(/\/simuladores$/);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  const mobileLink = page.getByRole("navigation", { name: "Navegación móvil" }).getByRole("link", { name: "Simuladores" });
  await expect(mobileLink).toHaveAttribute("aria-current", "page");
  await mobileLink.click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await tools.getByRole("link", { name: /Proyección anual/ }).click();
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  await expect(mobileLink).toHaveAttribute("aria-current", "location");
});

test("projects the calendar and only reports covered months in a rolling window", async ({ page }) => {
  await page.goto("/calculadoras");
  await page.getByRole("link", { name: /Proyección anual/ }).click();
  await expect(page).toHaveURL(new RegExp(projectionPath + "$"));
  await page.getByLabel("Salario bruto mensual").fill("500000");
  const annual = page.getByRole("region", { name: "Neto ordinario anual" });
  const table = page.getByRole("region", { name: "Desglose mensual" });
  await expect(annual.getByText("RD$ 4,454,516.12", { exact: true })).toBeVisible();
  await expect(annual.getByText("RD$ 85,663.77", { exact: true })).toBeVisible();
  await expect(annual.getByRole("table")).toHaveCount(0);
  await expect(annual.getByRole("list", { name: "Distribución del bruto" }).getByRole("listitem")).toHaveCount(4);
  await expect(table.getByRole("columnheader")).toHaveText(["Mes", "Bruto", "AFP", "SFS", "ISR", "Neto"]);
  await expect(table.getByRole("row", { name: /Total del horizonte/ }).getByRole("cell"))
    .toHaveText(["6,000,000.00", "159,071.34", "84,246.83", "1,302,165.71", "4,454,516.12"]);
  await expect(page.getByRole("row", { name: /enero de 2026/ })).toContainText("372,144.20");
  await expect(page.getByRole("row", { name: /febrero de 2026/ })).toContainText("371,124.72");
  await expect(annual.getByText(/El equivalente semanal de un mes/)).toBeHidden();
  await annual.getByRole("button", { name: "Metodología y fuentes" }).press("Enter");
  await expect(annual.getByText(/El equivalente semanal de un mes/)).toBeVisible();
  await expect(annual.getByRole("link").first()).toBeVisible();

  await page.getByLabel("Horizonte").selectOption("rolling");
  await page.getByLabel("Mes inicial").fill("2026-12");
  await expect(page.getByLabel("Mes inicial")).toHaveAccessibleDescription(/diciembre de 2026.*formato depende del navegador/i);
  const subtotal = page.getByRole("region", { name: "Subtotal neto de meses cubiertos" });
  await expect(subtotal.getByRole("status")).toContainText("371,124.72");
  await expect(table.getByRole("cell", { name: "Sin cobertura" })).toHaveCount(11);
  await expect(table.getByRole("row", { name: /Subtotal de meses cubiertos/ }).getByRole("cell"))
    .toHaveText(["500,000.00", "13,330.00", "7,059.79", "108,485.49", "371,124.72"]);
  await expect(table.getByRole("row", { name: /Total del horizonte/ })).toHaveCount(0);
  await expect(subtotal.getByText("Promedio semanal del horizonte")).toHaveCount(0);
  await expect(annual).toHaveCount(0);

  await page.getByLabel("Mes inicial").fill("2027-01");
  await expect(subtotal.getByText("El horizonte no incluye meses con nómina verificada.")).toBeVisible();
  await expect(table.getByRole("cell", { name: "Sin cobertura" })).toHaveCount(12);
  await expect(table.locator("tfoot")).toHaveCount(0);
  await expect(subtotal.getByText("Bruto acumulado")).toHaveCount(0);

  await page.getByLabel("Horizonte").selectOption("calendar");
  await page.getByLabel("Salario bruto mensual").fill("0");
  await expect(annual.getByRole("status")).toContainText("RD$ 0.00");
  await expect(annual.getByText("El cero es un caso matemático de referencia.")).toBeVisible();
});

test("additional items require authorization, remain direct only and stay in the browser", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(`${request.url()}\n${request.postData() ?? ""}`));
  await page.goto(salaryPath);
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await expect(page.getByLabel("Sueldo base mensual")).toHaveAccessibleDescription(/Declara comisiones, horas extra e incentivos por separado/);
  await expect(page.getByText("Total de ingresos brutos")).toHaveCount(0);
  const commission = page.getByLabel("Comisiones salariales", { exact: true });
  await expect(commission).toBeHidden();
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  await commission.fill("10000");
  await expect(page.getByRole("row", { name: "Salario neto RD$ 52,967.35" })).toBeVisible();
  await expect(page.getByText("Total de ingresos brutos")).toBeVisible();
  await expect(page.getByText("RD$ 60,000.00", { exact: true })).toBeVisible();
  const dues = page.getByLabel("Cuota sindical autorizada", { exact: true });
  await dues.fill("1500");
  await expect(page.getByText(/Confirma la autorización escrita/)).toBeVisible();
  await page.getByRole("checkbox", { name: /Autoricé por escrito/ }).check();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 51,467.35" })).toBeVisible();

  await page.getByRole("radio", { name: "Neto a bruto" }).press("Space");
  await expect(commission).toHaveCount(0);
  await expect(page.getByText("Las partidas adicionales se estiman en bruto a neto.")).toBeVisible();
  await page.getByLabel("Objetivo neto mensual").fill("45191");
  await expect(page.getByRole("status")).toContainText("RD$ 50,000.00");

  await page.getByRole("radio", { name: "Bruto a neto" }).press("Space");
  await expect(page.getByRole("row", { name: "Salario neto RD$ 51,467.35" })).toBeVisible();
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  await expect(commission).toHaveValue(/^10,?000(?:\.00)?$/);
  await dues.fill("87341.12");
  await expect(page.getByText(/excede el neto disponible/)).toBeVisible();
  const storage = await page.evaluate(() => JSON.stringify([location.search, location.hash, { ...localStorage }, { ...sessionStorage }]));
  const privateValues = /87341|87(?:,|%2c)341|2026(?:-|%2d)02(?:-|%2d)01/i;
  expect(storage).not.toMatch(privateValues);
  expect(requests.filter((request) => privateValues.test(request))).toEqual([]);
});

for (const theme of ["light", "dark"] as const) {
  for (const viewport of [{ width: 375, height: 812 }, { width: 1440, height: 900 }]) {
    test(`N04 visual audit in ${theme} at ${viewport.width}px`, async ({ page }, testInfo) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme: theme });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      for (const [slug, route] of [["proyeccion", projectionPath], ["partidas", salaryPath]] as const) {
        await page.goto(route);
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await page.getByLabel(slug === "proyeccion" ? "Salario bruto mensual" : "Sueldo base mensual").fill(slug === "proyeccion" ? "500000" : "50000");
        if (slug === "partidas") {
          await page.getByLabel("Fecha de nómina").fill("2026-02-01");
          await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
          await page.getByLabel("Horas extra liquidadas").fill("10000");
          await expect(page.getByRole("row", { name: "Salario neto RD$ 53,440.15" })).toBeVisible();
        } else {
          const table = page.getByRole("region", { name: "Desglose mensual" });
          await table.focus();
          await expect(table).toBeFocused();
          const scrolls = await table.evaluate((element) => element.scrollWidth > element.clientWidth);
          expect(scrolls).toBe(viewport.width === 375);
          if (scrolls) {
            await table.press("ArrowRight");
            await expect.poll(() => table.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
            await table.evaluate((element) => { element.scrollLeft = 0; });
          }
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(axe.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
        await page.evaluate(() => window.scrollTo(0, 0));
        const name = `${slug}-${theme}-${viewport.width}x${viewport.height}.png`;
        await page.screenshot({ path: `test-results/n04-screenshots/${name}`, fullPage: true });
        await testInfo.attach(name, { path: `test-results/n04-screenshots/${name}`, contentType: "image/png" });
      }
      expect(errors).toEqual([]);
    });
  }
}
