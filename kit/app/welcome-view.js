// The welcome on screen (#/welcome/1 … 7). What each screen asks and does is in kit/app/welcome.js.
// It reuses the set-up screen's look (.onb-* in kit/app/app.css). Every screen can be skipped; nothing is hidden:
// the account screen says plainly that it creates a free account, and comes last. Pro isn't
// offered here at all: it's offered after a first study pack, about that pack (kit/app/pro-preview.js).
import { passwordFormHtml, wirePasswordForm } from "./password-form.js";
import { GROUPS as SITES } from "../core/sites.js";
import { EXPERIMENTS, assign } from "../core/experiments.js";
import { STEPS, WHEN, BOARDS, LEVELS, AIMS, STYLES, SESSIONS, PLANNING, EASIER, coursesFor, cleanAnswers, studySetup, profilePatch, answerEvent } from "./welcome.js";

const RESUME = "gradify.welcome.resume";

/**
 * Which first screen someone new gets: the welcome, unless the "welcome-first-screen" experiment is running
 * (kit/core/experiments.js: approved, consenting visitors only) and this browser is in its notes-first group.
 */
let exposed = false;
const ga = (name, params = {}) => { try { globalThis.gradifyConsent?.event(name, { ...params, variant: welcomeVariant() }); } catch { /* analytics off */ } };
export function welcomeVariant() {
  const exp = EXPERIMENTS.find((x) => x.id === "welcome-first-screen"), consent = globalThis.gradifyConsent;
  if (!exp || exp.status !== "running" || typeof consent?.allowed !== "function" || !consent.allowed()) return "control";
  const v = assign(exp);
  if (!exposed) { exposed = true; consent.event?.("experiment_exposure", { experiment: exp.id, variant: v }); }
  return v;
}
/** After a sign-in link or Google brings the learner back to the app, the welcome carries on from its last screen. */
export function welcomeResume() {
  try { const s = localStorage.getItem(RESUME); if (s) localStorage.removeItem(RESUME); return s ? `#/welcome/${s}` : ""; } catch { return ""; }
}

let catalogue = null;
export async function loadCatalogue() {
  if (catalogue) return catalogue;
  try { catalogue = (await (await fetch("/kit/api/v1/catalogue.json")).json()).courses || []; } catch { catalogue = []; }
  return catalogue;
}

/**
 * Today's "This week" card: the one thing the learner chose, how long until their date, and the actions that move it
 * (the ones their answers put first, each saying why; otherwise the plan and a short recall).
 */
export function setupCardHtml(raw, course, { icon, esc }, today = new Date()) {
  if (!raw) return "";
  const s = studySetup(raw, course), a = s.answers, why = s.actions.filter((x) => x.why);
  const top = (why.length ? why : a.focus || course ? s.actions.filter((x) => ["plan", "recall", "practice"].includes(x.id)) : []).slice(0, 3);
  if (!top.length) return "";
  const days = a.examDate ? Math.round((new Date(a.examDate + "T12:00:00") - new Date(today.toISOString().slice(0, 10) + "T12:00:00")) / 864e5) : null;
  const when = days === null ? (a.when === "week" ? "By the end of this week" : "") : days > 1 ? `${days} days to go` : days === 1 ? "Tomorrow" : days === 0 ? "Today" : "";
  return `<section class="panel glass wel-today" aria-labelledby="wel-today-h">
    <div class="wel-today-head"><h2 id="wel-today-h">${a.focus ? `This week: ${esc(a.focus)}` : "Made for how you study"}</h2><a class="sub" href="#/welcome/1">Change</a></div>
    ${when ? `<p class="sub wel-when">${icon("calendar")}${esc(when)}</p>` : ""}
    <ul class="wel-acts">${top.map((x) => `<li><a href="${esc(x.href)}" data-cta="setup-${x.id}"><span class="onb-ic">${icon(x.icon)}</span><span><b>${esc(x.title)}</b><span>${esc(x.line)}</span>${x.why ? `<em>${esc(x.why)}</em>` : ""}</span></a></li>`).join("")}</ul>
  </section>`;
}

/**
 * deps: { view, store, icon, esc, toast, saveLearner, learnerOf, getProfile, setProfile, cloudReady, signedIn }
 */
export async function renderWelcome(stepArg, d) {
  const { view, store, icon, esc } = d;
  const ans = cleanAnswers(d.learnerOf(d.getProfile()).welcome || {});
  const cat = await loadCatalogue();
  // the account screen is only shown when there's an account to make; exam boards only where they apply
  const school = !ans.level || ans.level === "gcse" || ans.level === "a-level";
  const order = STEPS.filter((s) => (s !== "account" || (d.cloudReady() && !d.signedIn())) && (s !== "board" || school));
  const step = Math.min(Math.max(Number(stepArg) || 1, 1), order.length), kind = order[step - 1];
  document.documentElement.classList.add("onb");
  addEventListener("hashchange", () => { if (!/^#\/welcome/.test(location.hash)) document.documentElement.classList.remove("onb"); }, { once: true });
  ga("welcome_view", { step: kind, n: step });

  const row = (group, [v, t, desc, ic], on) => `<button type="button" class="onb-card" data-g="${group}" data-v="${esc(v)}" aria-pressed="${on ? "true" : "false"}">${ic ? `<span class="onb-ic">${icon(ic)}</span>` : ""}<b>${esc(t)}</b>${desc ? `<span>${esc(desc)}</span>` : ""}</button>`;
  const rows = (group, list, on, label) => `<div class="onb-cards" role="group" aria-label="${label}">${list.map((x) => row(group, x, on(x[0]))).join("")}</div>`;
  // each subject in its own Gradify site's colour, as the Subjects menu shows it
  const siteC = new Map(SITES.flatMap((g) => g.items).map((x) => [x.n, "#" + x.c]));
  const hue = (c) => siteC.get(c.site) || c.accent || "#4641ff";
  const picks = coursesFor(ans.level || "gcse", cat).filter((c) => c.slug !== "gcse");

  const S = {
    level: ["What are you studying for?", "This decides what you're shown.", rows("level", LEVELS, (v) => ans.level === v, "Level")],
    subjects: ["Which subjects?", "Pick up to six.", `<div class="wel-chips" role="group" aria-label="Subjects">${picks.map((c) => `<button type="button" class="wel-chip" style="--sc:${esc(hue(c))}" data-pick="${esc(c.slug)}" aria-pressed="${ans.subjects.includes(c.slug) ? "true" : "false"}">${esc(c.name)}</button>`).join("")}</div>`],
    board: ["Which exam board?", "Check a past paper or ask your teacher if you're not sure.", rows("board", BOARDS, (v) => ans.board === v, "Exam board")],
    when: ["What are you working towards?", "Gradify paces your week from this.", rows("aim", AIMS, (v) => ans.aim === v, "Your aim")
      + `<h2 class="wel-h">By when?</h2>` + rows("when", WHEN, (v) => ans.when === v, "By when")
      + (ans.when === "date" ? `<div class="onb-date"><label><span>The date</span><input type="date" id="wel-date" value="${esc(ans.examDate || "")}" min="${new Date().toISOString().slice(0, 10)}"></label></div>` : "")],
    how: ["How do you like to study?", "Choose what sounds like you.", rows("session", SESSIONS, (v) => ans.session === v, "Session length")
      + `<h2 class="wel-h">Who plans it?</h2>` + rows("planning", PLANNING, (v) => ans.planning === v, "Planning")
      + `<h2 class="wel-h">What helps you learn?</h2>` + rows("styles", STYLES, (v) => ans.styles.includes(v), "What helps")],
    easier: ["What would you like to be easier?", "Pick any. Today puts these first.", rows("easier", EASIER.map(([v, t, ic]) => [v, t, "", ic]), (v) => ans.easier.includes(v), "Easier")],
    account: ["Keep your progress safe", "Create your free account so your set-up, and everything after it, is kept.",
      `<div class="panel glass wel-account">
        <form id="wel-signin" class="signin"><label class="sr-only" for="wel-email">Email</label><input id="wel-email" type="email" required placeholder="you@example.com" autocomplete="email"><button class="btn btn-primary lg" type="submit"><span>Create my free account</span></button></form>
        <button type="button" class="btn btn-light lg" id="wel-google"><span>Continue with Google</span></button>
        ${passwordFormHtml("wel", { esc })}
        <ul class="wel-fine">
          <li>${icon("check")}This creates a free Gradify account. Use the email link, Google, or an email and password: that's all we ask.</li>
          <li>${icon("check")}No card, and it doesn't start a subscription.</li>
          <li>${icon("check")}What you've done here moves into your account. Delete it any time from Account.</li>
        </ul></div>`],
  }[kind];

  const isLast = step === order.length;
  view.innerHTML = `<section class="onb-screen wel" aria-labelledby="onb-q" data-step="${kind}">
    <div class="onb-top"><a class="onb-back" href="${step > 1 ? `#/welcome/${step - 1}` : "#/today"}" aria-label="${step > 1 ? "Back" : "Leave"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <ol class="onb-prog" aria-label="Step ${step} of ${order.length}">${order.map((_, k) => `<li class="${k < step - 1 ? "done" : k === step - 1 ? "here" : ""}"></li>`).join("")}</ol></div>
    <div class="onb-head"><div class="onb-say"><h1 id="onb-q" tabindex="-1">${S[0]}</h1><p>${S[1]}</p></div></div>
    ${S[2]}
    <div class="onb-foot">${kind === "account" ? `<a class="onb-skip" href="#/today" id="wel-later">Not now: keep it on this device</a>`
      : `<button type="button" class="btn btn-primary lg onb-go" id="wel-next">${isLast ? "Finish" : "Continue"}</button>`}
      ${isLast ? "" : `<button type="button" class="onb-skip" id="wel-skip">Skip set-up</button>`}</div>
  </section>`;
  view.querySelector("#onb-q").focus({ preventScroll: true });

  // answers are kept as they're made, so a reload, a sign-in link or a skip never loses them
  const save = async (patch) => { await d.saveLearner(store, { welcome: { ...cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), ...patch } }); d.setProfile(await store.getProfile()); };
  const now = () => cleanAnswers(d.learnerOf(d.getProfile()).welcome || {});

  // several subjects, styles and difficulties can be on at once; everything else is one choice
  view.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", async () => {
    const cur = now().subjects, slug = b.dataset.pick, on = !cur.includes(slug) && cur.length < 6;
    const subjects = on ? [...cur, slug] : cur.filter((x) => x !== slug);
    b.setAttribute("aria-pressed", String(on));
    await save({ subjects, focus: cat.find((c) => c.slug === subjects[0])?.name || "" });
  }));
  view.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", async () => {
    const g = b.dataset.g, v = b.dataset.v, many = g === "styles" || g === "easier", cur = now();
    const on = many ? b.getAttribute("aria-pressed") !== "true" : true;
    if (!many) b.closest(".onb-cards").querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    else b.setAttribute("aria-pressed", String(on));
    await save(many ? { [g]: on ? [...cur[g], v] : cur[g].filter((x) => x !== v) }
      : { [g]: v, ...(g === "level" && cur.level !== v ? { subjects: [], focus: "", board: null } : {}), ...(g === "when" && v !== "date" ? { examDate: null } : {}), ...(g === "when" && !cur.aim ? { aim: v === "date" ? "exam" : "improve" } : {}) });
    if (g === "when" && (cur.when === "date") !== (v === "date")) { const y = scrollY; await renderWelcome(step, d); scrollTo(0, y); }
  }));
  view.querySelector("#wel-date")?.addEventListener("change", (e) => save({ examDate: e.target.value || null, ...(e.target.value ? { aim: "exam" } : {}) }));

  const next = async () => {
    ga("welcome_answer", answerEvent(kind, now()));
    // the answers become the profile once the last question is answered
    if (kind === "easier") await finishSetup(d, cat);
    if (isLast) { ga("welcome_complete"); document.documentElement.classList.remove("onb"); location.hash = "#/today"; }
    else location.hash = `#/welcome/${step + 1}`;
  };
  view.querySelector("#wel-next")?.addEventListener("click", async (e) => { e.target.disabled = true; await next(); });
  view.querySelector("#wel-skip")?.addEventListener("click", async () => {
    ga("welcome_skip_all", { step: kind });
    if (now().subjects.length) await finishSetup(d, cat);   // what was already answered still counts
    await d.saveLearner(store, { skipped_at: new Date().toISOString() }); d.setProfile(await store.getProfile());
    document.documentElement.classList.remove("onb");
    let first = false; // the app's first opening goes on to Today, where the guide starts
    try { first = localStorage.getItem("gradify.tour") === "due"; } catch {}
    location.hash = d.getProfile().goal || first ? "#/today" : "#/new";
  });

  // the free account (the same sign-in Gradify uses everywhere, said plainly)
  view.querySelector("#wel-signin")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button"), email = view.querySelector("#wel-email").value.trim(); btn.disabled = true;
    try {
      await store.signInWithEmail(email); ga("welcome_account", { method: "email" });
      view.querySelector(".wel-account").innerHTML = `<h3>Check your email</h3><p class="sub">We've sent a sign-in link to ${esc(email)}. Open it on this device to finish creating your account. Your progress is saved here meanwhile.</p><a class="btn btn-light lg" href="#/today"><span>Go to Today</span></a>`;
    } catch (err) { btn.disabled = false; d.toast(esc(err.message)); }
  });
  const wp = view.querySelector(".wel-account");
  if (wp) wirePasswordForm(wp, { store, toast: d.toast,
    onStart: () => { try { localStorage.setItem(RESUME, String(order.length)); } catch { /* storage blocked */ } ga("welcome_account", { method: "password" }); },
    onConfirm: (email) => { wp.innerHTML = `<h3>Check your email</h3><p class="sub">We've sent a message to ${esc(email)}. Open it on this device to confirm your account, then sign in. Your study space is saved here meanwhile.</p><a class="btn btn-light lg" href="#/welcome/${order.length}"><span>Carry on while I wait</span></a>`; } });
  view.querySelector("#wel-google")?.addEventListener("click", () => {
    ga("welcome_account", { method: "google" });
    store.signInWithGoogle().catch((err) => d.toast(esc(err.message)));
  });
  view.querySelector("#wel-later")?.addEventListener("click", () => { ga("welcome_account_later"); document.documentElement.classList.remove("onb"); });

}

// the answers saved as the profile fields the rest of Gradify reads, once the date is answered
async function finishSetup(d, cat) {
  const a = cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), course = cat.find((c) => c.slug === a.subjects[0]) || null;
  const p = d.getProfile(), patch = profilePatch(a, course);
  if (p.goal && !a.examDate && a.when !== "date") delete patch.goal;   // an earlier goal isn't overwritten by "no date"
  d.setProfile(await d.store.saveProfile(patch));
  const l = d.learnerOf(d.getProfile());
  await d.saveLearner(d.store, { subjects: [...new Set([...(l.subjects || []), ...a.subjects.map((x) => cat.find((c) => c.slug === x)?.site).filter(Boolean)])], onboarded_at: l.onboarded_at || new Date().toISOString(), skipped_at: null });
  d.setProfile(await d.store.getProfile());
  globalThis.gradifyConsent?.event("welcome_setup_saved", { variant: welcomeVariant(), subject: a.subjects[0] || "none", has_date: a.examDate ? 1 : 0 });
}
