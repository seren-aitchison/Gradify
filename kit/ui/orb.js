// A "thinking orb": a small sphere of dots that moves while Gradify AI is working. The drawing is thinking-orbs
// (MIT, kit/ui/orbs-engine.js); this is the plain-JavaScript canvas around it, in place of its React component.
import { r as resolvePreset, M as FRAMES, p as paintFrame } from "./orbs-engine.js";

/** Puts an orb in `host`. It stops by itself once removed from the page; with reduced motion it is a still. */
export function orb(host, { state = "breathing", size = 64 } = {}) {
  const doc = host?.ownerDocument, win = doc?.defaultView;
  const canvas = doc?.createElement("canvas"), ctx = canvas?.getContext?.("2d");
  if (!ctx) return null;
  const dpr = Math.min(2, win.devicePixelRatio || 1);
  canvas.width = canvas.height = Math.round(size * dpr);
  canvas.className = "g-orb"; canvas.style.width = canvas.style.height = `${size}px`; canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const { mode, speed, opts } = resolvePreset(state, size);
  const draw = (t) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size);
    paintFrame(ctx, FRAMES[mode](size, t, opts), doc.documentElement.dataset.theme === "dark");
  };
  if (win.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { draw(0.6); return canvas; }
  const loop = (ms) => { if (!canvas.isConnected) return; draw((ms / 1000) * speed); win.requestAnimationFrame(loop); };
  draw(0); win.requestAnimationFrame(loop);
  return canvas;
}
