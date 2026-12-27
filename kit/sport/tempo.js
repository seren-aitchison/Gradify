// Tempo, time under tension and range of motion for a set. A tempo is four numbers, in seconds: down, pause at the bottom,
// up, pause at the top ("3-1-1-0"). The timer calls each phase so you can count without looking at the screen; time under
// tension is the seconds the muscle is working across the set; range of motion is rated by you (partial, most, full): this
// uses no camera and no sensor, so it is your own record, not a measurement. Pure; tests/tempo.test.mjs.
export const PRESETS = [
  { id: "controlled", name: "Controlled", tempo: "3-1-1-0", note: "A steady 3 seconds down, a beat at the bottom, up smoothly." },
  { id: "slow", name: "Slow and strict", tempo: "4-0-2-0", note: "For learning a movement or lighter weights." },
  { id: "pause", name: "Pause reps", tempo: "2-2-1-0", note: "Two seconds at the bottom takes the bounce out." },
  { id: "steady", name: "Steady", tempo: "2-0-2-0", note: "A smooth, even rhythm." },
];
export const PHASES = ["Lower", "Pause", "Lift", "Squeeze"];
export const ROM = [["partial", "Partial"], ["most", "Most of it"], ["full", "Full range"]];

/** "3-1-1-0" → [3, 1, 1, 0], or null if it isn't four whole numbers from 0 to 10 with at least one second of movement */
export function parseTempo(s) {
  const p = String(s ?? "").trim().split(/[-–\s,]+/).map((x) => (/^\d{1,2}$/.test(x) ? Number(x) : NaN));
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 10) || p[0] + p[2] < 1) return null;
  return p;
}
export const repSeconds = (t) => t.reduce((a, b) => a + b, 0);
/** seconds under tension for a set: every second of every rep, the pauses included (the muscle is still working) */
export const tutSeconds = (tempo, reps) => { const t = Array.isArray(tempo) ? tempo : parseTempo(tempo); return t ? repSeconds(t) * Math.max(0, Math.floor(reps)) : 0; };

/** Where you are `sec` seconds into the set: { done, rep (1-based), phase, left (seconds left in the phase) } */
export function phaseAt(tempo, reps, sec) {
  const t = Array.isArray(tempo) ? tempo : parseTempo(tempo); if (!t) return null;
  const per = repSeconds(t), total = per * reps;
  if (sec >= total) return { done: true, rep: reps, phase: null, left: 0 };
  const rep = Math.floor(sec / per) + 1; let into = sec - (rep - 1) * per;
  for (let i = 0; i < 4; i++) { if (t[i] === 0) continue; if (into < t[i]) return { done: false, rep, phase: PHASES[i], left: Math.ceil(t[i] - into) }; into -= t[i]; }
  return { done: true, rep: reps, phase: null, left: 0 };
}

/** a set, as it is kept: { at, tempo, reps, tut, rom } */
export const setRecord = ({ tempo, reps, rom = null, at = Date.now() }) => ({ at, tempo: String(tempo), reps, tut: tutSeconds(tempo, reps), rom: ROM.some(([k]) => k === rom) ? rom : null });
/** this week's average time under tension per set, and how often the range was full */
export function summary(sets = [], { now = Date.now(), days = 7 } = {}) {
  const rows = sets.filter((s) => now - s.at <= days * 864e5);
  if (!rows.length) return { sets: 0, avgTut: 0, fullShare: null };
  const rated = rows.filter((s) => s.rom);
  return { sets: rows.length, avgTut: Math.round(rows.reduce((a, s) => a + s.tut, 0) / rows.length), fullShare: rated.length ? Math.round((rated.filter((s) => s.rom === "full").length / rated.length) * 100) : null };
}
