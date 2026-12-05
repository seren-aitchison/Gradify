import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pptxText, paragraphs } from "../kit/notes/pptx.js";
import { LANDINGS } from "../scripts/seo/tools.mjs";

const fixture = new Uint8Array(readFileSync(new URL("./fixtures/cell-cycle-sample.pptx", import.meta.url)));

test("a .pptx is read in order: every slide's text, then its speaker notes, slides apart", async () => {
  const t = await pptxText(fixture);
  const slides = t.split("\f").map((s) => s.trim().split("\n"));
  assert.equal(slides.length, 3);
  assert.deepEqual(slides.map((s) => s[0]), ["The cell cycle", "Stages of mitosis", "Cytokinesis"]);
  assert.ok(slides[0].includes("Interphase is the longest stage of the cell cycle."), "speaker notes read with their slide");
  assert.ok(slides[2].includes("Cytokinesis usually overlaps with telophase."));
});

test("slide XML: runs joined, entities decoded, empty paragraphs skipped", () => {
  const xml = '<p:sld><a:p><a:r><a:t>Cells &amp; tissues</a:t></a:r><a:r><a:t> &lt;b&gt; ok</a:t></a:r></a:p><a:p></a:p><a:p><a:r><a:t>Line</a:t></a:r><a:br/><a:r><a:t>two</a:t></a:r></a:p></p:sld>';
  assert.deepEqual(paragraphs(xml), ["Cells & tissues <b> ok", "Line two"]);
});

test("a file that isn't a .pptx says so plainly", async () => {
  await assert.rejects(() => pptxText(new TextEncoder().encode("not a zip")), /isn't a \.pptx/);
});

test("the notes → flashcards landing pages: the tool on the page, a real example, honest wording", () => {
  for (const slug of ["pdf-to-flashcards", "notes-to-flashcards", "powerpoint-to-flashcards", "study-guide-maker"]) {
    const l = LANDINGS.find((x) => x.slug === slug);
    assert.ok(l, slug);
    assert.ok(l.tool && l.example, `${slug}: tool and worked example`);
    const html = readFileSync(new URL(`../${slug}/index.html`, import.meta.url), "utf8");
    assert.match(html, new RegExp(`data-handoff="${slug}"`));
    assert.ok(l.title.length <= 60, `${slug} title`);
    assert.ok(l.description.length >= 70 && l.description.length <= 155, `${slug} description`);
    // no exam-board coverage claims, and no AI claims: the free maker runs on the device without AI
    assert.doesNotMatch(html, /\b(AQA|OCR|Edexcel|WJEC)\b/, `${slug} names an exam board`);
    assert.doesNotMatch(`${l.title} ${l.description} ${l.h1} ${l.answer}`, /\bAI\b/, `${slug} claims AI`);
    // the account is mentioned plainly, never hidden
    assert.match(html, /no sign-up/i);
  }
});

test("the worked examples are real: every card's source line is in the notes shown", () => {
  for (const l of LANDINGS.filter((x) => x.example?.cards)) {
    const notes = l.example.notes.join(" ").toLowerCase().replace(/\+/g, "and").replace(/\s+/g, " ");
    for (const [, , src] of l.example.cards) {
      const words = src.toLowerCase().replace(/[“”.]/g, "").split(/\s+/).filter((w) => w.length > 3);
      for (const w of words) assert.ok(notes.includes(w), `${l.slug}: “${w}” from “${src}” isn't in the notes shown`);
    }
  }
});

test("every landing page is built, published and in the sitemap", async () => {
  const { SEO_FOLDERS } = await import("../scripts/seo/folders.mjs");
  const site = readFileSync(new URL("../scripts/build-site.mjs", import.meta.url), "utf8");
  const { sectionOf } = await import("../scripts/build-sitemap.mjs");
  for (const l of LANDINGS) {
    assert.ok(SEO_FOLDERS.includes(l.slug), `${l.slug} not in SEO_FOLDERS`);
    assert.ok(site.includes(`"${l.slug}"`), `${l.slug} not published by build-site.mjs`);
    assert.equal(sectionOf(`https://getgradify.com/${l.slug}/`), "tools", `${l.slug} sitemap section`);
  }
});
