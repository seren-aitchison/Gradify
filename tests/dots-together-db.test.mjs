// Dots, together, part three (supabase/migrations/20261208120000_dots_together.sql) against a real PostgreSQL: the
// Slipstream is the database's call (someone you follow, first, inside two hours, a post you can see), cheers are for
// friends who are studying and rest ten minutes, the comeback spotlight needs a week away, and club weeks count
// community days only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const A = "00000000-0000-4000-8000-0000000000a1", B = "00000000-0000-4000-8000-0000000000b2", C = "00000000-0000-4000-8000-0000000000c3", D = "00000000-0000-4000-8000-0000000000d4";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x'), ('${C}', 'c@x'), ('${D}', 'd@x')`);
  const as = (uid, q) => d.sql(`set role ${uid ? "authenticated" : "anon"}; set request.jwt.claim.sub = '${uid || ""}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const last = async (uid, q) => (await as(uid, q)).at(-1);
  const n = async (uid, q) => (await last(uid, `select count(*)::int as n from (${q}) x`)).n;
  return { d, as, last, n };
}
const post = (tracker, extra = {}) => {
  const r = { tracker, habit: tracker, day: "current_date", label: "", caption: "", ...extra };
  return `insert into public.dot_posts (${Object.keys(r).join(", ")}) values (${Object.values(r).map((v) => (v === "current_date" || /^current_date/.test(v) ? v : `'${String(v).replace(/'/g, "''")}'`)).join(", ")}) returning id`;
};

const old = (d) => d.sql("alter table public.dot_posts disable trigger dot_post_check; alter table public.dot_posts disable trigger dot_post_slip;").then(() => d);
const back = (d) => d.sql("alter table public.dot_posts enable trigger dot_post_check; alter table public.dot_posts enable trigger dot_post_slip;");
const profiles = async (as) => { for (const [u, name] of [[A, "Ann"], [B, "Ben"], [C, "Cat"]]) await as(u, `insert into public.community_profiles (display_name, over_13) values ('${name}', true)`); };

test("the Slipstream: someone you follow posted the same habit less than two hours ago", async () => {
  const { d, as, last, n } = await db(); await profiles(as);
  await as(A, "insert into public.dot_sharing (tracker, audience) values ('hours', 'community'), ('workout', 'friends')");
  await as(B, "insert into public.dot_sharing (tracker, audience) values ('hours', 'community'), ('workout', 'friends'), ('c:gtr', 'community')");
  const a1 = await last(A, post("hours", { habit: "Study hours", club: "study" }));
  // Ben doesn't follow Ann yet: no slipstream, and none open to him
  assert.equal(await n(B, "select * from public.dot_slipstreams()"), 0);
  await as(B, `insert into public.follows (followee) values ('${A}')`);
  assert.equal(await n(B, "select * from public.dot_slipstreams()"), 1, "Ann's study post opens a slipstream for Ben");
  const b1 = await last(B, post("hours", { habit: "Study hours", club: "study" }));
  const row = (await d.sql(`select slip_of, slip_name from public.dot_posts where id = ${b1.id}`))[0];
  assert.equal(Number(row.slip_of), Number(a1.id)); assert.equal(row.slip_name, "Ann");
  assert.equal(await n(B, "select * from public.dot_slipstreams()"), 0, "posted: it's closed for him");
  assert.equal((await last(C, `select * from public.dot_post_extras('[${b1.id}]'::jsonb)`)).slip_name, "Ann", "the community sees the badge on a community post");
  // the browser can't claim one
  const fake = await last(B, post("c:gtr", { habit: "Guitar", slip_name: "Taylor", slip_of: a1.id }));
  assert.equal((await d.sql(`select slip_name from public.dot_posts where id = ${fake.id}`))[0].slip_name, null, "not the same habit or club: no slipstream, whatever the browser sends");
  // friends-only posts: only a friend rides them
  await as(A, post("workout", { habit: "Workout", club: "fitness" }));
  const bw = await last(B, post("workout", { habit: "Workout", club: "fitness" }));
  assert.equal((await d.sql(`select slip_name from public.dot_posts where id = ${bw.id}`))[0].slip_name, null, "Ben follows Ann but they aren't friends: her friends-only post isn't his to see");
  // older than two hours: closed
  await d.sql("update public.dot_posts set created_at = now() - interval '3 hours' where user_id = '" + A + "'");
  await as(C, "insert into public.dot_sharing (tracker, audience) values ('hours', 'community')");
  await as(C, `insert into public.follows (followee) values ('${A}')`);
  assert.equal(await n(C, "select * from public.dot_slipstreams()"), 0, "three hours on, Ann's slipstream has closed");
  const c1 = await last(C, post("hours", { habit: "Study hours", club: "study" }));
  assert.equal((await d.sql(`select slip_name from public.dot_posts where id = ${c1.id}`))[0].slip_name, null);
  await assert.rejects(as(null, "select * from public.dot_slipstreams()"), "never signed out");
});

test("cheers: friends who are studying, one every ten minutes, seen only by the two of them", async () => {
  const { d, as, last, n } = await db(); await profiles(as);
  await as(A, "insert into public.dot_live (what, until_at) values ('Maths', now() + interval '40 minutes')");
  await assert.rejects(as(B, `insert into public.dot_live_cheers (to_user) values ('${A}')`), /friends/);
  await as(A, `insert into public.follows (followee) values ('${B}')`); await as(B, `insert into public.follows (followee) values ('${A}')`);
  await as(B, `insert into public.dot_live_cheers (to_user) values ('${A}')`);
  await assert.rejects(as(B, `insert into public.dot_live_cheers (to_user) values ('${A}')`), /ten minutes/);
  await assert.rejects(as(B, `insert into public.dot_live_cheers (from_user, to_user) values ('${C}', '${A}')`), "can't cheer as someone else");
  await assert.rejects(as(A, `insert into public.dot_live_cheers (to_user) values ('${B}')`), /finished studying/, "Ben isn't studying");
  const mine = (await as(A, "select * from public.dot_live_cheers_now()")).at(-1);
  assert.equal(mine.cheers, 1); assert.equal(mine.cheered, false);
  assert.equal((await last(B, "select * from public.dot_live_cheers_now()")).cheered, true, "Ben's button rests");
  assert.equal(await n(C, "select * from public.dot_live_cheers_now()"), 0, "Cat isn't a friend: sees nothing");
  assert.equal(await n(C, "select * from public.dot_live_cheers"), 0);
  await assert.rejects(as(B, "delete from public.dot_live_cheers"), "cheers can't be taken back or edited");
  await d.sql("update public.dot_live_cheers set at = now() - interval '11 minutes'; alter table public.dot_live disable trigger dot_live_check; update public.dot_live set started_at = now() - interval '20 minutes'; alter table public.dot_live enable trigger dot_live_check;");
  await as(B, `insert into public.dot_live_cheers (to_user) values ('${A}')`);
  assert.equal((await last(A, "select * from public.dot_live_cheers_now()")).cheers, 2);
});

test("the club: a quiet comeback spotlight and the weeks the members put in together", async () => {
  const { d, as, n } = await db(); await profiles(as);
  for (const u of [A, B, C]) await as(u, "insert into public.dot_club_members (club) values ('reading')");
  for (const u of [A, B, C]) await as(u, "insert into public.dot_sharing (tracker, audience) values ('reading', 'community'), ('diary', 'friends')");
  await old(d);
  const ins = (u, days, audience = "community", tracker = "reading") => d.sql(`insert into public.dot_posts (user_id, name, tracker, habit, club, day, audience) select '${u}', 'x', '${tracker}', 'Reading', 'reading', current_date - g, '${audience}' from unnest(array[${days.join(",")}]) g`);
  const monday = Number((await d.sql("select (current_date - date_trunc('week', current_date)::date)::int as k"))[0].k);
  await ins(A, [monday, monday + 12]);   // Ann: back this week after 12 days away
  await ins(B, [monday, monday + 1, monday + 2]);   // Ben: every day, no comeback
  await ins(C, [monday + 10]); await ins(C, [monday], "friends", "diary");   // Cat: back, but only friends-only
  await back(d);
  const s = await as(B, "select * from public.dot_club_spotlight('reading')");
  assert.deepEqual(s.map((r) => [r.display_name, r.away]), [["Ann", 12]], "Ann is back after 12 days; Ben never left; Cat's diary isn't for the community");
  await as(A, "update public.community_profiles set on_leaderboards = false");
  assert.equal(await n(B, "select * from public.dot_club_spotlight('reading')"), 0, "opting out of leaderboards keeps you out of the spotlight");
  assert.equal(await n(A, "select * from public.dot_club_spotlight('reading')"), 1, "but you see your own");
  await as(A, "update public.community_profiles set on_leaderboards = true");
  const weeks = await as(B, "select * from public.dot_club_weeks('reading')");
  assert.deepEqual([weeks[0].days, weeks[0].members], [2, 2], "this week: Ann's day and Ben's, never Cat's friends-only diary");
  assert.ok(weeks.length >= 2 && weeks.length <= 8);
  await assert.rejects(as(null, "select * from public.dot_club_weeks('reading')"), "never signed out");
});
