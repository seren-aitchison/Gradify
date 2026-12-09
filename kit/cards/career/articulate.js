// Articulation practice, the Career card's first job (strategy minutes §10, "Evidence-based articulation practice"):
// "tell me about a time you…" prompts built from the learner's own wallet evidence, so what they say in an interview
// is something they can back up. Pure: no DOM, no storage, no AI. (The AI Interview Mirror is ./mirror.js and sits
// behind Gradify AI; this works without it.)
//   careerEvidence(...)   the wallet's evidence as plain items: { id, kind, title, line, grade, at }
//   promptsFor(items)     one prompt per item, each with the real facts it can draw on
//   draftFor(prompt)      the shape of a good 60-second answer, with the facts filled in and the rest left to the learner
//   saveStory(...)        practised answers kept on the learner's own record (learner.career.stories)
// Nothing here makes up a fact. A prompt only quotes what the record says, an answer's blanks are the learner's to fill,
// and the Evidence Grade travels with every item: self-reported stays self-reported.
import { assessedSummary, gradeOf, isVerified, ORDER, GRADES } from "../../wallet/grade.js";
import { proofOfGrowth } from "../../wallet/evidence.js";

export const SECONDS = 60;          // the artifact is a 60-second capability articulation
export const MAX_STORIES = 40;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const plural = (n, one, many) => `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;

/**
 * The learner's evidence as plain items, verified kinds first. Only what the wallet already holds:
 *  - marked course answers by subject (Verified by assessment)
 *  - study packs they made (self-reported; "checked" when 80%+ of cards matched their notes)
 *  - flashcard review sessions, in all (self-reported: they rate their own recall)
 *  - Proof of Growth, from their own answers over time (self-reported for the same reason)
 *  - qualifications they typed in (self-reported)
 * @param {{ ev?: object[], attempts?: object[], reviews?: object[], quals?: object[], names?: object, now?: number }} s
 */
export function careerEvidence({ ev = [], attempts = [], reviews = [], quals = [], names = {}, now = Date.now() } = {}) {
  const out = [];
  for (const s of assessedSummary(attempts, { names }).subjects) {
    out.push({ id: `assessed:${s.subject}`, kind: "assessed", title: s.name, line: s.line, grade: "assessment", at: s.to, subject: s.name,
      facts: [`${Math.round(s.accuracy * 100)}% accuracy`, `${plural(s.answers, "marked answer", "marked answers")}`, `${plural(s.days, "day", "days")} of practice`] });
  }
  for (const e of ev.filter((x) => x.type === "pack_completed").slice(0, 12)) {
    const n = e.metrics?.items || 0;
    out.push({ id: e.ref || `pack:${e.title}`, kind: "pack", title: clean(e.title, 80), subject: clean(e.title, 80), grade: gradeOf(e), at: e.at,
      line: `${clean(e.title, 80)}: a study pack of ${plural(n, "card", "cards")}${e.metrics?.checked ? ", checked against the notes it came from" : ""}.`,
      facts: [`${plural(n, "card", "cards")}`, ...(e.metrics?.checked ? ["checked against the source notes"] : [])] });
  }
  const sessions = ev.filter((x) => x.type === "drill_completed");
  if (sessions.length >= 3) {
    const answers = sessions.reduce((a, e) => a + (e.metrics?.items || 0), 0), since = new Date(Math.min(...sessions.map((e) => e.at)));
    out.push({ id: "sessions", kind: "sessions", title: "Regular review", grade: "self", at: Math.max(...sessions.map((e) => e.at)),
      line: `${plural(sessions.length, "review session", "review sessions")} and ${plural(answers, "answer", "answers")} since ${MONTHS[since.getMonth()]}${since.getFullYear() === new Date(now).getFullYear() ? "" : ` ${since.getFullYear()}`}.`,
      facts: [`${plural(sessions.length, "session", "sessions")}`, `${plural(answers, "answer", "answers")}`] });
  }
  const g = proofOfGrowth(reviews, { now });
  if (g) out.push({ id: "growth", kind: "growth", title: "Improvement", grade: "self", at: g.date || now, line: `${g.line}.`, facts: [g.line] });
  for (const q of quals.filter((x) => x.status !== "studying").slice(0, 10)) {
    const bits = [q.subject, q.grade ? `grade ${q.grade}` : "", q.status === "predicted" ? "predicted" : ""].filter(Boolean);
    out.push({ id: `qual:${q.id}`, kind: "qual", title: clean(q.subject, 80), subject: clean(q.subject, 80), grade: "self", at: Date.parse(q.awarded || "") || 0,
      line: `${bits.join(", ")}${q.issuer ? ` (${clean(q.issuer, 60)})` : ""}.`, facts: bits });
  }
  return out.filter((x) => x.line).sort((a, b) => ORDER.indexOf(a.grade) - ORDER.indexOf(b.grade) || b.at - a.at);
}

// The competency each kind of evidence is raw material for. The wording is the learner's to change.
const PROMPTS = {
  assessed: { skill: "analysing a complex problem", q: (i) => `Tell me about a time you worked through a hard problem. (Your record: ${i.line})` },
  pack: { skill: "organising a lot of information", q: (i) => `Tell me about a time you had to make sense of a lot of material quickly. (Your record: ${i.line})` },
  sessions: { skill: "sticking with something", q: (i) => `Tell me about a time you kept at something for weeks, not days. (Your record: ${i.line})` },
  growth: { skill: "improving", q: (i) => `Tell me about a time you got better at something. (Your record: ${i.line})` },
  qual: { skill: "working towards a goal", q: (i) => `Tell me about working towards ${i.title || "a qualification"}: what it took and what you'd do differently. (Your record: ${i.line})` },
};
export const KINDS = Object.keys(PROMPTS);

/** One prompt per evidence item, least-practised first. `stories` are the answers already saved. */
export function promptsFor(items = [], stories = []) {
  const done = new Map(); for (const s of stories) done.set(s.evidenceId, (done.get(s.evidenceId) || 0) + 1);
  return items.filter((i) => PROMPTS[i.kind]).map((i) => ({
    id: `p:${i.id}`, evidenceId: i.id, kind: i.kind, skill: PROMPTS[i.kind].skill, question: PROMPTS[i.kind].q(i), grade: i.grade, title: i.title, line: i.line, facts: i.facts || [],
    practised: done.get(i.id) || 0,
  })).sort((a, b) => a.practised - b.practised || ORDER.indexOf(a.grade) - ORDER.indexOf(b.grade));
}

/**
 * The shape of a short answer for one prompt: situation, what you did, result. The facts are the record's own words;
 * everything else is left blank for the learner. Never invents a situation, a result or a number.
 */
export function draftFor(prompt) {
  const f = prompt.facts || [];
  return {
    seconds: SECONDS, grade: prompt.grade,
    parts: [
      { id: "situation", label: "The situation", hint: "Where were you and what was the problem? One or two sentences.", fact: prompt.title ? `Your record: ${prompt.title}.` : "" },
      { id: "action", label: "What you did", hint: "The specific things you did, in order. Say \"I\", not \"we\".", fact: f.length ? `Your record shows: ${f.join(", ")}.` : "" },
      { id: "result", label: "What changed", hint: isVerified(prompt.grade) ? "Say what the result was, using the numbers above." : "Say what the result was. This is self-reported, so say how you know.", fact: isVerified(prompt.grade) ? `Marked by Gradify: ${prompt.line}` : "" },
    ],
    note: isVerified(prompt.grade) ? `${GRADES[prompt.grade].label}: you can say these numbers and point to them.` : "This one is self-reported. Say what you did; an interviewer can't check it, so make it specific.",
  };
}

/** Words in a typed answer, and whether it has a number and a result: plain facts for the learner, not a score. */
export function answerStats(text = "") {
  const t = String(text), words = (t.match(/\S+/g) || []).length;
  return { words, hasNumber: /\d/.test(t), saysI: /\bI\b/.test(t), long: words > 190 };
}

/** Keep a practised answer on the learner's own record (newest first, at most MAX_STORIES). */
export function saveStory(stories = [], { evidenceId, question, text, seconds = null, now = Date.now() } = {}) {
  const t = clean(text, 4000); if (!t) return stories;
  const s = { id: `s${now.toString(36)}`, evidenceId: clean(evidenceId, 80), question: clean(question, 400), text: t, seconds: Number.isFinite(seconds) ? Math.round(seconds) : null, at: now };
  return [s, ...stories].slice(0, MAX_STORIES);
}
export const removeStory = (stories = [], id) => stories.filter((s) => s.id !== id);
