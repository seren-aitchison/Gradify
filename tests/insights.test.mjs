import { test } from "node:test";
import assert from "node:assert/strict";
import { xpSeries, completionSeries, rankOf, levelOf, skillsOf, cleanPrefs, hm, isStudyDay, lastDays, dayKey } from "../kit/learning/insights.js";
const NOW = new Date(2026, 11, 23, 12).getTime();
test("xp per day, average and the empty days", () => {
  const acts = [{ at: new Date(2026, 11, 23, 9).toISOString(), xp: 40 }, { at: new Date(2026, 11, 22, 9).toISOString(), xp: 20 }, { at: new Date(2026, 5, 1).toISOString(), xp: 99 }];
  const s = xpSeries(acts, 7, NOW);
  assert.equal(s.pts.length, 7); assert.equal(s.total, 60); assert.equal(s.avg, 9); assert.equal(s.pts.at(-1).xp, 40); assert.equal(lastDays(3, NOW).at(-1), dayKey(NOW));
});
test("completion: a day with nothing planned has no bar, never zero", () => {
  const c = completionSeries([{ day: dayKey(NOW), done: true }, { day: dayKey(NOW), done: false }], 7, NOW);
  assert.equal(c.pts.at(-1).pct, 50); assert.equal(c.pts[0].pct, null); assert.equal(c.pct, 50);
  assert.equal(completionSeries([], 7, NOW).pct, null);
});
test("rank and levels only rise with xp, and the top rank is full", () => {
  assert.equal(rankOf(0).name, "Newcomer"); assert.equal(rankOf(1200).name, "Pioneer"); assert.equal(rankOf(1200).next.name, "Scholar");
  assert.ok(rankOf(1500).share > rankOf(1200).share); assert.equal(rankOf(99999).share, 1); assert.equal(rankOf(-5).xp, 0);
  assert.deepEqual([levelOf(0).lvl, levelOf(499).lvl, levelOf(500).lvl], [1, 1, 2]);
});
test("skills come from reviewed topics, 10 xp each", () => {
  const s = skillsOf([{ card_id: 1 }, { card_id: 1 }, { card_id: 2 }, { card_id: 9 }], [{ id: 1, topic: "Cells" }, { id: 2, document_id: "d", topic: "" }], [{ id: "d", title: "History" }]);
  assert.deepEqual(s.map((x) => [x.name, x.xp]), [["Cells", 20], ["History", 10]]);
});
test("study preferences are cleaned to known steps and days", () => {
  assert.deepEqual(cleanPrefs({ mins: 77, days: [9, 2, 2, "x"] }), { mins: 45, days: [2] });
  assert.equal(cleanPrefs({ mins: 75, days: [0, 6] }).mins, 75); assert.equal(hm(75), "1h 15m"); assert.equal(hm(60), "1h");
  assert.equal(isStudyDay({ days: [2] }, new Date(2026, 11, 23)), true);   // a Wednesday
});
