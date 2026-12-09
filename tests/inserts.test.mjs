// Printable planner and binder inserts (kit/game/inserts.js; strategy minutes §30): made from the learner's own plan,
// topics and days, in the colours of their setup, sized for A5 and A4, with no streak or loss framing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PAPER, INSERTS, paperTheme, contrast, wrap, weekSvg, topicSheetSvg, momentumSvg } from "../kit/game/inserts.js";

const days = ["2027-03-01", "2027-03-02", "2027-03-03", "2027-03-04", "2027-03-05", "2027-03-06", "2027-03-07"];
const size = (svg) => /width="(\d+)mm" height="(\d+)mm"/.exec(svg).slice(1).map(Number);

test("a palette from one colour reads on paper, whatever the colour", () => {
  for (const c of ["ffc002", "#1fae8c", "4641ff", "ffffff", "nonsense"]) {
    const T = paperTheme(c);
    assert.ok(contrast(T.accent, T.paper) >= 4.5, `${c} accent on paper`); assert.ok(contrast(T.ink, T.paper) >= 7);
    assert.match(T.soft, /^#[0-9a-f]{6}$/);
  }
  assert.equal(paperTheme("4641ff").accent, "#4641ff", "a dark enough colour is kept as it is");
});

test("the weekly planner is the learner's own plan, with room to write", () => {
  const blocks = [{ day: "2027-03-01", start_min: 16 * 60, end_min: 17 * 60, title: "Biology: <cells>", cal: "study" },
    { day: "2027-03-03", start_min: 9 * 60, end_min: 11 * 60, title: "Chemistry paper 1", cal: "exam" }];
  const svg = weekSvg({ days, blocks, theme: paperTheme("1fae8c") });
  assert.deepEqual(size(svg), [PAPER.a5.w, PAPER.a5.h]);
  assert.match(svg, /Week of 1 March/); assert.match(svg, /16:00 Biology: &lt;cells&gt;/, "escaped"); assert.match(svg, /Exam: Chemistry paper 1/);
  for (const d of ["Monday", "Sunday"]) assert.ok(svg.includes(d));
  assert.ok((svg.match(/<line /g) || []).length > 20, "writing lines");
  const many = Array.from({ length: 30 }, (_, i) => ({ day: "2027-03-02", start_min: 480 + i, end_min: 500 + i, title: `Task ${i}`, cal: "study" }));
  assert.match(weekSvg({ days, blocks: many }), /and \d+ more in the app/);
  assert.deepEqual(size(weekSvg({ days, paper: "a4" })), [210, 297]);
  assert.match(weekSvg({ days }), /all yours to write in/);
});

test("the topic sheet folds: questions left, answers right", () => {
  const cards = Array.from({ length: 40 }, (_, i) => ({ front: `What is term ${i}?`, back: `Definition ${i}, which is a fairly long answer that needs wrapping onto a second line` }));
  const svg = topicSheetSvg({ topic: "Cell transport", source: "Biology notes", cards, mastery: 0.72 });
  assert.match(svg, /Cell transport/); assert.match(svg, /What is term 0\?/); assert.match(svg, /fold here/); assert.match(svg, /72% mastery/);
  assert.match(svg, /\d+ of 40 cards/, "says when it couldn't fit them all");
  assert.ok(wrap("a ".repeat(200), 40, 3, 2).length <= 2);
});

test("the Momentum tracker: own past only, no streak or loss framing", () => {
  const now = Date.parse("2027-03-10T15:00:00"), active = ["2027-03-01", "2027-03-02", "2027-03-05", "2027-03-09"];
  const svg = momentumSvg({ active, now });
  assert.match(svg, /4 of the last 14 days/); assert.match(svg, /never undoes/);
  assert.doesNotMatch(svg, /streak|miss|lose|lost|broken|reset/i);
  for (const k of Object.keys(INSERTS)) assert.ok(INSERTS[k]);
});
