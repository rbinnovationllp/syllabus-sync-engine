import fs from "node:fs";

const premium = fs.readFileSync("src/lib/ai-education-premium.functions.ts", "utf8");
const webhook = fs.readFileSync("src/routes/api/public/razorpay/webhook.ts", "utf8");
const demoEnv = fs.readFileSync(".env.demo", "utf8");

for (const exportedFunction of [
  "startAiEducationPremiumTrial",
  "createAiEducationPremiumQuote",
  "resetAiEducationPremiumCheckout",
  "confirmAiEducationPremiumPayment",
  "cancelAiEducationPremium",
]) {
  const start = premium.indexOf(`export const ${exportedFunction}`);
  const next = premium.indexOf("export const ", start + 1);
  const body = premium.slice(start, next === -1 ? undefined : next);
  if (start === -1 || !body.includes("assertOnlinePaymentsAvailable();")) {
    throw new Error(`${exportedFunction} is not protected by the demo payment lock.`);
  }
}
if (!webhook.includes('process.env.DEMO_DISABLE_ONLINE_PAYMENTS === "true"')) {
  throw new Error("Razorpay webhook is not protected by the demo payment lock.");
}
if (
  !demoEnv.includes("DEMO_DISABLE_ONLINE_PAYMENTS=true") ||
  !demoEnv.includes("QA_PAYMENT_MODE=mock")
) {
  throw new Error("Demo environment does not disable payments.");
}
if (/^RAZORPAY_[A-Z0-9_]+=/m.test(demoEnv)) {
  throw new Error("Demo environment must not contain Razorpay credentials.");
}
console.log(
  "PASS: demo UI/server payment paths are locked and the demo environment contains no Razorpay credentials.",
);
