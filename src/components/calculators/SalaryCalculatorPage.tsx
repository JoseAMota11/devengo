import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ComponentProps } from "react";
import { SalaryCalculator } from "./SalaryCalculator";

export function SalaryCalculatorPage({
  heading = "mode", ...calculatorProps
}: ComponentProps<typeof SalaryCalculator>) {
  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <Link href="/calculadoras" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" />
        Todas las calculadoras
      </Link>
      <SalaryCalculator {...calculatorProps} heading={heading} />
    </div>
  );
}
