import ts from 'typescript';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const source = await fs.readFile('src/lib/ask-synkai-provider.server.ts', 'utf8');
const compiled = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {answerWithClaude, publicAiFailure, AskSynkaiProviderError} = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
// Fake credentials and synthetic prompts only. No real API requests are made.
const originalFetch=globalThis.fetch, originalLog=console.info;
const vars=['ANTHROPIC_API_KEY','ANTHROPIC_MODEL','ANTHROPIC_SKILL_ID','ANTHROPIC_SKILL_VERSION'];
const saved=Object.fromEntries(vars.map(k=>[k,process.env[k]]));
let requests=[],logs=[],count=0;
console.info=(...args)=>logs.push(args.join(' '));
const ok={stop_reason:'end_turn',content:[{type:'text',text:'A safe product answer.'}]};
function setup(responses){
 requests=[];logs=[];
 process.env.ANTHROPIC_API_KEY='synthetic-test-key';
 delete process.env.ANTHROPIC_SKILL_ID;delete process.env.ANTHROPIC_SKILL_VERSION;
 globalThis.fetch=async(url,init)=>{
  assert.equal(url,'https://api.anthropic.com/v1/messages');
  requests.push(JSON.parse(init.body));
  const next=responses.shift();assert.ok(next,'Unexpected extra provider request');
  if(next instanceof Error)throw next;
  return new Response(JSON.stringify(next.body??ok),{status:next.status??200,headers:next.headers});
 };
}
async function failure(category,responses,expectedCalls=1){
 setup(responses);
 await assert.rejects(answerWithClaude('SENSITIVE-SYSTEM','SENSITIVE-SCHOOL'),e=>e instanceof AskSynkaiProviderError&&e.category===category);
 assert.equal(requests.length,expectedCalls);
 const output=logs.join(' ')+publicAiFailure(new AskSynkaiProviderError(category));
 assert.doesNotMatch(output,/synthetic-test-key|SENSITIVE-|SECRET-ERROR|platform\.openai|api\.anthropic/);
 assert.ok(logs.some(l=>l.includes(category)));
 count++;
}
try{
 setup([]);delete process.env.ANTHROPIC_API_KEY;
 await assert.rejects(answerWithClaude('test','test'),e=>e.category==='configuration');assert.equal(requests.length,0);count++;
 setup([{}]);assert.equal(await answerWithClaude('test','test'),ok.content[0].text);count++;
 for(const status of [401,403])await failure('authentication',[{status,body:{error:{message:'SECRET-ERROR'}}}]);
 for(const status of [400,402])await failure('billing',[{status,body:{error:{message:'credit balance too low SECRET-ERROR'}}}]);
 await failure('configuration',[{status:404}]);
 await failure('rate_limit',[{status:429,headers:{'retry-after':'30'}}]);
 await failure('rate_limit',[{status:429},{status:429}],2);
 await failure('unavailable',[{status:503},{status:503}],2);
 await failure('unavailable',[new Error('SECRET-ERROR')]);
 await failure('invalid_response',[{body:{content:[],stop_reason:'end_turn'}}]);
 await failure('invalid_response',[{body:{content:[{type:'text',text:'partial'}],stop_reason:'max_tokens'}}]);
 setup([{status:503},{}]);assert.equal(await answerWithClaude('test','test'),ok.content[0].text);assert.equal(requests.length,2);count++;
 setup([{body:{stop_reason:'pause_turn',container:{id:'synthetic-container'},content:[{type:'text',text:'continuing'}]}},{}]);
 process.env.ANTHROPIC_SKILL_ID='skill_synthetic';process.env.ANTHROPIC_SKILL_VERSION='synthetic-version';
 await answerWithClaude('test','test');assert.equal(requests[0].container.skills[0].skill_id,'skill_synthetic');assert.equal(requests[1].container.id,'synthetic-container');assert.equal(requests[1].messages.at(-1).role,'assistant');count++;
 assert.doesNotMatch(publicAiFailure(new Error('SECRET-ERROR')),/SECRET-ERROR/);count++;
 originalLog(`PASS: ${count} provider cases; no real API calls or credentials used.`);
}finally{globalThis.fetch=originalFetch;console.info=originalLog;for(const k of vars){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}}
