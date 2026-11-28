import { curriculumRequiredPeriods, type AiClassCurriculum } from "./ai-curriculum-registry";

export type AiScheduleInputs = {
  sessionStart: string;
  sessionEnd: string;
  teachingWeekdays: readonly number[];
  periodsPerWeek: number;
  periodMinutes: number;
  unavailableDates: readonly string[];
  contingencyPercent: number;
};

export type AiScheduleFeasibility = {
  availablePeriods: number;
  requiredPeriods: number;
  contingencyPeriods: number;
  totalRequiredPeriods: number;
  availableMinutes: number;
  requiredMinutes: number;
  shortfallPeriods: number;
  feasible: boolean;
  recommendations: string[];
};

export type AiTimetablePeriod = {
  lessonNumber: number;
  chapterNumber: number | null;
  kind: "chapter" | "contingency";
  scheduledOn: string | null;
  status: "scheduled" | "unscheduled";
};

const dayMs = 86_400_000;
function parseDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw new Error("A valid ISO date is required.");
  return date;
}

export function standardIndianSession(startYear: number) {
  return { sessionStart: `${startYear}-04-01`, sessionEnd: `${startYear + 1}-03-31` };
}

export function calculateAvailableAiPeriods(input: AiScheduleInputs) {
  if (!Number.isInteger(input.periodsPerWeek) || input.periodsPerWeek < 1)
    throw new Error("At least one AI period per week is required.");
  if (!Number.isInteger(input.periodMinutes) || input.periodMinutes < 15)
    throw new Error("AI period duration must be at least 15 minutes.");
  const start = parseDate(input.sessionStart);
  const end = parseDate(input.sessionEnd);
  if (end < start) throw new Error("The academic session end must be after the start.");
  const weekdays = new Set(input.teachingWeekdays);
  if (!weekdays.size) throw new Error("Select at least one teaching weekday.");
  return selectAvailableAiDates(input).length;
}

export function selectAvailableAiDates(input: AiScheduleInputs): string[] {
  if (!Number.isInteger(input.periodsPerWeek) || input.periodsPerWeek < 1)
    throw new Error("At least one AI period per week is required.");
  if (!Number.isInteger(input.periodMinutes) || input.periodMinutes < 15)
    throw new Error("AI period duration must be at least 15 minutes.");
  const start = parseDate(input.sessionStart);
  const end = parseDate(input.sessionEnd);
  if (end < start) throw new Error("The academic session end must be after the start.");
  const weekdays = new Set(input.teachingWeekdays);
  if (!weekdays.size) throw new Error("Select at least one teaching weekday.");
  const unavailable = new Set(input.unavailableDates);
  const dates: string[] = [];
  const periodsInWeek = new Map<string, number>();
  for (let current = new Date(start); current <= end; current = new Date(current.getTime() + dayMs)) {
    const date = current.toISOString().slice(0, 10);
    const daysFromSunday = current.getUTCDay();
    const sunday = new Date(current.getTime() - daysFromSunday * dayMs).toISOString().slice(0, 10);
    const used = periodsInWeek.get(sunday) ?? 0;
    if (weekdays.has(current.getUTCDay()) && !unavailable.has(date) && used < input.periodsPerWeek) {
      dates.push(date);
      periodsInWeek.set(sunday, used + 1);
    }
  }
  return dates;
}

export function assessAiScheduleFeasibility(
  curriculum: AiClassCurriculum,
  input: AiScheduleInputs,
): AiScheduleFeasibility {
  if (input.contingencyPercent < 0 || input.contingencyPercent > 40)
    throw new Error("Contingency must be between 0% and 40%.");
  const availablePeriods = calculateAvailableAiPeriods(input);
  const requiredPeriods = curriculumRequiredPeriods(curriculum);
  const contingencyPeriods = Math.ceil((requiredPeriods * input.contingencyPercent) / 100);
  const totalRequiredPeriods = requiredPeriods + contingencyPeriods;
  const shortfallPeriods = Math.max(0, totalRequiredPeriods - availablePeriods);
  const feasible = shortfallPeriods === 0;
  const recommendations = feasible
    ? ["The selected curriculum fits the available AI teaching time, including contingency."]
    : [
        `Add at least ${shortfallPeriods} AI teaching period${shortfallPeriods === 1 ? "" : "s"}.`,
        "Increase AI periods per week or period duration where the school approves it.",
        "Schedule approved additional AI practical sessions before moving optional enrichment.",
        "Do not remove mandatory chapters or mark the curriculum complete without an approved adjustment.",
      ];
  return {
    availablePeriods,
    requiredPeriods,
    contingencyPeriods,
    totalRequiredPeriods,
    availableMinutes: availablePeriods * input.periodMinutes,
    requiredMinutes: totalRequiredPeriods * input.periodMinutes,
    shortfallPeriods,
    feasible,
    recommendations,
  };
}

export function generateAiTimetable(
  curriculum: AiClassCurriculum,
  input: AiScheduleInputs,
): { feasibility: AiScheduleFeasibility; periods: AiTimetablePeriod[] } {
  const feasibility = assessAiScheduleFeasibility(curriculum, input);
  const dates = selectAvailableAiDates(input);
  const requiredPeriods: Array<Pick<AiTimetablePeriod, "chapterNumber" | "kind">> = [];
  for (const chapter of curriculum.chapters) {
    for (let index = 0; index < chapter.theoryPeriods + chapter.practicalPeriods; index++) {
      requiredPeriods.push({ chapterNumber: chapter.number, kind: "chapter" });
    }
  }
  for (let index = 0; index < feasibility.contingencyPeriods; index++) {
    requiredPeriods.push({ chapterNumber: null, kind: "contingency" });
  }
  return {
    feasibility,
    periods: requiredPeriods.map((period, index) => ({
      lessonNumber: index + 1,
      ...period,
      scheduledOn: dates[index] ?? null,
      status: dates[index] ? "scheduled" : "unscheduled",
    })),
  };
}
