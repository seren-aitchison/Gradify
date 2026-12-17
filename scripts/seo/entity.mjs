// Gradify's entity graph for search engines and AI assistants (P01 in docs/strategy/ROADMAP.md, §3 of the strategy minutes):
// one Organization (@id /#org), one WebSite (/#site), one SoftwareApplication (/#app) and the founder Person (/#founder),
// each defined once per page and referred to everywhere else by @id. Used by scripts/seo/shell.mjs (ORG), the About page
// (scripts/seo/pages.mjs) and the homepage JSON-LD in index.html (a test keeps index.html equal to what is built here).
import { APP_STORE } from "../../gradify.config.js";

export const ORIGIN = "https://getgradify.com";
export const ID = { org: `${ORIGIN}/#org`, site: `${ORIGIN}/#site`, app: `${ORIGIN}/#app`, founder: `${ORIGIN}/#founder` };

// Gradify's own profiles elsewhere. OWNER: fill each in once the profile exists and is yours. Empty = not emitted; a
// blank or invented link is never written to sameAs. The App Store links come from APP_STORE in gradify.config.js.
// The minutes' target is 6+ consistent profiles; only the ones listed here are real today.
export const PROFILES = {
  tiktok: "https://www.tiktok.com/@gradify7",
  instagram: "", // OWNER: Gradify's Instagram profile URL
  linkedinCompany: "", // OWNER: Gradify's LinkedIn company page URL
  youtube: "", // OWNER: Gradify's YouTube channel URL
  x: "", // OWNER: Gradify's X profile URL
  github: "", // OWNER: Gradify's GitHub organisation or profile URL (only if public)
  press: [], // OWNER: URLs of independent press or directory pages about Gradify (an article, a Wikidata item once it exists)
};

const clean = (u) => (typeof u === "string" && /^https:\/\/[^\s<>"']+$/.test(u.trim()) ? u.trim() : "");
/** every real profile, https only, no blanks, no duplicates */
export const sameAs = () => [...new Set([PROFILES.tiktok, PROFILES.instagram, PROFILES.linkedinCompany, PROFILES.youtube, PROFILES.x, PROFILES.github, APP_STORE.ios, APP_STORE.mac, ...PROFILES.press].map(clean).filter(Boolean))];

const DESCRIPTION = "Gradify turns your notes into flashcards and mind maps checked against what you wrote, and schedules revision with spaced repetition. Free courses across 30+ subjects.";

/** the Organization node (an EducationalOrganization is a schema.org Organization) */
export const orgNode = () => ({
  "@type": ["EducationalOrganization", "Organization"], "@id": ID.org, name: "Gradify", alternateName: ["GetGradify", "Gradify study"],
  url: `${ORIGIN}/`, logo: `${ORIGIN}/assets/icons/icon-512.png`, email: "hello@getgradify.com",
  areaServed: ["GB", "Worldwide"],
  ...(sameAs().length ? { sameAs: sameAs() } : {}),
  founder: { "@id": ID.founder },
  description: DESCRIPTION,
});

/** the founder Person node; `founder` is { linkedin, bio } from scripts/seo/pages.mjs. sameAs only when a real profile is filled in. */
export const founderNode = (founder = {}) => ({
  "@type": "Person", "@id": ID.founder, name: "Seren Aitchison", jobTitle: "Founder", worksFor: { "@id": ID.org },
  // from the founder's own note on about.html: studied Medicinal Chemistry
  url: `${ORIGIN}/about.html#from-the-founder`, knowsAbout: ["Medicinal chemistry", "Exam specifications"],
  ...(clean(founder.linkedin) ? { sameAs: [clean(founder.linkedin)] } : {}),
});

export const siteNode = () => ({ "@type": "WebSite", "@id": ID.site, name: "Gradify", alternateName: ["GetGradify"], url: `${ORIGIN}/`, publisher: { "@id": ID.org }, inLanguage: "en-GB" });

/** the homepage's SoftwareApplication (the web app; WebApplication is its schema.org subtype) */
export const appNode = () => ({
  "@type": ["WebApplication", "SoftwareApplication"], "@id": ID.app, name: "Gradify", url: `${ORIGIN}/app.html`, applicationCategory: "EducationalApplication", operatingSystem: "Web",
  isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" }, areaServed: ["GB", "Worldwide"],
  featureList: ["Flashcards from your PDF or notes, each linked to its source line", "Mind maps from notes", "Spaced repetition (FSRS) paced to your exam date", "Free courses in 30+ subjects"],
  publisher: { "@id": ID.org },
});
