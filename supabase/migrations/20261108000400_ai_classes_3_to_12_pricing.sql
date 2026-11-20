-- Approved AI Classes catalogue pricing for new prepaid quotations only.
-- Historical subscriptions, payments, receipt metadata and paid term dates are not changed.
begin;

alter table public.ai_education_premium_package_catalog
  add column if not exists available_billing_intervals text[] not null default array['monthly','annual']::text[];

update public.ai_education_premium_package_catalog
set available_billing_intervals = array['monthly','annual']::text[]
where available_billing_intervals is null;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'premium_package_billing_intervals_valid'
  ) then
    alter table public.ai_education_premium_package_catalog
      add constraint premium_package_billing_intervals_valid check (
        cardinality(available_billing_intervals) > 0
        and available_billing_intervals <@ array['monthly','annual']::text[]
        and array_position(available_billing_intervals, null) is null
      );
  end if;
end $$;

-- Existing INR codes remain the renewal codes. Changing these values affects only new quotes;
-- each existing subscription retains its immutable price and package metadata snapshot.
update public.ai_education_premium_package_catalog
set monthly_price_inr = 2500,
    annual_price_inr = 25000,
    available_billing_intervals = array['monthly','annual']::text[],
    active = true,
    featured = false,
    updated_at = now()
where code = 'classes_3_5' and lower(currency) = 'inr';

update public.ai_education_premium_package_catalog
set monthly_price_inr = 3000,
    annual_price_inr = 30000,
    available_billing_intervals = array['monthly','annual']::text[],
    active = true,
    featured = false,
    updated_at = now()
where code in ('classes_6_8','classes_9_10','classes_11_12') and lower(currency) = 'inr';

-- Zero is a non-price placeholder required by the historical non-null catalogue column.
-- The availability array, UI and quote function make this bundle annual-only.
insert into public.ai_education_premium_package_catalog
  (code,label,grades,monthly_price_inr,annual_price_inr,currency,active,featured,sort_order,
   gst_rate,gst_inclusive,group_kind,available_billing_intervals)
values
  ('classes_3_12_school','Complete School AI Classes · Classes 3–12',
   array['3','4','5','6','7','8','9','10','11','12'],0,85000,'inr',true,true,90,
   18,true,'school',array['annual']::text[])
on conflict (code) do update set
  label = excluded.label,
  grades = excluded.grades,
  monthly_price_inr = excluded.monthly_price_inr,
  annual_price_inr = excluded.annual_price_inr,
  currency = 'inr',
  active = true,
  featured = true,
  sort_order = excluded.sort_order,
  gst_rate = excluded.gst_rate,
  gst_inclusive = true,
  group_kind = 'school',
  available_billing_intervals = array['annual']::text[],
  updated_at = now();

-- Keep all Class 1–2 and mixed historical catalogue records retired from new sale and renewal.
update public.ai_education_premium_package_catalog
set active = false,
    featured = false,
    updated_at = now()
where grades && array['1','2']::text[];

create or replace function public.premium_create_quote(p_org uuid,p_code text,p_interval text) returns jsonb
language plpgsql security definer set search_path=public as $$
declare c ai_education_premium_package_catalog; s ai_education_premium_subscriptions; listed integer; base integer; total integer;
begin
 if not exists(select 1 from org_members where org_id=p_org and user_id=auth.uid() and role::text in ('admin','super_admin','owner')) then raise exception 'PREMIUM_ADMIN_REQUIRED'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_org::text,17));
 if p_interval not in ('monthly','annual') then raise exception 'PREMIUM_INTERVAL_INVALID'; end if;
 select * into c from ai_education_premium_package_catalog where code=p_code and active
 and (effective_from is null or effective_from<=now()) and (effective_to is null or effective_to>now()) for share;
 if not found or lower(c.currency) not in ('inr','usd') then raise exception 'PREMIUM_PACKAGE_UNAVAILABLE'; end if;
 if not (p_interval = any(c.available_billing_intervals)) then raise exception 'PREMIUM_INTERVAL_UNAVAILABLE'; end if;
 if c.code = 'classes_3_12_school' and lower(c.currency) <> 'inr' then raise exception 'PREMIUM_PACKAGE_UNAVAILABLE'; end if;
 listed := case when p_interval='monthly' then c.monthly_price_inr else c.annual_price_inr end * 100;
 if listed<=0 then raise exception 'PREMIUM_PACKAGE_UNAVAILABLE'; end if;
 base := case when c.gst_inclusive then round(listed/(1+c.gst_rate/100)) else listed end;
 total := case when c.gst_inclusive then listed else base+round(base*c.gst_rate/100) end;
 if exists(select 1 from ai_education_premium_subscriptions x join ai_education_premium_entitlements e on e.subscription_id=x.id
 where x.org_id=p_org and x.status in ('active','cancelled') and x.renews_at>now() and e.grade=any(c.grades)
 and coalesce(x.metadata->>'package_code','')<>p_code) then raise exception 'PREMIUM_OVERLAPPING_COVERAGE'; end if;
 if exists(select 1 from ai_education_premium_subscriptions where org_id=p_org and status='active' and starts_at>now() and metadata->>'package_code'=p_code) then raise exception 'PREMIUM_RENEWAL_ALREADY_SCHEDULED'; end if;
 select * into s from ai_education_premium_subscriptions where org_id=p_org and status='pending_payment'
 and metadata->>'package_code'=p_code and billing_interval=p_interval and final_amount_minor=total
 and base_amount_minor=base and tax_amount_minor=total-base and metadata->'selected_grades'=to_jsonb(c.grades) and created_at>now()-interval '15 minutes' order by created_at desc limit 1;
 if found then return to_jsonb(s); end if;
 if (select count(*) from ai_education_premium_subscriptions where org_id=p_org and created_at>now()-interval '1 minute')>=5 then raise exception 'PREMIUM_CHECKOUT_RATE_LIMIT'; end if;
 insert into ai_education_premium_subscriptions(org_id,billing_interval,currency,base_amount_minor,tax_amount_minor,final_amount_minor,status,provider,created_by,metadata)
 values(p_org,p_interval,lower(c.currency),base,total-base,total,'pending_payment','razorpay',auth.uid(),jsonb_build_object('package_code',c.code,'package_label',c.label,'selected_grades',c.grades,'gst_rate',c.gst_rate,'gst_inclusive',c.gst_inclusive,'billing_mode','prepaid','pricing_source','package_catalog')) returning * into s;
 return to_jsonb(s);
end; $$;
revoke all on function public.premium_create_quote(uuid,text,text) from public,anon;
grant execute on function public.premium_create_quote(uuid,text,text) to authenticated;

-- The trial remains hidden, but its direct RPC follows the same annual-only bundle rule.
create or replace function public.premium_start_trial(p_org uuid, p_code text, p_interval text) returns public.ai_education_premium_trials
language plpgsql security definer set search_path=public as $$
declare c public.ai_education_premium_package_catalog; t public.ai_education_premium_trials;
begin
 if not exists(select 1 from public.org_members where org_id=p_org and user_id=auth.uid() and role::text in ('admin','super_admin','owner')) then raise exception 'PREMIUM_ADMIN_REQUIRED'; end if;
 if p_interval not in ('monthly','annual') then raise exception 'PREMIUM_INTERVAL_INVALID'; end if;
 select * into c from public.ai_education_premium_package_catalog where code=p_code and active and (effective_from is null or effective_from<=now()) and (effective_to is null or effective_to>now());
 if not found or not (p_interval = any(c.available_billing_intervals)) then raise exception 'PREMIUM_PACKAGE_UNAVAILABLE'; end if;
 if c.code = 'classes_3_12_school' and lower(c.currency) <> 'inr' then raise exception 'PREMIUM_PACKAGE_UNAVAILABLE'; end if;
 if exists(select 1 from public.ai_education_premium_trials where org_id=p_org) then raise exception 'PREMIUM_TRIAL_ALREADY_USED'; end if;
 insert into public.ai_education_premium_trials(org_id,package_code,selected_grades,intended_billing_interval,activated_by)
 values(p_org,c.code,c.grades,p_interval,auth.uid()) returning * into t;
 return t;
end; $$;
revoke all on function public.premium_start_trial(uuid,text,text) from public,anon;
grant execute on function public.premium_start_trial(uuid,text,text) to authenticated;

commit;
