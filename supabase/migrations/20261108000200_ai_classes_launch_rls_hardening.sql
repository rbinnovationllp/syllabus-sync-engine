-- AI Classes launch RLS hardening. Forward-only: replaces only policies owned by
-- the AI Classes launch tables and the Premium assignment surface.
begin;

create or replace function public.ai_classes_launch_grade_allowed(p_grade text) returns boolean
language sql immutable set search_path=public as $$
  select p_grade = any (array['3','4','5','6','7','8','9','10','11','12']::text[])
$$;

create or replace function public.ai_classes_launch_grades_allowed(p_grades text[]) returns boolean
language sql immutable set search_path=public as $$
  select cardinality(p_grades) > 0
    and p_grades <@ array['3','4','5','6','7','8','9','10','11','12']::text[]
$$;

-- Historical Class 1–2 records are retained, but must never grant new AI
-- Classes access or permit a generation through a direct RPC call.
create or replace function public.premium_has_class(p_org uuid, p_grade text, p_user uuid default auth.uid()) returns boolean
language sql stable security definer set search_path=public as $$
 select public.ai_classes_launch_grade_allowed(p_grade)
 and exists(
   select 1 from public.org_members m
   where m.org_id=p_org and m.user_id=p_user
   and (m.role::text in ('admin','super_admin','owner') or exists(
     select 1 from public.ai_education_premium_teacher_assignments a
     where a.org_id=p_org and a.user_id=p_user and a.grade=p_grade and a.active
   ))
 )
 and (
   exists(
     select 1 from public.ai_education_premium_entitlements e
     join public.ai_education_premium_subscriptions s on s.id=e.subscription_id and s.org_id=e.org_id
     where e.org_id=p_org and e.grade=p_grade and e.status='active'
       and s.status in ('active','cancelled') and e.starts_at<=now() and e.ends_at>now()
       and s.starts_at<=now() and s.renews_at>now()
   )
   or exists(
     select 1 from public.ai_education_premium_trials t
     where t.org_id=p_org and t.status='active' and t.starts_at<=now()
       and t.ends_at>now() and p_grade=any(t.selected_grades)
   )
 );
$$;
revoke all on function public.premium_has_class(uuid,text,uuid) from public, anon;
grant execute on function public.premium_has_class(uuid,text,uuid) to authenticated, service_role;

-- These guards apply to direct RPC/database requests as well as UI/server routes.
create or replace function public.enforce_ai_classes_launch_eligibility() returns trigger
language plpgsql set search_path=public as $$
declare selected_grades text[];
begin
  if tg_table_name = 'ai_education_premium_subscriptions' then
    select coalesce(array_agg(value), array[]::text[]) into selected_grades
      from jsonb_array_elements_text(coalesce(new.metadata->'selected_grades', '[]'::jsonb)) value;
    if not public.ai_classes_launch_grades_allowed(selected_grades) then
      raise exception 'AI_CLASSES_LAUNCH_GRADES_3_TO_12_REQUIRED';
    end if;
  elsif tg_table_name = 'ai_education_premium_trials' then
    if not public.ai_classes_launch_grades_allowed(new.selected_grades) then
      raise exception 'AI_CLASSES_LAUNCH_GRADES_3_TO_12_REQUIRED';
    end if;
  else
    if not public.ai_classes_launch_grade_allowed(new.grade) then
      raise exception 'AI_CLASSES_LAUNCH_GRADES_3_TO_12_REQUIRED';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists ai_classes_subscription_grades on public.ai_education_premium_subscriptions;
create trigger ai_classes_subscription_grades before insert or update of metadata
  on public.ai_education_premium_subscriptions for each row execute function public.enforce_ai_classes_launch_eligibility();
drop trigger if exists ai_classes_trial_grades on public.ai_education_premium_trials;
create trigger ai_classes_trial_grades before insert or update of selected_grades
  on public.ai_education_premium_trials for each row execute function public.enforce_ai_classes_launch_eligibility();
drop trigger if exists ai_classes_assignment_grades on public.ai_education_premium_teacher_assignments;
create trigger ai_classes_assignment_grades before insert or update of grade
  on public.ai_education_premium_teacher_assignments for each row execute function public.enforce_ai_classes_launch_eligibility();
drop trigger if exists ai_classes_entitlement_grades on public.ai_education_premium_entitlements;
create trigger ai_classes_entitlement_grades before insert or update of grade
  on public.ai_education_premium_entitlements for each row execute function public.enforce_ai_classes_launch_eligibility();
drop trigger if exists ai_classes_plan_grades on public.ai_education_premium_teaching_plans;
create trigger ai_classes_plan_grades before insert or update of grade
  on public.ai_education_premium_teaching_plans for each row execute function public.enforce_ai_classes_launch_eligibility();

-- Drop all permissive launch policies before replacement. PostgreSQL combines
-- permissive policies with OR, so retaining an old policy would defeat a new one.
drop policy if exists ai_programme_profiles_read on public.ai_programme_profiles;
drop policy if exists ai_programme_profiles_admin_write on public.ai_programme_profiles;
drop policy if exists ai_readiness_read on public.ai_programme_readiness_checks;
drop policy if exists ai_readiness_admin_write on public.ai_programme_readiness_checks;
drop policy if exists ai_consents_read on public.ai_programme_consents;
drop policy if exists ai_consents_admin_write on public.ai_programme_consents;
drop policy if exists ai_tool_reviews_read on public.ai_tool_safety_reviews;
drop policy if exists ai_tool_reviews_admin_write on public.ai_tool_safety_reviews;
drop policy if exists ai_training_read on public.ai_teacher_training_records;
drop policy if exists ai_training_teacher_write on public.ai_teacher_training_records;
drop policy if exists ai_training_teacher_update on public.ai_teacher_training_records;
drop policy if exists ai_delivery_read on public.ai_classroom_delivery_evidence;
drop policy if exists ai_delivery_teacher_write on public.ai_classroom_delivery_evidence;
drop policy if exists ai_portfolios_read on public.ai_student_portfolios;
drop policy if exists ai_portfolios_teacher_write on public.ai_student_portfolios;
drop policy if exists ai_assessments_read on public.ai_student_assessments;
drop policy if exists ai_assessments_teacher_write on public.ai_student_assessments;
drop policy if exists "Org admins manage AI Education Premium teachers" on public.ai_education_premium_teacher_assignments;
drop policy if exists "Teachers read own AI Education Premium assignments" on public.ai_education_premium_teacher_assignments;

create policy ai_programme_member_read on public.ai_programme_profiles for select to authenticated using (public.is_org_member(org_id));
create policy ai_programme_admin_write on public.ai_programme_profiles for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id) and updated_by = auth.uid());
create policy ai_readiness_member_read on public.ai_programme_readiness_checks for select to authenticated using (public.is_org_member(org_id));
create policy ai_readiness_admin_write on public.ai_programme_readiness_checks for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id) and updated_by = auth.uid());
create policy ai_consent_member_read on public.ai_programme_consents for select to authenticated using (public.is_org_member(org_id));
create policy ai_consent_admin_write on public.ai_programme_consents for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id) and (confirmed_by is null or confirmed_by = auth.uid()));
create policy ai_tool_safety_member_read on public.ai_tool_safety_reviews for select to authenticated using (public.is_org_member(org_id));
create policy ai_tool_safety_admin_write on public.ai_tool_safety_reviews for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id) and (reviewed_by is null or reviewed_by = auth.uid()));

create policy ai_training_admin_read on public.ai_teacher_training_records for select to authenticated using (public.is_org_admin(org_id));
create policy ai_training_self_read on public.ai_teacher_training_records for select to authenticated using (user_id = auth.uid() and public.is_org_member(org_id));
create policy ai_training_self_insert on public.ai_teacher_training_records for insert to authenticated with check (user_id = auth.uid() and public.is_org_member(org_id));
create policy ai_training_self_update on public.ai_teacher_training_records for update to authenticated using (user_id = auth.uid() and public.is_org_member(org_id)) with check (user_id = auth.uid() and public.is_org_member(org_id));
create policy ai_training_admin_manage on public.ai_teacher_training_records for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));

create policy ai_delivery_admin_read on public.ai_classroom_delivery_evidence for select to authenticated using (public.is_org_admin(org_id));
create policy ai_delivery_teacher_read_own on public.ai_classroom_delivery_evidence for select to authenticated using (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_delivery_teacher_insert on public.ai_classroom_delivery_evidence for insert to authenticated with check (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_delivery_teacher_update_own on public.ai_classroom_delivery_evidence for update to authenticated using (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid())) with check (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_delivery_admin_manage on public.ai_classroom_delivery_evidence for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));

create policy ai_portfolio_admin_read on public.ai_student_portfolios for select to authenticated using (public.is_org_admin(org_id));
create policy ai_portfolio_teacher_read_own on public.ai_student_portfolios for select to authenticated using (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_portfolio_teacher_insert on public.ai_student_portfolios for insert to authenticated with check (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_portfolio_teacher_update_own on public.ai_student_portfolios for update to authenticated using (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid())) with check (recorded_by = auth.uid() and public.premium_has_class(org_id, grade, auth.uid()));
create policy ai_portfolio_admin_manage on public.ai_student_portfolios for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));
create policy ai_assessment_admin_read on public.ai_student_assessments for select to authenticated using (public.is_org_admin(org_id));
create policy ai_assessment_teacher_read_own on public.ai_student_assessments for select to authenticated using (assessed_by = auth.uid() and exists (select 1 from public.ai_student_portfolios p where p.id = portfolio_id and public.premium_has_class(p.org_id, p.grade, auth.uid())));
create policy ai_assessment_teacher_insert on public.ai_student_assessments for insert to authenticated with check (assessed_by = auth.uid() and exists (select 1 from public.ai_student_portfolios p where p.id = portfolio_id and p.org_id = ai_student_assessments.org_id and public.premium_has_class(p.org_id, p.grade, auth.uid())));
create policy ai_assessment_teacher_update_own on public.ai_student_assessments for update to authenticated using (assessed_by = auth.uid()) with check (assessed_by = auth.uid() and exists (select 1 from public.ai_student_portfolios p where p.id = portfolio_id and p.org_id = ai_student_assessments.org_id and public.premium_has_class(p.org_id, p.grade, auth.uid())));
create policy ai_assessment_admin_manage on public.ai_student_assessments for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id));

create policy ai_classes_assignment_admin_manage on public.ai_education_premium_teacher_assignments for all to authenticated using (public.is_org_admin(org_id)) with check (public.is_org_admin(org_id) and assigned_by = auth.uid() and exists (select 1 from public.org_members m where m.org_id = ai_education_premium_teacher_assignments.org_id and m.user_id = ai_education_premium_teacher_assignments.user_id));
create policy ai_classes_assignment_admin_read on public.ai_education_premium_teacher_assignments for select to authenticated using (public.is_org_admin(org_id));
create policy ai_classes_assignment_teacher_read_self on public.ai_education_premium_teacher_assignments for select to authenticated using (user_id = auth.uid() and public.is_org_member(org_id));

commit;
