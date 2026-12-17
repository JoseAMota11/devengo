"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { RotateCcw } from "lucide-react";
import { AdditionalPayrollFields, emptyAdditionalDraft, readAdditionalDraft } from "./AdditionalPayrollFields";
import { PaidOvertimeTransfer } from "./PaidOvertimeTransfer";
import { SectorMinimumFields } from "./SectorMinimumFields";
import { buildSalaryContext, canonicalSalaryAmount } from "./salary-form";
import { CalculatorLayout } from "./CalculatorLayout";
import { DateInput } from "./DateInput";
import { FrequencySelector } from "./FrequencySelector";
import { MoneyInput } from "./MoneyInput";
import { SalaryResult } from "./SalaryResult";
import { Button } from "@/components/ui/Button";
import { SaveScenario } from "@/components/scenarios/SaveScenario";
import { draftMoney, useRecoveredDraft } from "@/components/scenarios/useRecoveredDraft";
import { calculatePayroll } from "@/domain/payroll/calculate-payroll";
import { calculateGrossFromNet } from "@/domain/payroll/calculate-gross";
import { initialPayrollDate } from "@/domain/payroll/coverage";
import { getCurrentRdCivilDate, validateCivilDate } from "@/lib/format/date";
import { formatDopPreview, parseMoneyInput } from "@/lib/format/money";
import type { FrequencyOption } from "@/types/preview";
import type { ScenarioData } from "@/lib/storage/scenario-schema";

type SalaryMode = "gross" | "net";
type SavedPayroll = Extract<ScenarioData, { kind: "payroll" }>["inputs"];
type CalculatorHeading = { title: string; description: string };

const modeHeadings: Record<SalaryMode, CalculatorHeading> = {
  gross: {
    title: "Salario bruto a neto",
    description: "Estima el neto a partir de tu sueldo fijo mensual en 2026.",
  },
  net: {
    title: "Salario neto a bruto",
    description: "Estima el bruto mensual mínimo que alcanza tu objetivo neto de 2026.",
  },
};

const emptyAmounts = { gross: "", net: "" };

function subscribeToDate() {
  return () => {};
}

function readServerDate() {
  return "";
}

function restoreAdditional(initial: SavedPayroll | undefined) {
  const draft = { ...emptyAdditionalDraft };
  if (initial?.mode !== "gross") return draft;
  for (const item of initial.additionalItems ?? []) {
    draft[item.kind] = item.amount;
    if (item.kind === "union-dues") draft.authorizedInWriting = item.authorizedInWriting;
    if (item.kind === "performance-incentive") draft.reportedAsOtherRemuneration = item.reportedAsOtherRemuneration;
  }
  return draft;
}

export function SalaryCalculator({
  initialMode = "gross",
  initialFrequency = "monthly",
  heading,
  initial,
  onDirtyChange,
  allowPaidOvertimeTransfer = false,
}: {
  initialMode?: SalaryMode;
  initialFrequency?: FrequencyOption;
  heading?: "mode" | CalculatorHeading;
  initial?: SavedPayroll;
  onDirtyChange?: (dirty: boolean) => void;
  allowPaidOvertimeTransfer?: boolean;
}) {
  const modeGroup = useId();
  const today = useSyncExternalStore(subscribeToDate, getCurrentRdCivilDate, readServerDate);
  const [mode, setMode] = useState<SalaryMode>(initial?.mode ?? initialMode);
  const [amounts, setAmounts] = useState(() => initial?.mode === "gross" ? { ...emptyAmounts, gross: initial.grossMonthly }
    : initial?.mode === "net" ? { ...emptyAmounts, net: initial.targetNetMonthly } : emptyAmounts);
  const [chosenDate, setChosenDate] = useState<string | null>(initial?.date ?? null);
  const [frequency, setFrequency] = useState(initial?.frequency ?? initialFrequency);
  const [useSectorMinimum, setUseSectorMinimum] = useState(Boolean(initial?.minimum));
  const [rawMinimum, setRawMinimum] = useState(initial?.minimum ?? "");
  const [additionalDraft, setAdditionalDraft] = useState(() => restoreAdditional(initial));
  const [transferRevision, setTransferRevision] = useState(0);
  const [transferReset, setTransferReset] = useState(0);
  const [importedMonth, setImportedMonth] = useState<string | null>(null);
  const [transferNotice, setTransferNotice] = useState("");
  const markDraftEdited = () => setTransferRevision((revision) => revision + 1);
  function discardImported() {
    if (importedMonth === null) return;
    setAdditionalDraft((previous) => ({ ...previous, "paid-overtime": "" }));
    setImportedMonth(null);
    setTransferNotice("Se retiró el importe importado al cambiar de mes o empleador.");
  }
  const additional = useMemo(() => readAdditionalDraft(additionalDraft), [additionalDraft]);
  const [announcement, setAnnouncement] = useState("");
  useRecoveredDraft(onDirtyChange, () => [
    chosenDate, mode, draftMoney(amounts.gross), draftMoney(amounts.net), frequency, useSectorMinimum, draftMoney(rawMinimum),
    Object.values(additionalDraft).map((value) => typeof value === "string" ? draftMoney(value) : value),
  ]);
  const activeHeading = heading === "mode" ? modeHeadings[mode] : heading;

  const date = chosenDate ?? initialPayrollDate(today);
  const initialDateNotice = chosenDate === null && date !== today
    ? today > date
      ? "La fecha de hoy queda fuera de cobertura. La fecha inicial corresponde al último día cubierto de un período anterior."
      : "La fecha de hoy queda fuera de cobertura. Se muestra la fecha cubierta más reciente."
    : "";
  const dateValidation = chosenDate === null && !date ? null : validateCivilDate(date);
  const dateError = dateValidation && dateValidation.status !== "valid" ? dateValidation.reason : null;
  const validDate = dateValidation?.status === "valid" ? dateValidation.isoDate : null;
  const { value: monthlyAmount, error: amountError } = canonicalSalaryAmount(amounts[mode]);
  const { value: sectorMinimum, error: parsedMinimumError } = canonicalSalaryAmount(rawMinimum);
  const minimumError = sectorMinimum === "0.00" ? "Ingresa un salario mínimo mayor que cero." : parsedMinimumError;

  const result = useMemo(() => {
    if (!validDate || monthlyAmount === null) return null;
    const context = buildSalaryContext(useSectorMinimum, sectorMinimum);
    if (!context) return null;

    if (mode === "net") return calculateGrossFromNet({ date: validDate, context, targetNetMonthly: monthlyAmount });
    if (additional.hasErrors || additional.needsAuthorization || additional.needsIncentiveConfirmation) return null;
    return calculatePayroll({ date: validDate, context, grossMonthly: monthlyAmount, additionalItems: additional.items });
  }, [validDate, monthlyAmount, useSectorMinimum, sectorMinimum, mode, additional]);

  const inverse = result?.status === "ok" && "payroll" in result ? result : null;
  const payroll = inverse?.payroll ?? (result?.status === "ok" && "grossMonthly" in result ? result : null);
  const savedInputs = { date, frequency, minimum: useSectorMinimum ? sectorMinimum : null };
  const primaryLabel = mode === "gross" ? "Neto mensual estimado" : "Bruto mensual mínimo estimado";
  const primaryValue = payroll ? (mode === "gross" ? payroll.netMonthly : payroll.grossMonthly) : null;

  let feedback = "";
  if (result?.status === "unsupported") {
    feedback = {
      "date-outside-coverage": "La nómina está disponible para fechas de 2026. Elige una fecha de ese año.",
      "context-outside-coverage": "El contexto indicado está fuera de la cobertura de esta calculadora.",
      "below-sector-minimum": "El bruto es inferior al salario mínimo que indicaste. Revisa ambos montos.",
    }[result.reason];
  } else if (result?.status === "no-solution") {
    feedback = "El objetivo neto supera lo que se puede alcanzar dentro del rango de la calculadora.";
  } else if (result?.status === "invalid") {
    feedback = result.issues[0]?.message ?? "Revisa los datos ingresados para calcular el salario.";
  } else if (amountError || dateError || (useSectorMinimum && minimumError) || (mode === "gross" && additional.hasErrors)) {
    feedback = "Revisa el campo señalado para ver el resultado.";
  } else if (mode === "gross" && additional.needsAuthorization) {
    feedback = "Confirma la autorización escrita de la cuota sindical para estimar el líquido.";
  } else if (mode === "gross" && additional.needsIncentiveConfirmation) {
    feedback = "Confirma cómo figura el incentivo en la nómina para estimar el líquido.";
  } else if (useSectorMinimum && sectorMinimum === null) {
    feedback = "Ingresa el salario mínimo aplicable en las opciones avanzadas.";
  }

  // Field errors already have their own accessible description. Announce the
  // settled result or a domain failure, with one short update after typing.
  const nextAnnouncement = primaryValue !== null
    ? `${primaryLabel}: ${formatDopPreview(Number(primaryValue))}.`
    : result ? feedback : "";
  useEffect(() => {
    if (!nextAnnouncement) return;
    const timeout = window.setTimeout(() => setAnnouncement(nextAnnouncement), 450);
    return () => window.clearTimeout(timeout);
  }, [nextAnnouncement]);

  const isPristine = amounts.gross === "" && amounts.net === "" && chosenDate === null
    && mode === initialMode && frequency === initialFrequency && !useSectorMinimum && rawMinimum === ""
    && Object.values(additionalDraft).every((value) => !value);

  function reset() {
    if (allowPaidOvertimeTransfer) {
      setTransferReset((previous) => previous + 1);
      setImportedMonth(null);
      setTransferNotice("");
      markDraftEdited();
    }
    if (isPristine) return;
    setMode(initialMode);
    setAmounts(emptyAmounts);
    setChosenDate(null);
    setFrequency(initialFrequency);
    setUseSectorMinimum(false);
    setRawMinimum("");
    setAdditionalDraft(emptyAdditionalDraft);
    setAnnouncement("Formulario restablecido.");
  }

  const calculator = (
    <CalculatorLayout
      form={
        <div className="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-[-0.015em] text-ink">Parámetros de salario</h2>
            <p className="text-sm text-muted">
              Para residentes o domiciliados en RD con sueldo fijo de un mes completo, un empleador y régimen contributivo.
            </p>
          </div>

          <fieldset>
            <legend className="mb-1.5 text-sm font-medium text-ink">Tipo de cálculo</legend>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-control-line bg-surface-subtle p-1">
              {([["gross", "Bruto a neto"], ["net", "Neto a bruto"]] as const).map(([key, label]) => (
                <label key={key} className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-1 text-center text-sm font-medium text-ink transition-colors hover:bg-surface has-[:checked]:bg-brand-soft has-[:checked]:text-brand-soft-ink has-[:checked]:ring-1 has-[:checked]:ring-brand/60 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-focus-ring)]">
                  <input type="radio" name={modeGroup} className="sr-only" checked={mode === key} onChange={() => {
                    setAnnouncement("");
                    markDraftEdited();
                    setTransferReset((previous) => previous + 1);
                    setMode(key);
                  }} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <MoneyInput
            id="salario-bruto"
            label={mode === "gross" ? "Sueldo base mensual" : "Objetivo neto mensual"}
            value={amounts[mode]}
            onValueChange={(value) => {
              if (!value || parseMoneyInput(value).status === "invalid") setAnnouncement("");
              markDraftEdited();
              setAmounts((previous) => ({ ...previous, [mode]: value }));
            }}
            error={amountError}
            helperText={mode === "gross"
              ? "Ingresa solo el sueldo fijo. Declara comisiones, horas extra e incentivos por separado. Usa comas para miles y punto para centavos."
              : "En pesos dominicanos. Usa comas para miles y punto para centavos."}
          />

          <DateInput id="fecha-vigencia" label="Fecha de nómina" value={date} onValueChange={(value) => {
            setAnnouncement("");
            markDraftEdited();
            if (value.slice(0, 7) !== date.slice(0, 7)) {
              discardImported();
              setTransferReset((previous) => previous + 1);
            }
            setChosenDate(value);
          }} error={dateError} helperText={initialDateNotice || "El orden de la fecha depende del navegador. Cobertura de enero a diciembre de 2026."} />

          <FrequencySelector value={frequency} onChange={(value) => { markDraftEdited(); setFrequency(value); }} label="Equivalencia de montos" />

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button variant="secondary" onClick={reset} aria-disabled={isPristine && !allowPaidOvertimeTransfer} className="aria-disabled:cursor-not-allowed aria-disabled:opacity-60">
              <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              Restablecer
            </Button>
          </div>

          <SectorMinimumFields enabled={useSectorMinimum} value={rawMinimum} error={minimumError}
            onEnabledChange={(enabled) => {
              setAnnouncement("");
              markDraftEdited();
              setUseSectorMinimum(enabled);
            }}
            onValueChange={(value) => {
              if (!value || parseMoneyInput(value).status === "invalid") setAnnouncement("");
              markDraftEdited();
              setRawMinimum(value);
            }}
          />

          {mode === "gross" ? (
            <>
              <AdditionalPayrollFields draft={additionalDraft} parsed={additional} onChange={(updated) => {
                markDraftEdited();
                if (updated["paid-overtime"] !== additionalDraft["paid-overtime"]
                  && canonicalSalaryAmount(updated["paid-overtime"]).value !== canonicalSalaryAmount(additionalDraft["paid-overtime"]).value) {
                  setImportedMonth(null);
                }
                setAdditionalDraft(updated);
              }} />
              {allowPaidOvertimeTransfer && (
                <PaidOvertimeTransfer key={transferReset} imported={importedMonth !== null}
                  target={{ mode, date, gross: amounts.gross, useSectorMinimum, minimum: rawMinimum, additional: additionalDraft, revision: transferRevision }}
                  onApply={(amount, month) => {
                    setAdditionalDraft((previous) => ({ ...previous, "paid-overtime": amount }));
                    setImportedMonth(month);
                    setTransferNotice("");
                    markDraftEdited();
                  }} onChangeEmployer={() => { discardImported(); markDraftEdited(); }} />
              )}
              {transferNotice && <p role="status" className="text-sm text-muted">{transferNotice}</p>}
            </>
          ) : (
            <p className="text-xs text-muted">Las partidas adicionales se estiman en bruto a neto.</p>
          )}
        </div>
      }
      result={
        <SalaryResult
          payroll={payroll}
          inverse={inverse}
          primaryLabel={primaryLabel}
          primaryValue={primaryValue}
          frequency={frequency}
          feedback={feedback}
          announcement={announcement === nextAnnouncement || (isPristine && announcement === "Formulario restablecido.") ? announcement : ""}
          action={<SaveScenario data={payroll && monthlyAmount !== null ? { kind: "payroll", inputs: mode === "gross"
            ? { ...savedInputs, mode, grossMonthly: monthlyAmount, additionalItems: additional.items }
            : { ...savedInputs, mode, targetNetMonthly: monthlyAmount } } : null} />}
        />
      }
    />
  );

  return (
    <>
      {activeHeading ? (
        <div className="mb-8 max-w-2xl space-y-2">
          <h1 className="text-[clamp(1.75rem,3.5vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
            {activeHeading.title}
          </h1>
          <p className="text-base leading-relaxed text-muted">{activeHeading.description}</p>
        </div>
      ) : null}
      {calculator}
    </>
  );
}
