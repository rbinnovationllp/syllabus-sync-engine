import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/lib/ai-education-premium-access.ts", "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { resolveAiEducationPremiumAccess } = await import(
  `data:text/javascript;base64,${Buffer.from(output).toString("base64")}`
);

function dbFor({ roles = [], member = null, roleError = null, memberError = null }) {
  return {
    from(table) {
      if (table === "user_roles") {
        return {
          select: () => ({ eq: () => Promise.resolve({ data: roles.map((role) => ({ role })), error: roleError }) }),
        };
      }
      if (table === "org_members") {
        return {
          select: () => ({ eq: () => ({ limit: () => ({ maybeSingle: () => Promise.resolve({ data: member, error: memberError }) }) }) }),
        };
      }
      throw new Error(`Unexpected table ${table}`);
    },
  };
}

assert.deepEqual(
  await resolveAiEducationPremiumAccess(dbFor({ roles: ["super_admin"] }), "platform-admin"),
  { state: "platform_super_admin", orgId: null, role: null, canManage: false, isSuperAdmin: true },
);
assert.deepEqual(
  await resolveAiEducationPremiumAccess(dbFor({ roles: ["super_admin"], member: { org_id: "school-a", role: "admin" } }), "school-admin"),
  { state: "school_member", orgId: "school-a", role: "admin", canManage: true, isSuperAdmin: true },
);
assert.deepEqual(
  await resolveAiEducationPremiumAccess(dbFor({ roles: [] }), "new-user"),
  { state: "no_school", orgId: null, role: null, canManage: false, isSuperAdmin: false },
);
await assert.rejects(
  resolveAiEducationPremiumAccess(dbFor({ memberError: { code: "42501" } }), "denied-user"),
  /School membership could not be checked/,
);
const page = fs.readFileSync("src/routes/_authenticated/ai-education-premium.tsx", "utf8");
assert.match(page, /data\?\.accessState === "platform_super_admin"/);
assert.match(page, /data\?\.accessState === "no_school"/);
assert.match(page, /Try again/);
console.log("PASS: premium access distinguishes platform super admin, school administrator, missing membership, and membership-query failure.");
