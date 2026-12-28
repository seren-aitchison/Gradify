// A timed paper made from a unit's exam-style questions (Gradify Ultra; kit/course/course.js viewPaper). Gradify writes
// the questions and their marking points; it is not an exam board's paper, and the timing is Gradify's own.
export const PAPER_MARKS = 20;
export const MINUTES_PER_MARK = 1.2;

/** A paper of up to `marks` marks from exam-style question items ({ Q: { type, marks, points } }), in a random order. */
export function buildPaper(items, { marks = PAPER_MARKS, rand = Math.random } = {}) {
  const pool = items.filter((it) => it.Q?.type === "exam" && it.Q.points?.length && it.Q.points.length <= 12);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const chosen = []; let total = 0;
  for (const it of pool) if (total + it.Q.marks <= marks) { chosen.push(it); total += it.Q.marks; }
  return { items: chosen, marks: total, minutes: Math.ceil(total * MINUTES_PER_MARK) };
}

/** 65 → "1:05" */
export const clock = (seconds) => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;
