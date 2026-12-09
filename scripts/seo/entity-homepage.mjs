// Rewrites the entity nodes (Organization, Person, WebSite, SoftwareApplication) in index.html's JSON-LD from
// scripts/seo/entity.mjs, keeping its FAQPage as written. Run: node scripts/seo/entity-homepage.mjs (tests/seo.test.mjs
// fails if index.html is out of step). `<` is escaped in the output.
import { readFileSync, writeFileSync } from "node:fs";
import { orgNode, founderNode, siteNode, appNode } from "./entity.mjs";
import { FOUNDER } from "./pages.mjs";

const HOME = new URL("../../index.html", import.meta.url);
const RE = /(<script type="application\/ld\+json">)(\{"@context": ?"https:\/\/schema\.org", ?"@graph": ?\[[\s\S]*?)(<\/script>)/;
export const homepageGraph = (faq) => ({ "@context": "https://schema.org", "@graph": [orgNode(), founderNode(FOUNDER), siteNode(), appNode(), faq] });
export const ldString = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

export function rebuildHomepage(html) {
  const m = html.match(RE); if (!m) throw new Error("index.html: homepage JSON-LD graph not found");
  const faq = JSON.parse(m[2])["@graph"].find((n) => n["@type"] === "FAQPage");
  return html.replace(RE, () => m[1] + ldString(homepageGraph(faq)) + m[3]);
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const html = readFileSync(HOME, "utf8"), out = rebuildHomepage(html);
  if (out !== html) writeFileSync(HOME, out);
  console.log(out === html ? "index.html JSON-LD already up to date" : "index.html JSON-LD rewritten");
}
