// The public resource library (supabase/migrations/20261202120000_public_library.sql), against a real PostgreSQL
// with Supabase's default privileges: nothing is public before a moderator approves it; students can't approve their
// own; only moderators decide; reports of copyright, personal information or inappropriate content take a resource
// down at once; every decision is audited; and the public table never carries who made a resource.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", MOD = "00000000-0000-4000-8000-0000000000c3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x'), ('${MOD}', 'm@x'); insert into public.library_moderators (user_id) values ('${MOD}');`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const CARDS = JSON.stringify(Array.from({ length: 6 }, (_, i) => [`Question ${i}`, `Answer ${i}`, "Cells"]));
const submit = (status = "pending", rights = true) => `insert into public.library_submissions (title, subject, level, cards, rights_confirmed, status) values ('Cell biology basics', 'biology', 'gcse', '${CARDS}'::jsonb, ${rights}, '${status}') returning id, status`;
const rejects = async (p, re) => { await assert.rejects(p, re); };

test("library: private until a moderator approves; students can't approve or see each other's", async () => {
  const { as, anon } = await db();
  const [{ id }] = await as(ANA, submit("draft", false));
  await rejects(as(ANA, `update public.library_submissions set status = 'pending' where id = '${id}'`), /check/i);   // must confirm rights first
  await as(ANA, `update public.library_submissions set status = 'pending', rights_confirmed = true where id = '${id}'`);
  assert.equal((await anon(`select count(*)::int n from public.library_published`))[0].n, 0, "nothing public before review");
  await rejects(anon(`select * from public.library_submissions`), /permission/i);
  assert.equal((await as(BEN, `select count(*)::int n from public.library_submissions`))[0].n, 0, "another student sees nothing");
  // a student can't approve their own: not by updating, not through the moderation function, not by writing the public table
  await rejects(as(ANA, `update public.library_submissions set status = 'approved' where id = '${id}'`), /row-level security/);
  await rejects(as(ANA, `select public.moderate_library_resource('${id}', 'approved', null, 'cell-biology-basics')`), /Moderators only/);
  await rejects(as(ANA, `insert into public.library_published (id, slug, title, subject, level, cards, content_hash) values ('${id}', 'x-y-z', 't', 's', 'l', '[]', 'h')`), /permission/i);
  await rejects(anon(`select public.moderate_library_resource('${id}', 'approved', null, 'cell-biology-basics')`), /permission/i);
  // the moderator approves under a slug: it's public, without anyone's id
  await as(MOD, `select public.moderate_library_resource('${id}', 'approved', null, 'cell-biology-basics')`);
  const pub = await anon(`select * from public.library_published`);
  assert.equal(pub.length, 1); assert.equal(pub[0].slug, "cell-biology-basics"); assert.ok(!("user_id" in pub[0]));
  // a live resource can't be edited or deleted by its author (they withdraw it instead)
  assert.equal((await as(ANA, `update public.library_submissions set title = 'Changed' where id = '${id}' returning id`)).length, 0);
  assert.equal((await as(ANA, `delete from public.library_submissions where id = '${id}' returning id`)).length, 0);
  await rejects(as(BEN, `select public.withdraw_library_resource('${id}')`), /Not your resource/);
  await as(ANA, `select public.withdraw_library_resource('${id}')`);
  assert.equal((await anon(`select count(*)::int n from public.library_published`))[0].n, 0);
  const audit = (await as(MOD, `select action from public.library_audit where resource_id = '${id}' order by at`)).map((r) => r.action);
  assert.deepEqual(audit, ["submitted", "approved", "withdrawn"]);
  assert.equal((await as(ANA, `select count(*)::int n from public.library_audit`))[0].n, 0, "students can't read the audit");
});

test("library: reports take copyright, personal-information and inappropriate content down at once; others queue", async () => {
  const { as, anon } = await db();
  const [{ id }] = await as(ANA, submit());
  await as(MOD, `select public.moderate_library_resource('${id}', 'approved', null, 'cells-pack')`);
  assert.equal((await anon(`select public.report_library_resource('${id}', 'wrong', 'Card 3 is wrong') as r`))[0].r, "received");
  assert.equal((await anon(`select count(*)::int n from public.library_published`))[0].n, 1, "a 'wrong' report doesn't take it down");
  await rejects(anon(`select * from public.library_reports`), /permission/i);
  assert.equal((await anon(`select public.report_library_resource('${id}', 'copyright', 'From a paid revision guide') as r`))[0].r, "taken down");
  assert.equal((await anon(`select count(*)::int n from public.library_published`))[0].n, 0);
  assert.equal((await as(ANA, `select status from public.library_submissions where id = '${id}'`))[0].status, "unpublished");
  assert.equal((await as(MOD, `select count(*)::int n from public.library_reports where resource_id = '${id}'`))[0].n, 2);
  // the moderator reviews it and can put it back
  await as(MOD, `select public.moderate_library_resource('${id}', 'approved', 'Checked: the student''s own notes', 'cells-pack')`);
  assert.equal((await anon(`select count(*)::int n from public.library_published`))[0].n, 1);
});

test("library: identical cards can't be published twice, and requests for changes go back to the student", async () => {
  const { as } = await db();
  const [{ id: a }] = await as(ANA, submit()), [{ id: b }] = await as(BEN, submit());
  await as(MOD, `select public.moderate_library_resource('${a}', 'approved', null, 'cells-one')`);
  await rejects(as(MOD, `select public.moderate_library_resource('${b}', 'approved', null, 'cells-two')`), /already published/);
  await as(MOD, `select public.moderate_library_resource('${b}', 'changes_requested', 'Please add your own examples')`);
  const [row] = await as(BEN, `select status, review_note from public.library_submissions where id = '${b}'`);
  assert.deepEqual(row, { status: "changes_requested", review_note: "Please add your own examples" });
  await as(BEN, `update public.library_submissions set status = 'pending' where id = '${b}'`);   // resubmit after changing it
  await as(MOD, `select public.moderate_library_resource('${a}', 'approved', 'Report reviewed: kept', 'cells-one')`);   // keep a live one after a report
  const [{ id: c }] = await as(ANA, `insert into public.library_submissions (title, subject, level, cards, rights_confirmed, status) values ('Other pack', 'biology', 'gcse', '[["a1","b1"],["a2","b2"],["a3","b3"],["a4","b4"],["a5","b5"]]'::jsonb, true, 'pending') returning id`);
  await rejects(as(MOD, `select public.moderate_library_resource('${c}', 'approved', null, 'Not A Slug!')`), /check|violates/i);
});
