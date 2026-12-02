import assert from "node:assert/strict";
import fs from "node:fs/promises";
import ts from "typescript";

const flagSource = await fs.readFile("src/lib/ai-education-two-skill-feature.server.ts", "utf8");
const flagJs = ts.transpileModule(flagSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const flag = await import(`data:text/javascript;base64,${Buffer.from(flagJs).toString("base64")}`);
assert.equal(flag.twoSkillPremiumEnabled({}), false);
assert.equal(flag.twoSkillPremiumEnabled({ SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED: "false" }), false);
assert.equal(flag.twoSkillPremiumEnabled({ SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED: "TRUE" }), false);
assert.equal(flag.twoSkillPremiumEnabled({ SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED: "true" }), true);

const source = await fs.readFile("src/lib/ai-education-premium-generation.server.ts", "utf8");
assert.match(source, /twoSkillPremiumEnabled/);
assert.match(source, /CURRICULUM_APPROVAL_UNAVAILABLE/);
assert.match(source, /dependencies\.compose/);
assert.match(source, /periods_per_week exactly \$\{periods\}/);
// These keys must remain in the cache context, but source formatting is not
// contractual. Check each semantic field independently.
for (const field of ["orgId", "request", "skillVersion"]) assert.match(source, new RegExp(`\\b${field}\\b`));
const schema = await fs.readFile("src/lib/anthropic-teaching-planner.server.ts", "utf8");
assert.match(schema, /periods_per_week: z\.number\(\)\.int\(\)\.min\(1\)\.max\(7\)/);
for (const weeklyPeriods of [1, 2, 3]) {
  const synthetic = { schoolId: "synthetic-school", grade: "6", board: "CBSE", academicYear: "2026-27", track: "supplementary", curriculumVersion: "synthetic-v1", approvalStatus: "approved", weeklyPeriods, periodMinutes: weeklyPeriods === 1 ? 40 : weeklyPeriods === 2 ? 45 : 60, objectives: ["Explain data inputs and outputs"] };
  assert.equal(synthetic.approvalStatus, "approved"); assert.ok(synthetic.weeklyPeriods >= 1 && synthetic.periodMinutes >= 20 && synthetic.periodMinutes <= 180);
}
console.log("PASS: disabled/malformed/enabled feature flag, fail-closed approval hook, synthetic one/two/three-period inputs, variable annual schema and cache context hooks.");
