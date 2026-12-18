-- One switch for every community feature: subject and group chats, study groups, tutor and mentor requests,
-- connections, circles, Proof of Day, props, Dots posts and clubs, follows, and the public library's submissions
-- (docs/compliance/online-safety-act.md says why it exists).
--
-- While it's closed, nobody can post, message, join, connect or ask for help: every new row in a community table is
-- refused by a trigger, so it holds for the app's own security-definer functions as well as direct writes. Reading
-- what's already there isn't changed here; the app stops offering the features when community_open() is false.
--
-- It's open by default, so applying this migration changes nothing until an owner closes it in the SQL editor:
--   update public.community_switch set open = false, changed_at = now();   -- close
--   update public.community_switch set open = true, changed_at = now();    -- open again

create table public.community_switch (
  id boolean primary key default true check (id),
  open boolean not null default true,
  changed_at timestamptz not null default now()
);
insert into public.community_switch (id) values (true);
alter table public.community_switch enable row level security;
create policy "anyone: read" on public.community_switch for select using (true);
revoke insert, update, delete on table public.community_switch from anon, authenticated;

-- whether the community features are open (the app asks this before showing them)
create function public.community_open() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select open from public.community_switch), true);
$$;
revoke all on function public.community_open() from public;
grant execute on function public.community_open() to anon, authenticated;

create function public.community_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.community_open() then
    raise exception 'Gradify''s community features are paused for now. Everything you do on your own still works.'
      using errcode = 'P0001', hint = 'community_closed';
  end if;
  return new;
end;
$$;
revoke all on function public.community_guard() from public, anon, authenticated;

-- every table a learner writes to when they share something with, or reach, another learner
create trigger community_guard before insert on public.chat_messages for each row execute function public.community_guard();
create trigger community_guard before insert on public.study_groups for each row execute function public.community_guard();
create trigger community_guard before insert on public.group_members for each row execute function public.community_guard();
create trigger community_guard before insert on public.help_requests for each row execute function public.community_guard();
create trigger community_guard before insert on public.connections for each row execute function public.community_guard();
create trigger community_guard before insert on public.circles for each row execute function public.community_guard();
create trigger community_guard before insert on public.circle_members for each row execute function public.community_guard();
create trigger community_guard before insert on public.follows for each row execute function public.community_guard();
create trigger community_guard before insert on public.community_profiles for each row execute function public.community_guard();
create trigger community_guard before insert on public.proof_posts for each row execute function public.community_guard();
create trigger community_guard before insert on public.props for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_posts for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_story for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_clubs for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_club_members for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_kudos for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_pings for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_duels for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_partners for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_live_cheers for each row execute function public.community_guard();
create trigger community_guard before insert on public.dot_shelf for each row execute function public.community_guard();
create trigger community_guard before insert on public.library_submissions for each row execute function public.community_guard();
