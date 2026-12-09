// Load Balance, Time Debt, Recovery Intelligence and the One Thing Filter (strategy minutes §29; thresholds in §35).
// Pure. These are the parts of Gradify that tell you to do less. They never remove anything, never schedule anything
// without a tap, and never frame rest as falling behind. The lines are offers ("Want to...?") that hedge ("could be",
// "might"), because the app can see study data and not the learner's life; what the learner told us (a weather word,
// a rest day) is used as told, and says so.
// Thresholds, as built (listed in docs/strategy/BACKWARDS.md):
//   Load Balance     3+ active cards AND two of: the last 3 study days each over 125% of the usual day, accuracy down
//                    8+ points week on week, 2+ own habits skipped on half or more of this week's days
//   Time Debt        two of: 3+ late nights (after 23:00) in a week, no day off in 7, a planned task moved on 3+ times,
//                    session length down by 30% (last 3 sessions against the 3 before)
//   Recovery         studied each of the last 4 days AND one of: accuracy down 8+ points, shrinking sessions, a heavy
//                    weather word today (told). Today's plan becomes 5 minutes, then rest.
//   One Thing        5+ open tasks, 3+ sessions stopped in a week, or the learner said "scattered" or chose Overwhelmed Ollie
import { offer, sessionsOf, median, mean, tOf, dayOf, pct, DAY } from "./offers.js";

const LIGHT = 5;   // minutes: the light day
export const lightMinutes = LIGHT;

/** Minutes studied per day, from sessions: Map(day → minutes). */
export const minutesByDay = (sessions = []) => { const m = new Map(); for (const s of sessions) m.set(dayOf(s.start), (m.get(dayOf(s.start)) || 0) + s.minutes); return m; };
const weekAcc = (reviews, now, k) => { const rs = reviews.filter((r) => { const t = tOf(r); return now - t >= k * 7 * DAY && now - t < (k + 1) * 7 * DAY; }); return rs.length >= 10 ? { acc: rs.filter((r) => r.rating !== "again").length / rs.length, n: rs.length } : null; };
const fell = (reviews, now) => { const a = weekAcc(reviews, now, 0), b = weekAcc(reviews, now, 1); return a && b && b.acc - a.acc >= 0.08 ? { from: b.acc, to: a.acc } : null; };
const shrinking = (sessions) => { const real = sessions.filter((s) => s.n >= 4); if (real.length < 6) return null; const a = median(real.slice(-3).map((s) => s.minutes)), b = median(real.slice(-6, -3).map((s) => s.minutes)); return b >= 6 && a <= b * 0.7 ? { from: b, to: a } : null; };
const studiedDays = (sessions) => new Set(sessions.map((s) => dayOf(s.start)));

/**
 * Load Balance: too many cards at once. Offers to pause the least-used one (never the main card) for two weeks.
 * @param {{ cards: { id: string, name: string, lastUsed?: number|null }[], primary?: string|null, reviews: object[], sessions?: object[], habitsSkipped?: number, now?: number }} s
 *   cards: the learner's active cards; habitsSkipped: own habits skipped on half or more of this week's days
 */
export function loadBalance({ cards = [], primary = null, reviews = [], sessions = sessionsOf(reviews), habitsSkipped = 0, now = Date.now() } = {}) {
  if (cards.length < 3) return null;
  const by = minutesByDay(sessions), days = [...by.keys()].sort();
  const usual = median(days.filter((d) => now - Date.parse(`${d}T12:00`) > 7 * DAY && now - Date.parse(`${d}T12:00`) <= 35 * DAY).map((d) => by.get(d)));
  const last3 = days.slice(-3);
  const above = usual >= 5 && last3.length === 3 && last3.every((d) => by.get(d) > usual * 1.25 && now - Date.parse(`${d}T12:00`) <= 5 * DAY);
  const drop = fell(reviews, now);
  const signs = [above, Boolean(drop), habitsSkipped >= 2].filter(Boolean).length;
  if (signs < 2) return null;
  const pausable = cards.filter((c) => c.id !== primary && c.id !== "learn").sort((a, b) => (a.lastUsed || 0) - (b.lastUsed || 0))[0];
  if (!pausable) return null;
  return offer({ id: "load:balance", kind: "load", inferred: true, rank: 70, yes: `Pause ${pausable.name} for 2 weeks`, no: "Keep everything", cooldown: 30,
    line: `There's a lot going on across your cards. Want to pause ${pausable.name} for 2 weeks? It's the one you've used least. Nothing is removed.`,
    basis: [above ? `Your last 3 study days were each over 25% above your usual ${Math.round(usual)} minutes.` : null, drop ? `Accuracy went from ${pct(drop.from)}% to ${pct(drop.to)}% week on week.` : null, habitsSkipped >= 2 ? `${habitsSkipped} habits were skipped on half or more of this week's days.` : null].filter(Boolean).join(" "),
    act: { kind: "pause-card", card: pausable.id, days: 14 } });
}

/** The days still paused: { cardId: "YYYY-MM-DD" } → the ids to treat as paused today. */
export const pausedNow = (paused = {}, now = Date.now()) => Object.entries(paused || {}).filter(([, until]) => until >= dayOf(now)).map(([id]) => id);

/**
 * Time Debt. Late nights, no day off, a task moved on again and again, shrinking sessions: two of the four.
 * @param {{ lateNights: number, reviews: object[], sessions?: object[], pushed?: { title: string, pushed: number }[], now?: number }} s
 */
export function timeDebt({ lateNights = 0, reviews = [], sessions = sessionsOf(reviews), pushed = [], now = Date.now() } = {}) {
  const days = studiedDays(sessions);
  const noRest = Array.from({ length: 7 }, (_, i) => dayOf(now - i * DAY)).every((d) => days.has(d));
  const shrink = shrinking(sessions);
  const sig = [lateNights >= 3 && `${lateNights} late nights this week`, noRest && "no day off in 7 days", pushed.length > 0 && `${pushed[0].title} moved on ${pushed[0].pushed} times`, shrink && `sessions down from about ${Math.round(shrink.from)} to ${Math.round(shrink.to)} minutes`].filter(Boolean);
  if (sig.length < 2) return null;
  return offer({ id: "load:debt", kind: "load", inferred: true, rank: 72, yes: "Make today lighter", no: "I'm fine", cooldown: 10,
    line: "This week could be borrowing against tomorrow. Want a lighter day to even it out?", basis: `${sig.join("; ")}.`, act: { kind: "light-day" } });
}

/**
 * Recovery Intelligence: a lighter default plus a rest option. `word` is the learner's own Weather Report word for
 * today (told), and is used as told.
 */
export function recoveryIntel({ reviews = [], sessions = sessionsOf(reviews), word = null, now = Date.now() } = {}) {
  const days = studiedDays(sessions);
  const run = Array.from({ length: 4 }, (_, i) => dayOf(now - i * DAY)).every((d) => days.has(d));
  const drop = fell(reviews, now), shrink = shrinking(sessions), heavy = ["foggy", "scattered", "restless", "heavy", "stormy"].includes(word);
  if (!(run && (drop || shrink || heavy))) return null;
  return offer({ id: "recovery:light", kind: "recovery", inferred: !heavy, rank: heavy ? 74 : 60, yes: "5 minutes, then rest", no: "Plan as usual", cooldown: 7,
    line: heavy ? `You said ${word} today. Today's plan can be 5 minutes, then rest. Want that?` : "Four days in a row. Today's plan could be 5 minutes, then rest. Want that?",
    basis: [drop ? `Accuracy went from ${pct(drop.from)}% to ${pct(drop.to)}%.` : null, shrink ? `Sessions are shorter than they were.` : null, heavy ? `Your Weather Report word.` : null].filter(Boolean).join(" "), act: { kind: "light-day" } });
}

/**
 * The One Thing Filter: when everything is too much, today is one priority and the rest greys out.
 * @param {{ open: number, abandoned: number, word?: string|null, alter?: string|null, top?: object|null }} s
 * @returns {{ offer: object|null }}
 */
export function oneThing({ open = 0, abandoned = 0, word = null, alter = null } = {}) {
  const told = word === "scattered" || alter === "overwhelmed";
  if (!(told || open >= 5 || abandoned >= 3)) return null;
  return offer({ id: "one-thing", kind: "one-thing", inferred: !told, toldBy: null, rank: told ? 80 : 52, yes: "Just one thing today", no: "Show everything", cooldown: 3,
    line: told ? "Want today to be one thing? Everything else can wait." : "There's a lot on the list. Want today to be just one thing? You can turn it off any time.",
    basis: told ? "You said so." : [open >= 5 ? `${open} open tasks.` : null, abandoned >= 3 ? `${abandoned} sessions stopped part-way this week.` : null].filter(Boolean).join(" "), act: { kind: "one-thing" } });
}

/** The number of open tasks the learner can see: planned study today and ahead that isn't done. */
export const openTasks = (blocks = [], today) => blocks.filter((b) => b.day >= today && !b.done && (b.cal || "study") === "study").length;

/** Whether a day is the light day (5 minutes). `light`: { day } as saved on the learner. */
export const isLight = (light, now = Date.now()) => Boolean(light?.day) && light.day === dayOf(now);
/** Whether the One Thing Filter is on today. */
export const oneThingOn = (state, now = Date.now()) => Boolean(state?.day) && state.day === dayOf(now);

/** Goal Gradient: the distance left, not the percentage done ("2 topics left, about 20 minutes"). */
export function goalGradient({ concepts = [], secPerCard = 25 } = {}) {
  const left = concepts.filter((c) => c.cards > 0 && !["strong", "mastered"].includes(c.level) && c.mastery < 0.8);
  if (!left.length) return null;
  const mins = Math.max(5, Math.round((left.reduce((a, c) => a + Math.max(0, 0.8 - c.mastery) * c.cards * secPerCard * 2.5, 0) / 60) / 5) * 5);
  const n = left.length;
  return { topics: n, minutes: mins, line: n === 1 ? `1 topic left. About ${mins} minutes.` : `${n} topics left, about ${mins} minutes.` };
}

/** Confidence Calibration: what "How sure were you?" shows over a month. High and wrong is worth re-teaching; low and right is worth trusting. */
export function confidenceCheck({ reviews = [], now = Date.now() } = {}) {
  const rs = reviews.filter((r) => r.confidence && now - tOf(r) <= 30 * DAY);
  const lowRight = rs.filter((r) => ["unsure", "guess"].includes(r.confidence) && r.rating !== "again").length;
  const lowAll = rs.filter((r) => ["unsure", "guess"].includes(r.confidence)).length;
  const sureWrong = rs.filter((r) => r.confidence === "sure" && r.rating === "again").length;
  const out = { lowRight, lowAll, sureWrong, offer: null };
  if (lowAll >= 8 && lowRight / lowAll >= 0.6) out.offer = offer({ id: "confidence:trust", kind: "confidence", inferred: false, rank: 30, yes: "Thanks", no: "OK", cooldown: 30,
    line: `You marked ${lowAll} answers as unsure this month and got ${lowRight} of them right. You knew more than you thought.`, act: { kind: "ack" } });
  return out;
}
