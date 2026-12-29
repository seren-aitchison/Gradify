// Written depth for the key-term pages that were below the quality floor (programmatic.mjs termIndex: definitions
// under 40 words, or in one subject and fewer than four lessons). Each entry is what a dictionary doesn't give: a worked
// example, the common mistake, how it's examined and two follow-up questions. A term with depth here clears the floor,
// like one in term-extras.mjs, but doesn't join that file's "Most looked-up" list or the automatic links on guides.
// Entries live in term-depth/*.mjs, a batch per file, keyed by the term's slug, with short keys:
//   e  example     m  the common mistake     x  how to use it in an exam     q  [question, answer] pairs
//   def  optional lead definition, where the first lesson's wording doesn't suit a page covering several subjects
//   d  optional search description (≤ 155 characters), for a term whose definition is too long to fit one
// Facts only from well-established sources; plain text, HTML-safe (no < > &). Rendered by termPage() in programmatic.mjs.
import { readdirSync } from "node:fs";

const dir = new URL("./term-depth/", import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort();
export const TERM_DEPTH = {};
for (const f of files) {
  const { DEPTH, UPDATED } = await import(new URL(f, dir));
  for (const [slug, d] of Object.entries(DEPTH)) {
    if (TERM_DEPTH[slug]) throw new Error(`term-depth: ${slug} is in two batches (${f})`);
    TERM_DEPTH[slug] = { ...(d.d ? { desc: d.d } : {}), ...(d.def ? { def: d.def } : {}), example: d.e, mistake: d.m, exam: d.x, faq: d.q || [], updated: d.updated || UPDATED };
  }
}
