import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const key = "devengo:scenarios:v1";
const library = "/mis-simulaciones";
const offers = "/simuladores/ofertas";
const raises = "/simuladores/aumentos";
const payroll = "/calculadoras/salario";
const projection = "/simuladores/proyeccion-anual";
const storedList = "Simulaciones guardadas";

function savedText(page: Page) {
  return page.evaluate((name) => localStorage.getItem(name), key);
}

async function save(page: Page, name: string) {
  await page.getByRole("button", { name: "Guardar simulación", exact: true }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Guardar simulación" });
  await dialog.getByLabel("Nombre de la simulación").fill(name);
  await dialog.getByRole("button", { name: "Guardar en este navegador" }).press("Enter");
  await expect(dialog).toHaveCount(0);
  await expect(page.getByText("Simulación guardada.", { exact: false })).toBeVisible();
}

async function setOffers(page: Page) {
  await page.getByLabel("Fecha de nómina compartida").fill("2026-01-31");
  await page.getByRole("group", { name: "Oferta A" }).getByLabel("Sueldo bruto mensual").fill("500000");
  await page.getByRole("group", { name: "Oferta B" }).getByLabel("Sueldo bruto mensual").fill("95678.12");
}

async function setRaise(page: Page) {
  await page.getByLabel("Fecha de nómina compartida").fill("2026-02-17");
  await page.getByLabel("Sueldo bruto mensual actual").fill("50000");
  await page.getByLabel("Monto bruto del aumento").fill("5000");
}

test("S04 guarda con consentimiento, recupera la fecha fiscal y gestiona copias y borrado", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(`${request.method()} ${request.url()} ${request.postData() ?? ""}`));
  await page.goto(offers);
  await setOffers(page);
  const cash = page.getByRole("region", { name: "Efectivo disponible", exact: true });
  const saveAction = cash.getByRole("button", { name: "Guardar simulación", exact: true });
  await expect(cash.getByText("RD$ 372,144.20", { exact: true })).toBeVisible();
  expect(await savedText(page)).toBeNull();
  await saveAction.press("Enter");
  const saveDialog = page.getByRole("dialog", { name: "Guardar simulación" });
  await saveDialog.getByLabel("Nombre de la simulación").fill("Borrador descartado");
  await saveDialog.getByRole("button", { name: "Cancelar" }).press("Enter");
  await expect(saveDialog).toHaveCount(0);
  await expect(saveAction).toBeFocused();
  expect(await savedText(page)).toBeNull();

  await page.goto(library);
  await expect(page.getByText("Aún no tienes simulaciones guardadas.")).toBeVisible();
  await page.goto(offers);
  await setOffers(page);
  await page.reload();
  await expect(page.getByRole("group", { name: "Oferta A" }).getByLabel("Sueldo bruto mensual")).toHaveValue("");
  expect(await savedText(page)).toBeNull();
  await setOffers(page);
  const name = "Oferta enero <b>local</b>";
  await save(page, name);
  await expect(saveAction).toBeFocused();
  const stored = await savedText(page);
  expect(stored).toContain("2026-01-31");
  expect(stored).not.toContain("372144.20");
  const salary = page.getByRole("group", { name: "Oferta A" }).getByLabel("Sueldo bruto mensual");
  await salary.fill("");
  await expect(saveAction).toHaveCount(0);
  await salary.fill("500000");
  await expect(cash.getByRole("link", { name: "Mis simulaciones" })).toBeVisible();
  expect(await savedText(page)).toBe(stored);

  await page.goto(library);
  await page.evaluate(() => localStorage.setItem("otra-clave", "conservar"));
  await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  await expect(page.locator("#simulaciones-lista b")).toHaveCount(0);
  await page.getByRole("button", { name: `Abrir ${name}`, exact: true }).press("Enter");
  const reopened = page.getByRole("region", { name, exact: true });
  await expect(reopened.getByRole("heading", { name, exact: true })).toBeFocused();
  await expect(reopened.getByLabel("Fecha de nómina compartida")).toHaveValue("2026-01-31");
  await expect(reopened.getByRole("region", { name: "Efectivo disponible", exact: true }).getByText("RD$ 372,144.20", { exact: true })).toBeVisible();
  await reopened.getByLabel("Fecha de nómina compartida").fill("2026-02-01");
  await expect(reopened.getByRole("region", { name: "Efectivo disponible", exact: true }).getByText("RD$ 371,124.72", { exact: true })).toBeVisible();
  expect(await savedText(page)).toBe(stored);
  await reopened.getByRole("button", { name: "Cerrar simulación" }).press("Enter");
  await page.getByRole("dialog", { name: "¿Descartar cambios temporales?" }).getByRole("button", { name: "Descartar y cerrar" }).press("Enter");
  await expect(reopened).toHaveCount(0);

  await page.getByRole("button", { name: `Renombrar ${name}`, exact: true }).press("Enter");
  const rename = page.getByRole("dialog", { name: "Renombrar simulación" });
  await rename.getByLabel("Nombre de la simulación").fill("Oferta revisada");
  await rename.getByRole("button", { name: "Guardar nombre" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Oferta revisada", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Duplicar Oferta revisada" }).press("Enter");
  await page.getByRole("dialog", { name: "Duplicar simulación" }).getByRole("button", { name: "Guardar copia" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Copia de Oferta revisada" })).toBeVisible();

  await page.getByRole("button", { name: "Eliminar Oferta revisada", exact: true }).press("Enter");
  const remove = page.getByRole("dialog", { name: "Eliminar simulación" });
  await remove.getByRole("button", { name: "Cancelar" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Oferta revisada", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Eliminar Oferta revisada", exact: true }).press("Enter");
  await remove.getByRole("button", { name: "Eliminar", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "Oferta revisada", exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Copia de Oferta revisada" })).toBeVisible();
  await page.getByRole("button", { name: "Limpiar todo" }).press("Enter");
  await page.getByRole("dialog", { name: "Limpiar todas las simulaciones" }).getByRole("button", { name: "Confirmar limpieza" }).press("Enter");
  await expect(page.getByText("Aún no tienes simulaciones guardadas.")).toBeVisible();
  expect(await savedText(page)).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem("otra-clave"))).toBe("conservar");
  expect(page.url()).toMatch(/\/mis-simulaciones$/);
  expect(requests.filter((request) => !request.startsWith("GET ") ||
    /95678|95(?:,|%2c)678|2026(?:-|%2d)01(?:-|%2d)31|Oferta(?: |%20|\+)enero|Oferta(?: |%20|\+)revisada/i.test(request))).toEqual([]);
});

test("S05 conserva guardados concurrentes y rechaza una limpieza desactualizada", async ({ page, context }) => {
  const secondTab = await context.newPage();
  await Promise.all([page.goto(raises), secondTab.goto(raises)]);
  await Promise.all([setRaise(page), setRaise(secondTab)]);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.locks))).toBe(true);
  await Promise.all([save(page, "Aumento desde una pestaña"), save(secondTab, "Aumento desde otra pestaña")]);

  await page.goto(library);
  await expect(page.getByRole("heading", { name: "Aumento desde una pestaña" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aumento desde otra pestaña" })).toBeVisible();
  await page.getByRole("button", { name: "Limpiar todo" }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Limpiar todas las simulaciones" });
  await save(secondTab, "Guardado durante la confirmación");
  await dialog.getByRole("button", { name: "Confirmar limpieza" }).press("Enter");
  await expect(dialog.getByRole("alert")).toContainText("Los datos guardados cambiaron");
  await dialog.getByRole("button", { name: "Cancelar" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Guardado durante la confirmación" })).toBeVisible();
  expect(JSON.parse((await savedText(page))!).scenarios).toHaveLength(3);
});

test("S04-REV-M1 reabre la misma simulación con confirmación, recálculo y foco", async ({ page }) => {
  await page.goto(raises);
  await setRaise(page);
  await save(page, "Aumento inicial");
  await page.goto(library);
  const opener = page.getByRole("button", { name: "Abrir Aumento inicial", exact: true });
  const opened = page.getByRole("region", { name: "Aumento inicial", exact: true });
  const heading = opened.getByRole("heading", { name: "Aumento inicial", exact: true });
  await opener.press("Enter");
  await expect(heading).toBeFocused();
  // Reabrir sin cambios también vuelve a enfocar el escenario.
  await opener.press("Enter");
  await expect(heading).toBeFocused();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const amount = opened.getByLabel("Monto bruto del aumento");
  await amount.fill("0");
  await expect(opened.getByRole("status")).toContainText("45,191.00");
  const saved = await savedText(page);
  const dialog = page.getByRole("dialog", { name: "¿Descartar cambios temporales?" });
  await opener.press("Enter");
  await dialog.getByRole("button", { name: "Cancelar" }).press("Enter");
  await expect(opener).toBeFocused();
  await expect(amount).toHaveValue(/^0(?:\.00)?$/);
  await expect(opened.getByRole("status")).toContainText("45,191.00");

  await opener.press("Enter");
  await dialog.getByRole("button", { name: "Descartar y abrir" }).press("Enter");
  await expect(heading).toBeFocused();
  await expect(amount).toHaveValue("5000.00");
  await expect(opened.getByRole("status")).toContainText("49,189.83");
  expect(await savedText(page)).toBe(saved);
});

test("S04-REV-B1 renombra el escenario abierto sin alterar el cálculo temporal", async ({ page }) => {
  await page.goto(raises);
  await setRaise(page);
  await save(page, "Aumento anterior");
  await page.goto(library);
  await page.getByRole("button", { name: "Abrir Aumento anterior", exact: true }).press("Enter");
  await page.getByRole("region", { name: "Aumento anterior", exact: true }).getByLabel("Monto bruto del aumento").fill("0");

  await page.getByRole("button", { name: "Renombrar Aumento anterior", exact: true }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Renombrar simulación" });
  await dialog.getByLabel("Nombre de la simulación").fill("Aumento renombrado");
  await dialog.getByRole("button", { name: "Guardar nombre" }).press("Enter");
  const opened = page.getByRole("region", { name: "Aumento renombrado", exact: true });
  await expect(opened.getByRole("heading", { name: "Aumento renombrado", exact: true })).toBeVisible();
  await expect(opened.getByLabel("Monto bruto del aumento")).toHaveValue(/^0(?:\.00)?$/);
  await expect(opened.getByRole("status")).toContainText("45,191.00");
  expect(await savedText(page)).toContain('"value":"5000.00"');
});

test("S04-REV-B2 el aviso de guardado sigue el estado visible sin guardar cambios", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto(raises);
  await setRaise(page);
  await save(page, "Aumento guardado");
  const message = page.getByText("Simulación guardada.", { exact: false });
  const amount = page.getByLabel("Monto bruto del aumento");
  const snapshot = await savedText(page);
  await amount.fill("5000.01");
  await expect(message).toHaveCount(0);
  await amount.fill("");
  await expect(page.getByRole("button", { name: "Guardar simulación", exact: true })).toHaveCount(0);
  await expect(message).toHaveCount(0);
  await amount.fill("5000.01");
  await expect(message).toHaveCount(0);
  await amount.fill("5,000.00");
  await expect(message).toBeVisible();
  expect(await savedText(page)).toBe(snapshot);
  const panel = page.getByRole("region", { name: "Neto mensual propuesto" });
  const action = panel.getByRole("button", { name: "Guardar simulación", exact: true });
  await expect(action).toBeVisible();
  await expect.poll(() => panel.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
  await panel.screenshot({ path: "test-results/g03-screenshots/aumento-guardado-dark-320.png" });
});

test("S04 restaura nómina con partidas, aumentos y proyección parcial", async ({ page }) => {
  await page.goto(payroll);
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await page.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  await page.getByLabel("Incentivo de desempeño pagado").fill("10000");
  await page.getByRole("checkbox", { name: /incentivo figura/ }).check();
  await expect(page.getByRole("region", { name: "Neto mensual estimado" }).getByRole("button", { name: "Guardar simulación" })).toBeVisible();
  await save(page, "Nómina de febrero");

  await page.goto("/calculadoras/neto-a-bruto");
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await page.getByLabel("Objetivo neto mensual").fill("45191");
  await expect(page.getByRole("region", { name: "Bruto mensual mínimo estimado" }).getByRole("button", { name: "Guardar simulación" })).toBeVisible();
  await save(page, "Objetivo de febrero");

  await page.goto(raises);
  await setRaise(page);
  await page.getByRole("button", { name: /Inflación y gastos/ }).press("Enter");
  await page.getByLabel("Inflación acumulada en 12 meses (%)").fill("5");
  await page.getByLabel("Gastos mensuales").fill("48000");
  await save(page, "Aumento con gastos");

  await page.goto(projection);
  await page.getByLabel("Salario bruto mensual").fill("500000");
  await page.getByLabel("Horizonte", { exact: true }).selectOption("rolling");
  await page.getByLabel("Mes inicial").fill("2026-12");
  const projectionPanel = page.getByRole("region", { name: "Subtotal neto de meses cubiertos" });
  await expect(projectionPanel.getByRole("button", { name: "Guardar simulación" })).toBeVisible();
  await save(page, "Proyección de diciembre");
  const storedProjection = await savedText(page);
  const projectionSalary = page.getByLabel("Salario bruto mensual");
  await projectionSalary.fill("");
  await expect(page.getByRole("button", { name: "Guardar simulación", exact: true })).toHaveCount(0);
  await projectionSalary.fill("500000");
  await expect(projectionPanel.getByRole("link", { name: "Mis simulaciones" })).toBeVisible();
  expect(await savedText(page)).toBe(storedProjection);

  await page.goto(library);
  await page.getByRole("button", { name: "Abrir Nómina de febrero" }).press("Enter");
  const restoredPayroll = page.getByRole("region", { name: "Nómina de febrero", exact: true });
  await expect(restoredPayroll.getByLabel("Fecha de nómina")).toHaveValue("2026-02-01");
  await expect(restoredPayroll.getByRole("row", { name: "Salario neto RD$ 53,440.15" })).toBeVisible();
  await restoredPayroll.getByRole("button", { name: /Ingresos y descuentos adicionales/ }).press("Enter");
  await expect(restoredPayroll.getByRole("checkbox", { name: /incentivo figura/ })).toBeChecked();

  await page.getByRole("button", { name: "Abrir Objetivo de febrero" }).press("Enter");
  const restoredObjective = page.getByRole("region", { name: "Objetivo de febrero", exact: true });
  await expect(restoredObjective.getByLabel("Objetivo neto mensual")).toHaveValue("45191.00");
  await expect(restoredObjective.getByRole("status")).toContainText("50,000.00");

  await page.getByRole("button", { name: "Abrir Aumento con gastos" }).press("Enter");
  const restoredRaise = page.getByRole("region", { name: "Aumento con gastos", exact: true });
  await expect(restoredRaise.getByLabel("Fecha de nómina compartida")).toHaveValue("2026-02-17");
  await expect(restoredRaise.getByText("RD$ 46,847.46", { exact: true })).toBeVisible();
  await expect(restoredRaise.getByRole("row", { name: /Saldo después de gastos/ }).getByRole("cell"))
    .toHaveText(["-2,809.00", "1,189.83"]);

  await page.getByRole("button", { name: "Abrir Proyección de diciembre" }).press("Enter");
  const restoredProjection = page.getByRole("region", { name: "Proyección de diciembre", exact: true });
  await expect(restoredProjection.getByLabel("Mes inicial")).toHaveValue("2026-12");
  await expect(restoredProjection.getByText("RD$ 371,124.72", { exact: true })).toBeVisible();
  await expect(restoredProjection.getByText(/1 de 12 meses cubiertos/)).toBeVisible();
});

test("S04 conserva datos corruptos o desconocidos hasta una limpieza confirmada", async ({ page }) => {
  await page.goto(library);
  for (const raw of ["{roto", '{"version":2,"scenarios":[]}']) {
    await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key, raw });
    await page.reload();
    await expect(page.getByRole("region", { name: storedList }).getByRole("alert")).toContainText(/dañados|esta versión de Devengo/i);
    await page.goto(raises);
    await setRaise(page);
    await page.getByRole("button", { name: "Guardar simulación", exact: true }).press("Enter");
    const modal = page.getByRole("dialog", { name: "Guardar simulación" });
    await modal.getByLabel("Nombre de la simulación").fill("Intento");
    await modal.getByRole("button", { name: "Guardar en este navegador" }).press("Enter");
    await expect(modal.getByRole("alert")).toContainText(/dañados|esta versión de Devengo/i);
    expect(await savedText(page)).toBe(raw);
    await page.goto(library);
    await page.getByRole("button", { name: "Limpiar todo" }).press("Enter");
    const confirm = page.getByRole("dialog", { name: "Limpiar todas las simulaciones" });
    await confirm.getByRole("button", { name: "Cancelar" }).press("Enter");
    expect(await savedText(page)).toBe(raw);
    await page.getByRole("button", { name: "Limpiar todo" }).press("Enter");
    await confirm.getByRole("button", { name: "Confirmar limpieza" }).press("Enter");
    await expect(page.getByText("Aún no tienes simulaciones guardadas.")).toBeVisible();
    expect(await savedText(page)).toBeNull();
  }
});

test("S04 conserva el cálculo cuando se bloquea el almacenamiento", async ({ page }) => {
  await page.addInitScript((name) => {
    const read = Storage.prototype.getItem;
    Storage.prototype.getItem = function (candidate: string) {
      if (candidate === name) throw new DOMException("Bloqueado para la prueba", "SecurityError");
      return read.call(this, candidate);
    };
  }, key);
  await page.goto(raises);
  await setRaise(page);
  const result = page.getByRole("region", { name: "Neto mensual propuesto" });
  await expect(result.getByRole("status")).toContainText("49,189.83");
  await page.getByRole("button", { name: "Guardar simulación", exact: true }).press("Enter");
  const modal = page.getByRole("dialog", { name: "Guardar simulación" });
  await modal.getByLabel("Nombre de la simulación").fill("Intento");
  await modal.getByRole("button", { name: "Guardar en este navegador" }).press("Enter");
  await expect(modal.getByRole("alert")).toContainText("El navegador bloqueó el almacenamiento");
  await modal.getByRole("button", { name: "Cancelar" }).press("Enter");
  await expect(result.getByRole("status")).toContainText("49,189.83");
  await page.goto(library);
  await expect(page.getByRole("region", { name: storedList }).getByRole("alert")).toContainText("Puedes seguir calculando");
});

test("S04 avisa cuando se agota la cuota y conserva la copia anterior", async ({ page }) => {
  await page.goto(raises);
  await setRaise(page);
  await save(page, "Primera simulación");
  const before = await savedText(page);
  await page.evaluate((name) => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (candidate: string, value: string) {
      if (candidate === name) throw new DOMException("Cuota de prueba", "QuotaExceededError");
      return write.call(this, candidate, value);
    };
  }, key);
  await page.getByRole("button", { name: "Guardar simulación", exact: true }).press("Enter");
  const modal = page.getByRole("dialog", { name: "Guardar simulación" });
  await modal.getByLabel("Nombre de la simulación").fill("Segunda simulación");
  await modal.getByRole("button", { name: "Guardar en este navegador" }).press("Enter");
  await expect(modal.getByRole("alert")).toContainText("El navegador se quedó sin espacio");
  expect(await savedText(page)).toBe(before);
});

for (const theme of ["light", "dark"] as const) {
  test(`S04 apariencia de la biblioteca en tema ${theme}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    await page.goto(raises);
    await setRaise(page);
    await save(page, "Aumento de febrero");
    await page.goto(library);
    await expect(page.getByRole("heading", { name: "Aumento de febrero" })).toBeVisible();
    await page.getByRole("button", { name: "Abrir Aumento de febrero" }).press("Enter");
    for (const { width, height } of [{ width: 375, height: 812 }, { width: 1440, height: 900 }]) {
      await page.setViewportSize({ width, height });
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(audit.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/s04-screenshots/mis-simulaciones-${theme}-${width}.png`, fullPage: true });
    }
    await page.setViewportSize({ width: 320, height: 780 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    expect(errors).toEqual([]);
  });
}
