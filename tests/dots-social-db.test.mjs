// Dots, together (supabase/migrations/20261206120000_dots_social.sql) against a real PostgreSQL: nothing is shared
// until a habit is, private trackers never are, friends means both follow each other, narrowing a habit narrows its
// posts, kudos and reports only on what you can see, the story is opt-in, and club boards count community posts only.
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

test("dots social: sharing, the stream, kudos, reports, profiles and club boards", async () => {
  const { d, as, last, n } = await db();
  for (const [u, name] of [[A, "Ann"], [B, "Ben"], [C, "Cat"]]) await as(u, `insert into public.community_profiles (display_name, over_13) values ('${name}', true)`);

  // nothing goes up until the habit is shared; private trackers can never be
  await assert.rejects(as(A, post("workout")), /Share this habit first/);
  await assert.rejects(as(A, "insert into public.dot_sharing (tracker, audience) values ('period', 'friends')"), "the period can't be shared");
  await assert.rejects(as(A, "insert into public.dot_sharing (tracker, audience) values ('mood', 'community')"));
  await assert.rejects(as(A, post("cry")));
  await assert.rejects(as(D, "insert into public.dot_sharing (tracker, audience) values ('workout', 'friends')").then(() => as(D, post("workout"))), /community profile/);

  await as(A, "insert into public.dot_sharing (tracker, audience) values ('workout', 'friends'), ('hours', 'community'), ('c:abc', 'community')");
  const w = await last(A, post("workout", { label: "Done", caption: "Leg day", strip: 6 }));
  const h = await last(A, post("hours", { habit: "Study hours", label: "2h", proof: "lesson", verified: true }));
  const row = (await d.sql(`select * from public.dot_posts where id = ${h.id}`))[0];
  assert.equal(row.name, "Ann"); assert.equal(row.audience, "community"); assert.equal(row.verified, false, "no Gradify activity that day: not verified, whatever the browser says");
  assert.equal((await d.sql(`select strip from public.dot_posts where id = ${w.id}`))[0].strip, 7, "the post's own day is always on the strip");
  assert.equal((await last(A, post("c:abc", { strip: 16383 }))) != null, true, "a 14-day strip fits");
  await assert.rejects(as(A, post("c:abc", { day: "current_date - 1", strip: 16384 })), "but not 15 days");
  await as(A, "delete from public.dot_posts where tracker = 'c:abc'");
  await assert.rejects(as(A, post("workout")), "one post a habit a day");
  await assert.rejects(as(A, post("c:abc", { day: "current_date - 5" })), /last two days/);
  await assert.rejects(as(A, post("c:abc", { caption: "dm me at ann@example.com" })), /email/);
  await assert.rejects(as(A, post("c:abc", { habit: "see www.bad.example" })), /links/);
  await assert.rejects(as(A, `update public.dot_posts set caption = 'edited' where id = ${w.id}`), "posts can't be edited");
  await assert.rejects(as(B, `insert into public.dot_posts (user_id, tracker, habit, day) values ('${A}', 'hours', 'x', current_date)`), "can't post as someone else");

  // verified: Gradify activity backs it up
  await d.sql(`insert into public.activity (user_id, kind, xp) values ('${A}', 'lesson', 20)`);
  const v = await last(A, post("c:abc", { habit: "Revision", proof: "lesson" }));
  assert.equal((await d.sql(`select verified from public.dot_posts where id = ${v.id}`))[0].verified, true);

  // who sees what: friends means both follow; community means any profile; never signed out
  assert.equal(await n(B, "select * from public.dot_feed('community')"), 2, "Ben sees Ann's community posts, not her friends-only workout");
  await as(B, `insert into public.follows (followee) values ('${A}')`);
  assert.equal(await n(B, "select * from public.dot_feed('following')"), 2, "following one way isn't friends");
  await as(A, `insert into public.follows (followee) values ('${B}')`);
  assert.equal(await n(B, "select * from public.dot_feed('following')"), 3, "now they're friends, the workout shows");
  assert.equal(await n(C, "select * from public.dot_posts"), 2, "the table itself follows the same rule");
  assert.equal(await n(D, "select * from public.dot_feed('community')"), 0, "no community profile: nothing");
  await assert.rejects(as(null, "select * from public.dot_feed('community')"), "never signed out");
  await assert.rejects(as(null, "select * from public.dot_posts"));
  const mine = await as(A, "select * from public.dot_feed('following')");
  assert.ok(mine.every((p) => p.mine) && mine.length === 3);

  // kudos: on what you can see, not your own, once
  await as(B, `insert into public.dot_kudos (post_id) values (${w.id})`);
  await assert.rejects(as(B, `insert into public.dot_kudos (post_id) values (${w.id})`), "once");
  await assert.rejects(as(A, `insert into public.dot_kudos (post_id) values (${w.id})`), "not your own");
  await assert.rejects(as(C, `insert into public.dot_kudos (post_id) values (${w.id})`), "not on a post you can't see");
  await as(C, `insert into public.dot_kudos (post_id) values (${h.id})`);
  const f = (await as(B, "select * from public.dot_feed('following')")).find((p) => Number(p.id) === Number(w.id));
  assert.equal(f.kudos, 1); assert.equal(f.kudoed, true);
  assert.equal(await n(A, "select * from public.dot_kudos"), 0, "you see only kudos you gave; counts come from the feed");

  // narrowing a habit narrows its posts; "just me" deletes them
  await as(A, "update public.dot_sharing set audience = 'friends' where tracker = 'hours'");
  assert.equal(await n(C, "select * from public.dot_feed('community')"), 1, "Cat no longer sees the study hours");
  await as(A, "delete from public.dot_sharing where tracker = 'workout'");
  assert.equal((await d.sql(`select count(*)::int as n from public.dot_posts where tracker = 'workout'`))[0].n, 0, "gone from the server");

  // reports: only what you can see; three hide it
  await profile3(as);
  for (const u of [B, C, D]) await as(u, `insert into public.dot_post_reports (post_id) values (${v.id})`);
  assert.equal(await n(B, "select * from public.dot_feed('community')"), 0, "hidden after three reports");
  assert.equal(await n(A, `select * from public.dot_posts where id = ${v.id}`), 1, "the poster still sees their own");

  // the story: opt in, one level a day, gone when turned off
  await assert.rejects(as(A, "insert into public.dot_story (day, lvl) values (current_date, 3)"), "not until it's shared");
  await as(A, "update public.community_profiles set story_audience = 'friends'");
  await as(A, "insert into public.dot_story (day, lvl) values (current_date, 3), (current_date - 1, 4)");
  const pb = (await last(B, `select public.dot_profile('${A}') as p`)).p, pc = (await last(C, `select public.dot_profile('${A}') as p`)).p;
  // the story is this year only, so on 1 January yesterday's level isn't in it
  const [{ days }] = await d.sql("select case when current_date = date_trunc('year', current_date)::date then 1 else 2 end as days");
  assert.equal(Object.keys(pb.story).length, days, "a friend sees the story"); assert.equal(pc.story, null, "others don't");
  assert.equal(pb.friends, true); assert.equal(pc.friends, false);
  assert.ok(pb.habits.some((x) => x.tracker === "hours") && !pc.habits.some((x) => x.tracker === "hours"), "habits as each may see them");
  assert.ok(!JSON.stringify(pb).includes("school"), "no school on a profile");
  await as(A, "update public.community_profiles set story_audience = 'private'");
  assert.equal((await d.sql(`select count(*)::int as n from public.dot_story`))[0].n, 0, "turning it off deletes it");

  // clubs: members, community posts only, opted-out people hidden, Monday weeks
  await as(B, "insert into public.dot_sharing (tracker, audience) values ('reading', 'community'), ('diary', 'friends')");
  await as(B, post("reading", { club: "reading", habit: "Reading", day: "current_date" }));
  await as(B, post("reading", { club: "reading", habit: "Reading", day: "current_date - 1" }));
  await as(B, post("diary", { club: "reading", habit: "Diary" }));
  await as(B, "insert into public.dot_club_members (club) values ('reading')"); await as(C, "insert into public.dot_club_members (club) values ('reading')");
  const board = await as(C, "select * from public.dot_club_board('reading')");
  const ben = board.find((r) => r.display_name === "Ben");
  assert.equal(ben.days_90, 2, "the friends-only diary doesn't count"); assert.equal(board[0].display_name, "Ben");
  assert.equal(await n(C, "select * from public.dot_feed('club:reading')"), 2);
  await as(B, "update public.community_profiles set on_leaderboards = false");
  assert.ok(!(await as(C, "select * from public.dot_club_board('reading')")).some((r) => r.display_name === "Ben"), "opting out hides you");
  await assert.rejects(as(A, "insert into public.dot_clubs (slug, name) values ('hack', 'Hack')"), "clubs are fixed");
  await d.close?.();
});

// Dan makes a profile so he can report
async function profile3(as) { await as(D, "insert into public.community_profiles (display_name, over_13) values ('Dan', true)"); }

test("studying now: friends only, never past its end, under the chat rules", async () => {
  const { d, as, n } = await db();
  for (const [u, name] of [[A, "Ann"], [B, "Ben"], [C, "Cat"]]) await as(u, `insert into public.community_profiles (display_name, over_13) values ('${name}', true)`);
  await assert.rejects(as(D, "insert into public.dot_live (what, until_at) values ('Maths', now() + interval '25 minutes')"), /community profile/);
  await assert.rejects(as(A, "insert into public.dot_live (what, until_at) values ('ring 07700900123 x', now() + interval '25 minutes')"), /phone/);
  await as(A, "insert into public.dot_live (what, until_at) values ('  Maths: vectors ', now() + interval '9 hours')");
  const row = (await d.sql("select what, until_at - now() < interval '3 hours 1 minute' as capped from public.dot_live"))[0];
  assert.equal(row.what, "Maths: vectors"); assert.equal(row.capped, true, "three hours at most");
  await as(A, `insert into public.follows (followee) values ('${B}')`);
  assert.equal(await n(B, "select * from public.dot_live_now()"), 0, "one-way follow: not friends");
  await as(B, `insert into public.follows (followee) values ('${A}')`);
  assert.equal(await n(B, "select * from public.dot_live_now()"), 1, "friends see it");
  assert.equal(await n(C, "select * from public.dot_live_now()"), 0, "the community doesn't");
  assert.equal(await n(C, "select * from public.dot_live"), 0, "nor the table");
  await assert.rejects(as(null, "select * from public.dot_live_now()"), "never signed out");
  await as(B, `update public.dot_live set what = 'x' where user_id = '${A}'`);
  assert.equal((await d.sql("select what from public.dot_live"))[0].what, "Maths: vectors", "can't touch someone else's");
  // as if the tab closed and time passed (the trigger never lets a learner set an end in the past)
  await d.sql("alter table public.dot_live disable trigger dot_live_check; update public.dot_live set until_at = now() - interval '1 minute'; alter table public.dot_live enable trigger dot_live_check;");
  assert.equal(await n(B, "select * from public.dot_live_now()"), 0, "past its end: gone");
  await as(A, "delete from public.dot_live");
  assert.equal((await d.sql("select count(*)::int as n from public.dot_live"))[0].n, 0);
  await d.close?.();
});
