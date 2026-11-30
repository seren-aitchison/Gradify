// Accessible tooltips for the whole app (WCAG 1.4.13 "content on hover or focus", 2.1.1 keyboard).
//
// Gradify's hints are written as ordinary title="…" attributes. A browser shows those only on mouse hover, after a
// delay, and never on keyboard focus; they can't be hovered or dismissed. Once mounted, this turns any title on an
// interactive element into a real tooltip:
//   - it shows on hover (after a short pause) and straight away on keyboard focus;
//   - it stays while the pointer is over it, so it can be read or selected (hoverable);
//   - Escape hides it without moving focus (dismissible); it goes when focus or the pointer leaves (persistent until then);
//   - it's tied to the control with aria-describedby, and an icon-only control with no other name gets it as its name.
// The title itself is moved to data-tip the first time, so the browser's own tooltip doesn't show as well.
// Not on touch: a tap is the action itself, and a phone has no hover.

const SHOW_AFTER = 450;
const INTERACTIVE = "a[href], button, input, select, textarea, summary, [role='button'], [role='tab'], [role='link'], [role='menuitem'], [tabindex]:not([tabindex='-1'])";
let tip = null, owner = null, timer = 0, overTip = false, mounted = false;

/** the hint an element carries, taking it over from title the first time (so the browser doesn't show it too) */
export function hintOf(el) {
  if (!el?.getAttribute) return "";
  const t = el.getAttribute("title");
  if (t && t.trim()) {
    el.setAttribute("data-tip", t.trim()); el.removeAttribute("title");
    // an icon-only control named only by its title keeps that name once the title has moved
    if (!el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby") && !(el.textContent || "").trim()) el.setAttribute("aria-label", t.trim());
  }
  return el.getAttribute("data-tip") || "";
}

function hide() {
  clearTimeout(timer);
  if (owner) unlink(owner);
  owner = null; overTip = false;
  if (tip) tip.hidden = true;
}

const unlink = (el) => { const ids = (el.getAttribute("aria-describedby") || "").split(" ").filter((x) => x && x !== "gx-tip"); if (ids.length) el.setAttribute("aria-describedby", ids.join(" ")); else el.removeAttribute("aria-describedby"); };
function show(el) {
  const text = hintOf(el); if (!text) return;
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "gx-tip"; tip.className = "gx-tip"; tip.setAttribute("role", "tooltip"); tip.hidden = true;
    tip.addEventListener("pointerenter", () => { overTip = true; });
    tip.addEventListener("pointerleave", () => { overTip = false; setTimeout(() => { if (!overTip && owner && !owner.matches(":hover") && owner !== document.activeElement) hide(); }, 120); });
    document.body.append(tip);
  }
  // the tooltip moves to another control: the one it leaves stops pointing at it (its other descriptions stay)
  if (owner && owner !== el) unlink(owner);
  owner = el;
  tip.textContent = text; tip.hidden = false;
  // the hint describes the control, unless it's already its name (an icon-only button): then it would be read twice
  if (el.getAttribute("aria-label") !== text) el.setAttribute("aria-describedby", [...new Set([...(el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean), "gx-tip"])].join(" "));
  // below the control, or above it when there's no room; never off the screen
  const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
  const top = r.bottom + 8 + t.height > innerHeight ? r.top - t.height - 8 : r.bottom + 8;
  tip.style.top = `${Math.max(8, top)}px`;
  tip.style.left = `${Math.min(innerWidth - t.width - 8, Math.max(8, r.left + r.width / 2 - t.width / 2))}px`;
}

const target = (e) => { const el = e.target?.closest?.("[title], [data-tip]"); return el && el.matches(INTERACTIVE) ? el : null; };

/** Turn every interactive element's title into an accessible tooltip, across the page. Safe to call more than once. */
export function mountTips() {
  if (mounted || typeof document === "undefined") return; mounted = true;
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const el = target(e); if (!el || el === owner) return;
    hintOf(el);   // take the title now, so the browser's own tooltip never appears
    clearTimeout(timer); timer = setTimeout(() => show(el), SHOW_AFTER);
  });
  document.addEventListener("pointerout", (e) => {
    const el = target(e); if (!el) return;
    if (el.contains(e.relatedTarget)) return;
    clearTimeout(timer);
    // a moment to move onto the tooltip itself before it goes
    setTimeout(() => { if (owner === el && !overTip && !el.matches(":hover") && el !== document.activeElement) hide(); }, 120);
  });
  document.addEventListener("focusin", (e) => { const el = target(e); if (el && el.matches(":focus-visible")) { clearTimeout(timer); show(el); } else if (owner) hide(); });
  document.addEventListener("focusout", (e) => { if (owner && e.target === owner) hide(); });
  // Escape hides a showing tooltip first, and only that (the dialog or menu it sits in stays open for the next Escape)
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && tip && !tip.hidden) { e.stopPropagation(); hide(); } }, true);
  addEventListener("scroll", () => { if (owner && owner !== document.activeElement) hide(); }, { passive: true, capture: true });
}
