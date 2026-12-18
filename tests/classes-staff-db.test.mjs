// Co-teachers, seating, audit log and export (supabase/migrations/20261231270000_class_staff_seats_audit.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000f1", TA = "00000000-0000-4000-8000-0000000000f2", OTH = "00000000-0000-4000-8000-0000000000f3";
const one = async (p) => Object.values((await p)[0])[0];
const cards = JSON.stringify(Array.from({ length: 4 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` })));

test("assistants, seating, audit log and export", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231270000_class_staff_seats_audit.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 'teacher@school.org'), ('${TA}', 'assistant@school.org'), ('${OTH}', 'other@school.org')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));

  const made = await one(as(TEA, `select public.class_create('Y11')`));
  const ada = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), bo = await one(anon(`select public.class_join('${made.code}', 'Bo')`));
  const roster = (await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students; ada.id = roster.find((x) => x.nick === "Ada").id; bo.id = roster.find((x) => x.nick === "Bo").id;
  const t = (await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards}'::jsonb, null)`))).id;
  await anon(`select public.class_submit_v3('${ada.token}', '${t}', 3, 4, '{1}', 30)`);

  // before the invite the assistant sees nothing and can do nothing
  assert.equal((await one(as(TA, `select public.class_dashboard('${made.id}')`))).ok, false);
  assert.deepEqual(await one(as(TA, `select public.my_classes()`)), []);
  // the invite: owner only, one use, not your own class, needs an account
  assert.equal((await one(as(TA, `select public.class_invite_assistant('${made.id}')`))).ok, false);
  const inv = await one(as(TEA, `select public.class_invite_assistant('${made.id}')`)); assert.match(inv.code, /^[A-HJ-NP-Z2-9]{8}$/);
  await assert.rejects(anon(`select public.class_join_staff('${inv.code}')`), "no account, no joining");
  assert.equal((await one(as(TEA, `select public.class_join_staff('${inv.code}')`))).reason, "yours");
  assert.equal((await one(as(TA, `select public.class_join_staff('NOTACODE')`))).reason, "invite");
  assert.equal((await one(as(TA, `select public.class_join_staff('${inv.code.toLowerCase()}')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_join_staff('${inv.code}')`))).reason, "invite", "a code works once");

  // what an assistant can see and do
  const dash = await one(as(TA, `select public.class_dashboard('${made.id}')`));
  assert.equal(dash.ok, true); assert.equal(dash.role, "assistant"); assert.equal(dash.me, TA); assert.equal(dash.students.length, 2);
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).role, "owner");
  assert.equal((await one(as(TA, `select public.my_classes()`)))[0].role, "assistant");
  assert.equal((await one(as(TA, `select public.class_student_report('${ada.id}')`))).ok, true);
  assert.equal((await one(as(TA, `select public.class_feedback_v2('${t}', '${ada.id}', 'Good work', '7/10')`))).ok, true);
  assert.equal((await one(anon(`select public.class_mine('${ada.token}')`))).tasks[0].comment, "Good work");
  for (const q of [`class_assign('${made.id}', 'X', '${cards}'::jsonb, null)`, `class_remove_task('${t}')`, `class_remove_student('${bo.id}')`, `class_update('${made.id}', 'Hacked', '', false)`, `class_new_code('${made.id}')`, `class_archive('${made.id}')`, `class_invite_assistant('${made.id}')`])
    { const r = await one(as(TA, `select public.${q}`)); assert.ok(r === false || r?.ok === false, `an assistant can't ${q.split("(")[0]}`); }
  assert.equal((await one(as(OTH, `select public.class_student_report('${ada.id}')`))).ok, false, "a stranger still can't");

  // questions: the assistant can answer them
  await anon(`select public.class_ask('${bo.token}', '${t}', 'How many?')`);
  const qs = await one(as(TA, `select public.class_questions_list('${made.id}')`)); assert.equal(qs.length, 1);
  assert.equal((await one(as(TA, `select public.class_reply('${qs[0].id}', 'Four.')`))).ok, true);

  // the owner sees the assistant (masked) and can remove them; they can also leave
  const staff = await one(as(TEA, `select public.class_staff_list('${made.id}')`)); assert.equal(staff.length, 1); assert.equal(staff[0].who, "a***@school.org");
  assert.deepEqual(await one(as(OTH, `select public.class_staff_list('${made.id}')`)), []);
  assert.equal((await one(as(OTH, `select public.class_staff_remove('${made.id}', '${TA}')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_staff_remove('${made.id}', '${TA}')`))).ok, true);
  assert.equal((await one(as(TA, `select public.class_dashboard('${made.id}')`))).ok, false, "removed means gone");
  const inv2 = await one(as(TEA, `select public.class_invite_assistant('${made.id}')`)); await as(TA, `select public.class_join_staff('${inv2.code}')`);
  assert.equal((await one(as(TA, `select public.class_staff_remove('${made.id}', '${TA}')`))).ok, true, "leaving is allowed");

  // seating: owner only, shown on the dashboard, a bad seat changes nothing
  assert.equal((await one(as(TEA, `select public.class_set_seats('${made.id}', '[{"id":"${ada.id}","x":2,"y":1},{"id":"${bo.id}","x":3,"y":1}]'::jsonb)`))).ok, true);
  const seated = (await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students.find((s) => s.nick === "Ada"); assert.deepEqual([seated.x, seated.y], [2, 1]);
  assert.equal((await one(as(TEA, `select public.class_set_seats('${made.id}', '[{"id":"${ada.id}","x":99,"y":1}]'::jsonb)`))).ok, false, "an off-grid seat is refused");
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students.find((s) => s.nick === "Ada").x, 2, "and the plan stays as it was");
  assert.equal((await one(as(TEA, `select public.class_set_seats('${made.id}', '"nonsense"'::jsonb)`))).ok, false);
  assert.equal((await one(as(TA, `select public.class_set_seats('${made.id}', '[]'::jsonb)`))).ok, false);

  // audit log: owner only; records who did what, never student answers
  const log = await one(as(TEA, `select public.class_audit_list('${made.id}')`)), what = log.map((l) => l.what);
  assert.ok(what.includes('Set the task "Cells"')); assert.ok(what.includes("Gave feedback to Ada")); assert.ok(what.includes("An assistant joined") && what.includes("An assistant was removed"));
  assert.ok(log.some((l) => l.by === "an assistant" && l.what === "Gave feedback to Ada"), "the assistant's feedback is attributed to an assistant");
  assert.deepEqual(await one(as(TA, `select public.class_audit_list('${made.id}')`)), [], "an assistant can't read the log");
  await as(TEA, `select public.class_remove_student('${bo.id}')`); assert.ok((await one(as(TEA, `select public.class_audit_list('${made.id}')`))).some((l) => l.what === "Removed the student Bo"));

  // export: only your own classes, nicknames not tokens
  const ex = await one(as(TEA, `select public.class_export()`)); assert.equal(ex.classes.length, 1); assert.equal(ex.classes[0].tasks[0].results[0].student, "Ada"); assert.equal(ex.classes[0].tasks[0].results[0].comment, "Good work");
  assert.ok(!JSON.stringify(ex).includes(ada.token), "no student secrets in the export"); assert.deepEqual((await one(as(OTH, `select public.class_export()`))).classes, []);
  await d.close();
});
