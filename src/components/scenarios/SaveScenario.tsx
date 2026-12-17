"use client";

import { Bookmark } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { changeScenarios, scenarioErrors } from "@/lib/storage/scenario-storage";
import type { ScenarioData } from "@/lib/storage/scenario-schema";
import { ScenarioDialog } from "./ScenarioDialog";

export const storedScenarioPrivacy = "Las simulaciones guardadas permanecen en este navegador sin sincronización. Quien use el mismo perfil puede acceder a ellas.";

export function SaveScenario({ data, surface = "hero", notice }: { data: ScenarioData | null; surface?: "hero" | "default"; notice?: string | null }) {
  const [candidate, setCandidate] = useState<ScenarioData | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const saved = data !== null && savedSnapshot === JSON.stringify(data);

  if (!data && !candidate) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
      {data ? (
        <Button ref={trigger} variant={surface === "hero" ? "hero" : "secondary"} size="sm" onClick={() => setCandidate(data)}>
          <Bookmark aria-hidden="true" className="size-4 shrink-0" />
          Guardar simulación
        </Button>
      ) : null}
      <span aria-live="polite" className={cn("text-sm empty:sr-only", surface === "hero" ? "text-hero-muted" : "text-muted")}>
        {saved ? (
          <>
            Simulación guardada.{" "}
            <Link href="/mis-simulaciones" className={cn("inline-block min-h-6 py-0.5 font-medium underline underline-offset-2",
              surface === "hero" ? "text-hero-accent" : "text-brand-soft-ink")}>Mis simulaciones</Link>
          </>
        ) : null}
      </span>
      {candidate ? (
        <ScenarioDialog title="Guardar simulación" description={notice ? `${storedScenarioPrivacy} ${notice}` : storedScenarioPrivacy}
          confirmLabel="Guardar en este navegador" initialName="" onDismiss={() => setCandidate(null)}
          onRestoreFocus={() => trigger.current?.focus()}
          onConfirm={async (name) => {
            const result = await changeScenarios({ kind: "save", name, data: candidate });
            if (result.status !== "ok") return scenarioErrors[result.status];
            setSavedSnapshot(JSON.stringify(candidate));
            return null;
          }} />
      ) : null}
    </div>
  );
}
