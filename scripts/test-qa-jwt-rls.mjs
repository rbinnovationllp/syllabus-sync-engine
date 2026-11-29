import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env=Object.fromEntries(fs.readFileSync('.env.qa','utf8').split(/\r?\n/).flatMap(l=>{const m=l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);return m?[[m[1],m[2].replace(/^['"]|['"]$/g,'')]]:[]}));
if(env.QA_MODE!=='true'||env.QA_SUPABASE_PROJECT_REF!=='fkkbsehmjemlgjiayxny'||env.SUPABASE_URL!=='https://fkkbsehmjemlgjiayxny.supabase.co')throw Error('Refusing non-QA target');
const credentials=JSON.parse(fs.readFileSync('.qa-test-credentials.json','utf8'));
async function session(label){const s=createClient(env.SUPABASE_URL,env.SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:false}});const r=await s.auth.signInWithPassword({email:credentials[label].email,password:credentials[label].password});if(r.error||!r.data.session)throw Error(`${label}: authentication failed`);return s}
const a=await session('school_a_admin'),b=await session('school_b_admin'),teacher=await session('school_a_teacher'),platform=await session('platform_super_admin');
const own=await a.from('organizations').select('id');
const cross=await b.from('organizations').select('id').eq('name','QA Fictional School A');
const teacherWrite=await teacher.from('organizations').update({name:'forbidden'}).eq('name','QA Fictional School A').select('id');
const platformRead=await platform.from('organizations').select('id');
const anon=await createClient(env.SUPABASE_URL,env.SUPABASE_PUBLISHABLE_KEY).from('organizations').select('id');
const results={admin_own:!own.error&&own.data.length>=1,cross_school:!cross.error&&cross.data.length===0,teacher_admin_write:!teacherWrite.error&&teacherWrite.data.length===0,superadmin_direct_school_data_denied:!platformRead.error&&platformRead.data.length===0,anonymous:!!anon.error||anon.data.length===0};
if(Object.values(results).some(v=>!v))throw Error(`RLS expectations failed: ${JSON.stringify(results)}`);
console.log(`PASS: QA JWT RLS ${JSON.stringify(results)}`);
