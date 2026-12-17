"use client";

import { cn } from "@/lib/cn";

export interface ChoiceGroupProps<T extends string> {
  name: string;
  legend: string;
  value: T | "";
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  helperText?: string;
  className?: string;
}

// Native radio group: keyboard arrows, labels and the fieldset legend come from the platform.
export function ChoiceGroup<T extends string>({ name, legend, value, options, onChange, helperText, className }: ChoiceGroupProps<T>) {
  const helpId = helperText ? `${name}-ayuda` : undefined;
  return (
    <fieldset className={cn("min-w-0 space-y-2", className)} aria-describedby={helpId}>
      <legend className="mb-1 text-sm font-medium text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          return (
            <label key={option.value} htmlFor={id}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm text-ink transition-colors duration-150",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-focus-ring)]",
                value === option.value ? "border-brand bg-brand-soft text-brand-soft-ink" : "border-control-line bg-surface hover:border-control-line-hover",
              )}>
              <input id={id} type="radio" name={name} value={option.value} checked={value === option.value}
                onChange={() => onChange(option.value)} className="size-4 accent-[var(--color-primary)]" />
              {option.label}
            </label>
          );
        })}
      </div>
      {helperText ? <p id={helpId} className="text-xs leading-relaxed text-muted">{helperText}</p> : null}
    </fieldset>
  );
}

export const triOptions = [
  { value: "yes", label: "Sí" },
  { value: "no", label: "No" },
  { value: "unknown", label: "No sé" },
] as const;
