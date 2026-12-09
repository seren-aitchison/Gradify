// The AI Interview Mirror's requests (strategy minutes §14, "AI Interview Mirror"): adaptive practice questions from
// the learner's own wallet evidence, and feedback on how they put an answer. It is practice, not selection: nothing
// here goes to an employer. Pure: it builds what is sent to course-tutor (mode "interview", kit/assess/tutor.js) and
// tidies what comes back. The call itself is in kit/app/career-views.js, through kit/data/functions.js, and only works
// while Gradify AI is switched on (the server answers "ai_off" otherwise).
// What leaves the device is only the evidence items the learner has ticked (id, title, plain-words line, grade),
// the question and their answer: never their name, email, account or anything else from the wallet.
const MAX_EVIDENCE = 12;

/** Evidence as the request carries it. `chosen` is the set of item ids the learner allowed; nothing is sent by default. */
export function mirrorEvidence(items = [], chosen = []) {
  const ok = new Set(chosen);
  return items.filter((i) => ok.has(i.id)).slice(0, MAX_EVIDENCE).map((i) => ({ id: i.id, title: i.title || "", line: i.line, grade: i.grade }));
}
export function askBody({ evidence, role = "", asked = [], conversationId = null }) {
  return { mode: "interview", step: "ask", subject: "career", role, evidence, asked: asked.slice(-10), ...(conversationId ? { conversationId } : {}) };
}
export function feedbackBody({ evidence, role = "", question, answer, conversationId = null }) {
  return { mode: "interview", step: "feedback", subject: "career", role, evidence, question, answer, ...(conversationId ? { conversationId } : {}) };
}
export const canAsk = (evidence) => Array.isArray(evidence) && evidence.length > 0;

/** What to tell the learner when Gradify AI can't answer, by the reason the server gave. Practice without AI still works. */
export function unavailable(err) {
  if (err?.reason === "ai_off") return "The Interview Mirror needs Gradify AI, which isn't switched on yet. Your own prompts above work without it.";
  if (err?.signin) return "Sign in to use the Interview Mirror. Your own prompts above work without it.";
  return err?.message || "The Interview Mirror couldn't answer just now. Your own prompts above still work.";
}
