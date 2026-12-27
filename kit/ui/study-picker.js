// "What are you studying?": the one question that gets a student to their own specification in three taps.
//   Level (GCSE, A level, Scottish, International…) → Subject → the exact specification, grouped by exam board.
// Choosing one saves it to the student's courses on this device (kit/core/studying.js) and opens its page in
// Pathways (explore.html#/spec/<id>): its topics, the lessons for each, and the way to start.
//
//   mountStudyPicker(el, { compact })   draws into el; the first step needs nothing loaded, the catalogue loads when a
//                                       level is chosen (it's about 300 KB, so the home page doesn't pay for it up front)
//   pickerOptions(g, { level, subject }) the choices at a step (pure; tests/study-picker.test.mjs)
import { LEVELS } from "../curriculum/levels.js";
import { studying, choose, forget } from "../core/studying.js";
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";


const specHref = (key) => `/explore.html#/spec/${encodeURIComponent(key)}`;
let graphP = null;
const loadGraph = () => (graphP ||= import("../curriculum/graph.js").then((m) => ({ g: m.buildGraph({ courses: [] }), m })));
const subjectsP = import("../curriculum/subjects.js").catch(() => null);

/** the specifications of a level (all subjects), each a graph spec node */
const specsAt = (g, level) => [...g.nodes.values()].filter((n) => n.kind === "spec" && (n.level || g.get(`qualification:${n.qualKey}`)?.level) === level);

/** the choices at a step: subjects of a level, or a level and subject's specifications grouped by board (pure) */
export function pickerOptions(g, { level, subject = null }) {
  const specs = specsAt(g, level);
  if (!subject) {
    const by = new Map();
    for (const s of specs) { if (!s.subjectKey) continue; by.set(s.subjectKey, (by.get(s.subjectKey) || 0) + 1); }
    return [...by].map(([key, count]) => { const n = g.get(`subject:${key}`); return { key, name: n?.name || key, count, onGradify: !n?.noCourse }; })
      .sort((a, b) => Number(b.onGradify) - Number(a.onGradify) || a.name.localeCompare(b.name));
  }
  const by = new Map();
  for (const s of specs.filter((x) => x.subjectKey === subject)) {
    const b = g.get(`body:${s.bodyKey}`), k = b?.key || s.bodyKey;
    if (!by.has(k)) by.set(k, { board: b?.name || k, kind: b?.bkind || "exam-board", specs: [] });
    by.get(k).specs.push({ key: s.key, name: s.name, code: s.code, years: s.cat?.years || "", qual: g.get(`qualification:${s.qualKey}`)?.name || "", linked: s.cat?.linked || (s.mastery ? 1 : 0), course: s.cat?.course || null });
  }
  const order = { "exam-board": 0, government: 1, "higher-education": 2, regulator: 3 };
  return [...by.values()].sort((a, b) => order[a.kind] - order[b.kind] || a.board.localeCompare(b.board));
}

// each level's icon and colour on the first step (knowt-style tiles; the word carries the meaning, the colour only helps)
const LOOK = { gcse: ["pencil", "#4641ff"], "a-level": ["book", "#c2338f"], scotland: ["landmark", "#0a7fa8"], international: ["globe", "#0f8a5f"],
  vocational: ["cog", "#c2570c"], university: ["cap", "#7a3fd1"], professional: ["briefcase", "#a8650a"], school: ["backpack", "#d13b4c"] };

const CSS = `
.sp{border:1.5px solid var(--line-strong,var(--line,#ddd));border-radius:12px;padding:18px;background:rgba(var(--surface-rgb,255,255,255),.92);text-align:left;margin:0 0 20px}
.sp h2{margin:0 0 4px;font-size:clamp(20px,4.6vw,26px);letter-spacing:-.01em}
.sp>p{margin:0 0 12px;color:var(--mute,#666);font-size:15px}
.sp-mine{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.sp-mine a{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 6px 0 14px;border-radius:12px;background:var(--a,#4641ff);color:#fff;text-decoration:none;font:600 14px var(--sans,inherit)}
.sp-mine button{border:0;background:rgba(255,255,255,.22);color:#fff;width:28px;height:28px;border-radius:99px;cursor:pointer;font-size:15px;line-height:1}
.sp-crumbs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 10px;font-size:14px;color:var(--mute,#666)}
.sp-crumbs button{border:0;background:none;padding:6px 2px;color:var(--fg,#111);text-decoration:underline;cursor:pointer;font:inherit}
.sp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:8px}
.sp-opt{display:grid;gap:2px;text-align:left;min-height:52px;padding:10px 14px;border-radius:12px;border:1.5px solid var(--line,#ddd);background:rgba(var(--ink-rgb,0,0,0),.025);color:var(--fg,#111);cursor:pointer;font:inherit;text-decoration:none}
.sp-opt:hover,.sp-opt:focus-visible{border-color:var(--a,#4641ff);outline:none}
.sp-opt:focus-visible{box-shadow:0 0 0 3px rgba(70,65,255,.35)}
.sp-opt b{font-size:15px}.sp-opt small{color:var(--mute,#666);font-size:13px}
.sp-tag{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:99px;background:rgba(106,168,79,.16);color:#3d7a2a;font:600 11px var(--sans,inherit);vertical-align:1px}
.sp-board{margin:14px 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:var(--mute,#666)}
.sp-find{width:100%;min-height:44px;margin:0 0 10px;padding:0 14px;border-radius:12px;border:1.5px solid var(--line,#ddd);background:transparent;color:var(--fg,#111);font:inherit}
.sp-more{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin:14px 0 0;font-size:14px}.sp-more a{display:inline-flex;align-items:center;min-height:24px;padding:2px 0}
.sp-more a{color:var(--fg,#111)}
.sp-wait{color:var(--mute,#666);font-size:14px;padding:8px 0}
:root[data-theme="dark"] .sp-tag{color:#9fd88a}
.sp-opt{background:rgb(var(--surface-rgb,255,255,255));border-width:1px;box-shadow:0 2px 0 var(--gl-line-ledge,rgba(0,0,0,.08));transition:transform .15s,border-color .15s,box-shadow .15s}
.sp-opt:hover,.sp-opt:focus-visible{border-color:var(--k,var(--a,#4641ff));transform:translateY(-2px);box-shadow:0 4px 0 color-mix(in srgb,var(--k,#4641ff) 35%,transparent)}
.sp-opt:active{transform:translateY(1px);box-shadow:0 0 0 transparent}
.sp-lv{grid-template-columns:44px 1fr;grid-template-rows:auto auto;column-gap:12px;align-items:center;min-height:76px;padding:14px 16px}
.sp-lv .sp-ic{grid-row:1/3;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;color:var(--k);background:color-mix(in srgb,var(--k) 13%,transparent)}
.sp-lv .sp-ic svg{width:22px;height:22px}
.sp-lv b{align-self:end;font-size:16px;font-weight:650}.sp-lv small{align-self:start}
:root[data-theme="dark"] .sp-lv .sp-ic{color:color-mix(in srgb,var(--k) 55%,#fff);background:color-mix(in srgb,var(--k) 26%,transparent)}
.sp-browse{gap:8px 10px;margin-top:26px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--fg,#111) 8%,transparent)}.sp-browse span{margin-right:4px;color:var(--mute,#555);font-size:13.5px;font-weight:600}
.sp-browse a{min-height:34px;padding:0 13px;border-radius:12px;background:color-mix(in srgb,var(--g-accent,#4641ff) 9%,transparent);color:color-mix(in srgb,var(--g-accent,#4641ff) 82%,#111);font-size:13.5px;font-weight:650;text-decoration:none;transition:background .15s,transform .15s}
.sp-browse a:hover{background:color-mix(in srgb,var(--g-accent,#4641ff) 16%,transparent);transform:translateY(-1px)}.sp-browse a:active{transform:translateY(1px)}
.sp-browse a:focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:2px}
.sp-browse a:nth-of-type(2){background:color-mix(in srgb,#0f8a6b 11%,transparent);color:#0b6b53}.sp-browse a:nth-of-type(3){background:color-mix(in srgb,#c4490a 11%,transparent);color:#9a3a08}.sp-browse a:nth-of-type(4){background:color-mix(in srgb,#c22a63 10%,transparent);color:#a3204f}
:root[data-theme="dark"] .sp-browse a{color:#c9c7ff}:root[data-theme="dark"] .sp-browse a:nth-of-type(2){color:#7fe0c3}:root[data-theme="dark"] .sp-browse a:nth-of-type(3){color:#ffb48a}:root[data-theme="dark"] .sp-browse a:nth-of-type(4){color:#ff9cc0}
@media (prefers-reduced-motion:reduce){.sp-browse a{transition:none}.sp-browse a:hover,.sp-browse a:active{transform:none}}
@media (min-width:900px){.sp-pane>.sp-grid:has(.sp-lv){grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px}}
@media (max-width:640px){.sp-pane>.sp-grid:has(.sp-lv){grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:8px}.sp-lv{grid-template-columns:1fr;grid-template-rows:auto;row-gap:6px;align-items:start;min-height:0;padding:12px}.sp-lv .sp-ic{grid-row:auto;width:34px;height:34px;border-radius:10px}.sp-lv .sp-ic svg{width:18px;height:18px}.sp-lv b{font-size:15px;line-height:1.2}.sp-lv small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:12.5px;line-height:1.35}}
@media (max-width:640px){.sp-lv{grid-template-columns:28px 1fr;align-items:center;column-gap:10px;min-height:52px;padding:8px 12px}.sp-lv .sp-ic{width:28px;height:28px;border-radius:8px}.sp-lv .sp-ic svg{width:16px;height:16px}.sp-lv b{align-self:center;font-size:14.5px}.sp-lv small{display:none}}
@media (prefers-reduced-motion:reduce){.sp-opt{transition:none}.sp-opt:hover,.sp-opt:active{transform:none}}`;

export function mountStudyPicker(el, { title = "What are you studying?", sub = "Pick your level, subject and exam board to see exactly what's on your specification, and the lessons for each part.", more = true } = {}) {
  if (!el) return;
  if (!document.getElementById("sp-css")) { const st = document.createElement("style"); st.id = "sp-css"; st.textContent = CSS; document.head.append(st); }
  let level = null, subject = null, subjectName = "";
  const mine = () => { const list = studying(); return list.length ? `<div class="sp-mine" aria-label="Your courses">${list.map((x) => `<a href="${esc(specHref(x.spec))}">${esc(x.name)}<button type="button" data-forget="${esc(x.spec)}" aria-label="Remove ${esc(x.name)} from your courses">×</button></a>`).join("")}</div>` : ""; };
  const crumbs = () => level ? `<nav class="sp-crumbs" aria-label="Your choices"><button type="button" data-to="levels">All levels</button>›${subject ? `<button type="button" data-to="subjects">${esc(LEVELS.find((l) => l.key === level).name)}</button>›<span aria-current="step">${esc(subjectName)}</span>` : `<span aria-current="step">${esc(LEVELS.find((l) => l.key === level).name)}</span>`}</nav>` : "";
  const moreHtml = more ? `<p class="sp-more sp-browse"><span>Or browse</span><a href="/explore.html#/subjects">By subject</a><a href="/explore.html#/boards">By exam board</a><a href="/explore.html#/countries">By country</a><a href="/explore.html#/pathways">Everything</a></p>` : "";
  const frame = (inner, step) => {
    el.innerHTML = `<section class="sp" aria-labelledby="sp-h"><h2 id="sp-h">${esc(title)}</h2><p>${esc(sub)}</p>${mine()}${crumbs()}<div class="sp-pane" aria-live="polite" data-step="${step}">${inner}</div>${moreHtml}</section>`;
    el.querySelectorAll("[data-forget]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); forget(b.dataset.forget); draw(); }));
    el.querySelectorAll("[data-to]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.to === "levels") level = null; subject = null; draw(true); }));
  };
  const focusPane = () => el.querySelector(".sp-pane .sp-opt, .sp-pane input")?.focus({ preventScroll: true });
  async function draw(moved = false) {
    if (!level) {
      frame(`<div class="sp-grid">${LEVELS.map((l) => `<button type="button" class="sp-opt sp-lv" data-level="${l.key}" style="--k:${(LOOK[l.key] || ["", "#4641ff"])[1]}">${LOOK[l.key] ? `<span class="sp-ic">${icon(LOOK[l.key][0])}</span>` : ""}<b>${esc(l.name)}</b><small>${esc(l.sub)}</small></button>`).join("")}</div>`, "level");
      el.querySelectorAll("[data-level]").forEach((b) => b.addEventListener("click", () => { level = b.dataset.level; draw(true); }));
      // warm the catalogue as soon as the student shows interest
      el.querySelector(".sp-grid").addEventListener("pointerover", () => loadGraph(), { once: true });
      if (moved) focusPane();
      return;
    }
    if (!subject) frame(`<p class="sp-wait">Loading subjects…</p>`, "subject");
    const { g } = await loadGraph();
    if (!subject) {
      const opts = pickerOptions(g, { level });
      frame(`${opts.length > 12 ? `<label class="sr-only" for="sp-find">Find a subject</label><input id="sp-find" class="sp-find" type="search" placeholder="Find a subject" autocomplete="off">` : ""}
        <div class="sp-grid">${opts.map((o) => `<button type="button" class="sp-opt" data-subject="${esc(o.key)}" data-name="${esc(o.name)}"><b>${esc(o.name)}${o.onGradify ? '<span class="sp-tag">Gradify course</span>' : ""}</b><small>${o.count} specification${o.count === 1 ? "" : "s"}</small></button>`).join("")}</div>`, "subject");
      el.querySelector("#sp-find")?.addEventListener("input", (e) => { const q = e.target.value.trim().toLowerCase(); el.querySelectorAll("[data-subject]").forEach((b) => { b.hidden = q && !b.dataset.name.toLowerCase().includes(q); }); });
      el.querySelectorAll("[data-subject]").forEach((b) => b.addEventListener("click", () => { subject = b.dataset.subject; subjectName = b.dataset.name; draw(true); }));
      if (moved) focusPane();
      return;
    }
    const groups = pickerOptions(g, { level, subject }), { subjectById } = (await subjectsP) || {};
    frame(`${groups.map((gr) => `<h3 class="sp-board">${esc(gr.board)}</h3><div class="sp-grid">${gr.specs.map((s) => `<a class="sp-opt" href="${esc(specHref(s.key))}" data-spec="${esc(s.key)}"><b>${esc(s.name)}${s.linked ? '<span class="sp-tag">Lessons matched</span>' : ""}</b><small>${esc([s.code && `Code ${s.code}`, s.years].filter(Boolean).join(" · "))}</small></a>`).join("")}</div>`).join("")}
      <p class="sp-more">Not sure which board? Your teacher or the front of a past paper will say. <a href="/explore.html#/subject/${esc(subject)}">Compare every ${esc(subjectName)} specification</a></p>`, "spec");
    el.querySelectorAll("[data-spec]").forEach((a) => a.addEventListener("click", () => {
      const s = g.get(`spec:${a.dataset.spec}`); if (!s) return;
      const course = s.cat?.course || subjectById?.(s.subjectKey)?.courses?.[0] || null;
      choose({ spec: s.key, name: s.name, board: s.bodyKey, qual: s.qualKey, level, subject: s.subjectKey, course, cat: s.cat?.sections ? s.cat.id : null });
    }));
    if (moved) focusPane();
  }
  draw();
  addEventListener("gradify:studying", () => { const m = el.querySelector(".sp-mine"), fresh = mine(); if (m) m.outerHTML = fresh || ""; });
}
