// Gradify AI study tools, client side: one call per tool to the study-tools Edge Function (supabase/functions/study-tools),
// and the pieces that need no AI at all (marking a practice test's multiple choice, a printable test, a plan as an
// .ics calendar, notes as Markdown). Every failure arrives as a message a learner can act on (kit/data/functions.js).
//   summarise(store, { kind, text, title })   lecture / video / article / document → notes
//   predict(store, { exam, examDate, text })  course files → likely topics and a week-by-week plan
//   makeExam(store, { text, count, style })   notes → a practice test with a mark scheme
//   podcast(store, { text, minutes })         notes → a two-voice script (read aloud by kit/ai/voice.js)
//   rewrite(store, { action, text })          simplify, expand, shorten, fix or restructure notes
//   gaps(store, { syllabus, text })           what the notes don't cover yet
import { callFunction } from "../data/functions.js";
import { esc } from "../core/text.js";

export const TOOLS = [
  { mode: "summarise", name: "Lecture, video and document summariser", blurb: "Paste a lecture transcript, a video transcript or an article and get structured notes, key terms and questions to check yourself." },
  { mode: "predict", name: "Exam predictor and study plan", blurb: "Add your syllabus, past papers or slides and see which topics the exam is likely to stress, with a week-by-week plan." },
  { mode: "exam", name: "Practice exam", blurb: "Turn your notes into a timed practice test with a mark scheme." },
  { mode: "podcast", name: "Revision podcast", blurb: "Turn your notes into a two-voice episode you can listen to anywhere." },
  { mode: "rewrite", name: "Notes assistant", blurb: "Simplify, expand, shorten, fix or restructure your notes, without it changing the facts." },
  { mode: "gaps", name: "What's missing from my notes?", blurb: "Check your notes against your syllabus and see what to add next." },
];

const call = (store, mode, payload) => callFunction(store, "study-tools", { mode, ...payload }, { fallback: "Gradify AI isn't available right now." });
export const summarise = (store, p) => call(store, "summarise", p);
export const predict = (store, p) => call(store, "predict", p);
export const makeExam = (store, p) => call(store, "exam", p);
export const podcast = (store, p) => call(store, "podcast", p);
export const rewrite = (store, p) => call(store, "rewrite", p);
export const gaps = (store, p) => call(store, "gaps", p);

/** "Explain why": a short plain-language reason a flashcard's answer is right, from the card's own words (uses the notes assistant). */
export const whyPrompt = (front, back) => ({ action: "custom", instruction: "In two or three plain sentences, explain why this is the answer. Do not add facts that are not needed.", text: `Question: ${String(front).slice(0, 600)}\nAnswer: ${String(back).slice(0, 600)}` });
export async function explainWhy(store, front, back) { const r = await rewrite(store, whyPrompt(front, back)); return String(r?.text ?? "").trim(); }

// ---------- no AI needed from here ----------
/** Podcast turns for the browser's voices: A and B alternate, runs of short lines are merged so speech sounds natural. */
export function speechTurns(turns, maxLen = 600) {
  const out = [];
  for (const t of turns ?? []) {
    const last = out[out.length - 1];
    if (last && last.speaker === t.speaker && last.text.length + t.text.length < maxLen) last.text += ` ${t.text}`;
    else out.push({ speaker: t.speaker, text: t.text });
  }
  return out;
}

const norm = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();

/** Mark a learner's answers to an exam result: multiple choice exactly, the rest left for self-marking with the mark scheme.
 *  answers: { [index]: chosen option text | marks the learner gave themselves (number) } */
export function markExam(exam, answers = {}) {
  let got = 0, auto = 0, self = 0, selfTotal = 0;
  const rows = (exam?.questions ?? []).map((q, i) => {
    const a = answers[i];
    if (q.kind === "multiple_choice") {
      const ok = norm(a) !== "" && norm(a) === norm(q.answer);
      if (ok) got += q.marks; auto += q.marks;
      return { i, kind: q.kind, marks: q.marks, got: ok ? q.marks : 0, ok, marked: "auto" };
    }
    selfTotal += q.marks;
    const mine = Math.max(0, Math.min(q.marks, Math.round(Number(a)) || 0));
    self += mine; got += mine;
    return { i, kind: q.kind, marks: q.marks, got: mine, ok: mine === q.marks, marked: "self" };
  });
  const total = auto + selfTotal;
  return { got, total, percent: total ? Math.round((got / total) * 100) : 0, rows, autoMarks: auto, selfMarks: self };
}


/** A practice test as printable HTML (with or without the mark scheme). */
export function examHtml(exam, { markScheme = false } = {}) {
  const qs = (exam?.questions ?? []).map((q, i) => `<li><p><b>${esc(q.question)}</b> <small>[${q.marks} mark${q.marks === 1 ? "" : "s"}]</small></p>${q.options?.length ? `<ol type="A">${q.options.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>` : `<div style="height:${q.kind === "extended" ? 180 : 70}px;border-bottom:1px solid #999"></div>`}${markScheme ? `<p><i>Answer: ${esc(q.answer)}</i></p>${q.mark_scheme?.length ? `<ul>${q.mark_scheme.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}` : ""}</li>`).join("");
  return `<h1>${esc(exam?.title || "Practice test")}</h1><p>Total: ${exam?.totalMarks ?? 0} marks</p><ol>${qs}</ol>`;
}

/** Summarised material as Markdown notes, ready to save or paste. */
export function notesMarkdown(r) {
  const out = [`# ${r.title || "Notes"}`, "", r.summary || ""];
  if (r.key_points?.length) out.push("", "## Key points", ...r.key_points.map((p) => `- ${p}`));
  for (const s of r.sections ?? []) out.push("", `## ${s.heading}`, ...s.bullets.map((b) => `- ${b}`));
  if (r.key_terms?.length) out.push("", "## Key terms", ...r.key_terms.map((t) => `- **${t.term}**: ${t.meaning}`));
  if (r.check_yourself?.length) out.push("", "## Check yourself", ...r.check_yourself.map((q) => `- ${q}`));
  if (r.unclear?.length) out.push("", "## Check these", ...r.unclear.map((u) => `- ${u}`));
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/** A predicted plan as an iCalendar file: one all-day event per week, starting on `start` (a Date, default today). */
export function planIcs(plan, start = new Date()) {
  const d = (x) => `${x.getUTCFullYear()}${String(x.getUTCMonth() + 1).padStart(2, "0")}${String(x.getUTCDate()).padStart(2, "0")}`;
  const t = (s) => String(s).replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const base = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const ev = (plan?.weeks ?? []).map((w, i) => {
    const a = new Date(base + i * 7 * 864e5), b = new Date(base + (i + 1) * 7 * 864e5);
    return ["BEGIN:VEVENT", `UID:gradify-plan-${i + 1}-${d(a)}@getgradify.com`, `DTSTAMP:${d(new Date())}T000000Z`, `DTSTART;VALUE=DATE:${d(a)}`, `DTEND;VALUE=DATE:${d(b)}`, `SUMMARY:${t(`Week ${w.week}: ${w.focus}`)}`, `DESCRIPTION:${t((w.tasks ?? []).join("\n"))}`, "END:VEVENT"].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Study plan//EN", ...ev, "END:VCALENDAR"].join("\r\n") + "\r\n";
}

// ---------- what to do with a result: keep it as flashcards or notes, or take it with you ----------

/** Flashcards a result can become: [{ front, back, topic? }]. Only what the material really gives:
 *  a summary's key terms, an exam's questions with their answers, gaps in the notes as "what is …?" cards are NOT made (no answers). */
export function cardsFrom(mode, r) {
  const clean = (s, n = 500) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const out = [];
  if (mode === "summarise") {
    for (const t of r?.key_terms ?? []) if (clean(t.term)) out.push({ front: `What is ${clean(t.term, 120)}?`, back: clean(t.meaning, 1000), topic: clean(r.title, 80) });
  } else if (mode === "exam") {
    for (const q of r?.questions ?? []) out.push({ front: clean(q.question, 500), back: clean(`${q.answer}${q.explanation ? `. ${q.explanation}` : ""}`, 1500), topic: clean(r.title, 80) });
  } else if (mode === "predict") {
    for (const t of r?.topics ?? []) if (t.name) out.push({ front: `Likely exam topic: ${clean(t.name, 120)}. What do you need to know?`, back: clean(t.evidence, 800) || "Revise this topic.", topic: clean(r.exam, 80) });
  }
  return out.filter((c) => c.front && c.back);
}

/** The whole result as readable Markdown, for notes and for export. */
export function resultMarkdown(mode, r) {
  if (mode === "summarise") return notesMarkdown(r);
  const o = [];
  if (mode === "exam") {
    o.push(`# ${r.title || "Practice test"}`, "", `Total: ${r.totalMarks ?? 0} marks`, "");
    (r.questions ?? []).forEach((q, i) => { o.push(`${i + 1}. **${q.question}** [${q.marks}]`); (q.options ?? []).forEach((x, k) => o.push(`   ${String.fromCharCode(65 + k)}. ${x}`)); o.push(`   - Answer: ${q.answer}`, `   - ${q.explanation ?? ""}`, ""); });
  } else if (mode === "predict") {
    o.push(`# ${r.exam}`, "", `_${r.caveat}_`, "", "## Likely topics", ...(r.topics ?? []).map((t) => `- **${t.name}** (${t.weight}%, ${t.likelihood}): ${t.evidence}`), "", "## Plan");
    for (const w of r.weeks ?? []) o.push(`### Week ${w.week}: ${w.focus}`, ...w.tasks.map((x) => `- ${x}`));
  } else if (mode === "gaps") {
    o.push("# What's missing from my notes", "", ...(r.missing?.length ? ["## Not in your notes", ...r.missing.map((x) => `- ${x}`), ""] : []), ...(r.thin?.length ? ["## Only touched on", ...r.thin.map((t) => `- **${t.point}**: ${t.what_is_missing}`), ""] : []), ...(r.next_steps?.length ? ["## Do next", ...r.next_steps.map((x, i) => `${i + 1}. ${x}`)] : []));
  } else if (mode === "rewrite") o.push(String(r.text ?? ""));
  else if (mode === "podcast") o.push(`# ${r.title}`, "", ...(r.turns ?? []).map((t) => `**${t.speaker === "B" ? "B" : "A"}:** ${t.text}`));
  return `${o.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

/** Flashcards as a tab-separated file Anki, Quizlet and Knowt all import (front, back, tag). */
export function cardsTsv(cards) {
  const cell = (s) => String(s ?? "").replace(/[\t\r\n]+/g, " ").trim();
  return `${cards.map((c) => [cell(c.front), cell(c.back), cell(c.topic).replace(/\s+/g, "_")].join("\t")).join("\n")}\n`;
}

/** Which actions a result offers. */
export const actionsFor = (mode, r) => ({ cards: cardsFrom(mode, r).length, notes: mode !== "rewrite" || !!r?.text, print: true });
