export type ThemeMode = "light" | "dark";

export type FrequencyOption = "monthly" | "biweekly" | "weekly";

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  available: boolean;
  badge?: string;
  description?: string;
}

export interface ToolCatalogItem {
  id: string;
  title: string;
  description: string;
  category: "fiscal" | "simuladores" | "laboral" | "datos";
  stageLabel: string;
  href?: string;
  status: "preview" | "upcoming";
}

export interface PreviewBreakdownItem {
  id: "net" | "afp" | "sfs" | "isr";
  label: string;
  displayValue: string;
  note: string;
  colorToken: string;
}
