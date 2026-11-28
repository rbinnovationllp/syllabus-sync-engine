-- Persisted AI Class timetable periods. This is additive and must first be
-- applied to an isolated database after 20261127000100.

update public.ai_class_schedule_configs set section_name = '' where section_name is null;
alter table public.ai_class_schedule_configs alter column section_name set default '';
alter table public.ai_class_schedule_configs alter column section_name set not null;

create table if not exists public.ai_timetable_periods (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  schedule_config_id uuid not null references public.ai_class_schedule_configs(id) on delete cascade,
  lesson_number integer not null check (lesson_number > 0),
  chapter_number integer check (chapter_number > 0),
  lesson_kind text not null check (lesson_kind in ('chapter', 'contingency')),
  scheduled_on date,
  status text not null check (status in ('scheduled', 'unscheduled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'scheduled' and scheduled_on is not null) or (status = 'unscheduled' and scheduled_on is null)),
  unique (schedule_config_id, lesson_number)
);

alter table public.ai_timetable_periods enable row level security;
create policy ai_timetable_periods_member_read on public.ai_timetable_periods
  for select to authenticated using (public.is_org_member(org_id));
create policy ai_timetable_periods_admin_write on public.ai_timetable_periods
  for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));

create or replace function public.save_ai_timetable(
  p_session_id uuid,
  p_grade integer,
  p_section_name text,
  p_periods_per_week integer,
  p_period_minutes integer,
  p_teaching_weekdays jsonb,
  p_unavailable_dates jsonb,
  p_contingency_percent integer,
  p_required_periods integer,
  p_available_periods integer,
  p_curriculum_version text,
  p_periods jsonb
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_org_id uuid;
  v_config_id uuid;
  v_curriculum_id uuid;
  v_expected integer;
  v_starts_on date;
  v_ends_on date;
begin
  select org_id, starts_on, ends_on into v_org_id, v_starts_on, v_ends_on from public.ai_school_sessions where id = p_session_id for update;
  if v_org_id is null or not public.is_org_admin(v_org_id) then
    raise exception 'School administrator access is required.' using errcode = '42501';
  end if;
  if p_grade not between 3 and 12 then
    raise exception 'AI Classes are available for Classes 3–12 only.' using errcode = '22023';
  end if;
  if p_periods_per_week not between 1 and 10 or p_period_minutes not between 15 and 180
    or p_contingency_percent not between 0 and 40 or p_required_periods < 1 or p_available_periods < 0 then
    raise exception 'The timetable inputs are invalid.' using errcode = '22023';
  end if;
  if jsonb_typeof(p_teaching_weekdays) <> 'array' or jsonb_typeof(p_unavailable_dates) <> 'array' or jsonb_typeof(p_periods) <> 'array' then
    raise exception 'Timetable data must be arrays.' using errcode = '22023';
  end if;
  v_expected := p_required_periods + ceil(p_required_periods * p_contingency_percent / 100.0)::integer;
  if jsonb_array_length(p_periods) <> v_expected then
    raise exception 'The timetable must retain every required and contingency period.' using errcode = '22023';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_periods) as item(lesson_number integer, chapter_number integer, lesson_kind text, scheduled_on date, status text)
    where item.lesson_number not between 1 and v_expected
      or item.lesson_kind not in ('chapter', 'contingency')
      or (item.lesson_kind = 'chapter' and item.chapter_number is null)
      or (item.lesson_kind = 'contingency' and item.chapter_number is not null)
      or item.status not in ('scheduled', 'unscheduled')
      or (item.status = 'scheduled' and item.scheduled_on is null)
      or (item.status = 'unscheduled' and item.scheduled_on is not null)
      or (item.scheduled_on is not null and (item.scheduled_on < v_starts_on or item.scheduled_on > v_ends_on))
  ) or (select count(distinct item.lesson_number) from jsonb_to_recordset(p_periods) as item(lesson_number integer)) <> v_expected then
    raise exception 'The timetable periods are invalid.' using errcode = '22023';
  end if;

  insert into public.ai_curriculum_versions (grade, version, course_title, year_end_outcome, review_status, reference_status)
  values (p_grade, p_curriculum_version, format('Class %s AI Classes', p_grade), 'Draft curriculum outcome pending academic approval.', 'draft_pending_academic_approval', 'Syllabus Synk draft registry')
  on conflict (grade, version) do nothing;
  select id into v_curriculum_id from public.ai_curriculum_versions where grade = p_grade and version = p_curriculum_version;

  insert into public.ai_class_schedule_configs (
    org_id, session_id, grade, section_name, periods_per_week, period_minutes, teaching_weekdays, unavailable_dates, created_by, updated_at
  ) values (
    v_org_id, p_session_id, p_grade, coalesce(p_section_name, ''), p_periods_per_week, p_period_minutes, p_teaching_weekdays, p_unavailable_dates, auth.uid(), now()
  ) on conflict (session_id, grade, section_name) do update set
    periods_per_week = excluded.periods_per_week,
    period_minutes = excluded.period_minutes,
    teaching_weekdays = excluded.teaching_weekdays,
    unavailable_dates = excluded.unavailable_dates,
    updated_at = now()
  returning id into v_config_id;

  delete from public.ai_timetable_periods where schedule_config_id = v_config_id;
  insert into public.ai_timetable_periods (org_id, schedule_config_id, lesson_number, chapter_number, lesson_kind, scheduled_on, status, updated_at)
  select
    v_org_id,
    v_config_id,
    item.lesson_number,
    item.chapter_number,
    item.lesson_kind,
    item.scheduled_on,
    item.status,
    now()
  from jsonb_to_recordset(p_periods) as item(
    lesson_number integer,
    chapter_number integer,
    lesson_kind text,
    scheduled_on date,
    status text
  );

  insert into public.ai_schedule_feasibility_runs (
    org_id, schedule_config_id, curriculum_version_id, contingency_percent, required_periods, available_periods, result, details, created_by
  ) values (
    v_org_id, v_config_id, v_curriculum_id, p_contingency_percent, p_required_periods, p_available_periods,
    case when p_available_periods >= v_expected then 'feasible' else 'shortfall' end,
    jsonb_build_object('curriculum_version', p_curriculum_version, 'total_required_periods', v_expected, 'unscheduled_periods', greatest(v_expected - p_available_periods, 0)),
    auth.uid()
  );
  return v_config_id;
end;
$$;

revoke all on function public.save_ai_timetable(uuid, integer, text, integer, integer, jsonb, jsonb, integer, integer, integer, text, jsonb) from public;
grant execute on function public.save_ai_timetable(uuid, integer, text, integer, integer, jsonb, jsonb, integer, integer, integer, text, jsonb) to authenticated;
