// The written depth for thin key-term pages (scripts/seo/term-depth/*.mjs): every entry is for a real term page, is
// complete enough to clear the quality floor honestly, and is plain text the page template can escape safely.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { TERM_DEPTH } from "../scripts/seo/term-depth.mjs";
import { TERM_EXTRAS } from "../scripts/seo/term-extras.mjs";

const root = new URL("../", import.meta.url);
const entries = Object.entries(TERM_DEPTH);

test("term-depth has entries and none duplicates term-extras", () => {
  assert.ok(entries.length > 1000, `only ${entries.length} entries`);
  assert.deepEqual(entries.map(([s]) => s).filter((s) => TERM_EXTRAS[s]), []);
});

test("every term-depth entry is for a published term page", () => {
  assert.deepEqual(entries.map(([s]) => s).filter((s) => !existsSync(new URL(`terms/${s}/index.html`, root))), []);
});

test("every term-depth entry has an example, mistake, exam advice and two or more FAQs", () => {
  const bad = [];
  for (const [s, d] of entries) {
    for (const k of ["example", "mistake", "exam"]) if (!(d[k]?.length >= 80)) bad.push(`${s}: ${k} too short`);
    if (!(d.faq.length >= 2)) bad.push(`${s}: fewer than two FAQs`);
    for (const [q, a] of d.faq) { if (!q.trim().endsWith("?")) bad.push(`${s}: "${q}" isn't a question`); if (!(a?.length >= 25)) bad.push(`${s}: short answer to "${q}"`); }
    if (d.desc && d.desc.length > 155) bad.push(`${s}: description over 155 characters`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.updated || "")) bad.push(`${s}: no updated date`);
  }
  assert.deepEqual(bad, []);
});

test("term-depth text is plain and HTML-safe", () => {
  const bad = entries.filter(([, d]) => [d.example, d.mistake, d.exam, d.desc || "", ...d.faq.flat()].some((t) => /[<>&]/.test(t))).map(([s]) => s);
  assert.deepEqual(bad, []);
});
