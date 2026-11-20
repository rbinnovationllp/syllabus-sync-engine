// Server-only loader for the independent curriculum-governance skill.
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type CurriculumTask = "framework" | "annual" | "teacher-guide" | "assessment";
type CurriculumRequest = { grade: string; board: string; academicYear: string; track: "board_aligned" | "supplementary"; curriculumVersion: string; approvalStatus: "approved"; weeklyPeriods: number };
const moduleDirectory = dirname(fileURLToPath(import.meta.url));
const relativeRoot = join("server-skills", "skills", "syllabus-synk-ai-curriculum");
const allowed = new Set(["SKILL.md", "references/classes-3-to-12-competencies.md", "references/cbse-2026-27.md", "references/international-frameworks.md", "references/curriculum-update-policy.md", "references/teacher-pedagogy.md", "references/ai-tool-safety.md", "references/research-quality-policy.md", "templates/annual-curriculum.md", "templates/teacher-guide.md", "templates/assessment.md"]);

async function root() {
  const candidates = [process.env.SYLLABUS_SYNK_CURRICULUM_SKILL_ROOT, join(moduleDirectory, relativeRoot), join(moduleDirectory, "..", relativeRoot), join(moduleDirectory, "..", "..", relativeRoot), join(moduleDirectory, "..", "..", "..", relativeRoot), join(process.cwd(), relativeRoot)].filter((value): value is string => Boolean(value)).map((value) => resolve(value));
  for (const candidate of [...new Set(candidates)]) try { await access(join(candidate, "manifest.json")); return candidate; } catch { /* try next */ }
  throw new Error("CURRICULUM_SKILL_UNAVAILABLE");
}

function filesFor(task: CurriculumTask, board: string) {
  const files = ["SKILL.md", "references/classes-3-to-12-competencies.md", "references/research-quality-policy.md"];
  if (board.toUpperCase() === "CBSE") files.push("references/cbse-2026-27.md");
  if (task === "framework") files.push("references/international-frameworks.md");
  if (task === "annual") files.push("references/curriculum-update-policy.md", "templates/annual-curriculum.md");
  if (task === "teacher-guide") files.push("references/teacher-pedagogy.md", "references/ai-tool-safety.md", "templates/teacher-guide.md");
  if (task === "assessment") files.push("templates/assessment.md");
  return files;
}

export async function loadCurriculumSkill(task: CurriculumTask, request: CurriculumRequest) {
  if (!Number.isInteger(Number(request.grade)) || Number(request.grade) < 3 || Number(request.grade) > 12 || request.weeklyPeriods < 1 || !request.curriculumVersion || request.approvalStatus !== "approved") throw new Error("CURRICULUM_CONTEXT_INVALID");
  const skillRoot = await root();
  const manifest = JSON.parse(await readFile(join(skillRoot, "manifest.json"), "utf8"));
  if (manifest.name !== "syllabus-synk-ai-curriculum" || !Array.isArray(manifest.files) || typeof manifest.contentHash !== "string") throw new Error("CURRICULUM_SKILL_MANIFEST_INVALID");
  const integrityInputs = await Promise.all([...manifest.files].sort().map(async (file: string) => `${file}:${createHash("sha256").update(await readFile(join(skillRoot, file), "utf8")).digest("hex")}`));
  if (createHash("sha256").update(integrityInputs.join("\n")).digest("hex") !== manifest.contentHash) throw new Error("CURRICULUM_SKILL_INTEGRITY_FAILED");
  const selected = filesFor(task, request.board);
  if (selected.some((file) => !allowed.has(file) || !manifest.files.includes(file))) throw new Error("CURRICULUM_SKILL_MANIFEST_INVALID");
  const contents = await Promise.all(selected.map((file) => readFile(join(skillRoot, file), "utf8")));
  const provenance = { task, grade: request.grade, board: request.board, academicYear: request.academicYear, track: request.track, curriculumVersion: request.curriculumVersion, weeklyPeriods: request.weeklyPeriods, packageVersion: manifest.packageVersion };
  return { text: contents.join("\n\n--- CURRICULUM REFERENCE ---\n\n"), provenance, version: createHash("sha256").update(JSON.stringify({ manifest, selected, contents, provenance })).digest("hex") };
}
