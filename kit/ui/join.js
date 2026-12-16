// "Make your free account": the sign-up screen that takes over the page once a signed-out visitor has spent 30 seconds
// on Gradify (counted while a page is on screen, across pages, in this tab). It fills the window, and it closes only
// one way: "Carry on without signing in" (or by signing up or in). Clicking outside it or pressing Escape does nothing.
// Then it stays away for a week (KEY). Loaded from kit/core/theme-boot.js on every page; nothing loads until it's due.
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
    clearInterval(tick); openJoin({ reason: "time" });
  };
  tick = setInterval(step, 1000);
}

// ---------------------------------------------------------------------------------------------------------------------
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="gj-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#gj-g)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const GOOGLE = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const EYE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
// what Gradify does, one tile each (true of the free account; no reviews, no numbers that could go stale)
const TILES = [
  ["cards", "#4641ff", "Flashcards from your notes", "Each one matched to the line it came from."],
  ["target", "#c2338f", "Your exact specification", "GCSE, A level and beyond, by exam board."],
  ["plan", "#0f8a5f", "A plan for your exam date", "Revision spaced out so it sticks."],
  ["upload", "#c2570c", "PDFs, slides or pasted notes", "One lecture in, a study pack out."],
  ["progress", "#0a7fa8", "See what's sticking", "Mastery for every topic, not just a score."],
  ["lesson", "#7a3fd1", "Lessons, one step at a time", "Worked examples and exam-style questions."],
  ["path", "#a8650a", "Pick up anywhere", "Your phone, your laptop, the library computer."],
  ["done", "#d13b4c", "Free, for good", "No card needed. Pro only if you want it."],
];

const MODE = {
  up: { h: "Make your free account", sub: "Keep your notes, flashcards and progress, and carry on from any device. <b>We check, we don't guess.</b>", go: "Create free account", auto: "new-password", sw: "Already have an account?", swGo: "Sign in" },
  in: { h: "Welcome back!", sub: "Your notes and flashcards are where you left them.", go: "Sign in", auto: "current-password", sw: "New to Gradify?", swGo: "Make a free account" },
};

let open = false;
/** show the screen now. Resolves when it closes, with how: "carry-on", "signed-up", "signed-in" or "confirm" */
export async function openJoin({ reason = "asked" } = {}) {
  if (open) return null;
  open = true;
  const [{ art }, store] = await Promise.all([import("./art.js"), import("../data/store.js")]);
  if (!document.getElementById("gj-css")) { const st = document.createElement("style"); st.id = "gj-css"; st.textContent = CSS; document.head.append(st); }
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
          <p class="gj-label">Continue with</p>
          <div class="gj-round"><button type="button" class="gj-rb" data-google aria-label="Continue with Google" title="Continue with Google">${GOOGLE}</button></div>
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
        </form>
        <div class="gj-done" hidden tabindex="-1"></div>
        <button type="button" class="gj-skip gj-pop" style="--d:5" data-skip>Carry on without signing in</button>
      </div>
    </div>
    <div class="gj-show" aria-hidden="true">
      <div class="gj-tiles">${TILES.map(([a, k, t, s], i) => `<div class="gj-tile" style="--k:${k};--i:${i}">${art(a, { size: 72 })}<b>${esc(t)}</b><span>${esc(s)}</span></div>`).join("")}</div>
      <div class="gj-spot"><div class="gj-hero">${art("course", { size: 220, gleam: true })}<p>Your exact course, <span class="gj-spec">step by step.</span></p></div></div>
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
.gj-brand{display:inline-flex;align-items:center;gap:10px;margin-bottom:28px;font-size:22px;letter-spacing:-.02em}
.gj-brand svg{width:40px;height:40px}.gj-brand b{font-weight:750}
.gj-h{margin:0;font-size:clamp(34px,4.4vw,52px);line-height:1.04;letter-spacing:-.035em;font-weight:800;outline:none;text-wrap:balance}
.gj-sub{margin:14px 0 30px;font-size:17px;line-height:1.5;color:var(--mute);text-wrap:pretty}.gj-sub b{color:var(--fg);font-weight:600}
.gj-label{display:block;margin:0 0 8px;font-size:15px;font-weight:650;letter-spacing:-.01em}
.gj-round{display:flex;gap:14px}
.gj-rb{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;border:1px solid var(--line-strong);background:var(--gl-sheet,#fff);cursor:pointer;box-shadow:0 3px 0 var(--gl-line-ledge,rgba(0,0,0,.1));transition:transform .12s,box-shadow .12s}
.gj-rb svg{width:28px;height:28px}.gj-rb:hover{transform:translateY(-2px)}.gj-rb:active{transform:translateY(3px);box-shadow:none}
.gj-or{display:flex;align-items:center;gap:14px;margin:22px 0 18px;color:var(--mute);font-size:14px}.gj-or::before,.gj-or::after{content:"";flex:1;height:1px;background:var(--line-strong)}
.gj-f{display:grid}
.gj-input{box-sizing:border-box;width:100%;min-height:54px;margin:0 0 18px;padding:0 22px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--fg) 42%,transparent);background:rgba(var(--ink-rgb),.05);color:var(--fg);font:inherit;font-size:17px;transition:border-color .15s,background .15s,box-shadow .15s}
.gj-input::placeholder{color:var(--faint)}
.gj-input:focus{outline:none;border-color:var(--g-accent,#4641ff);background:var(--gl-sheet,#fff);box-shadow:0 0 0 4px color-mix(in srgb,var(--g-accent,#4641ff) 18%,transparent)}
.gj-input[aria-invalid="true"]{border-color:#d13b4c}
.gj-pw{position:relative;display:block}.gj-pw .gj-input{padding-right:58px}
.gj-eye{position:absolute;right:8px;top:7px;display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:50%;background:none;color:var(--fg);cursor:pointer}
.gj-eye svg{width:20px;height:20px}.gj-eye:hover{background:rgba(var(--ink-rgb),.07)}.gj-eye[aria-pressed="true"]{color:var(--g-accent,#4641ff)}
.gj-hint{margin:-10px 0 14px 22px;font-size:13px;color:var(--mute)}
.gj-forgot{justify-self:end;margin:-8px 0 12px;padding:6px 4px;border:0;background:none;color:var(--g-accent,#4641ff);font:600 15px var(--sans);cursor:pointer}
.gj-err{margin:0 0 12px;min-height:0;color:#c8102e;color:light-dark(#c8102e,#ff6b7d);font-size:14.5px;font-weight:500}.gj-err:empty{display:none}
.gj-go{min-height:56px;border-radius:999px;border:1px solid var(--calm-solid,#4641ff);background:var(--calm-solid,#4641ff);color:var(--calm-on-solid,#fff);font:700 17px var(--sans);letter-spacing:-.01em;cursor:pointer;box-shadow:0 4px 0 var(--gl-ledge,#2f2ab8);transition:transform .12s,box-shadow .12s,filter .15s}
.gj-go:hover{filter:brightness(1.08)}.gj-go:active{transform:translateY(4px);box-shadow:none}.gj-go:disabled{opacity:.6;cursor:progress}
.gj-switch{margin:20px 0 0;text-align:center;font-size:16px;color:var(--mute)}
.gj-switch button{border:0;background:none;padding:6px 2px;color:var(--fg);font:700 16px var(--sans);cursor:pointer}.gj-switch button:hover{text-decoration:underline;text-underline-offset:3px}
.gj-skip{margin-top:28px;min-height:52px;border-radius:999px;border:1px solid var(--line-strong);background:none;color:var(--fg);font:600 16px var(--sans);cursor:pointer;box-shadow:0 3px 0 var(--gl-line-ledge,rgba(0,0,0,.1));transition:transform .12s,box-shadow .12s,background .15s}
.gj-skip:hover{background:rgba(var(--ink-rgb),.04)}.gj-skip:active{transform:translateY(3px);box-shadow:none}
.gj-done{outline:none}.gj-done h2{margin:0 0 8px;font-size:26px;letter-spacing:-.02em}.gj-done p{margin:0;color:var(--mute);font-size:17px;line-height:1.5}.gj-done b{color:var(--fg)}
.gj :is(button,input):focus-visible{outline:3px solid var(--g-accent,#4641ff);outline-offset:3px}
.gj-show{position:relative;overflow:hidden;border-radius:28px;background:#e9e9f1;isolation:isolate}
.gj-tiles{position:absolute;inset:-6% 2%;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:28px;align-content:center;transform:rotate(-4deg)}
.gj-tile{display:grid;justify-items:center;gap:8px;padding:22px 18px;border-radius:20px;background:#fff;text-align:center;box-shadow:0 2px 0 rgba(22,22,48,.06);opacity:0;transform:translateY(16px) scale(.96);transition:opacity .5s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1);transition-delay:calc(.25s + var(--i) * 70ms)}
.gj-tile:nth-child(3n+2){margin-top:46px}
.gj-tile .g-art{--accent:var(--k);width:72px;height:auto}
.gj-tile b{font-size:15px;line-height:1.25;letter-spacing:-.01em;color:#0d0d18}.gj-tile span{font-size:13px;line-height:1.4;color:#545466}
.gj.in .gj-tile{opacity:1;transform:none}
.gj-show::after{content:"";position:absolute;inset:0;z-index:1;background:rgba(22,22,48,.28);pointer-events:none}
.gj-spot{position:absolute;inset:0;z-index:2;display:grid;place-items:center;background:radial-gradient(circle at 50% 50%,#fff 0 31%,rgba(255,255,255,.92) 37%,rgba(255,255,255,0) 54%)}
.gj-hero{display:grid;justify-items:center;gap:6px;text-align:center;opacity:0;transform:scale(.88);transition:opacity .6s cubic-bezier(.2,.8,.2,1) .15s,transform .6s cubic-bezier(.2,.8,.2,1) .15s}
.gj.in .gj-hero{opacity:1;transform:none}
.gj-hero .g-art{--art-ink:#1b1b26;width:min(220px,30vh);height:auto}
.gj-hero p{margin:0;max-width:12em;text-wrap:balance;font-size:clamp(22px,2.3vw,30px);font-weight:750;letter-spacing:-.025em;color:#0d0d18}
.gj-spec{background:linear-gradient(90deg,#4641ff,#8c27ca 30%,#c233b0 60%,#d9480f);-webkit-background-clip:text;background-clip:text;color:transparent}
.gj-pop{opacity:0;transform:translateY(10px);transition:opacity .45s cubic-bezier(.2,.8,.2,1),transform .45s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--d) * 60ms)}
.gj.in .gj-pop{opacity:1;transform:none}
:root[data-theme="dark"] .gj-show{background:#15151c}
:root[data-theme="dark"] .gj-tile{background:#1f1f29;box-shadow:none}
:root[data-theme="dark"] .gj-tile b{color:#f5f5f7}:root[data-theme="dark"] .gj-tile span{color:#a9a9b8}
:root[data-theme="dark"] .gj-tile .g-art{--art-ink:#e9e9f1;--art-bg:#1f1f29}
:root[data-theme="dark"] .gj-show::after{background:rgba(0,0,0,.45)}
:root[data-theme="dark"] .gj-spot{background:radial-gradient(circle at 50% 50%,#000 0 31%,rgba(0,0,0,.92) 37%,rgba(0,0,0,0) 54%)}
:root[data-theme="dark"] .gj-hero .g-art{--art-ink:#e9e9f1;--art-bg:#000}
:root[data-theme="dark"] .gj-hero p{color:#f5f5f7}
:root[data-theme="dark"] .gj-spec{background-image:linear-gradient(90deg,#8f8cff,#c77dff 30%,#f055dd 60%,#ff8a4c)}
@media (max-width:900px){.gj{grid-template-columns:1fr;padding:0}.gj-show{display:none}.gj-form{align-items:start;padding:32px 22px 0}.gj-in{padding-bottom:110px}.gj-brand{margin-bottom:20px}.gj-sub{margin-bottom:22px}.gj-skip{position:fixed;left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:3;margin:0;background:var(--gl-sheet,#fff)}.gj-in::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(92px + env(safe-area-inset-bottom,0px));background:linear-gradient(to top,var(--gl-sheet,#fff) 70%,transparent);z-index:2;pointer-events:none}}
@media (prefers-reduced-motion:reduce){.gj,.gj-pop,.gj-tile,.gj-hero,.gj-go,.gj-skip,.gj-rb{transition:none}.gj-pop,.gj-tile,.gj-hero{opacity:1;transform:none}}
:root[data-motion="reduce"] :is(.gj-pop,.gj-tile,.gj-hero){transition:none;opacity:1;transform:none}
@media print{.gj{display:none}}`;
