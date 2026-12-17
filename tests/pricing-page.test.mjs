import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildPricing } from "../scripts/build-pricing.mjs";
import { pricingParts } from "../kit/data/pricing-page.js";
import { PLAN_PRICES } from "../kit/data/billing.js";
import { pounds } from "../kit/data/plan.js";

test("pricing.html has the plans, tables and billing questions in its HTML, current with kit/data/pricing-page.js", async () => {
  const html = await readFile(new URL("../pricing.html", import.meta.url), "utf8");
  assert.equal(html, buildPricing(html), "pricing.html is out of date: run node scripts/build-pricing.mjs");
  const parts = pricingParts();
  assert.ok(parts.free.includes("<li>") && parts.plus.includes("<h3>") && parts.faq.includes("<details"), "every list is filled");
  // the prices before the page script: visible without JavaScript
  const body = html.slice(0, html.indexOf('<script type="module">'));
  assert.ok(body.includes(`id="plus-amt"><!-- pricing:plus-amt -->${pounds(PLAN_PRICES.plus.month)}<`));
  assert.ok(!/<h4[ >]/.test(parts.plus), "plan groups are h3 under the plan's h2");
});
