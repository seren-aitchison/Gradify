-- Explain it back (docs/EXPLAIN-IT-BACK.md): a learner explains a lesson from memory and Gradify AI compares it with the
-- lesson's own points. An Ultra feature: only 'pro' has a limit, so Gradify Pro ('plus') is answered "not_in_plan" by
-- the same claim as everything else (paid plan, consent to Gradify AI, age 13+, allowance, caps, rate limits).
-- No schema change: a feature is a row (20270101090000_ai_paid_only.sql). It writes no learner evidence.
-- Written for the owner to review; nothing here runs until it is applied.
-- a feature only Ultra has is marked, so the pricing page and the tests can tell it from one that is simply missing a row
alter table public.ai_features add column ultra_only boolean not null default false;
insert into public.ai_features (feature, label, ultra_only) values ('explainback', 'Explain it back', true)
  on conflict (feature) do nothing;
insert into public.ai_modes (mode, feature) values ('explainback', 'explainback')
  on conflict (mode) do nothing;
-- 20 explanations a month on Ultra (about 1p each at Sonnet's price: docs/AI-COSTS.md). No row for 'plus'.
insert into public.ai_limits (feature, plan, per_period) values ('explainback', 'pro', 20)
  on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('explainback', 'claude-sonnet-5-5')
  on conflict (feature) do nothing;
