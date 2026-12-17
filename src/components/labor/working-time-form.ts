import { known, unknownFact } from "@/domain/labor/l04-contracts";
import { civilDate, money, type Tri } from "@/domain/labor/contracts";
import { workWeekDates } from "@/domain/labor/working-time";
import { canonicalSalaryAmount } from "@/components/calculators/salary-form";

type DayDraft = { date: string; scheduled: string; worked: string };
export type WorkDraft = {
  mode: "detailed" | "preclassified" | "shift" | "no-night";
  weekStart: string; salary: string; localDays: string; localConfirmed: boolean;
  standardRegime: Tri; exemptRole: Tri; alternativeSchedule: Tri; enhancedRateOrBanking: Tri; defaultRest: Tri;
  schedule: DayDraft[]; scheduleConfirmed: boolean; total: string; extra35: string; extra100: string;
  ordinaryTail: string; recordVerified: Tri; excludedWork: Tri; ordinaryVerified: Tri;
  plannedNight: string; workedNight: string;
};

export const emptyWorkDraft: WorkDraft = {
  mode: "detailed", weekStart: "", salary: "", localDays: "", localConfirmed: false,
  standardRegime: "unknown", exemptRole: "unknown", alternativeSchedule: "unknown", enhancedRateOrBanking: "unknown", defaultRest: "unknown",
  schedule: [], scheduleConfirmed: false, total: "", extra35: "", extra100: "", ordinaryTail: "",
  recordVerified: "unknown", excludedWork: "unknown", ordinaryVerified: "unknown", plannedNight: "", workedNight: "",
};

export function workScheduleTemplate(start: string) {
  if (!civilDate.safeParse(start).success) return [];
  return workWeekDates(start).map((date, index) => {
    const intervals = index < 2 ? "" : index === 7 ? "07:00-11:00" : "07:00-11:00, 12:00-16:00";
    return { date, scheduled: intervals, worked: intervals };
  });
}

const hoursMessage = "Ingresa de 0 a 168 horas decimales o una duración H:MM:SS.";
const timeValue = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

export function deriveWorkingTime(draft: WorkDraft, assessedAt: string) {
  const errors: Record<string, string> = {};
  if (!civilDate.safeParse(draft.weekStart).success) errors.weekStart = "Selecciona el sábado de inicio.";
  const salary = canonicalSalaryAmount(draft.mode === "no-night" ? "" : draft.salary);
  if (salary.error || (salary.value !== null && (!money.safeParse(salary.value).success || salary.value === "0.00"))) {
    errors.salary = salary.error ?? "Ingresa un sueldo ordinario mayor que cero y dentro del rango.";
  }
  const localDays = draft.localDays.trim() ? draft.localDays.split(",").map((date) => date.trim()) : [];
  if (!localDays.every((date) => civilDate.safeParse(date).success)) errors.localDays = "Usa fechas AAAA-MM-DD separadas por comas.";

  function duration(key: "total" | "extra35" | "extra100" | "ordinaryTail") {
    const text = draft[key].trim();
    if (!text) return unknownFact;
    const exact = /^(\d{1,3}):([0-5]\d):([0-5]\d)$/.exec(text);
    if (exact) {
      const seconds = Number(exact[1]) * 3600 + Number(exact[2]) * 60 + Number(exact[3]);
      if (seconds <= 168 * 3600) return known(seconds);
      errors[key] = hoursMessage;
      return unknownFact;
    }
    if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(text) || Number(text) > 168) {
      errors[key] = hoursMessage;
      return unknownFact;
    }
    const [whole, fraction = ""] = text.split(".");
    return known(Number(whole) * 3600 + Number(fraction.padEnd(2, "0")) * 36);
  }

  function intervals(text: string, path: string, dated = false) {
    if (!text.trim()) return known([]);
    const normalize = (value: string) => {
      const time = dated ? value.slice(11) : value;
      if (!timeValue.test(time)) return null;
      if (dated && (value[10] !== "T" || !civilDate.safeParse(value.slice(0, 10)).success)) return null;
      return time.length === 5 ? value + ":00" : value;
    };
    const result = text.split(",").flatMap((item) => {
      const parts = item.trim().split(dated ? "/" : "-").map((part) => normalize(part.trim()));
      if (parts.length !== 2 || !parts[0] || !parts[1]) {
        errors[path] = dated ? "Usa inicio/fin con fecha y hora, separados por comas." : "Usa tramos HH:mm-HH:mm separados por comas.";
        return [];
      }
      return [{ start: parts[0], end: parts[1] }];
    });
    return known(result);
  }

  const common = {
    weekStart: draft.weekStart, assessedAt, salary: salary.value ? known(salary.value) : unknownFact,
    standardRegime: draft.standardRegime, exemptRole: draft.exemptRole, alternativeSchedule: draft.alternativeSchedule,
    enhancedRateOrBanking: draft.enhancedRateOrBanking, defaultRest: draft.defaultRest,
    localDays: draft.localConfirmed ? known(localDays) : unknownFact,
  };
  const input = (() => {
    switch (draft.mode) {
      case "detailed": {
        const days = draft.schedule.map(({ date, scheduled, worked }, index) => ({
          date, scheduled: intervals(scheduled, `days.${index}.scheduled`), worked: intervals(worked, `days.${index}.worked`),
        }));
        return { ...common, mode: draft.mode, days: draft.scheduleConfirmed ? days : [] };
      }
      case "preclassified":
        return { ...common, mode: draft.mode, recordVerified: draft.recordVerified, excludedWork: draft.excludedWork,
          totalEffectiveSeconds: duration("total"), extra35Seconds: duration("extra35"),
          extra100Seconds: duration("extra100"), ordinaryAfter68Seconds: duration("ordinaryTail") };
      case "shift":
        return { ...common, mode: draft.mode, totalEffectiveSeconds: duration("total"), ordinaryVerified: draft.ordinaryVerified,
          planned: draft.plannedNight.trim() ? intervals(draft.plannedNight, "plannedNight", true) : unknownFact,
          worked: draft.workedNight.trim() ? intervals(draft.workedNight, "workedNight", true) : unknownFact };
      case "no-night":
        return { ...common, mode: draft.mode, recordVerified: draft.recordVerified };
    }
  })();
  return { input: Object.keys(errors).length ? null : input, errors };
}

export function workFieldForIssue(path: string) {
  const [root = "", index, field] = path.split(".");
  if (root === "days") return index && field ? `days.${index}.${field === "scheduled" ? field : "worked"}` : "scheduleConfirmed";
  return ({ totalEffectiveSeconds: "total", extra35Seconds: "extra35", extra100Seconds: "extra100",
    ordinaryAfter68Seconds: "ordinaryTail", planned: "plannedNight", worked: "workedNight" } as Record<string, string>)[root] ?? root;
}
