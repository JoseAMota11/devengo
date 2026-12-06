import type { Metadata } from "next";
import { SalaryCalculatorPage } from "@/components/calculators/SalaryCalculatorPage";

export const metadata: Metadata = { title: "Salario neto a bruto" };

export default function NetoABrutoPage() {
  return <SalaryCalculatorPage initialMode="net" />;
}
