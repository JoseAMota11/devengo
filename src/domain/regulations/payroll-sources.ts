import type { Period } from "./payroll-rules";

type SourceApplicability =
  | { kind: "legal-period"; periods: readonly [Period, ...Period[]] }
  | { kind: "documented-scope"; scope: string };

type PayrollSource = Readonly<{
  authority: string;
  title: string;
  section: string;
  url: `https://${string}`;
  issued: string;
  jurisdiction: "DO";
  consultedOn: string;
  verifiedOn: string;
  validity: SourceApplicability;
}>;

const review = {
  jurisdiction: "DO",
  consultedOn: "2026-12-05",
  verifiedOn: "2026-12-05",
} as const;

const capPeriods = [
  { from: "2025-04-01", untilExclusive: "2026-02-01" },
  { from: "2026-02-01", untilExclusive: null },
] as const;

export const payrollSources = {
  "S01": {
    ...review,
    authority: "Congreso Nacional / Superintendencia de Bancos",
    title: "Ley 87-01 y modificaciones",
    section: "Arts. 15, 17, 56, 57, 140 y 143",
    url: "https://sb.gob.do/media/qd4piiir/ley_8701_y_sus_modificaciones_actualizado_julio_2020_2.pdf",
    issued: "Ley del 2001-05-09, compilación de julio de 2020 con las leyes 397-19 y 13-20",
    validity: { kind: "documented-scope", scope: "Régimen contributivo contrastado para 2026 sobre el texto consolidado." },
  },
  "S02": {
    ...review,
    authority: "TSS",
    title: "Resolución 01-2025 sobre salario mínimo nacional y topes",
    section: "Dispositivos primero a cuarto",
    url: "https://tss.gob.do/wp-content/uploads/2026/01/reso01-2025.pdf#page=5",
    issued: "Firma del 2025-03-11",
    validity: { kind: "legal-period", periods: capPeriods },
  },
  "S03": {
    ...review,
    authority: "TSS",
    title: "Aviso sobre las dos fases de topes",
    section: "Topes por seguro y fechas de ambas fases",
    url: "https://tss.gob.do/tesoreria-de-la-seguridad-social-informa-nuevos-topes-de-cotizacion-para-el-regimen-contributivo/",
    issued: "Aviso del 2025-04-04",
    validity: { kind: "documented-scope", scope: "Corrobora el cronograma de la Resolución 01-2025." },
  },
  "S04": {
    ...review,
    authority: "TSS",
    title: "Preguntas frecuentes",
    section: "Preguntas 13, 14 y 20",
    url: "https://tss.gob.do/preguntas-frecuentes/",
    issued: "FAQ sin fecha de publicación indicada",
    validity: { kind: "documented-scope", scope: "Orientación pública consultada en 2026. La tabla de topes indica 2026-02-01." },
  },
  "S05": {
    ...review,
    authority: "CNSS",
    title: "Resolución 72-03 sobre salario cotizable, citada en la 390-01",
    section: "Enumeración de partidas cotizables reproducida en la p. 6 de la sesión 390",
    url: "https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/9-Resoluciones-390-CNSS-VF.pdf#page=6",
    issued: "Sesión del 2003-04-29 y 30",
    validity: { kind: "documented-scope", scope: "Criterio de salario cotizable de abril de 2003, corroborado para 2026 por la TSS." },
  },
  "S06": {
    ...review,
    authority: "CNSS",
    title: "Resolución 380-02 sobre salario mínimo cotizable",
    section: "Procedimiento sectorial y fecha de aplicación",
    url: "https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/18-resoluciones_sesion_380_modif.pdf#page=1",
    issued: "Sesión del 2015-12-10",
    validity: { kind: "documented-scope", scope: "Aplicación inicial desde el 2016-01-01. Sustenta el criterio sectorial, no el cálculo de ajustes y dispensas en 2026." },
  },
  "S07": {
    ...review,
    authority: "Congreso Nacional / Poder Judicial",
    title: "Código de Trabajo, Ley 16-92",
    section: "Art. 201.2, cuota sindical con autorización escrita",
    url: "https://poderjudicial.gob.do/wp-content/uploads/2021/06/Codigo_Trabajo.pdf#page=70",
    issued: "Ley del 1992-05-29",
    validity: { kind: "documented-scope", scope: "Autorización escrita de la cuota sindical, aplicable en el alcance 2026." },
  },
  "S08": {
    ...review,
    authority: "Congreso Nacional / DGII",
    title: "Código Tributario, Ley 11-92",
    section: "Arts. 296, 299(o) y 307",
    url: "https://dgii.gov.do/legislacion/codigoTributario/Cdigo%20Tributario/Titulo2.pdf#page=28",
    issued: "Ley del 1992-05-16, texto compilado con modificaciones",
    validity: { kind: "documented-scope", scope: "Marco de ISR y retención salarial contrastado para 2026. La escala del ejercicio se documenta en S10 y S20." },
  },
  "S09": {
    ...review,
    authority: "Poder Ejecutivo / DGII",
    title: "Reglamento 139-98",
    section: "Arts. 65 y 67",
    url: "https://dgii.gov.do/legislacion/reglamentos/Documents/2004/139-98.pdf#page=24",
    issued: "Decreto del 1998-04-13, texto compilado",
    validity: { kind: "documented-scope", scope: "Retención salarial mensual y pagos adicionales del mismo mes, contrastados para 2026." },
  },
  "S10": {
    ...review,
    authority: "DGII",
    title: "Resolución informativa DDG-AR1-2026-00001",
    section: "Dispositivo quinto, pp. 3–4",
    url: "https://dgii.gov.do/legislacion/resoluciones/Documents/DDG-%20AR1-2026-00001.pdf#page=3",
    issued: "Catálogo DGII del 2026-01-15. Discrepancia entre palabra y numeral en la firma.",
    validity: { kind: "legal-period", periods: [{ from: "2026-01-01", untilExclusive: "2027-01-01" }] },
  },
  "S11": {
    ...review,
    authority: "DGII",
    title: "CA4598 sobre retención salarial",
    section: "Umbral orientativo y pagos sujetos a retención del mismo empleador en el mes",
    url: "https://ayuda.dgii.gov.do/conversations/retenciones-y-retribuciones-complementarias/ca4598-a-partir-de-qu-monto-los-empleadores-deben-efectuar-retencin-del-impuesto-sobre-la-renta-a-los-salarios-que-devengan-sus-empleados/610c4ce43afb293080e72dd6",
    issued: "Respuesta publicada el 2021-08-05, editada posteriormente",
    validity: { kind: "documented-scope", scope: "Orientación sobre agregación mensual. Para el umbral de 2026 se aplica S10." },
  },
  "S12": {
    ...review,
    authority: "DGII",
    title: "Instructivo de la declaración mensual IR-3",
    section: "P. impresa 1, exclusión de aportes",
    url: "https://dgii.gov.do/publicacionesOficiales/bibliotecaVirtual/contribuyentes/retencionesRetribucionesComplementarias/Documents/4-IR-3.pdf#page=2",
    issued: "Catálogo actualizado el 2026-07-22",
    validity: { kind: "documented-scope", scope: "Instructivo público aplicable como referencia de procedimiento en 2026." },
  },
  "S13": {
    ...review,
    authority: "Congreso Nacional / DGII",
    title: "Ley 30-26",
    section: "Arts. 10 y 11",
    url: "https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf#page=62",
    issued: "Promulgada el 2026-06-18",
    validity: { kind: "legal-period", periods: [{ from: "2027-01-01", untilExclusive: null }] },
  },
  "S14": {
    ...review,
    authority: "DGII",
    title: "Aviso 10-26, calendario de implementación de la Ley 30-26",
    section: "P. 1, escala de personas físicas",
    url: "https://www.dgii.gov.do/publicacionesOficiales/avisosInformativos/Documents/2026/10-26.pdf#page=1",
    issued: "Catálogo DGII del 2026-06-29",
    validity: { kind: "documented-scope", scope: "Calendario oficial que confirma la nueva escala a partir del ejercicio 2027." },
  },
  "S20": {
    ...review,
    authority: "Congreso Nacional / DIGEPRES",
    title: "Ley 99-25 de Presupuesto General del Estado",
    section: "Art. 45",
    url: "https://digepres.gob.do/wp-content/uploads/2026/02/1.1-Ley-99-25-de-PGE-2026-1.pdf#page=41",
    issued: "Ley del 2025-12-17, catálogo del 2025-12-24",
    validity: { kind: "legal-period", periods: [{ from: "2026-01-01", untilExclusive: "2027-01-01" }] },
  },
  "S21": {
    ...review,
    authority: "CNSS",
    title: "Resolución 390-01 sobre clasificación de pagos como horas extra",
    section: "Considerandos y decisión del recurso, pp. 6–8",
    url: "https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/9-Resoluciones-390-CNSS-VF.pdf#page=7",
    issued: "Sesión del 2016-04-21",
    validity: { kind: "documented-scope", scope: "Decisión sobre un caso de pagos fijos cuya clasificación como horas extra no se acreditó." },
  },
  "S22": {
    ...review,
    authority: "DGII",
    title: "Guía 11 de retenciones del Impuesto Sobre la Renta",
    section: "Retención a asalariados y flujo IR-3/IR-4, pp. 5–6 del PDF",
    url: "https://dgii.gov.do/publicacionesOficiales/bibliotecaVirtual/contribuyentes/retencionesRetribucionesComplementarias/Documents/2-Guia-11-Retenciones%20del%20Impuesto%20Sobre%20la%20Renta.pdf#page=5",
    issued: "Guía sin fecha de publicación confirmada",
    validity: { kind: "documented-scope", scope: "Orientación sobre comisiones y horas extra sujetas a retención. La escala de 2026 se aplica según S10." },
  },
  "S23": {
    ...review,
    authority: "DGII",
    title: "CA687 sobre escala salarial 2026",
    section: "Tramos, montos fijos y anclas del ejercicio 2026",
    url: "https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca687-cul-es-la-escala-salarial-correspondiente-al-ao-2026-del-impuesto-sobre-la-renta-isr/696a664277932619036537b8",
    issued: "Respuesta publicada el 2026-01-16, editada posteriormente",
    validity: { kind: "documented-scope", scope: "Orientación que corrobora S10 para las retenciones de 2026." },
  },
} as const satisfies Record<string, PayrollSource>;

export type PayrollSourceId = keyof typeof payrollSources;
