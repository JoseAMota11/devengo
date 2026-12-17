import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const wcag = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const now = new Date("2027-04-15T16:00:00Z");

async function selectTheme(page: Page, theme: "light" | "dark") {
  const root = page.locator("html");
  if (await root.getAttribute("data-theme") !== theme) {
    await page.getByRole("button", { name: theme === "dark" ? "Cambiar a tema oscuro" : "Cambiar a tema claro" }).click();
  }
  await expect(root).toHaveAttribute("data-theme", theme);
}

async function startSalary(page: Page) {
  await page.clock.setFixedTime(now);
  await page.goto("/calculadoras/salario");
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).click();
  await page.locator("#horas-extra-pagadas summary").click();
}

async function receipt(page: Page) {
  await page.getByLabel("Estado del pago").selectOption("paid");
  await page.getByLabel("Monto bruto pagado de horas extra (RD$)").fill("1274.65");
  await page.getByLabel("Última fecha de pago de horas extra del mes").fill("2026-02-27");
  for (const field of ["sameEmployer", "completeMonth", "coveredOvertime", "separateFromSalary"]) {
    await page.locator(`#l04-receipt-${field}`).selectOption("yes");
  }
  await page.getByRole("button", { name: "Revisar pago" }).click();
}

test("M3 / I01 confirms a single live payment and invalidates stale or navigated drafts", async ({ page }) => {
  const sent: string[] = [];
  page.on("request", (request) => sent.push(request.url() + (request.postData() ?? "")));
  await startSalary(page);
  await receipt(page);
  await expect(page.getByText(/Neto propuesto RD\$ 46,274\.45/)).toBeVisible();
  await page.getByLabel("Sueldo base mensual").fill("51000");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await expect(page.getByRole("button", { name: "Aplicar horas extra pagadas" })).toHaveCount(0);
  await expect(page.getByText(/El formulario cambió/)).toBeVisible();
  await page.getByRole("button", { name: "Revisar pago" }).click();
  await page.getByRole("button", { name: "Aplicar horas extra pagadas" }).click();
  await expect(page.locator("#salary-paid-overtime")).toHaveValue(/^1,?274\.65$/);
  await expect(page.getByRole("row", { name: "Salario neto RD$ 46,274.45" })).toBeVisible();
  await page.getByLabel("Fecha de nómina").fill("2026-03-01");
  await expect(page.locator("#salary-paid-overtime")).toHaveValue("");
  await expect(page.getByText(/Se retiró el importe importado/)).toBeVisible();
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.locator("#horas-extra-pagadas summary").click();
  await receipt(page);
  await expect(page.getByRole("button", { name: "Aplicar horas extra pagadas" })).toBeVisible();
  await page.getByRole("link", { name: "Todas las calculadoras" }).click();
  await expect(page).toHaveURL(/\/calculadoras$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/calculadoras\/salario$/);
  const restored = page.locator("#horas-extra-pagadas");
  if (!(await restored.evaluate((details: HTMLDetailsElement) => details.open))) {
    await restored.locator("summary").click();
  }
  await expect(page.getByLabel("Estado del pago")).toHaveValue("unknown");
  await expect(page.getByRole("button", { name: "Aplicar horas extra pagadas" })).toHaveCount(0);
  const storage = await page.evaluate(() => JSON.stringify([location.search, { ...localStorage }, { ...sessionStorage }]));
  expect(storage).not.toMatch(/1274|1274\.65|2026-02-27/);
  expect(sent.filter((request) => /1274\.65|2026-02-27/.test(request))).toEqual([]);
});

test("I11 / I14 keeps a confirmed monthly receipt outside the ordinary annual projection", async ({ page }) => {
  await startSalary(page);
  await receipt(page);
  await page.getByRole("button", { name: "Aplicar horas extra pagadas" }).click();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 46,274.45" })).toBeVisible();
  await receipt(page);
  await expect(page.getByText("El importe ya figura en esta nómina.")).toBeVisible();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 46,274.45" })).toBeVisible();

  await page.goto("/simuladores/proyeccion-anual");
  await page.getByLabel("Salario bruto mensual").fill("50000");
  const panel = page.getByRole("region", { name: "Neto ordinario anual" });
  await expect(panel.getByText("RD$ 542,292.00", { exact: true })).toBeVisible();
  await expect(page.locator("#horas-extra-pagadas")).toHaveCount(0);
  await page.getByLabel("Horizonte").selectOption("rolling");
  await page.locator("input[type='month']").fill("2027-01");
  await expect(page.getByText("El horizonte no incluye meses con nómina verificada.")).toBeVisible();
  await expect(page.getByText("RD$ 542,292.00", { exact: true })).toHaveCount(0);
});

test("M3 rejects union overflow and invalid or unconfirmed unrelated remuneration", async ({ page }) => {
  await startSalary(page);
  await page.locator("#salary-paid-overtime").fill("10000");
  await page.getByLabel("Cuota sindical autorizada", { exact: true }).fill("50000");
  await page.getByRole("checkbox", { name: /Autoricé por escrito/ }).check();
  await receipt(page);
  await expect(page.locator("#horas-extra-pagadas").getByText(/excede el neto disponible/)).toBeVisible();
  await expect(page.locator("#salary-paid-overtime")).toHaveValue(/^10,?000(?:\.00)?$/);
  await expect(page.getByRole("button", { name: "Reemplazar horas extra pagadas" })).toHaveCount(0);
  await page.getByLabel("Cuota sindical autorizada", { exact: true }).fill("");
  await page.locator("#salary-commission").fill("abc");
  await page.getByRole("button", { name: "Revisar pago" }).click();
  await expect(page.locator("#horas-extra-pagadas").getByText(/corrige o confirma/)).toBeVisible();
  await page.locator("#salary-commission").fill("100");
  await page.locator("#salary-performance-incentive").fill("500");
  await page.getByRole("button", { name: "Revisar pago" }).click();
  await expect(page.getByRole("button", { name: "Reemplazar horas extra pagadas" })).toHaveCount(0);
  await expect(page.locator("#salary-paid-overtime")).toHaveValue(/^10,?000(?:\.00)?$/);
});

test("A01 / M1 template supports exceptions, valid-invalid-valid and keyboard-focused inline errors", async ({ page }) => {
  await page.clock.setFixedTime(now);
  await page.goto("/calculadoras/horas-extra");
  await page.getByLabel("Sábado de inicio de la semana").fill("2026-02-07");
  await page.getByLabel("Sueldo fijo ordinario mensual (RD$)").fill("30000");
  for (const [field, choice] of [["standardRegime", "yes"], ["exemptRole", "no"], ["alternativeSchedule", "no"],
    ["enhancedRateOrBanking", "no"], ["defaultRest", "yes"]] as const) {
    await page.locator(`#l04-${field}`).selectOption(choice);
  }
  await page.getByRole("checkbox", { name: /Confirmo si hubo/ }).check();
  await page.getByRole("button", { name: "Cargar plantilla 8/44" }).press("Enter");
  const monday = page.getByRole("group", { name: "2026-02-09" }).getByLabel("Tiempo trabajado");
  await monday.fill("07:00-11:00, 12:00-17:00");
  await page.getByRole("checkbox", { name: /Confirmo los tramos/ }).check();
  await page.getByRole("button", { name: "Estimar compensación" }).click();
  await expect(page.getByText("RD$ 212.44", { exact: true })).toBeVisible();
  await monday.fill("07:00-25:00");
  await page.getByRole("button", { name: "Estimar compensación" }).click();
  await expect(monday).toHaveAttribute("aria-invalid", "true");
  await expect(monday).toBeFocused();
  await expect(page.getByText("RD$ 212.44", { exact: true })).toHaveCount(0);
  await monday.fill("10:00-11:00, 12:00-19:00");
  await page.getByRole("checkbox", { name: /Confirmo los tramos/ }).check();
  await page.getByRole("button", { name: "Estimar compensación" }).click();
  await expect(page.getByText(/exceso posterior exige/)).toBeVisible();
});

test("H11 / H13 checks an ordinary night shift and a holiday starting at midnight", async ({ page }) => {
  await page.clock.setFixedTime(now);
  await page.goto("/calculadoras/horas-extra");
  const method = page.getByLabel("Tipo de estimación");
  await method.selectOption("shift");
  await page.getByLabel("Sábado de inicio de la semana").fill("2026-02-21");
  const salary = page.getByLabel("Sueldo fijo ordinario mensual (RD$)");
  await salary.fill("30000");
  for (const [field, choice] of [["standardRegime", "yes"], ["exemptRole", "no"], ["alternativeSchedule", "no"],
    ["enhancedRateOrBanking", "no"], ["defaultRest", "yes"]] as const) {
    await page.locator(`#l04-${field}`).selectOption(choice);
  }
  await page.getByRole("checkbox", { name: /Confirmo si hubo/ }).check();
  const planned = page.getByLabel("Tramos programados del turno");
  const worked = page.getByLabel("Tramos trabajados del turno");
  const submit = page.getByRole("button", { name: "Estimar compensación" });
  await planned.fill("2026-02-25T22:00/2026-02-26T06:00");
  await worked.fill("2026-02-25T22:00/2026-02-26T06:00");
  await page.getByLabel("Horas efectivas de toda la semana, incluido el turno").fill("40");
  await page.locator("#l04-ordinaryVerified").selectOption("yes");
  await submit.click();
  await expect(page.getByText("RD$ 188.84", { exact: true })).toBeVisible();

  await planned.fill("2026-02-26T22:00/2026-02-27T06:00");
  await worked.fill("2026-02-26T22:00/2026-02-27T06:00");
  await submit.click();
  await expect(page.getByText(/Hay trabajo en un feriado nacional/)).toBeVisible();
  await expect(page.getByText("RD$ 188.84", { exact: true })).toHaveCount(0);

  await salary.fill("inválido");
  await method.selectOption("no-night");
  await page.locator("#l04-recordVerified").selectOption("yes");
  await submit.click();
  await expect(page.getByText("Sin trabajo nocturno confirmado.")).toBeVisible();
});

test("B cap-only and N/D are clear; L04 routes pass responsive axe and privacy probes", async ({ page }, info) => {
  test.setTimeout(90_000);
  await page.clock.setFixedTime(now);
  const errors: string[] = [];
  const requests: string[] = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => requests.push(request.url() + (request.postData() ?? "")));
  await page.goto("/calculadoras/bonificacion");
  await page.getByLabel("Tipo de empleo").selectOption("indefinite");
  await page.getByLabel("Primer día de servicio").fill("2024-02-01");
  await page.getByLabel("Situación laboral para el ejercicio").selectOption("ongoing-at-close");
  await page.getByLabel("¿El servicio fue continuo?").selectOption("yes");
  await page.getByLabel("Tipo de empresa").selectOption("other-private");
  await page.locator("#l04-covered").selectOption("yes");
  await page.locator("#l04-infotep").selectOption("yes");
  await page.getByLabel("Salario ordinario devengado en diciembre completo (RD$)").fill("30000");
  await page.locator("#l04-ordinaryFixed").selectOption("yes");
  await page.getByRole("button", { name: "Estimar bonificación" }).click();
  const panel = page.getByRole("status", { name: "Resultado de bonificación" });
  await expect(panel.getByText("RD$ 56,651.28")).toBeVisible();
  await expect(panel.getByText("N/D", { exact: true })).toHaveCount(4);
  for (const theme of ["light", "dark"] as const) {
    await selectTheme(page, theme);
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: width === 375 ? 812 : 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (width === 375 || width === 1440) {
        const audit = await new AxeBuilder({ page }).withTags(wcag).analyze();
        expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
        await page.screenshot({ path: info.outputPath(`bonificacion-${theme}-${width}.png`), fullPage: true });
      }
    }
  }
  for (const route of ["horas-extra", "salario"]) {
    await page.goto(`/calculadoras/${route}`);
    if (route === "salario") await page.locator("#horas-extra-pagadas summary").click();
    for (const theme of ["light", "dark"] as const) {
      await selectTheme(page, theme);
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: width === 375 ? 812 : 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (width === 375 || width === 1440) {
          const audit = await new AxeBuilder({ page }).withTags(wcag).analyze();
          expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
          await page.screenshot({ path: info.outputPath(`${route}-${theme}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  expect(errors).toEqual([]);
  const storage = await page.evaluate(() => JSON.stringify([location.search, { ...localStorage }, { ...sessionStorage }]));
  expect(storage).not.toMatch(/30000|2024-02-01/);
  expect(requests.filter((request) => /30000|2024-02-01/.test(request))).toEqual([]);
});
