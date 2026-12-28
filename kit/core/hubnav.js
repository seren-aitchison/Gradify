// The hub header's behaviour (the markup is written into each page by scripts/sync-headers.mjs): the menu on phones,
// Gradify-wide search (⌘K or "/"), and "Sign in" becoming "Account" for someone signed in. The same on every hub
// page, so nothing in the header depends on which page you're on.
import { mountGlobalNav } from "../ui/global-nav.js";
import { menuSettings } from "./menu-set.js";

const $ = (s) => document.querySelector(s);
const bar = $("header.hub-bar"), btn = $("#menu-btn"), menu = $("#menu");

if (bar && btn && menu && !bar.dataset.wired) {
  bar.dataset.wired = "1";
  const setMenu = (open) => {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); btn.focus(); } });
  document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest("#menu, #menu-btn")) setMenu(false); });

  // on phones the bar keeps only search and the menu, so the reading settings and the theme switch are in the menu too
  menuSettings(menu, { close: () => setMenu(false), from: btn });

  // search everything from any page: the button sits first on the right of the bar
  mountGlobalNav({ button: bar.querySelector(".right") });

  // every subject one click from the header ("Subjects" opens them all; on a phone, a fold-out in the menu)
  import("../ui/jump.js").then((m) => m.mountJump(bar)).catch(() => {});

  // signed in (a Supabase session in this browser): the link goes to the account, under that name
  const signedIn = (() => { try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k) && localStorage.getItem(k)); } catch { return false; } })();
  if (signedIn) document.querySelectorAll(".hub-signin").forEach((a) => { a.textContent = "Account"; });
}

// the footer's year, on every hub page
document.querySelectorAll(".hub-year").forEach((y) => { y.textContent = String(new Date().getFullYear()); });

// small spot drawings beside the section headings of the marketing and guide pages (kit/ui/spot.js); never on lessons,
// questions, worksheets or texts, where the page is the study material itself
if (!/^\/(lessons|revision|questions|worksheets|poems|set-texts|topics|subjects|glossary|a-level|gcse|ks2|ap|reference|content|library|poc|labs|tools\/.+|verify|proof|pack|send|app|site-map|404|status|changelog|feed|llms)\b/.test(location.pathname) && !matchMedia("(prefers-reduced-data: reduce)").matches) {
  (globalThis.requestIdleCallback || setTimeout)(() => import("../ui/spot.js").then((m) => {
    const main = document.querySelector("main") || document.body;
    m.spots(main, { max: 10, only: "main h2, article h2, section > h2, main h3", gap: 220, minWords: 2, items: "main li", itemMax: 14 });
  }).catch(() => {}));
}
