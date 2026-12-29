// Turning a mock's marks into a grade, with the exam board's own boundaries. Gradify doesn't carry boundaries: they
// change every series and differ by paper, so the learner pastes the ones from their board's page for the paper they
// are practising (the same idea as tools/grade-boundaries). Pure, so it is tested without a screen.

/** "9: 168, 8: 150 …" or one per line ("A* 240", "A=210") → [{ grade, min }] highest first. Grades may be numbers or letters. */
export function parseBoundaries(text) {
  const out = [], seen = new Set();
  for (const part of String(text || "").split(/[\n,;]+/)) {
    const m = part.trim().match(/^([A-Za-z][A-Za-z*]?|\d{1,2}|[A-Za-z]\*)\s*[:=\-–]?\s*(\d+(?:\.\d+)?)\s*%?$/);
    if (!m) continue;
    const grade = m[1].toUpperCase(), min = Number(m[2]);
    if (seen.has(grade)) continue; seen.add(grade); out.push({ grade, min });
  }
  return out.sort((a, b) => b.min - a.min);
}

/** the grade a mark earns, and what the next grade up needs. `total` is the paper's marks, `of` the mock's. */
export function gradeFor(bounds, got, { total = 0, of = 0 } = {}) {
  if (!bounds.length) return null;
  const k = total && of ? of / total : 1;                       // a mock with fewer marks than the real paper: scale the boundaries down
  const scaled = bounds.map((b) => ({ grade: b.grade, min: Math.round(b.min * k) }));
  const at = scaled.find((b) => got >= b.min), up = at ? scaled[scaled.indexOf(at) - 1] : scaled[scaled.length - 1];
  return { grade: at ? at.grade : "U", min: at?.min ?? 0, next: up ? { grade: up.grade, marks: Math.max(0, up.min - got) } : null, scaled: k !== 1 };
}

/** minutes for a mock: about a mark a minute (the usual rule of thumb), at least 5 */
export const minutesFor = (marks) => Math.max(5, Math.round(Number(marks) || 0));
export const clock = (secs) => { const s = Math.max(0, Math.round(secs)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
