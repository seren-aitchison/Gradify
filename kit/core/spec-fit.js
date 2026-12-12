// How a lesson sits against the specification a student chose (kit/core/studying.js): which of its sections the lesson
// was matched to, or none (the lesson may go beyond what that exam asks). Reads the specification's section file
// (kit/curriculum/catalogue/<id>.json, written by scripts/curriculum/workbook.mjs); matches are suggestions.
//   await specFit(entry, lessonId) → { spec: entry, sections: [{ ref, title }], known: true } | { known: false }
const cache = new Map();
export const sectionsOf = (cat) => {
  if (!cat) return Promise.resolve(null);
  if (!cache.has(cat)) cache.set(cat, fetch(new URL(`../curriculum/catalogue/${cat}.json`, import.meta.url)).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  return cache.get(cat);
};
export async function specFit(entry, lessonId) {
  const d = await sectionsOf(entry?.cat);
  if (!d) return { known: false };
  return { known: true, spec: entry, sections: d.sections.filter((x) => x.lessons.some((l) => l.id === lessonId)).map(({ ref, title }) => ({ ref, title })) };
}
