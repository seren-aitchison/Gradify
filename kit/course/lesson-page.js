// A free revision-note lesson page (/lessons/…, scripts/seo/lessons.mjs), folded: the goals, the "Questions this page
// answers" flashcards, the summary and key terms, and the sources go into grouped accordions (styled in assets/seo.css,
// "Lessons, Apple-style"). Done when the page is built (scripts/seo/prerender-lesson.mjs), so nothing moves as it
// loads; assets/seo.js does it in the browser only for a page that wasn't (page.dataset.folded is unset).
//
//   foldLessonPage(page)   page: the article.lesson-page element; uses the global document (a browser's, or linkedom's)
//   lessonCards(page)      the question-and-answer pairs, folded or not, for the flashcards file
import { esc } from "../core/text.js";

export function foldLessonPage(page) {
  const fold = (title, sub, nodes, { open = false, id = "" } = {}) => {
    const d = document.createElement("details"); d.className = "lp-fold"; d.open = open; if (id) d.id = id;
    d.innerHTML = `<summary><span class="lp-ft"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span><i class="lp-chev" aria-hidden="true"></i></summary><div class="lp-fb"></div>`;
    d.querySelector(".lp-fb").append(...nodes); return d;
  };
  const group = (cls = "") => { const g = document.createElement("div"); g.className = `lp-folds ${cls}`.trim(); return g; };
  const n = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
  // the header: kicker, title, answer and the course button on one dark tile
  const h1 = page.querySelector(":scope > h1");
  if (h1) {
    const hero = document.createElement("header"); hero.className = "lp-hero";
    const parts = [page.querySelector(":scope > .lesson-kicker"), h1, page.querySelector(":scope > .answer"), page.querySelector(":scope > p:has(> .btn)")].filter(Boolean);
    parts[0].before(hero); hero.append(...parts);
  }
  // the goals (open) and what to know first (folded)
  const top = page.querySelector(":scope > .co-frame:not(.co-end):not(.co-refs)");
  if (top) {
    const g = group("lp-goals");
    [...top.querySelectorAll(":scope > section")].forEach((s, i) => {
      const h = s.querySelector("h2, h3"), t = h?.textContent.trim() || "Before you start", li = s.querySelectorAll("li").length; h?.remove();
      g.append(fold(t, i ? `${n(li, "thing")} to know first` : n(li, "goal"), [...s.childNodes], { open: i === 0 }));
    });
    top.replaceWith(g);
  }
  // questions this page answers: each one a row you open to check yourself (and, as pairs, the flashcards file)
  const qa = page.querySelector(".lesson-qa");
  if (qa) {
    const hs = [...qa.querySelectorAll(":scope > h3")];
    if (hs.length) {
      const g = group();
      hs.forEach((h) => {
        const body = []; for (let x = h.nextElementSibling; x && x.tagName !== "H3"; x = x.nextElementSibling) body.push(x);
        const d = fold(h.textContent.trim(), "", body, { id: h.id }); h.remove(); g.append(d);
      });
      qa.append(g);
    }
  }
  // the summary, key terms and sources, folded together near the end
  const end = page.querySelector(":scope > .co-end"), refs = page.querySelector(":scope > .co-refs");
  if (end || refs) {
    const g = group(); (end || refs).before(g);
    if (end) { const names = [...end.querySelectorAll(":scope > section > h2")].map((h) => h.textContent.trim()); g.append(fold(names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1).toLowerCase()}` : names[0] || "Summary", "The lesson in a few lines", [end])); }
    if (refs) g.append(fold("Sources and further reading", "", [refs]));
  }
  page.dataset.folded = "1";
}

export function lessonCards(page) {
  const qa = page.querySelector(".lesson-qa"); if (!qa) return [];
  const folded = [...qa.querySelectorAll("details.lp-fold")];
  if (folded.length) return folded.map((d) => [d.querySelector(".lp-ft > b")?.textContent || "", ` ${d.querySelector(".lp-fb")?.textContent || ""}`]);
  return [...qa.querySelectorAll(":scope > h3")].map((h) => { let a = ""; for (let x = h.nextElementSibling; x && x.tagName !== "H3"; x = x.nextElementSibling) a += ` ${x.textContent}`; return [h.textContent, a]; });
}
