// The device Gradify is on, and the few things a small or touch screen needs everywhere (docs/MOBILE.md).
//
//   Device     deviceKind() names the device ("phone", "tablet" or "computer") from its screen and pointer, not the
//              window: a narrow desktop window is still a computer. It's set on <html> as data-device before anything
//              draws, for the rare style that depends on the device rather than the width (the layout itself follows
//              the width, with media queries), and it labels work picked up on another device ("You were on your
//              phone").
//   Tables     a table wider than the space it's in, with nothing around it that scrolls, is put in a labelled
//              region that scrolls sideways by itself (and by keyboard: it can take focus), so the page never does.
//              Tables already in a scrolling wrapper are left alone. Watches for tables added later and for the
//              screen turning round.
//
//   mountResponsive()   (kit/core/theme-boot.js, on every page)
//   deviceKind({ coarse, short })   pure (tests/responsive.test.mjs)

/** coarse: the main pointer is a finger; short: the screen's shorter side in CSS pixels. A computer with a touch
 *  screen still has a mouse or trackpad as its main pointer, so it stays a computer. */
export function deviceKind({ coarse = false, short = 1024 } = {}) {
  if (!coarse) return "computer";
  return short < 600 ? "phone" : "tablet";
}

export function thisDevice() {
  try {
    const coarse = matchMedia("(pointer: coarse)").matches;
    const short = Math.min(screen.width || innerWidth, screen.height || innerHeight);
    return deviceKind({ coarse, short });
  } catch { return "computer"; }
}

/** a table needs its own scroll if it's wider than its parent and nothing around it scrolls already. Pure on the
 *  numbers so it can be tested: widths in px, scrolls: whether an ancestor scrolls sideways. */
export const needsScroll = ({ table, space, scrolls = false }) => !scrolls && table > space + 1;

const SCROLLS = /^(auto|scroll)$/;
function scrollingAncestor(el) {
  for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (SCROLLS.test(getComputedStyle(a).overflowX)) return true;
  return false;
}
function fit(t) {
  if (!t.isConnected || t.closest(".gx-tscroll") || !t.parentElement) return;
  if (!needsScroll({ table: t.scrollWidth, space: t.parentElement.clientWidth, scrolls: scrollingAncestor(t) })) return;
  const w = document.createElement("div");
  w.className = "gx-tscroll"; w.setAttribute("role", "region"); w.tabIndex = 0;
  const cap = (t.caption?.textContent || t.getAttribute("aria-label") || "").trim();
  w.setAttribute("aria-label", `${cap || "Table"} (scrolls sideways)`);
  t.before(w); w.append(t);
}
const fitAll = (root = document) => { if (root.querySelectorAll) root.querySelectorAll("table").forEach(fit); if (root.localName === "table") fit(root); };

let mounted = false;
export function mountResponsive() {
  if (mounted || typeof document === "undefined") return;
  mounted = true;
  const set = () => { document.documentElement.dataset.device = thisDevice(); };
  set();
  if (!document.getElementById("gx-resp-css")) document.head.insertAdjacentHTML("beforeend", `<style id="gx-resp-css">
    .gx-tscroll { max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
    .gx-tscroll:focus-visible { outline: 2px solid var(--accent, #4641ff); outline-offset: 2px; border-radius: 6px; }
    .gx-tscroll > table { margin-top: 0; margin-bottom: 0; }
  </style>`);
  // tables drawn later (a screen, a lab, a note) are checked once the page has settled, not on every change
  let queued = new Set(), timer = 0;
  const flush = () => { timer = 0; const q = queued; queued = new Set(); q.forEach(fitAll); };
  new MutationObserver((recs) => {
    for (const r of recs) for (const n of r.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.localName === "table" || n.querySelector?.("table")) queued.add(n);
      const host = n.parentElement?.closest?.("table");   // a row or cell added to a table that already fitted
      if (host) queued.add(host);
    }
    if (queued.size && !timer) timer = setTimeout(flush, 200);
  }).observe(document.documentElement, { childList: true, subtree: true });
  let rt = 0;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { set(); fitAll(); }, 250); }, { passive: true });
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", () => fitAll(), { once: true }); else fitAll();
}
