import test from "node:test";
import assert from "node:assert/strict";
import { buildRequest, cleanFood, checkReply, DAILY } from "../kit/assess/tutor.js";
import { foodBody, canAsk, mealOf, totalOf, toEntries, unavailable } from "../kit/sport/food-ai.js";
import { estimateTokens } from "../supabase/functions/_shared/ai.js";
import { circleBar, GOALS } from "../kit/social/rules.js";

test("the food request carries only the typed sentence, trimmed and bounded", () => {
  const b = foodBody("  Salmon, rice and broccoli  "); assert.deepEqual(b, { mode: "food", subject: "fitness", text: "Salmon, rice and broccoli" });
  assert.equal(foodBody("x".repeat(5000)).text.length, 600);
  const r = buildRequest({ ...b, name: "Alex", email: "a@b.c", weight: 80 });
  assert.equal(r.mode, "food"); assert.ok(DAILY.food > 0);
  const sent = JSON.stringify(r.messages); assert.ok(sent.includes("Salmon, rice and broccoli")); assert.ok(!/Alex|a@b\.c|80/.test(sent));
  assert.throws(() => buildRequest({ mode: "food", text: "  " }), /what you ate/i);
  assert.equal(canAsk("hi"), false); assert.equal(canAsk("an egg"), true);
});
test("the reply is made safe: bounded numbers, calories agree with macros, junk dropped", () => {
  const out = cleanFood({ meal: "LUNCH", note: "x".repeat(999), items: [
    { name: "Salmon", grams: 150, kcal: 310, p: 33, c: 0, f: 19, guess: false },
    { name: "Rice", grams: 180, kcal: 9999, p: 5, c: 50, f: 1, guess: false },   // kcal wildly off the macros: replaced
    { name: "<b>Broccoli</b>", grams: 120, kcal: 41, p: 3, c: 7, f: 0.5, guess: true },
    { name: "", grams: 1, kcal: 1, p: 1, c: 1, f: 1 }, { name: "Bad", kcal: "x", p: 1, c: 1, f: 1 }, { name: "Neg", grams: 5, kcal: -4, p: 1, c: 1, f: 1 },
  ] });
  assert.equal(out.meal, "lunch"); assert.equal(out.note.length, 240); assert.equal(out.items.length, 3);
  assert.equal(out.items[1].kcal, 229); assert.equal(out.items[1].guess, true, "a corrected figure is marked as a guess");
  assert.equal(out.items[2].name, "bBroccoli/b");
  assert.equal(cleanFood({ items: Array.from({ length: 40 }, () => ({ name: "a", grams: 1, kcal: 4, p: 1, c: 0, f: 0 })) }).items.length, 12);
  assert.deepEqual(cleanFood(null), { meal: "snack", items: [], note: "" });
  assert.deepEqual(checkReply("food", { meal: "dinner", items: [], note: "" }, {}), { meal: "dinner", items: [], note: "" });
});
test("food-log rows: the kept items only, in the log's own shape", () => {
  let n = 0; const items = [{ name: "Rice", grams: 180, kcal: 230, p: 5, c: 50, f: 1 }, { name: "Egg", grams: 0, kcal: 78, p: 6, c: 0.6, f: 5 }];
  assert.deepEqual(totalOf(items), { kcal: 308, p: 11, c: 51, f: 6 });
  const rows = toEntries(items, { date: "2026-12-28", meal: "Lunch", uid: () => `id${++n}` });
  assert.deepEqual(rows[0], { id: "id1", date: "2026-12-28", meal: "Lunch", name: "Rice (180 g)", kcal: 230, p: 5, c: 50, f: 1, ai: true });
  assert.equal(rows[1].name, "Egg"); assert.equal(mealOf({ meal: "dinner" }), "Dinner"); assert.equal(mealOf({ meal: "brunch" }), "Snack");
  assert.match(unavailable({ reason: "ai_off" }), /isn't switched on/); assert.match(unavailable({ signin: true }), /Sign in/);
});
test("a workout circle's bar counts workouts", () => {
  assert.ok(GOALS.workouts); const b = circleBar({ goal: "workouts", target: 12, total: 6, ends_at: new Date(Date.now() + 5 * 864e5).toISOString() });
  assert.equal(b.pct, 50); assert.match(b.line, /6 workouts of 12 together/);
});

test("a meal photo: JPEG base64 only, sent as an image block, never changes what the typed text allows", () => {
  const b64 = "/9j/" + "A".repeat(400), url = `data:image/jpeg;base64,${b64}`;
  assert.equal(foodBody("", url).image, b64); assert.equal(foodBody("an egg", "data:image/png;base64,AAAA").image, undefined, "only JPEG");
  assert.equal(foodBody("an egg", "javascript:alert(1)").image, undefined); assert.equal(canAsk("", url), true); assert.equal(canAsk("", null), false);
  const r = buildRequest({ ...foodBody("no sugar in the tea", url), name: "Alex" });
  assert.equal(r.messages[0].content[0].type, "image"); assert.equal(r.messages[0].content[0].source.media_type, "image/jpeg");
  assert.match(r.messages[0].content[1].text, /no sugar in the tea/); assert.match(r.system, /guess.*true for every item/); assert.ok(!JSON.stringify(r).includes("Alex"));
  assert.equal(typeof buildRequest(foodBody("an egg")).messages[0].content, "string", "no photo, no image block");
  assert.doesNotThrow(() => buildRequest({ mode: "food", image: b64 }), "a photo alone is enough");
  for (const bad of ["not base64!!", "A".repeat(500000), "short"]) assert.throws(() => buildRequest({ mode: "food", text: "an egg", image: bad }), /photo couldn't be read/);
});
test("a photo is reserved at about 1,500 tokens, not at the size of its base64", () => {
  const r = buildRequest(foodBody("", `data:image/jpeg;base64,${"A".repeat(380000)}`));
  const est = estimateTokens(r.system, r.messages); assert.ok(est < 4000, String(est));
});
