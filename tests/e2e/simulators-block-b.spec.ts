import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const raises = "/simuladores/aumentos";
const salary = "/calculadoras/salario";

async function setRaise(page: Page) {
  await page.getByLabel("Fecha de nómina compartida").fill("2026-02-01");
  await page.getByLabel("Sueldo bruto mensual actual").fill("50000");
  await page.getByLabel("Monto bruto del aumento").fill("5000");
}

test("S02 compara monto, porcentaje y objetivo con inflación y gastos opcionales", async ({ page }) => {
  await page.goto("/simuladores");
  await page.getByRole("link", { name: /Aumento y poder adquisitivo/ }).click();
  await expect(page).toHaveURL(new RegExp(raises + "$"));
  await setRaise(page);
  const panel = page.getByRole("region", { name: "Neto mensual propuesto" });
  await expect(panel.getByRole("status")).toContainText("49,189.83");
  await expect(panel.getByText("20.02 %", { exact: true })).toBeVisible();
  await page.getByLabel("Tipo de comparación").selectOption("percent");
  await page.getByLabel("Aumento (%)").fill("10");
  await expect(panel.getByRole("status")).toContainText("49,189.83");

  await page.getByRole("button", { name: /Inflación y gastos/ }).press("Enter");
  const inflation = page.getByLabel("Inflación acumulada en 12 meses (%)");
  await inflation.fill("-2");
  await page.getByLabel("Gastos mensuales").fill("48000");
  await expect(panel.getByText("RD$ 50,193.70", { exact: true })).toBeVisible();
  await expect(panel.getByText("+11.07 %", { exact: true })).toBeVisible();
  await expect(panel.getByRole("row", { name: /Saldo después de gastos/ }).getByRole("cell"))
    .toHaveText(["-2,809.00", "1,189.83"]);
  await inflation.fill("-100");
  await expect(inflation).toHaveAttribute("aria-invalid", "true");
  await expect(inflation).toHaveAccessibleDescription(/mayor que −100 %/);
  await expect(panel.getByRole("table")).toHaveCount(0);
  await inflation.fill("5");

  await page.getByLabel("Tipo de comparación").selectOption("target");
  await page.getByLabel("Objetivo neto mensual").fill("45191");
  const objective = page.getByRole("region", { name: "Sueldo bruto mensual necesario" });
  await expect(objective.getByRole("row", { name: /Sueldo bruto/ }).getByRole("cell"))
    .toHaveText(["50,000.00", "50,000.00"]);
  await expect(objective.getByText(/Neto alcanzado RD\$ 45,191.00.*Excedente sobre el objetivo RD\$ 0.00/).filter({ visible: true })).toBeVisible();
  await page.getByLabel("Fecha de nómina compartida").fill("2027-01-01");
  await expect(page.getByLabel("Fecha de nómina compartida")).toHaveAccessibleDescription(/fechas de 2026/);
  await expect(objective.getByRole("table")).toHaveCount(0);
  const reset = page.getByRole("button", { name: "Restablecer", exact: true });
  await reset.press("Enter");
  await expect(reset).toBeFocused();
  await expect(page.getByLabel("Sueldo bruto mensual actual")).toHaveValue("");
  await expect(inflation).toHaveValue("");
});

test("S05 conserva los signos, el cero y N/D en la comparación compacta", async ({ page }) => {
  await page.goto(raises);
  await expect(page.getByRole("heading", { name: "Comparación pendiente" })).toBeVisible();
  await setRaise(page);
  const nominal = page.getByRole("region", { name: "Neto mensual propuesto" });
  await expect(nominal.getByText("+10.00 %", { exact: true })).toBeVisible();
  await expect(nominal.getByText("+8.85 %", { exact: true })).toBeVisible();
  await expect(nominal.getByText("Neto real en 12 meses")).toHaveCount(0);

  const selector = page.getByLabel("Tipo de comparación");
  await selector.press("End");
  await expect(selector).toBeFocused();
  await expect(selector).toHaveValue("target");
  const target = page.getByRole("region", { name: "Sueldo bruto mensual necesario" });
  await page.getByLabel("Objetivo neto mensual").fill("0");
  await expect(target.getByText("RD$ 0.00", { exact: true })).toBeVisible();
  await expect(target.getByText("-RD$ 50,000.00", { exact: true })).toBeVisible();
  await expect(target.getByText("-RD$ 45,191.00", { exact: true })).toBeVisible();
  await expect(target.getByText("-100.00 %", { exact: true })).toHaveCount(2);

  await selector.press("Home");
  await expect(selector).toHaveValue("amount");
  await page.getByLabel("Monto bruto del aumento").fill("0");
  await page.getByRole("button", { name: /Inflación y gastos/ }).press("Enter");
  await page.getByLabel("Inflación acumulada en 12 meses (%)").fill("0");
  await expect(nominal.getByText("Neto real en 12 meses")).toBeVisible();
  await expect(nominal.getByText("0.00 %", { exact: true })).toHaveCount(3);
  await page.getByLabel("Sueldo bruto mensual actual").fill("0");
  await expect(nominal.getByText("N/D", { exact: true })).toHaveCount(4);
  await expect(nominal.getByText(/no disponible con una base de cero/)).toBeVisible();
  await page.emulateMedia({ forcedColors: "active" });
  await expect(selector).toHaveCSS("appearance", "auto");
});

test("S02-REV-B1 mantiene visible y accesible el error de inflación o gastos al colapsar", async ({ page }) => {
  await page.goto(raises);
  await setRaise(page);
  const disclosure = page.getByRole("button", { name: /Inflación y gastos/ });
  const result = page.getByRole("region", { name: "Neto mensual propuesto" });
  await expect(disclosure).toHaveAccessibleName("Inflación y gastos Opcional");
  await disclosure.press("Enter");

  const cases = [
    { field: page.getByLabel("Inflación acumulada en 12 meses (%)"), invalid: "-100", corrected: "5",
      description: /mayor que −100 %/, result: "RD$ 46,847.46" },
    { field: page.getByLabel("Gastos mensuales"), invalid: "-1", corrected: "48000",
      description: /mayor o igual a cero/, result: "1,189.83" },
  ];
  for (const entry of cases) {
    await entry.field.fill(entry.invalid);
    await expect(entry.field).toHaveAccessibleDescription(entry.description);
    await expect(result.getByRole("table")).toHaveCount(0);
    await disclosure.press("Enter");
    await expect(disclosure).toBeFocused();
    await expect(disclosure).toHaveAttribute("aria-expanded", "false");
    await expect(disclosure.getByText("Revisa los campos")).toBeVisible();
    await expect(disclosure).toHaveAccessibleName("Inflación y gastos Revisa los campos");
    await expect(entry.field).toHaveCount(0);

    await disclosure.press("Enter");
    await expect(entry.field).toHaveAccessibleDescription(entry.description);
    await entry.field.fill(entry.corrected);
    await expect(disclosure).toHaveAccessibleName("Inflación y gastos Opcional");
    await expect(result.getByText(entry.result, { exact: true })).toBeVisible();
    await expect(result.getByRole("status")).toContainText("49,189.83");
  }
  await disclosure.press("Enter");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");
  await expect(disclosure).toHaveAccessibleName("Inflación y gastos Opcional");
  await expect(result.getByRole("table")).toBeVisible();
});

test("S03 requiere confirmar el incentivo y lo combina una vez con las otras partidas", async ({ page }) => {
  await page.goto(salary);
  const requests: string[] = [];
  page.on("request", (request) => requests.push(`${request.method()} ${request.url()} ${request.postData() ?? ""}`));
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  const incentive = page.getByLabel("Incentivo de desempeño pagado");
  await incentive.fill("10000");
  await expect(page.getByText("Confirma cómo figura el incentivo en la nómina para estimar el líquido.")).toBeVisible();
  const confirm = page.getByRole("checkbox", { name: /incentivo figura en Otras remuneraciones/ });
  await confirm.press("Space");
  await expect(page.getByRole("row", { name: "Salario neto RD$ 53,440.15" })).toBeVisible();
  await page.getByLabel("Comisiones salariales").fill("10000");
  await page.getByLabel("Horas extra liquidadas").fill("10000");
  await expect(page.getByRole("row", { name: "Salario neto RD$ 68,757.56" })).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "test-results/block-b-screenshots/nomina-incentivo-1440.png", fullPage: true });
  await page.getByLabel("Fecha de nómina").fill("2027-01-01");
  await expect(page.getByText(/nómina está disponible para fechas de 2026/)).toBeVisible();
  await expect(page.getByRole("row", { name: /Salario neto/ })).toHaveCount(0);
  await page.getByRole("radio", { name: "Neto a bruto" }).press("Space");
  await expect(incentive).toHaveCount(0);
  await page.getByRole("radio", { name: "Bruto a neto" }).press("Space");
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  await incentive.fill("37912.72");
  const stored = await page.evaluate(() => JSON.stringify([location.href, { ...localStorage }, { ...sessionStorage }]));
  expect(stored).not.toMatch(/37912|37,912/);
  expect(requests.filter((request) => /37912|37(?:,|%2c)912|2026-02-01|2027-01-01/i.test(request))).toEqual([]);
});

for (const theme of ["light", "dark"] as const) {
  test(`S02 auditoría visual y privacidad en tema ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.goto(raises);
    const requests: string[] = [];
    const errors: string[] = [];
    page.on("request", (request) => requests.push(`${request.method()} ${request.url()} ${request.postData() ?? ""}`));
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    await setRaise(page);
    await page.getByRole("button", { name: /Inflación y gastos/ }).press("Enter");
    await page.getByLabel("Inflación acumulada en 12 meses (%)").fill("5");
    await page.getByLabel("Gastos mensuales").fill("48000");
    for (const mode of ["aumentos", "objetivo"]) {
      if (mode === "objetivo") {
        await page.getByLabel("Tipo de comparación").selectOption("target");
        await page.getByLabel("Objetivo neto mensual").fill("45191");
      }
      for (const viewport of [{ width: 375, height: 812 }, { width: 1440, height: 900 }]) {
        await page.setViewportSize(viewport);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
        const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(audit.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: `test-results/s05-screenshots/${mode}-${theme}-${viewport.width}.png`, fullPage: true });
      }
    }
    await page.getByLabel("Objetivo neto mensual").fill("68275193.17");
    for (const width of [320, 768]) {
      await page.setViewportSize({ width, height: 780 });
      const result = page.getByRole("region", { name: "Sueldo bruto mensual necesario" });
      await expect(result.getByRole("table")).toBeVisible();
      await expect.poll(() => result.evaluate((element) => ({
        panelOverflow: element.scrollWidth - element.clientWidth,
        pageWidth: document.documentElement.scrollWidth,
      }))).toEqual({ panelOverflow: 0, pageWidth: width });
    }
    await page.getByLabel("Sueldo bruto mensual actual").fill("87341.12");
    await page.setViewportSize({ width: 320, height: 780 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const stored = await page.evaluate(() => JSON.stringify([location.href, { ...localStorage }, { ...sessionStorage }]));
    expect(stored).not.toMatch(/87341|87,341|68275193|68,275,193|2026-02-01/);
    expect(requests.filter((request) => /87341|87(?:,|%2c)341|68275193|68(?:,|%2c)275(?:,|%2c)193|2026-02-01/i.test(request))).toEqual([]);
    expect(errors).toEqual([]);
    await page.reload();
    await expect(page.getByLabel("Sueldo bruto mensual actual")).toHaveValue("");
  });
}
