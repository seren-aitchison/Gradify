-- Reverse trial (docs/STRATEGY-BUILD-PLAN.md 1.6, docs/BILLING.md "Reverse trial"): seven days of Gradify Pro, earned by
-- making a first study pack, then back to Free on its own. No card, no Stripe, nothing to cancel.
--
--   plan_trials           one row per learner, ever. Learners can read their own row; only start_trial() writes.
--   start_trial()         starts it once: signed in, at least one study pack, never subscribed, on Free now.
--   plan_of(uid)          a paid subscription first; otherwise 'plus' while the trial runs; otherwise 'free'.
--   my_plan()             adds trial_ends (while it runs) and trial_used, so the app can say how long is left.
--
-- Everything that already asks plan_of() (plus_allowed, may_write, the Edge Functions) sees the trial with no change.

create table public.plan_trials (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'plus' check (plan = 'plus'),
  started_at timestamptz not null default now(),
  ends_at timestamptz not null,
  check (ends_at > started_at and ends_at <= started_at + interval '7 days')
);
alter table public.plan_trials enable row level security;
revoke all on table public.plan_trials from anon;
revoke insert, update, delete, truncate, references, trigger on table public.plan_trials from authenticated;
create policy "own trial: read" on public.plan_trials for select to authenticated using (user_id = auth.uid());

create or replace function public.plan_of(uid uuid default auth.uid()) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select coalesce(s.plan, 'pro') from public.subscriptions s
      where s.user_id = uid
        and (s.status in ('active', 'trialing') or (s.status = 'past_due' and s.current_period_end > now() - interval '3 days'))
        and coalesce(s.current_period_end, now() + interval '1 day') > now() - interval '3 days'),
    (select t.plan from public.plan_trials t where t.user_id = uid and t.ends_at > now()),
    'free');
$$;

create or replace function public.start_trial() returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  row public.plan_trials;
begin
  if uid is null then return jsonb_build_object('started', false, 'reason', 'signed out'); end if;
  -- one per learner, whether it ran its course or not
  if exists (select 1 from public.plan_trials where user_id = uid) then return jsonb_build_object('started', false, 'reason', 'used'); end if;
  -- anyone who has ever had a Stripe subscription has already seen Pro
  if exists (select 1 from public.subscriptions where user_id = uid and stripe_subscription_id is not null) then return jsonb_build_object('started', false, 'reason', 'subscribed'); end if;
  if public.plan_of(uid) <> 'free' then return jsonb_build_object('started', false, 'reason', 'on a plan'); end if;
  -- earned, not timed: the first study pack is the moment it's offered
  if not exists (select 1 from public.packs where user_id = uid) then return jsonb_build_object('started', false, 'reason', 'no pack'); end if;
  insert into public.plan_trials (user_id, started_at, ends_at) values (uid, now(), now() + interval '7 days') returning * into row;
  return jsonb_build_object('started', true, 'ends_at', row.ends_at);
end;
$$;
revoke all on function public.start_trial() from public, anon;
grant execute on function public.start_trial() to authenticated;

create or replace function public.my_plan() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('plan', public.plan_of(auth.uid()), 'enforced', public.plans_enforced(), 'plus', public.plus_allowed(),
    'trial_ends', (select t.ends_at from public.plan_trials t where t.user_id = auth.uid() and t.ends_at > now()
                    and not exists (select 1 from public.subscriptions s where s.user_id = auth.uid() and s.status in ('active', 'trialing'))),
    'trial_used', exists (select 1 from public.plan_trials t where t.user_id = auth.uid()));
$$;
revoke all on function public.my_plan() from public, anon;
grant execute on function public.my_plan() to authenticated;
