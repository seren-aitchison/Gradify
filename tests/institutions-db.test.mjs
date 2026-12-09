// Institutions (supabase/migrations/20261221120000_institutions.sql; roadmap §12, P38 and P39) against real PostgreSQL,
// with two learner accounts and one admin: membership needs the learner's yes, each card is accepted on its own, the
// admin sees only name, card, status, timestamp (and the artifact the learner chose to submit), never any other card
// or study data; a learner never sees other members; leaving keeps the learner's record and ends the institution's access.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const ADM = "00000000-0000-4000-8000-0000000000d1", ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", KID = "00000000-0000-4000-8000-0000000000c3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ADM}', 'admin@x'), ('${ANA}', 'ana@x'), ('${BEN}', 'ben@x'), ('${KID}', 'kid@x')`);
  await d.sql(`insert into public.profiles (id, display_name, site) values ('${ADM}', 'Admin', 'Gradify'), ('${ANA}', 'Ana Private', 'MedGradify'), ('${BEN}', 'Ben', 'Gradify'), ('${KID}', 'Kid', 'JuniorGradify')
    on conflict (id) do update set site = excluded.site, display_name = excluded.display_name`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const one = async (p) => Object.values((await p)[0])[0];
  const lit = (s) => `'${String(s).replace(/'/g, "''")}'`;
  // an institution with Ana and Ben as members (each said yes with a one-time code)
  async function setUp() {
    const inst = await one(as(ADM, "select public.institution_create('Riverside College', 'college')"));
    const join = async (uid, name) => { const c = await one(as(ADM, `select public.institution_invite('${inst.id}')`)); return one(as(uid, `select public.institution_join('${c.code}', ${lit(name)}, true)`)); };
    await join(ANA, "Ana B"); await join(BEN, "Ben C");
    const t = await one(as(ADM, `select public.template_create('${inst.id}', 'Fire safety', 'Finish the 20-minute module and upload the certificate', '2027-01-31', 'compliance', 12)`));
    return { inst, join, t };
  }
  return { d, as, anon, one, lit, setUp };
}

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261221120000_institutions.sql", import.meta.url), "utf8")), []);
});

test("no table can be read or written directly, by anyone signed in or not", async () => {
  const { as, anon } = await db();
  for (const t of ["institutions", "institution_admins", "institution_invites", "institution_members", "card_templates", "work_cards"]) {
    await assert.rejects(as(ANA, `select * from public.${t}`)); await assert.rejects(anon(`select * from public.${t}`));
  }
  await assert.rejects(anon("select public.institution_create('X College', 'college')"));
  await assert.rejects(anon("select public.my_work_cards()"));
});

test("membership needs the learner's yes, a one-time code, and never a JuniorGradify account", async () => {
  const { as, one } = await db();
  const inst = await one(as(ADM, "select public.institution_create('Riverside College', 'college')"));
  const c = await one(as(ADM, `select public.institution_invite('${inst.id}')`));
  assert.match(c.code, /^[0-9A-F]{10}$/);
  const p = await one(as(ANA, `select public.institution_preview('${c.code.toLowerCase()}')`));
  assert.deepEqual(Object.keys(p).sort(), ["kind", "member", "name", "ok"]); assert.equal(p.name, "Riverside College");
  assert.equal((await one(as(ANA, `select public.institution_join('${c.code}', 'Ana B', false)`))).reason, "consent", "no yes, no membership");
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).members.length, 0);
  assert.equal((await one(as(KID, `select public.institution_join('${c.code}', 'Kid', true)`))).reason, "junior");
  assert.equal((await one(as(ANA, `select public.institution_join('${c.code}', 'Ana B', true)`))).ok, true);
  assert.equal((await one(as(BEN, `select public.institution_join('${c.code}', 'Ben C', true)`))).reason, "expired", "the code is spent on first use");
  assert.equal((await one(as(BEN, `select public.institution_invite('${inst.id}')`))).reason, "forbidden", "only an admin makes codes");
});

test("assign, accept (Work card), complete: the admin sees only name, card, status, timestamp and the chosen artifact", async () => {
  const { d, as, one, setUp } = await db();
  const { inst, t } = await setUp();
  // the learner's other life in Gradify: study data, evidence, a qualification and a card from another institution
  await d.sql(`insert into public.documents (user_id, title, text) values ('${ANA}', 'My secret notes', 'private text')`);
  await d.sql(`insert into public.activity (user_id, kind, detail, at) values ('${ANA}', 'session', '{"cards":5}', now())`);
  await d.sql(`insert into public.learning_events (user_id, event, card, grade) values ('${ANA}', 'pack_completed', 'learn', 'self')`);
  const other = await one(as(BEN, "select public.institution_create('Ben Plumbing Ltd', 'employer')"));
  const oc = await one(as(BEN, `select public.institution_invite('${other.id}')`)); await as(ANA, `select public.institution_join('${oc.code}', 'Ana', true)`);
  const ot = await one(as(BEN, `select public.template_create('${other.id}', 'Gas safety', 'Pass the test', null, 'task', null)`));
  await as(BEN, `select public.card_assign('${ot.id}', null)`);

  assert.deepEqual(await one(as(ADM, `select public.card_assign('${t.id}', null)`)), { ok: true, assigned: 2 }, "assigned to the group");
  assert.equal((await one(as(ADM, `select public.card_assign('${t.id}', null)`))).assigned, 0, "never twice while open");
  const mine = await one(as(ANA, "select public.my_work_cards()"));
  assert.equal(mine.length, 2, "Ana sees her own cards from both institutions");
  const fire = mine.find((w) => w.title === "Fire safety");
  assert.equal(fire.status, "offered"); assert.equal(fire.institution, "Riverside College");
  assert.equal((await one(as(ANA, `select public.work_card_complete('${fire.id}', '{"note":"done"}', true)`))).reason, "not accepted", "accept first");
  assert.equal((await one(as(BEN, `select public.work_card_answer('${fire.id}', true)`))).reason, "missing", "nobody accepts for someone else");
  assert.equal((await one(as(ANA, `select public.work_card_answer('${fire.id}', true)`))).ok, true);
  const done = await one(as(ANA, `select public.work_card_complete('${fire.id}', '{"title":"Certificate","note":"Completed the module"}', true)`));
  assert.ok(done.expires_on, "compliance: valid for 12 months");

  const dash = await one(as(ADM, `select public.institution_dashboard('${inst.id}')`));
  assert.deepEqual(dash.members.map((m) => Object.keys(m).sort()), [["id", "joined_at", "name"], ["id", "joined_at", "name"]]);
  assert.equal(dash.cards.length, 2, "only this institution's cards");
  for (const c of dash.cards) assert.deepEqual(Object.keys(c).sort(), ["artifact", "at", "card", "id", "member", "name", "status", "valid_until"]);
  const ana = dash.cards.find((c) => c.name === "Ana B");
  assert.equal(ana.status, "done"); assert.deepEqual(ana.artifact, { title: "Certificate", note: "Completed the module" });
  assert.equal(dash.cards.find((c) => c.name === "Ben C").artifact, null);
  const json = JSON.stringify(dash);
  for (const leak of [ANA, BEN, "ana@x", "Ana Private", "MedGradify", "My secret notes", "private text", "Gas safety", "Ben Plumbing", "pack_completed"]) assert.ok(!json.includes(leak), `the dashboard leaks ${leak}`);
  // the admin can't read any of Ana's study data, evidence or profile directly
  for (const q of ["documents", "activity", "learning_events", "profiles"]) {
    const where = `where ${q === "profiles" ? "id" : "user_id"} = '${ANA}'`;
    assert.ok((await d.sql(`select count(*)::int as n from public.${q} ${where}`))[0].n > 0, `Ana has ${q} rows`);
    const rows = await as(ADM, `select count(*)::int as n from public.${q} ${where}`).catch(() => [{ n: 0 }]);   // denied counts as unread
    assert.equal(rows[0].n, 0, `admin reads ${q}`);
  }
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${other.id}')`))).reason, "forbidden", "not another institution's dashboard");
  // the learner withdraws the artifact: the status stays, the artifact goes
  await as(ANA, `select public.work_card_share('${fire.id}', false)`);
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).cards.find((c) => c.name === "Ana B").artifact, null);
  // a lapsed compliance card shows as expired, with no more detail
  await d.sql(`update public.work_cards set expires_on = current_date - 1 where id = '${fire.id}'`);
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).cards.find((c) => c.name === "Ana B").status, "expired");
});

test("a learner never sees other members, and can't use admin functions", async () => {
  const { as, one, setUp } = await db();
  const { inst, t } = await setUp();
  const mine = await one(as(ANA, "select public.my_institutions()"));
  assert.equal(mine.length, 1); assert.deepEqual(Object.keys(mine[0]).sort(), ["id", "joined_at", "kind", "left_at", "name", "shown_as"]);
  assert.ok(!JSON.stringify(mine).includes("Ben"));
  assert.equal((await one(as(ANA, `select public.institution_dashboard('${inst.id}')`))).reason, "forbidden");
  assert.equal((await one(as(ANA, `select public.card_assign('${t.id}', null)`))).reason, "forbidden");
  assert.equal((await one(as(ANA, `select public.template_create('${inst.id}', 'X thing', 'Y thing', null, 'task', null)`))).reason, "forbidden");
  await as(ADM, `select public.card_assign('${t.id}', null)`);
  const cards = await one(as(ANA, "select public.my_work_cards()"));
  assert.equal(cards.length, 1, "only her own card"); assert.ok(!JSON.stringify(cards).includes("Ben"));
});

test("leaving keeps the learner's record and ends the institution's access", async () => {
  const { as, one, setUp } = await db();
  const { inst, t } = await setUp();
  const t2 = await one(as(ADM, `select public.template_create('${inst.id}', 'Induction', 'Read the handbook', null, 'task', null)`));
  await as(ADM, `select public.card_assign('${t.id}', null)`); await as(ADM, `select public.card_assign('${t2.id}', null)`);
  const cards = await one(as(ANA, "select public.my_work_cards()"));
  const fire = cards.find((w) => w.title === "Fire safety");
  await as(ANA, `select public.work_card_answer('${fire.id}', true)`);
  await as(ANA, `select public.work_card_complete('${fire.id}', '{"note":"Completed"}', true)`);
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).cards.filter((c) => c.name === "Ana B").length, 2);

  assert.equal((await one(as(ANA, `select public.institution_leave('${inst.id}')`))).ok, true);
  const after = await one(as(ANA, "select public.my_work_cards()"));
  assert.equal(after.length, 1, "the completed card stays; the never-accepted offer goes");
  assert.equal(after[0].title, "Fire safety"); assert.equal(after[0].status, "done"); assert.deepEqual(after[0].artifact, { note: "Completed" });
  assert.equal(after[0].visible_to_institution, false); assert.equal(after[0].shared, false);
  const dash = await one(as(ADM, `select public.institution_dashboard('${inst.id}')`));
  assert.deepEqual(dash.members.map((m) => m.name), ["Ben C"]); assert.ok(dash.cards.every((c) => c.name !== "Ana B"), "no access after leaving");
  assert.ok(!JSON.stringify(dash).includes("Completed"));
  assert.equal((await one(as(ANA, `select public.work_card_share('${fire.id}', true)`))).ok, true);
  assert.equal((await one(as(ANA, "select public.my_work_cards()")))[0].shared, false, "can't be re-shared to an institution she left");
  assert.equal((await one(as(ADM, `select public.card_assign('${t.id}', null)`))).assigned, 0, "a former member gets nothing new");
  assert.equal((await one(as(ANA, "select public.my_institutions()")))[0].left_at !== null, true);
  // an admin can end a membership too, with the same result for the learner
  const bens = await one(as(BEN, "select public.my_work_cards()"));
  await as(BEN, `select public.work_card_answer('${bens.find((w) => w.title === "Induction").id}', true)`);
  const benId = (await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).members[0].id;
  assert.equal((await one(as(ADM, `select public.institution_remove('${benId}')`))).ok, true);
  assert.deepEqual((await one(as(BEN, "select public.my_work_cards()"))).map((w) => w.title), ["Induction"]);
  assert.equal((await one(as(ADM, `select public.institution_dashboard('${inst.id}')`))).cards.length, 0);
});
