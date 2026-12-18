-- Transcribing a recording (an audio or video file added as a source): how much a learner may send a day.
-- The transcription itself is the transcribe Edge Function (off until the owner sets TRANSCRIBE_ENABLED and a speech-to-text
-- key). This only counts seconds: 30 minutes a learner a day and 100 hours a day across everyone, so a run of uploads
-- can't run up a bill. Counts hold no audio and no text. Run after 20261231130001_classes.sql.

create table if not exists public.transcribe_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default (now() at time zone 'utc')::date,
  seconds integer not null default 0 check (seconds >= 0),
  primary key (user_id, day)
);
alter table public.transcribe_usage enable row level security;
revoke all on table public.transcribe_usage from anon, authenticated;

-- reserve p_seconds for the signed-in learner; refused (and nothing counted) if it would pass either cap
create or replace function public.transcribe_take(p_seconds integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  mine integer; total integer;
  per_user constant integer := 1800; per_day constant integer := 360000;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if p_seconds is null or p_seconds < 1 or p_seconds > 900 then return jsonb_build_object('ok', false, 'reason', 'bad length'); end if;
  perform pg_advisory_xact_lock(hashtext('transcribe_take'));
  select coalesce(sum(seconds), 0) into total from public.transcribe_usage where day = today;
  select coalesce(seconds, 0) into mine from public.transcribe_usage where user_id = uid and day = today;
  if total + p_seconds > per_day then return jsonb_build_object('ok', false, 'reason', 'busy'); end if;
  if mine + p_seconds > per_user then return jsonb_build_object('ok', false, 'reason', 'daily', 'left', greatest(0, per_user - mine)); end if;
  insert into public.transcribe_usage (user_id, day, seconds) values (uid, today, p_seconds)
  on conflict (user_id, day) do update set seconds = public.transcribe_usage.seconds + p_seconds;
  return jsonb_build_object('ok', true, 'left', per_user - mine - p_seconds);
end $$;

-- give seconds back when the transcription failed
create or replace function public.transcribe_give_back(p_seconds integer) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.transcribe_usage set seconds = greatest(0, seconds - least(900, greatest(0, coalesce(p_seconds, 0))))
  where user_id = auth.uid() and day = (now() at time zone 'utc')::date;
  return found;
end $$;

revoke all on function public.transcribe_take(integer) from public;
revoke all on function public.transcribe_take(integer) from anon;
grant execute on function public.transcribe_take(integer) to authenticated;
revoke all on function public.transcribe_give_back(integer) from public;
revoke all on function public.transcribe_give_back(integer) from anon;
grant execute on function public.transcribe_give_back(integer) to authenticated;
