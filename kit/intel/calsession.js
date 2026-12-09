// The Calibration session (strategy minutes §29; thresholds in §35). Pure.
// After the first week, five minutes of ordinary drilling that isn't a quiz and has no score. Gradify watches how the
// five minutes go (not what the learner says about themselves) and offers a small profile: whether a drill holds up
// for 5 minutes or fits 2 better, and (from sessions on later days) whether mornings or evenings suit.
// The result is an offer, never a change: the learner's own daily time stays theirs until they tap yes.
// Diagram against text recall needs flashcards with a diagram on them; Gradify's cards don't carry one yet, so that
// step is skipped honestly (`format: null`) until they do.
// Thresholds, as built: due 7+ days after the first activity; drill: a session of 4+ minutes and 12+ answers, the
// 5-minute drill is kept when accuracy after minute 2 is within 5 points of the first 2 minutes; time of day:
// 8+ answers in each of before noon and after 17:00, 8+ points apart.
import { offer, sessionsOf, tOf, pct, DAY } from "./offers.js";

/** Whether to offer the calibration session: a week since the first activity, not done, not started a while ago. */
export function calibrationOffer({ firstAt = null, calibration = null, now = Date.now() } = {}) {
  if (calibration?.done || !Number.isFinite(firstAt) || now - firstAt < 7 * DAY) return null;
  if (calibration?.startedAt && now - calibration.startedAt < 3 * DAY) return null;
  return offer({ id: "calibration:start", kind: "calibration", inferred: false, rank: 41, yes: "Start 5 minutes", no: "Not now", cooldown: 14,
    line: "Want a 5-minute warm-up that helps Gradify fit your drills to you? It isn't a quiz, and nothing is scored.", act: { kind: "calibration", href: "#/study/min:5" } });
}

/** The steps, for whatever material there is. `diagramCards`: how many cards carry a diagram. */
export const calibrationSteps = ({ diagramCards = 0 } = {}) => [
  { id: "format", ask: "Diagram or text", skipped: diagramCards < 6 ? "No diagram cards yet" : null },
  { id: "drill", ask: "2 minutes or 5" },
  { id: "time", ask: "Morning or evening", over: "the next few days" },
];

/**
 * Score a calibration from the answers since it began.
 * @param {{ reviews: object[], startedAt: number }} s
 * @returns {{ drill: 2|5|null, time: "morning"|"evening"|null, format: null, basis: string[], done: boolean }}
 */
export function scoreCalibration({ reviews = [], startedAt = 0 } = {}) {
  const after = reviews.filter((r) => tOf(r) >= startedAt);
  const sess = sessionsOf(after);
  const basis = []; let drill = null, time = null;
  const long = sess.find((s) => s.minutes >= 4 && s.n >= 12);
  if (long) {
    const cut = long.start + 2 * 60e3, a = long.rows.filter((r) => tOf(r) < cut), b = long.rows.filter((r) => tOf(r) >= cut);
    if (a.length >= 4 && b.length >= 4) {
      const pa = a.filter((r) => r.rating !== "again").length / a.length, pb = b.filter((r) => r.rating !== "again").length / b.length;
      drill = pb >= pa - 0.05 ? 5 : 2;
      basis.push(`${pct(pa)}% right in the first 2 minutes, ${pct(pb)}% after.`);
    }
  }
  const rows = after.map((r) => ({ h: new Date(tOf(r)).getHours(), ok: r.rating !== "again" }));
  const am = rows.filter((r) => r.h < 12), pm = rows.filter((r) => r.h >= 17);
  if (am.length >= 8 && pm.length >= 8) {
    const aa = am.filter((r) => r.ok).length / am.length, pp = pm.filter((r) => r.ok).length / pm.length;
    if (Math.abs(aa - pp) >= 0.08) { time = aa > pp ? "morning" : "evening"; basis.push(`${pct(aa)}% right before noon, ${pct(pp)}% after 5pm.`); }
  }
  return { drill, time, format: null, basis, done: drill != null };
}

/** The result, as an offer: what the five minutes showed and what Gradify would change if the learner says yes. */
export function calibrationResult({ profile } = {}) {
  if (!profile?.done) return null;
  const line = profile.drill === 5 ? "Your answers held up for the full 5 minutes. Want drills of 5 minutes as your starting point?" : "Your answers were best in the first 2 minutes. Want drills to start with a 2-minute round?";
  return offer({ id: "calibration:result", kind: "calibration", inferred: true, rank: 43, yes: "Yes", no: "Keep my usual", cooldown: 30, line,
    basis: [...profile.basis, profile.time ? `${profile.time === "morning" ? "Mornings" : "Evenings"} went better.` : ""].filter(Boolean).join(" "),
    act: { kind: "profile", profile: { drill: profile.drill, time: profile.time } } });
}
