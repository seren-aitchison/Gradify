-- The Local Skills Exchange, the in-app part (strategy minutes §15 and §32; docs/STRATEGY-BUILD-PLAN.md Phase 7).
-- Gradify verifies the skill, never the person or the event. Run after 20261217120000_credentials.sql.
--
-- Switched off: nothing writes to these tables until the skill-check function is deployed with LOCAL_EXCHANGE=on.
-- There is deliberately no table of offers and requests: those stay in the learner's own profile and nobody else can
-- read them, so there is no directory of people to leak, search or scrape. Nothing here matches, messages or locates anyone.
--
-- exchange_members: an adult's own confirmation that they're 18 or over (self-declared; Gradify can't verify an age).
--   Written by the function only. The function refuses anyone without a row.
-- skill_checks: evidence a learner submitted for one skill, and a reviewer's decision. The learner reads their own;
--   only the function (service role) writes. A reviewer sees the evidence and never the learner's identity.
-- learning_events: 'skill_verified' joins the evidence ledger, and a learner can't write one themselves (only the
--   function, after a review), so a "Verified by project" row in a wallet always came from a reviewer.

create table if not exists public.exchange_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  adult_confirmed_at timestamptz not null default now()
);
alter table public.exchange_members enable row level security;
create policy "own exchange membership: read" on public.exchange_members for select to authenticated using (user_id = auth.uid());
revoke all on table public.exchange_members from anon;
revoke insert, update, delete, truncate, references, trigger on table public.exchange_members from authenticated;

create table if not exists public.skill_checks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  skill text not null check (length(skill) between 2 and 60),
  submission jsonb not null check (jsonb_typeof(submission) = 'object' and pg_column_size(submission) <= 6000),
  status text not null default 'submitted' check (status in ('submitted', 'verified', 'not_yet')),
  met text[] not null default '{}',
  reviewer_note text check (reviewer_note is null or length(reviewer_note) <= 600),
  credential_id uuid,
  submitted_at timestamptz not null default now(),
  decided_at timestamptz
);
create index if not exists skill_checks_user on public.skill_checks (user_id, submitted_at desc);
create index if not exists skill_checks_open on public.skill_checks (submitted_at) where status = 'submitted';
alter table public.skill_checks enable row level security;
create policy "own skill checks: read" on public.skill_checks for select to authenticated using (user_id = auth.uid());
revoke all on table public.skill_checks from anon;
revoke insert, update, delete, truncate, references, trigger on table public.skill_checks from authenticated;

-- the ledger: add the event, and stop learners writing it themselves (the list is 20261215120000's, plus one)
alter table public.learning_events drop constraint if exists learning_events_event_check,
  add constraint learning_events_event_check check (event in (
    'card_answered', 'question_answered', 'session_started', 'session_finished', 'session_abandoned',
    'stage_reached', 'forgotten', 'misconception_fixed', 'lesson_completed', 'lesson_revisited', 'lesson_time',
    'pack_made', 'plan_accepted', 'plan_block_done', 'plan_block_missed', 'autopilot_change', 'change_undone',
    'recommendation_followed', 'mode_changed', 'tell_applied', 'calendar_synced', 'notification_opened',
    'explanation_shown', 'explanation_outcome',
    'pack_completed', 'drill_completed', 'habit_done', 'season_started', 'season_ended',
    'skill_verified'));
-- a restrictive policy applies on top of "own events: add": every insert must also pass it
create policy "no self-written skill_verified" on public.learning_events as restrictive for insert to authenticated with check (event <> 'skill_verified');
