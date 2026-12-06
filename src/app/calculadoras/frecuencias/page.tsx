import type { Metadata } from "next";
import { SalaryCalculatorPage } from "@/components/calculators/SalaryCalculatorPage";

export const metadata: Metadata = { title: "Equivalencias de salario" };

export default function FrecuenciasPage() {
  return (
    <SalaryCalculatorPage
      heading={{
        title: "Equivalencias de salario",
        description: "Consulta el equivalente quincenal o semanal de tu salario mensual estimado.",
      }}
      initialFrequency="biweekly"
    />
  );
}
