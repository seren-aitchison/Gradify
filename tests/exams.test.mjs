import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { timetableRows, specPapers, PLANS } from "../scripts/exams/aqa-exams.mjs";
import * as edexcel from "../scripts/exams/edexcel-exams.mjs";
import * as ocr from "../scripts/exams/ocr-exams.mjs";
import * as eduqas from "../scripts/exams/eduqas-exams.mjs";

const data = JSON.parse(await readFile(new URL("../data/exams/aqa-2027.json", import.meta.url), "utf8")).plans;

test("AQA timetable rows: code, name, length, date and session, stopping at the next qualification", () => {
  const t = `          Biology AS 7401
                       7401/1         Paper 1                                                                   1h 30m      13 May 2027            am
          Biology A-level 7402
                       7402/1         Paper 1                                                                   2h          07 June 2027           pm
                       7402/2         Paper 2                                                                   2h          14 June 2027           pm
                       7402/C         Non-exam assessment: Practical Endorsement                       9 & 10   Submit by   15 May 2027
          Business AS 7137 (new)
                       7137/1         Business 1                                                                1h 45m      14 May 2027            am`;
  assert.deepEqual(timetableRows(t, "Biology A-level 7402"), [
    { code: "7402/1", name: "Paper 1", duration: "2h", date: "2027-06-07", session: "pm" },
    { code: "7402/2", name: "Paper 2", duration: "2h", date: "2027-06-14", session: "pm" },
    { code: "7402/C", name: "Non-exam assessment: Practical Endorsement", nea: true, due: "2027-05-15" },
  ]);
});

test("spec papers: the full qualification's marks and weightings, not the AS ones", () => {
  const raw = "Paper 1\n• 75 marks\n• 50% of AS\nPaper 1\n• 91 marks\n• 35% of A-level\nPaper 2\n• 91 marks\n• 35% of A-level\nPaper 3\n• 78 marks\n• 30% of A-level\n";
  assert.deepEqual(specPapers(raw, "", "alevel").map((p) => [p.n, p.marks, p.weight]), [[1, 91, "35"], [2, 91, "35"], [3, 78, "30"]]);
});

test("every plan in the batch has its papers, dated in the 2027 summer series, with marks that add to 100%, and two linked AQA sources", () => {
  assert.deepEqual(Object.keys(data).sort(), Object.keys(PLANS).sort());
  for (const [plan, e] of Object.entries(data)) {
    assert.ok(e.papers.length >= 2, plan);
    for (const p of e.papers.filter((x) => !x.nea)) { assert.match(p.date, /^2027-0[56]-\d{2}$/, plan); assert.match(p.session, /^(am|pm)$/); assert.ok(p.weight, `${plan} ${p.code}: weighting`); }
    for (const p of e.papers.filter((x) => x.nea)) { assert.match(p.due, /^2027-0[456]-\d{2}$/, plan); assert.ok(p.weight, `${plan} ${p.code}: a non-exam assessment only with its share of the grade`); }
    const papers = [...new Map(e.papers.map((p) => [p.nea ? p.code : p.code.replace(/[A-Z]$/, ""), p])).values()];
    const total = papers.reduce((s, p) => s + Number(String(p.weight).replace("⅓", ".3333")), 0);
    assert.ok(Math.abs(total - 100) < 0.2, `${plan}: weightings add to ${total}`);   // AQA writes thirds as 33.3%
    assert.equal(e.sources.length, 2); for (const s of e.sources) assert.match(s.url, /^https:\/\/((www|filestore)\.aqa\.org\.uk|cdn\.sanity\.io\/files\/p28bar15)\//);   // AQA's sites, and the file store its new site serves documents from
  }
});

test("the study plan pages show their exams and link both sources", async () => {
  for (const plan of Object.keys(data)) {
    const html = await readFile(new URL(`../study-plan/${plan}/index.html`, import.meta.url), "utf8");
    assert.match(html, /<h2 id="exams">Your exams in June 2027<\/h2>[\s\S]*<h3>If you sit AQA /, plan);
    for (const s of data[plan].sources) assert.ok(html.includes(`href="${s.url}"`), `${plan}: links ${s.url}`);
  }
});

// ---------- Pearson Edexcel ----------
const pe = JSON.parse(await readFile(new URL("../data/exams/edexcel-2027.json", import.meta.url), "utf8")).plans;

test("Edexcel timetable rows: the subject view, each paper once, tiers kept, a wrapped name cut cleanly", () => {
  const t = `Monday 07 June          9BI0 01   Biology B                      Paper 1: Advanced Biochemistry, Microbiology and Genetics      Afternoon    1h 45m
Biology B                         9BI0 01    Paper 1: Advanced Biochemistry, Microbiology and Genetics      Monday 07 June     Afternoon    1h 45m
Biology B                         9BI0 03    Paper 3: General and Practical Principles in Biology           Friday 18 June      Morning     2h 30m
Computer Science      1CP2 02    Paper 2: Application of Computational Thinking (Onscreen using an    Wednesday 19 May    Morning    2h 00m
Mathematics           1MA1 1F    Paper 1 (Non-Calculator) Foundation Tier       Friday 14 May       Morning     1h 30m`;
  assert.deepEqual(edexcel.timetableRows(t, "9BI0"), [
    { code: "9BI0/01", name: "Paper 1: Advanced Biochemistry, Microbiology and Genetics", duration: "1h 45m", date: "2027-06-07", session: "pm" },
    { code: "9BI0/03", name: "Paper 3: General and Practical Principles in Biology", duration: "2h 30m", date: "2027-06-18", session: "am" },
  ]);
  assert.equal(edexcel.timetableRows(t, "1CP2")[0].name, "Paper 2: Application of Computational Thinking (on screen)");
  assert.deepEqual(edexcel.timetableRows(t, "1MA1").map((r) => [r.code, r.name, r.duration]), [["1MA1/1F", "Paper 1 (Non-Calculator)", "1h 30m"]]);
});

test("Edexcel spec papers: each paper's box, a shared box for papers listed together, the overview before the details", () => {
  const raw = "Paper 1: Pure Mathematics 1 (*Paper code: 9MA0/01)\nPaper 2: Pure Mathematics 2 (*Paper code: 9MA0/02)\nEach paper is:\n2-hour written examination\n33.33% of the qualification\n100 marks\nPaper 3: Statistics and Mechanics (*Paper code: 9MA0/03)\n2-hour written examination\n33.33% of the qualification\n100 marks\n"
    + "Paper 1: Foundations\n*Paper code: 9PS0/01\n35% of the\nSections A–D total 70 marks\nThe assessment consists of 90 marks.\nPaper 1\n*Paper code: 9PS0/01\n50% of the qualification\n10 marks\n";
  const s = edexcel.specPapers(raw);
  assert.deepEqual([...s], [["9MA0/01", { marks: 100, weight: "33.33" }], ["9MA0/02", { marks: 100, weight: "33.33" }], ["9MA0/03", { marks: 100, weight: "33.33" }], ["9PS0/01", { marks: 90, weight: "35" }]]);
});

test("every Edexcel plan has each paper's date, length, marks and weighting, adding to 100%, and two linked Pearson sources", () => {
  assert.deepEqual(Object.keys(pe).sort(), Object.keys(edexcel.PLANS).sort());
  for (const [plan, quals] of Object.entries(pe)) for (const e of quals) {
    assert.ok(e.papers.length >= 2, plan);
    for (const p of e.papers) { assert.match(p.date, /^2027-0[56]-\d{2}$/, plan); assert.match(p.session, /^(am|pm)$/); assert.match(p.duration, /^\d+h( \d+m)?$|^\d+m$/); assert.ok(p.marks > 0 && p.weight, `${plan} ${p.code}`); }
    const papers = [...new Map(e.papers.map((p) => [p.code.replace(/[A-Z]$/, ""), p])).values()];
    const total = papers.reduce((s, p) => s + Number(p.weight), 0);
    assert.ok(Math.abs(total - 100) < 0.02, `${plan}: weightings add to ${total}`);   // Pearson writes thirds as 33.33%
    assert.equal(e.sources.length, 2); for (const s of e.sources) assert.match(s.url, /^https:\/\/qualifications\.pearson\.com\/content\/dam\/pdf\//);
  }
});

test("the study plan pages show the Edexcel exams and link both sources", async () => {
  for (const [plan, quals] of Object.entries(pe)) {
    const html = await readFile(new URL(`../study-plan/${plan}/index.html`, import.meta.url), "utf8");
    for (const e of quals) {
      assert.ok(html.includes(`<h3>If you sit ${e.qualification.replace(/&/g, "&amp;")}</h3>`), `${plan}: ${e.qualification}`);
      for (const s of e.sources) assert.ok(html.includes(`href="${s.url}"`), `${plan}: links ${s.url}`);
    }
  }
});

// ---------- OCR ----------
const oc = JSON.parse(await readFile(new URL("../data/exams/ocr-2027.json", import.meta.url), "utf8")).plans;

test("OCR timetable rows: each paper once, Foundation and Higher papers at the same time as one paper", () => {
  const t = ` J560/01        Paper 1 (Foundation – calculator)                      1 h 30 min        Fri                     14 May am
 J560/02        Paper 2 (Foundation – non-calculator)                  1 h 30 min        Thu                     27 May am
 J560/04        Paper 4 (Higher – calculator)                          1 h 30 min        Fri                     14 May am
J560/01       Mathematics: Paper 1 (Foundation – calculator)               1 h 30 min   Friday      J198/01   Ancient History: Greece and Persia                        2h
 H240/01         Pure mathematics                                 2h           Wed                     26 May pm`;
  assert.deepEqual(ocr.timetableRows(t, "J560"), [
    { code: "J560/01", codes: ["J560/01", "J560/04"], name: "Paper 1 (Foundation) or Paper 4 (Higher), calculator", duration: "1h 30m", date: "2027-05-14", session: "am" },
    { code: "J560/02", name: "Paper 2 (Foundation – non-calculator)", duration: "1h 30m", date: "2027-05-27", session: "am" },
  ]);
  assert.deepEqual(ocr.timetableRows(t, "H240"), [{ code: "H240/01", name: "Pure mathematics", duration: "2h", date: "2027-05-26", session: "pm" }]);
});

test("OCR spec papers: the overview column's components, marks and shares in order, not marks in the prose", () => {
  const layout = `Assessment Overview
        Component 01 assesses content from Pure                         100 marks                      of total
        Mathematics in a single section of 100 marks.                   Paper 1 (01)                   33⅓%
        of approximately 50 marks each.                                 100 marks
                                                                       Paper 2 (02)*                    33 13– %
 Version 3.1 © Cambridge OCR 2026`;
  assert.deepEqual(ocr.specPapers(layout), { comps: ["01", "02"], marks: [100, 100], weights: ["33⅓", "33⅓"] });
});

test("every OCR plan has each paper's date, length, marks and weighting, adding to 100%, and two linked OCR sources", () => {
  assert.deepEqual(Object.keys(oc).sort(), Object.keys(ocr.PLANS).sort());
  for (const [plan, e] of Object.entries(oc)) {
    assert.ok(e.papers.length >= 2, plan);
    for (const p of e.papers) {
      if (!p.nea) { assert.match(p.date, /^2027-0[56]-\d{2}$/, plan); assert.match(p.session, /^(am|pm)$/); assert.match(p.duration, /^\d+h( \d+m)?$|^\d+m$/); }
      assert.ok(p.marks > 0 && p.weight, `${plan} ${p.code}`);
    }
    const total = e.papers.reduce((s, p) => s + Number(String(p.weight).replace("⅓", ".3333")), 0);
    assert.ok(Math.abs(total - 100) < 0.01, `${plan}: weightings add to ${total}`);
    assert.equal(e.sources.length, 2); for (const s of e.sources) assert.match(s.url, /^https:\/\/www\.ocr\.org\.uk\/Images\//);
  }
});

test("the study plan pages show the OCR exams and link both sources", async () => {
  for (const [plan, e] of Object.entries(oc)) {
    const html = await readFile(new URL(`../study-plan/${plan}/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`<h3>If you sit ${e.qualification}</h3>`), `${plan}: ${e.qualification}`);
    for (const s of e.sources) assert.ok(html.includes(`href="${s.url}"`), `${plan}: links ${s.url}`);
  }
});

// ---------- WJEC Eduqas ----------
const eq = JSON.parse(await readFile(new URL("../data/exams/eduqas-2027.json", import.meta.url), "utf8")).plans;

test("Eduqas timetable rows: components by code, a Higher paper beside its Foundation one as one paper", () => {
  const grid = [
    { code: "C300UA0-1", duration: "2h 15m", day: 14, month: "May", session: "am" },
    { code: "C300U10-1", duration: "2h 15m", day: 14, month: "May", session: "am" },
    { code: "C300U20-1", duration: "2h 15m", day: 27, month: "May", session: "am" },
    { code: "A400U20-1", duration: "2h", day: 14, month: "June", session: "pm" },
    { code: "A400U10-1", duration: "2h", day: 7, month: "June", session: "pm" },
  ];
  assert.deepEqual(eduqas.timetableRows(grid, "C300"), [
    { code: "C300U10-1", codes: ["C300U10-1", "C300UA0-1"], name: "Component 1 (Foundation or Higher tier)", duration: "2h 15m", date: "2027-05-14", session: "am" },
    { code: "C300U20-1", name: "Component 2", duration: "2h 15m", date: "2027-05-27", session: "am" },
  ]);
  assert.deepEqual(eduqas.timetableRows(grid, "A400").map((r) => [r.code, r.date]), [["A400U10-1", "2027-06-07"], ["A400U20-1", "2027-06-14"]]);
});

test("Eduqas spec papers: each component's weighting in order, with its marks only where printed beside it", () => {
  const raw = "Component 1: Physical\nWritten examination\n: 2 hours 30 minutes (120 marks)\n40% of qualification\nSection A: short answer questions – 15 marks\nComponent 2\nWritten examination: 2 hours\n33⅓ % of qualification\n100 marks\nComponent 3\n20% of qualification\nCandidates discuss a problem.\nLater: 40% of qualification\n";
  assert.deepEqual(eduqas.specPapers(raw, 3), [{ weight: "40", marks: 120 }, { weight: "33⅓", marks: 100 }, { weight: "20", marks: null }]);
});

test("every Eduqas plan has each paper's date, length and weighting, adding to 100%, and two linked Eduqas sources", () => {
  assert.deepEqual(Object.keys(eq).sort(), Object.keys(eduqas.PLANS).sort());
  for (const [plan, e] of Object.entries(eq)) {
    assert.ok(e.papers.length >= 2, plan);
    for (const p of e.papers) {
      if (!p.nea) { assert.match(p.date, /^2027-0[56]-\d{2}$/, plan); assert.match(p.session, /^(am|pm)$/); assert.match(p.duration, /^\d+h( \d+m)?$|^\d+m$/); }
      assert.ok(p.weight, `${plan} ${p.code}`);
    }
    const total = e.papers.reduce((s, p) => s + Number(String(p.weight).replace("⅓", ".3333")), 0);
    assert.ok(Math.abs(total - 100) < 0.01, `${plan}: weightings add to ${total}`);
    assert.equal(e.sources.length, 2); for (const s of e.sources) assert.match(s.url, /^https:\/\/www\.eduqas\.co\.uk\/media\//);
  }
});

test("the study plan pages show the Eduqas exams and link both sources", async () => {
  for (const [plan, e] of Object.entries(eq)) {
    const html = await readFile(new URL(`../study-plan/${plan}/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`<h3>If you sit ${e.qualification}</h3>`), `${plan}: ${e.qualification}`);
    for (const s of e.sources) assert.ok(html.includes(`href="${s.url}"`), `${plan}: links ${s.url}`);
  }
});
