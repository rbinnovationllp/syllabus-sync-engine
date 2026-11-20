import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const canonical = path.resolve('.claude/skills/syllabus-synk-ai-curriculum');
const curriculumRuntime = path.resolve('server-skills/skills/syllabus-synk-ai-curriculum');
const teachingRuntime = path.resolve('server-skills/skills/ai-teaching-planner');
const entry = await fs.readFile(path.join(canonical, 'SKILL.md'), 'utf8');
assert.match(entry, /name: syllabus-synk-ai-curriculum/);
for (const relative of ['SKILL.md', ...(await fs.readdir(path.join(canonical,'references'))).map(n=>'references/'+n), ...(await fs.readdir(path.join(canonical,'templates'))).map(n=>'templates/'+n)]) {
  assert.deepEqual(await fs.readFile(path.join(curriculumRuntime,relative)),await fs.readFile(path.join(canonical,relative)),relative);
}
for (const [,relative] of entry.matchAll(/`((?:references|templates)\/[^`]+\.md)`/g)) await fs.access(path.join(curriculumRuntime,relative));
const teachingEntry = await fs.readFile(path.join(teachingRuntime, 'SKILL.md'), 'utf8');
assert.match(teachingEntry,/name: ai-teaching-planner/);
assert.match(teachingEntry,/ELI8 to ELI18/);
const agents = await fs.readFile('AGENTS.md','utf8');
assert.match(agents,/primary Skill/);
assert.match(agents,/Software testing, regression validation and QA are separate/);
const source = await fs.readFile('src/lib/ai-teaching-planner-skill.server.ts','utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const dir = await fs.mkdtemp(path.join(os.tmpdir(),'synk-skill-routing-'));
const modulePath=path.join(dir,'loader.mjs');
const prior=process.env.SYLLABUS_SYNK_SKILL_ROOT;
try {
  await fs.writeFile(modulePath,compiled);
  process.env.SYLLABUS_SYNK_SKILL_ROOT=teachingRuntime;
  const {loadTeachingPlannerSkill}=await import(pathToFileURL(modulePath).href);
  for(let grade=3;grade<=12;grade++) {
    const lesson=await loadTeachingPlannerSkill(String(grade),'lesson');
    const annual=await loadTeachingPlannerSkill(String(grade),'annual');
    for(const result of [lesson,annual]) {
      assert.ok(result.text.includes(teachingEntry));
      assert.match(result.text,/sections A–R/);
      assert.match(result.version,/^[a-f0-9]{64}$/);
    }
    assert.notEqual(lesson.version,annual.version);
    assert.equal(lesson.version,(await loadTeachingPlannerSkill(String(grade),'lesson')).version);
  }
  for (const grade of ["1", "2"]) await assert.rejects(() => loadTeachingPlannerSkill(grade,'lesson'), /TEACHING_PLANNER_SKILL_UNAVAILABLE/);
  console.log('PASS: separated curriculum package, independent teaching identity, Classes 3–12 reference paths, 20 grade/mode loads, below-minimum denial and deterministic hashes.');
} finally {
  if(prior===undefined) delete process.env.SYLLABUS_SYNK_SKILL_ROOT; else process.env.SYLLABUS_SYNK_SKILL_ROOT=prior;
  await fs.unlink(modulePath);
  await fs.rmdir(dir);
}
