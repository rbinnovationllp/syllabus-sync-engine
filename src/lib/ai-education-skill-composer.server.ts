import { loadTeachingPlannerSkill } from "./ai-teaching-planner-skill.server";
import { loadCurriculumSkill } from "./syllabus-synk-ai-curriculum-skill.server";

type CombinedRequest = { schoolId: string; grade: string; board: string; academicYear: string; track: "board_aligned" | "supplementary"; curriculumVersion: string; approvalStatus: "approved"; weeklyPeriods: number };

export async function composeAiEducationSkills(task: "curriculum" | "annual" | "lesson", request: CombinedRequest) {
  if (!request.schoolId || request.approvalStatus !== "approved") throw new Error("CURRICULUM_NOT_APPROVED");
  if (task === "curriculum") return { mode: task, curriculum: await loadCurriculumSkill("framework", request) };
  const curriculum = await loadCurriculumSkill(task === "annual" ? "annual" : "teacher-guide", request);
  const teaching = await loadTeachingPlannerSkill(request.grade, task === "annual" ? "annual" : "lesson");
  return { mode: task, curriculum, teaching, draftOnly: true };
}
