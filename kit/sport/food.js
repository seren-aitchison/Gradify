// Food log: what you ate, kept on this device. You can add a photo (a small copy is kept here and never uploaded), a name, and
// numbers if you want them. Gradify reads no calories from the photo and sets no targets: no "over" or "under", no streaks.
// The log is a record for you (and for the sleep, study and training links later), not a verdict. Pure; tests/food.test.mjs.
export const MEALS = [["breakfast", "Breakfast"], ["lunch", "Lunch"], ["dinner", "Dinner"], ["snack", "Snack"], ["drink", "Drink"]];
export const MAX_ENTRIES = 400;
const num = (v, max) => { if (v === "" || v == null) return null; const n = Number(v); return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 10) / 10 : null; };
const clean = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/** the meal usually eaten at this hour (0 to 23), as a starting suggestion only */
export const mealAt = (hour) => (hour < 11 ? "breakfast" : hour < 15 ? "lunch" : hour < 17 ? "snack" : hour < 21 ? "dinner" : "snack");

/** a log entry from the form, or null if it has neither a name nor a photo */
export function entryFrom({ meal, name, kcal, protein, carbs, fat, note, photo = null, at = Date.now(), id = null } = {}) {
  const nm = clean(name, 80), ph = typeof photo === "string" && photo.startsWith("data:image/") && photo.length < 60000 ? photo : null;
  if (!nm && !ph) return null;
  return { id: id || `${at.toString(36)}${Math.random().toString(36).slice(2, 6)}`, at, meal: MEALS.some(([k]) => k === meal) ? meal : mealAt(new Date(at).getHours()), name: nm || "Photo", kcal: num(kcal, 5000), protein: num(protein, 300), carbs: num(carbs, 800), fat: num(fat, 400), note: clean(note, 200), photo: ph };
}
/** add an entry, newest last, keeping the latest MAX_ENTRIES (older photos go first when space is short) */
export const addEntry = (log, e) => [...(log || []), e].slice(-MAX_ENTRIES);
export const removeEntry = (log, id) => (log || []).filter((e) => e.id !== id);
export const entriesOn = (log, t = Date.now()) => (log || []).filter((e) => dayKey(e.at) === dayKey(t)).sort((a, b) => a.at - b.at);
/** a day's numbers, only from what you typed: { meals, kcal, protein, kcalLogged } (kcal is null when none was entered) */
export function dayTotals(log, t = Date.now()) {
  const rows = entriesOn(log, t), sum = (k) => { const w = rows.filter((e) => e[k] != null); return w.length ? Math.round(w.reduce((a, e) => a + e[k], 0)) : null; }, withK = rows.filter((e) => e.kcal != null), withP = rows.filter((e) => e.protein != null);
  return { meals: rows.length, kcal: withK.length ? Math.round(withK.reduce((a, e) => a + e.kcal, 0)) : null, protein: withP.length ? Math.round(withP.reduce((a, e) => a + e.protein, 0)) : null, carbs: sum("carbs"), fat: sum("fat"), kcalLogged: withK.length };
}
/** days with anything logged in the last n days, as a plain count (never a streak) */
export const daysLogged = (log, { now = Date.now(), days = 7 } = {}) => new Set((log || []).filter((e) => now - e.at <= days * 864e5).map((e) => dayKey(e.at))).size;

/** the optional daily goal you set yourself (0 = none): a ring fills towards it, and that's all (never "over", never a warning) */
export const cleanGoal = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 800 && n <= 6000 ? n : 0; };
export const ringShare = (kcal, goal) => (goal > 0 && kcal != null ? Math.min(1, kcal / goal) : 0);
