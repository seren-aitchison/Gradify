// Grade tracker: for each subject the grade you are at, the grade you are aiming for, and a short history of the grades you logged
// (mock results, past papers, teacher feedback). Kept on this device. The suggestion is plain arithmetic on what you typed, not a
// prediction: it never says "behind" or "failing", it names the gap and one next step. Pure functions, tested in Node.
export const SCALES = {
  gcse: { label: "GCSE (9 to 1)", grades: ["1", "2", "3", "4", "5", "6", "7", "8", "9"] },
  alevel: { label: "A-level (E to A*)", grades: ["E", "D", "C", "B", "A", "A*"] },
};
const DAY = 864e5;

/** @returns {number} position of a grade on its scale (0 = lowest), or -1 */
export const rank = (scale, grade) => (SCALES[scale]?.grades ?? []).indexOf(String(grade));

/** A clean subject, or null if the name or scale is unusable. */
export function cleanSubject(raw = {}, now = Date.now()) {
  const scale = SCALES[raw.scale] ? raw.scale : null, name = String(raw.name ?? "").trim().slice(0, 60);
  if (!scale || !name) return null;
  const ok = (g) => (rank(scale, g) >= 0 ? String(g) : null);
  const exam = Number.isFinite(Date.parse(raw.exam)) ? new Date(raw.exam).toISOString().slice(0, 10) : null;
  const history = (Array.isArray(raw.history) ? raw.history : []).map((h) => ({ at: Number(h.at) || now, grade: ok(h.grade), note: String(h.note ?? "").slice(0, 80) })).filter((h) => h.grade).sort((a, b) => a.at - b.at).slice(-60);
  return { id: String(raw.id || `g${now.toString(36)}${Math.random().toString(36).slice(2, 5)}`), name, scale, goal: ok(raw.goal), exam, history };
}

export const current = (s) => s.history.at(-1)?.grade ?? null;

export function addSubject(list, raw, now = Date.now()) { const s = cleanSubject(raw, now); return s ? [...list, s] : list; }
export const removeSubject = (list, id) => list.filter((s) => s.id !== id);
export function logGrade(list, id, grade, note = "", now = Date.now()) {
  return list.map((s) => (s.id !== id || rank(s.scale, grade) < 0 ? s : cleanSubject({ ...s, history: [...s.history, { at: now, grade, note }] }, now)));
}

/** how far along the way from the bottom of the scale to the goal you are, 0 to 1; null without both a current grade and a goal */
export function share(s) {
  const c = rank(s.scale, current(s)), g = rank(s.scale, s.goal);
  return c < 0 || g < 0 ? null : Math.min(1, (c + 1) / (g + 1));
}
/** grades between where you are and your goal: positive means below, 0 means at it, negative means above */
export function gap(s) { const c = rank(s.scale, current(s)), g = rank(s.scale, s.goal); return c < 0 || g < 0 ? null : g - c; }

/** one short, kind next step, or null when there's nothing to say yet */
export function suggestion(s, now = Date.now()) {
  const gp = gap(s);
  if (gp === null) return s.goal ? "Log a grade (a mock, a past paper, teacher feedback) and this will show how far you are from your goal." : "Pick a goal grade to aim for. You can change it any time.";
  const left = s.exam ? Math.ceil((Date.parse(s.exam) - now) / DAY) : null;
  const when = left != null && left > 0 ? ` with ${left} day${left === 1 ? "" : "s"} to the exam` : "";
  if (gp <= 0) return `You are at your goal${when}. Keep it warm with a short mixed review a few times a week.`;
  if (gp === 1) return `One grade to go${when}. Do one timed past paper this week, then go through each mark you lost by topic.`;
  return `${gp} grades to go${when}. Pick the two topics you marked least confident, learn them from the notes, then test them with a short quiz. Move one grade at a time.`;
}

/** the change between the last two logged grades: "up", "down", "same", or null */
export function trend(s) {
  if (s.history.length < 2) return null;
  const d = rank(s.scale, s.history.at(-1).grade) - rank(s.scale, s.history.at(-2).grade);
  return d > 0 ? "up" : d < 0 ? "down" : "same";
}
