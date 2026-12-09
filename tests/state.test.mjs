// State, load and recovery (roadmap P54, Adaptive Pace from P51): kit/intel/state.js.
import { test } from "node:test";
import assert from "node:assert/strict";
import { THRESHOLDS, answersOf, sessionsOf, detectState, avoidance, paceBand, signals, loadBalance, timeDebt, hardRun, friction, unblock, crossCard, offers, pick, applyOffer, pauseCard, resumeCard, isPaused, declined } from "../kit/intel/state.js";

const now = new Date(2026, 11, 9, 10, 0).getTime();   // Wednesday 9 December 2026, 10:00 local
const DAY = 864e5, MIN = 6e4;
const k = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
// a session of n answers starting at t, one every `gap` ms, the first `wrong` of them wrong
const session = (t, n, { wrong = 0, ms = 8000, gap = 30000, card = null } = {}) => Array.from({ length: n }, (_, i) => ({ at: new Date(t + i * gap).toISOString(), rating: i < wrong ? "again" : "good", ms, card_id: card }));

test("the thresholds are the minutes' own numbers where the minutes give them", () => {
  assert.equal(THRESHOLDS.load.cards, 3);
  assert.equal(THRESHOLDS.load.pauseWeeks, 2);
  assert.equal(THRESHOLDS.recovery.hardDays, 4);
  assert.equal(THRESHOLDS.recovery.lighterMinutes, 5);
  assert.equal(THRESHOLDS.recovery.usualMinutes, 12);
  assert.equal(THRESHOLDS.recovery.lateHour, 23);
  assert.equal(THRESHOLDS.recovery.longDayH, 4);
  assert.equal(THRESHOLDS.timeDebt.noRestDays, 7);
  assert.equal(THRESHOLDS.timeDebt.pushed, 3);
  assert.equal(THRESHOLDS.friction.wrongTimes, 3);
  assert.deepEqual([THRESHOLDS.pace.low, THRESHOLDS.pace.lowSessions, THRESHOLDS.pace.high, THRESHOLDS.pace.highSessions], [0.7, 2, 0.9, 3]);
  assert.equal(THRESHOLDS.state.avoidMinutes, 2);
  assert.ok(Object.isFrozen(THRESHOLDS));
});

test("sessions split at a 30-minute gap", () => {
  const a = answersOf([...session(now - 5 * 36e5, 10), ...session(now - 2 * 36e5, 5)]);
  const s = sessionsOf(a);
  assert.equal(s.length, 2);
  assert.deepEqual(s.map((x) => x.n), [10, 5]);
});

test("state detection reads the last session against the learner's own usual", () => {
  const usual = [0, 1, 2].flatMap((d) => session(now - (d + 1) * DAY, 20, { wrong: 3, ms: 9000 }));
  assert.equal(detectState(answersOf([...usual, ...session(now - 20 * MIN, 12, { wrong: 0, ms: 9000 })]), { now }), "flow");
  assert.equal(detectState(answersOf([...usual, ...session(now - 20 * MIN, 12, { wrong: 8, ms: 9000 })]), { now }), "struggling");
  assert.equal(detectState(answersOf([...usual, ...session(now - 20 * MIN, 12, { wrong: 6, ms: 2000 })]), { now }), "rushed");
  assert.equal(detectState(answersOf(session(now - 20 * MIN, 4)), { now }), null, "too little to say");
});

test("avoidance: two sessions opened and left today with almost nothing answered", () => {
  const e = (h, answered) => ({ event: "session_abandoned", at: new Date(now - h * 36e5).toISOString(), detail: { answered } });
  assert.equal(avoidance([e(1, 1), e(0.5, 0)], { now }), 2);
  assert.equal(avoidance([e(1, 1), e(0.5, 8)], { now }), 0);
});

test("Adaptive Pace: easier after two sessions under 70%, harder after three over 90%", () => {
  const S = (accs) => accs.map((a) => ({ n: 10, accuracy: a }));
  assert.equal(paceBand(S([0.8, 0.6, 0.65])), "easier");
  assert.equal(paceBand(S([0.6, 0.8, 0.65])), null);
  assert.equal(paceBand(S([0.95, 0.92, 0.91])), "harder");
  assert.equal(paceBand(S([0.95, 0.92])), null);
});

const base = { sessions: [], byDay: {}, weekMinutes: 0, usualWeekMinutes: 0, usualDay: 20, accuracyNow: null, accuracyBefore: null, lateNights: 0, lastNight: false, run: 0, hard: 0, pushed: null, shrinking: false, habitsSlipping: false };

test("Load Balance: 3+ cards and two strains offer to pause the least-used card, never the primary, never Learn", () => {
  const sig = { ...base, weekMinutes: 300, usualWeekMinutes: 150, accuracyNow: 0.6, accuracyBefore: 0.8 };
  const o = loadBalance(sig, { active: ["learn", "fitness", "habits"], primary: "learn", lastUsed: { fitness: now - 9 * DAY, habits: now - DAY }, names: { fitness: "Fitness" }, now });
  assert.equal(o.kind, "load");
  assert.equal(o.yes.card, "fitness");
  assert.equal(o.yes.action, "pause");
  assert.match(o.ask, /\?/);
  assert.match(o.ask, /2 weeks/);
  assert.equal(loadBalance(sig, { active: ["learn", "fitness"], now }), null, "two cards is not a lot");
  assert.equal(loadBalance({ ...base, weekMinutes: 300, usualWeekMinutes: 150 }, { active: ["learn", "fitness", "habits"], now }), null, "one strain is not enough");
  assert.equal(loadBalance(sig, { active: ["learn", "fitness", "habits"], paused: { habits: k(now + 5 * DAY) }, now }), null, "a paused card doesn't count");
});

test("never move time between cards without asking: a no changes nothing but the memory of the no", () => {
  const o = loadBalance({ ...base, weekMinutes: 300, usualWeekMinutes: 150, habitsSlipping: true }, { active: ["learn", "fitness", "habits"], lastUsed: {}, now });
  const learner = { cards: { primary: "learn", added: ["fitness", "habits"] } };
  const no = applyOffer(learner, o, "no", { now });
  assert.deepEqual(Object.keys(no), ["offers"]);
  assert.ok(declined({ ...learner, ...no }, "load", now + 20 * DAY));
  assert.ok(!declined({ ...learner, ...no }, "load", now + 31 * DAY), "a no lasts a month");
  for (const a of [undefined, null, "", "maybe"]) assert.equal(applyOffer(learner, o, a, { now }).cards, undefined);
  const yes = applyOffer(learner, o, "yes", { now });
  assert.deepEqual(yes.cards.added, ["fitness", "habits"], "nothing is removed");
  assert.equal(yes.cards.paused[o.yes.card], k(now + 14 * DAY));
  assert.ok(isPaused(yes.cards.paused, o.yes.card, now + 13 * DAY));
  assert.ok(!isPaused(yes.cards.paused, o.yes.card, now + 15 * DAY));
  assert.deepEqual(resumeCard(yes.cards, o.yes.card).paused, {});
  // the offer functions themselves never touch anything
  const frozen = Object.freeze({ cards: Object.freeze({ paused: Object.freeze({}) }) });
  assert.doesNotThrow(() => offers({ learner: frozen, now }));
  assert.deepEqual(pauseCard({}, "fitness", { now }).paused, { fitness: k(now + 14 * DAY) });
});

test("Time Debt needs two signs; Recovery needs 4 days above the usual; both offer a 5-minute day", () => {
  assert.equal(timeDebt({ ...base, lateNights: 3 }), null);
  const d = timeDebt({ ...base, lateNights: 3, run: 8 });
  assert.equal(d.yes.action, "lighter");
  assert.match(d.ask, /borrowing against tomorrow\?/);
  assert.equal(hardRun({ ...base, hard: 3 }), null);
  assert.equal(hardRun({ ...base, hard: 4 }).yes.action, "lighter");
  const y = applyOffer({}, d, "yes", { now });
  assert.deepEqual(y, { lighter: { day: k(now), minutes: 5 } });
});

test("signals: late nights, days without rest, a plan pushed 3 times", () => {
  const reviews = [];
  for (let i = 0; i < 8; i++) reviews.push(...session(new Date(new Date(now - (i + 1) * DAY).setHours(23, 15)).getTime(), 10));
  const blocks = [1, 2, 3].map((i) => ({ auto: true, done: false, cal: "study", title: "Osmosis", day: k(now - i * DAY), start_min: 600, end_min: 620 }));
  const s = signals({ answers: answersOf(reviews), blocks, now });
  assert.ok(s.lateNights >= 3);
  assert.ok(s.lastNight);
  assert.ok(s.run >= 7);
  assert.deepEqual(s.pushed, { title: "Osmosis", times: 3 });
  assert.equal(timeDebt(s).kind, "debt");
});

test("Friction blames the card, not the learner, and finds a habit left on the same weekday", () => {
  const reviews = [1, 2, 3].flatMap((d) => session(now - d * DAY, 1, { wrong: 1, card: "c1" }));
  const out = friction({ answers: answersOf(reviews), cards: [{ id: "c1", front: "What is osmosis?", document_id: "d1" }], now });
  assert.equal(out[0].kind, "wrong");
  assert.match(out[0].ask, /card needs a better explanation, not more effort/);
  assert.equal(out[0].yes.href, "#/deck/d1");
  const done = {};
  for (let i = 1; i <= 28; i++) { const t = now - i * DAY; if (new Date(t).getDay() !== 1) done[k(t)] = ["bed"]; }
  const w = friction({ habits: { done }, labels: { bed: "Made your bed" }, now });
  assert.equal(w[0].kind, "weekday");
  assert.match(w[0].line, /Monday/);
});

test("Unblock: the smallest step, and opening counts", () => {
  assert.equal(unblock({ kind: "lesson", title: "Cell Transport" }).step, "Just open Cell Transport. You don't have to do it.");
  assert.equal(unblock({}).step, "Just do the first question.");
  assert.match(unblock({ kind: "write" }).step, /one sentence/);
  assert.match(unblock({ kind: "admin", title: "Boiler service" }).after, /That counts/);
});

test("Cross-Card Synthesis: one connection at a time, late night first", () => {
  const admin = [{ type: "bill", title: "Energy bill", days: 2, when: "in 2 days" }];
  assert.equal(crossCard({ ...base, lastNight: true }, { admin }).kind, "late");
  assert.match(crossCard({ ...base, lastNight: true }).ask, /5 minutes instead of 12/);
  assert.equal(crossCard(base, { admin }).kind, "bill");
  assert.equal(crossCard(base, { admin: [{ ...admin[0], days: 5 }] }), null);
});

test("offers: flow keeps Today quiet; a lighter day asks nothing more; one offer at a time", () => {
  const flow = session(now - 10 * MIN, 12);
  assert.equal(pick(offers({ reviews: flow, now })), null);
  assert.equal(offers({ reviews: flow, now }).quiet, true);
  const late = session(new Date(new Date(now - DAY).setHours(23, 10)).getTime(), 6);
  assert.equal(pick(offers({ reviews: late, now })).kind, "late");
  assert.equal(pick(offers({ reviews: late, learner: { lighter: { day: k(now) } }, now })), null);
  assert.equal(pick(offers({ reviews: late, learner: { offers: { late: k(now + 10 * DAY) } }, now })), null, "a no is respected");
});

test("every offer is a question, never 'I noticed', never a diagnosis or a comparison with others", () => {
  const all = [
    loadBalance({ ...base, weekMinutes: 300, usualWeekMinutes: 150, habitsSlipping: true }, { active: ["learn", "fitness", "habits"], now }),
    timeDebt({ ...base, lateNights: 4, run: 9, shrinking: true, pushed: { title: "X", times: 3 } }), hardRun({ ...base, hard: 5 }),
    crossCard({ ...base, lastNight: true }), crossCard(base, { admin: [{ type: "bill", title: "Rent", days: 1, when: "tomorrow" }] }),
    ...offers({ reviews: session(now - 10 * MIN, 12, { wrong: 9 }), ledger: [1, 2].map(() => ({ event: "session_abandoned", at: new Date(now - 36e5).toISOString(), detail: { answered: 0 } })), now }).list,
  ];
  assert.ok(all.length >= 7);
  for (const o of all) {
    assert.match(o.ask, /\?/, o.kind);
    const text = `${o.title} ${o.line} ${o.ask} ${o.why} ${o.yes.label} ${o.no.label}`;
    assert.doesNotMatch(text, /noticed|you're a|you are (tired|stressed|burn)|burnout|depress|anxious|exhausted|stressed|mood|other (learners|students)|top \d|average learner|streak/i, o.kind);
    assert.ok(o.why.length > 10, "the evidence is there for the tap");
  }
});
