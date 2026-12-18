// Teacher classes (supabase/migrations/20261231130000_classes.sql) against real PostgreSQL: a teacher's own classes
// only, students join with a code and nickname and no account, see only their own tasks, and send back a score the
// server checks; the teacher sees nicknames and scores and never a student's secret.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000c1", OTH = "00000000-0000-4000-8000-0000000000c2";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];
const cards = (n) => JSON.stringify(Array.from({ length: n }, (_, i) => ({ front: `Q${i}`, back: `A${i}`, junk: "dropped" })));

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231130000_classes.sql", import.meta.url), "utf8")), []);
});

test("a class: made by a signed-in teacher, joined with its code and a nickname, tasks set and done, results seen", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('<b>Year 11 Bio</b>')`));
  assert.equal(made.ok, true); assert.match(made.code, /^[A-HJ-NP-Z2-9]{6}$/);
  await assert.rejects(anon(`select public.class_create('x')`), "no account, no class");
  assert.equal((await one(anon(`select public.class_preview('${made.code.toLowerCase()}')`))).name, "bYear 11 Bio/b", "tags are stripped, codes are case-insensitive");
  const a = await one(anon(`select public.class_join('${made.code}', ' Ada <3 ')`)), a2 = await one(anon(`select public.class_join('${made.code}', 'ada <3')`));
  assert.equal(a.ok, true); assert.equal(a.nick, "Ada 3"); assert.equal(a2.nick, "ada 3 2", "nicknames are unique ignoring case");
  assert.equal((await one(anon(`select public.class_join('${made.code}', '   ')`))).reason, "name"); assert.equal((await one(anon(`select public.class_join('ZZZZZZ', 'x')`))).reason, "missing");
  // the task: only front and back survive, fewer than three cards refused, not someone else's class
  assert.equal((await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards(2)}'::jsonb, null)`))).reason, "too few");
  assert.equal((await one(as(OTH, `select public.class_assign('${made.id}', 'Cells', '${cards(5)}'::jsonb, null)`))).reason, "not yours");
  const t = await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards(5)}'::jsonb, '2027-01-10')`)); assert.equal(t.ok, true); assert.equal(t.cards, 5);
  const mine = await one(anon(`select public.class_mine('${a.token}')`));
  assert.equal(mine.tasks.length, 1); assert.equal(mine.tasks[0].cards.length, 5); assert.deepEqual(Object.keys(mine.tasks[0].cards[0]).sort(), ["back", "front"]); assert.equal(mine.tasks[0].result, null);
  // the score is checked against the task: the right total, never more than the total, and the best one is kept
  assert.equal((await one(anon(`select public.class_submit('${a.token}', '${t.id}', 9, 5)`))).reason, "score");
  assert.equal((await one(anon(`select public.class_submit('${a.token}', '${t.id}', 3, 4)`))).reason, "score");
  assert.equal((await one(anon(`select public.class_submit('nope', '${t.id}', 3, 5)`))).reason, "missing");
  assert.equal((await one(anon(`select public.class_submit('${a.token}', '${t.id}', 3, 5)`))).ok, true);
  assert.equal((await one(anon(`select public.class_submit('${a.token}', '${t.id}', 2, 5)`))).ok, true);
  assert.equal((await one(anon(`select public.class_mine('${a.token}')`))).tasks[0].result.score, 3, "a worse retry doesn't lower the score");
  // the teacher sees nicknames and scores, never a token; another teacher sees nothing
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`));
  assert.equal(dash.students.length, 2); assert.equal(dash.results.length, 1); assert.equal(dash.results[0].score, 3);
  assert.ok(!JSON.stringify(dash).includes(a.token), "a student's secret never reaches the teacher");
  assert.equal((await one(as(OTH, `select public.class_dashboard('${made.id}')`))).ok, false);
  assert.equal((await one(as(TEA, `select jsonb_array_length(public.my_classes())`))), 1); assert.equal((await one(as(OTH, `select jsonb_array_length(public.my_classes())`))), 0);
  // tables can't be read or written directly by anyone
  await assert.rejects(anon(`select * from public.class_students`)); await assert.rejects(as(TEA, `select * from public.class_results`));
  // removing a student, leaving, archiving
  assert.equal(await one(as(OTH, `select public.class_remove_student('${dash.students[0].id}')`)), false, "not your class");
  assert.equal(await one(as(TEA, `select public.class_remove_student('${dash.students[0].id}')`)), true);
  assert.equal(await one(anon(`select public.class_leave('${a2.token}')`)), true);
  assert.equal(await one(as(TEA, `select public.class_archive('${made.id}')`)), true);
  assert.equal((await one(anon(`select public.class_preview('${made.code}')`))).ok, false, "an archived class can't be joined");
  await d.close();
});

test("limits: ten classes a teacher, sixty students a class", async () => {
  const { d, as, anon } = await db();
  let last; for (let i = 0; i < 11; i++) last = await one(as(TEA, `select public.class_create('C${i}')`));
  assert.equal(last.reason, "limit");
  const c = await one(as(OTH, `select public.class_create('Big')`));
  for (let i = 0; i < 60; i++) await anon(`select public.class_join('${c.code}', 'S${i}')`);
  assert.equal((await one(anon(`select public.class_join('${c.code}', 'One more')`))).reason, "full");
  await d.close();
});

test("missed cards: only real positions, a worse retry keeps the better attempt's list, the teacher sees the hardest cards", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Bio')`)), t = await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards(6)}'::jsonb, null)`));
  const a = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), b = await one(anon(`select public.class_join('${made.code}', 'Bo')`)), c = await one(anon(`select public.class_join('${made.code}', 'Cy')`));
  const sub = (tok, score, missed) => one(anon(`select public.class_submit_v2('${tok}', '${t.id}', ${score}, 6, '{${missed}}'::integer[])`));
  assert.equal((await sub(a.token, 4, "1,3")).ok, true); assert.equal((await sub(b.token, 5, "3")).ok, true); assert.equal((await sub(c.token, 3, "3,9,-1,3,0")).ok, true);
  assert.equal((await sub("nope", 3, "1")).reason, "missing"); assert.equal((await sub(a.token, 9, "1")).reason, "score");
  assert.equal((await sub(a.token, 2, "0,1,2,4")).ok, true, "a worse retry");
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)), hard = dash.tasks[0].hard;
  assert.equal(hard[0].front, "Q3"); assert.equal(hard[0].missed, 3, "three students missed card 4 (position 3)");
  assert.ok(!hard.some((h) => h.front === "Q9" || h.front === "Q-1"), "positions outside the task are dropped");
  assert.equal(hard.find((h) => h.front === "Q4"), undefined, "the worse retry's list wasn't kept");
  assert.equal((await one(as(OTH, `select public.class_dashboard('${made.id}')`))).ok, false);
  await d.close();
});

test("teacher tools: message, lock, new code, edited task note; only the owner may", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Bio')`)), t = await one(as(TEA, `select public.class_assign('${made.id}', 'Cells', '${cards(4)}'::jsonb, null)`));
  assert.equal((await one(as(TEA, `select public.class_update('${made.id}', 'Bio 11B', 'Quiz Friday', false)`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_update('${made.id}', 'Hijack', 'x', true)`))).reason, "not yours");
  assert.equal((await one(as(TEA, `select public.class_task_edit('${t.id}', 'Cells v2', 'Do it twice', '2027-03-01')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_task_edit('${t.id}', 'x', 'x', null)`))).reason, "not yours");
  const a = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), mine = await one(anon(`select public.class_mine('${a.token}')`));
  assert.equal(mine.announcement, "Quiz Friday"); assert.equal(mine.class, "Bio 11B"); assert.equal(mine.tasks[0].note, "Do it twice"); assert.equal(mine.tasks[0].title, "Cells v2");
  await one(as(TEA, `select public.class_update('${made.id}', 'Bio 11B', '', true)`));
  assert.equal((await one(anon(`select public.class_join('${made.code}', 'Bo')`))).reason, "locked");
  const nc = await one(as(TEA, `select public.class_new_code('${made.id}')`)); assert.match(nc.code, /^[A-HJ-NP-Z2-9]{6}$/); assert.notEqual(nc.code, made.code);
  assert.equal((await one(anon(`select public.class_preview('${made.code}')`))).reason, "missing", "the old code stops working");
  assert.equal((await one(anon(`select public.class_join('${made.code}', 'Cy')`))).reason, "missing");
  assert.equal((await one(as(OTH, `select public.class_new_code('${made.id}')`))).reason, "not yours");
  await d.close();
});

test("groups, quiz tasks, comments and the one-student report", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Chem')`));
  const all = await one(as(TEA, `select public.class_assign('${made.id}', 'Everyone', '${cards(6)}'::jsonb, null)`)), g2 = await one(as(TEA, `select public.class_assign('${made.id}', 'Set 2 only', '${cards(6)}'::jsonb, null)`));
  assert.equal((await one(as(TEA, `select public.class_task_options('${g2.id}', 'Set 2', 'quiz')`))).ok, true);
  assert.equal((await one(as(TEA, `select public.class_task_options('${g2.id}', 'Set 2', 'bogus')`))).reason, "mode");
  assert.equal((await one(as(OTH, `select public.class_task_options('${g2.id}', null, 'cards')`))).reason, "not yours");
  const a = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), b = await one(anon(`select public.class_join('${made.code}', 'Bo')`));
  const dash0 = await one(as(TEA, `select public.class_dashboard('${made.id}')`)), ada = dash0.students.find((s) => s.nick === "Ada");
  assert.equal((await one(as(TEA, `select public.class_set_group('${ada.id}', 'Set 2')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_set_group('${ada.id}', 'x')`))).reason, "not yours");
  const sees = async (tok) => (await one(anon(`select public.class_mine('${tok}')`))).tasks.map((t) => t.title).sort();
  assert.deepEqual(await sees(a.token), ["Everyone", "Set 2 only"]); assert.deepEqual(await sees(b.token), ["Everyone"], "Bo is not in Set 2");
  const sub = (tok, task, score, total, missed) => one(anon(`select public.class_submit_v2('${tok}', '${task}', ${score}, ${total}, '{${missed}}'::integer[])`));
  assert.equal((await sub(b.token, g2.id, 3, 6, "0")).reason, "task", "a group's task can't be submitted by someone outside it");
  assert.equal((await sub(a.token, g2.id, 4, 5, "1")).ok, true, "a quiz may be marked out of fewer than the cards");
  assert.equal((await sub(a.token, g2.id, 4, 51, "")).reason, "score"); assert.equal((await sub(a.token, all.id, 3, 5, "")).reason, "score", "a cards task needs every card");
  assert.equal((await sub(a.token, all.id, 5, 6, "2")).ok, true);
  assert.equal((await one(as(TEA, `select public.class_feedback_set('${all.id}', '${ada.id}', 'Nice work <b>Ada</b>')`))).ok, true);
  assert.equal((await one(as(OTH, `select public.class_feedback_set('${all.id}', '${ada.id}', 'hi')`))).reason, "not yours");
  const mine = (await one(anon(`select public.class_mine('${a.token}')`))).tasks.find((t) => t.id === all.id);
  assert.equal(mine.comment, "Nice work bAda/b"); assert.equal(mine.result.score, 5);
  const rep = await one(as(TEA, `select public.class_student_report('${ada.id}')`));
  assert.equal(rep.group, "Set 2"); assert.equal(rep.tasks.length, 2); assert.equal(rep.tasks.find((t) => t.id === all.id).missed[0].front, "Q2");
  assert.equal((await one(as(OTH, `select public.class_student_report('${ada.id}')`))).ok, false);
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)); assert.equal(dash.tasks.find((t) => t.id === g2.id).group, "Set 2"); assert.equal(dash.tasks.find((t) => t.id === g2.id).mode, "quiz");
  await one(as(TEA, `select public.class_feedback_set('${all.id}', '${ada.id}', '')`));
  assert.equal((await one(anon(`select public.class_mine('${a.token}')`))).tasks.find((t) => t.id === all.id).comment, null, "an empty comment removes it");
  await d.close();
});

test("one-student tasks, extensions, marks, and link tasks", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Hist')`));
  const t = await one(as(TEA, `select public.class_assign('${made.id}', 'Cards', '${cards(4)}'::jsonb, '2020-01-01')`));
  const a = await one(anon(`select public.class_join('${made.code}', 'Ada')`)), b = await one(anon(`select public.class_join('${made.code}', 'Bo')`));
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)), ada = dash.students.find((s) => s.nick === "Ada"), bo = dash.students.find((s) => s.nick === "Bo");
  const titles = async (tok) => (await one(anon(`select public.class_mine('${tok}')`))).tasks.map((x) => x.title).sort();
  // only one student
  assert.equal((await one(as(TEA, `select public.class_task_only('${t.id}', '${ada.id}')`))).ok, true);
  assert.deepEqual(await titles(a.token), ["Cards"]); assert.deepEqual(await titles(b.token), []);
  assert.equal((await one(as(OTH, `select public.class_task_only('${t.id}', null)`))).reason, "not yours");
  await one(as(TEA, `select public.class_task_only('${t.id}', null)`)); assert.deepEqual(await titles(b.token), ["Cards"]);
  // extension changes the student's own date only
  assert.equal((await one(as(TEA, `select public.class_extend('${t.id}', '${ada.id}', '2030-05-05')`))).ok, true);
  const due = async (tok) => (await one(anon(`select public.class_mine('${tok}')`))).tasks[0].due;
  assert.equal(await due(a.token), "2030-05-05"); assert.equal(await due(b.token), "2020-01-01");
  assert.equal((await one(as(OTH, `select public.class_extend('${t.id}', '${ada.id}', null)`))).reason, "not yours");
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).extensions.length, 1);
  await one(as(TEA, `select public.class_extend('${t.id}', '${ada.id}', null)`)); assert.equal(await due(a.token), "2020-01-01");
  // a mark, with or without a comment
  assert.equal((await one(as(TEA, `select public.class_feedback_v2('${t.id}', '${ada.id}', '', '7/10')`))).ok, true);
  const got = (await one(anon(`select public.class_mine('${a.token}')`))).tasks[0]; assert.equal(got.mark, "7/10"); assert.equal(got.comment, null);
  await one(as(TEA, `select public.class_feedback_v2('${t.id}', '${ada.id}', '', '')`)); assert.equal((await one(anon(`select public.class_mine('${a.token}')`))).tasks[0].mark, null);
  // link tasks
  assert.equal((await one(as(TEA, `select public.class_assign_link('${made.id}', 'Read this', 'javascript:alert(1)', null, '')`))).reason, "url");
  assert.equal((await one(as(TEA, `select public.class_assign_link('${made.id}', 'Read this', 'http://example.com/x', null, '')`))).reason, "url", "https only");
  const l = await one(as(TEA, `select public.class_assign_link('${made.id}', 'Past paper', 'https://example.com/paper.pdf', null, 'Do Q1-3')`)); assert.equal(l.ok, true);
  const mine = (await one(anon(`select public.class_mine('${b.token}')`))).tasks.find((x) => x.id === l.id); assert.equal(mine.mode, "link"); assert.equal(mine.url, "https://example.com/paper.pdf"); assert.equal(mine.note, "Do Q1-3");
  const sub = (tok, task, s, tt) => one(anon(`select public.class_submit_v2('${tok}', '${task}', ${s}, ${tt}, '{}'::integer[])`));
  assert.equal((await sub(b.token, l.id, 0, 1)).reason, "score"); assert.equal((await sub(b.token, l.id, 1, 3)).reason, "score"); assert.equal((await sub(b.token, l.id, 1, 1)).ok, true);
  assert.equal((await one(as(TEA, `select public.class_task_options('${l.id}', null, 'quiz')`))).reason, "not yours", "a link task can't be turned into a quiz");
  await d.close();
});

test("practice-exam tasks, excused work, tags, and attempt history", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Phys')`));
  const exam = JSON.stringify({ questions: [
    { question: "Unit of force?", options: ["Newton", "Joule", "Watt"], answer: "Newton", marks: 1, explanation: "N" },
    { question: "Speed = ?", options: ["d/t", "t/d"], answer: "d/t", marks: 2, explanation: "" },
    { question: "bad: answer not in options", options: ["a", "b"], answer: "c", marks: 1 },
    { question: "bad: one option", options: ["a"], answer: "a", marks: 1 },
    { kind: "extended", question: "Explain", marks: 6 }] }).replace(/'/g, "''");
  const e = await one(as(TEA, `select public.class_assign_exam('${made.id}', 'Forces test', '${exam}'::jsonb, null)`)); assert.equal(e.ok, true);
  assert.equal((await one(as(TEA, `select public.class_assign_exam('${made.id}', 'x', '{"questions":[{"question":"q","options":["a"],"answer":"a"}]}'::jsonb, null)`))).reason, "no questions");
  assert.equal((await one(as(OTH, `select public.class_assign_exam('${made.id}', 'x', '${exam}'::jsonb, null)`))).reason, "not yours");
  const a = await one(anon(`select public.class_join('${made.code}', 'Ada')`));
  const mine = (await one(anon(`select public.class_mine('${a.token}')`))).tasks[0];
  assert.equal(mine.mode, "exam"); assert.equal(mine.exam.questions.length, 2, "only the well-formed multiple-choice questions are kept"); assert.equal(mine.exam.totalMarks, 3);
  const sub = (score, total, missed, secs) => one(anon(`select public.class_submit_v3('${a.token}', '${e.id}', ${score}, ${total}, '{${missed}}'::integer[], ${secs})`));
  assert.equal((await sub(1, 5, "", 60)).reason, "score", "an exam is out of its marks"); assert.equal((await sub(1, 3, "1", 90)).ok, true); assert.equal((await sub(3, 3, "", 45)).ok, true);
  assert.equal((await sub(2, 3, "", 99999)).ok, true, "an absurd time is dropped, not rejected");
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)), ada = dash.students[0];
  assert.equal(dash.results[0].score, 3, "the best attempt stays");
  const rep = await one(as(TEA, `select public.class_student_report('${ada.id}')`)), att = rep.tasks[0].attempts;
  assert.deepEqual(att.map((x) => x.score), [1, 3, 2]); assert.deepEqual(att.map((x) => x.seconds), [90, 45, null]);
  // excused
  assert.equal((await one(as(TEA, `select public.class_excuse('${e.id}', '${ada.id}', true)`))).ok, true);
  assert.equal((await one(anon(`select public.class_mine('${a.token}')`))).tasks[0].excused, true);
  assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).excused.length, 1);
  assert.equal((await one(as(OTH, `select public.class_excuse('${e.id}', '${ada.id}', false)`))).reason, "not yours");
  await one(as(TEA, `select public.class_excuse('${e.id}', '${ada.id}', false)`)); assert.equal((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).excused.length, 0);
  // tags
  const tg = await one(as(TEA, `select public.class_task_tags('${e.id}', array['AQA 4.5.1', ' Forces ', 'forces', '<b>x</b>', 'a','b','c','d'])`));
  assert.deepEqual(tg.tags, ["AQA 4.5.1", "Forces", "forces", "bx/b", "a"], "trimmed, tags stripped, at most five");
  assert.equal((await one(as(OTH, `select public.class_task_tags('${e.id}', array['x'])`))).reason, "not yours");
  assert.deepEqual((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).tasks[0].tags, tg.tags);
  await d.close();
});

test("roster: names added with their own tokens, rude and over-limit names handed back; slips; retention purge", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(TEA, `select public.class_create('Reg')`));
  const r = await one(as(TEA, `select public.class_roster_add('${made.id}', array['Ada Lovelace', 'Bo', 'bo', '  ', 'fuck', 'Cy <b>'], 'Set 1')`));
  assert.deepEqual(r.added.map((x) => x.nick), ["Ada Lovelace", "Bo", "bo 2", "Cy b"], "duplicates get a number, tags are stripped"); assert.deepEqual(r.skipped, ["fuck"]);
  assert.ok(r.added.every((x) => /^[0-9a-f]{32}$/.test(x.token)));
  assert.equal((await one(as(OTH, `select public.class_roster_add('${made.id}', array['X'], null)`))).reason, "not yours");
  assert.equal((await one(as(OTH, `select public.class_roster_slips('${made.id}')`))).reason, "not yours");
  const me = await one(anon(`select public.class_mine('${r.added[0].token}')`)); assert.equal(me.nick, "Ada Lovelace");
  const dash = await one(as(TEA, `select public.class_dashboard('${made.id}')`)); assert.ok(dash.students.every((s) => s.group === "Set 1"));
  const slips = await one(as(TEA, `select public.class_roster_slips('${made.id}')`)); assert.equal(slips.slips.length, 4); assert.equal(JSON.stringify(dash).includes(r.added[0].token), false, "the dashboard never carries tokens");
  const many = Array.from({ length: 70 }, (_, i) => `Pupil ${i}`).map((n) => `'${n}'`).join(",");
  const big = await one(as(TEA, `select public.class_roster_add('${made.id}', array[${many}], null)`)); assert.equal(big.added.length, 56, "stops at 60 students in all"); assert.equal(big.skipped.length, 14);
  // retention
  const old = await one(as(TEA, `select public.class_create('Old')`)), fresh = await one(as(TEA, `select public.class_create('Fresh')`));
  await d.sql(`update public.classes set archived_at = now() - interval '8 months' where id = '${old.id}'`);
  await assert.rejects(as(TEA, `select public.class_purge_old(6)`), "a teacher can't run the purge");
  assert.equal(await one(d.sql(`set role service_role; select public.class_purge_old(6)`)), 1);
  await d.sql("reset role");
  assert.equal(Number(await one(d.sql(`select count(*) from public.classes where id in ('${old.id}', '${fresh.id}', '${made.id}')`))), 2, "only the old finished class went");
  await d.close();
});
