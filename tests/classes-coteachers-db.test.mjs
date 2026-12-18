// Co-teachers (supabase/migrations/20261231340000_co_teachers.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const OWN = "00000000-0000-4000-8000-0000000000e1", CO = "00000000-0000-4000-8000-0000000000e2", TA = "00000000-0000-4000-8000-0000000000e3", OUT = "00000000-0000-4000-8000-0000000000e4";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("co-teachers set work like the owner but cannot manage staff; the class can be handed over", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231340000_co_teachers.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${OWN}', 'o@x.com'), ('${CO}', 'co@x.com'), ('${TA}', 'ta@x.com'), ('${OUT}', 'out@x.com')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const c = await one(as(OWN, `select public.class_create('Y10')`));
  const ada = await one(anon(`select public.class_join('${c.code}', 'Ada')`));
  // invites carry a role; only the owner can make them
  assert.equal((await one(as(CO, `select public.class_invite_staff('${c.id}', 'co-teacher')`))).ok, false);
  const i1 = await one(as(OWN, `select public.class_invite_staff('${c.id}', 'co-teacher')`)), i2 = await one(as(OWN, `select public.class_invite_staff('${c.id}', 'assistant')`));
  assert.equal((await one(as(CO, `select public.class_join_staff('${i1.code}')`))).role, "co-teacher");
  assert.equal((await one(as(TA, `select public.class_join_staff('${i2.code}')`))).role, "assistant");
  const mine = await one(as(CO, `select public.my_classes()`)); assert.equal(mine[0].role, "co-teacher");
  assert.equal((await one(as(TA, `select public.class_dashboard('${c.id}')`))).role, "assistant");

  // a co-teacher sets, edits and removes work, adds students, marks; an assistant cannot
  const t = await one(as(CO, `select public.class_assign('${c.id}', 'By co', '${deck}'::jsonb, null)`)); assert.equal(t.ok, true);
  assert.equal((await one(as(TA, `select public.class_assign('${c.id}', 'By TA', '${deck}'::jsonb, null)`))).ok, false);
  assert.equal((await one(as(OUT, `select public.class_assign('${c.id}', 'By out', '${deck}'::jsonb, null)`))).ok, false);
  assert.equal((await one(as(CO, `select public.class_update('${c.id}', 'Y10 set 1', 'Hello', false)`))).ok, true);
  assert.equal((await one(as(CO, `select public.class_assign_written('${c.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 3, null)`))).ok, true);
  assert.equal((await one(as(CO, `select public.class_roster_add('${c.id}', array['Bo'], null)`))).ok ?? true, true);
  const dash = await one(as(CO, `select public.class_dashboard('${c.id}')`)); assert.equal(dash.role, "co-teacher"); assert.equal(dash.tasks.length, 2);
  assert.equal(await one(as(TA, `select public.class_remove_task('${t.id}')`)), false);
  assert.equal(await one(as(CO, `select public.class_remove_task('${t.id}')`)), true);
  assert.equal((await one(as(CO, `select public.class_template_save('${(await one(as(CO, `select public.class_assign('${c.id}', 'Again', '${deck}'::jsonb, null)`))).id}')`))).ok, true, "saved to the co-teacher's own templates");

  // owner-only things stay owner-only
  assert.equal((await one(as(CO, `select public.class_audit_list('${c.id}')`))).ok ?? false, false);
  assert.equal((await one(as(CO, `select public.class_staff_role('${c.id}', '${TA}', 'co-teacher')`))).ok, false);
  assert.equal(await one(as(CO, `select public.class_archive('${c.id}')`)), false);
  assert.equal((await one(as(CO, `select public.class_transfer('${c.id}', '${CO}')`))).ok, false);
  assert.equal((await one(as(CO, `select public.class_staff_list('${c.id}')`))).length, 2, "co-teachers can see who is on the class");
  assert.equal((await one(as(TA, `select public.class_staff_list('${c.id}')`))).length, 0);

  // the owner can promote an assistant, but only a co-teacher can receive the class
  assert.equal((await one(as(OWN, `select public.class_transfer('${c.id}', '${TA}')`))).reason, "cotutor");
  assert.equal((await one(as(OWN, `select public.class_staff_role('${c.id}', '${TA}', 'co-teacher')`))).ok, true);
  assert.equal((await one(as(OWN, `select public.class_transfer('${c.id}', '${CO}')`))).ok, true);
  assert.equal((await one(as(CO, `select public.class_dashboard('${c.id}')`))).role, "owner");
  const old = await one(as(OWN, `select public.class_dashboard('${c.id}')`)); assert.equal(old.role, "co-teacher");
  assert.equal((await one(as(OWN, `select public.class_invite_staff('${c.id}', 'assistant')`))).ok, false, "the old owner no longer manages staff");
  assert.equal((await one(as(CO, `select public.class_staff_list('${c.id}')`))).map((x) => x.role).sort().join(), "co-teacher,co-teacher");
  // anyone can leave; the old owner is still a co-teacher until they do
  assert.equal((await one(as(OWN, `select public.class_staff_remove('${c.id}', '${OWN}')`))).ok, true);
  assert.equal((await one(as(OWN, `select public.class_dashboard('${c.id}')`))).ok, false);
  await d.close?.();
});
