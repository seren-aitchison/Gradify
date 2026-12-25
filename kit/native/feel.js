// How the iPhone app feels, beyond how it looks: a tick on tabs and switches, a tap on the current tab to jump to the top,
// a swipe from the left edge to go back, a soft fade between screens, and the Home Screen quick actions (press and hold the
// icon). Only inside the phone app (kit/native/bridge.js wireNative calls wireFeel); the website is unchanged. The deciding
// logic is pure and tested (tests/feel.test.mjs); the gestures themselves need a phone.
import { haptic } from "./bridge.js";

export const EDGE = { from: 22, minX: 72, maxY: 56, maxMs: 700 };
/** a finger that started at the left edge and went right: is it a "go back"? */
export function isEdgeBack({ x0, y0, x1, y1, ms }, e = EDGE) { return x0 <= e.from && x1 - x0 >= e.minX && Math.abs(y1 - y0) <= e.maxY && ms <= e.maxMs && (x1 - x0) > Math.abs(y1 - y0) * 1.5; }

/** com.getgradify.app://go/<screen> (a Home Screen quick action) → "#/<screen>", or null for anything else */
export function shortcutHash(url) {
  const m = /^com\.getgradify\.app:\/\/go\/([a-z][a-z0-9-]{0,30})(?:\/([a-z0-9-]{1,40}))?\/?$/i.exec(String(url ?? ""));
  return m ? `#/${m[1].toLowerCase()}${m[2] ? `/${m[2].toLowerCase()}` : ""}` : null;
}

export function wireFeel(doc = document, win = globalThis) {
  // a tick when you change tab, flip a switch or pick an option; tapping the tab you're on scrolls to the top
  doc.addEventListener("click", (e) => {
    const tab = e.target.closest?.(".tabbar a, .app-nav a");
    if (tab) { haptic("tap"); if (tab.getAttribute("aria-current") === "true" || tab.getAttribute("aria-current") === "page") win.scrollTo?.({ top: 0, behavior: "smooth" }); return; }
    if (e.target.closest?.("input[type=checkbox], input[type=radio], [role=switch], [role=tab]")) haptic("tap");
  }, true);
  // swipe from the left edge: back
  let t0 = null;
  doc.addEventListener("touchstart", (e) => { const t = e.touches[0]; t0 = e.touches.length === 1 && t.clientX <= EDGE.from ? { x0: t.clientX, y0: t.clientY, at: Date.now() } : null; }, { passive: true });
  doc.addEventListener("touchend", (e) => {
    if (!t0) return; const t = e.changedTouches[0], s = t0; t0 = null;
    if (isEdgeBack({ x0: s.x0, y0: s.y0, x1: t.clientX, y1: t.clientY, ms: Date.now() - s.at }) && win.history?.length > 1 && !doc.querySelector("dialog[open], .pv-sheet")) { haptic("tap"); win.history.back(); }
  }, { passive: true });
  // a soft fade as a new screen arrives
  win.addEventListener?.("hashchange", () => { const v = doc.getElementById("view"); if (!v) return; v.classList.remove("route-in"); void v.offsetWidth; v.classList.add("route-in"); });
}
