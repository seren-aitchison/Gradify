// Fitness > Food: logging a meal from a sentence with Gradify AI. Pure: it builds what is sent to course-tutor (mode "food",
// kit/assess/tutor.js) and turns what comes back into food-log rows. The call itself is in kit/app/fitness/nutrition.js,
// through kit/data/functions.js, and only works while Gradify AI is switched on and the learner's plan includes it.
// What leaves the device is the sentence the learner typed: no name, no log, no weight, nothing else.
// The numbers are an ESTIMATE. The learner sees every item, can untick or edit it, and nothing reaches the log until they add it.

export const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];
/** `photo` is the data URL from photoData() (a JPEG); only its base64 goes, never its name, place or camera. */
export const foodBody = (text, photo) => {
  const b = { mode: "food", subject: "fitness", text: String(text ?? "").trim().slice(0, 600) };
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/.exec(String(photo ?? ""));
  if (m) b.image = m[1];
  return b;
};
export const canAsk = (text, photo) => Boolean(photo) || String(text ?? "").trim().length >= 3;
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "Snack");
/** The meal a reply names, as the log spells it. */
export const mealOf = (reply) => (MEALS.includes(cap(reply?.meal)) ? cap(reply.meal) : "Snack");

/** What the ticked items add up to. */
export function totalOf(items) {
  const t = { kcal: 0, p: 0, c: 0, f: 0 };
  for (const x of items) { t.kcal += Number(x.kcal) || 0; t.p += Number(x.p) || 0; t.c += Number(x.c) || 0; t.f += Number(x.f) || 0; }
  return { kcal: Math.round(t.kcal), p: Math.round(t.p), c: Math.round(t.c), f: Math.round(t.f) };
}
/** Food-log rows (the same shape as one typed in by hand) for the items the learner kept. `uid` makes each id. */
export const toEntries = (items, { date, meal, uid }) => items.map((x) => ({
  id: uid(), date, meal, name: x.grams ? `${x.name} (${Math.round(x.grams)} g)` : x.name,
  kcal: Math.max(0, Math.round(Number(x.kcal) || 0)), p: Math.max(0, Math.round(Number(x.p) || 0)), c: Math.max(0, Math.round(Number(x.c) || 0)), f: Math.max(0, Math.round(Number(x.f) || 0)), ai: true,
}));

/** What to say when Gradify AI can't answer, by the reason the server gave. Typing the numbers in still works. */
export function unavailable(err) {
  if (err?.reason === "ai_off") return "Gradify AI isn't switched on yet. You can still add the food yourself below.";
  if (err?.reason === "allowance") return "You've used this month's food estimates. You can still add the food yourself below.";
  if (err?.signin) return "Sign in to estimate a meal from a sentence. You can still add the food yourself below.";
  return err?.message || "Gradify AI couldn't estimate that just now. You can still add the food yourself below.";
}
