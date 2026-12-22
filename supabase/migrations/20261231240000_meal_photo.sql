-- Gradify AI meal photo estimates (supabase/functions/study-tools (mode meal), supabase/functions/_shared/meal.js): one photo of a meal in,
-- a rough calorie and macro estimate out, only when the learner taps "Estimate". The photo is sent for that one request and
-- is not stored. A new mode, 'meal', counts against its own allowance, 'food', so it never eats the study allowances. Like every
-- Gradify AI mode it only runs while the owner has Gradify AI switched on (ai_settings.enabled). Run after
-- 20261231120001_study_tools.sql, whose mode list this keeps. Starting allowances (Free 3, Pro 60 a month) and the model are
-- owner settings: change them row by row, no deploy (docs/AI.md).
alter table public.tutor_usage drop constraint tutor_usage_mode_check;
alter table public.tutor_usage add constraint tutor_usage_mode_check
  check (mode in ('mark', 'roleplay', 'debrief', 'explain', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview', 'pack', 'questions', 'card',
                  'summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps', 'meal'));

alter table public.ai_limits drop constraint ai_limits_feature_check;
alter table public.ai_limits add constraint ai_limits_feature_check check (feature in ('tutor', 'explain', 'pack', 'quiz', 'tools', 'food'));
alter table public.ai_feature_models drop constraint ai_feature_models_feature_check;
alter table public.ai_feature_models add constraint ai_feature_models_feature_check check (feature in ('tutor', 'explain', 'pack', 'quiz', 'tools', 'food'));

insert into public.ai_limits (feature, plan, per_period) values ('food', 'free', 3), ('food', 'pro', 60) on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('food', 'claude-sonnet-5-5') on conflict (feature) do nothing;

create or replace function public.ai_feature(mode text) returns text
language sql immutable as $$
  select case
    when mode in ('mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview') then 'tutor'
    when mode in ('explain', 'card') then 'explain'
    when mode = 'pack' then 'pack'
    when mode = 'questions' then 'quiz'
    when mode in ('summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps') then 'tools'
    when mode = 'meal' then 'food'
  end;
$$;
