// Support desk and status page (supabase/migrations/20261231390000_support_status.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const T = "00000000-0000-4000-8000-000000000e01", AG = "00000000-0000-4000-8000-000000000e02", OTH = "00000000-0000-4000-8000-000000000e03", SA = "00000000-0000-4000-8000-000000000e04";
const one = async (p) => Object.values((await p)[0])[0];

test("tickets are private to their author, school admins and agents; the status page is public", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231390000_support_status.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${T}', 'teacher@school.org'), ('${AG}', 'agent@gradify.test'), ('${OTH}', 'other@x.org'), ('${SA}', 'head@school.org'); insert into public.support_agents (user_id) values ('${AG}')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const s = await one(as(SA, `select public.school_create('Oakfield School')`)); const inv = await one(as(SA, `select public.school_invite('${s.id}', 'teacher')`)); await as(T, `select public.school_join('${inv.code}')`);
  assert.equal((await one(as(T, `select public.support_open('bug', 'ab', 'x', null)`))).reason, "empty");
  assert.equal((await one(as(OTH, `select public.support_open('bug', 'Hello', 'x', '${s.id}')`))).reason, "not yours", "not a member of that school");
  const t = await one(as(T, `select public.support_open('billing', 'Invoice question', 'Where is our <b>invoice</b>?', '${s.id}')`)); assert.equal(t.ok, true);

  // who can read it
  assert.equal((await one(as(OTH, `select public.support_thread('${t.id}')`))).ok, false);
  assert.equal((await one(as(T, `select public.support_thread('${t.id}')`))).messages[0].body, "Where is our binvoice/b?", "angle brackets are stripped");
  assert.equal((await one(as(SA, `select public.support_thread('${t.id}')`))).ok, true, "school admins see school tickets");
  assert.equal((await one(as(SA, `select public.support_mine()`))).length, 1);
  assert.equal((await one(as(OTH, `select public.support_mine()`))).length, 0);

  // agents: queue, SLA only when set, reply, mark waiting
  assert.equal((await one(as(T, `select public.support_queue('')`))).ok, false);
  assert.deepEqual(await one(as(T, `select public.support_targets()`)), {});
  let q = await one(as(AG, `select public.support_queue('')`)); assert.equal(q.items.length, 1); assert.equal(q.items[0].overdue, false); assert.equal(q.items[0].who, "teacher@school.org"); assert.equal(q.items[0].school, "Oakfield School");
  assert.equal((await one(as(T, `select public.support_sla_set('normal', 24)`))).ok, false);
  assert.equal((await one(as(AG, `select public.support_sla_set('normal', 24)`))).ok, true); assert.equal((await one(as(T, `select public.support_targets()`))).normal, 24);
  await d.sql(`update public.support_tickets set created_at = now() - interval '30 hours'`);
  assert.equal((await one(as(AG, `select public.support_queue('open')`))).items[0].overdue, true);
  assert.equal((await one(as(AG, `select public.support_reply('${t.id}', 'It was emailed today.')`))).ok, true);
  q = await one(as(AG, `select public.support_queue('')`)); assert.equal(q.items[0].status, "waiting"); assert.equal(q.items[0].overdue, false); assert.equal(q.items[0].replied, true);
  const th = await one(as(T, `select public.support_thread('${t.id}')`)); assert.deepEqual(th.messages.map((m) => m.by), ["You", "Gradify support"]);
  await as(T, `select public.support_reply('${t.id}', 'Thanks!')`); assert.equal((await one(as(T, `select public.support_mine()`)))[0].status, "open");
  assert.equal((await one(as(OTH, `select public.support_solve('${t.id}')`))).ok, false);
  assert.equal((await one(as(T, `select public.support_solve('${t.id}')`))).ok, true);

  // status page: public to read, agents write
  assert.equal((await one(anon(`select public.status_public()`))).active, 0);
  assert.equal((await one(as(T, `select public.status_post('Slow marking', 'minor', 'We are looking into it')`))).ok, false);
  const inc = await one(as(AG, `select public.status_post('Slow marking', 'minor', 'We are looking into it')`));
  let st = await one(anon(`select public.status_public()`)); assert.equal(st.active, 1); assert.equal(st.incidents[0].updates.length, 1);
  await as(AG, `select public.status_update('${inc.id}', 'monitoring', 'A fix is out')`); await as(AG, `select public.status_update('${inc.id}', 'resolved', 'All clear')`);
  st = await one(anon(`select public.status_public()`)); assert.equal(st.active, 0); assert.equal(st.incidents[0].state, "resolved"); assert.deepEqual(st.incidents[0].updates.map((u) => u.state), ["resolved", "monitoring", "investigating"]);
  await assert.rejects(anon(`select public.support_mine()`), /permission denied/);
  await d.close?.();
});
