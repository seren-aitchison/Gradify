// The AI Interview Mirror (packet P40; strategy minutes §14): interview practice built from the learner's own wallet
// evidence, for practice, never selection. Gradify AI asks the questions and gives feedback (course-tutor, mode
// "interview", kit/assess/tutor.js); when it isn't available (signed out, offline, the allowance used, the function not
// deployed), the Mirror carries on with the deterministic questions and checks below, and says so plainly.
// Nothing here scores the learner as a candidate or compares them with anyone.
import { QUESTIONS, evidenceFor, unsupported, seconds } from "./stories.js";

/** What the function is sent: the evidence lines and their grades, the role, the conversation. No names or ids of the account. */
export function mirrorPayload({ items = [], role = "", turns = [], conversationId = null } = {}) {
  return {
    mode: "interview", subject: "careers", role: String(role || "").slice(0, 120), ...(conversationId ? { conversationId } : {}),
    evidence: items.slice(0, 12).map((it) => ({ id: it.id, line: it.line, grade: it.gradeLabel })),
    turns: turns.slice(-20).map((t) => ({ role: t.role === "interviewer" ? "interviewer" : "learner", text: String(t.text || "").slice(0, 1500) })),
  };
}

/** The next question without AI: one the learner hasn't had yet, where their record has something to say. */
export function nextQuestion(items = [], asked = []) {
  const seen = new Set(asked);
  return QUESTIONS.find((q) => !seen.has(q.q) && evidenceFor(q, items).length) || QUESTIONS.find((q) => !seen.has(q.q)) || QUESTIONS[0];
}

const RESULT_CUE = /\d|\b(result|so that|which meant|in the end|went from|improved|got better|passed|achieved)\b/i;
const ACTION_CUE = /\bI (did|made|went|answered|practised|practiced|asked|planned|built|wrote|set|kept|turned|checked|started|organised|organized|learned|learnt|tried|worked|used|spent|broke)\b/i;
const word = (s) => String(s).toLowerCase().match(/[a-z]{5,}/g) || [];

/**
 * Feedback on one answer, without AI: how long it takes to say, whether it has the parts of a good answer, whether the
 * record backs it up, and any figure the record doesn't show.
 * @returns {{ points: string[], used: string[], suggest: { id, line, gradeLabel }|null, secs: number }}
 */
export function answerFeedback(answer, items = [], question = null) {
  const a = String(answer || "").trim(), secs = seconds(a), points = [];
  if (a.split(/\s+/).filter(Boolean).length < 25) points.push("That's quite short. Say what you did and what happened as a result.");
  else if (secs > 120) points.push(`That's about ${Math.round(secs / 60)} minutes out loud. Aim for about one: keep the action and the result, trim the background.`);
  if (!ACTION_CUE.test(a)) points.push("Say what you did yourself, with \"I\": \"I planned…\", \"I practised…\".");
  if (!RESULT_CUE.test(a)) points.push("End with the result: what changed because of what you did.");
  const aw = new Set(word(a));
  const used = items.filter((it) => word(`${it.area || ""} ${it.title}`).some((w) => aw.has(w)) || [it.line].some((l) => (l.match(/\d+%/g) || []).some((p) => a.includes(p)))).map((it) => it.id);
  const q = question ? QUESTIONS.find((x) => x.q === question) : null;
  const suggest = !used.length ? (q ? evidenceFor(q, items, 1)[0] : items[0]) || null : null;
  if (suggest) points.push(`Your record could back this up: ${suggest.line} (${suggest.gradeLabel}).`);
  for (const n of unsupported(a, items)) points.push(`You said ${n}. That figure isn't in your record, so check it before you use it in an interview.`);
  if (!points.length) points.push("That has a clear action and a result, and your record backs it up.");
  return { points, used, suggest: suggest ? { id: suggest.id, line: suggest.line, gradeLabel: suggest.gradeLabel } : null, secs };
}

/** One turn of the Mirror without AI: feedback on the last answer (if any) and the next question. */
export function localTurn({ items = [], turns = [] } = {}) {
  const asked = turns.filter((t) => t.role === "interviewer").map((t) => t.text), last = turns.at(-1);
  const fb = last?.role === "learner" ? answerFeedback(last.text, items, asked.at(-1) || null) : null;
  return { feedback: fb ? fb.points.join(" ") : "", used: fb?.used || [], next: nextQuestion(items, asked).q, local: true };
}

/**
 * Ask Gradify AI for the next turn; fall back to localTurn when it isn't available. `call` is callFunction
 * (kit/data/functions.js), passed in so this stays testable.
 */
export async function mirrorTurn(call, store, { items = [], role = "", turns = [], conversationId = null } = {}) {
  try {
    const r = await call(store, "course-tutor", mirrorPayload({ items, role, turns, conversationId }), { fallback: "Gradify AI isn't available right now." });
    const ok = new Set(items.map((i) => i.id));
    if (!r || typeof r.next !== "string" || !r.next.trim()) throw new Error("empty");
    return { feedback: String(r.feedback || ""), used: (r.used || []).map((u) => u.id || u).filter((id) => ok.has(id)), next: r.next, local: false, usage: r.usage };
  } catch (e) {
    return { ...localTurn({ items, turns }), why: e?.signin ? "signin" : "unavailable" };
  }
}
