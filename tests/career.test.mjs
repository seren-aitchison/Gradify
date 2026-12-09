// The Career card (packet P40): evidence-based story drafts, the Interview Mirror's fallback when Gradify AI isn't
// available, and the narrow Reverse Verification (a role's needs against the learner's own record).
import { test } from "node:test";
import assert from "node:assert/strict";
import { careerEvidence, QUESTIONS, draftStory, storyText, seconds, unsupported, savedStory, evidenceFor } from "../kit/cards/career/stories.js";
import { answerFeedback, localTurn, nextQuestion, mirrorPayload, mirrorTurn } from "../kit/cards/career/mirror.js";
import { parseNeeds, roleMatch } from "../kit/cards/career/roles.js";
import { careerFace, CAREER_ON } from "../kit/cards/career/index.js";
import { cardStates, CARDS } from "../kit/cards/registry.js";
import { buildRequest, checkReply, DAILY } from "../kit/assess/tutor.js";

const D = (y, m, d) => new Date(y, m - 1, d, 12).getTime();
const NOW = D(2026, 12, 9);
const attempts = Array.from({ length: 40 }, (_, i) => ({ at: new Date(D(2026, 9, 1) + Math.floor(i / 10) * 864e5 + i * 6e4).toISOString(), subject: "law", score: i % 5 ? 1 : 0, question: { id: `q${i}` }, marking: { method: "auto", status: "final" }, context: "quiz" }));
const ev = [
  ...Array.from({ length: 12 }, (_, i) => ({ at: D(2026, 9, 1) + i * 5 * 864e5, type: "drill_completed", grade: "self", title: "Review", metrics: { items: 20 } })),
  { at: D(2026, 10, 1), type: "pack_completed", grade: "self", title: "Contract law", metrics: { items: 30, checked: true } },
];
const items = careerEvidence({ ev, attempts, names: { law: "Law" }, quals: [{ id: "q1", kind: "a_level", subject: "Biology", grade: "A", status: "achieved", awarded: "2026-08-13" }],
  imported: [{ id: "urn:x", title: "Peer Mentor", says: "Mentored two Year 12 students.", issuer: { name: "Northfield" }, trust: "unverified", grade: "self", label: "Not verified" }], now: NOW });

test("the record as evidence: each item says how it was proven", () => {
  const by = Object.fromEntries(items.map((i) => [i.id, i]));
  assert.equal(by["assessed:law"].grade, "assessment"); assert.equal(by["assessed:law"].gradeLabel, "Verified by assessment"); assert.ok(by["assessed:law"].verified);
  assert.equal(by.sessions.grade, "self"); assert.ok(!by.sessions.verified, "flashcard reviews are self-reported");
  assert.equal(by.packs.grade, "self"); assert.match(by.packs.line, /1 checked against the notes/);
  assert.match(by["qual:q1"].line, /typed in by me/);
  assert.deepEqual(by["import:urn:x"].competencies, ["people"]);
});

test("a STAR draft: only what the record shows, each claim linked to its evidence and grade, prompts for the rest", () => {
  const s = draftStory("analysis", items);
  assert.equal(s.question, QUESTIONS[0].q);
  const claims = s.parts.filter((p) => !p.prompt);
  assert.ok(claims.length >= 2);
  for (const c of claims) { assert.ok(items.some((i) => i.id === c.evidence), "every claim links to an evidence item"); assert.ok(c.gradeLabel); }
  assert.deepEqual(s.parts.map((p) => p.part), ["situation", "task", "action", "result", "reflection"]);
  assert.equal(s.parts[0].text, "I was studying Law.");
  assert.match(s.parts.find((p) => p.part === "result").text, /accuracy was 80%/);
  assert.ok(s.parts.find((p) => p.part === "task").prompt, "the learner says what they had to do");
  assert.ok(!/\[/.test(storyText(s)), "prompts aren't read out");
  // nothing to go on: all prompts, nothing invented
  const empty = draftStory("people", []);
  assert.ok(empty.parts.every((p) => p.prompt)); assert.equal(storyText(empty), "");
  assert.throws(() => draftStory("nope", items), /Unknown question/);
  assert.equal(seconds("word ".repeat(150)), 60);
});

test("edits: a rewritten sentence is the learner's own; figures the record doesn't show are flagged", () => {
  const s = draftStory("analysis", items), i = s.parts.findIndex((p) => p.part === "result");
  const saved = savedStory(s, { [i]: "My accuracy was 98%, and I got 2 friends revising too, in 2026." }, NOW);
  assert.equal(saved.parts[i].evidence, null); assert.equal(saved.parts[0].evidence, "assessed:law");
  assert.deepEqual(unsupported(saved.parts[i].text, items), ["98"], "98% isn't in the record; small counts and years are fine");
  assert.deepEqual(unsupported("80% across 40 marked answers", items), []);
});

test("the Mirror without AI: real questions, feedback on structure and evidence, never a score", () => {
  const first = localTurn({ items, turns: [] });
  assert.equal(first.feedback, ""); assert.ok(QUESTIONS.some((q) => q.q === first.next)); assert.equal(first.local, true);
  const turns = [{ role: "interviewer", text: first.next }, { role: "learner", text: "I like law." }];
  const t = localTurn({ items, turns });
  assert.match(t.feedback, /quite short/); assert.match(t.feedback, /result/); assert.match(t.feedback, /Your record could back this up/);
  assert.notEqual(t.next, first.next, "a new question");
  assert.doesNotMatch(JSON.stringify(t), /score|rank|out of 10|I noticed/i);
  const good = answerFeedback("I was revising Law for my exam and kept getting contract questions wrong. I planned short sessions and answered 40 marked questions over four days. In the end my accuracy was 80%, which meant I went into the mock calmly and knew where my gaps were.", items);
  assert.ok(good.used.includes("assessed:law")); assert.equal(good.suggest, null);
  assert.match(good.points.join(" "), /clear action and a result/);
  assert.match(answerFeedback("I planned it and improved to 97% in the end, which was a long story I want to tell properly in full here today.", items).points.join(" "), /You said 97/);
  assert.equal(nextQuestion([], QUESTIONS.map((q) => q.q)).q, QUESTIONS[0].q, "never runs out");
});

test("the Mirror degrades gracefully when Gradify AI isn't there, and only trusts evidence ids it sent", async () => {
  const down = await mirrorTurn(async () => { throw Object.assign(new Error("Sign in"), { signin: true }); }, null, { items, turns: [] });
  assert.equal(down.local, true); assert.equal(down.why, "signin"); assert.ok(down.next);
  const up = await mirrorTurn(async (_s, name, body) => { assert.equal(name, "course-tutor"); assert.equal(body.mode, "interview"); return { feedback: "f", used: [{ id: "assessed:law" }, { id: "made-up" }], next: "Q?" }; }, null, { items, turns: [] });
  assert.deepEqual(up.used, ["assessed:law"]); assert.equal(up.local, false);
  const p = mirrorPayload({ items, turns: [{ role: "x", text: "a" }], conversationId: "c" });
  assert.equal(p.turns[0].role, "learner"); assert.ok(p.evidence.every((e) => e.id && e.line && e.grade));
});

test("tutor mode 'interview': grounded in the evidence, practice not selection, figures checked", () => {
  assert.ok(DAILY.interview > 0);
  const body = mirrorPayload({ items, role: "Paralegal apprenticeship", turns: [] });
  const r = buildRequest(body);
  assert.equal(r.mode, "interview"); assert.ok(r.schema);
  assert.match(r.system, /never selection/); assert.match(r.system, /Never invent experience/); assert.match(r.system, /never call it verified/); assert.match(r.system, /Never phrase feedback as something you observed/);
  assert.match(r.messages[0].content, /assessed:law: 80% across 40 marked answers in Law/); assert.match(r.messages[0].content, /\[Verified by assessment\]/);
  assert.match(r.messages[0].content, /Paralegal apprenticeship/);
  assert.throws(() => buildRequest({ ...body, turns: [{ role: "interviewer", text: "Q?" }] }), /learner's turn/);
  const later = { ...body, turns: [{ role: "interviewer", text: "Tell me about a time." }, { role: "learner", text: "I answered 40 questions." }] };
  const ok = checkReply("interview", { feedback: "Good: you used your 80% result.", used: [{ id: "assessed:law", how: "accuracy" }, { id: "fake", how: "x" }], next: "What next?" }, later);
  assert.deepEqual(ok.used.map((u) => u.id), ["assessed:law"]);
  assert.throws(() => checkReply("interview", { feedback: "You scored 99% overall.", used: [], next: "Q" }, later), (e) => e.unverified?.includes("99"));
});

test("Reverse Verification, narrowly: a role's needs against the learner's own record, a step for each gap", () => {
  assert.deepEqual(parseNeeds("• Legal research\n- Attention to detail; Spanish, ok"), ["Legal research", "Attention to detail", "Spanish"]);
  const m = roleMatch(parseNeeds("Law\nReviewing flashcards\nSpanish"), items);
  assert.deepEqual(m.needs.map((n) => n.status), ["verified", "self", "gap"]);
  assert.match(m.needs[2].next, /Search Gradify for "Spanish"/);
  assert.equal(m.line, "This role asks for 3 things. Your record has something for 2. Here's a next step for the other one.");
  assert.doesNotMatch(JSON.stringify([m.line, ...m.needs.map((n) => n.next)]), /%|score|fit|rank/i, "no percentage match, no ranking");
  assert.equal(roleMatch([], items).line, "");
});

test("the Career card: behind a flag that starts off, earned by qualification data, never pushed", () => {
  assert.equal(CAREER_ON, false);
  const c = CARDS.find((x) => x.id === "career");
  assert.equal(c.status, "coming_soon"); assert.equal(typeof c.module, "function");
  assert.equal(cardStates({ sessions: 9 }).find((x) => x.id === "career").status, "coming_soon", "flag off: still coming soon");
  assert.equal(cardStates({ sessions: 9, open: ["career"] }).find((x) => x.id === "career").status, "locked", "flag on, no qualifications yet");
  const on = cardStates({ sessions: 9, open: ["career"], data: { quals: true } }).find((x) => x.id === "career");
  assert.equal(on.status, "available"); assert.ok(on.prompt);
  assert.equal(cardStates({ sessions: 9, open: ["career"], data: { quals: true }, added: ["career"] }).find((x) => x.id === "career").status, "active");
  assert.equal(careerFace({ items: 3 }).href, "#/career"); assert.equal(careerFace({ items: 3, stories: [{}] }).href, "#/career/mirror");
  assert.equal(evidenceFor(QUESTIONS[0], []).length, 0);
});

test("the screens follow the house rules: .pp-btn buttons, listeners on the view's first child, no names in events", async () => {
  const { readFile } = await import("node:fs/promises");
  const s = await readFile(new URL("../kit/app/career-views.js", import.meta.url), "utf8");
  assert.doesNotMatch(s, /class="btn (?!btn-(primary|ghost) pp-btn|\$\{)/, "every button is .pp-btn");
  assert.doesNotMatch(s, /\bview\.addEventListener/);
  for (const [, props] of s.matchAll(/ev_\("[a-z_]+", (\{[^}]*\})/g)) assert.doesNotMatch(props, /name|title|text|domain|id:/, props);
});
