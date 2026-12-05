import Link from "next/link";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  className?: string;
  asLink?: boolean;
}

export function BrandLogo({ className, asLink = true }: BrandLogoProps) {
  const mark = (
    <span
      className={cn(
        "inline-flex items-baseline text-[21px] font-semibold tracking-[-0.04em] text-ink select-none",
        className
      )}
    >
      <span>devengo</span>
      <span
        aria-hidden="true"
        className="ml-[1px] inline-block h-[6px] w-[6px] rounded-full bg-brand"
      />
    </span>
  );

  if (!asLink) return mark;

  return (
    <Link
      href="/"
      aria-label="Devengo — Inicio"
      className="inline-flex min-h-11 items-center rounded-lg px-1 -ml-1 transition-opacity duration-150 hover:opacity-85"
    >
      {mark}
    </Link>
  );
}
