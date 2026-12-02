import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

function load(path, replace = (value) => value) {
  const source = replace(fs.readFileSync(path, "utf8"));
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
}

const registry = await load("src/lib/ai-curriculum-registry.ts");
const scheduler = await load("src/lib/ai-schedule-feasibility.ts", (source) =>
  source.replace(
    'import { curriculumRequiredPeriods, type AiClassCurriculum } from "./ai-curriculum-registry";',
    "const curriculumRequiredPeriods = (course) => course.chapters.reduce((total, item) => total + item.theoryPeriods + item.practicalPeriods, 0);",
  ),
);
assert.deepEqual(registry.AI_CURRICULUM_GRADES, [
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
]);
assert.equal(registry.aiClassCurricula.length, 10);
for (const course of registry.aiClassCurricula) {
  assert.equal(course.reviewStatus, "draft_pending_academic_approval");
  assert.ok(course.chapters.length >= 6, `Class ${course.grade} needs chapters`);
  assert.ok(registry.curriculumRequiredPeriods(course) > 0, `Class ${course.grade} needs periods`);
}
const class3 = registry.curriculumForGrade("3");
const class12 = registry.curriculumForGrade("12");
const ample = scheduler.assessAiScheduleFeasibility(class3, {
  ...scheduler.standardIndianSession(2027),
  teachingWeekdays: [1, 2, 3, 4, 5],
  periodsPerWeek: 2,
  periodMinutes: 35,
  unavailableDates: [],
  contingencyPercent: 15,
});
assert.equal(ample.feasible, true);
const class12Ample = scheduler.assessAiScheduleFeasibility(class12, {
  ...scheduler.standardIndianSession(2027),
  teachingWeekdays: [1, 2, 3, 4, 5],
  periodsPerWeek: 3,
  periodMinutes: 45,
  unavailableDates: [],
  contingencyPercent: 15,
});
assert.equal(class12Ample.feasible, true);
const short = scheduler.assessAiScheduleFeasibility(class3, {
  sessionStart: "2027-04-01",
  sessionEnd: "2027-04-30",
  teachingWeekdays: [1],
  periodsPerWeek: 1,
  periodMinutes: 35,
  unavailableDates: [],
  contingencyPercent: 15,
});
assert.equal(short.feasible, false);
assert.ok(short.shortfallPeriods > 0);
assert.equal(
  short.totalRequiredPeriods - short.availablePeriods,
  short.shortfallPeriods,
  "shortfall must account for every unscheduled period",
);
const shortTimetable = scheduler.generateAiTimetable(class3, {
  sessionStart: "2027-04-01",
  sessionEnd: "2027-04-30",
  teachingWeekdays: [1],
  periodsPerWeek: 1,
  periodMinutes: 35,
  unavailableDates: [],
  contingencyPercent: 15,
});
assert.equal(shortTimetable.periods.length, short.totalRequiredPeriods);
assert.equal(
  shortTimetable.periods.filter((period) => period.status === "unscheduled").length,
  short.shortfallPeriods,
);
const decemberToMarch = scheduler.assessAiScheduleFeasibility(class3, {
  sessionStart: "2026-12-01",
  sessionEnd: "2027-03-31",
  teachingWeekdays: [1, 2, 3, 4, 5],
  periodsPerWeek: 1,
  periodMinutes: 40,
  unavailableDates: [],
  contingencyPercent: 15,
});
assert.equal(
  decemberToMarch.availablePeriods,
  18,
  "a December–March one-period/week preview must not be converted to an April–March year",
);
assert.equal(decemberToMarch.feasible, false);
assert.throws(() =>
  scheduler.calculateAvailableAiPeriods({
    ...scheduler.standardIndianSession(2027),
    teachingWeekdays: [],
    periodsPerWeek: 1,
    periodMinutes: 35,
    unavailableDates: [],
    contingencyPercent: 15,
  }),
);
console.log(
  "PASS: Classes 3–12 draft curriculum registry and feasibility engine enforce the grade range; Class 3/Class 12 feasible schedules pass, December–March dates remain exact, and insufficient time reports every unscheduled period.",
);
