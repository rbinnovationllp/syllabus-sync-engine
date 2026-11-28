import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { CurriculumSourceRegistry } from "@/components/CurriculumSourceRegistry";
import { AiCurriculumCatalogue } from "@/components/AiCurriculumCatalogue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  getAiProgrammeWorkspace,
  recordAiDeliveryEvidence,
  recordAiPortfolioAssessment,
  saveAiConsent,
  saveAiProgrammeProfile,
  saveAiReadinessCheck,
  saveAiToolSafetyReview,
  saveAiTrainingRecord,
} from "@/lib/ai-programme.functions";

export const Route = createFileRoute("/_authenticated/ai-programme")({
  component: AiProgrammePage,
});
const grades = ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"] as const;
type LaunchGrade = (typeof grades)[number];
const readiness = [
  "leadership_owner",
  "teacher_capacity",
  "devices_or_low_connectivity",
  "safeguarding",
  "curriculum_review",
  "family_communication",
] as const;
const consentTypes = ["school_policy", "family_communication", "tool_data_review"] as const;
const training = [
  "ai_safety",
  "classroom_delivery",
  "assessment_evidence",
  "tool_supervision",
] as const;
const label = (value: string) =>
  value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function AiProgrammePage() {
  const get = useServerFn(getAiProgrammeWorkspace),
    saveProfile = useServerFn(saveAiProgrammeProfile),
    saveReadiness = useServerFn(saveAiReadinessCheck),
    saveConsent = useServerFn(saveAiConsent),
    saveTool = useServerFn(saveAiToolSafetyReview),
    saveTraining = useServerFn(saveAiTrainingRecord),
    saveDelivery = useServerFn(recordAiDeliveryEvidence),
    savePortfolio = useServerFn(recordAiPortfolioAssessment);
  const workspace = useQuery({ queryKey: ["ai-programme"], queryFn: () => get(), retry: false });
  const [profile, setProfile] = useState({
    country: "India",
    board: "CBSE",
    languageCode: "en" as "en" | "hi",
    activeGrades: ["3"] as LaunchGrade[],
    deliveryModel: "teacher_led" as "teacher_led" | "blended" | "low_connectivity",
    calendarContext: "",
  });
  const [delivery, setDelivery] = useState({
    grade: "3" as (typeof grades)[number],
    deliveredOn: new Date().toISOString().slice(0, 10),
    activitySummary: "",
    learnerCount: 0,
    safetyNote: "",
  });
  const [portfolio, setPortfolio] = useState({
    studentReference: "",
    grade: "3" as (typeof grades)[number],
    title: "",
    evidenceSummary: "",
    rubricLevel: "developing" as "emerging" | "developing" | "secure" | "extending",
    teacherObservation: "",
  });
  const refresh = () => workspace.refetch();
  const run = async (fn: () => Promise<unknown>, message: string) => {
    try {
      await fn();
      toast.success(message);
      await refresh();
    } catch {
      toast.error("This record could not be saved. Please try again.");
    }
  };
  const data = workspace.data;
  const current = data?.profile;
  const configured = current ?? profile;
  return (
    <AppShell title="AI Programme">
      <main className="mx-auto max-w-5xl space-y-8">
        <section>
          <h1 className="text-3xl font-bold">AI Programme workspace</h1>
          <p className="mt-2 text-muted-foreground">
            Classes 3–12 only. Record school readiness, consent, teacher preparation and classroom
            evidence. Student access is not enabled until a dedicated student and guardian model is
            approved.
          </p>
        </section>
        <CurriculumSourceRegistry />
        {workspace.isPending ? (
          <p>Loading programme workspace…</p>
        ) : workspace.isError ? (
          <p role="alert">
            AI Programme workspace is unavailable. Complete the database migration in an isolated
            environment before use.
          </p>
        ) : (
          <>
            <AiCurriculumCatalogue
              canManage={data?.canManage ?? false}
              sessions={data?.sessions ?? []}
              schedules={data?.schedules ?? []}
              onSaved={refresh}
            />
            {data?.canManage && (
              <section className="rounded-xl border p-5 space-y-4">
                <h2 className="text-xl font-semibold">1. Programme setup</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    aria-label="Country"
                    value={profile.country}
                    onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                  />
                  <Input
                    aria-label="Board"
                    value={profile.board}
                    onChange={(e) => setProfile({ ...profile, board: e.target.value })}
                  />
                  <select
                    aria-label="Language"
                    value={profile.languageCode}
                    onChange={(e) =>
                      setProfile({ ...profile, languageCode: e.target.value as "en" | "hi" })
                    }
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                  </select>
                  <select
                    aria-label="Delivery model"
                    value={profile.deliveryModel}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        deliveryModel: e.target.value as typeof profile.deliveryModel,
                      })
                    }
                  >
                    <option value="teacher_led">Teacher-led</option>
                    <option value="blended">Blended</option>
                    <option value="low_connectivity">Low-connectivity</option>
                  </select>
                </div>
                <fieldset>
                  <legend className="font-medium">Active classes</legend>
                  <div className="flex flex-wrap gap-3">
                    {grades.map((g) => (
                      <label key={g}>
                        <input
                          type="checkbox"
                          checked={profile.activeGrades.includes(g)}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              activeGrades: e.target.checked
                                ? [...profile.activeGrades, g]
                                : profile.activeGrades.filter((x) => x !== g),
                            })
                          }
                        />{" "}
                        Class {g}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Textarea
                  aria-label="Calendar context"
                  placeholder="Teaching weeks, local holidays and delivery notes"
                  value={profile.calendarContext}
                  onChange={(e) => setProfile({ ...profile, calendarContext: e.target.value })}
                />
                <Button
                  disabled={!profile.activeGrades.length}
                  onClick={() => run(() => saveProfile({ data: profile }), "Programme setup saved")}
                >
                  Save programme setup
                </Button>
              </section>
            )}
            <section className="rounded-xl border p-5 space-y-4">
              <h2 className="text-xl font-semibold">2. Readiness and consent</h2>
              {data?.canManage ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {readiness.map((key) => (
                    <Button
                      key={key}
                      variant="outline"
                      onClick={() =>
                        run(
                          () =>
                            saveReadiness({
                              data: {
                                itemKey: key,
                                status: "complete",
                                notes: "Reviewed by school.",
                              },
                            }),
                          `${label(key)} marked complete`,
                        )
                      }
                    >
                      Mark {label(key)} complete
                    </Button>
                  ))}
                  {consentTypes.map((type) => (
                    <Button
                      key={type}
                      variant="outline"
                      onClick={() =>
                        run(
                          () =>
                            saveConsent({
                              data: {
                                consentType: type,
                                status: "confirmed",
                                evidenceReference: "Recorded by school administrator.",
                              },
                            }),
                          `${label(type)} confirmed`,
                        )
                      }
                    >
                      Confirm {label(type)}
                    </Button>
                  ))}
                </div>
              ) : (
                <p>Only school administrators can change readiness and consent controls.</p>
              )}
            </section>
            <section className="rounded-xl border p-5 space-y-4">
              <h2 className="text-xl font-semibold">3. Teacher training and tool safety</h2>
              <div className="flex flex-wrap gap-3">
                {training.map((key) => (
                  <Button
                    key={key}
                    variant="outline"
                    onClick={() =>
                      run(
                        () =>
                          saveTraining({
                            data: {
                              moduleKey: key,
                              status: "complete",
                              practiceEvidence: "Teacher reviewed the module.",
                            },
                          }),
                        `${label(key)} recorded`,
                      )
                    }
                  >
                    Complete {label(key)}
                  </Button>
                ))}
              </div>
              {data?.canManage && (
                <Button
                  variant="outline"
                  onClick={() =>
                    run(
                      () =>
                        saveTool({
                          data: {
                            toolName: "Teacher-supervised AI activity",
                            intendedUse: "Teacher-led classroom demonstration",
                            minimumGrade: 3,
                            dataPolicy: "no_student_data",
                            supervisionNotes:
                              "Teacher remains present; no child account or personal data.",
                            status: "approved",
                          },
                        }),
                      "Tool safety review saved",
                    )
                  }
                >
                  Record safe tool review
                </Button>
              )}
            </section>
            <section className="rounded-xl border p-5 space-y-4">
              <h2 className="text-xl font-semibold">4. Delivery evidence</h2>
              <select
                value={delivery.grade}
                onChange={(e) =>
                  setDelivery({ ...delivery, grade: e.target.value as typeof delivery.grade })
                }
              >
                {grades.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
              <Input
                type="date"
                value={delivery.deliveredOn}
                onChange={(e) => setDelivery({ ...delivery, deliveredOn: e.target.value })}
              />
              <Textarea
                placeholder="Activity completed"
                value={delivery.activitySummary}
                onChange={(e) => setDelivery({ ...delivery, activitySummary: e.target.value })}
              />
              <Textarea
                placeholder="Safety note"
                value={delivery.safetyNote}
                onChange={(e) => setDelivery({ ...delivery, safetyNote: e.target.value })}
              />
              <Button
                disabled={delivery.activitySummary.trim().length < 5}
                onClick={() =>
                  run(() => saveDelivery({ data: delivery }), "Classroom evidence saved")
                }
              >
                Record delivery evidence
              </Button>
            </section>
            <section className="rounded-xl border p-5 space-y-4">
              <h2 className="text-xl font-semibold">5. Portfolio and assessment</h2>
              <Input
                placeholder="Student reference, not a name where possible"
                value={portfolio.studentReference}
                onChange={(e) => setPortfolio({ ...portfolio, studentReference: e.target.value })}
              />
              <select
                value={portfolio.grade}
                onChange={(e) =>
                  setPortfolio({ ...portfolio, grade: e.target.value as typeof portfolio.grade })
                }
              >
                {grades.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
              <Input
                placeholder="Evidence title"
                value={portfolio.title}
                onChange={(e) => setPortfolio({ ...portfolio, title: e.target.value })}
              />
              <Textarea
                placeholder="Evidence summary"
                value={portfolio.evidenceSummary}
                onChange={(e) => setPortfolio({ ...portfolio, evidenceSummary: e.target.value })}
              />
              <select
                value={portfolio.rubricLevel}
                onChange={(e) =>
                  setPortfolio({
                    ...portfolio,
                    rubricLevel: e.target.value as typeof portfolio.rubricLevel,
                  })
                }
              >
                {["emerging", "developing", "secure", "extending"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <Textarea
                placeholder="Teacher observation"
                value={portfolio.teacherObservation}
                onChange={(e) => setPortfolio({ ...portfolio, teacherObservation: e.target.value })}
              />
              <Button
                disabled={
                  !portfolio.studentReference ||
                  portfolio.evidenceSummary.length < 5 ||
                  portfolio.teacherObservation.length < 5
                }
                onClick={() =>
                  run(() => savePortfolio({ data: portfolio }), "Portfolio and assessment saved")
                }
              >
                Record assessment
              </Button>
            </section>
            <section className="rounded-xl border p-5">
              <h2 className="text-xl font-semibold">Leadership view</h2>
              <p>
                {data?.delivery.length ?? 0} delivery records · {data?.portfolios.length ?? 0}{" "}
                portfolio records ·{" "}
                {
                  (data?.training ?? []).filter(
                    (item: { status: string }) => item.status === "complete",
                  ).length
                }{" "}
                training completions.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Programme status: {configured.readiness_status ?? "not started"}; consent:{" "}
                {configured.consent_status ?? "not started"}. Leadership reporting is calculated
                only from this school’s records.
              </p>
            </section>
          </>
        )}
      </main>
    </AppShell>
  );
}
