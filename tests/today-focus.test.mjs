import { test } from "node:test";
import assert from "node:assert/strict";
import { recentDays, dotStripHtml, pickAlert, weekDays, pill } from "../kit/app/today-focus.js";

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

test("this week runs Monday to Sunday, marks today and the days with study", () => {
  const now = new Date(2026, 11, 25, 12).getTime(); // a Friday
  const days = weekDays({ "2026-12-22": 2 }, [], { now });
  assert.equal(days.length, 7);
  assert.deepEqual([days[0].date, days[6].date], [21, 27]);
  assert.equal(days.filter((d) => d.today)[0].date, 25);
  assert.deepEqual(days.filter((d) => d.active).map((d) => d.date), [22]);
});
test("a status pill always says its state in words", () => {
  for (const [state, word] of [["done", "Done"], ["progress", "In progress"], ["due", "Due"], ["upcoming", "Upcoming"], ["review", "Review"]]) assert.match(pill(state), new RegExp(`st-${state}.*${word}`));
  assert.equal(pill(""), "");
});
