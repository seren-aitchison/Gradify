// A lesson, laid out: layers of lesson-wide text with figures between them (Brilliant, Coursera and Save My Exams in
// spirit, apple.com in finish). Used by the course's lessons (kit/course/course.js) and the free revision-note pages
// (/lessons/…, assets/seo.js); styles in kit/styles/lesson-layout.css, which this loads itself.
//
// Every section has one fixed shape: its opening text, full width; its figure, full width; the rest of its text; then
// its callouts (common mistake, worked example), each full width. The lesson's one key idea opens the lesson.
//
// The figure is the lesson's own drawn diagram when the section has one (kit/diagrams, placed by D: lines). Otherwise
// one is drawn only for what has a true shape in the section's own words, never a template filled with its text:
//   venn      a section headed "X and Y" that says what both share: two overlapping circles
//   timeline  two or more dates: each year on a line, with what happened
//   scale     a measured quantity ("0.5–5 µm", "20 minutes"): the range marked on a logarithmic ruler
//   share     a proportion or percentage ("half", "40%"): a ring filled to that share
// A list of "**Term**: meaning" becomes cards, unless the section's own diagram already labels them. Each drawing has
// a wide and a narrow version, so labels stay readable on a phone. Text is moved, never copied or removed, so
// highlights, Listen, Find and section links still see it.
import { esc } from "../core/text.js";

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const cut = (s, n) => { s = clean(s); if (s.length <= n) return s; const c = s.slice(0, n + 1).replace(/\s+\S*$/, ""); return `${(c.length > n * 0.5 ? c : s.slice(0, n)).replace(/[,;:.\s]+$/, "")}…`; };
const sentences = (t) => clean(t).split(/(?<=[a-z0-9)%\]][.!?])\s+(?=[A-Z(])/).map((s) => s.trim()).filter((s) => s.length > 12);
const gist = (x, n = 64) => cut(clean(x).split(/[:;]\s|,\s(?=which|so |because|but |and so|while )|\s[—–]\s/)[0].replace(/[.]+$/, ""), n);
const YEAR = /\b(1[5-9]\d\d|20\d\d)\b/g, PCT = /\b(\d{1,3}(?:\.\d+)?)\s?%/, FRACTION = /\b(half|a third|two[- ]thirds|a quarter|three[- ]quarters)\b/i;
const SHARE = { half: 0.5, "a third": 1 / 3, "two thirds": 2 / 3, "two-thirds": 2 / 3, "a quarter": 0.25, "three quarters": 0.75, "three-quarters": 0.75 };
const QTY = /(\d[\d,]*(?:\.\d+)?)(?:\s?[–-]\s?(\d[\d,]*(?:\.\d+)?))?\s?(µm|μm|nm|mm|cm|km|kg|mg|g|minutes?|hours?|seconds?|days|years)\b/;
const UNIT = { minute: "min", minutes: "min", hour: "h", hours: "h", second: "s", seconds: "s", "μm": "µm" };
const PAL = ["#5e5ce6", "#ff2d55", "#ff9500", "#30b350", "#007aff", "#af52de", "#c93400", "#0a8f8f"];

let styled = false;
function ensureStyles() {
  if (styled || typeof document === "undefined") return; styled = true;
  if (document.querySelector("link[data-lesson-layout]")) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.lessonLayout = "";
  l.href = new URL("../styles/lesson-layout.css", import.meta.url).href; document.head.append(l);
}

// ---------- SVG drawing ----------
// a label as lines of about w characters (at most max lines; the last ends in … if there was more)
function wrap(s, w, max = 3) {
  const words = clean(s).split(" "), out = [""]; let i = 0;
  for (; i < words.length; i++) { const nx = out.at(-1) ? `${out.at(-1)} ${words[i]}` : words[i]; if (out.at(-1) && nx.length > w) { if (out.length >= max) break; out.push(words[i]); } else out[out.length - 1] = nx; }
  if (i < words.length) out[out.length - 1] = `${out.at(-1).replace(/[.,;:…]+$/, "")}…`;
  return out;
}
const T = (x, y, s, { w = 20, max = 3, size = 14, weight = 500, anchor = "middle", cls = "", lh = 1.25 } = {}) => {
  const ls = wrap(s, w, max), dy = size * lh, y0 = y - ((ls.length - 1) * dy) / 2;
  return `<text x="${x}" y="${y0.toFixed(1)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="middle"${cls ? ` class="${cls}"` : ""}>${ls.map((l, i) => `<tspan x="${x}" dy="${i ? dy.toFixed(1) : 0}">${esc(l)}</tspan>`).join("")}</text>`;
};
const svg = (w, h, body, label, cls) => `<svg class="ll-svg ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="inherit">${body}</svg>`;
const pair = (wide, narrow) => wide + narrow;   // CSS shows one: .ll-w above 640px, .ll-n below

// scale: a measured range on a logarithmic ruler (powers of ten of its own unit)
function scaleSvg(lo, hi, unit, sentence) {
  const a = Math.log10(lo), b = Math.log10(hi), lbl = `Scale: ${lo === hi ? lo : `${lo} to ${hi}`} ${unit}. ${sentence}`;
  const fmt = (p) => { const v = 10 ** p; return v >= 1 ? v.toLocaleString("en-GB") : String(+v.toPrecision(1)); };
  const draw = (W, d0, d1, cls) => {
    const L = 34, R = W - 34, x = (v) => L + ((Math.log10(v) - d0) / (d1 - d0)) * (R - L), H = 150;
    let s = `<line x1="${L}" y1="96" x2="${R}" y2="96" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>`;
    for (let p = d0; p <= d1; p++) {
      const px = L + ((p - d0) / (d1 - d0)) * (R - L);
      s += `<line x1="${px.toFixed(1)}" y1="88" x2="${px.toFixed(1)}" y2="104" stroke="currentColor" stroke-opacity=".45" stroke-width="1.5"/><text x="${px.toFixed(1)}" y="126" font-size="12" text-anchor="middle" class="ll-soft">${esc(fmt(p))} ${esc(unit)}</text>`;
      for (let k = 2; k < 10 && p < d1; k++) { const mx = x(k * 10 ** p); s += `<line x1="${mx.toFixed(1)}" y1="92" x2="${mx.toFixed(1)}" y2="100" stroke="currentColor" stroke-opacity=".2"/>`; }
    }
    const x0 = x(lo), x1 = Math.max(x(hi), x0 + 8), xm = (x0 + x1) / 2;
    s += `<rect x="${x0.toFixed(1)}" y="82" width="${(x1 - x0).toFixed(1)}" height="28" rx="8" class="ll-range"/>`;
    s += `<text x="${xm.toFixed(1)}" y="50" font-size="19" font-weight="750" text-anchor="middle" class="ll-cink">${esc(lo === hi ? `${lo}` : `${lo}–${hi}`)} ${esc(unit)}</text>`;
    s += `<line x1="${xm.toFixed(1)}" y1="60" x2="${xm.toFixed(1)}" y2="80" stroke="currentColor" stroke-opacity=".4"/>`;
    return svg(W, H, s, lbl, cls);
  };
  return pair(draw(720, Math.floor(a) - 2, Math.ceil(b) + 2, "ll-w"), draw(360, Math.floor(a) - 1, Math.ceil(b) + 1, "ll-n"));
}

// share: a ring filled to the proportion, the share in the middle
function shareSvg(p, label, sentence) {
  const lbl = `${label}. ${sentence}`;
  const ring = (cx, cy, r = 70) => { const C = 2 * Math.PI * r; return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".1" stroke-width="26"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" class="ll-arc" stroke-width="26" stroke-dasharray="${(C * p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/><text x="${cx}" y="${cy + 1}" font-size="30" font-weight="750" text-anchor="middle" dominant-baseline="middle">${esc(label)}</text>`; };
  return pair(svg(720, 200, `${ring(120, 100)}${T(230, 100, sentence, { w: 52, max: 4, size: 16, anchor: "start" })}`, lbl, "ll-w"),
    svg(360, 230, `${ring(180, 72, 54)}${T(180, 186, sentence, { w: 40, max: 3, size: 14.5 })}`, lbl, "ll-n"));
}

// timeline: each year on a line, what happened under it
function timelineSvg(events) {
  const es = events.slice(0, 4), lbl = `Timeline: ${es.map((e) => `${e.year}, ${e.text}`).join("; ")}`;
  const W = 720, n = es.length, gap = (W - 160) / Math.max(1, n - 1);
  let w = `<line x1="40" y1="70" x2="${W - 40}" y2="70" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/>`;
  es.forEach((e, i) => { const x = n === 1 ? W / 2 : 80 + i * gap, c = PAL[i % PAL.length]; w += `<circle cx="${x}" cy="70" r="9" fill="${c}"/><text x="${x}" y="40" font-size="18" font-weight="750" text-anchor="middle">${e.year}</text>${T(x, 124, e.text, { w: n > 2 ? 22 : 44, max: 4, size: 13 })}`; });
  let nar = `<line x1="30" y1="20" x2="30" y2="${n * 96}" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/>`;
  es.forEach((e, i) => { const y = 34 + i * 96, c = PAL[i % PAL.length]; nar += `<circle cx="30" cy="${y}" r="8" fill="${c}"/><text x="52" y="${y}" font-size="16" font-weight="750" dominant-baseline="middle">${e.year}</text>${T(52, y + 34, e.text, { w: 38, max: 3, size: 13, anchor: "start" })}`; });
  return pair(svg(W, 200, w, lbl, "ll-w"), svg(360, n * 96 + 10, nar, lbl, "ll-n"));
}

// venn: two things, and what they share
function vennSvg(a, b, both) {
  const lbl = `Venn diagram: ${a} and ${b}; both: ${both}`;
  const draw = (W, R, cls) => {
    const cy = R + 20, ax = W / 2 - R * 0.62, bx = W / 2 + R * 0.62, big = R > 100;
    return svg(W, R * 2 + 40, `<circle cx="${ax}" cy="${cy}" r="${R}" fill="${PAL[0]}" fill-opacity=".16" stroke="${PAL[0]}" stroke-width="1.6"/><circle cx="${bx}" cy="${cy}" r="${R}" fill="${PAL[1]}" fill-opacity=".16" stroke="${PAL[1]}" stroke-width="1.6"/>${T(ax - R * 0.48, cy, a, { w: 10, size: big ? 17 : 13, weight: 750 })}${T(bx + R * 0.48, cy, b, { w: 10, size: big ? 17 : 13, weight: 750 })}<text x="${W / 2}" y="${cy - R * 0.4}" font-size="11" font-weight="700" text-anchor="middle" class="ll-soft" letter-spacing=".06em">BOTH</text>${T(W / 2, cy + 6, both, { w: big ? 13 : 9, max: 4, size: big ? 13 : 9.5, weight: 600 })}`, lbl, cls);
  };
  return pair(draw(720, 130, "ll-w"), draw(360, 80, "ll-n"));
}

// ---------- reading a section ----------
const TEXT = "p, ul, ol, .lx-call, .mv-key, .co-pit, .mv-clin, .co-ex, .co-eq, blockquote, dl";
const CALL = ".lx-call, .mv-key, .co-pit, .mv-clin";
function termItems(list) {
  const items = [...list.children].filter((li) => li.matches("li"));
  const out = items.map((li) => {
    const b = li.firstElementChild, lead = li.firstChild;
    if (!b || !b.matches("b, strong") || (lead && lead !== b && clean(lead.textContent))) return null;
    let term = clean(b.textContent), rest = clean(li.textContent.slice(b.textContent.length)).replace(/^[:—–-]\s*/, "");
    // "**Microfilaments** (about 7 nm): two twisted…": the bracket belongs with the name, "Microfilaments · about 7 nm"
    const br = rest.match(/^\(([^)]{1,40})\)\s*[:—–-]?\s*/);
    if (br) { term = `${term} · ${br[1]}`; rest = rest.slice(br[0].length).replace(/^\w/, (c) => c.toUpperCase()); }
    return term.length <= 80 && rest ? { term, rest } : null;
  });
  return out.every(Boolean) ? out : null;
}
const num = (s) => Number(String(s).replace(/,/g, ""));
/** The diagram a section's own words support, or null. Exported for tests. */
export function drawFor(title, { paras = [], lists = [] } = {}) {
  const text = paras.map((p) => p.textContent).join(" "), ss = sentences(text);
  // (a list of terms becomes cards, not also a concept map: a map of the same terms round the heading told the reader
  // nothing the cards don't; a section gets a figure only from what the list doesn't already show)
  // (no "layers" or "flow" figures: stacking a paragraph's bold terms, or boxing its sentences, made a picture that
  // looked like a diagram but taught nothing true. A figure is drawn only for what has a true shape: two things and
  // what they share, dates in order, a measured range, a proportion.)
  const vs = title.match(/^(.{2,30}?) (?:and|vs\.?|versus) (.{2,30})$/i), bothS = ss.find((s) => /^Both\b/i.test(s));
  if (vs && bothS) {
    const shared = gist(bothS.replace(/^Both\s+(?:\w+\s+)?(?:are|have|use|share)\s+/i, "").replace(/,?\s+but\b.*$/i, ""), 60);
    return { kind: "venn", html: vennSvg(vs[1], vs[2].replace(/^\w/, (c) => c.toUpperCase()), shared.replace(/^\w/, (c) => c.toUpperCase())) };
  }
  const years = [];
  for (const s of ss) for (const m of s.matchAll(YEAR)) if (!years.some((y) => y.year === m[1])) years.push({ year: m[1], text: gist(s.replace(/\s*\((1[5-9]\d\d|20\d\d)\)/, ""), 70) });
  if (years.length >= 2) return { kind: "timeline", html: timelineSvg(years.sort((a, b) => a.year - b.year)) };
  const q = ss.map((s) => [s, s.match(QTY)]).find(([, m]) => m);
  if (q) { const [s, m] = q, lo = num(m[1]), hi = m[2] ? num(m[2]) : lo; if (lo > 0 && hi >= lo) return { kind: "scale", html: scaleSvg(lo, hi, UNIT[m[3]] || m[3], cut(s, 140)) }; }
  const sh = ss.map((s) => [s, s.match(PCT) || s.match(FRACTION)]).find(([, m]) => m);
  if (sh) { const [s, m] = sh, pct = m[0].includes("%"), p = pct ? num(m[1]) / 100 : SHARE[m[1].toLowerCase()]; if (p > 0 && p <= 1) return { kind: "share", html: shareSvg(p, pct ? `${num(m[1])}%` : p === 0.5 ? "½" : `${Math.round(p * 100)}%`, cut(s, 150)) }; }
  return null;
}
const KIND_NAME = { venn: "Compared", timeline: "Timeline", scale: "To scale", share: "Proportion" };


// ---------- more bullet points: a long paragraph as a lead sentence and a list ----------
// The paragraph's own words and markup (bold, links, glossary terms) are moved into the list, never rewritten.
function textPos(root, offset) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n, seen = 0, last = null;
  while ((n = w.nextNode())) { const len = n.data.length; if (seen + len >= offset) return [n, offset - seen]; seen += len; last = n; }
  return last ? [last, last.data.length] : [root, root.childNodes.length];
}
function bulletise(p) {
  const t = p.textContent, re = /(?<=[a-z0-9)%\]][.!?])\s+(?=[A-Z(])/g, cuts = [0];
  for (const m of t.matchAll(re)) cuts.push(m.index + m[0].length);
  if (cuts.length < 3 || t.length < 260 || p.querySelector("math, .katex, code, br")) return null;
  cuts.push(t.length);
  const parts = [];
  for (let i = cuts.length - 2; i >= 0; i--) {
    const r = document.createRange(), [a, ao] = textPos(p, cuts[i]), [b, bo] = textPos(p, cuts[i + 1]);
    r.setStart(a, ao); r.setEnd(b, bo); parts.unshift(r.extractContents());
  }
  const lead = document.createElement("p"); lead.className = "ll-lead"; lead.append(parts[0]);
  const ul = document.createElement("ul"); ul.className = "ll-points";
  for (const f of parts.slice(1)) { const li = document.createElement("li"); li.append(f); if (clean(li.textContent)) ul.append(li); }
  p.replaceWith(lead, ul);
  return [lead, ul];
}
// a worked example's working, folded under its question ("Show the working"), where the page doesn't already
// reveal it a step at a time
function foldWorking(ex) {
  if (ex.dataset.stepsWired || ex.querySelector("details")) return;
  const ol = ex.querySelector(".lx-b > ol"); if (!ol) return;
  const d = document.createElement("details"); d.className = "ll-working";
  d.innerHTML = `<summary>Show the working <small>${ol.children.length} step${ol.children.length === 1 ? "" : "s"}</small></summary>`;
  ol.before(d); d.append(ol);
}
// the long tail of a section (what comes after its band) folds into "More on …", so the page reads as its key text
// and its boxes, with the rest a tap away (a jump or a search into it opens it)
function foldTail(sec, title, text, from) {
  const tail = text.slice(from).filter((x) => x.isConnected);
  if (!tail.length || words(tail) < 40 || words(text) < 80) return;
  const d = document.createElement("details"); d.className = "ll-more";
  d.innerHTML = `<summary><span class="ll-ft"><b>More on ${esc(title.charAt(0).toLowerCase() + title.slice(1))}</b><small>${Math.max(1, Math.round(words(tail) / 200))} min read · ${tail.length} part${tail.length === 1 ? "" : "s"}</small></span><i class="ll-chev" aria-hidden="true"></i></summary>`;
  tail[0].before(d); d.append(...tail);
}
const words = (els) => els.reduce((a, e) => a + (e.textContent.match(/\S+/g) || []).length, 0);

// ---------- files: the lesson to keep ----------
/** A "Files" panel: the notes as Markdown, the flashcards as CSV (Anki and Quizlet import it), every diagram as an
 *  SVG, and print or save as PDF. `notes` is the element holding the lesson's text; `cards` are [question, answer]. */
export function filesPanel({ title = "Lesson", notes = null, cards = [], figures = [] } = {}) {
  ensureStyles();
  const slug = clean(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lesson";
  const md = () => {
    const out = [`# ${clean(title)}`, ""];
    for (const el of notes?.querySelectorAll("h2, h3, p, li, dt, dd") || []) {
      if (el.closest("figure, .ll-band svg, nav, button, summary, .gx-stepbar, [hidden]")) continue;
      const tx = clean(el.textContent); if (!tx) continue;
      if (/^H[23]$/.test(el.tagName)) out.push("", `## ${tx}`, ""); else if (el.tagName === "LI") out.push(`- ${tx}`); else if (el.tagName === "DT") out.push(`**${tx}**`); else out.push(tx, "");
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n");
  };
  const csv = () => cards.map(([q, a]) => [q, a].map((x) => `"${clean(x).replace(/"/g, '""')}"`).join(",")).join("\n");
  const items = [
    notes ? { k: "notes", icon: "MD", label: "Revision notes", sub: "Every section, as a Markdown file", file: `${slug}-notes.md`, type: "text/markdown", make: md } : null,
    cards.length ? { k: "cards", icon: "CSV", label: "Flashcards", sub: `${cards.length} card${cards.length === 1 ? "" : "s"} · imports into Anki and Quizlet`, file: `${slug}-flashcards.csv`, type: "text/csv", make: csv } : null,
    ...figures.map((f, i) => ({ k: `fig${i}`, icon: "SVG", label: f.title, sub: "Diagram · scalable picture", file: `${slug}-${i + 1}.svg`, href: f.href, type: "image/svg+xml", make: f.make })),
    { k: "print", icon: "PDF", label: "Print or save as PDF", sub: "The lesson, laid out for paper", print: true },
  ].filter(Boolean);
  const d = document.createElement("details"); d.className = "ll-files";
  d.innerHTML = `<summary><span class="ll-ft"><b>Files</b><small>${items.length} to download: notes, flashcards, diagrams</small></span><i class="ll-chev" aria-hidden="true"></i></summary>
    <ul class="ll-filelist">${items.map((x) => `<li><span class="ll-ftype" aria-hidden="true">${x.icon}</span><span class="ll-fname"><b>${esc(x.label)}</b><small>${esc(x.sub)}</small></span>${x.href ? `<a class="ll-fget" href="${esc(x.href)}" download="${esc(x.file)}">Download<span class="sr-only"> ${esc(x.label)}</span></a>` : `<button type="button" class="ll-fget" data-file="${x.k}">${x.print ? "Print" : "Download"}<span class="sr-only"> ${esc(x.label)}</span></button>`}</li>`).join("")}</ul>`;
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-file]"); if (!b) return;
    const x = items.find((i) => i.k === b.dataset.file); if (!x) return;
    if (x.print) { print(); return; }
    const url = URL.createObjectURL(new Blob([x.make()], { type: `${x.type};charset=utf-8` }));
    const a = document.createElement("a"); a.href = url; a.download = x.file; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
  return d;
}
/** The diagrams on a laid-out page, for filesPanel: a lesson's own drawn diagrams by link, the drawn ones as SVG. */
export function figuresOf(root) {
  return [...root.querySelectorAll(".ll-figbox")].map((box) => {
    const img = box.querySelector("figure.lesson-dg :is(img, svg)"), vx = box.querySelector("figure.vx"), cap = clean((box.querySelector("figcaption > b") || box.querySelector("figcaption"))?.textContent || "Diagram");
    if (img) { const src = box.querySelector("figure.lesson-dg")?.dataset.src || img.getAttribute("src"); if (src) return { title: cut(cap.replace(/\.$/, ""), 60), href: src }; }
    if (vx?.dataset.dg) return { title: cut(cap.replace(/\.$/, ""), 60), href: `/kit/diagrams/svg/${vx.dataset.dg}.wide.svg` };
    const svgEl = box.querySelector(".ll-svg.ll-w"); if (!svgEl) return null;
    const fc = box.querySelector("figcaption"), fn = clean(fc?.querySelector(".ll-fn")?.textContent || ""), kind = fn.replace(/^Figure \d+ · /, "");
    const name = clean(fc?.textContent || "Diagram").slice(fn.length).trim() || "Diagram";
    return { title: cut(`${name}${kind ? ` (${kind.toLowerCase()})` : ""}`, 60), make: () => {
      const c = svgEl.cloneNode(true); c.setAttribute("xmlns", "http://www.w3.org/2000/svg"); c.setAttribute("font-family", "Inter, Helvetica, Arial, sans-serif");
      const ink = getComputedStyle(svgEl).color, cc = getComputedStyle(box).getPropertyValue("--ll-c").trim() || "#4641ff";
      c.insertAdjacentHTML("afterbegin", `<style>text{fill:${ink}}.ll-soft{fill-opacity:.78}.ll-on{fill:#fff}.ll-core,.ll-range{fill:${cc}}.ll-cink{fill:${cc}}.ll-arc{stroke:${cc}}.ll-bg{fill:#f2f2f4}</style>`);
      return new XMLSerializer().serializeToString(c);
    } };
  }).filter(Boolean);
}

// a lesson's own drawn diagram, shown as <img> on the free pages, is put inline (both its wide and narrow drawings) so
// its labels use the site's typeface and colours, like the course; the picture stays if it can't be fetched
async function inlineDiagram(fig) {
  const img = fig.querySelector("img"), src = img?.getAttribute("src") || "";
  if (!/^\/kit\/diagrams\/svg\/[\w-]+\.wide\.svg$/.test(src)) return;
  try {
    const [w, n] = await Promise.all([src, src.replace(".wide.svg", ".narrow.svg")].map((u) => fetch(u).then((r) => (r.ok ? r.text() : Promise.reject()))));
    const box = document.createElement("div"); box.className = "ll-figbody"; box.innerHTML = w + n;
    const [sw, sn] = box.querySelectorAll(":scope > svg"); if (!sw || !sn || box.querySelector("script, foreignObject")) return;
    sw.classList.add("ll-svg", "ll-w", "ll-dg"); sn.classList.add("ll-svg", "ll-n", "ll-dg");
    for (const x of [sw, sn]) { x.removeAttribute("width"); x.removeAttribute("height"); }
    fig.dataset.src = src; fig.querySelector("picture, img").replaceWith(box);
  } catch { /* keep the picture */ }
}
// values and formulas never break across a line: "9 + 2", "pH 4.5–5", "about 7 nm", "0.5–5 µm" keep their spaces
// unbreakable. Only text nodes change (a space for a no-break space, same length), so nothing else in the page moves.
const KEEP = [
  /(\d)\s([+−×÷=<>≈–-])\s(?=\d)/g,                                              // 9 + 2, 3 × 10
  /(\d)\s(?=(?:nm|µm|μm|mm|cm|km|m|g|kg|mg|mol|K|J|kJ|°C|s|min|h|%)\b)/g,           // 7 nm, 20 min
  /\b(pH|about|around|roughly)\s(?=\d)/g,                                         // pH 4.5, about 7
];
function keepTogether(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement?.closest("svg, script, style, code, textarea") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  for (let n; (n = w.nextNode());) {
    let t = n.data; if (!/\d/.test(t)) continue;
    for (const re of KEEP) t = t.replace(re, (m, a, b) => (b !== undefined && /[+−×÷=<>≈–-]/.test(b) ? `${a}\u00a0${b}\u00a0` : `${a}\u00a0`));
    if (t !== n.data) n.data = t;
  }
}
// ---------- mini diagrams: small drawings in the corner of a term card or a callout ----------
// The same drawing language as the lesson's diagrams (2px outlines, a pale fill of the same colour, rounded ends), on
// a clear background, coloured by the box they sit in (--mc). Each is chosen from what the box is about; a term with no
// fitting picture gets none rather than a decoration. Classes: s = outline, f = outline with a pale fill, d = solid.
const MINI = [
  [/phagocyt|engulf/i, '<path class="f" d="M40 12a20 20 0 1 0 10 36l-8-6a11 11 0 1 1-2-24z"/><rect class="d" x="34" y="27" width="14" height="8" rx="4"/>'],
  [/autophag/i, '<circle class="f" cx="32" cy="32" r="22"/><circle class="s" cx="32" cy="32" r="17"/><ellipse class="s" cx="32" cy="32" rx="10" ry="6"/><path class="s" d="M24 32c3-4 5 4 8 0s5 4 8 0"/>'],
  [/autolys|lysis\b/i, '<path class="f" d="M32 10a22 22 0 1 1-21 15" stroke-dasharray="6 5"/><path class="d" d="M8 14l6 2-3 5zM50 50l6 1-2 5zM10 46l5-2 1 6z"/>'],
  [/lysosom|hydrolytic|acid hydrolase/i, '<circle class="f" cx="32" cy="32" r="22"/><path class="d" d="M24 24l4-7 4 7zM36 30l4-7 4 7zM22 38l4-7 4 7zM34 44l4-7 4 7z"/>'],
  [/peroxisom|catalase|hydrogen peroxide/i, '<circle class="f" cx="32" cy="32" r="22"/><circle class="d" cx="24" cy="28" r="3"/><circle class="d" cx="40" cy="28" r="3"/><path class="s" d="M32 34v10m-4-4 4 4 4-4"/>'],
  [/mitochondri/i, '<ellipse class="f" cx="32" cy="32" rx="25" ry="15"/><path class="s" d="M14 32c3-8 5 8 8 0s5 8 8 0 5 8 8 0 5 8 8 0 5 8 6 0"/>'],
  [/ribosom/i, '<ellipse class="f" cx="32" cy="24" rx="16" ry="10"/><ellipse class="f" cx="32" cy="42" rx="12" ry="8"/>'],
  [/nucleoid|nucleus|nuclear/i, '<circle class="f" cx="32" cy="32" r="22"/><circle class="f" cx="36" cy="28" r="7"/>'],
  [/microfilament|\bactin\b|myosin/i, '<path class="s" d="M6 32c6-10 12 10 18 0s12 10 18 0 12 10 18 0"/><path class="s" d="M6 32c6 10 12-10 18 0s12-10 18 0 12-10 18 0"/>'],
  [/microtubul|tubulin|spindle/i, '<rect class="f" x="6" y="22" width="40" height="20" rx="6"/><circle class="s" cx="50" cy="32" r="10"/>'],
  [/intermediate filament|keratin|\blamins?\b/i, '<path class="s" d="M6 26c8 0 8 12 16 12s8-12 16-12 8 12 16 12"/><path class="s" d="M6 38c8 0 8-12 16-12s8 12 16 12 8-12 16-12"/>'],
  [/kinesin|dynein|motor protein/i, '<path class="s" d="M6 44h52"/><circle class="f" cx="34" cy="20" r="9"/><path class="s" d="M30 29l-3 15m10-15 3 15"/><path class="s" d="M46 12h10m-4-4 4 4-4 4"/>'],
  [/\bcili(a|um|ary)\b|flagell|9 \+ 2/i, '<circle class="f" cx="32" cy="32" r="24"/>' + [...Array(9)].map((_, i) => { const a = (i / 9) * 2 * Math.PI; return `<circle class="s" cx="${(32 + 16 * Math.cos(a)).toFixed(1)}" cy="${(32 + 16 * Math.sin(a)).toFixed(1)}" r="3"/>`; }).join("") + '<circle class="d" cx="29" cy="32" r="2.6"/><circle class="d" cx="35" cy="32" r="2.6"/>'],
  [/membrane|phospholipid|bilayer/i, [12, 24, 36, 48].map((x) => `<circle class="f" cx="${x}" cy="16" r="5"/><path class="s" d="M${x - 2} 21v8m4-8v8"/><circle class="f" cx="${x}" cy="48" r="5"/><path class="s" d="M${x - 2} 35v8m4-8v8"/>`).join("")],
  [/\bdna\b|\bgenes?\b|genetic|chromosom|helix/i, '<path class="s" d="M20 6c0 13 24 13 24 26S20 45 20 58M44 6c0 13-24 13-24 26s24 13 24 26"/><path class="s" d="M24 14h16M24 50h16M28 32h8"/>'],
  [/enzyme|active site|substrate/i, '<path class="f" d="M10 18h30l-8 14 8 14H10z"/><path class="d" d="M38 32l10-12h8v24h-8z"/>'],
  [/bacteri|prokaryot/i, '<rect class="f" x="8" y="20" width="40" height="24" rx="12"/><path class="s" d="M48 32c4-4 6 4 10 0"/><path class="s" d="M20 32c3-4 6 4 9 0"/>'],
  [/vesicle|vacuole|organelle/i, '<circle class="f" cx="32" cy="32" r="20"/><circle class="s" cx="32" cy="32" r="12"/>'],
  [/eukaryot|\bcell\b|cells/i, '<rect class="f" x="8" y="12" width="48" height="40" rx="14"/><circle class="f" cx="30" cy="32" r="9"/><ellipse class="s" cx="46" cy="24" rx="5" ry="3"/>'],
  [/\batoms?\b|atomic|electron|\bprotons?\b|neutron|isotope/i, '<circle class="d" cx="32" cy="32" r="5"/><ellipse class="s" cx="32" cy="32" rx="26" ry="10"/><ellipse class="s" cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse class="s" cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/>'],
  [/inorganic|metal|\bsalt|ionic|lattice/i, [16, 32, 48].map((x) => [16, 32, 48].map((y) => `<circle class="${(x + y) % 32 ? "f" : "d"}" cx="${x}" cy="${y}" r="5"/>`).join("")).join("")],
  [/organic|\bcarbon\b|hydrocarbon/i, '<path class="f" d="M32 8l20 12v24L32 56 12 44V20z"/>'],
  [/molecule|compound|covalent|\bbond/i, '<circle class="f" cx="18" cy="38" r="11"/><circle class="f" cx="46" cy="26" r="9"/><path class="s" d="M28 34l9-4"/>'],
  [/reaction|reactant|\bproducts?\b|chemical change/i, '<circle class="f" cx="12" cy="32" r="7"/><path class="s" d="M24 32h16m-5-5 5 5-5 5"/><circle class="f" cx="50" cy="26" r="6"/><circle class="f" cx="52" cy="40" r="5"/>'],
  [/mixture|element|pure substance|\bparticles?\b|\bmatter\b/i, '<rect class="s" x="6" y="6" width="52" height="52" rx="8"/><circle class="d" cx="18" cy="20" r="4"/><circle class="f" cx="40" cy="18" r="5"/><circle class="d" cx="28" cy="40" r="4"/><circle class="f" cx="46" cy="42" r="5"/>'],
  [/\b(solid|liquid|gas|states? of matter)\b/i, [14, 26, 38, 50].map((x) => [22, 34, 46].map((y) => `<circle class="f" cx="${x}" cy="${y}" r="5"/>`).join("")).join("")],
  [/physical chemistry|energy|\brates?\b|equilibri/i, '<path class="s" d="M6 50h52M6 50V8"/><path class="s" d="M8 42c10 0 12-26 22-26s12 18 26 18"/>'],
  [/analytical|sample|titrat|spectro/i, '<path class="f" d="M24 8h16M28 8v18L14 52h36L36 26V8"/>'],
  [/\bwaves?\b|\blight\b|frequency/i, '<path class="s" d="M4 32c6-16 10-16 14 0s8 16 14 0 8-16 14 0 8 16 14 0"/>'],
  [/court|\blaws?\b|legal|statute|\bcontracts?\b|rights|justice|judge/i, '<path class="s" d="M32 8v46M18 54h28M12 16h40"/><path class="f" d="M6 34l6-18 6 18a6 6 0 0 1-12 0zM46 34l6-18 6 18a6 6 0 0 1-12 0z"/>'],
  [/\border\b|security|\bcrimes?\b|criminal|\bdeter(s|red|rent|rence)?\b/i, '<path class="f" d="M32 6l20 8v16c0 12-8 20-20 26-12-6-20-14-20-26V14z"/>'],
  [/dispute|resolution|tribunal|\bmediat|arbitrat/i, '<rect class="f" x="4" y="10" width="30" height="20" rx="6"/><rect class="f" x="30" y="32" width="30" height="20" rx="6"/>'],
  [/regulat|rule|policy|safety/i, '<rect class="f" x="12" y="6" width="40" height="52" rx="6"/><path class="s" d="M20 20l4 4 8-8M20 36l4 4 8-8M38 22h8M38 38h8"/>'],
  [/change|reform|social/i, '<path class="s" d="M8 48l14-14 10 8 22-24"/><path class="s" d="M44 18h10v10"/>'],
];
const GENERIC = {
  pit: '<rect class="f" x="4" y="14" width="24" height="36" rx="6"/><path class="s" d="M10 26l12 12m0-12L10 38"/><rect class="f" x="36" y="14" width="24" height="36" rx="6"/><path class="s" d="M42 32l5 5 9-11"/>',
  key: '<path class="f" d="M32 6a16 16 0 0 1 9 29v7H23v-7A16 16 0 0 1 32 6z"/><path class="s" d="M24 48h16M27 54h10"/>',
  ex: '<circle class="f" cx="12" cy="14" r="7"/><circle class="f" cx="12" cy="32" r="7"/><circle class="f" cx="12" cy="50" r="7"/><path class="s" d="M24 14h32M24 32h26M24 50h30"/>',
};
const miniSvg = (body, label = "") => `<svg class="ll-mini" viewBox="0 0 64 64" aria-hidden="true" focusable="false"${label ? ` data-mini="${esc(label)}"` : ""}>${body}</svg>`;
/** The mini drawing for a piece of text, or "" (the first entry whose words it mentions; the term first, then the rest). */
export function miniFor(...texts) {
  for (const t of texts) for (const [re, body] of MINI) if (re.test(t)) return miniSvg(body, re.source.split("|")[0].replace(/\\b|\W/g, ""));
  return "";
}
// a callout's corner drawing: its topic's picture (a mistake's with a small ✕ marker), else one for its kind
function calloutMini(box) {
  const kind = box.matches(".lx-pit, .co-pit, .mv-clin") ? "pit" : box.matches(".lx-ex, .co-ex") ? "ex" : box.matches(".lx-key, .mv-key") ? "key" : "";
  if (!kind || box.querySelector(":scope > .ll-mini")) return;
  const text = box.querySelector(".lx-b")?.textContent || box.textContent;
  let svg = kind === "ex" ? "" : miniFor(text);
  if (svg && kind === "pit") svg = svg.replace("</svg>", '<circle class="x" cx="52" cy="12" r="10"/><path class="xs" d="M48 8l8 8m0-8-8 8"/></svg>');
  box.insertAdjacentHTML("afterbegin", svg || miniSvg(GENERIC[kind], kind));
  box.classList.add("ll-hasmini");
}
/** Lay out a lesson's sections. `sections` are the section elements; `hostOf(section)` is where its text lives (the
 *  section itself, or its fold body). Returns how many diagrams it drew. */
let printing = false;
export function layoutLesson(sections, { hostOf = (s) => s, start = 1 } = {}) {
  ensureStyles();
  // printing (or saving as PDF) shows everything: every fold opens first
  if (!printing && typeof addEventListener === "function") { printing = true; addEventListener("beforeprint", () => document.querySelectorAll("details.ll-more, details.ll-working, details.lp-fold, details.cx-fold").forEach((d) => { d.open = true; })); }
  let n = start - 1;
  // a section laid out already (when the page was built, scripts/seo/prerender-lesson.mjs) is left exactly as it is
  const fresh = sections.filter((s) => { const h = hostOf(s); return h && !h.dataset.laid; });
  if (!fresh.length) return 0;
  for (const sec of fresh) {
    const host = hostOf(sec); host.dataset.laid = "1"; host.classList.add("ll-sec");
    const title = clean(sec.querySelector("h2, h3")?.textContent || "");
    const blocks = [...host.children].filter((x) => x.matches(TEXT)); if (!blocks.length) continue;
    const calls = blocks.filter((b) => b.matches(CALL)), text = blocks.filter((b) => !calls.includes(b));
    const paras = text.filter((x) => x.matches("p")), lists = text.filter((x) => x.matches("ul, ol"));
    // the figure: the lesson's own drawn diagram, else one drawn from the section's words
    const real = host.querySelector(":scope > :is(figure.lesson-dg, figure.vx)");
    let figure = real || null;
    if (!figure) {
      const d = drawFor(title, { paras, lists });
      if (d) { n++; figure = document.createElement("figure"); figure.className = `ll-fig ll-${d.kind}`; figure.innerHTML = `<div class="ll-figbody">${d.html}</div><figcaption><span class="ll-fn">${esc(KIND_NAME[d.kind])}</span> ${esc(title)}</figcaption>`; }
    }
    // a list of terms becomes cards, in place: but not where the section's own diagram already labels the same things
    // (the figure shows them; cards would say it again)
    const termList = !real && lists.find((l) => l.matches("ul") && l.children.length >= 3 && l.children.length <= 8 && termItems(l));
    if (termList) {
      const g = document.createElement("div"); g.innerHTML = `<ul class="ll-cards" data-n="${termList.children.length}">${termItems(termList).map((x) => `<li${miniFor(x.term) ? ' class="ll-hasmini"' : ""}>${miniFor(x.term)}<span class="ll-ic" aria-hidden="true">${esc(x.term.charAt(0).toUpperCase())}</span><b>${esc(x.term)}</b><span>${esc(x.rest)}</span></li>`).join("")}</ul>`;
      const cards = g.firstElementChild; termList.replaceWith(cards); text[text.indexOf(termList)] = cards;
    }
    // worked examples: the working folded under the question
    calls.filter((c) => c.matches(".lx-ex, .co-ex")).forEach(foldWorking);
    // more bullet points: long paragraphs become a lead sentence and a list (after the figure has read them)
    for (const p of text.filter((x) => x.matches("p"))) { const r = bulletise(p); if (r) text.splice(text.indexOf(p), 1, ...r); }
    // one fixed shape for every section: its opening text; the figure, full width; the rest of its text; then its
    // callouts (common mistake, worked example), each full width under the section they belong to
    // (a lesson's own drawn diagram stays where the notes put it, after the text it illustrates; a drawn figure goes
    // about halfway through the section's text)
    let k = !figure ? 1 : text.length <= 1 ? text.length : Math.ceil(text.length / 2);
    if (figure) {
      const band = document.createElement("div"); band.className = "ll-band ll-n1 ll-hasfig ll-figfirst";
      const box = document.createElement("div"); box.className = `ll-box ll-figbox${real ? " ll-real" : ""}`;
      if (real) { real.replaceWith(band); k = text.filter((t) => band.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING).length || 1; }
      else { const anchor = text[k - 1]; if (anchor) anchor.after(band); else host.prepend(band); }
      box.append(figure); band.append(box);
      if (real?.matches("figure.lesson-dg")) inlineDiagram(real);
    }
    if (calls.length) {
      const list = document.createElement("div"); list.className = "ll-calls";
      for (const c of calls) { const b = document.createElement("div"); b.className = "ll-box ll-callbox"; b.append(c); list.append(b); }
      (text.at(-1) || host.lastElementChild)?.after(list);
    }
    foldTail(sec, title, text, k);
  }
  // a common mistake written at the end of the notes (most are) goes under the section it is about: the one whose
  // words it shares most, so it is read with the idea it corrects
  const hosts = sections.map((s) => hostOf(s)).filter(Boolean), last = hosts.at(-1);
  if (hosts.length > 1 && last && fresh.length === sections.length) {
    const STOP = new Set("that this with from have they their them than then what when where which while thinking because about there these those into only also such very much more most some many will would could should does being been were".split(" "));
    const bag = (t) => new Set((String(t).toLowerCase().match(/[a-z]{4,}/g) || []).map((w) => w.replace(/(ies)$/, "y").replace(/(es|s)$/, "")).filter((w) => !STOP.has(w)));
    const textOf = (h) => [...h.children].filter((x) => !x.matches(".ll-calls, .ll-band, details.ll-more")).map((x) => x.textContent).join(" ") + " " + [...h.querySelectorAll(":scope > details.ll-more")].map((d) => d.textContent).join(" ");
    const bags = hosts.map((h) => bag(`${h.closest("section")?.querySelector("h2, h3")?.textContent || ""} ${textOf(h)}`));
    for (const box of [...last.querySelectorAll(":scope > .ll-calls > .ll-callbox")].filter((b) => b.querySelector(".lx-pit, .co-pit"))) {
      const words = bag(box.textContent), score = bags.map((b) => [...words].filter((w) => b.has(w)).length);
      const best = score.indexOf(Math.max(...score)); if (best < 0 || best === hosts.length - 1 || score[best] <= score.at(-1)) continue;
      const to = hosts[best]; let list = to.querySelector(":scope > .ll-calls");
      if (!list) { list = document.createElement("div"); list.className = "ll-calls"; const more = to.querySelector(":scope > details.ll-more"); (more || [...to.children].filter((x) => x.matches(TEXT) || x.matches(".ll-band, .ll-cards, .ll-lead, .ll-points")).at(-1) || to.lastElementChild)?.after(list); }
      const from = box.parentElement; list.append(box); if (!from.children.length) from.remove();
    }
  }
  for (const h of sections.map((s) => hostOf(s)).filter(Boolean)) keepTogether(h);
  // corner drawings on every callout
  for (const h of sections.map((s) => hostOf(s)).filter(Boolean)) h.querySelectorAll(".ll-callbox > *").forEach(calloutMini);
  // the lesson's key idea is its big picture: it opens the lesson rather than sitting under one section
  const keys = fresh.flatMap((s) => [...(hostOf(s)?.querySelectorAll(".ll-callbox > :is(.lx-key, .mv-key)") || [])]);
  if (keys.length === 1 && fresh.length === sections.length && sections[0]?.isConnected) {
    const box = keys[0].closest(".ll-callbox"), list = box.parentElement;
    box.classList.add("ll-bigidea"); sections[0].before(box);
    if (!list.children.length) list.remove();
  }
  // the look: a section's callouts sit beside its diagram in one band of equal-height boxes (figure between two
  // callouts, or first then last in turn); a section without a diagram keeps its callouts as a row of boxes
  let turn = 0;
  for (const h of fresh.map((s) => hostOf(s))) {
    const band = h.querySelector(":scope > .ll-band.ll-hasfig"), list = h.querySelector(":scope > .ll-calls");
    if (list) list.classList.add(`ll-row${Math.min(3, list.children.length)}`);
    if (!band || !list) continue;
    const fig = band.querySelector(".ll-figbox"), calls = [...list.children].slice(0, 2);
    if (!fig || !calls.length) continue;
    const row = calls.length === 2 ? [calls[0], fig, calls[1]] : turn++ % 2 ? [calls[0], fig] : [fig, calls[0]];
    band.className = `ll-band ll-n${row.length} ll-hasfig${row[0] === fig ? " ll-figfirst" : ""}`;
    band.append(...row);
    if (!list.children.length) list.remove(); else list.className = `ll-calls ll-row${Math.min(3, list.children.length)}`;
  }
  return n - (start - 1);
}
