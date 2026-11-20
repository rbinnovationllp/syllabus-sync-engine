import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import ts from 'typescript';
import { PGlite } from '@electric-sql/pglite';

async function load(name) {
  const source = await fs.readFile(`src/lib/${name}.ts`, 'utf8');
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
}
const { approvedCurriculumBlockers, safeCurriculumSourceUrl } = await load('curriculum-registry');
const { readCurriculumRegistry } = await load('curriculum-registry.server');
const edition = { id:'e',board:'CBSE',academic_year:'2026-27',grade:6,track:'board_aligned',review_status:'approved',applicability_status:'confirmed' };
const chapter = { id:'c',edition_id:'e',review_status:'approved' };
const citations = [{ chapter_id:'c',source_id:'s',locator:'page 11' }];
const sources = [{ id:'s',verification_status:'verified',document_sha256:'a'.repeat(64),rights_status:'licensed' }];
const selection = { board:'CBSE',academicYear:'2026-27',grade:6,track:'board_aligned' };
assert.deepEqual(approvedCurriculumBlockers(edition,chapter,citations,sources,selection),[]);
for (const patch of [{board:'CISCE'},{academicYear:'2025-26'},{grade:5},{track:'supplementary'}]) {
  assert.ok(approvedCurriculumBlockers(edition,chapter,citations,sources,{...selection,...patch}).length);
}
for (const patch of [{review_status:'needs_review'},{review_status:'withdrawn'},{applicability_status:'conflict'}]) {
  assert.ok(approvedCurriculumBlockers({...edition,...patch},chapter,citations,sources,selection).length);
}
assert.ok(approvedCurriculumBlockers(edition,{...chapter,edition_id:'other'},citations,sources,selection).length);
assert.ok(approvedCurriculumBlockers(edition,chapter,[],sources,selection).length);
assert.ok(approvedCurriculumBlockers(edition,chapter,citations,[],selection).length);
assert.ok(approvedCurriculumBlockers(edition,chapter,citations,[{...sources[0],rights_status:'metadata_only'}],selection).length);
assert.ok(approvedCurriculumBlockers(edition,chapter,citations,[{...sources[0],document_sha256:null}],selection).length);
for (const url of ['javascript:alert(1)','http://example.com','https://user:secret@example.com','invalid']) assert.equal(safeCurriculumSourceUrl(url),null);
assert.equal(safeCurriculumSourceUrl('https://cbseacademic.nic.in/ct-ai.html'),'https://cbseacademic.nic.in/ct-ai.html');

const flag = process.env.CURRICULUM_REGISTRY_ENABLED;
const warn = console.warn;
try {
  delete process.env.CURRICULUM_REGISTRY_ENABLED;
  assert.equal((await readCurriculumRegistry({from(){throw Error('Must not query when disabled');}},'u')).state,'disabled');
  process.env.CURRICULUM_REGISTRY_ENABLED = 'true';
  const mock = (membership, result) => ({ from(table) {
    const query = { select(){return this;},eq(){return this;},order(){return this;},limit(){return this;},
      maybeSingle(){return Promise.resolve(membership);}, then(resolve,reject){return Promise.resolve(result).then(resolve,reject);} };
    return query;
  }});
  await assert.rejects(readCurriculumRegistry(mock({data:null},{}),'u'),/membership/);
  const logs=[]; console.warn=(line)=>logs.push(line);
  const failed = await readCurriculumRegistry(mock({data:{org_id:'o'}},{error:{message:'SECRET DATABASE DETAIL'}}),'u');
  assert.equal(failed.state,'unavailable'); assert.doesNotMatch(JSON.stringify(failed)+logs.join(''),/SECRET/);
  assert.equal((await readCurriculumRegistry(mock({data:{org_id:'o'}},{data:[]}),'u')).state,'ready');
} finally {
  console.warn=warn;
  if(flag===undefined) delete process.env.CURRICULUM_REGISTRY_ENABLED; else process.env.CURRICULUM_REGISTRY_ENABLED=flag;
}

// In-memory PostgreSQL only. No environment file, external database or paid provider.
const db = new PGlite();
try {
  await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
    create table public.org_members(user_id uuid,org_id uuid);
    grant usage on schema public,auth to authenticated,anon;
    grant select on public.org_members to authenticated;
    insert into public.org_members values ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000010');`);
  const sql = await fs.readFile('supabase/migrations/20261021000100_curriculum_source_registry.sql','utf8');
  await db.exec(sql);
  assert.equal((await db.query('select count(*)::int as n from curriculum_editions')).rows[0].n,7);
  assert.equal((await db.query("select count(*)::int as n from curriculum_editions where review_status='approved'")).rows[0].n,0);
  await assert.rejects(db.exec("update curriculum_editions set review_status='approved' where grade=6"),/check constraint/);
  await assert.rejects(db.exec("update curriculum_sources set verification_status='verified'"),/check constraint/);
  await db.exec("set role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);");
  assert.equal((await db.query('select count(*)::int as n from curriculum_editions')).rows[0].n,7);
  await assert.rejects(db.exec("update curriculum_editions set review_status='approved'"),/permission denied/);
  await assert.rejects(db.exec("delete from curriculum_sources"),/permission denied/);
  await db.exec("select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);");
  for (const table of ['curriculum_sources','curriculum_editions','curriculum_registry_chapters','curriculum_registry_citations']) {
    assert.equal((await db.query(`select count(*)::int as n from ${table}`)).rows[0].n,0);
  }
  await db.exec('reset role; set role anon;');
  await assert.rejects(db.query('select * from curriculum_sources'),/permission denied/);
  console.log('PASS: curriculum selection/review/rights guards, safe links, feature flag, membership/errors and SQL access controls.');
} finally { await db.close(); }
