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
    href: "/simuladores",
    available: true,
    description: "Comparación de ofertas, aumentos y proyección anual",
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
    href: "/metodologia",
    available: true,
    description: "Fuentes oficiales y principios de privacidad",
  },
  {
    id: "mis-simulaciones",
    label: "Mis simulaciones",
    href: "/mis-simulaciones",
    available: true,
    description: "Guardado local opcional en el navegador",
  },
];

export const TOOL_CATALOG: readonly ToolCatalogItem[] = [
  {
    id: "salario",
    title: "Salario bruto a neto",
    description:
      "Estima el neto mensual de 2026 y consulta el desglose de AFP, SFS e ISR.",
    category: "fiscal",
    stageLabel: "Nómina 2026",
    href: "/calculadoras/salario",
    status: "available",
  },
  {
    id: "neto-a-bruto",
    title: "Salario neto a bruto",
    description:
      "Estima el bruto mensual mínimo que alcanza un objetivo neto para 2026.",
    category: "fiscal",
    stageLabel: "Nómina 2026",
    href: "/calculadoras/neto-a-bruto",
    status: "available",
  },
  {
    id: "frecuencias",
    title: "Equivalencias de salario",
    description: "Consulta los equivalentes quincenal y semanal de tu estimación mensual.",
    category: "fiscal",
    stageLabel: "Nómina 2026",
    href: "/calculadoras/frecuencias",
    status: "available",
  },
  {
    id: "proyeccion-anual",
    title: "Proyección anual de salario",
    description: "Suma el neto ordinario mes a mes con las reglas aplicables en cada período cubierto.",
    category: "simuladores",
    stageLabel: "Nómina 2026",
    href: "/simuladores/proyeccion-anual",
    status: "available",
  },
  {
    id: "ofertas",
    title: "Comparador de ofertas",
    description:
      "Contrasta dos ofertas por neto estimado, gastos, beneficios y efectivo por hora.",
    category: "simuladores",
    stageLabel: "Nómina 2026",
    href: "/simuladores/ofertas",
    status: "available",
  },
  {
    id: "aumentos",
    title: "Aumento y poder adquisitivo",
    description:
      "Compara el neto con un aumento u objetivo y estima su poder adquisitivo.",
    category: "simuladores",
    stageLabel: "Nómina 2026",
    href: "/simuladores/aumentos",
    status: "available",
  },
  {
    id: "regalia",
    title: "Regalía pascual",
    description:
      "Estima el salario de Navidad de 2026 con tus salarios devengados, el pronóstico y los pagos recibidos.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/regalia",
    status: "available",
  },
  {
    id: "vacaciones",
    title: "Vacaciones",
    description:
      "Estima un período de vacaciones adquirido y la proporción del primer año con la remuneración habitual.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/vacaciones",
    status: "available",
  },
  {
    id: "prestaciones",
    title: "Prestaciones laborales",
    description:
      "Estima preaviso, cesantía y derechos adquiridos separando elegibilidad de monto estimado.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/prestaciones",
    status: "available",
  },
  {
    id: "horas-extra",
    title: "Horas extra y jornada nocturna",
    description: "Estima la compensación adicional de una semana diurna o un turno ordinario nocturno.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/horas-extra",
    status: "available",
  },
  {
    id: "bonificacion",
    title: "Bonificación por beneficios",
    description: "Consulta tu tope legal y estima la participación bruta si tienes los datos de la empresa.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/bonificacion",
    status: "available",
  },
  {
    id: "costo-empresarial",
    title: "Costo empresarial",
    description: "Estima el costo mensual del sueldo fijo y los aportes del empleador.",
    category: "laboral",
    stageLabel: "Laboral 2026",
    href: "/calculadoras/costo-empresarial",
    status: "available",
  },
];
