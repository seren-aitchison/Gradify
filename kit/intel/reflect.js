// Insight and reflection, the three that were still unbuilt (strategy minutes §29, "Insight and reflection"). Pure.
// Each returns an insight in kit/intel/insight.js's shape ({ kind, family, strength, line, ask, try, why }) and joins
// insights(), so the Compass still says one thing a week, asked as a question, with the evidence under "Why?".
//   trajectory      Trajectory Predictor: "If you keep this pace, about 88% by mid-March, 3 weeks before your exam."
//                   A straight line through the learner's own weekly accuracy. Private, a projection, never a promise.
//   effortCurve     Effort Curve: input against output ("weeks of about 4 × 12 minutes: +6 points; about 6 × 8: +3").
//                   No verdict: the learner draws the conclusion.
//   counterfactual  Counterfactual Engine: a day off, and the day after it, against the learner's usual. "Not a
//                   pattern, just a data point." Descriptive, never prescriptive.
const DAY = 864e5, WEEK = 7 * DAY;
const pct = (x) => Math.round(x * 100);
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const acc = (xs) => (xs.length ? xs.filter((a) => a.right).length / xs.length : null);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const roughDate = (t) => { const d = new Date(t), part = d.getDate() <= 10 ? "early" : d.getDate() <= 20 ? "mid" : "late"; return `${part}-${MONTHS[d.getMonth()]}`; };

export const REFLECT = Object.freeze({ weeks: 6, weekMin: 20, fitWeeks: 4, slopeMin: 0.01, cap: 0.95, horizonWeeks: 16,
  effortWeeks: 2, effortSessions: 2, effortGap: 0.02, cfMin: 10, cfGap: 0.05, cfDays: 14 });
const R = REFLECT;

/** Weekly accuracy for the last `weeks` whole weeks (oldest first); weeks with too few answers are null. */
export function weekly(answers = [], { weeks = R.weeks, now = Date.now() } = {}) {
  return Array.from({ length: weeks }, (_, i) => {
    const to = now - (weeks - 1 - i) * WEEK, xs = answers.filter((a) => a.t > to - WEEK && a.t <= to);
    return { to, n: xs.length, acc: xs.length >= R.weekMin ? acc(xs) : null };
  });
}

/** Trajectory Predictor. `examDate` (YYYY-MM-DD) is optional: without it, when the pace reaches 90%. */
export function trajectory(answers = [], { examDate = null, now = Date.now() } = {}) {
  const pts = weekly(answers, { now }).map((w, i) => ({ x: i, y: w.acc, n: w.n })).filter((p) => p.y != null);
  if (pts.length < R.fitWeeks) return null;
  const mx = pts.reduce((a, p) => a + p.x, 0) / pts.length, my = pts.reduce((a, p) => a + p.y, 0) / pts.length;
  const slope = pts.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / pts.reduce((a, p) => a + (p.x - mx) ** 2, 0);
  if (!(slope >= R.slopeMin)) return null;   // only a rising pace is projected; a flat or falling one is not a forecast
  const lastX = R.weeks - 1, nowAcc = my + slope * (lastX - mx);
  const exam = examDate ? Date.parse(`${examDate}T12:00`) : null;
  const n = pts.reduce((a, p) => a + p.n, 0);
  const why = `A straight line through your weekly accuracy for the last ${pts.length} weeks (${n} answers), rising about ${pct(slope)} points a week. Real progress curves flatten, so treat it as a rough guide.`;
  if (exam && exam > now) {
    const wk = (exam - now) / WEEK; if (wk > R.horizonWeeks) return null;
    const at = Math.min(R.cap, nowAcc + slope * wk); if (at <= nowAcc + 0.02) return null;
    return { kind: "trajectory", family: "reflect", strength: 0.12,
      line: `If you keep this pace, about ${pct(at)}% of your answers would be right by your exam on ${new Date(exam).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}.`,
      ask: "Does that feel about right?", try: "Keep the same rhythm next week and see if the line holds.", href: "#/plan", why };
  }
  const target = 0.9; if (nowAcc >= target) return null;
  const wk = (target - nowAcc) / slope; if (wk > R.horizonWeeks) return null;
  const when = now + wk * WEEK;
  return { kind: "trajectory", family: "reflect", strength: 0.1,
    line: `If you keep this pace, about 90% of your answers would be right by ${roughDate(when)}.`,
    ask: "Does that feel about right?", try: "Keep the same rhythm next week and see if the line holds.", why };
}

/**
 * Effort Curve. sessions: kit/intel/state.js sessionsOf() ({ start, minutes, n, answers }).
 * Each whole week's shape (how many sessions, how long) against how much its accuracy rose on the week before.
 */
export function effortCurve(sessions = [], answers = [], { now = Date.now() } = {}) {
  const w = weekly(answers, { weeks: R.weeks + 1, now });
  const rows = [];
  for (let i = 1; i < w.length; i++) {
    if (w[i].acc == null || w[i - 1].acc == null) continue;
    const ss = sessions.filter((s) => s.start > w[i].to - WEEK && s.start <= w[i].to && s.n >= 3);
    if (ss.length < R.effortSessions) continue;
    rows.push({ k: ss.length, m: median(ss.map((s) => s.minutes)), gain: w[i].acc - w[i - 1].acc });
  }
  if (rows.length < R.effortWeeks * 2) return null;
  const cut = median(rows.map((r) => r.m)), longer = rows.filter((r) => r.m > cut), shorter = rows.filter((r) => r.m <= cut);
  if (longer.length < R.effortWeeks || shorter.length < R.effortWeeks) return null;
  const sum = (rs) => ({ k: Math.round(median(rs.map((r) => r.k))), m: Math.round(median(rs.map((r) => r.m))), g: rs.reduce((a, r) => a + r.gain, 0) / rs.length });
  const L = sum(longer), S = sum(shorter);
  if (Math.abs(L.g - S.g) < R.effortGap || L.m === S.m) return null;
  const pts = (g) => `${g >= 0 ? "+" : "−"}${Math.abs(pct(g))} ${Math.abs(pct(g)) === 1 ? "point" : "points"}`;
  return { kind: "effort", family: "reflect", strength: Math.abs(L.g - S.g),
    line: `Weeks of about ${L.k} × ${L.m} minutes: accuracy ${pts(L.g)}. Weeks of about ${S.k} × ${S.m} minutes: ${pts(S.g)}.`,
    ask: "What do you make of that?", try: "Pick the shape that suits you next week, and see.",
    why: `${rows.length} weeks with enough answers, split at your own middle session length. Each week's change is against the week before it.` };
}

/** Counterfactual. A day without study between two days with it, in the last two weeks, and the day after it. */
export function counterfactual(answers = [], { now = Date.now() } = {}) {
  const recent = answers.filter((a) => now - a.t <= 28 * DAY && a.t <= now); if (recent.length < 60) return null;
  const by = new Map(); for (const a of recent) { const k = key(a.t); if (!by.has(k)) by.set(k, []); by.get(k).push(a); }
  const usual = median([...by.values()].filter((xs) => xs.length >= R.cfMin).map(acc)); if (usual == null) return null;
  for (let d = 1; d <= R.cfDays; d++) {
    const after = key(now - d * DAY), off = key(now - (d + 1) * DAY), before = key(now - (d + 2) * DAY);
    if (by.has(off) || !by.has(before) || !by.has(after)) continue;
    const xs = by.get(after); if (xs.length < R.cfMin) continue;
    const gap = acc(xs) - usual; if (Math.abs(gap) < R.cfGap) return null;
    const dayName = (k) => WEEKDAYS[new Date(`${k}T12:00`).getDay()];
    return { kind: "counterfactual", family: "reflect", strength: 0.04,
      line: `No study on ${dayName(off)}; ${dayName(after)}'s accuracy was ${Math.abs(pct(gap))} points ${gap < 0 ? "lower" : "higher"} than your usual.`,
      ask: "Not a pattern, just a data point. Anything to it?", try: "Nothing to change. If it keeps happening, it might be worth a look.",
      why: `${xs.length} answers on ${dayName(after)}, against the middle of your days over the last 4 weeks (${pct(usual)}%).` };
  }
  return null;
}
