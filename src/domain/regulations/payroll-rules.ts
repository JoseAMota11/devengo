import type { PayrollSourceId } from "./payroll-sources";

export type Period = Readonly<{ from: string; untilExclusive: string | null }>;

export const contributionBasisRules = [
  { id: "TSS-BASE", sourceIds: ["S01", "S04", "S05"] },
  { id: "TSS-PISO", sourceIds: ["S01", "S06"] },
] as const satisfies readonly RuleReference[];

export const isrMethodRules = [
  { id: "ISR-BASE", sourceIds: ["S01", "S08", "S09", "S12"] },
  { id: "ISR-MES", sourceIds: ["S08", "S09", "S11", "S12"] },
] as const satisfies readonly RuleReference[];

type RuleReference = Readonly<{ id: string; sourceIds: readonly PayrollSourceId[] }>;

export const contributionRates = {
  afp: { id: "AFP-TASA", rate: "0.0287", sourceIds: ["S01", "S04"] },
  sfs: { id: "SFS-TASA", rate: "0.0304", sourceIds: ["S01", "S04"] },
} as const satisfies Record<string, RuleReference & { rate: string }>;

type ContributionCaps = RuleReference & Readonly<{
  period: Period;
  nationalMinimumForCaps: string;
  afpCap: string;
  sfsCap: string;
}>;

export const contributionCaps = [
  {
    id: "TSS-TOPE-I",
    sourceIds: ["S02", "S03"],
    period: { from: "2025-04-01", untilExclusive: "2026-02-01" },
    nationalMinimumForCaps: "21674.80",
    afpCap: "433496.00",
    sfsCap: "216748.00",
  },
  {
    id: "TSS-TOPE-II",
    sourceIds: ["S02", "S03", "S04"],
    period: { from: "2026-02-01", untilExclusive: null },
    nationalMinimumForCaps: "23223.00",
    afpCap: "464460.00",
    sfsCap: "232230.00",
  },
] as const satisfies readonly ContributionCaps[];

export type IsrBracket = Readonly<{
  from: string;
  through: string | null;
  fixed: string;
  rate: string;
  excessOver: string | null;
}>;

type IsrScale = Readonly<{
  id: string;
  period: Period;
  sourceIds: readonly PayrollSourceId[];
  brackets: readonly IsrBracket[];
}>;

export const isr2026 = {
  id: "ISR-26",
  period: { from: "2026-01-01", untilExclusive: "2027-01-01" },
  sourceIds: ["S10", "S20", "S23"],
  brackets: [
    { from: "0.00", through: "416220.00", fixed: "0.00", rate: "0", excessOver: null },
    { from: "416220.01", through: "624329.00", fixed: "0.00", rate: "0.15", excessOver: "416220.01" },
    { from: "624329.01", through: "867123.00", fixed: "31216.00", rate: "0.20", excessOver: "624329.01" },
    { from: "867123.01", through: null, fixed: "79776.00", rate: "0.25", excessOver: "867123.01" },
  ],
} as const satisfies IsrScale;

export const isr2027 = {
  id: "ISR-27",
  period: { from: "2027-01-01", untilExclusive: null },
  sourceIds: ["S13", "S14"],
  brackets: [
    { from: "0.00", through: "480000.00", fixed: "0.00", rate: "0", excessOver: null },
    { from: "480000.01", through: "685000.00", fixed: "0.00", rate: "0.15", excessOver: "480000.01" },
    { from: "685000.01", through: "910000.00", fixed: "30750.00", rate: "0.20", excessOver: "685000.01" },
    { from: "910000.01", through: "4800000.00", fixed: "75750.00", rate: "0.25", excessOver: "910000.01" },
    { from: "4800000.01", through: null, fixed: "1048250.00", rate: "0.27", excessOver: "4800000.01" },
  ],
} as const satisfies IsrScale;

export const isrScales = [isr2026, isr2027] as const satisfies readonly IsrScale[];
