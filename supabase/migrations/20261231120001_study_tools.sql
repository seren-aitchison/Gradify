-- Gradify AI study tools (supabase/functions/study-tools, supabase/functions/_shared/tools.js): six modes that turn
-- what a learner sends into something to study with. They share one new allowance, "tools", so using them never
-- eats into the tutor, explanation, study-pack or quiz allowances:
--   summarise (lecture, video, article or document → notes), predict (course files → likely topics and a plan),
--   exam (notes → a practice test with a mark scheme), podcast (notes → a two-voice audio script),
--   rewrite (notes simplified, expanded, shortened, fixed or restructured), gaps (notes checked against a syllabus).
-- Like every Gradify AI mode they only run while the owner has Gradify AI switched on (ai_settings.enabled), and are
-- claimed, capped and settled by ai_claim_for / ai_settle_for. Run after 20261230130000_reverse_verification.sql,
-- whose mode list this keeps. Starting allowances (Free 2, Pro 20 a month) and the model (Sonnet 5.5) are owner
-- settings: change them row by row, no deploy (docs/AI.md).
alter table public.tutor_usage drop constraint tutor_usage_mode_check;
alter table public.tutor_usage add constraint tutor_usage_mode_check
  check (mode in ('mark', 'roleplay', 'debrief', 'explain', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview', 'pack', 'questions', 'card',
                  'summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps'));

alter table public.ai_limits drop constraint ai_limits_feature_check;
alter table public.ai_limits add constraint ai_limits_feature_check check (feature in ('tutor', 'explain', 'pack', 'quiz', 'tools'));
alter table public.ai_feature_models drop constraint ai_feature_models_feature_check;
alter table public.ai_feature_models add constraint ai_feature_models_feature_check check (feature in ('tutor', 'explain', 'pack', 'quiz', 'tools'));

insert into public.ai_limits (feature, plan, per_period) values ('tools', 'free', 2), ('tools', 'pro', 20) on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('tools', 'claude-sonnet-5-5') on conflict (feature) do nothing;

create or replace function public.ai_feature(mode text) returns text
language sql immutable as $$
  select case
    when mode in ('mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview') then 'tutor'
    when mode in ('explain', 'card') then 'explain'
    when mode = 'pack' then 'pack'
    when mode = 'questions' then 'quiz'
    when mode in ('summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps') then 'tools'
  end;
$$;
