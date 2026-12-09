// The daily loop's quieter parts (docs/STRATEGY-BUILD-PLAN.md batch 4; strategy minutes §17, §24 and §26):
//   reentry      the Re-entry Ramp: after a gap, shorter days for a while. Never announced.
//   restart      what Today says after a gap, and the one-line Return Loop after a month or more.
//   tenSecondWin Today's 10-second win: one missed question, one card, or one mind-map node.
//   windDown     after the learner's evening time, Today becomes a closing ritual with tomorrow's preview.
//   quiet/rest   Quiet Mode and "rest today": one day each, back to normal the next day without comment.
//   RESET        the Reset button's three choices.
// Pure (no storage, no DOM), so tests hold the rules: no loss framing, no backlog, no comparison with anyone else.
const DAY = 864e5;
// the learner's own calendar day (local time), as kit/intel/memory.js dayKey
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const between = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / DAY);

/**
 * The Re-entry Ramp. After a gap of 3+ days, the first week back is 5-minute days with nothing new; after a gap of a
 * week or more, the second week is 8 minutes with one new topic. Then normal. Today counts as a return when the
 * learner has been away 3+ days, even before they've done anything.
 * @param {string[]} days the days (YYYY-MM-DD) with any learning  @param {number} now
 * @returns {{ stage: 0|1|2, minutes: number|null, newTopics: number|null, gap: number }}
 */
export function reentry(days, now = Date.now()) {
  const today = key(now), list = [...new Set(days)].filter((d) => d <= today).sort();
  const none = { stage: 0, minutes: null, newTopics: null, gap: 0 };
  if (!list.length) return none;
  // the latest return: the first day after a gap of 3+ days (today, if they've been away that long)
  let back = null, gap = 0;
  if (between(list.at(-1), today) >= 3) { back = today; gap = between(list.at(-1), today); }
  else for (let i = list.length - 1; i > 0; i--) { const g = between(list[i - 1], list[i]); if (g >= 3) { back = list[i]; gap = g; break; } }
  if (!back) return none;
  const since = between(back, today);
  if (since < 7) return { stage: 1, minutes: 5, newTopics: 0, gap };
  if (since < 14 && gap >= 7) return { stage: 2, minutes: 8, newTopics: 1, gap };
  return none;
}
/** The day's minutes with the ramp applied: never more than the learner's own, never announced. */
export const rampMinutes = (base, ramp) => (ramp?.minutes ? Math.min(base || ramp.minutes, ramp.minutes) : base);

/**
 * What Today says after a gap (3+ days). After 30+ days, a one-line summary of what's kept (the Return Loop).
 * @param {{ days: string[], packs?: number, accuracy?: number|null, now?: number }} s
 */
export function restart({ days = [], packs = 0, accuracy = null, now = Date.now() }) {
  const last = [...days].sort().at(-1);
  if (!last) return null;
  const away = between(last, key(now));
  if (away < 3) return null;
  const month = new Date(`${last}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const kept = [packs ? `${packs} study ${packs === 1 ? "pack" : "packs"}` : null, accuracy != null ? `${Math.round(accuracy * 100)}% accuracy` : null].filter(Boolean).join(", ");
  return {
    away, long: away >= 30,
    title: "Welcome back.",
    line: away >= 30 ? `You were last here in ${month}${kept ? `: ${kept}, all still here` : ", and everything you did is still here"}. Pick up where you left off, or start something new?` : "Pick up where you left off, or start something new? Your progress is still here.",
    note: "Your past effort doesn't depend on what you do next.",
  };
}

/**
 * Today's 10-second win: the smallest real thing to do. A question missed in the last week first (fixing it is the
 * most useful 10 seconds), then a card that's due, then one mind-map node (a topic to say out loud).
 * @param {{ missed?: {id, front}[], due?: {id, front}[], topics?: string[] }} s
 */
export function tenSecondWin({ missed = [], due = [], topics = [] } = {}) {
  if (missed.length) return { kind: "missed", title: "One missed question", line: missed[0].front, href: `#/study/card:${missed[0].id}`, cta: "Try it again" };
  if (due.length) return { kind: "card", title: "One card", line: due[0].front, href: `#/study/card:${due[0].id}`, cta: "Answer it" };
  if (topics.length) return { kind: "node", title: "One mind-map node", line: `Say what you know about ${topics[0]} in one breath.`, href: "#/progress", cta: "Done" };
  return null;
}

/** Wind Down: from the learner's evening time (21:00 unless they chose another) until 4am. */
export const windDownNow = (minute, from = 21 * 60) => minute >= from || minute < 4 * 60;
/**
 * Tomorrow's preview for the Wind Down card, from tomorrow's planned study blocks. Says when tomorrow is heavier than
 * the learner's usual day and offers to move something, rather than deciding for them.
 */
export function tomorrowPreview(blocks = [], { usual = 20, now = Date.now() } = {}) {
  const t = key(now + DAY), list = blocks.filter((b) => b.day === t && (b.cal || "study") === "study" && !b.done).sort((a, b) => a.start_min - b.start_min);
  if (!list.length) return { line: "Tomorrow is open. Nothing planned yet, and that's fine.", heavy: false, minutes: 0 };
  const minutes = list.reduce((a, b) => a + b.end_min - b.start_min, 0), first = list[0];
  const hh = `${String(Math.floor(first.start_min / 60)).padStart(2, "0")}:${String(first.start_min % 60).padStart(2, "0")}`;
  const heavy = minutes > usual * 1.25;
  return { minutes, heavy, line: `Tomorrow: ${minutes} minutes${list.length > 1 ? ` in ${list.length} sessions` : ""}, starting with ${first.title} at ${hh}.${heavy ? " That's heavier than usual: want to move something?" : ""}` };
}

/** Quiet Mode and "rest today" are for one day: on the day they were chosen, and gone the next without a word. */
export const isToday = (day, now = Date.now()) => Boolean(day) && day === key(now);

export const RESET = [
  { id: "breathe", label: "I need 2 minutes", line: "Breathe in for four, out for six. That's all for now." },
  { id: "vent", label: "I need to vent", line: "Say it here. Nobody reads it, nothing analyses it, and it isn't saved." },
  { id: "nothing", label: "I need to do nothing", line: "That's allowed. Come back when you're ready." },
];
