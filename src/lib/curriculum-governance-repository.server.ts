/** Contract for a future DB-backed resolver. Never trust browser approval/context fields. */
export type ApprovedCurriculumContext = { schoolId: string; grade: string; board: string; academicYear: string; track: "board_aligned" | "supplementary"; curriculumVersion: string; approvalStatus: "approved"; weeklyPeriods: number; periodMinutes: number; objectives: string[]; contentHash: string };
export interface CurriculumGovernanceRepository { resolveApprovedContext(input: { orgId: string; userId: string; grade: string; academicYear: string; task: "annual" | "lesson" }): Promise<ApprovedCurriculumContext | null>; }
export async function resolveApprovedCurriculum(repository: CurriculumGovernanceRepository, input: { orgId: string; userId: string; grade: string; academicYear: string; task: "annual" | "lesson" }) {
  const context = await repository.resolveApprovedContext(input);
  if (!context || context.schoolId !== input.orgId || context.grade !== input.grade || context.academicYear !== input.academicYear || context.approvalStatus !== "approved" || !/^[a-f0-9]{64}$/.test(context.contentHash) || context.weeklyPeriods < 1 || context.weeklyPeriods > 7 || context.periodMinutes < 20 || context.periodMinutes > 180 || !context.objectives.length) throw new Error("CURRICULUM_APPROVAL_UNAVAILABLE");
  return context;
}
