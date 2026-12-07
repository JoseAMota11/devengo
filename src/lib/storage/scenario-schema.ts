import { z } from "zod";
import { directPayrollInput, inversePayrollInput, money } from "@/domain/payroll/contracts";
import { projectionInput } from "@/domain/payroll/project-payroll";
import { comparisonInput } from "@/domain/simulations/compare-offers";
import { raiseInput } from "@/domain/simulations/compare-raise";

export const MAX_SCENARIOS = 50;
export const MAX_SCENARIO_NAME = 60;
export const MAX_SCENARIO_STORAGE = 128_000;

export const scenarioName = z.string().trim().min(1).max(MAX_SCENARIO_NAME).regex(/^[^\u0000-\u001f\u007f]+$/);
const frequency = z.enum(["monthly", "biweekly", "weekly"]);
const minimum = money.refine((amount) => amount !== "0.00").nullable();
const modality = z.enum(["", "presencial", "hibrida", "remota"]);

const payrollInput = z.discriminatedUnion("mode", [
  directPayrollInput.omit({ context: true }).extend({ mode: z.literal("gross"), frequency, minimum }),
  inversePayrollInput.omit({ context: true }).extend({ mode: z.literal("net"), frequency, minimum }),
]);

export const scenarioData = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("payroll"), inputs: payrollInput }),
  z.strictObject({ kind: z.literal("projection"), inputs: projectionInput.omit({ context: true }).extend({ minimum }) }),
  z.strictObject({ kind: z.literal("offers"), inputs: comparisonInput.omit({ context: true }).extend({ modalityA: modality, modalityB: modality }) }),
  z.strictObject({ kind: z.literal("raise"), inputs: raiseInput.omit({ context: true }) }),
]);

export const savedScenario = z.strictObject({ id: z.uuid(), name: scenarioName, data: scenarioData });

export const scenarioCollection = z.strictObject({
  version: z.literal(1),
  scenarios: z.array(savedScenario).max(MAX_SCENARIOS).refine((items) => new Set(items.map(({ id }) => id)).size === items.length),
});

export type ScenarioData = z.output<typeof scenarioData>;
export type SavedScenario = z.output<typeof savedScenario>;

export function scenarioTitle(data: ScenarioData) {
  switch (data.kind) {
    case "payroll": return data.inputs.mode === "net" ? "Neto a bruto" : "Bruto a neto";
    case "projection": return "Proyección anual";
    case "offers": return "Comparador de ofertas";
    case "raise": return "Aumento y poder adquisitivo";
  }
}
