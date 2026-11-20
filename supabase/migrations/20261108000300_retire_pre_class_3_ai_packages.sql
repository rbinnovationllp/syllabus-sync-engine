-- Retire Class 1–2 AI package catalogue entries from new sale.
-- Historical subscriptions, payments, entitlements and package rows are retained unchanged.
begin;

update public.ai_education_premium_package_catalog
set active = false,
    featured = false,
    updated_at = now()
where grades && array['1','2']::text[];

commit;
