// The exam planner's arithmetic (kit/app/examplan-views.js): which topic to practise on which day, from the papers'
// dates and the marks earned so far. Pure: the caller passes the banks, the marks and the day. Tested.
const DAY = 86_400_000;
const at = (d) => Date.parse(`${d}T12:00:00Z`);
export const addDays = (day, n) => new Date(at(day) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((at(b) - at(a)) / DAY);

/** The next paper on or after `today`, or null (no dates held for this subject, or they've passed). */
export function nextPaper(bank, today) {
  const p = bank.papers.filter(([, d]) => d >= today).sort((a, b) => a[1].localeCompare(b[1]))[0];
  return p ? { name: p[0], date: p[1], days: daysBetween(today, p[1]) } : null;
}

/** Marks earned in a topic, of those available, and how many of its questions have been tried. */
export function topicScore(topic, marks = {}) {
  const of = topic.questions.reduce((a, q) => a + q.marks, 0);
  const have = topic.questions.reduce((a, q) => a + Math.min(marks[q.id] || 0, q.marks), 0);
  return { have, of, tried: topic.questions.filter((q) => q.id in marks).length };
}

/**
 * `days` sessions, one a day from `today`: the topic with the most marks still to win, weighted towards the subject
 * whose paper is sooner. A topic just planned drops back, and the same subject two days running counts for less, so
 * the week mixes subjects and topics. banks: [{ id, level, subject, papers, topics }]; marks: { bankId: { qid: n } }.
 */
export function examPlan({ banks, marks = {}, today, days = 7, minutes = 25 }) {
  const items = banks.flatMap((b) => {
    const paper = nextPaper(b, today);
    return b.topics.map((t) => {
      const s = topicScore(t, marks[b.id]);
      return { bankId: b.id, subject: `${b.level} ${b.subject}`, ref: t.ref, title: t.title, ...s, paper, planned: 0,
        need: s.of ? 1 - s.have / s.of : 0, urgency: 1 / Math.sqrt(Math.max(7, paper ? paper.days : 180)) };
    });
  });
  const out = [];
  for (let i = 0; i < days && items.length; i++) {
    const weigh = (x) => (x.need + 0.05) * x.urgency * 0.05 ** x.planned * (x.bankId === out.at(-1)?.bankId ? 0.5 : 1);
    const best = items.reduce((a, b) => (weigh(b) > weigh(a) ? b : a));
    best.planned++;
    out.push({ date: addDays(today, i), minutes, bankId: best.bankId, ref: best.ref, subject: best.subject, title: best.title,
      why: best.tried ? `${best.have} of ${best.of} marks so far` : "Not tried yet" });
  }
  return out;
}
