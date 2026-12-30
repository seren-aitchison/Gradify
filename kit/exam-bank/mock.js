// Gradify's practice papers (#/papers): a paper is drawn from a subject's bank, a question from each topic in turn until
// it is worth about TARGET marks, so every topic is on it. The same letter always gives the same paper. Pure; tested.
export const LETTERS = ["a", "b", "c"];
export const TARGET = 40;

/** [{ q, topic, ref }] in topic order. */
export function buildPaper(topics, letter, target = TARGET) {
  const k = Math.max(0, LETTERS.indexOf(letter)), picked = topics.map(() => []);
  let marks = 0;
  for (let round = 0; marks < target && round < 8; round++) {
    for (let n = 0; n < topics.length && marks < target; n++) {
      const i = (n + k * 2) % topics.length;
      // every other topic leads with a diagram or table question (a different half on each paper)
      const figs = topics[i].questions.filter((x) => x.figure), plain = topics[i].questions.filter((x) => !x.figure), lead = (i + k) % 2 === 0;
      const qs = lead ? [...figs, ...plain] : [...plain, ...figs], q = qs[((lead ? 0 : k * 2) + round) % qs.length];
      if (!picked[i].includes(q)) { picked[i].push(q); marks += q.marks; }
    }
  }
  return picked.flatMap((qs, i) => qs.map((q) => ({ q, topic: topics[i].title, ref: topics[i].ref })));
}

/** About a mark a minute, with reading time, to the nearest five. */
export const paperMinutes = (marks) => Math.round((marks * 1.15) / 5) * 5;
export const paperMarks = (paper) => paper.reduce((a, x) => a + x.q.marks, 0);
