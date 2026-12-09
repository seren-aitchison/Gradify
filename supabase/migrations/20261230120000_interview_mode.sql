-- Gradify AI Interview Mirror (kit/assess/tutor.js, mode "interview"; the Career card, strategy minutes §10 and §14):
-- practice interview questions built from evidence the learner chose to send, and feedback on how they put an answer.
-- It counts as a tutor conversation (an asked question and its feedback share one use, like the Socratic tutor) and,
-- like every Gradify AI mode, only runs while the owner has Gradify AI switched on (ai_settings.enabled). Run after
-- 20261124160000_chemistry_tutor_mode.sql, whose mode list this keeps.
alter table public.tutor_usage drop constraint tutor_usage_mode_check;
alter table public.tutor_usage add constraint tutor_usage_mode_check
  check (mode in ('mark', 'roleplay', 'debrief', 'explain', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview', 'pack', 'questions', 'card'));

create or replace function public.ai_feature(mode text) returns text
language sql immutable as $$
  select case
    when mode in ('mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview') then 'tutor'
    when mode in ('explain', 'card') then 'explain'
    when mode = 'pack' then 'pack'
    when mode = 'questions' then 'quiz'
  end;
$$;
