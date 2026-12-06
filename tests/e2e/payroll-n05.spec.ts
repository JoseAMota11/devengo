import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("opens the payroll methodology from the site and reads the coverage, rules and sources in both themes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Consultar la metodología de nómina" }).press("Enter");
  await expect(page).toHaveURL(/\/metodologia$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Metodología de nómina");
  await expect(page.getByText(/La nómina integral de 2027 queda fuera de cobertura/)).toBeVisible();
  await expect(page.getByRole("region", { name: "Fuentes oficiales" }).getByRole("link", { name: /Resolución 01-2025/ }))
    .toHaveAttribute("href", /^https:\/\/tss\.gob\.do\//);
  await expect(page.getByRole("link", { name: /Ley 87-01/ })).toHaveAttribute("href", /^https:\/\/sb\.gob\.do\//);
  const scale = page.getByRole("table", { name: "Tramos de la base imponible anual" });
  await expect(scale.getByRole("row")).toHaveCount(5);
  await expect(scale.getByRole("row").last()).toContainText(/867,123\.01.*25.*79,776\.00.*867,123\.01/);
  await expect(page.getByText(/equivalente a RD\$\s*34,685\.00 al mes/)).toBeVisible();
  await expect(page.getByText(/El neto es RD\$ 45,191\.00/)).toBeVisible();
  await expect(page.getByRole("contentinfo").getByText(/ni sustituyen la asesoría legal, laboral o tributaria profesional/)).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  for (const [width, theme] of [[375, "dark"], [1440, "light"]] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: theme });
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.screenshot({ path: `test-results/n05-screenshots/metodologia-${theme}-${width}.png`, fullPage: true });
  }
  await page.getByRole("link", { name: "Ver calculadoras y herramientas" }).press("Enter");
  await expect(page).toHaveURL(/\/calculadoras$/);
});

test("uses the last covered date only as the initial default after Dominican midnight", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-05T12:00:00Z"));
  await page.goto("/calculadoras/salario");
  const date = page.getByLabel("Fecha de nómina");
  await expect(date).toHaveValue("2026-12-05");
  await expect(date).not.toHaveAccessibleDescription(/período anterior/);

  await page.clock.setFixedTime(new Date("2027-01-01T03:59:00Z"));
  await page.reload();
  await expect(date).toHaveValue("2026-12-31");
  await expect(date).not.toHaveAccessibleDescription(/período anterior/);

  await page.clock.setFixedTime(new Date("2027-01-01T04:01:00Z"));
  await page.reload();
  await expect(date).toHaveValue("2026-12-31");
  await expect(date).toHaveAccessibleDescription(/período anterior/);
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await expect(page.getByRole("status")).toContainText("45,191.00");

  await date.fill("2027-01-15");
  await expect(date).toHaveValue("2027-01-15");
  await expect(date).not.toHaveAccessibleDescription(/período anterior/);
  await expect(page.getByRole("status")).toContainText(/Elige una fecha de ese año/);
  await expect(page.getByText("RD$ 45,191.00", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Restablecer" }).click();
  await expect(date).toHaveValue("2026-12-31");
  await expect(date).toHaveAccessibleDescription(/período anterior/);
});

test("preserves the live result when overtime is formatted on blur", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-02-02T12:00:00Z") });
  await page.goto("/calculadoras/salario");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  const overtime = page.getByRole("textbox", { name: "Horas extra liquidadas", exact: true });
  await expect(overtime).toHaveAccessibleDescription(/pagos fijos que encubren sueldo cotizan a AFP y SFS/i);
  await overtime.fill("10000");
  const status = page.getByRole("status");
  await expect(status).toHaveCount(1);
  // Base anual RD$ 684,540.00, ISR mensual RD$ 3,604.85 y aportes RD$ 2,955.00.
  const expectedAnnouncement = "Neto mensual estimado: RD$ 53,440.15.";
  await expect(status).toHaveText(expectedAnnouncement);
  await status.evaluate((region) => {
    const observer = new MutationObserver(() => region.setAttribute("data-announcement-changed", "true"));
    observer.observe(region, { childList: true, characterData: true, subtree: true });
  });
  await overtime.press("Tab");
  await expect(overtime).toHaveValue("10,000.00");
  await page.clock.runFor(500);
  await expect(status).toHaveText(expectedAnnouncement);
  expect(await status.getAttribute("data-announcement-changed")).toBeNull();
});

test("keeps a payroll projection usable offline with storage blocked and clears the draft on reload", async ({ page, context }) => {
  await page.addInitScript(() => {
    for (const key of ["localStorage", "sessionStorage"]) {
      Object.defineProperty(window, key, {
        get() { throw new DOMException("Blocked storage", "SecurityError"); },
      });
    }
  });
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => requests.push(`${request.url()}\n${request.postData() ?? ""}`));
  await page.goto("/simuladores/proyeccion-anual");
  await context.setOffline(true);
  await page.getByLabel("Salario bruto mensual").fill("50150");
  await page.getByLabel("Horizonte").selectOption("rolling");
  await page.getByLabel("Mes inicial").fill("2026-12");
  await expect(page.getByRole("status")).toContainText("RD$ 45,310.96");
  await expect(page.getByRole("row", { name: /Subtotal de meses cubiertos/ })).toContainText("45,310.96");
  expect(new URL(page.url()).search).toBe("");
  expect(requests.filter((request) => /50(?:,|%2c)?150|2026(?:-|%2d)12/i.test(request))).toEqual([]);
  expect(errors).toEqual([]);
  await context.setOffline(false);
  await page.reload();
  await expect(page.getByLabel("Salario bruto mensual")).toHaveValue("");
});
