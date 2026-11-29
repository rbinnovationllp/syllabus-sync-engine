import crypto from 'node:crypto';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { Client } from 'pg';

const ref='fkkbsehmjemlgjiayxny';
const env=Object.fromEntries(fs.readFileSync('.env.qa','utf8').split(/\r?\n/).flatMap(l=>{const m=l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);return m?[[m[1],m[2].replace(/^['"]|['"]$/g,'')]]:[]}));
if(env.QA_MODE!=='true'||env.QA_SUPABASE_PROJECT_REF!==ref||env.SUPABASE_URL!==`https://${ref}.supabase.co`||!env.SUPABASE_SECRET_KEY)throw Error('Refusing non-QA or incomplete configuration.');
const target=new URL(env.QA_DATABASE_URL);if(target.hostname!=='aws-0-ap-southeast-2.pooler.supabase.com'||target.port!=='5432'||decodeURIComponent(target.username)!==`postgres.${ref}`)throw Error('Refusing non-QA database.');
const credentialFile='.qa-test-credentials.json';
const credentials=fs.existsSync(credentialFile)?JSON.parse(fs.readFileSync(credentialFile,'utf8')):{};
const people=[['platform_super_admin','qa.platform.admin@fictional.invalid','super_admin',null],['school_a_admin','qa.school.a.admin@fictional.invalid','admin','a'],['school_b_admin','qa.school.b.admin@fictional.invalid','admin','b'],['school_a_teacher','qa.school.a.teacher@fictional.invalid','teacher','a'],['school_b_teacher','qa.school.b.teacher@fictional.invalid','teacher','b'],['new_user','qa.new.user@fictional.invalid','viewer',null],['inactive_user','qa.inactive.user@fictional.invalid','viewer',null]];
const supabase=createClient(env.SUPABASE_URL,env.SUPABASE_SECRET_KEY,{auth:{autoRefreshToken:false,persistSession:false}});
const clean=new URL(target);clean.searchParams.delete('sslmode');const pg=new Client({connectionString:clean.toString(),ssl:{ca:fs.readFileSync('.qa-supabase-root.crt','utf8'),rejectUnauthorized:true,servername:target.hostname}});
await pg.connect();
const userIds={};
for(const [label,email] of people){if(!credentials[label])credentials[label]={email,password:crypto.randomBytes(18).toString('base64url')};const found=await supabase.auth.admin.listUsers({page:1,perPage:1000});let userId=found.data.users.find(u=>u.email===email)?.id;if(!userId){const created=await supabase.auth.admin.createUser({email,password:credentials[label].password,email_confirm:true,user_metadata:{qa_test:true,label}});if(created.error)throw created.error;userId=created.data.user.id;}userIds[label]=userId;await pg.query('insert into profiles(id,display_name,email) values($1,$2,$3) on conflict(id) do update set display_name=excluded.display_name,email=excluded.email',[userId,`QA ${label}`,email]);}
const orgs={};for(const key of ['a','b']){const label=`school_${key}_admin`;const existing=await pg.query('select id from organizations where name=$1',[`QA Fictional School ${key.toUpperCase()}`]);orgs[key]=existing.rows[0]?.id??crypto.randomUUID();if(!existing.rows[0]){await pg.query('insert into organizations(id,name,owner_id) values($1,$2,$3)',[orgs[key],`QA Fictional School ${key.toUpperCase()}`,userIds[label]]);await pg.query('insert into schools(id,org_id,name,country,city) values($1,$2,$3,$4,$5) on conflict do nothing',[crypto.randomUUID(),orgs[key],`QA Fictional School ${key.toUpperCase()}`,'Testland','Test City']);}}
for(const [label,,role,school] of people){const userId=userIds[label];await pg.query('insert into user_roles(id,user_id,role,org_id) values($1,$2,$3,$4) on conflict do nothing',[crypto.randomUUID(),userId,role,school?orgs[school]:null]);if(school)await pg.query('insert into org_members(id,org_id,user_id,role) values($1,$2,$3,$4) on conflict do nothing',[crypto.randomUUID(),orgs[school],userId,role]);}
await pg.end();fs.writeFileSync(credentialFile,JSON.stringify(credentials,null,2),{mode:0o600});console.log('PASS: seeded 7 fictional QA Auth users, two fictional schools, memberships and roles; credentials saved locally only.');
