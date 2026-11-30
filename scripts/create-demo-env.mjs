import fs from "node:fs";

const input = ".env.qa";
const output = ".env.demo";
const allowed = new Set([
  "QA_SUPABASE_PROJECT_REF",
  "SUPABASE_URL",
  "VITE_SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "VITE_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SECRET_KEY",
  "QA_MODE",
  "QA_EMAIL_MODE",
  "QA_AI_MODE",
]);
if (!fs.existsSync(input)) throw new Error("QA configuration is missing.");
const source = Object.fromEntries(
  fs
    .readFileSync(input, "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      return match ? [[match[1], match[2]]] : [];
    }),
);
if (source.QA_MODE !== "true" || source.QA_SUPABASE_PROJECT_REF !== "fkkbsehmjemlgjiayxny") {
  throw new Error("Refusing to create demo configuration for a non-QA project.");
}
const lines = ["# Generated local QA-only demo configuration. Never use for production."];
for (const key of allowed) if (source[key]) lines.push(`${key}=${source[key]}`);
lines.push("QA_PAYMENT_MODE=mock", "DEMO_MODE=true", "DEMO_DISABLE_ONLINE_PAYMENTS=true");
fs.writeFileSync(output, `${lines.join("\n")}\n`, { mode: 0o600 });
console.log("PASS: created ignored QA-only demo environment without Razorpay credentials.");
