import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const path = "/simuladores/ofertas";
const dateLabel = "Fecha de nómina compartida";
const monthly = "Importes mensuales por oferta";
const annual = "Comparación anual";

function offer(page: Page, name: "A" | "B") {
  return page.getByRole("group", { name: `Oferta ${name}` });
}

function amounts(page: Page, period: string, row: string) {
  return page.getByRole("region", { name: period, exact: true })
    .getByRole("row").filter({ has: page.getByRole("rowheader", { name: row, exact: true }) })
    .getByRole("cell");
}

async function fillOffers(page: Page) {
  await page.getByLabel(dateLabel).fill("2026-02-01");
  for (const data of [{ id: "A", gross: "50000", benefit: "2500", inKind: "4000", expenses: "3500", bonus: "8000",
    work: "40", commute: "5", mode: "hibrida" }, { id: "B", gross: "500000", benefit: "1750", inKind: "9000",
    expenses: "8250", bonus: "12000", work: "44", commute: "8", mode: "presencial" }] as const) {
    const group = offer(page, data.id);
    await group.getByLabel("Sueldo bruto mensual").fill(data.gross);
    await group.getByLabel("Modalidad").selectOption(data.mode);
    await group.locator("summary").press("Enter");
    await group.getByLabel("Beneficios netos en efectivo al mes").fill(data.benefit);
    await group.getByLabel("Valor mensual de beneficios en especie").fill(data.inKind);
    await group.getByLabel("Gastos mensuales de la oferta").fill(data.expenses);
    await group.getByLabel("Bono neto posible (un solo pago)").fill(data.bonus);
    await group.getByLabel("Horas de trabajo por semana").fill(data.work);
    await group.getByLabel("Horas de traslado por semana").fill(data.commute);
  }
}

test("S01 concilia ambas ofertas, explica la cobertura y permite restablecer con teclado", async ({ page }) => {
  await page.goto("/simuladores");
  await page.getByRole("link", { name: /Comparador de ofertas/ }).click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  await expect(page.getByText("Ingresa los dos sueldos brutos mensuales para comparar.").last()).toBeVisible();
  const summary = page.getByRole("region", { name: "Efectivo disponible", exact: true });
  await expect(summary).toHaveCount(0);
  await fillOffers(page);
  await expect(summary.getByRole("heading", { name: "Mes seleccionado" })).toBeVisible();
  await expect(summary.getByRole("heading", { name: "Total anual" })).toBeVisible();
  for (const value of ["RD$ 44,191.00", "RD$ 364,624.72", "RD$ 530,292.00", "RD$ 4,376,516.12",
    "+RD$ 320,433.72 (+725.11 %)", "+RD$ 3,846,224.12 (+725.30 %)"]) {
    await expect(summary.getByText(value, { exact: true })).toBeVisible();
  }
  expect(await summary.evaluate((section) => {
    const table = document.querySelector("table");
    return Boolean(table && section.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
  await expect(amounts(page, monthly, "Modalidad")).toHaveText(["Híbrida", "Presencial"]);
  await expect(amounts(page, monthly, "Efectivo disponible")).toHaveText(["44,191.00", "364,624.72"]);
  await expect(amounts(page, monthly, "Efectivo por hora con traslado")).toHaveText(["226.62", "1,618.16"]);
  await expect(page.getByRole("status")).toContainText("44,191.00");
  await expect(amounts(page, annual, "Sueldo neto ordinario")).toHaveText(["542,292.00", "4,454,516.12"]);
  await expect(amounts(page, annual, "Regalía pascual")).toHaveText(["N/D", "N/D"]);
  await expect(amounts(page, "Escenario con bono", "Efectivo si cobras el bono")).toHaveText(["538,292.00", "4,388,516.12"]);
  await page.getByLabel(dateLabel).fill("2026-12-31");
  await page.getByLabel("Horizonte compartido").selectOption("rolling-12-months");
  await expect(summary.getByRole("heading", { name: "Subtotal cubierto" })).toBeVisible();
  await expect(summary.getByText("diciembre de 2026 · 1 de 12 meses")).toBeVisible();
  await expect(summary.getByText("Diferencia del subtotal B − A")).toBeVisible();
  await expect(summary.getByText("Total de 12 meses y diferencia anual N/D.")).toBeVisible();
  await expect(summary.getByRole("heading", { name: "Total anual" })).toHaveCount(0);
  await expect(amounts(page, "Subtotal de meses cubiertos", "Efectivo disponible")).toHaveText(["44,191.00", "364,624.72"]);
  await expect(amounts(page, "Escenario con bono", "Efectivo si cobras el bono")).toHaveText(["N/D", "N/D"]);
  await expect(page.getByRole("region", { name: annual, exact: true })).toHaveCount(0);

  const hours = offer(page, "A").getByLabel("Horas de trabajo por semana");
  const commute = offer(page, "A").getByLabel("Horas de traslado por semana");
  await expect(hours).toHaveAttribute("placeholder", "Ej. 40");
  await expect(hours).toHaveAccessibleDescription(/semana típica/);
  await expect(commute).toHaveAttribute("placeholder", "Ej. 5");
  await expect(commute).toHaveAccessibleDescription(/ida y vuelta de todos los días presenciales/);
  await hours.fill("0");
  await expect(amounts(page, monthly, "Efectivo por hora con traslado").first()).toHaveText("N/D");
  await offer(page, "A").getByLabel("Gastos mensuales de la oferta").fill("47691");
  await expect(amounts(page, monthly, "Efectivo disponible").first()).toHaveText("0.00");
  await expect(summary.getByText("RD$ 0.00", { exact: true })).toHaveCount(2);
  await expect(summary.getByText("+RD$ 364,624.72 (N/D)", { exact: true })).toHaveCount(2);
  await offer(page, "A").getByLabel("Gastos mensuales de la oferta").fill("47692");
  await expect(summary.getByText("-RD$ 1.00", { exact: true })).toHaveCount(2);
  await offer(page, "A").getByLabel("Gastos mensuales de la oferta").fill("3500");
  await offer(page, "B").getByLabel("Sueldo bruto mensual").fill("0");
  await expect(summary.getByText("-RD$ 6,500.00", { exact: true })).toHaveCount(2);
  await expect(summary.getByText(/^-RD\$ 50,691\.00 \(-/)).toHaveCount(2);
  await hours.fill("40,5");
  await expect(hours).toHaveAttribute("aria-invalid", "true");
  await expect(hours).toHaveAccessibleDescription(/hasta dos decimales/);
  await expect(hours).toHaveAccessibleDescription(/semana típica/);
  await expect(summary).toHaveCount(0);
  await expect(page.getByRole("table")).toHaveCount(0);
  await hours.fill("40.5");

  await page.getByLabel(dateLabel).fill("2027-01-01");
  await expect(page.getByLabel(dateLabel)).toHaveAccessibleDescription(/fuera de la cobertura/);
  await expect(summary).toHaveCount(0);
  await expect(page.getByRole("table")).toHaveCount(0);
  const reset = page.getByRole("button", { name: "Restablecer ofertas" });
  await reset.press("Enter");
  await expect(reset).toBeFocused();
  await expect(offer(page, "A").getByLabel("Sueldo bruto mensual")).toHaveValue("");
  await expect(offer(page, "B").getByLabel("Bono neto posible (un solo pago)")).toHaveValue("");
  await expect(page.getByLabel("Horizonte compartido")).toHaveValue("calendar-year");
});

test("S01-REV-B1/B2 muestra el cero cuantizado y vincula el límite semanal a ambos campos", async ({ page }) => {
  await page.goto(path);
  await fillOffers(page);
  const a = offer(page, "A");
  const b = offer(page, "B");
  const work = a.getByLabel("Horas de trabajo por semana");
  const commute = a.getByLabel("Horas de traslado por semana");
  const expenses = a.getByLabel("Gastos mensuales de la oferta");
  await work.fill("12");
  await commute.fill("12");
  await expenses.fill("47691.25");
  await expect(amounts(page, monthly, "Efectivo por hora de trabajo").first()).toHaveText("0.00");
  await expect(amounts(page, monthly, "Efectivo por hora con traslado").first()).toHaveText("0.00");
  await expenses.fill("47691.52");
  await expect(amounts(page, monthly, "Efectivo por hora de trabajo").first()).toHaveText("-0.01");
  await expect(amounts(page, monthly, "Efectivo por hora con traslado").first()).toHaveText("-0.01");

  await work.fill("120.10");
  await commute.fill("47.90");
  await expect(page.getByRole("table").first()).toBeVisible();
  await commute.fill("47.91");
  for (const field of [work, commute]) {
    await expect(field).toHaveAttribute("aria-invalid", "true");
    await expect(field).toHaveAccessibleDescription(/trabajo y traslado juntas no pueden superar las 168 horas/);
  }
  await expect(a.getByRole("alert")).toHaveText(/las 168 horas de una semana/);
  await expect(b.getByRole("alert")).toHaveCount(0);
  await expect(page.getByRole("table")).toHaveCount(0);
  await work.fill("120.09");
  await expect(a.getByRole("alert")).toHaveCount(0);
  await expect(work).not.toHaveAttribute("aria-invalid", "true");
  await expect(commute).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("table").first()).toBeVisible();
});

test("S01 mantiene los importes y la fecha en memoria, funciona sin red tras la carga y se limpia al recargar", async ({ page, context }) => {
  const requests: { url: string; method: string; payload: string }[] = [];
  page.on("request", (request) => requests.push({
    url: request.url(), method: request.method(), payload: request.postData() ?? "",
  }));
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException("Bloqueado para la prueba", "SecurityError"); };
  });
  await page.goto(path);
  const a = offer(page, "A");
  const b = offer(page, "B");
  await page.getByLabel(dateLabel).fill("2026-04-17");
  await a.getByLabel("Sueldo bruto mensual").fill("73912.34");
  await b.getByLabel("Sueldo bruto mensual").fill("84523.45");
  await a.locator("summary").press("Enter");
  await a.getByLabel("Gastos mensuales de la oferta").fill("9674.56");
  await expect(a.getByLabel("Gastos mensuales de la oferta")).toHaveValue("9674.56");
  await context.setOffline(true);
  await a.getByLabel("Bono neto posible (un solo pago)").fill("18765.43");
  await expect(amounts(page, "Escenario con bono", "Bono neto posible declarado").first()).toHaveText("18,765.43");
  await expect(a.getByLabel("Gastos mensuales de la oferta")).toHaveValue("9,674.56");
  const privateValues = /73(?:,|%2c)?912|84(?:,|%2c)?523|9(?:,|%2c)?674|18(?:,|%2c)?765|2026(?:-|%2d)04(?:-|%2d)17/i;
  const browserState = await page.evaluate(async () => ({
    url: location.href,
    local: { ...localStorage },
    session: { ...sessionStorage },
    databases: await indexedDB.databases(),
    cookies: document.cookie,
  }));
  expect(browserState.local).toEqual({});
  expect(browserState.session).toEqual({});
  expect(browserState.databases).toEqual([]);
  expect(browserState.cookies).toBe("");
  expect(browserState.url).not.toMatch(privateValues);
  expect(requests.filter(({ url, method, payload }) => new URL(url).origin !== new URL(page.url()).origin ||
    method !== "GET" || payload !== "" || privateValues.test(url))).toEqual([]);
  await context.setOffline(false);
  await page.reload();
  await expect(a.getByLabel("Sueldo bruto mensual")).toHaveValue("");
  await expect(b.getByLabel("Sueldo bruto mensual")).toHaveValue("");
  await expect(page.getByLabel(dateLabel)).not.toHaveValue("2026-04-17");
  await expect(page.getByRole("table")).toHaveCount(0);
});

for (const theme of ["light", "dark"] as const) {
  for (const viewport of [{ width: 375, height: 812 }, { width: 1440, height: 900 }]) {
    test(`S01 auditoría visual ${theme} a ${viewport.width} px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await fillOffers(page);
      await expect(page.getByRole("status")).toContainText("44,191.00");
      await offer(page, "A").locator("summary").press("Enter");
      await offer(page, "B").locator("summary").press("Enter");
      const scrollable = page.getByRole("region", { name: monthly, exact: true });
      await scrollable.focus();
      await expect(scrollable).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      const tablesFit = await page.getByRole("table").evaluateAll((tables) =>
        tables.every((table) => table.parentElement!.scrollWidth === table.parentElement!.clientWidth));
      expect(tablesFit).toBe(true);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/s01-ux-screenshots/ofertas-${theme}-${viewport.width}.png`, fullPage: true });

      if (viewport.width === 1440) {
        const a = offer(page, "A");
        const b = offer(page, "B");
        const heightA = await a.evaluate((element) => element.getBoundingClientRect().height);
        const heightB = await b.evaluate((element) => element.getBoundingClientRect().height);
        await a.locator("summary").press("Enter");
        expect(await a.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThan(heightA);
        expect(await b.evaluate((element) => element.getBoundingClientRect().height)).toBe(heightB);
        const expandedAudit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(expandedAudit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
        if (theme === "light") {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: "test-results/s01-ux-screenshots/ofertas-detalles-light-1440.png", fullPage: true });
        }
        await a.locator("summary").press("Enter");
        await b.locator("summary").press("Enter");
        expect(await b.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThan(heightB);
        expect(await a.evaluate((element) => element.getBoundingClientRect().height)).toBe(heightA);
      }

      if (viewport.width === 375) {
        if (theme === "dark") {
          await page.getByLabel(dateLabel).fill("2026-12-31");
          await page.getByLabel("Horizonte compartido").selectOption("rolling-12-months");
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: "test-results/s01-ux-screenshots/ofertas-parcial-dark-375.png", fullPage: true });
        }
        await offer(page, "A").getByLabel("Sueldo bruto mensual").fill("100000000");
        await offer(page, "B").getByLabel("Sueldo bruto mensual").fill("99999999.99");
        for (const width of [320, 768]) {
          await page.setViewportSize({ width, height: viewport.height });
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        }
        await page.setViewportSize({ width: 320, height: viewport.height });
        await scrollable.focus();
        await scrollable.press("ArrowRight");
        await expect.poll(() => scrollable.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      }
      expect(errors).toEqual([]);
    });
  }
}
