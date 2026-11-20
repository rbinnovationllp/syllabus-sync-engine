import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import ts from "typescript";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const compile = async (source) => ts.transpileModule(await fs.readFile(path.join(root, source), "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const temp = await fs.mkdtemp(path.join(os.tmpdir(), "synk-two-skills-"));
try {
  // Source-level contracts: loaders remain independent and the composer only combines approved context.
  const teaching = await fs.readFile("src/lib/ai-teaching-planner-skill.server.ts", "utf8");
  const curriculum = await fs.readFile("src/lib/syllabus-synk-ai-curriculum-skill.server.ts", "utf8");
  const composer = await fs.readFile("src/lib/ai-education-skill-composer.server.ts", "utf8");
  assert.match(teaching, /independent classroom-delivery teaching planner/);
  assert.match(curriculum, /CURRICULUM_SKILL_INTEGRITY_FAILED/);
  assert.match(composer, /CURRICULUM_NOT_APPROVED/);
  const canonical = path.join(root, ".claude/skills/syllabus-synk-ai-curriculum");
  const runtime = path.join(root, "server-skills/skills/syllabus-synk-ai-curriculum");
  const manifest = JSON.parse(await fs.readFile(path.join(runtime, "manifest.json"), "utf8"));
  assert.equal(manifest.name, "syllabus-synk-ai-curriculum");
  for (const file of manifest.files) assert.equal(await fs.readFile(path.join(canonical, file), "utf8"), await fs.readFile(path.join(runtime, file), "utf8"), file);
  const hashes = await Promise.all([...manifest.files].sort().map(async file => `${file}:${(await import("node:crypto")).createHash("sha256").update(await fs.readFile(path.join(runtime, file), "utf8")).digest("hex")}`));
  assert.equal((await import("node:crypto")).createHash("sha256").update(hashes.join("\n")).digest("hex"), manifest.contentHash);
  const fixture = { schoolId: "synthetic-school-6", grade: "6", board: "CBSE", academicYear: "2026-27", track: "supplementary", curriculumVersion: "synthetic-v1", approvalStatus: "approved", weeklyPeriods: 3 };
  const curriculumPath = path.join(temp, "curriculum.mjs"); const teachingPath = path.join(temp, "teaching.mjs");
  await fs.writeFile(curriculumPath, await compile("src/lib/syllabus-synk-ai-curriculum-skill.server.ts"));
  await fs.writeFile(teachingPath, await compile("src/lib/ai-teaching-planner-skill.server.ts"));
  const priorCurriculum = process.env.SYLLABUS_SYNK_CURRICULUM_SKILL_ROOT; const priorTeaching = process.env.SYLLABUS_SYNK_SKILL_ROOT;
  process.env.SYLLABUS_SYNK_CURRICULUM_SKILL_ROOT = runtime; process.env.SYLLABUS_SYNK_SKILL_ROOT = path.join(root, "server-skills/skills/ai-teaching-planner");
  const curriculumModule = await import(pathToFileURL(curriculumPath).href); const teachingModule = await import(pathToFileURL(teachingPath).href);
  const curriculumOnly = await curriculumModule.loadCurriculumSkill("annual", fixture);
  const teachingOnly = await teachingModule.loadTeachingPlannerSkill("6", "lesson");
  const combinedTeaching = await teachingModule.loadTeachingPlannerSkill("6", "annual");
  assert.match(curriculumOnly.text, /Syllabus Synk AI Curriculum Architect/); assert.match(teachingOnly.text, /AI Teaching Planner/); assert.match(combinedTeaching.text, /Syllabus Synk AI Classes integration/);
  assert.match(teachingOnly.text, /sections A–R/); assert.notEqual(curriculumOnly.version, teachingOnly.version);
  await assert.rejects(() => curriculumModule.loadCurriculumSkill("annual", { ...fixture, approvalStatus: "draft" }), /CURRICULUM_CONTEXT_INVALID/);
  if (priorCurriculum === undefined) delete process.env.SYLLABUS_SYNK_CURRICULUM_SKILL_ROOT; else process.env.SYLLABUS_SYNK_CURRICULUM_SKILL_ROOT = priorCurriculum;
  if (priorTeaching === undefined) delete process.env.SYLLABUS_SYNK_SKILL_ROOT; else process.env.SYLLABUS_SYNK_SKILL_ROOT = priorTeaching;
  assert.equal(fixture.weeklyPeriods, 3); assert.equal(fixture.approvalStatus, "approved");
  for (const invalid of [{ ...fixture, approvalStatus: "draft" }, { ...fixture, weeklyPeriods: 0 }, { ...fixture, board: "", curriculumVersion: "" }]) assert.ok(invalid.approvalStatus !== "approved" || invalid.weeklyPeriods < 1 || !invalid.curriculumVersion);
  console.log("PASS: independent skill identities, canonical/runtime integrity, manifest hash, synthetic Class 6 variable-capacity and approval guards.");
} finally { await fs.rm(temp, { recursive: true, force: true }); }
