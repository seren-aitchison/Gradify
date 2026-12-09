// The Quality Constitution, the curriculum coverage registry and the quality audit (docs/QUALITY-CONSTITUTION.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { scoreLesson as sharedScore, DIMENSIONS as SHARED_DIMS } from "../kit/quality/score.js";
import { lessonFromText } from "../kit/quality/lesson-text.js";
import { auditLesson, reportText, explainFix, TEACHER_DIMENSIONS } from "../kit/quality/teacher-report.js";
import { criteriaReport, reportHtml } from "../assets/audit-lesson.js";
import { ARTICLES, asText } from "../kit/quality/constitution.js";
import { check, coverageOf, summary, COURSES } from "../kit/curriculum/coverage.js";
import { scoreLesson, audit, summarise } from "../scripts/quality-audit.mjs";
import { parseNotes } from "../kit/course/notes.js";

test("the constitution: ten articles, and every agent gets the current text", () => {
  assert.equal(ARTICLES.length, 10);
  assert.equal(readFileSync(new URL("../department/constitution.txt", import.meta.url), "utf8").trim(), asText().trim(), "run npm run constitution");
  const roles = JSON.parse(readFileSync(new URL("../department/roles.json", import.meta.url), "utf8"));
  for (const r of ["verification", "learning-science", "accessibility", "personalisation", "visualisation", "outcomes", "safeguarding"]) assert.ok(roles[r]?.system_prompt, r);
  assert.match(readFileSync(new URL("../department/agent.py", import.meta.url), "utf8"), /f"\{CONSTITUTION\}/, "agents inherit it ahead of their role");
  const md = readFileSync(new URL("../docs/QUALITY-CONSTITUTION.md", import.meta.url), "utf8");
  for (const a of ARTICLES) assert.ok(md.includes(`**${a.title}**`), `the document has article ${a.id}`);
});

test("coverage: nothing is claimed as verified without evidence; the default is Gradify's own curriculum", () => {
  assert.deepEqual(check(), []);
  assert.deepEqual(check({ x: { serves: [{ q: "gcse", status: "verified" }] } }).length, 1);
  assert.equal(coverageOf("art").serves[0].status, "gradify");
  assert.equal(coverageOf("law").serves[0].status, "mapped");
  const s = summary(["law", "nursing", "art", "maths"]);
  assert.deepEqual(s, { verified: 0, mapped: 2, aligned: 1, gradify: 1 });
  for (const c of Object.values(COURSES)) for (const x of c.serves) if (x.status === "mapped") assert.ok(readFileSync(new URL(`../${x.evidence}`, import.meta.url), "utf8").includes("Verification status"), "a mapping says it isn't verified yet");
});

const GOOD = `## Osmosis
S: How water moves across membranes, and why cells swell or shrink in different solutions.
LV: Introductory · Foundation
PRE: Cell membranes
O: Define osmosis in terms of water potential
O: Predict what happens to a cell in a hypotonic solution
H: What osmosis is
P: Osmosis is the net movement of water across a partially permeable membrane. Water moves from higher water potential to lower water potential.
K: Water moves down a water potential gradient.
H: Cells in solutions
- In a hypotonic solution an animal cell swells and may burst.
- In a hypertonic solution it shrinks.
X: Predict what happens to a red blood cell placed in pure water.
> Pure water has a higher water potential than the cytoplasm.
> Water enters by osmosis, so the cell swells and bursts.
!: Saying "water moves to where there is less water" mixes up concentration and water potential.
T: Osmosis | net movement of water across a partially permeable membrane down a water potential gradient
T: Water potential | the tendency of water to move, measured in kPa
Q: What is osmosis? | Net movement of water across a partially permeable membrane down a water potential gradient
Q: What happens to an animal cell in a hypotonic solution? | It swells and may burst
Q: Which way does water move by osmosis? | From higher to lower water potential
Q: What unit is water potential measured in? | kPa
M1: What is osmosis? | Movement of water across a membrane | Movement of salt across a membrane | Active transport of ions by pumps | Diffusion of gases through the lungs | It's the movement of water across a partially permeable membrane.
M2: A plant cell is placed in a hypertonic solution. What happens? | It loses water and becomes flaccid | It gains water and becomes turgid | It bursts as water rushes in | It stays exactly the same size | Water leaves by osmosis, down the water potential gradient.
M3: Why do red blood cells burst in pure water but plant cells don't? | The cell wall resists the pressure | Plant cells have no cell membrane | Pure water has no water potential | Red cells have no cytoplasm inside | The cell wall stops the plant cell bursting.
SUM: Osmosis moves water down a water potential gradient.
SRC: Campbell Biology, 12th edition | secondary | 2020
SRC: OpenStax Biology 2e | secondary | 2023-06
EV: established | Osmosis is driven by water potential differences.`;
const POOR = `## Osmosis
P: Osmosis is a thing where water goes places in cells and it depends on lots of things and that is why it matters in biology and also in medicine and many other areas of study that people care about a great deal of the time.`;

test("scores: a well-built lesson scores high, a thin one low with specific fixes; accuracy is capped until reviewed", () => {
  const [g] = parseNotes(GOOD), [p] = parseNotes(POOR);
  const a = scoreLesson(g, { earlier: new Set(["cell membranes"]) }), b = scoreLesson(p, {});
  assert.ok(a.overall >= 85, `good lesson ${a.overall}`); assert.ok(b.overall <= 40, `poor lesson ${b.overall}`);
  assert.equal(a.scores.accuracy, 60, "not reviewed: capped at 60"); assert.ok(a.unverified);
  assert.ok(scoreLesson(g, { reviewed: true, earlier: new Set(["cell membranes"]) }).scores.accuracy > 60);
  for (const f of ["Add a worked example (X:)", "State at least two learning objectives (O:)", "Add check questions: at least three"]) assert.ok(b.fixes.includes(f), f);
  assert.ok(!a.fixes.length, a.fixes.join("; "));
});

test("the audit covers every written lesson and no course has dropped below its baseline (article 7)", async () => {
  const sum = summarise(await audit());
  assert.ok(sum.lessons > 9000);
  const base = JSON.parse(readFileSync(new URL("../docs/quality/baseline.json", import.meta.url), "utf8"));
  for (const c of sum.courses) if (base.courses[c.slug] != null) assert.ok(c.overall >= base.courses[c.slug] - 1, `${c.name}: ${base.courses[c.slug]} → ${c.overall}`);
});

// ---------- the teacher-facing "Audit a lesson" tool (tools/audit-a-lesson/, P12) ----------
const PLAN = `Lesson plan: Osmosis (Year 10 Biology, GCSE)

Today students learn how water moves across cell membranes and why animal cells swell or shrink in different solutions.

Learning objectives
- Students will be able to define osmosis in terms of water potential
- Students will be able to predict what happens to a cell in a hypotonic solution

Prior knowledge: Cell membranes and diffusion

Key vocabulary
- Osmosis: the net movement of water across a partially permeable membrane
- Water potential: the tendency of water to move, measured in kPa

Starter (10 mins)
Retrieval quiz on diffusion from last week.
- What is diffusion? Answer: The net movement of particles from high to low concentration.
- Why does diffusion stop at equilibrium? Answer: There is no concentration gradient left to drive it.

Main activity (30 mins)
Teacher models a worked example: a red blood cell placed in pure water. Water enters by osmosis because pure water has a higher water potential, so the cell swells and bursts.
Students then do a practical in pairs: potato cylinders in different sugar solutions, measuring mass change.
Common misconception: water moves to where there is less water. Correct this by talking about water potential, not concentration.

Assessment
- What happens to a plant cell in a hypertonic solution? Answer: It loses water and becomes flaccid.
- Explain why a red blood cell bursts in pure water but a plant cell does not. Answer: The cell wall resists the pressure.
- Calculate the percentage change in mass of a potato cylinder that goes from 2.0 g to 1.6 g.

Plenary
- Osmosis moves water down a water potential gradient.
- Cells swell in hypotonic solutions and shrink in hypertonic ones.

Sources: Campbell Biology, 12th edition (2020); OpenStax Biology 2e (2023).`;
const THIN = "Today we will do osmosis. I will talk about how water moves into and out of cells and the pupils will copy the notes from the board and then finish the textbook questions for homework if they did not manage to get them done during the lesson itself.";

test("one scorer: the build audit and the teacher tool use the same module, with the nine dimensions", () => {
  assert.equal(scoreLesson, sharedScore);
  assert.equal(SHARED_DIMS.length, 9);
  assert.deepEqual(SHARED_DIMS.map(([k]) => k), Object.keys(TEACHER_DIMENSIONS));
  const src = readFileSync(new URL("../scripts/quality-audit.mjs", import.meta.url), "utf8");
  assert.ok(!/const clamp|function scoreLesson/.test(src), "the audit script holds no copy of the scoring");
});

test("a pasted plan is read the way a teacher wrote it, and a well-built plan scores high", () => {
  const L = lessonFromText(PLAN);
  assert.equal(L.objectives.length, 2); assert.equal(L.terms.length, 2); assert.equal(L.prereq.length, 1);
  assert.equal(L.level, "Year 10"); assert.equal(L.tasks.length, 5); assert.equal(L.tasks.filter((q) => q.why).length, 4);
  assert.ok(L.blocks.some((b) => b.t === "ex") && L.blocks.some((b) => b.t === "pit"));
  assert.deepEqual(L.sources.map((s) => s.date), ["2020", "2023"]);
  const r = auditLesson(PLAN);
  assert.ok(r.ok && r.overall >= 85, `overall ${r.overall}`);
  assert.equal(r.dims.length, 9);
  assert.ok(r.dims.find((d) => d.key === "accuracy").score <= 60, "unreviewed: accuracy is capped at 60");
  assert.ok(r.unverified);
  const checked = auditLesson(PLAN, { reviewed: true });
  assert.ok(checked.dims.find((d) => d.key === "accuracy").score > 60 && !checked.unverified);
});

test("a thin plan scores low, and every low score is explained in plain words with a fix", () => {
  const r = auditLesson(THIN);
  assert.ok(r.ok && r.overall <= 45, `overall ${r.overall}`);
  for (const d of r.dims) { assert.ok(d.asks.length > 20, d.key); if (d.score < 60) assert.ok(d.meaning.length > 40, `${d.key} has an explanation`); }
  const low = r.dims.filter((d) => d.score < 60);
  assert.ok(low.length >= 5);
  for (const d of low) assert.ok(d.flags.length >= 1, `${d.key} has at least one suggested fix`);
  assert.ok(r.fixes.length >= 5);
  for (const f of r.fixes) { assert.ok(f.dim && f.plain.length > 20 && f.why.length > 10, f.plain); assert.doesNotMatch(f.plain, /\([A-Z!]+:\)/, "no authoring tags in a teacher's report"); }
  assert.equal(r.fixes[0].dim, r.dims.slice().sort((a, b) => a.score - b.score)[0].key, "weakest area first");
  const text = reportText(r);
  assert.match(text, /Overall \d+\/100/); assert.match(text, /no AI/); assert.match(text, /Accuracy is capped at 60/);
});

test("every fix the scorer can give has a plain-words explanation", () => {
  const fixes = new Set();
  const dense = `## X\nP: ${"word ".repeat(130)}\nM1: a? | right answer that is very very long indeed | no | no | no | because it is.\nSUM: x`;
  for (const L of [lessonFromText(PLAN), lessonFromText(THIN), parseNotes(dense)[0]]) for (const f of sharedScore(L, {}).fixes) fixes.add(f);
  for (const f of ["Teach every objective: 2 isn't clearly covered in the notes", "Shorten sentences: 31 words on average", "Split long paragraphs: 3 over 110 words", "Even out answer lengths: the right answer is the longest in 2", "Fix the notation or arithmetic errors the checker found", "Say how strong the evidence is (EV:)", "Date every source, so it can be rechecked", "Define terms where they're first used (T:)"]) fixes.add(f);
  assert.ok(fixes.size >= 15, `${fixes.size} fixes`);
  for (const f of fixes) { const e = explainFix(f); assert.ok(e.dim && e.why, `no explanation for: ${f}`); }
  assert.match(explainFix("Shorten sentences: 31 words on average").plain, /31 words/);
  assert.match(explainFix("Split long paragraphs: 1 over 110 words").plain, /1 long paragraph /);
});

test("too little text is asked for more, not scored", () => {
  const r = auditLesson("Osmosis lesson, do the worksheet.");
  assert.equal(r.ok, false); assert.match(r.reason, /at least 40 words/);
  assert.equal(auditLesson("").ok, false);
});

test("own criteria: each line is found or not found in the plan, by its words", () => {
  const c = criteriaReport("Students work in pairs\nHomework is set\nA worked example is modelled\n", PLAN);
  assert.deepEqual(c.rows.map((r) => r.covered), [true, false, true]);
  assert.equal(c.found, 2); assert.equal(c.total, 3);
  assert.deepEqual(criteriaReport("", PLAN).rows, []);
});

test("the report text never claims what it can't do, and pasted markup is escaped", () => {
  const html = reportHtml(auditLesson(PLAN));
  assert.match(html, /Accuracy is capped at 60/); assert.match(html, /not whether it is correct/);
  assert.ok(!reportHtml(auditLesson(`<img src=x onerror=alert(1)> ${THIN}`)).includes("<img"), "pasted markup is escaped");
});

test("it runs in the browser and sends nothing: no network calls in the scoring, reading or tool code", () => {
  for (const f of ["assets/audit-lesson.js", "kit/quality/score.js", "kit/quality/lesson-text.js", "kit/quality/teacher-report.js", "kit/quality/content-checks.js"]) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|import\s*\(\s*["']https?:/, `${f} makes no network call`);
    assert.doesNotMatch(src, /from\s+["']node:/, `${f} runs in a browser`);
  }
});

test("the tool page exists, says it is private and AI-free, claims no third-party rubric, and is in a sitemap", () => {
  const page = readFileSync(new URL("../tools/audit-a-lesson/index.html", import.meta.url), "utf8");
  assert.match(page, /<h1>Audit a lesson<\/h1>/);
  assert.match(page, /no AI/i); assert.match(page, /nothing you paste is sent anywhere/i);
  assert.match(page, /data-mod="audit-lesson"/); assert.match(page, /nine dimensions/i);
  assert.doesNotMatch(page, /Danielson|Lemov|\bUDL\b|Universal Design for Learning|Rosenshine/, "no framework is claimed by name");
  const map = readdirSync(new URL("../sitemaps/", import.meta.url)).map((f) => readFileSync(new URL(`../sitemaps/${f}`, import.meta.url), "utf8")).join("\n") + readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.ok(map.includes("/tools/audit-a-lesson/"), "listed in a sitemap");
});
