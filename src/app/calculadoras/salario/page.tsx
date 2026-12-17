import type { Metadata } from "next";
import { SalaryCalculatorPage } from "@/components/calculators/SalaryCalculatorPage";

export const metadata: Metadata = { title: "Salario bruto a neto" };

export default function SalarioPage() {
  return <SalaryCalculatorPage allowPaidOvertimeTransfer />;
}
