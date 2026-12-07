import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export interface ResultPanelProps {
  badgeLabel: string;
  title: string;
  primaryValue: string;
  primaryCaption: string;
  action?: ReactNode;
  secondaryMetrics?: readonly { label: string; value: string }[];
  statusAnnouncement?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function ResultPanel({
  badgeLabel,
  title,
  primaryValue,
  primaryCaption,
  action,
  secondaryMetrics,
  statusAnnouncement,
  children,
  footer,
  className,
}: ResultPanelProps) {
  return (
    <section
      aria-label={title}
      data-surface="hero"
      className={cn(
        "flex flex-col justify-between rounded-2xl border border-hero-border bg-hero p-5 text-hero-ink sm:p-6 lg:p-7",
        className
      )}
    >
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {statusAnnouncement ?? ""}
      </p>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-hero-muted">{title}</h2>
          <Badge variant="hero">{badgeLabel}</Badge>
        </div>

        <div className="space-y-1.5">
          <p className="break-words font-mono text-[clamp(2rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-hero-ink tabular-nums">
            {primaryValue}
          </p>
          <p className="text-sm text-hero-muted">{primaryCaption}</p>
          {action}
        </div>

        {secondaryMetrics && secondaryMetrics.length > 0 ? (
          <dl className="grid grid-cols-1 gap-3 border-y border-hero-border py-4 sm:grid-cols-2">
            {secondaryMetrics.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <dt className="text-xs text-hero-muted">{metric.label}</dt>
                <dd className="break-words font-mono text-base font-medium text-hero-ink tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div>{children}</div>
      </div>

      {footer ? <div className="mt-6 pt-2">{footer}</div> : null}
    </section>
  );
}
