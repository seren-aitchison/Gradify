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
  assert.equal(swipeIntent(150, 300), "full"); assert.equal(swipeIntent(60, 300), "floor"); assert.equal(swipeIntent(-70, 300), "later"); assert.equal(swipeIntent(-180, 300), "focus"); assert.equal(swipeIntent(20, 300), null);
});

test("the mixer reads the old one-sound setting, and app icons unlock from milestones", async () => {
  const { mixOf, LAYERS } = await import("../kit/game/tactile.js");
  assert.deepEqual(Object.keys(LAYERS), ["brown", "rain", "pages", "lofi"]);
  assert.deepEqual(mixOf({ fsound: "rain" }), { rain: 0.6 }); assert.deepEqual(mixOf({ fsound: "off" }), {}); assert.deepEqual(mixOf({ mix: { lofi: 0.4 }, fsound: "rain" }), { lofi: 0.4 });
  const { unlockedIcons, iconSvg, APP_ICONS } = await import("../kit/game/app-icons.js");
  assert.deepEqual([...unlockedIcons({})], ["classic"]);
  assert.deepEqual([...unlockedIcons({ days: 120, comebacks: 1, best: 31 })].sort(), ["century", "classic", "comeback"]);
  assert.ok(!unlockedIcons({ comebacks: 0, best: 40 }).has("comeback"), "a streak alone isn't a comeback");
  for (const i of APP_ICONS) assert.match(iconSvg(i.id, "#5b5bd6", "#3d3da0"), /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 180 180"/);
});
