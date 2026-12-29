-- Two additions for Fitness. Run after 20270104090000_progress_and_mocks.sql.
--
-- 1. Meals logged from a sentence or a photo: Gradify AI estimates a meal's calories and macros (course-tutor mode "food").
--    A feature is a row (20270101090000_ai_paid_only.sql): it has its own monthly allowance on both paid plans, 90 on Gradify
--    Pro ('plus') and on Gradify Ultra ('pro'), and none on Free (a row of 0), like every Gradify AI feature. Sonnet, like packs and quizzes.
-- 2. Workout circles: a circle's shared bar can count the workouts its members log together (activity kind "workout",
--    which Fitness writes for every saved workout). Only the total and your own part are ever shown, as for every circle.
-- Written for the owner to review; nothing here runs until it is applied.

insert into public.ai_features (feature, label) values ('food', 'Meals logged from a sentence or photo')
  on conflict (feature) do nothing;
insert into public.ai_modes (mode, feature) values ('food', 'food')
  on conflict (mode) do nothing;
insert into public.ai_limits (feature, plan, per_period) values ('food', 'free', 0), ('food', 'plus', 90), ('food', 'pro', 90)
  on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('food', 'claude-sonnet-5-5')
  on conflict (feature) do nothing;

alter table public.circles drop constraint circles_goal_check;
alter table public.circles add constraint circles_goal_check check (goal in ('study_days', 'sessions', 'packs', 'workouts'));

create or replace function public.circle_view(p_id uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.circles;
  total integer;
  mine integer;
begin
  select * into c from public.circles where id = p_id;
  if not found or not exists (select 1 from public.circle_members where circle_id = p_id and user_id = uid) then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  with m as (select user_id, greatest(joined_at, c.starts_at) as since from public.circle_members where circle_id = p_id),
  counted as (
    select m.user_id, case c.goal
      when 'study_days' then (select count(distinct (a.at at time zone 'Europe/London')::date) from public.activity a where a.user_id = m.user_id and a.at >= m.since and a.at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at)))
      when 'sessions' then (select count(*) from public.activity a where a.user_id = m.user_id and a.kind = 'session' and coalesce((a.detail ->> 'practice')::boolean, false) = false and a.at >= m.since and a.at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at)))
      when 'workouts' then (select count(*) from public.activity a where a.user_id = m.user_id and a.kind = 'workout' and a.at >= m.since and a.at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at)))
      else (select count(*) from public.documents d where d.user_id = m.user_id and d.created_at >= m.since and d.created_at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at))) end as n
    from m)
  select coalesce(sum(n), 0), coalesce(sum(n) filter (where user_id = uid), 0) into total, mine from counted;
  if c.dissolved_at is null and total >= c.target then update public.circles set dissolved_at = now() where id = p_id returning * into c; end if;
  return jsonb_build_object('ok', true, 'id', c.id, 'name', c.name, 'goal', c.goal, 'target', c.target, 'total', total, 'mine', mine, 'code', c.code,
    'ends_at', c.ends_at, 'dissolved_at', c.dissolved_at,
    'members', (select coalesce(jsonb_agg(public.social_card(m.user_id) order by m.joined_at), '[]'::jsonb) from public.circle_members m where m.circle_id = p_id
      and not public.social_pair_blocked(uid, m.user_id)));
end $$;
revoke all on function public.circle_view(uuid) from public, anon;
grant execute on function public.circle_view(uuid) to authenticated;
