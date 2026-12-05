"use client";

import type { FocusEvent, InputHTMLAttributes } from "react";
import { InlineError } from "@/components/ui/InlineError";
import { cn } from "@/lib/cn";
import { formatMoneyInputOnBlur } from "@/lib/format/money";

export interface MoneyInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  id: string;
  label: string;
  value: string;
  onValueChange: (next: string) => void;
  helperText?: string;
  error?: string | null;
  prefix?: string;
}

export function MoneyInput({
  id,
  label,
  value,
  onValueChange,
  helperText,
  error,
  prefix = "RD$",
  className,
  placeholder = "Ej. 65,000.00",
  onBlur,
  ...props
}: MoneyInputProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorId, helperId].filter(Boolean).join(" ") || undefined;

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const formatted = formatMoneyInputOnBlur(value);
    if (formatted !== value) {
      onValueChange(formatted);
    }
    onBlur?.(event);
  }

  return (
    <div className={cn("w-full", className)}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-ink"
      >
        {label}
      </label>

      <div
        className={cn(
          "flex min-h-12 items-center rounded-xl border bg-surface px-3.5 transition-colors duration-150 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
          error
            ? "border-[var(--color-error)] focus-within:border-[var(--color-error)] focus-within:ring-[var(--color-error)]/20"
            : "border-control-line hover:border-control-line-hover"
        )}
      >
        <span
          aria-hidden="true"
          className="mr-2 select-none font-mono text-sm font-medium text-muted"
        >
          {prefix}
        </span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onBlur={handleBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className="min-h-11 w-full min-w-0 bg-transparent py-2.5 font-mono text-base font-medium text-ink tabular-nums placeholder:font-sans placeholder:font-normal placeholder:text-muted focus:outline-none"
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
