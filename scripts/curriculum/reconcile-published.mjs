// A published lesson's link in the mapping store is derived from the lesson's own requirement lines (scripts/content/mapstore.mjs
// linkPublished). If a lesson is renumbered or its requirements change, an old entry can stay behind beside the right one. This
// finds those entries: a `published` link to a lesson that does not declare the statement. It removes one only when the statement
// still has a lesson that does declare it, so no statement loses its last link; anything else is reported for a person.
//   node scripts/curriculum/reconcile-published.mjs <framework>…           report only
//   node scripts/curriculum/reconcile-published.mjs <framework>… --apply   remove the safe ones, then regenerate the views (spec-view.mjs)
// A lesson that names a numbered part of a lettered statement (3.3.2.a.1 for 3.3.2.a) counts as declaring it.
import { loadStore, saveStore } from "../content/mapstore.mjs";

const root = new URL("../../", import.meta.url);
const declares = (reqs, fw, ref) => (reqs || []).some((r) => r === `${fw}:${ref}` || r.startsWith(`${fw}:${ref}.`));

export async function reconcile(fw, course, { apply = false } = {}) {
  const pub = (await import(new URL(`kit/courses/${course}/published.js`, root))).PUBLISHED.lessons || {};
  const m = loadStore(fw), removed = [], stuck = [];
  for (const [ref, l] of Object.entries(m.links || {})) {
    if (!["ai-confirmed", "verified"].includes(l.status)) continue;
    const bad = (l.lessons || []).filter((x) => x.published && !declares(pub[x.id]?.reqs, fw, ref));
    if (!bad.length) continue;
    const keep = (l.lessons || []).filter((x) => !bad.includes(x));
    if (!keep.length || l.status === "verified") { stuck.push({ ref, lessons: bad.map((x) => x.id) }); continue; }
    removed.push(...bad.map((x) => ({ ref, lesson: x.id })));
    if (apply) l.lessons = keep;
  }
  if (apply && removed.length) saveStore(fw, m);
  return { fw, removed, stuck };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2), apply = a.includes("--apply"), fws = a.filter((x) => !x.startsWith("--"));
  const COURSE = { "aqa-gcse-biology": "biology", "aqa-a-level-biology": "biology", "aqa-gcse-chemistry": "chemistry", "aqa-a-level-chemistry": "chemistry" };
  if (!fws.length) { console.log("usage: node scripts/curriculum/reconcile-published.mjs <framework>… [--apply]"); process.exit(1); }
  for (const fw of fws) {
    const r = await reconcile(fw, COURSE[fw], { apply }), ids = [...new Set(r.removed.map((x) => x.lesson))];
    console.log(`${fw}: ${r.removed.length} stale entries (${ids.length} lessons: ${ids.join(" ")}), ${r.stuck.length} left for a person${apply ? "; removed" : ""}`);
  }
}
