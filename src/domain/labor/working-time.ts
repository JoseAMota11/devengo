import { z } from "zod";
import { laborParameters } from "../regulations/labor-rules";
import { l04Rules as rules } from "../regulations/l04-rules";
import { civilDate, money, schemaInvalid, tri } from "./contracts";
import { addDays, dayIndex } from "./dates";
import { calculated, confirmedZero, fact, invalidL04, issue, LaborDecimal, unavailable, valueOf } from "./l04-contracts";

const hour = 3600;
const day = 24 * hour;
const noon = rules.weeklyCloseHour * hour;
const morning = rules.daylightStartHour * hour;
const evening = rules.daylightEndHour * hour;
const threshold = rules.overtimeThresholdHours * hour;
const maxWeek = rules.standardWeekHours * hour;
const nationalDays = new Set<string>(rules.nationalHolidays);

const clock = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/);
const stamp = z.string().refine((value) => value.length === 19 && value[10] === "T"
  && civilDate.safeParse(value.slice(0, 10)).success && clock.safeParse(value.slice(11)).success);
const timeInterval = z.strictObject({ start: clock, end: clock });
const datedInterval = z.strictObject({ start: stamp, end: stamp });
const effectiveSeconds = z.int().min(0).max(7 * day);
const common = {
  weekStart: civilDate,
  assessedAt: stamp,
  salary: fact(money.refine((value) => value !== "0.00")),
  standardRegime: tri,
  exemptRole: tri,
  alternativeSchedule: tri,
  enhancedRateOrBanking: tri,
  defaultRest: tri,
  localDays: fact(z.array(civilDate).max(8)),
};
const entry = z.strictObject({
  date: civilDate,
  scheduled: fact(z.array(timeInterval)),
  worked: fact(z.array(timeInterval)),
});
const overtimeInput = z.discriminatedUnion("mode", [
  z.strictObject({ ...common, mode: z.literal("detailed"), days: z.array(entry).max(8) }),
  z.strictObject({ ...common, mode: z.literal("preclassified"),
    recordVerified: tri, excludedWork: tri, totalEffectiveSeconds: fact(effectiveSeconds),
    extra35Seconds: fact(effectiveSeconds), extra100Seconds: fact(effectiveSeconds),
    ordinaryAfter68Seconds: fact(effectiveSeconds),
  }),
]);
const nightInput = z.discriminatedUnion("mode", [
  z.strictObject({ ...common, mode: z.literal("no-night"), recordVerified: tri }),
  z.strictObject({ ...common, mode: z.literal("shift"),
    planned: fact(z.array(datedInterval)), worked: fact(z.array(datedInterval)),
    totalEffectiveSeconds: fact(effectiveSeconds), ordinaryVerified: tri,
  }),
]);

type WorkingCommon = Pick<z.output<typeof overtimeInput>, keyof typeof common>;
type Detailed = Extract<z.output<typeof overtimeInput>, { mode: "detailed" }>;
type Preclassified = Extract<z.output<typeof overtimeInput>, { mode: "preclassified" }>;
type Interval = { start: number; end: number };
type RawInterval = { start: string; end: string };
type CheckedInterval = Interval & { path: string };

function clockSeconds(text: string) {
  return Number(text.slice(0, 2)) * hour + Number(text.slice(3, 5)) * 60 + Number(text.slice(6, 8));
}

function stampSeconds(text: string) {
  return dayIndex(text.slice(0, 10)) * day + clockSeconds(text.slice(11));
}

export function workWeekDates(start: string) {
  return Array.from({ length: 8 }, (_, index) => addDays(start, index));
}

function weekStartSeconds(start: string) {
  return dayIndex(start) * day + noon;
}

function totalSeconds(intervals: Interval[]) {
  return intervals.reduce((total, { start, end }) => total + end - start, 0);
}

function overlaps(left: Interval, right: Interval) {
  return left.start < right.end && right.start < left.end;
}

function validateIntervals(raw: RawInterval[], path: string, convert: (entry: RawInterval) => Interval) {
  const intervals = raw.map((row, index) => ({ ...convert(row), path: `${path}.${index}` }))
    .sort((a, b) => a.start - b.start || a.end - b.end);
  let latestEnd = -Infinity;
  const issues = intervals.flatMap((row) => {
    if (row.end <= row.start) return [issue("interval-order", row.path)];
    const result = row.start < latestEnd ? [issue("overlapping-intervals", row.path)] : [];
    latestEnd = Math.max(latestEnd, row.end);
    return result;
  });
  return { intervals, issues };
}

function baseIssues(input: WorkingCommon) {
  const weekday = ((dayIndex(input.weekStart) + 4) % 7 + 7) % 7;
  const local = valueOf(input.localDays) ?? [];
  const dates = workWeekDates(input.weekStart);
  return [
    ...(weekday === 6 ? [] : [issue("week-start-saturday", "weekStart")]),
    ...local.flatMap((date, index) => dates.includes(date) && local.indexOf(date) === index
      ? [] : [issue("local-day-outside-or-duplicate", `localDays.${index}`)]),
  ];
}

function eligibility(input: WorkingCommon) {
  if (input.weekStart < rules.firstFullWeek || addDays(input.weekStart, 7) > rules.lastFullWeekEnd) {
    return unavailable("unsupported", "coverage", "weekStart");
  }
  if (input.exemptRole === "yes") return unavailable("unsupported", "art-150", "exemptRole");
  if (input.standardRegime === "no" || input.alternativeSchedule === "yes" || input.enhancedRateOrBanking === "yes") {
    return unavailable("unsupported", "schedule", input.standardRegime === "no"
      ? "standardRegime" : input.alternativeSchedule === "yes" ? "alternativeSchedule" : "enhancedRateOrBanking");
  }
  if (input.defaultRest === "no") return unavailable("unsupported", "alternate-weekly-rest", "defaultRest");
  const key = (["standardRegime", "exemptRole", "alternativeSchedule", "enhancedRateOrBanking", "defaultRest"] as const)
    .find((name) => input[name] === "unknown");
  if (key) return unavailable("unknown", "working-regime-unknown", key);
  if (stampSeconds(input.assessedAt) < weekStartSeconds(input.weekStart) + 7 * day) {
    return unavailable("unknown", "incomplete-week", "weekStart");
  }
  return null;
}

function workOverlap(input: WorkingCommon, worked: CheckedInterval[]) {
  const start = weekStartSeconds(input.weekStart);
  const intersection = (periods: Interval[]) => worked.find((row) => periods.some((period) => overlaps(row, period)));
  const holidayPeriods = (dates: string[]) => dates.map((date) => {
    const start = dayIndex(date) * day;
    return { start, end: start + day };
  });
  const local = valueOf(input.localDays);
  const found = [
    ["weekly-rest-work", intersection([{ start, end: start + rules.weeklyRestHours * hour }])],
    ["holiday-work", intersection(holidayPeriods(workWeekDates(input.weekStart).filter((date) => nationalDays.has(date))))],
    ["local-nonworking-day", intersection(holidayPeriods(local ?? []))],
  ] as const;
  const relevant = found.filter(([, interval]) => interval);
  const firstOverlap = relevant[0];
  if (firstOverlap) {
    return unavailable("unsupported", firstOverlap[0], firstOverlap[1]?.path, relevant.slice(1).map(([reason]) => reason));
  }
  return local === null && worked.length ? unavailable("unknown", "calendar-unknown", "localDays") : null;
}

function hourly(salary: string) {
  return new LaborDecimal(salary).div(laborParameters.dailySalaryDivisor).div(rules.standardDayHours);
}

function band(rate: string, seconds: number, hourlyRate: InstanceType<typeof LaborDecimal>) {
  const base = hourlyRate.times(seconds).div(hour);
  const grossAdditional = base.times(new LaborDecimal(1).plus(rate)).toFixed(2);
  const ordinaryRateEquivalent = base.toFixed(2);
  return { seconds, rate, ordinaryRateEquivalent, grossAdditional,
    premium: new LaborDecimal(grossAdditional).minus(ordinaryRateEquivalent).toFixed(2),
    roundedToZero: seconds > 0 && grossAdditional === "0.00" };
}

function overtimeResult(input: WorkingCommon, effective: number, extra35: number, extra100: number) {
  const salary = valueOf(input.salary);
  if (salary === null) return unavailable("unknown", "ordinary-rate-unknown", "salary");
  const rate = hourly(salary);
  const band35 = band(rules.lowerPremium, extra35, rate);
  const band100 = band(rules.upperPremium, extra100, rate);
  const gross = new LaborDecimal(band35.grossAdditional).plus(band100.grossAdditional).toFixed(2);
  const sum = (key: "ordinaryRateEquivalent" | "premium") => new LaborDecimal(band35[key]).plus(band100[key]).toFixed(2);
  return {
    status: "ok" as const, weekStart: input.weekStart, weekEnd: addDays(input.weekStart, 7),
    hourlyReference: rate.toFixed(2), effectiveSeconds: effective, ordinarySeconds: effective - extra35 - extra100,
    band35, band100, ordinaryRateEquivalent: sum("ordinaryRateEquivalent"), premium: sum("premium"),
    total: extra35 + extra100 ? calculated(gross, gross === "0.00") : confirmedZero("no-overtime"),
    quarterlyLimit: "not-assessed" as const,
  };
}

function calculateDetailed(input: Detailed) {
  const issues = baseIssues(input);
  const start = weekStartSeconds(input.weekStart);
  const assessed = stampSeconds(input.assessedAt);
  const seen = new Set<string>();
  const rows = input.days.map((row, index) => {
    const midnight = dayIndex(row.date) * day;
    const path = `days.${index}`;
    if (seen.has(row.date)) issues.push(issue("duplicate-date", `${path}.date`));
    seen.add(row.date);
    if (midnight + day <= start || midnight >= start + 7 * day) issues.push(issue("outside-week", `${path}.date`));
    const parse = (series: "scheduled" | "worked") => {
      const raw = valueOf(row[series]);
      if (raw === null) return null;
      const result = validateIntervals(raw, `${path}.${series}`, ({ start, end }) => ({
        start: midnight + clockSeconds(start),
        end: midnight + (end === "00:00:00" && start !== end ? day : clockSeconds(end)),
      }));
      issues.push(...result.issues);
      for (const interval of result.intervals) {
        if (interval.start < start || interval.end > start + 7 * day) issues.push(issue("outside-week", interval.path));
        if (series === "worked" && interval.end > assessed) issues.push(issue("actual-after-assessment", interval.path));
      }
      return result.intervals;
    };
    return { midnight, path, scheduled: parse("scheduled"), worked: parse("worked") };
  }).sort((a, b) => a.midnight - b.midnight);
  if (issues.length) return invalidL04(issues);

  const blocked = eligibility(input);
  if (blocked) return blocked;
  const overlap = workOverlap(input, rows.flatMap(({ worked }) => worked ?? []));
  if (overlap) return overlap;
  if (rows.length !== 8) return unavailable("unknown", "incomplete-week", "days");

  let elapsed = 0;
  let extra35 = 0;
  let extra100 = 0;
  let ordinaryTail = false;
  for (const [index, { midnight, path, scheduled, worked }] of rows.entries()) {
    if (!scheduled || !worked) return unavailable("unknown", "incomplete-week", `${path}.${scheduled ? "worked" : "scheduled"}`);
    const daylightEnd = index === 7 ? noon : evening;
    const plannedSeconds = index < 2 ? 0 : (index === 7 ? rules.saturdayHours : rules.standardDayHours) * hour;
    if (scheduled.some((row) => row.start < midnight + morning || row.end > midnight + daylightEnd)
      || totalSeconds(scheduled) !== plannedSeconds) return unavailable("unsupported", "schedule", `${path}.scheduled`);
    if (worked.some((row) => row.start < midnight + morning || row.end > midnight + evening)) {
      return unavailable("unsupported", "night-or-mixed-overtime-week", `${path}.worked`);
    }

    // By construction every supported overtime second follows a fully worked ordinary plan.
    const lastPlanned = scheduled.at(-1)?.end ?? midnight;
    const ordinaryWorked = worked.reduce((sum, row) => sum + scheduled.reduce((seconds, planned) =>
      seconds + Math.max(0, Math.min(row.end, planned.end) - Math.max(row.start, planned.start)), 0), 0);
    const excess = worked.reduce((sum, row) => sum + Math.max(0, row.end - Math.max(row.start, lastPlanned)), 0);
    if (ordinaryWorked + excess !== totalSeconds(worked) || (excess > 0 && ordinaryWorked !== plannedSeconds)) {
      return unavailable("unsupported", "schedule-deviation", `${path}.worked`);
    }
    elapsed += ordinaryWorked;
    ordinaryTail ||= ordinaryWorked > 0 && elapsed > threshold;
    const lower = Math.min(excess, Math.max(0, threshold - elapsed));
    extra35 += lower;
    extra100 += excess - lower;
    elapsed += excess;
  }
  if (ordinaryTail) return unavailable("unsupported", "ordinary-after-68", "days");
  return overtimeResult(input, elapsed, extra35, extra100);
}

function calculatePreclassified(input: Preclassified) {
  const issues = baseIssues(input);
  const total = valueOf(input.totalEffectiveSeconds);
  const lower = valueOf(input.extra35Seconds);
  const upper = valueOf(input.extra100Seconds);
  const ordinaryTail = valueOf(input.ordinaryAfter68Seconds);
  const inconsistent = () => invalidL04([issue("preclassified-inconsistent", "totalEffectiveSeconds")]);
  if (issues.length) return invalidL04(issues);
  if (total !== null && (lower ?? 0) + (upper ?? 0) + (ordinaryTail ?? 0) > total) return inconsistent();
  const local = valueOf(input.localDays);
  const isWorking = (date: string) => !nationalDays.has(date) && !local?.includes(date);
  const workingDays = workWeekDates(input.weekStart).slice(2, 7).filter(isWorking).length;
  const saturday = isWorking(addDays(input.weekStart, 7));
  const clean = input.excludedWork === "no";
  if (clean && total !== null) {
    const tail = Math.max(0, total - threshold);
    const maxOrdinary = (workingDays * rules.standardDayHours + (saturday ? rules.saturdayHours : 0)) * hour;
    const weekdayExtra = workingDays * (rules.daylightEndHour - rules.daylightStartHour - rules.standardDayHours) * hour;
    const saturdayExtra = saturday ? (rules.weeklyCloseHour - rules.daylightStartHour - rules.saturdayHours) * hour : 0;
    const knownExtra = (lower ?? 0) + (upper ?? 0);
    const saturdayCap = saturday ? rules.saturdayHours * hour : 0;
    if (total > maxOrdinary + weekdayExtra + saturdayExtra || knownExtra > weekdayExtra + saturdayExtra
      || (ordinaryTail ?? 0) > saturdayCap || (upper ?? 0) + (ordinaryTail ?? 0) > tail
      || (lower ?? 0) > Math.min(total, total > threshold ? weekdayExtra : threshold)
      || (upper !== null && ordinaryTail !== null && upper + ordinaryTail !== tail)) return inconsistent();
    if (lower !== null && upper !== null) {
      const ordinary = total - knownExtra;
      if (ordinary > maxOrdinary || (knownExtra > 0 && ordinary === 0) || (ordinaryTail ?? 0) > ordinary
        || (ordinary > workingDays * rules.standardDayHours * hour && ordinaryTail === 0 && upper > saturdayExtra)) {
        return inconsistent();
      }
    }
  }
  const blocked = eligibility(input);
  if (blocked) return blocked;
  if (input.excludedWork === "yes") return unavailable("unsupported", "preclassified-overlap", "excludedWork");
  if (!clean || input.recordVerified !== "yes" || total === null || lower === null || upper === null || ordinaryTail === null) {
    return unavailable("unknown", "preclassification-unverified", "recordVerified");
  }
  if (local === null && total > 0) return unavailable("unknown", "calendar-unknown", "localDays");
  if (ordinaryTail > 0) return unavailable("unsupported", "ordinary-after-68", "ordinaryAfter68Seconds");
  return overtimeResult(input, total, lower, upper);
}

export function calculateOvertime(raw: unknown) {
  const parsed = overtimeInput.safeParse(raw);
  if (!parsed.success) {
    if (typeof raw === "object" && raw && "mode" in raw && raw.mode === "detailed" && !("days" in raw)) {
      return invalidL04([issue("daily-detail-required", "days")]);
    }
    return schemaInvalid(parsed.error);
  }
  return parsed.data.mode === "detailed" ? calculateDetailed(parsed.data) : calculatePreclassified(parsed.data);
}

export function calculateNightShift(raw: unknown) {
  const parsed = nightInput.safeParse(raw);
  if (!parsed.success) return schemaInvalid(parsed.error);
  const input = parsed.data;
  const issues = baseIssues(input);
  if (input.mode === "no-night") {
    if (issues.length) return invalidL04(issues);
    const blocked = eligibility(input);
    if (blocked) return blocked;
    return input.recordVerified === "yes"
      ? { status: "ok" as const, nightPremium: confirmedZero("no-night-work") }
      : unavailable("unknown", "incomplete-shift", "recordVerified");
  }

  const start = weekStartSeconds(input.weekStart);
  const assessed = stampSeconds(input.assessedAt);
  const parse = (raw: RawInterval[] | null, path: string) => {
    if (raw === null) return null;
    const result = validateIntervals(raw, path, (row) => ({ start: stampSeconds(row.start), end: stampSeconds(row.end) }));
    issues.push(...result.issues);
    for (const interval of result.intervals) {
      if (interval.start < start || interval.end > start + 7 * day) issues.push(issue("outside-week", interval.path));
      if (path === "worked" && interval.end > assessed) issues.push(issue("actual-after-assessment", interval.path));
    }
    return result.intervals;
  };
  const planned = parse(valueOf(input.planned), "planned");
  const worked = parse(valueOf(input.worked), "worked");
  const reported = valueOf(input.totalEffectiveSeconds);
  if (worked && reported !== null && reported < totalSeconds(worked)) issues.push(issue("shift-exceeds-week", "totalEffectiveSeconds"));
  if (issues.length) return invalidL04(issues);
  const blocked = eligibility(input);
  if (blocked) return blocked;
  const overlap = workOverlap(input, worked ?? []);
  if (overlap) return overlap;
  if (!planned?.[0] || !worked?.[0] || reported === null || input.ordinaryVerified === "unknown") {
    return unavailable("unknown", "incomplete-shift", "worked");
  }
  const first = Math.min(planned[0].start, worked[0].start);
  const last = Math.max(planned.at(-1)!.end, worked.at(-1)!.end);
  const midnight = Math.floor(first / day) * day;
  const nightStart = midnight + (first - midnight < morning ? evening - day : evening);
  if (first < nightStart || last > nightStart + day - evening + morning) {
    return unavailable("unsupported", "mixed-shift", "worked");
  }
  // Compare effective unions so an adjacent split does not change the classification.
  const same = totalSeconds(planned) === totalSeconds(worked) && worked.every((row) =>
    planned.reduce((sum, other) => sum + Math.max(0, Math.min(row.end, other.end) - Math.max(row.start, other.start)), 0)
      === row.end - row.start);
  const workedSeconds = totalSeconds(worked);
  if (!same || workedSeconds > rules.standardDayHours * hour || reported > maxWeek || input.ordinaryVerified === "no") {
    return unavailable("unsupported", "night-overtime", "worked");
  }
  if (workedSeconds < rules.standardDayHours * hour) return unavailable("unsupported", "schedule", "worked");
  const salary = valueOf(input.salary);
  if (salary === null) return unavailable("unknown", "ordinary-rate-unknown", "salary");
  const rate = hourly(salary);
  const ordinaryRateEquivalent = rate.times(rules.standardDayHours).toFixed(2);
  const premium = rate.times(rules.standardDayHours).times(rules.nightPremium).toFixed(2);
  return { status: "ok" as const, hourlyReference: rate.toFixed(2), ordinaryRateEquivalent,
    nightPremium: calculated(premium, premium === "0.00"),
    grossShiftValue: new LaborDecimal(ordinaryRateEquivalent).plus(premium).toFixed(2) };
}
