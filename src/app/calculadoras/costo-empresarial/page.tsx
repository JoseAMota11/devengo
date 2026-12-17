import type { Metadata } from "next";
import Link from "next/link";
import { EmployerCostCalculator } from "@/components/labor/EmployerCostCalculator";

export const metadata: Metadata = { title: "Costo empresarial" };

export default function EmployerCostPage() {
  return (
    <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/calculadoras" className="inline-flex min-h-11 items-center text-sm font-medium underline">Todas las calculadoras</Link>
      <header className="max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-ink">Costo empresarial</h1>
        <p className="text-muted">Estima el costo mensual de un sueldo fijo y los aportes del empleador en 2026.</p>
      </header>
      <EmployerCostCalculator />
      <Link href="/metodologia#costo-empresarial-metodologia" className="inline-flex min-h-11 items-center text-sm font-medium underline">Metodología y fuentes</Link>
    </div>
  );
}
