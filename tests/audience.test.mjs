import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { AUDIENCE, audienceBlock, applyAudience, PRO_PRICE } from "../scripts/seo/audience.mjs";

const page = (href) => { const p = href.replace(/^\//, ""); return p.endsWith("/") ? `${p}index.html` : p; };

test("every audience hub link points at a page that exists", () => {
  for (const [slug, a] of Object.entries(AUDIENCE)) for (const [href] of [...a.guides, ...a.tools]) assert.ok(existsSync(page(href)), `${slug}: ${href}`);
});

test("the Pro wording is honest: price from billing, a subscription, no AI", () => {
  for (const slug of Object.keys(AUDIENCE)) {
    const html = audienceBlock(slug);
    assert.match(html, new RegExp(`subscription of ${PRO_PRICE} a month`));
    assert.match(html, /starts a monthly payment/);
    assert.match(html, /cancel/);
    assert.doesNotMatch(html, /\bAI\b/);
  }
});

test("the hub block is written once and rewriting it changes nothing", () => {
  const html = '<main>\n      <a class="sub-course" href="course/"></a>\n      <div id="sub-more"></div>\n</main>';
  const once = applyAudience(html, "lawgradify");
  assert.equal(applyAudience(once, "lawgradify"), once);
  assert.equal((once.match(/audience hub: /g) || []).length, 1);
  assert.equal(applyAudience(html, "youthgradify"), html);
  for (const slug of Object.keys(AUDIENCE)) assert.match(readFileSync(`${slug}/index.html`, "utf8"), /class="aud"/);
});
