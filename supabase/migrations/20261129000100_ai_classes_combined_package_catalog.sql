-- Approved prepaid AI Classes combination offers for new quotes only.
-- Existing subscription/payment/receipt snapshots are deliberately untouched.
begin;

insert into public.ai_education_premium_package_catalog
  (code,label,grades,monthly_price_inr,annual_price_inr,currency,active,featured,sort_order,
   gst_rate,gst_inclusive,group_kind,available_billing_intervals)
values
  ('classes_3_8','AI Classes · Classes 3–8',
   array['3','4','5','6','7','8'],5500,55000,'inr',true,false,35,
   18,true,'group',array['monthly','annual']::text[]),
  ('classes_3_10','AI Classes · Classes 3–10',
   array['3','4','5','6','7','8','9','10'],8500,85000,'inr',true,false,55,
   18,true,'group',array['monthly','annual']::text[]),
  ('classes_3_12','AI Classes · Classes 3–12',
   array['3','4','5','6','7','8','9','10','11','12'],11500,115000,'inr',true,false,75,
   18,true,'group',array['monthly','annual']::text[])
on conflict (code) do update set
  label = excluded.label,
  grades = excluded.grades,
  monthly_price_inr = excluded.monthly_price_inr,
  annual_price_inr = excluded.annual_price_inr,
  currency = 'inr',
  active = true,
  featured = false,
  sort_order = excluded.sort_order,
  gst_rate = 18,
  gst_inclusive = true,
  group_kind = 'group',
  available_billing_intervals = array['monthly','annual']::text[],
  updated_at = now();

commit;
