import { describe, expect, it } from "vitest";
import { calculateNightShift, calculateOvertime } from "@/domain/labor/working-time";

const hour = 3600;
const known = <T,>(value: T) => ({ state: "known", value });
const times = (...ranges: string[]) => known(ranges.map((range) => {
  const [start = "", end = ""] = range.split("/");
  return { start: start.length === 5 ? start + ":00" : start, end: end.length === 5 ? end + ":00" : end };
}));
const common = {
  weekStart: "2026-02-07", assessedAt: "2026-02-28T12:00:00",
  salary: known("30000.00"), standardRegime: "yes", exemptRole: "no",
  alternativeSchedule: "no", enhancedRateOrBanking: "no", defaultRest: "yes",
  localDays: known([] as string[]),
};
function detailed() {
  return {
    ...common,
    mode: "detailed",
    days: Array.from({ length: 8 }, (_, index) => {
      const scheduled = index < 2 ? times() : index === 7 ? times("07:00/11:00") : times("07:00/11:00", "12:00/16:00");
      return { date: `2026-02-${String(index + 7).padStart(2, "0")}`, scheduled, worked: scheduled };
    }),
  };
}
function pre(total: number, rate35: number, rate100: number, ordinaryTail: number) {
  return { ...common, mode: "preclassified", recordVerified: "yes", excludedWork: "no",
    totalEffectiveSeconds: known(total * hour), extra35Seconds: known(rate35 * hour),
    extra100Seconds: known(rate100 * hour), ordinaryAfter68Seconds: known(ordinaryTail * hour) };
}
function threshold(end: string, friday = "20:00") {
  const report = detailed();
  for (let index = 2; index < 7; index++) report.days[index]!.worked = times("07:00/11:00", `12:00/${index === 6 ? friday : "21:00"}`);
  report.days[7]!.worked = times(`07:00/${end}`);
  return report;
}
function night() {
  const shift = known([{ start: "2026-02-09T22:00:00", end: "2026-02-10T06:00:00" }]);
  return { ...common, mode: "shift", planned: shift, worked: shift, totalEffectiveSeconds: known(44 * hour), ordinaryVerified: "yes" };
}

describe("covered overtime and the Saturday week", () => {
  it("W01/W03/W04: calculates extra despite a shorter ordinary day elsewhere", () => {
    const report = detailed();
    expect(calculateOvertime(report)).toMatchObject({ status: "ok", total: { amount: "0.00", state: "confirmed-zero" } });
    report.days[2]!.worked = times("07:00/11:00", "12:00/17:00");
    report.days[7]!.worked = times("07:00/10:00");
    expect(calculateOvertime(report)).toMatchObject({ status: "ok", effectiveSeconds: 44 * hour, total: { amount: "212.44" } });
    report.days[2]!.worked = times("07:00/11:00", "12:00/14:00");
    report.days[3]!.worked = times("07:00/11:00", "12:00/18:00");
    report.days[7]!.worked = times("07:00/11:00");
    expect(calculateOvertime(report)).toMatchObject({ total: { amount: "424.88" } });
  });

  it.each(["10:00/11:00", "10:59/11:00"])("M1: partial ordinary day plus extension (%s)", (morning) => {
    const report = detailed();
    report.days[2]!.worked = times(morning, "12:00/19:00");
    expect(calculateOvertime(report)).toMatchObject({ status: "unsupported", reason: "schedule-deviation" });
    report.days[2]!.worked = times(morning, "12:00/16:00");
    expect(calculateOvertime(report)).toMatchObject({ status: "ok", total: { state: "confirmed-zero" } });
  });

  it("M1: one minute of scheduled work followed by five hours of extension is excluded", () => {
    const report = detailed();
    report.days[2]!.worked = times("15:59/21:00");
    expect(calculateOvertime(report)).toMatchObject({ status: "unsupported", reason: "schedule-deviation" });
  });

  it.each([["10:59", 0, "5098.62"], ["11:00", 0, "5098.62"], ["11:00:01", 1, "5098.71"],
    ["11:01", 60, "5103.87"], ["12:00", 3600, "5413.35"]] as const)("H05–H08: exact threshold at %s", (end, seconds, amount) => {
    expect(calculateOvertime(threshold(end))).toMatchObject({
      status: "ok", band100: { seconds }, band35: { grossAdditional: "5098.62" }, total: { amount },
    });
  });

  it("H10: excludes actual ordinary time after 68 in either mode", () => {
    expect(calculateOvertime(threshold("11:00", "21:00"))).toMatchObject({ status: "unsupported", reason: "ordinary-after-68" });
    expect(calculateOvertime(pre(69, 25, 0, 1))).toMatchObject({ status: "unsupported", reason: "ordinary-after-68" });
  });

  it.each([pre(74, 30, 0, 6), { ...pre(69, 29, 0, 1), localDays: known(["2026-02-14"]) },
    pre(70, 31, 0, 2), pre(70, 24, 2, 0), pre(69, 24, 0, 0), pre(44, 45, 0, 0)])("M2 / W21: rejects impossible preclassified records %#", (input) => {
    expect(calculateOvertime(input)).toMatchObject({ status: "invalid", issues: [{ code: "preclassified-inconsistent" }] });
  });

  it("W19/W20/H15: distinguishes evidence, quantified zero and excluded overlap", () => {
    expect(calculateOvertime(pre(69, 24, 1, 0))).toMatchObject({ total: { amount: "5413.35" } });
    expect(calculateOvertime(pre(0, 0, 0, 0))).toMatchObject({ total: { state: "confirmed-zero" } });
    expect(calculateOvertime({ ...pre(44, 0, 0, 0), recordVerified: "unknown" })).toMatchObject({ reason: "preclassification-unverified" });
    expect(calculateOvertime({ ...pre(69, 25, 0, 1), excludedWork: "yes" })).toMatchObject({ reason: "preclassified-overlap" });
  });

  it("W05–W09: rejects incomplete reports and assigns Sunday to actual rest", () => {
    const report = detailed();
    expect(calculateOvertime({ ...report, days: report.days.slice(1) })).toMatchObject({ status: "unknown", reason: "incomplete-week" });
    expect(calculateOvertime({ ...common, mode: "detailed", total: 44 })).toMatchObject({ status: "invalid" });
    report.days[1]!.worked = times("07:00/13:00");
    expect(calculateOvertime(report)).toMatchObject({ reason: "weekly-rest-work" });
    report.days[1]!.worked = times();
    report.days[7]!.worked = times("07:00/12:00:01");
    expect(calculateOvertime(report)).toMatchObject({ status: "invalid", issues: [{ code: "outside-week" }] });
  });

  it("W10–W17: honors calendar, rest, alternate regime and contradictions", () => {
    const report = detailed();
    expect(calculateOvertime({ ...report, localDays: known(["2026-02-09"]) })).toMatchObject({ reason: "local-nonworking-day" });
    expect(calculateOvertime({ ...report, localDays: { state: "unknown" } })).toMatchObject({ reason: "calendar-unknown" });
    expect(calculateOvertime({ ...report, defaultRest: "no" })).toMatchObject({ reason: "alternate-weekly-rest" });
    expect(calculateOvertime({ ...report, exemptRole: "yes" })).toMatchObject({ reason: "art-150" });
    expect(calculateOvertime({ ...report, alternativeSchedule: "yes" })).toMatchObject({ reason: "schedule" });
    report.days[2]!.worked = times("07:00/11:00", "11:59/16:00");
    expect(calculateOvertime(report)).toMatchObject({ reason: "schedule-deviation" });
    report.days[2]!.worked = times("07:00/13:00", "12:00/16:00");
    expect(calculateOvertime(report)).toMatchObject({ status: "invalid" });
  });

  it("W18/W26/L1: applies coverage, assessment and a positive rounded-zero band", () => {
    expect(calculateOvertime({ ...pre(0, 0, 0, 0), weekStart: "2026-12-26", assessedAt: "2027-01-03T12:00:00" })).toMatchObject({ reason: "coverage" });
    expect(calculateOvertime({ ...threshold("11:01"), assessedAt: "2026-02-14T11:59:59" })).toMatchObject({ reason: "incomplete-week" });
    expect(calculateOvertime({ ...threshold("11:01"), assessedAt: "2026-02-14T11:00:00" })).toMatchObject({ issues: [{ code: "actual-after-assessment" }] });
    expect(calculateOvertime({ ...pre(8, 0, 0, 0), salary: known("1000.00"), extra35Seconds: known(1) }))
      .toMatchObject({ total: { state: "calculated", amount: "0.00", roundedToZero: true } });
  });

  it("H11–H14/L1: values an ordinary night shift and prioritizes actual holiday/rest overlaps", () => {
    expect(calculateNightShift(night())).toMatchObject({ status: "ok", ordinaryRateEquivalent: "1258.92", nightPremium: { amount: "188.84" }, grossShiftValue: "1447.76" });
    expect(calculateNightShift({ ...common, mode: "no-night", recordVerified: "yes" })).toMatchObject({ nightPremium: { state: "confirmed-zero" } });
    expect(calculateNightShift({ ...night(), totalEffectiveSeconds: known(7 * hour) })).toMatchObject({ status: "invalid" });
    expect(calculateNightShift({ ...night(), ordinaryVerified: "no" })).toMatchObject({ reason: "night-overtime" });
    const short = known([{ start: "2026-02-12T21:00:00", end: "2026-02-13T00:00:00" }]);
    expect(calculateNightShift({ ...night(), planned: short, worked: short, localDays: known(["2026-02-13"]) })).toMatchObject({ reason: "schedule" });
    expect(calculateNightShift({ ...night(), localDays: known(["2026-02-10"]) })).toMatchObject({ reason: "local-nonworking-day" });
  });
});

it("W02/W11/W12/W24: holiday work, moved dates, unworked holidays and coincident rest", () => {
  const regular = detailed();
  for (let index = 2; index < 7; index++) regular.days[index]!.worked = times("07:00/11:00", "12:00/18:00");
  expect(calculateOvertime(regular)).toMatchObject({ effectiveSeconds: 54 * hour, total: { amount: "2124.42" } });

  const shiftedWeek = (start: string) => {
    const report = detailed();
    report.weekStart = start;
    report.assessedAt = "2026-12-31T12:00:00";
    report.days = report.days.map((row, index) => {
      const date = new Date(Date.parse(start + "T12:00:00Z") + index * 86400000).toISOString().slice(0, 10);
      return { ...row, date };
    });
    return report;
  };
  const holiday = shiftedWeek("2026-02-21");
  expect(calculateOvertime(holiday)).toMatchObject({ reason: "holiday-work" });
  holiday.days[2]!.worked = times();
  holiday.days[6]!.worked = times();
  holiday.days[3]!.worked = times("07:00/11:00", "12:00/17:00");
  expect(calculateOvertime(holiday)).toMatchObject({ effectiveSeconds: 29 * hour, total: { amount: "212.44" } });
  const january = shiftedWeek("2026-01-03");
  january.days[2]!.worked = times();
  january.days[3]!.worked = times("07:00/11:00", "12:00/17:00");
  expect(calculateOvertime(january)).toMatchObject({ total: { amount: "212.44" } });
  const august = shiftedWeek("2026-08-15");
  august.days[1]!.worked = times("07:00/08:00");
  expect(calculateOvertime(august)).toMatchObject({ reason: "weekly-rest-work", secondary: ["holiday-work"] });
});

it("W05/W13–W18: distinguishes malformed geometry from unknown or excluded facts", () => {
  expect(calculateOvertime({ ...detailed(), weekStart: "2026-02-08", localDays: known(["2026-03-01"]) }))
    .toMatchObject({ status: "invalid", issues: expect.arrayContaining([
      { code: "week-start-saturday", path: "weekStart" }, { code: "local-day-outside-or-duplicate", path: "localDays.0" },
    ]) });
  expect(calculateOvertime({ ...detailed(), standardRegime: "unknown" })).toMatchObject({ reason: "working-regime-unknown" });
  expect(calculateOvertime({ ...detailed(), salary: { state: "unknown" } })).toMatchObject({ reason: "ordinary-rate-unknown" });
  expect(calculateOvertime({ ...detailed(), enhancedRateOrBanking: "yes" })).toMatchObject({ reason: "schedule" });
  expect(calculateOvertime({ ...detailed(), standardRegime: "no" })).toMatchObject({ reason: "schedule" });
  const report = detailed();
  report.days[0]!.date = report.days[1]!.date;
  expect(calculateOvertime(report)).toMatchObject({ status: "invalid", issues: [{ code: "duplicate-date" }] });
  const backwards = detailed();
  backwards.days[2]!.worked = times("11:00/10:00");
  expect(calculateOvertime(backwards)).toMatchObject({ issues: [{ code: "interval-order" }] });
  backwards.days[2]!.worked = times("10:00/00:00:00");
  expect(calculateOvertime(backwards)).toMatchObject({ reason: "night-or-mixed-overtime-week" });
  backwards.days[2]!.scheduled = times("07:00/11:00");
  expect(calculateOvertime(backwards)).toMatchObject({ reason: "schedule" });
  expect(calculateOvertime({ ...detailed(), days: detailed().days.map((row, i) => i === 2 ? { ...row, scheduled: { state: "unknown" } } : row) }))
    .toMatchObject({ reason: "incomplete-week" });
  expect(calculateOvertime({ ...detailed(), days: detailed().days.map((row, i) => i === 2 ? { ...row, worked: { state: "unknown" } } : row) }))
    .toMatchObject({ reason: "incomplete-week" });
});

it.each([
  [pre(80, 30, 12, 0), "invalid"], [pre(40, 0, 1, 0), "invalid"],
  [pre(20, 20, 0, 0), "invalid"], [pre(50, 10, 0, 1), "invalid"],
  [pre(70, 24, 2, 0), "invalid"], [pre(70, 26, 2, 0), "invalid"],
  [pre(69, 28, 0, 1), "unsupported"],
  [{ ...pre(44, 0, 0, 0), localDays: { state: "unknown" } }, "unknown"],
  [{ ...pre(44, 0, 0, 0), totalEffectiveSeconds: { state: "unknown" } }, "unknown"],
  [{ ...pre(44, 0, 0, 0), extra35Seconds: { state: "unknown" } }, "unknown"],
  [{ ...pre(44, 0, 0, 0), extra100Seconds: { state: "unknown" } }, "unknown"],
  [{ ...pre(44, 0, 0, 0), ordinaryAfter68Seconds: { state: "unknown" } }, "unknown"],
] as const)("W19–W22: basic and clean-context bounds %#", (input, status) => {
  expect(calculateOvertime(input)).toMatchObject({ status });
});

it("H12–H14: checks mixed, insufficient report, invalid intervals and night extension", () => {
  const fixed = night();
  const mixed = known([{ start: "2026-02-09T16:00:00", end: "2026-02-10T00:00:00" }]);
  expect(calculateNightShift({ ...fixed, worked: mixed, planned: mixed })).toMatchObject({ reason: "mixed-shift" });
  const rests = known([{ start: "2026-02-08T22:00:00", end: "2026-02-09T06:00:00" }]);
  expect(calculateNightShift({ ...fixed, worked: rests, planned: rests })).toMatchObject({ reason: "weekly-rest-work" });
  expect(calculateNightShift({ ...fixed, assessedAt: "2026-02-09T12:00:00" })).toMatchObject({ issues: [{ code: "actual-after-assessment" }] });
  const wrongWeek = known([{ start: "2026-02-06T22:00:00", end: "2026-02-07T06:00:00" }]);
  expect(calculateNightShift({ ...fixed, worked: wrongWeek })).toMatchObject({ issues: [{ code: "outside-week" }] });
  expect(calculateNightShift({ ...fixed, totalEffectiveSeconds: { state: "unknown" } })).toMatchObject({ reason: "incomplete-shift" });
  expect(calculateNightShift({ ...fixed, totalEffectiveSeconds: known(45 * hour) })).toMatchObject({ reason: "night-overtime" });
  expect(calculateNightShift({ ...fixed, worked: { state: "unknown" } })).toMatchObject({ reason: "incomplete-shift" });
  expect(calculateNightShift({ ...fixed, planned: { state: "unknown" } })).toMatchObject({ reason: "incomplete-shift" });
  expect(calculateNightShift({ ...fixed, ordinaryVerified: "unknown" })).toMatchObject({ reason: "incomplete-shift" });
  expect(calculateNightShift({ ...fixed, worked: known([{ start: "2026-02-09T21:30:00", end: "2026-02-10T05:30:00" }]) }))
    .toMatchObject({ reason: "night-overtime" });
  expect(calculateNightShift({ ...fixed, salary: { state: "unknown" } })).toMatchObject({ reason: "ordinary-rate-unknown" });
  expect(calculateNightShift({ ...common, mode: "no-night", recordVerified: "unknown" })).toMatchObject({ reason: "incomplete-shift" });
  expect(calculateNightShift({ ...common, mode: "no-night", recordVerified: "yes", defaultRest: "no" })).toMatchObject({ reason: "alternate-weekly-rest" });
  expect(calculateNightShift({ ...common, mode: "no-night", recordVerified: "yes", weekStart: "2026-02-08" })).toMatchObject({ status: "invalid" });
  expect(calculateNightShift({ ...fixed, worked: known([{ start: "2026-02-09T25:00:00", end: "2026-02-10T05:30:00" }]) }))
    .toMatchObject({ status: "invalid" });
});
