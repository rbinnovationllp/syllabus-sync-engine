import assert from "node:assert/strict";
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const QA_REF = "fkkbsehmjemlgjiayxny";
const SCHOOL_NAME = "QA Payment Lifecycle School";
const env = Object.fromEntries(
  fs.readFileSync(".env.qa", "utf8").split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    return match ? [[match[1], match[2].replace(/^['\"]|['\"]$/g, "")]] : [];
  }),
);
if (
  env.QA_MODE !== "true" ||
  env.QA_SUPABASE_PROJECT_REF !== QA_REF ||
  env.SUPABASE_URL !== `https://${QA_REF}.supabase.co` ||
  env.SUPABASE_URL.includes("cpldkanbxcyzcedzvaoa") ||
  !env.SUPABASE_PUBLISHABLE_KEY?.startsWith("sb_publishable_")
) throw new Error("Refusing non-QA entitlement test.");

const credentials = JSON.parse(fs.readFileSync(".qa-test-credentials.json", "utf8"));
const account = credentials.payment_school_admin;
if (!account?.email || !account?.password) throw new Error("QA payment administrator credential is unavailable.");

const client = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const signedIn = await client.auth.signInWithPassword(account);
if (signedIn.error || !signedIn.data.user) throw new Error("QA payment administrator JWT authentication failed.");
try {
  const org = await client.from("organizations").select("id").eq("name", SCHOOL_NAME).single();
  if (org.error || !org.data?.id) throw new Error("Payment QA school was not visible to its administrator.");
  const outcomes = {};
  for (const grade of ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]) {
    const result = await client.rpc("premium_has_class", { p_org: org.data.id, p_grade: grade });
    if (result.error) throw new Error(`Entitlement RPC failed for Class ${grade}: ${result.error.message}`);
    outcomes[grade] = result.data === true;
  }
  assert.deepEqual(outcomes, {
    "3": true, "4": true, "5": true, "6": false, "7": false,
    "8": false, "9": false, "10": false, "11": false, "12": false,
  });
  const plans = await client
    .from("ai_education_premium_teaching_plans")
    .select("grade")
    .eq("org_id", org.data.id)
    .in("grade", ["6", "7", "8", "9", "10", "11", "12"]);
  if (plans.error) throw new Error(`Protected-plan access check failed: ${plans.error.message}`);
  assert.equal(plans.data.length, 0, "Uncovered grades must not expose teaching plans.");
  await client.auth.signOut();
  const signedInAgain = await client.auth.signInWithPassword(account);
  if (signedInAgain.error || !signedInAgain.data.session) {
    throw new Error("QA payment administrator could not sign in again after sign-out.");
  }
  const restored = await client.rpc("premium_has_class", { p_org: org.data.id, p_grade: "3" });
  if (restored.error || restored.data !== true) {
    throw new Error("Paid entitlement did not persist after sign-out/sign-in.");
  }
  console.log("PASS: real QA JWT grants Classes 3–5 only; Classes 6–12 are denied; entitlement survives sign-out/sign-in.");
} finally {
  await client.auth.signOut();
}
