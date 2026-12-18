// Retrieval-practice scheduler (supabase/migrations/20261231320000_retrieval_schedule.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000c1", OTH = "00000000-0000-4000-8000-0000000000c2";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 6 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("practice tasks are made on a widening schedule, missed cards start again", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231320000_retrieval_schedule.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const c = await one(as(TEA, `select public.class_create('Y10')`));
  const ada = await one(anon(`select public.class_join('${c.code}', 'Ada')`));
  const t1 = (await one(as(TEA, `select public.class_assign('${c.id}', 'Cells', '${deck}'::jsonb, null)`))).id;
  const tasks = async () => (await one(as(TEA, `select public.class_dashboard('${c.id}')`))).tasks;

  // off by default; only the owner can switch it on; ranges are checked
  assert.equal((await one(as(TEA, `select public.class_schedule_get('${c.id}')`))).enabled, false);
  assert.equal((await one(anon(`select public.class_tick('${ada.token}')`))).ran, false);
  assert.equal((await one(as(OTH, `select public.class_schedule_set('${c.id}', true, 7, 10, 'cards', 3)`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_schedule_set('${c.id}', true, 1, 10, 'cards', 3)`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_schedule_set('${c.id}', true, 7, 4, 'cards', 3)`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_schedule_set('${c.id}', true, 7, 5, 'cards', 3)`))).ok, true);

  // a student opening their tasks makes the first practice task: the most missed cards come first
  await anon(`select public.class_submit_v3('${ada.token}', '${t1}', 4, 6, array[1,2], 30)`);
  const r1 = await one(anon(`select public.class_tick('${ada.token}')`));
  assert.equal(r1.ran, true, JSON.stringify(r1)); assert.equal(r1.cards, 5, JSON.stringify(r1));
  assert.equal((await one(anon(`select public.class_tick('${ada.token}')`))).ran, false, "only once until it falls due again");
  let ts = await tasks(); const p1 = ts.find((t) => t.tags?.includes?.("scheduled") || t.title === "Practice: bring it back"); assert.ok(p1);
  assert.equal(p1.cards, 5);

  // nobody did it: the cards are released and come back on the next run
  const r2 = await one(as(TEA, `select public.class_schedule_now('${c.id}')`)); assert.equal(r2.ran, true);

  // the class does the task and misses card 0 (index 0) badly: that card restarts, the others move up
  await d.sql(`update public.class_schedule set next_run = current_date - 1 where class_id = '${c.id}'`);
  await anon(`select public.class_submit_v3('${ada.token}', '${r2.id}', 4, 5, array[0], 30)`);
  const r3 = await one(as(TEA, `select public.class_schedule_now('${c.id}')`));
  const lv = await d.sql(`select front, lvl from public.class_card_levels where class_id = '${c.id}' order by front`);
  const L = Object.fromEntries(lv[0].rows ? lv[0].rows.map((r) => [r.front, r.lvl]) : lv.map((r) => [r.front, r.lvl]));
  assert.equal(L.q1, 0, "the card most of the class missed starts again"); assert.ok(Object.entries(L).some(([k, v]) => k !== "q1" && v === 1), "cards that were remembered move up one level " + JSON.stringify(L));
  const get = await one(as(TEA, `select public.class_schedule_get('${c.id}')`));
  assert.equal(get.enabled, true); assert.ok(get.levels.learning + get.levels.new >= 1);
  assert.ok(r3.ok);

  // turning it off stops new tasks
  await as(TEA, `select public.class_schedule_set('${c.id}', false, 7, 5, 'cards', 3)`);
  assert.equal((await one(anon(`select public.class_tick('${ada.token}')`))).ran, false);
  assert.equal((await one(as(TEA, `select public.class_schedule_now('${c.id}')`))).ok, false);
  await d.close?.();
});
