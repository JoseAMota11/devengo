import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SalaryPreviewCalculator } from "@/components/calculators/SalaryPreviewCalculator";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { getCurrentRdCivilDate } from "@/lib/format/date";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

describe("SalaryPreviewCalculator", () => {
  it("renders preview warning, RD civil date default, empty state, and scoped live region", () => {
    render(<SalaryPreviewCalculator />);

    expect(
      screen.getAllByText(/Vista previa de diseño; cálculo no disponible/i)
        .length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Sin monto ingresado")).toBeInTheDocument();
    expect(
      screen.queryByRole("table", { name: /Estructura visual del desglose/i })
    ).not.toBeInTheDocument();

    const dateInput = screen.getByLabelText("Fecha de vigencia");
    expect(dateInput).toHaveValue(getCurrentRdCivilDate());

    const resultSection = screen.getByRole("region", {
      name: "Resumen de salario neto",
    });
    expect(resultSection).not.toHaveAttribute("aria-live");
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });

  it("validates monetary input including internal spaces, formats valid values on blur, and keeps primary value as RD$ —", async () => {
    const user = userEvent.setup();
    render(<SalaryPreviewCalculator />);

    const input = screen.getByLabelText("Salario bruto mensual");
    await user.type(input, "65 00");
    await user.tab();

    expect(screen.getByRole("alert")).toHaveTextContent(/espacios/i);
    expect(input).toHaveValue("65 00");

    await user.clear(input);
    await user.type(input, "65,00");
    await user.tab();

    expect(screen.getByRole("alert")).toHaveTextContent(/ambiguo/i);
    expect(input).toHaveValue("65,00");

    await user.clear(input);
    await user.type(input, "85000.5");
    await user.tab();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).toHaveValue("85,000.50");
    expect(screen.getByText("RD$ 85,000.50")).toBeInTheDocument();
    expect(screen.getByText("RD$ —")).toBeInTheDocument();
  });

  it("preserves empty vs explicit zero on blur", async () => {
    const user = userEvent.setup();
    render(<SalaryPreviewCalculator />);

    const input = screen.getByLabelText("Salario bruto mensual");
    await user.click(input);
    await user.tab();
    expect(input).toHaveValue("");
    expect(screen.getByText("Sin monto ingresado")).toBeInTheDocument();

    await user.type(input, "0");
    await user.tab();
    expect(input).toHaveValue("0.00");
    expect(screen.getByText("RD$ 0.00")).toBeInTheDocument();
  });

  it("supports native radio keyboard navigation and Tab behavior in FrequencySelector", async () => {
    const user = userEvent.setup();
    render(<SalaryPreviewCalculator />);

    const monthlyRadio = screen.getByRole("radio", { name: /Mensual/i });
    const biweeklyRadio = screen.getByRole("radio", { name: /Quincenal/i });
    const weeklyRadio = screen.getByRole("radio", { name: /Semanal prom\./i });
    const dateInput = screen.getByLabelText("Fecha de vigencia");

    expect(monthlyRadio).toBeChecked();

    monthlyRadio.focus();
    await user.keyboard("{ArrowRight}");
    expect(biweeklyRadio).toBeChecked();

    await user.keyboard("{ArrowRight}");
    expect(weeklyRadio).toBeChecked();

    await user.keyboard("{ArrowLeft}");
    expect(biweeklyRadio).toBeChecked();

    // Tab leaves the radio group directly to the next form control (date input)
    await user.tab();
    expect(dateInput).toHaveFocus();
  });

  it("validates empty civil dates and resets back to current RD civil date", async () => {
    const user = userEvent.setup();
    render(<SalaryPreviewCalculator />);

    const dateInput = screen.getByLabelText("Fecha de vigencia");
    fireEvent.change(dateInput, { target: { value: "" } });

    expect(screen.getByRole("alert")).toHaveTextContent(
      /Selecciona una fecha de vigencia válida/i
    );
    expect(screen.getByText("Fecha no válida")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Restablecer/i }));
    expect(dateInput).toHaveValue(getCurrentRdCivilDate());
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("toggles breakdown structure with unavailable amounts, no fiscal percentages, and resets cleanly", async () => {
    const user = userEvent.setup();
    render(<SalaryPreviewCalculator />);

    await user.click(
      screen.getByRole("button", {
        name: /Ver estructura visual \(sin cálculo\)/i,
      })
    );

    const table = screen.getByRole("table", {
      name: /Estructura visual del desglose/i,
    });
    expect(table).toBeInTheDocument();
    expect(table.textContent).not.toContain("%");
    expect(screen.getAllByText("RD$ —").length).toBeGreaterThanOrEqual(5);

    await user.click(screen.getByRole("button", { name: /Restablecer/i }));
    expect(
      screen.queryByRole("table", { name: /Estructura visual del desglose/i })
    ).not.toBeInTheDocument();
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
