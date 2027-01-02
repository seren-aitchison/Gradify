// Design System pages (kit/styles/system.css): .ds-reveal content is simply there, with no fade on scroll, and a
// .ds-zoom product shot opens from 90% to full size as it scrolls up the screen (still for reduced motion: the system
// setting or the learner's own, html[data-motion="reduce"]).
//   import { mountReveal } from "/kit/ui/reveal.js"; mountReveal();
export function mountReveal(root = document) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce";
  root.querySelectorAll(".ds-reveal").forEach((el) => el.classList.add("in"));
  if (still) return;
  const zooms = [...root.querySelectorAll(".ds-zoom")]; if (!zooms.length) return;
  let raf = 0;
  const tick = () => { raf = 0; for (const z of zooms) { const r = z.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85))); z.style.setProperty("--ds-zoom", (0.9 + 0.1 * p).toFixed(4)); } };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  tick();
}
