// Estimate a meal from its photo (the "meal" mode of supabase/functions/study-tools). Sent only when the learner taps "Estimate": the photo is used
// for that one request and not stored. The answer is a rough guess, always shown for the learner to edit.
import { callFunction } from "../data/functions.js";

/** "data:image/jpeg;base64,XXXX" → { type, data }, or null */
export function imageParts(dataUrl) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl ?? ""));
  return m ? { type: m[1], data: m[2] } : null;
}
/** @returns {Promise<{ result: { is_food, name, kcal, protein, carbs, fat, confidence, note }, usage }>} throws with .signin / the server's message */
export function estimateMeal(store, dataUrl, o = {}) {
  const image = imageParts(dataUrl);
  if (!image) return Promise.reject(new Error("Add a photo first."));
  return callFunction(store, "study-tools", { mode: "meal", image }, { fallback: "Gradify AI isn't available right now. You can type the numbers instead.", ...o });
}
