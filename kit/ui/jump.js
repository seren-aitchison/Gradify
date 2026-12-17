// Fewer clicks to any subject: the hub header's "Subjects" opens a panel of every subject, grouped as the Subjects
// page groups them, each with its course one click away. The list is read from the Subjects page itself (fetched
// once, on first use, and cached by the browser), so it never goes out of date. On a phone the same list is a
// fold-out group in the menu.
//
//   import { mountJump } from "kit/ui/jump.js";   mountJump(headerElement);   // idempotent

import { esc } from "../core/text.js";
import { GROUPS as SITES } from "../core/sites.js";

/** the colours the groups take in turn (violet, teal, orange, pink, blue, green), as the free pages' sections do */
export const GROUP_HUES = ["#7a3fd1", "#0f8a6b", "#c4490a", "#c22a63", "#1c6dd0", "#2b8a3e"];
const SITE_C = new Map(SITES.flatMap((g) => g.items).map((x) => [x.n.toLowerCase(), "#" + x.c]));
/** a subject's colour: its Gradify site's own (from its course's address), else its group's */
export const hueOf = (s, gi = 0) => SITE_C.get((s.course || "").split("/")[1]) || GROUP_HUES[gi % GROUP_HUES.length];

/**
 * The subjects on the Subjects page, by group: [{ group, items: [{ name, href, course }] }]. `doc` is the parsed
 * Subjects page. A subject is a /topics/<x>/ link; its course is the next link to a /<site>/…course… page.
 */
export function subjectGroups(doc) {
  const main = doc.querySelector("main");
  if (!main) return [];
  const out = [];
  for (const h of main.querySelectorAll("h2")) {
    if (h.closest("aside, .cta-box, .g-action")) continue;
    const items = [];
    for (let n = h.nextElementSibling; n && !n.matches("h2"); n = n.nextElementSibling) {
      let cur = null;
      for (const a of n.querySelectorAll("a[href]")) {
        const href = a.getAttribute("href");
        if (/^\/topics\/[a-z0-9-]+\/$/.test(href)) { cur = { name: a.textContent.replace(/\s+/g, " ").trim(), href, course: null }; items.push(cur); }
        else if (cur && !cur.course && /course/.test(a.textContent) && /^\/[a-z0-9-]+\//.test(href)) cur.course = href;
      }
    }
    if (items.length) out.push({ group: h.textContent.replace(/\s+/g, " ").trim(), items });
  }
  return out;
}

let cache = null;
const load = () => (cache ||= fetch("/subjects/", { credentials: "same-origin" })
  .then((r) => (r.ok ? r.text() : ""))
  .then((t) => subjectGroups(new DOMParser().parseFromString(t, "text/html")))
  .catch(() => []));

const panelHTML = (groups) => `<div class="gj-cols">${groups.map((g, gi) => `<section style="--gc:${GROUP_HUES[gi % GROUP_HUES.length]}"><h3>${esc(g.group)}</h3><ul>${g.items.map((s) =>
  `<li style="--sc:${hueOf(s, gi)}"><a href="${esc(s.course || s.href)}"><i aria-hidden="true"></i>${esc(s.name)}</a>${s.course ? `<a class="gj-course" href="${esc(s.href)}" aria-label="${esc(s.name)} notes and flashcards">Notes</a>` : ""}</li>`).join("")}</ul></section>`).join("")}</div>
  <p class="gj-foot"><a href="/subjects/">All subjects</a><a href="/exam-boards/">By exam board</a><a href="/explore.html">Explore everything</a></p>`;

let mounted = false;
export function mountJump(bar = document.querySelector("header.hub-bar")) {
  if (mounted || !bar) return;
  const link = bar.querySelector('nav.sections a[href="/subjects/"]');
  if (!link) return;
  mounted = true;
  addCss();

  // desktop: a panel under the bar, opened by hover (after a short pause), by the arrow button, or by ArrowDown
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "gj-btn"; btn.setAttribute("aria-label", "Show every subject"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "gj-panel");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  link.after(btn);
  const panel = document.createElement("div");
  panel.className = "gj-panel"; panel.id = "gj-panel"; panel.hidden = true; panel.setAttribute("role", "region"); panel.setAttribute("aria-label", "Every subject");
  panel.innerHTML = '<p class="gj-wait">Loading subjects…</p>';
  bar.append(panel);
  let filled = false, timer = 0;
  const fill = () => { if (filled) return; filled = true; load().then((g) => { panel.innerHTML = g.length ? panelHTML(g) : '<p class="gj-wait"><a href="/subjects/">See every subject</a></p>'; }); };
  const set = (open) => { if (open) fill(); panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); bar.classList.toggle("gj-open", open); };
  btn.addEventListener("click", () => { set(panel.hidden); if (!panel.hidden) setTimeout(() => panel.querySelector("a")?.focus(), 60); });
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    for (const el of [link, btn]) {
      el.addEventListener("pointerenter", () => { clearTimeout(timer); fill(); timer = setTimeout(() => set(true), 140); });
      el.addEventListener("pointerleave", () => { clearTimeout(timer); timer = setTimeout(() => { if (!panel.matches(":hover")) set(false); }, 220); });
    }
    panel.addEventListener("pointerenter", () => clearTimeout(timer));
    panel.addEventListener("pointerleave", () => { timer = setTimeout(() => set(false), 220); });
  }
  link.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); set(true); setTimeout(() => panel.querySelector("a")?.focus(), 60); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
  document.addEventListener("click", (e) => { if (!panel.hidden && !e.target.closest(".gj-panel, .gj-btn")) set(false); });

  // phone: the menu's "Subjects" becomes a fold-out list, one tap from any subject
  const mlink = bar.querySelector("#menu")?.querySelector('a[href="/subjects/"]');
  if (mlink) {
    const menu = mlink.parentElement;
    mlink.replaceWith(foldOut("Subjects", true));
    // the menu's short links (Exam boards, Explore, Pricing, Sign in, Open Gradify) come first, the open list after
    menu.classList.add("gj-menu");
  }
}

const addCss = () => { if (!document.getElementById("gj-css")) { const st = document.createElement("style"); st.id = "gj-css"; st.textContent = CSS; document.head.append(st); } };

/** a fold-out list of every subject, as coloured chips by group, filled the first time it opens */
function foldOut(label, open = false) {
  const d = document.createElement("details");
  d.className = "gj-m";
  d.innerHTML = `<summary>${esc(label)}</summary><div class="gj-m-list"><p class="gj-wait">Loading subjects…</p></div>`;
  const fill = () => {
    if (!d.open || d.dataset.filled) return;
    d.dataset.filled = "1";
    load().then((g) => {
      d.querySelector(".gj-m-list").innerHTML = g.length
        ? g.map((x, gi) => `<section style="--gc:${GROUP_HUES[gi % GROUP_HUES.length]}"><p>${esc(x.group)}</p><div>${x.items.map((s) => `<a href="${esc(s.course || s.href)}" style="--sc:${hueOf(s, gi)}">${esc(s.name)}</a>`).join("")}</div></section>`).join("") + '<a class="gj-all" href="/topics/">Free notes by topic</a><a class="gj-all" href="/">All Gradify sites</a>'
        : '<a href="/subjects/">See every subject</a>';
      // the subjects of the site you're on are marked, so the list says where you are
      const here = location.pathname.split("/")[1];
      if (here) for (const a of d.querySelectorAll(".gj-m-list section a")) if (new URL(a.href, location.href).pathname.split("/")[1] === here) a.setAttribute("aria-current", "true");
    });
  };
  d.addEventListener("toggle", fill);
  // open from the start: the subjects are what the phone menu is for, so one tap on a subject opens its course
  if (open) { d.open = true; fill(); }
  return d;
}

/**
 * a subject site's header: its "All Gradify sites" link (under More, and in the phone menu) becomes "Other subjects",
 * the same coloured list as Gradify's own header, open from the start, so moving from one subject to another is one tap
 * once the menu is open
 */
export function mountSwitch(box) {
  const link = box?.querySelector(':scope > a[href="/"]');
  if (!link || box.querySelector(".gj-m")) return false;
  addCss();
  link.replaceWith(foldOut("Other subjects", true));
  return true;
}

const CSS = `

.gj-btn{vertical-align:middle;display:inline-grid;place-items:center;width:26px;height:26px;margin:0 4px 0 -8px;border:0;border-radius:8px;background:none;color:inherit;cursor:pointer;opacity:.7}
.gj-btn:hover,.gj-btn[aria-expanded="true"]{opacity:1;background:color-mix(in srgb,var(--fg) 7%,transparent)}
.gj-btn svg{width:15px;height:15px;transition:transform .2s}.gj-btn[aria-expanded="true"] svg{transform:rotate(180deg)}
.gj-panel{position:absolute;left:12px;right:12px;top:calc(100% + 8px);z-index:150;max-height:min(72vh,640px);overflow:auto;padding:18px 20px 14px;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--g-accent,#4641ff) 35%,transparent);background:var(--gl-sheet,var(--bg,#fff));box-shadow:0 4px 0 color-mix(in srgb,var(--g-accent,#4641ff) 16%,transparent),0 30px 70px -30px rgba(20,20,60,.5);animation:gj-in .2s ease}
.gj-panel[hidden]{display:none}
@keyframes gj-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.gj-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 22px}
.gj-cols h3{margin:4px 0 6px;font:800 11.5px/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--fg) 58%,transparent)}
.gj-cols h3{color:color-mix(in srgb,var(--gc) 78%,#111)}
.gj-cols ul{list-style:none;margin:0 0 10px;padding:0}
.gj-cols li{display:flex;align-items:center;gap:6px}
.gj-cols li>a:first-child i{display:inline-block;width:8px;height:8px;margin-right:9px;border-radius:3px;vertical-align:1px;background:var(--sc)}
.gj-cols li>a:first-child{flex:1;min-width:0;padding:6px 8px;margin-left:-8px;border-radius:8px;color:var(--fg);font:600 14.5px/1.25 var(--sans);text-decoration:none}
.gj-cols li>a:first-child:hover,.gj-cols li>a:first-child:focus-visible{background:color-mix(in srgb,var(--sc,var(--g-accent,#4641ff)) 12%,transparent);outline:none}
.gj-course{flex:none;padding:3px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--g-accent,#4641ff) 30%,transparent);color:var(--g-accent,#4641ff);font:700 11.5px/1.2 var(--sans);text-decoration:none;opacity:0;transition:opacity .12s}
.gj-cols li:hover .gj-course,.gj-course:focus-visible{opacity:1}
.gj-foot{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--fg) 10%,transparent)}
.gj-foot a{padding:7px 12px;border-radius:999px;background:color-mix(in srgb,var(--g-accent,#4641ff) 9%,transparent);color:var(--g-accent,#4641ff);font:700 13.5px/1 var(--sans);text-decoration:none}
.gj-wait{margin:6px 2px;color:color-mix(in srgb,var(--fg) 60%,transparent)}
:root[data-theme="dark"] .gj-course,:root[data-theme="dark"] .gj-foot a{color:#b9b6ff}
.hub-bar #menu:has(.gj-m[open]){max-height:calc(100dvh - 110px);overflow-y:auto;overscroll-behavior:contain}
.gj-m>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between}
.gj-m>summary::-webkit-details-marker{display:none}
.gj-m>summary::after{content:"";width:8px;height:8px;margin-right:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s}
.gj-m[open]>summary::after{transform:rotate(-135deg)}
.gj-m-list{padding:2px 0 10px}
.gj-m-list section+section{margin-top:12px}
.gj-m-list p{margin:6px 0 8px;font:800 11.5px/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--gc) 78%,#111)}
.gj-m-list section>div{display:flex;flex-wrap:wrap;gap:6px}
.gj-m-list section a{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border:0;border-radius:12px;background:color-mix(in srgb,var(--sc) 16%,var(--bg,#fff));color:color-mix(in srgb,var(--sc) 30%,#15151f);font:650 14.5px/1.2 var(--sans);text-decoration:none}
.gj-m-list section a[aria-current]{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sc) 70%,#15151f)}
.gj-m-list section a:active{background:color-mix(in srgb,var(--sc) 24%,var(--bg,#fff))}
:root[data-theme="dark"] .gj-m-list section a{background:color-mix(in srgb,var(--sc) 22%,#16161f);color:color-mix(in srgb,var(--sc) 35%,#fff)}
:root[data-theme="dark"] .gj-m-list p,:root[data-theme="dark"] .gj-cols h3{filter:none;color:color-mix(in srgb,var(--gc) 45%,#fff)}
.gj-m-list a.gj-all{display:inline-flex;align-items:center;min-height:38px;margin-top:12px;padding:0 14px;border-radius:12px;background:color-mix(in srgb,var(--g-accent,#4641ff) 10%,transparent);color:var(--g-accent,#4641ff);font-weight:700;text-decoration:none}
.gj-m-list a.gj-all+a.gj-all{margin-left:6px}
.hub-bar #menu.gj-menu{display:flex;flex-direction:column}.hub-bar #menu.gj-menu[hidden]{display:none}
.hub-bar #menu.gj-menu>.gj-m{order:9;margin-top:6px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--fg) 10%,transparent)}
.hub-bar #menu.gj-menu:has(.gj-m[open]){max-height:calc(100dvh - 110px);overflow-y:auto;overscroll-behavior:contain}
.sub-more-list:has(.gj-m[open]){width:min(440px,calc(100vw - 32px));max-height:min(70vh,560px);overflow-y:auto;overscroll-behavior:contain}
.sub-more-list .gj-m>summary,.sub-menu .gj-m>summary{padding:8px 12px;font-weight:600}
.sub-more-list .gj-m-list{padding:4px 10px 10px}
.sub-menu>.gj-m{margin-top:6px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--fg) 10%,transparent)}
@media (max-width:640px){.sub-menu>a:not(.sub-menu-cta):not(.sub-menu-signin),.hub-bar #menu.gj-menu>a:not([class*="btn"]){font-size:15.5px;font-weight:500;letter-spacing:-.01em}
.sub-menu>.gj-m>summary,.hub-bar #menu.gj-menu>.gj-m>summary{font-size:15.5px;font-weight:600;letter-spacing:-.01em}}
@media (max-width:900px){.gj-btn{display:none}}
@media (prefers-reduced-motion:reduce){.gj-panel{animation:none}.gj-btn svg,.gj-m>summary::after{transition:none}}
@media print{.gj-panel,.gj-btn{display:none}}
`;
