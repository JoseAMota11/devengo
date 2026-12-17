"use client";

import type { Tri } from "@/domain/labor/contracts";
import type { OfferChristmasConfirmation } from "@/domain/simulations/compare-offers";
import { ChoiceGroup, triOptions } from "./ChoiceGroup";
import { unsupportedMessages } from "./labor-messages";

export type ChristmasAnswers = { contract: Tri | ""; fullYear: Tri | ""; variablePay: Tri | "" };
export const emptyChristmasAnswers: ChristmasAnswers = { contract: "", fullYear: "", variablePay: "" };

// Maps explicit answers to the confirmation the domain expects. Unknown answers never become "no".
export function christmasConfirmation(answers: ChristmasAnswers):
  | { status: "ready"; confirmation: OfferChristmasConfirmation }
  | { status: "pending" | "unavailable"; message: string } {
  const { contract, fullYear, variablePay } = answers;
  if (!contract || !fullYear || !variablePay) return { status: "pending", message: "Responde las tres preguntas para incluir la regalía." };
  if (contract === "unknown") return { status: "pending", message: "Sin confirmar el tipo de contrato no se incluye la regalía." };
  if (fullYear === "unknown") return { status: "pending", message: "Sin confirmar el empleo durante todo 2026 no se incluye la regalía." };
  if (fullYear === "no") return { status: "unavailable", message: unsupportedMessages["employment-not-full-year"] };
  return {
    status: "ready",
    confirmation: {
      regime: contract === "yes" ? "private-non-sectorized-indefinite" : "other",
      hasUnclassifiedVariablePay: variablePay,
      fullYear2026: true,
    },
  };
}

export function ChristmasQuestions({ name, answers, onChange }: {
  name: string;
  answers: ChristmasAnswers;
  onChange: (answers: ChristmasAnswers) => void;
}) {
  return (
    <div className="space-y-4">
      <ChoiceGroup name={`${name}-contrato`} legend="¿Contrato por tiempo indefinido con un empleador privado no sectorizado?"
        value={answers.contract} options={triOptions} onChange={(contract) => onChange({ ...answers, contract })} />
      <ChoiceGroup name={`${name}-anio`} legend="¿Mismo empleador y mismo sueldo fijo de enero a diciembre de 2026?"
        value={answers.fullYear} options={triOptions} onChange={(fullYear) => onChange({ ...answers, fullYear })} />
      <ChoiceGroup name={`${name}-variable`} legend="¿Hay comisiones, incentivos u otros pagos variables no clasificados?"
        value={answers.variablePay} options={triOptions} onChange={(variablePay) => onChange({ ...answers, variablePay })}
        helperText="La regalía se calcula sobre el sueldo fijo de los 12 meses como pronóstico. Las comisiones no entran en esta proyección." />
    </div>
  );
}
