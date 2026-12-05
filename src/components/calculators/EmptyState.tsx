import type { ReactNode } from "react";
import { Calculator } from "lucide-react";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start justify-center rounded-xl border border-dashed border-hero-border bg-hero-surface/45 p-6 text-left">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hero-border bg-hero-surface text-hero-accent">
        <Calculator aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
      </div>
      <h3 className="text-base font-semibold text-hero-ink">{title}</h3>
      <p className="mt-1.5 text-sm text-hero-muted leading-relaxed">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
