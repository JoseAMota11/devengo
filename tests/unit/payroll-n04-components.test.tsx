import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryProjection } from "@/components/calculators/SalaryProjection";

afterEach(cleanup);

function edit(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label, { exact: true }), { target: { value } });
}

it("shows a complete projection, a covered subtotal, and the declared minimum", () => {
  render(<SalaryProjection />);
  expect(screen.getByText("Proyección pendiente")).toBeVisible();
  edit("Salario bruto mensual", "500000");
  expect(screen.getByText("RD$ 4,454,516.12")).toBeVisible();
  edit("Horizonte", "rolling");
  edit("Mes inicial", "2026-12");
  const table = screen.getByRole("region", { name: "Desglose mensual" });
  expect(within(table).getByRole("row", { name: /diciembre de 2026/ })).toHaveTextContent("371,124.72");
  expect(within(table).getAllByRole("cell", { name: "Sin cobertura" })).toHaveLength(11);
  expect(screen.queryByText("Promedio semanal del horizonte")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Opciones avanzadas/ }));
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByText(/Ingresa el salario mínimo aplicable en las opciones/)).toBeVisible();
  edit("Salario mínimo aplicable", "510000");
  expect(screen.getByText(/El bruto es inferior al salario mínimo/)).toBeVisible();
  edit("Salario mínimo aplicable", "23000");
  expect(screen.getByText(/Mínimo sectorial declarado por ti: RD\$ 23,000.00/)).toBeVisible();
});

it("confirms signed union dues only in direct mode and clears the items on reset", () => {
  render(<SalaryCalculator />);
  edit("Fecha de nómina", "2026-02-01");
  edit("Sueldo base mensual", "50000");
  const disclosure = screen.getByRole("button", { name: /Ingresos y descuentos adicionales/ });
  expect(disclosure).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(disclosure);
  edit("Cuota sindical autorizada", "1500");
  expect(screen.getByText(/Confirma la autorización escrita/)).toBeVisible();
  fireEvent.click(screen.getByRole("checkbox", { name: /Autoricé por escrito/ }));
  expect(screen.getByRole("row", { name: "Salario neto RD$ 43,691.00" })).toBeVisible();
  fireEvent.click(screen.getByRole("radio", { name: "Neto a bruto" }));
  expect(screen.queryByLabelText("Cuota sindical autorizada")).not.toBeInTheDocument();
  edit("Objetivo neto mensual", "45191");
  expect(screen.getByRole("region", { name: "Bruto mensual mínimo estimado" })).toHaveTextContent("RD$ 50,000.00");
  fireEvent.click(screen.getByRole("radio", { name: "Bruto a neto" }));
  expect(screen.getByRole("row", { name: "Salario neto RD$ 43,691.00" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: /Restablecer/ }));
  fireEvent.click(screen.getByRole("button", { name: /Ingresos y descuentos adicionales/ }));
  expect(screen.getByLabelText("Cuota sindical autorizada")).toHaveValue("");
});
