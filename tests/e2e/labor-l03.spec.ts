import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const path = "/calculadoras/prestaciones";

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-07T16:00:00Z"));
});

async function eligible(page: Page, end = "2026-08-31") {
  for (const [field, value] of Object.entries({
    regime: "ordinary-private-nonsectorized", contractType: "indefinite", cause: "employer-desahucio",
    continuousSingleEmployer: "yes", completionConfirmed: "yes", writtenCommunication: "yes", authorityReportedWithin48h: "yes",
    art26: "no", workerSuspension: "no", vacation: "no", art232: "no", art392: "no",
    otherProhibitionOrDispute: "no", nonstandardTermsOrAdvances: "no",
  })) await page.locator(`#l03-${field}`).selectOption(value);
  for (const [field, date] of Object.entries({ startDate: "2026-01-01", exerciseDate: end, endDate: end, asOf: "2026-11-01" })) {
    await page.locator(`#l03-${field}`).fill(date);
  }
  await page.locator("#l03-notice").selectOption("omitted");
  await page.locator("#l03-fixed").selectOption("yes");
  await page.locator("#l03-monthly").fill("30000");
  await page.locator("#l03-ranges").selectOption("known");
}

async function evaluate(page: Page) {
  await page.getByRole("button", { name: "Calcular prestaciones" }).click();
}

function results(page: Page) {
  return page.getByRole("region", { name: "Resultado de prestaciones" });
}

async function acquiredRights(page: Page) {
  await page.getByText("Regalía pascual devengada", { exact: true }).click();
  await page.locator("#l03-earnings").selectOption("provided");
  await page.locator("#l03-variable").selectOption("no");
  await page.locator("#l03-commissions").selectOption("no");
  for (const month of ["01", "02", "03", "04", "05", "06", "07", "08"]) {
    await page.locator(`#l03-earnings-2026-${month}-01`).fill("30000");
  }
  await page.getByText("Vacaciones por compensar", { exact: true }).click();
  await page.locator("#l03-accrual-history").selectOption("complete");
  await page.locator("#l03-habitual").fill("30000");
  await page.locator("#l03-vac-variable").selectOption("no");
}

test("I01/T01 catalog route, L02 balances, unknown payments and complete settlement of selected lines", async ({ page }) => {
  await page.goto("/calculadoras");
  await page.getByRole("link", { name: /Prestaciones laborales/ }).click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  await eligible(page);
  await acquiredRights(page);
  await evaluate(page);
  await expect(results(page).getByText("N/D", { exact: true }).first()).toBeVisible();
  const payments = page.getByRole("group", { name: "Pagos recibidos por componente" });
  for (const key of ["notice", "severance", "christmas", "vacationProportional"]) {
    await payments.locator(`#l03-payment-${key}`).selectOption("none-paid");
  }
  await evaluate(page);
  await expect(results(page)).toContainText("Total pendiente de los componentes evaluados");
  await expect(results(page)).toContainText("RD$ 64,062.11");
  await expect(results(page)).toContainText("No quedaron períodos adquiridos con días por compensar");
  await payments.locator("#l03-payment-severance").selectOption("unknown");
  await evaluate(page);
  await expect(results(page)).toContainText("Subtotal pendiente de componentes calculados");
  await expect(results(page)).toContainText("RD$ 47,696.18");
  await expect(results(page)).not.toContainText("RD$ 64,062.11");
});

test("H08/H09 changing history, date or protection invalidates previous credits and announcements", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await evaluate(page);
  const payment = page.locator("#l03-payment-notice");
  await payment.selectOption("partially-paid");
  await page.locator("#l03-credit-notice-0-date").fill("2026-08-31");
  await page.locator("#l03-credit-notice-0-amount").fill("6000");
  await page.locator("#l03-credit-notice-0-verified").check();
  await evaluate(page);
  await expect(results(page)).toContainText("RD$ 11,624.84");
  await payment.selectOption("unknown");
  await expect(results(page)).not.toContainText("11,624.84");
  await payment.selectOption("none-paid");
  await evaluate(page);
  await expect(results(page)).toContainText("RD$ 17,624.84");
  await payment.selectOption("partially-paid");
  await expect(page.locator("#l03-credit-notice-0-amount")).toHaveValue("");
  await page.locator("#l03-art392").selectOption("yes");
  await evaluate(page);
  await expect(results(page)).toContainText("protección vigente");
  await expect(page.getByRole("status")).not.toContainText("11,624.84");
  await page.locator("#l03-art392").selectOption("no");
  await page.locator("#l03-endDate").fill("2026-08-30");
  await page.locator("#l03-endDate").fill("2026-08-31");
  await evaluate(page);
  await expect(payment).toHaveValue("unknown");
  await expect(results(page)).not.toContainText("11,624.84");
});

test("H09/H10 assessment and notice edits clear histories and an earnings interval cannot revive", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await acquiredRights(page);
  await evaluate(page);
  const noticePayment = page.locator("#l03-payment-notice");
  await noticePayment.selectOption("none-paid");
  await page.locator("#l03-asOf").fill("2026-11-02");
  await page.locator("#l03-asOf").fill("2026-11-01");
  await evaluate(page);
  await expect(noticePayment).toHaveValue("unknown");
  await noticePayment.selectOption("none-paid");
  await page.locator("#l03-notice").selectOption("given");
  await page.locator("#l03-notice").selectOption("omitted");
  await evaluate(page);
  await expect(noticePayment).toHaveValue("unknown");

  await page.locator("#l03-endDate").fill("2026-08-14");
  await page.locator("#l03-endDate").fill("2026-08-31");
  await expect(page.locator("#l03-earnings-2026-07-01")).toHaveValue("30,000.00");
  await expect(page.locator("#l03-earnings-2026-08-01")).toHaveValue("");
  await page.locator("#l03-endDate").fill("");
  await page.locator("#l03-endDate").fill("2026-08-31");
  await expect(page.locator("#l03-earnings-2026-07-01")).toHaveValue("");
});

test("H09 acquired vacation payment stays unconfirmed when period A changes to B and back", async ({ page }) => {
  await page.goto(path);
  await eligible(page, "2026-10-31");
  await page.locator("#l03-startDate").fill("2023-02-01");
  await page.getByText("Vacaciones por compensar", { exact: true }).click();
  await page.locator("#l03-accrual-history").selectOption("complete");
  await page.locator("#l03-habitual").fill("30000");
  await page.locator("#l03-vac-variable").selectOption("no");
  await page.getByRole("button", { name: "Añadir período adquirido" }).click();
  const from = page.locator("#l03-accrual-0-from");
  const to = page.locator("#l03-accrual-0-to");
  await from.fill("2024-02-01");
  await to.fill("2025-01-31");
  await page.locator("#l03-accrual-0-usage").selectOption("wholly-unused");
  await evaluate(page);
  const payment = page.locator("#l03-payment-vacationAcquired");
  await payment.selectOption("fully-paid");
  await page.locator("#l03-credit-vacationAcquired-0-date").fill("2026-10-31");
  await page.locator("#l03-credit-vacationAcquired-0-verified").check();
  await evaluate(page);
  await expect(results(page)).toContainText("Pago completo confirmado");
  await from.fill("2025-02-01");
  await to.fill("2026-01-31");
  await from.fill("2024-02-01");
  await to.fill("2025-01-31");
  await evaluate(page);
  await expect(payment).toHaveValue("unknown");
  await expect(results(page)).not.toContainText("Pago completo confirmado");
});

test("E03/M1 actual vacation during the notice period blocks the whole calculation", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await page.locator("#l03-notice").selectOption("given");
  await page.locator("#l03-exerciseDate").fill("2026-08-17");
  await page.locator("#l03-notice-days").fill("14");
  await page.locator("#l03-notice-obligations").selectOption("yes");
  await page.locator("#l03-notice-arrangement").selectOption("no");
  await page.getByRole("button", { name: "Añadir período disfrutado" }).click();
  await page.locator("#l03-range-0-from").fill("2026-08-19");
  await page.locator("#l03-range-0-to").fill("2026-08-20");
  await evaluate(page);
  await expect(results(page)).toContainText("prohibición");
  await expect(results(page)).not.toContainText("16,365.93");
});

test("H10 local-only drafts, incomplete date, reset and reload", async ({ page }) => {
  const external: string[] = [];
  const posts: string[] = [];
  const consoleErrors: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith("http://127.0.0.1:3005/")) external.push(request.url());
    if (request.method() === "POST") posts.push(request.url());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  await page.goto(path);
  await eligible(page);
  await evaluate(page);
  await expect(results(page)).toContainText("RD$ 17,624.84");
  await page.locator("#l03-endDate").fill("");
  await expect(results(page)).not.toContainText("17,624.84");
  await evaluate(page);
  await expect(page.locator("#l03-endDate")).toHaveAttribute("aria-invalid", "true");
  await page.getByRole("button", { name: "Limpiar datos" }).click();
  await expect(page.locator("#l03-monthly")).toBeHidden();
  await page.reload();
  await expect(page.locator("#l03-startDate")).toHaveValue("");
  await eligible(page);
  await page.getByRole("link", { name: "Todas las calculadoras" }).click();
  await page.getByRole("link", { name: /Prestaciones laborales/ }).click();
  await expect(page.locator("#l03-startDate")).toHaveValue("");
  expect(await page.evaluate(() => Object.keys(localStorage).filter(key => key !== "devengo:theme"))).toEqual([]);
  expect(external).toEqual([]);
  expect(posts).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(page.url()).not.toContain("30000");
});

test("T06 keyboard focus, both themes, responsive widths and WCAG 2.2 AA axe", async ({ page }) => {
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await eligible(page);
      const calculate = page.getByRole("button", { name: "Calcular prestaciones" });
      await page.getByText("Regalía pascual devengada", { exact: true }).focus();
      await page.keyboard.press("Tab");
      await expect(calculate).toBeFocused();
      expect(await calculate.evaluate((button) => getComputedStyle(button).outlineStyle)).not.toBe("none");
      await page.keyboard.press("Enter");
      await expect(page.getByRole("status")).toContainText("Resultado actualizado");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(audit.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
      await page.screenshot({ path: `test-results/l03-screenshots/${theme}-${width}.png`, fullPage: true });
    }
  }
});

async function confirmNoPayments(page: Page) {
  for (const key of ["notice", "severance", "christmas", "vacationProportional"]) {
    const control = page.locator(`#l03-payment-${key}`);
    if (await control.isVisible()) await control.selectOption("none-paid");
  }
}

async function expectInlineError(page: Page, selector: string, message: string | RegExp) {
  const control = page.locator(selector);
  await expect(control).toBeVisible();
  await expect(control).toHaveAttribute("aria-invalid", "true");
  await expect(control).toHaveAccessibleDescription(message);
  const descriptors = (await control.getAttribute("aria-describedby"))?.split(/\s+/) ?? [];
  const errorId = descriptors.find(id => id.endsWith("-error"));
  expect(errorId).toBeDefined();
  await expect(page.locator(`[id="${errorId}"]`)).toBeVisible();
  await expect(page.locator(`[id="${errorId}"]`)).toContainText(message);
}

async function fillCredit(page: Page, key: string, index: number, gross: string, date = "2026-08-31") {
  const prefix = `#l03-credit-${key}-${index}`;
  await page.locator(`${prefix}-date`).fill(date);
  await page.locator(`${prefix}-amount`).fill(gross);
  await page.locator(`${prefix}-verified`).check();
}

test("L03-IMPL-M1 conflicting salaries cannot produce a complete result", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await acquiredRights(page);
  const habitual = page.locator("#l03-habitual");
  for (const conflicting of ["50,000", "20000"]) {
    await habitual.fill(conflicting);
    await evaluate(page);
    await confirmNoPayments(page);
    await evaluate(page);
    await expect(results(page)).not.toContainText("Total pendiente de los componentes evaluados");
    await expect(results(page)).toContainText("contradicen el sueldo ordinario fijo");
    await expect(results(page)).toContainText("RD$ 20,000.00");
    await expect(page.getByRole("status")).toHaveText("Hay datos por corregir.");
  }

  await habitual.fill("RD$ 30,000.0");
  await evaluate(page);
  await confirmNoPayments(page);
  await evaluate(page);
  await expect(results(page)).toContainText("Total pendiente de los componentes evaluados");
  await expect(results(page)).toContainText("RD$ 64,062.11");
  await expect(habitual).not.toHaveAttribute("aria-invalid", "true");
});

test("L03-IMPL-M2 unknown ↔ provided earnings with variable pay never asks for hidden inputs", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  const summary = page.getByText("Regalía pascual devengada", { exact: true });
  await summary.click();
  await page.locator("#l03-variable").selectOption("yes");
  await evaluate(page);
  const earnings = page.locator("#l03-earnings");
  const first = page.locator("#l03-earnings-2026-01-01");
  const christmas = results(page).getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Regalía pascual" }) });
  await expect(first).toHaveCount(0);
  await expect(christmas).toContainText("Falta identificar cuáles pagos o comisiones");
  await expect(christmas).not.toContainText("Completa todos los períodos");
  await expect(results(page)).toContainText("contradicen el sueldo ordinario fijo");

  await earnings.selectOption("provided");
  await page.locator("#l03-variable").selectOption("no");
  await page.locator("#l03-commissions").selectOption("no");
  await page.locator("#l03-earnings-fill").fill("30000");
  await page.getByRole("button", { name: "Rellenar meses completos" }).click();
  await evaluate(page);
  await expect(christmas).toContainText("RD$ 20,000.00");
  await earnings.selectOption("unknown");
  await page.locator("#l03-variable").selectOption("yes");
  await evaluate(page);
  await expect(first).toHaveCount(0);
  await expect(christmas).toContainText("Falta identificar cuáles pagos o comisiones");
  await expect(christmas).not.toContainText("20,000.00");
  await earnings.selectOption("provided");
  await expect(first).toHaveValue("");
});

test("L03-IMPL-M3 invalid payment, stale complete result, and eligibility transitions", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await acquiredRights(page);
  await evaluate(page);
  await confirmNoPayments(page);
  const payment = page.locator("#l03-payment-notice");
  await payment.selectOption("partially-paid");
  await fillCredit(page, "notice", 0, "6000");
  await evaluate(page);
  await expect(results(page)).toContainText("RD$ 58,062.11");
  const amount = page.locator("#l03-credit-notice-0-amount");
  const verified = page.locator("#l03-credit-notice-0-verified");
  const live = page.getByRole("status");
  for (const invalid of ["-500", "0", "", "1.2.3"]) {
    await amount.fill(invalid);
    await verified.check();
    await evaluate(page);
    await expect(live).toHaveText("Hay datos por corregir.");
    await expect(results(page)).not.toContainText("58,062.11");
    await expect(results(page)).not.toContainText("Total pendiente de los componentes evaluados");
    await expectInlineError(page, "#l03-credit-notice-0-amount", /[Ii]ngresa|[Uu]sa/);
  }
  await amount.fill("6000");
  await evaluate(page);
  await expectInlineError(page, "#l03-credit-notice-0-verified", /Confirma la atribución/);
  await expect(live).toHaveText("Hay datos por corregir.");
  await verified.check();
  await evaluate(page);
  await expect(amount).not.toHaveAttribute("aria-invalid", "true");
  await expect(verified).not.toHaveAttribute("aria-describedby", /-error/);
  await expect(live).toContainText("Resultado actualizado");
  await expect(results(page)).toContainText("RD$ 58,062.11");

  await amount.fill("-500");
  await page.locator("#l03-art392").selectOption("yes");
  await evaluate(page);
  await expect(payment).toHaveCount(0);
  await expect(live).toContainText("Resultado no disponible.");
  await expect(results(page)).not.toContainText("58,062.11");
  await page.locator("#l03-art392").selectOption("no");
  await evaluate(page);
  await expect(payment).toHaveValue("unknown");
  await expect(amount).toHaveCount(0);
});

test("L03-IMPL-M3 invalid habitual salary opens its section and blocks a stale total", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await acquiredRights(page);
  await evaluate(page);
  await confirmNoPayments(page);
  await evaluate(page);
  await expect(results(page)).toContainText("RD$ 64,062.11");
  const summary = page.getByText("Vacaciones por compensar", { exact: true });
  const salary = page.locator("#l03-habitual");
  await salary.fill("-100");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(salary).toBeHidden();
  await evaluate(page);
  await expectInlineError(page, "#l03-habitual", /Ingresa un monto/);
  await expect(page.getByRole("status")).toHaveText("Hay datos por corregir.");
  await expect(results(page)).not.toContainText("64,062.11");

  await salary.fill("");
  await evaluate(page);
  await expect(salary).not.toHaveAttribute("aria-invalid", "true");
  await expect(results(page)).toContainText("Falta confirmar la remuneración habitual");
});

test("L03-IMPL-M4 late receipt and summed overpayment map to current credit controls", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await evaluate(page);
  for (const key of ["notice", "severance"]) {
    await page.locator(`#l03-payment-${key}`).selectOption("partially-paid");
    await fillCredit(page, key, 0, "500");
  }
  const severance = page.locator("#l03-payment-severance").locator("../..");
  await severance.getByRole("button", { name: "Añadir otro pago" }).click();
  await fillCredit(page, "severance", 1, "16000", "2026-11-15");
  await evaluate(page);
  await expectInlineError(page, "#l03-credit-severance-1-date", /La fecha del pago es posterior al corte\./);
  await expect(page.locator("#l03-credit-notice-0-date")).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#l03-credit-severance-0-date")).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("status")).toHaveText("Hay datos por corregir.");

  await fillCredit(page, "severance", 1, "16000");
  await evaluate(page);
  for (const index of [0, 1]) {
    await expectInlineError(page, `#l03-credit-severance-${index}-amount`, /La suma de los pagos supera/);
    await expect(page.locator(`#l03-credit-severance-${index}-date`)).not.toHaveAttribute("aria-invalid", "true");
  }
  await expect(page.locator("#l03-credit-notice-0-amount")).not.toHaveAttribute("aria-invalid", "true");
  await page.getByRole("button", { name: "Quitar pago 1 de Auxilio de cesantía" }).click();
  await evaluate(page);
  await expect(page.locator("#l03-credit-severance-0-amount")).toHaveValue("16,000.00");
  await expect(page.locator("#l03-credit-severance-0-amount")).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#l03-credit-severance-1-amount")).toHaveCount(0);
  await expect(results(page)).toContainText("RD$ 365.93");
  await expect(page.getByRole("status")).toContainText("Resultado actualizado");
});

test("L03-IMPL-M4 keyboard submission reveals an error in a collapsed vacation period", async ({ page }) => {
  await page.goto(path);
  await eligible(page, "2026-10-31");
  await page.locator("#l03-startDate").fill("2024-02-01");
  const summary = page.getByText("Vacaciones por compensar", { exact: true });
  await summary.click();
  await page.locator("#l03-accrual-history").selectOption("complete");
  await page.locator("#l03-habitual").fill("30000");
  await page.locator("#l03-vac-variable").selectOption("no");
  await page.getByRole("button", { name: "Añadir período adquirido" }).click();
  await page.locator("#l03-accrual-0-from").fill("2025-02-01");
  await page.locator("#l03-accrual-0-to").fill("2026-01-31");
  await page.locator("#l03-accrual-0-usage").selectOption("partially-used");
  const remaining = page.locator("#l03-accrual-0-remaining");
  await remaining.fill("14");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(remaining).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.getByText("Regalía pascual devengada", { exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  const calculate = page.getByRole("button", { name: "Calcular prestaciones" });
  await expect(calculate).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(calculate).toBeFocused();
  await expectInlineError(page, "#l03-accrual-0-remaining", /mayores que cero y menores/);
  await expect(page.getByRole("status")).toHaveText("Hay datos por corregir.");

  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(remaining).toBeHidden();
  await evaluate(page);
  await expectInlineError(page, "#l03-accrual-0-remaining", /mayores que cero y menores/);
  await page.locator("#l03-accrual-0-usage").selectOption("wholly-unused");
  await evaluate(page);
  await expect(remaining).toHaveCount(0);
  await expect(page.locator("#l03-accrual-0-usage")).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("status")).toContainText("Resultado actualizado");
});

test("L03-R1-L1 applicable incomplete commissions retain the indemnity contradiction", async ({ page }) => {
  await page.goto(path);
  await eligible(page);
  await page.getByText("Regalía pascual devengada", { exact: true }).click();
  await page.locator("#l03-earnings").selectOption("provided");
  await page.locator("#l03-variable").selectOption("no");
  await page.locator("#l03-commissions").selectOption("yes");
  await page.locator("#l03-commissions-2026-01-01").fill("500");
  await evaluate(page);
  await expectInlineError(page, "#l03-earnings-2026-01-01", /Ingresa un monto/);
  await expect(results(page)).toContainText("contradicen el sueldo ordinario fijo");
  await expect(results(page)).not.toContainText("Total pendiente de los componentes evaluados");
  await expect(page.getByRole("status")).toHaveText("Hay datos por corregir.");
});
