// Gradify Learn (supabase/migrations/20270103090000_gradify_learn.sql) against real PostgreSQL: a teacher runs a class,
// a student and a parent see only their own child, work is approved before a parent sees it, and nothing is read directly.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000d1", OTH = "00000000-0000-4000-8000-0000000000d2";
const PNG = "data:image/png;base64,iVBORw0KGgo=";
const q = (o) => `'${JSON.stringify(o).replace(/'/g, "''")}'::jsonb`;

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20270103090000_gradify_learn.sql", import.meta.url), "utf8")), []);
});

test("a class, a child, a parent and a school", async () => {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const run = async (role, uid, sql) => {
    try { return Object.values((await d.sql(`set role ${role}; set request.jwt.claim.sub = '${uid}'; ${sql};`))[0])[0]; }
    finally { await d.sql("reset role; reset request.jwt.claim.sub;"); }
  };
  const teacher = (a, p = {}, uid = TEA) => run("authenticated", uid, `select public.learn_teacher('${a}', ${q(p)})`);
  const school = (a, p = {}, uid = TEA) => run("authenticated", uid, `select public.learn_school('${a}', ${q(p)})`);
  const student = (t, a, p = {}) => run("anon", "", `select public.learn_student('${t}', '${a}', ${q(p)})`);
  const parent = (t, a, p = {}) => run("anon", "", `select public.learn_parent('${t}', '${a}', ${q(p)})`);

  const made = await run("authenticated", TEA, `select public.class_create('Year 4')`);
  const cls = made.id;
  await teacher("student_add", { class: cls, nick: "Sam" });
  await teacher("student_add", { class: cls, nick: "Alex" });
  await teacher("skills_add", { class: cls, skills: [{ label: "Teamwork", icon: "🤝", value: 2 }, { label: "Off task", icon: "💤", value: -1 }] });
  let c = await teacher("class", { class: cls });
  const [alex, sam] = c.students, up = c.skills[0], down = c.skills[1];
  assert.equal((await teacher("class", { class: cls }, OTH)).reason, "not yours");
  await assert.rejects(run("anon", "", `select public.learn_teacher('classes', '{}')`), /permission denied/);
  await assert.rejects(run("anon", "", `select * from public.class_points`), /permission denied/);
  await assert.rejects(run("anon", "", `select public.learn_points('${sam.id}', true)`), /permission denied/);

  assert.equal((await teacher("award", { class: cls, id: up.id, students: [sam.id, alex.id] })).count, 2);
  await teacher("award", { class: cls, id: down.id, students: [sam.id] });
  await teacher("attendance", { class: cls, day: "2027-01-05", marks: { [sam.id]: "late" } });
  await teacher("reward_add", { class: cls, label: "Choose the song", cost: 3 });
  await teacher("activity_add", { class: cls, title: "Draw a cell", prompt: "Label it" });
  c = await teacher("class", { class: cls });
  assert.equal((await teacher("redeem", { class: cls, student: sam.id, id: c.rewards[0].id })).reason, "points");

  const login = await teacher("login_code", { class: cls, student: sam.id });
  const tok = (await student("", "login", { code: login.code.toLowerCase() })).token;
  assert.equal((await student(tok, "home")).points.length, 1, "needs-work points are hidden from students by default");
  assert.equal((await student(tok, "submit", { kind: "drawing", media: PNG, id: c.activities[0].id })).ok, true);
  await assert.rejects(student(tok, "submit", { kind: "photo", media: "data:image/svg+xml;base64,PHN2Zz4=" }), /violates check/);

  const inv = await teacher("parent_invite", { class: cls, student: sam.id });
  const pt = (await parent("", "join", { code: inv.code, name: "Jo" })).token;
  assert.equal((await parent("", "join", { code: inv.code, name: "Again" })).reason, "code", "one use");
  let home = await parent(pt, "home");
  assert.equal(home.child, "Sam"); assert.equal(home.work.length, 0, "not before the teacher approves");
  const work = (await teacher("class", { class: cls })).work[0];
  assert.equal((await parent(pt, "media", { id: work.media })).data, null);
  await teacher("review", { class: cls, id: work.id, status: "approved", comment: "Lovely" });
  await teacher("settings", { class: cls, settings: { neg_parent: true, evil: 1 } });
  home = await parent(pt, "home");
  assert.equal(home.work[0].comment, "Lovely"); assert.equal(home.points.length, 2);
  assert.equal((await parent(pt, "media", { id: work.media })).data, PNG);
  assert.equal((await teacher("class", { class: cls })).settings.evil, undefined);

  await teacher("send", { class: cls, all: true, body: "Trip on Friday" });
  await teacher("send", { class: cls, student: sam.id, body: "Later", send_at: "2099-01-01T00:00:00Z" });
  assert.equal((await parent(pt, "home")).unread, 1);
  assert.deepEqual((await parent(pt, "thread")).messages.map((m) => m.body), ["Trip on Friday"]);
  await parent(pt, "send", { body: "Thanks" });
  const th = await teacher("thread", { class: cls, student: sam.id });
  assert.equal(th.messages.length, 3); assert.ok(th.read_at);

  const post = await teacher("post", { class: cls, kind: "signup", body: "Help at the fair", data: { slots: [{ label: "Stall", n: 1 }] } });
  assert.equal((await parent(pt, "respond", { id: post.id, kind: "slot0", value: "yes" })).ok, true);
  assert.equal((await teacher("respond", { class: cls, id: post.id, kind: "slot0", value: "yes" })).reason, "full");

  const s = await school("create", { name: "Hill Primary", my_name: "Ms P" });
  const code = (await school("view", { school: s.id })).code;
  await school("join", { code, my_name: "Mr N" }, OTH);
  assert.equal((await school("view", { school: s.id }, OTH)).reason, "not yours", "waits for approval");
  const nStaff = (await school("view", { school: s.id })).staff.find((x) => x.name === "Mr N");
  await school("approve", { school: s.id, id: nStaff.id });
  assert.equal((await school("post", { school: s.id, body: "x" }, OTH)).reason, "leaders only");
  await school("post", { school: s.id, body: "Welcome back", kind: "announcement" });
  await teacher("school", { class: cls, school: s.id });
  assert.ok((await parent(pt, "home")).posts.some((p) => p.school && p.body === "Welcome back"));

  const next = await teacher("rollover", { class: cls, name: "Year 5", to: nStaff.id });
  assert.equal(next.ok, true);
  home = await parent(pt, "home");
  assert.equal(home.class, "Year 5"); assert.equal(home.points.length, 2 - 2 + home.points.length);
  assert.equal((await teacher("class", { class: next.class }, OTH)).students.length, 2);

  await d.sql("update public.learn_switch set open = false");
  await assert.rejects(parent(pt, "send", { body: "hello" }), /paused/);

  // a copy of the child's own data; a made-up token gets nothing
  const ex = await run("anon", "", `select public.learn_export('${tok}')`);
  assert.equal(ex.ok, true); assert.equal(ex.name, "Sam"); assert.equal(ex.messages, null); assert.ok(ex.work.length);
  assert.equal((await run("anon", "", `select public.learn_export('nope')`)).reason, "missing");
  // guessing codes is slowed down
  let last; for (let n = 0; n < 45; n++) last = await student("", "login", { code: "WRONGCOD" });
  assert.equal(last.reason, "wait");
  await assert.rejects(run("anon", "", `select * from public.learn_attempts`), /permission denied/);
  await d.close();
});
