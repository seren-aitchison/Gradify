import { test } from "node:test";
import assert from "node:assert/strict";
import { SCHEMA, SYSTEM_PROMPT, clean, invalid, MAX_IMAGE_CHARS } from "../supabase/functions/_shared/meal.js";
import { imageParts, estimateMeal } from "../kit/ai/meal.js";
import { FEATURE_OF } from "../supabase/functions/_shared/ai.js";
import { AI_ALLOWANCES } from "../kit/data/billing.js";

test("the answer shape asks for every field and nothing else", () => {
  assert.deepEqual([...SCHEMA.required].sort(), Object.keys(SCHEMA.properties).sort()); assert.equal(SCHEMA.additionalProperties, false);
  assert.equal(FEATURE_OF.meal, "food"); assert.ok(AI_ALLOWANCES.some((a) => a.feature === "food"));
});
test("the prompt gives an estimate and no judgement", () => { assert.match(SYSTEM_PROMPT, /Never comment on the person's body, weight, diet/); assert.match(SYSTEM_PROMPT, /rough estimates/); });
test("answers are made safe: bounded numbers, a known confidence, zeros for non-food", () => {
  assert.deepEqual(clean({ is_food: true, name: " Chicken  wrap ", kcal: 480.4, protein: 32, carbs: 45, fat: 14, confidence: "medium", note: "x" }), { is_food: true, name: "Chicken wrap", kcal: 480, protein: 32, carbs: 45, fat: 14, confidence: "medium", note: "x" });
  const c = clean({ is_food: true, name: "x", kcal: 99999, protein: -4, carbs: "abc", fat: 1e9, confidence: "certain" });
  assert.equal(c.kcal, 5000); assert.equal(c.protein, 0); assert.equal(c.carbs, 0); assert.equal(c.fat, 400); assert.equal(c.confidence, "low");
  assert.deepEqual(clean({ is_food: false, name: "a cat", kcal: 300 }), { is_food: false, name: "a cat", kcal: 0, protein: 0, carbs: 0, fat: 0, confidence: "low", note: "" });
});
test("a request needs a real, reasonably small image", () => {
  assert.match(invalid({}), /photo/); assert.match(invalid({ image: { type: "image/gif", data: "AAAA" } }), /JPEG/);
  assert.match(invalid({ image: { type: "image/jpeg", data: "A".repeat(MAX_IMAGE_CHARS + 1) } }), /too large/); assert.equal(invalid({ image: { type: "image/jpeg", data: "AAAA" } }), null);
});
test("the app sends the photo as base64 parts, only when there is one", async () => {
  assert.deepEqual(imageParts("data:image/jpeg;base64,AAAA"), { type: "image/jpeg", data: "AAAA" }); assert.equal(imageParts("http://x/y.jpg"), null);
  await assert.rejects(estimateMeal({}, null), /photo/);
});
