import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import ts from "typescript";

const db = new PGlite();
try {
  await db.exec(`
    create table public.ai_education_premium_package_catalog (
      code text primary key, label text not null, grades text[] not null,
      monthly_price_inr integer not null, annual_price_inr integer not null,
      currency text not null, active boolean not null, featured boolean not null,
      updated_at timestamptz not null default now()
    );
    insert into public.ai_education_premium_package_catalog
      (code,label,grades,monthly_price_inr,annual_price_inr,currency,active,featured)
    values
      ('classes_1_5','Classes 1–5',array['1','2','3','4','5'],5000,50000,'inr',true,false),
      ('classes_1_12_usd','Complete School AI Education · Classes 1–12',array['1','2','3','4','5','6','7','8','9','10','11','12'],125,1250,'usd',true,true),
      ('classes_3_5','Classes 3–5',array['3','4','5'],3000,30000,'inr',true,false),
      ('classes_11_12','Classes 11–12',array['11','12'],6000,60000,'inr',true,false);
  `);
  await db.exec(
    await fs.readFile(
      "supabase/migrations/20261108000300_retire_pre_class_3_ai_packages.sql",
      "utf8",
    ),
  );
  const rows = (
    await db.query("select * from public.ai_education_premium_package_catalog order by code")
  ).rows;
  const byCode = new Map(rows.map((row) => [row.code, row]));
  assert.equal(byCode.get("classes_1_5").active, false);
  assert.equal(byCode.get("classes_1_12_usd").active, false);
  assert.equal(byCode.get("classes_1_5").label, "Classes 1–5");
  assert.equal(byCode.get("classes_1_5").monthly_price_inr, 5000);
  assert.deepEqual(byCode.get("classes_1_5").grades, ["1", "2", "3", "4", "5"]);
  assert.equal(byCode.get("classes_3_5").active, true);
  assert.equal(byCode.get("classes_11_12").active, true);

  const source = await fs.readFile("src/lib/ai-education-premium.ts", "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const { packageAvailable } = await import(
    `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
  );
  assert.equal(packageAvailable(byCode.get("classes_1_5")), false);
  assert.equal(packageAvailable(byCode.get("classes_3_5")), true);
  assert.equal(packageAvailable(byCode.get("classes_11_12")), true);
  const page = await fs.readFile("src/routes/_authenticated/ai-education-premium.tsx", "utf8");
  assert.match(page, /AI_CLASSES_LAUNCH_GRADES\.map/);
  assert.match(page, /Historical AI Classes package \(retired\)/);
  console.log(
    "PASS: Class 1–2 package rows are retained but retired from sale; Class 3–12 packages remain customer-eligible.",
  );
} finally {
  await db.close();
}
