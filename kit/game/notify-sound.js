// The notification sound the learner picked in the Studio (kit/game/studio.js SOUNDS), played on the device with
// Web Audio when an in-app notification pops up (kit/ui/inbox.js). A system notification can't carry a custom sound on
// the web, so "None" makes those silent and any other choice leaves them to the device's own sound (kit/core/push.js).
// The choice is kept on this device, with the rest of the Studio's look.
import { STUDIO_KEY, soundOf } from "./studio.js";

/** this device's choice ("none" until picked) */
export function notifySound() { try { return JSON.parse(localStorage.getItem(STUDIO_KEY) || "{}")?.sound || "none"; } catch { return "none"; } }

let ctx = null;
/** play a sound by id (the Studio's preview, and the inbox's pop-ups) */
export function playSound(id = notifySound()) {
  const s = soundOf(id); if (!s.notes.length) return;
  try {
    ctx ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    s.notes.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + i * 0.11;
      o.type = s.wave || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.45);
    });
  } catch { /* no audio here */ }
}
