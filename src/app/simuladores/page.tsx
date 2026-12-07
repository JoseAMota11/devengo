import type { Metadata } from "next";
import Link from "next/link";
import { ToolCard } from "@/components/calculators/ToolCard";
import { TOOL_CATALOG } from "@/lib/navigation";

export const metadata: Metadata = { title: "Simuladores" };

export default function SimuladoresPage() {
  const available = TOOL_CATALOG.filter((tool) => tool.category === "simuladores" && tool.status === "available");

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          Simuladores
        </h1>
        <Link href="/mis-simulaciones" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-soft-ink underline underline-offset-2">
          Mis simulaciones
        </Link>
      </div>
      <section aria-labelledby="simuladores-disponibles">
        <h2 id="simuladores-disponibles" className="sr-only">Simuladores disponibles</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
        </div>
      </section>
    </div>
  );
}
