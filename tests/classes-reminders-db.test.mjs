// Teacher reminders (supabase/migrations/20261231400000_class_reminders.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const T = "00000000-0000-4000-8000-000000000f01", OTH = "00000000-0000-4000-8000-000000000f02";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("reminders list what is waiting, only for the teacher's own classes", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231400000_class_reminders.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${T}', 't@x.org'), ('${OTH}', 'o@x.org')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const c = await one(as(T, `select public.class_create('9A')`));
  assert.deepEqual(await one(as(T, `select public.class_reminders()`)), [], "nothing waiting yet");
  const ada = await one(anon(`select public.class_join('${c.code}', 'Ada')`)), bo = await one(anon(`select public.class_join('${c.code}', 'Bo')`));
  const w = (await one(as(T, `select public.class_assign_written('${c.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 3, null)`))).id;
  await anon(`select public.class_submit_written('${ada.token}', '${w}', 'water moves through a membrane')`);
  const soon = (await one(as(T, `select public.class_assign('${c.id}', 'Cells', '${deck}'::jsonb, current_date + 1)`))).id;
  await anon(`select public.class_ask('${ada.token}', '${soon}', 'Is this on the test?')`);
  await as(T, `select public.class_assign('${c.id}', 'Far away', '${deck}'::jsonb, current_date + 20)`);
  let r = await one(as(T, `select public.class_reminders()`));
  assert.deepEqual(r.map((x) => x.kind), ["marking", "questions", "due"]);
  assert.equal(r[0].count, 1); assert.equal(r[2].of, 2); assert.equal(r[2].done, 0);
  // finishing the due task for half the class clears that reminder; replying clears the question
  await anon(`select public.class_submit_v3('${ada.token}', '${soon}', 4, 5, array[]::int[], 20)`);
  await anon(`select public.class_submit_v3('${bo.token}', '${soon}', 4, 5, array[]::int[], 20)`);
  const qid = (await one(as(T, `select public.class_questions_list('${c.id}')`)))[0].id; await as(T, `select public.class_reply('${qid}', 'Yes')`);
  r = await one(as(T, `select public.class_reminders()`)); assert.deepEqual(r.map((x) => x.kind), ["marking"]);
  assert.deepEqual(await one(as(OTH, `select public.class_reminders()`)), [], "someone else's classes stay private");
  await d.close?.();
});
