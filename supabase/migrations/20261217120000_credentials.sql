-- Signed credentials and an honest Evidence Grade (docs/STRATEGY-BUILD-PLAN.md 4.1 and 4.2, batch 7).
-- Run after 20261216120000_household.sql.
--
-- credentials: Open Badges 3.0 credentials Gradify has signed for a learner (supabase/functions/issue-credential), from
-- their own course assessment answers. Only the function writes them (with the service role); the learner reads their
-- own and can switch one off; anyone with a credential's id can view it and see whether it's still on (verify.html).
-- The credential holds no user id or email: only what it says, and a name if the learner chose to add one.
create table if not exists public.credentials (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  subject text,
  credential jsonb not null check (jsonb_typeof(credential) = 'object' and pg_column_size(credential) <= 16000),
  key text not null,
  created_at timestamptz not null default now(),
  valid_until timestamptz,
  revoked_at timestamptz
);
create index if not exists credentials_user on public.credentials (user_id, created_at);
alter table public.credentials enable row level security;
create policy "own credentials: read" on public.credentials for select to authenticated using (user_id = auth.uid());
revoke all on table public.credentials from anon;
revoke insert, update, delete, truncate, references, trigger on table public.credentials from authenticated;

-- view one by id, without signing in: the credential and whether it's been switched off, never whose it is
create or replace function public.credential_view(p_id uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  r public.credentials;
begin
  select * into r from public.credentials where id = p_id;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'credential', r.credential, 'revoked', r.revoked_at is not null, 'revoked_at', r.revoked_at);
end $$;
revoke all on function public.credential_view(uuid) from public;
grant execute on function public.credential_view(uuid) to anon, authenticated;

create or replace function public.revoke_credential(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.credentials set revoked_at = now() where id = p_id and user_id = auth.uid() and revoked_at is null;
  return found;
end $$;
revoke all on function public.revoke_credential(uuid) from public, anon;
grant execute on function public.revoke_credential(uuid) to authenticated;

-- The Evidence Grade, corrected: a flashcard review session is the learner rating their own recall, so it's
-- self-reported, not "assessment" (20261215120000_evidence_and_proof.sql graded it as assessment). The app reads every
-- review session as self-reported whatever the row says (kit/wallet/grade.js gradeOf); from now on the back-fill
-- writes them that way too.
create or replace function public.backfill_evidence() returns integer language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  n integer := 0;
  k integer;
begin
  if uid is null then return 0; end if;
  insert into public.learning_events (user_id, at, site, event, card, grade, source, ref, metrics, detail)
  select d.user_id, d.created_at, d.site, 'pack_completed', 'learn', 'self', 'backfill', 'doc:' || d.id,
    jsonb_build_object('items', (select count(*) from public.cards c where c.document_id = d.id)),
    jsonb_build_object('title', left(d.title, 120))
  from public.documents d where d.user_id = uid
  on conflict (user_id, ref) where ref is not null do nothing;
  get diagnostics k = row_count; n := n + k;
  insert into public.learning_events (user_id, at, site, event, card, grade, source, ref, metrics, detail)
  select a.user_id, a.at, a.site, 'drill_completed', 'learn', 'self', 'backfill', 'act:' || a.id,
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
