// Gradify's trail: where you are on every page, and the way around from there.
//
// Every page already says where it sits (a breadcrumb on the free pages and in a course, the site and page in a
// subject site's header). The trail reads that, and once the page's own breadcrumb has scrolled away it keeps it in a
// slim bar pinned to the top: each step is a link back up, the last step opens the pages beside this one (the
// course's sections, the site's pages, the other topics in this subject), a thin line along the bottom shows how far
// down the page you are, and the magnifier opens search. One bar for the whole site, so getting around works the same
// way everywhere.
//
// Not on the homepage, in the app (its own shell has the breadcrumb), in a lesson (its toolbar is the trail), in a
// study session, under the sign-up screen, in an embed or in print. Loaded from kit/core/theme-boot.js once the page
// is quiet.
//
//   import { mountTrail } from "kit/ui/trail.js";   mountTrail();   // idempotent

import { esc } from "../core/text.js";

const clean = (t) => String(t || "").replace(/\s+/g, " ").trim();

/**
 * The pages beside this one, from the links on it: same folder as this page (`parent`), one level down from it, not
 * this page, each once, at most `max`. `links` are { href (absolute URL), label }.
 */
export function nearby(links, here, parent, max = 12) {
  const strip = (u) => { try { const x = new URL(u); return x.origin + x.pathname.replace(/index\.html$/, ""); } catch { return ""; } };
  const p = strip(parent), h = strip(here), seen = new Set([h]), out = [];
  if (!p) return out;
  const depth = (u) => u.slice(p.length).replace(/\/$/, "").split("/").filter(Boolean).length;
  for (const l of links) {
    const u = strip(l.href), label = clean(l.label);
    if (!u || !label || label.length > 70 || seen.has(u) || !u.startsWith(p) || u === p || depth(u) !== 1) continue;
    seen.add(u); out.push({ href: l.href, label });
    if (out.length >= max) break;
  }
  return out;
}

/** the trail's steps from a breadcrumb element: [{ label, href }] (the last step has no href) */
export function stepsFrom(nav) {
  const items = [...nav.querySelectorAll("li")].length ? [...nav.querySelectorAll("li")] : [...nav.children];
  return items.map((li) => {
    const a = li.matches("a") ? li : li.querySelector("a");
    return { label: clean((a || li).textContent), href: a && !a.hasAttribute("aria-current") ? a.href : null };
  }).filter((s) => s.label);
}

/**
 * A section heading, short enough for the trail: the page's own name taken out ("Number and Arithmetic mind map" on
 * the Number and Arithmetic page is "Mind map"), the part after a colon dropped ("Quick quiz: test yourself…" is
 * "Quick quiz"), capped at 36 characters.
 */
export function shortHead(text, page = "") {
  let t = clean(text);
  const pg = clean(page);
  if (pg && pg.length > 2) {
    // only where the name starts or ends the heading: taken from the middle it leaves a broken phrase ("The and regulators")
    const name = pg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const cut = t.replace(new RegExp(`^${name}\\s*:?\\s*`, "i"), "").replace(new RegExp(`(?:\\s+(?:in|on|for|of|about))?\\s+${name}\\s*(?=[?.!]?$)`, "i"), "").trim();
    if (cut.length >= 3) t = cut;
  }
  if (t.includes(":")) { const head = t.split(":")[0].trim(); if (head.length >= 3) t = head; }
  t = t.replace(/\s+([?.!,;])/g, "$1");
  t = t.charAt(0).toUpperCase() + t.slice(1);
  return t.length > 36 ? t.slice(0, 35).replace(/\s+\S*$/, "") + "…" : t;
}

/** the sections of a free page that the trail can jump to: its h2s with an id, outside asides and the sign-up box */
function sectionsOf(doc, page) {
  const main = doc.querySelector("main");
  if (!main) return [];
  return [...main.querySelectorAll("h2")]
    .filter((h) => !h.closest("aside, .cta-box, dialog, nav, details, .no-print[hidden]") && clean(h.textContent))
    .map((h) => {
      if (!h.id) h.id = "s-" + clean(h.textContent).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
      return { el: h, href: "#" + h.id, label: shortHead(h.textContent, page) };
    });
}

// where this page is, from what it already says
function readTrail(doc) {
  const course = doc.getElementById("course");
  if (course) {
    // the course's own breadcrumb (it follows the route: Mathematics › Revise); its sections are the pages beside it
    const nav = course.querySelector(".co-head .cx-crumbs") || course.querySelector('nav[aria-label="Breadcrumb"]');
    const steps = nav ? stepsFrom(nav) : [];
    const tabs = [...course.querySelectorAll(".co-tabs > a")].map((a) => ({ href: a.href, label: clean([...a.childNodes].filter((n) => n.nodeType === 3 || !n.matches?.("i, .co-due")).map((n) => n.textContent).join("")) }));
    return { steps, near: tabs, source: nav };
  }
  const crumbs = doc.querySelector("nav.crumbs");
  if (crumbs) {
    const steps = stepsFrom(crumbs);
    // on a phone the page's breadcrumb is one line that scrolls: start it at the end, where you are
    const ol = crumbs.querySelector("ol"); if (ol && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = ol.scrollWidth;
    const parent = [...steps].reverse().find((s) => s.href)?.href;
    const links = [...doc.querySelectorAll("main a[href], article a[href]")].map((a) => ({ href: a.href, label: a.textContent }));
    const secs = sectionsOf(doc, steps[steps.length - 1]?.label);
    return { steps, near: parent ? nearby(links, location.href, parent) : [], secs: secs.length >= 3 ? secs : [], source: crumbs };
  }
  const sub = doc.querySelector("header.sub-nav");
  if (sub) {
    // a subject site: Gradify › the site › this page (the header's current link; on the site's homepage, the site)
    const brand = sub.querySelector(".sub-brand"), name = clean(brand?.textContent), cur = sub.querySelector(".sub-links a[aria-current]");
    const steps = [{ label: "Gradify", href: location.origin + "/" }, { label: name, href: cur ? brand?.href : null }];
    if (cur) steps.push({ label: clean(cur.textContent), href: null });
    const near = [...sub.querySelectorAll(".sub-links a, .sub-more-list a")].map((a) => ({ href: a.href, label: clean(a.textContent) }));
    return { steps, near, source: sub };
  }
  // hub pages (Pricing, Explore…) sit one step from home and their header stays on screen: no trail needed
  return { steps: [], near: [], source: null };
}

const skip = (doc) => {
  const p = location.pathname;
  return window.top !== window || /^\/(index\.html)?$/.test(p) || /(^|\/)app\.html$/.test(p) || /^\/(campaign|labs|poc|embed)\//.test(p)
    || doc.querySelector('meta[name="gradify-trail"][content="off"]') || doc.documentElement.classList.contains("embed");
};
// something else owns the top of the screen right now
const quiet = (doc) => doc.documentElement.classList.contains("onb") || !!doc.querySelector(".study-session, .gj, .co.co-reading, .cx-lbar, dialog[open]");

const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FIND = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const UP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// a section's colour, as kit/ui/play.js painted it
const hueOf = (el) => el.style.getPropertyValue("--sk") || el.closest("[data-gs]")?.style.getPropertyValue("--sk") || "";

let bar = null, mounted = false;
/** put the trail on this page (once); it follows the page as it changes (a course's routes) */
export function mountTrail(doc = document) {
  if (mounted || skip(doc)) return null;
  mounted = true;
  if (!doc.getElementById("gt-css")) { const st = doc.createElement("style"); st.id = "gt-css"; st.textContent = CSS; doc.head.append(st); }
  bar = doc.createElement("nav");
  bar.className = "gt"; bar.setAttribute("aria-label", "Where you are"); bar.hidden = true;
  doc.body.append(bar);
  let open = false, sourceGone = false, data = { steps: [], near: [] };
  const draw = () => {
    data = readTrail(doc);
    const { steps, near } = data, secs = data.secs || [];
    if (steps.length < 2) { bar.hidden = true; bar.innerHTML = ""; return; }
    const last = steps[steps.length - 1];
    const crumbs = steps.slice(0, -1).map((s, i) => `<a class="gt-s${i === 0 ? " gt-home" : ""}" href="${esc(s.href || "#")}">${esc(s.label)}</a>${CHEV}`).join("");
    const menu = near.filter((n) => n.label && n.label !== last.label).slice(0, 14);
    const hasMenu = menu.length || secs.length;
    // the menu: this page's sections first (where you are among them marked), then the pages beside it
    const list = (secs.length ? `<p>On this page</p>${secs.map((n, i) => `<a href="${esc(n.href)}" data-gt-sec="${i}"><i aria-hidden="true"></i>${esc(n.label)}</a>`).join("")}` : "")
      + (menu.length ? `<p>Near here</p>${menu.map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join("")}` : "");
    bar.innerHTML = `<div class="gt-in">
      <div class="gt-path">${crumbs}${hasMenu
        ? `<button type="button" class="gt-s gt-here" aria-expanded="false" aria-haspopup="true" aria-controls="gt-menu"><span aria-current="page">${esc(last.label)}</span>${secs.length ? `<em class="gt-sec" hidden></em>` : ""}${DOWN}</button>`
        : `<span class="gt-s gt-here" aria-current="page">${esc(last.label)}</span>`}</div>
      <div class="gt-acts"><button type="button" class="gt-b" data-gt-find aria-label="Search" title="Search (/)">${FIND}</button><button type="button" class="gt-b" data-gt-top aria-label="Back to the top" title="Back to the top">${UP}</button></div>
      ${hasMenu ? `<div class="gt-menu" id="gt-menu" hidden>${list}</div>` : ""}
      <i class="gt-prog" aria-hidden="true"></i></div>`;
    setOpen(false);
    watch(data.source);
    show();
    here();
  };
  // which section you're reading: the last heading above the bar's lower edge, shown after the page's name
  let cur = -2;
  const here = () => {
    const secs = data.secs || [];
    if (!secs.length || bar.hidden) return;
    let at = -1;
    for (let i = 0; i < secs.length; i++) { if (secs[i].el.getBoundingClientRect().top < 120) at = i; else break; }
    if (at === cur) return;
    cur = at;
    const em = bar.querySelector(".gt-sec");
    if (em) { em.hidden = at < 0; em.textContent = at < 0 ? "" : secs[at].label; if (at >= 0) em.style.setProperty("--sk", hueOf(secs[at].el)); }
    bar.querySelectorAll("[data-gt-sec]").forEach((a) => {
      const i = +a.dataset.gtSec, hue = hueOf(secs[i].el);
      if (i === at) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      if (hue) a.style.setProperty("--sk", hue);
    });
    // the path scrolls to its end on a narrow screen, so where you are is what shows
    const path = bar.querySelector(".gt-path"); if (path) path.scrollLeft = path.scrollWidth;
  };
  const setOpen = (v) => {
    open = v; const b = bar.querySelector(".gt-here[aria-expanded]"), m = bar.querySelector(".gt-menu");
    if (b && m) { b.setAttribute("aria-expanded", String(v)); m.hidden = !v; if (v) m.querySelector("a")?.focus(); }
  };
  const show = () => { const on = sourceGone && !quiet(doc) && bar.innerHTML; const was = bar.hidden; bar.hidden = !on; if (was && on) { cur = -2; here(); } doc.documentElement.classList.toggle("gt-on", !!on); if (!on) setOpen(false); };
  // the bar shows once the page's own breadcrumb (or header) is out of sight
  let io = null;
  const watch = (el) => {
    io?.disconnect();
    if (!el || !("IntersectionObserver" in window)) { sourceGone = !el ? false : scrollY > 200; return; }
    io = new IntersectionObserver(([e]) => { sourceGone = !e.isIntersecting && e.boundingClientRect.top < 0; show(); });
    io.observe(el);
  };
  // reading progress along the bottom of the bar
  let ticking = false;
  const prog = () => { ticking = false; here(); const p = bar.querySelector(".gt-prog"); if (!p) return; const h = doc.documentElement.scrollHeight - innerHeight; p.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true });
  bar.addEventListener("click", (e) => {
    if (e.target.closest(".gt-here[aria-expanded]")) { setOpen(!open); return; }
    if (e.target.closest("[data-gt-top]")) { scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    if (e.target.closest("[data-gt-find]")) {
      const btn = doc.querySelector(".gx-searchbtn"), input = doc.querySelector(".co-search input");
      if (btn) btn.click(); else if (input) { scrollTo({ top: 0 }); input.focus(); } else location.href = "/explore.html";
      return;
    }
    const go = e.target.closest(".gt-menu a");
    if (go) {
      setOpen(false);
      // a jump within the page lands below the bar, not under it
      const id = go.getAttribute("href"); if (id?.startsWith("#")) { const t = doc.getElementById(id.slice(1)); if (t) { e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 76, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); history.replaceState(null, "", id); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); } }
    }
  });
  doc.addEventListener("click", (e) => { if (open && !e.target.closest(".gt")) setOpen(false); });
  doc.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) { setOpen(false); bar.querySelector(".gt-here")?.focus(); } });
  // a course redraws its view on each route: read the trail again once it has
  addEventListener("hashchange", () => setTimeout(draw, 350));
  new MutationObserver(() => show()).observe(doc.documentElement, { attributes: true, attributeFilter: ["class"] });
  draw();
  return bar;
}

const CSS = `
.gt{position:fixed;left:0;right:0;top:0;z-index:140;padding:calc(6px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 6px max(12px,env(safe-area-inset-left,0px));pointer-events:none}
.gt[hidden]{display:none}
.gt-in{position:relative;pointer-events:auto;display:flex;align-items:center;gap:10px;max-width:1080px;margin:0 auto;min-height:46px;padding:4px 6px 4px 8px;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--g-accent,#4641ff) 45%,transparent);background:color-mix(in srgb,var(--bg,#fff) 90%,transparent);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 3px 0 color-mix(in srgb,var(--g-accent,#4641ff) 20%,transparent),0 18px 40px -24px rgba(20,20,60,.5);animation:gt-in .28s cubic-bezier(.2,.9,.25,1.1)}
@keyframes gt-in{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
.gt-path{flex:1;min-width:0;display:flex;align-items:center;gap:2px;overflow-x:auto;scrollbar-width:none;white-space:nowrap;-webkit-mask:linear-gradient(90deg,transparent,#000 14px);mask:linear-gradient(90deg,transparent,#000 14px)}
.gt-path::-webkit-scrollbar{display:none}
.gt-path>svg{flex:none;width:14px;height:14px;color:color-mix(in srgb,var(--fg) 40%,transparent)}
.gt-s{flex:none;display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 12px;border-radius:12px;border:0;background:none;color:color-mix(in srgb,var(--fg) 72%,transparent);font:600 14px/1 var(--sans);text-decoration:none;cursor:pointer;transition:background .15s,color .15s}
.gt-s:hover{background:color-mix(in srgb,var(--g-accent,#4641ff) 10%,transparent);color:var(--fg)}
.gt-home{color:var(--g-accent,#4641ff)}
.gt-here{color:var(--fg);font-weight:750;background:color-mix(in srgb,var(--g-accent,#4641ff) 12%,transparent)}
.gt-here svg{width:15px;height:15px;transition:transform .2s}.gt-here[aria-expanded="true"] svg{transform:rotate(180deg)}
.gt-acts{display:flex;gap:4px;flex:none}
.gt-b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:0;background:none;color:var(--fg);cursor:pointer}
.gt-b:hover{background:color-mix(in srgb,var(--fg) 8%,transparent)}.gt-b svg{width:19px;height:19px}
.gt-menu{position:absolute;left:8px;top:calc(100% + 8px);width:min(360px,calc(100vw - 32px));max-height:min(60vh,440px);overflow:auto;padding:8px;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--g-accent,#4641ff) 40%,transparent);background:var(--gl-sheet,#fff);box-shadow:0 4px 0 color-mix(in srgb,var(--g-accent,#4641ff) 18%,transparent),0 30px 60px -30px rgba(20,20,60,.55);animation:gt-in .2s ease}
.gt-menu[hidden]{display:none}
.gt-menu p{margin:4px 10px 6px;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:color-mix(in srgb,var(--fg) 60%,transparent)}
.gt-menu a{display:flex;align-items:center;min-height:42px;padding:0 12px;border-radius:12px;color:var(--fg);font:600 15px/1.25 var(--sans);text-decoration:none}
.gt-sec{font-style:normal;font-weight:650;display:inline-flex;align-items:center;gap:6px;margin-left:4px;padding-left:10px;border-left:1.5px solid color-mix(in srgb,var(--fg) 18%,transparent);color:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 85%,var(--fg))}
.gt-sec[hidden]{display:none}
:root[data-theme="dark"] .gt-sec{color:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 50%,#fff)}
.gt-sec::before{content:"";width:8px;height:8px;border-radius:3px;background:var(--sk,var(--g-accent,#4641ff))}
.gt-menu p+a,.gt-menu a+p{margin-top:2px}.gt-menu a+p{padding-top:8px;border-top:1px solid color-mix(in srgb,var(--fg) 10%,transparent)}
.gt-menu a i{width:8px;height:8px;border-radius:3px;margin-right:10px;flex:none;background:color-mix(in srgb,var(--fg) 22%,transparent)}
.gt-menu a[style] i{background:var(--sk)}
.gt-menu a[aria-current]{background:color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 13%,transparent);font-weight:750}.gt-menu a[aria-current] i{box-shadow:0 0 0 3px color-mix(in srgb,var(--sk,var(--g-accent,#4641ff)) 30%,transparent)}
.gt-menu a:hover,.gt-menu a:focus-visible{background:color-mix(in srgb,var(--g-accent,#4641ff) 10%,transparent);outline:none}
.gt-prog{position:absolute;left:22px;right:22px;bottom:-1.5px;height:3px;border-radius:3px;background:linear-gradient(90deg,#4641ff,#d63384,#ff7a2f);transform-origin:left;transform:scaleX(0)}
.gt :is(a,button):focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:2px}
@media (max-width:700px){.gt-here:has(.gt-sec:not([hidden]))>span{max-width:34vw;overflow:hidden;text-overflow:ellipsis}.gt-in{min-height:44px;padding:3px 4px 3px 6px}.gt-s{padding:0 10px;font-size:13.5px}.gt-b[data-gt-top]{display:none}.gt-menu{left:0}}
@media (prefers-reduced-motion:reduce){.gt-in,.gt-menu{animation:none}.gt-s,.gt-here svg{transition:none}}
:root[data-a-contrast="high"] .gt-in{background:var(--bg);border-color:var(--fg);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
@media print{.gt{display:none}}
`;
