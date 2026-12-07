"use client";

import { type FormEvent, useId, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/Button";
import { InlineError } from "@/components/ui/InlineError";
import { MAX_SCENARIO_NAME } from "@/lib/storage/scenario-schema";

export function ScenarioDialog({ title, description, confirmLabel, initialName, onConfirm, onDismiss, onRestoreFocus }: {
  title: string;
  description: string;
  confirmLabel: string;
  initialName?: string;
  onConfirm: (name: string) => Promise<string | null>;
  onDismiss: () => void;
  onRestoreFocus: () => void;
}) {
  const [name, setName] = useState(initialName ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const needsName = initialName !== undefined;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    const failure = await onConfirm(name);
    if (failure === null) onDismiss();
    else {
      setError(failure);
      setPending(false);
    }
  }

  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open && !pending) onDismiss(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/45" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onRestoreFocus();
          }}
          className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-line bg-surface p-5 text-ink shadow-xl sm:p-6">
          <Dialog.Title className="text-lg font-semibold wrap-anywhere">{title}</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted">{description}</Dialog.Description>
          <form className="mt-4 space-y-3" onSubmit={submit} aria-busy={pending || undefined}>
            {needsName ? (
              <div className="space-y-1.5">
                <label htmlFor={id} className="block text-sm font-medium">Nombre de la simulación</label>
                <input id={id} type="text" required maxLength={MAX_SCENARIO_NAME} autoComplete="off" value={name}
                  onChange={(event) => setName(event.target.value)} readOnly={pending}
                  className="min-h-11 w-full rounded-xl border border-control-line bg-surface px-3 text-base" />
              </div>
            ) : null}
            <InlineError message={error} />
            <div className="flex flex-wrap justify-end gap-2">
              <Dialog.Close asChild><Button disabled={pending}>Cancelar</Button></Dialog.Close>
              <Button type="submit" variant="primary" disabled={pending}>{confirmLabel}</Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
