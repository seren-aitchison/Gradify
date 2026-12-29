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

/**
 * Shorter pages: a long list on a free page shows its first few items and a "Show all N" button for the rest. The rest
 * stay in the page (hidden="until-found", so find-in-page still reaches them and opens the list). Returns how many
 * lists it folded. `limit` is how many show (fewer on a phone); a list is folded only if that hides at least 3 (2 on a phone).
 */
export const FOLDS = [
  // [the list, how many show, how many show on a phone, which children count]
  ["#lessons ol", 8, 5], [".glance dl", 8, 3], ["main.seo dl[data-gs]:not(.glance dl)", 6, 3], [".related ul", 9, 4],
  ["ul.keys", 6, 2], ["ul.pits", 5, 2], [".faq-block", 5, 3, "details"], ["main.seo ol.steps", 8, 4],
  ["main.seo ul.cards", 9, 4], [".co-ov-unit ol", 8, 4], ["main.seo ul.link-list", 6, 4], ["main.seo .hub-list", 8, 5],
  [".aud-links", 8, 3], [".sm-faq", 6, 3, "details"], ["ul.sm-list", 40, 6], [".faq-list", 10, 4, "details"],
  ["main table.gp-stack > tbody", 60, 5],
];
/**
 * a course's written outline under the course app (.course-overview: every school and its lessons, for search engines
 * and for reading) on a phone: its opening and key facts show; the schools fold behind "Show every school"
 */
/**
 * On a phone, a run of small look-alike sections (a heading, one line under it, a short list: the qualifications on
 * Exam boards, say) shows its first two, then "Show all N": the rest open in place, and find-in-page still reaches them.
 */
export function foldRuns(doc = document) {
  if (!matchMedia("(max-width: 640px)").matches) return 0;
  const small = (h) => h.matches("main.seo h2") && h.nextElementSibling?.matches("p.small") && h.nextElementSibling.nextElementSibling?.matches("ul, ol") &&
    (!h.nextElementSibling.nextElementSibling.nextElementSibling || h.nextElementSibling.nextElementSibling.nextElementSibling.matches("h2"));
  let n = 0;
  const seen = new Set();
  for (const h of doc.querySelectorAll("main.seo h2")) {
    if (seen.has(h) || !small(h)) continue;
    const run = [];
    for (let x = h; x && small(x); x = x.nextElementSibling.nextElementSibling.nextElementSibling) { run.push(x); seen.add(x); }
    if (run.length < 4) continue;
    const rest = run.slice(2).flatMap((x) => [x, x.nextElementSibling, x.nextElementSibling.nextElementSibling]);
    rest.forEach((el) => el.setAttribute("hidden", "until-found"));
    const btn = doc.createElement("button");
    btn.type = "button"; btn.className = "gp-more"; btn.setAttribute("aria-expanded", "false");
    const set = (open) => { rest.forEach((el) => (open ? el.removeAttribute("hidden") : el.setAttribute("hidden", "until-found"))); btn.textContent = open ? "Show fewer" : `Show all ${run.length}`; btn.setAttribute("aria-expanded", String(open)); (open ? rest.at(-1) : run[1].nextElementSibling.nextElementSibling).after(btn); };
    set(false);
    btn.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; set(open); if (!open) run[0].scrollIntoView({ block: "nearest" }); });
    rest.forEach((el) => el.addEventListener("beforematch", () => set(true)));
    n++;
  }
  return n;
}

export function foldOverview(doc = document) {
  if (!matchMedia("(max-width: 640px)").matches) return 0;
  const ov = doc.querySelector(".course-overview"); if (!ov || ov.dataset.fold) return 0;
  const facts = ov.querySelector(":scope > .co-ov-facts"); if (!facts) return 0;
  const rest = []; for (let el = facts.nextElementSibling; el; el = el.nextElementSibling) rest.push(el);
  if (rest.length < 6) return 0;
  ov.dataset.fold = "1";
  const n = ov.querySelectorAll(":scope > h3").length;
  rest.forEach((el) => el.setAttribute("hidden", "until-found"));
  const btn = doc.createElement("button"); btn.type = "button"; btn.className = "gp-more"; btn.setAttribute("aria-expanded", "false");
  const label = (open) => (open ? "Show less" : n ? `Show all ${n} schools and their lessons` : "Show the whole outline");
  btn.textContent = label(false);
  const set = (open) => { rest.forEach((el) => (open ? el.removeAttribute("hidden") : el.setAttribute("hidden", "until-found"))); btn.textContent = label(open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  rest.forEach((el) => el.addEventListener("beforematch", () => set(true)));
  facts.after(btn);
  return 1;
}

/** a run of sample flashcards (details.flash, side by side in the page) shows three on a phone, then "Show all" */
export function foldCards(doc = document) {
  if (!matchMedia("(max-width: 640px)").matches) return 0;
  let n = 0;
  for (const first of doc.querySelectorAll("main.seo details.flash")) {
    if (first.previousElementSibling?.matches("details.flash")) continue;   // only from the start of a run
    const run = []; for (let el = first; el?.matches("details.flash"); el = el.nextElementSibling) run.push(el);
    if (run.length < 5) continue;
    const rest = run.slice(3); rest.forEach((el) => el.setAttribute("hidden", "until-found"));
    const btn = doc.createElement("button"); btn.type = "button"; btn.className = "gp-more"; btn.textContent = `Show all ${run.length}`; btn.setAttribute("aria-expanded", "false");
    const set = (open) => { rest.forEach((el) => (open ? el.removeAttribute("hidden") : el.setAttribute("hidden", "until-found"))); btn.textContent = open ? "Show fewer" : `Show all ${run.length}`; btn.setAttribute("aria-expanded", String(open)); (open ? rest.at(-1) : run[1].nextElementSibling.nextElementSibling).after(btn); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    rest.forEach((el) => el.addEventListener("beforematch", () => set(true)));
    run.at(-1).after(btn); n++;
  }
  return n;
}

/** a long intro callout on a phone folds to four lines, with "Show more" under it (styles: assets/seo.css) */
export function foldIntro(doc = document) {
  if (!matchMedia("(max-width: 560px)").matches) return 0;
  let n = 0;
  for (const el of doc.querySelectorAll("main.seo > .answer, main.seo > section > .answer")) {
    if (el.closest(".lesson-page") || el.classList.contains("gp-clamp")) continue;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 24;
    if (el.scrollHeight < lh * 5) continue;
    el.classList.add("gp-clamp");
    const b = doc.createElement("button");
    b.type = "button"; b.className = "gp-introbtn"; b.textContent = "Show more"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", () => { const open = el.classList.toggle("gp-clamp") === false; b.textContent = open ? "Show less" : "Show more"; b.setAttribute("aria-expanded", String(open)); });
    el.after(b); n++;
  }
  // a topic's "Key idea" line that only repeats its first key takeaway: a phone shows it once, in the takeaways
  const rule = doc.querySelector("main.seo > .core-rule"), first = doc.querySelector("main.seo ul.keys > li");
  const words = (e) => e.textContent.replace(/^\s*Key idea:\s*/, "").replace(/\s+/g, " ").trim();
  if (rule && first && /^\s*Key idea:/.test(rule.textContent) && words(rule) === words(first)) { rule.classList.add("gp-dup"); n++; }
  addEventListener("beforeprint", () => doc.querySelectorAll(".gp-clamp").forEach((el) => el.classList.remove("gp-clamp")));
  return n;
}

export function foldLong(doc = document) {
  let n = 0;
  const phone = matchMedia("(max-width: 640px)").matches;
  for (const [sel, wide, narrow, kids] of FOLDS) {
    const limit = phone ? narrow : wide;
    for (const list of doc.querySelectorAll(sel)) {
      if (list.dataset.fold || list.closest(".no-fold, [data-print]")) continue;
      // a list shown as one sideways row (phone) already takes one line: nothing to fold
      if (phone && getComputedStyle(list).overflowX === "auto") continue;
      // a list the page hides at this width (a phone drops a duplicate) needs no button either
      if (getComputedStyle(list).display === "none") continue;
      // a key-terms list (dt then dd) folds by term: each term and its definition together
      const dl = list.matches("dl") && !list.querySelector(":scope > div");
      const items = dl ? [...list.children].filter((c) => c.matches("dt")) : [...list.children].filter((c) => (kids ? c.matches(kids) : !c.matches("h2, h3, p, button")));
      if (items.length < limit + (phone ? 2 : 3)) continue;
      list.dataset.fold = "1";
      const rest = [];
      for (const it of items.slice(limit)) {
        rest.push(it);
        if (dl) for (let d = it.nextElementSibling; d && d.matches("dd"); d = d.nextElementSibling) rest.push(d);
      }
      rest.forEach((el) => el.setAttribute("hidden", "until-found"));
      const btn = doc.createElement("button");
      btn.type = "button"; btn.className = "gp-more";
      const label = (open) => (open ? "Show fewer" : `Show all ${items.length}`);
      btn.textContent = label(false); btn.setAttribute("aria-expanded", "false");
      const set = (open) => { rest.forEach((el) => (open ? el.removeAttribute("hidden") : el.setAttribute("hidden", "until-found"))); btn.textContent = label(open); btn.setAttribute("aria-expanded", String(open)); };
      btn.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; set(open); if (!open) list.scrollIntoView({ block: "nearest" }); });
      // find-in-page opened one of the hidden items: show the whole list
      rest.forEach((el) => el.addEventListener("beforematch", () => set(true)));
      if (list.matches(".faq-block")) list.append(btn); else (list.matches("tbody") ? list.closest("table") : list).after(btn);
      n++;
    }
  }
  return n;
}

/**
 * Tables that read on a phone: each cell is given its column's heading (data-label), so on a narrow screen a row can
 * be a small card (the first cell its title, the rest labelled) instead of columns too thin to read. Returns how many.
 */
export function stackTables(doc = document) {
  let n = 0;
  for (const t of doc.querySelectorAll("main table, #main table")) {
    if (t.dataset.stack || t.closest(".no-stack, .exam-table") || t.classList.contains("exam-table")) continue;
    const heads = [...(t.tHead?.rows[0]?.cells || [])].map((c) => c.textContent.replace(/\s+/g, " ").trim());
    if (heads.length < 3) continue;
    for (const row of t.tBodies[0]?.rows || []) [...row.cells].forEach((c, i) => { if (i && heads[i]) c.dataset.label = heads[i]; });
    t.dataset.stack = "1"; t.classList.add("gp-stack"); n++;
  }
  return n;
}

let mounted = false;
export function mountPlay(doc = document) {
  if (mounted || window.top !== window) return;
  mounted = true;
  if (!doc.getElementById("gp-css")) { const st = doc.createElement("style"); st.id = "gp-css"; st.textContent = CSS; doc.head.append(st); }
  paintSections(doc);
  stackTables(doc);   // first: a stacked table's rows can fold
  foldLong(doc);
  foldIntro(doc);
  foldCards(doc);
  foldOverview(doc);
  foldRuns(doc);
  // printing shows every item of a folded list
  addEventListener("beforeprint", () => doc.querySelectorAll('[hidden="until-found"]').forEach((el) => el.removeAttribute("hidden")));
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
        // the up-next cover-flow cards carry their own tilt (transform), which a rise would wipe out
        if (el.closest(".cx-flow")) continue;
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
.gp-more{display:flex;align-items:center;gap:7px;width:max-content;max-width:100%;min-height:36px;margin:10px 0 0;padding:0 14px;border-radius:12px;border:1px solid color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 24%,transparent);background:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 6%,transparent);color:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 82%,var(--fg));font:650 13.5px/1 var(--sans);letter-spacing:-.005em;cursor:pointer;transition:background .15s,border-color .15s}
.gp-more:hover{background:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 11%,transparent);border-color:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 45%,transparent)}
.gp-more::after{content:"";width:6px;height:6px;margin-top:-3px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(45deg)}
.gp-more[aria-expanded="true"]::after{margin-top:3px;transform:rotate(-135deg)}
.gp-more:focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:2px}
:root[data-theme="dark"] .gp-more{color:color-mix(in srgb,var(--sk,var(--g-accent,#5b55ff)) 50%,#fff)}
@media print{.gp-more{display:none}}
@media (max-width:640px){
.gp-stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.gp-stack,.gp-stack tbody{display:block;width:100%}
.gp-stack tr{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:4px 12px;padding:12px 2px;border-bottom:1px solid color-mix(in srgb,var(--fg) 10%,transparent)}
.gp-stack tr>:first-child{grid-column:1/-1;padding:0;border:0;font-weight:700}
.gp-stack td[data-label]{padding:0;border:0;font-size:14px}
.gp-stack td[data-label]::before{content:attr(data-label);display:block;margin-bottom:1px;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:color-mix(in srgb,var(--fg) 55%,transparent)}
.gp-stack td[data-label]:nth-child(3)::before{color:color-mix(in srgb,var(--g-accent,#4641ff) 80%,#111)}
:root[data-theme="dark"] .gp-stack td[data-label]:nth-child(3)::before{color:#b9b6ff}
}
.gp-rise{opacity:0;transform:translateY(18px)}
.gp-rise.gp-in{opacity:1;transform:none;transition:opacity .5s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){.gp-glow{display:none}:is(${PRESS}):active{transform:none}.gp-rise{opacity:1;transform:none}}
:root[data-motion="reduce"] .gp-glow{display:none}:root[data-motion="reduce"] .gp-rise{opacity:1;transform:none}
@media print{.gp-rise{opacity:1;transform:none}}
`;
