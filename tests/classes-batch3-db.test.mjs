// Third batch of teacher tools (supabase/migrations/20261231240000_class_duplicate_opens_questions.sql) on real PostgreSQL:
// duplicate a class, a task that opens on a date, and a student's question with the teacher's reply.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000e1", OTH = "00000000-0000-4000-8000-0000000000e2";
const one = async (p) => Object.values((await p)[0])[0];
const cards = JSON.stringify(Array.from({ length: 4 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("duplicate a class, schedule a task, ask and answer a question", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231240000_class_duplicate_opens_questions.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const made = await one(as(TEA, `select public.class_create('Year 10')`));
  const stu = await one(anon(`select public.class_join('${made.code}', 'Ada')`));
  const t1 = (await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards}'::jsonb, '2027-01-10')`))).id;
  const t2 = (await one(as(TEA, `select public.class_assign('${made.id}', 'Enzymes', '${cards}'::jsonb, null)`))).id;

  // opens later: hidden and not submittable until the date, then visible
  assert.equal((await one(as(OTH, `select public.class_task_opens('${t2}', current_date + 3)`))).ok, false, "not someone else's task");
  assert.equal((await one(as(TEA, `select public.class_task_opens('${t2}', current_date + 3)`))).ok, true);
  assert.deepEqual((await one(anon(`select public.class_mine('${stu.token}')`))).tasks.map((t) => t.title), ["Cells"]);
  assert.equal((await one(anon(`select public.class_submit_v3('${stu.token}', '${t2}', 4, 4, '{}', 10)`))).reason, "task");
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).tasks.find((t) => t.id === t2).opens.length, 10, "the teacher still sees it, with its date");
  await as(TEA, `select public.class_task_opens('${t2}', null)`);
  assert.equal((await one(anon(`select public.class_mine('${stu.token}')`))).tasks.length, 2);

  // a question: only on a visible task, trimmed, limited; teacher replies; student sees the reply
  assert.equal((await one(anon(`select public.class_ask('${stu.token}', '${t1}', '   ')`))).reason, "empty");
  assert.equal((await one(anon(`select public.class_ask('nope', '${t1}', 'hi')`))).reason, "missing");
  assert.equal((await one(anon(`select public.class_ask('${stu.token}', '${t1}', 'Do I do <b>all</b> of it?')`))).ok, true);
  const q = (await one(as(TEA, `select public.class_questions_list('${made.id}')`)))[0];
  assert.equal(q.body, "Do I do ball/b of it?", "angle brackets are stripped"); assert.equal(q.nick, "Ada"); assert.equal(q.reply, null);
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).tasks.find((t) => t.id === t1).open_questions, 1);
  assert.deepEqual(await one(as(OTH, `select public.class_questions_list('${made.id}')`)), [], "another teacher sees nothing");
  assert.equal((await one(as(OTH, `select public.class_reply('${q.id}', 'x')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_reply('${q.id}', 'Yes, twice.')`))).ok, true);
  const mine = (await one(anon(`select public.class_mine('${stu.token}')`))).tasks.find((t) => t.id === t1);
  assert.deepEqual(mine.asks.map((a) => a.reply), ["Yes, twice."]);
  for (let i = 0; i < 5; i++) await anon(`select public.class_ask('${stu.token}', '${t1}', 'q${i}')`);
  assert.equal((await one(anon(`select public.class_ask('${stu.token}', '${t1}', 'one more')`))).reason, "too many");

  // duplicate: tasks carry over without dates, students and results stay behind
  await anon(`select public.class_submit_v3('${stu.token}', '${t1}', 3, 4, '{1}', 20)`);
  await assert.rejects(anon(`select public.class_duplicate('${made.id}', 'x')`), "anon can't duplicate");
  assert.equal((await one(as(OTH, `select public.class_duplicate('${made.id}', 'x')`))).ok, false);
  const copy = await one(as(TEA, `select public.class_duplicate('${made.id}', '')`));
  assert.equal(copy.ok, true); assert.equal(copy.tasks, 2); assert.notEqual(copy.code, made.code);
  const dash = await one(as(TEA, `select public.class_dashboard('${copy.id}')`));
  assert.equal(dash.name, "Year 10 (copy)"); assert.deepEqual(dash.students, []); assert.deepEqual(dash.results, []);
  assert.deepEqual(dash.tasks.map((t) => t.due), [null, null], "dates are cleared for the new term");
  await d.close();
});

test("a self-paced game task: set as a game, played, scored like a quiz, copied with the class", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231250000_class_games.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const made = await one(as(TEA, `select public.class_create('Y9')`));
  const stu = await one(anon(`select public.class_join('${made.code}', 'Bo')`));
  const t = (await one(as(TEA, `select public.class_assign('${made.id}', 'Cells game', '${cards}'::jsonb, null)`))).id;
  assert.equal((await one(as(TEA, `select public.class_task_options('${t}', null, 'game')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_task_options('${t}', null, 'game')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_task_options('${t}', null, 'nonsense')`))).reason, "mode");
  assert.equal((await one(anon(`select public.class_mine('${stu.token}')`))).tasks[0].mode, "game");
  assert.equal((await one(anon(`select public.class_submit_v3('${stu.token}', '${t}', 3, 4, '{2}', 40)`))).ok, true);
  assert.equal((await one(anon(`select public.class_submit_v3('${stu.token}', '${t}', 5, 4, '{}', 40)`))).reason, "score", "more right than asked is refused");
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`));
  assert.equal(dash.tasks[0].mode, "game"); assert.deepEqual([dash.results[0].score, dash.results[0].total], [3, 4]);
  const copy = await one(as(TEA, `select public.class_duplicate('${made.id}', 'Y9 next year')`));
  assert.equal((await one(as(TEA, `select public.class_dashboard('${copy.id}')`))).tasks[0].mode, "game", "the copy keeps the style");
  await d.close();
});

test("class stream: earlier messages are kept and shown; a student's days of work come back", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231260000_class_stream_streaks.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const made = await one(as(TEA, `select public.class_create('Y7')`));
  const stu = await one(anon(`select public.class_join('${made.code}', 'Cy')`));
  for (const m of ["Quiz on Friday", "Quiz on Friday", "Bring your books", ""]) await as(TEA, `select public.class_update('${made.id}', 'Y7', '${m}', false)`);
  const posts = await one(as(TEA, `select public.class_posts_list('${made.id}')`));
  assert.deepEqual(posts.map((p) => p.body), ["Bring your books", "Quiz on Friday"], "a repeat save or a cleared message adds nothing");
  assert.deepEqual(await one(as(OTH, `select public.class_posts_list('${made.id}')`)), [], "another teacher sees nothing");
  const mine = await one(anon(`select public.class_mine('${stu.token}')`));
  assert.equal(mine.posts.length, 2); assert.deepEqual(mine.days, []);
  const t = (await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards}'::jsonb, null)`))).id;
  await anon(`select public.class_submit_v3('${stu.token}', '${t}', 3, 4, '{1}', 20)`); await anon(`select public.class_submit_v3('${stu.token}', '${t}', 4, 4, '{}', 20)`);
  const days = (await one(anon(`select public.class_mine('${stu.token}')`))).days;
  assert.equal(days.length, 1, "two attempts the same day are one day"); assert.match(days[0], /^\d{4}-\d\d-\d\d/);
  await d.close();
});
