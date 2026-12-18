-- Class stream and days of work: the teacher's earlier messages to the class stay readable (the latest five show to students),
-- and a student's days of doing set work are sent back so the app can show how many of the last seven days they worked.
-- Run after 20261231250000_class_games.sql.
create table if not exists public.class_posts (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  at timestamptz not null default now()
);
create index if not exists class_posts_by_class on public.class_posts (class_id, at desc);
alter table public.class_posts enable row level security;
revoke all on table public.class_posts from anon, authenticated;

create or replace function public.class_update(p_class uuid, p_name text, p_announcement text, p_locked boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 60);
  msg text := nullif(left(trim(regexp_replace(coalesce(p_announcement, ''), '[<>]', '', 'g')), 500), ''); before text;
begin
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  select announcement into before from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.classes set name = nm, announcement = msg, locked = coalesce(p_locked, false) where id = p_class;
  if msg is not null and msg is distinct from before then
    insert into public.class_posts (class_id, body) values (p_class, msg);
    delete from public.class_posts where class_id = p_class and id not in (select id from public.class_posts where class_id = p_class order by at desc limit 30);
  end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_posts_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('body', p.body, 'at', p.at) order by p.at desc), '[]'::jsonb)
  from public.class_posts p where p.class_id = p_class and exists (select 1 from public.classes c where c.id = p_class and c.owner = auth.uid() and c.archived_at is null)
$$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name, 'announcement', c.announcement,
    'posts', coalesce((select jsonb_agg(jsonb_build_object('body', p.body, 'at', p.at) order by p.at desc) from (select * from public.class_posts where class_id = c.id order by at desc limit 5) p), '[]'::jsonb),
    'days', coalesce((select jsonb_agg(d order by d desc) from (select distinct (at at time zone 'UTC')::date as d from public.class_attempts where student_id = s.id and at > now() - interval '70 days') x(d)), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'url', t.url, 'cards', t.cards, 'exam', t.exam, 'tags', to_jsonb(t.tags),
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'asks', coalesce((select jsonb_agg(jsonb_build_object('body', q.body, 'reply', q.reply) order by q.asked_at) from public.class_questions q where q.task_id = t.id and q.student_id = s.id), '[]'::jsonb),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

revoke all on function public.class_posts_list(uuid) from public, anon;
grant execute on function public.class_posts_list(uuid) to authenticated;
