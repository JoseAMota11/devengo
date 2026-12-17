import { expect, it } from "vitest";
import { deriveWorkingTime, emptyWorkDraft, workFieldForIssue, workScheduleTemplate } from "@/components/labor/working-time-form";

const assessment = "2026-03-01T12:00:00";

it("A01/A02: template requires confirmation, supplies eight slices and drops inactive inputs", () => {
  const draft = { ...emptyWorkDraft, weekStart: "2026-02-07", salary: "30,000", schedule: workScheduleTemplate("2026-02-07"),
    extra35: "invalid inactive", localDays: "", localConfirmed: true };
  expect(deriveWorkingTime(draft, assessment).input).toMatchObject({ mode: "detailed", days: [] });
  const result = deriveWorkingTime({ ...draft, scheduleConfirmed: true }, assessment);
  expect(result.input).toMatchObject({ mode: "detailed", salary: { value: "30000.00" } });
  expect(result.input?.mode === "detailed" && result.input.days).toHaveLength(8);
  expect(result.input).not.toHaveProperty("extra35Seconds");
});

it("A03/A04: known zero and fractional hours differ from empty and malformed fields", () => {
  const draft = { ...emptyWorkDraft, mode: "preclassified" as const, weekStart: "2026-02-07",
    total: "44.01", extra35: "0.01", extra100: "0", ordinaryTail: "" };
  expect(deriveWorkingTime(draft, assessment).input).toMatchObject({
    totalEffectiveSeconds: { value: 158436 }, extra35Seconds: { value: 36 },
    extra100Seconds: { value: 0 }, ordinaryAfter68Seconds: { state: "unknown" },
  });
  expect(deriveWorkingTime({ ...draft, extra35: "Infinity" }, assessment)).toMatchObject({ input: null, errors: { extra35: expect.any(String) } });
  expect(deriveWorkingTime(draft, assessment).errors).toEqual({});
});

it("A01/A08: malformed time maps to its visible row after edits", () => {
  const schedule = workScheduleTemplate("2026-02-07");
  schedule[2]!.worked = "07:00-24:00";
  const draft = { ...emptyWorkDraft, weekStart: "2026-02-07", schedule, scheduleConfirmed: true };
  expect(deriveWorkingTime(draft, assessment).errors).toHaveProperty(["days.2.worked"]);
  expect(workFieldForIssue("days.2.worked.0.end")).toBe("days.2.worked");
  schedule[2]!.worked = "07:00-11:00, 12:00-16:00";
  expect(deriveWorkingTime(draft, assessment).errors).toEqual({});
});

it("A03/A04: exact H:MM:SS accepts one second and rejects out-of-range duration", () => {
  const draft = { ...emptyWorkDraft, mode: "preclassified" as const, weekStart: "2026-02-07",
    total: "8:00:01", extra35: "0:00:01", extra100: "0", ordinaryTail: "0" };
  expect(deriveWorkingTime(draft, assessment).input).toMatchObject({ totalEffectiveSeconds: { value: 28801 }, extra35Seconds: { value: 1 } });
  expect(deriveWorkingTime({ ...draft, extra35: "168:00:01" }, assessment)).toMatchObject({ input: null, errors: { extra35: expect.any(String) } });
});

it("A01/A02: normalizes actual midnight intervals and rejects malformed active facts", () => {
  const raw = { ...emptyWorkDraft, mode: "shift" as const, weekStart: "2026-02-07", total: "44",
    plannedNight: "2026-02-09T22:00/2026-02-10T06:00", workedNight: "2026-02-09T22:00:00/2026-02-10T06:00:00" };
  expect(deriveWorkingTime(raw, assessment).input).toMatchObject({
    planned: { value: [{ start: "2026-02-09T22:00:00", end: "2026-02-10T06:00:00" }] },
  });
  const invalid = deriveWorkingTime({ ...raw, plannedNight: "2026-02-30T22:00/2026-03-01T06:00", workedNight: "invalid",
    salary: "0", localDays: "02-07" }, assessment);
  expect(invalid.input).toBeNull();
  expect(Object.keys(invalid.errors).sort()).toEqual(["localDays", "plannedNight", "salary", "workedNight"]);
  expect(deriveWorkingTime({ ...raw, mode: "no-night", plannedNight: "invalid" }, assessment).input).not.toHaveProperty("planned");
  expect(workFieldForIssue("ordinaryAfter68Seconds")).toBe("ordinaryTail");
  expect(workFieldForIssue("days")).toBe("scheduleConfirmed");
});

it("A02/A08: an inactive wage cannot prevent confirming a week without night work", () => {
  const draft = { ...emptyWorkDraft, mode: "no-night" as const, weekStart: "2026-02-07",
    salary: "invalid inactive wage", recordVerified: "yes" as const };
  expect(deriveWorkingTime(draft, assessment)).toMatchObject({
    input: { mode: "no-night", salary: { state: "unknown" }, recordVerified: "yes" }, errors: {},
  });
});

it("L04-IMPL-L2: missing night intervals remain unknown and issues locate the correct field", () => {
  const draft = { ...emptyWorkDraft, mode: "shift" as const, weekStart: "2026-02-07",
    workedNight: "2026-02-09T22:00/2026-02-10T06:00" };
  expect(deriveWorkingTime(draft, assessment).input).toMatchObject({
    planned: { state: "unknown" },
    worked: { state: "known", value: [{ start: "2026-02-09T22:00:00", end: "2026-02-10T06:00:00" }] },
  });
  expect(deriveWorkingTime({ ...draft, plannedNight: draft.workedNight, workedNight: "" }, assessment).input)
    .toMatchObject({ planned: { state: "known" }, worked: { state: "unknown" } });
  expect(workFieldForIssue("days.2.scheduled.0.start")).toBe("days.2.scheduled");
  expect(workFieldForIssue("planned")).toBe("plannedNight");
  expect(workFieldForIssue("worked")).toBe("workedNight");
  expect(workFieldForIssue("exemptRole")).toBe("exemptRole");
});
