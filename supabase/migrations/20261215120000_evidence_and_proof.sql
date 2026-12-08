-- The evidence ledger and the one-click Proof page (docs/STRATEGY-BUILD-PLAN.md §3b and batch 5).
-- 1. learning_events becomes the evidence ledger: each row can say which card it belongs to, how it was proven
--    (the Evidence Grade: assessment, project, partner, self) and its metrics. Rows stay private and append-only:
--    sharing never changes a row, it makes a separate link (proof_links) holding only the fields the holder picked.
-- 2. backfill_evidence(): a learner's existing study packs and review sessions become ledger rows once, so someone
--    who started before the ledger already has a history. Idempotent (each source row has one ref).
-- 3. proof_links: a Proof page the holder makes, picks the fields of, and can revoke; it expires on its own. Anyone
--    with the link reads it through proof_view(), with no login. Not signed yet (Open Badges signing is batch 7),
--    and the page says so.
-- Run after 20261113140000_learning_events.sql and 20261124170000_learning_outcomes_and_visuals.sql (its event list is kept).

alter table public.learning_events add column if not exists card text check (card is null or card ~ '^[a-z_]{2,24}$'),
  add column if not exists grade text check (grade is null or grade in ('assessment', 'project', 'partner', 'self')),
  add column if not exists visibility text not null default 'private' check (visibility = 'private'),
  add column if not exists metrics jsonb check (metrics is null or (jsonb_typeof(metrics) = 'object' and pg_column_size(metrics) <= 2000)),
  add column if not exists ref text check (ref is null or length(ref) <= 80);

alter table public.learning_events drop constraint if exists learning_events_event_check,
  add constraint learning_events_event_check check (event in (
    'card_answered', 'question_answered', 'session_started', 'session_finished', 'session_abandoned',
    'stage_reached', 'forgotten', 'misconception_fixed', 'lesson_completed', 'lesson_revisited', 'lesson_time',
    'pack_made', 'plan_accepted', 'plan_block_done', 'plan_block_missed', 'autopilot_change', 'change_undone',
    'recommendation_followed', 'mode_changed', 'tell_applied', 'calendar_synced', 'notification_opened',
    'explanation_shown', 'explanation_outcome',
    'pack_completed', 'drill_completed', 'habit_done', 'season_started', 'season_ended'));

-- one ledger row per source row (back-fill and retries never duplicate)
create unique index if not exists learning_events_user_ref on public.learning_events (user_id, ref) where ref is not null;

create or replace function public.backfill_evidence() returns integer language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  n integer := 0;
  k integer;
begin
  if uid is null then return 0; end if;
  -- study packs: something the learner made (self-reported grade: making a pack proves nothing about knowing it)
  insert into public.learning_events (user_id, at, site, event, card, grade, source, ref, metrics, detail)
  select d.user_id, d.created_at, d.site, 'pack_completed', 'learn', 'self', 'backfill', 'doc:' || d.id,
    jsonb_build_object('items', (select count(*) from public.cards c where c.document_id = d.id)),
    jsonb_build_object('title', left(d.title, 120))
  from public.documents d where d.user_id = uid
  on conflict (user_id, ref) where ref is not null do nothing;
  get diagnostics k = row_count; n := n + k;
  -- review sessions: answers checked against the card (assessment grade)
  insert into public.learning_events (user_id, at, site, event, card, grade, source, ref, metrics, detail)
  select a.user_id, a.at, a.site, 'drill_completed', 'learn', 'assessment', 'backfill', 'act:' || a.id,
    jsonb_strip_nulls(jsonb_build_object('items', (a.detail ->> 'cards')::int,
      'accuracy', case when coalesce((a.detail ->> 'cards')::int, 0) > 0
        then round((1 - coalesce((a.detail ->> 'again')::numeric, 0) / (a.detail ->> 'cards')::numeric)::numeric, 3) end)),
    jsonb_strip_nulls(jsonb_build_object('topic', left(a.detail ->> 'topic', 120)))
  from public.activity a
  where a.user_id = uid and a.kind = 'session' and coalesce((a.detail ->> 'practice')::boolean, false) = false
    and (a.detail ->> 'cards') ~ '^[0-9]+$'
  on conflict (user_id, ref) where ref is not null do nothing;
  get diagnostics k = row_count; n := n + k;
  return n;
end $$;
revoke all on function public.backfill_evidence() from public, anon;
grant execute on function public.backfill_evidence() to authenticated;

create table if not exists public.proof_links (
  token text primary key default replace(gen_random_uuid()::text, '-', ''),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  title text not null check (length(title) between 1 and 120),
  fields text[] not null check (cardinality(fields) between 1 and 12),
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object' and pg_column_size(snapshot) <= 16000),
  views integer not null default 0
);
create index if not exists proof_links_user on public.proof_links (user_id, created_at desc);
alter table public.proof_links enable row level security;
create policy "own proof links: read" on public.proof_links for select to authenticated using (user_id = auth.uid());
-- made, revoked and read only through the functions below
revoke all on table public.proof_links from anon;
revoke insert, update, delete, truncate, references, trigger on table public.proof_links from authenticated;

-- make a link: the holder's chosen fields, for 1 to 90 days; at most 20 live links each
create or replace function public.create_proof(p_title text, p_fields jsonb, p_snapshot jsonb, p_days integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t text;
  e timestamptz;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if (select count(*) from public.proof_links where user_id = uid and revoked_at is null and expires_at > now()) >= 20 then
    return jsonb_build_object('ok', false, 'reason', 'too many');
  end if;
  if jsonb_typeof(p_fields) is distinct from 'array' or jsonb_typeof(p_snapshot) is distinct from 'object' then
    return jsonb_build_object('ok', false, 'reason', 'bad request');
  end if;
  e := now() + make_interval(days => greatest(1, least(coalesce(p_days, 30), 90)));
  insert into public.proof_links (user_id, expires_at, title, fields, snapshot)
  values (uid, e, left(coalesce(nullif(trim(p_title), ''), 'My progress'), 120), array(select left(x, 40) from jsonb_array_elements_text(p_fields) as x), p_snapshot)
  returning token into t;
  return jsonb_build_object('ok', true, 'token', t, 'expires_at', e);
end $$;
revoke all on function public.create_proof(text, jsonb, jsonb, integer) from public, anon;
grant execute on function public.create_proof(text, jsonb, jsonb, integer) to authenticated;

create or replace function public.revoke_proof(p_token text) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.proof_links set revoked_at = now() where token = p_token and user_id = auth.uid() and revoked_at is null;
  return found;
end $$;
revoke all on function public.revoke_proof(text) from public, anon;
grant execute on function public.revoke_proof(text) to authenticated;

-- read a link, with no login: only the snapshot the holder chose, never the user id or anything else
create or replace function public.proof_view(p_token text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  r public.proof_links;
begin
  select * into r from public.proof_links where token = p_token;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if r.revoked_at is not null then return jsonb_build_object('ok', false, 'reason', 'revoked'); end if;
  if r.expires_at <= now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  update public.proof_links set views = views + 1 where token = p_token;
  return jsonb_build_object('ok', true, 'title', r.title, 'fields', to_jsonb(r.fields), 'snapshot', r.snapshot, 'created_at', r.created_at, 'expires_at', r.expires_at);
end $$;
revoke all on function public.proof_view(text) from public;
grant execute on function public.proof_view(text) to anon, authenticated;
