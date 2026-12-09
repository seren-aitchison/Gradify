// Gradify Admin (supabase/migrations/20261218120000_institutions.sql) against real PostgreSQL: off until switched on, an
// institution sees only name, card, status and time for people whose grant is live, can't reach anything else of theirs,
// and a person's completion record is theirs after they leave.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const ADMIN = "00000000-0000-4000-8000-0000000000a1", ANA = "00000000-0000-4000-8000-0000000000b2", BEN = "00000000-0000-4000-8000-0000000000c3", OTHER = "00000000-0000-4000-8000-0000000000d4";
async function db({ on = true } = {}) {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ADMIN}', 'admin@x'), ('${ANA}', 'ana@x'), ('${BEN}', 'ben@x'), ('${OTHER}', 'o@x')`);
  if (on) await d.sql("update public.institution_settings set enabled = true");
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];
const RULE = JSON.stringify({ kind: "annual", lead_days: 30 });

// an institution with one admin, a template and a group (made by the owner with the service role, as the migration says)
async function setup(t) {
  const [{ id: inst }] = await t.d.sql(`insert into public.institutions (name) values ('Example Institution') returning id`);
  const [{ id: other }] = await t.d.sql(`insert into public.institutions (name) values ('Another Institution') returning id`);
  await t.d.sql(`insert into public.institution_admins (institution_id, user_id) values ('${inst}', '${ADMIN}')`);
  const g = await one(t.as(ADMIN, `select public.admin_create_group('${inst}', 'Site staff', 'site')`));
  const tp = await one(t.as(ADMIN, `select public.admin_create_template('${inst}', 'Fire safety refresher', '${RULE}', 'all site staff')`));
  return { inst, other, group: g.id, code: g.join_code, template: tp.id };
}

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261218120000_institutions.sql", import.meta.url), "utf8")), []);
});

test("off until the owner switches it on: nothing works, and no institution exists", async () => {
  const t = await db({ on: false });
  assert.equal(await one(t.anon("select public.institutions_on()")), false);
  assert.equal((await t.d.sql("select count(*)::int as n from public.institutions"))[0].n, 0);
  assert.equal((await one(t.as(ADMIN, `select public.join_group('x', 'Ana')`))).reason, "off");
  assert.equal((await one(t.as(ADMIN, `select public.admin_create_group('${ADMIN}', 'g', 'site')`))).reason, "off");
  assert.deepEqual(await one(t.as(ADMIN, "select public.my_work()")), []);
  await assert.rejects(t.as(ADMIN, "select * from public.institution_settings"));
});

test("the whole flow: template, group, invitation, accept, complete, and the admin sees four fields", async () => {
  const t = await db(), s = await setup(t);
  const j = await one(t.as(ANA, `select public.join_group('${s.code}', 'Ana P')`));
  assert.equal(j.ok, true); assert.equal(j.institution, "Example Institution");
  const a = await one(t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', '2027-03-14')`));
  assert.deepEqual([a.ok, a.invited], [true, 1]);
  // someone who joins later gets the invitation too
  assert.equal((await one(t.as(BEN, `select public.join_group('${s.code}', 'Ben')`))).invited, 1);
  const mine = await one(t.as(ANA, "select public.my_work()"));
  assert.equal(mine.length, 1); assert.deepEqual([mine[0].institution, mine[0].card, mine[0].due, mine[0].status, mine[0].sees], ["Example Institution", "Fire safety refresher", "2027-03-14", "invited", []]);
  // before accepting, the institution sees an invitation and nothing of the person but the name they gave
  let rows = (await one(t.as(ADMIN, `select public.admin_completions('${s.inst}')`))).rows;
  assert.deepEqual(rows.map((r) => r.status), ["invited", "invited"]);
  assert.equal((await one(t.as(ANA, `select public.complete_assignment('${mine[0].id}')`))).ok, false, "can't complete what isn't accepted");
  assert.equal((await one(t.as(ANA, `select public.accept_assignment('${mine[0].id}')`))).ok, true);
  assert.equal((await one(t.as(ANA, `select public.accept_assignment('${mine[0].id}')`))).ok, false, "only once");
  const accepted = (await one(t.as(ANA, "select public.my_work()")))[0];
  assert.deepEqual(accepted.sees, ["name", "card", "status", "at"]);
  assert.equal((await one(t.as(ANA, `select public.complete_assignment('${mine[0].id}')`))).ok, true);
  rows = (await one(t.as(ADMIN, `select public.admin_completions('${s.inst}')`))).rows;
  const ana = rows.find((r) => r.name === "Ana P");
  assert.deepEqual(Object.keys(ana).sort(), ["at", "card", "due", "name", "status"], "four fields and the institution's own due date");
  assert.deepEqual([ana.status, ana.card], ["completed", "Fire safety refresher"]); assert.ok(ana.at);
  assert.equal(rows.find((r) => r.name === "Ben").status, "invited");
  assert.ok(!JSON.stringify(rows).includes(ANA) && !JSON.stringify(rows).includes("ana@x"), "no user id, no email");
  // Ben declines
  const ben = (await one(t.as(BEN, "select public.my_work()")))[0];
  assert.equal(await one(t.as(BEN, `select public.decline_assignment('${ben.id}')`)), true);
  assert.equal((await one(t.as(ADMIN, `select public.admin_completions('${s.inst}')`))).rows.find((r) => r.name === "Ben").status, "declined");
});

test("isolation: an admin reaches no person's data, another institution's admin sees nothing, strangers see nothing", async () => {
  const t = await db(), s = await setup(t);
  await t.as(ANA, `select public.join_group('${s.code}', 'Ana P')`);
  await t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', '2027-03-14')`);
  await t.d.sql(`insert into public.learning_events (user_id, event, site, card, grade) values ('${ANA}', 'habit_done', 'UnderGradify', 'habits', 'self')`);
  for (const table of ["institution_members", "card_assignments", "institution_grants", "completion_records", "learning_events", "plan_blocks"])
    assert.equal((await t.as(ADMIN, `select count(*)::int as n from public.${table}`))[0].n, 0, `the admin reads no ${table}`);
  await assert.rejects(t.as(ADMIN, `insert into public.card_templates (institution_id, name, rule) values ('${s.inst}', 'x', '${RULE}')`), "writes go through the functions");
  await assert.rejects(t.as(ADMIN, `update public.institution_grants set revoked_at = now()`));
  await assert.rejects(t.anon("select * from public.card_templates"));
  // admins can read their own setup, a stranger can't
  assert.equal((await t.as(ADMIN, "select count(*)::int as n from public.card_templates"))[0].n, 1);
  assert.equal((await t.as(OTHER, "select count(*)::int as n from public.card_templates"))[0].n, 0);
  assert.equal((await one(t.as(OTHER, `select public.admin_completions('${s.inst}')`))).reason, "not_admin");
  assert.equal((await one(t.as(OTHER, `select public.admin_create_group('${s.inst}', 'x', 'role')`))).reason, "not_admin");
  assert.equal((await one(t.as(OTHER, `select public.admin_assign('${s.template}', '${s.group}', '2027-01-01')`))).reason, "not_admin");
  assert.equal((await one(t.as(ADMIN, `select public.admin_completions('${s.other}')`))).reason, "not_admin", "not another institution's");
  // a template can't be handed to another institution's group
  const g2 = await t.d.sql(`insert into public.institution_groups (institution_id, name, kind) values ('${s.other}', 'Theirs', 'role') returning id`);
  assert.equal((await one(t.as(ADMIN, `select public.admin_assign('${s.template}', '${g2[0].id}', '2027-01-01')`))).reason, "missing");
  // a person only ever reads their own assignments
  assert.equal((await t.as(BEN, "select count(*)::int as n from public.card_assignments"))[0].n, 0);
  assert.equal((await t.as(ANA, "select count(*)::int as n from public.card_assignments"))[0].n, 1);
});

test("bad input is refused: a rule that isn't one, a group kind that isn't one, a join code that doesn't exist", async () => {
  const t = await db(), s = await setup(t);
  assert.equal((await one(t.as(ADMIN, `select public.admin_create_template('${s.inst}', 'x y', '{"kind":"never"}', null)`))).reason, "rule");
  assert.equal((await one(t.as(ADMIN, `select public.admin_create_template('${s.inst}', 'x', '${RULE}', null)`))).reason, "invalid", "name too short");
  assert.equal((await one(t.as(ADMIN, `select public.admin_create_group('${s.inst}', 'Gym', 'club')`))).reason, "invalid");
  assert.equal((await one(t.as(ANA, `select public.join_group('nope', 'Ana')`))).reason, "missing");
  assert.equal((await one(t.as(ANA, `select public.join_group('${s.code}', '   ')`))).reason, "name");
  assert.equal((await one(t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', null)`))).reason, "due");
});

test("the person controls what's seen: switching a grant off hides their row, and it stays hidden", async () => {
  const t = await db(), s = await setup(t);
  await t.as(ANA, `select public.join_group('${s.code}', 'Ana P')`);
  await t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', '2027-03-14')`);
  const w = (await one(t.as(ANA, "select public.my_work()")))[0];
  await t.as(ANA, `select public.accept_assignment('${w.id}')`);
  const g = (await one(t.as(ANA, "select public.my_work()")))[0].grant_id;
  assert.equal(await one(t.as(BEN, `select public.revoke_institution_grant('${g}')`)), false, "only the owner");
  assert.equal(await one(t.as(ANA, `select public.revoke_institution_grant('${g}')`)), true);
  await t.as(ANA, `select public.complete_assignment('${w.id}')`);   // they can still do it, privately
  const row = (await one(t.as(ADMIN, `select public.admin_completions('${s.inst}')`))).rows[0];
  assert.deepEqual([row.status, row.at], ["withdrawn", null]);
  assert.deepEqual((await one(t.as(ANA, "select public.my_work()")))[0].sees, []);
  assert.equal((await t.as(ANA, "select count(*)::int as n from public.completion_records"))[0].n, 1);
});

test("portable: the record stays in the person's wallet after they leave, and the institution's view goes quiet", async () => {
  const t = await db(), s = await setup(t);
  await t.as(ANA, `select public.join_group('${s.code}', 'Ana P')`);
  await t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', '2027-03-14')`);
  const w = (await one(t.as(ANA, "select public.my_work()")))[0];
  await t.as(ANA, `select public.accept_assignment('${w.id}')`);
  await t.as(ANA, `select public.complete_assignment('${w.id}')`);
  assert.equal(await one(t.as(ANA, `select public.leave_institution('${s.inst}')`)), true);
  const rec = await t.as(ANA, "select institution_name, template_name, due_date::text, completed_at, artifact from public.completion_records");
  assert.equal(rec.length, 1); assert.deepEqual([rec[0].institution_name, rec[0].template_name, rec[0].due_date], ["Example Institution", "Fire safety refresher", "2027-03-14"]);
  assert.equal(rec[0].artifact.kind, "completion_record");
  const row = (await one(t.as(ADMIN, `select public.admin_completions('${s.inst}')`))).rows[0];
  assert.deepEqual([row.status, row.at], ["withdrawn", null]);
  // new assignments don't reach someone who left
  await t.as(ADMIN, `select public.admin_assign('${s.template}', '${s.group}', '2028-03-14')`);
  assert.deepEqual((await one(t.as(ANA, "select public.my_work()"))).map((x) => x.due), ["2027-03-14"], "only the completed one: nothing new reaches them");
  // and the record is theirs: only they can read or delete it
  assert.equal((await t.as(ADMIN, "select count(*)::int as n from public.completion_records"))[0].n, 0);
  await assert.rejects(t.as(ANA, `update public.completion_records set template_name = 'x'`));
  await t.as(ANA, "delete from public.completion_records");
  assert.equal((await t.as(ANA, "select count(*)::int as n from public.completion_records"))[0].n, 0);
});

test("a plan block can carry where an institutional deadline came from, and only that shape", async () => {
  const t = await db();
  const src = "institution:11111111-2222-4333-8444-555555555555";
  await t.d.sql(`insert into public.plan_blocks (user_id, day, start_min, end_min, title, cal, source) values ('${ANA}', '2027-03-14', 540, 570, 'Fire safety refresher', 'deadline', '${src}')`);
  await assert.rejects(t.d.sql(`insert into public.plan_blocks (user_id, day, start_min, end_min, title, source) values ('${ANA}', '2027-03-14', 540, 570, 'x', 'whatever')`));
});
