-- The shared week (leaderboard) returns only what the app shows: the caller's own row, and everyone else's
-- study added together as one row with no name. Before this, it returned every matching learner's display name and
-- totals, so anyone who typed a school's name into their profile could list the learners at that school, whatever
-- the screen showed (docs/compliance/dpia.md). Same columns as before, so the app needs no change.
create or replace function public.leaderboard(p_scope text) returns table (display_name text, xp_week bigint, xp_total bigint, me boolean) language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); my_school text;
begin
  if uid is null then return; end if;
  select lower(btrim(school)) into my_school from public.community_profiles where user_id = uid;
  return query
    with people as (
      select c.user_id, c.display_name from public.community_profiles c
      where (c.on_leaderboards or c.user_id = uid) and (
        (p_scope = 'friends' and (c.user_id = uid or c.user_id in (select followee from public.follows where follower = uid)))
        or (p_scope = 'school' and my_school is not null and my_school <> '' and lower(btrim(c.school)) = my_school)
        or (p_scope like 'group:%' and public.is_group_member(substr(p_scope, 7)::uuid) and c.user_id in (select gm.user_id from public.group_members gm where gm.group_id = substr(p_scope, 7)::uuid))
      )
    ),
    each as (
      select p.user_id = uid as mine, max(p.display_name) as display_name,
        coalesce(sum(a.xp) filter (where a.at >= date_trunc('week', now())), 0)::bigint as xp_week,
        coalesce(sum(a.xp), 0)::bigint as xp_total
      from people p left join public.activity a on a.user_id = p.user_id
      group by p.user_id
    )
    select max(e.display_name) filter (where e.mine), sum(e.xp_week)::bigint, sum(e.xp_total)::bigint, e.mine
    from each e
    group by e.mine
    order by e.mine desc;
end $$;
revoke all on function public.leaderboard(text) from public, anon;
grant execute on function public.leaderboard(text) to authenticated;
