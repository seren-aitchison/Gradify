export interface Unit { id: string; title: string; p: [number, number, number]; lessons: [string, string][] }
export interface Course { slug: string; name: string; site: string; page: string; field: number; p: [number, number, number]; units: Unit[] }
export interface Universe { fields: { name: string; colour: string }[]; courses: Course[] }
export interface Hit { course: Course; unit: Unit; lesson: [string, string] }

export const lessonUrl = (course: Course, id: string) => `${course.page}#/lesson/${id}`;
export const lessonCount = (c: Course) => c.units.reduce((a, u) => a + u.lessons.length, 0);

/** Lessons whose title holds every word typed; a title that starts with the query comes first. */
export function search(u: Universe, query: string, limit = 20): Hit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const words = q.split(/\s+/);
  const first: Hit[] = [], rest: Hit[] = [];
  for (const course of u.courses) for (const unit of course.units) for (const lesson of unit.lessons) {
    const t = lesson[1].toLowerCase();
    if (!words.every((w) => t.includes(w))) continue;
    (t.startsWith(q) ? first : rest).push({ course, unit, lesson });
  }
  return [...first, ...rest].slice(0, limit);
}
