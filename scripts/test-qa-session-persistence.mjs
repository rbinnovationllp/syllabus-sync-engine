import assert from "node:assert/strict";
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

const QA_REF = "fkkbsehmjemlgjiayxny";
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
  !env.SUPABASE_PUBLISHABLE_KEY?.startsWith("sb_publishable_")
) throw new Error("Refusing non-QA session test.");
const credentials = JSON.parse(fs.readFileSync(".qa-test-credentials.json", "utf8"));
const account = credentials.payment_school_admin;
if (!account?.email || !account?.password) throw new Error("QA payment administrator credential is unavailable.");

const store = new Map();
const storage = { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: (key) => store.delete(key) };
const options = { auth: { storage, persistSession: true, autoRefreshToken: true } };
const first = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, options);
const signedIn = await first.auth.signInWithPassword(account);
if (signedIn.error || !signedIn.data.session) throw new Error("QA session sign-in failed.");
try {
  assert.ok(store.size > 0, "Persistent client did not write a session to storage.");
  const refreshedClient = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, options);
  const restored = await refreshedClient.auth.getSession();
  if (restored.error || !restored.data.session) throw new Error("Persisted QA session could not be restored after client recreation.");
  const user = await refreshedClient.auth.getUser();
  if (user.error || !user.data.user) throw new Error("Restored QA session did not authenticate a user.");
  const renewed = await refreshedClient.auth.refreshSession();
  if (renewed.error || !renewed.data.session) throw new Error("Valid QA session could not refresh.");
  console.log("PASS: persistent QA session survives client recreation and refreshes using normal Supabase controls.");
} finally {
  await first.auth.signOut();
}
