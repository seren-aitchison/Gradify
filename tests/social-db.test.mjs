// The optional social layer (supabase/migrations/20261218130000_social_layer.sql) against real PostgreSQL:
// Anonymous by default, no directory, one-time ID tokens with mutual consent, props that fade with no counts,
// circles with one shared bar that dissolves, Proof of Day for connections only, and Shield.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", CAT = "00000000-0000-4000-8000-0000000000c3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x'), ('${CAT}', 'c@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const one = async (p) => Object.values((await p)[0])[0];
  const save = (uid, name, mode = "private_profile", status = "open", extra = "'{}', true, true") => one(as(uid, `select public.social_save('${name}', '{"colour":"teal"}', '${status}', '${mode}', ${extra})`));
  return { d, as, anon, one, save };
}

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261218130000_social_layer.sql", import.meta.url), "utf8")), []);
});

test("solo by default: no profile until switched on, Anonymous first, and no table can be read directly", async () => {
  const { as, anon, one } = await db();
  assert.equal((await one(as(ANA, "select public.social_me()"))).profile, null);
  const r = await one(as(ANA, "select public.social_save('', '{}', 'open', 'anonymous', '{}', false, false)"));
  assert.equal(r.mode, "anonymous"); assert.equal(r.status, "closed", "Anonymous is never open to connections");
  assert.equal((await one(as(ANA, "select public.connect_token()"))).reason, "anonymous");
  assert.equal((await one(as(ANA, "select public.social_save('A', '{}', 'open', 'private_profile', '{}', false, false)"))).reason, "name", "a name to be seen");
  for (const t of ["social_profiles", "connect_tokens", "connections", "props", "circles", "proof_posts", "shields"]) {
    await assert.rejects(as(ANA, `select * from public.${t}`)); await assert.rejects(anon(`select * from public.${t}`));
  }
});

test("Gradify ID: a one-time token, a preview with nothing personal, mutual consent, no second use", async () => {
  const { as, anon, one, save } = await db();
  await save(ANA, "Ana"); await save(BEN, "Ben"); await save(CAT, "Cat");
  const t = await one(as(ANA, "select public.connect_token()"));
  const p = await one(anon(`select public.connect_preview('${t.token}')`));
  assert.deepEqual(Object.keys(p).sort(), ["mask", "mine", "name", "ok", "status"]); assert.equal(p.name, "Ana");
  assert.ok(!JSON.stringify(p).includes(ANA));
  assert.equal((await one(as(BEN, `select public.connect_request('${t.token}')`))).ok, true);
  assert.equal((await one(as(CAT, `select public.connect_request('${t.token}')`))).reason, "expired", "first use spends it");
  const ana = await one(as(ANA, "select public.my_connections()"));
  assert.equal(ana[0].state, "incoming"); assert.equal(ana[0].name, "Ben"); assert.ok(!JSON.stringify(ana).includes(BEN));
  assert.equal((await one(as(BEN, "select public.my_connections()")))[0].state, "outgoing");
  assert.equal(await one(as(BEN, `select public.connect_answer('${ana[0].id}', true)`)), false, "the requester can't accept for the other");
  assert.equal(await one(as(ANA, `select public.connect_answer('${ana[0].id}', true)`)), true);
  assert.equal((await one(as(ANA, "select public.social_me()"))).connections, 1);
  // a new token retires the old one; a closed door can't make one
  const t2 = await one(as(ANA, "select public.connect_token()")), t3 = await one(as(ANA, "select public.connect_token()"));
  assert.equal((await one(anon(`select public.connect_preview('${t2.token}')`))).reason, "expired"); assert.equal((await one(anon(`select public.connect_preview('${t3.token}')`))).ok, true);
  await save(CAT, "Cat", "private_profile", "closed");
  assert.equal((await one(as(CAT, "select public.connect_token()"))).reason, "closed");
});

test("at most 10 requests waiting", async () => {
  const { d, as, one, save } = await db();
  await save(BEN, "Ben");
  const ids = Array.from({ length: 11 }, (_, i) => `00000000-0000-4000-8000-0000000001${String(i).padStart(2, "0")}`);
  await d.sql(`insert into auth.users (id, email) values ${ids.map((id, i) => `('${id}', 'u${i}@x')`).join(",")}`);
  const res = [];
  for (const [i, id] of ids.entries()) { await save(id, `User${i}`); const t = await one(as(id, "select public.connect_token()")); res.push(await one(as(BEN, `select public.connect_request('${t.token}')`))); }
  assert.equal(res.filter((r) => r.ok).length, 10); assert.equal(res.at(-1).reason, "too many");
});

test("props: connections only, one a day, the receiver sees 48 hours, the giver's name only if revealed", async () => {
  const { d, as, one, save } = await db();
  await save(ANA, "Ana"); await save(BEN, "Ben"); await save(CAT, "Cat");
  const t = await one(as(ANA, "select public.connect_token()")); await as(BEN, `select public.connect_request('${t.token}')`);
  const benId = (await one(as(ANA, "select public.my_connections()")))[0].id, anaId = (await one(as(BEN, "select public.my_connections()")))[0].id;
  await as(BEN, `select public.connect_answer('${anaId}', true)`).catch(() => {}); await as(ANA, `select public.connect_answer('${benId}', true)`);
  assert.equal((await one(as(ANA, `select public.give_prop('${benId}', 'showed_up', false)`))).ok, true);
  assert.equal((await one(as(ANA, `select public.give_prop('${benId}', 'kept_going', true)`))).ok, true, "always looks sent");
  const got = await one(as(BEN, "select public.my_props()"));
  assert.equal(got.length, 1, "one a day"); assert.equal(got[0].tag, "showed_up"); assert.equal(got[0].from, null, "anonymous unless revealed");
  assert.equal((await one(as(CAT, `select public.give_prop('${benId}', 'reset', true)`))).ok, true);
  assert.equal((await one(as(BEN, "select public.my_props()"))).length, 1, "a stranger's prop never arrives");
  await d.sql("update public.props set created_at = now() - interval '49 hours'");
  assert.equal((await one(as(BEN, "select public.my_props()"))).length, 0, "props fade after 48 hours");
  await d.sql(`insert into public.props (giver, receiver, tag, reveal, day) values ('${ANA}', '${BEN}', 'breakthrough', true, current_date - 1)`);
  assert.equal((await one(as(BEN, "select public.my_props()")))[0].from.name, "Ana");
});

test("circles: up to 10, one shared total, your own share only, and it dissolves at the goal", async () => {
  const { d, as, one, save } = await db();
  await save(ANA, "Ana"); await save(BEN, "Ben");
  const c = await one(as(ANA, "select public.circle_create('Mock week', 'sessions', 3, 7)"));
  assert.equal((await one(as(BEN, `select public.circle_join('${c.code.toLowerCase()}')`))).ok, true);
  await d.sql(`insert into public.activity (user_id, kind, detail, at) values ('${ANA}', 'session', '{"cards":5}', now()), ('${BEN}', 'session', '{"cards":5}', now()), ('${BEN}', 'session', '{"cards":5,"practice":true}', now())`);
  const v = await one(as(BEN, `select public.circle_view('${c.id}')`));
  assert.deepEqual([v.total, v.mine, v.dissolved_at], [2, 1, null]);
  assert.equal(v.members.length, 2); assert.ok(v.members.every((m) => m.mine === undefined && m.n === undefined), "no individual numbers");
  assert.equal((await one(as(CAT, `select public.circle_view('${c.id}')`))).reason, "missing", "members only");
  await d.sql(`insert into public.activity (user_id, kind, detail, at) values ('${ANA}', 'session', '{"cards":5}', now())`);
  assert.ok((await one(as(ANA, `select public.circle_view('${c.id}')`))).dissolved_at, "goal met: it dissolves");
  assert.equal((await one(as(ANA, `select public.circle_join('${c.code}')`))).reason, "missing");
});

test("a workout circle counts the workouts its members save, and only the total", async () => {
  const { d, as, one, save } = await db();
  await save(ANA, "Ana"); await save(BEN, "Ben");
  const c = await one(as(ANA, "select public.circle_create('Gym crew', 'workouts', 4, 14)"));
  assert.equal(c.ok, true);
  await one(as(BEN, `select public.circle_join('${c.code}')`));
  await d.sql(`insert into public.activity (user_id, kind, detail, at) values ('${ANA}', 'workout', '{"sets":9}', now()), ('${ANA}', 'workout', '{"sets":6}', now()), ('${BEN}', 'workout', '{"sets":5}', now()), ('${BEN}', 'session', '{"cards":5}', now())`);
  const v = await one(as(BEN, `select public.circle_view('${c.id}')`));
  assert.deepEqual([v.total, v.mine, v.goal, v.dissolved_at], [3, 1, "workouts", null], "workouts only: a review session isn't one");
  assert.ok(v.members.every((m) => m.n === undefined && m.mine === undefined));
});

test("Proof of Day: posting needs a sharing mode, 16+ and the policy; connections only; 48 hours; Shield hides it and flags it", async () => {
  const { d, as, one, save } = await db();
  await save(ANA, "Ana", "selective", "open", `'{"learn":"connections"}', true, true`); await save(BEN, "Ben"); await save(CAT, "Cat", "private_profile", "open", "'{}', false, false");
  const art = `'{"title":"Cell transport","caption":"12 minutes on Cell transport."}'`;
  assert.equal((await one(as(CAT, `select public.proof_post('learn', ${art}, null)`))).reason, "mode", "a private profile posts nothing");
  assert.equal((await one(as(ANA, `select public.proof_post('fitness', ${art}, null)`))).reason, "private card");
  assert.equal((await one(as(ANA, `select public.proof_post('learn', ${art}, 'data:image/png;base64,xx')`))).reason, "photo");
  const post = await one(as(ANA, `select public.proof_post('learn', ${art}, 'data:image/jpeg;base64,abc')`));
  assert.equal(post.ok, true);
  assert.equal((await one(as(BEN, "select public.proof_feed()"))).length, 0, "not connected: nothing");
  const t = await one(as(ANA, "select public.connect_token()")); await as(BEN, `select public.connect_request('${t.token}')`);
  await as(ANA, `select public.connect_answer('${(await one(as(ANA, "select public.my_connections()")))[0].id}', true)`);
  const feed = await one(as(BEN, "select public.proof_feed()"));
  assert.equal(feed.length, 1); assert.equal(feed[0].name, "Ana"); assert.ok(!JSON.stringify(feed).includes(ANA));
  assert.equal((await one(as(BEN, `select public.shield('post', '${post.id}')`))).ok, true);
  assert.equal((await one(as(BEN, "select public.proof_feed()"))).length, 0, "hidden for good, in one tap");
  await d.sql(`insert into public.library_moderators (user_id) values ('${CAT}')`);
  const flags = await one(as(CAT, "select public.social_flags()"));
  assert.equal(flags.flags[0].kind, "post"); assert.equal(Number(flags.flags[0].n), 1);
  assert.equal((await one(as(BEN, "select public.social_flags()"))).ok, false, "moderators only");
  await d.sql("update public.proof_posts set created_at = now() - interval '49 hours'");
  assert.equal((await one(as(ANA, "select public.proof_feed()"))).length, 0, "posts fade after 48 hours");
});

test("Shield on a person: blocked both ways, connection gone, and they never find out", async () => {
  const { as, anon, one, save } = await db();
  await save(ANA, "Ana"); await save(BEN, "Ben");
  const t = await one(as(ANA, "select public.connect_token()")); await as(BEN, `select public.connect_request('${t.token}')`);
  const benId = (await one(as(ANA, "select public.my_connections()")))[0].id;
  await as(ANA, `select public.shield('person', '${benId}')`);
  assert.equal((await one(as(ANA, "select public.my_connections()"))).length, 0);
  const t2 = await one(as(ANA, "select public.connect_token()"));
  assert.equal((await one(anon(`select public.connect_preview('${t2.token}')`))).ok, true);
  assert.equal((await one(as(BEN, `select public.connect_request('${t2.token}')`))).reason, "expired", "the same answer as an old link");
});
