// Writes the parts of pricing.html that don't depend on the visitor (kit/data/pricing-page.js) between its
// <!-- pricing:name --> … <!-- /pricing:name --> markers, so the plans are in the HTML before any script runs.
//   node scripts/build-pricing.mjs           rewrite them
//   node scripts/build-pricing.mjs --check   exit 1 if pricing.html is out of date (tests/pricing-page.test.mjs runs the same check)
// Run it after changing a price, a Free limit, an allowance or the plan lists.
import { readFileSync, writeFileSync } from "node:fs";
import { pricingParts, pricingSchema } from "../kit/data/pricing-page.js";

const file = new URL("../pricing.html", import.meta.url);

/** pricing.html with every marker filled in from kit/data/pricing-page.js. Throws if a marker is missing. */
export function buildPricing(html = readFileSync(file, "utf8")) {
  for (const [name, part] of Object.entries(pricingParts())) {
    const re = new RegExp(`(<!-- pricing:${name} -->)[\\s\\S]*?(<!-- /pricing:${name} -->)`);
    if (!re.test(html)) throw new Error(`pricing.html has no <!-- pricing:${name} --> marker`);
    html = html.replace(re, (m, open, close) => `${open}${part}${close}`);
  }
  // the structured data, from the same prices and on-sale switches
  const ld = /(<script type="application\/ld\+json" data-pricing-schema>)[\s\S]*?(<\/script>)/;
  if (!ld.test(html)) throw new Error("pricing.html has no <script data-pricing-schema>");
  return html.replace(ld, (m, open, close) => `${open}${JSON.stringify(pricingSchema()).replace(/</g, "\\u003c")}${close}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const now = readFileSync(file, "utf8"), want = buildPricing(now);
  if (process.argv.includes("--check")) {
    if (now !== want) { console.error("pricing.html is out of date: run node scripts/build-pricing.mjs"); process.exit(1); }
    console.log("pricing.html is up to date.");
  } else if (now !== want) { writeFileSync(file, want); console.log("pricing.html updated."); } else console.log("pricing.html is up to date.");
}
