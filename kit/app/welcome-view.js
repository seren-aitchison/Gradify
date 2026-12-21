// The one-thing welcome on screen (#/welcome/1 … 4). What each screen asks and does is in kit/app/welcome.js.
// It reuses the set-up screen's look (.onb-* in kit/app/app.css). Every screen can be skipped; nothing is hidden:
// the account screen says plainly that it creates a free account, and comes only after the first win. Pro isn't
// offered here at all: it's offered after a first study pack, about that pack (kit/app/pro-preview.js).
import { GOOGLE_MARK, MICROSOFT_MARK, APPLE_MARK } from "../ui/provider-icons.js";
import { passwordFormHtml, wirePasswordForm } from "./password-form.js";
import { authProviders } from "../data/store.js";
import { GROUPS as SITES } from "../core/sites.js";
import { EXPERIMENTS, assign } from "../core/experiments.js";
import { STEPS, WHEN, ONE_PICKS, FOCUS_MAX, matchCourse, recallFor, cleanAnswers, studySetup, profilePatch, answerEvent } from "./welcome.js";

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
  // the account screen is only shown when there's an account to make, and only after the first win
  const order = STEPS.filter((s) => s !== "account" || (d.cloudReady() && !d.signedIn()));
  const step = Math.min(Math.max(Number(stepArg) || 1, 1), order.length), kind = order[step - 1];
  const course = cat.find((c) => c.slug === ans.subjects[0]) || null;
  document.documentElement.classList.add("onb");
  addEventListener("hashchange", () => { if (!/^#\/welcome/.test(location.hash)) document.documentElement.classList.remove("onb"); }, { once: true });
  ga("welcome_view", { step: kind, n: step });

  const card = (group, [v, t, desc, ic], on) => `<button type="button" class="onb-card" data-g="${group}" data-v="${esc(v)}" aria-pressed="${on ? "true" : "false"}">${ic ? `<span class="onb-ic">${icon(ic)}</span>` : ""}<b>${esc(t)}</b>${desc ? `<span>${esc(desc)}</span>` : ""}</button>`;
  const picks = ONE_PICKS.map((s) => cat.find((c) => c.slug === s)).filter(Boolean);
  // each subject in its own Gradify site's colour, as the Subjects menu shows it
  const siteC = new Map(SITES.flatMap((g) => g.items).map((x) => [x.n, "#" + x.c]));
  const hue = (c) => siteC.get(c.site) || c.accent || "#4641ff";

  const S = {
    one: ["What's the one thing you want to make progress on this week?", "Just one. Gradify builds your week around it, and you can change it any time.",
      `<div class="wel-chips wel-chips-solo" role="group" aria-label="Subjects">${picks.map((c) => `<button type="button" class="wel-chip" style="--sc:${esc(hue(c))}" data-pick="${esc(c.slug)}" aria-pressed="${ans.subjects[0] === c.slug ? "true" : "false"}">${esc(c.name)}</button>`).join("")}</div>
       <div class="onb-date wel-own"><label><span>Or say it in your own words</span><input type="text" id="wel-focus" maxlength="${FOCUS_MAX}" autocomplete="off" value="${esc(ans.focus)}" placeholder="e.g. Biology Paper 1, or my driving theory test"></label></div>`],
    when: ["When do you want it done by?", ans.focus || course ? `For ${esc(ans.focus || course.name)}.` : "Gradify paces your week from this.",
      `<div class="onb-cards">${WHEN.map((x) => card("when", x, ans.when === x[0])).join("")}</div>`
      + (ans.when === "date" ? `<div class="onb-date"><label><span>The date</span><input type="date" id="wel-date" value="${esc(ans.examDate || "")}" min="${new Date().toISOString().slice(0, 10)}"></label></div>` : "")],
    first: ["Your first card", "Answer it in your head, then check. That's the whole method.", firstHtml(course, recallFor(course), { icon, esc })],
    account: ["Keep your progress safe", "Create your free account so today's win, and everything after it, is kept.",
      `<div class="panel glass wel-account">
        <form id="wel-signin" class="signin"><label class="sr-only" for="wel-email">Email</label><input id="wel-email" type="email" required placeholder="you@example.com" autocomplete="email"><button class="btn btn-primary lg" type="submit"><span>Create my free account</span></button></form>
        <button type="button" class="btn btn-light lg" id="wel-google">${GOOGLE_MARK}<span>Continue with Google</span></button>
        <button type="button" class="btn btn-light lg" id="wel-microsoft">${MICROSOFT_MARK}<span>Continue with Microsoft</span></button>
        <button type="button" class="btn btn-light lg" id="wel-apple" data-ios-only hidden>${APPLE_MARK}<span>Continue with Apple</span></button>
        ${passwordFormHtml("wel", { esc })}
        <ul class="wel-fine">
          <li>${icon("check")}This creates a free Gradify account. Use the email link or an email and password: that's all we ask.</li>
          <li>${icon("check")}No card, and it doesn't start a subscription.</li>
          <li>${icon("check")}What you've done here moves into your account. Delete it any time from Account.</li>
        </ul></div>`],
  }[kind];

  const isLast = step === order.length;
  view.innerHTML = `<section class="onb-screen wel" aria-labelledby="onb-q" data-step="${kind}">
    <div class="onb-top"><a class="onb-back" href="${step > 1 ? `#/welcome/${step - 1}` : "#/today"}" aria-label="${step > 1 ? "Back" : "Leave"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <ol class="onb-prog" aria-label="Step ${step} of ${order.length}">${order.map((_, k) => `<li class="${k < step - 1 ? "done" : k === step - 1 ? "here" : ""}"></li>`).join("")}</ol></div>
    <div class="onb-head"><span class="onb-mascot" aria-hidden="true">${icon("sparkles")}</span><div class="onb-say"><h1 id="onb-q" tabindex="-1">${S[0]}</h1><p>${S[1]}</p></div></div>
    ${S[2]}
    <div class="onb-foot">${kind === "account" ? `<a class="onb-skip" href="#/today" id="wel-later">Not now: keep it on this device</a>`
      : kind === "first" ? `<a class="btn btn-primary lg onb-go" href="${isLast ? "#/today" : `#/welcome/${step + 1}`}" id="wel-done" hidden><span>${isLast ? "Go to Today" : "Continue"}</span></a><a class="onb-skip" href="#/new" data-first="notes">Make cards from my own notes instead</a>`
      : `<button type="button" class="btn btn-primary lg onb-go" id="wel-next">Continue</button>
      <button type="button" class="onb-skip" id="wel-skip-q">${kind === "when" ? "No date for now" : "Skip this question"}</button>`}
      ${isLast || kind === "first" ? "" : `<button type="button" class="onb-skip" id="wel-skip">Skip set-up</button>`}</div>
  </section>`;
  view.querySelector("#onb-q").focus({ preventScroll: true });

  // answers are kept as they're made, so a reload, a sign-in link or a skip never loses them
  const save = async (patch) => { await d.saveLearner(store, { welcome: { ...cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), ...patch } }); d.setProfile(await store.getProfile()); };
  const now = () => cleanAnswers(d.learnerOf(d.getProfile()).welcome || {});

  // screen 1: a subject in one tap, or their own words (which name a course when they can)
  view.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", async () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    view.querySelectorAll("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", String(on && x === b)));
    const c = cat.find((x) => x.slug === b.dataset.pick);
    const f = view.querySelector("#wel-focus"); if (on && f && !f.value.trim()) f.value = c.name;
    await save({ subjects: on ? [c.slug] : [], focus: on ? (f?.value.trim() || c.name) : "" });
  }));
  view.querySelector("#wel-focus")?.addEventListener("change", async (e) => {
    const text = e.target.value, hit = matchCourse(text, cat), cur = now();
    view.querySelectorAll("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", String(Boolean(hit) && x.dataset.pick === hit.slug)));
    await save({ focus: text, subjects: hit ? [hit.slug] : text.trim() ? [] : cur.subjects });
  });
  // screen 2: when
  view.querySelectorAll("[data-g=when]").forEach((b) => b.addEventListener("click", async () => {
    const v = b.dataset.v, cur = now();
    b.closest(".onb-cards").querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    await save({ when: v, aim: v === "date" ? "exam" : "improve", ...(v === "date" ? {} : { examDate: null }) });
    if ((cur.when === "date") !== (v === "date")) { const y = scrollY; await renderWelcome(step, d); scrollTo(0, y); }
  }));
  view.querySelector("#wel-date")?.addEventListener("change", (e) => save({ examDate: e.target.value || null }));

  const next = async () => {
    if (kind === "one") { const f = view.querySelector("#wel-focus"); if (f && f.value !== now().focus) { const hit = matchCourse(f.value, cat); await save({ focus: f.value, ...(hit ? { subjects: [hit.slug] } : {}) }); } }
    if (["one", "when"].includes(kind)) ga("welcome_answer", answerEvent(kind, now()));
    if (kind === "when") await finishSetup(d, cat);
    location.hash = `#/welcome/${step + 1}`;
  };
  view.querySelector("#wel-next")?.addEventListener("click", async (e) => { e.target.disabled = true; await next(); });
  view.querySelector("#wel-skip-q")?.addEventListener("click", async () => {
    ga("welcome_skip", { step: kind });
    if (kind === "when") { await save({ when: "none", examDate: null }); await finishSetup(d, cat); }
    location.hash = `#/welcome/${step + 1}`;
  });
  view.querySelector("#wel-skip")?.addEventListener("click", async () => {
    ga("welcome_skip_all", { step: kind });
    await d.saveLearner(store, { skipped_at: new Date().toISOString() }); d.setProfile(await store.getProfile());
    document.documentElement.classList.remove("onb");
    location.hash = d.getProfile().goal ? "#/today" : "#/new";
  });

  // screen 3: the first card, then Today's 10-second win (it counts as a real review, so Momentum starts today)
  view.querySelectorAll("[data-reveal]").forEach((b) => b.addEventListener("click", () => {
    const box = b.closest(".wel-recall"); box.querySelector(".wel-a").hidden = false; b.hidden = true; box.querySelector(".wel-rate").hidden = false;
  }));
  view.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", async () => {
    const box = b.closest(".wel-recall"), got = b.dataset.rate === "got";
    ga("welcome_first_action", { action: "recall", result: b.dataset.rate, where: kind });
    box.querySelector(".wel-rate").innerHTML = winHtml(got, { icon });
    try { await store.logActivity({ site: d.getProfile().site, kind: "review", xp: got ? 2 : 1, detail: { cards: 1, from: "welcome" } }); } catch { /* the win still shows */ }
    const go = view.querySelector("#wel-done"); if (go) { go.hidden = false; go.focus(); }
  }));

  // screen 4: the free account (the same sign-in Gradify uses everywhere, said plainly)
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
    onStart: () => { try { localStorage.setItem(RESUME, String(at("first"))); } catch { /* storage blocked */ } ga("welcome_account", { method: "password" }); },
    onConfirm: (email) => { wp.innerHTML = `<h3>Check your email</h3><p class="sub">We've sent a message to ${esc(email)}. Open it on this device to confirm your account, then sign in. Your study space is saved here meanwhile.</p><a class="btn btn-light lg" href="#/welcome/${at("first")}"><span>Carry on while I wait</span></a>`; } });
  // Sign in with Apple (the app, iPhone only) shows once Supabase's Apple provider is on, like Account's button
  if (view.querySelector("#wel-apple, #wel-google")) authProviders().then((pr) => {
    if (pr.apple) { const a = view.querySelector("#wel-apple"); if (a) a.hidden = false; }
    if (!pr.google) view.querySelector("#wel-google")?.setAttribute("hidden", "");   // each provider shows only once it is switched on
    else import("../data/google-web.js").then((g) => g.mount(view.querySelector("#wel-google"), (t, n) => store.signInWithGoogleToken(t, n).catch((err) => d.toast(esc(err.message))))).catch(() => {});
    if (!pr.azure) view.querySelector("#wel-microsoft")?.setAttribute("hidden", "");
  }).catch(() => {});
  view.querySelector("#wel-microsoft")?.addEventListener("click", () => { ga("welcome_account", { method: "microsoft" }); store.signInWithMicrosoft().catch((err) => d.toast(esc(err.message))); });
  view.querySelector("#wel-apple")?.addEventListener("click", () => { ga("welcome_account", { method: "apple" }); store.signInWithApple().catch((err) => d.toast(esc(err.message))); });
  view.querySelector("#wel-google")?.addEventListener("click", () => {
    ga("welcome_account", { method: "google" });
    store.signInWithGoogle().catch((err) => d.toast(esc(err.message)));
  });
  view.querySelector("#wel-later")?.addEventListener("click", () => { ga("welcome_account_later"); document.documentElement.classList.remove("onb"); });

  view.querySelectorAll("[data-first]").forEach((a) => a.addEventListener("click", () => { ga("welcome_first_action", { action: a.dataset.first, where: kind }); document.documentElement.classList.remove("onb"); }));
  view.querySelector("#wel-done")?.addEventListener("click", () => { ga("welcome_complete"); if (isLast) document.documentElement.classList.remove("onb"); });
}

// the answers saved as the profile fields the rest of Gradify reads, once the date is answered
async function finishSetup(d, cat) {
  const a = cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), course = cat.find((c) => c.slug === a.subjects[0]) || null;
  const p = d.getProfile(), patch = profilePatch(a, course);
  if (p.goal && !a.examDate && a.when !== "date") delete patch.goal;   // an earlier goal isn't overwritten by "no date"
  d.setProfile(await d.store.saveProfile(patch));
  const l = d.learnerOf(d.getProfile());
  await d.saveLearner(d.store, { subjects: [...new Set([...(l.subjects || []), ...(course ? [course.site] : [])])], onboarded_at: l.onboarded_at || new Date().toISOString(), skipped_at: null });
  d.setProfile(await d.store.getProfile());
  globalThis.gradifyConsent?.event("welcome_setup_saved", { variant: welcomeVariant(), subject: a.subjects[0] || "none", has_date: a.examDate ? 1 : 0 });
}

function recallHtml(recall, { icon, esc }, title) {
  return `<article class="panel glass wel-recall">
    <span class="kicker lo-kicker">${icon("brain")}${title}</span>
    <p class="wel-q">${esc(recall.q)}</p>
    <button type="button" class="btn btn-light lg" data-reveal><span>Show the answer</span></button>
    <p class="wel-a" hidden>${esc(recall.a)} <a href="${esc(recall.href)}">${esc(recall.lessonLabel)}</a></p>
    <div class="wel-rate" hidden><button type="button" class="btn btn-light lg" data-rate="got"><span>I knew it</span></button><button type="button" class="btn btn-light lg" data-rate="not"><span>Not yet</span></button></div>
  </article>`;
}
function firstHtml(course, recall, deps) {
  return recallHtml(recall, deps, course ? `${course.name} · one card` : "One card");
}
/** Today's 10-second win: one card done, said calmly, with what happens next. Nothing to keep up, no score. */
export function winHtml(got, { icon }) {
  return `<div class="wel-win-box" role="status"><p class="wel-win">${icon("check")}<b>Today's 10-second win: done.</b></p><p class="sub">${got ? "You pulled that out of memory, which is what makes it stick." : "Seeing the answer after trying is how it sticks."} It comes back in a couple of days, just before you'd forget it.</p></div>`;
}
