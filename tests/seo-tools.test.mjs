// The free planners, timers and writing tools on getgradify.com/tools/ (assets/tools-plan.js, assets/tools-write.js),
// the topic pages' quiz and export helpers (assets/topic.js) and what the browser remembers (assets/memory.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { cramPlan, deadlinePlan, timetable, studyHours, readingTime, prioritise, moduleNeed, gradeFor, convert, splitWords, growth, winterPlan, mistakeBreakdown, roomPhase, icsEvents, concentration, dilution, describe, magnification, phCalc, percentYield, atomEconomy, percentChange, hardyWeinberg, chiSquared, heatEnergy, sigFigs } from "../assets/tools-plan.js";
import { coverage, cite, essayOutline, presentationPlan, researchQuestions, litGroups, groupSplit, deconstruct, vivaQuestions, seminarPrep } from "../assets/tools-write.js";
import { options, quizSummary, cardsCsv, speakMinutes } from "../assets/topic.js";
import { streakOf, dueList, dayKey } from "../assets/memory.js";

const day = (s) => new Date(`${s}T00:00`);

test("cram planner: sleep comes off first, then four blocks in 40/30/20/10", () => {
  const p = cramPlan(48, ["a", "b", "c", "d"]);
  assert.equal(p.sleep, 16);
  assert.equal(p.study, 19.2);
  assert.deepEqual(p.blocks.map((b) => b.hours), [7.7, 5.8, 3.8, 1.9]);
  assert.ok(Math.abs(p.perTopic - 115.2) < 0.01);
});

test("deadline planner: finishes two days early, milestones in order, tight when close", () => {
  const p = deadlinePlan(day("2026-12-21"), 20, 5, day("2026-11-30"));
  assert.equal(p.span, 19);
  assert.equal(p.milestones.at(-1).by.getTime(), day("2026-12-21").getTime());
  for (let i = 1; i < p.milestones.length; i++) assert.ok(p.milestones[i].by >= p.milestones[i - 1].by);
  assert.ok(deadlinePlan(day("2026-12-03"), 10, 5, day("2026-11-30")).tight);
  assert.match(icsEvents([{ date: day("2026-12-01"), title: "Draft, done" }]), /DTSTART;VALUE=DATE:20261201\r\nSUMMARY:Draft  done/);
});

test("exam timetable: the close, heavy exam gets the first days; days stop at each exam", () => {
  const from = day("2026-12-01");
  const t = timetable([{ name: "Heavy", date: day("2026-12-05"), weight: 5, difficulty: 5 }, { name: "Light", date: day("2026-12-12"), weight: 1, difficulty: 1 }], from);
  assert.equal(t.days[0].exam, "Heavy");
  assert.ok(t.days.filter((d) => d.exam === "Heavy").every((d) => d.day < day("2026-12-05")));
  assert.deepEqual(timetable([{ name: "Past", date: day("2026-11-01") }], from).days, []);
});

test("study hours, reading time and the prioritiser", () => {
  assert.deepEqual(studyHours(36, 5, 2), { total: 65, weekly: 13 });
  const r = readingTime({ pages: 10, density: "textbook" });
  assert.equal(r.words, 4500); assert.equal(r.read, 22.5); assert.equal(r.total, 22.5 + 11.25 + 30);
  const p = prioritise([{ topic: "A", weight: 5, conf: 2 }, { topic: "B", weight: 2, conf: 2 }, { topic: "C", weight: 3, conf: 5 }, { topic: "" }]);
  assert.deepEqual([p.first.map((x) => x.topic), p.next.map((x) => x.topic), p.later.map((x) => x.topic)], [["A"], ["B"], ["C"]]);
});

test("module grade: marks banked, the exam mark needed, and done when all is in", () => {
  const m = moduleNeed([{ mark: "64", weight: "30" }, { mark: "55", weight: "20" }, { mark: "", weight: "" }], 60);
  assert.equal(m.banked, 30.2); assert.equal(m.left, 50); assert.ok(Math.abs(m.need - 59.6) < 1e-9);
  assert.equal(moduleNeed([{ mark: "70", weight: "100" }], 60).need, null);
});

test("grade boundaries, units and the dissertation split", () => {
  const b = [{ grade: "A", mark: "140" }, { grade: "B", mark: "118" }, { grade: "C", mark: "96" }];
  assert.deepEqual(gradeFor(137, b), { grade: "B", next: "A", toNext: 3 });
  assert.deepEqual(gradeFor(150, b), { grade: "A", next: null, toNext: 0 });
  assert.equal(gradeFor(50, b).grade, "below the lowest boundary");
  assert.ok(Math.abs(convert(25, "volume", "cm³ (mL)", "dm³ (L)").value - 0.025) < 1e-12);
  assert.ok(Math.abs(convert(1, "mass", "mg", "µg").value - 1000) < 1e-9);
  assert.equal(convert(1, "mass", "mg", "nope"), null);
  const s = splitWords(10000, "empirical");
  assert.equal(s.parts.reduce((a, p) => a + p.words, 0), 10000);
});

test("compound growth: fees always cost something, and nothing grows at 0%", () => {
  const g = growth({ start: 1000, monthly: 100, years: 20, rate: 5, fee: 1 });
  assert.equal(g.paid, 25000); assert.ok(g.gross > g.net && g.drag > 0);
  assert.equal(growth({ start: 100, monthly: 0, years: 5, rate: 0, fee: 0 }).net, 100);
});

test("winter plan, mistake log and the focus room's shared clock", () => {
  const w = winterPlan(day("2026-12-12"), day("2027-01-11"), 4);
  assert.equal(w.length, 30); assert.equal(w[0].kind, "rest"); assert.equal(w.at(-1).kind, "focus");
  assert.deepEqual(mistakeBreakdown([{ reason: "misread" }, { reason: "misread" }, { reason: "forgot" }, { reason: "concept" }])[0], { reason: "misread", count: 2, share: 50 });
  const hour = Date.UTC(2026, 10, 23, 14, 0, 0);
  assert.equal(roomPhase(hour + 23 * 60e3).phase, "focus");
  assert.equal(roomPhase(hour + 23 * 60e3).left, 27 * 60e3);
  assert.equal(roomPhase(hour + 55 * 60e3).phase, "break");
});

test("syllabus and mark-scheme coverage: word matching, with stems", () => {
  const r = coverage("Describe the structure of DNA\nExplain enzyme denaturation\nOutline mitosis", "DNA is a double helix structure. Enzymes are denatured by heat.");
  assert.deepEqual(r.map((x) => x.covered), [true, true, false]);
  assert.deepEqual(r[2].miss, ["mitosis"]);
});

test("references: Harvard, APA, Vancouver and IEEE, with in-text forms", () => {
  const f = { authors: "Roediger, Henry L; Karpicke, Jeffrey D", year: "2006", title: "Test-enhanced learning", source: "Psychological Science", volume: "17", issue: "3", pages: "249-255", doi: "10.1111/j.1467-9280.2006.01693.x" };
  assert.equal(cite("harvard", "journal", f).intext, "(Roediger and Karpicke, 2006)");
  assert.match(cite("harvard", "journal", f).ref, /^Roediger, H\. L\. and Karpicke, J\. D\. \(2006\) 'Test-enhanced learning', \*Psychological Science\*, 17\(3\), pp\. 249-255\./);
  assert.equal(cite("apa", "journal", f).intext, "(Roediger & Karpicke, 2006)");
  assert.match(cite("apa", "journal", f).ref, /\(2006\)\. Test-enhanced learning\. \*Psychological Science\*, \*17\*\(3\), 249-255\. https:\/\/doi\.org\//);
  assert.match(cite("vancouver", "journal", f).ref, /^Roediger HL, Karpicke JD\. Test-enhanced learning\. Psychological Science\. 2006;17\(3\):249-255\./);
  assert.match(cite("ieee", "journal", f).ref, /^\[1\] H\. L\. Roediger and J\. D\. Karpicke, "Test-enhanced learning,"/);
  assert.equal(cite("apa", "book", { authors: "A, B; C, D; E, F", year: "2020", title: "T" }).intext, "(A et al., 2020)");
});

test("references: MLA 9 and Chicago 18 (notes and bibliography)", () => {
  const f = { authors: "Roediger, Henry L; Karpicke, Jeffrey D", year: "2006", title: "Test-enhanced learning", source: "Psychological Science", volume: "17", issue: "3", pages: "249-255", doi: "10.1111/j.1467-9280.2006.01693.x" };
  assert.equal(cite("mla", "journal", f).ref, 'Roediger, Henry L., and Jeffrey D. Karpicke. "Test-enhanced learning." *Psychological Science*, vol. 17, no. 3, 2006, pp. 249-255. https://doi.org/10.1111/j.1467-9280.2006.01693.x.');
  assert.equal(cite("mla", "journal", f).intext, "(Roediger and Karpicke)");
  assert.equal(cite("mla", "book", { authors: "A, Bo; C, Di; E, Fa", year: "2020", title: "T", publisher: "P", edition: "2nd" }).ref, "A, Bo, et al. *T*. 2nd ed., P, 2020.");
  const c = cite("chicago", "journal", f);
  assert.equal(c.ref, 'Roediger, Henry L., and Jeffrey D. Karpicke. "Test-enhanced learning." *Psychological Science* 17, no. 3 (2006): 249-255. https://doi.org/10.1111/j.1467-9280.2006.01693.x.');
  assert.equal(c.intext, 'Henry L. Roediger and Jeffrey D. Karpicke, "Test-enhanced learning," *Psychological Science* 17, no. 3 (2006).');
  assert.equal(c.label, "First footnote");
  assert.equal(cite("chicago", "book", { authors: "Smith, Jo", year: "2019", title: "T", place: "London", publisher: "P" }).ref, "Smith, Jo. *T*. London: P, 2019.");
});

test("essay, presentation, research question, literature review, group split and question deconstructor", () => {
  const o = essayOutline("Q", 2000, "T", 3);
  assert.equal(o.length, 6); assert.ok(Math.abs(o.reduce((a, p) => a + p.words, 0) - 2000) <= 30);
  const p = presentationPlan(10, ["a", "b", "c"]);
  assert.equal(p.words, 1300); assert.equal(p.slides.length, 5); assert.equal(p.slides[1].words, Math.round(p.slides[1].mins * 130));
  assert.match(researchQuestions({ topic: "X", population: "P", comparison: "C", outcome: "O" }).options[1].q, /^In P, does X compared with C change O\?$/);
  assert.equal(researchQuestions({}).finer.length, 5);
  const g = litGroups([{ who: "A", stance: "agree" }, { who: "B", stance: "method" }, { who: "C", stance: "gap" }, { who: "", claim: "" }]);
  assert.deepEqual([g.agree.length, g.tension.length, g.gap.length], [1, 1, 1]);
  const s = groupSplit(["A", "B"], [{ task: "x", hours: 5 }, { task: "y", hours: 3 }, { task: "z", hours: 3 }], day("2026-12-31"), day("2026-12-01"));
  assert.deepEqual(s.load.map((m) => m.hours), [5, 6]); assert.equal(s.checkpoints.length, 3);
  const d = deconstruct("Evaluate the use of beta-blockers.", 8);
  assert.equal(d.command, "evaluate"); assert.equal(d.time, 9.6);
  assert.equal(deconstruct("Calculate the moles in 25 cm3", 2).command, "calculate");
  assert.equal(Object.keys(vivaQuestions()).length, 3);
  assert.equal(seminarPrep().points.length, 3);
});

test("topic pages: quiz options keep every answer, guesses count as gaps, CSV escapes quotes", () => {
  const m = { q: "Q?", right: "R", wrong: ["A", "B", "C"] };
  assert.deepEqual([...options(m)].sort(), ["A", "B", "C", "R"]);
  assert.deepEqual(options(m, 3), options(m, 3), "stable for the same seed");
  assert.deepEqual(quizSummary([{ ok: true, guessed: true }, { ok: true }, { ok: false }]), { right: 2, of: 3, lucky: 1, solid: 1 });
  assert.equal(cardsCsv([['say "hi", now', "b\nc"]]), '"say ""hi"", now","b c"\n');
  assert.equal(speakMinutes("w ".repeat(260)), 2);
});

test("memory: the streak counts back from today or yesterday, and due reviews come lowest confidence first", () => {
  const t = day("2026-11-23"), k = (n) => dayKey(new Date(t.getTime() - n * 864e5));
  assert.equal(streakOf([k(0), k(1), k(2), k(4)], t), 3);
  assert.equal(streakOf([k(1), k(2)], t), 2);
  assert.equal(streakOf([k(3)], t), 0);
  const due = dueList({ "/a": { due: "2026-11-20", level: "strong" }, "/b": { due: "2026-11-22", level: "low" }, "/c": { due: "2026-12-01", level: "low" } }, "2026-11-23");
  assert.deepEqual(due.map((x) => x.path), ["/b", "/a"]);
});

test("science calculators: concentration, dilution, standard deviation and magnification match textbook answers", () => {
  const c = concentration({ mass: "10.6", mr: "106", volume: "500" });
  assert.ok(Math.abs(c.moles - 0.1) < 1e-12 && Math.abs(c.molar - 0.2) < 1e-12 && Math.abs(c.gPerDm3 - 21.2) < 1e-9);
  assert.equal(concentration({ mass: "5", mr: "0", volume: "100" }), null);
  const d = dilution({ c1: "1.0", v1: "", c2: "0.25", v2: "250" });
  assert.equal(d.solved, "v1"); assert.equal(d.value, 62.5);
  assert.equal(dilution({ c1: "1", v1: "", c2: "", v2: "250" }), null, "two blanks can't be solved");
  assert.equal(dilution({ c1: "2", v1: "10", c2: "", v2: "40" }).value, 0.5);
  const s = describe("2, 4, 4, 4, 5, 5, 7, 9");
  assert.equal(s.mean, 5); assert.equal(s.sdPop, 2); assert.ok(Math.abs(s.sd - Math.sqrt(32 / 7)) < 1e-12); assert.equal(s.median, 4.5);
  assert.equal(describe("7"), null);
  assert.equal(magnification({ image: "50", imageUnit: "mm", actual: "100", actualUnit: "µm", mag: "" }).mag, 500);
  const a = magnification({ image: "36", imageUnit: "mm", actual: "", actualUnit: "µm", mag: "1500" });
  assert.equal(a.solved, "actual"); assert.equal(a.actual, 24);
  assert.equal(magnification({ image: "", imageUnit: "mm", actual: "2", actualUnit: "µm", mag: "400" }).image, 0.8);
  assert.equal(magnification({ image: "1", actual: "1", mag: "1" }), null, "all three given: nothing to solve");
});

test("more calculators: pH, yields, percentage change, Hardy-Weinberg, chi-squared, Q = mcΔT, significant figures", () => {
  assert.equal(phCalc({ kind: "h", value: "0.01" }).ph, 2);
  assert.ok(Math.abs(phCalc({ kind: "oh", value: "0.05" }).ph - 12.69897) < 1e-4);
  assert.equal(phCalc({ kind: "h", value: "0" }), null);
  assert.ok(Math.abs(percentYield({ actual: "18.4", theoretical: "23.0" }).pct - 80) < 1e-9);
  assert.ok(Math.abs(atomEconomy({ desired: "56", total: "100" }).pct - 56) < 1e-9);
  assert.equal(atomEconomy({ desired: "120", total: "100" }), null, "product can't outweigh the reactants");
  assert.equal(percentChange({ from: "80", to: "100" }).pct, 25);
  assert.equal(percentChange({ from: "0", to: "5" }), null);
  const hw = hardyWeinberg({ recessivePct: "0.04" });
  assert.ok(Math.abs(hw.q - 0.02) < 1e-12 && Math.abs(hw.pq2 - 0.0392) < 1e-12);
  const c = chiSquared({ observed: "315, 108, 101, 32", expected: "312.75, 104.25, 104.25, 34.75" });
  assert.equal(c.df, 3); assert.equal(c.crit, 7.815); assert.equal(c.significant, false); assert.ok(Math.abs(c.chi - 0.470) < 1e-3);
  assert.equal(chiSquared({ observed: "30, 10", expected: "" }).chi, 10, "equal split: (30−20)²/20 + (10−20)²/20 = 10");
  assert.equal(chiSquared({ observed: "30, 10", expected: "" }).significant, true);
  assert.equal(heatEnergy({ q: "", m: "0.5", c: "900", dt: "30" }).value, 13500);
  assert.equal(heatEnergy({ q: "84000", m: "2", c: "", dt: "10" }).value, 4200);
  assert.equal(sigFigs({ value: "0.0045678", sf: "3" }).rounded, "0.00457");
  assert.equal(sigFigs({ value: "34567", sf: "2" }).rounded, "35000");
});

test("new calculators: UCAS points, formula mass, empirical formula, balancing, speed and Ohm's law give textbook answers", async () => {
  const m = await import("../assets/tools-plan.js");
  const src = (await import("node:fs")).readFileSync(new URL("../scripts/seo/tools2.mjs", import.meta.url), "utf8");
  const page = JSON.parse(src.match(/const UCAS_TABLE = (\{.*?\});/)[1].replace(/([{,]\s*)([A-Za-z]+)\s*:/g, '$1"$2":'));
  assert.deepEqual(page, m.UCAS, "the page's grade list matches the calculator's table");
  assert.equal(m.ucasPoints(["A level|A", "A level|A", "A level|A"]).total, 144);
  assert.equal(m.ucasPoints(["A level|A*", "A level|A", "A level|B", "EPQ|A", "", "Nonsense|Z"]).total, 168);
  assert.equal(m.formulaMass({ formula: "H2O" }).mr, 18);
  assert.equal(m.formulaMass({ formula: "Ca(OH)2" }).mr, 74);
  assert.equal(m.formulaMass({ formula: "CuSO4.5H2O" }).mr, 249.5);
  assert.equal(m.formulaMass({ formula: "(NH4)2SO4" }).mr, 132);
  assert.equal(m.formulaMass({ formula: "C₆H₁₂O₆" }).mr, 180);
  assert.deepEqual(m.formulaMass({ formula: "Qx2" }).unknown, ["Qx"]);
  assert.equal(m.formulaMass({ formula: "Ca(OH" }), null);
  const e = m.empiricalFormula({ elements: [{ el: "C", value: 40 }, { el: "H", value: 6.7 }, { el: "O", value: 53.3 }], mr: 180 });
  assert.equal(e.formula, "CH₂O"); assert.equal(e.molecular, "C₆H₁₂O₆");
  assert.equal(m.empiricalFormula({ elements: [{ el: "Fe", value: 72.4 }, { el: "O", value: 27.6 }] }).formula, "Fe₃O₄");
  assert.equal(m.empiricalFormula({ elements: [{ el: "Mg", value: 0.24 }, { el: "O", value: 0.16 }] }).formula, "MgO");
  const b = (q) => m.balanceEquation({ equation: q });
  assert.equal(b("Fe + O2 -> Fe2O3").balanced, "4Fe + 3O₂ → 2Fe₂O₃");
  assert.equal(b("C3H8 + O2 → CO2 + H2O").balanced, "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O");
  assert.equal(b("KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2").balanced, "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 8H₂O + 5Cl₂");
  assert.equal(b("Al+CuSO4->Al2(SO4)3+Cu").balanced, "2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu");
  assert.equal(b("2H2 + O2 -> 2H2O").balanced, "2H₂ + O₂ → 2H₂O");
  assert.match(b("H2O -> H2O2").error, /can't be balanced/);
  assert.match(b("Na + Cl2 -> NaCl + O2").error, /only one side/);
  assert.match(b("H2 + O2 -> H2O2 + H2O").error, /more than one way/);
  assert.match(b("H2 + O2").error, /arrow/);
  assert.ok(Math.abs(m.speedDistanceTime({ distance: 100, time: 9.58 }).ms - 10.438) < 0.001);
  assert.equal(m.speedDistanceTime({ speed: 70, speedUnit: "km/h", time: 30, timeUnit: "min" }).km, 35);
  assert.equal(m.speedDistanceTime({ speed: 10, distance: 100, time: 10 }), null);
  assert.deepEqual(m.ohmsLaw({ voltage: 12, resistance: 4 }), { find: "current", V: 12, I: 3, R: 4, P: 36 });
  assert.equal(m.ohmsLaw({ current: 0.5, resistance: 460 }).V, 230);
});

test("revision timetable generator: hard and close subjects get more, a final review the evening before, nothing after an exam", async () => {
  const m = await import("../assets/tools-plan.js");
  const d = (s) => new Date(`${s}T00:00`), from = d("2027-04-26");
  const r = m.revisionTimetable({ subjects: [{ name: "Biology", date: d("2027-05-14"), difficulty: 4 }, { name: "Maths", date: d("2027-05-20"), difficulty: 3 }, { name: "History", date: d("2027-05-10"), difficulty: 2 }], from, weekdayMins: 90, weekendMins: 180, blockMins: 45, restDay: 0 });
  const by = Object.fromEntries(r.bySubject.map((x) => [x.name, x.blocks]));
  assert.ok(by.Biology > by.History, "harder subject gets more time");
  const blocks = r.days.flatMap((x) => x.blocks.map((b) => ({ ...b, day: x.day })));
  for (const [name, date] of [["Biology", "2027-05-14"], ["Maths", "2027-05-20"], ["History", "2027-05-10"]]) {
    assert.ok(blocks.filter((b) => b.subject === name).every((b) => b.day < date), `${name}: nothing on or after the exam`);
    assert.equal(blocks.find((b) => b.subject === name).kind, "Learn");
  }
  assert.equal(r.days.find((x) => x.day === "2027-05-09").rest, false, "no rest day the day before an exam");
  assert.equal(r.days.find((x) => x.day === "2027-05-09").blocks[0].kind, "Final review");
  assert.equal(r.days.find((x) => x.day === "2027-05-02").rest, true);
  assert.equal(r.days.find((x) => x.day === "2027-04-27").blocks.length, 2, "1½ hours fits two 45-minute blocks");
  assert.ok(r.days.every((x) => x.blocks.every((b, i) => i === 0 || b.start_min >= x.blocks[i - 1].end_min)), "blocks don't overlap");
  assert.equal(m.revisionTimetable({ subjects: [{ name: "Past", date: d("2020-01-01") }], from }), null);
});

test("chemistry, maths and biology calculators: moles, titration, quadratics, Punnett squares, Lincoln and Simpson's indexes", async () => {
  const m = await import("../assets/tools-plan.js");
  assert.equal(m.moles({ find: "moles", mass: "10", formula: "CaCO3" }).n, 0.1);
  assert.ok(Math.abs(m.moles({ find: "gas", volume: "1.2", formula: "CO2" }).m - 2.2) < 1e-9);
  const t = m.titration({ titres: "25.60, 24.45, 24.50, 24.40", cTitrant: "0.100", vAnalyte: "25", ratioAnalyte: "1", ratioTitrant: "2" });
  assert.deepEqual(t.used, [24.4, 24.45, 24.5]); assert.ok(Math.abs(t.conc - 0.0489) < 1e-9);
  assert.deepEqual(m.quadratic({ a: 2, b: 3, c: -2 }).exact, ["-2", "1/2"]);
  assert.equal(m.quadratic({ a: 1, b: 2, c: -1 }).surd, "(-2 ± √8) / 2");
  assert.equal(m.quadratic({ a: 1, b: -4, c: 4 }).real, 1);
  assert.deepEqual(m.quadratic({ a: 1, b: 2, c: 5 }).complex, { re: -1, im: 2 });
  assert.equal(m.quadratic({ a: 0, b: 2, c: 5 }), null);
  assert.deepEqual(m.punnett({ p1: "Aa", p2: "Aa" }).phenotypes, [["A_", 3], ["aa", 1]]);
  assert.deepEqual(m.punnett({ p1: "AaBb", p2: "AaBb" }).phenotypes.map((x) => x[1]), [9, 3, 3, 1]);
  assert.equal(m.punnett({ p1: "Ab", p2: "Aa" }), null);
  assert.equal(m.lincoln({ first: 64, second: 50, marked: 8 }).N, 400);
  assert.equal(m.lincoln({ first: 10, second: 5, marked: 6 }), null);
  assert.ok(Math.abs(m.simpson({ counts: "10, 10, 10" }).D - 0.6897) < 1e-4);
  assert.ok(Math.abs(m.simpson({ counts: "28 2 1" }).D - 0.1849) < 1e-4);
});

test("references: an organisation as author is kept whole, in every style", () => {
  const w = { authors: "Nursing and Midwifery Council", year: "2018", title: "The Code", url: "https://www.nmc.org.uk/standards/code/", accessed: "6 December 2026" };
  assert.equal(cite("harvard", "web", w).intext, "(Nursing and Midwifery Council, 2018)");
  assert.match(cite("harvard", "web", w).ref, /^Nursing and Midwifery Council \(2018\) \*The Code\*\. Available at:/);
  assert.match(cite("apa", "web", w).ref, /^Nursing and Midwifery Council\. \(2018\)\./);
  assert.equal(cite("mla", "web", w).intext, "(Nursing and Midwifery Council)");
  // people joined with "and" are still two people
  assert.equal(cite("harvard", "book", { authors: "Smith, J and Jones, K", year: "2020", title: "T" }).ref, "Smith, J. and Jones, K. (2020) *T*.");
});

// each calculator's "Learn the method" lesson (scripts/seo/tools2.mjs TOOL_LESSONS) is a real lesson, with that title, in
// that unit of that course, and the built tool page links to it and to the subject's practice questions
test("every tool lesson link points at a real lesson, and the page shows it", async () => {
  const { TOOL_LESSONS } = await import("../scripts/seo/tools2.mjs");
  const { courses } = await import("../scripts/seo/programmatic.mjs");
  const { readFileSync, existsSync } = await import("node:fs");
  const all = await courses();
  for (const [slug, L] of Object.entries(TOOL_LESSONS)) {
    const c = all.find((x) => x.slug === L.slug), u = c?.units.find((x) => x.id === L.unit[0]), l = u?.lessons.find((x) => x.id === L.lesson[0]);
    assert.ok(l, `${slug}: ${L.slug}/${L.unit[0]}/${L.lesson[0]} exists`);
    assert.equal(c.page, L.page, `${slug}: course page`); assert.equal(c.name, L.course); assert.equal(u.title, L.unit[1]); assert.equal(l.title, L.lesson[1], `${slug}: lesson title`);
    const html = readFileSync(new URL(`../tools/${slug}/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`href="${L.page}#/lesson/${L.lesson[0]}"`), `${slug}: links its lesson`);
    assert.ok(html.includes(`href="/questions/${L.slug}/"`) && existsSync(new URL(`../questions/${L.slug}/index.html`, import.meta.url)), `${slug}: links real practice questions`);
  }
});

// the reference tables' "Learn it properly" lessons (scripts/seo/ws8.mjs REF_LESSONS) are real, and the pages link them
test("every reference page lesson link points at a real lesson, and the page shows it", async () => {
  const { REF_LESSONS } = await import("../scripts/seo/ws8.mjs");
  const { courses } = await import("../scripts/seo/programmatic.mjs");
  const { readFileSync, existsSync } = await import("node:fs");
  const all = await courses();
  for (const [slug, L] of Object.entries(REF_LESSONS)) {
    const c = all.find((x) => x.slug === L.slug), u = c?.units.find((x) => x.id === L.unit[0]), l = u?.lessons.find((x) => x.id === L.lesson[0]);
    assert.ok(l, `${slug}: ${L.slug}/${L.unit[0]}/${L.lesson[0]} exists`);
    assert.equal(c.page, L.page); assert.equal(c.name, L.course); assert.equal(u.title, L.unit[1]); assert.equal(l.title, L.lesson[1], `${slug}: lesson title`);
    const html = readFileSync(new URL(`../reference/${slug}/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`href="${L.page}#/lesson/${L.lesson[0]}"`), `${slug}: links its lesson`);
    assert.ok(html.includes(`href="/topics/${L.slug}/${L.unit[0]}/"`) && existsSync(new URL(`../topics/${L.slug}/${L.unit[0]}/index.html`, import.meta.url)), `${slug}: links its unit`);
    assert.ok(html.includes(`href="/questions/${L.slug}/"`) && existsSync(new URL(`../questions/${L.slug}/index.html`, import.meta.url)), `${slug}: links real practice questions`);
  }
});
