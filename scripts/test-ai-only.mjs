import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
const files=['ai-generation','onboarding','academic-execution','teaching-assistant','v2','v2.phase2','assignments','disruptions','proposal','curriculum-mapping','curriculum-versions','exports'];
const retained=new Set(['getAiCreditBalance','getSchoolGovernance','declareSchoolSuperAdmin','listSchoolTeachers']);
let count=0;
for(const name of files){
 const source=fs.readFileSync(`src/lib/${name}.functions.ts`,'utf8');
 const ast=ts.createSourceFile(name,source,ts.ScriptTarget.Latest,true);
 for(const statement of ast.statements){
  if(!ts.isVariableStatement(statement))continue;
  for(const declaration of statement.declarationList.declarations){
   const expression=declaration.initializer;
   if(!expression||!ts.isCallExpression(expression)||!ts.isPropertyAccessExpression(expression.expression)||expression.expression.name.text!=='handler')continue;
   const body=expression.arguments[0].body;
   const first=body.statements[0].getText(ast);
   if(retained.has(declaration.name.getText(ast))){assert.notEqual(first,'assertRegularPlanningAvailable();');continue;}
   assert.equal(first,'assertRegularPlanningAvailable();',declaration.name.getText(ast));count++;
  }
 }
}
const compiled=ts.transpileModule(fs.readFileSync('src/lib/regular-planning-retired.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const {assertRegularPlanningAvailable}=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
assert.throws(assertRegularPlanningAvailable,/no longer available/);
assert.equal(count,51);
const shell=fs.readFileSync('src/components/AppShell.tsx','utf8');
assert.doesNotMatch(shell,/\/v2\/|\/curriculum-mapping|\/academic-execution|\/assignments/);
const cron=fs.readFileSync('src/routes/api/public/cron/notifications-tick.ts','utf8');assert.doesNotMatch(cron,/supabase|\.insert\(/);assert.match(cron,/410/);
const school=fs.readFileSync('src/lib/ai-school.functions.ts','utf8');assert.doesNotMatch(school,/academic_years|grade_subjects|capacity_results/);assert.match(school,/requireSupabaseAuth/);assert.match(school,/owner_id/);
const help=fs.readFileSync('src/lib/ai-help.functions.ts','utf8');assert.doesNotMatch(help,/PROJECT_STATUS|getApprovedAskSynkaiKnowledge/);assert.match(help,/AI education/);
const premiumSource=fs.readFileSync('src/lib/ai-education-premium.ts','utf8');
const premiumCompiled=ts.transpileModule(premiumSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {isAiClassesLaunchGrade,packageAvailable}=await import('data:text/javascript;base64,'+Buffer.from(premiumCompiled).toString('base64'));
assert.equal(isAiClassesLaunchGrade('3'),true);assert.equal(isAiClassesLaunchGrade('12'),true);
assert.equal(isAiClassesLaunchGrade('1'),false);assert.equal(isAiClassesLaunchGrade('2'),false);
assert.equal(packageAvailable({active:true,grades:['3','4']}),true);
assert.equal(packageAvailable({active:true,grades:['2','3']}),false);
console.log(`PASS: ${count} legacy handler boundaries; retained shared handlers; navigation, cron, school setup and AI-only knowledge checks.`);
