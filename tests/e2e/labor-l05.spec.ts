import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

const yearClosed = new Date("2026-12-31T18:00:00Z");
const employerRoute = "/calculadoras/costo-empresarial";
const projectionRoute = "/simuladores/proyeccion-anual";
const offersRoute = "/simuladores/ofertas";

async function employer(page: Page) {
  await page.goto(employerRoute);
  await page.getByLabel("Mes de nómina").fill("2026-02");
  await page.getByLabel("Sueldo bruto mensual (RD$)").fill("50000");
  await page.getByLabel("Tipo de empleador").selectOption("for-profit");
  await page.locator("#l04-employer-employment").selectOption("yes");
  await page.locator("#l04-employer-fixedWage").selectOption("yes");
  await page.getByLabel("Tasa total SRL notificada (%)").fill("1.10");
  await page.locator("#l04-employer-rateVerified").selectOption("yes");
  await page.getByRole("button", { name: "Estimar costo empresarial" }).click();
}

async function openLedger(page: Page, title: string) {
  const ledger = page.getByRole("region", { name: title });
  await ledger.getByText(title, { exact: true }).click();
  return ledger;
}

async function addMonth(ledger: Locator, month: string, monthName: RegExp, paid = false) {
  await ledger.getByLabel("Mes a registrar").selectOption(month);
  await ledger.getByRole("button", { name: "Agregar mes" }).click();
  const row = ledger.getByRole("group", { name: monthName });
  await row.getByRole("combobox", { name: /Confirmas mes completo/ }).selectOption("yes");
  await row.getByLabel("Estado del pago de horas extra").selectOption(paid ? "paid" : "none");
  return row;
}

async function fillReceipt(row: Locator) {
  await row.getByLabel("Importe bruto de horas extra pagadas (RD$)").fill("1274.65");
  await row.getByLabel("Última fecha de pago del mes").fill("2026-02-27");
  for (const label of [/corresponde a este mismo empleador/, /todos los pagos/, /pago liquidado por horas/, /base y recargo/]) {
    await row.getByRole("combobox", { name: label }).selectOption("yes");
  }
}

test("P-L05-01..03 validates employer cost, provision, SRL transition and non-profit exclusion", async ({ page }) => {
  await employer(page);
  const panel = page.getByRole("status", { name: "Resultado de costo empresarial" });
  await expect(panel.getByText("RD$ 58,145.00", { exact: true })).toBeVisible();
  await expect(panel.getByText(/Neto mensual estimado RD\$ 45,191\.00/)).toBeVisible();
  await page.getByRole("checkbox", { name: "Mostrar la provisión de regalía por separado" }).check();
  for (const [name, option] of [[/Contrato por tiempo indefinido/, "Sí"], [/Mismo empleador y mismo sueldo/, "Sí"],
    [/comisiones, incentivos/, "No"]] as const) {
    await page.getByRole("group", { name }).getByLabel(option, { exact: true }).check();
  }
  await expect(panel.getByText("RD$ 4,166.66", { exact: true })).toBeVisible();
  await expect(panel.getByText("RD$ 58,145.00", { exact: true })).toBeVisible();

  const month = page.getByLabel("Mes de nómina");
  const submit = page.getByRole("button", { name: "Estimar costo empresarial" });
  await month.fill("2026-05");
  await submit.click();
  await expect(panel.getByText(/Transición normativa de mayo/)).toBeVisible();
  await expect(panel.getByText(/facturación SUIR.*siguen sin verificarse/)).toBeVisible();
  await expect(panel.getByText(/Falta confirmar la prima SRL/)).toBeVisible();
  const rate = page.getByLabel("Tasa total SRL notificada (%)");
  await rate.fill("0.50");
  await submit.click();
  await expect(rate).toBeFocused();
  await expect(rate).toHaveAttribute("aria-invalid", "true");
  await rate.fill("1.10");
  await month.fill("2026-06");
  await page.locator("#l04-employer-rateVerified").selectOption("yes");
  await submit.click();
  await expect(panel.getByText(/Decreto 287-26/)).toBeVisible();
  await expect(panel.getByText(/facturación SUIR.*siguen sin verificarse/)).toBeVisible();
  await expect(panel.getByText("RD$ 58,145.00", { exact: true })).toBeVisible();
  await page.getByLabel("Tipo de empleador").selectOption("non-profit");
  await submit.click();
  await expect(panel.getByText(/queda N\/D para empleadores sin fines de lucro/)).toBeVisible();
  await expect(panel.getByText("RD$ 58,145.00", { exact: true })).toHaveCount(0);
});

test("M2/M3 projection keeps ordinary and regalía results, resets on minimum edit and leaves receipt data out of v1", async ({ page }) => {
  await page.clock.setFixedTime(yearClosed);
  await page.goto(projectionRoute);
  await page.getByLabel("Salario bruto mensual").fill("50000");
  const ordinary = page.getByRole("region", { name: "Neto ordinario anual" });
  await expect(ordinary.getByText("RD$ 542,292.00", { exact: true })).toBeVisible();
  await page.getByLabel(/Incluir la regalía pascual de 2026/).check();
  await page.getByRole("group", { name: /Contrato por tiempo indefinido/ }).getByLabel("Sí", { exact: true }).check();
  await page.getByRole("group", { name: /Mismo empleador y mismo sueldo/ }).getByLabel("Sí", { exact: true }).check();
  await page.getByRole("group", { name: /pagos variables no clasificados/ }).getByLabel("No", { exact: true }).check();
  await expect(ordinary.getByText("RD$ 592,292.00", { exact: true })).toBeVisible();
  const ledger = await openLedger(page, "Meses reales de la proyección");
  await addMonth(ledger, "2026-01", /enero de 2026/);
  const row = await addMonth(ledger, "2026-02", /febrero de 2026/, true);
  await fillReceipt(row);
  await expect(ledger.getByText(/Neto RD\$ 91,465\.45/)).toBeVisible();
  await row.getByLabel("Importe bruto de horas extra pagadas (RD$)").fill("malformed");
  await expect(ledger.getByText(/Total de meses reales N\/D/)).toBeVisible();
  await expect(ordinary.getByText("RD$ 542,292.00", { exact: true })).toBeVisible();
  await expect(ordinary.getByText("RD$ 592,292.00", { exact: true })).toBeVisible();
  await fillReceipt(row);
  await page.getByRole("button", { name: /Opciones avanzadas/ }).click();
  await page.getByRole("checkbox", { name: /Conozco el salario mínimo/ }).check();
  await page.getByLabel("Salario mínimo aplicable", { exact: true }).fill("20000");
  await expect(ledger.getByRole("group", { name: /febrero de 2026/ })).toHaveCount(0);
  await expect(ledger.getByText(/Se borraron los meses reales/)).toBeVisible();
  await fillReceipt(await addMonth(ledger, "2026-02", /febrero de 2026/, true));

  await ordinary.getByRole("button", { name: "Guardar simulación", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Guardar simulación" });
  await expect(dialog.getByText(/Los meses reales verificados no se guardan/)).toBeVisible();
  await dialog.getByLabel("Nombre de la simulación").fill("Proyección de prueba L05");
  await dialog.getByRole("button", { name: "Guardar en este navegador", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  const persisted = await page.evaluate(() => localStorage.getItem("devengo:scenarios:v1"));
  expect(persisted).toContain("Proyección de prueba L05");
  expect(persisted).not.toMatch(/1274|2026-02-27/);
  await page.goto("/mis-simulaciones");
  const open = page.getByRole("button", { name: "Abrir Proyección de prueba L05", exact: true });
  await open.click();
  const restored = await openLedger(page, "Meses reales de la proyección");
  await expect(restored.getByText(/están vacíos al abrir/)).toBeVisible();
  await fillReceipt(await addMonth(restored, "2026-02", /febrero de 2026/, true));
  await expect(restored.getByRole("status", { name: "Resultado de meses reales" })).toContainText(/Neto RD\$ 46,274\.45/);
  await open.click();
  await expect(restored.getByText(/están vacíos al abrir/)).toBeVisible();
  await expect(restored.getByRole("group", { name: /febrero de 2026/ })).toHaveCount(0);
});

test("M3 isolates A and B and clears both on shared date changes", async ({ page }) => {
  await page.clock.setFixedTime(yearClosed);
  await page.goto(offersRoute);
  await page.getByLabel("Fecha de nómina compartida").fill("2026-02-01");
  const wages = page.getByLabel("Sueldo bruto mensual", { exact: true });
  await wages.nth(0).fill("50000");
  await wages.nth(1).fill("50000");
  const a = await openLedger(page, "Meses reales · Oferta A");
  const b = await openLedger(page, "Meses reales · Oferta B");
  const row = await addMonth(a, "2026-02", /febrero de 2026/, true);
  await fillReceipt(row);
  await addMonth(b, "2026-01", /enero de 2026/);
  await expect(a.getByRole("status", { name: "Resultado de meses reales" })).toContainText(/Neto RD\$ 46,274\.45/);
  const bResult = b.getByRole("status", { name: "Resultado de meses reales" });
  await expect(bResult).toContainText(/Neto RD\$ 45,191\.00/);
  await row.getByLabel("Última fecha de pago del mes").fill("2026-03-01");
  await row.getByRole("combobox", { name: /corresponde a este mismo empleador/ }).selectOption("yes");
  await row.getByRole("combobox", { name: /todos los pagos/ }).selectOption("yes");
  await expect(a.getByText(/Total de meses reales N\/D/)).toBeVisible();
  await expect(bResult).toContainText(/Neto RD\$ 45,191\.00/);
  await expect(page.locator("body")).toContainText("RD$ 542,292.00");
  await wages.nth(0).fill("51000");
  await expect(a.getByText(/Se borraron los meses reales/)).toBeVisible();
  await expect(bResult).toContainText(/Neto RD\$ 45,191\.00/);
  await addMonth(a, "2026-01", /enero de 2026/);
  await page.getByLabel("Fecha de nómina compartida").fill("2026-03-01");
  for (const ledger of [a, b]) {
    await expect(ledger.getByText(/Se borraron los meses reales/)).toBeVisible();
    await expect(ledger.getByRole("group", { name: /enero de 2026/ })).toHaveCount(0);
  }
  await page.getByLabel("Horizonte compartido").selectOption("rolling-12-months");
  await expect(a.getByText(/N\/D\. Elige el calendario 2026/)).toBeVisible();
  await page.getByLabel("Horizonte compartido").selectOption("calendar-year");
  await addMonth(a, "2026-01", /enero de 2026/);
  await addMonth(b, "2026-01", /enero de 2026/);
  await page.getByRole("button", { name: "Guardar simulación", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Guardar simulación" });
  await dialog.getByLabel("Nombre de la simulación").fill("Ofertas de prueba L05");
  await dialog.getByRole("button", { name: "Guardar en este navegador", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await page.goto("/mis-simulaciones");
  const open = page.getByRole("button", { name: "Abrir Ofertas de prueba L05", exact: true });
  await open.click();
  const restoredA = await openLedger(page, "Meses reales · Oferta A");
  const restoredB = await openLedger(page, "Meses reales · Oferta B");
  await addMonth(restoredA, "2026-01", /enero de 2026/);
  await addMonth(restoredB, "2026-01", /enero de 2026/);
  await open.click();
  for (const ledger of [restoredA, restoredB]) {
    await expect(ledger.getByText(/están vacíos al abrir/)).toBeVisible();
    await expect(ledger.getByRole("group", { name: /enero de 2026/ })).toHaveCount(0);
  }
});

test("F04 responsive axe, reduced motion and local data on the three L05 consumers", async ({ page }, info) => {
  test.setTimeout(90_000);
  await page.clock.setFixedTime(yearClosed);
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => requests.push(request.url() + (request.postData() ?? "")));
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const [name, route] of [["costo", employerRoute], ["proyeccion", projectionRoute], ["ofertas", offersRoute]] as const) {
    if (route === employerRoute) {
      await employer(page);
    } else {
      await page.goto(route);
      if (route === projectionRoute) await page.getByLabel("Salario bruto mensual").fill("50123.45");
      else await page.getByLabel("Sueldo bruto mensual", { exact: true }).nth(0).fill("50123.45");
      const ledger = await openLedger(page, route === projectionRoute ? "Meses reales de la proyección" : "Meses reales · Oferta A");
      await fillReceipt(await addMonth(ledger, "2026-02", /febrero de 2026/, true));
    }
    for (const theme of ["light", "dark"] as const) {
      const root = page.locator("html");
      if (await root.getAttribute("data-theme") !== theme) {
        await page.getByRole("button", { name: theme === "dark" ? "Cambiar a tema oscuro" : "Cambiar a tema claro" }).click();
      }
      await expect(root).toHaveAttribute("data-theme", theme);
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: width === 375 ? 812 : 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (width === 375 || width === 1440) {
          const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
          expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
          await page.screenshot({ path: info.outputPath(`${name}-${theme}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  expect(errors).toEqual([]);
  expect(requests.filter((request) => /50123\.45|1274\.65|2026-02-27/.test(request))).toEqual([]);
  expect(await page.evaluate(() => JSON.stringify([location.search, { ...localStorage }, { ...sessionStorage }]))).not.toMatch(/50123\.45|1274\.65|2026-02-27/);
});
