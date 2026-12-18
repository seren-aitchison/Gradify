// School accounts (supabase/migrations/20261231350000_schools.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const AD = "00000000-0000-4000-8000-0000000000f1", T1 = "00000000-0000-4000-8000-0000000000f2", T2 = "00000000-0000-4000-8000-0000000000f3", OUT = "00000000-0000-4000-8000-0000000000f4";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("schools: members, admin overview without student detail, reassign, shared templates", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231350000_schools.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${AD}', 'head@school.org'), ('${T1}', 'one@school.org'), ('${T2}', 'two@school.org'), ('${OUT}', 'out@x.com')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  assert.equal((await one(as(AD, `select public.school_create('x')`))).reason, "name");
  const s = await one(as(AD, `select public.school_create('Oakfield School')`)); assert.equal(s.ok, true);
  assert.equal((await one(as(T1, `select public.school_invite('${s.id}', 'teacher')`))).ok, false, "only admins invite");
  const i1 = await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`)), i2 = await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`));
  assert.equal((await one(as(T1, `select public.school_join('${i1.code}')`))).role, "teacher");
  assert.equal((await one(as(T1, `select public.school_join('${i1.code}')`))).ok, false, "codes work once");
  await as(T2, `select public.school_join('${i2.code}')`);
  assert.equal((await one(as(OUT, `select public.school_dashboard('${s.id}')`))).ok, false);

  // teachers link their classes; admin overview shows counts and averages but nothing per student
  const c1 = await one(as(T1, `select public.class_create('9A')`)), c2 = await one(as(T2, `select public.class_create('9B')`)), cx = await one(as(OUT, `select public.class_create('Outside')`));
  assert.equal((await one(as(T1, `select public.school_set_class('${c1.id}', '${s.id}')`))).ok, true);
  await as(T2, `select public.school_set_class('${c2.id}', '${s.id}')`);
  assert.equal((await one(as(OUT, `select public.school_set_class('${cx.id}', '${s.id}')`))).ok, false, "not a member");
  assert.equal((await one(as(T1, `select public.school_set_class('${c2.id}', '${s.id}')`))).ok, false, "not their class");
  const ada = await one(anon(`select public.class_join('${c1.code}', 'Ada')`));
  const t = (await one(as(T1, `select public.class_assign('${c1.id}', 'Cells', '${deck}'::jsonb, null)`))).id;
  await anon(`select public.class_submit_v3('${ada.token}', '${t}', 3, 5, array[1], 20)`);
  const ad = await one(as(AD, `select public.school_dashboard('${s.id}')`));
  assert.equal(ad.classes.length, 2); assert.equal(ad.members.length, 3);
  assert.equal(ad.classes.find((x) => x.name === "9A").avg, 60); assert.equal(ad.classes.find((x) => x.name === "9A").students, 1);
  assert.ok(!JSON.stringify(ad).includes("Ada"), "no student names reach the admin");
  assert.ok(!JSON.stringify(ad).includes("one@school.org"), "emails are masked");
  const td = await one(as(T1, `select public.school_dashboard('${s.id}')`)); assert.deepEqual(td.classes.map((x) => x.name), ["9A"], "a teacher sees only their own classes");

  // shared school templates
  const tpl = (await one(as(T1, `select public.class_template_save('${t}')`))).id;
  assert.equal((await one(as(T2, `select public.class_template_school('${tpl}', '${s.id}')`))).ok, false);
  assert.equal((await one(as(T1, `select public.class_template_school('${tpl}', '${s.id}')`))).ok, true);
  assert.equal((await one(as(T2, `select public.school_templates('${s.id}')`))).length, 1);
  assert.equal((await one(as(OUT, `select public.school_templates('${s.id}')`))).length, 0);
  assert.equal((await one(as(T2, `select public.school_template_use('${tpl}', '${c2.id}', null)`))).ok, true);
  assert.equal((await one(as(OUT, `select public.school_template_use('${tpl}', '${cx.id}', null)`))).ok, false);

  // admin moves a class when its teacher leaves; classes of a leaver are unlinked
  assert.equal((await one(as(T1, `select public.school_reassign('${c1.id}', '${T2}')`))).ok, false, "teachers cannot reassign");
  assert.equal((await one(as(AD, `select public.school_reassign('${c1.id}', '${OUT}')`))).reason, "member");
  assert.equal((await one(as(AD, `select public.school_reassign('${c1.id}', '${T2}')`))).ok, true);
  assert.equal((await one(as(T2, `select public.class_dashboard('${c1.id}')`))).role, "owner");
  assert.equal((await one(as(T1, `select public.class_dashboard('${c1.id}')`))).ok, false);
  assert.equal((await one(as(T2, `select public.school_leave('${s.id}', '${AD}')`))).ok, false, "teachers cannot remove others");
  assert.equal((await one(as(AD, `select public.school_leave('${s.id}', '${T2}')`))).ok, true);
  assert.equal((await one(as(AD, `select public.school_dashboard('${s.id}')`))).classes.length, 0, "the leaver's classes are unlinked");
  assert.equal((await one(as(T2, `select public.class_dashboard('${c2.id}')`))).ok, true, "and still theirs");
  assert.equal((await one(as(AD, `select public.school_leave('${s.id}', '${AD}')`))).reason, "lastadmin");
  assert.equal((await one(as(AD, `select public.school_set_role('${s.id}', '${AD}', 'teacher')`))).reason, "lastadmin");
  assert.equal((await one(as(AD, `select public.my_schools()`)))[0].role, "admin");
  await d.close?.();
});
