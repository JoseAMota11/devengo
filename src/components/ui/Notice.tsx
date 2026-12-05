import type { ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export type NoticeTone = "warning" | "info" | "neutral";

export interface NoticeProps {
  tone?: NoticeTone;
  title: string;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<NoticeTone, string> = {
  warning:
    "bg-[var(--color-warning-bg)] border-[var(--color-warning-border)] text-[var(--color-warning)]",
  info: "bg-[var(--color-info-bg)] border-[var(--color-info-border)] text-[var(--color-info)]",
  neutral: "bg-surface-subtle border-line text-ink",
};

export function Notice({
  tone = "warning",
  title,
  children,
  className,
}: NoticeProps) {
  const Icon = tone === "warning" ? AlertTriangle : Info;

  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed",
        toneClasses[tone],
        className
      )}
    >
      <Icon
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 shrink-0"
        strokeWidth={2}
      />
      <div className="min-w-0 space-y-0.5">
        <p className="font-semibold text-current">{title}</p>
        <div className="text-ink/90">{children}</div>
      </div>
    </div>
  );
}
