-- Gradify Life: shared spaces (docs/product/LIFEOS.md, "Shared contexts"). A household, a couple or a flat shares a
-- space: a shopping list, chores and plans that every member sees and changes. Everything else in Life stays in
-- each learner's own record (learner_state, kind 'life'), private to them.
--
--   life_spaces          a space: its name, who made it, and its invite code
--   life_space_members   who is in it (the owner, and up to 11 others), joined only with the invite code
--   life_space_items     what's shared: one small JSON record each (≤ 16 KB), newest change kept
--
-- Members read and write a space's items; only the owner renames it, changes the invite code, removes people or
-- deletes it; anyone can leave. Nobody outside a space can see it exists. Run after 20261130120000_learner_state_life.sql.
create table public.life_spaces (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(name) between 1 and 60),
  invite text not null unique default replace(gen_random_uuid()::text, '-', ''),
  created_at timestamptz not null default now()
);
create table public.life_space_members (
  space_id uuid not null references public.life_spaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (space_id, user_id)
);
create index life_space_members_user on public.life_space_members (user_id);
create table public.life_space_items (
  space_id uuid not null references public.life_spaces (id) on delete cascade,
  id text not null check (length(id) between 1 and 64),
  -- an object with a title (and, if present, a true/false done): what the app draws
  value jsonb not null check (octet_length(value::text) <= 16384 and jsonb_typeof(value) = 'object' and value ? 'title' and jsonb_typeof(value -> 'title') = 'string' and length(value ->> 'title') between 1 and 200 and (not (value ? 'done') or jsonb_typeof(value -> 'done') = 'boolean')),
  updated_at timestamptz not null default now(),
  -- nullable so deleting a member's account can clear their name from what they changed (the item stays)
  updated_by uuid default auth.uid() references auth.users (id) on delete set null,
  primary key (space_id, id)
);

-- membership, checked without the policies calling themselves
create function public.is_life_member(s uuid) returns boolean language sql stable security definer set search_path = public as
  $$ select exists (select 1 from public.life_space_members where space_id = s and user_id = auth.uid()) $$;
create function public.is_life_owner(s uuid) returns boolean language sql stable security definer set search_path = public as
  $$ select exists (select 1 from public.life_spaces where id = s and owner = auth.uid()) $$;

-- the owner is the first member
create function public.life_space_owner_joins() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.life_space_members (space_id, user_id, role) values (new.id, new.owner, 'owner');
  return new;
end $$;
create trigger life_space_owner_joins after insert on public.life_spaces for each row execute function public.life_space_owner_joins();

-- joining: only with the invite code, and only while there's room
create function public.join_life_space(code text) returns uuid language plpgsql security definer set search_path = public as $$
declare s uuid;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  -- the space row is locked, so two joins at once can't both see 11 members and make 13
  select id into s from public.life_spaces where invite = code for update;
  if s is null then raise exception 'no space with that code'; end if;
  -- already in it: just open it (a full space still lets its own members back in)
  if exists (select 1 from public.life_space_members where space_id = s and user_id = auth.uid()) then return s; end if;
  if (select count(*) from public.life_space_members where space_id = s) >= 12 then raise exception 'that space is full'; end if;
  insert into public.life_space_members (space_id, user_id) values (s, auth.uid()) on conflict do nothing;
  return s;
end $$;

-- the owner removes someone and the invite code changes in the same transaction: both happen, or neither
create function public.remove_life_member(s uuid, member uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.life_spaces where id = s and owner = auth.uid() for update) then raise exception 'only the owner can remove people'; end if;
  if member = auth.uid() then raise exception 'the owner can''t remove themselves'; end if;
  delete from public.life_space_members where space_id = s and user_id = member and role <> 'owner';
  update public.life_spaces set invite = replace(gen_random_uuid()::text, '-', '') where id = s;
end $$;

-- every change to an item is stamped by the server: who and when
create function public.life_space_item_stamp() returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- a member's edit is stamped by the server; the database's own clean-up (an account deleted, no user) keeps the null
  new.updated_at := now();
  if auth.uid() is not null then new.updated_by := auth.uid(); elsif tg_op = 'INSERT' then new.updated_by := null; end if;
  return new;
end $$;
create trigger life_space_item_stamp before insert or update on public.life_space_items for each row execute function public.life_space_item_stamp();

alter table public.life_spaces enable row level security;
alter table public.life_space_members enable row level security;
alter table public.life_space_items enable row level security;

create policy "spaces: members read" on public.life_spaces for select to authenticated using (public.is_life_member(id) or owner = auth.uid());
create policy "spaces: make one" on public.life_spaces for insert to authenticated with check (owner = auth.uid());
create policy "spaces: owner changes" on public.life_spaces for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
create policy "spaces: owner deletes" on public.life_spaces for delete to authenticated using (owner = auth.uid());

create policy "members: see each other" on public.life_space_members for select to authenticated using (public.is_life_member(space_id));
-- members only leave themselves; the owner removes someone with remove_life_member(), which also changes the invite code
create policy "members: leave" on public.life_space_members for delete to authenticated using (user_id = auth.uid() and role <> 'owner');

create policy "items: members read" on public.life_space_items for select to authenticated using (public.is_life_member(space_id));
create policy "items: members add" on public.life_space_items for insert to authenticated with check (public.is_life_member(space_id));
create policy "items: members change" on public.life_space_items for update to authenticated using (public.is_life_member(space_id)) with check (public.is_life_member(space_id));
create policy "items: members remove" on public.life_space_items for delete to authenticated using (public.is_life_member(space_id));

-- least privilege, as in 20261113120000_client_privileges.sql (one table or function per statement, so each is verified)
revoke all on table public.life_spaces from anon;
revoke all on table public.life_space_members from anon;
revoke all on table public.life_space_items from anon;
revoke truncate, references, trigger on table public.life_spaces from authenticated;
revoke truncate, references, trigger on table public.life_space_items from authenticated;
-- joining is join_life_space() only; the owner can't be changed (the update policy keeps owner = you)
revoke insert, update, truncate, references, trigger on table public.life_space_members from authenticated;
revoke all on function public.join_life_space(text) from public, anon;
revoke all on function public.is_life_member(uuid) from public, anon;
revoke all on function public.is_life_owner(uuid) from public, anon;
revoke all on function public.remove_life_member(uuid, uuid) from public, anon;
grant execute on function public.join_life_space(text) to authenticated;
grant execute on function public.is_life_member(uuid) to authenticated;
grant execute on function public.is_life_owner(uuid) to authenticated;
grant execute on function public.remove_life_member(uuid, uuid) to authenticated;
revoke all on function public.life_space_owner_joins() from public, anon, authenticated;
revoke all on function public.life_space_item_stamp() from public, anon, authenticated;
