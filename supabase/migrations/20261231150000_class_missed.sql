-- Classes: which cards each student missed, so a teacher sees the cards the whole class finds hard, not just a score.
-- A student's result now carries the numbers (0-based positions) of the cards they didn't know. The dashboard adds, for
-- each task, how many students missed each card. class_submit stays for older pages; class_submit_v2 is the one the app calls.
-- Run after 20261231140000_transcribe.sql.

alter table public.class_results add column if not exists missed integer[] not null default '{}'::integer[];
alter table public.class_results add constraint class_results_missed_len check (cardinality(missed) <= 60);

create or replace function public.class_submit_v2(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[]) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; n int; m integer[];
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select jsonb_array_length(cards) into n from public.class_tasks where id = p_task and class_id = s.class_id;
  if n is null then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if p_total is distinct from n or p_score is null or p_score < 0 or p_score > p_total then return jsonb_build_object('ok', false, 'reason', 'score'); end if;
  -- only real card positions, each once, and never more than the cards not known
  select coalesce(array_agg(distinct x order by x), '{}') into m from unnest(coalesce(p_missed, '{}')) as x where x >= 0 and x < n;
  if cardinality(m) > p_total - p_score then m := m[1:(p_total - p_score)]; end if;
  insert into public.class_results (task_id, student_id, score, total, missed) values (p_task, s.id, p_score, p_total, m)
  on conflict (task_id, student_id) do update set
    missed = case when excluded.score >= public.class_results.score then excluded.missed else public.class_results.missed end,
    score = greatest(public.class_results.score, excluded.score), total = excluded.total, done_at = now();
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.class_submit_v2(text, uuid, integer, integer, integer[]) from public;
grant execute on function public.class_submit_v2(text, uuid, integer, integer, integer[]) to anon;
grant execute on function public.class_submit_v2(text, uuid, integer, integer, integer[]) to authenticated;

-- the teacher's dashboard, now with the hardest cards of each task
create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'code', c.code,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'cards', jsonb_array_length(t.cards), 'due', t.due,
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> (h.pos) ->> 'front', 'back', t.cards -> (h.pos) ->> 'back', 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;
