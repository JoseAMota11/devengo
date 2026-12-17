import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

// L02 flows. Expected amounts come from docs/LABOR_L01_FIXTURES.md (independent derivation).

const christmasPath = "/calculadoras/regalia";
const vacationPath = "/calculadoras/vacaciones";
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

function choose(scope: Page | Locator, legend: string | RegExp, option: string) {
  return scope.getByRole("group", { name: legend }).getByLabel(option, { exact: true }).check();
}

function metric(panel: Locator, label: string) {
  return panel.locator("dt", { hasText: label }).locator("xpath=following-sibling::dd");
}

async function christmasBase(page: Page, { exit, cutoff, forecast }: { exit?: string; cutoff?: string; forecast?: boolean }) {
  await choose(page, /contrato es por tiempo indefinido/, "Sí");
  await page.getByLabel("Fecha de ingreso").fill("2024-05-01");
  if (exit) {
    await choose(page, /terminó en 2026/, "Sí");
    await page.getByLabel("Último día trabajado").fill(exit);
  } else {
    await choose(page, /terminó en 2026/, "No, sigo trabajando");
    if (cutoff) await page.getByLabel("Último día con salario real (opcional)").fill(cutoff);
    if (forecast) await page.getByLabel(/Completar el resto del año/).check();
  }
  await choose(page, /incentivos o pagos variables/, "No");
  await choose(page, "¿Recibes comisiones?", "No");
  await page.getByLabel("Salario de un mes completo").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses" }).click();
}

async function vacationBase(page: Page, startDate: string, endDate: string) {
  await page.getByLabel("Régimen laboral").selectOption("ordinary");
  await page.getByLabel("Tipo de contrato").selectOption("indefinite");
  await page.getByLabel("Fecha de ingreso").fill(startDate);
  await choose(page, /Cuándo se evalúan/, "Al terminar el contrato");
  await page.getByLabel("Último día trabajado").fill(endDate);
  await choose(page, "Causa de terminación", "Desahucio del empleador");
  await page.getByLabel("Remuneración mensual habitual").fill("30000");
  await choose(page, /pagos variables/, "No");
}

test("L02-A regalía con corte, pronóstico e historial de pago (REG-15, INT-09, REG-09)", async ({ page }) => {
  await page.goto("/calculadoras");
  await page.getByRole("link", { name: /Regalía pascual/ }).click();
  await expect(page).toHaveURL(new RegExp(christmasPath + "$"));
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  await expect(panel.getByText("Indica el tipo de contrato.", { exact: true })
    .and(panel.locator("p:not([role='status'])"))).toBeVisible();

  await christmasBase(page, { cutoff: "2026-08-31", forecast: true });
  await expect(page.locator("#regalia-forecast-2026-12-01")).toHaveValue("30,000.00");
  await choose(page, "Pagos de regalía de 2026 recibidos", "No sé");
  await expect(panel.getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();
  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");
  await expect(metric(panel, "Saldo pendiente")).toHaveText("N/D");
  await expect(panel.getByText(/el saldo queda N\/D/)).toBeVisible();
  await expect(panel.getByRole("status")).toContainText("20,000.00");

  await choose(page, "Pagos de regalía de 2026 recibidos", "Recibí un pago parcial");
  await page.getByLabel("Importe ya pagado").fill("10000");
  await expect(metric(panel, "Saldo tras el pago parcial")).toHaveText("RD$ 10,000.00");
  await page.getByLabel("Importe ya pagado").fill("20000");
  await expect(panel.getByText(/El pago parcial debe ser menor/)).toBeVisible();
  await choose(page, "Pagos de regalía de 2026 recibidos", "Ya la recibí completa");
  await expect(metric(panel, "Saldo pendiente (ya pagada)")).toHaveText("RD$ 0.00");

  // REG-15B: a mid-month cutoff with forecast is explicitly unsupported.
  await page.getByLabel("Último día con salario real (opcional)").fill("2026-08-14");
  await page.locator("#regalia-actual-2026-08-01").fill("15000");
  await page.locator("#regalia-forecast-2026-08-15").fill("15000");
  await expect(panel.getByText(/El pronóstico solo admite meses completos/)).toBeVisible();
  await expect(panel.getByText("RD$ 20,000.00", { exact: true })).toHaveCount(0);
});

test("L02-A salida con corte civil (REG-10), cero confirmado (REG-19) y tipo de contrato desconocido", async ({ page }) => {
  await page.goto(christmasPath);
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  await christmasBase(page, { exit: "2026-08-14" });
  await page.locator("#regalia-actual-2026-08-01").fill("15000");
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(panel.getByText("RD$ 18,750.00", { exact: true }).first()).toBeVisible();
  await expect(metric(panel, "Saldo pendiente de pago")).toHaveText("RD$ 18,750.00");
  await expect(panel.getByText(/constancia escrita/)).toBeVisible();

  await page.reload();
  await christmasBase(page, { cutoff: "2026-12-31" });
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(panel.getByText("RD$ 30,000.00", { exact: true }).first()).toBeVisible();
  const july = page.locator("#regalia-actual-2026-07-01");
  await july.fill("");
  await expect(panel.getByText(/Completa el salario de un período/)).toBeVisible();
  await july.fill("0");
  await expect(panel.getByText(/Confirma los meses sin salario/)).toBeVisible();
  await page.getByLabel(/Confirmo que no hubo salario en este período/).check();
  await expect(panel.getByText("RD$ 27,500.00", { exact: true }).first()).toBeVisible();

  await choose(page, /contrato es por tiempo indefinido/, "No sé");
  await expect(panel.getByText(/Sin confirmar el tipo de contrato/)).toBeVisible();
  await choose(page, /contrato es por tiempo indefinido/, "No");
  await expect(panel.getByText(/Solo se cubren contratos por tiempo indefinido/)).toBeVisible();
});

test("L02-B vacaciones: período adquirido (VAC-06), bloqueo de 5 años (VAC-09) y borde de fecha (VAC-20)", async ({ page }) => {
  await page.goto("/calculadoras");
  await page.getByRole("link", { name: /Vacaciones/ }).click();
  await expect(page).toHaveURL(new RegExp(vacationPath + "$"));
  const panel = page.getByRole("region", { name: "Vacaciones estimadas" });

  await vacationBase(page, "2025-02-01", "2026-01-31");
  await choose(page, /período anual de vacaciones completo/, "Sí");
  await page.getByLabel(/Año de servicio 1:/).check();
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No he tomado");
  await expect(panel.getByText("RD$ 17,624.84", { exact: true }).first()).toBeVisible();
  await expect(panel.getByText(/Compensación por vacaciones no disfrutadas/)).toBeVisible();
  // L02-REV-B1: the reason is the checkpoint's scope limit, not missing data.
  await expect(panel.getByText(/No calculado: esta versión no estima la proporción de vacaciones posterior al primer año/)).toBeVisible();
  await expect(panel.getByText(/falta la fecha/)).toHaveCount(0);
  await expect(panel.getByText("Subtotal de componentes calculados.")).toBeVisible();

  await page.getByLabel(/Uso del período/).selectOption("partially-used");
  await page.getByLabel("Días restantes verificados").fill("5");
  await expect(panel.getByText("RD$ 6,294.59", { exact: true }).first()).toBeVisible();

  await page.getByLabel("Fecha de ingreso").fill("2020-01-01");
  await page.getByLabel(/Año de servicio 5:/).check();
  await expect(panel.getByText(/exactamente a los 5 años/)).toBeVisible();
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);

  await page.getByLabel(/Año de servicio 5:/).uncheck();
  await page.getByLabel(/Año de servicio 6:/).check();
  await expect(panel.getByText("RD$ 22,660.51", { exact: true }).first()).toBeVisible();

  await page.reload();
  await vacationBase(page, "2026-01-31", "2026-06-29");
  await choose(page, /período anual de vacaciones completo/, "No");
  // Precedence: date-convention-edge outranks an unknown history.
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No sé");
  await expect(panel.getByText(/borde de fin de mes/)).toBeVisible();
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No he tomado");
  await expect(panel.getByText(/borde de fin de mes/)).toBeVisible();
  await page.getByLabel("Último día trabajado").fill("2026-07-01");
  await expect(panel.getByText("RD$ 7,553.50", { exact: true }).first()).toBeVisible();
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No sé");
  await expect(panel.getByText(/Falta el historial de vacaciones/)).toBeVisible();
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No he tomado");
  await choose(page, "Causa de terminación", "Otra causa");
  await expect(panel.getByText(/desahucio del empleador/)).toBeVisible();
});

test("L02-C proyección anual: regalía en línea separada desde el mismo sueldo (INT-01)", async ({ page }) => {
  await page.goto("/simuladores/proyeccion-anual");
  await page.getByLabel("Salario bruto mensual").fill("50000");
  const panel = page.getByRole("region", { name: "Neto ordinario anual" });
  await expect(panel.getByText("RD$ 542,292.00", { exact: true })).toBeVisible();
  await page.getByLabel(/Incluir la regalía pascual de 2026/).check();
  await expect(panel.getByText("Neto anual con regalía")).toHaveCount(0);
  await choose(page, /Contrato por tiempo indefinido/, "Sí");
  await choose(page, /Mismo empleador y mismo sueldo/, "Sí");
  await choose(page, /pagos variables no clasificados/, "No");
  await expect(metric(panel, "Regalía pascual (línea separada)")).toHaveText("RD$ 50,000.00");
  await expect(metric(panel, "Neto anual con regalía")).toHaveText("RD$ 592,292.00");
  await expect(metric(panel, "ISR retenido estimado")).toHaveText("RD$ 22,248.00");
  await choose(page, /Mismo empleador y mismo sueldo/, "No");
  await expect(panel.getByText(/Regalía pascual N\/D\. La integración anual requiere empleo/)).toBeVisible();
  await page.getByLabel("Horizonte").selectOption("rolling");
  await expect(page.getByLabel(/Incluir la regalía pascual/)).toHaveCount(0);
});

test("L02-C comparador: cada oferta deriva su propia regalía (INT-04)", async ({ page }) => {
  await page.goto("/simuladores/ofertas");
  await page.getByLabel("Fecha de nómina compartida").fill("2026-02-01");
  for (const [id, gross, benefit, expenses] of [["A", "50000", "2500", "3500"], ["B", "500000", "1750", "8250"]] as const) {
    const group = page.getByRole("group", { name: `Oferta ${id}` });
    await group.getByLabel("Sueldo bruto mensual").fill(gross);
    await group.locator("summary").press("Enter");
    await group.getByLabel("Beneficios netos en efectivo al mes").fill(benefit);
    await group.getByLabel("Gastos mensuales de la oferta").fill(expenses);
    await choose(group, /Contrato por tiempo indefinido/, "Sí");
    await choose(group, /Mismo empleador y mismo sueldo/, "Sí");
    await choose(group, /pagos variables no clasificados/, "No");
  }
  const annual = page.getByRole("region", { name: "Comparación anual", exact: true });
  const row = (label: string) => annual.getByRole("row").filter({ has: page.getByRole("rowheader", { name: label, exact: true }) }).getByRole("cell");
  await expect(row("Regalía pascual")).toHaveText(["50,000.00", "500,000.00"]);
  await expect(row("Efectivo disponible")).toHaveText(["530,292.00", "4,376,516.12"]);
  await expect(row("Efectivo disponible con regalía")).toHaveText(["580,292.00", "4,876,516.12"]);
  await choose(page.getByRole("group", { name: "Oferta B" }), /Contrato por tiempo indefinido/, "No sé");
  await expect(row("Regalía pascual")).toHaveText(["50,000.00", "N/D"]);
  await expect(page.getByText(/Regalía de la oferta B N\/D: Sin confirmar el tipo de contrato/)).toBeVisible();
  await page.getByLabel("Horizonte compartido").selectOption("rolling-12-months");
  const subtotal = page.getByRole("region", { name: "Subtotal de meses cubiertos", exact: true });
  await expect(subtotal.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Regalía pascual", exact: true }) }).getByRole("cell"))
    .toHaveText(["N/D", "N/D"]);
  await expect(page.getByText(/Regalía de la oferta A N\/D: La regalía solo se integra en el año calendario 2026/)).toBeVisible();
});

test("L02 teclado: grupos de opciones con flechas y acción de relleno con Enter", async ({ page }) => {
  await page.goto(christmasPath);
  const yes = page.getByRole("group", { name: /contrato es por tiempo indefinido/ }).getByLabel("Sí", { exact: true });
  await yes.focus();
  await page.keyboard.press("Space");
  await expect(yes).toBeChecked();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("group", { name: /contrato es por tiempo indefinido/ }).getByLabel("No", { exact: true })).toBeChecked();
  const focusRing = await page.evaluate(() => getComputedStyle(document.activeElement!.closest("label")!).outlineStyle);
  expect(focusRing).not.toBe("none");
  await choose(page, /contrato es por tiempo indefinido/, "Sí");
  await page.getByLabel("Fecha de ingreso").fill("2024-05-01");
  await choose(page, /terminó en 2026/, "No, sigo trabajando");
  await page.getByLabel(/Completar el resto del año/).check();
  await page.getByLabel("Salario de un mes completo").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#regalia-forecast-2026-01-01")).toHaveValue("30,000.00");
});

test("L02 privacidad: sin solicitudes con datos, sin URL ni almacenamiento", async ({ page }) => {
  const requests: { url: string; method: string; payload: string }[] = [];
  page.on("request", (request) => requests.push({ url: request.url(), method: request.method(), payload: request.postData() ?? "" }));
  await page.goto(christmasPath);
  await christmasBase(page, { cutoff: "2026-08-31", forecast: true });
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(page.getByRole("region", { name: "Regalía pascual devengada" }).getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();
  await page.goto(vacationPath);
  await vacationBase(page, "2026-01-01", "2026-07-31");
  await choose(page, /período anual de vacaciones completo/, "No");
  await choose(page, "Vacaciones disfrutadas desde el ingreso", "No he tomado");
  await expect(page.getByRole("region", { name: "Vacaciones estimadas" }).getByText("RD$ 8,812.42", { exact: true }).first()).toBeVisible();
  const privateValues = /30(?:,|%2c)?000|2024(?:-|%2d)05|2026(?:-|%2d)0[78]/i;
  const state = await page.evaluate(() => ({ url: location.href, local: { ...localStorage }, session: { ...sessionStorage }, cookies: document.cookie }));
  expect(state.url).not.toMatch(privateValues);
  expect(state.session).toEqual({});
  expect(Object.keys(state.local).filter((key) => key !== "devengo:theme")).toEqual([]);
  expect(state.cookies).toBe("");
  expect(requests.filter(({ url, method, payload }) => new URL(url).origin !== new URL(page.url()).origin ||
    method !== "GET" || payload !== "" || privateValues.test(url))).toEqual([]);
});

for (const theme of ["light", "dark"] as const) {
  for (const viewport of [{ width: 320, height: 800 }, { width: 375, height: 812 }, { width: 1440, height: 900 }]) {
    test(`L02 auditoría visual y axe ${theme} a ${viewport.width} px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });

      await page.goto(christmasPath);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await christmasBase(page, { cutoff: "2026-08-31", forecast: true });
      await choose(page, "Pagos de regalía de 2026 recibidos", "No sé");
      await expect(page.getByRole("region", { name: "Regalía pascual devengada" }).getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      let audit = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
      await page.screenshot({ path: `test-results/l02-screenshots/regalia-${theme}-${viewport.width}.png`, fullPage: true });

      await page.goto(vacationPath);
      await vacationBase(page, "2025-02-01", "2026-01-31");
      await choose(page, /período anual de vacaciones completo/, "Sí");
      await page.getByLabel(/Año de servicio 1:/).check();
      await choose(page, "Vacaciones disfrutadas desde el ingreso", "Las indico");
      await page.getByRole("button", { name: "Agregar vacaciones disfrutadas" }).click();
      await page.getByLabel("Desde").fill("2025-07-01");
      await page.getByLabel("Hasta").fill("2025-07-05");
      await expect(page.getByRole("region", { name: "Vacaciones estimadas" }).getByText("RD$ 17,624.84", { exact: true }).first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      audit = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious")).toEqual([]);
      await page.screenshot({ path: `test-results/l02-screenshots/vacaciones-${theme}-${viewport.width}.png`, fullPage: true });
      expect(errors).toEqual([]);
    });
  }
}

// ---- L02 remediation regressions (docs/reviews/L02_CODEX_REVIEW.md) ----

async function expectNoSeriousAxe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(violations.filter(({ impact }) => impact === "serious" || impact === "critical").map(({ id }) => id)).toEqual([]);
}

async function christmasStart(page: Page) {
  await page.goto(christmasPath);
  await choose(page, /contrato es por tiempo indefinido/, "Sí");
  await page.getByLabel("Fecha de ingreso").fill("2024-05-01");
  await choose(page, /terminó en 2026/, "No, sigo trabajando");
  await choose(page, /incentivos o pagos variables/, "No");
}

test("L02-REV-H1 comisiones: Sí → No sé → No nunca convierte «No sé» en cero", async ({ page }) => {
  await christmasStart(page);
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  await page.getByLabel("Último día con salario real (opcional)").fill("2026-08-31");
  await choose(page, "¿Recibes comisiones?", "Sí");
  await page.getByLabel(/Confirmo que son comisiones ordinarias/).check();
  await page.getByLabel("Salario de un mes completo").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses" }).click();
  for (let month = 1; month <= 8; month++) {
    await page.locator(`#regalia-actual-2026-0${month}-01-comisiones`).fill("600");
  }
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(panel.getByText("RD$ 20,400.00", { exact: true }).first()).toBeVisible();
  await expect(panel.getByRole("status")).toContainText("20,400.00");

  await choose(page, "¿Recibes comisiones?", "No sé");
  await expect(panel.getByText(/Sin confirmar si recibes comisiones no se puede estimar la regalía/)).toBeVisible();
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
  await expect(panel.getByRole("status")).toContainText("Sin confirmar si recibes comisiones");

  await choose(page, "¿Recibes comisiones?", "No");
  await expect(panel.getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();
  await expect(panel.getByText("RD$ 20,400.00", { exact: true })).toHaveCount(0);
});

test("L02-REV-H2 intervalo: 31 ago → 14 ago → 31 ago no reutiliza importes y conserva los demás meses", async ({ page }) => {
  await christmasStart(page);
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  const cutoff = page.getByLabel("Último día con salario real (opcional)");
  await cutoff.fill("2026-08-31");
  await choose(page, "¿Recibes comisiones?", "No");
  await page.getByLabel("Salario de un mes completo").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses" }).click();
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(panel.getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();

  await cutoff.fill("2026-08-14");
  const august = page.locator("#regalia-actual-2026-08-01");
  await expect(page.getByLabel("Salario ordinario, 01 ago de 2026 – 14 ago de 2026")).toBeVisible();
  await expect(august).toHaveValue("");
  await expect(page.locator("#regalia-actual-2026-07-01")).toHaveValue("30,000.00");
  await expect(panel.getByText(/Completa el salario de un período/)).toBeVisible();
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);

  await august.fill("14000");
  await expect(panel.getByText("RD$ 18,666.67", { exact: true }).first()).toBeVisible();
  await cutoff.fill("2026-08-31");
  await expect(page.getByLabel(/Salario ordinario, agosto de 2026/i)).toHaveValue("");
  await expect(panel.getByText(/Completa el salario de un período/)).toBeVisible();
  await expect(page.locator("#regalia-actual-2026-01-01")).toHaveValue("30,000.00");
});

test("L02-REV-M1 corte: una fecha inválida no es un corte vacío y suprime el pronóstico", async ({ page }) => {
  await christmasStart(page);
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  await page.getByLabel(/Completar el resto del año/).check();
  await choose(page, "¿Recibes comisiones?", "No");
  await page.getByLabel("Salario de un mes completo").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses" }).click();
  await choose(page, "Pagos de regalía de 2026 recibidos", "No he recibido pagos");
  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");

  // Año de cinco cifras escrito en el control nativo (contraejemplo del revisor).
  const cutoff = page.getByLabel("Último día con salario real (opcional)");
  await cutoff.focus();
  await page.keyboard.type("0101");
  await page.keyboard.type("10000");
  await expect(cutoff).toHaveValue("10000-01-01");
  await expect(panel.getByText(/Corrige la fecha de corte o déjala vacía/)).toBeVisible();
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
  await expect(page.locator("#regalia-forecast-2026-12-01")).toHaveCount(0);

  // Al vaciar el campo por completo, vuelve el pronóstico con los importes conservados.
  await cutoff.fill("");
  await cutoff.blur();
  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");

  // Fecha incompleta: el control nativo devuelve "" pero no es un campo vacío.
  await cutoff.fill("2026-08-31");
  await cutoff.focus();
  await page.keyboard.press("Backspace");
  await expect(cutoff).toHaveValue("");
  await expect(panel.getByText(/Corrige la fecha de corte o déjala vacía/)).toBeVisible();
  await expect(page.locator("#regalia-corte-error")).toBeVisible();
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
  await expect(cutoff).toHaveAttribute("aria-invalid", "true");
  await expectNoSeriousAxe(page);
});

async function projectionWithChristmas(page: Page, gross: string) {
  await page.getByLabel("Salario bruto mensual").fill(gross);
  await page.getByLabel(/Incluir la regalía pascual de 2026/).check();
  await choose(page, /Contrato por tiempo indefinido/, "Sí");
  await choose(page, /Mismo empleador y mismo sueldo/, "Sí");
  await choose(page, /pagos variables no clasificados/, "No");
}

test("L02-REV-M4/M5 proyección: advertencia D-01 y anuncio de regalía y N/D", async ({ page }) => {
  await page.goto("/simuladores/proyeccion-anual");
  const panel = page.getByRole("region", { name: "Neto ordinario anual" });
  await projectionWithChristmas(page, "200000");
  await expect(metric(panel, "Regalía pascual (línea separada)")).toHaveText("RD$ 200,000.00");
  await expect(panel.getByText(/Advertencia sobre la regalía: .*art\. 219 del Código de Trabajo/)).toBeVisible();
  const status = panel.getByRole("status");
  await expect(status).toContainText("Regalía pascual: RD$ 200,000.00. Neto anual con regalía:");
  await expectNoSeriousAxe(page);
  await choose(page, /pagos variables no clasificados/, "No sé");
  await expect(status).toContainText("Regalía pascual N/D.");
  await expect(status).not.toContainText("Neto anual con regalía");
  await expect(panel.getByText(/Advertencia sobre la regalía/)).toHaveCount(0);
  await choose(page, /pagos variables no clasificados/, "No");
  await expect(status).toContainText("Regalía pascual: RD$ 200,000.00.");
});

test("L02-REV-M4/M5 comparador: advertencia con los importes y anuncio por oferta", async ({ page }) => {
  await page.goto("/simuladores/ofertas");
  await page.getByLabel("Fecha de nómina compartida").fill("2026-02-01");
  for (const [id, gross] of [["A", "200000"], ["B", "50000"]] as const) {
    await page.getByRole("group", { name: `Oferta ${id}` }).getByLabel("Sueldo bruto mensual").fill(gross);
  }
  const groupA = page.getByRole("group", { name: "Oferta A" });
  await groupA.locator("summary").press("Enter");
  await choose(groupA, /Contrato por tiempo indefinido/, "Sí");
  await choose(groupA, /Mismo empleador y mismo sueldo/, "Sí");
  await choose(groupA, /pagos variables no clasificados/, "No");
  const annual = page.getByRole("region", { name: "Comparación anual", exact: true });
  await expect(page.getByText(/Advertencia sobre la regalía \(oferta A\): .*art\. 219/)).toBeVisible();
  const status = page.locator("p[role=status].sr-only");
  await expect(status).toContainText("Regalía de la oferta A, RD$ 200,000.00; efectivo anual con regalía,");
  await expect(status).not.toContainText("oferta B");
  await choose(groupA, /pagos variables no clasificados/, "No sé");
  await expect(status).toContainText("Regalía de la oferta A N/D.");
  await expect(page.getByText(/Advertencia sobre la regalía/)).toHaveCount(0);
  await expectNoSeriousAxe(page);
  await expect(annual.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Regalía pascual", exact: true }) }).getByRole("cell"))
    .toHaveText(["N/D", "N/D"]);
});

test("L02-REV-M3 guardar y reabrir: la regalía no se conserva y se avisa en ambos momentos", async ({ page }) => {
  await page.goto("/simuladores/proyeccion-anual");
  await projectionWithChristmas(page, "50000");
  await page.getByRole("button", { name: "Guardar simulación", exact: true }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Guardar simulación" });
  await expect(dialog.getByText(/La regalía pascual y sus respuestas de elegibilidad no se guardan/)).toBeVisible();
  await dialog.getByLabel("Nombre de la simulación").fill("Proyección con regalía");
  await dialog.getByRole("button", { name: "Guardar en este navegador" }).press("Enter");
  await expect(dialog).toHaveCount(0);
  const stored = await page.evaluate(() => localStorage.getItem("devengo:scenarios:v1"));
  const inputs = JSON.parse(stored!).scenarios[0].data.inputs;
  expect(inputs).toEqual({ grossMonthly: "50000.00", horizon: { type: "calendar-year", year: 2026 }, minimum: null });

  await page.goto("/mis-simulaciones");
  await page.getByRole("button", { name: "Abrir Proyección con regalía", exact: true }).press("Enter");
  const reopened = page.getByRole("region", { name: "Proyección con regalía", exact: true });
  await expect(reopened.getByText(/no conserva la regalía pascual ni sus respuestas de elegibilidad/)).toBeVisible();
  await expect(reopened.getByLabel(/Incluir la regalía pascual de 2026/)).not.toBeChecked();
  await expect(reopened.getByText("Neto anual con regalía")).toHaveCount(0);
});

test("L02-R2-H2 clearing the cutoff discards wages and confirmed zero", async ({ page }) => {
  await page.goto(christmasPath);
  await christmasBase(page, { cutoff: "2026-08-31" });
  await choose(page, /Pagos de regalía/, "No he recibido pagos");
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  const cutoff = page.getByLabel("Último día con salario real (opcional)");
  const august = page.locator("#regalia-actual-2026-08-01");
  const zero = page.locator("#regalia-actual-2026-08-01-cero");

  await august.fill("0");
  await zero.check();
  await expect(metric(panel, "Saldo pendiente de pago")).toHaveText("RD$ 17,500.00");
  await cutoff.fill("");
  await cutoff.blur();
  await expect(august).toHaveCount(0);
  await cutoff.fill("2026-08-31");
  await expect(august).toHaveValue("");
  await expect(page.locator("#regalia-actual-2026-07-01")).toHaveValue("");
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
  await august.fill("0");
  await expect(zero).not.toBeChecked();
});

test("L02-R2-H2 turning off a forecast-only schedule discards its rows", async ({ page }) => {
  await page.goto(christmasPath);
  await christmasBase(page, { forecast: true });
  await choose(page, /Pagos de regalía/, "No he recibido pagos");
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  const forecast = page.getByLabel(/Completar el resto del año/);
  const december = page.locator("#regalia-forecast-2026-12-01");

  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");
  await forecast.uncheck();
  await expect(december).toHaveCount(0);
  await forecast.check();
  await expect(december).toHaveValue("");
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
});

test("L02-R2-M1 an incomplete cutoff suppresses the forecast before blur", async ({ page }) => {
  await page.goto(christmasPath);
  await christmasBase(page, { forecast: true });
  await choose(page, /Pagos de regalía/, "No he recibido pagos");
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  const cutoff = page.getByLabel("Último día con salario real (opcional)");

  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");
  await expect(panel.getByRole("status")).toContainText("Regalía anual: RD$ 30,000.00.");
  await cutoff.focus();
  await page.keyboard.type("01");
  expect(await cutoff.evaluate((input: HTMLInputElement) => input.validity.badInput)).toBe(true);
  await expect(cutoff).toBeFocused();
  await expect(cutoff).toHaveAttribute("aria-invalid", "true");
  await expect(panel.getByRole("status")).not.toContainText("RD$");
  await expect(panel.getByText(/RD\$ \d/)).toHaveCount(0);
  await expect(page.locator("#regalia-forecast-2026-12-01")).toHaveCount(0);
  await cutoff.blur();
  await expect(cutoff).toHaveAttribute("aria-invalid", "true");

  await cutoff.fill("");
  await expect(cutoff).not.toHaveAttribute("aria-invalid", "true");
  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");
});

test("L02-R2-M5 standalone announces annual and payable changes at constant accrual", async ({ page }) => {
  await page.goto(christmasPath);
  await christmasBase(page, { cutoff: "2026-08-31", forecast: true });
  await choose(page, /Pagos de regalía/, "No he recibido pagos");
  const panel = page.getByRole("region", { name: "Regalía pascual devengada" });
  const status = panel.getByRole("status");
  const forecast = page.getByLabel(/Completar el resto del año/);

  await expect(status).toContainText("Regalía devengada: RD$ 20,000.00");
  await choose(page, /Pagos de regalía/, "No sé");
  await expect(metric(panel, "Saldo pendiente")).toHaveText("N/D");
  await expect(status).toHaveText("Saldo pendiente: N/D.");
  await choose(page, /Pagos de regalía/, "No he recibido pagos");
  await expect(status).toHaveText("Saldo pendiente: RD$ 20,000.00.");

  await forecast.uncheck();
  await expect(metric(panel, "Regalía anual (año incompleto)")).toHaveText("N/D");
  await expect(status).toHaveText("Regalía anual: N/D.");
  await forecast.check();
  await page.getByRole("button", { name: "Rellenar meses" }).click();
  await expect(metric(panel, "Regalía anual con pronóstico")).toHaveText("RD$ 30,000.00");
  await expect(status).toHaveText("Regalía anual: RD$ 30,000.00.");
  await expect(panel.getByText("RD$ 20,000.00", { exact: true }).first()).toBeVisible();
});
