/** Local-only, repository-shaped governance model. It is not wired to production routes. */
export type CurriculumState = "draft" | "submitted" | "reviewed" | "approved" | "published" | "rejected" | "retired";
export type ActorRole = "rbil_super_admin" | "school_admin" | "coordinator" | "principal" | "teacher";
export type Version = { id: string; board: string; grade: string; track: "board_aligned" | "supplementary"; academicYear: string; state: CurriculumState; authorId: string; contentHash: string; objectives: string[] };
export type Adoption = { schoolId: string; versionId: string; academicYear: string; board: string; grade: string; track: Version["track"]; status: "active" | "superseded"; adoptedBy: string };
export type Capacity = { schoolId: string; academicYear: string; grade: string; track: Version["track"]; periods: number; minutes: number; approvedBy: string };

const transitions: Record<CurriculumState, CurriculumState[]> = { draft: ["submitted"], submitted: ["reviewed", "rejected"], reviewed: ["approved", "rejected"], approved: ["published"], published: ["retired"], rejected: ["draft"], retired: [] };
export function transition(version: Version, next: CurriculumState, actor: { id: string; role: ActorRole }, reason: string) {
  if (!reason.trim() || !transitions[version.state].includes(next)) throw new Error("CURRICULUM_TRANSITION_INVALID");
  if (next === "approved" && (actor.role !== "rbil_super_admin" || actor.id === version.authorId)) throw new Error("CURRICULUM_APPROVAL_FORBIDDEN");
  if (next === "published" && actor.role !== "rbil_super_admin") throw new Error("CURRICULUM_PUBLICATION_FORBIDDEN");
  return { ...version, state: next };
}
export function adopt(version: Version, request: Adoption, actor: { id: string; role: ActorRole }) {
  if (!(["school_admin", "principal", "rbil_super_admin"] as ActorRole[]).includes(actor.role) || request.adoptedBy !== actor.id) throw new Error("CURRICULUM_ADOPTION_FORBIDDEN");
  if (version.state !== "published" || version.id !== request.versionId || version.board !== request.board || version.grade !== request.grade || version.track !== request.track || version.academicYear !== request.academicYear) throw new Error("CURRICULUM_ADOPTION_INELIGIBLE");
  return request;
}
export function validateCapacity(capacity: Capacity, actor: { id: string; role: ActorRole }) {
  if (!(["school_admin", "principal", "rbil_super_admin"] as ActorRole[]).includes(actor.role) || capacity.approvedBy !== actor.id) throw new Error("CAPACITY_FORBIDDEN");
  if (!Number.isInteger(capacity.periods) || capacity.periods < 1 || capacity.periods > 7 || !Number.isInteger(capacity.minutes) || capacity.minutes < 20 || capacity.minutes > 180) throw new Error("CAPACITY_INVALID");
  return capacity;
}
export function resolveSynthetic(adoption: Adoption, version: Version, capacity: Capacity) {
  if (adoption.status !== "active" || adoption.schoolId !== capacity.schoolId || adoption.versionId !== version.id || adoption.academicYear !== capacity.academicYear || adoption.board !== version.board || adoption.grade !== version.grade || adoption.track !== version.track || version.state !== "published") throw new Error("CURRICULUM_RESOLUTION_FAILED");
  return { schoolId: adoption.schoolId, grade: version.grade, board: version.board, academicYear: version.academicYear, track: version.track, curriculumVersion: version.id, approvalStatus: "approved" as const, weeklyPeriods: capacity.periods, periodMinutes: capacity.minutes, objectives: version.objectives };
}
