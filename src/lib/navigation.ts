import type { NavItem, ToolCatalogItem } from "@/types/preview";

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "calculadoras",
    label: "Calculadoras",
    href: "/calculadoras",
    available: true,
    description: "Catálogo de calculadoras salariales y laborales",
  },
  {
    id: "simuladores",
    label: "Simuladores",
    available: false,
    badge: "Próximamente",
    description: "Comparador de ofertas, aumentos e inflación",
  },
  {
    id: "observatorio",
    label: "Observatorio",
    available: false,
    badge: "Próximamente",
    description: "Estadísticas salariales oficiales de RD",
  },
  {
    id: "aprende",
    label: "Aprende",
    available: false,
    badge: "Próximamente",
    description: "Guías claras basadas en fuentes oficiales (planificado)",
  },
];

export const SECONDARY_NAV_ITEMS: readonly NavItem[] = [
  {
    id: "metodologia",
    label: "Metodología",
    href: "/#metodologia",
    available: true,
    description: "Fuentes oficiales y principios de privacidad",
  },
  {
    id: "mis-simulaciones",
    label: "Mis simulaciones",
    available: false,
    badge: "Etapa 03",
    description: "Guardado local opcional en el navegador",
  },
];

export const TOOL_CATALOG: readonly ToolCatalogItem[] = [
  {
    id: "salario",
    title: "Salario bruto a neto",
    description:
      "Vista previa de diseño del desglose de AFP, SFS, ISR y salario neto. El cálculo con normativa verificada se habilitará en la Etapa 02.",
    category: "fiscal",
    stageLabel: "Vista previa · Etapa 02",
    href: "/",
    status: "preview",
  },
  {
    id: "neto-a-bruto",
    title: "Salario neto a bruto",
    description:
      "Calcula el salario bruto mensual mínimo necesario para alcanzar un objetivo neto específico.",
    category: "fiscal",
    stageLabel: "No disponible · Etapa 02",
    status: "upcoming",
  },
  {
    id: "ofertas",
    title: "Comparador de ofertas",
    description:
      "Contrasta dos propuestas considerando neto real, gastos recurrentes, beneficios y horas trabajadas.",
    category: "simuladores",
    stageLabel: "No disponible · Etapa 03",
    status: "upcoming",
  },
  {
    id: "aumentos",
    title: "Aumento y poder adquisitivo",
    description:
      "Evalúa el impacto neto real de un aumento salarial frente a retenciones marginales e inflación.",
    category: "simuladores",
    stageLabel: "No disponible · Etapa 03",
    status: "upcoming",
  },
  {
    id: "regalia",
    title: "Regalía pascual y vacaciones",
    description:
      "Estima salario de Navidad y vacaciones conforme al Código de Trabajo y tus meses devengados.",
    category: "laboral",
    stageLabel: "No disponible · Etapa 04",
    status: "upcoming",
  },
  {
    id: "prestaciones",
    title: "Prestaciones laborales",
    description:
      "Estima preaviso, cesantía y derechos adquiridos separando elegibilidad de monto estimado.",
    category: "laboral",
    stageLabel: "No disponible · Etapa 04",
    status: "upcoming",
  },
];
