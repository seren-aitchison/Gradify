// Gradify's light and dark themes, on every page of every site. A classic (not module) script loaded straight after
// kit/styles/base.css in each page's <head>, so the theme is set before the first paint and a page never flashes the
// wrong colours.
//
//   localStorage "gradify.theme" = "light" (the default) | "dark" | "system" (follow the device)
//   <html data-theme="dark|light">  the resolved theme; the colours are tokens in kit/styles/base.css
//
// It's a choice for this device, like the device's own appearance setting, so it isn't synced to the account.
// It also adds a sun/moon switch to the top bar of every page, and exposes window.gradifyTheme for Settings.
(function () {
  var KEY = "gradify.theme", root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  // light until someone chooses otherwise: dark, or "Match my device" in Settings
  function choice() { try { var v = localStorage.getItem(KEY); return v === "dark" || v === "system" ? v : "light"; } catch (e) { return "light"; } }
  function resolved(c) { return c === "system" ? (media && media.matches ? "light" : "dark") : c; }
  function apply() {
    var t = resolved(choice());
    root.dataset.theme = t;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "light" ? "#f8f9fc" : "#09090b");
    var btns = document.querySelectorAll(".theme-btn");
    for (var i = 0; i < btns.length; i++) { btns[i].setAttribute("aria-pressed", String(t === "light")); btns[i].setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode"); btns[i].title = btns[i].getAttribute("aria-label"); }
    try { document.dispatchEvent(new CustomEvent("gradify:theme", { detail: { theme: t, choice: choice() } })); } catch (e) { /* old browser */ }
  }
  function set(c) { try { localStorage.setItem(KEY, c); } catch (e) { /* storage blocked: this page only */ } apply(); }
  apply();
  if (media) { var onChange = function () { if (choice() === "system") apply(); }; media.addEventListener ? media.addEventListener("change", onChange) : media.addListener(onChange); }
  // another tab changed it
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  window.gradifyTheme = { get: choice, resolved: function () { return resolved(choice()); }, set: set };

  var SUN = '<svg class="t-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg class="t-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>';
  function mount() {
    var bar = document.querySelector("header.bar, header.sub-nav");
    if (!bar || bar.querySelector(".theme-btn")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "icon-btn theme-btn"; b.innerHTML = SUN + MOON;
    b.addEventListener("click", function () { set(resolved(choice()) === "light" ? "dark" : "light"); });
    var host = bar.querySelector(".right, .sub-right");
    if (host) host.insertBefore(b, host.firstChild);
    else { var chip = bar.querySelector(".mode-chip"); chip ? bar.insertBefore(b, chip) : bar.appendChild(b); }
    apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();

// The Studio's palette (kit/studio/: a theme, or a palette made from one colour). Saved on this device as ready-made CSS
// variables for light and dark, each already checked for contrast, and set on <html> before first paint. Nothing saved means
// nothing set: Gradify looks as it always did. Re-applied whenever the theme changes.
(function () {
  var KEY = "gradify.studio", root = document.documentElement, set = [];
  function apply() {
    var i; for (i = 0; i < set.length; i++) root.style.removeProperty(set[i]);
    set = [];
    var s; try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; }
    var v = s && s.vars && s.vars[root.dataset.theme === "dark" ? "dark" : "light"]; if (!v) return;
    for (var k in v) if (/^--[a-z0-9-]+$/.test(k) && /^[#0-9a-z, .()%-]+$/i.test(String(v[k]))) { root.style.setProperty(k, String(v[k])); set.push(k); }
  }
  apply();
  document.addEventListener("gradify:theme", apply);
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  window.gradifyStudioApply = apply;
})();

// Reading and accessibility settings (kit/core/access-panel.js has the panel and the details). Each setting is chosen
// on its own, never bundled by diagnosis, and applied here before the first paint as attributes on <html>, which
// kit/styles/base.css styles: data-a-size, data-a-font, data-a-spacing, data-a-lines, data-a-measure, data-a-tint,
// data-a-contrast, data-a-motion, data-a-links, data-a-focus, data-a-density and the distraction controls
// (data-a-game, data-a-social, data-a-tips). Kept on this device, like the theme.
(function () {
  var KEY = "gradify.access", root = document.documentElement;
  // both reading fonts are served from Gradify itself (assets/fonts/reading.css), never from Google Fonts
  var FONTS = { hyperlegible: 1, lexend: 1 };
  function prefs() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function apply() {
    var p = prefs(), names = ["size", "font", "spacing", "lines", "measure", "tint", "contrast", "motion", "links", "focus", "readaloud", "density", "game", "social", "tips", "sound", "soft"];
    for (var i = 0; i < names.length; i++) { var v = p[names[i]]; if (v && v !== "default") root.setAttribute("data-a-" + names[i], v); else root.removeAttribute("data-a-" + names[i]); }
    if (p.font && FONTS[p.font] && !document.getElementById("a-fonts")) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.id = "a-fonts";
      l.href = "/assets/fonts/reading.css"; document.head.appendChild(l);
    }
    try { document.dispatchEvent(new CustomEvent("gradify:access", { detail: p })); } catch (e) { /* old browser */ }
  }
  apply();
  // the device, before anything draws (kit/ui/responsive.js deviceKind keeps it up to date): a finger as the main
  // pointer on a short screen is a phone, on a longer one a tablet; anything else is a computer
  try { var coarse = matchMedia("(pointer: coarse)").matches, short = Math.min(screen.width, screen.height); root.setAttribute("data-device", !coarse ? "computer" : short < 600 ? "phone" : "tablet"); } catch (e) { /* old browser */ }
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(); });
  var base = (document.currentScript && document.currentScript.src) || "";
  function open(from) { import(base.replace(/theme-boot\.js(\?.*)?$/, "access-panel.js")).then(function (m) { m.openAccessPanel(from); }); }
  window.gradifyAccess = { get: prefs, apply: apply, open: open,
    set: function (k, v) { var p = prefs(); if (v == null || v === "default") delete p[k]; else p[k] = v; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* this page only */ } apply(); } };
  var AA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19 8.5 5h1L15 19M5.2 14h7.6"/><path d="M17 10.5c.6-.9 1.6-1.4 2.6-1.2 1.1.2 1.9 1.1 1.9 2.3V19m0-4.5c-2.9 0-4.7.8-4.7 2.4 0 1.3 1 2.1 2.2 2.1 1.4 0 2.5-1 2.5-2.6"/></svg>';
  function mount() {
    var bar = document.querySelector("header.bar, header.sub-nav");
    if ((bar && bar.querySelector(".access-btn")) || document.querySelector(".access-float")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = bar ? "icon-btn access-btn" : "icon-btn access-btn access-float"; b.innerHTML = AA;
    b.setAttribute("aria-label", "Text and display settings"); b.title = "Text and display settings";
    b.setAttribute("aria-haspopup", "dialog");
    // icon only, like the theme button beside it: its name is in aria-label and title, and the phone menu spells it out
    b.addEventListener("click", function () { open(b); });
    // pages without a top bar (terms, privacy, quality…) get the button in the corner, so the settings are on every page
    if (!bar) document.body.appendChild(b);
    else { var t = bar.querySelector(".theme-btn"); if (t) t.parentNode.insertBefore(b, t); else { var host = bar.querySelector(".right, .sub-right"); host ? host.insertBefore(b, host.firstChild) : bar.appendChild(b); } }
    // read aloud: select any text and a "Read aloud" button appears beside it
    if (prefs().readaloud === "on") import(base.replace(/theme-boot\.js(\?.*)?$/, "access-panel.js")).then(function (m) { m.readAloud(); });
    // tooltips on every page: each title="…" hint shows on keyboard focus too, stays while hovered, Escape hides it
    if (base) import(base.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/tips.js")).then(function (m) { m.mountTips(); }).catch(function () { /* hints stay as titles */ });
    // tables that would be wider than the screen scroll by themselves, not the page (and the device stays current)
    if (base) import(base.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/responsive.js")).then(function (m) { m.mountResponsive(); }).catch(function () { /* tables as they are */ });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();

// "Skip to content" (every page, scripts/sync-headers.mjs): move focus to the main content without changing the
// address. Course and app pages route by the part after "#", so following the link's own href would change the view.
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a.skip-link"); if (!a) return;
  var t = document.getElementById((a.getAttribute("href") || "").slice(1)); if (!t) return;
  e.preventDefault();
  if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1");
  t.focus({ preventScroll: true }); t.scrollIntoView({ block: "start" });
});

// Liquid Glass on the GPU (kit/ui/liquid-gl.js), once the page has loaded and gone quiet. On by default on desktop (a mouse
// or trackpad and a screen wider than 1020px, not an iPad or Android tablet); phones and tablets keep the frosted CSS glass (kit/styles/base.css, the
// look of the Pro banner), since the GPU material bends and magnifies what's behind the lesson dock. localStorage
// "gradify.glass": "on", "lite" or "force" turns it on anywhere, "off" turns it off anywhere.
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  if (!src || !("noModule" in HTMLScriptElement.prototype)) return;
  var pref = null; try { pref = localStorage.getItem("gradify.glass"); } catch (e) { /* storage blocked: CSS glass */ }
  // a tablet with a trackpad or mouse reports a fine pointer and a wide screen, but it's a tablet: frosted glass.
  // iPadOS reports itself as a Mac, so an iPad is told apart by its touch screen; Android says so in its user agent
  // (or in navigator.userAgentData, where Chromium has it)
  var ipad = /iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || "") && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(navigator.userAgent) || (navigator.userAgentData && navigator.userAgentData.platform === "Android");
  var desktop = !ipad && !android && !!(window.matchMedia && matchMedia("(pointer: fine) and (min-width: 1021px)").matches);
  // GPU Liquid Glass is paused (laggy, too strong): frosted CSS glass everywhere. Opt back in with localStorage "gradify.glass" = "force".
  if (pref !== "force") return;
  if (pref === "off" || !(desktop || /^(on|lite|force)$/.test(pref || ""))) return;
  var go = function () { import(src.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/liquid-gl.js")).then(function (m) { m.start(); }).catch(function () { /* CSS glass stays */ }); };
  var later = function () { "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300); };
  if (document.readyState === "complete") later(); else addEventListener("load", later);
})();

// Gradify motifs (kit/ui/motifs.js): a few line ribbons at the page's edges, behind everything and never under bare text.
// Loaded once the page is quiet; nothing on the page waits for them.
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  if (!src || !("noModule" in HTMLScriptElement.prototype)) return;
  // none below 1100px wide (MIN_WIDTH in motifs.js): no gutters to put them in, so nothing to download or measure
  if (window.matchMedia && matchMedia("(max-width: 1099px)").matches) return;
  var go = function () { import(src.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/motifs.js")).then(function (m) { m.mountMotifs(); }).catch(function () { /* the plain page is fine */ }); };
  var later = function () { "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 400); };
  if (document.readyState === "complete") later(); else addEventListener("load", later);
})();

// The trail (kit/ui/trail.js): where you are, pinned to the top once the page's own breadcrumb scrolls away, with the
// pages beside this one and reading progress; and play (kit/ui/play.js): cards that glow under the pointer, press
// down and rise into view. Once the page is quiet.
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  if (!src || !("noModule" in HTMLScriptElement.prototype) || window.top !== window) return;
  var go = function () { import(src.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/trail.js")).then(function (m) { m.mountTrail(); }).catch(function () { /* no trail */ });
    import(src.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/play.js")).then(function (m) { m.mountPlay(); }).catch(function () { /* still cards */ }); };
  var later = function () { "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 500); };
  if (document.readyState === "complete") later(); else addEventListener("load", later);
})();

// "Make your free account" (kit/ui/join.js): the sign-up screen a signed-out visitor sees after 30 seconds on Gradify.
// Its module (and everything it needs) loads only for someone signed out, once the page is quiet.
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  if (!src || !("noModule" in HTMLScriptElement.prototype) || window.top !== window) return;
  try { if (Object.keys(localStorage).some(function (k) { return /^sb-[\w-]+-auth-token$/.test(k); })) return; } catch (e) { return; }
  var go = function () { import(src.replace(/core\/theme-boot\.js(\?.*)?$/, "ui/join.js")).then(function (m) { m.mountJoin(); }).catch(function () { /* no sign-up screen */ }); };
  var later = function () { "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 600); };
  if (document.readyState === "complete") later(); else addEventListener("load", later);
})();

// Analytics consent and Google Analytics (kit/core/consent.js): the cookie banner, and Google Analytics only after
// "Accept analytics". Loaded from here so every page that has this script gets it.
(function () {
  var src = (document.currentScript && document.currentScript.src) || "";
  if (!src || window.gradifyConsent) return;
  // events sent before consent.js arrives wait here; it sends them only if analytics is allowed, and drops them otherwise
  var q = [];
  window.gradifyConsent = { stub: true, q: q, event: function (n, p) { if (q.length < 50) q.push([n, p]); } };
  var s = document.createElement("script"); s.src = src.replace(/theme-boot\.js(\?.*)?$/, "consent.js"); s.async = true;
  document.head.appendChild(s);
})();

// The Studio's colour (kit/game/studio.js paletteFrom, kit/app/studio-views.js applyLook): localStorage "gradify.studio"
// holds the solids for light and dark pages, already checked for contrast. Set before the first paint; no choice, no change.
(function () {
  var v = null; try { v = JSON.parse(localStorage.getItem("gradify.studio") || "null"); } catch (e) { /* storage blocked */ }
  if (!v || !v.pal || !v.pal.l || !v.pal.d) return;
  var ok = /^#[0-9a-f]{6}$/i, r = document.documentElement, p = v.pal;
  if (![p.l[0], p.l[1], p.d[0], p.d[1]].every(function (c) { return ok.test(c || ""); })) return;
  r.setAttribute("data-studio", "on");
  r.style.setProperty("--studio-l", p.l[0]); r.style.setProperty("--studio-l-on", p.l[1]);
  r.style.setProperty("--studio-d", p.d[0]); r.style.setProperty("--studio-d-on", p.d[1]);
})();

// The app icon a learner picked on the dots board (kit/game/app-icons.js, localStorage "gradify.appicon"): the tab icon
// on every page, and the icon iPhone and iPad use the next time Gradify is added to the Home Screen. No choice, no change.
(function () {
  function apply() {
    var v = null; try { v = JSON.parse(localStorage.getItem("gradify.appicon") || "null"); } catch (e) { /* storage blocked */ }
    var links = document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]');
    for (var i = 0; i < links.length; i++) {
      var l = links[i];
      if (!l.dataset.gHref) l.dataset.gHref = l.getAttribute("href") || "";
      if (!v || !v.svg) { l.setAttribute("href", l.dataset.gHref); continue; }
      if (l.rel === "apple-touch-icon") { if (v.png) l.setAttribute("href", v.png); }
      else { l.setAttribute("href", v.svg); l.setAttribute("type", "image/svg+xml"); l.removeAttribute("sizes"); }
    }
  }
  window.gradifyAppIcon = apply;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
  window.addEventListener("storage", function (e) { if (e.key === "gradify.appicon") apply(); });
})();

// Rainbow headlines: four neighbouring colours from a random place on the wheel, new for each headline and each screen.
// Two sets per headline, deep for light mode and bright for dark, so either keeps its contrast (kit/styles/base.css).
(function () {
  var LIGHT = ["#4641ff", "#8c27ca", "#b0208f", "#d1154a", "#c2410c", "#a16207", "#0b7a67", "#0a66c2"];
  var DARK = ["#8a87ff", "#c98bff", "#f573e0", "#ff6b8b", "#ff8a4c", "#ffc002", "#40d4b1", "#4cc3ff"];
  var HEADS = ".grad, .ds-spectrum, .hero h1 em, .td-head h1, .pm #pm-h, .st-head h1, .me-head h1, [data-tone] h1";
  function paint(el) {
    var start = Math.floor(Math.random() * LIGHT.length), n = Math.random() < 0.5 ? 3 : 4, way = Math.random() < 0.5 ? 1 : -1;
    [["--rb-l", LIGHT], ["--rb-d", DARK]].forEach(function (p) {
      var stops = []; for (var i = 0; i < n; i++) stops.push(p[1][(start + way * i + p[1].length * 4) % p[1].length]);
      el.style.setProperty(p[0], "linear-gradient(90deg, " + stops.join(", ") + ")");
    });
    el.setAttribute("data-rb", "");
  }
  function sweep() { var all = document.querySelectorAll(HEADS); for (var i = 0; i < all.length; i++) if (!all[i].hasAttribute("data-rb")) paint(all[i]); }
  var queued = 0;
  function mount() {
    sweep();
    // screens drawn later (the app) get theirs as they appear
    if (window.MutationObserver) new MutationObserver(function () { if (!queued) queued = requestAnimationFrame(function () { queued = 0; sweep(); }); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
