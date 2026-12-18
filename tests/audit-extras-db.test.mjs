// Audit extras (supabase/migrations/20261231370000_audit_extras.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const AD = "00000000-0000-4000-8000-000000000b01", T1 = "00000000-0000-4000-8000-000000000b02", CO = "00000000-0000-4000-8000-000000000b03";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("login activity, retention, searchable log and the school change log", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231370000_audit_extras.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${AD}', 'head@school.org'), ('${T1}', 'one@school.org'), ('${CO}', 'co@school.org')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  // login activity: logged once per half hour, own history, admins see last login per member
  assert.equal((await one(as(T1, `select public.staff_login_record('Chrome on Windows')`))).logged, true);
  assert.equal((await one(as(T1, `select public.staff_login_record('Chrome on Windows')`))).logged, false);
  assert.equal((await one(as(T1, `select public.my_login_activity()`))).length, 1);
  assert.equal((await one(as(AD, `select public.my_login_activity()`))).length, 0, "only your own");
  const s = await one(as(AD, `select public.school_create('Oakfield School')`)); const inv = await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`)); await as(T1, `select public.school_join('${inv.code}')`);
  await as(AD, `select public.staff_login_record('Safari on iPad')`);
  assert.equal((await one(as(T1, `select public.school_login_activity('${s.id}')`))).ok, false);
  const li = (await one(as(AD, `select public.school_login_activity('${s.id}')`))).items; assert.equal(li.length, 2); assert.ok(li.every((x) => x.last && !x.who.includes("head@")));
  assert.equal(li.find((x) => x.role === "teacher").device, "Chrome on Windows");

  // the class log: search by text, person, date
  const c = await one(as(T1, `select public.class_create('9 Bio')`)); await as(T1, `select public.school_set_class('${c.id}', '${s.id}')`);
  const i2 = await one(as(T1, `select public.class_invite_staff('${c.id}', 'co-teacher')`)); await as(CO, `select public.class_join_staff('${i2.code}')`);
  const ada = await one(anon(`select public.class_join('${c.code}', 'Ada')`));
  await as(T1, `select public.class_assign('${c.id}', 'Osmosis cards', '${deck}'::jsonb, null)`);
  await as(CO, `select public.class_assign('${c.id}', 'Enzymes quiz', '${deck}'::jsonb, null)`);
  const sid = (await one(as(T1, `select public.class_dashboard('${c.id}')`))).students[0].id;
  await as(T1, `select public.class_remove_student('${sid}')`);
  const all = await one(as(T1, `select public.class_audit_search('${c.id}', '', null, null, '', 0, 50)`)); assert.ok(all.total >= 4);
  assert.equal((await one(as(CO, `select public.class_audit_search('${c.id}', '', null, null, '', 0, 50)`))).ok, false, "owner only");
  const q = await one(as(T1, `select public.class_audit_search('${c.id}', 'enzymes', null, null, '', 0, 50)`)); assert.equal(q.total, 1); assert.equal(q.items[0].by, "a co-teacher");
  assert.equal((await one(as(T1, `select public.class_audit_search('${c.id}', '', null, null, 'me', 0, 50)`))).items.every((x) => x.by === "you"), true);
  assert.equal((await one(as(T1, `select public.class_audit_search('${c.id}', '', '2999-01-01', null, '', 0, 50)`))).total, 0);
  assert.equal((await one(as(T1, `select public.class_audit_search('${c.id}', '', null, null, '', 1, 2)`))).items.length, 2);

  // school log hides student names; retention removes old entries
  const sl = await one(as(AD, `select public.school_audit('${s.id}', '', null, null, 0)`));
  assert.ok(sl.items.length >= 3); assert.ok(!JSON.stringify(sl).includes("Ada") && !sl.items.some((x) => /student/i.test(x.what)));
  assert.equal((await one(as(T1, `select public.school_audit('${s.id}', '', null, null, 0)`))).ok, false);
  await d.sql(`update public.class_audit set at = now() - interval '100 days' where what like 'Set the task "Osmosis%'`);
  assert.equal((await one(as(AD, `select public.school_set_retention('${s.id}', 10)`))).reason, "range");
  assert.equal((await one(as(AD, `select public.school_set_retention('${s.id}', 60)`))).ok, true);
  assert.equal((await one(as(T1, `select public.class_audit_search('${c.id}', 'osmosis', null, null, '', 0, 50)`))).total, 0, "older than the school's retention");
  await d.sql(`update public.class_audit set at = now() - interval '400 days' where what like 'Set the task "Enzymes%'`);
  await d.sql(`update public.classes set school_id = null where id = '${c.id}'`);
  assert.equal((await one(as(T1, `select public.class_audit_search('${c.id}', 'enzymes', null, null, '', 0, 50)`))).total, 0, "365 days outside a school");
  await d.close?.();
});
