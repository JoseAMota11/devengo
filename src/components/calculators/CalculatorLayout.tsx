import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CalculatorLayoutProps {
  form: ReactNode;
  result: ReactNode;
  className?: string;
}

export function CalculatorLayout({
  form,
  result,
  className,
}: CalculatorLayoutProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:items-start lg:gap-8",
        className
      )}
    >
      <div className="min-w-0">{form}</div>
      <div className="min-w-0">{result}</div>
    </div>
  );
}
