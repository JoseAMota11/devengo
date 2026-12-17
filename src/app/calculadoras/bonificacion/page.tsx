import type { Metadata } from "next";
import Link from "next/link";
import { ProfitSharingCalculator } from "@/components/labor/ProfitSharingCalculator";

export const metadata: Metadata = { title: "Bonificación por beneficios" };

export default function ProfitSharingPage() {
  return (
    <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/calculadoras" className="inline-flex min-h-11 items-center text-sm font-medium underline">Todas las calculadoras</Link>
      <header className="max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold tracking-tight text-ink">Bonificación por beneficios</h1>
        <p className="text-muted">Calcula tu tope legal y estima la participación bruta del ejercicio 2026 si cuentas con los datos de la empresa.</p>
      </header>
      <ProfitSharingCalculator />
      <Link href="/metodologia#bonificacion-metodologia" className="inline-flex min-h-11 items-center text-sm font-medium underline">Metodología y fuentes</Link>
    </div>
  );
}
