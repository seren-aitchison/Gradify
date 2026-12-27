-- Gradify AI is on paid plans only, with consent, answer reporting and a registry that new AI features plug into.
-- Spec: docs/product/GRADIFY-AI.md. How to run it: docs/AI.md.
--
-- Plan ids are older than their names: 'plus' is sold as Gradify Pro (£10) and 'pro' as Gradify Ultra (£15).
--
-- 1. Entitlement: ai_plan(uid) is the only answer to "may this learner use Gradify AI, and as which plan?". A paid-up
--    subscription (Stripe, App Store or Google Play) gives 'plus' or 'pro'. Free does not, and neither does the free
--    7-day reverse trial (plan_trials), which still unlocks Gradify Pro's other features through plan_of().
-- 2. Features and modes are rows (ai_features, ai_modes), so a new AI feature is data, not a new CHECK constraint.
--    A plan has a feature when ai_limits has a row for it above 0. ai_plan_models can give a plan a different model.
-- 3. Consent: no request is claimed until the learner has agreed to the current wording (ai_settings.consent_version).
-- 4. Answer reports and feedback (ai_feedback).
-- 5. Recording-to-text (the transcribe function, a second AI provider) needs the same plan and consent, has a number of
--    minutes per plan, and its cost counts towards the same caps and budgets.
--
-- Run after 20261231230000_store_subscriptions.sql.

-- ---------- who has paid ----------
-- the one paid-up rule: active or trialing, or past due for up to 3 days. A paid-up row from before there were two
-- paid plans has no plan, and was 'pro'. null when nothing is paid.
create or replace function public.paid_plan(uid uuid default auth.uid()) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(s.plan, 'pro') from public.subscriptions s
  where s.user_id = uid
    and (s.status in ('active', 'trialing') or (s.status = 'past_due' and s.current_period_end > now() - interval '3 days'))
    and coalesce(s.current_period_end, now() + interval '1 day') > now() - interval '3 days';
$$;
revoke all on function public.paid_plan(uuid) from public, anon, authenticated;
grant execute on function public.paid_plan(uuid) to service_role;

-- unchanged answers: paid first, then the reverse trial, then free
create or replace function public.plan_of(uid uuid default auth.uid()) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(public.paid_plan(uid), (select t.plan from public.plan_trials t where t.user_id = uid and t.ends_at > now()), 'free');
$$;

-- the owner may give a tester a plan, to try Gradify AI without paying. A tester without one is on their real plan.
alter table public.ai_testers add column plan text check (plan in ('plus', 'pro'));

create or replace function public.ai_plan(uid uuid default auth.uid()) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(public.paid_plan(uid), (select t.plan from public.ai_testers t where t.user_id = uid), 'free');
$$;
revoke all on function public.ai_plan(uuid) from public, anon, authenticated;
grant execute on function public.ai_plan(uuid) to service_role;

-- allowance windows: monthly slices of the billing period for either paid plan, calendar months otherwise
create or replace function public.ai_period(uid uuid default auth.uid())
returns table (plan text, period_start timestamptz, period_end timestamptz)
language sql stable security definer set search_path = public as $$
  with s as (
    select sub.current_period_start as ps, sub.current_period_end as pe,
      least(now(), coalesce(sub.current_period_end, now()) - interval '1 second') as at
    from public.subscriptions sub where sub.user_id = uid and public.paid_plan(uid) is not null
  ), slice as (
    select ps, pe,
      ps + make_interval(months => (extract(year from age(at, ps)) * 12 + extract(month from age(at, ps)))::int) as start
    from s where ps is not null and at >= ps
  )
  select public.ai_plan(uid), start, least(start + interval '1 month', coalesce(pe, start + interval '1 month')) from slice
  union all
  select public.ai_plan(uid), date_trunc('month', now()), date_trunc('month', now()) + interval '1 month'
  where not exists (select 1 from slice);
$$;
revoke all on function public.ai_period(uuid) from public, anon, authenticated;

-- ---------- features and modes ----------
create table public.ai_features (
  feature text primary key check (feature ~ '^[a-z][a-z_]{1,30}$'),
  label text not null
);
create table public.ai_modes (
  mode text primary key check (mode ~ '^[a-z][a-z_]{1,30}$'),
  feature text not null references public.ai_features (feature)
);
alter table public.ai_features enable row level security;
alter table public.ai_modes enable row level security;
create policy "ai features: anyone can read" on public.ai_features for select to anon, authenticated using (true);
create policy "ai modes: anyone can read" on public.ai_modes for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.ai_features from anon, authenticated;
revoke insert, update, delete, truncate on public.ai_modes from anon, authenticated;
insert into public.ai_features (feature, label) values
  ('tutor', 'AI tutor conversations'), ('explain', 'Explanations'), ('pack', 'Study packs from your notes'),
  ('quiz', 'AI-written quizzes'), ('tools', 'AI study tools');
insert into public.ai_modes (mode, feature)
  select m, 'tutor' from unnest(array['mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview']) m
  union all values ('explain', 'explain'), ('card', 'explain'), ('pack', 'pack'), ('questions', 'quiz')
  union all select m, 'tools' from unnest(array['summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps']) m;

-- the usage ledger accepts whatever ai_modes lists
alter table public.tutor_usage drop constraint tutor_usage_mode_check;
alter table public.tutor_usage add constraint tutor_usage_mode_check foreign key (mode) references public.ai_modes (mode);

create or replace function public.ai_feature(mode text) returns text
language sql stable security definer set search_path = public as $$
  select m.feature from public.ai_modes m where m.mode = $1;
$$;

alter table public.ai_limits drop constraint ai_limits_feature_check;
alter table public.ai_limits add constraint ai_limits_feature_check foreign key (feature) references public.ai_features (feature);
alter table public.ai_feature_models drop constraint ai_feature_models_feature_check;
alter table public.ai_feature_models add constraint ai_feature_models_feature_check foreign key (feature) references public.ai_features (feature);

-- ---------- what each paid plan gets (owner settings: change a row, no deploy) ----------
-- Free's rows stay, at 0 (migrations don't delete), and a constraint keeps them there.
update public.ai_limits set per_period = 0 where feature = 'tutor' and plan = 'free';
update public.ai_limits set per_period = 0 where feature = 'explain' and plan = 'free';
update public.ai_limits set per_period = 0 where feature = 'pack' and plan = 'free';
update public.ai_limits set per_period = 0 where feature = 'quiz' and plan = 'free';
update public.ai_limits set per_period = 0 where feature = 'tools' and plan = 'free';
update public.ai_plan_caps set monthly_pence = 0 where plan = 'free';
alter table public.ai_limits drop constraint ai_limits_plan_check;
alter table public.ai_limits add constraint ai_limits_plan_check check (plan in ('free', 'plus', 'pro'));
alter table public.ai_limits add constraint ai_limits_free_none check (plan <> 'free' or per_period = 0);
alter table public.ai_plan_caps drop constraint ai_plan_caps_plan_check;
alter table public.ai_plan_caps add constraint ai_plan_caps_plan_check check (plan in ('free', 'plus', 'pro'));
alter table public.ai_plan_caps add column audio_minutes integer not null default 0 check (audio_minutes >= 0);

-- starting figures (docs/AI-COSTS.md): Gradify Pro ('plus'), then Ultra ('pro')
insert into public.ai_limits (feature, plan, per_period) values
  ('tutor', 'plus', 25),
  ('explain', 'plus', 15),
  ('pack', 'plus', 3),
  ('quiz', 'plus', 5),
  ('tools', 'plus', 10)
on conflict (feature, plan) do nothing;
update public.ai_limits set per_period = 60 where feature = 'tutor' and plan = 'pro';
update public.ai_limits set per_period = 40 where feature = 'explain' and plan = 'pro';
update public.ai_limits set per_period = 8 where feature = 'pack' and plan = 'pro';
update public.ai_limits set per_period = 12 where feature = 'quiz' and plan = 'pro';
update public.ai_limits set per_period = 30 where feature = 'tools' and plan = 'pro';
insert into public.ai_plan_caps (plan, monthly_pence, conversation_turns, pack_chars, audio_minutes) values ('plus', 350, 20, 80000, 120) on conflict (plan) do nothing;
update public.ai_plan_caps set monthly_pence = 750, audio_minutes = 300 where plan = 'pro';

-- a plan's own model for a feature, where it differs from ai_feature_models. Empty to start with.
create table public.ai_plan_models (
  feature text not null references public.ai_features (feature),
  plan text not null check (plan in ('plus', 'pro')),
  model text not null,
  updated_at timestamptz not null default now(),
  primary key (feature, plan)
);
alter table public.ai_plan_models enable row level security;   -- no policies: owner-only
revoke all on public.ai_plan_models from anon, authenticated;

-- ---------- consent ----------
-- bump consent_version when what's sent, or who it's sent to, changes: everyone is asked again
alter table public.ai_settings add column consent_version integer not null default 1 check (consent_version > 0);

create table public.ai_consents (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  version integer not null,
  age_band text check (age_band in ('13-17', '18+')),   -- what the learner said when agreeing
  granted_at timestamptz not null default now(),
  withdrawn_at timestamptz
);
create index ai_consents_user on public.ai_consents (user_id, version);
alter table public.ai_consents enable row level security;
create policy "own consent: read" on public.ai_consents for select to authenticated using (user_id = auth.uid());
revoke all on public.ai_consents from anon;
revoke insert, update, delete, truncate on public.ai_consents from authenticated;

create or replace function public.ai_has_consent(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.ai_consents c, public.ai_settings s where c.user_id = uid and c.version = s.consent_version and c.withdrawn_at is null);
$$;
revoke all on function public.ai_has_consent(uuid) from public, anon, authenticated;
grant execute on function public.ai_has_consent(uuid) to service_role;

-- agree to the wording shown (its version must be the current one, so an old page can't agree to new terms). Gradify AI
-- is for people aged 13 and over (the UK age of consent for online services): the learner says which band they're in, and
-- no other answer is accepted. Under-18s get the same protections as everyone: nothing optional is on by default.
create or replace function public.grant_ai_consent(p_version integer, p_age_band text) returns boolean
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_version is distinct from (select consent_version from public.ai_settings) then return false; end if;
  if p_age_band is null or p_age_band not in ('13-17', '18+') then return false; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text, 1));
  if not public.ai_has_consent(uid) then insert into public.ai_consents (user_id, version, age_band) values (uid, p_version, p_age_band); end if;
  return true;
end;
$$;
create or replace function public.withdraw_ai_consent() returns boolean
language plpgsql volatile security definer set search_path = public as $$
begin
  update public.ai_consents set withdrawn_at = now() where user_id = auth.uid() and withdrawn_at is null;
  return found;
end;
$$;

-- what the app needs to show: the plan Gradify AI sees, whether it's switched on, and consent
create or replace function public.my_ai_access() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('plan', public.ai_plan(auth.uid()), 'entitled', public.ai_plan(auth.uid()) <> 'free',
    'enabled', public.ai_on_for(auth.uid()), 'consented', public.ai_has_consent(auth.uid()),
    'consent_version', (select consent_version from public.ai_settings))
  where auth.uid() is not null;
$$;
revoke all on function public.grant_ai_consent(integer, text) from public, anon;
revoke all on function public.withdraw_ai_consent() from public, anon;
revoke all on function public.my_ai_access() from public, anon;
grant execute on function public.grant_ai_consent(integer, text) to authenticated;
grant execute on function public.withdraw_ai_consent() to authenticated;
grant execute on function public.my_ai_access() to authenticated;

-- ---------- one budget: model requests and recording-to-text ----------
-- what recording-to-text costs, so it counts towards the same caps and budgets as everything else ($0.006 a minute)
alter table public.ai_settings add column audio_pence_per_minute numeric not null default 0.474 check (audio_pence_per_minute >= 0);
alter table public.transcribe_usage add column pence numeric not null default 0 check (pence >= 0);

create or replace function public.ai_month_spend_pence() returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce((select sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)) from public.tutor_usage u where u.created_at >= date_trunc('month', now())), 0)
       + coalesce((select sum(t.pence) from public.transcribe_usage t where t.day >= date_trunc('month', now())::date), 0);
$$;
create or replace function public.ai_day_spend_pence() returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce((select sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)) from public.tutor_usage u where u.created_at >= date_trunc('day', now())), 0)
       + coalesce((select sum(t.pence) from public.transcribe_usage t where t.day >= date_trunc('day', now())::date), 0);
$$;
-- one learner's cost since their allowance window began, so the cap renews when the allowances do
create or replace function public.ai_user_spend_pence(uid uuid, since timestamptz) returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce((select sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)) from public.tutor_usage u where u.user_id = uid and u.created_at >= since), 0)
       + coalesce((select sum(t.pence) from public.transcribe_usage t where t.user_id = uid and t.day >= (since at time zone 'utc')::date), 0);
$$;
revoke all on function public.ai_user_spend_pence(uuid, timestamptz) from public, anon, authenticated;

-- ---------- the claim: every AI request goes through here ----------
-- Refusals, in order: signed_out, unknown_mode, ai_off, plan_required (not on a paid plan), consent_required,
-- not_in_plan (this plan doesn't have the feature), budget, rate, busy, conversation_long, allowance, fair_use.
create or replace function public.ai_claim_for(p_uid uuid, p_mode text, p_site text default null, p_conversation uuid default null, p_est_input integer default 0, p_max_output integer default 0)
returns table (usage_id bigint, reason text, plan text, used integer, allowance integer, period_end timestamptz, counted boolean, model text)
language plpgsql volatile security definer set search_path = public as $$
declare
  f text := public.ai_feature(p_mode);
  st public.ai_settings;
  per record;
  caps public.ai_plan_caps;
  lim integer;
  n integer;
  est numeric;
  turns integer;
  is_counted boolean := true;
  new_id bigint;
  m text;
begin
  if p_uid is null then return query select null::bigint, 'signed_out', null::text, 0, 0, null::timestamptz, false, null::text; return; end if;
  if f is null then return query select null::bigint, 'unknown_mode', null::text, 0, 0, null::timestamptz, false, null::text; return; end if;
  select * into st from public.ai_settings;
  if not public.ai_on_for(p_uid) then return query select null::bigint, 'ai_off', null::text, 0, 0, null::timestamptz, false, null::text; return; end if;
  select * into per from public.ai_period(p_uid);
  select * into caps from public.ai_plan_caps c where c.plan = per.plan;
  select l.per_period into lim from public.ai_limits l where l.feature = f and l.plan = per.plan;
  if per.plan not in ('plus', 'pro') then return query select null::bigint, 'plan_required', per.plan, 0, 0, null::timestamptz, false, null::text; return; end if;
  if not public.ai_has_consent(p_uid) then return query select null::bigint, 'consent_required', per.plan, 0, coalesce(lim, 0), per.period_end, false, null::text; return; end if;
  if coalesce(lim, 0) = 0 or caps.plan is null then return query select null::bigint, 'not_in_plan', per.plan, 0, 0, per.period_end, false, null::text; return; end if;
  -- every learner's claims run one at a time, so two simultaneous requests can't both take the last use;
  -- and a global lock for the spending check, so a burst from many learners can't overshoot the budget
  perform pg_advisory_xact_lock(hashtextextended(p_uid::text, 0));
  perform pg_advisory_xact_lock(hashtextextended('gradify.ai.budget', 0));
  m := coalesce((select pm.model from public.ai_plan_models pm where pm.feature = f and pm.plan = per.plan),
                (select fm.model from public.ai_feature_models fm where fm.feature = f), 'claude-opus-5-5');
  est := public.ai_cost_pence(m, p_est_input, p_max_output);
  if public.ai_month_spend_pence() + est > st.monthly_budget_pence or public.ai_day_spend_pence() + est > st.daily_budget_pence then
    return query select null::bigint, 'budget', per.plan, 0, coalesce(lim, 0), per.period_end, false, null::text; return;
  end if;
  if (select count(*) from public.tutor_usage u where u.user_id = p_uid and u.created_at > now() - interval '1 minute') >= st.per_minute
     or (select count(*) from public.tutor_usage u where u.user_id = p_uid and u.created_at > now() - interval '1 hour') >= st.per_hour then
    return query select null::bigint, 'rate', per.plan, 0, coalesce(lim, 0), per.period_end, false, null::text; return;
  end if;
  if (select count(*) from public.tutor_usage u where u.created_at > now() - interval '1 minute') >= st.global_per_minute then
    return query select null::bigint, 'busy', per.plan, 0, coalesce(lim, 0), per.period_end, false, null::text; return;
  end if;
  n := public.ai_used(p_uid, f, per.period_start);
  -- a later turn of a conversation whose first turn was counted (and didn't fail) uses no further allowance
  if p_conversation is not null and exists (
    select 1 from public.tutor_usage u where u.user_id = p_uid and u.conversation_id = p_conversation and u.mode = p_mode
      and u.counted and u.status in ('ok', 'reserved') and u.created_at > now() - interval '1 day') then
    select count(*)::int into turns from public.tutor_usage u
      where u.user_id = p_uid and u.conversation_id = p_conversation and u.status <> 'failed' and u.created_at > now() - interval '1 day';
    if turns >= caps.conversation_turns then
      return query select null::bigint, 'conversation_long', per.plan, n, coalesce(lim, 0), per.period_end, false, null::text; return;
    end if;
    is_counted := false;
  elsif n >= coalesce(lim, 0) then
    return query select null::bigint, 'allowance', per.plan, n, coalesce(lim, 0), per.period_end, false, null::text; return;
  end if;
  -- the learner's fair-use cap: what their requests have cost this month (in-flight ones at their worst case) plus
  -- this request's worst case must fit, so the cap can't be passed by starting one more request just under it
  if public.ai_user_spend_pence(p_uid, per.period_start) + est > caps.monthly_pence then
    return query select null::bigint, 'fair_use', per.plan, n, coalesce(lim, 0), per.period_end, false, null::text; return;
  end if;
  perform set_config('gradify.ai_claim', 'on', true);
  insert into public.tutor_usage (user_id, mode, site, status, counted, conversation_id, est_pence)
    values (p_uid, p_mode, left(p_site, 40), 'reserved', is_counted, p_conversation, est) returning id into new_id;
  perform set_config('gradify.ai_claim', 'off', true);
  return query select new_id, null::text, per.plan, n + (case when is_counted then 1 else 0 end), coalesce(lim, 0), per.period_end, is_counted, m;
end;
$$;

-- ---------- answer reports and feedback ----------
create table public.ai_feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  usage_id bigint references public.tutor_usage (id) on delete set null,
  mode text,
  kind text not null check (kind in ('helpful', 'not_helpful', 'report')),
  reason text check (reason in ('incorrect', 'unhelpful', 'unsupported', 'unsafe', 'other')),
  comment text check (char_length(comment) <= 1000),
  excerpt text check (char_length(excerpt) <= 4000),   -- the answer, only when the learner chose to include it
  status text not null default 'new' check (status in ('new', 'reviewed', 'closed')),
  created_at timestamptz not null default now()
);
create index ai_feedback_user on public.ai_feedback (user_id, created_at);
alter table public.ai_feedback enable row level security;
create policy "own feedback: read" on public.ai_feedback for select to authenticated using (user_id = auth.uid());
create policy "own feedback: delete" on public.ai_feedback for delete to authenticated using (user_id = auth.uid());
revoke all on public.ai_feedback from anon;
revoke insert, update, truncate on public.ai_feedback from authenticated;

-- send a rating or report. Open to any signed-in learner (including one who has since left a paid plan), 30 a day.
-- A request id that isn't the learner's own is ignored rather than linked. Returns the report's id, or null if refused.
create or replace function public.submit_ai_feedback(p_usage bigint, p_kind text, p_reason text default null, p_comment text default null, p_excerpt text default null)
returns bigint language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); u public.tutor_usage; new_id bigint;
begin
  if uid is null or p_kind is null or p_kind not in ('helpful', 'not_helpful', 'report') then return null; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text, 2));
  if (select count(*) from public.ai_feedback f where f.user_id = uid and f.created_at > now() - interval '1 day') >= 30 then return null; end if;
  select * into u from public.tutor_usage t where t.id = p_usage and t.user_id = uid;
  insert into public.ai_feedback (user_id, usage_id, mode, kind, reason, comment, excerpt)
    values (uid, u.id, u.mode, p_kind,
      case when p_reason in ('incorrect', 'unhelpful', 'unsupported', 'unsafe', 'other') then p_reason end,
      nullif(left(btrim(p_comment), 1000), ''), nullif(left(p_excerpt, 4000), ''))
    returning id into new_id;
  return new_id;
end;
$$;
revoke all on function public.submit_ai_feedback(bigint, text, text, text, text) from public, anon;
grant execute on function public.submit_ai_feedback(bigint, text, text, text, text) to authenticated;

-- the owner's queue (ai_admins only): newest first, learners by the first 8 characters of their id
create or replace function public.ai_admin_feedback(p_limit integer default 100) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.ai_is_admin() then raise exception 'Only Gradify owners can see AI feedback' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
    select jsonb_build_object('id', f.id, 'at', f.created_at, 'learner', left(f.user_id::text, 8), 'mode', f.mode, 'kind', f.kind,
      'reason', f.reason, 'comment', f.comment, 'excerpt', f.excerpt, 'status', f.status, 'model', u.model) x
    from public.ai_feedback f left join public.tutor_usage u on u.id = f.usage_id
    order by (f.status = 'new') desc, f.created_at desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) q);
end;
$$;
revoke all on function public.ai_admin_feedback(integer) from public, anon;
grant execute on function public.ai_admin_feedback(integer) to authenticated;

-- ---------- recording-to-text: paid plans, consent, minutes and money ----------
-- Only the transcribe function (service role) may count or give back seconds: it measures the audio itself. The older
-- functions let a learner give their own seconds back, so learners lose them.
revoke all on function public.transcribe_take(integer) from authenticated;
revoke all on function public.transcribe_give_back(integer) from authenticated;

create or replace function public.transcribe_take_for(p_uid uuid, p_seconds integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  today date := (now() at time zone 'utc')::date;
  mine integer; total integer; period_used integer; period_cap integer; pl text;
  per record; caps public.ai_plan_caps; st public.ai_settings; est numeric;
  per_user constant integer := 1800; per_day constant integer := 360000;
begin
  if p_uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  pl := public.ai_plan(p_uid);
  if pl = 'free' then return jsonb_build_object('ok', false, 'reason', 'plan_required'); end if;
  if not public.ai_has_consent(p_uid) then return jsonb_build_object('ok', false, 'reason', 'consent_required'); end if;
  if p_seconds is null or p_seconds < 1 or p_seconds > 900 then return jsonb_build_object('ok', false, 'reason', 'bad length'); end if;
  select * into per from public.ai_period(p_uid);
  select * into caps from public.ai_plan_caps c where c.plan = pl;
  select * into st from public.ai_settings;
  period_cap := coalesce(caps.audio_minutes, 0) * 60;
  -- the same locks as ai_claim_for, so a request and a recording can't both take the last of a cap or budget
  perform pg_advisory_xact_lock(hashtextextended(p_uid::text, 0));
  perform pg_advisory_xact_lock(hashtextextended('gradify.ai.budget', 0));
  est := p_seconds * st.audio_pence_per_minute / 60.0;
  select coalesce(sum(seconds), 0) into total from public.transcribe_usage where day = today;
  select coalesce(sum(seconds) filter (where day = today), 0), coalesce(sum(seconds), 0) into mine, period_used
    from public.transcribe_usage where user_id = p_uid and day >= (per.period_start at time zone 'utc')::date;
  if period_used + p_seconds > period_cap then return jsonb_build_object('ok', false, 'reason', 'monthly', 'left', greatest(0, period_cap - period_used)); end if;
  if total + p_seconds > per_day then return jsonb_build_object('ok', false, 'reason', 'busy'); end if;
  if mine + p_seconds > per_user then return jsonb_build_object('ok', false, 'reason', 'daily', 'left', greatest(0, per_user - mine)); end if;
  if public.ai_month_spend_pence() + est > st.monthly_budget_pence or public.ai_day_spend_pence() + est > st.daily_budget_pence then
    return jsonb_build_object('ok', false, 'reason', 'busy'); end if;
  if public.ai_user_spend_pence(p_uid, per.period_start) + est > caps.monthly_pence then return jsonb_build_object('ok', false, 'reason', 'fair_use'); end if;
  insert into public.transcribe_usage (user_id, day, seconds, pence) values (p_uid, today, p_seconds, est)
  on conflict (user_id, day) do update set seconds = public.transcribe_usage.seconds + p_seconds, pence = public.transcribe_usage.pence + est;
  return jsonb_build_object('ok', true, 'left', least(per_user - mine, period_cap - period_used) - p_seconds);
end $$;

-- a piece that failed: its seconds and cost come off again
create or replace function public.transcribe_give_back_for(p_uid uuid, p_seconds integer) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare s integer := least(900, greatest(0, coalesce(p_seconds, 0)));
begin
  update public.transcribe_usage set pence = case when seconds > s then pence * (seconds - s) / seconds else 0 end, seconds = greatest(0, seconds - s)
  where user_id = p_uid and day = (now() at time zone 'utc')::date;
  return found;
end $$;
revoke all on function public.transcribe_take_for(uuid, integer) from public, anon, authenticated;
revoke all on function public.transcribe_give_back_for(uuid, integer) from public, anon, authenticated;
grant execute on function public.transcribe_take_for(uuid, integer) to service_role;
grant execute on function public.transcribe_give_back_for(uuid, integer) to service_role;

-- ---------- the owner's overview, labelled by the plan Gradify AI sees ----------
create or replace function public.ai_usage_overview() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  st public.ai_settings;
  month_start timestamptz := date_trunc('month', now());
begin
  select * into st from public.ai_settings;
  return jsonb_build_object(
    'generated_at', now(),
    'settings', jsonb_build_object('enabled', st.enabled, 'testers', (select count(*) from public.ai_testers),
      'monthly_budget_pence', st.monthly_budget_pence, 'daily_budget_pence', st.daily_budget_pence,
      'per_minute', st.per_minute, 'per_hour', st.per_hour, 'global_per_minute', st.global_per_minute, 'gbp_per_usd', st.gbp_per_usd),
    'plan_caps', (select jsonb_agg(to_jsonb(c) order by c.plan) from public.ai_plan_caps c),
    'models', (select jsonb_object_agg(fm.feature, fm.model) from public.ai_feature_models fm),
    'month', jsonb_build_object('spend_pence', public.ai_month_spend_pence(), 'today_pence', public.ai_day_spend_pence(),
      'requests', (select count(*) from public.tutor_usage u where u.created_at >= month_start),
      'learners', (select count(distinct u.user_id) from public.tutor_usage u where u.created_at >= month_start),
      'in_flight', (select count(*) from public.tutor_usage u, public.ai_settings s where u.status = 'reserved' and u.created_at > now() - make_interval(mins => s.stale_minutes)),
      'stale', (select count(*) from public.tutor_usage u, public.ai_settings s where u.status = 'reserved' and u.created_at <= now() - make_interval(mins => s.stale_minutes) and u.created_at >= month_start)),
    'by_feature', (select coalesce(jsonb_agg(x order by x->>'feature', x->>'plan'), '[]'::jsonb) from (
      select jsonb_build_object('feature', public.ai_feature(u.mode), 'plan', public.ai_plan(u.user_id),
        'requests', count(*), 'counted', count(*) filter (where u.counted and u.status = 'ok'),
        'failed', count(*) filter (where u.status = 'failed'), 'cached', count(*) filter (where u.status = 'cached'),
        'input_tokens', coalesce(sum(u.input_tokens), 0), 'output_tokens', coalesce(sum(u.output_tokens), 0),
        'cache_read_tokens', coalesce(sum(u.cache_read_tokens), 0), 'cache_write_tokens', coalesce(sum(u.cache_write_tokens), 0),
        'cost_pence', round(coalesce(sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)), 0), 2),
        'avg_pence', round(coalesce(avg(u.cost_pence) filter (where u.status in ('ok', 'failed')), 0), 3)) x
      from public.tutor_usage u where u.created_at >= month_start group by public.ai_feature(u.mode), public.ai_plan(u.user_id)) g),
    'by_day', (select coalesce(jsonb_agg(x order by x->>'day'), '[]'::jsonb) from (
      select jsonb_build_object('day', to_char(date_trunc('day', u.created_at), 'YYYY-MM-DD'), 'requests', count(*),
        'cost_pence', round(coalesce(sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)), 0), 2)) x
      from public.tutor_usage u where u.created_at >= now() - interval '30 days' group by date_trunc('day', u.created_at)) d),
    'top_learners', (select coalesce(jsonb_agg(x order by (x->>'cost_pence')::numeric desc), '[]'::jsonb) from (
      select jsonb_build_object('learner', left(u.user_id::text, 8), 'plan', public.ai_plan(u.user_id),
        'requests', count(*), 'cost_pence', round(coalesce(sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)), 0), 2),
        'cap_pence', (select c.monthly_pence from public.ai_plan_caps c where c.plan = public.ai_plan(u.user_id))) x
      from public.tutor_usage u where u.created_at >= month_start group by u.user_id
      order by sum(public.ai_row_pence(u.status, u.cost_pence, u.est_pence)) desc nulls last limit 20) t),
    'cache', jsonb_build_object('entries', (select count(*) from public.ai_cache), 'hits', (select coalesce(sum(hits), 0) from public.ai_cache)),
    'recent_errors', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select jsonb_build_object('at', u.created_at, 'mode', u.mode, 'error', u.error) x from public.tutor_usage u
      where u.status = 'failed' and u.created_at >= now() - interval '7 days' order by u.created_at desc limit 20) e)
  );
end;
$$;
