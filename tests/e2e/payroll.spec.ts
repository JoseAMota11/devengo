import { expect, test } from "@playwright/test";

test("direct payroll switches cap periods and rejects 2027 without substituting a date", async ({ page }) => {
  await page.goto("/calculadoras/salario");
  const date = page.getByLabel("Fecha de nómina");
  await date.fill("2026-01-31");
  await page.getByLabel("Sueldo base mensual").fill("500000");
  await expect(page.getByRole("row", { name: "AFP RD$ 12,441.34" })).toBeVisible();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 372,144.20" })).toBeVisible();

  await date.fill("2026-02-01");
  await expect(page.getByRole("row", { name: "AFP RD$ 13,330.00" })).toBeVisible();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 371,124.72" })).toBeVisible();

  await date.fill("2027-01-01");
  await expect(page.getByText(/disponible para fechas de 2026/)).toBeVisible();
  await expect(date).toHaveValue("2027-01-01");
  await expect(page.getByRole("table")).toHaveCount(0);

  await date.fill("2026-02-01");
  await expect(page.getByRole("row", { name: "Salario neto RD$ 371,124.72" })).toBeVisible();
});

test("inverse preserves the target and mode-specific amounts", async ({ page }) => {
  await page.goto("/calculadoras/neto-a-bruto");
  await page.getByLabel("Fecha de nómina").fill("2026-02-01");
  await expect(page.getByRole("radio", { name: "Neto a bruto" })).toBeChecked();
  await page.getByLabel("Objetivo neto mensual").fill("49426.08");
  await expect(page.getByText("RD$ 55,295.38", { exact: true })).toBeVisible();
  await expect(page.getByText("RD$ 49,426.08", { exact: true })).toBeVisible();
  await expect(page.getByText("El neto alcanzado supera el objetivo en RD$ 0.01.")).toBeVisible();
  await page.getByRole("radio", { name: "Bruto a neto" }).press("Space");
  await expect(page.getByLabel("Sueldo base mensual")).toHaveValue("");
  await page.getByRole("radio", { name: "Neto a bruto" }).press("Space");
  await expect(page.getByLabel("Objetivo neto mensual")).toHaveValue("49,426.08");
});

test("frequency equivalents use monthly amounts and payroll data stays local", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(`${request.url()}\n${request.postData() ?? ""}`));
  await page.goto("/calculadoras");
  await page.getByRole("link", { name: /Equivalencias de salario/ }).click();
  await expect(page).toHaveURL(/\/calculadoras\/frecuencias$/);
  await expect(page.getByRole("radio", { name: "Quincenal" })).toBeChecked();
  await page.getByLabel("Fecha de nómina").fill("2026-11-23");
  const amount = page.getByLabel("Sueldo base mensual");
  await amount.fill("50000");
  await expect(page.getByText("RD$ 22,595.50", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Semanal" }).press("Space");
  await expect(page.getByText("RD$ 10,428.69", { exact: true })).toBeVisible();
  await expect(page.getByText("Importe mensual × 12 ÷ 52. La retención del desglose corresponde al mes completo.")).toBeVisible();
  await expect(page.getByRole("row", { name: "Salario neto RD$ 45,191.00" })).toBeVisible();

  await amount.fill("87456.32");
  await expect(page.getByRole("status")).toHaveText(/Neto mensual estimado:/);
  const storage = await page.evaluate(() => ({
    search: location.search,
    hash: location.hash,
    local: { ...localStorage },
    session: { ...sessionStorage },
  }));
  const payrollValues = /87456|87(?:,|%2c)456|2026(?:-|%2d)11(?:-|%2d)23/i;
  expect(JSON.stringify(storage)).not.toMatch(payrollValues);
  expect(requests.filter((request) => payrollValues.test(request))).toEqual([]);
  await page.reload();
  await expect(page.getByLabel("Sueldo base mensual")).toHaveValue("");
});

test("the direct route updates its heading without navigating or clearing calculation inputs", async ({ page }) => {
  await page.goto("/calculadoras/salario");
  await expect(page.getByRole("heading", { level: 1, name: "Salario bruto a neto" })).toBeVisible();
  const date = page.getByLabel("Fecha de nómina");
  await date.fill("2026-02-06");
  await expect(date).toHaveAccessibleDescription(/06 feb de 2026/);
  await page.getByLabel("Sueldo base mensual").fill("50000");
  await page.getByRole("radio", { name: "Quincenal" }).press("Space");
  const advanced = page.getByRole("button", { name: /Opciones avanzadas/ });
  await expect(advanced).toHaveAttribute("aria-expanded", "false");
  await advanced.click();
  const confirmation = page.getByRole("checkbox", { name: /Conozco el salario mínimo/ });
  await expect(confirmation).not.toBeChecked();
  await confirmation.check();
  const minimum = page.getByLabel("Salario mínimo aplicable");
  await minimum.fill("23000");

  await page.getByRole("radio", { name: "Neto a bruto" }).press("Space");
  await expect(page.getByRole("heading", { level: 1, name: "Salario neto a bruto" })).toBeVisible();
  await expect(page.getByText(/Estima el bruto mensual mínimo/)).toBeVisible();
  await expect(page).toHaveURL(/\/calculadoras\/salario$/);
  await expect(date).toHaveValue("2026-02-06");
  await expect(page.getByRole("radio", { name: "Quincenal" })).toBeChecked();
  await expect(confirmation).toBeChecked();
  await expect(minimum).toHaveValue("23,000.00");
  await page.getByLabel("Objetivo neto mensual").fill("10000");
  await expect(page.getByText("RD$ 23,000.00", { exact: true })).toBeVisible();

  await page.getByRole("radio", { name: "Bruto a neto" }).press("Space");
  await expect(page.getByRole("heading", { level: 1, name: "Salario bruto a neto" })).toBeVisible();
  await expect(page.getByText(/Estima el neto a partir/)).toBeVisible();
  await expect(page.getByLabel("Sueldo base mensual")).toHaveValue("50,000.00");
  await page.getByRole("radio", { name: "Neto a bruto" }).press("Space");
  await expect(page.getByLabel("Objetivo neto mensual")).toHaveValue("10,000.00");
});
