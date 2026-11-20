-- AI Classes launch workflows. Additive only: no historical academic, billing, or identity records are altered.
begin;

create table if not exists public.ai_programme_profiles (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  school_id uuid references public.schools(id) on delete set null,
  country text not null default 'India',
  board text not null default 'CBSE',
  language_code text not null default 'en' check (language_code in ('en','hi')),
  active_grades text[] not null default '{}' check (active_grades <@ array['3','4','5','6','7','8','9','10','11','12']),
  delivery_model text not null default 'teacher_led' check (delivery_model in ('teacher_led','blended','low_connectivity')),
  calendar_context text not null default '',
  readiness_status text not null default 'not_started' check (readiness_status in ('not_started','in_progress','ready')),
  consent_status text not null default 'not_started' check (consent_status in ('not_started','pending','confirmed')),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_programme_readiness_checks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  item_key text not null check (item_key in ('leadership_owner','teacher_capacity','devices_or_low_connectivity','safeguarding','curriculum_review','family_communication')),
  status text not null check (status in ('not_started','in_progress','complete')),
  notes text not null default '',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (org_id,item_key)
);

create table if not exists public.ai_programme_consents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  consent_type text not null check (consent_type in ('school_policy','family_communication','tool_data_review')),
  status text not null check (status in ('not_started','pending','confirmed')),
  evidence_reference text not null default '',
  confirmed_by uuid references auth.users(id) on delete set null,
  confirmed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (org_id,consent_type),
  check ((status = 'confirmed') = (confirmed_by is not null and confirmed_at is not null))
);

create table if not exists public.ai_tool_safety_reviews (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  tool_name text not null,
  intended_use text not null,
  minimum_grade integer not null check (minimum_grade between 3 and 12),
  data_policy text not null check (data_policy in ('no_student_data','teacher_managed','school_review_required')),
  supervision_notes text not null,
  status text not null default 'pending' check (status in ('pending','approved','blocked')),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (org_id,tool_name)
);

create table if not exists public.ai_teacher_training_records (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null check (module_key in ('ai_safety','classroom_delivery','assessment_evidence','tool_supervision')),
  status text not null default 'not_started' check (status in ('not_started','in_progress','complete')),
  practice_evidence text not null default '',
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (org_id,user_id,module_key),
  check ((status = 'complete') = (completed_at is not null))
);

create table if not exists public.ai_classroom_delivery_evidence (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  grade text not null check (grade in ('3','4','5','6','7','8','9','10','11','12')),
  lesson_plan_id uuid references public.ai_education_premium_teaching_plans(id) on delete set null,
  delivered_on date not null,
  activity_summary text not null check (length(activity_summary) between 5 and 2000),
  learner_count integer check (learner_count between 0 and 10000),
  safety_note text not null default '',
  recorded_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_student_portfolios (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  student_reference text not null check (length(student_reference) between 1 and 120),
  grade text not null check (grade in ('3','4','5','6','7','8','9','10','11','12')),
  title text not null check (length(title) between 2 and 200),
  evidence_summary text not null check (length(evidence_summary) between 5 and 3000),
  recorded_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_student_assessments (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  portfolio_id uuid not null references public.ai_student_portfolios(id) on delete cascade,
  rubric_level text not null check (rubric_level in ('emerging','developing','secure','extending')),
  teacher_observation text not null check (length(teacher_observation) between 5 and 3000),
  assessed_by uuid not null references auth.users(id) on delete restrict,
  assessed_at timestamptz not null default now(),
  unique (portfolio_id)
);

alter table public.ai_programme_profiles enable row level security;
alter table public.ai_programme_readiness_checks enable row level security;
alter table public.ai_programme_consents enable row level security;
alter table public.ai_tool_safety_reviews enable row level security;
alter table public.ai_teacher_training_records enable row level security;
alter table public.ai_classroom_delivery_evidence enable row level security;
alter table public.ai_student_portfolios enable row level security;
alter table public.ai_student_assessments enable row level security;

create policy ai_programme_profiles_read on public.ai_programme_profiles for select to authenticated using (public.is_org_member(org_id));
create policy ai_programme_profiles_admin_write on public.ai_programme_profiles for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));
create policy ai_readiness_read on public.ai_programme_readiness_checks for select to authenticated using (public.is_org_member(org_id));
create policy ai_readiness_admin_write on public.ai_programme_readiness_checks for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));
create policy ai_consents_read on public.ai_programme_consents for select to authenticated using (public.is_org_member(org_id));
create policy ai_consents_admin_write on public.ai_programme_consents for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));
create policy ai_tool_reviews_read on public.ai_tool_safety_reviews for select to authenticated using (public.is_org_member(org_id));
create policy ai_tool_reviews_admin_write on public.ai_tool_safety_reviews for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));
create policy ai_training_read on public.ai_teacher_training_records for select to authenticated using (public.is_org_admin(org_id) or user_id = auth.uid());
create policy ai_training_teacher_write on public.ai_teacher_training_records for insert to authenticated with check (public.is_org_member(org_id) and user_id = auth.uid());
create policy ai_training_teacher_update on public.ai_teacher_training_records for update to authenticated using (public.is_org_admin(org_id) or user_id = auth.uid()) with check (public.is_org_admin(org_id) or user_id = auth.uid());
create policy ai_delivery_read on public.ai_classroom_delivery_evidence for select to authenticated using (public.is_org_member(org_id));
create policy ai_delivery_teacher_write on public.ai_classroom_delivery_evidence for insert to authenticated with check (public.is_org_member(org_id) and recorded_by = auth.uid());
create policy ai_portfolios_read on public.ai_student_portfolios for select to authenticated using (public.is_org_member(org_id));
create policy ai_portfolios_teacher_write on public.ai_student_portfolios for insert to authenticated with check (public.is_org_member(org_id) and recorded_by = auth.uid());
create policy ai_assessments_read on public.ai_student_assessments for select to authenticated using (exists (select 1 from public.ai_student_portfolios p where p.id = portfolio_id and public.is_org_member(p.org_id)));
create policy ai_assessments_teacher_write on public.ai_student_assessments for insert to authenticated with check (exists (select 1 from public.ai_student_portfolios p where p.id = portfolio_id and p.org_id = org_id and public.is_org_member(p.org_id)) and assessed_by = auth.uid());

grant select, insert, update, delete on public.ai_programme_profiles, public.ai_programme_readiness_checks, public.ai_programme_consents, public.ai_tool_safety_reviews, public.ai_teacher_training_records, public.ai_classroom_delivery_evidence, public.ai_student_portfolios, public.ai_student_assessments to authenticated;
grant all on public.ai_programme_profiles, public.ai_programme_readiness_checks, public.ai_programme_consents, public.ai_tool_safety_reviews, public.ai_teacher_training_records, public.ai_classroom_delivery_evidence, public.ai_student_portfolios, public.ai_student_assessments to service_role;

commit;
