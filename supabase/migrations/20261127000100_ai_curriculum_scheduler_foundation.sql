-- AI Classes 3–12: additive curriculum registry and session-scheduler foundation.
-- This migration is intentionally forward-only. It must be applied first to an
-- isolated Supabase database; it has not been applied to any remote project.

create table if not exists public.ai_curriculum_versions (
  id uuid primary key default gen_random_uuid(),
  grade integer not null check (grade between 3 and 12),
  version text not null,
  course_title text not null,
  year_end_outcome text not null,
  review_status text not null check (review_status in ('draft_pending_academic_approval', 'approved', 'retired')),
  reference_status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (grade, version)
);

create table if not exists public.ai_curriculum_chapters (
  id uuid primary key default gen_random_uuid(),
  curriculum_version_id uuid not null references public.ai_curriculum_versions(id) on delete cascade,
  sequence integer not null check (sequence > 0),
  title text not null,
  summary text not null,
  topics jsonb not null default '[]'::jsonb,
  learning_outcomes jsonb not null default '[]'::jsonb,
  theory_periods integer not null check (theory_periods >= 0),
  practical_periods integer not null check (practical_periods >= 0),
  activities jsonb not null default '[]'::jsonb,
  assessment_guidance jsonb not null default '[]'::jsonb,
  resource_references jsonb not null default '[]'::jsonb,
  unique (curriculum_version_id, sequence)
);

create table if not exists public.ai_school_sessions (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  name text not null,
  starts_on date not null,
  ends_on date not null,
  calendar_context jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'active', 'closed')),
  created_by uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on >= starts_on)
);

create table if not exists public.ai_class_schedule_configs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  session_id uuid not null references public.ai_school_sessions(id) on delete cascade,
  grade integer not null check (grade between 3 and 12),
  section_name text,
  periods_per_week integer not null check (periods_per_week between 1 and 10),
  period_minutes integer not null check (period_minutes between 15 and 180),
  teaching_weekdays jsonb not null,
  unavailable_dates jsonb not null default '[]'::jsonb,
  teacher_user_id uuid,
  lab_available boolean not null default false,
  created_by uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (session_id, grade, section_name)
);

create table if not exists public.ai_schedule_feasibility_runs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  schedule_config_id uuid not null references public.ai_class_schedule_configs(id) on delete cascade,
  curriculum_version_id uuid not null references public.ai_curriculum_versions(id),
  contingency_percent integer not null default 15 check (contingency_percent between 0 and 40),
  required_periods integer not null check (required_periods > 0),
  available_periods integer not null check (available_periods >= 0),
  result text not null check (result in ('feasible', 'shortfall')),
  details jsonb not null default '{}'::jsonb,
  created_by uuid not null default auth.uid(),
  created_at timestamptz not null default now()
);

alter table public.ai_curriculum_versions enable row level security;
alter table public.ai_curriculum_chapters enable row level security;
alter table public.ai_school_sessions enable row level security;
alter table public.ai_class_schedule_configs enable row level security;
alter table public.ai_schedule_feasibility_runs enable row level security;

create policy ai_curriculum_versions_member_read on public.ai_curriculum_versions
  for select to authenticated using (true);
create policy ai_curriculum_chapters_member_read on public.ai_curriculum_chapters
  for select to authenticated using (true);

create policy ai_school_sessions_member_read on public.ai_school_sessions
  for select to authenticated using (public.is_org_member(org_id));
create policy ai_school_sessions_admin_write on public.ai_school_sessions
  for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));

create policy ai_class_schedule_configs_member_read on public.ai_class_schedule_configs
  for select to authenticated using (public.is_org_member(org_id));
create policy ai_class_schedule_configs_admin_write on public.ai_class_schedule_configs
  for all to authenticated using (public.is_org_admin(org_id)) with check (
    public.is_org_admin(org_id)
    and exists (select 1 from public.ai_school_sessions s where s.id = session_id and s.org_id = ai_class_schedule_configs.org_id)
  );

create policy ai_schedule_feasibility_member_read on public.ai_schedule_feasibility_runs
  for select to authenticated using (public.is_org_member(org_id));
create policy ai_schedule_feasibility_admin_write on public.ai_schedule_feasibility_runs
  for all to authenticated using (public.is_org_admin(org_id)) with check (
    public.is_org_admin(org_id)
    and exists (
      select 1 from public.ai_class_schedule_configs c
      where c.id = schedule_config_id and c.org_id = ai_schedule_feasibility_runs.org_id
    )
  );
