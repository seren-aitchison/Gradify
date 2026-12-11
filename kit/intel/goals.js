// Goals and nudges that were still unbuilt (strategy minutes §29, "Prioritisation and nudges", "Goals", "Insight and
// reflection"; docs/strategy/BACKWARDS.md). Pure: no DOM, no storage. Each returns an offer in kit/intel/state.js's
// shape ({ kind, title, line, ask, why, yes, no, alt? }) or null, and joins state.js offers(), so Today still shows one
// question at most and a "no" rests it for a month.
//   goalDrift   Goal Drift Detector: another card has had the learner's attention for over a week while the primary
//               card hasn't → "Make X your primary card for a while?" Learn stays in the stack; nothing is lost.
//   forgotten   Forgetting to Remember: a habit that was done, then hasn't come up for 3 weeks while other habits
//               still are → keep it, let it go, or not now.
//   serendipity Serendipity Engine: three days on one topic with answers still mostly wrong → a different angle (a
//               lesson, a worked example) through search. An interview in the plan → practise saying it out loud.
//   whisper     Priority Whisper, Opportunity Cost and Confidence Mirror for one Life Admin task: overdue and small →
//               "a 10-minute job"; waiting for weeks → "5 minutes, just to break the seal?"; due soon and small → "while
//               it's small". Never a penalty, never a guess at a cost the learner didn't enter.
//   framing     Temporal Empathy: one short line for the day and time ("Quick win before the week starts").
// Rules kept (as state.js): a question, never a statement about the learner; no "I noticed"; only their own data.
const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const offer = (o) => ({ no: { label: "Not now" }, ...o });
const daysAgo = (t, now) => Math.floor((now - t) / DAY);
const quote = (s, n = 60) => `“${String(s || "").slice(0, n)}”`;

export const GOALS = Object.freeze({ driftOther: 3, driftPrimary: 10, forgotDays: 21, angleDays: 3, angleShare: 0.6, angleAcc: 0.7, angleMin: 8,
  whisperMins: 20, waitingDays: 14, soonDays: 7 });
const G = GOALS;

/**
 * @param {{ primary: string, active: string[], lastUsed: Record<string, number>, names: Record<string, string>, lastAnswer?: number|null, now?: number }} c
 */
export function goalDrift({ primary, active = [], lastUsed = {}, names = {}, lastAnswer = null, now = Date.now() } = {}) {
  if (!primary || active.length < 2) return null;
  // Learn is used by studying, not only by opening its card: the last answer counts as using it
  const used = (id) => Math.max(lastUsed[id] || 0, id === "learn" ? lastAnswer || 0 : 0);
  const p = used(primary);
  if (p && daysAgo(p, now) < G.driftPrimary) return null;
  const other = active.filter((id) => id !== primary && used(id) && daysAgo(used(id), now) <= G.driftOther).sort((a, b) => used(b) - used(a))[0];
  if (!other) return null;
  const P = names[primary] || primary, O = names[other] || other;
  return offer({ kind: "drift", title: "Your cards",
    line: `${O} has had your attention lately, more than ${P}.`,
    ask: `Make ${O} your primary card for a while? ${P} stays in your stack, and nothing in it is lost.`,
    why: `${P} last used ${p ? `${daysAgo(p, now)} days ago` : "a while ago"}; ${O} ${daysAgo(used(other), now) === 0 ? "today" : `${daysAgo(used(other), now)} days ago`}. If you'd rather not, this won't ask again for a month.`,
    yes: { label: `Make ${O} primary`, action: "primary", card: other }, no: { label: "Keep it as it is" } });
}

/**
 * @param {{ habits: { done?: Record<string, string[]>, off?: string[] }, labels: Record<string, string>, now?: number }} c
 */
export function forgotten({ habits = {}, labels = {}, now = Date.now() } = {}) {
  const off = new Set(habits.off || []), last = {};
  for (const [day, ids] of Object.entries(habits.done || {})) for (const id of ids || []) if (!last[id] || day > last[id]) last[id] = day;
  const today = key(now), recent = Object.values(last).some((d) => daysAgo(Date.parse(`${d}T12:00`), Date.parse(`${today}T12:00`)) <= 7);
  if (!recent) return null;   // nothing at all lately is a break, not a forgotten habit (the Return Loop handles that)
  const stale = Object.entries(last).filter(([id, d]) => labels[id] && !off.has(id) && daysAgo(Date.parse(`${d}T12:00`), Date.parse(`${today}T12:00`)) >= G.forgotDays)
    .sort((a, b) => a[1].localeCompare(b[1]))[0];
  if (!stale) return null;
  const [id, d] = stale, weeks = Math.floor(daysAgo(Date.parse(`${d}T12:00`), Date.parse(`${today}T12:00`)) / 7);
  return offer({ kind: `forgot:${id}`, title: "Habits",
    line: `${quote(labels[id])} hasn't come up for ${weeks} weeks.`,
    ask: "Keep it on your board, or let it go? Letting go only takes it off the board; you can add it back any time.",
    why: `Last ticked on ${new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}, while other habits have been ticked this week.`,
    yes: { label: "Keep it", action: "keep" }, alt: { label: "Let it go", action: "habit-off", habit: id } });
}

/**
 * @param {{ answers: { t: number, right: boolean, card?: string }[], cards: { id: string, topic?: string }[], blocks?: object[], career?: boolean, now?: number }} c
 */
export function serendipity({ answers = [], cards = [], blocks = [], career = false, now = Date.now() } = {}) {
  const today = key(now), soon = key(now + 3 * DAY);
  const interview = career && blocks.find((b) => b.day >= today && b.day <= soon && /\binterview\b/i.test(b.title || ""));
  if (interview) return offer({ kind: "interview", title: "Career",
    line: `${quote(interview.title)} is ${interview.day === today ? "today" : interview.day === key(now + DAY) ? "tomorrow" : "in the next few days"}.`,
    ask: "Want to practise saying what you've done, out loud, before then? About 5 minutes.",
    why: "From your plan: an event with “interview” in its name in the next 3 days.",
    yes: { label: "Practise", action: "link", href: "#/career" } });
  const topicOf = new Map(cards.map((c) => [c.id, c.topic || null]));
  const days = Array.from({ length: G.angleDays }, (_, i) => key(now - (i + (answers.some((a) => key(a.t) === today) ? 0 : 1)) * DAY));
  let topic = null, n = 0, right = 0;
  for (const d of days) {
    const xs = answers.filter((a) => key(a.t) === d && topicOf.get(a.card));
    if (xs.length < G.angleMin) return null;
    const count = {}; for (const a of xs) { const t = topicOf.get(a.card); count[t] = (count[t] || 0) + 1; }
    const [top, c] = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
    if (c / xs.length < G.angleShare || (topic && top !== topic)) return null;
    topic = top; const on = xs.filter((a) => topicOf.get(a.card) === top); n += on.length; right += on.filter((a) => a.right).length;
  }
  if (!topic || right / n >= G.angleAcc) return null;
  return offer({ kind: "angle", title: "A different angle",
    line: `Three days on ${topic}.`,
    ask: "Want a different angle on it? A lesson or a worked example can click where flashcards don't.",
    why: `${n} answers on ${topic} across the last 3 days, ${Math.round((right / n) * 100)}% right. Cards alone may not be the best way in for this one.`,
    yes: { label: "Find another way in", action: "link", href: `#/search?q=${encodeURIComponent(topic)}` } });
}

/**
 * One Life Admin task, said the kind way. `tasks`: kit/cards/life_admin adminView().tasks ({ title, days, mins, created, claimedBy, type }).
 * Bills due within 3 days are state.js crossCard's, so they're left to it.
 */
export function whisper({ tasks = [], now = Date.now() } = {}) {
  const open = tasks.filter((t) => !t.claimedBy && !t.done && Number(t.mins) > 0 && !(t.type === "bill" && t.days >= 0 && t.days <= 3));
  const small = (t) => Number(t.mins) <= G.whisperMins, waiting = (t) => (t.created ? daysAgo(Date.parse(`${t.created}T12:00`), Date.parse(`${key(now)}T12:00`)) : 0);
  const late = open.filter((t) => t.days < 0 && small(t)).sort((a, b) => a.days - b.days)[0];
  if (late) {
    const d = -late.days, ago = d >= 14 ? `${Math.floor(d / 7)} weeks` : `${d} ${d === 1 ? "day" : "days"}`;
    return offer({ kind: "whisper", title: "Life Admin",
      line: `${quote(late.title)} is ${ago} overdue. It's a ${late.mins}-minute job.`,
      ask: "Today's a good day for it?", why: `Due ${ago} ago, from your Life Admin card. The minutes are your own estimate${late.estimated ? " (or Gradify's)" : ""}.`,
      yes: { label: "Open it", action: "link", href: "#/admin" }, no: { label: "Not today" } });
  }
  const stuck = open.filter((t) => waiting(t) >= G.waitingDays && t.days >= 0).sort((a, b) => waiting(b) - waiting(a))[0];
  if (stuck) return offer({ kind: "whisper", title: "Life Admin",
    line: `${quote(stuck.title)} has been waiting ${Math.floor(waiting(stuck) / 7)} ${Math.floor(waiting(stuck) / 7) === 1 ? "week" : "weeks"}.`,
    ask: "5 minutes now, just to break the seal? You don't have to finish it.",
    why: `Added ${waiting(stuck)} days ago and still open. Starting is usually the hard part, not the task.`,
    yes: { label: "Just open it", action: "link", href: "#/admin" }, no: { label: "Not today" } });
  const due = open.filter((t) => t.days >= 0 && t.days <= G.soonDays && small(t)).sort((a, b) => a.days - b.days)[0];
  if (due) return offer({ kind: "whisper", title: "Life Admin",
    line: `${quote(due.title)} is due ${due.when || `in ${due.days} days`}. It's ${due.mins} minutes, and today has room.`,
    ask: "Do it now, while it's small?", why: "A short Life Admin task due within a week.",
    yes: { label: "Open it", action: "link", href: "#/admin" }, no: { label: "Later" } });
  return null;
}

/** Temporal Empathy: one line for the moment, or null. Never pressure; weekends and late evenings get lighter words. */
export function framing(now = Date.now(), { examIn = null } = {}) {
  const d = new Date(now), day = d.getDay(), h = d.getHours();
  if (h >= 22 || h < 5) return "Late one. Five minutes counts, and so does sleep.";
  if (examIn != null && examIn >= 0 && examIn <= 21) return examIn <= 1 ? "Exam close. Light review, then rest." : `${examIn} days to your exam. Short and steady does it.`;
  if (day === 0 && h >= 16) return "Sunday evening. A quick win before the week starts?";
  if (day === 1 && h < 12) return "Monday morning. One small thing is enough to start the week.";
  if (day === 5 && h >= 15) return "Friday afternoon. Something short, then the weekend.";
  if ((day === 6 || day === 0) && h < 12) return "Weekend morning. Keep it light if you like.";
  return null;
}
