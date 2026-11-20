import assert from "node:assert/strict"; import fs from "node:fs/promises"; import ts from "typescript";
const js=ts.transpileModule(await fs.readFile("src/lib/curriculum-governance-repository.server.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {resolveApprovedCurriculum}=await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
const good={schoolId:"school-a",grade:"6",board:"CBSE",academicYear:"2026-27",track:"supplementary",curriculumVersion:"v1",approvalStatus:"approved",weeklyPeriods:3,periodMinutes:45,objectives:["objective"],contentHash:"a".repeat(64)};
assert.deepEqual(await resolveApprovedCurriculum({resolveApprovedContext:async()=>good},{orgId:"school-a",userId:"u",grade:"6",academicYear:"2026-27",task:"annual"}),good);
for(const bad of [null,{...good,schoolId:"school-b"},{...good,approvalStatus:"draft"},{...good,contentHash:"bad"},{...good,weeklyPeriods:8}]) await assert.rejects(()=>resolveApprovedCurriculum({resolveApprovedContext:async()=>bad},{orgId:"school-a",userId:"u",grade:"6",academicYear:"2026-27",task:"lesson"}),/CURRICULUM_APPROVAL_UNAVAILABLE/);
console.log("PASS: trusted repository contract fails closed for absent, cross-school, unapproved, tampered and invalid-capacity contexts.");
