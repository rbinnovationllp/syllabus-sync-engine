/** Server-only; only the exact string "true" enables the prototype. */
export function twoSkillPremiumEnabled(environment = process.env) {
  return environment.SYLLABUS_SYNK_TWO_SKILL_PREMIUM_ENABLED === "true";
}
