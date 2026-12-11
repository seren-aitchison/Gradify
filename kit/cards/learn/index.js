// The Learn card (the first card, always on). Today's one action, from the same model Today uses: "Today: 12 min on
// Cell Transport". Pure over what it's given (ctx.top from Gradify Intelligence, ctx.due, ctx.cards).
import { face, minutes } from "../shared/face.js";

export function learnFace({ top = null, due = 0, cards = 0, minutesPerCard = 8 / 60, href = "#/study" } = {}) {
  if (top?.title) return face(`Today: ${minutes(top.mins || 10)} on ${top.title}`, top.href || href, { why: top.why || "" });
  if (due) return face(`Today: ${minutes(due * minutesPerCard)} of reviews`, "#/study", { why: `${due} ${due === 1 ? "card is" : "cards are"} due.` });
  if (cards) return face("Nothing due today", "#/progress", { cta: "See your progress", why: "Your memory is on schedule." });
  return face("Turn your notes into checked flashcards", "#/new", { cta: "Add notes" });
}
export { learnFace as todayFace };
