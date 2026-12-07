"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AdvancedFieldsProps {
  id?: string;
  title?: string;
  subtitle?: string;
  hasError?: boolean;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function AdvancedFields({
  id = "opciones-avanzadas",
  title = "Opciones avanzadas de nómina",
  subtitle,
  hasError = false,
  children,
  defaultOpen = false,
}: AdvancedFieldsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `${id}-panel`;

  return (
    <div className="rounded-xl border border-line bg-surface-subtle/60">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-surface-subtle rounded-xl cursor-pointer"
      >
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">{title}</p>
          {hasError ? (
            <p className="text-xs font-medium text-[var(--color-error)]">Revisa los campos</p>
          ) : subtitle ? <p className="text-xs text-muted">{subtitle}</p> : null}
        </div>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          className="border-t border-line px-4 py-4 text-sm text-muted"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
