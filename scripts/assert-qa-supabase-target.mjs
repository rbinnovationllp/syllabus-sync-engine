import fs from "node:fs";
import path from "node:path";

const qaRef = "fkkbsehmjemlgjiayxny";
const productionRef = "cpldkanbxcyzcedzvaoa";
const file = process.argv[2] ?? ".env.qa";

if (!fs.existsSync(file)) throw new Error(`QA configuration missing: ${file}`);
const values = Object.fromEntries(
  fs.readFileSync(file, "utf8").split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    return match ? [[match[1], match[2].replace(/^['"]|['"]$/g, "")]] : [];
  }),
);

const forbidden = Object.values(values).some((value) => value.includes(productionRef));
if (forbidden) throw new Error("QA safety check failed: production project reference is forbidden.");
if (values.QA_MODE !== "true") throw new Error("QA safety check failed: QA_MODE=true is required.");
if (values.QA_SUPABASE_PROJECT_REF !== qaRef) throw new Error("QA safety check failed: unexpected QA project reference.");
for (const key of ["SUPABASE_URL", "VITE_SUPABASE_URL"]) {
  if (values[key] !== `https://${qaRef}.supabase.co`) throw new Error(`QA safety check failed: ${key} must target the QA project.`);
}
for (const key of ["SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SECRET_KEY"]) {
  if (!values[key]) throw new Error(`QA configuration incomplete: ${key} is required.`);
}
if (!values.SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_") || !values.VITE_SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_")) {
  throw new Error("QA configuration incomplete: publishable keys must use the sb_publishable_ format.");
}
if (!values.SUPABASE_SECRET_KEY.startsWith("sb_secret_")) {
  throw new Error("QA configuration incomplete: SUPABASE_SECRET_KEY must use the sb_secret_ format.");
}
if (values.QA_EMAIL_MODE !== "disabled" || values.QA_PAYMENT_MODE !== "mock" || values.QA_AI_MODE !== "mock") {
  throw new Error("QA safety check failed: mocked AI/payment and disabled email are required.");
}
console.log(`PASS: QA configuration targets ${qaRef}; production target is blocked.`);
