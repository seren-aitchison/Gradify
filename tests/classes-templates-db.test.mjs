// Templates and revision tasks (supabase/migrations/20261231290000_class_templates_revision.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000b1", OTH = "00000000-0000-4000-8000-0000000000b2";
const one = async (p) => Object.values((await p)[0])[0];
const deck = (p) => JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `${p}Q${i}`, back: `${p}A${i}` })));

test("templates are private and reusable; a revision task is made from what the class missed", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231290000_class_templates_revision.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const a = await one(as(TEA, `select public.class_create('Y10 A')`)), b = await one(as(TEA, `select public.class_create('Y10 B')`));
  const ada = await one(anon(`select public.class_join('${a.code}', 'Ada')`)), bo = await one(anon(`select public.class_join('${a.code}', 'Bo')`));
  const t1 = (await one(as(TEA, `select public.class_assign('${a.id}', 'Cells', '${deck("C")}'::jsonb, '2027-02-01')`))).id;
  const t2 = (await one(as(TEA, `select public.class_assign('${a.id}', 'Enzymes', '${deck("E")}'::jsonb, null)`))).id;
  const w = (await one(as(TEA, `select public.class_assign_written('${a.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 3, null)`))).id;

  // templates: save any kind of task, list, use in another class without dates, private to the owner
  assert.equal((await one(as(OTH, `select public.class_template_save('${t1}')`))).ok, false);
  const tpl = (await one(as(TEA, `select public.class_template_save('${t1}')`))).id; await as(TEA, `select public.class_template_save('${w}')`);
  const list = await one(as(TEA, `select public.class_templates_list()`)); assert.deepEqual(list.map((x) => x.title).sort(), ["Cells", "Osmosis"]);
  assert.deepEqual(await one(as(OTH, `select public.class_templates_list()`)), []);
  assert.equal((await one(as(OTH, `select public.class_template_use('${tpl}', '${b.id}', null)`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_template_use('${tpl}', '${b.id}', '2027-03-01')`))).ok, true);
  const wt = list.find((x) => x.title === "Osmosis"); assert.equal((await one(as(TEA, `select public.class_template_use('${wt.id}', '${b.id}', null)`))).ok, true, "a written task works as a template too");
  const bd = await one(as(TEA, `select public.class_dashboard('${b.id}')`)); assert.deepEqual(bd.tasks.map((t) => [t.title, t.due]), [["Cells", "2027-03-01"], ["Osmosis", null]]);
  assert.equal((await one(as(TEA, `select public.class_template_remove('${tpl}')`))).ok, true); assert.equal((await one(as(OTH, `select public.class_template_remove('${wt.id}')`))).ok, false);

  // revision: nothing missed yet, so nothing to revise
  assert.equal((await one(as(TEA, `select public.class_revision('${a.id}', '', 'cards', null)`))).reason, "few");
  await anon(`select public.class_submit_v3('${ada.token}', '${t1}', 2, 5, '{0,1,2}', 30)`);   // Ada missed Cells 0,1,2
  await anon(`select public.class_submit_v3('${bo.token}', '${t1}', 3, 5, '{0,3}', 30)`);        // Bo missed 0 and 3: card 0 is the class's worst
  await anon(`select public.class_submit_v3('${ada.token}', '${t2}', 4, 5, '{4}', 30)`);         // and one Enzymes card
  assert.equal((await one(as(TEA, `select public.class_revision('${a.id}', '', 'bogus', null)`))).reason, "mode");
  assert.equal((await one(as(OTH, `select public.class_revision('${a.id}', '', 'cards', null)`))).ok, false);
  const r = await one(as(TEA, `select public.class_revision('${a.id}', '', 'game', '2027-02-10')`)); assert.equal(r.ok, true); assert.equal(r.cards, 5);
  const dash = await one(as(TEA, `select public.class_dashboard('${a.id}')`)), rev = dash.tasks.find((t) => t.id === r.id);
  assert.equal(rev.title, "Revise what we missed"); assert.equal(rev.mode, "game"); assert.deepEqual(rev.tags, ["revision"]); assert.equal(rev.cards, 5);
  const cards = (await one(anon(`select public.class_mine('${ada.token}')`))).tasks.find((t) => t.id === r.id).cards;
  assert.equal(cards[0].front, "CQ0", "the card most of the class missed comes first"); assert.ok(cards.some((c) => c.front === "EQ4"), "mixed with the other task's missed card");
  assert.ok(!cards.some((c) => c.front === "CQ4"), "cards nobody missed are left out");
  await d.close();
});
