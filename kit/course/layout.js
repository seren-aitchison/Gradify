// A lesson, laid out: the reading as layers of lesson-wide text with bands of boxes between them (Brilliant, Coursera
// and Save My Exams in spirit, apple.com in finish). Used by the course's lessons (kit/course/course.js) and the free
// revision-note pages (/lessons/…, assets/seo.js); styles in kit/styles/lesson-layout.css, which this loads itself.
//
// Each section reads: its opening text, full width; then a band of boxes the full width of the page, all the same
// height (a diagram, with the section's key idea and common mistake beside it); then the rest of its text.
//
// The diagram is the lesson's own drawn diagram when the section has one (kit/diagrams, placed by D: lines).
// Otherwise it is drawn here from the section's own words, never anything the text doesn't say:
//   hub       a list of "**Term**: meaning": the heading at the centre, a branch to each term (the list becomes cards)
//   layers    a paragraph naming three or more key terms in bold: an exploded stack, one plate per term
//   venn      a section headed "X and Y" that says what both share: two overlapping circles
//   timeline  two or more dates: each year on a line, with what happened
//   scale     a measured quantity ("0.5–5 µm", "20 minutes"): the range marked on a logarithmic ruler
//   share     a proportion or percentage ("half", "40%"): a ring filled to that share
//   flow      an ordered list, or a paragraph of four or more sentences: numbered boxes joined by arrows
// Each is an SVG with a wide and a narrow drawing, so labels stay readable on a phone. Text is moved, never copied or
// removed, so highlights, Listen, Find and section links still see it.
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
const arrowDef = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>`;
let uid = 0;

// hub: the heading at the centre, a branch to each term
function hubSvg(center, terms) {
  const ts = terms.slice(0, 6), n = ts.length, lbl = `Concept map: ${center}, with ${ts.join(", ")}`;
  const W = 720, H = 320, cx = W / 2, cy = H / 2;
  let wide = `<circle cx="${cx}" cy="${cy}" r="70" class="ll-core"/>${T(cx, cy, center, { w: 12, size: 17, weight: 700, cls: "ll-on" })}`;
  ts.forEach((t, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, nx = cx + Math.cos(a) * 255, ny = cy + Math.sin(a) * 112, c = PAL[i % PAL.length];
    const ex = cx + Math.cos(a) * 72, ey = cy + Math.sin(a) * 72;
    wide += `<line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${c}" stroke-width="2" stroke-opacity=".55"/>`;
    wide += `<rect x="${(nx - 88).toFixed(1)}" y="${(ny - 28).toFixed(1)}" width="176" height="56" rx="12" class="ll-bg"/><rect x="${(nx - 88).toFixed(1)}" y="${(ny - 28).toFixed(1)}" width="176" height="56" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.5"/><circle cx="${(nx - 70).toFixed(1)}" cy="${ny.toFixed(1)}" r="5" fill="${c}"/>`;
    wide += T(nx + 8, ny, t, { w: 16, max: 2, size: 15.5, weight: 650 });
  });
  const NH = 120 + n * 62;
  let nar = `<circle cx="70" cy="62" r="50" class="ll-core"/>${T(70, 62, center, { w: 10, size: 13, weight: 700, cls: "ll-on" })}<line x1="70" y1="112" x2="70" y2="${100 + n * 62}" stroke="currentColor" stroke-opacity=".2" stroke-width="2"/>`;
  ts.forEach((t, i) => { const y = 140 + i * 62, c = PAL[i % PAL.length]; nar += `<line x1="70" y1="${y}" x2="112" y2="${y}" stroke="${c}" stroke-width="2"/><rect x="112" y="${y - 24}" width="236" height="48" rx="11" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.5"/>${T(230, y, t, { w: 24, max: 2, size: 15, weight: 650 })}`; });
  return pair(svg(W, H, wide, lbl, "ll-w"), svg(360, NH, nar, lbl, "ll-n"));
}

// layers: an exploded stack of plates, one per key term, labels to the right
function layersSvg(terms) {
  const ts = terms.slice(0, 4), lbl = `Layers: ${ts.map((t) => t.term).join(", ")}`;
  const draw = (W, px, pw, tw, cls) => {
    const gap = 80, H = 40 + ts.length * gap; let b = "";
    ts.forEach((t, i) => {
      const y = 44 + i * gap, c = PAL[[0, 1, 2, 4][i]], h = pw * 0.29;
      b += `<polygon points="${px},${(y - h + 9).toFixed(1)} ${px + pw},${y + 9} ${px},${(y + h + 9).toFixed(1)} ${px - pw},${y + 9}" fill="${c}" fill-opacity=".3"/>`;
      b += `<polygon points="${px},${(y - h).toFixed(1)} ${px + pw},${y} ${px},${(y + h).toFixed(1)} ${px - pw},${y}" fill="${c}" fill-opacity=".9" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>`;
      if (i) b += `<line x1="${px}" y1="${(y - gap + h + 12).toFixed(1)}" x2="${px}" y2="${(y - h - 4).toFixed(1)}" stroke="currentColor" stroke-opacity=".3" stroke-width="1.5" stroke-dasharray="3 4"/>`;
      const lx = px + pw + 22;
      b += `<line x1="${px + pw}" y1="${y}" x2="${lx + 6}" y2="${y}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2"/><circle cx="${px + pw}" cy="${y}" r="3" fill="currentColor"/>`;
      b += `<text x="${lx + 12}" y="${y - (t.note ? 9 : 0)}" font-size="17" font-weight="700" dominant-baseline="middle">${esc(t.term)}</text>`;
      if (t.note) b += T(lx + 12, y + 14, t.note, { w: tw, max: 2, size: 14, anchor: "start", cls: "ll-soft" });
    });
    return svg(W, H, b, lbl, cls);
  };
  return pair(draw(720, 150, 110, 52, "ll-w"), draw(360, 70, 54, 28, "ll-n"));
}

// flow: numbered boxes joined by arrows (across on a wide screen, down on a phone)
function flowSvg(steps) {
  const xs = steps.slice(0, 5), n = xs.length, id = `llar${++uid}`, lbl = `Flow: ${xs.join(" → ")}`;
  const bw = Math.min(190, (720 - (n - 1) * 34) / n), W = n * bw + (n - 1) * 34, H = 176;
  let wide = arrowDef(id);
  xs.forEach((s, i) => {
    const x = i * (bw + 34), c = PAL[i % PAL.length];
    wide += `<rect x="${x.toFixed(1)}" y="30" width="${bw.toFixed(1)}" height="140" rx="12" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.5"/><circle cx="${(x + 24).toFixed(1)}" cy="30" r="15" fill="${c}"/><text x="${(x + 24).toFixed(1)}" y="31" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="#fff">${i + 1}</text>`;
    wide += T(x + bw / 2, 100, s, { w: Math.floor(bw / 8.8), max: 5, size: 14.5 });
    if (i < n - 1) wide += `<line x1="${(x + bw + 5).toFixed(1)}" y1="100" x2="${(x + bw + 28).toFixed(1)}" y2="100" stroke="currentColor" stroke-opacity=".5" stroke-width="1.8" marker-end="url(#${id})"/>`;
  });
  const NH = n * 104; let nar = arrowDef(`${id}n`);
  xs.forEach((s, i) => {
    const y = i * 104, c = PAL[i % PAL.length];
    nar += `<rect x="4" y="${y + 4}" width="352" height="74" rx="12" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.5"/><circle cx="34" cy="${y + 41}" r="14" fill="${c}"/><text x="34" y="${y + 42}" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="#fff">${i + 1}</text>`;
    nar += T(60, y + 41, s, { w: 34, max: 3, size: 14.5, anchor: "start" });
    if (i < n - 1) nar += `<line x1="180" y1="${y + 80}" x2="180" y2="${y + 100}" stroke="currentColor" stroke-opacity=".5" stroke-width="1.8" marker-end="url(#${id}n)"/>`;
  });
  return pair(svg(W, H, wide, lbl, "ll-w"), svg(360, NH, nar, lbl, "ll-n"));
}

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
    const term = clean(b.textContent), rest = clean(li.textContent.slice(b.textContent.length)).replace(/^[:—–-]\s*/, "");
    return term.length <= 60 && rest ? { term, rest } : null;
  });
  return out.every(Boolean) ? out : null;
}
function boldTerms(p) {
  const bs = [...p.querySelectorAll("b, strong")].filter((b) => clean(b.textContent).length > 1 && clean(b.textContent).length < 40);
  const uniq = []; for (const b of bs) if (!uniq.some((u) => clean(u.textContent).toLowerCase() === clean(b.textContent).toLowerCase())) uniq.push(b);
  return uniq.map((b) => {
    let after = ""; for (let n = b.nextSibling; n && after.length < 160; n = n.nextSibling) { if (n.nodeType === 1 && n.matches("b, strong")) break; after += n.textContent; }
    const br = after.match(/^\s*\(([^)]{3,120})\)/);
    const clause = br ? br[1] : clean(after).replace(/^[,:;—–-]\s*/, "").split(/[,;.]\s|\sand the\s/)[0];
    const note = cut(clause, 60);
    return { term: clean(b.textContent), note: /^(and|or|but|the|a|an|of|to|with|in)?$/i.test(note) || note.length < 4 ? "" : note };
  });
}
const num = (s) => Number(String(s).replace(/,/g, ""));
/** The diagram a section's own words support, or null. Exported for tests. */
export function drawFor(title, { paras = [], lists = [] } = {}) {
  const text = paras.map((p) => p.textContent).join(" "), ss = sentences(text);
  const termList = lists.find((l) => l.matches("ul") && l.children.length >= 3 && l.children.length <= 6 && termItems(l));
  if (termList) return { kind: "hub", html: hubSvg(title, termItems(termList).map((x) => x.term)) };
  const boldP = paras.find((p) => boldTerms(p).length >= 3);
  if (boldP) return { kind: "layers", html: layersSvg(boldTerms(boldP)) };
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
  if (years.length === 1) return { kind: "timeline", html: timelineSvg(years) };
  const ol = lists.find((l) => l.matches("ol") && l.children.length >= 3);
  if (ol) return { kind: "flow", html: flowSvg([...ol.children].map((li) => gist(li.textContent, 90))) };
  if (ss.length >= 4) return { kind: "flow", html: flowSvg(ss.map((s) => gist(s, 80))) };
  return null;
}
const KIND_NAME = { hub: "Concept map", layers: "Layers", venn: "Compared", timeline: "Timeline", scale: "To scale", share: "Proportion", flow: "How it fits together" };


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
/** Lay out a lesson's sections. `sections` are the section elements; `hostOf(section)` is where its text lives (the
 *  section itself, or its fold body). Returns how many diagrams it drew. */
let printing = false;
export function layoutLesson(sections, { hostOf = (s) => s, start = 1 } = {}) {
  ensureStyles();
  // printing (or saving as PDF) shows everything: every fold opens first
  if (!printing && typeof addEventListener === "function") { printing = true; addEventListener("beforeprint", () => document.querySelectorAll("details.ll-more, details.ll-working, details.lp-fold, details.cx-fold").forEach((d) => { d.open = true; })); }
  let n = start - 1, turn = 0;
  for (const sec of sections) {
    const host = hostOf(sec); if (!host || host.dataset.laid) continue; host.dataset.laid = "1"; host.classList.add("ll-sec");
    const title = clean(sec.querySelector("h2, h3")?.textContent || "");
    const blocks = [...host.children].filter((x) => x.matches(TEXT)); if (!blocks.length) continue;
    const calls = blocks.filter((b) => b.matches(CALL)), text = blocks.filter((b) => !calls.includes(b));
    const paras = text.filter((x) => x.matches("p")), lists = text.filter((x) => x.matches("ul, ol"));
    // the figure: the lesson's own drawn diagram, else one drawn from the section's words
    const real = host.querySelector(":scope > :is(figure.lesson-dg, figure.vx)");
    let figure = real || null;
    if (!figure) {
      const d = drawFor(title, { paras, lists });
      if (d) { n++; figure = document.createElement("figure"); figure.className = `ll-fig ll-${d.kind}`; figure.innerHTML = `<div class="ll-figbody">${d.html}</div><figcaption><span class="ll-fn">Figure ${n} · ${esc(KIND_NAME[d.kind])}</span> ${esc(title)}</figcaption>`; }
    }
    // a list of terms also becomes cards, in place (the concept map shows how they hang together; the cards say what each is)
    const termList = lists.find((l) => l.matches("ul") && l.children.length >= 3 && l.children.length <= 8 && termItems(l));
    if (termList) {
      const g = document.createElement("div"); g.innerHTML = `<ul class="ll-cards" data-n="${termList.children.length}">${termItems(termList).map((x) => `<li><span class="ll-ic" aria-hidden="true">${esc(x.term.charAt(0).toUpperCase())}</span><b>${esc(x.term)}</b><span>${esc(x.rest)}</span></li>`).join("")}</ul>`;
      const cards = g.firstElementChild; termList.replaceWith(cards); text[text.indexOf(termList)] = cards;
    }
    // worked examples: the working folded under the question
    calls.filter((c) => c.matches(".lx-ex, .co-ex")).forEach(foldWorking);
    // more bullet points: long paragraphs become a lead sentence and a list (after the figure has read them)
    for (const p of text.filter((x) => x.matches("p"))) { const r = bulletise(p); if (r) text.splice(text.indexOf(p), 1, ...r); }
    if (!figure && !calls.length) { foldTail(sec, title, text, 1); continue; }
    // the band: the figure and the callouts as boxes, the full width and all the same height, between the text
    const boxes = [];
    if (figure) { const b = document.createElement("div"); b.className = `ll-box ll-figbox${real ? " ll-real" : ""}`; b.append(figure); boxes.push(b); if (real?.matches("figure.lesson-dg")) inlineDiagram(real); }
    for (const c of calls) { const b = document.createElement("div"); b.className = "ll-box ll-callbox"; b.append(c); boxes.push(b); }
    // at most three boxes to a band: with more callouts, the figure has a band of its own and they go in the next
    const rows = boxes.length > 3 && figure ? [[boxes[0]], boxes.slice(1, 4), boxes.slice(4)] : [boxes.slice(0, 3), boxes.slice(3, 6)];
    const bands = rows.filter((r) => r.length).map((row) => {
      // the arrangement varies: figure first, figure last, figure between two callouts
      const fig = row.find((x) => x.classList.contains("ll-figbox"));
      if (row.length === 2 && fig && turn++ % 2) row.reverse();
      if (row.length === 3 && fig) { const rest = row.filter((x) => x !== fig); row.splice(0, 3, rest[0], fig, rest[1]); }
      const band = document.createElement("div");
      band.className = `ll-band ll-n${row.length}${fig ? " ll-hasfig" : ""}${fig && row[0] === fig ? " ll-figfirst" : ""}`;
      band.append(...row); return band;
    });
    // after the section's opening text (about half of it), so the boxes sit between layers of text
    const k = text.length <= 1 ? text.length : Math.ceil(text.length / 2), anchor = text[k - 1];
    if (anchor) anchor.after(...bands); else host.prepend(...bands);
    foldTail(sec, title, text, k);
  }
  return n - (start - 1);
}
