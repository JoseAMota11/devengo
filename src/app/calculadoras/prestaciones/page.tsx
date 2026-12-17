import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TerminationCalculator } from "@/components/labor/TerminationCalculator";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = {
  title: "Prestaciones laborales",
  description: "Estima preaviso, cesantía, regalía pascual y vacaciones para un desahucio del empleador en 2026.",
};

export default function TerminationBenefitsPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <Link href="/calculadoras"
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Todas las calculadoras
      </Link>
      <header className="mb-6 max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">Prestaciones laborales</h1>
        <p className="text-base leading-relaxed text-muted">Estima el preaviso, la cesantía y los derechos adquiridos al terminar el empleo.</p>
      </header>
      <Notice tone="info" title="Alcance de la estimación" className="mb-8 max-w-3xl">
        Para desahucio del empleador en 2026, con contrato indefinido del sector privado no sectorizado. Tus datos se usan en este navegador y se borran al salir de la calculadora. Estimación; no es una determinación oficial.
      </Notice>
      <TerminationCalculator />
    </div>
  );
}
