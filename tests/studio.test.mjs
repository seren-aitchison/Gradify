// The Studio (kit/game/studio.js, P56; strategy minutes §24, rules R45 and R46): a readable palette from one colour,
// sounds, free seasonal packs, 1 to 3 widget slots per card, undo, and Share Setup / Remix with no account data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { paletteFrom, contrast, SOUNDS, PACKS, packsNow, setSlots, moveSlot, slotsOf, setCardLook, change, undo, setupOf, encodeSetup, decodeSetup, remix, captionOf, setupImageSvg, MAX_SLOTS } from "../kit/game/studio.js";
import { newBoard, addBoard, addItem, collage, boardsFor, MAX_ITEMS } from "../kit/cards/vision.js";

test("a palette from one colour is readable on light and dark pages", () => {
  for (const c of ["#ffea05", "#6c5ce7", "#000000", "#ffffff", "#40d4b1", "#ff5600", "nonsense"]) {
    const p = paletteFrom(c);
    assert.ok(contrast(p.light.solid, "#f6f6fb") >= 4.5, `${c} light`);
    assert.ok(contrast(p.dark.solid, "#000000") >= 4.5, `${c} dark`);
    assert.ok(contrast(p.light.solid, p.light.on) >= 4.5 || contrast(p.light.solid, p.light.on) >= 3, `${c} text on light`);
    assert.equal(p.swatches.length, 5);
  }
});

test("sounds include None; seasonal packs are offered in their window and kept once chosen", () => {
  assert.ok(SOUNDS.some((s) => s.id === "none" && !s.notes.length));
  assert.deepEqual(packsNow(Date.parse("2026-12-15T12:00")).map((p) => p.id), ["frost"]);
  assert.deepEqual(packsNow(Date.parse("2027-01-20T12:00")).map((p) => p.id), ["frost"], "a window can wrap the new year");
  assert.deepEqual(packsNow(Date.parse("2026-08-15T12:00")).map((p) => p.id), []);
  assert.deepEqual(packsNow(Date.parse("2026-08-15T12:00"), "bloom").map((p) => p.id), ["bloom"]);
  assert.ok(PACKS.every((p) => !("price" in p) && !("unlock" in p)), "every pack is free");
});

test("1 to 3 widget slots per card, in the learner's order, with undo", () => {
  let s = setSlots({}, "learn", ["momentum", "pin", "nope", "pin", "win", "latest"]);
  assert.deepEqual(slotsOf(s, "learn"), ["momentum", "pin", "win"]);
  assert.equal(slotsOf(s, "learn").length, MAX_SLOTS);
  s = moveSlot(s, "learn", "win", -1);
  assert.deepEqual(slotsOf(s, "learn"), ["momentum", "win", "pin"]);
  s = setCardLook(s, "learn", { colour: "#AABBCC", pattern: "zigzag" });
  assert.deepEqual(s.cards.learn, { slots: ["momentum", "win", "pin"], colour: "#aabbcc", pattern: "plain" });
  const a = change({ accent: "#111111" }, { accent: "#222222" });
  assert.equal(undo(a).accent, "#111111");
});

test("Share Setup and Remix carry the look only: never a name, email, wallet item or count", () => {
  const mine = { accent: "#6C5CE7", sound: "bell", pack: "frost", icon: "classic", firstMinute: true, name: "Ada Lovelace", email: "ada@example.com",
    wallet: [{ title: "Pack" }], cards: { learn: { slots: ["pin", "momentum"], pattern: "dots", colour: "#123456", secret: "x" }, "../x": { slots: ["pin"] } } };
  const code = encodeSetup(mine), back = decodeSetup(code), json = JSON.stringify(back);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.doesNotMatch(json + setupImageSvg(mine) + captionOf(back), /Ada|ada@|example|wallet|secret|firstMinute|Pack/);
  assert.deepEqual(back, { v: 1, accent: "#6c5ce7", pack: "frost", icon: "classic", sound: "bell", cards: { learn: { colour: "#123456", pattern: "dots", slots: ["pin", "momentum"] } } });
  assert.deepEqual(decodeSetup(`https://getgradify.com/app.html#/studio/remix/${code}`), back, "a link works as well as a code");
  assert.equal(decodeSetup("not a code!"), null);
  assert.equal(decodeSetup(Buffer.from(JSON.stringify({ v: 9 })).toString("base64url")), null);
  const theirs = remix({ accent: "#000000", firstMinute: true }, back);
  assert.equal(theirs.accent, "#6c5ce7");
  assert.equal(theirs.firstMinute, true, "a remix changes the look, not the learner's own settings");
  assert.equal(undo(theirs).accent, "#000000", "one tap undoes a remix");
  assert.doesNotMatch(captionOf(back), /most remixed|popular|\d+ (people|remixes)/i);
});

test("app icons are all free in the picker (rule R45)", () => {
  const dots = readFileSync("kit/game/dots-view.js", "utf8");
  assert.doesNotMatch(dots, /New app icon unlocked/);
});

test("vision boards: private by default and always, a static collage, no embeds", () => {
  let v = addBoard({}, { ...newBoard("learn", "Uni", 1), private: false });
  assert.equal(v.boards[0].private, true, "a board can't be made public");
  const id = v.boards[0].id;
  for (let i = 0; i < 20; i++) v = addItem(v, id, i % 2 ? { img: `vision:${i}` } : { text: `goal <b>${i}</b>` }, 100 + i);
  assert.equal(v.boards[0].items.length, MAX_ITEMS);
  assert.ok(v.boards[0].items.every((i) => !/[<>]/.test(i.text || "")));
  assert.equal(boardsFor(v, "fitness").length, 0);
  const c = collage(v.boards[0]);
  assert.equal(c.title, null, "no title unless the learner ticks it");
  assert.equal(c.tiles.length, MAX_ITEMS);
  for (const t of c.tiles) assert.ok(t.x >= 0 && t.y >= 0 && t.x + t.w <= 1080 && t.y + t.h <= 1080);
  const src = readFileSync("kit/cards/vision.js", "utf8") + readFileSync("kit/app/studio-views.js", "utf8");
  assert.doesNotMatch(src, /pinterest\.com|pinimg|<iframe/i);
});
