// Hand-written search snippets for single pages (scripts/seo/page-serp.mjs): fit Google's limits, carry no markup, and
// are really in the built page.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PAGE_SERP, applyPageSerp } from "../scripts/seo/page-serp.mjs";

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
test("page SERP overrides: lengths, safe text, and built into the page", () => {
  for (const [p, x] of Object.entries(PAGE_SERP)) {
    const f = new URL(`../${p}`, import.meta.url);
    assert.ok(existsSync(f), `${p}: page exists`);
    if (x.title) assert.ok(x.title.length <= 60, `${p}: title ${x.title.length}`);
    assert.ok(x.title || x.desc, `${p}: changes something`);
    if (x.desc) assert.ok(x.desc.length >= 70 && x.desc.length <= 155, `${p}: description ${x.desc.length}`);
    assert.doesNotMatch(`${x.title || ""}${x.desc || ""}`, /[<>&]/);
    const html = readFileSync(f, "utf8");
    if (x.title) assert.ok(html.includes(`<title>${x.title}</title>`), `${p}: built with its title`);
    if (x.desc) assert.ok(html.includes(`<meta name="description" content="${x.desc.replace(/"/g, "&quot;")}">`) || html.includes(`content="${attr(x.desc)}"`), `${p}: built with its description`);
  }
});

test("applying an override twice changes nothing", () => {
  const html = `<title>Old</title><meta name="description" content="old"><meta property="og:title" content="Old">`;
  const once = applyPageSerp(html, { title: "New", desc: "A new description" });
  assert.equal(applyPageSerp(once, { title: "New", desc: "A new description" }), once);
  assert.match(once, /<title>New<\/title>/); assert.match(once, /og:title" content="New"/);
});
