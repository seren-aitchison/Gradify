import test from "node:test";
import assert from "node:assert/strict";
import { parseSlides, buildSlides, picker, randomGroups, fmtTime, SIZES, clampSize, SCHEMES } from "../kit/data/presenter.js";

const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
test("typed slides split on --- with a title and body, and are capped", () => {
  const s = parseSlides("Starter\nWrite it down\n---\n\n---\nAim\nOsmosis");
  assert.deepEqual(s, [{ kind: "text", title: "Starter", body: "Write it down" }, { kind: "text", title: "Aim", body: "Osmosis" }]);
  assert.equal(parseSlides(Array(100).fill("x").join("\n---\n")).length, 60);
  assert.equal(parseSlides("t".repeat(500))[0].title.length, 120);
});
test("the lesson is own slides then cards, skipping half-empty cards", () => {
  const s = buildSlides({ text: "Aim", cards: [{ front: "a", back: "b" }, { front: "x", back: "" }] });
  assert.deepEqual(s.map((x) => x.kind), ["text", "card"]);
});
test("the picker never repeats until everyone has had a turn", () => {
  const p = picker(["Ada", "Bo", "Cy", "Ada"]), got = [p.next(), p.next(), p.next()];
  assert.equal(new Set(got).size, 3); assert.equal(p.left(), 0); assert.ok(["Ada", "Bo", "Cy"].includes(p.next())); assert.equal(picker([]).next(), null);
});
test("groups cover everyone once and nobody is alone", () => {
  const names = ["a", "b", "c", "d", "e", "f", "g", "h", "i"], g = randomGroups(names, 4, seq(0.1, 0.9, 0.5));
  assert.deepEqual(g.flat().sort(), names); assert.ok(g.every((x) => x.length >= 2));
});
test("time and size helpers", () => {
  assert.equal(fmtTime(65), "1:05"); assert.equal(fmtTime(-3), "0:00"); assert.equal(clampSize(99), SIZES.length - 1); assert.equal(clampSize(-1), 0);
  assert.ok(Object.values(SCHEMES).every((s) => s.bg && s.fg && s.accent));
});
