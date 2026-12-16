// How Gradify answers your hand, on every page: cards light up under the pointer (a soft glow in the card's own
// colour that follows it), press down when tapped, and the cards further down a page rise into place as they come
// into view. Small, the same everywhere, and still for reduced motion (the system setting or the learner's own,
// html[data-motion="reduce"]) and high contrast. Loaded from kit/core/theme-boot.js once the page is quiet.
//
//   import { mountPlay } from "kit/ui/play.js";   mountPlay();   // idempotent

/** the cards that respond: the course's modules, the homepage's tiles and steps, Explore's tiles, the free pages' cards */
export const CARDS = [
  ".cx-sess:not(.off)", ".cx-rcard:not(.off)", ".cx-fcard", ".cx-book", ".cx-ucard", ".qx-prompt", ".cx-heror .cx-habit",
  ".g-tiles a", ".ds-card", ".sp-opt", ".how-step", ".plan", ".home-sample",
  ".tool-card", ".topic-card", ".hub-card", ".related a", ".cards > a", ".grid > a.card", "a.card",
  ".lo-tile", ".cp-card", ".course-card", ".goal-card", ".start-card", ".cx-widget",
].join(", ");
// what rises into view as you scroll: the same cards, not the page's text
const RISE = CARDS;

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce"
  || document.documentElement.getAttribute("data-a-contrast") === "high";

/** the hues a free page's sections take in turn: violet, teal, orange, pink, blue, green (the course's module colours) */
export const HUES = ["#7a3fd1", "#0f8a6b", "#e8590c", "#d6336c", "#1c6dd0", "#2f9e44"];

/**
 * Colour a free page's sections: each h2 in main, with what follows it up to the next h2 (or the section it heads),
 * takes the next hue as --sk, so its marker, cards, bullets and borders share one colour and the page reads as
 * separate modules. Returns how many sections it coloured.
 */
export function paintSections(doc = document) {
  const main = doc.querySelector("main.seo");
  if (!main) return 0;
  let i = 0;
  for (const h of main.querySelectorAll("h2")) {
    if (h.closest("aside, .cta-box, dialog, nav")) continue;
    const hue = HUES[i++ % HUES.length];
    const sec = h.parentElement?.matches("section") && h.parentElement.firstElementChild === h ? h.parentElement : null;
    const own = sec ? [sec] : [h];
    if (!sec) for (let n = h.nextElementSibling; n && !n.matches("h2, section, aside.cta-box"); n = n.nextElementSibling) own.push(n);
    for (const el of own) { el.style.setProperty("--sk", hue); el.dataset.gs = ""; }
  }
  return i;
}

let mounted = false;
export function mountPlay(doc = document) {
  if (mounted || window.top !== window) return;
  mounted = true;
  if (!doc.getElementById("gp-css")) { const st = doc.createElement("style"); st.id = "gp-css"; st.textContent = CSS; doc.head.append(st); }
  paintSections(doc);
  // printing shows every card, whether or not it has scrolled into view
  addEventListener("beforeprint", () => doc.querySelectorAll(".gp-rise").forEach((el) => el.classList.add("gp-in")));
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // the glow: one layer inside the card under the pointer, moved with it
  if (fine) {
    let card = null, glow = null, raf = 0, x = 0, y = 0;
    const move = () => { raf = 0; if (!card || !glow) return; const r = card.getBoundingClientRect(); glow.style.setProperty("--gx", `${x - r.left}px`); glow.style.setProperty("--gy", `${y - r.top}px`); };
    doc.addEventListener("pointerover", (e) => {
      if (still()) return;
      const c = e.target.closest?.(CARDS);
      if (c === card) return;
      glow?.remove(); card = c; glow = null;
      if (!c) return;
      // the glow sits above the card's background and under its words (z-index -1 in the card's own layer)
      const cs = getComputedStyle(c);
      if (cs.position === "static") c.style.position = "relative";
      if (cs.isolation !== "isolate") c.style.isolation = "isolate";
      glow = doc.createElement("span"); glow.className = "gp-glow"; glow.setAttribute("aria-hidden", "true");
      c.append(glow);
    });
    doc.addEventListener("pointermove", (e) => { if (!glow) return; x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
    doc.addEventListener("pointerleave", () => { glow?.remove(); glow = null; card = null; });
  }

  // rising into view: only what starts below the fold, once
  if (!still() && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gp-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    const scan = () => {
      for (const el of doc.querySelectorAll(RISE)) {
        if (el.dataset.gp) continue;
        el.dataset.gp = "1";
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("gp-rise"); io.observe(el); }
      }
    };
    scan();
    // pages that draw their views later (a course's routes, the app's screens)
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 120); }).observe(doc.body, { childList: true, subtree: true });
  }
}

const PRESS = CARDS.split(", ").filter((s) => s !== ".cx-fcard").join(", ");
const CSS = `
.gp-glow{position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;background:radial-gradient(260px circle at var(--gx,50%) var(--gy,50%),color-mix(in srgb,var(--mk,var(--rk,var(--g-accent,#4641ff))) 16%,transparent),transparent 70%);opacity:0;animation:gp-fade .25s ease forwards}
@keyframes gp-fade{to{opacity:1}}
/* a press: the card sinks a little under your finger (the coverflow cards have their own movement) */
:is(${PRESS}):active{transform:translateY(2px) scale(.985);transition:transform .08s}
:root[data-theme="dark"] .gp-glow{background:radial-gradient(260px circle at var(--gx,50%) var(--gy,50%),color-mix(in srgb,var(--mk,var(--rk,var(--g-accent,#5b55ff))) 26%,transparent),transparent 70%)}
.gp-rise{opacity:0;transform:translateY(18px)}
.gp-rise.gp-in{opacity:1;transform:none;transition:opacity .5s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){.gp-glow{display:none}:is(${PRESS}):active{transform:none}.gp-rise{opacity:1;transform:none}}
:root[data-motion="reduce"] .gp-glow{display:none}:root[data-motion="reduce"] .gp-rise{opacity:1;transform:none}
@media print{.gp-rise{opacity:1;transform:none}}
`;
