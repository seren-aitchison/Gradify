// Exam boards and specification tags for teachers (phase 16, docs/teachers/EXAM-BOARDS.md).
// Licensing rule: this file holds only facts (board names, qualification names, a specification's code and the
// numbering of its points). It never holds a board's own wording or any past-paper material. The point titles a
// teacher sees come from kit/specs/, which are Gradify's own summaries and are labelled that way.
import { tagStats } from "./classes.js";

/** the boards a UK teacher is likely to use; `aka` are the spellings people type */
export const BOARDS = [
  { id: "AQA", name: "AQA", aka: ["aqa"] },
  { id: "Edexcel", name: "Pearson Edexcel", aka: ["edexcel", "pearson", "pearson edexcel"] },
  { id: "OCR", name: "OCR", aka: ["ocr"] },
  { id: "Eduqas", name: "WJEC Eduqas", aka: ["eduqas", "wjec eduqas"] },
  { id: "WJEC", name: "WJEC (Wales)", aka: ["wjec"] },
  { id: "CCEA", name: "CCEA (Northern Ireland)", aka: ["ccea"] },
  { id: "SQA", name: "SQA (Scotland)", aka: ["sqa"] },
  { id: "Cambridge", name: "Cambridge International", aka: ["cie", "caie", "cambridge", "cambridge international"] },
];

/** a typed board → the standard spelling, or the cleaned text if it isn't one we know ("" for nothing) */
export function boardName(text) {
  const t = String(text || "").trim().replace(/\s+/g, " ");
  if (!t) return "";
  const hit = BOARDS.find((b) => b.id.toLowerCase() === t.toLowerCase() || b.aka.includes(t.toLowerCase()));
  return hit ? hit.id : t.slice(0, 30);
}

/** the tag a task carries for one point of a specification: "8461 4.1.1.1" */
export const specTag = (spec, pointId) => `${spec.code || spec.id} ${pointId}`;
const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();

/** the specifications Gradify has a point list for, grouped for a picker: [{ board, specs: [{ id, label, code }] }] */
export function specChoices(specs) {
  const by = new Map();
  for (const s of specs) { const e = by.get(s.board) || { board: s.board, specs: [] }; e.specs.push({ id: s.id, code: s.code || s.id, label: `${s.title}${s.code ? ` (${s.code})` : ""}` }); by.set(s.board, e); }
  return [...by.values()].sort((a, b) => a.board.localeCompare(b.board));
}

/**
 * How a class's tagged tasks cover one specification, by topic.
 * Returns [{ id, title, points, tagged, avg, untagged: [{ id, title }] }]. A tag counts when it is "<code> <point id>"
 * (any spacing or case) or the id of a whole topic or group, which covers every point under it.
 * Topics nobody has tagged are still listed, so a teacher sees the gaps.
 */
export function specCoverage(d, spec) {
  const stats = new Map(tagStats(d).map((x) => [norm(x.tag), x]));
  const hit = (id) => stats.get(norm(`${spec.code || spec.id} ${id}`)) || null;
  return spec.topics.map((t) => {
    const pts = t.groups.flatMap((g) => g.points.map((p) => ({ id: p.id, title: p.title, g: g.id })));
    const topicHit = hit(t.id);
    const seen = pts.map((p) => ({ p, s: hit(p.id) || hit(p.g) || topicHit }));
    const got = seen.filter((x) => x.s), graded = got.filter((x) => x.s.avg != null);
    return { id: t.id, title: t.title, points: pts.length, tagged: got.length,
      avg: graded.length ? Math.round(graded.reduce((a, x) => a + x.s.avg, 0) / graded.length) : null,
      untagged: seen.filter((x) => !x.s).map((x) => ({ id: x.p.id, title: x.p.title })) };
  });
}

/** the specifications a class has tagged anything for (so the panel shows only what is in use) */
export function specsInUse(d, specs) {
  const tags = new Set(tagStats(d).map((x) => norm(x.tag)));
  return specs.filter((s) => [...tags].some((t) => t.startsWith(`${norm(s.code || s.id)} `)));
}
