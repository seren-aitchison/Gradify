import { wireFeel, shortcutHash } from "./feel.js";
import { available as purchasesOn } from "./purchases.js";
import { onOpen as onNotificationOpen } from "./push.js";
import { install as installSpeech } from "./speech.js";
import { isAuthReturn } from "./browser.js";
import { wireShortcuts } from "./shortcuts.js";
// What the phone app can do that a web page can't, with a sensible fallback on the web, so every screen asks for the
// same thing and the app and the website behave alike. Capacitor plugins are used when they're there (the wrapper adds
// @capacitor/haptics, @capacitor/share, @capacitor/status-bar, @capacitor/keyboard); nothing here needs them.
const cap = () => globalThis.Capacitor ?? null;
const plug = (n) => cap()?.Plugins?.[n] ?? null;
/** running inside the phone app */
export const native = () => Boolean(cap()?.isNativePlatform?.());
const off = () => { try { return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches || localStorage.getItem("gradify.haptics") === "off"; } catch { return false; } };

/** a small tap on the phone: "tap" (a choice), "good" (right answer), "bad" (wrong), "win" (finish). Silent where there's no motor. */
export function haptic(kind = "tap") {
  if (off()) return false;
  const H = plug("Haptics");
  try {
    if (H) {
      if (kind === "good" || kind === "win" || kind === "correct" || kind === "complete") H.notification?.({ type: "SUCCESS" }); else if (kind === "bad" || kind === "incorrect") H.notification?.({ type: "ERROR" }); else H.impact?.({ style: kind === "thud" ? "MEDIUM" : "LIGHT" });
      return true;
    }
    const pattern = { tap: 8, good: [12, 40, 12], bad: [40], win: [15, 50, 15, 50, 40] }[kind] ?? 8;
    return Boolean(globalThis.navigator?.vibrate?.(pattern));
  } catch { return false; }
}

/** share text, a link or a picture: the phone's own sheet. Returns "shared" | "cancelled" | "unsupported". */
export async function share({ title = "", text = "", url = "", file = null } = {}) {
  try {
    const S = plug("Share");
    if (S && !file) { await S.share({ title, text, url, dialogTitle: title || "Share" }); return "shared"; }
    const nav = globalThis.navigator;
    if (file && nav?.canShare?.({ files: [file] })) { await nav.share({ files: [file], title, text }); return "shared"; }
    if (nav?.share) { await nav.share({ title, text, url }); return "shared"; }
  } catch (e) { if (e?.name === "AbortError" || /cancel/i.test(e?.message || "")) return "cancelled"; }
  return "unsupported";
}

/** "Print": a page of the site's own making (an exam paper, a class poster, a planner insert) shown for printing or saving.
 *  On the website it opens in a new window and the print dialog. A phone web view has neither (no second window, no print dialog),
 *  so in the app the page opens full screen with a "Share or save" button: the phone's share sheet then offers Save to Files,
 *  AirDrop, Mail and, on iPhone, Print. `html` is a whole document or just a body. */
export function printHtml(html, { title = "Gradify", doc = globalThis.document } = {}) {
  const page = /<html[\s>]/i.test(html) ? html : `<!doctype html><meta charset="utf-8"><title>${String(title).replace(/[<&]/g, " ")}</title><body style="font:16px/1.5 system-ui;max-width:720px;margin:24px auto;padding:0 16px">${html}`;
  if (!native()) { const w = globalThis.open?.("", "_blank"); if (!w) return false; w.document.write(page); w.document.close(); w.print(); return true; }
  doc.querySelector(".pv-sheet")?.remove();
  const sheet = doc.createElement("div"); sheet.className = "pv-sheet"; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", title);
  const bar = doc.createElement("div"); bar.className = "pv-bar";
  const close = doc.createElement("button"); close.type = "button"; close.className = "pv-close"; close.textContent = "Close";
  const name = doc.createElement("b"); name.textContent = title;
  const send = doc.createElement("button"); send.type = "button"; send.className = "pv-share"; send.textContent = "Share or save";
  const frame = doc.createElement("iframe"); frame.className = "pv-frame"; frame.setAttribute("title", title); frame.srcdoc = page;
  close.addEventListener("click", () => sheet.remove());
  send.addEventListener("click", async () => {
    const file = new File([page], `${String(title).replace(/[^\w -]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "gradify"}.html`, { type: "text/html" });
    await share({ title, file });
  });
  bar.append(close, name, send); sheet.append(bar, frame); doc.body.append(sheet);
  return true;
}

/** keep the screen on while something is running (a live quiz on the board, a timed mock); returns a release function */
export async function keepAwake() {
  try { const l = await globalThis.navigator?.wakeLock?.request("screen"); return () => l?.release().catch(() => {}); } catch { return () => {}; }
}

/** The bundled site names every file (scripts/build-app.mjs nameFiles), because the app's server turns a folder address into the home
 *  screen. Links that scripts make at run time go through here: /subjects/?x=1#a → /subjects/index.html?x=1#a. */
export const appPath = (href) => String(href ?? "").replace(/^([^#?]*\/)([#?].*)?$/, (all, path, rest = "") => (path === "/" || /^(https?:|mailto:|tel:|data:|\/\/)/.test(path) ? all : `${path}index.html${rest}`));
const SITE_HOST = /^https?:\/\/(www\.)?getgradify\.com(?=[/?#]|$)/i;
/** an address on getgradify.com as the same page inside the app (/subjects/, /app.html#/x), or null for anywhere else */
export const localPath = (href) => (SITE_HOST.test(String(href || "")) ? appPath(String(href).replace(SITE_HOST, "") || "/") : null);

// The page's CSP doesn't allow fetch() of blob: addresses (and shouldn't), so the blob behind an object URL is remembered as it's made.
const blobs = new Map();
let tracking = false;
export function trackBlobs() {
  if (tracking || typeof URL?.createObjectURL !== "function") return; tracking = true;
  const make = URL.createObjectURL.bind(URL), drop = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = (o) => { const u = make(o); if (o instanceof Blob) blobs.set(u, o); return u; };
  URL.revokeObjectURL = (u) => { setTimeout(() => blobs.delete(u), 5000); return drop(u); };   // the share sheet is opened after the page's own revoke
}
const dataUrlBlob = (u) => { const m = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(u); if (!m) return null; const raw = m[2] ? atob(m[3]) : decodeURIComponent(m[3]); return new Blob([Uint8Array.from(raw, (c) => c.charCodeAt(0))], { type: m[1] || "application/octet-stream" }); };

/** Save a blob/data download. An iPhone web view ignores <a download>, so the file goes to the share sheet (Save to Files, AirDrop,
 *  Mail). Returns true if handled; false means "let the browser try". */
export async function saveDownload(a) {
  try {
    const blob = blobs.get(a.href) ?? dataUrlBlob(a.href); if (!blob) return false;
    const file = new File([blob], a.getAttribute("download") || "gradify-file", { type: blob.type || "application/octet-stream" });
    return (await share({ title: file.name, file })) !== "unsupported";
  } catch { return false; }
}

let wired = false;
/** the page behaves like an app: downloads, links to the website and links from outside all stay in the app */
function wireNative() {
  if (wired) return; wired = true; trackBlobs(); installSpeech(); wireFeel(); wireShortcuts();
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {   // the site's ~20 export buttons make an <a download> and click it
    if (this.hasAttribute("download") && /^(blob|data):/.test(this.href)) { saveDownload(this).then((ok) => { if (!ok) click.call(this); }); return; }
    return click.call(this);
  };
  document.addEventListener("click", (e) => {
    const a = e.target?.closest?.("a[href]"); if (!a || e.defaultPrevented || e.button) return;
    if (a.hasAttribute("download") && /^(blob|data):/.test(a.href)) { e.preventDefault(); saveDownload(a).then((ok) => { if (!ok) click.call(a); }); return; }
    const raw = a.getAttribute("href") || "";   // a link a script made at run time, still pointing at a folder
    if (!a.target && /^\/[^/]/.test(raw) && appPath(raw) !== raw) { e.preventDefault(); location.assign(appPath(raw)); return; }
    const local = localPath(a.href);   // a link to getgradify.com opens the bundled copy: it works offline and keeps the person signed in
    if (local !== null && !a.target) { e.preventDefault(); location.assign(local); }
  }, true);
  // a getgradify.com link opened from outside (a sign-in email, a class invite) arrives as a universal link: show it here
  plug("App")?.addListener?.("appUrlOpen", ({ url }) => {
    if (isAuthReturn(url)) { globalThis.__gradifyOauthUrl = url; document.dispatchEvent(new CustomEvent("gradify:oauth", { detail: { url } })); return; }   // back from Google or Microsoft: the store finishes the sign-in
    const quick = shortcutHash(url); if (quick) { location.hash = quick; return; }   // a Home Screen quick action
    const l = localPath(url); if (l !== null) location.assign(l);
  });
  // a tap on a notification (kit/native/push.js) goes to the page it names
  onNotificationOpen((url) => { const l = localPath(url) ?? (/^\/[^/]/.test(url) ? appPath(url) : null); if (l !== null) location.assign(l); });
}

/** A website page inside the app (pricing, subjects, a course) is shown with an app's top bar: back, and the page's title. The website's own header and footer are hidden by CSS (kit/styles/base.css). */
export function nativeBar(doc = document) {
  if (doc.querySelector(".native-bar") || !doc.querySelector(".hub-bar")) return false;
  const bar = doc.createElement("div"); bar.className = "native-bar";
  const back = doc.createElement("button"); back.type = "button"; back.className = "nb-back"; back.setAttribute("aria-label", "Back");
  back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
  back.addEventListener("click", () => { if (globalThis.history?.length > 1) globalThis.history.back(); else globalThis.location.assign("/app.html#/today"); });
  const title = doc.createElement("div"); title.className = "nb-title";
  title.textContent = (doc.querySelector("main h1")?.textContent || doc.title || "Gradify").replace(/\s+/g, " ").trim().split(/[.:|]/)[0].slice(0, 40);
  if (doc.querySelector("main #plus-cta")) title.textContent = "Plans";
  bar.append(back, title); doc.body.prepend(bar);
  // each plan folds its long list behind a button, so the plans fit a phone
  doc.querySelectorAll("main .plan").forEach((plan) => {
    if (plan.querySelector(".plan-fold") || !plan.querySelector("ul")) return;
    plan.classList.add("fold");
    const b = doc.createElement("button"); b.type = "button"; b.className = "plan-fold"; b.textContent = "See everything included"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", () => { const open = plan.classList.toggle("open"); b.textContent = open ? "Show less" : "See everything included"; b.setAttribute("aria-expanded", String(open)); });
    (plan.querySelector(".cta") ?? plan.lastElementChild).before(b);
  });
  return true;
}

/** the "app" look: the page is told it's in the app (the CSS hides website-only chrome, adds safe-area padding) */
export function markNative() { if (native()) { document.documentElement.dataset.native = "1"; document.documentElement.dataset.platform = String(cap()?.getPlatform?.() || ""); if (purchasesOn()) document.documentElement.dataset.iap = "1"; wireNative(); try { nativeBar(); } catch { /* optional */ } statusBar(); globalThis.document?.addEventListener?.("gradify:theme", statusBar); } }

// Capacitor names the style after the background: "LIGHT" is dark text for a light screen
export function statusBar() { try { plug("StatusBar")?.setStyle?.({ style: globalThis.document?.documentElement?.dataset?.theme === "dark" ? "DARK" : "LIGHT" })?.catch?.(() => {}); } catch { /* optional */ } }

/** Sign in with Apple, the phone's own sheet (App Store rule 4.8: offered wherever Google sign-in is). Resolves { idToken, nonce }
 *  for supabase.auth.signInWithIdToken, or null if the person cancelled. The nonce Apple signs is the SHA-256 of a random one;
 *  Supabase is given the random one and checks the two match, so a stolen token can't be replayed. Needs the AppleSignIn plugin
 *  (@capacitor-community/apple-sign-in, the community plugin); on the web it throws, because the web button isn't offered. */
/** true in the iPhone app when the Apple plugin is there (everywhere else Apple goes through the browser window or the website redirect) */
export const appleNative = () => native() && String(cap()?.getPlatform?.()) === "ios" && Boolean(plug("SignInWithApple"));
export async function signInWithApple() {
  const A = plug("SignInWithApple");
  if (!native() || !A) throw new Error("Sign in with Apple is only available in the iPhone app.");
  const raw = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(24)), (b) => b.toString(16).padStart(2, "0")).join("");
  const hashed = Array.from(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw))), (b) => b.toString(16).padStart(2, "0")).join("");
  try {
    const r = (await A.authorize({ scopes: "email name", nonce: hashed }))?.response;
    if (!r?.identityToken) throw new Error("Apple didn't send a sign-in token. Please try again.");
    return { idToken: r.identityToken, nonce: raw };
  } catch (e) {
    if (e?.code === "CANCELLED" || /cancel|1001/i.test(e?.message || "")) return null;   // the plugin reports Apple's "cancelled" as error 1001
    throw e;
  }
}
