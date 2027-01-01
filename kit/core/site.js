// Which Gradify site a page belongs to. Every sub-site lives in its own folder on
// getgradify.com (getgradify.com/medgradify/), so a page can say which site it is with
// <meta name="gradify-site" content="MedGradify">, or it's worked out from the folder.
// getgradify.com's own pages belong to no single site: that's LifeOS, the whole family.
import { esc } from "./text.js";
import { GROUPS } from "./sites.js";
import { SITE as CONFIG_SITE } from "../../gradify.config.js";
import { mountSubNav } from "./subnav.js";
import { markNative } from "../native/bridge.js";
markNative();   // inside the phone app: the same app look and behaviour on every bundled page, not only app.html
if (globalThis.document?.documentElement.dataset.native) import("../app/app-chrome.js").then((m) => m.mountAppChrome()).catch((e) => console.warn("App bars", e?.message));

export const SITES = GROUPS.flatMap((g) => g.items);
// "MedGradify" → "medgradify", "TechGradify" → "techgradify"
export const slugOf = (s) => (typeof s === "string" ? s : s.n).split(" · ")[0].toLowerCase().replace(/[^a-z0-9]+/g, "");
// the sub-site's home on getgradify.com
export const pathOf = (s) => `/${slugOf(s)}/`;

export function currentSite() {
  if (typeof document === "undefined") return CONFIG_SITE || null;
  const meta = document.querySelector('meta[name="gradify-site"]')?.content;
  if (meta && SITES.some((s) => s.n === meta)) return meta;
  if (CONFIG_SITE) return CONFIG_SITE;
  const folder = location.pathname.split("/").filter(Boolean)[0];
  return SITES.find((s) => folder && slugOf(s) === folder)?.n || null;
}

// A site's accent colours, on dark and on light: kit/core/accent.js (on its own so pages that only need the colours
// don't load the site navigation)
import { accentOf, accentOnLight } from "./accent.js";
// former site names (kit/core/sites.js), re-exported so pages that already load this module needn't load another
export { canonicalSite, canonicalSites } from "./sites.js";
export { accentOf, accentOnLight };
// A site's name with its first word in the accent colour: "<Med>Gradify", "<Tech>Gradify"
export function nameHtml(s) {
  const m = s.n.match(/^(.+?)(Gradify.*)$/);
  const [first, rest] = m ? [m[1], m[2]] : [s.n.split(" ")[0], s.n.slice(s.n.split(" ")[0].length)];
  // one wrapper, so a flex container (like the top bar) doesn't put a gap inside the name
  return `<span class="site-name"><span class="site-accent" style="color:${accentOf(s)};--acc-l:${accentOnLight(s)}">${esc(first)}</span>${esc(rest)}</span>`;
}

// every page with a sub-site header imports this module, so its phone and tablet menu is mounted here
if (typeof document !== "undefined" && document.querySelector) mountSubNav(document);
// offline support from any page a learner arrives at, not only the homepage (the worker at the site root covers every page)
if (typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof addEventListener === "function") addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
