// The community switch (supabase/migrations/20261231120000_community_switch.sql, docs/compliance/online-safety-act.md):
// open by default, so applying it changes nothing; closed, no learner can add anything to a community table, whether
// they write directly or through one of the app's functions; and only an owner can flip it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const A = "00000000-0000-4000-8000-00000000000a", B = "00000000-0000-4000-8000-00000000000b";
async function db() {
  const d = await tempDb();
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((x) => x.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    grant all on all tables in schema public to anon, authenticated, service_role;
    grant all on all sequences in schema public to anon, authenticated, service_role;
    insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x') on conflict do nothing;
    insert into public.community_profiles (user_id, display_name, over_13) values ('${A}', 'Asha', true), ('${B}', 'Ben', true);`);
  const as = async (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q}; `).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  return { as, owner: (q) => d.sql(q), close: d.close };
}
const chat = (x, uid, body) => x.as(uid, `insert into public.chat_messages (room, body) values ('subject:biology', '${body}')`);
const group = (x, uid, name) => x.as(uid, `insert into public.study_groups (name, subject) values ('${name}', 'biology')`);

test("open by default: learners can chat and start groups, and the app can ask whether it's open", async () => {
  const x = await db();
  assert.equal((await x.as(A, "select public.community_open() as o"))[0].o, true);
  await chat(x, A, "Anyone revising osmosis?");
  await group(x, A, "Biology Year 12");
  assert.equal((await x.owner("select count(*)::int as n from public.chat_messages"))[0].n, 1);
  await x.close();
});

test("closed: nothing new can be added, through a table or one of the app's functions, with a message the app can show", async () => {
  const x = await db();
  await chat(x, A, "Before the switch");
  await x.owner("update public.community_switch set open = false, changed_at = now()");
  assert.equal((await x.as(B, "select public.community_open() as o"))[0].o, false);
  await assert.rejects(chat(x, B, "After the switch"), /community features are paused/);
  await assert.rejects(group(x, B, "Chemistry crew"), /community features are paused/);
  // a security-definer function writes as the database owner, past row-level security: the trigger still holds
  await x.owner(`create function public.test_definer_chat() returns void language sql security definer set search_path = public as $$ insert into public.chat_messages (room, user_id, body) values ('subject:biology', '${B}', 'via a function') $$;`);
  await assert.rejects(x.as(B, "select public.test_definer_chat()"), /community features are paused/);
  // what was there stays; opening again lets learners back in
  assert.equal((await x.owner("select count(*)::int as n from public.chat_messages"))[0].n, 1);
  await x.owner("update public.community_switch set open = true, changed_at = now()");
  await chat(x, B, "Back again");
  await x.close();
});

test("only an owner can flip the switch", async () => {
  const x = await db();
  await x.as(A, "update public.community_switch set open = false").catch(() => {});
  assert.equal((await x.owner("select open from public.community_switch"))[0].open, true);
  await assert.rejects(x.as(A, "insert into public.community_switch (id, open) values (true, false)"));
  await x.close();
});

test("every community table the switch names exists, so none is left open by a typo", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20261231120000_community_switch.sql", import.meta.url), "utf8");
  const names = [...sql.matchAll(/create trigger community_guard before insert on public\.([a-z_]+)/g)].map((m) => m[1]);
  assert.ok(names.length >= 20);
  const x = await db();
  const guarded = (await x.owner("select event_object_table as t from information_schema.triggers where trigger_name = 'community_guard'")).map((r) => r.t);
  assert.deepEqual([...new Set(guarded)].sort(), [...names].sort());
  await x.close();
});

test("the app asks the switch once in a while, and stays open when it can't tell", async () => {
  const fresh = async () => import(`../kit/app/community-switch.js?${Math.random()}`);
  let calls = 0;
  const db = (data, error = null) => ({ rpc: async (name) => { assert.equal(name, "community_open"); calls++; return { data, error }; } });
  assert.equal(await (await fresh()).communityOpen(null), true, "signed out: nothing to ask");
  const m = await fresh();
  assert.equal(await m.communityOpen(db(false)), false);
  assert.equal(await m.communityOpen(db(true)), false, "the answer is kept for a couple of minutes");
  assert.equal(calls, 1);
  assert.equal(await (await fresh()).communityOpen(db(null, { code: "PGRST202" })), true, "before the migration is applied: open, as before");
  assert.equal(await (await fresh()).communityOpen({ rpc: async () => { throw new Error("offline"); } }), true, "offline: open");
  assert.match((await fresh()).pausedPanel(), /Community is paused/);
});

test("the shared week never names anyone else: a school's learners can't be listed by typing its name", async () => {
  const x = await db();
  const C = "00000000-0000-4000-8000-00000000000c";
  await x.owner(`insert into auth.users (id, email) values ('${C}', 'c@x');
    update public.community_profiles set school = 'Northmoor Academy' where user_id in ('${A}', '${B}');
    insert into public.community_profiles (user_id, display_name, over_13, school) values ('${C}', 'Stranger', true, 'northmoor academy');
    insert into public.activity (user_id, site, kind, xp) values ('${A}', 'SciGradify', 'lesson', 20), ('${B}', 'SciGradify', 'lesson', 30), ('${C}', 'SciGradify', 'lesson', 5);`);
  const rows = await x.as(C, "select * from public.leaderboard('school')");
  assert.equal(rows.length, 2);
  assert.deepEqual(rows.map((r) => r.display_name), ["Stranger", null], "only the caller's own name");
  assert.equal(Number(rows.find((r) => !r.me).xp_week), 50, "everyone else, added together");
  await x.close();
});
