-- Push notification tokens: the iPhone/iPad app registers its APNs device token against the signed-in account, so a
-- sender (an Edge Function holding the APNs key, not built yet: it needs the owner's Apple key) can find a learner's devices.
-- A learner sees and removes only their own. Nothing is sent from this table by itself.
-- Run after 20261231200000_class_exams_trends.sql.

create table if not exists public.device_tokens (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  token text not null check (char_length(token) between 32 and 255 and token ~ '^[A-Za-z0-9_:.=-]+$'),
  platform text not null check (platform in ('ios', 'android', 'web')),
  topics text[] not null default '{streak,tasks}',
  updated_at timestamptz not null default now(),
  primary key (user_id, token)
);
alter table public.device_tokens enable row level security;
revoke all on table public.device_tokens from anon, authenticated;

create or replace function public.register_device(p_token text, p_platform text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if p_platform not in ('ios', 'android', 'web') or coalesce(p_token, '') !~ '^[A-Za-z0-9_:.=-]{32,255}$' then return jsonb_build_object('ok', false, 'reason', 'token'); end if;
  if (select count(*) from public.device_tokens where user_id = auth.uid()) >= 10 and not exists (select 1 from public.device_tokens where user_id = auth.uid() and token = p_token) then
    delete from public.device_tokens where (user_id, token) in (select user_id, token from public.device_tokens where user_id = auth.uid() order by updated_at limit 1);
  end if;
  insert into public.device_tokens (user_id, token, platform) values (auth.uid(), p_token, p_platform)
    on conflict (user_id, token) do update set updated_at = now(), platform = excluded.platform;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.unregister_device(p_token text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.device_tokens where user_id = auth.uid() and token = coalesce(p_token, '');
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.register_device(text, text) from public, anon;
revoke all on function public.unregister_device(text) from public, anon;
grant execute on function public.register_device(text, text) to authenticated;
grant execute on function public.unregister_device(text) to authenticated;
