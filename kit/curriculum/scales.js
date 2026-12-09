// Grading scales for the qualifications in kit/curriculum/world.js (docs/STRATEGY-BUILD-PLAN.md Phase 7 "Global";
// strategy minutes §14 and §31). A scale says how a result is written and what the best and worst values are, so the
// Qualifications card can accept "5" for an AP exam or "1480" for the SAT and refuse "9" or "2000". It says nothing
// about what a grade is worth: no conversion between countries is made here, because none is official (use the receiving
// institution's own table). Only the published top-level scale is listed for each; school-by-school and year-by-year
// variations (boundaries, pass marks, how institutions weight a grade) are deliberately left out.
// Each entry names the registry id it belongs to (`qual`), so the explorer can show it next to the qualification.

/** @type {Record<string, { qual: string, label: string, kind: "grades"|"range", values?: string[], min?: number, max?: number, step?: number, best: "high"|"low", note: string }>} */
export const SCALES = {
  gcse: { qual: "gb-eng-gcse", label: "GCSE (England)", kind: "grades", values: ["9", "8", "7", "6", "5", "4", "3", "2", "1", "U"], best: "high", note: "Grades 9 to 1, with 9 the highest, and U for ungraded." },
  "a-level": { qual: "gb-eng-alevel", label: "A level (England)", kind: "grades", values: ["A*", "A", "B", "C", "D", "E", "U"], best: "high", note: "A* to E, with U for ungraded." },
  ap: { qual: "us-ap", label: "Advanced Placement (AP) exam", kind: "range", min: 1, max: 5, step: 1, best: "high", note: "Whole numbers from 1 to 5, with 5 the highest. Colleges decide for themselves what score earns credit or placement." },
  "ib-subject": { qual: "int-ibdp", label: "IB Diploma subject", kind: "range", min: 1, max: 7, step: 1, best: "high", note: "Each subject is graded from 1 to 7, with 7 the highest." },
  "ib-diploma": { qual: "int-ibdp", label: "IB Diploma total", kind: "range", min: 0, max: 45, step: 1, best: "high", note: "Out of 45: six subjects at up to 7 points each, plus up to 3 points from the core (Theory of Knowledge and the Extended Essay)." },
  sat: { qual: "us-sat", label: "SAT total", kind: "range", min: 400, max: 1600, step: 10, best: "high", note: "Total scores run from 400 to 1600, made of two section scores of 200 to 800 each." },
  act: { qual: "us-act", label: "ACT composite", kind: "range", min: 1, max: 36, step: 1, best: "high", note: "Composite and subject scores run from 1 to 36." },
  "fr-bac": { qual: "fr-bac", label: "Baccalauréat (France)", kind: "range", min: 0, max: 20, step: 0.01, best: "high", note: "Marks are out of 20, and 10 is the pass mark." },
  "de-abitur": { qual: "de-abitur", label: "Abitur (Germany)", kind: "range", min: 1, max: 4, step: 0.1, best: "low", note: "The overall grade runs from 1.0, the best, to 4.0, the lowest passing grade." },
  "ie-lc": { qual: "ie-lc", label: "Leaving Certificate (Ireland)", kind: "grades", values: ["H1", "H2", "H3", "H4", "H5", "H6", "H7", "H8", "O1", "O2", "O3", "O4", "O5", "O6", "O7", "O8"], best: "high", note: "Higher level grades H1 to H8 and ordinary level grades O1 to O8, with 1 the highest in each." },
};

/** The scales that belong to a registry qualification id. */
export const scalesFor = (qualId) => Object.entries(SCALES).filter(([, s]) => s.qual === qualId).map(([id, s]) => ({ id, ...s }));

/**
 * Is this a valid result on that scale? Pure.
 * @returns {{ ok: boolean, value: string|null }} the cleaned value (for a range, the number as written, such as "1480")
 */
export function parseResult(scaleId, input) {
  const s = SCALES[scaleId], t = String(input ?? "").trim();
  if (!s || !t) return { ok: false, value: null };
  if (s.kind === "grades") { const v = s.values.find((g) => g.toLowerCase() === t.toLowerCase()); return v ? { ok: true, value: v } : { ok: false, value: null }; }
  if (!/^\d+([.,]\d+)?$/.test(t)) return { ok: false, value: null };
  const n = Number(t.replace(",", "."));
  const off = s.step >= 1 ? n % s.step : Math.abs(Math.round(n / s.step) * s.step - n) > 1e-9 ? 1 : 0;
  return n >= s.min && n <= s.max && !off ? { ok: true, value: String(n) } : { ok: false, value: null };
}

/** One line for a scale, for the explorer and the form hint. */
export const scaleLine = (scaleId) => (SCALES[scaleId] ? `${SCALES[scaleId].label}: ${SCALES[scaleId].note}` : "");

/** Problems with the table (tests): scales for qualifications the registry doesn't list. Pure. */
export function check(ids) {
  return Object.entries(SCALES).flatMap(([id, s]) => [
    ...(ids && !ids.includes(s.qual) ? [`${id}: no qualification ${s.qual} in the registry`] : []),
    ...(s.kind === "grades" ? (s.values?.length ? [] : [`${id}: no grades`]) : s.min < s.max ? [] : [`${id}: bad range`]),
  ]);
}
