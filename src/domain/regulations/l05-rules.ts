export const employerCostRules = {
  year: "2026",
  pensionRate: "0.071",
  healthRate: "0.0709",
  infotepRate: "0.01",
  srlMinimumRate: "0.01",
  srlMaximumRate: "0.016",
  srlCaps: { january: "86699.20", februaryThroughDecember: "92892.00" },
  sourceIds: { pension: ["E1", "E2"], health: ["E1", "E2"], srl: ["E1", "E2", "E3", "E4"], infotep: ["E5"] },
} as const;

// Documentary regulatory status. Operational billing and the notified premium are independent facts.
export function employerSrlRegime(month: string) {
  if (month < "2026-05") return { regime: "decree-548-03", billingUnverified: false } as const;
  return {
    regime: month === "2026-05" ? "transition-may-2026" : "decree-287-26",
    billingUnverified: true,
  } as const;
}
