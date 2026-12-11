// Gradify Intelligence, the rest of the catalogue, in one place (strategy minutes §29, §35; docs/strategy/BACKWARDS.md).
// Pure. Takes the learner's data (already loaded by kit/intel/model.js, nothing new is fetched or sent) and returns:
//   state     how the latest session is going (rushed / flow / struggling / avoidance)
//   pace      Adaptive Pace: what to order differently, quietly (never a difficulty setting)
//   fingerprint, gradient, microGoal   private reads, shown only when they help
//   offer     the ONE quiet offer for today, or null. Never a list, never a backlog.
// The rules that bind every line here are in offers.js: what the learner told us beats what we inferred; an inference
// is asked, not stated; "I noticed" is never said. State is saved on the learner as intel.signals:
//   { answered, paused, light, oneThing, dose, fade, careful, microGoal, calibration, told, experiment }
import { INTEL_DEFAULTS } from "./schedule.js";
import { offer, sessionsOf, filterOffers, pickOne, tOf, dayOf, DAY } from "./offers.js";
import { detectState, answersOf, friction, pushedOf, unblockOffer, stateLine } from "./inferred-state.js";
import { adaptivePace, peakOffer, fade, fadedMinutes, minimumDose, microGoal, microProgress, weekKey } from "./pace.js";
import { loadBalance, timeDebt, recoveryIntel, oneThing, openTasks, goalGradient, confidenceCheck, isLight, oneThingOn, lightMinutes, pausedNow } from "./load.js";
import { patternMirror, learningFingerprint, latentGoal } from "./patterns.js";
import { calibrationOffer, scoreCalibration, calibrationResult } from "./calsession.js";
import { recalibration } from "./rhythm.js";

/** What the learner set themselves (so Gradify infers nothing about it). */
export function toldOf({ intel = {}, learner = {} } = {}) {
  const told = new Set();
  if (Number.isFinite(intel.notify?.doorMinute)) told.add("doorMinute");
  if (intel.energy && intel.energy !== "none") told.add("windows");
  if ((intel.rest || []).length) told.add("windows");
  if (JSON.stringify(intel.weekday || INTEL_DEFAULTS.weekday) !== JSON.stringify(INTEL_DEFAULTS.weekday) || JSON.stringify(intel.weekend || INTEL_DEFAULTS.weekend) !== JSON.stringify(INTEL_DEFAULTS.weekend)) told.add("windows");
  if (learner.welcome?.focus) told.add("focus");
  return told;
}

/** Study minutes per subject over the last 21 days: each session's minutes shared out by the packs it drew on. */
export function minutesBySubject({ reviews = [], cards = [], docs = [], now = Date.now() } = {}) {
  const siteOfCard = new Map(); const docSite = new Map(docs.map((d) => [d.id, d.site]));
  for (const c of cards) if (docSite.get(c.document_id)) siteOfCard.set(c.id, docSite.get(c.document_id));
  const out = {};
  for (const s of sessionsOf(reviews.filter((r) => now - tOf(r) <= 21 * DAY))) {
    const rows = s.rows.map((r) => siteOfCard.get(r.card_id)).filter(Boolean);
    for (const k of rows) out[k] = (out[k] || 0) + s.minutes / rows.length;
  }
  return out;
}

const lateNightsOf = (rows, now) => new Set(rows.filter((t) => Number.isFinite(t) && now - t <= 7 * DAY).filter((t) => { const h = new Date(t).getHours(); return h >= 23 || h < 3; }).map((t) => dayOf(t - (new Date(t).getHours() < 3 ? DAY : 0)))).size;

/**
 * @param {{ cards?: object[], reviews?: object[], activity?: object[], blocks?: object[], ledger?: object[], concepts?: object[], docs?: object[],
 *   profile?: object, learner?: object, intel?: object, ramp?: { stage: number }, season?: object|null, states?: object[], primary?: string|null,
 *   word?: string|null, alter?: string|null, labels?: Record<string,string>, habits?: object[], dailyMinutes?: number, ai?: boolean, now?: number }} d
 */
export function signalsOf(d = {}) {
  const now = d.now ?? Date.now(), today = dayOf(now), intel = d.intel || {}, sig = intel.signals || {};
  const reviews = d.reviews || [], cards = d.cards || [], ledger = d.ledger || [], blocks = d.blocks || [];
  const sessions = sessionsOf(reviews), told = toldOf({ intel, learner: d.learner });
  const starts = ledger.filter((e) => e.event === "session_started").map(tOf);
  const st = detectState({ answers: now - Math.max(0, ...reviews.map(tOf).filter(Number.isFinite)) < 30 * 60e3 ? answersOf(reviews, cards) : [], starts, now });
  const pace = adaptivePace({ sessions, planned: d.dailyMinutes || 20 });
  const fp = learningFingerprint({ reviews, cards, ledger });
  const season = d.season || null, weak = (d.concepts || []).filter((c) => c.seen && c.level !== "mastered" && c.level !== "strong").sort((a, b) => a.mastery - b.mastery)[0];
  const last = sig.microGoal && sig.microGoal.week !== weekKey(now) ? { planned: sig.microGoal.n, done: microProgress(sig.microGoal, sessions).done } : null;
  const goal = microGoal({ season, topic: weak ? { name: weak.name, mastery: weak.mastery } : null, minutes: d.dailyMinutes || 20, rest: intel.rest || [], last, dose: sig.dose?.minutes, now });
  const word = d.word || null, pushed = pushedOf(blocks, today);
  const cardList = (d.states || []).filter((s) => s.status === "active").map((s) => ({ id: s.id, name: s.name, lastUsed: d.learner?.cards?.lastUsed?.[s.id] || 0 }));
  const lateNights = lateNightsOf([...reviews.map(tOf), ...(d.activity || []).map(tOf)], now);
  const concepts = d.concepts || [];
  const profile = sig.calibration?.startedAt && !sig.calibration.done ? scoreCalibration({ reviews, startedAt: sig.calibration.startedAt }) : null;
  const firstAt = Math.min(...[...reviews, ...(d.activity || [])].map(tOf).filter(Number.isFinite));
  const fd = fade({ reviews, concepts, ramp: d.ramp, fade: sig.fade || null, now });
  const paceOffer = pace.length === "shorter" && pace.drillMinutes && pace.drillMinutes < (d.dailyMinutes || 20) && !sig.dose
    ? offer({ id: "pace:drill", kind: "pace", inferred: true, rank: 39, yes: `Make it ${pace.drillMinutes}`, no: "Keep my time", cooldown: 21,
      line: `Your sessions have been about ${pace.drillMinutes} minutes. Want drills to be ${pace.drillMinutes} minutes, so each one finishes?`, basis: "The middle of your last 5 sessions.", act: { kind: "dose", from: d.dailyMinutes || 20, minutes: pace.drillMinutes } }) : null;
  const candidates = [
    oneThing({ open: openTasks(blocks, today), abandoned: ledger.filter((e) => e.event === "session_abandoned" && now - tOf(e) <= 7 * DAY).length, word, alter: d.alter || null }),
    recoveryIntel({ reviews, sessions, word, now }),
    timeDebt({ lateNights, reviews, sessions, pushed, now }),
    loadBalance({ cards: cardList, primary: d.primary || null, reviews, sessions, habitsSkipped: (d.habits || []).filter((h) => h.skipped).length, now }),
    ...friction({ ledger, reviews, cards, habits: d.habits || [], now, ai: Boolean(d.ai) }),
    unblockOffer(pushed),
    profile?.done ? calibrationResult({ profile }) : null,
    minimumDose({ sessions, dose: sig.dose || null, now }),
    calibrationOffer({ firstAt: Number.isFinite(firstAt) ? firstAt : null, calibration: sig.calibration, now }),
    ...patternMirror({ reviews, concepts, now }),
    latentGoal({ said: d.profile?.site ? [d.profile.site] : [], labels: d.labels || {}, minutes: minutesBySubject({ reviews, cards, docs: d.docs || [], now }), told: sig.told?.focus || null, now }),
    recalibration({ reviews, dailyMinutes: d.dailyMinutes || 20, now }),
    paceOffer, fd.offer, peakOffer({ reviews, doorMinute: intel.notify?.doorMinute ?? null, now }), fp.advice, confidenceCheck({ reviews, now }).offer,
  ].filter(Boolean);
  const offers = filterOffers(candidates, { answered: sig.answered || {}, told, now });
  // a state that wants quiet gets it: nothing is offered in the middle of flow, and a rushed or struggling session is met first
  const line = stateLine(st.state);
  const one = st.state === "flow" ? null : pickOne(offers);
  return { state: st.state, effects: st.effects, stateLine: line, pace, fingerprint: fp, gradient: goalGradient({ concepts }), microGoal: goal, offer: one, offers, endFade: fd.end, told,
    light: isLight(sig.light, now), oneThing: oneThingOn(sig.oneThing, now), paused: pausedNow(sig.paused, now) };
}

/** The minutes for today after what the learner agreed to: a light day, a tried dose, a Fade. Never above their own. */
export function agreedMinutes(base, sig = {}, now = Date.now()) {
  let m = base;
  if (isLight(sig.light, now)) m = Math.min(m, lightMinutes);
  if (sig.dose?.minutes) m = Math.min(m, sig.dose.minutes);
  if (sig.fade) m = Math.min(m, fadedMinutes(base));
  return m;
}
