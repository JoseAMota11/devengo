"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { SalaryProjection } from "@/components/calculators/SalaryProjection";
import { OfferSimulator } from "@/components/simulators/OfferSimulator";
import { RaiseSimulator } from "@/components/simulators/RaiseSimulator";
import { Button } from "@/components/ui/Button";
import { MAX_SCENARIO_NAME, MAX_SCENARIOS, scenarioTitle } from "@/lib/storage/scenario-schema";
import type { SavedScenario, ScenarioData } from "@/lib/storage/scenario-schema";
import { changeScenarios, decodeScenarios, scenarioErrors, scenarioSnapshot, subscribeScenarios } from "@/lib/storage/scenario-storage";
import type { ScenarioAction } from "@/lib/storage/scenario-storage";
import { ScenarioDialog } from "./ScenarioDialog";

type Action =
  | { kind: "rename" | "duplicate" | "delete"; entry: SavedScenario }
  | { kind: "clear"; expected: string };

type DiscardAction = { kind: "open"; id: string } | { kind: "close" };

const serverSnapshot = () => undefined;

function RecoveredCalculation({ data, onDirtyChange }: { data: ScenarioData; onDirtyChange: (dirty: boolean) => void }) {
  switch (data.kind) {
    case "payroll": return <SalaryCalculator initial={data.inputs} onDirtyChange={onDirtyChange} />;
    case "projection": return <SalaryProjection initial={data.inputs} onDirtyChange={onDirtyChange} />;
    case "offers": return <OfferSimulator initial={data.inputs} onDirtyChange={onDirtyChange} />;
    case "raise": return <RaiseSimulator initial={data.inputs} onDirtyChange={onDirtyChange} />;
  }
}

export function SavedScenarios() {
  const snapshot = useSyncExternalStore(subscribeScenarios, scenarioSnapshot, serverSnapshot);
  const stored = useMemo(() => snapshot === undefined ? null : decodeScenarios(snapshot), [snapshot]);
  const entries = stored?.status === "ok" ? stored.entries : [];
  const [editing, setEditing] = useState<Action | null>(null);
  const [opened, setOpened] = useState<{ entry: SavedScenario; revision: number } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [discard, setDiscard] = useState<DiscardAction | null>(null);
  const [message, setMessage] = useState("");
  const revision = useRef(0);
  const openedHeading = useRef<HTMLHeadingElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const actionTrigger = useRef<HTMLButtonElement>(null);
  const openTrigger = useRef<HTMLButtonElement>(null);
  const discardTrigger = useRef<HTMLButtonElement>(null);
  const discardConfirmed = useRef(false);
  const focusOpened = useCallback((element: HTMLHeadingElement | null) => {
    openedHeading.current = element;
    element?.focus();
  }, []);
  const openedId = opened?.entry.id;
  const openedName = entries.find(({ id }) => id === openedId)?.name ?? opened?.entry.name;

  function edit(action: Action, trigger: HTMLButtonElement) {
    actionTrigger.current = trigger;
    setEditing(action);
    setMessage("");
  }

  function focusOpenTrigger() {
    if (openTrigger.current?.isConnected) openTrigger.current.focus();
    else listHeading.current?.focus();
  }

  function openPersisted(id: string, trigger: HTMLButtonElement | null) {
    const current = decodeScenarios(scenarioSnapshot());
    if (current.status !== "ok") return scenarioErrors[current.status];
    const entry = current.entries.find((entry) => entry.id === id);
    if (!entry) return scenarioErrors.missing;

    openTrigger.current = trigger;
    setDirty(false);
    setOpened({ entry, revision: ++revision.current });
    setMessage("");
    return null;
  }

  function requestDiscard(action: DiscardAction, trigger: HTMLButtonElement) {
    discardTrigger.current = trigger;
    discardConfirmed.current = false;
    setDiscard(action);
  }

  async function confirmDiscard(action: DiscardAction) {
    if (action.kind === "open") {
      const error = openPersisted(action.id, discardTrigger.current);
      if (error) return error;
    } else {
      setOpened(null);
      setDirty(false);
    }
    discardConfirmed.current = true;
    return null;
  }

  async function confirm(action: Action, name: string) {
    let mutation: ScenarioAction;
    if (action.kind === "clear") mutation = action;
    else if (action.kind === "delete") mutation = { kind: "delete", id: action.entry.id };
    else mutation = { kind: action.kind, id: action.entry.id, name };
    const result = await changeScenarios(mutation);
    if (result.status !== "ok") return scenarioErrors[result.status];

    if (action.kind === "clear" || (action.kind === "delete" && action.entry.id === openedId)) {
      setOpened(null);
      setDirty(false);
    }
    setMessage({
      clear: "Se limpiaron los datos guardados de simulaciones.",
      delete: "Simulación eliminada.",
      rename: "Nombre actualizado.",
      duplicate: "Simulación duplicada.",
    }[action.kind]);
    return null;
  }

  const canClear = typeof snapshot === "string";
  const discardsOnDelete = dirty && (editing?.kind === "clear" || (editing?.kind === "delete" && editing.entry.id === openedId));
  const discardWarning = discardsOnDelete ? " También se descartarán los cambios temporales de la simulación abierta." : "";
  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6" aria-labelledby="simulaciones-lista">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 ref={listHeading} tabIndex={-1} id="simulaciones-lista" className="text-lg font-semibold text-ink">Simulaciones guardadas</h2>
          {canClear ? (
            <Button size="sm" onClick={(event) => edit({ kind: "clear", expected: snapshot }, event.currentTarget)}>
              Limpiar todo
            </Button>
          ) : null}
        </div>
        {stored === null ? <p className="text-sm text-muted">Cargando simulaciones…</p> : null}
        {stored && stored.status !== "ok" ? <p role="alert" className="text-sm text-[var(--color-error)]">{scenarioErrors[stored.status]}</p> : null}
        {stored?.status === "ok" && !entries.length ? (
          <div className="space-y-2 rounded-xl border border-dashed border-line bg-surface-subtle p-4">
            <p className="font-medium text-ink">Aún no tienes simulaciones guardadas.</p>
            <p className="text-sm text-muted">Calcula un escenario y elige «Guardar simulación» para conservarlo aquí.</p>
            <Link href="/simuladores" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-soft-ink underline underline-offset-2">
              Ver simuladores
            </Link>
          </div>
        ) : null}
        {entries.length ? (
          <>
            <p className="text-sm text-muted">{entries.length} de {MAX_SCENARIOS} espacios usados.</p>
            <ul className="space-y-2">
              {entries.map((entry) => (
                <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3 sm:p-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-ink wrap-anywhere">{entry.name}</h3>
                    <p className="mt-0.5 text-xs text-muted">{scenarioTitle(entry.data)}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Button size="sm" aria-label={`Abrir ${entry.name}`} onClick={(event) => {
                      if (opened && dirty) requestDiscard({ kind: "open", id: entry.id }, event.currentTarget);
                      else {
                        const error = openPersisted(entry.id, event.currentTarget);
                        if (error) setMessage(error);
                      }
                    }}>Abrir</Button>
                    <Button size="sm" variant="ghost" aria-label={`Renombrar ${entry.name}`}
                      onClick={(event) => edit({ kind: "rename", entry }, event.currentTarget)}>Renombrar</Button>
                    <Button size="sm" variant="ghost" aria-label={`Duplicar ${entry.name}`}
                      onClick={(event) => edit({ kind: "duplicate", entry }, event.currentTarget)}>Duplicar</Button>
                    <Button size="sm" variant="ghost" aria-label={`Eliminar ${entry.name}`}
                      onClick={(event) => edit({ kind: "delete", entry }, event.currentTarget)}>Eliminar</Button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p role="status" className={message ? "text-sm text-muted" : "sr-only"}>{message}</p>
      </section>

      {opened ? (
        <section key={opened.revision} className="space-y-4" aria-labelledby="simulacion-abierta">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 ref={focusOpened} id="simulacion-abierta" tabIndex={-1} className="text-xl font-semibold text-ink wrap-anywhere">
                {openedName}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {scenarioTitle(opened.entry.data)} · Copia temporal. Puedes guardar tus cambios como una nueva simulación.
              </p>
            </div>
            <Button size="sm" onClick={(event) => {
              if (dirty) requestDiscard({ kind: "close" }, event.currentTarget);
              else {
                setOpened(null);
                focusOpenTrigger();
              }
            }}>Cerrar simulación</Button>
          </div>
          <RecoveredCalculation data={opened.entry.data} onDirtyChange={setDirty} />
        </section>
      ) : null}

      {editing ? (
        <ScenarioDialog
          title={{ rename: "Renombrar simulación", duplicate: "Duplicar simulación", delete: "Eliminar simulación", clear: "Limpiar todas las simulaciones" }[editing.kind]}
          description={editing.kind === "clear" ? `Se borrarán los datos locales de Mis simulaciones, incluso si están dañados o son de otra versión.${discardWarning}`
            : editing.kind === "delete" ? `Se borrará «${editing.entry.name}» de este navegador.${discardWarning}`
              : editing.kind === "rename" ? "Escribe el nombre que quieres ver en la lista."
                : "Guarda una copia separada con las mismas entradas y supuestos."}
          confirmLabel={{ rename: "Guardar nombre", duplicate: "Guardar copia", delete: "Eliminar", clear: "Confirmar limpieza" }[editing.kind]}
          initialName={editing.kind === "rename" ? editing.entry.name
            : editing.kind === "duplicate" ? `Copia de ${editing.entry.name}`.slice(0, MAX_SCENARIO_NAME) : undefined}
          onDismiss={() => setEditing(null)}
          onRestoreFocus={() => {
            if (actionTrigger.current?.isConnected) actionTrigger.current.focus();
            else listHeading.current?.focus();
          }}
          onConfirm={(name) => confirm(editing, name)} />
      ) : null}

      {discard ? (
        <ScenarioDialog title="¿Descartar cambios temporales?"
          description={discard.kind === "open"
            ? "Al abrir la simulación se cargarán los datos guardados y se descartarán los cambios de la copia temporal."
            : "Al cerrar la simulación se descartarán los cambios de la copia temporal."}
          confirmLabel={discard.kind === "open" ? "Descartar y abrir" : "Descartar y cerrar"}
          onDismiss={() => setDiscard(null)}
          onRestoreFocus={() => {
            if (discardConfirmed.current && discard.kind === "open") openedHeading.current?.focus();
            else if (discardConfirmed.current) focusOpenTrigger();
            else if (discardTrigger.current?.isConnected) discardTrigger.current.focus();
            else listHeading.current?.focus();
          }}
          onConfirm={() => confirmDiscard(discard)} />
      ) : null}
    </div>
  );
}
