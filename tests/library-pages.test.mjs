// The library's checks and public pages (kit/data/library.js, scripts/build-library.mjs, scripts/seo/library-pages.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { submissionProblems, slugFor, libraryCards } from "../kit/data/library.js";
import { usable, buildLibrary } from "../scripts/build-library.mjs";
import { libraryRules } from "../scripts/seo/library-pages.mjs";

const cards = (n, f = (i) => [`What is idea ${i}?`, `Idea ${i} is explained here.`]) => Array.from({ length: n }, (_, i) => ({ front: f(i)[0], back: f(i)[1], topic: "Cells" }));
const ok = { title: "Cell structure basics", subject: "biology", level: "gcse", cards: cards(8), rightsConfirmed: true };

test("library: a good submission passes; personal details, copied material, thin or repetitive packs and no rights confirmation don't", () => {
  assert.deepEqual(submissionProblems(ok), []);
  assert.match(submissionProblems({ ...ok, cards: cards(3) }).join(), /at least 5 cards/);
  assert.match(submissionProblems({ ...ok, description: "Ask me: jo.bloggs@example.com" }).join(), /contact details/);
  assert.match(submissionProblems({ ...ok, cards: cards(8, (i) => [`Q${i}`, `Call 07700 900123 for help ${i}`]) }).join(), /contact details/);
  assert.match(submissionProblems({ ...ok, description: "From the 2023 mark scheme" }).join(), /copyrighted/);
  assert.match(submissionProblems({ ...ok, cards: cards(8, () => ["Same question?", "Same"]) }).join(), /repeat/);
  assert.match(submissionProblems({ ...ok, rightsConfirmed: false }).join(), /right to share/);
  assert.match(submissionProblems({ ...ok, level: "phd" }).join(), /level/);
  assert.equal(libraryCards([{ front: " a ", back: "b" }, { front: "", back: "x" }, { front: "c", back: "d", suspended: true }]).length, 1);
  assert.equal(slugFor({ title: "Cell Structure: The Basics!", subject: "biology", level: "gcse" }), "gcse-biology-cell-structure-the-basics");
  assert.match(slugFor({ title: "!!", subject: "", level: "other" }), /^pack-/);
});

test("library: only well-formed approved rows become pages; text is escaped; the sitemap lists them", async () => {
  const site = await mkdtemp(join(tmpdir(), "lib-")), C = Array.from({ length: 6 }, (_, i) => [`Q${i}`, `A${i}`, "Cells"]);
  await writeFile(join(site, "sitemap.xml"), `<?xml version="1.0"?>\n<sitemapindex>\n</sitemapindex>`);
  const rows = [{ id: "11111111-1111-4111-8111-111111111111", slug: "gcse-biology-cells", title: "Cells <script>alert(1)</script>", subject: "biology", level: "gcse", description: null, cards: C, published_at: "2026-12-02T10:00:00Z" },
    { id: "x", slug: "Bad Slug", title: "t", subject: "biology", level: "gcse", cards: C },
    { id: "y", slug: "thin-pack", title: "t", subject: "biology", level: "gcse", cards: C.slice(0, 2) }];
  assert.equal(usable(rows).length, 1);
  assert.equal(await buildLibrary(site, rows), 1);
  const html = await readFile(join(site, "library/gcse-biology-cells/index.html"), "utf8");
  assert.doesNotMatch(html, /<script>alert/); assert.match(html, /&lt;script&gt;/);
  assert.match(html, /<link rel="canonical" href="https:\/\/getgradify.com\/library\/gcse-biology-cells\/"/);
  assert.match(html, /Report this set/); assert.match(html, /report_library_resource/);
  assert.match(await readFile(join(site, "library/index.html"), "utf8"), /gcse-biology-cells/);
  assert.match(await readFile(join(site, "sitemaps/library.xml"), "utf8"), /library\/gcse-biology-cells\//);
  assert.match(await readFile(join(site, "sitemap.xml"), "utf8"), /sitemaps\/library.xml/);
});

test("library: the rules say what can't be shared, how review works, and how to ask for removal", () => {
  const b = libraryRules().body;
  for (const re of [/textbooks, paid revision guides/, /Past papers, specimen papers, mark schemes/, /personal details/, /checked it/, /taken down straight away/, /Copyright owners/, /hello@getgradify.com/]) assert.match(b, re);
});
