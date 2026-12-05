"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { CalculatorLayout } from "@/components/calculators/CalculatorLayout";
import { MoneyInput } from "@/components/calculators/MoneyInput";
import { DateInput } from "@/components/calculators/DateInput";
import { FrequencySelector } from "@/components/calculators/FrequencySelector";
import { AdvancedFields } from "@/components/calculators/AdvancedFields";
import { ResultPanel } from "@/components/calculators/ResultPanel";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { EmptyState } from "@/components/calculators/EmptyState";
import { SourceNote } from "@/components/calculators/SourceNote";
import { Notice } from "@/components/ui/Notice";
import { Button } from "@/components/ui/Button";
import { formatDopPreview, parseMoneyInput } from "@/lib/format/money";
import {
  getCurrentRdCivilDate,
  validateCivilDate,
} from "@/lib/format/date";
import type {
  FrequencyOption,
  PreviewBreakdownItem,
} from "@/types/preview";

const FREQUENCY_LABELS: Record<FrequencyOption, string> = {
  monthly: "Mensual (12 pagos ordinarios/año)",
  biweekly: "Quincenal (2 pagos/mes)",
  weekly: "Semanal promedio (anual ordinario / 52)",
};

const PREVIEW_BREAKDOWN_ITEMS: readonly PreviewBreakdownItem[] = [
  {
    id: "net",
    label: "Salario neto",
    displayValue: "RD$ —",
    note: "Importe no disponible en vista previa de diseño",
    colorToken: "var(--color-hero-chart-net)",
  },
  {
    id: "afp",
    label: "AFP (empleado)",
    displayValue: "RD$ —",
    note: "Reglas y topes TSS por verificar en Etapa 02",
    colorToken: "var(--color-hero-chart-afp)",
  },
  {
    id: "sfs",
    label: "SFS (empleado)",
    displayValue: "RD$ —",
    note: "Reglas y topes TSS por verificar en Etapa 02",
    colorToken: "var(--color-hero-chart-sfs)",
  },
  {
    id: "isr",
    label: "ISR (retención)",
    displayValue: "RD$ —",
    note: "Escala progresiva DGII por verificar en Etapa 02",
    colorToken: "var(--color-hero-chart-isr)",
  },
];

function subscribeNoop(): () => void {
  return () => {};
}

function getClientRdCivilDateSnapshot(): string {
  return getCurrentRdCivilDate();
}

function getServerRdCivilDateSnapshot(): string {
  return "";
}

export function SalaryPreviewCalculator() {
  const defaultCivilDate = useSyncExternalStore(
    subscribeNoop,
    getClientRdCivilDateSnapshot,
    getServerRdCivilDateSnapshot
  );

  const [rawSalary, setRawSalary] = useState("");
  const [frequency, setFrequency] = useState<FrequencyOption>("monthly");
  const [customDate, setCustomDate] = useState<string | null>(null);
  const [showIllustrative, setShowIllustrative] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");

  const hasMountedRef = useRef(false);
  const effectiveDate = customDate ?? defaultCivilDate;

  const parsed = parseMoneyInput(rawSalary);
  const validNumericValue =
    parsed.status === "valid" ? parsed.numericValue : null;
  const errorMessage = parsed.status === "invalid" ? parsed.reason : null;

  const dateValidation =
    customDate === null && effectiveDate === ""
      ? null
      : validateCivilDate(effectiveDate);
  const dateErrorMessage =
    dateValidation && dateValidation.status !== "valid"
      ? dateValidation.reason
      : null;

  const enteredGrossDisplay =
    parsed.status === "valid"
      ? formatDopPreview(parsed.numericValue)
      : "Sin monto ingresado";

  const localizedDateDisplay =
    dateValidation?.status === "valid"
      ? dateValidation.formattedEsDo
      : "Fecha no válida";

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (validNumericValue !== null) {
        setStatusAnnouncement(
          `Bruto de referencia: ${formatDopPreview(validNumericValue)}. Frecuencia: ${FREQUENCY_LABELS[frequency]}. Cálculo fiscal no disponible en esta vista previa.`
        );
      } else if (showIllustrative) {
        setStatusAnnouncement(
          "Estructura visual del desglose visible con importes no disponibles."
        );
      } else {
        setStatusAnnouncement(
          "Vista previa sin cálculo activo ni monto ingresado."
        );
      }
    }, 450);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [validNumericValue, frequency, showIllustrative]);

  function handleReset() {
    setRawSalary("");
    setFrequency("monthly");
    setCustomDate(null);
    setShowIllustrative(false);
    setStatusAnnouncement("Formulario restablecido.");
  }

  const primaryValue = "RD$ —";

  const primaryCaption = showIllustrative
    ? "Vista previa de diseño (estructura visual sin cálculo fiscal). Las deducciones reales de AFP, SFS e ISR se habilitan en la Etapa 02."
    : parsed.status === "valid"
      ? `Cálculo no disponible en esta vista previa · Bruto ingresado: ${enteredGrossDisplay} · ${FREQUENCY_LABELS[frequency]}.`
      : "Vista previa sin cálculo activo. Ingresa un salario bruto o activa la estructura visual para revisar el diseño.";

  const secondaryMetrics = [
    {
      label: "Bruto ingresado (referencia)",
      value: enteredGrossDisplay,
    },
    {
      label: "Vigencia seleccionada",
      value:
        customDate === null && effectiveDate === ""
          ? "Cargando fecha RD…"
          : localizedDateDisplay,
    },
  ] as const;

  const isPristine =
    rawSalary === "" &&
    frequency === "monthly" &&
    (customDate === null || customDate === defaultCivilDate) &&
    !showIllustrative;

  const formNode = (
    <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-[-0.015em] text-ink">
          Parámetros de salario
        </h2>
        <p className="text-sm text-muted">
          Prototipo interactivo de captura. Los datos permanecen solo en tu
          navegador.
        </p>
      </div>

      <MoneyInput
        id="salario-bruto"
        label="Salario bruto mensual"
        value={rawSalary}
        onValueChange={setRawSalary}
        error={errorMessage}
        helperText="Usa comas para miles y punto para centavos. El campo vacío no se interpreta como cero."
      />

      <FrequencySelector value={frequency} onChange={setFrequency} />

      <DateInput
        id="fecha-vigencia"
        label="Fecha de vigencia"
        value={effectiveDate}
        onValueChange={setCustomDate}
        error={dateErrorMessage}
        helperText="Usa la fecha civil de República Dominicana (America/Santo_Domingo). En la Etapa 02 seleccionará automáticamente las reglas vigentes."
      />

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <Button
          variant="primary"
          onClick={() => setShowIllustrative((prev) => !prev)}
          aria-pressed={showIllustrative}
        >
          {showIllustrative ? (
            <>
              <EyeOff aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              <span>Ocultar estructura visual</span>
            </>
          ) : (
            <>
              <Eye aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              <span>Ver estructura visual (sin cálculo)</span>
            </>
          )}
        </Button>

        <Button
          variant="secondary"
          onClick={handleReset}
          disabled={isPristine}
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          <span>Restablecer</span>
        </Button>
      </div>

      <AdvancedFields>
        <p className="leading-relaxed">
          Aquí se habilitarán en la Etapa 02 los ingresos adicionales
          (comisiones, incentivos, horas extra verificadas) y descuentos
          voluntarios con su clasificación normativa correspondiente.
        </p>
      </AdvancedFields>
    </div>
  );

  const resultNode = (
    <ResultPanel
      badgeLabel={
        showIllustrative
          ? "Estructura visual · Sin cálculo"
          : "Vista previa · Sin cálculo"
      }
      title="Resumen de salario neto"
      primaryValue={primaryValue}
      primaryCaption={primaryCaption}
      secondaryMetrics={secondaryMetrics}
      statusAnnouncement={statusAnnouncement}
      footer={
        <SourceNote
          summary="Esta pantalla corresponde a la Etapa 01 (base técnica y dirección visual). Todavía no hay fuentes ni reglas fiscales verificadas ni resultados estimados."
          details={[
            "DGII: escala salarial ISR y reglas de retención por verificar en Etapa 02.",
            "TSS / CNSS: tasas y topes cotizables de AFP y SFS por fecha civil por verificar en Etapa 02.",
            "Ningún monto ingresado se transmite a servidores ni se guarda automáticamente.",
          ]}
        />
      }
    >
      {showIllustrative ? (
        <div className="space-y-3">
          <p className="rounded-lg border border-hero-border bg-hero-surface/70 px-3 py-2 text-xs text-hero-muted leading-relaxed">
            <strong className="font-medium text-hero-ink">
              Estructura visual (sin cálculo):
            </strong>{" "}
            Los importes permanecen no disponibles (RD$ —) y no se muestran
            porcentajes ni tasas legales hasta implementar el motor verificado
            en la Etapa 02.
          </p>
          <BreakdownBar
            items={PREVIEW_BREAKDOWN_ITEMS}
            caption="Estructura visual del desglose salarial (AFP, SFS, ISR y neto) con importes no disponibles y sin cálculo fiscal real."
          />
        </div>
      ) : (
        <EmptyState
          title="Vista previa de diseño; cálculo no disponible"
          description="El motor fiscal dominicano (AFP, SFS e ISR) se implementará y auditará con fuentes oficiales en la Etapa 02. Puedes activar la estructura visual para revisar el diseño del desglose."
          action={
            <Button
              variant="hero"
              size="sm"
              onClick={() => setShowIllustrative(true)}
            >
              <Eye aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              <span>Mostrar estructura visual</span>
            </Button>
          }
        />
      )}
    </ResultPanel>
  );

  return (
    <div className="space-y-5">
      <Notice
        tone="warning"
        title="Vista previa de diseño; cálculo no disponible"
      >
        Estás revisando el sistema visual y la navegación de la Etapa 01. Esta
        interfaz no realiza cálculos fiscales reales de AFP, SFS ni ISR.
      </Notice>

      <CalculatorLayout form={formNode} result={resultNode} />
    </div>
  );
}
