-- Written-answer coaching: point-by-point coaching on an exam-style answer against Gradify's own marking points.
-- An Ultra feature: only 'pro' has a limit, so Gradify Pro ('plus') is answered "not_in_plan" by the same claim as
-- everything else. No schema change: a feature is a row. Nothing here runs until the owner applies it.
insert into public.ai_features (feature, label, ultra_only) values ('written', 'Written answer coaching', true)
  on conflict (feature) do nothing;
insert into public.ai_modes (mode, feature) values ('written', 'written')
  on conflict (mode) do nothing;
-- 40 coached answers a month on Ultra. No row for 'plus'.
insert into public.ai_limits (feature, plan, per_period) values ('written', 'pro', 40)
  on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('written', 'claude-sonnet-5-5')
  on conflict (feature) do nothing;
-- gives the migrate tool an object to check for this data-only migration
create index if not exists ai_modes_feature_idx on public.ai_modes (feature);
