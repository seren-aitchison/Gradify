// The tactile layer's pure parts (kit/game/tactile.js): the train clock, study minutes as hours, the chime's scale, swipes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { trainState, clock, hoursFor, chimeHz, swipeIntent } from "../kit/game/tactile.js";

test("trains run on the wall clock: 50/10 from the hour, 25/5 from the hour and the half hour", () => {
  const at = (h, m, s = 0) => new Date(2026, 11, 7, h, m, s).getTime();
  const a = trainState("50/10", at(14, 20)); assert.equal(a.phase, "focus"); assert.equal(a.left, 30 * 60000); assert.equal(a.bell, at(14, 50));
  const b = trainState("50/10", at(14, 55)); assert.equal(b.phase, "break"); assert.equal(b.bell, at(15, 0));
  const c = trainState("25/5", at(9, 31)); assert.equal(c.phase, "focus"); assert.equal(c.bell, at(9, 55));
  assert.equal(trainState("25/5", at(9, 27)).phase, "break");
  assert.equal(clock(61000), "1:01"); assert.equal(clock(0), "0:00");
});

test("study minutes become a Study hours step, never more than was done", () => {
  assert.equal(hoursFor(0), 0); assert.equal(hoursFor(25), 0.5); assert.equal(hoursFor(50), 0.5); assert.equal(hoursFor(60), 1); assert.equal(hoursFor(130), 2); assert.equal(hoursFor(900), 8);
});

test("the chime climbs the pentatonic scale an octave at a time, and stops climbing", () => {
  assert.ok(Math.abs(chimeHz(0) - 523.25) < 0.01); assert.ok(chimeHz(1) > chimeHz(0)); assert.ok(Math.abs(chimeHz(5) - 1046.5) < 0.01);
  assert.equal(chimeHz(10), chimeHz(30));
});

test("swipes: right for the full dot, a shorter right for the floor, left for later", () => {
  assert.equal(swipeIntent(150, 300), "full"); assert.equal(swipeIntent(60, 300), "floor"); assert.equal(swipeIntent(-70, 300), "later"); assert.equal(swipeIntent(20, 300), null);
});
