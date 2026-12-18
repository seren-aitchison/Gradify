// Shared teacher library (supabase/migrations/20261231330000_teacher_library.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const A = "00000000-0000-4000-8000-0000000000d1", B = "00000000-0000-4000-8000-0000000000d2", MOD = "00000000-0000-4000-8000-0000000000d3", C = "00000000-0000-4000-8000-0000000000d4", E = "00000000-0000-4000-8000-0000000000d5";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("teachers share templates through a moderator; search, use and report", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231330000_teacher_library.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x'), ('${MOD}', 'm@x'), ('${C}', 'c@x'), ('${E}', 'e@x'); insert into public.library_moderators (user_id) values ('${MOD}')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const ca = await one(as(A, `select public.class_create('A class')`)), cb = await one(as(B, `select public.class_create('B class')`));
  const t = (await one(as(A, `select public.class_assign('${ca.id}', 'Osmosis basics', '${deck}'::jsonb, null)`))).id;
  const tpl = (await one(as(A, `select public.class_template_save('${t}')`))).id;
  const search = (uid, args = "null, null, null, null, null, 0") => one(as(uid, `select public.library_teacher_search(${args})`));

  // sharing needs subject and year; private ones are invisible to others
  assert.equal((await one(as(A, `select public.class_template_share('${tpl}', true)`))).reason, "meta");
  assert.equal((await one(as(B, `select public.class_template_meta('${tpl}', 'Biology', 'Year 10', 'Cells', 'AQA', 'x', 'B')`))).ok, false, "not the owner");
  assert.equal((await one(as(A, `select public.class_template_meta('${tpl}', 'Biology', 'Year 10', 'Cells', 'AQA', 'Starter cards on osmosis', 'Ms A')`))).ok, true);
  assert.equal((await one(as(A, `select public.class_template_meta('${tpl}', 'Biology', 'Year 10', 'Cells', 'AQA', 'Email me at x@y.com', 'Ms A')`))).ok, true);
  assert.equal((await one(as(A, `select public.class_template_share('${tpl}', true)`))).reason, "personal");
  await as(A, `select public.class_template_meta('${tpl}', 'Biology', 'Year 10', 'Cells', 'AQA', 'Starter cards on osmosis', 'Ms A')`);
  const sh = await one(as(A, `select public.class_template_share('${tpl}', true)`)); assert.equal(sh.status, "pending");
  assert.deepEqual(await search(B), [], "pending is not visible");
  await assert.rejects(anon(`select public.library_teacher_search(null, null, null, null, null, 0)`), /permission denied/, "signed-out cannot search");

  // only a moderator reviews
  assert.equal((await one(as(B, `select public.library_teacher_queue()`))).ok, false);
  const q = await one(as(MOD, `select public.library_teacher_queue()`)); assert.equal(q.items.length, 1); assert.equal(q.items[0].cards.length, 5);
  assert.equal((await one(as(B, `select public.library_teacher_review('${tpl}', true, null)`))).ok, false);
  assert.equal((await one(as(MOD, `select public.library_teacher_review('${tpl}', false, 'Add a topic')`))).ok, true);
  assert.equal((await one(as(A, `select public.class_templates_list()`)))[0].status, "rejected");
  assert.equal((await one(as(A, `select public.class_template_share('${tpl}', true)`))).status, "pending");
  assert.equal((await one(as(MOD, `select public.library_teacher_review('${tpl}', true, null)`))).ok, true);

  // approved: searchable by text, subject, year, board; used in another teacher's class; counted
  assert.equal((await search(B)).length, 1);
  assert.equal((await search(B, `'osmo', 'biology', 'year 10', 'aqa', 'cards', 0`)).length, 1);
  assert.equal((await search(B, `'osmo', 'chemistry', null, null, null, 0`)).length, 0);
  assert.equal((await search(B, `'%', null, null, null, null, 0`)).length, 1, "wildcards are not special");
  const hit = (await search(B))[0]; assert.equal(hit.author, "Ms A"); assert.equal(hit.cards, 5); assert.equal(hit.mine, false);
  assert.equal((await one(as(B, `select public.library_teacher_use('${tpl}', '${ca.id}', null)`))).ok, false, "not their class");
  assert.equal((await one(as(B, `select public.library_teacher_use('${tpl}', '${cb.id}', '2027-03-01')`))).ok, true);
  assert.equal((await one(as(B, `select public.library_teacher_save('${tpl}')`))).ok, true);
  assert.equal((await one(as(B, `select public.class_templates_list()`))).length, 1);
  assert.equal((await search(B))[0].uses, 2);
  assert.equal((await one(as(B, `select public.class_dashboard('${cb.id}')`))).tasks[0].title, "Osmosis basics");

  // three different reports hide it again; editing details sends it back for review
  for (const u of [B, C]) assert.equal((await one(as(u, `select public.library_teacher_report('${tpl}', 'wrong answer on card 2')`))).ok, true);
  assert.equal((await search(E)).length, 1);
  await as(E, `select public.library_teacher_report('${tpl}', 'not for this year')`);
  assert.equal((await search(E)).length, 0);
  assert.equal((await one(as(MOD, `select public.library_teacher_queue()`))).items[0].reports.length, 3);
  await as(MOD, `select public.library_teacher_review('${tpl}', true, null)`);
  assert.equal((await search(E)).length, 1);
  await as(A, `select public.class_template_meta('${tpl}', 'Biology', 'Year 11', 'Cells', 'AQA', 'd', 'Ms A')`);
  assert.equal((await search(E)).length, 0);
  assert.equal((await one(as(A, `select public.class_template_share('${tpl}', false)`))).status, "private");
  await d.close?.();
});

test("library programme: pack import, verified mark, remix counts, search order", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20261231420000_library_programme.sql", import.meta.url), "utf8");
  assert.deepEqual(destructive(sql), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${MOD}', 'm@x'); insert into public.library_moderators (user_id) values ('${MOD}')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const cards = (n) => Array.from({ length: n }, (_, i) => ({ front: `Q${i}`, back: `A${i}` }));
  const pack = (over = {}) => ({ title: "Cell parts", subject: "Biology", year: "Year 9", topic: "Cells", board: "AQA", description: "Organelles", licence: "original", cards: cards(6), ...over });
  const seed = (items) => one(as(MOD, `select public.library_seed('${JSON.stringify(items).replace(/'/g, "''")}'::jsonb)`));

  assert.equal((await one(as(A, `select public.library_seed('[]'::jsonb)`))).reason, "not yours", "teachers cannot import");
  assert.equal((await seed([])).reason, "size");
  const r = await seed([pack(), pack({ title: "No licence", licence: null }), pack({ title: "Needs credit", licence: "cc-by" }), pack({ title: "Too few", cards: cards(3) }), pack({ title: "Credited", licence: "cc-by", credit: "Ms B, CC BY 4.0" }), pack({ title: "Blank card", cards: [...cards(5), { front: "x", back: " " }] })]);
  assert.equal(r.added, 2); assert.deepEqual(r.rejected, [2, 3, 4, 6]);

  let found = await one(as(A, `select public.library_teacher_search('cell', null, null, null, null, 0)`));
  assert.equal(found.length, 2); assert.ok(found.every((x) => x.verified === null && x.source === "pack"), "imported sets are not verified");
  const credited = found.find((x) => x.title === "Credited"); assert.equal(credited.credit, "Ms B, CC BY 4.0");

  assert.equal((await one(as(A, `select public.library_verify('${credited.id}', true)`))).reason, "not yours");
  assert.equal((await one(as(MOD, `select public.library_verify('${credited.id}', true)`))).ok, true);
  found = await one(as(A, `select public.library_teacher_search(null, null, null, null, null, 0)`));
  assert.equal(found[0].title, "Credited", "checked sets come first"); assert.ok(found[0].verified);

  const copy = await one(as(A, `select public.library_teacher_save('${credited.id}')`)); assert.equal(copy.ok, true);
  found = await one(as(A, `select public.library_teacher_search(null, null, null, null, null, 0)`));
  assert.equal(found[0].remixes, 1, "a copy counts as a remix");
  assert.equal(await one(d.sql(`select remixed_from = '${credited.id}' from public.class_templates where id = '${copy.id}'`)), true);
});
