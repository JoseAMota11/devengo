import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { getCurrentRdCivilDate } from "@/lib/format/date";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

function chooseDate(value = "2026-02-01") {
  const field = screen.getByLabelText("Fecha de nómina");
  fireEvent.change(field, { target: { value } });
  return field;
}

function fillGross(value: string) {
  const field = screen.getByLabelText("Sueldo base mensual");
  fireEvent.change(field, { target: { value } });
  return field;
}

describe("SalaryCalculator", () => {
  it("renders the empty state, the current RD date and one scoped live region", () => {
    render(<SalaryCalculator />);

    expect(screen.getByText("Ingresa un monto mensual")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Fecha de nómina")).toHaveValue(getCurrentRdCivilDate());
    expect(screen.getByRole("region", { name: "Neto mensual estimado" })).not.toHaveAttribute("aria-live");
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });

  it("validates separators and formats valid amounts on blur before showing the direct result", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();

    const input = screen.getByLabelText("Sueldo base mensual");
    await user.type(input, "65 00");
    await user.tab();
    expect(screen.getByRole("alert")).toHaveTextContent(/espacios/i);
    expect(input).toHaveValue("65 00");

    await user.clear(input);
    await user.type(input, "65,00");
    await user.tab();
    expect(screen.getByRole("alert")).toHaveTextContent(/ambiguo/i);

    await user.clear(input);
    await user.type(input, "50000");
    await user.tab();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).toHaveValue("50,000.00");
    const result = screen.getByRole("region", { name: "Neto mensual estimado" });
    expect(within(result).getAllByText("RD$ 45,191.00")).toHaveLength(2);
    expect(within(result).getByText("RD$ 4,809.00")).toBeInTheDocument();
    expect(within(result).getByText(/Mínimo sectorial sin verificar/)).toBeInTheDocument();
  });

  it("distinguishes empty from explicit zero and keeps effective rate undefined", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();
    const input = screen.getByLabelText("Sueldo base mensual");
    await user.click(input);
    await user.tab();
    expect(input).toHaveValue("");
    expect(screen.getByText("Ingresa un monto mensual")).toBeInTheDocument();

    await user.type(input, "0");
    await user.tab();
    expect(input).toHaveValue("0.00");
    expect(screen.getByText("El cero es un caso matemático de referencia.")).toBeInTheDocument();
    expect(screen.getByText("No aplica")).toBeInTheDocument();
  });

  it("supports native frequency radio navigation and keeps the monthly result canonical", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();
    fillGross("50000");
    const monthly = screen.getByRole("radio", { name: "Mensual" });
    const biweekly = screen.getByRole("radio", { name: /Quincenal/ });
    const weekly = screen.getByRole("radio", { name: /Semanal/ });

    monthly.focus();
    await user.keyboard("{ArrowRight}");
    expect(biweekly).toBeChecked();
    expect(biweekly).toHaveAccessibleDescription("2 pagos al mes");
    expect(screen.getByText("RD$ 22,595.50")).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(weekly).toBeChecked();
    expect(weekly).toHaveAccessibleDescription("Promedio semanal");
    expect(screen.getByText("RD$ 10,428.69")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: "Salario neto RD$ 45,191.00" })).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole("button", { name: "Restablecer" })).toHaveFocus();
  });

  it("validates the empty civil date and announces reset without moving focus", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();
    const dateInput = chooseDate("");
    expect(screen.getByRole("alert")).toHaveTextContent(/Selecciona una fecha de vigencia válida/i);

    const reset = screen.getByRole("button", { name: "Restablecer" });
    await user.click(reset);
    expect(dateInput).toHaveValue(getCurrentRdCivilDate());
    expect(reset).toHaveFocus();
    expect(screen.getByRole("status")).toHaveTextContent("Formulario restablecido.");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("presents per-component sources and resets the live breakdown", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();
    fillGross("50000");
    const details = screen.getByRole("button", { name: "Base legal y vigencia" });
    await user.click(details);
    expect(details).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("region", { name: "Fuentes de SFS" })).getByText(/Tope mensual RD\$ 232,230.00/)).toBeVisible();
    expect(within(screen.getByRole("region", { name: "Fuentes de AFP" })).getByText(/Administradora de Fondos de Pensiones/)).toBeVisible();
    expect(within(screen.getByRole("region", { name: "Fuentes de SFS" })).getByText(/Seguro Familiar de Salud/)).toBeVisible();
    expect(within(screen.getByRole("region", { name: "Fuentes de ISR" })).getByText(/Impuesto sobre la Renta/)).toBeVisible();
    expect(within(screen.getByRole("region", { name: "Fuentes de ISR" })).getByRole("link", { name: /DDG-AR1-2026/ })).toHaveAttribute("href", expect.stringContaining("dgii.gov.do"));

    await user.click(screen.getByRole("button", { name: "Restablecer" }));
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("handles inverse overage, no-solution and out-of-coverage dates without replacing them", () => {
    render(<SalaryCalculator initialMode="net" />);
    const date = chooseDate();
    const target = screen.getByLabelText("Objetivo neto mensual");
    fireEvent.change(target, { target: { value: "49426.08" } });
    expect(screen.getByText("El neto alcanzado supera el objetivo en RD$ 0.01.")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: "Salario neto RD$ 49,426.09" })).toBeInTheDocument();
    fireEvent.change(target, { target: { value: "74996124.73" } });
    expect(screen.getByText(/supera lo que se puede alcanzar/)).toBeInTheDocument();
    chooseDate("2027-01-01");
    expect(date).toHaveValue("2027-01-01");
    expect(screen.getByText(/disponible para fechas de 2026/)).toBeInTheDocument();
  });

  it("applies a declared minimum only when the advanced control is selected", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator />);
    chooseDate();
    fillGross("21000");
    const advanced = screen.getByRole("button", { name: /Opciones avanzadas/ });
    expect(advanced).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("checkbox", { name: /Conozco el salario mínimo/ })).not.toBeInTheDocument();
    await user.click(advanced);
    const confirm = screen.getByRole("checkbox", { name: "Conozco el salario mínimo que aplica a mi empleo." });
    expect(confirm).not.toBeChecked();
    expect(confirm).toHaveAccessibleDescription(/confirmas que te aplican las condiciones.*base cotizable antes de los topes/);
    expect(screen.queryByLabelText("Salario mínimo aplicable")).not.toBeInTheDocument();
    await user.click(confirm);
    expect(screen.getByText(/Ingresa el salario mínimo aplicable en las opciones avanzadas/)).toBeInTheDocument();
    const minimum = screen.getByLabelText("Salario mínimo aplicable");
    expect(minimum).toHaveAccessibleDescription(/fija el inicio de la búsqueda/);
    fireEvent.change(minimum, { target: { value: "23000" } });
    expect(screen.getByText(/inferior al salario mínimo que indicaste/)).toBeInTheDocument();
    fillGross("24000");
    expect(screen.getByText(/Mínimo sectorial declarado por ti: RD\$ 23,000.00/)).toBeInTheDocument();
    await user.click(confirm);
    expect(screen.getByText(/Mínimo sectorial sin verificar/)).toBeInTheDocument();
  });

  it("changes the mode heading and preserves amounts, date, frequency and declared minimum", async () => {
    const user = userEvent.setup();
    render(<SalaryCalculator heading="mode" />);
    const date = chooseDate("2026-02-06");
    expect(date).toHaveAttribute("type", "date");
    expect(date).toHaveAccessibleDescription(/06 feb de 2026/);
    fillGross("50000");
    await user.click(screen.getByRole("radio", { name: "Quincenal" }));
    await user.click(screen.getByRole("button", { name: /Opciones avanzadas/ }));
    const confirm = screen.getByRole("checkbox", { name: /Conozco el salario mínimo/ });
    await user.click(confirm);
    const minimum = screen.getByLabelText("Salario mínimo aplicable");
    fireEvent.change(minimum, { target: { value: "23000" } });

    expect(screen.getByRole("heading", { level: 1, name: "Salario bruto a neto" })).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Neto a bruto" }));
    expect(screen.getByRole("heading", { level: 1, name: "Salario neto a bruto" })).toBeInTheDocument();
    expect(screen.getByText(/Estima el bruto mensual mínimo/)).toBeInTheDocument();
    expect(date).toHaveValue("2026-02-06");
    expect(screen.getByRole("radio", { name: "Quincenal" })).toBeChecked();
    expect(confirm).toBeChecked();
    expect(minimum).toHaveValue("23000");
    fireEvent.change(screen.getByLabelText("Objetivo neto mensual"), { target: { value: "10000" } });
    expect(screen.getByText("RD$ 23,000.00", { exact: true })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Bruto a neto" }));
    expect(screen.getByRole("heading", { level: 1, name: "Salario bruto a neto" })).toBeInTheDocument();
    expect(screen.getByText(/Estima el neto a partir/)).toBeInTheDocument();
    expect(screen.getByLabelText("Sueldo base mensual")).toHaveValue("50000");
    await user.click(screen.getByRole("radio", { name: "Neto a bruto" }));
    expect(screen.getByLabelText("Objetivo neto mensual")).toHaveValue("10000");
  });
});

describe("ThemeToggle", () => {
  it("switches between light and dark themes with dynamic action label and without aria-pressed", async () => {
    const user = userEvent.setup();
    document.documentElement.setAttribute("data-theme", "light");
    render(<ThemeToggle />);

    const button = screen.getByRole("button", {
      name: /Cambiar a tema oscuro/i,
    });
    expect(button).not.toHaveAttribute("aria-pressed");

    await user.click(button);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    const lightButton = screen.getByRole("button", {
      name: /Cambiar a tema claro/i,
    });
    expect(lightButton).toBeInTheDocument();
    expect(lightButton).not.toHaveAttribute("aria-pressed");
  });
});
