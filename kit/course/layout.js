// A lesson, laid out: the reading as varied, figure-led sections instead of one long column of text
// (Brilliant, Coursera and Save My Exams in spirit, apple.com in finish). Used by the course's lessons
// (kit/course/course.js) and the free revision-note pages (/lessons/…, assets/seo.js); styles in
// kit/styles/lesson-layout.css, which this loads itself.
//
// Every word in a figure comes from the section it sits in; nothing is invented. For each section it picks the most
// telling figure the text supports:
//   cards    a list of "**Term**: what it is" becomes a grid of cards (the list itself, in place)
//   layers   a paragraph naming three or more key terms in bold becomes stacked layers, one per term
//   stat     a date, percentage or proportion in the text becomes a big-number tile with its sentence
//   steps    an ordered list, or a paragraph of three or more sentences, becomes a numbered "in brief" track
// and then varies the layout from section to section: figure left and text right, text either side of a figure in the
// middle, figure right, and an indented block with the figure under it. Phones get one column, figure first.
// The text is moved, never copied or removed, so highlights, Listen, Find and section links still see it.

import { esc } from "../core/text.js";

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const cut = (s, n) => { s = clean(s); if (s.length <= n) return s; const c = s.slice(0, n + 1).replace(/\s+\S*$/, ""); return `${(c.length > n * 0.5 ? c : s.slice(0, n)).replace(/[,;:.\s]+$/, "")}…`; };
const sentences = (t) => clean(t).split(/(?<=[a-z0-9)%\]][.!?])\s+(?=[A-Z(])/).map((s) => s.trim()).filter((s) => s.length > 12);
const YEAR = /\b(1[5-9]\d\d|20\d\d)\b/, PCT = /\b\d{1,3}(?:\.\d+)?\s?%/, FRACTION = /\b(half|a third|two[- ]thirds|a quarter|three[- ]quarters|twice|double|ten times)\b/i;
// a measured quantity: a number (or range) and its unit, e.g. "0.5–5 µm", "20 minutes", "37 °C"
const UNITS = { minutes: "min", minute: "min", hours: "h", hour: "h", seconds: "s", second: "s", days: "days", years: "years", metres: "m", kilometres: "km" };
const QTY = /(?:about |around |roughly |every )?(\d[\d,]*(?:\.\d+)?(?:\s?[–-]\s?\d[\d,]*(?:\.\d+)?)?)\s?(µm|μm|nm|mm|cm|km|kg|mg|kJ|°C|mol|g|K|J|m|s|minutes?|hours?|seconds?|days|years|metres|kilometres)\b/;

let styled = false;
function ensureStyles() {
  if (styled || typeof document === "undefined") return; styled = true;
  if (document.querySelector('link[data-lesson-layout]')) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.lessonLayout = "";
  l.href = new URL("../styles/lesson-layout.css", import.meta.url).href; document.head.append(l);
}

// ---------- reading a section ----------
const TEXT = "p, ul, ol, .lx-call, .mv-key, .co-pit, .mv-clin, .co-ex, .co-eq, blockquote, dl";
function readSection(host) {
  const blocks = [...host.children].filter((x) => x.matches(TEXT));
  const lists = blocks.filter((x) => x.matches("ul, ol"));
  const paras = blocks.filter((x) => x.matches("p"));
  return { blocks, lists, paras };
}
// "**Term**: what it is" items of a list (the term in <b> or <strong> at the start)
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
// the bold terms in a paragraph, each with the words that explain it (a bracket straight after it, else its clause)
function boldTerms(p) {
  const bs = [...p.querySelectorAll("b, strong")].filter((b) => clean(b.textContent).length > 1 && clean(b.textContent).length < 40);
  const uniq = []; for (const b of bs) if (!uniq.some((u) => clean(u.textContent).toLowerCase() === clean(b.textContent).toLowerCase())) uniq.push(b);
  return uniq.map((b) => {
    let after = ""; for (let n = b.nextSibling; n && after.length < 160; n = n.nextSibling) { if (n.nodeType === 1 && n.matches("b, strong")) break; after += n.textContent; }
    const br = after.match(/^\s*\(([^)]{3,120})\)/);
    const clause = br ? br[1] : clean(after).replace(/^[,:;—–-]\s*/, "").split(/[,;.]\s|\sand the\s/)[0];
    return { term: clean(b.textContent), note: cut(clause, 70) };
  });
}

// ---------- figures ----------
const fig = (kind, title, inner, n) => `<figure class="ll-fig ll-${kind}" aria-label="${esc(`Figure ${n}: ${title}`)}"><div class="ll-figbody">${inner}</div><figcaption><span class="ll-fn">Figure ${n}</span> ${esc(title)}</figcaption></figure>`;
function layersFig(terms, title, n) {
  const ts = terms.slice(0, 4);
  return fig("layers", title, `<ol class="ll-stack" style="--n:${ts.length}">${ts.map((t, i) => `<li style="--i:${i}"><span class="ll-plate" aria-hidden="true"></span><b>${esc(t.term)}</b>${t.note ? `<small>${esc(t.note)}</small>` : ""}</li>`).join("")}</ol>`, n);
}
const hasStat = (t) => PCT.test(t) || QTY.test(t) || FRACTION.test(t) || YEAR.test(t);
function statFig(text, title, n) {
  // the most telling number: a percentage, then a measured quantity, then a proportion, then a year
  const ss = sentences(text);
  let s = "", big = "", kicker = "By the numbers";
  for (const [re, k] of [[PCT, "By the numbers"], [QTY, "By the numbers"], [FRACTION, "By the numbers"], [YEAR, "Year"]]) {
    s = ss.find((x) => re.test(x)) || ""; if (!s) continue;
    const m = s.match(re); kicker = k;
    big = re === QTY ? `${m[1].replace(/\s/g, "")} ${UNITS[m[2]] || m[2]}` : m[0].replace(/\s/g, "");
    break;
  }
  if (!big) return "";
  return fig("stat", title, `<div class="ll-statcard"><span class="ll-k">${esc(kicker)}</span><span class="ll-big">${esc(big.charAt(0).toUpperCase() + big.slice(1))}</span><p>${esc(cut(s, 170))}</p></div>`, n);
}
// the gist of a sentence: its main clause, short (the figure summarises the text beside it, it doesn't repeat it)
const gist = (x) => cut(clean(x).split(/[:;]\s|,\s(?=which|so |because|but |and so|while )|\s[—–]\s/)[0].replace(/[.]+$/, ""), 64);
function stepsFig(items, title, n, ordered) {
  const xs = items.slice(0, 4);
  return fig("steps", title, `<span class="ll-k">${ordered ? "Step by step" : "In brief"}</span><ol class="ll-track">${xs.map((x) => `<li>${esc(ordered ? cut(x, 110) : gist(x))}</li>`).join("")}</ol>`, n);
}
function cardsHtml(items) {
  return `<ul class="ll-cards" data-n="${items.length}">${items.map((x, i) => `<li style="--i:${i}"><span class="ll-ic" aria-hidden="true">${esc(x.term.charAt(0).toUpperCase())}</span><b>${esc(x.term)}</b><span>${esc(x.rest)}</span></li>`).join("")}</ul>`;
}

// ---------- laying a section out ----------
const PATTERNS = ["left", "center", "right", "indent"];
/** Lay out a lesson's sections. `sections` are the section elements; `hostOf(section)` is where its text lives (the
 *  section itself, or its fold body). Returns how many figures it drew. */
export function layoutLesson(sections, { hostOf = (s) => s, start = 1 } = {}) {
  ensureStyles();
  let n = start - 1, turn = 0, plain = 0;
  for (const sec of sections) {
    const host = hostOf(sec); if (!host || host.dataset.laid) continue; host.dataset.laid = "1";
    const title = clean(sec.querySelector("h2, h3")?.textContent || "");
    const { blocks, lists, paras } = readSection(host); if (!blocks.length) continue;
    // 1. a list of terms becomes cards, in place
    const termList = lists.find((l) => l.matches("ul") && l.children.length >= 3 && l.children.length <= 8 && termItems(l));
    if (termList) {
      const items = termItems(termList), grid = document.createElement("div"); grid.innerHTML = cardsHtml(items);
      const cards = grid.firstElementChild; termList.replaceWith(cards); termList.remove();
      host.classList.add("ll-sec", "ll-carded"); continue;
    }
    // 2. a real diagram already in the section (a lesson's own drawn diagram) goes beside its text
    const real = host.querySelector(":scope > :is(figure.lesson-dg, figure.vx)");
    if (real && blocks.length) {
      const pat = turn++ % 2 ? "right" : "left";
      const wrap = document.createElement("div"); wrap.className = `ll-grid ll-${pat} ll-real`;
      blocks[0].before(wrap);
      const t = document.createElement("div"); t.className = "ll-text ll-a"; t.append(...blocks);
      const f = document.createElement("div"); f.className = "ll-figwrap"; f.append(real);
      pat === "left" ? wrap.append(f, t) : wrap.append(t, f);
      host.classList.add("ll-sec"); n++; continue;
    }
    // 3. otherwise the best figure the text supports
    const allText = paras.map((p) => p.textContent).join(" ");
    const boldP = paras.find((p) => boldTerms(p).length >= 3);
    const ol = lists.find((l) => l.matches("ol") && l.children.length >= 3);
    const ss = sentences(allText);
    let html = "";
    if (boldP) html = layersFig(boldTerms(boldP), title, n + 1);
    else if (hasStat(allText)) html = statFig(allText, title, n + 1);
    if (!html && ol) html = stepsFig([...ol.children].map((li) => li.textContent), title, n + 1, true);
    if (!html && ss.length >= 4) html = stepsFig(ss, title, n + 1, false);
    // no figure: every other such section is an indented block, so plain sections vary too
    if (!html) {
      host.classList.add("ll-sec");
      const calls = blocks.filter((b) => b.matches(".lx-call, .mv-key, .co-pit, .mv-clin")), rest = blocks.filter((b) => !calls.includes(b));
      if (calls.length && rest.length) {
        // text, with its key idea and common mistake beside it (Save My Exams' margin notes)
        const wrap = document.createElement("div"); wrap.className = "ll-grid ll-aside"; blocks[0].before(wrap);
        const t = document.createElement("div"); t.className = "ll-text ll-a"; t.append(...rest);
        const a = document.createElement("div"); a.className = "ll-text ll-notes"; a.append(...calls);
        wrap.append(t, a);
      } else if (plain++ % 2 === 0 && blocks.length) { const d = document.createElement("div"); d.className = "ll-text ll-indented ll-solo"; blocks[0].before(d); d.append(...blocks); }
      continue;
    }
    n++;
    // 4. the layout: varied from one section to the next (a middle figure needs text for both sides)
    let pat = PATTERNS[turn++ % PATTERNS.length];
    if (pat === "center" && blocks.length < 2) pat = PATTERNS[turn++ % PATTERNS.length];
    const wrap = document.createElement("div"); wrap.className = `ll-grid ll-${pat}`;
    blocks[0].before(wrap);
    const col = (cls, nodes) => { const d = document.createElement("div"); d.className = `ll-text ${cls}`; d.append(...nodes); return d; };
    const figEl = document.createElement("div"); figEl.className = "ll-figwrap"; figEl.innerHTML = html;
    if (pat === "center") { const h = Math.ceil(blocks.length / 2); wrap.append(col("ll-a", blocks.slice(0, h)), figEl, col("ll-b", blocks.slice(h))); }
    else if (pat === "left") wrap.append(figEl, col("ll-a", blocks));
    else if (pat === "right") wrap.append(col("ll-a", blocks), figEl);
    else wrap.append(col("ll-a ll-indented", blocks), figEl);
    host.classList.add("ll-sec");
  }
  return n - (start - 1);
}
