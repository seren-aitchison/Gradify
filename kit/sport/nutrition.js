// Fitness nutrition: calorie and macro targets, the day's food log arithmetic, what's left, and meal ideas from the
// foods the learner has already logged. Pure functions (no DOM, no storage, no network).
//
// Targets are ESTIMATES: the Mifflin–St Jeor equation for resting energy, an activity multiplier, and a standard
// adjustment for the goal. They are a starting point to adjust against how weight actually changes, not medical or
// dietitian advice, and they are not for anyone under 18, pregnant, or with a history of disordered eating.
// Foods come from what the learner types in: there is no food database or barcode lookup yet, so nothing here
// pretends to know what's in a food it hasn't been told about.

export const ACTIVITY = {
  sedentary: { f: 1.2, name: "Mostly sitting" }, light: { f: 1.375, name: "Light: on your feet some of the day" },
  moderate: { f: 1.55, name: "Moderate: active most days" }, high: { f: 1.725, name: "High: hard training or a physical job" },
};
export const DIET_GOALS = {
  lose_fat: { name: "Lose fat", adj: -0.2, protein: 2.0, note: "A moderate deficit (about 20%) with high protein to protect muscle." },
  recomp: { name: "Recomposition", adj: -0.05, protein: 2.0, note: "A tiny deficit with high protein: slow, for beginners and returners." },
  maintain: { name: "Maintain", adj: 0, protein: 1.6, note: "Eat about what you burn." },
  gain_muscle: { name: "Build muscle", adj: 0.1, protein: 1.8, note: "A small surplus (about 10%) so most of the gain is muscle." },
  performance: { name: "Athletic performance", adj: 0.05, protein: 1.6, note: "A little extra to fuel training, with more carbohydrate." },
};

/** Resting energy, kcal a day (Mifflin–St Jeor). sex: "male" | "female". Null if anything is missing or implausible. */
export function bmr({ sex, kg, cm, age }) {
  kg = Number(kg); cm = Number(cm); age = Number(age);
  if (!(kg >= 30 && kg <= 300 && cm >= 120 && cm <= 230 && age >= 16 && age <= 100) || !["male", "female"].includes(sex)) return null;
  return 10 * kg + 6.25 * cm - 5 * age + (sex === "male" ? 5 : -161);
}
export const ageOf = (birthYear, now = new Date()) => (Number(birthYear) > 1900 ? now.getFullYear() - Number(birthYear) : null);

/**
 * Daily targets: { kcal, protein, fat, carbs, bmr, tdee, note } in kcal and grams, or null without the inputs.
 * Protein by body weight and goal; fat 0.8 g/kg or 25% of energy (the larger), carbohydrate the rest. Calories never
 * go below the resting estimate.
 */
export function targets(profile = {}, kg) {
  const b = bmr({ sex: profile.sex, kg, cm: profile.cm, age: ageOf(profile.birth) }); if (b == null) return null;
  const act = ACTIVITY[profile.activity] || ACTIVITY.moderate, goal = DIET_GOALS[profile.diet] || DIET_GOALS.maintain;
  const tdee = b * act.f, kcal = Math.round(Math.max(b, tdee * (1 + goal.adj)) / 10) * 10;
  const protein = Math.round(goal.protein * kg), fat = Math.round(Math.max(0.8 * kg, (kcal * 0.25) / 9)), carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { kcal, protein, fat, carbs, bmr: Math.round(b), tdee: Math.round(tdee), note: goal.note, estimated: true };
}

/** Sum a day's entries ([{ date, kcal, p, c, f, ... }]) */
export function dayTotals(log, date) {
  const t = { kcal: 0, p: 0, c: 0, f: 0, fibre: 0, n: 0 };
  for (const e of log) if (e.date === date) { t.kcal += Number(e.kcal) || 0; t.p += Number(e.p) || 0; t.c += Number(e.c) || 0; t.f += Number(e.f) || 0; t.fibre += Number(e.fibre) || 0; t.n++; }
  return { kcal: Math.round(t.kcal), p: Math.round(t.p), c: Math.round(t.c), f: Math.round(t.f), fibre: Math.round(t.fibre), n: t.n };
}
/** What's left of the targets (negative = over) */
export const remaining = (t, eaten) => (t ? { kcal: t.kcal - eaten.kcal, p: t.protein - eaten.p, c: t.carbs - eaten.c, f: t.fat - eaten.f } : null);

/** Foods logged before, newest first, one per name: the learner's own quick-add list */
export function recentFoods(log, limit = 12) {
  const seen = new Map();
  for (const e of [...log].sort((a, b) => (b.date + (b.id || "")).localeCompare(a.date + (a.id || "")))) { const k = e.name.trim().toLowerCase(); if (!seen.has(k)) seen.set(k, { name: e.name, kcal: e.kcal, p: e.p, c: e.c, f: e.f }); }
  return [...seen.values()].slice(0, limit);
}
/**
 * Meal ideas from foods already logged that fit what's left: the ones that add protein without going more than 10%
 * over the calories left, best protein-per-calorie first. [] when nothing fits or protein isn't short.
 */
export function suggestFromHistory(foods, left) {
  if (!left || left.p < 10) return [];
  return foods.filter((x) => Number(x.p) >= 8 && Number(x.kcal) > 0 && Number(x.kcal) <= Math.max(left.kcal * 1.1, 0))
    .map((x) => ({ ...x, density: Number(x.p) / Number(x.kcal) })).sort((a, b) => b.density - a.density).slice(0, 4);
}
/** Water: glasses to millilitres, and the day's total from { date, ml } entries */
export const waterTotal = (water, date) => (water || []).filter((w) => w.date === date).reduce((a, w) => a + (Number(w.ml) || 0), 0);
export const waterTarget = (kg) => (Number(kg) > 0 ? Math.round((Number(kg) * 33) / 100) * 100 : 2000);
