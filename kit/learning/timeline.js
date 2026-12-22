// Day timeline: plan blocks laid out by the hour, with a "now" line. Blocks with no time go in an "any time" bucket. Pure; tested in Node.
const clean = (b) => ({ ...b, s: Number.isFinite(b.start_min) ? b.start_min : null, e: Number.isFinite(b.end_min) ? b.end_min : null });
export function layout(blocks = [], { from = 7 * 60, to = 22 * 60 } = {}) {
  const all = blocks.map(clean), timed = all.filter((b) => b.s != null && b.e != null && b.e > b.s).sort((a, b) => a.s - b.s);
  const anytime = all.filter((b) => !timed.includes(b));
  let lo = from, hi = to;
  for (const b of timed) { lo = Math.min(lo, Math.floor(b.s / 60) * 60); hi = Math.max(hi, Math.ceil(b.e / 60) * 60); }
  return { lo, hi, timed: timed.map((b) => ({ ...b, top: (b.s - lo) / (hi - lo), height: (b.e - b.s) / (hi - lo) })), anytime };
}
export const nowShare = (L, d = new Date()) => { const m = d.getHours() * 60 + d.getMinutes(); return m < L.lo || m > L.hi ? null : (m - L.lo) / (L.hi - L.lo); };
export const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
