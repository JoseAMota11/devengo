import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ToolCard } from "@/components/calculators/ToolCard";
import { Notice } from "@/components/ui/Notice";
import { TOOL_CATALOG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Calculadoras",
  description:
    "Calculadoras de salario mensual y equivalencias para República Dominicana.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CalculadorasPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 -ml-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          <span>Volver al inicio</span>
        </Link>
      </div>

      <section className="mb-6 max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          Calculadoras y herramientas
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Estima tu salario de 2026 en República Dominicana y consulta las reglas de cada deducción.
        </p>
      </section>

      <Notice
        tone="info"
        title="Herramientas en preparación"
        className="mb-8"
      >
        Los comparadores y las herramientas de derechos laborales estarán disponibles más adelante.
      </Notice>

      <section aria-label="Listado de herramientas">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_CATALOG.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
