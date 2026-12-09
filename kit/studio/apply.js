// Putting the Studio on screen (browser only; the choices themselves are in kit/studio/studio.js).
//   persistLocal(studio)   keeps the resolved palette on this device so kit/core/theme-boot.js can set it before first paint
//   cardAttrs(studio, id)  the style and data attributes that give a card its colour, pattern and texture
//   playCue(id)            the Studio's notification sound, synthesised (nothing to download); silence plays nothing
// The Studio at its defaults removes its key, so Gradify looks exactly as it always did.
import { resolve, isCustom, normalise } from "./studio.js";
import { esc } from "../core/text.js";

export const KEY = "gradify.studio";
export function persistLocal(raw) {
  try {
    if (!isCustom(raw)) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify({ vars: resolve(raw).vars }));
  } catch { /* storage blocked: this page only */ }
  try { globalThis.gradifyStudioApply?.(); } catch { /* boot script not on this page */ }
}

/** style + data attributes for a card element, from learner.studio. Returns "" parts when nothing is customised. */
export function cardAttrs(raw, id, dflt) {
  const c = normalise(raw).cards[id] || {}, s = normalise(raw);
  const colour = c.colour || dflt, pattern = c.pattern || s.pattern, texture = c.texture || s.texture;
  return `style="--card:${esc(colour)}" data-pattern="${esc(pattern)}" data-texture="${esc(texture)}"`;
}

let ctx = null;
/** A short synthesised sound. `id` is one of SOUNDS. Never throws: no audio, no sound. */
export function playCue(id = "chime") {
  if (id === "silence") return;
  try {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return;
    ctx ||= new AC(); const t = ctx.currentTime;
    const tone = (f, at, len, type = "sine", vol = 0.12) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len); o.connect(g).connect(ctx.destination); o.start(t + at); o.stop(t + at + len + 0.05); };
    if (id === "chime") { tone(784, 0, 0.9); tone(1175, 0.12, 1.1, "sine", 0.08); }
    else if (id === "bird") { for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(2200, t + i * 0.16); o.frequency.exponentialRampToValueAtTime(3400, t + i * 0.16 + 0.1); g.gain.setValueAtTime(0.0001, t + i * 0.16); g.gain.exponentialRampToValueAtTime(0.07, t + i * 0.16 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.16 + 0.12); o.connect(g).connect(ctx.destination); o.start(t + i * 0.16); o.stop(t + i * 0.16 + 0.15); } }
    else if (id === "click") tone(1800, 0, 0.04, "square", 0.05);
  } catch { /* no audio: no sound */ }
}
