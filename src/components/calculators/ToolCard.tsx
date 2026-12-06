import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { ToolCatalogItem } from "@/types/preview";
import { Badge } from "@/components/ui/Badge";

export interface ToolCardProps {
  tool: ToolCatalogItem;
}

export function ToolCard({ tool }: ToolCardProps) {
  const isAvailable = tool.status !== "upcoming" && Boolean(tool.href);

  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <Badge variant={isAvailable ? "brand" : "neutral"}>
          {tool.stageLabel}
        </Badge>
        {isAvailable ? (
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-brand transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        ) : (
          <Clock
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-muted"
            strokeWidth={1.8}
          />
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold text-ink">{tool.title}</h3>
      <p className="mt-1.5 flex-1 text-sm text-muted leading-relaxed">
        {tool.description}
      </p>

      <div className="mt-4 pt-2 text-xs font-medium">
        {isAvailable ? (
          <span className="text-brand">{tool.status === "preview" ? "Abrir vista previa de diseño" : "Abrir calculadora"}</span>
        ) : (
          <span className="text-muted">No disponible aún</span>
        )}
      </div>
    </>
  );

  if (isAvailable && tool.href) {
    return (
      <Link
        href={tool.href}
        className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-brand/60 hover:bg-surface-subtle/40"
      >
        {inner}
      </Link>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface-subtle p-5">
      {inner}
    </article>
  );
}
