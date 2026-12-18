// School analytics (supabase/migrations/20261231360000_school_analytics.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const AD = "00000000-0000-4000-8000-000000000a01", T1 = "00000000-0000-4000-8000-000000000a02", T2 = "00000000-0000-4000-8000-000000000a03";
const one = async (p) => Object.values((await p)[0])[0];
const deck = JSON.stringify(Array.from({ length: 5 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("school analytics group by subject, year and department; names only when the teacher shares them", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231360000_school_analytics.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${AD}', 'head@school.org'), ('${T1}', 'one@school.org'), ('${T2}', 'two@school.org')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const s = await one(as(AD, `select public.school_create('Oakfield School')`));
  for (const u of [T1, T2]) { const i = await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`)); await as(u, `select public.school_join('${i.code}')`); }
  const a = await one(as(T1, `select public.class_create('9 Bio')`)), b = await one(as(T2, `select public.class_create('10 Chem')`));
  for (const [u, c] of [[T1, a], [T2, b]]) await as(u, `select public.school_set_class('${c.id}', '${s.id}')`);
  assert.equal((await one(as(T1, `select public.class_set_meta('${a.id}', 'Biology', 'Year 9', 'Science', true)`))).ok, true);
  assert.equal((await one(as(T1, `select public.class_set_meta('${b.id}', 'x', 'x', 'x', true)`))).ok, false, "not their class");
  await as(T2, `select public.class_set_meta('${b.id}', 'Chemistry', 'Year 10', 'Science', false)`);

  const ada = await one(anon(`select public.class_join('${a.code}', 'Ada')`)), bo = await one(anon(`select public.class_join('${a.code}', 'Bo')`)), cy = await one(anon(`select public.class_join('${b.code}', 'Cy')`));
  const ta = [1, 2].map(async () => 0); void ta;
  const t1 = (await one(as(T1, `select public.class_assign('${a.id}', 'One', '${deck}'::jsonb, null)`))).id, t2 = (await one(as(T1, `select public.class_assign('${a.id}', 'Two', '${deck}'::jsonb, null)`))).id;
  const u1 = (await one(as(T2, `select public.class_assign('${b.id}', 'One', '${deck}'::jsonb, null)`))).id, u2 = (await one(as(T2, `select public.class_assign('${b.id}', 'Two', '${deck}'::jsonb, null)`))).id;
  const sub = (tok, t, sc) => anon(`select public.class_submit_v3('${tok}', '${t}', ${sc}, 5, array[]::int[], 20)`);
  await sub(ada.token, t1, 5); await sub(ada.token, t2, 4);     // Ada does well
  await sub(bo.token, t1, 1); await sub(bo.token, t2, 2);       // Bo scores low
  await sub(cy.token, u1, 1); await sub(cy.token, u2, 1);       // Cy scores low but the class does not share names

  assert.equal((await one(as(T1, `select public.school_analytics('${s.id}')`))).ok, false, "admins only");
  const r = await one(as(AD, `select public.school_analytics('${s.id}')`));
  assert.deepEqual(r.groups.subject.map((g) => g.key), ["Biology", "Chemistry"]);
  assert.equal(r.groups.dept.length, 1); assert.equal(r.groups.dept[0].key, "Science"); assert.equal(r.groups.dept[0].classes, 2); assert.equal(r.groups.dept[0].students, 3);
  assert.equal(r.groups.dept[0].flagged, 2); assert.equal(r.groups.dept[0].avg, Math.round(100 * (5 + 4 + 1 + 2 + 1 + 1) / 30));
  assert.equal(r.groups.year.find((g) => g.key === "Year 9").students, 2);
  assert.equal(r.classes.find((c) => c.name === "10 Chem").low, 1);
  assert.deepEqual(r.attention.map((x) => [x.class, x.nick, x.reason]), [["9 Bio", "Bo", "low scores"]], "only classes that share names list students");
  assert.ok(!JSON.stringify(r).includes("Cy") && !JSON.stringify(r).includes("Ada"));
  assert.equal(r.trend.length, 1); assert.equal(r.trend[0].done, 6);

  // a teacher's own intervention list covers their classes only, with names
  const mine = await one(as(T2, `select public.school_my_attention('${s.id}')`)); assert.deepEqual(mine.items.map((x) => x.nick), ["Cy"]);
  assert.deepEqual((await one(as(T1, `select public.school_my_attention('${s.id}')`))).items.map((x) => x.nick), ["Bo"]);
  await d.close?.();
});
