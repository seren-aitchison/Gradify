import { test } from "node:test";
import assert from "node:assert/strict";
import { recentDays, dotStripHtml, pickAlert } from "../kit/app/today-focus.js";

const now = new Date(2026, 2, 30, 12).getTime();   // across a clock change in Europe: every day still appears once
test("the last fourteen days count both activity and answers", () => {
  const d = recentDays({ "2026-03-30": 1 }, [{ reviewed_at: new Date(2026, 2, 30, 9).toISOString() }, { reviewed_at: new Date(2026, 2, 17, 9).toISOString() }, { reviewed_at: new Date(2026, 2, 1).toISOString() }], { now });
  assert.equal(d.length, 14);
  assert.equal(new Set(d.map((x) => x.key)).size, 14);
  assert.deepEqual([d[0].key, d[0].count, d[13].key, d[13].count], ["2026-03-17", 1, "2026-03-30", 2]);
  assert.match(dotStripHtml(d), /2 of the last 14 days/);
});
test("one alert at most: the first that has something to say, with the others kept for the drawer", () => {
  assert.deepEqual(pickAlert(["", "<a>one</a>", "  ", "<b>two</b>"]), { alert: "<a>one</a>", rest: "<b>two</b>" });
  assert.deepEqual(pickAlert(["", ""]), { alert: "", rest: "" });
});
