// Folds and lays out a free revision-note lesson page when it's built, exactly as the browser would (the same code:
// kit/course/lesson-page.js and kit/course/layout.js, run on jsdom's DOM), so the page arrives in its final shape and
// nothing moves as it loads (it moved by 0.78 of the screen, Cumulative Layout Shift, when this happened in the
// browser). Only the article changes; the lesson-layout styles are linked in the head so they're there before the
// first paint. assets/seo.js still adds what needs a browser (the files panel, opening a #q- link).
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { foldLessonPage } from "../../kit/course/lesson-page.js";
import { layoutLesson } from "../../kit/course/layout.js";

const STYLE = '<link rel="stylesheet" href="/kit/styles/lesson-layout.css" data-lesson-layout>';

const root = new URL("../../", import.meta.url);
// layout.js fetches a diagram's two SVGs to draw it inline; at build time they come from the repo instead
const reads = [];
const diskFetch = (u) => track(readFile(new URL(String(u).replace(/^\//, ""), root), "utf8")
  .then((text) => ({ ok: true, text: async () => text }), () => ({ ok: false, text: async () => "" })));
const track = (p) => (reads.push(p), p);
const settle = () => new Promise((r) => setTimeout(r, 0));

export async function prerenderLesson(html) {
  // the lesson's own closing tag (an author box inside it is an <article> too)
  const start = html.indexOf('<article class="lesson-page">');
  const re = /<article\b|<\/article>/g; re.lastIndex = Math.max(start, 0);
  let end = -1;
  for (let depth = 0, m; start >= 0 && (m = re.exec(html));) {
    if (m[0] !== "</article>") depth++; else if (!--depth) { end = m.index; break; }
  }
  if (start < 0 || end < 0 || html.includes('data-folded="1"')) return html;
  const { window } = new JSDOM(`<!doctype html><html><head></head><body>${html.slice(start, end + "</article>".length)}</body></html>`);
  const { document, NodeFilter, Node } = window;
  const page = document.querySelector("article.lesson-page");
  // the browser globals the shared code uses, for the length of this call
  const before = { document: globalThis.document, NodeFilter: globalThis.NodeFilter, Node: globalThis.Node, fetch: globalThis.fetch };
  Object.assign(globalThis, { document, NodeFilter, Node, fetch: diskFetch });
  try {
    // layout.js links its own styles unless they're already on the page: here they go in the real page's head instead
    const l = document.createElement("link"); l.setAttribute("data-lesson-layout", ""); document.head.append(l);
    foldLessonPage(page);
    const notes = page.querySelector(".lesson-notes");
    if (notes) layoutLesson([...notes.querySelectorAll(":scope > section")]);
    // let the diagram reads finish, then the code that runs after them
    while (reads.length) await Promise.allSettled(reads.splice(0));
    await settle();
  } finally { Object.assign(globalThis, before); }
  const out = html.slice(0, start) + page.outerHTML + html.slice(end + "</article>".length);
  return out.includes("data-lesson-layout") ? out : out.replace(/(\n?[ \t]*)(<link rel="stylesheet" href="\/assets\/seo\.css">)/, `$1$2$1${STYLE}`);
}
