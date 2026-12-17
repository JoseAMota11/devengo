// Sources used by the labor calculators. IDs follow docs/LABOR_L01_EVIDENCE.md.
// Each entry mirrors the L01 source register; consultation date 2026-12-07.

type LaborSource = Readonly<{
  authority: string;
  title: string;
  section: string;
  url: `https://${string}`;
  issued: string;
  jurisdiction: "DO";
  consultedOn: string;
  note?: string;
}>;

const review = { jurisdiction: "DO", consultedOn: "2026-12-07" } as const;

export const laborSources = {
  "L-S01": {
    ...review,
    authority: "Congreso Nacional / Poder Judicial",
    title: "Código de Trabajo, Ley 16-92",
    section: "Arts. 26, 75–86, 177–184, 219–222, 232, 263, 311–312 y 392",
    url: "https://poderjudicial.gob.do/wp-content/uploads/2021/06/Codigo_Trabajo.pdf",
    issued: "1992-05-29, con notas de las leyes 97-97, 204-97, 25-98 y 103-99",
  },
  "L-S02": {
    ...review,
    authority: "Ministerio de Trabajo",
    title: "Reglamento 258-93 para la aplicación del Código de Trabajo",
    section: "Arts. 14.d, 32.d, 36 y 37",
    url: "https://transparencia.mt.gob.do/images/docs/base_legal/decretos/decreto-258-93-aplicacion-ct.pdf",
    issued: "1993; arts. 14 y 32 modificados por el Decreto 565-99 (literal d sin cambios)",
  },
  "L-S05": {
    ...review,
    authority: "TSS",
    title: "Preguntas frecuentes",
    section: "Pregunta 20",
    url: "https://tss.gob.do/preguntas-frecuentes/",
    issued: "Consulta del 2026-12-07",
  },
  "L-S06": {
    ...review,
    authority: "CNSS",
    title: "Resolución 72-03 sobre salario cotizable",
    section: "Artículo único",
    url: "https://servicios.cnss.gob.do/repositorio/wp-content/uploads/2023/11/9-Resoluciones-390-CNSS-VF.pdf#page=7",
    issued: "2003-04-29/30",
    note: "Citada en la Resolución 390-01; la procedencia de la copia directa es una limitación documental.",
  },
  "L-S08": {
    ...review,
    authority: "Congreso Nacional",
    title: "Ley 30-26",
    section: "Art. 33",
    url: "https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf",
    issued: "G.O. 11247 del 2026-06-19",
  },
  "L-S10": {
    ...review,
    authority: "DGII",
    title: "CA5106: ingresos exentos y gravados del asalariado",
    section: "Exenciones y partidas gravadas",
    url: "https://ayuda.dgii.gov.do/conversations/impuesto-sobre-la-renta-isr/ca5106-cules-son-los-ingresos-de-los-asalariados-que-se-encuentra-exentos-del-impuesto-sobre-la-renta-isr/65cab0193d6e2044fc4bece7",
    issued: "Editada después de la Ley 30-26",
  },
  "L-S14": {
    ...review,
    authority: "DGII",
    title: "El salario de Navidad y su exención fiscal",
    section: "Exención hasta la duodécima parte",
    url: "https://dgii.gov.do/legislacion/editorialJuridico/Paginas/salario-navidad-y-exencion-fiscal.aspx",
    issued: "2022-12-08",
  },
  "L-S18": {
    ...review,
    authority: "Congreso Nacional · CNZFE",
    title: "Ley 187-07 sobre pasivo laboral",
    section: "Arts. 1 y 2: liquidaciones anuales",
    url: "https://cnzfe.gob.do/wp-content/uploads/2023/06/Ley-No.-187-07-del-6-agosto-del-2007.pdf#page=1",
    issued: "2007-08-06",
  },
  "L-S19": {
    ...review,
    authority: "Suprema Corte de Justicia, Tercera Sala",
    title: "Sentencia del 28-09-2011, núm. 51",
    section: "Ley 204-97 frente al tope del art. 219",
    url: "https://transparencia.poderjudicial.gob.do/documentos/pdf/BoletinJudicialIndividual/121040051.pdf#page=5",
    issued: "2011-09-28",
  },
  "L-S20": {
    ...review,
    authority: "Suprema Corte de Justicia, Salas Reunidas",
    title: "Sentencia del 15-07-2015, núm. 9",
    section: "Exención ISR de la duodécima parte",
    url: "https://transparencia.poderjudicial.gob.do/documentos/pdf/BoletinJudicialIndividual/125650009.pdf#page=7",
    issued: "2015-07-15",
  },
  "L-S21": {
    ...review,
    authority: "Suprema Corte de Justicia, Tercera Sala",
    title: "SCJ-TS-22-1008",
    section: "Vacaciones proporcionales posteriores al primer año",
    url: "https://transparencia.poderjudicial.gob.do/consultasSCJ/documentos/pdf/BoletinJudicialIndividual/134241008.pdf#page=9",
    issued: "2022-09-30",
  },
  "L-S24": {
    ...review,
    authority: "DGII",
    title: "Consulta técnica del 14 de abril de 2023",
    section: "Comisiones como salario",
    url: "https://dgii.gov.do/legislacion/consultas/Consultas%20Tecnicas%202023/Abril/Consulta%2014-Retenci%C3%B3n%20ISR.pdf#page=1",
    issued: "2023",
    note: "Referencia del revisor independiente; el texto no se extrajo de forma directa.",
  },
  "L-S26": {
    ...review,
    authority: "Congreso Nacional · Gaceta Oficial 10621",
    title: "Ley 135-11",
    section: "Art. 8: ejemplo de prohibición especial del desahucio",
    url: "https://hospitalciudadjuanbosch.gob.do/descargas/15/leyes/34139/ley-135-11-marco-juridico-vih-sida.pdf#page=12",
    issued: "2011-06-07",
  },
  "L-S27": {
    ...review,
    authority: "Suprema Corte de Justicia, Tercera Cámara",
    title: "Sentencia núm. 67, B.J. 1062",
    section: "Escala de cesantía después de cinco años",
    url: "https://transparencia.poderjudicial.gob.do/documentos/PDF/boletines/1999/Mayo.pdf#page=947",
    issued: "1999-05-26",
  },
} as const satisfies Record<string, LaborSource>;

export type LaborSourceId = keyof typeof laborSources;
