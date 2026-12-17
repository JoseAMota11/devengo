import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ProfitSharingCalculator } from "@/components/labor/ProfitSharingCalculator";
import { WorkingTimeCalculator } from "@/components/labor/WorkingTimeCalculator";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";

beforeEach(() => vi.setSystemTime(new Date("2027-04-15T16:00:00Z")));
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function set(id: string, value: string) {
  const field = document.getElementById(id);
  if (!field) throw new Error(`Expected control ${id}`);
  fireEvent.change(field, { target: { value } });
  return field;
}

it("A01/A08: maps malformed schedule to a labelled active input and clears the old amount", async () => {
  render(<WorkingTimeCalculator />);
  set("l04-weekStart", "2026-02-07");
  set("l04-salary", "30000");
  set("l04-standardRegime", "yes");
  set("l04-exemptRole", "no");
  set("l04-alternativeSchedule", "no");
  set("l04-enhancedRateOrBanking", "no");
  set("l04-defaultRest", "yes");
  fireEvent.click(screen.getByRole("checkbox", { name: /Confirmo si hubo/ }));
  fireEvent.click(screen.getByRole("button", { name: "Cargar plantilla 8/44" }));
  const monday = set("l04-days.2.worked", "07:00-11:00, 12:00-17:00");
  fireEvent.click(screen.getByRole("checkbox", { name: /Confirmo los tramos/ }));
  fireEvent.click(screen.getByRole("button", { name: "Estimar compensación" }));
  expect(screen.getAllByText(/212\.44/).length).toBeGreaterThan(0);
  set("l04-days.2.worked", "07:00-25:00");
  expect(screen.queryByText("RD$ 212.44")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Estimar compensación" }));
  expect(monday).toHaveAttribute("aria-invalid", "true");
  expect(monday).toHaveAccessibleDescription(/HH:mm-HH:mm/);
  await waitFor(() => expect(monday).toHaveFocus());
  set("l04-days.2.worked", "07:00-11:00, 12:00-17:00");
  fireEvent.click(screen.getByRole("checkbox", { name: /Confirmo los tramos/ }));
  fireEvent.click(screen.getByRole("button", { name: "Estimar compensación" }));
  expect(monday).not.toHaveAttribute("aria-invalid");
  expect(screen.getAllByText(/212\.44/).length).toBeGreaterThan(0);
});

function fillCapFacts() {
  set("l04-contract", "indefinite");
  set("l04-hire", "2024-02-01");
  set("l04-relationship", "ongoing-at-close");
  set("l04-continuous", "yes");
  set("l04-employerKind", "other-private");
  set("l04-covered", "yes");
  set("l04-infotep", "yes");
  set("l04-wages", "30000");
  set("l04-ordinaryFixed", "yes");
}

it("A05/A06: cap-only remains distinct from gross and clears after edited employment facts", () => {
  render(<ProfitSharingCalculator />);
  fillCapFacts();
  fireEvent.click(screen.getByRole("button", { name: "Estimar bonificación" }));
  expect(screen.getByText(/56,651\.28/)).toBeVisible();
  expect(screen.getAllByText("N/D", { exact: true })).toHaveLength(4);
  set("l04-hire", "2025-02-01");
  expect(screen.queryByText(/56,651\.28/)).not.toBeInTheDocument();
  expect(screen.getByLabelText(/Salario ordinario devengado/)).toHaveValue("");
});

it("A06/B24: malformed company aggregate keeps the independently verified cap and suppresses allocation", () => {
  render(<ProfitSharingCalculator />);
  fillCapFacts();
  set("l04-profitMode", "confirmed");
  set("l04-profitAmount", "1000000");
  set("l04-profitRecord", "2027-03-31");
  set("l04-profitFinal", "yes");
  set("l04-aggregateMode", "confirmed");
  set("l04-aggregateRecord", "2027-03-31");
  set("l04-subjectCap", "56651.28");
  set("l04-sumOfCaps", "250000");
  set("l04-count", "3");
  for (const key of ["censusComplete", "sameEmployer", "includedOnce"]) set(`l04-${key}`, "yes");
  const submit = screen.getByRole("button", { name: "Estimar bonificación" });
  fireEvent.click(submit);
  expect(screen.getByText(/22,660\.51/)).toBeVisible();

  const aggregate = set("l04-sumOfCaps", "malformed");
  fireEvent.click(submit);
  expect(aggregate).toHaveAttribute("aria-invalid", "true");
  expect(screen.queryByText(/22,660\.51/)).not.toBeInTheDocument();
  expect(screen.getByText(/56,651\.28/)).toBeVisible();
});

it("A07/M3: confirmation is single-use and imported amount is cleared even after equivalent display formatting", () => {
  render(<SalaryCalculator allowPaidOvertimeTransfer />);
  set("fecha-vigencia", "2026-02-01");
  set("salario-bruto", "50000");
  fireEvent.click(screen.getByRole("button", { name: /Ingresos y descuentos adicionales/ }));
  const disclosure = document.querySelector<HTMLDetailsElement>("#horas-extra-pagadas");
  if (!disclosure) throw new Error("Expected inline receipt disclosure");
  disclosure.open = true;
  set("l04-receipt-evidence", "paid");
  set("l04-receipt-amount", "1274.65");
  set("l04-receipt-date", "2026-02-27");
  for (const fact of ["sameEmployer", "completeMonth", "coveredOvertime", "separateFromSalary"]) set(`l04-receipt-${fact}`, "yes");

  fireEvent.click(screen.getByRole("button", { name: "Revisar pago" }));
  set("salario-bruto", "51000");
  set("salario-bruto", "50000");
  expect(screen.queryByRole("button", { name: "Aplicar horas extra pagadas" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Revisar pago" }));
  fireEvent.click(screen.getByRole("button", { name: "Aplicar horas extra pagadas" }));
  expect(screen.queryByRole("button", { name: "Aplicar horas extra pagadas" })).not.toBeInTheDocument();
  const amount = set("salary-paid-overtime", "1,274.65");
  expect(amount).toHaveValue("1,274.65");
  set("fecha-vigencia", "2026-03-01");
  expect(amount).toHaveValue("");
  expect(screen.getByText(/Se retiró el importe importado/)).toBeVisible();
  expect(JSON.stringify({ ...localStorage })).not.toContain("1274");
});
