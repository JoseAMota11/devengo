import type { InputHTMLAttributes } from "react";
import type { Tri } from "@/domain/labor/contracts";
import { InlineError } from "@/components/ui/InlineError";

const control = "min-h-11 w-full min-w-0 rounded-xl border border-control-line bg-surface px-3 py-2 text-sm text-ink";

export function L04Field({ name, label, help, error, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name"> & {
  name: string; label: string; help?: string; error?: string;
}) {
  const id = `l04-${name}`;
  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <input {...input} id={id} className={control} aria-invalid={error ? true : undefined}
        aria-describedby={[help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined} />
      {help && <p id={`${id}-help`} className="text-sm text-muted">{help}</p>}
      {error && <InlineError id={`${id}-error`} message={error} />}
    </div>
  );
}

export function L04Select<T extends string>({ name, label, value, onChange, choices, error }: {
  name: string; label: string; value: T; onChange: (value: T) => void;
  choices: ReadonlyArray<readonly [T, string]>; error?: string;
}) {
  const id = `l04-${name}`;
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <select id={id} className={control} value={value} onChange={(event) => {
        const choice = choices.find(([key]) => key === event.target.value);
        if (choice) onChange(choice[0]);
      }} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}>
        {choices.map(([key, title]) => <option key={key} value={key}>{title}</option>)}
      </select>
      {error && <InlineError id={`${id}-error`} message={error} />}
    </div>
  );
}

const triChoices = [["unknown", "Sin confirmar"], ["yes", "Sí"], ["no", "No"]] as const;

export function L04Tri(props: { name: string; label: string; value: Tri; onChange: (value: Tri) => void; error?: string }) {
  return <L04Select {...props} choices={triChoices} />;
}

export function focusL04Field(field?: string) {
  if (field) document.getElementById(`l04-${field}`)?.focus();
}
