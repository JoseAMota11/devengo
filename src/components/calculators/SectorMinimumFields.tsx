"use client";

import { useId } from "react";
import { AdvancedFields } from "./AdvancedFields";
import { MoneyInput } from "./MoneyInput";

export function SectorMinimumFields({
  enabled, onEnabledChange, value, onValueChange, error,
}: {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  value: string;
  onValueChange: (value: string) => void;
  error: string | null;
}) {
  const helpId = useId();
  return (
    <AdvancedFields title="Opciones avanzadas" subtitle="Personaliza tu estimación (opcional).">
      <div className="space-y-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-ink">
          <input type="checkbox" className="size-4 shrink-0 accent-brand" checked={enabled}
            aria-describedby={helpId} onChange={(event) => onEnabledChange(event.target.checked)} />
          Conozco el salario mínimo que aplica a mi empleo.
        </label>
        <div id={helpId} className="space-y-2 text-xs leading-relaxed">
          <p>Si no lo conoces, deja esta opción desactivada. Es opcional para la estimación estándar.</p>
          <p>Al activarla, confirmas que te aplican las condiciones indicadas arriba y que tu sueldo fijo bruto es la base cotizable antes de los topes.</p>
        </div>
        {enabled ? (
          <MoneyInput id="minimo-sectorial" label="Salario mínimo aplicable" value={value}
            onValueChange={onValueChange} error={error} placeholder="Monto mensual en DOP"
            helperText="La estimación admite brutos positivos desde ese mínimo. En neto a bruto, ese monto fija el inicio de la búsqueda." />
        ) : null}
      </div>
    </AdvancedFields>
  );
}
