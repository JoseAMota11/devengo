"use client";

import { useId } from "react";
import type { FrequencyOption } from "@/types/preview";
import { cn } from "@/lib/cn";

const FREQUENCY_OPTIONS: readonly {
  value: FrequencyOption;
  label: string;
  shortNote: string;
}[] = [
  { value: "monthly", label: "Mensual", shortNote: "Mes completo" },
  { value: "biweekly", label: "Quincenal", shortNote: "2 pagos al mes" },
  { value: "weekly", label: "Semanal", shortNote: "Promedio semanal" },
];

export interface FrequencySelectorProps {
  value: FrequencyOption;
  onChange: (next: FrequencyOption) => void;
  label?: string;
}

export function FrequencySelector({
  value,
  onChange,
  label = "Equivalencia de montos",
}: FrequencySelectorProps) {
  const groupName = useId();

  return (
    <fieldset className="w-full">
      <legend className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </legend>
      <div className="grid grid-cols-1 gap-1.5 rounded-xl border border-control-line bg-surface-subtle p-1 min-[360px]:grid-cols-3">
        {FREQUENCY_OPTIONS.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "relative flex min-h-11 flex-col items-center justify-center rounded-lg px-2 py-1.5 text-center transition-all duration-150 cursor-pointer",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-focus-ring)]",
                checked
                  ? "bg-brand-soft text-brand-soft-ink shadow-xs ring-1 ring-brand/60"
                  : "text-muted hover:bg-surface/60 hover:text-ink"
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={option.value}
                aria-label={option.label}
                aria-describedby={`${groupName}-${option.value}`}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  "text-xs sm:text-sm leading-tight",
                  checked ? "font-semibold" : "font-medium"
                )}
              >
                {option.label}
              </span>
              <span
                id={`${groupName}-${option.value}`}
                className={cn(
                  "hidden text-[11px] sm:inline",
                  checked ? "text-brand-soft-ink" : "text-muted"
                )}
              >
                {option.shortNote}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
