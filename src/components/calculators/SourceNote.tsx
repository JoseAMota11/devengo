"use client";

import { useState } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SourceNoteProps {
  title?: string;
  summary: string;
  details: readonly string[];
}

export function SourceNote({
  title = "Base legal y vigencia (pendiente de Etapa 02)",
  summary,
  details,
}: SourceNoteProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-hero-control-line bg-hero-surface/50">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm text-hero-ink transition-colors hover:bg-hero-surface rounded-xl cursor-pointer"
      >
        <span className="flex items-center gap-2 font-medium">
          <BookOpen
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-hero-accent"
            strokeWidth={1.8}
          />
          <span>{title}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-hero-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open ? (
        <div className="space-y-2 border-t border-hero-border px-4 py-3.5 text-xs text-hero-muted leading-relaxed">
          <p>{summary}</p>
          <ul className="list-disc space-y-1 pl-4">
            {details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
