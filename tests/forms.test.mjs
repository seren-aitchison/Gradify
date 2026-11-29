// Forms (kit/ui/forms.js), the learner's context (kit/data/context.js) and importing flashcards
// (kit/data/importer.js): the pure parts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dateShortcuts, timeShortcuts, nextQuarter, addMinutes, endOfTerm, problemWith, shows, putDraft, worthKeeping, ymd } from "../kit/ui/forms.js";
import { contextFrom, nextQuestion } from "../kit/data/context.js";
import { sniff, parseRows, guessMapping, toCards, duplicates, batches, fingerprint, splitDelimited } from "../kit/data/importer.js";

const WED = new Date(2026, 10, 25, 16, 7);   // Wednesday 25 November 2026, 16:07

test("date shortcuts: today, tomorrow, the weekend, next week; and deadlines further out, never before the minimum", () => {
  assert.deepEqual(dateShortcuts(WED), [["Today", "2026-11-25"], ["Tomorrow", "2026-11-26"], ["Saturday", "2026-11-28"], ["Next Monday", "2026-11-30"], ["In a week", "2026-12-02"]]);
  const sat = new Date(2026, 10, 28, 10);
  assert.equal(dateShortcuts(sat)[2][0], "Next Saturday"); assert.equal(dateShortcuts(sat)[2][1], "2026-12-05");
  assert.deepEqual(dateShortcuts(WED, { kind: "deadline" }).map(([l]) => l), ["In a week", "In 2 weeks", "In a month", "End of term", "In 3 months"]);
  assert.equal(ymd(endOfTerm(WED)), "2026-12-16");
  assert.ok(dateShortcuts(WED, { min: "2026-11-27" }).every(([, v]) => v >= "2026-11-27"));
});

test("time shortcuts: the next quarter hour, then common times not already past today", () => {
  assert.equal(nextQuarter(WED), "16:15"); assert.equal(nextQuarter(new Date(2026, 0, 1, 9, 0)), "09:15");
  assert.deepEqual(timeShortcuts(WED).map(([l]) => l), ["Now", "Evening", "Late"]);
  assert.deepEqual(timeShortcuts(WED, { day: "2026-11-26" }).map(([l, t]) => `${l} ${t}`), ["Now 16:15", "Morning 09:00", "Lunch 12:30", "After school 16:00", "Evening 19:00", "Late 21:00"]);
  assert.equal(addMinutes("23:50", 25), "23:59"); assert.equal(addMinutes("16:15", 45), "17:00");
});

test("friendly validation says what to do, not what went wrong", () => {
  assert.equal(problemWith({ label: "Goal", type: "text", value: "", required: true }), "Add a goal");
  assert.equal(problemWith({ label: "Area", type: "select-one", value: "", required: true }), "Choose an area");
  assert.equal(problemWith({ label: "When", type: "date", value: "", required: true }), "Choose a date");
  assert.equal(problemWith({ label: "Target (optional)", type: "number", value: "", required: false }), "");
  assert.equal(problemWith({ type: "number", value: "0", min: "1" }), "Use 1 or more");
  assert.equal(problemWith({ type: "number", value: "2.5", step: "1" }), "Use a whole number");
  assert.equal(problemWith({ type: "email", value: "sam@school" }), "That doesn't look like an email address: check for a missing @ or dot");
  assert.equal(problemWith({ type: "date", value: "2026-01-01", min: ymd(new Date()) }), "Choose today or a later date");
  assert.match(problemWith({ type: "text", value: "x".repeat(130), maxLength: 120 }), /120 characters at most \(this is 130\)/);
});

test("conditional fields: shown only when what they depend on applies", () => {
  assert.equal(shows("kind=habit", { kind: "habit" }), true);
  assert.equal(shows("kind=habit,counted", { kind: "tracked" }), false);
  assert.equal(shows("deadline", { deadline: "2026-12-01" }), true);
  assert.equal(shows("!deadline", { deadline: "" }), true);
  assert.equal(shows("days=1", { days: ["1", "3"] }), true);
  assert.equal(shows("kind=habit&!weekly", { kind: "habit", weekly: "" }), true);
});

test("drafts: kept newest first, only when something was written, and never forever", () => {
  const now = Date.now();
  let r = putDraft({}, "goal:new", { title: "Finish Contract Law" }, now - 15 * 864e5);
  r = putDraft(r, "plan:block", { title: "Revise" }, now);
  assert.deepEqual(Object.keys(r), ["plan:block"]);   // the 15-day-old one has gone
  assert.equal(worthKeeping({ title: "", area: "learning" }, { title: "", area: "learning" }), false);
  assert.equal(worthKeeping({ title: "Run 5k" }, { title: "" }), true);
  assert.equal(worthKeeping({ area: "health" }, { area: "learning" }), true);
});

test("the learner's context: known, inferred, and only the next question worth asking", () => {
  const recent = [{ site: "SciGradify", slug: "chemistry", course: "Chemistry", href: "/scigradify/chemistry/#/lesson/u08-02", t: 2 }, { site: "LawGradify", slug: "law", course: "Law", href: "/lawgradify/course/", t: 1 }];
  const c = contextFrom({ profile: { level: "school", goal: "exam" }, recent, subjectName: (s) => ({ SciGradify: "Biology, chemistry and physics" })[s] || s });
  assert.deepEqual([c.site, c.subject, c.course.slug, c.dailyMinutes], ["SciGradify", "Biology, chemistry and physics", "chemistry", 25]);
  assert.equal(c.inferred.site, "the course you studied last");
  assert.equal(nextQuestion(c).key, "examDate");
  assert.equal(nextQuestion(c, { dismissed: new Set(["examDate"]) }).key, "board");
  assert.equal(nextQuestion({ ...c, examDate: "2099-06-01", board: "aqa" }), null);
  // a course open now outranks the last one studied; a chosen qualification is named
  const here = contextFrom({ profile: { site: "LawGradify", level: "undergraduate", exam_date: "2099-01-01" }, learner: { curriculum: { qualification: "gb-eng-llb" } }, quals: { "gb-eng-llb": { name: "LLB", type: "degree" } }, here: { site: "LawGradify", course: { slug: "law", name: "Law" } } });
  assert.deepEqual([here.course.slug, here.qualification.kind, here.known.course], ["law", "university", "open now"]);
  assert.equal(nextQuestion(here), null);   // nothing needed: no questionnaire
  assert.equal(nextQuestion({ ...here, examDate: "2020-01-01" }).key, "examPassed");
});

test("importing: CSV with a header, Anki and Quizlet exports, and plain lines", () => {
  const csv = 'Front,Back,Tags\n"What is ATP?","The cell\'s energy currency",biology\n"Define osmosis","Water moving across a partially permeable membrane, ""down"" its gradient",biology\n';
  const f = sniff(csv, "cards.csv"); assert.equal(f.format, "csv");
  const rows = parseRows(csv, f), m = guessMapping(rows);
  assert.deepEqual([m.header, m.front, m.back, m.topic], [true, 0, 1, 2]);
  const { cards } = toCards(rows, m);
  assert.equal(cards.length, 2); assert.match(cards[1].back, /"down"/); assert.equal(cards[0].topic, "biology");
  const anki = "#separator:tab\n#html:true\nWhat is <b>DNA</b>?\tDeoxyribonucleic acid<br>a double helix\n";
  const af = sniff(anki); assert.equal(af.format, "anki");
  assert.deepEqual(toCards(parseRows(anki, af)).cards.map((c) => [c.front, c.back]), [["What is DNA?", "Deoxyribonucleic acid a double helix"]]);
  const quizlet = "mitosis\tcell division making two identical cells\nmeiosis\tcell division making four gametes\n";
  assert.equal(sniff(quizlet).format, "tsv"); assert.equal(toCards(parseRows(quizlet)).cards.length, 2);
  const lines = "- Capital of France - Paris\n- Capital of Spain - Madrid\n- Capital of Italy - Rome\n";
  assert.deepEqual(toCards(parseRows(lines)).cards.map((c) => c.back), ["Paris", "Madrid", "Rome"]);
  const qa = "Q: What is a cell?\nA: The basic unit of life\nQ: What is a tissue?\nA: Cells working together\n";
  assert.equal(toCards(parseRows(qa)).cards.length, 2);
  assert.deepEqual(splitDelimited('a,"b\nc"\n'), [["a", "b\nc"]]);
  // plain text keeps its symbols; a topic column keeps its whole name; a tags column gives its first tag
  const sym = toCards(parseRows("Front,Back,Topic\nIs 2 < 3 and 5 > 4?,Yes,Cell structure\n2+2,4,Cell division\n2-2,0,Cell division\n"));
  assert.deepEqual(sym.cards.map((c) => [c.front, c.topic]), [["Is 2 < 3 and 5 > 4?", "Cell structure"], ["2+2", "Cell division"], ["2-2", "Cell division"]]);
  assert.equal(duplicates(sym.cards, []).inFile.length, 0);
  assert.equal(toCards(parseRows("Front,Back,Tags\nA,B,bio cells\n")).cards[0].topic, "bio");
});

test("importing: lines left out say why, duplicates are found, and work is done in resumable batches", () => {
  const rows = parseRows("Front,Back\nOnly a question,\n,Only an answer\nWhat is ATP?,Energy\nwhat is atp,Energy again\nWhat is ADP?,Less energy\n");
  const { cards, skipped } = toCards(rows);
  assert.deepEqual(skipped.map((s) => [s.line, s.why]), [[2, "No answer"], [3, "No question"]]);
  const d = duplicates(cards, ["What is ADP?"]);
  assert.equal(d.inFile.length, 1); assert.equal(d.inFile[0].first, 4);
  assert.equal(d.already.length, 1);
  assert.deepEqual(d.keep(true).map((c) => c.front), ["What is ATP?"]);
  assert.deepEqual(d.keep(false).map((c) => c.front), ["What is ATP?", "What is ADP?"]);
  assert.deepEqual(batches([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.equal(fingerprint("a,b\n"), fingerprint("a,b"));
  assert.notEqual(fingerprint("a,b"), fingerprint("a,c"));
  assert.ok(guessMapping([["one"], ["two"]]).columns.length === 1);
});
