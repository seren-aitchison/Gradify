-- Switch Gradify AI on for paid learners only (Gradify Pro and Gradify Ultra). NOT a migration: run it by hand in the Supabase
-- SQL editor, once, when you are ready. Nothing in the repository runs it.
--
-- Before you run it (docs/AI.md, "Switching on: the checklist"):
--   1. 20261119130000_fair_use_cap_includes_request.sql is applied and both Edge Functions are deployed.
--   2. ANTHROPIC_API_KEY is set (Supabase > Edge Functions > Secrets) and a spend limit is set in the Anthropic Console.
--   3. You've tested as an owner/tester account (docs/AI.md steps 3 to 5) and are happy with the budgets below.
--
-- Why "free = 0" does what you asked: ai_period() reports any paid, paid-up learner (Pro or Ultra) as plan 'pro' and everyone
-- else as 'free', and ai_claim_for refuses a request once the plan's allowance for the feature is used up ('allowance').
-- With the free allowances at 0, a free learner is refused every time, and every paid learner keeps their allowance.

begin;
update public.ai_limits set per_period = 0 where plan = 'free';
update public.ai_settings set enabled = true;
commit;

-- check
select feature, plan, per_period from public.ai_limits order by feature, plan;
select enabled, monthly_budget_pence, daily_budget_pence from public.ai_settings;

-- Off again at any time (takes effect on the next request):
--   update public.ai_settings set enabled = false;
-- Give free learners a taste again (the old numbers: tutor 5, explain 5, pack 1, quiz 2):
--   update public.ai_limits set per_period = 5 where plan = 'free' and feature in ('tutor', 'explain');
--   update public.ai_limits set per_period = 1 where plan = 'free' and feature = 'pack';
--   update public.ai_limits set per_period = 2 where plan = 'free' and feature = 'quiz';
--
-- Also: kit/data/billing.js AI_ALLOWANCES shows the free allowances on pricing.html and a test compares them with the
-- migration's seed; change both together if you keep free at 0 for good. PRO_ON_SALE there (Ultra on sale) is a separate switch.
