// The rest of Gradify Intelligence (strategy minutes §29, §35): state, friction, unblock, pace, fade, dose, micro-goals,
// load, time debt, recovery, one thing, pattern mirror, fingerprint, latent goals, calibration, and the rules that bind them.
import test from "node:test";
import assert from "node:assert/strict";
import { offer, filterOffers, pickOne, answerOffer, sessionsOf, WRONG_LINE, DAY } from "../kit/intel/offers.js";
import { detectState, stateLine, friction, pushedOf, unblock, unblockOffer, answersOf } from "../kit/intel/inferred-state.js";
import { adaptivePace, peakOffer, optionalLabel, fade, fadedMinutes, minimumDose, microGoal, microProgress, weekKey } from "../kit/intel/pace.js";
import { loadBalance, timeDebt, recoveryIntel, oneThing, openTasks, goalGradient, confidenceCheck, pausedNow, isLight } from "../kit/intel/load.js";
import { patternMirror, learningFingerprint, latentGoal, retentionAfter } from "../kit/intel/patterns.js";
import { calibrationOffer, scoreCalibration, calibrationResult, calibrationSteps } from "../kit/intel/calsession.js";
import { signalsOf, toldOf, agreedMinutes } from "../kit/intel/signals.js";

// a fixed "now": Wednesday 9 December 2026, 15:00 local
const NOW = new Date(2026, 11, 9, 15, 0, 0).getTime();
const at = (daysAgo, h = 10, m = 0) => new Date(NOW - daysAgo * DAY).setHours(h, m, 0, 0);
const iso = (t) => new Date(t).toISOString();
// reviews: n answers one every 20s from a start time; `wrong` indexes are wrong
const run = (start, n, { wrong = [], ms = 4000, card = (i) => `c${i}`, conf = null } = {}) => Array.from({ length: n }, (_, i) => ({ card_id: card(i), rating: wrong.includes(i) ? "again" : "good", at: iso(start + i * 20000), ms, confidence: conf }));
const BANNED = /\bI noticed\b|\bstreak\b|\byou missed\b|\bfall behind\b|\bfalling behind\b|\byou'll lose\b|\bdon't lose\b|\bvisual learner\b|\bauditory\b|\bkinaesthetic\b|\blazy\b|\bunmotivated\b/i;
const lines = (o) => [o.line, o.yes, o.no, o.alt?.label, o.wrong].filter(Boolean);

test("offers: one at a time, told beats inferred, wrong is remembered", () => {
  const a = offer({ id: "a", kind: "x", line: "A?", inferred: true, toldBy: "windows", rank: 10 }), b = offer({ id: "b", kind: "x", line: "B?", rank: 60 });
  assert.equal(pickOne([a, b]).id, "b");
  assert.equal(a.wrong, WRONG_LINE);
  assert.equal(b.wrong, null);
  assert.equal(filterOffers([a, b], { told: new Set(["windows"]) }).length, 1);
  assert.equal(filterOffers([b], { told: new Set(["windows"]) }).length, 1);   // not inferred: still asked
  const ans = answerOffer({}, "b", "wrong", NOW);
  assert.equal(filterOffers([b], { answered: ans, now: NOW + 30 * DAY }).length, 0);   // wrong: two months
  assert.equal(filterOffers([b], { answered: ans, now: NOW + 61 * DAY }).length, 1);
  const no = answerOffer({}, "b", "no", NOW);
  assert.equal(filterOffers([b], { answered: no, now: NOW + 5 * DAY }).length, 0);
  assert.equal(filterOffers([b], { answered: no, now: NOW + 15 * DAY }).length, 1);
  assert.equal(pickOne([]), null);
});

test("State Detection: avoidance, struggling, rushed, flow", () => {
  const starts = [NOW - 25 * 60e3, NOW - 15 * 60e3, NOW - 5 * 60e3];
  const av = detectState({ answers: [], starts, now: NOW });
  assert.equal(av.state, "avoidance"); assert.equal(av.effects.maxMinutes, 2); assert.equal(stateLine("avoidance"), "Just 2 minutes. That's all.");
  const hard = Array.from({ length: 8 }, (_, i) => ({ ms: 6000, ok: i < 2 }));
  const sg = detectState({ answers: hard, now: NOW }); assert.equal(sg.state, "struggling"); assert.ok(sg.effects.offerReset && sg.effects.offerSimpler);
  const fast = Array.from({ length: 10 }, (_, i) => ({ ms: 900, ok: i > 1, easy: i < 3 }));
  const ru = detectState({ answers: fast, now: NOW }); assert.equal(ru.state, "rushed"); assert.ok(ru.effects.noNew);
  const calm = Array.from({ length: 12 }, (_, i) => ({ ms: 5000, ok: i !== 3, t: NOW - (12 - i) * 20000 }));
  const fl = detectState({ answers: calm, now: NOW }); assert.equal(fl.state, "flow"); assert.ok(fl.effects.suppressPrompts); assert.equal(stateLine("flow"), null);
  assert.equal(detectState({ answers: calm.slice(0, 4), now: NOW }).state, null);
  const pause = calm.map((a, i) => (i === 6 ? { ...a, t: a.t - 5 * 60e3 } : a));
  assert.notEqual(detectState({ answers: pause, now: NOW }).state, "flow");   // a pause over a minute is not flow
});

test("answersOf takes the latest session and marks easy cards", () => {
  const cards = [{ id: "c0", reps: 5, last_rating: "good" }, { id: "c1", reps: 0 }];
  const rs = [...run(at(2), 3), ...run(NOW - 120000, 2)];
  const a = answersOf(rs, cards);
  assert.equal(a.length, 2); assert.equal(a[0].easy, true); assert.equal(a[1].easy, false);
});

test("Friction Detector: quick reopen, a card wrong three times, a habit slot; blames the design", () => {
  const ledger = []; for (let i = 0; i < 3; i++) { ledger.push({ event: "session_abandoned", at: iso(NOW - (i + 1) * DAY) }, { event: "session_started", at: iso(NOW - (i + 1) * DAY + 2 * 60e3) }); }
  const cards = [{ id: "k1", front: "What is osmosis?" }];
  const reviews = [1, 2, 3].map((d) => ({ card_id: "k1", rating: "again", at: iso(at(d)) }));
  const habits = [{ id: "h1", name: "Stretch", pattern: { weakest: "Mondays", weakHits: 1, of: 8, strongest: "Fridays", strongHits: 7 } }];
  const out = friction({ ledger, reviews, cards, habits, now: NOW });
  assert.deepEqual(out.map((o) => o.id).sort(), ["friction:card:k1", "friction:habit:h1:Mondays", "friction:short"]);
  assert.ok(out.every((o) => o.inferred && o.wrong === WRONG_LINE));
  assert.match(out.find((o) => o.id === "friction:short").line, /drill might be too long/);
  assert.match(out.find((o) => o.id === "friction:card:k1").line, /worded/);
  assert.equal(out.find((o) => o.id === "friction:card:k1").act.kind, "source");   // no AI: no rewrite
  assert.equal(friction({ ledger, reviews, cards, now: NOW, ai: true }).find((o) => o.id === "friction:card:k1").act.kind, "rewrite");
  assert.deepEqual(friction({ ledger: ledger.slice(0, 2), now: NOW }), []);
  assert.deepEqual(friction({ reviews: reviews.slice(0, 2), cards, now: NOW }), []);
  for (const o of out) assert.doesNotMatch(lines(o).join(" "), BANNED);
});

test("Unblock Engine: the smallest step, and 'You opened it. That counts.'", () => {
  assert.equal(unblock({ title: "the CSCS module", kind: "module" }).line, "Just open the CSCS module. You don't have to do it.");
  assert.equal(unblock({ kind: "review" }).line, "Just do the first question.");
  assert.equal(unblock({ kind: "writing" }).line, "Just write one sentence.");
  assert.equal(unblock({ kind: "task" }).done, "You opened it. That counts.");
  const blocks = [3, 4, 5].map((d) => ({ day: new Date(at(d)).toISOString().slice(0, 10), title: "Osmosis", cal: "study", done: false, start_min: 600, end_min: 620 }));
  const today = new Date(NOW).toISOString().slice(0, 10);
  const p = pushedOf(blocks, today); assert.equal(p[0].pushed, 3);
  const o = unblockOffer(p); assert.ok(o.line.includes("Osmosis")); assert.ok(o.inferred); assert.equal(unblockOffer([]), null);
  assert.deepEqual(pushedOf(blocks.slice(0, 2), today), []);
});

test("Adaptive Pace: easier under 70% twice, harder over 90% three times, shorter sessions, no difficulty setting", () => {
  const S = (acc, minutes) => ({ n: 10, accuracy: acc, minutes });
  assert.equal(adaptivePace({ sessions: [S(0.9, 10), S(0.6, 10), S(0.65, 10)], planned: 10 }).level, "easier");
  assert.equal(adaptivePace({ sessions: [S(0.6, 10), S(0.95, 10), S(0.65, 10)], planned: 10 }).level, "same");
  const hard = adaptivePace({ sessions: [S(0.95, 10), S(0.93, 10), S(0.92, 10)], planned: 10 }); assert.equal(hard.level, "harder"); assert.ok(hard.newShare > 1 / 3);
  const easy = adaptivePace({ sessions: [S(0.6, 10), S(0.6, 10)], planned: 10 }); assert.equal(easy.newShare, 0); assert.ok(easy.revisitBasics);
  const short = adaptivePace({ sessions: [S(0.8, 5), S(0.8, 6), S(0.8, 5), S(0.8, 7)], planned: 20 }); assert.equal(short.length, "shorter"); assert.equal(short.drillMinutes, 5); assert.ok(short.newShare < 1 / 3);
  assert.equal(adaptivePace({ sessions: [S(0.8, 30), S(0.8, 30), S(0.8, 28)], planned: 20 }).length, "longer");
  assert.equal(adaptivePace({ sessions: [], planned: 20 }).level, "same");
  assert.equal(Object.keys(adaptivePace({ sessions: [] })).includes("difficulty"), false);
});

test("peak window: an offer to move the reminder, never when the learner set one; 'optional review' not 'missed'", () => {
  // mornings (7 to 9) much better than evenings
  const rs = []; for (let d = 1; d <= 20; d++) { rs.push(...run(at(d, 7), 6)); rs.push(...run(at(d, 19), 6, { wrong: [0, 1, 2, 3] })); }
  const o = peakOffer({ reviews: rs, doorMinute: null, now: NOW });
  assert.ok(o); assert.match(o.line, /7:00am/); assert.match(o.line, /6:55am/); assert.match(o.line, /change this anytime/); assert.equal(o.act.minute, 7 * 60 - 5);
  assert.equal(peakOffer({ reviews: rs, doorMinute: 7 * 60, now: NOW }), null);   // already near
  assert.equal(filterOffers([o], { told: toldOf({ intel: { notify: { doorMinute: 19 * 60 } } }) }).length, 0);   // told wins
  assert.equal(peakOffer({ reviews: rs.slice(0, 10), now: NOW }), null);
  assert.equal(optionalLabel({ start_min: 19 * 60, cal: "study" }, { from: 7, to: 9 }), "Optional review");
  assert.equal(optionalLabel({ start_min: 7 * 60 + 30, cal: "study" }, { from: 7, to: 9 }), null);
  assert.equal(optionalLabel({ start_min: 19 * 60, cal: "exam" }, { from: 7, to: 9 }), null);
});

test("Fade System: steps back after three strong weeks, only by offer, ends if accuracy slips", () => {
  const strong = []; for (let w = 1; w <= 3; w++) for (let d = 0; d < 4; d++) strong.push(...run(at(w * 7 + d, 10), 10, { wrong: [0] }));
  const f = fade({ reviews: strong, now: NOW });
  assert.ok(f.offer); assert.match(f.offer.line, /You've got this\. We'll be here when you need us/); assert.ok(f.offer.inferred);
  assert.equal(fade({ reviews: strong, ramp: { stage: 1 }, now: NOW }).offer, null);                         // not while re-entering
  assert.equal(fade({ reviews: strong, concepts: [{ level: "shaky" }], now: NOW }).offer, null);             // nothing shaky
  assert.equal(fade({ reviews: strong.slice(0, 40), now: NOW }).offer, null);                                // not enough weeks
  assert.equal(fade({ reviews: strong, fade: { since: NOW }, now: NOW }).offer, null);                       // already on
  const slip = []; for (let d = 0; d < 6; d++) slip.push(...run(at(d, 10), 10, { wrong: [0, 1, 2, 3, 4] }));
  assert.equal(fade({ reviews: slip, fade: { since: at(30) }, now: NOW }).end, true);
  assert.equal(fadedMinutes(20), 13); assert.equal(fadedMinutes(6), 5);
});

test("Minimum Effective Dose: same accuracy at 5 as 10 offers a week's trial, then judges it", () => {
  const S = (minutes, accuracy, d) => ({ n: 10, accuracy, minutes, start: at(d) });
  const sessions = [S(5, 0.85, 3), S(5, 0.86, 5), S(5, 0.84, 8), S(5, 0.85, 10), S(10, 0.85, 4), S(10, 0.86, 6), S(10, 0.85, 9), S(10, 0.84, 12)];
  const o = minimumDose({ sessions, now: NOW });
  assert.ok(o); assert.equal(o.line, "Same accuracy at 5 minutes as 10. Try 5 for a week?"); assert.equal(o.act.minutes, 5); assert.ok(o.inferred);
  assert.equal(minimumDose({ sessions: sessions.map((s) => (s.minutes === 5 ? { ...s, accuracy: 0.7 } : s)), now: NOW }), null);   // shorter is worse: no offer
  assert.equal(minimumDose({ sessions: sessions.slice(0, 5), now: NOW }), null);
  const dose = { start: at(8), from: 10, minutes: 5 };
  const after = [S(5, 0.86, 6), S(5, 0.85, 4), S(5, 0.85, 2)], before = [S(10, 0.86, 12), S(10, 0.85, 14), S(10, 0.86, 16)];
  const r = minimumDose({ sessions: [...before, ...after], dose, now: NOW });
  assert.match(r.line, /Same accuracy at 5 minutes as 10: 85% against 86%/); assert.equal(r.act.keep, true);
  const worse = minimumDose({ sessions: [...before, ...after.map((s) => ({ ...s, accuracy: 0.7 }))], dose, now: NOW });
  assert.match(worse.line, /Go back to 10/); assert.equal(worse.act.keep, false);
  assert.equal(minimumDose({ sessions: [...before, ...after], dose: { ...dose, start: at(3) }, now: NOW }), null);   // too soon to judge
});

test("Micro-Goal: a Season's one-week experiment, brought down after a miss, never without a Season", () => {
  const season = { kind: "season" }, topic = { name: "Cell Transport", mastery: 0.7 };
  const g = microGoal({ season, topic, minutes: 25, now: NOW });
  assert.equal(g.line, "This week: master Cell Transport. 5 × 10 min. 85% by Friday."); assert.equal(g.week, weekKey(NOW)); assert.equal(g.adjusted, false);
  assert.equal(microGoal({ season, topic: { name: "Osmosis" }, minutes: 25, now: NOW }).target, 90);
  assert.equal(microGoal({ season, topic: { name: "X", mastery: 0.95 }, now: NOW }).target, 90);
  const miss = microGoal({ season, topic, minutes: 25, last: { planned: 5, done: 3 }, now: NOW });
  assert.match(miss.line, /Last week was 3 of 5\. This week, aim for 3\./); assert.equal(miss.n, 3); assert.ok(miss.adjusted);
  assert.equal(microGoal({ season, topic, last: { planned: 5, done: 0 }, now: NOW }).n, 2);   // never below two
  assert.equal(microGoal({ season, topic, rest: [0, 6], now: NOW }).n, 5);
  assert.equal(microGoal({ season, topic, rest: [0, 1, 2, 6], now: NOW }).n, 3);               // the learner's own rest days
  assert.equal(microGoal({ season: null, topic, now: NOW }), null);
  assert.equal(microGoal({ season, topic: null, now: NOW }), null);
  assert.equal(microGoal({ season, topic, dose: 5, minutes: 25, now: NOW }).minutes, 5);
  const wk = Date.parse(`${weekKey(NOW)}T08:00:00`);
  assert.equal(microProgress({ week: weekKey(NOW) }, [{ n: 8, start: wk }, { n: 8, start: wk + DAY }, { n: 2, start: wk + 2 * DAY }, { n: 9, start: wk - DAY }]).done, 2);
});

test("Load Balance: needs 3+ cards and two signs; pauses the least-used card, never the main one, never removes", () => {
  const cards = [{ id: "learn", name: "Learn", lastUsed: at(0) }, { id: "habits", name: "Habits", lastUsed: at(2) }, { id: "fitness", name: "Fitness", lastUsed: at(20) }];
  // usual 20 minutes, the last three days 40
  const rs = []; for (let d = 6; d <= 30; d += 2) rs.push(...run(at(d, 10), 60));
  for (const d of [1, 2, 3]) rs.push(...run(at(d, 10), 120));
  const o = loadBalance({ cards, primary: "learn", reviews: rs, habitsSkipped: 2, now: NOW });
  assert.ok(o); assert.equal(o.act.card, "fitness"); assert.equal(o.act.days, 14); assert.match(o.line, /Nothing is removed/); assert.match(o.line, /pause Fitness for 2 weeks/i);
  assert.equal(loadBalance({ cards: cards.slice(0, 2), primary: "learn", reviews: rs, habitsSkipped: 2, now: NOW }), null);
  assert.equal(loadBalance({ cards, primary: "learn", reviews: rs, habitsSkipped: 0, now: NOW }), null);   // the long days alone are one sign
  assert.equal(loadBalance({ cards, primary: "learn", reviews: [], habitsSkipped: 1, now: NOW }), null);
  assert.deepEqual(pausedNow({ fitness: "2026-12-20", old: "2026-11-01" }, NOW), ["fitness"]);
});

test("Time Debt: two signs of four, hedged, and the offer is a lighter day", () => {
  const rs = []; for (let d = 0; d < 8; d++) rs.push(...run(at(d, 23, 10), 8));
  const o = timeDebt({ lateNights: 4, reviews: rs, now: NOW });
  assert.ok(o); assert.match(o.line, /could be borrowing against tomorrow/); assert.equal(o.act.kind, "light-day"); assert.ok(o.basis.includes("4 late nights"));
  assert.equal(timeDebt({ lateNights: 4, reviews: [], now: NOW }), null);    // one sign only
  assert.equal(timeDebt({ lateNights: 0, reviews: [], pushed: [{ title: "Boiler", pushed: 3 }], now: NOW }), null);
  assert.ok(timeDebt({ lateNights: 3, reviews: [], pushed: [{ title: "Boiler", pushed: 3 }], now: NOW }));
});

test("Recovery Intelligence: four days running plus a sign; a told weather word is used as told", () => {
  const rs = []; for (let d = 0; d < 4; d++) rs.push(...run(at(d, 10), 12));
  assert.equal(recoveryIntel({ reviews: rs, now: NOW }), null);   // no second sign
  const told = recoveryIntel({ reviews: rs, word: "heavy", now: NOW });
  assert.ok(told); assert.equal(told.inferred, false); assert.match(told.line, /You said heavy today/); assert.match(told.line, /5 minutes, then rest/);
  assert.equal(recoveryIntel({ reviews: rs.slice(0, 12), word: "heavy", now: NOW }), null);   // not four days
  assert.equal(recoveryIntel({ reviews: rs, word: "sunny", now: NOW }), null);
});

test("One Thing Filter: 5+ open tasks, 3 stopped sessions, or told; temporary", () => {
  assert.equal(oneThing({ open: 4, abandoned: 2 }), null);
  const o = oneThing({ open: 5 }); assert.ok(o.inferred); assert.match(o.line, /turn it off any time/);
  assert.ok(oneThing({ abandoned: 3 }));
  const told = oneThing({ word: "scattered" }); assert.equal(told.inferred, false); assert.equal(oneThing({ alter: "overwhelmed" }).inferred, false);
  const today = "2026-12-09";
  assert.equal(openTasks([{ day: today, done: false }, { day: today, done: true }, { day: "2026-12-01", done: false }, { day: "2026-12-10", cal: "exam" }], today), 1);
  assert.equal(isLight({ day: "2026-12-09" }, NOW), true); assert.equal(isLight({ day: "2026-12-08" }, NOW), false);
});

test("Goal Gradient shows the distance left and Confidence Calibration says what the numbers show", () => {
  assert.equal(goalGradient({ concepts: [{ cards: 10, mastery: 0.5, level: "fading" }, { cards: 10, mastery: 0.9, level: "strong" }] }).topics, 1);
  assert.match(goalGradient({ concepts: [{ cards: 12, mastery: 0.3, level: "shaky" }, { cards: 12, mastery: 0.4, level: "shaky" }] }).line, /^2 topics left, about \d+ minutes\.$/);
  assert.equal(goalGradient({ concepts: [{ cards: 10, mastery: 0.95, level: "mastered" }] }), null);
  const rs = Array.from({ length: 10 }, (_, i) => ({ card_id: `c${i}`, rating: i < 8 ? "good" : "again", confidence: "unsure", at: iso(at(2)) }));
  const c = confidenceCheck({ reviews: rs, now: NOW }); assert.equal(c.lowAll, 10); assert.ok(c.offer); assert.match(c.offer.line, /8 of them right/);
  assert.equal(confidenceCheck({ reviews: rs.slice(0, 3), now: NOW }).offer, null);
});

test("Pattern Mirror: experiments, not verdicts; needs two weeks of history", () => {
  const rs = []; for (let d = 1; d <= 20; d++) { rs.push(...run(at(d, 8), 6)); rs.push(...run(at(d, 20), 6, { wrong: [0, 1, 2, 3] })); }
  const out = patternMirror({ reviews: rs, now: NOW });
  const e = out.find((o) => o.id === "mirror:energy"); assert.ok(e); assert.match(e.line, /Try moving tomorrow's drill to 7am\?/); assert.equal(e.toldBy, "windows"); assert.equal(e.wrong, WRONG_LINE);
  assert.deepEqual(patternMirror({ reviews: run(at(5, 8), 30), now: NOW }), []);   // under 14 days
  assert.equal(filterOffers([e], { told: toldOf({ intel: { energy: "morning" } }) }).length, 0);
  const sit = patternMirror({ reviews: rs, concepts: [{ key: "d|Osmosis", name: "Osmosis", due: 9, lastTested: iso(at(14)) }], now: NOW }).find((o) => o.id.startsWith("mirror:avoid"));
  assert.ok(sit); assert.equal(sit.act.href, "#/study/t:d%7COsmosis"); assert.match(sit.line, /might feel like a big one/);
  // motivation: answers per week 60, 45, 35, 25 (oldest first)
  const fall = []; [[3, 60], [2, 45], [1, 35], [0, 28]].forEach(([w, n]) => { for (let i = 0; i < n; i += 10) fall.push(...run(at(w * 7 + 1 + (i / 10) * 0.2, 9), Math.min(10, n - i))); });
  assert.ok(patternMirror({ reviews: [...fall, ...run(at(25), 5)], now: NOW }).some((o) => o.id === "mirror:motivation"));
  // recovery: after late nights, the next day is worse
  const late = []; for (let d = 2; d <= 24; d += 3) { late.push(...run(at(d, 23, 5), 4)); late.push(...run(at(d - 1, 10), 10, { wrong: [0, 1, 2, 3, 4] })); }
  for (let d = 3; d <= 25; d += 3) late.push(...run(at(d, 10), 10));
  const lr = patternMirror({ reviews: late, now: NOW }).find((o) => o.id === "mirror:late");
  assert.ok(lr); assert.match(lr.line, /finishing by 10pm/); assert.ok(lr.basis.includes("late nights"));
  for (const o of [...out, sit, lr]) assert.doesNotMatch(lines(o).join(" "), BANNED);
});

test("Learning Fingerprint: decay half-life, error type, recovery speed, transfer; no learning-style labels", () => {
  const cards = [{ id: "a", document_id: "d", topic: "Osmosis" }, { id: "b", document_id: "d", topic: "Osmosis" }];
  // 10 re-answers across ~3-day gaps, 7 of 10 right → half-life from p=0.7, t=3 days: 3*ln2/-ln(0.7) = 5.8 → 6
  const rs = []; for (let i = 0; i < 6; i++) for (const id of ["a", "b"]) rs.push({ card_id: id, rating: (i + (id === "a" ? 0 : 1)) % 4 === 3 ? "again" : "good", at: iso(at(30 - i * 3, 10, id === "a" ? 0 : 5)), ms: 4000 });
  const fp = learningFingerprint({ reviews: rs, cards });
  assert.equal(fp.topics.length, 1); assert.equal(fp.topics[0].key, "d|Osmosis"); assert.ok(fp.topics[0].halfLifeDays >= 3 && fp.topics[0].halfLifeDays <= 12);
  assert.ok(retentionAfter(6, 6) === 0.5 && retentionAfter(6, 12) === 0.25 && retentionAfter(0, 1) === null);
  // careless: lots of fast wrong answers among slower right ones
  const careless = [...Array.from({ length: 30 }, (_, i) => ({ card_id: `x${i}`, rating: "good", at: iso(at(2)), ms: 6000 })), ...Array.from({ length: 12 }, (_, i) => ({ card_id: `y${i}`, rating: "again", at: iso(at(1)), ms: 1500 }))];
  const cf = learningFingerprint({ reviews: careless, cards: [] }); assert.equal(cf.errors.kind, "careless"); assert.equal(cf.advice.act.kind, "careful"); assert.ok(cf.advice.inferred);
  const conceptual = [...Array.from({ length: 30 }, (_, i) => ({ card_id: `x${i}`, rating: "good", at: iso(at(2)), ms: 5000 })), ...Array.from({ length: 12 }, (_, i) => ({ card_id: "a", rating: "again", at: iso(at(1)), ms: 12000 }))];
  const cc = learningFingerprint({ reviews: conceptual, cards }); assert.equal(cc.errors.kind, "conceptual"); assert.equal(cc.advice.act.href, "#/study/t:d%7COsmosis");
  assert.equal(learningFingerprint({ reviews: [], cards }).errors.kind, null);
  // recovery: a miss fixed on the next answer
  const rec = []; for (let k = 0; k < 6; k++) rec.push({ card_id: `r${k}`, rating: "again", at: iso(at(5, 10, k)) }, { card_id: `r${k}`, rating: "good", at: iso(at(4, 10, k)) });
  assert.equal(learningFingerprint({ reviews: rec, cards: [] }).recovery.avgAnswers, 1);
  // transfer
  const led = []; for (const c of ["c1", "c2"]) { for (let i = 0; i < 6; i++) led.push({ event: "card_answered", concept: c, source: "study_pack", result: "correct" }, { event: "card_answered", concept: c, source: "practice", result: i < 3 ? "correct" : "incorrect" }); }
  assert.ok(learningFingerprint({ reviews: [], cards: [], ledger: led }).transfer.delta < 0);
  for (const o of [cf.advice, cc.advice]) assert.doesNotMatch(lines(o).join(" "), BANNED);
});

test("Latent Goal: a hypothesis, asked, never acted on; the learner's word wins", () => {
  const o = latentGoal({ said: ["sci"], labels: { sci: "Science", art: "Art" }, minutes: { sci: 10, art: 90 }, now: NOW });
  assert.ok(o); assert.match(o.line, /Is that where your head is, or is Science something you're putting off\?/); assert.equal(o.wrong, WRONG_LINE); assert.equal(o.act.kind, "told-focus");
  assert.equal(o.alt.act.href, "#/study/min:2");
  assert.equal(latentGoal({ said: ["sci"], minutes: { sci: 40, art: 60 }, now: NOW }), null);          // not enough drift
  assert.equal(latentGoal({ said: ["sci"], minutes: { sci: 5, art: 30 }, now: NOW }), null);           // too little time
  assert.equal(latentGoal({ said: [], minutes: { art: 100 }, now: NOW }), null);
  assert.equal(latentGoal({ said: ["sci"], minutes: { sci: 10, art: 90 }, told: { subject: "art", at: NOW - 5 * DAY }, now: NOW }), null);   // they've said so
  assert.ok(latentGoal({ said: ["sci"], minutes: { sci: 10, art: 90 }, told: { subject: "art", at: NOW - 40 * DAY }, now: NOW }));
  assert.equal(filterOffers([o], { answered: answerOffer({}, o.id, "wrong", NOW), now: NOW + 10 * DAY }).length, 0);
  assert.doesNotMatch(lines(o).join(" "), BANNED);
});

test("Calibration session: offered after week one, scored from how the five minutes went", () => {
  assert.equal(calibrationOffer({ firstAt: at(3), now: NOW }), null);
  const o = calibrationOffer({ firstAt: at(9), now: NOW }); assert.ok(o); assert.match(o.line, /isn't a quiz/); assert.equal(o.inferred, false); assert.equal(o.act.href, "#/study/min:5");
  assert.equal(calibrationOffer({ firstAt: at(9), calibration: { done: true }, now: NOW }), null);
  assert.equal(calibrationOffer({ firstAt: at(9), calibration: { startedAt: at(1) }, now: NOW }), null);
  assert.equal(calibrationSteps({ diagramCards: 0 })[0].skipped, "No diagram cards yet"); assert.equal(calibrationSteps({ diagramCards: 9 })[0].skipped, null);
  const start = at(0, 9);
  const held = Array.from({ length: 16 }, (_, i) => ({ card_id: `c${i}`, rating: "good", at: iso(start + i * 20000), ms: 4000 }));
  const p = scoreCalibration({ reviews: held, startedAt: start - 1000 });
  assert.equal(p.drill, 5); assert.ok(p.done); assert.equal(p.format, null);
  const tired = Array.from({ length: 16 }, (_, i) => ({ card_id: `c${i}`, rating: i < 6 ? "good" : "again", at: iso(start + i * 20000), ms: 4000 }));
  const t = scoreCalibration({ reviews: tired, startedAt: start - 1000 });
  assert.equal(t.drill, 2);   // accuracy dropped after the first 2 minutes
  assert.match(calibrationResult({ profile: t }).line, /first 2 minutes/);
  assert.match(calibrationResult({ profile: p }).line, /held up for the full 5 minutes/);
  assert.equal(calibrationResult({ profile: { done: false } }), null);
  assert.equal(scoreCalibration({ reviews: [], startedAt: 0 }).done, false);
  // mornings against evenings, over later days
  const days = []; for (let d = 1; d <= 3; d++) { days.push(...run(at(d, 8), 10)); days.push(...run(at(d, 19), 10, { wrong: [0, 1, 2, 3] })); }
  assert.equal(scoreCalibration({ reviews: days, startedAt: at(5) }).time, "morning");
});

test("signalsOf: one offer, told wins, flow stays quiet, agreed minutes never exceed the learner's own", () => {
  const rs = []; for (let d = 1; d <= 20; d++) { rs.push(...run(at(d, 8), 6)); rs.push(...run(at(d, 20), 6, { wrong: [0, 1, 2, 3] })); }
  const base = { reviews: rs, cards: [], activity: [], blocks: [], ledger: [], concepts: [], profile: { site: "sci" }, learner: {}, intel: {}, dailyMinutes: 20, now: NOW };
  const s = signalsOf(base);
  assert.ok(s.offer); assert.ok(s.offers.length >= 1); assert.ok(s.offers.every((o) => !o.inferred || o.wrong === WRONG_LINE));
  // told: the learner set their reminder and study windows, so nothing inferred about them is offered
  const toldIntel = { notify: { doorMinute: 8 * 60 }, energy: "morning" };
  assert.ok(signalsOf({ ...base, intel: toldIntel }).offers.every((o) => !["pace:peak", "mirror:energy"].includes(o.id)));
  // answered "wrong": not asked again
  const wrongAns = { signals: { answered: Object.fromEntries(s.offers.map((o) => [o.id, { at: NOW, answer: "wrong" }])) } };
  assert.equal(signalsOf({ ...base, intel: wrongAns }).offer, null);
  // flow: nothing offered mid-flow
  const flowReviews = [...rs, ...Array.from({ length: 14 }, (_, i) => ({ card_id: `f${i}`, rating: "good", at: iso(NOW - (14 - i) * 20000), ms: 5000 }))];
  const f = signalsOf({ ...base, reviews: flowReviews }); assert.equal(f.state, "flow"); assert.equal(f.offer, null);
  assert.equal(agreedMinutes(20, { light: { day: "2026-12-09" } }, NOW), 5);
  assert.equal(agreedMinutes(20, { dose: { minutes: 10 } }, NOW), 10);
  assert.equal(agreedMinutes(8, { dose: { minutes: 10 } }, NOW), 8);
  assert.equal(agreedMinutes(20, { fade: { since: NOW } }, NOW), 13);
  assert.equal(agreedMinutes(20, {}, NOW), 20);
  assert.equal(signalsOf({ ...base, reviews: [] }).offer, null);
  assert.equal(toldOf({ intel: {}, learner: {} }).size, 0);
  assert.ok(toldOf({ intel: { rest: [0] } }).has("windows")); assert.ok(toldOf({ learner: { welcome: { focus: "x" } } }).has("focus"));
});

test("every line the intelligence can say passes the voice rules", () => {
  const all = [
    ...friction({ ledger: [], reviews: [1, 2, 3].map((d) => ({ card_id: "k", rating: "again", at: iso(at(d)) })), cards: [{ id: "k", front: "Q" }], habits: [{ id: "h", name: "H", pattern: { weakest: "Mondays", weakHits: 1, of: 8, strongest: "Fridays", strongHits: 7 } }], now: NOW }),
    unblockOffer([{ title: "Boiler", kind: "task", pushed: 3 }]), oneThing({ open: 6 }), oneThing({ word: "scattered" }), timeDebt({ lateNights: 3, reviews: [], pushed: [{ title: "B", pushed: 3 }], now: NOW }),
    calibrationOffer({ firstAt: at(9), now: NOW }), calibrationResult({ profile: { done: true, drill: 2, basis: [] } }),
  ].filter(Boolean);
  assert.ok(all.length >= 6);
  for (const o of all) { assert.doesNotMatch(lines(o).join(" "), BANNED, o.id); if (o.inferred) { assert.equal(o.wrong, WRONG_LINE); assert.doesNotMatch(o.line, /^You are\b|\bYou're (lazy|avoiding|unmotivated)\b/); } }
  for (const u of ["module", "reading", "review", "writing", "task", "study"]) assert.doesNotMatch(unblock({ kind: u, title: "T" }).line + unblock({ kind: u }).done, BANNED);
  for (const s of ["avoidance", "struggling", "rushed"]) assert.doesNotMatch(stateLine(s), BANNED);
});
