// Adaptive Pace, the Fade System, the Minimum Effective Dose and the Micro-Goal Generator
// (strategy minutes §29; thresholds in §35). Pure. The app sides with the learner against its own engagement numbers:
// when someone is flowing it gets quieter, when a habit is formed it steps back, and it finds the smallest dose that works.
// What the learner told us wins: Gradify never overrides their daily time, reminder time or rest days. Everything that
// would change one of those is an offer, and only their tap changes it.
// Thresholds, as built (listed in docs/strategy/BACKWARDS.md so the owner can tune them):
//   Adaptive Pace   easier: under 70% right for two sessions running; harder: over 90% for three; sessions shorter
//                   than planned by 30%+ (median of the last 5) means a shorter drill; longer by 30%+, more depth.
//                   A session counts with 4+ answers. No difficulty setting: this only orders what's shown.
//   Fade            three full weeks in a row at 90%+ right, 30+ answers and 3+ days each, nothing shaky, not
//                   re-entering. It steps back only if the learner says yes. It ends itself if accuracy slips under 80%.
//   Minimum dose    28 days, sessions of up to 7 minutes against 10 or more (4+ of each, 8+ answers each): offered when
//                   the short ones are within 3 points; judged after a week of trying it.
//   Micro-goal      one per week while a Season is running: up to 5 sessions on the topic furthest from done.
import { offer, sessionsOf, median, mean, tOf, dayOf, pct, DAY } from "./offers.js";

const MIN_ANSWERS = 4;

/**
 * @param {{ sessions: ReturnType<typeof sessionsOf>, planned?: number }} s planned: the learner's own daily minutes
 * @returns {{ level: "easier"|"harder"|"same", length: "shorter"|"longer"|"same", revisitBasics: boolean, newShare: number, drillMinutes: number|null }}
 *   newShare: the share of a session that may be new cards (a third by default)
 */
export function adaptivePace({ sessions = [], planned = 20 } = {}) {
  const real = sessions.filter((s) => s.n >= MIN_ANSWERS);
  const last = (n) => real.slice(-n);
  let level = "same";
  if (last(2).length === 2 && last(2).every((s) => s.accuracy < 0.7)) level = "easier";
  else if (last(3).length === 3 && last(3).every((s) => s.accuracy > 0.9)) level = "harder";
  const med = median(last(5).map((s) => s.minutes));
  const length = real.length >= 3 && med != null ? (med <= planned * 0.7 ? "shorter" : med >= planned * 1.3 ? "longer" : "same") : "same";
  let newShare = 1 / 3;
  if (level === "easier") newShare = 0; else if (length === "shorter") newShare = 1 / 6; else if (level === "harder" || length === "longer") newShare = 1 / 2;
  return { level, length, revisitBasics: level === "easier", newShare, drillMinutes: length === "shorter" ? Math.max(5, Math.round(med / 5) * 5) : null };
}

/**
 * Time of day. The hours the learner's own answers go best, as one offer to move the reminder there. Never made when
 * the learner has set a reminder time or study windows themselves (told beats inferred).
 * @param {{ reviews: object[], doorMinute: number|null, now?: number }} s
 */
export function peakOffer({ reviews = [], doorMinute = null, now = Date.now() } = {}) {
  const rows = reviews.filter((r) => now - tOf(r) <= 45 * DAY && Number.isFinite(tOf(r)));
  if (rows.length < 40) return null;
  const hit = Array(24).fill(0), seen = Array(24).fill(0);
  for (const r of rows) { const h = new Date(tOf(r)).getHours(); seen[h]++; if (r.rating !== "again") hit[h]++; }
  // the best two-hour window with enough answers, and clearly better than the rest
  let best = null;
  for (let h = 5; h < 23; h++) { const n = seen[h] + seen[h + 1]; if (n < 20) continue; const a = (hit[h] + hit[h + 1]) / n; if (!best || a > best.a || (a === best.a && seen[h] > seen[best.h])) best = { h, a, n }; }
  const all = rows.filter((r) => r.rating !== "again").length / rows.length;
  if (!best || best.a - all < 0.08) return null;
  const target = best.h * 60 - 5;
  if (doorMinute != null && Math.abs(doorMinute - target) < 60) return null;
  const hh = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}${m < 720 ? "am" : "pm"}`.replace(/^(\d+):/, (_, a) => `${Number(a) % 12 || 12}:`);
  return offer({ id: "pace:peak", kind: "pace", inferred: true, toldBy: "doorMinute", rank: 45, yes: "Move it", no: "Leave it",
    line: `Your answers tend to go best around ${hh(best.h * 60)}. Move your drill reminder to ${hh(target)}? You can change this anytime.`,
    basis: `${pct(best.a)}% right in that window against ${pct(all)}% overall, from ${best.n} answers.`, act: { kind: "door", minute: target } });
}

/** Sessions outside the learner's best window are "optional review", never "missed". `peak`: { from, to } in hours, or null. */
export const optionalLabel = (block, peak) => (peak && (block.cal || "study") === "study" && (block.start_min < peak.from * 60 || block.start_min >= peak.to * 60) ? "Optional review" : null);

/**
 * The Fade System: stepping back once a habit has formed.
 * @param {{ reviews: object[], concepts?: object[], ramp?: { stage: number }, fade?: { since: number }|null, now?: number }} s
 * @returns {{ offer: object|null, end: boolean }} end: a fade that should switch itself off (accuracy slipped)
 */
export function fade({ reviews = [], concepts = [], ramp = null, fade: on = null, now = Date.now() } = {}) {
  const week = (k) => reviews.filter((r) => { const t = tOf(r); return now - t >= k * 7 * DAY && now - t < (k + 1) * 7 * DAY; });
  const stats = [0, 1, 2].map((k) => { const rs = week(k); return { n: rs.length, acc: rs.length ? rs.filter((r) => r.rating !== "again").length / rs.length : null, days: new Set(rs.map((r) => dayOf(tOf(r)))).size }; });
  if (on) { const n = stats[0].n + stats[1].n, acc = n ? (stats[0].n * (stats[0].acc ?? 0) + stats[1].n * (stats[1].acc ?? 0)) / n : null; return { offer: null, end: n >= 20 && acc < 0.8 }; }
  if (ramp?.stage) return { offer: null, end: false };
  if (concepts.some((c) => c.level === "shaky")) return { offer: null, end: false };
  // the last three whole weeks, ending a week ago: this week is still going
  const full = [1, 2, 3].map((k) => { const rs = reviews.filter((r) => { const t = tOf(r); return now - t >= k * 7 * DAY && now - t < (k + 1) * 7 * DAY; }); return { n: rs.length, acc: rs.length ? rs.filter((r) => r.rating !== "again").length / rs.length : 0, days: new Set(rs.map((r) => dayOf(tOf(r)))).size }; });
  if (!full.every((w) => w.n >= 30 && w.acc >= 0.9 && w.days >= 3)) return { offer: null, end: false };
  return { end: false, offer: offer({ id: "fade:step-back", kind: "fade", inferred: true, rank: 40, yes: "Step back", no: "Keep going as I am", cooldown: 45,
    line: "You've got this. We'll be here when you need us. Want shorter drills and fewer reminders for now?",
    basis: `${full.map((w) => pct(w.acc)).reverse().join("%, ")}% right in each of the last 3 weeks.`, act: { kind: "fade" } }) };
}
/** What a Fade changes: the drill is two-thirds as long (never under 5 minutes) and only the digest reminder stays. */
export const fadedMinutes = (minutes) => Math.max(5, Math.round((minutes * 2) / 3));

/**
 * The Minimum Effective Dose: the smallest session that gives the same result.
 * @param {{ sessions: ReturnType<typeof sessionsOf>, dose?: object|null, now?: number }} s dose: a running experiment
 */
export function minimumDose({ sessions = [], dose = null, now = Date.now() } = {}) {
  const recent = sessions.filter((s) => s.n >= MIN_ANSWERS && now - s.start <= 28 * DAY);
  const acc = (xs) => xs.reduce((a, s) => a + s.accuracy * s.n, 0) / xs.reduce((a, s) => a + s.n, 0);
  if (dose?.start) {
    // judge a trial after a week
    if (dose.judged || now - dose.start < 7 * DAY) return null;
    const after = sessions.filter((s) => s.start >= dose.start && s.n >= MIN_ANSWERS), before = sessions.filter((s) => s.start < dose.start && dose.start - s.start <= 28 * DAY && s.n >= MIN_ANSWERS);
    if (after.length < 3 || before.length < 3) return null;
    const a = acc(after), b = acc(before), same = a >= b - 0.03;
    return offer({ id: `dose:result:${dose.start}`, kind: "dose", inferred: false, rank: 56, yes: same ? `Keep ${dose.minutes}` : `Back to ${dose.from}`, no: same ? `Back to ${dose.from}` : `Keep ${dose.minutes}`,
      line: same ? `Same accuracy at ${dose.minutes} minutes as ${dose.from}: ${pct(a)}% against ${pct(b)}%. Keep ${dose.minutes}?` : `Accuracy was ${pct(a)}% at ${dose.minutes} minutes and ${pct(b)}% at ${dose.from}. Go back to ${dose.from}?`,
      act: { kind: "dose-result", keep: same }, cooldown: 7 });
  }
  const short = recent.filter((s) => s.minutes <= 7), long = recent.filter((s) => s.minutes >= 10);
  if (short.length < 4 || long.length < 4 || short.reduce((a, s) => a + s.n, 0) < 8 || long.reduce((a, s) => a + s.n, 0) < 8) return null;
  const sa = acc(short), la = acc(long);
  if (sa < la - 0.03) return null;
  const from = Math.round(median(long.map((s) => s.minutes)) / 5) * 5 || 10, to = Math.max(5, Math.round(median(short.map((s) => s.minutes)) / 5) * 5);
  if (to >= from) return null;
  return offer({ id: "dose:try", kind: "dose", inferred: true, rank: 48, yes: `Try ${to} for a week`, no: "Keep it as it is", cooldown: 30,
    line: `Same accuracy at ${to} minutes as ${from}. Try ${to} for a week?`, basis: `${pct(sa)}% right in ${short.length} short sessions, ${pct(la)}% in ${long.length} longer ones, over the last 4 weeks.`, act: { kind: "dose", from, minutes: to } });
}

// ---------- Micro-Goals ----------
const mondayOf = (now) => { const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayOf(d.getTime()); };
export const weekKey = mondayOf;

/**
 * This week's one-week experiment inside the running Season. Sessions are 5 to 10 minutes; the number follows the
 * learner's own rest days, and after a week that fell short the aim comes down to what actually happened.
 * @param {{ season: object|null, topic: { name: string, mastery?: number|null }|null, minutes?: number, rest?: number[], last?: { planned: number, done: number }|null, dose?: number|null, now?: number }} s
 *   rest: weekdays the learner keeps free (0 = Sunday)
 * @returns {{ week: string, topic: string, n: number, minutes: number, target: number, line: string, adjusted: boolean }|null}
 */
export function microGoal({ season = null, topic = null, minutes = 20, rest = [], last = null, dose = null, now = Date.now() } = {}) {
  if (!season || !topic?.name) return null;
  const free = 7 - new Set(rest).size;
  let n = Math.max(1, Math.min(5, free)), adjusted = false, line;
  const mins = Math.min(10, Math.max(5, Math.round((dose || minutes) / 5) * 5));
  const m = topic.mastery;
  const target = m != null ? Math.min(90, Math.max(70, Math.ceil((m * 100 + 15) / 5) * 5)) : 90;
  const base = `This week: master ${topic.name}. ${n} × ${mins} min. ${target}% by Friday.`;
  if (last && last.planned > 0 && last.done < last.planned) { n = Math.max(2, Math.min(n, last.done)); adjusted = true; line = `Last week was ${last.done} of ${last.planned}. This week, aim for ${n}. ${topic.name}, ${n} × ${mins} min.`; }
  else line = base;
  return { week: mondayOf(now), topic: topic.name, n, minutes: mins, target, line, adjusted };
}

/** The whole sessions done since the goal's week began (a session is 4+ answers on any day of that week). */
export const microProgress = (goal, sessions = []) => {
  if (!goal) return { done: 0 };
  const from = Date.parse(`${goal.week}T00:00:00`), to = from + 7 * DAY;
  return { done: sessions.filter((s) => s.n >= MIN_ANSWERS && s.start >= from && s.start < to).length };
};

/** The mean answer pace, as a quick check that a faded or shortened drill still fits (seconds per card). */
export const secondsPerCard = (sessions = []) => { const m = mean(sessions.flatMap((s) => s.ms)); return m ? Math.round(m / 1000) : null; };
