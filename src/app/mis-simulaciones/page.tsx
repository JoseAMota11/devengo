import type { Metadata } from "next";
import { SavedScenarios } from "@/components/scenarios/SavedScenarios";

export const metadata: Metadata = {
  title: "Mis simulaciones",
  robots: { index: false, follow: false },
};

export default function MyScenariosPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <header className="mb-6 max-w-2xl space-y-2">
        <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          Mis simulaciones
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Solo se conserva lo que guardas. Las simulaciones permanecen en este navegador sin sincronización.
          Quien use el mismo perfil puede acceder a ellas.
        </p>
      </header>
      <SavedScenarios />
    </div>
  );
}
