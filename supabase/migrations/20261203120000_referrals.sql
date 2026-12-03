-- Referrals (docs/REFERRALS.md): each learner gets a personal link; a new account that arrives through one is
-- recorded server-side, once, so referrals can be measured and (later, once the owner switches rewards on) rewarded.
-- Rewards are off: reward_status stays 'not_eligible' until a future migration and the owner's decision say otherwise.
-- Fraud basics enforced here: a referral is claimed by the new account itself, only within 7 days of signing up,
-- never with its own code, and only once; referrers see counts, never who their friends are.
-- Run after 20261202120000_public_library.sql.
create table public.referral_codes (
  user_id uuid primary key references auth.users (id) on delete cascade,
  code text not null unique check (code ~ '^[a-z0-9]{8}$'),
  created_at timestamptz not null default now()
);
alter table public.referral_codes enable row level security;
revoke all on table public.referral_codes from anon, authenticated;

create table public.referrals (
  referred_user uuid primary key references auth.users (id) on delete cascade,
  referrer uuid not null references auth.users (id) on delete cascade,
  code text not null,
  created_at timestamptz not null default now(),
  reward_status text not null default 'not_eligible' check (reward_status in ('not_eligible', 'pending', 'eligible', 'issued', 'disqualified')),
  note text check (note is null or length(note) <= 500),
  check (referred_user <> referrer)
);
create index referrals_referrer on public.referrals (referrer, created_at desc);
alter table public.referrals enable row level security;
revoke all on table public.referrals from anon, authenticated;

-- the signed-in learner's code, made on first use
create or replace function public.my_referral_code() returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  select code into c from public.referral_codes where user_id = auth.uid();
  if c is not null then return c; end if;
  loop
    c := substr(md5(random()::text || clock_timestamp()::text), 1, 8);
    begin
      insert into public.referral_codes (user_id, code) values (auth.uid(), c);
      return c;
    exception when unique_violation then
      select code into c from public.referral_codes where user_id = auth.uid();
      if c is not null then return c; end if;
    end;
  end loop;
end;
$$;
revoke all on function public.my_referral_code() from public, anon;
grant execute on function public.my_referral_code() to authenticated;

-- a new account records the link it came through: once, within 7 days of signing up, never its own
create or replace function public.claim_referral(p_code text) returns text
language plpgsql security definer set search_path = public as $$
declare who uuid; joined timestamptz;
begin
  if auth.uid() is null then return 'signed out'; end if;
  if exists (select 1 from public.referrals where referred_user = auth.uid()) then return 'already recorded'; end if;
  select created_at into joined from auth.users where id = auth.uid();
  if joined is null or joined < now() - interval '7 days' then return 'too late'; end if;
  select user_id into who from public.referral_codes where code = lower(p_code);
  if who is null then return 'unknown code'; end if;
  if who = auth.uid() then return 'own code'; end if;
  insert into public.referrals (referred_user, referrer, code) values (auth.uid(), who, lower(p_code));
  return 'recorded';
end;
$$;
revoke all on function public.claim_referral(text) from public, anon;
grant execute on function public.claim_referral(text) to authenticated;

-- what a referrer may know: how many friends joined, and how many are paying now (no names, no ids)
create or replace function public.my_referral_stats() returns table (joined integer, paying integer, rewarded integer)
language sql stable security definer set search_path = public as $$
  select count(*)::int,
         count(*) filter (where exists (select 1 from public.subscriptions s where s.user_id = r.referred_user and s.status in ('active', 'trialing')))::int,
         count(*) filter (where r.reward_status = 'issued')::int
  from public.referrals r where r.referrer = auth.uid();
$$;
revoke all on function public.my_referral_stats() from public, anon;
grant execute on function public.my_referral_stats() to authenticated;
