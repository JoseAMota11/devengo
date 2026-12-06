import Link from "next/link";
import { SECONDARY_NAV_ITEMS } from "@/lib/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md space-y-2">
            <BrandLogo />
            <p className="text-sm text-muted leading-relaxed">
              Herramienta personal y gratuita de inteligencia salarial para
              República Dominicana. Procesamiento local en tu navegador, sin
              cuentas ni envío de salarios a servidores.
            </p>
          </div>

          <nav
            aria-label="Navegación secundaria"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          >
            <Link
              href="/calculadoras"
              className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-brand"
            >
              Calculadoras
            </Link>
            {SECONDARY_NAV_ITEMS.map((item) =>
              item.available && item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.id}
                  className="inline-flex min-h-11 items-center gap-1.5 text-muted"
                >
                  <span>{item.label}</span>
                  <span className="rounded-md bg-surface-subtle px-1.5 py-0.5 text-[11px]">
                    {item.badge ?? "Próximamente"}
                  </span>
                </span>
              )
            )}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            Devengo ofrece estimaciones informativas. Sus resultados no constituyen una determinación
            oficial ni sustituyen la asesoría legal, laboral o tributaria profesional.
          </p>
          <p className="font-mono">RD · DOP (RD$)</p>
        </div>
      </div>
    </footer>
  );
}
