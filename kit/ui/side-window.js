// The side window: a second screen of the study app open beside the one you're on, like two apps side by side on a
// tablet. The page and the side window each take half of the space right of the sidebar (the sidebar stays). The
// side window is a white sheet with 12px corners holding the app itself in pane mode (app.html?pane=1#/…: no top
// bar, no sidebar, no tabs), so every screen works there exactly as it does in the page: ask Gradify AI beside your
// notes, keep the plan open while you make cards, read a lesson beside its flashcards.
//
// Open it from the side-window button next to Pin in the breadcrumb, or Shift-click anything in the sidebar to open
// it there. Its header picks the screen, swaps it with the page, opens it in the page, or closes it. Below 1100px
// wide it slides over the page as a sheet instead; on a phone it isn't offered. Whether it's open, and what it shows,
// is remembered on this device ("gradify.side").
//
//   const side = mountSideWindow({ shell, appPath, screens });   side.open("#/ai"); side.toggle(); side.close();
//   inPane    true inside the side window itself (the page marks <html class="in-pane">)
import { esc, readJson, writeJson } from "./store.js";
import { uiIcon } from "./icons.js";

const KEY = "gradify.side";
export const inPane = (() => { try { return new URLSearchParams(location.search).has("pane"); } catch { return false; } })();
if (inPane) document.documentElement.classList.add("in-pane");

/** where a side window starts when nothing was open before: Gradify AI, the assistant that works from your notes */
export const DEFAULT_HREF = "#/ai";
/** the route of an in-app href ("#/deck/12?x" → "deck") */
export const routeOf = (href = "") => String(href).replace(/^[^#]*#\/?/, "").split(/[/?]/)[0] || "today";
/** the address the side window loads for an in-app href */
export const paneSrc = (appPath, href) => `${appPath}?pane=1${String(href).startsWith("#") ? href : `#${String(href).replace(/^[^#]*#?/, "/")}`}`;

export function mountSideWindow({ shell, appPath = location.pathname, screens = [] } = {}) {
  addCss();
  if (inPane || !shell) return { open() {}, close() {}, toggle() {}, isOpen: () => false };
  const state = () => readJson(KEY, { open: false, href: DEFAULT_HREF });
  const save = (s) => writeJson(KEY, { ...state(), ...s });

  const pane = document.createElement("aside");
  pane.className = "sw-pane"; pane.setAttribute("aria-label", "Side window"); pane.hidden = true;
  const options = screens.map((s) => `<option value="#/${esc(s.route)}">${esc(s.label)}</option>`).join("");
  pane.innerHTML = `<div class="sw-head">
      <span class="sw-mark" aria-hidden="true">${uiIcon("split")}</span>
      <label class="sr-only" for="sw-pick">Screen in the side window</label>
      <select id="sw-pick" class="sw-pick">${options}</select>
      <span class="sw-acts">
        <button type="button" class="sw-b" data-sw="swap" title="Swap with the page" aria-label="Swap with the page">${uiIcon("repeat")}</button>
        <button type="button" class="sw-b" data-sw="here" title="Open in the page" aria-label="Open in the page">${uiIcon("expand")}</button>
        <button type="button" class="sw-b" data-sw="close" title="Close the side window" aria-label="Close the side window">${uiIcon("close")}</button>
      </span>
    </div>
    <iframe class="sw-frame" title="Side window"></iframe>`;
  shell.append(pane);
  const frame = pane.querySelector("iframe"), pick = pane.querySelector("select");

  let href = state().href || DEFAULT_HREF;
  const showPick = (h) => { const v = `#/${routeOf(h)}`; if ([...pick.options].some((o) => o.value === v)) pick.value = v; };
  // follow the side window as the learner moves around inside it
  frame.addEventListener("load", () => {
    try {
      const w = frame.contentWindow;
      const note = () => { href = w.location.hash || DEFAULT_HREF; save({ href }); showPick(href); };
      note(); w.addEventListener("hashchange", note);
    } catch { /* not ours: leave it */ }
  });

  const paint = (on) => {
    pane.hidden = !on;
    shell.classList.toggle("sw-split", on);
    document.body.classList.toggle("sw-on", on);
    document.querySelectorAll("[data-side]").forEach((b) => { b.setAttribute("aria-pressed", String(on)); b.title = on ? "Close the side window" : "Open a side window"; });
  };
  const api = {
    isOpen: () => !pane.hidden,
    open(h = href) {
      href = h || DEFAULT_HREF; save({ open: true, href });
      const src = paneSrc(appPath, href);
      if (!frame.src.endsWith(src.replace(appPath, ""))) frame.src = src;
      showPick(href); paint(true);
    },
    close() { save({ open: false }); paint(false); },
    toggle() { api.isOpen() ? api.close() : api.open(); },
  };
  pick.addEventListener("change", () => api.open(pick.value));
  pane.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sw]"); if (!b) return;
    if (b.dataset.sw === "close") api.close();
    if (b.dataset.sw === "here") { const h = href; api.close(); location.hash = h; }
    if (b.dataset.sw === "swap") { const mine = location.hash || "#/today", theirs = href; api.open(mine); location.hash = theirs; }
  });
  // Shift-click a screen in the sidebar (or anything marked data-open-side) to open it in the side window
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]"); if (!a) return;
    const h = a.getAttribute("href");
    const wanted = a.hasAttribute("data-open-side") || (e.shiftKey && a.closest(".lo-side") && /^#\//.test(h));
    if (!wanted || !matchMedia("(min-width: 700px)").matches) return;
    e.preventDefault(); api.open(h);
  }, true);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && api.isOpen() && !matchMedia("(min-width: 1100px)").matches) api.close(); });
  if (state().open && matchMedia("(min-width: 700px)").matches) api.open(state().href);
  return api;
}

function addCss() { if (!document.getElementById("side-window-css")) { const st = document.createElement("style"); st.id = "side-window-css"; st.textContent = CSS; document.head.append(st); } }

const CSS = `
.sw-pane{display:flex;flex-direction:column;min-width:0;background:var(--gl-sheet,#fff);border:1px solid var(--gl-sheet-edge,rgba(0,0,0,.08));border-radius:12px;box-shadow:0 1px 2px rgba(22,22,40,.05),0 24px 60px -36px rgba(22,22,60,.35);overflow:hidden}
.sw-pane[hidden]{display:none}
.sw-head{display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 10px 8px 14px;border-bottom:1px solid color-mix(in srgb,var(--fg) 8%,transparent)}
.sw-mark{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;color:#fff;background:radial-gradient(85% 60% at 88% 6%,#ffb3e6,transparent 68%),linear-gradient(165deg,#8a86ff,#4641ff 46%,#2a1f9e);box-shadow:inset 0 1px 0 rgba(255,250,246,.5)}
.sw-mark svg{width:16px;height:16px}
.sw-pick{flex:1;min-width:0;min-height:36px;padding:0 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--fg) 14%,transparent);background:var(--gl-sheet,#fff);color:var(--fg);font:600 14.5px var(--sans)}
.sw-acts{display:flex;gap:4px}
.sw-b{display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:12px;background:none;color:var(--fg);font-size:17px;cursor:pointer}
.sw-b:hover{background:rgba(var(--ink-rgb,0,0,0),.06)}.sw-b svg{width:18px;height:18px}
.sw-b:focus-visible,.sw-pick:focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:2px}
.sw-frame{flex:1;width:100%;min-height:0;border:0;background:var(--gl-sheet,#fff)}
.lo-sidebtn{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--fg) 14%,transparent);background:var(--gl-sheet,#fff);color:var(--fg);font:600 13px var(--sans);cursor:pointer}
.lo-sidebtn svg{width:15px;height:15px}.lo-sidebtn[aria-pressed="true"]{border-color:color-mix(in srgb,var(--g-accent,#4641ff) 55%,transparent);color:var(--g-accent,#4641ff);background:color-mix(in srgb,var(--g-accent,#4641ff) 8%,var(--gl-sheet,#fff))}
@media (min-width:1100px){
  .app-body .wrap.lo-shell.sw-split{width:calc(100% - 2 * var(--gutter,32px));max-width:none;padding-right:0;grid-template-columns:236px minmax(0,1fr) minmax(0,1fr)}
  .app-body .wrap.lo-shell.lo-railed.sw-split{grid-template-columns:64px minmax(0,1fr) minmax(0,1fr)}
  .lo-shell.sw-split>.sw-pane{grid-column:3;grid-row:2/5;position:sticky;top:72px;height:calc(100vh - 88px);margin-top:8px}
}
@media (max-width:1099px){
  .sw-pane{position:fixed;z-index:60;top:12px;right:12px;bottom:12px;width:min(560px,calc(100vw - 24px));box-shadow:0 30px 80px -20px rgba(10,8,40,.45)}
}
@media (max-width:699px){.lo-sidebtn{display:none}}
html.in-pane{background:var(--gl-sheet,#fff)}
html.in-pane body{background:var(--gl-sheet,#fff)}
html.in-pane:not(#x) body :is(.app-bar,.lo-side,.tabbar,.gx-ws,.sec-screens,.aurora,.lo-pin,.lo-sidebtn,.lo-cracts,.lo-scrim,.gc-banner,.gai-fab,.qd,.gx-totop,.skip-link){display:none!important}
html.in-pane .wrap.lo-shell{display:block;width:auto;max-width:none;margin:0;padding:0}
html.in-pane .app-body .lo-shell>.lo-crumbs{margin:0;padding:12px 20px 0;border:0;border-radius:0;background:none;min-height:0}
html.in-pane .app-body .lo-shell>#view,html.in-pane .app-body main#view{margin:0;padding:14px 20px 48px;border:0;border-radius:0;box-shadow:none;min-height:100vh;background:none}
@media (prefers-reduced-motion:no-preference){.sw-pane:not([hidden]){animation:sw-in .22s cubic-bezier(.2,.8,.2,1)}@keyframes sw-in{from{opacity:0;translate:16px 0}to{opacity:1;translate:0 0}}}
`;
