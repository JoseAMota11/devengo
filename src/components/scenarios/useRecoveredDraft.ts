"use client";

import { useEffect, useState } from "react";
import { canonicalSalaryAmount } from "@/components/calculators/salary-form";

export function draftMoney(raw: string) {
  return canonicalSalaryAmount(raw).value ?? raw;
}

export function useRecoveredDraft(report: ((dirty: boolean) => void) | undefined, readFields: () => readonly unknown[]) {
  const snapshot = report ? JSON.stringify(readFields()) : "";
  const [baseline] = useState(snapshot);
  const dirty = snapshot !== baseline;
  useEffect(() => { report?.(dirty); }, [report, dirty]);
}
