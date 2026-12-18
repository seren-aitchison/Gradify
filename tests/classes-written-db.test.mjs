// Written-answer tasks (supabase/migrations/20261231280000_written_tasks.sql) on real PostgreSQL: students never see the
// mark scheme, AI suggestions are only suggestions, and a mark only exists once a teacher (or assistant) sets it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000a1", TA = "00000000-0000-4000-8000-0000000000a2", OTH = "00000000-0000-4000-8000-0000000000a3";
const one = async (p) => Object.values((await p)[0])[0];

test("written tasks: set, answered, suggested, marked", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231280000_written_tasks.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${TA}', 'a@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  assert.equal((await d.sql(`select public.ai_feature('markwork') as f`))[0].f, "tools");

  const made = await one(as(TEA, `select public.class_create('Y10')`));
  const ada = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), bo = await one(anon(`select public.class_join('${made.code}', 'Bo')`));
  const ids = Object.fromEntries((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students.map((s) => [s.nick, s.id]));
  assert.equal((await one(as(TEA, `select public.class_assign_written('${made.id}', 'Osmosis', 'Hi', 'x', 3, null)`))).reason, "written", "too short");
  assert.equal((await one(as(TEA, `select public.class_assign_written('${made.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 99, null)`))).reason, "written");
  assert.equal((await one(as(OTH, `select public.class_assign_written('${made.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 3, null)`))).ok, false);
  const t = (await one(as(TEA, `select public.class_assign_written('${made.id}', 'Osmosis', 'Explain osmosis.', 'SECRET SCHEME: water, membrane, gradient', 3, null)`))).id;

  // students see the question and their own answer, never the scheme
  const mine = await one(anon(`select public.class_mine('${ada.token}')`)), task = mine.tasks[0];
  assert.equal(task.mode, "written"); assert.equal(task.written.question, "Explain osmosis."); assert.equal(task.written.marks, 3);
  assert.ok(!JSON.stringify(mine).includes("SECRET SCHEME"), "the mark scheme never reaches a student");
  assert.equal((await one(anon(`select public.class_submit_v3('${ada.token}', '${t}', 1, 1, '{}', 5)`))).reason, "task", "a written task can't be scored by the quiz path");
  assert.equal((await one(anon(`select public.class_submit_written('${ada.token}', '${t}', '   ')`))).reason, "empty");
  assert.equal((await one(anon(`select public.class_submit_written('bad', '${t}', 'x')`))).reason, "missing");
  assert.equal((await one(anon(`select public.class_submit_written('${ada.token}', '${t}', 'Water moves <b>through</b> a membrane.')`))).ok, true);
  await anon(`select public.class_submit_written('${ada.token}', '${t}', 'Water moves through a partially permeable membrane from high to low water potential.')`);
  await anon(`select public.class_submit_written('${bo.token}', '${t}', 'I do not know.')`);
  assert.deepEqual((await one(anon(`select public.class_mine('${ada.token}')`))).tasks[0].answer, { text: "Water moves through a partially permeable membrane from high to low water potential.", marked: false });

  // the teacher (and an assistant) see the scheme and the answers; strangers don't
  const inv = await one(as(TEA, `select public.class_invite_assistant('${made.id}')`)); await as(TA, `select public.class_join_staff('${inv.code}')`);
  const list = await one(as(TEA, `select public.class_written_list('${t}')`)); assert.equal(list.answers.length, 2); assert.match(list.scheme, /SECRET SCHEME/); assert.equal(list.waiting, 0);
  assert.equal((await one(as(TA, `select public.class_written_list('${t}')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_written_list('${t}')`))).ok, false);
  assert.ok(!JSON.stringify(list).includes(ada.token), "no tokens");

  // AI suggestions are stored beside the answers, capped at the maximum, and change nothing a student sees
  assert.equal((await one(as(TEA, `select public.class_written_suggest('${t}', '[{"student":"${ids.Ada}","mark":9,"feedback":"Good."},{"student":"${ids.Bo}","mark":0,"feedback":"Try again."}]'::jsonb)`))).ok, true);
  const sug = (await one(as(TEA, `select public.class_written_list('${t}')`))).answers; assert.equal(sug.find((a) => a.nick === "Ada").ai_mark, 3, "capped at the question's marks");
  const seen = await one(anon(`select public.class_mine('${ada.token}')`)); assert.equal(seen.tasks[0].result, null); assert.equal(seen.tasks[0].comment, null);
  assert.equal((await one(as(OTH, `select public.class_written_suggest('${t}', '[]'::jsonb)`))).ok, false);

  // the teacher's mark is what counts
  assert.equal((await one(as(TEA, `select public.class_written_mark('${t}', '${ids.Ada}', 4, 'x')`))).reason, "mark", "above the maximum");
  assert.equal((await one(as(OTH, `select public.class_written_mark('${t}', '${ids.Ada}', 2, 'x')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_written_mark('${t}', '${ids.Ada}', 2, 'Good: add the gradient for full marks.')`))).ok, true);
  assert.equal((await one(as(TA, `select public.class_written_mark('${t}', '${ids.Bo}', 0, 'See the notes on membranes.')`))).ok, true, "an assistant can mark");
  const done = (await one(anon(`select public.class_mine('${ada.token}')`))).tasks[0];
  assert.deepEqual(done.result, { score: 2, total: 3 }); assert.equal(done.mark, "2/3"); assert.equal(done.comment, "Good: add the gradient for full marks."); assert.equal(done.answer.marked, true);
  assert.equal((await one(anon(`select public.class_submit_written('${ada.token}', '${t}', 'changed my mind')`))).reason, "marked", "a marked answer is locked");
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)); assert.deepEqual(dash.results.map((r) => r.score).sort(), [0, 2]);

  // the copy for next term keeps the question and scheme but none of the answers
  const copy = await one(as(TEA, `select public.class_duplicate('${made.id}', 'Y10 next')`)); assert.equal(copy.ok, true); assert.equal(copy.tasks, 1);
  await d.close();
});

test("marking, second batch: criteria and a model answer are stored, paper answers can be added, every mark is in the history", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231300000_marking_criteria.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const made = await one(as(TEA, `select public.class_create('Y11')`));
  const cyJoin = await one(anon(`select public.class_join('${made.code}', 'Cy')`)); await anon(`select public.class_join('${made.code}', 'Di')`);
  const ids = Object.fromEntries((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students.map((s) => [s.nick, s.id]));
  const t = (await one(as(TEA, `select public.class_assign_written('${made.id}', 'Osmosis', 'Explain osmosis.', 'water moves (1)\nmembrane (1)', 2, null)`))).id;

  // paper answers: staff only, any student of this class, not once marked
  assert.equal((await one(as(OTH, `select public.class_written_add('${t}', '${ids.Cy}', 'x')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_written_add('${t}', '${ids.Cy}', '   ')`))).reason, "empty");
  assert.equal((await one(as(TEA, `select public.class_written_add('${t}', '${ids.Cy}', 'Water moves across a membrane.')`))).ok, true);
  await as(TEA, `select public.class_written_add('${t}', '${ids.Di}', 'Not sure.')`);

  // criterion-by-criterion suggestions, improvement tip and model answer are stored with the answers
  const crit = JSON.stringify([{ criterion: "water moves", marks_earned: 1, marks_available: 1, comment: "Said so." }, { criterion: "membrane", marks_earned: 0, marks_available: 1, comment: "Not named." }]);
  assert.equal((await one(as(TEA, `select public.class_written_suggest('${t}', '[{"student":"${ids.Cy}","mark":1,"feedback":"Good.","improve":"Name the membrane.","criteria":${crit}}]'::jsonb, 'Water moves through a partially permeable membrane.')`))).ok, true);
  const l1 = await one(as(TEA, `select public.class_written_list('${t}')`)), cy = l1.answers.find((a) => a.nick === "Cy");
  assert.equal(l1.model_answer, "Water moves through a partially permeable membrane."); assert.equal(cy.ai_improve, "Name the membrane."); assert.equal(cy.ai_criteria.length, 2); assert.equal(cy.ai_criteria[1].marks_earned, 0);
  const seen = JSON.stringify(await one(anon(`select public.class_mine('${cyJoin.token}')`)));
  assert.ok(!seen.includes("partially permeable membrane."), "the model answer isn't sent to students");

  // the history keeps every mark change, with who made it
  await as(TEA, `select public.class_written_mark('${t}', '${ids.Cy}', 1, 'Good.')`); await as(TEA, `select public.class_written_mark('${t}', '${ids.Cy}', 2, 'On reflection, full marks.')`);
  const h = (await one(as(TEA, `select public.class_written_list('${t}')`))).answers.find((a) => a.nick === "Cy").history;
  assert.deepEqual(h.map((x) => [x.mark, x.by]), [[2, "teacher"], [1, "teacher"]]);
  assert.equal((await one(as(TEA, `select public.class_written_add('${t}', '${ids.Cy}', 'edit after marking')`))).reason, "marked");
  await d.close();
});
