// The Compass and Quiet Insight (strategy minutes §19 and the Intelligence section; docs/STRATEGY-BUILD-PLAN.md 2.6).
// Pure: no DOM, no storage. One sentence on Sunday evening, worked out from the Week in Review
// (kit/wallet/evidence.js weekReview), never a report or a chart. Never comparative with anyone, never judgemental:
// it compares the learner with their own month before, and when it can't find something honest to say, it says less.
// The Direction question sits next to it: one open question a week, answered in a sentence or ignored.
const pct = (x) => Math.round(x * 100);

/** Sunday from 17:00 until Monday midday: when the Compass shows on Today (the wallet shows it all week). */
export const compassTime = (now = Date.now()) => { const d = new Date(now), h = d.getHours(); return (d.getDay() === 0 && h >= 17) || (d.getDay() === 1 && h < 12); };

/**
 * One sentence about the week.
 * @param {ReturnType<import("./evidence.js").weekReview>} w
 * @param {{ memory?: { q: string, a: string, at: number }[], weather?: { line: string } | null, insight?: object | null }} o
 *   past Direction answers, newest first; a Weather Report pattern from the Wellbeing card (kit/cards/wellbeing
 *   weatherPattern); the week's one insight (kit/intel/insight.js weeklyInsight), offered as a question
 */
export function compass(w, { memory = [], weather = null, insight = null, now = Date.now() } = {}) {
  if (!w) return null;
  if (weather?.line) return { kind: "weather", line: weather.line };
  // Compass Memory: an answer from one to three weeks ago, and what changed since
  const past = memory.find((m) => m?.a && now - m.at > 10 * 864e5 && now - m.at < 25 * 864e5);
  if (past && w.accuracy != null && w.month.accuracy != null && w.accuracy - w.month.accuracy >= 0.05 && w.answers >= 20)
    return { kind: "memory", line: `A couple of weeks ago you said: “${past.a.slice(0, 120)}”. Since then your accuracy is up ${pct(w.accuracy - w.month.accuracy)} points. Something changed. Want to say what?` };
  // the Quiet Insight Engine's one "aha" of the week: a question, with its evidence kept for a tap
  if (insight?.line) return { kind: "insight", line: insight.line, ask: insight.ask, try: insight.try, href: insight.href || null, why: insight.why, week: insight.week, insight: insight.kind, reply: insight.reply || null };
  const m = w.morning, l = w.later;
  if (m.n >= 15 && l.n >= 15 && m.accuracy != null && l.accuracy != null && Math.abs(m.accuracy - l.accuracy) >= 0.1) {
    const am = m.accuracy > l.accuracy;
    return { kind: "time", line: `This week your best sessions were ${am ? "before midday" : "after midday"} (${pct(am ? m.accuracy : l.accuracy)}% against ${pct(am ? l.accuracy : m.accuracy)}%). Want to protect that window next week?` };
  }
  if (w.answers >= 20 && w.month.answers >= 40 && w.accuracy - w.month.accuracy >= 0.05)
    return { kind: "up", line: `Your accuracy this week was ${pct(w.accuracy)}%, ${pct(w.accuracy - w.month.accuracy)} points above your month before. Whatever you're doing, it's working.` };
  if (w.days >= 3 && w.days <= 5) {
    const monthDays = w.month.days / 4;
    return { kind: "rhythm", line: `You studied ${w.days} days and rested ${7 - w.days}.${Math.abs(monthDays - w.days) <= 1 ? " That's the rhythm that's worked for you this month too." : " Rest days are part of the plan, not a gap in it."}` };
  }
  if (w.packs) return { kind: "packs", line: `You made ${w.packs} new study ${w.packs === 1 ? "pack" : "packs"} this week. Next week is a good one for letting ${w.packs === 1 ? "it" : "them"} settle with short reviews.` };
  if (w.days >= 6) return { kind: "steady", line: `You showed up ${w.days} days this week. Make sure one of next week's days is properly off.` };
  if (!w.days) return { kind: "quiet", line: "A quiet week. Nothing is waiting for you: pick up whenever you like." };
  return { kind: "small", line: `${w.days === 1 ? "One day" : `${w.days} days`} of learning this week. Small weeks still count.` };
}

/** The week's Direction question: open, one sentence is enough, answering is optional. */
export function direction(w, { weeksActive = 0 } = {}) {
  if (!w) return null;
  if (weeksActive >= 3) return "You've been consistent for 3 weeks. Is this still the right goal, or has something shifted?";
  if (w.accuracy != null && w.accuracy >= 0.85 && w.answers < w.before.answers * 0.7 && w.before.answers >= 30) return "Your accuracy is high, but your sessions are getting shorter. Are you losing interest, or just getting efficient?";
  if (w.days >= 6) return "You've been studying hard. Is there something else you've been neglecting?";
  return "What's one thing you'd like next week to be about?";
}
