// "Make your free account". Once a signed-out visitor has spent 30 seconds on Gradify (counted while a page is on
// screen, across pages, in this tab) a small dismissible bar offers an account. Its button opens the full screen, which
// closes through "Carry on without signing in" (or by signing up or in). Closing either keeps it away for a week (KEY).
// Loaded from kit/core/theme-boot.js on every page; nothing loads until it's due.
//
// Never shown: to anyone signed in (or coming back from a sign-in link), in an embed, to automated browsers and
// crawlers (a page-covering screen counts against a page in search), on the legal and status pages, or on a page with
// <meta name="gradify-join" content="off">. In the study app it waits until set-up, a study session or a dialog is over.
// To see it now: add ?join=now to the address, or set localStorage "gradify.join" to "force".
//
// The account calls are the app's own (kit/data/store.js CloudStore): email and password, Google when it's switched
// on, and the reset email. The password goes straight to Supabase and is never kept or logged here.
// The right-hand panel shows what Gradify does, never reviews. Styles: CSS below (scoped to .gj).
import { esc } from "../core/text.js";

export const DUE_MS = 30_000;
export const AWAY_MS = 7 * 864e5;
const KEY = "gradify.join", CLOCK = "gradify.join.t";
const SKIP_PATHS = /^\/(privacy|terms|community-policy|ai-usage|status|verify|send|404)(\.html)?$|^\/(campaign|labs|poc|department)\//;
const BOT = /bot|crawl|spider|slurp|lighthouse|google-inspectiontool|headless|prerender|preview/i;

const read = (store, k) => { try { return store.getItem(k); } catch { return null; } };
const write = (store, k, v) => { try { store.setItem(k, v); } catch { /* storage blocked */ } };

/** whether this visitor may see the screen at all (pure, for tests): false means never on this page */
export function eligible({ path = "/", search = "", hash = "", ua = "", webdriver = false, framed = false, signedIn = false, off = false, last = null, force = false, now = Date.now() } = {}) {
  if (force) return true;
  if (signedIn || framed || off || webdriver || BOT.test(ua)) return false;
  if (SKIP_PATHS.test(path)) return false;
  if (/[#&?](access_token|refresh_token|code|error_description)=/.test(`${search}${hash}`)) return false;
  if (last && now - last < AWAY_MS) return false;
  return true;
}

/** the page is busy with something the screen mustn't interrupt (set-up, a study session, an open dialog, the cookie question) */
export function busy(doc = document) {
  return doc.documentElement.classList.contains("onb")
    || Boolean(doc.querySelector(".study-session, dialog[open], [aria-modal='true']:not(.gj), .gc-banner, .gc-dialog"));
}

const signedInHere = () => { try { return Object.keys(localStorage).some((k) => /^sb-[\w-]+-auth-token$/.test(k)); } catch { return false; } };
const lastSeen = () => { const v = read(localStorage, KEY); if (!v || v === "force") return null; try { return JSON.parse(v).at || null; } catch { return null; } };
const forced = () => read(localStorage, KEY) === "force" || /[?&]join=now\b/.test(location.search);
const ev = (name, p) => { try { globalThis.gradifyConsent?.event(name, p); } catch { /* analytics off */ } };

/** start counting; the screen opens once DUE_MS of time on screen has passed */
export function mountJoin() {
  const force = forced();
  const ok = eligible({ path: location.pathname, search: location.search, hash: location.hash, ua: navigator.userAgent, webdriver: navigator.webdriver === true,
    framed: window.top !== window, signedIn: signedInHere(), off: document.querySelector('meta[name="gradify-join"]')?.content === "off", last: lastSeen(), force });
  if (!ok) return;
  let spent = force ? DUE_MS - 1000 : Number(read(sessionStorage, CLOCK)) || 0, tick = null;
  const step = () => {
    if (document.visibilityState !== "visible") return;
    spent += 1000; write(sessionStorage, CLOCK, String(spent));
    if (spent < DUE_MS || busy() || signedInHere()) return;
    clearInterval(tick); showBanner();
  };
  tick = setInterval(step, 1000);
}

// What a visitor gets unasked: a small bar along the bottom that leaves the page usable. The full screen above it only
// opens when they press the button. (A page-covering pop-up counts against a page in search.)
function showBanner() {
  if (document.querySelector(".gj-bar")) return;
  if (!document.getElementById("join-bar-css")) { const st = document.createElement("style"); st.id = "join-bar-css"; st.textContent = BAR_CSS; document.head.append(st); }
  const bar = document.createElement("aside");
  bar.className = "gj-bar"; bar.setAttribute("aria-label", "Make a free account");
  bar.innerHTML = `<p>Keep your progress on every device.</p><button type="button" class="gj-bar-go">Create free account</button><button type="button" class="gj-bar-no">Not now</button>`;
  const shut = (how) => { write(localStorage, KEY, JSON.stringify({ at: Date.now(), how })); bar.remove(); };
  bar.querySelector(".gj-bar-go").addEventListener("click", () => { shut("opened"); openJoin({ reason: "banner" }); });
  bar.querySelector(".gj-bar-no").addEventListener("click", () => { ev("join_dismiss", { reason: "banner" }); shut("not-now"); });
  document.body.append(bar);
  ev("join_view", { reason: "banner" });
}
const BAR_CSS = `.gj-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:900;max-width:560px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border:1px solid rgba(128,128,128,.35);border-radius:12px;background:var(--gl-sheet,#fff);color:var(--fg);font-family:var(--sans);box-shadow:0 12px 32px -12px rgba(0,0,0,.35)}
.gj-bar p{flex:1 1 180px;margin:0;font-size:14px;font-weight:600}
.gj-bar button{min-height:44px;padding:0 14px;border-radius:12px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}
.gj-bar-go{border:0;background:#4641ff;color:#fff}
.gj-bar-no{border:0;background:transparent;color:inherit}
@media print{.gj-bar{display:none}}`;

// ---------------------------------------------------------------------------------------------------------------------
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="gj-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#gj-g)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const GOOGLE = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const EYE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
// the right-hand side: Gradify's loop played out once, on a real note (no reviews, no numbers that could go stale).
// A line of notes is picked out, becomes a flashcard that flips, gets its check mark from the line it came from, and
// the topic's mastery ring fills. Decorative (aria-hidden): the form says everything a screen reader needs.
const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
const DEMO = `<div class="gj-glow"></div>
      <p class="gj-tag">Everything you learn.<br><span>One app.</span></p>
      <div class="gj-demo">
        <div class="gj-note"><small>Your notes · Biology</small><p>Aerobic respiration happens in the <mark>mitochondria</mark>. It releases energy from glucose.</p><i></i><i></i><i></i></div>
        <div class="gj-card"><div class="gj-flip"><div class="gj-face"><small>Question</small><b>Where does aerobic respiration happen?</b></div><div class="gj-face gj-back"><small>Answer</small><b>In the mitochondria.</b></div></div>
          <span class="gj-check">${CHECK}Checked against line 1</span></div>
        <div class="gj-meter"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="gj-fill" cx="22" cy="22" r="18" pathLength="100"/></svg><span><b>Cell biology</b><small>Mastery rising</small></span></div>
      </div>
      <ul class="gj-boards"><li>School</li><li>University</li><li>Work</li><li>Languages</li><li>Life</li></ul>`;

const MODE = {
  up: { h: "Make your free account", sub: "Your courses, notes, practice and plans in one place, on every device. <b>We check, we don't guess.</b>", go: "Create free account", auto: "new-password", sw: "Already have an account?", swGo: "Sign in" },
  in: { h: "Welcome back!", sub: "Everything is where you left it.", go: "Sign in", auto: "current-password", sw: "New to Gradify?", swGo: "Make a free account" },
};

let open = false;
/** show the screen now. Resolves when it closes, with how: "carry-on", "signed-up", "signed-in" or "confirm" */
export async function openJoin({ reason = "asked" } = {}) {
  if (open) return null;
  open = true;
  const store = await import("../data/store.js");
  if (!document.getElementById("join-css")) { const st = document.createElement("style"); st.id = "join-css"; st.textContent = CSS; document.head.append(st); }
  const id = "gj";
  const root = document.createElement("div");
  root.className = "gj";
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-labelledby", `${id}-h`); root.setAttribute("aria-describedby", `${id}-sub`);
  root.innerHTML = `<div class="gj-form">
      <div class="gj-in">
        <span class="gj-brand gj-pop" style="--d:0">${LOGO}<b>Gradify</b></span>
        <h1 class="gj-h gj-pop" id="${id}-h" tabindex="-1" style="--d:1">${MODE.up.h}</h1>
        <p class="gj-sub gj-pop" id="${id}-sub" style="--d:2">${MODE.up.sub}</p>
        <div class="gj-social gj-pop" style="--d:3" hidden>
          <button type="button" class="gj-rb" data-google>${GOOGLE}<span>Continue with Google</span></button>
          <p class="gj-or"><span>or</span></p>
        </div>
        <form class="gj-f gj-pop" style="--d:4" novalidate data-mode="up">
          <label class="gj-label" for="${id}-email">Email</label>
          <input class="gj-input" id="${id}-email" name="email" type="email" required autocomplete="email" inputmode="email" placeholder="Email">
          <label class="gj-label" for="${id}-pass">Password</label>
          <span class="gj-pw"><input class="gj-input" id="${id}-pass" name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="Password" aria-describedby="${id}-hint"><button type="button" class="gj-eye" aria-controls="${id}-pass" aria-pressed="false" aria-label="Show password" title="Show password">${EYE}</button></span>
          <p class="gj-hint" id="${id}-hint">At least 8 characters.</p>
          <button type="button" class="gj-forgot" hidden>Forgot password?</button>
          <p class="gj-err" role="alert"></p>
          <button class="gj-go" type="submit">${MODE.up.go}</button>
          <p class="gj-switch"><span>${MODE.up.sw}</span> <button type="button" data-switch>${MODE.up.swGo}</button></p>
          <p class="gj-hint">Accounts are for ages 13 and over. By using one you agree to the <a href="/terms.html">terms</a>; see the <a href="/privacy.html">privacy page</a>.</p>
        </form>
        <div class="gj-done" hidden tabindex="-1"></div>
        <button type="button" class="gj-skip gj-pop" style="--d:5" data-skip>Carry on without signing in</button>
      </div>
    </div>
    <div class="gj-show" aria-hidden="true">
      ${DEMO}
    </div>`;

  // everything else on the page goes quiet behind the screen: not clickable, not focusable, not read out, not scrolling
  const others = [...document.body.children].filter((el) => el !== root && !el.inert);
  others.forEach((el) => { el.inert = true; });
  const html = document.documentElement, overflow = html.style.overflow;
  html.style.overflow = "hidden";
  document.body.append(root);
  const $ = (s) => root.querySelector(s);
  const form = $(".gj-f"), email = $(`#${id}-email`), pass = $(`#${id}-pass`), err = $(".gj-err"), go = $(".gj-go");
  requestAnimationFrame(() => { root.classList.add("in"); $(`#${id}-h`).focus({ preventScroll: true }); });
  ev("join_view", { reason });

  // Escape and clicks outside do nothing on purpose: the one way on is a button that says what it does
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); } }, true);

  let cloud = null;
  const getStore = async () => (cloud ||= await store.CloudStore.create({ load: true }));
  store.authProviders().then((p) => { if (p.google) $(".gj-social").hidden = false; }).catch(() => {});

  let resolveClose;
  const closed = new Promise((r) => { resolveClose = r; });
  const close = (how) => {
    write(localStorage, KEY, JSON.stringify({ at: Date.now(), how }));
    root.classList.remove("in"); root.classList.add("out");
    const done = () => { root.remove(); others.forEach((el) => { el.inert = false; }); html.style.overflow = overflow; open = false; resolveClose(how); };
    matchMedia("(prefers-reduced-motion: reduce)").matches ? done() : setTimeout(done, 220);
  };
  const mode = () => form.dataset.mode;
  const setMode = (m) => {
    const t = MODE[m]; form.dataset.mode = m;
    $(`#${id}-h`).textContent = t.h; $(`#${id}-sub`).innerHTML = t.sub; go.textContent = t.go;
    [email, pass].forEach((el) => el.removeAttribute("aria-invalid")); pass.autocomplete = t.auto;
    $(".gj-switch span").textContent = t.sw; $("[data-switch]").textContent = t.swGo;
    $(`#${id}-hint`).hidden = m === "in"; $(".gj-forgot").hidden = m !== "in"; err.textContent = "";
  };
  const busyOn = (on) => { go.disabled = on; go.classList.toggle("busy", on); };
  const finish = (how, html) => {
    if (!html) { close(how); if (how !== "carry-on") setTimeout(() => location.reload(), 250); return; }
    form.hidden = true; $(".gj-social").hidden = true;
    const d = $(".gj-done"); d.innerHTML = html; d.hidden = false; d.focus();
    $("[data-skip]").textContent = "Carry on";
    write(localStorage, KEY, JSON.stringify({ at: Date.now(), how }));
  };
  const problem = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return [email, "Enter your email address, like you@example.com."];
    if (!pass.value) return [pass, "Enter a password."];
    if (mode() === "up" && pass.value.length < 8) return [pass, "Choose a password of at least 8 characters."];
    return null;
  };
  const friendly = (e) => {
    const m = String(e?.message || "");
    if (/invalid login/i.test(m)) return "That email and password don't match an account. Check them, or make a free account.";
    if (/already registered|already exists/i.test(m)) return "There's already an account with that email. Sign in instead.";
    if (/rate|too many/i.test(m)) return "Too many tries just now. Wait a minute and try again.";
    if (/fetch|network|failed/i.test(m)) return "Couldn't reach Gradify. Check your connection and try again.";
    return m || "Something went wrong. Try again in a moment.";
  };

  form.addEventListener("input", (e) => { if (e.target.matches("input")) e.target.removeAttribute("aria-invalid"); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const p = problem();
    [email, pass].forEach((el) => el.removeAttribute("aria-invalid"));
    if (p) { p[0].setAttribute("aria-invalid", "true"); err.textContent = p[1]; p[0].focus(); return; }
    err.textContent = ""; busyOn(true);
    try {
      const s = await getStore();
      if (!s) throw new Error("Accounts aren't switched on here yet. Carry on without signing in: everything saves on this device.");
      if (mode() === "up") {
        const r = await s.signUpWithPassword(email.value.trim(), pass.value);
        if (r.confirm) finish("confirm", `<h2>Check your email</h2><p>We've sent a link to <b>${esc(email.value.trim())}</b>. Open it on this device and you're in.</p>`);
        else finish("signed-up");
      } else { await s.signInWithPassword(email.value.trim(), pass.value); finish("signed-in"); }
    } catch (x) { err.textContent = friendly(x); }
    busyOn(false);
  });
  root.addEventListener("click", async (e) => {
    if (e.target.closest("[data-skip]")) { ev("join_dismiss", { reason }); close("carry-on"); return; }
    if (e.target.closest("[data-switch]")) { setMode(mode() === "up" ? "in" : "up"); email.focus(); return; }
    const eye = e.target.closest(".gj-eye");
    if (eye) { const show = pass.type === "password"; pass.type = show ? "text" : "password"; eye.setAttribute("aria-pressed", String(show)); eye.setAttribute("aria-label", show ? "Hide password" : "Show password"); return; }
    if (e.target.closest("[data-google]")) {
      try { const s = await getStore(); if (!s) throw new Error("Accounts aren't switched on here yet."); write(localStorage, KEY, JSON.stringify({ at: Date.now(), how: "google" })); await s.signInWithGoogle(); }
      catch (x) { err.textContent = friendly(x); }
      return;
    }
    if (e.target.closest(".gj-forgot")) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { err.textContent = "Enter your email above, then press Forgot password."; email.focus(); return; }
      try { const s = await getStore(); await s.resetPassword(email.value.trim()); finish("reset", `<h2>Check your email</h2><p>If there's an account for <b>${esc(email.value.trim())}</b>, a link to choose a new password is on its way.</p>`); }
      catch (x) { err.textContent = friendly(x); }
    }
  });
  return closed;
}

const CSS = `
.gj{position:fixed;inset:0;z-index:2147483000;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:16px;padding:16px;background:var(--gl-sheet,#fff);color:var(--fg);font-family:var(--sans);overflow:auto;overscroll-behavior:contain;opacity:0;transition:opacity .25s ease}
.gj.in{opacity:1}.gj.out{opacity:0}
.gj-form{display:grid;place-items:center;padding:clamp(24px,6vw,80px) clamp(20px,5vw,64px)}
.gj-in{width:min(100%,460px);display:grid;gap:0}
.gj-brand{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;font-size:22px;letter-spacing:-.02em}
.gj-brand svg{width:40px;height:40px}.gj-brand b{font-weight:750}
.gj-h{margin:0;font-size:clamp(32px,3.6vw,44px);line-height:1.04;letter-spacing:-.035em;font-weight:800;outline:none;text-wrap:balance}
.gj-sub{margin:12px 0 26px;font-size:17px;line-height:1.5;color:color-mix(in srgb,var(--fg) 76%,transparent);text-wrap:pretty}.gj-sub b{color:var(--fg);font-weight:600}
.gj-label{display:block;margin:0 0 8px;font-size:15px;font-weight:650;letter-spacing:-.01em}
.gj-rb{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:54px;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--fg) 22%,transparent);background:var(--gl-sheet,#fff);color:var(--fg);font:650 16.5px var(--sans);cursor:pointer;box-shadow:0 3px 0 var(--gl-line-ledge,rgba(0,0,0,.1));transition:transform .12s,box-shadow .12s,background .15s}
.gj-rb svg{width:22px;height:22px}.gj-rb:focus-visible{outline:3px solid var(--g-accent,#4641ff)}.gj-rb:hover{transform:translateY(-2px)}.gj-rb:active{transform:translateY(3px);box-shadow:none}
.gj-or{display:flex;align-items:center;gap:14px;margin:20px 0 16px;color:var(--mute);font-size:14px}.gj-or::before,.gj-or::after{content:"";flex:1;height:1px;background:var(--line-strong)}
.gj-f{display:grid}
.gj-input{box-sizing:border-box;width:100%;min-height:52px;margin:0 0 16px;padding:0 16px;border-radius:12px;border:1.5px solid color-mix(in srgb,var(--fg) 42%,transparent);background:rgba(var(--ink-rgb),.05);color:var(--fg);font:inherit;font-size:17px;transition:border-color .15s,background .15s,box-shadow .15s}
.gj-input::placeholder{color:var(--faint)}
.gj-input:focus{outline:none;border-color:var(--g-accent,#4641ff);background:var(--gl-sheet,#fff);box-shadow:0 0 0 4px color-mix(in srgb,var(--g-accent,#4641ff) 18%,transparent)}
.gj-input[aria-invalid="true"]{border-color:#d13b4c}
.gj-pw{position:relative;display:block}.gj-pw .gj-input{padding-right:58px}
.gj-eye{position:absolute;right:8px;top:7px;display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:50%;background:none;color:var(--fg);cursor:pointer}
.gj-eye svg{width:20px;height:20px}.gj-eye:hover{background:rgba(var(--ink-rgb),.07)}.gj-eye[aria-pressed="true"]{color:var(--g-accent,#4641ff)}
.gj-hint{margin:-8px 0 14px 2px;font-size:13px;color:color-mix(in srgb,var(--fg) 68%,transparent)}
.gj-forgot{justify-self:end;margin:-8px 0 12px;padding:6px 4px;border:0;background:none;color:var(--g-accent,#4641ff);font:600 15px var(--sans);cursor:pointer}
.gj-err{margin:0 0 12px;min-height:0;color:#c8102e;color:light-dark(#c8102e,#ff6b7d);font-size:14.5px;font-weight:500}.gj-err:empty{display:none}
.gj-go{min-height:56px;border-radius:12px;border:1px solid var(--calm-solid,#4641ff);background:var(--calm-solid,#4641ff);color:var(--calm-on-solid,#fff);font:700 17px var(--sans);letter-spacing:-.01em;cursor:pointer;box-shadow:0 4px 0 var(--gl-ledge,#2f2ab8);transition:transform .12s,box-shadow .12s,filter .15s}
.gj-go:hover{filter:brightness(1.08)}.gj-go:active{transform:translateY(4px);box-shadow:none}.gj-go:disabled{opacity:.6;cursor:progress}
.gj-switch{margin:20px 0 0;text-align:center;font-size:16px;color:color-mix(in srgb,var(--fg) 72%,transparent)}
.gj-switch button{border:0;background:none;padding:6px 2px;color:var(--fg);font:700 16px var(--sans);cursor:pointer}.gj-switch button:hover{text-decoration:underline;text-underline-offset:3px}
.gj-skip{margin-top:28px;min-height:52px;border-radius:12px;border:2px solid color-mix(in srgb,var(--fg) 22%,transparent);background:none;color:var(--fg);font:600 16px var(--sans);cursor:pointer;box-shadow:0 3px 0 var(--gl-line-ledge,rgba(0,0,0,.1));transition:transform .12s,box-shadow .12s,background .15s}
.gj-skip:hover{background:rgba(var(--ink-rgb),.04)}.gj-skip:active{transform:translateY(3px);box-shadow:none}
.gj-done{outline:none}.gj-done h2{margin:0 0 8px;font-size:26px;letter-spacing:-.02em}.gj-done p{margin:0;color:var(--mute);font-size:17px;line-height:1.5}.gj-done b{color:var(--fg)}
.gj :is(button,input):focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:3px}
.gj-show{position:relative;overflow:hidden;border-radius:12px;isolation:isolate;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(28px,4vw,56px);color:#fff;background:linear-gradient(105deg,transparent 30%,rgba(255,250,246,.16) 42%,transparent 50%,rgba(255,250,246,.08) 60%,transparent 68%),radial-gradient(70% 55% at 90% 6%,#9fd8ff,transparent 65%),linear-gradient(160deg,#3a8dff 0%,#4641ff 52%,#2a1f9e 100%);box-shadow:inset 0 1px 0 rgba(255,250,246,.45)}
.gj-glow{position:absolute;inset:0;z-index:-1;background:radial-gradient(40% 35% at 12% 10%,rgba(240,85,221,.42),transparent 70%),radial-gradient(45% 40% at 10% 95%,rgba(255,122,47,.42),transparent 70%),radial-gradient(30% 30% at 60% 60%,rgba(64,212,177,.22),transparent 70%)}
.gj-glow::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.16) 1px,transparent 1.4px);background-size:22px 22px;-webkit-mask:linear-gradient(180deg,#000,transparent 70%);mask:linear-gradient(180deg,#000,transparent 70%)}
.gj-tag{margin:0;font-size:clamp(30px,3.4vw,46px);line-height:1.04;font-weight:800;letter-spacing:-.04em;text-wrap:balance}
.gj-tag span{background:linear-gradient(90deg,#ffd1f4,#ff9ad5 35%,#ffb36b 75%,#ffe08a);-webkit-background-clip:text;background-clip:text;color:transparent}
.gj-demo{position:relative;align-self:center;justify-self:center;width:min(100%,470px);height:clamp(300px,44vh,400px);margin:18px 0}
.gj-note,.gj-card,.gj-meter{position:absolute;color:#12122a;background:#fff;border-radius:12px;box-shadow:0 5px 0 rgba(10,8,60,.35),0 30px 60px -30px rgba(0,0,0,.6)}
.gj-note{left:0;top:4%;width:62%;padding:18px 20px 20px;transform:rotate(-5deg)}
.gj-note small,.gj-face small{display:block;margin-bottom:8px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5b5b72}
.gj-note p{margin:0 0 12px;font-size:15.5px;line-height:1.45;font-weight:600}
.gj-note mark{color:inherit;padding:0 3px;border-radius:5px;background:linear-gradient(#ffe066,#ffe066) no-repeat 0 0/0% 100%;animation:gj-mark .7s cubic-bezier(.2,.8,.2,1) .7s forwards}
.gj-note i{display:block;height:8px;margin-top:8px;border-radius:9px;background:#e7e7ef}.gj-note i:nth-of-type(2){width:82%}.gj-note i:nth-of-type(3){width:58%}
.gj-card{right:0;top:38%;width:60%;min-height:150px;padding:0;background:none;box-shadow:none;perspective:900px;transform:rotate(4deg);opacity:0;animation:gj-in .55s cubic-bezier(.2,.9,.25,1.2) 1.3s forwards}
.gj-flip{position:relative;min-height:150px;transform-style:preserve-3d;animation:gj-turn 7s cubic-bezier(.6,0,.2,1) 2.6s infinite}
.gj-face{position:absolute;inset:0;padding:18px 20px;border-radius:12px;background:#fff;-webkit-backface-visibility:hidden;backface-visibility:hidden;box-shadow:0 5px 0 rgba(10,8,60,.35),0 30px 60px -30px rgba(0,0,0,.6)}
.gj-face b{display:block;font-size:19px;line-height:1.22;font-weight:800;letter-spacing:-.02em}
.gj-back{transform:rotateY(180deg);background:#f0fff8;box-shadow:inset 0 0 0 2px #19b37a,0 5px 0 rgba(10,8,60,.35)}
.gj-back small{color:#0b7a52}
.gj-check{position:absolute;left:16px;bottom:-18px;display:inline-flex;align-items:center;gap:6px;padding:8px 13px 8px 9px;border-radius:12px;background:#0b7650;color:#fff;font-size:13px;font-weight:800;box-shadow:0 3px 0 #064a32;opacity:0;transform:scale(.6);animation:gj-pop .45s cubic-bezier(.2,.9,.25,1.4) 2.1s forwards}
.gj-check svg{width:16px;height:16px;padding:2px;border-radius:50%;background:rgba(255,255,255,.22)}
.gj-meter{left:6%;bottom:0;display:flex;align-items:center;gap:12px;padding:12px 18px 12px 12px;transform:rotate(-2deg);opacity:0;animation:gj-in .5s cubic-bezier(.2,.9,.25,1.2) 2.5s forwards}
.gj-meter svg{width:48px;height:48px;transform:rotate(-90deg)}.gj-meter circle{fill:none;stroke:#e7e7ef;stroke-width:6}
.gj-meter .gj-fill{stroke:#4641ff;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;animation:gj-ring 1.4s cubic-bezier(.2,.8,.2,1) 2.9s forwards}
.gj-meter b{display:block;font-size:15px;font-weight:800}.gj-meter small{font-size:12.5px;font-weight:700;color:#5b5b72}
.gj-boards{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.gj-boards li{padding:7px 14px;border-radius:12px;border:1.5px solid rgba(255,255,255,.4);font-size:13.5px;font-weight:700;color:#fff;background:rgba(255,255,255,.08)}
@media (max-height:820px){.gj-meter{display:none}.gj-demo{height:clamp(260px,40vh,340px)}}
@keyframes gj-mark{to{background-size:100% 100%}}
@keyframes gj-in{from{opacity:0;translate:0 24px}to{opacity:1;translate:0 0}}
@keyframes gj-pop{to{opacity:1;transform:none}}
@keyframes gj-ring{to{stroke-dashoffset:22}}
@keyframes gj-turn{0%,38%{transform:rotateY(0)}46%,88%{transform:rotateY(180deg)}96%,100%{transform:rotateY(360deg)}}
.gj-pop{opacity:0;transform:translateY(10px);transition:opacity .45s cubic-bezier(.2,.8,.2,1),transform .45s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--d) * 60ms)}
.gj.in .gj-pop{opacity:1;transform:none}
@media (max-width:900px){.gj{grid-template-columns:1fr;padding:0}.gj-show{display:none}.gj-form{align-items:start;padding:32px 22px 0}.gj-in{padding-bottom:110px}.gj-brand{margin-bottom:20px}.gj-sub{margin-bottom:22px}.gj-skip{position:fixed;left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:3;margin:0;background:var(--gl-sheet,#fff)}.gj-in::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(92px + env(safe-area-inset-bottom,0px));background:linear-gradient(to top,var(--gl-sheet,#fff) 70%,transparent);z-index:2;pointer-events:none}}
@media (prefers-reduced-motion:reduce){.gj,.gj-pop,.gj-go,.gj-skip,.gj-rb{transition:none}.gj-pop{opacity:1;transform:none}.gj-show *{animation:none!important}.gj-card,.gj-meter,.gj-check{opacity:1;transform:none}.gj-check{transform:none}.gj-note mark{background-size:100% 100%}.gj-meter .gj-fill{stroke-dashoffset:22}}
:root[data-motion="reduce"] :is(.gj-pop){transition:none;opacity:1;transform:none}
:root[data-motion="reduce"] .gj-show *{animation:none!important}
:root[data-motion="reduce"] :is(.gj-card,.gj-meter,.gj-check){opacity:1}
:root[data-motion="reduce"] .gj-check{transform:none}
:root[data-motion="reduce"] .gj-note mark{background-size:100% 100%}
:root[data-motion="reduce"] .gj-meter .gj-fill{stroke-dashoffset:22}
@media print{.gj{display:none}}`;
