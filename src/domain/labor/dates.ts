// Civil-date arithmetic for LAB-FECHA (D-03). Dates are ISO "YYYY-MM-DD" strings.
// UTC is used only as a calendar for day arithmetic; no time zone offsets are applied.

const DAY_MS = 86_400_000;

function parts(date: string) {
  return [Number(date.slice(0, 4)), Number(date.slice(5, 7)), Number(date.slice(8, 10))] as const;
}

function format(year: number, month: number, day: number) {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function toEpoch(date: string) {
  const [year, month, day] = parts(date);
  const value = new Date(0);
  value.setUTCFullYear(year, month - 1, day);
  return value.getTime();
}

export function addDays(date: string, days: number) {
  const value = new Date(toEpoch(date) + days * DAY_MS);
  return format(value.getUTCFullYear(), value.getUTCMonth() + 1, value.getUTCDate());
}

export function daysInMonth(year: number, month: number) {
  return [31, isLeap(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]!;
}

function isLeap(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function monthStart(date: string) {
  return `${date.slice(0, 7)}-01`;
}

export function monthEnd(date: string) {
  const [year, month] = parts(date);
  return format(year, month, daysInMonth(year, month));
}

export function dayIndex(date: string) {
  return Math.round(toEpoch(date) / DAY_MS);
}

export type Anniversary = { adjusted: string; overflow: string; ambiguous: boolean };

// Anniversary of `start` after `months` months. When the start day does not exist in the target
// month, `adjusted` is the last day of that month and `overflow` carries the extra days forward.
export function anniversary(start: string, months: number): Anniversary {
  const [year, month, day] = parts(start);
  const index = year * 12 + month - 1 + months;
  const targetYear = Math.floor(index / 12);
  const targetMonth = index % 12 + 1;
  const last = daysInMonth(targetYear, targetMonth);
  if (day <= last) {
    const date = format(targetYear, targetMonth, day);
    return { adjusted: date, overflow: date, ambiguous: false };
  }
  const adjusted = format(targetYear, targetMonth, last);
  return { adjusted, overflow: addDays(adjusted, day - last), ambiguous: true };
}

export type ThresholdPosition = "before" | "exact" | "after" | "ambiguous";

// Position of a last day `end` against the N-month threshold counted from `start`.
// "N months exact" means end + 1 day = anniversary(N). The ambiguity window is
// [adjusted - 1 day, overflow - 1 day] (LAB-FECHA).
export function thresholdPosition(start: string, end: string, months: number): ThresholdPosition {
  const { adjusted, overflow, ambiguous } = anniversary(start, months);
  if (ambiguous && end >= addDays(adjusted, -1) && end <= addDays(overflow, -1)) return "ambiguous";
  const next = addDays(end, 1);
  if (next < adjusted) return "before";
  if (next === adjusted) return "exact";
  return "after";
}
