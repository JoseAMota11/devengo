"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from "@/lib/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Abrir menú de navegación"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-control-line bg-surface text-ink transition-colors duration-150 hover:border-control-line-hover hover:bg-surface-subtle lg:hidden cursor-pointer"
        >
          <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.9} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity duration-200" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[320px] flex-col border-l border-line bg-surface p-5 shadow-xl focus:outline-none"
        >
          <Dialog.Title className="sr-only">Menú de navegación</Dialog.Title>
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div onClick={() => setOpen(false)}>
              <BrandLogo />
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Cerrar menú de navegación"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-control-line bg-surface text-ink hover:border-control-line-hover hover:bg-surface-subtle cursor-pointer"
              >
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.9} />
              </button>
            </Dialog.Close>
          </div>

          <nav
            aria-label="Navegación móvil"
            className="mt-5 flex flex-1 flex-col gap-6 overflow-y-auto"
          >
            <div className="space-y-1.5">
              <p className="px-2 text-xs font-medium uppercase tracking-wider text-muted">
                Secciones
              </p>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                aria-current={pathname === "/" ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname === "/"
                    ? "bg-brand-soft text-brand-soft-ink"
                    : "text-ink hover:bg-surface-subtle"
                )}
              >
                <span>Inicio</span>
                <Badge variant="brand">Vista previa</Badge>
              </Link>

              {PRIMARY_NAV_ITEMS.map((item) =>
                item.available && item.href ? (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined}
                    className={cn(
                      "flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      (pathname === item.href || pathname.startsWith(`${item.href}/`))
                        ? "bg-brand-soft text-brand-soft-ink"
                        : "text-ink hover:bg-surface-subtle"
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <div
                    key={item.id}
                    className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted"
                  >
                    <span>{item.label}</span>
                    <Badge variant="neutral">{item.badge ?? "No disponible"}</Badge>
                  </div>
                )
              )}
            </div>

            <div className="space-y-1.5 border-t border-line pt-4">
              <p className="px-2 text-xs font-medium uppercase tracking-wider text-muted">
                Recursos
              </p>
              {SECONDARY_NAV_ITEMS.map((item) =>
                item.available && item.href ? (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
                  >
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <div
                    key={item.id}
                    className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm text-muted"
                  >
                    <span>{item.label}</span>
                    <Badge variant="neutral">{item.badge ?? "Próximamente"}</Badge>
                  </div>
                )
              )}
            </div>
          </nav>

          <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
            Vista previa · Sin registro · Privacidad local
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
