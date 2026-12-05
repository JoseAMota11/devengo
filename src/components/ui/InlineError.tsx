import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export interface InlineErrorProps {
  id?: string;
  message?: string | null;
  className?: string;
}

export function InlineError({ id, message, className }: InlineErrorProps) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "mt-1.5 flex items-start gap-1.5 text-sm text-[var(--color-error)] leading-snug",
        className
      )}
    >
      <AlertCircle
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 shrink-0"
        strokeWidth={2}
      />
      <span>{message}</span>
    </p>
  );
}
