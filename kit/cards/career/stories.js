// Evidence-based articulation (packet P40; strategy minutes §10, feature 4, and §14): interview story drafts built only
// from the learner's own wallet, in the STAR shape (situation, task, action, result) plus a reflection. Pure: no DOM,
// no storage, no AI. The learner edits every draft.
//   careerEvidence(...)  the wallet as evidence items, each with its Evidence Grade and the sentences it can support
//   QUESTIONS            common interview questions, each tied to what it's really asking about
//   draftStory(q, items) a draft: sentences from the evidence (each linked to its item and grade), and prompts in
//                        [brackets] where only the learner knows the answer
//   unsupported(text)    figures in the learner's edited text that aren't in their record
//   seconds(text)        how long it takes to say, at a steady pace
// Never invents experience: the draft states only what the record shows, and leaves the rest to the learner.
import { assessedSummary, gradeLabel, isVerified } from "../../wallet/grade.js";
import { proofOfGrowth } from "../../wallet/evidence.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const month = (t) => { const d = new Date(t); return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const pct = (x) => `${Math.round(x * 100)}%`;
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);

/** What an interview question is really asking about. */
export const COMPETENCIES = {
  analysis: "Working through a complex problem",
  learning: "Learning something difficult",
  persistence: "Keeping going when it was hard",
  organisation: "Organising your time",
  growth: "Getting better at something",
  detail: "Attention to detail",
  people: "Working with or helping other people",
};
export const QUESTIONS = [
  { id: "analysis", competency: "analysis", q: "Tell me about a time you analysed a complex problem." },
  { id: "learning", competency: "learning", q: "Tell me about a time you had to learn something difficult." },
  { id: "persistence", competency: "persistence", q: "Tell me about a time you kept going when something was hard." },
  { id: "organisation", competency: "organisation", q: "How do you organise your time when you have a lot on?" },
  { id: "growth", competency: "growth", q: "Tell me about something you've got better at. How did you do it?" },
  { id: "detail", competency: "detail", q: "Give me an example of when attention to detail mattered." },
  { id: "people", competency: "people", q: "Tell me about a time you worked with or helped other people." },
];
export const questionById = (id) => QUESTIONS.find((q) => q.id === id) || null;

const GRADE_ORDER = { partner: 0, project: 1, assessment: 2, issuer: 3, self: 4 };
const KEYWORDS = [[/\b(mentor|lead|captain|coach|volunteer|team|helped|tutor|prefect|ambassador)/i, "people"], [/\b(first aid|safety|audit|accura|check)/i, "detail"], [/\b(award|bronze|silver|gold|expedition|marathon)/i, "persistence"]];

/**
 * The learner's record as evidence for interview answers.
 * @param {{ ev?: object[], attempts?: object[], names?: object, reviews?: object[], quals?: object[], imported?: object[], now?: number }} s
 * @returns {{ id, kind, title, line, grade: string|null, gradeLabel: string, verified: boolean, competencies: string[], action: string|null, result: string|null, area: string|null }[]}
 */
export function careerEvidence({ ev = [], attempts = [], names = {}, reviews = [], quals = [], imported = [], now = Date.now() } = {}) {
  const out = [];
  const add = (it) => out.push({ verified: it.grade ? isVerified(it.grade) : it.trust === "issuer", gradeLabel: it.grade ? gradeLabel(it.grade) : it.label || "Signed by its issuer", area: null, action: null, result: null, ...it });
  for (const s of assessedSummary(attempts, { names }).subjects.slice(0, 6)) {
    const strong = s.answers >= 20 && s.accuracy >= 0.7;
    add({ id: `assessed:${s.subject}`, kind: "assessed", title: `${s.name}: marked answers`, line: s.line, grade: "assessment", area: s.name,
      competencies: strong ? ["analysis", "learning", "detail"] : ["learning", "persistence"],
      action: `I answered ${s.answers} marked questions in ${s.name} on ${s.days} different days.`,
      result: `Across those answers my accuracy was ${pct(s.accuracy)}.` });
  }
  const g = proofOfGrowth(reviews, { now });
  if (g) add({ id: "growth", kind: "growth", title: "Proof of Growth", line: `Flashcard recall: ${g.line}.`, grade: "self", competencies: ["growth", "learning", "persistence"],
    action: "I kept reviewing my flashcards on a schedule and went back to the cards I got wrong.", result: `My flashcard recall went from ${pct(g.then)} in ${MONTHS[new Date(g.date).getMonth()]} to ${pct(g.now)} now.` });
  const sessions = ev.filter((e) => e.type === "drill_completed");
  if (sessions.length >= 3) {
    const from = Math.min(...sessions.map((e) => e.at)), answers = sessions.reduce((a, e) => a + (e.metrics?.items || 0), 0);
    add({ id: "sessions", kind: "sessions", title: "Review sessions", line: `${sessions.length} flashcard review sessions and ${answers} answers since ${month(from)}.`, grade: "self",
      competencies: sessions.length >= 10 ? ["persistence", "organisation"] : ["organisation"],
      action: `I did ${sessions.length} review sessions between ${month(from)} and ${month(now)}.`, result: null });
  }
  const packs = ev.filter((e) => e.type === "pack_completed");
  if (packs.length) {
    const checked = packs.filter((e) => e.metrics?.checked).length;
    add({ id: "packs", kind: "packs", title: "Study packs", line: `${packs.length} study ${packs.length === 1 ? "pack" : "packs"} made from my own notes${checked ? `, ${checked} checked against the notes` : ""}.`, grade: "self",
      competencies: checked ? ["organisation", "detail"] : ["organisation"],
      action: `I turned my own notes into ${packs.length} study ${packs.length === 1 ? "pack" : "packs"}${checked ? " and checked the cards against the notes" : ""}.`, result: null });
  }
  for (const q of quals.filter((x) => x.status === "achieved" && x.subject).slice(0, 6)) {
    const what = `${q.subject}${q.grade ? `, grade ${q.grade}` : ""}`;
    add({ id: `qual:${q.id}`, kind: "qualification", title: q.subject, line: `${what} (achieved${q.awarded ? `, ${month(Date.parse(`${q.awarded}T12:00`))}` : ""}; typed in by me).`, grade: "self", area: q.subject,
      competencies: ["learning"], action: null, result: `I achieved ${what}.` });
  }
  for (const it of imported.slice(0, 10)) {
    const text = `${it.title} ${it.says || ""}`, comps = [...new Set(KEYWORDS.filter(([re]) => re.test(text)).map(([, c]) => c))];
    add({ id: `import:${it.id || it.title}`, kind: "imported", title: clean(it.title, 120), line: `${clean(it.title, 120)}, from ${clean(it.issuer?.name, 80)}${it.says ? `: ${clean(it.says, 200)}` : ""}`,
      grade: it.trust === "issuer" ? null : it.grade || "self", trust: it.trust, label: it.label, competencies: comps.length ? comps : ["learning"], action: null, result: `I earned ${clean(it.title, 120)} from ${clean(it.issuer?.name, 80)}.` });
  }
  return out;
}

/** The evidence that best answers a question: what it asks about, verified first, at most `n`. */
export function evidenceFor(question, items = [], n = 2) {
  const c = question?.competency;
  const rank = (it) => GRADE_ORDER[it.grade || (it.trust === "issuer" ? "issuer" : "self")] ?? 5;
  return items.filter((it) => it.competencies.includes(c)).sort((a, b) => rank(a) - rank(b) || (b.action ? 1 : 0) - (a.action ? 1 : 0)).slice(0, n);
}

const PROMPTS = {
  situation: "[Where were you, and why did it matter to you?]",
  task: "[What did you need to do? Say it in your own words.]",
  action: "[What did you do, step by step?]",
  result: "[What happened in the end?]",
  reflection: "[What would you do the same, or differently, next time?]",
};
export const PARTS = ["situation", "task", "action", "result", "reflection"];
export const PART_LABELS = { situation: "Situation", task: "Task", action: "Action", result: "Result", reflection: "What you learned" };

/**
 * A STAR draft for one question. Every sentence taken from the record carries the evidence id and grade it came from;
 * everything else is a [prompt] for the learner. With no evidence for the question, it's all prompts.
 * @returns {{ question: string, qid: string, parts: { part, text, evidence: string|null, grade: string|null, gradeLabel: string|null, prompt: boolean }[], evidence: string[] }}
 */
export function draftStory(question, items = []) {
  const q = typeof question === "string" ? questionById(question) : question;
  if (!q) throw new Error("Unknown question.");
  const use = evidenceFor(q, items), main = use[0] || null;
  const from = (it, text) => ({ text, evidence: it.id, grade: it.grade, gradeLabel: it.gradeLabel, prompt: false });
  const ask = (part) => ({ part, text: PROMPTS[part], evidence: null, grade: null, gradeLabel: null, prompt: true });
  const parts = [
    main?.area ? { part: "situation", ...from(main, `I was studying ${main.area}.`) } : ask("situation"),
    ask("task"),
    ...use.filter((it) => it.action).slice(0, 2).map((it) => ({ part: "action", ...from(it, it.action) })),
    ...use.filter((it) => it.result).slice(0, 2).map((it) => ({ part: "result", ...from(it, it.result) })),
    ask("reflection"),
  ];
  if (!parts.some((p) => p.part === "action")) parts.splice(2, 0, ask("action"));
  if (!parts.some((p) => p.part === "result")) parts.splice(parts.length - 1, 0, ask("result"));
  return { question: q.q, qid: q.id, parts, evidence: use.map((it) => it.id) };
}

/** The draft as one answer to say out loud (prompts the learner hasn't filled in are left out). */
export const storyText = (story) => (story?.parts || []).filter((p) => !p.prompt && p.text && !/^\[.*\]$/.test(p.text.trim())).map((p) => p.text.trim()).join(" ");
const WPM = 150;   // a steady speaking pace, words per minute
export const seconds = (text) => Math.round((String(text || "").trim().split(/\s+/).filter(Boolean).length / WPM) * 60);

// every figure written in a piece of text ("94%", "1,200 answers" → 94, 1200)
const figures = (s) => [...String(s ?? "").replace(/(\d),(\d{3})/g, "$1$2").matchAll(/\d+(?:\.\d+)?/g)].map((m) => String(Number(m[0])));
/**
 * Figures in the learner's text that aren't anywhere in their record: a gentle check before they say it in an
 * interview. Small counts (up to 10) and years are left alone.
 */
export function unsupported(text, items = []) {
  const known = new Set(items.flatMap((it) => figures(`${it.line} ${it.action || ""} ${it.result || ""}`)));
  return [...new Set(figures(text))].filter((n) => !known.has(n) && !(Number(n) <= 10 && Number.isInteger(Number(n))) && !/^(19|20)\d\d$/.test(n));
}

/** A learner's edited story, cleaned for saving on their record. */
export function savedStory(story, edits = {}, now = Date.now()) {
  const parts = story.parts.map((p, i) => {
    const t = edits[i] != null ? clean(edits[i], 600) : p.text;
    // a sentence the learner rewrote is theirs: it keeps its link to the evidence only while it's unchanged
    return { part: p.part, text: t, evidence: t === p.text ? p.evidence : null, grade: t === p.text ? p.grade : null, prompt: p.prompt && t === p.text };
  });
  return { id: `s${now.toString(36)}`, qid: story.qid, question: story.question, parts, at: now };
}
