import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RaiseSimulator } from "@/components/simulators/RaiseSimulator";

export const metadata: Metadata = {
  title: "Aumento y poder adquisitivo",
  description: "Compara tu sueldo actual con un aumento u objetivo neto y estima el efecto de la inflación en RD.",
};

export default function RaisesPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <Link href="/simuladores"
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Todos los simuladores
      </Link>
      <div className="mb-8 max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          Aumento y poder adquisitivo
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Estima cuánto cambia tu sueldo neto con un aumento o qué bruto necesitarías para alcanzar un objetivo mensual.
        </p>
      </div>
      <RaiseSimulator />
    </div>
  );
}
