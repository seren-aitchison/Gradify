// The one daily phone notification a teacher gets about their classes (used by push-send, and tested in
// tests/class-digest.test.mjs). Pure: it takes the counts from public.class_digest_for and the teacher's local clock.
// Rules: only when something is waiting, weekdays 7am to 7pm local time, never when a nudge already went today, never
// on a rest day, in quiet mode, or if the teacher switched "classes" off. Plain words: no pressure, no counting streaks.
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export function classDigest(d, { day, minute, prefs = {}, alreadySent = false } = {}) {
  if (!d || alreadySent) return null;
  if (prefs.kinds && prefs.kinds.classes === false) return null;
  if (prefs.restDay === day || prefs.quietDay === day || (prefs.fallowUntil && day < prefs.fallowUntil)) return null;
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
  if (weekday === 0 || weekday === 6 || minute < 7 * 60 || minute >= 19 * 60) return null;
  const parts = [];
  if (d.marking > 0) parts.push(`${plural(d.marking, "written answer", "written answers")} to mark`);
  if (d.questions > 0) parts.push(`${plural(d.questions, "question", "questions")} from students`);
  if (d.due > 0) parts.push(`${plural(d.due, "task", "tasks")} due soon that most of the class hasn't done`);
  if (!parts.length) return null;
  return { kind: "classes", title: "Your classes", body: parts.join(", "), url: "app.html#/classes", tag: "classes" };
}
