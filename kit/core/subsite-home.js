// Draws the rest of a sub-site's homepage, below its opening section, from site-content.js.
//   import { renderHome } from "../kit/core/subsite-home.js"; renderHome(el, "MedGradify");
import { esc } from "./text.js";
import { SITES, nameHtml, accentOf, pathOf } from "./site.js";
import { KINDS, SITES_CONTENT } from "./site-content.js";
import { icon } from "./icons.js";
import { ink } from "./colour.js";
import { applyHarmony } from "./harmony.js";
import { modelOf } from "../models/index.js";
import { applyPrefs } from "../data/profile.js";
import { trackView } from "./analytics.js";
import { art, artFor, heroArt } from "../ui/art.js";
import { hydrate as glassIcons, cluster as glassCluster } from "./glass-icons.js";
import { mountContinue } from "./continue.js";
// the Blender preview renders of a model, at the widths scripts/blender/encode-previews.mjs makes
const pv = (model, type) => [960, 1920, 3840].map((w) => `../kit/models/previews/${model.file.replace(".js", "")}-${w}.${type} ${w}w`).join(", ");
applyPrefs();
const DIMS = {
  default: ["Recall", "Explanation", "Application", "Confidence", "Retention"],
  kids: ["Remembers it", "Can explain it", "Can use it", "Feels sure", "Still knows it"],
};
const LEVELS = [["mastered", "Mastered"], ["strong", "Strong"], ["fading", "Fading"], ["learning", "Learning"]];

// A topic card opens that topic: a course unit, a lesson, a specific tool, or another Gradify site's course
// (kit/core/site-content.js, third field). A topic with no real destination yet (null) is shown, not linked: it never
// falls back to the generic app. tests/topic-cards.test.mjs keeps every destination real.
function topicCard(t, d, href) {
  const inner = `<span class="sm-tico" data-g3d="${esc(`${t} ${d}`)}" data-g3d-size="54" data-g3d-unique></span><b>${esc(t)}</b><span>${esc(d)}</span>`;
  return href ? `<a class="sm-topic glass" href="${esc(href)}">${inner}<span class="go" aria-hidden="true">→</span></a>` : `<div class="sm-topic glass static">${inner}</div>`;
}

export function renderHome(el, siteName) {
  const site = SITES.find((s) => s.n === siteName), c = SITES_CONTENT[siteName];
  if (!site || !c) return;
  trackView(site.n);
  // every site colours its page from its brand colour's harmonies (harmony: false in kit/core/sites.js opts one out)
  if (site.harmony !== false) applyHarmony(document.body, `#${site.c}`);
  // the footer (Privacy, Terms and the rest) is written into every page: scripts/sync-headers.mjs
  const k = KINDS[c.kind], model = modelOf(siteName);
  const who = (site.who || "learners").replace(/^./, (x) => x.toLowerCase());
  const fill = (t) => esc(t).replaceAll("{site}", site.n).replaceAll("{who}", esc(who)).replaceAll("{exams}", esc(c.exams || "your exams")).replaceAll("{topic}", esc(c.topics[0][0]));
  const fillName = (t) => fill(t).replaceAll(esc(site.n), nameHtml(site));
  const accent = accentOf(site);
  // the course banner carries the site's hero drawing (kit/ui/art.js), in white ink on the banner's own colour
  document.querySelectorAll(".sub-course:not([data-art])").forEach((b) => { b.dataset.art = "1"; b.insertAdjacentHTML("beforeend", heroArt(`${siteName} ${b.querySelector("b")?.textContent || ""}`, { cls: "sc-art", accent: "#ffffff" })); });
  const dims = DIMS[c.kind === "kids" ? "kids" : "default"], values = [88, 72, 61, 80, 54];
  const section = (id, title, sub, body) => `<section class="sm-sec" id="${id}"><div class="sm-head"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>${body}</section>`;
  document.body.classList.add(`kind-${c.kind}`);
  statusNotice(site);

  el.innerHTML = [
    // where the learner left off in this site's courses (kit/core/continue.js); hidden until they've started one
    `<section class="sm-continue" hidden></section>`,
    // the subject's 3D icon set, floating (kit/core/glass-icons.js)
    `<section class="sm-iconbar" aria-hidden="true"><div class="g3d-cluster sm-cluster"></div></section>`,
    section("how", fill(k.stepsTitle), "", `<ol class="sm-steps" tabindex="0" aria-label="${fill(k.stepsTitle)}">${(() => { const used = new Set(); return k.steps.map(([t, d]) => { let a = artFor(`${t} ${d}`, ""); if (!a || used.has(a)) a = ["lesson", "cards", "progress", "path", "plan", "target"].find((x) => !used.has(x)); used.add(a); return a; }); })().map((a, i) => [a, ...k.steps[i]]).map(([a, t, d], i) => `<li class="glass">${art(a, { cls: "sm-art" })}<em>${i + 1}</em><b>${fill(t)}</b><p>${fill(d)}</p></li>`).join("")}</ol>`),

    // sites with a 3D model get a section for it
    model ? `<section class="sm-sec sm-3d glass"><div><span class="sm-kicker">New · 3D model</span><h2>${esc(model.title)}</h2><p>${esc(model.blurb)}</p><div class="sub-ctas"><a class="btn btn-light lg" href="3d.html"><span>Open ${esc(model.nav)}</span> <span aria-hidden="true">→</span></a></div></div><a class="sm-3d-art" href="3d.html" aria-label="Open the 3D model"><picture><source type="image/avif" srcset="${pv(model, "avif")}" sizes="(max-width: 760px) 100vw, 50vw"><img src="../kit/models/previews/${model.file.replace(".js", ".webp")}" srcset="${pv(model, "webp")}" sizes="(max-width: 760px) 100vw, 50vw" alt="" loading="lazy" decoding="async"></picture><span></span></a></section>` : "",

    section("topics", fill(k.topicsTitle), fill(k.topicsSub), `<div class="sm-topics">${c.topics.map(([t, d, href]) => topicCard(t, d, href)).join("")}</div>`),

    section("features", fillName(k.featuresTitle), "", `<div class="sm-features">${k.features.map(([i, t, d]) => `<article class="sm-feature glass"><span class="sm-ico">${icon(i)}</span><b>${fill(t)}</b><p>${fill(d)}</p></article>`).join("")}</div>`),

    section("progress", fill(k.progressTitle), fill(k.progressSub), `<div class="sm-progress">
      <article class="sm-profile glass">
        <div class="sm-p-top"><div><span class="sm-kicker">Example topic</span><b>${esc(c.topics[0][0])}</b></div><span class="sm-ring" style="--p:${71}"><b>71%</b></span></div>
        <ul>${dims.map((d, i) => `<li><span>${d}</span><em>${values[i]}%</em><i><b style="width:${values[i]}%"></b></i></li>`).join("")}</ul>
        <p class="sm-next"><b>Next:</b> ${c.kind === "kids" ? "one more go tomorrow to make it stick." : "review before you forget. Retention is slipping."}</p>
      </article>
      <ul class="sm-levels">${c.topics.slice(1, 5).map(([t], i) => `<li class="glass"><b>${esc(t)}</b><span class="sm-pill ${LEVELS[i][0]}">${c.kind === "kids" ? ["Secure", "Nearly there", "Needs another go", "Just started"][i] : LEVELS[i][1]}</span></li>`).join("")}</ul>
    </div>`),

    section("day", fillName(k.dayTitle), "", `<ol class="sm-day">${k.day.map(([t, h, d]) => `<li><time>${esc(t)}</time><b>${esc(h)}</b><p>${esc(d)}</p></li>`).join("")}</ol>`),

    section("faq", "Questions", "", `<div class="sm-faq">${k.faq.map(([q, a], i) => `<details class="glass"${i === 0 ? " open" : ""}><summary>${fill(q)}</summary><p>${fill(a)}</p></details>`).join("")}</div>`),

    `<section class="sm-cta glass"><h2>${fill(k.ctaTitle)}</h2><p>${fill(k.ctaSub)}</p><div class="sub-ctas"><a class="btn btn-light lg" href="app.html"><span>Start free</span> <span aria-hidden="true">→</span></a><a class="btn btn-ghost lg" href="/"><span>Explore Gradify</span></a></div></section>`,
  ].join("");
  mountContinue(el.querySelector(".sm-continue"), { site: site.n });
  // the header's search (⌘K or "/", this site's courses first) is mounted with the header itself: kit/core/subheader.js
  glassIcons(el, site.n).catch(() => {});
  glassCluster(el.querySelector(".sm-cluster"), site.n, { count: 10, size: 72 }).catch(() => {});
  el.style.setProperty("--accent", accent);
  el.style.setProperty("--accent-ink", ink(site.c));
}

// Say plainly what works here today. A "coming soon" site has a branded page and the shared notes tools,
// but no course of its own yet, so its main button mustn't promise subject learning it can't give.
const LIVE_COURSES = () => SITES.filter((x) => x.status === "live");
export function statusNotice(site) {
  if (!site || !["soon", "beta"].includes(site.status)) return;
  const hero = document.querySelector(".sub-hero > div"); if (!hero || hero.querySelector(".sub-status")) return;
  const note = document.createElement("p"); note.className = `sub-status is-${site.status}`; note.setAttribute("role", "note");
  if (site.status === "soon") {
    const others = LIVE_COURSES().map((x) => `<a href="${pathOf(x)}">${esc(x.n)}</a>`).join(", ");
    note.innerHTML = `<b>Coming soon.</b> ${esc(site.n)}'s own course isn't built yet. What works here today is the Gradify notes tools: add your own notes and turn them into flashcards and practice questions. Courses you can take now: ${others}.`;
    const cta = document.querySelector(".sub-ctas .btn-light span"); if (cta) cta.textContent = "Try the notes tools";
  } else note.innerHTML = `<b>Beta.</b> ${esc(site.n)} is usable but still being written: some lessons and features aren't finished yet.`;
  hero.prepend(note);
}
