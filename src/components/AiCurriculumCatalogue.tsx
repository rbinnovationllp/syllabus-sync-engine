import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { aiClassCurricula, curriculumRequiredPeriods } from "@/lib/ai-curriculum-registry";
import { assessAiScheduleFeasibility } from "@/lib/ai-schedule-feasibility";
import { saveAiSchoolSession, saveAiTimetable } from "@/lib/ai-programme.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type SavedPeriod = {
  lesson_number: number;
  chapter_number: number | null;
  lesson_kind: "chapter" | "contingency";
  scheduled_on: string | null;
  status: "scheduled" | "unscheduled";
};
type SavedSchedule = {
  id: string;
  session_id: string;
  grade: number;
  section_name: string;
  periods_per_week: number;
  period_minutes: number;
  teaching_weekdays: number[];
  unavailable_dates: string[];
  ai_timetable_periods: SavedPeriod[];
};
type SavedSession = { id: string; name: string; starts_on: string; ends_on: string };

const weekdays = [
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
  { value: 0, label: "Sunday" },
] as const;

export function AiCurriculumCatalogue({
  canManage,
  sessions,
  schedules,
  onSaved,
}: {
  canManage: boolean;
  sessions: SavedSession[];
  schedules: SavedSchedule[];
  onSaved: () => Promise<unknown>;
}) {
  const saveSession = useServerFn(saveAiSchoolSession);
  const saveTimetable = useServerFn(saveAiTimetable);
  const [selectedGrade, setSelectedGrade] = useState("3");
  const [selectedSessionId, setSelectedSessionId] = useState("");
  const [sessionName, setSessionName] = useState("AI Classes 2026–27");
  const [sessionStart, setSessionStart] = useState("2026-04-01");
  const [sessionEnd, setSessionEnd] = useState("2027-03-31");
  const [sectionName, setSectionName] = useState("");
  const [periodsPerWeek, setPeriodsPerWeek] = useState(1);
  const [periodMinutes, setPeriodMinutes] = useState(40);
  const [teachingWeekdays, setTeachingWeekdays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [unavailableDatesText, setUnavailableDatesText] = useState("");
  const [saving, setSaving] = useState(false);
  const course =
    aiClassCurricula.find((item) => item.grade === selectedGrade) ?? aiClassCurricula[0];
  const selectedSession = sessions.find((item) => item.id === selectedSessionId);
  const unavailableDates = useMemo(
    () => [
      ...new Set(
        unavailableDatesText.split(/[\s,]+/).filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value)),
      ),
    ],
    [unavailableDatesText],
  );
  // A preview must use the date range the administrator can see. Previously an
  // unsaved December–March range was silently converted to April–March from its
  // start year, which made a 17-week entry appear to have 53 available periods.
  const effectiveSession = selectedSession ?? {
    name: `${sessionName} (not yet saved)`,
    starts_on: sessionStart,
    ends_on: sessionEnd,
  };
  const scheduleInput = useMemo(
    () => ({
      sessionStart: effectiveSession.starts_on,
      sessionEnd: effectiveSession.ends_on,
      teachingWeekdays,
      periodsPerWeek: Math.max(1, periodsPerWeek),
      periodMinutes: Math.max(15, periodMinutes),
      unavailableDates,
      contingencyPercent: 15,
    }),
    [
      effectiveSession.ends_on,
      effectiveSession.starts_on,
      periodMinutes,
      periodsPerWeek,
      teachingWeekdays,
      unavailableDates,
    ],
  );
  const feasibility = useMemo(
    () => assessAiScheduleFeasibility(course, scheduleInput),
    [course, scheduleInput],
  );
  const savedSchedule = schedules.find(
    (item) =>
      item.session_id === selectedSessionId &&
      item.grade === Number(selectedGrade) &&
      item.section_name === sectionName,
  );
  const unscheduled =
    savedSchedule?.ai_timetable_periods.filter((item) => item.status === "unscheduled") ?? [];

  useEffect(() => {
    if (!selectedSessionId && sessions[0]) setSelectedSessionId(sessions[0].id);
  }, [selectedSessionId, sessions]);
  useEffect(() => {
    if (savedSchedule) {
      setPeriodsPerWeek(savedSchedule.periods_per_week);
      setPeriodMinutes(savedSchedule.period_minutes);
      setTeachingWeekdays(savedSchedule.teaching_weekdays);
      setUnavailableDatesText(savedSchedule.unavailable_dates.join("\n"));
    }
  }, [savedSchedule]);

  const saveSchoolSession = async () => {
    try {
      setSaving(true);
      const result = await saveSession({
        data: { name: sessionName, startsOn: sessionStart, endsOn: sessionEnd },
      });
      setSelectedSessionId(result.sessionId);
      await onSaved();
      toast.success("School session saved. You can now save a timetable.");
    } catch {
      toast.error("School session could not be saved. No existing timetable was changed.");
    } finally {
      setSaving(false);
    }
  };
  const save = async () => {
    if (!selectedSessionId) return;
    try {
      setSaving(true);
      const result = await saveTimetable({
        data: {
          sessionId: selectedSessionId,
          grade: selectedGrade as "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12",
          sectionName,
          periodsPerWeek: Math.max(1, periodsPerWeek),
          periodMinutes: Math.max(15, periodMinutes),
          teachingWeekdays,
          unavailableDates,
          contingencyPercent: 15,
        },
      });
      await onSaved();
      toast.success(
        result.feasibility.feasible
          ? "Timetable saved."
          : `Timetable saved with ${result.feasibility.shortfallPeriods} unscheduled periods shown below.`,
      );
    } catch {
      toast.error("Timetable could not be saved. The previous timetable is unchanged.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      className="space-y-4 rounded-xl border p-5"
      aria-labelledby="ai-curriculum-catalogue-heading"
    >
      <div>
        <h2 id="ai-curriculum-catalogue-heading" className="text-xl font-semibold">
          Class-wise AI curriculum catalogue and timetable
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Draft curriculum structure for academic review; not a claim of board approval or
          certification.
        </p>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Select AI class">
        {aiClassCurricula.map((item) => (
          <Button
            key={item.grade}
            type="button"
            size="sm"
            variant={item.grade === selectedGrade ? "default" : "outline"}
            onClick={() => setSelectedGrade(item.grade)}
          >
            Class {item.grade}
          </Button>
        ))}
      </div>
      <div className="rounded-lg bg-muted/40 p-4">
        <h3 className="font-semibold">
          Class {course.grade}: {course.courseTitle}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{course.introduction}</p>
        <p className="mt-3 text-sm">
          <strong>Year-end outcome:</strong> {course.yearEndOutcome}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {course.chapters.length} chapters · {curriculumRequiredPeriods(course)} recommended
          periods before contingency
        </p>
      </div>
      <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <h3 className="font-medium">School timetable</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose an existing academic session or preview a new one below. The timetable always
            uses the displayed date range; saved periods are replaced only after the entire
            server-side save succeeds.
          </p>
        </div>
        {canManage ? (
          <>
            <label className="text-sm">
              Saved session
              <select
                className="mt-1 w-full rounded-md border bg-background p-2"
                value={selectedSessionId}
                onChange={(e) => setSelectedSessionId(e.target.value)}
              >
                <option value="">Create a session below</option>
                {sessions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.starts_on} to {item.ends_on})
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Section (optional)
              <Input
                value={sectionName}
                onChange={(e) => setSectionName(e.target.value)}
                placeholder="For example, A"
              />
            </label>
            <div className="sm:col-span-2 rounded-md bg-muted/50 p-3 text-sm">
              <strong>Timetable date range:</strong> {effectiveSession.starts_on} to{" "}
              {effectiveSession.ends_on}{" "}
              {selectedSession
                ? `(from saved session “${selectedSession.name}”)`
                : "(preview of the new session below)"}
              .
            </div>
            <label className="text-sm">
              New session name
              <Input value={sessionName} onChange={(e) => setSessionName(e.target.value)} />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-sm">
                New session start
                <Input
                  type="date"
                  value={sessionStart}
                  onChange={(e) => setSessionStart(e.target.value)}
                />
              </label>
              <label className="text-sm">
                New session end
                <Input
                  type="date"
                  min={sessionStart}
                  value={sessionEnd}
                  onChange={(e) => setSessionEnd(e.target.value)}
                />
              </label>
            </div>
            <Button type="button" variant="outline" disabled={saving} onClick={saveSchoolSession}>
              Save new school session
            </Button>
            <div className="hidden sm:block" />
            <label className="text-sm">
              AI periods/week
              <Input
                type="number"
                min={1}
                max={10}
                value={periodsPerWeek}
                onChange={(e) => setPeriodsPerWeek(Number(e.target.value) || 1)}
              />
            </label>
            <label className="text-sm">
              Minutes/period
              <Input
                type="number"
                min={15}
                max={180}
                value={periodMinutes}
                onChange={(e) => setPeriodMinutes(Number(e.target.value) || 15)}
              />
            </label>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium">Preferred teaching weekdays</legend>
              <p className="mb-2 text-xs text-muted-foreground">
                Choose days on which AI can be taught. The selected number of periods is scheduled
                across these days each week.
              </p>
              <div className="flex flex-wrap gap-3">
                {weekdays.map((day) => (
                  <label key={day.value} className="flex items-center gap-1.5 text-sm">
                    <input
                      type="checkbox"
                      checked={teachingWeekdays.includes(day.value)}
                      onChange={(event) =>
                        setTeachingWeekdays((current) =>
                          event.target.checked
                            ? [...current, day.value].sort()
                            : current.filter((value) => value !== day.value),
                        )
                      }
                    />
                    {day.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="text-sm sm:col-span-2">
              Unavailable dates (one ISO date per line)
              <Textarea
                value={unavailableDatesText}
                onChange={(e) => setUnavailableDatesText(e.target.value)}
                placeholder={"2026-10-02\n2026-12-25"}
              />
            </label>
            <Button
              type="button"
              disabled={saving || !selectedSessionId || !teachingWeekdays.length}
              onClick={save}
            >
              {savedSchedule ? "Regenerate timetable" : "Save timetable"}
            </Button>
          </>
        ) : (
          <p className="sm:col-span-2 text-sm">
            Only school administrators can save or regenerate a timetable. Staff can reopen the
            saved timetable below.
          </p>
        )}
        <div
          className={`sm:col-span-2 rounded-md p-3 text-sm ${feasibility.feasible ? "bg-emerald-50 text-emerald-950" : "bg-destructive/10 text-destructive"}`}
        >
          <p className="font-medium">
            {feasibility.feasible
              ? `Preview feasible: ${feasibility.availablePeriods} available periods for ${feasibility.totalRequiredPeriods} required periods.`
              : `Preview shortfall: ${feasibility.shortfallPeriods} period${feasibility.shortfallPeriods === 1 ? "" : "s"} remain unscheduled.`}
          </p>
          <p className="mt-1">
            Required teaching: {feasibility.requiredPeriods} periods +{" "}
            {feasibility.contingencyPeriods} contingency · {feasibility.availableMinutes} available
            minutes.
          </p>
          {!feasibility.feasible && (
            <ul className="mt-2 list-disc pl-5">
              {feasibility.recommendations.map((recommendation) => (
                <li key={recommendation}>{recommendation}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {savedSchedule && (
        <div className="rounded-lg border p-4 text-sm">
          <h3 className="font-medium">
            Saved timetable — Class {selectedGrade}
            {sectionName ? `, Section ${sectionName}` : ""}
          </h3>
          <p className="mt-1 text-muted-foreground">
            {savedSchedule.ai_timetable_periods.length - unscheduled.length} scheduled ·{" "}
            {unscheduled.length} unscheduled
          </p>
          {unscheduled.length > 0 && (
            <>
              <h4 className="mt-3 font-medium text-destructive">Unscheduled periods</h4>
              <ol className="mt-2 list-decimal pl-5">
                {unscheduled.map((item) => (
                  <li key={item.lesson_number}>
                    Period {item.lesson_number}:{" "}
                    {item.lesson_kind === "contingency"
                      ? "Contingency time"
                      : `Chapter ${item.chapter_number}`}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}
    </section>
  );
}
