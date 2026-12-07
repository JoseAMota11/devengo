import Link from "next/link";
import { ArrowRight, FileCheck2, Lock, Scale } from "lucide-react";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { ToolCard } from "@/components/calculators/ToolCard";
import { Badge } from "@/components/ui/Badge";
import { TOOL_CATALOG } from "@/lib/navigation";

const FEATURED_TOOLS = TOOL_CATALOG.slice(0, 3);

const METHODOLOGY_PILLARS = [
  {
    icon: Scale,
    title: "Normativa oficial versionada",
    description:
      "Consulta la fuente oficial y la vigencia de las reglas aplicadas a AFP, SFS e ISR.",
  },
  {
    icon: Lock,
    title: "Privacidad local por defecto",
    description:
      "Tus montos y fechas se procesan en este navegador. El formulario es temporal y puedes conservar una simulación si decides guardarla.",
  },
  {
    icon: FileCheck2,
    title: "Transparencia sobre alcances",
    description:
      "Separamos montos verificados de supuestos y mostramos claramente cuándo un régimen o período no está cubierto.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Compact editorial hero */}
      <section className="mb-8 max-w-2xl space-y-3">
        <Badge variant="brand">República Dominicana · DOP (RD$)</Badge>
        <h1 className="text-[clamp(2rem,4.5vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
          Entiende lo que ganas.
        </h1>
        <p className="text-base text-muted sm:text-lg leading-relaxed">
          Claridad salarial, derechos laborales y simulaciones privadas para
          trabajadores en República Dominicana, sin registros ni fricción.
        </p>
      </section>

      <SalaryCalculator />

      {/* Related tools */}
      <section
        id="herramientas"
        aria-labelledby="herramientas-heading"
        className="mt-16 space-y-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="herramientas-heading"
              className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl"
            >
              Calculadoras de salario
            </h2>
          </div>

          <Link
            href="/calculadoras"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-brand transition-colors hover:bg-brand-soft"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURED_TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Methodology & local privacy summary */}
      <section
        id="metodologia"
        aria-labelledby="metodologia-heading"
        className="mt-16 rounded-2xl border border-line bg-surface p-6 sm:p-8"
      >
        <div className="max-w-2xl space-y-1.5">
          <h2
            id="metodologia-heading"
            className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl"
          >
            Metodología y privacidad local
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            Devengo está diseñado para ofrecer claridad verificable sin
            recolectar información personal ni mostrar cifras sin respaldo.
          </p>
          <Link href="/metodologia" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-soft-ink underline underline-offset-4">
            Consultar la metodología de nómina
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METHODOLOGY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <h3 className="text-base font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
