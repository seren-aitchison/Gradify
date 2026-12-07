import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ws7Pages, WS7 } from "../scripts/seo/ws7.mjs";

const norm = (s) => s.toLowerCase().replace(/[’‘'“”"]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const text = (f) => norm(readFileSync(new URL(`../data/texts/${f}.txt`, import.meta.url), "utf8"));

test("every set-text quote appears word for word in the public-domain text", () => {
  for (const [slug, t] of Object.entries(WS7.TEXTS)) {
    const src = text(t.file);
    for (const [q] of t.quotes) assert.ok(src.includes(norm(q)), `${slug}: ${q}`);
    for (const [, , themes] of t.quotes) for (const th of themes) assert.ok(t.themes[th], `${slug}: theme ${th}`);
  }
});

test("Tennyson quotes match the 1855 text the page cites", () => {
  const src = text("charge-of-the-light-brigade-1855");
  for (const [q] of WS7.CHARGE.quotes) assert.ok(src.includes(norm(q)), q);
});

test("full poems have the right number of lines and notes point at real lines", () => {
  const counts = { ozymandias: 14, london: 16 };
  for (const [slug, p] of Object.entries(WS7.POEMS)) {
    const lines = p.lines().filter((l) => l.trim());
    assert.equal(lines.length, counts[slug], slug);
    for (const [n] of p.notes) assert.ok(n >= 1 && n <= lines.length, `${slug} note ${n}`);
  }
  assert.match(WS7.POEMS.london.lines().join(" "), /marriage hearse\.$/);
  assert.match(WS7.POEMS.ozymandias.lines().join(" "), /far away\.$/);
});

test("titles and descriptions fit", () => {
  const pages = ws7Pages();
  assert.ok(pages.length >= 9);
  for (const p of pages) {
    assert.ok(p.title.length <= 60, `${p.path} title ${p.title.length}`);
    assert.ok(p.description.length <= 155, `${p.path} description ${p.description.length}`);
  }
});
