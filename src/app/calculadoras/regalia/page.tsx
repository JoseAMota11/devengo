import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChristmasCalculator } from "@/components/labor/ChristmasCalculator";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Regalía pascual" };

export default function ChristmasSalaryPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <Link href="/calculadoras"
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Todas las calculadoras
      </Link>
      <div className="mb-6 max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">Regalía pascual</h1>
        <p className="text-base leading-relaxed text-muted">Estima la regalía pascual (salario de Navidad) de 2026 a partir de tus salarios ordinarios devengados.</p>
      </div>
      <Notice tone="info" title="Alcance de la estimación" className="mb-8 max-w-3xl">
        Cubre 2026 y el régimen ordinario del Código de Trabajo. Los casos no verificados se indican como no disponibles. No es una determinación oficial.
      </Notice>
      <ChristmasCalculator />
    </div>
  );
}
