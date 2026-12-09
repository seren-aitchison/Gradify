// The companion (kit/game/companion.js, P57; strategy minutes §25, rule R48): tired when overloaded, calm when
// consistent, never dies, never guilt-trips, and one line from the learner's own data on tap.
import { test } from "node:test";
import assert from "node:assert/strict";
import { companion, insight, MOODS, overloaded, consistent } from "../kit/game/companion.js";
import { companion as wellbeingCompanion } from "../kit/cards/wellbeing/index.js";

const GUILT = /streak|failed|fail|lazy|behind|should have|you missed|missed you|don't break|disappoint|let (it|me|us) down|sad|lonely|hungry|starv|neglect|abandon|I noticed|lost|lose/i;
const DEATH = /\b(die|dies|died|dead|dying|death|sick|ill|wilt|gone forever|faint)\b/i;

// every combination of the signals it reads
const CASES = [];
for (const quiet of [false, true]) for (const away of [0, 3, 40, 400]) for (const longDay of [false, true]) for (const lateNights of [0, 3, 7])
  for (const streakDays of [0, 6, 30]) for (const days14 of [0, 3, 6, 14]) for (const examIn of [null, 0, 1, 10, 60])
    CASES.push({ quiet, away, longDay, lateNights, streakDays, days14, examIn, todayH: longDay ? 4.6 : 1 });

test("never guilt: no line or insight blames, nags or counts a run as something to keep", () => {
  for (const s of CASES) {
    const c = companion(s);
    assert.doesNotMatch(c.line, GUILT, JSON.stringify(s));
    assert.doesNotMatch(insight(s), GUILT, JSON.stringify(s));
  }
});

test("never dies: every state is one of the living moods, however long the learner is away", () => {
  for (const m of MOODS) assert.doesNotMatch(m, DEATH);
  for (const s of CASES) {
    const c = companion(s);
    assert.ok(MOODS.includes(c.mood), c.mood);
    assert.doesNotMatch(c.line, DEATH);
    assert.doesNotMatch(insight(s), DEATH);
  }
  assert.equal(companion({ away: 10000 }).mood, "waking", "a year away and it just wakes up");
  assert.equal(companion({ away: 10000 }).mood, wellbeingCompanion({ away: 10000 }).mood, "the Wellbeing card uses the same companion");
});

test("tired when overloaded (study load, never a diagnosis); calm when consistent", () => {
  assert.equal(companion({ longDay: true, days14: 10 }).mood, "tired");
  assert.equal(companion({ lateNights: 3 }).mood, "tired");
  assert.equal(companion({ streakDays: 6 }).mood, "tired");
  assert.equal(companion({ days14: 8, streakDays: 3 }).mood, "calm");
  assert.ok(consistent({ days14: 6 }) && !consistent({ days14: 6, longDay: true }));
  assert.ok(overloaded({ lateNights: 4 }) && !overloaded({ lateNights: 2, streakDays: 5 }));
  assert.equal(companion({}).mood, "bright");
  assert.equal(companion({ quiet: true, longDay: true }).mood, "sleeping", "a quiet day wins");
});

test("one line on tap, from the learner's own data and only compared with their own past", () => {
  assert.match(insight({ days14: 9 }), /9 of the last 14 days/);
  assert.match(insight({ longDay: true, todayH: 4.6 }), /4\.6 hours/);
  assert.match(insight({ examIn: 1 }), /1 day to the exam/);
  for (const s of CASES) {
    const line = insight(s);
    assert.equal(line.split(/\n/).length, 1);
    assert.ok(line.length <= 120, line);
    assert.doesNotMatch(line, /other (students|learners|people)|average|top \d|percentile|than (most|everyone)/i);
  }
});
