"use client";

import type { InputHTMLAttributes } from "react";
import { Calendar } from "lucide-react";
import { InlineError } from "@/components/ui/InlineError";
import { cn } from "@/lib/cn";
import { formatCivilDateEsDo } from "@/lib/format/date";

export interface DateInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  id: string;
  label: string;
  value: string;
  onValueChange: (next: string) => void;
  helperText?: string;
  error?: string | null;
}

export function DateInput({
  id,
  label,
  value,
  onValueChange,
  helperText,
  error,
  className,
  ...props
}: DateInputProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const formattedEsDo = formatCivilDateEsDo(value);
  const formattedDateId = formattedEsDo ? `${id}-fecha-civil` : undefined;
  const describedBy =
    [errorId, formattedDateId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
        </label>
        {formattedEsDo ? (
          <time id={formattedDateId} dateTime={value} className="font-mono text-xs text-muted tabular-nums">
            {formattedEsDo}
          </time>
        ) : null}
      </div>

      <div
        className={cn(
          "relative flex min-h-12 items-center rounded-xl border bg-surface px-3.5 transition-colors duration-150 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
          error
            ? "border-[var(--color-error)] focus-within:border-[var(--color-error)] focus-within:ring-[var(--color-error)]/20"
            : "border-control-line hover:border-control-line-hover"
        )}
      >
        <Calendar
          aria-hidden="true"
          className="mr-2.5 h-4 w-4 shrink-0 text-muted"
          strokeWidth={1.8}
        />
        <input
          id={id}
          type="date"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className="min-h-11 w-full min-w-0 bg-transparent py-2.5 font-mono text-sm text-ink tabular-nums focus:outline-none"
          {...props}
        />
      </div>

      <InlineError id={errorId} message={error} />

      {helperText ? (
        <p id={helperId} className="mt-1.5 text-xs text-muted leading-relaxed">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
