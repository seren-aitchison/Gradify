// Sounds for the live quiz, made on the device with Web Audio (no files to load). Short and soft: a game in a classroom
// shouldn't be shouty. Each cue is a few notes; `CUES` is plain data so it can be tested without a speaker.
// On by default (a game is something you opted into), with a mute switch on every game screen. The choice is kept on
// this device. Browsers only allow sound after a tap, so a cue before the first tap is silently skipped.
export const MUTE_KEY = "gradify.live.muted";
const N = { C4: 261.63, E4: 329.63, G4: 392, A4: 440, C5: 523.25, E5: 659.25, G5: 783.99, C6: 1046.5, F4: 349.23, D4: 293.66 };

/** notes (Hz), the wave and the gap between notes in seconds */
export const CUES = {
  tap: { notes: [N.A4], wave: "sine", gap: 0.08, len: 0.12 },
  join: { notes: [N.E5, N.A4 * 1.5], wave: "sine", gap: 0.09, len: 0.2 },
  start: { notes: [N.C5, N.E5, N.G5], wave: "triangle", gap: 0.1, len: 0.3 },
  correct: { notes: [N.G5, N.C6], wave: "triangle", gap: 0.1, len: 0.35 },
  streak: { notes: [N.C5, N.E5, N.G5, N.C6], wave: "triangle", gap: 0.08, len: 0.35 },
  wrong: { notes: [N.F4, N.D4], wave: "sine", gap: 0.14, len: 0.35 },
  reveal: { notes: [N.G4, N.C5], wave: "sine", gap: 0.1, len: 0.25 },
  done: { notes: [N.C5, N.E5, N.G5, N.E5, N.C6], wave: "triangle", gap: 0.12, len: 0.4 },
};

export const isMuted = () => { try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; } };
export function setMuted(on) { try { localStorage.setItem(MUTE_KEY, on ? "1" : "0"); } catch { /* not kept */ } }

let ctx = null;
/** play a cue by name; does nothing when muted, unknown, or there is no audio */
export function cue(name) {
  const c = CUES[name]; if (!c || isMuted()) return false;
  try {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return false;
    ctx ||= new AC();
    if (ctx.state === "suspended") ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    c.notes.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + i * c.gap;
      o.type = c.wave; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + c.len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + c.len + 0.05);
    });
    return true;
  } catch { return false; }
}

/** which cue a change of screen deserves, or "" for none. `prev`/`next` are phase keys like "question:2". */
export function cueFor(prev, next, { right = null, streak = 0 } = {}) {
  if (!next || prev === next) return "";
  const phase = next.split(":")[0];
  if (phase === "lobby") return prev.startsWith("joining") ? "join" : "";
  if (phase === "question") return "start";
  if (phase === "reveal") return right === true ? (streak >= 3 ? "streak" : "correct") : right === false ? "wrong" : "reveal";
  if (phase === "done") return "done";
  return "";
}
