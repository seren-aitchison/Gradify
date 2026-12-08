// What Gradify Pro would do with a study pack the learner has just made, worked out from that pack (pure, so it's
// tested): the Smart Plan pacing to their exam date, the readiness forecast and a timed quiz from the same cards.
// Only features that are live on Pro are named here (Smart Plan autopilot, readiness forecasts, Timed quiz mode).

const DAY = 864e5;
const dayOf = (d) => { const x = new Date(d); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()); };
const fmt = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Days from `today` to an exam date ("YYYY-MM-DD"), or null when there's no date or it has passed. */
export function daysToExam(examDate, today = new Date()) {
  if (!examDate || !/^\d{4}-\d{2}-\d{2}$/.test(examDate)) return null;
  const [y, m, d] = examDate.split("-").map(Number), days = Math.round((Date.UTC(y, m - 1, d) - dayOf(today)) / DAY);
  return days > 0 ? days : null;
}

/**
 * The preview for a pack of `cards` cards called `title`: { title, points: [{ k, text }] }.
 * Pacing: every card is first seen with a few days to spare before the exam (a day's buffer per week left, at least
 * one, up to five), so first reviews are spread over the rest; at most 20 new cards a day, as the scheduler does.
 */
export function packPreview({ cards, title = "this pack", examDate = null, today = new Date() } = {}) {
  const n = Math.max(0, Math.floor(Number(cards) || 0)), name = String(title || "this pack").slice(0, 60);
  const days = daysToExam(examDate, today), points = [];
  if (days) {
    const buffer = Math.min(5, Math.max(1, Math.round(days / 7))), spread = Math.max(1, days - buffer);
    const perDay = Math.min(20, Math.ceil(n / spread)), needed = Math.ceil(n / perDay);
    points.push({ k: "plan", text: needed <= spread
      ? `Smart Plan spreads these ${plural(n, "card")} over ${plural(needed, "day")}, about ${plural(perDay, "new card")} a day, so you've seen them all before your exam on ${fmt(examDate)}, then brings each back just before you'd forget it.`
      // too many cards for the days left: say so, rather than promise a schedule that ends after the exam
      : `With ${plural(days, "day")} to your exam on ${fmt(examDate)}, Smart Plan starts with the ${perDay * spread} cards that matter most, ${perDay} a day, and brings each back just before you'd forget it.` });
  } else {
    points.push({ k: "plan", text: `Add your exam date and Smart Plan paces these ${plural(n, "card")} to it, a few a day, then brings each back just before you'd forget it.` });
  }
  points.push({ k: "ready", text: `A readiness forecast for “${name}” that updates after every review, so you know when it's exam-ready.` });
  points.push({ k: "timed", text: `A timed quiz from the same ${plural(n, "card")}, against the clock like the real exam.` });
  return { title: `What Gradify Pro does with these ${plural(n, "card")}`, points };
}
