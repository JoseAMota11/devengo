"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden rounded-full border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-warning)] lg:inline-flex">
            Vista previa
          </span>
        </div>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) =>
            item.available && item.href ? (
              <Link
                key={item.id}
                href={item.href}
                aria-current={pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors duration-150",
                  (pathname === item.href || pathname.startsWith(`${item.href}/`))
                    ? "bg-brand-soft text-brand-soft-ink"
                    : "text-ink hover:bg-surface-subtle"
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.id}
                title={`${item.label} — ${item.badge ?? "Próximamente"}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm text-muted select-none"
              >
                <span>{item.label}</span>
                <span className="rounded-md bg-surface-subtle px-1.5 py-0.5 text-[11px] font-medium text-muted">
                  Pronto
                </span>
              </span>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
