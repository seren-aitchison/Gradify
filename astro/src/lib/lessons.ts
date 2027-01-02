// The lessons, from the same generator as the live pages (scripts/seo/lessons.mjs), then reshaped for this layout.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export interface Lesson {
  id: string; title: string; h1: string; description: string; kicker: string; lead: string; course: string;
  html: string; schema: object[]; sections: { id: string; label: string }[];
  prev?: { href: string; label: string }; next?: { href: string; label: string };
}
interface Generated { path: string; title: string; description: string; schema: object[]; body: string }

// loaded by file address at build time, so the generator finds the course files next to itself
const generator = pathToFileURL(resolve(process.cwd(), "../scripts/seo/lessons.mjs")).href;
const text = (html: string) => html.replace(/<[^>]+>/g, "").trim();
const take = (html: string, pattern: RegExp) => html.match(pattern)?.[1] ?? "";

function reshape(p: Generated): Lesson {
  const id = p.path.split("/")[2]!;
  let html = p.body.replace(/^\s*<article class="lesson-page">/, "").replace(/<\/article>\s*$/, "");
  const kicker = text(take(html, /<p class="lesson-kicker">([\s\S]*?)<\/p>/));
  const h1 = take(html, /<h1>([\s\S]*?)<\/h1>/), lead = take(html, /<p class="answer">([\s\S]*?)<\/p>/);
  const course = take(html, /<a class="btn btn-primary lg" href="([^"]+)"/);
  const link = (arrow: RegExp) => { const m = html.match(arrow); return m ? { href: m[1]!, label: text(m[2]!).replace(/^←\s*|\s*→$/g, "") } : undefined; };
  const prev = link(/<nav class="unit-nav"[^>]*><a href="([^"]+)">(←[\s\S]*?)<\/a>/);
  const next = link(/<a href="([^"]+)">((?:(?!<\/a>)[\s\S])*?→)<\/a><\/nav>/);
  // the header, the button and the pager are drawn by the layout
  html = html.replace(/<p class="lesson-kicker">[\s\S]*?<\/p>/, "").replace(/<h1>[\s\S]*?<\/h1>/, "").replace(/<p class="answer">[\s\S]*?<\/p>/, "")
    .replace(/<p><a class="btn btn-primary lg"[\s\S]*?<\/p>/, "").replace(/<nav class="unit-nav"[\s\S]*?<\/nav>/, "")
    // questions fold away until asked for; the answers stay in the page for readers and search engines
    .replace(/<h3 id="(q-[^"]*)">([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g, '<details id="$1"><summary><h3>$2</h3></summary><p>$3</p></details>');
  const sections = [...html.matchAll(/<section(?: class="[^"]*")? id="([^"]+)"><h2>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1]!, label: text(m[2]!) }));
  if (html.includes('id="questions"')) sections.push({ id: "questions", label: "Questions" });
  if (html.includes('id="exam-practice"')) sections.push({ id: "exam-practice", label: "Exam practice" });
  return { id, title: p.title, h1, description: p.description, kicker, lead, course, html, schema: p.schema, sections, prev, next };
}

let cache: Promise<Lesson[]> | undefined;
export const biologyLessons = (): Promise<Lesson[]> => (cache ||= import(/* @vite-ignore */ generator)
  .then((m: { lessonPages(): Promise<Generated[]> }) => m.lessonPages())
  .then((pages) => pages.filter((p) => p.path.startsWith("lessons/biology/")).map(reshape)));
