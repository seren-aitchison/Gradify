// Meal photo estimates: the prompt, the answer shape and answer cleaning, tested without Claude (tests/meal.test.mjs).
// One photo in; a rough estimate out. It is always a guess: the reply carries a confidence and the learner edits the numbers.
export const MODEL = "claude-sonnet-5-5";
export const MAX_OUTPUT = 700;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_CHARS = 2_500_000;   // base64 characters (about 1.8 MB), far above the 720px photo the app sends

export const SYSTEM_PROMPT = `You estimate the nutrition of a meal from one photo, for a student keeping a private food diary.
Rules:
- Say what you can see, in a short plain name. If the photo is not food or drink, set is_food to false and use zeros.
- Give calories (kcal) and protein, carbs and fat in grams for the whole portion shown. These are rough estimates: say how sure you are with confidence "low", "medium" or "high". Use "low" when portions are hard to judge.
- Never comment on the person's body, weight, diet, "good" or "bad" food, or what they should eat. No advice, no warnings, no moralising. Just the estimate.
- Reply only in the requested JSON shape.`;

export const SCHEMA = {
  type: "object", additionalProperties: false,
  required: ["is_food", "name", "kcal", "protein", "carbs", "fat", "confidence", "note"],
  properties: {
    is_food: { type: "boolean" }, name: { type: "string" }, kcal: { type: "number" }, protein: { type: "number" }, carbs: { type: "number" }, fat: { type: "number" },
    confidence: { type: "string", enum: ["low", "medium", "high"] }, note: { type: "string" },
  },
};
const n = (v, max) => { const x = Math.round(Number(v)); return Number.isFinite(x) ? Math.max(0, Math.min(max, x)) : 0; };
const s = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

/** the model's answer, made safe: bounded numbers, short text, a known confidence */
export function clean(d) {
  const food = d?.is_food !== false;
  return { is_food: food, name: s(d?.name, 80) || (food ? "Meal" : ""), kcal: food ? n(d?.kcal, 5000) : 0, protein: food ? n(d?.protein, 300) : 0, carbs: food ? n(d?.carbs, 800) : 0, fat: food ? n(d?.fat, 400) : 0, confidence: ["low", "medium", "high"].includes(d?.confidence) ? d.confidence : "low", note: s(d?.note, 200) };
}
/** is the request usable? a learner-facing message when not, else null */
export function invalid(b) {
  const im = b?.image;
  if (!im || typeof im.data !== "string" || !im.data) return "Add a photo of the meal first.";
  if (!IMAGE_TYPES.includes(String(im.type))) return "The photo must be a JPEG, PNG or WebP image.";
  if (im.data.length > MAX_IMAGE_CHARS) return "That photo is too large. Try a smaller one.";
  return null;
}
