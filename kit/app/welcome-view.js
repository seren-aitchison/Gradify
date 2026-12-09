// The preference-led welcome on screen (#/welcome/1 … 6). What each screen asks and does is in kit/app/welcome.js.
// It reuses the set-up screen's look (.onb-* in kit/app/app.css). Every screen can be skipped; nothing is hidden:
// screen 5 says plainly that it creates a free account, and Pro is only ever offered as a separate, named choice.
import { passwordFormHtml, wirePasswordForm } from "./password-form.js";
import { EXPERIMENTS, assign } from "../core/experiments.js";
import { STEPS, STYLES, SESSIONS, PLANNING, LEVELS, AIMS, EASIER, coursesFor, claimFor, recallFor, cleanAnswers, studySetup, profilePatch, answerEvent } from "./welcome.js";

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

/** Today's "Made for how you study" card: the three actions the answers put first, each saying why. */
export function setupCardHtml(raw, course, { icon, esc }) {
  if (!raw) return "";
  const s = studySetup(raw, course), top = s.actions.filter((x) => x.why).slice(0, 3);
  if (!top.length) return "";
  return `<section class="panel glass wel-today" aria-labelledby="wel-today-h">
    <div class="wel-today-head"><h2 id="wel-today-h">Made for how you study</h2><a class="sub" href="#/welcome/1">Change</a></div>
    <ul class="wel-acts">${top.map((x) => `<li><a href="${esc(x.href)}" data-cta="setup-${x.id}"><span class="onb-ic">${icon(x.icon)}</span><span><b>${esc(x.title)}</b><span>${esc(x.line)}</span><em>${esc(x.why)}</em></span></a></li>`).join("")}</ul>
  </section>`;
}

/**
 * deps: { view, store, icon, esc, toast, saveLearner, learnerOf, getProfile, setProfile, cloudReady, signedIn,
 *         proOnSale, onFree, priceLabel }
 */
export async function renderWelcome(stepArg, d) {
  const { view, store, icon, esc } = d;
  const L = d.learnerOf(d.getProfile());
  const ans = cleanAnswers(L.welcome || {});
  const cat = await loadCatalogue();
  // the account screen is only shown when there's an account to make
  const order = STEPS.filter((s) => s !== "account" || (d.cloudReady() && !d.signedIn()));
  const step = Math.min(Math.max(Number(stepArg) || 1, 1), order.length), kind = order[step - 1];
  const at = (k) => order.indexOf(k) + 1;
  const courses = coursesFor(ans.level, cat), course = cat.find((c) => c.slug === ans.subjects[0]) || null;
  document.documentElement.classList.add("onb");
  addEventListener("hashchange", () => { if (!/^#\/welcome/.test(location.hash)) document.documentElement.classList.remove("onb"); }, { once: true });
  ga("welcome_view", { step: kind, n: step });

  const card = (group, [v, t, desc, ic], on, multi) => `<button type="button" class="onb-card" data-g="${group}" data-v="${esc(v)}" ${multi ? 'data-multi="1"' : ""} aria-pressed="${on ? "true" : "false"}">${ic ? `<span class="onb-ic">${icon(ic)}</span>` : ""}<b>${esc(t)}</b>${desc ? `<span>${esc(desc)}</span>` : ""}</button>`;
  const group = (title, hint, html) => `<fieldset class="wel-group"><legend><b>${title}</b>${hint ? ` <span>${hint}</span>` : ""}</legend>${html}</fieldset>`;
  const cards = (g, list, isOn, multi, cls = "sm") => `<div class="onb-cards ${cls}">${list.map((x) => card(g, x, isOn(x[0]), multi)).join("")}</div>`;
  const setup = studySetup(ans, course);
  const recall = recallFor(course);

  const S = {
    prefs: ["How do you like to learn?", "Pick everything that sounds like you. Gradify shapes your study space around it.",
      group("I learn best with", "Choose any", cards("styles", STYLES, (v) => ans.styles.includes(v), true))
      + group("I prefer", "", cards("session", SESSIONS, (v) => ans.session === v, false))
      + group("When it comes to planning", "", cards("planning", PLANNING, (v) => ans.planning === v, false))],
    level: ["What level are you studying at?", "So explanations and questions land at the right depth.",
      cards("level", LEVELS, (v) => ans.level === v, false, "")],
    subjects: ["Which subjects are you studying?", "Choose up to 6. Your study space starts with these, and you can add more later.",
      `<div class="wel-chips wel-chips-solo">${courses.map((c) => `<button type="button" class="wel-chip" data-g="subjects" data-multi="1" data-v="${esc(c.slug)}" aria-pressed="${ans.subjects.includes(c.slug) ? "true" : "false"}">${esc(c.name)}${c.claim.status === "aligned" || c.claim.status === "verified" || c.claim.status === "mapped" ? `<small>${c.claim.status === "verified" ? "Verified" : c.claim.status === "mapped" ? "Mapped" : `Written for ${ans.level === "a-level" ? "A level" : ans.level === "gcse" ? "GCSE" : "degrees"}`}</small>` : ""}</button>`).join("")}</div>
       <p class="wel-claims wel-chips-solo" aria-live="polite">${claimsHtml(ans, cat, esc)}</p>`],
    aim: ["What are you working towards right now?", "Gradify sets your plan's pace from this.",
      cards("aim", AIMS, (v) => ans.aim === v, false, "")
      + (ans.aim === "exam" ? `<div class="onb-date"><label><span>Exam date <em>(optional)</em></span><input type="date" id="wel-date" value="${esc(ans.examDate || "")}"></label></div>` : "")],
    easier: ["What would make studying easier?", "Choose any. Your dashboard puts these first.",
      `<div class="onb-cards sm">${EASIER.map(([v, t, ic]) => card("easier", [v, t, "", ic], ans.easier.includes(v), true)).join("")}</div>`],
    preview: ["Here's your study space", course ? `Built for ${esc(course.name)}${ans.level && ans.level !== "other" ? ` at ${esc(LEVELS.find((x) => x[0] === ans.level)[1])}` : ""}, the way you like to learn.` : "Built around the way you like to learn.",
      previewHtml(setup, recall, course, ans, { icon, esc })],
    account: ["Your study space is ready", "Create your free account to save your subjects, study setup and progress.",
      `<div class="panel glass wel-account">
        <form id="wel-signin" class="signin"><label class="sr-only" for="wel-email">Email</label><input id="wel-email" type="email" required placeholder="you@example.com" autocomplete="email"><button class="btn btn-primary lg" type="submit"><span>Create my free account</span></button></form>
        <button type="button" class="btn btn-light lg" id="wel-google"><span>Continue with Google</span></button>
        ${passwordFormHtml("wel", { esc })}
        <ul class="wel-fine">
          <li>${icon("check")}This creates a free Gradify account. Use the email link, Google, or an email and password: that's all we ask.</li>
          <li>${icon("check")}No card, and it doesn't start a subscription. Pro is a separate choice you'd make yourself.</li>
          <li>${icon("check")}What you've chosen here moves into your account. Delete it any time from Account.</li>
        </ul></div>`],
    // a different question from the preview's: the next chosen subject's, or how memory works
    first: ["Let's get your first win", "Pick one. Each takes about a minute.", firstHtml(course, recallFor(cat.find((c) => c.slug === ans.subjects[1]) || null), { icon, esc })],
  }[kind];

  const isLast = step === order.length;
  view.innerHTML = `<section class="onb-screen wel" aria-labelledby="onb-q" data-step="${kind}">
    <div class="onb-top"><a class="onb-back" href="${step > 1 ? `#/welcome/${step - 1}` : "#/today"}" aria-label="${step > 1 ? "Back" : "Leave"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <ol class="onb-prog" aria-label="Step ${step} of ${order.length}">${order.map((_, k) => `<li class="${k < step - 1 ? "done" : k === step - 1 ? "here" : ""}"></li>`).join("")}</ol></div>
    <div class="onb-head"><span class="onb-mascot" aria-hidden="true">${icon("sparkles")}</span><div class="onb-say"><h1 id="onb-q" tabindex="-1">${S[0]}</h1><p>${S[1]}</p></div></div>
    ${S[2]}
    <div class="onb-foot">${kind === "account" ? `<button type="button" class="onb-skip" id="wel-next">Not now: keep it on this device</button>`
      : kind === "first" ? `<a class="btn btn-primary lg onb-go" href="#/today" id="wel-done"><span>Go to my study space</span></a>`
      : `<button type="button" class="btn btn-primary lg onb-go" id="wel-next">${kind === "preview" ? "Looks good" : "Continue"}</button>
      <button type="button" class="onb-skip" id="wel-skip-q">Skip this question</button>`}
      ${isLast ? "" : `<button type="button" class="onb-skip" id="wel-skip">Skip set-up</button>`}</div>
  </section>`;
  view.querySelector("#onb-q").focus({ preventScroll: true });

  // answers are kept as they're made, so a reload, a sign-in link or a skip never loses them
  const save = async (patch) => { await d.saveLearner(store, { welcome: { ...cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), ...patch } }); d.setProfile(await store.getProfile()); };
  const now = () => cleanAnswers(d.learnerOf(d.getProfile()).welcome || {});

  view.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", async () => {
    const g = b.dataset.g, v = b.dataset.v, cur = now();
    if (b.dataset.multi) {
      const list = cur[g] || [], on = !list.includes(v);
      if (on && g === "subjects" && list.length >= 6) { d.toast("Up to 6 subjects to start. Add more later."); return; }
      b.setAttribute("aria-pressed", String(on));
      await save({ [g]: on ? [...list, v] : list.filter((x) => x !== v) });
      if (g === "subjects") { const c = view.querySelector(".wel-claims"); if (c) c.innerHTML = claimsHtml(now(), cat, esc); }
    } else {
      b.closest(".onb-cards").querySelectorAll("[data-g]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      // a new level means a new subject list (the next screen); choosing exams opens the optional date
      const patch = { [g]: v };
      if (g === "level" && cur.level !== v) patch.subjects = [];
      await save(patch);
      if ((g === "aim" && (cur.aim === "exam") !== (v === "exam"))) { const y = scrollY; await renderWelcome(step, d); scrollTo(0, y); }
    }
  }));
  view.querySelector("#wel-date")?.addEventListener("change", (e) => save({ examDate: e.target.value || null }));

  const next = async () => {
    if (["prefs", "level", "subjects", "aim", "easier"].includes(kind)) ga("welcome_answer", answerEvent(kind, now()));
    if (kind === "easier") await finishSetup(d, cat);
    location.hash = `#/welcome/${step + 1}`;
  };
  view.querySelector("#wel-next")?.addEventListener("click", async (e) => { e.target.disabled = true; if (kind === "account") ga("welcome_account_later"); await next(); });
  view.querySelector("#wel-skip-q")?.addEventListener("click", async () => { ga("welcome_skip", { step: kind }); if (kind === "easier") await finishSetup(d, cat); location.hash = `#/welcome/${step + 1}`; });
  view.querySelector("#wel-skip")?.addEventListener("click", async () => {
    ga("welcome_skip_all", { step: kind });
    await d.saveLearner(store, { skipped_at: new Date().toISOString() }); d.setProfile(await store.getProfile());
    document.documentElement.classList.remove("onb");
    location.hash = d.getProfile().goal ? "#/today" : "#/new";
  });

  // screen 4: try the recall question
  view.querySelectorAll("[data-reveal]").forEach((b) => b.addEventListener("click", () => {
    const box = b.closest(".wel-recall"); box.querySelector(".wel-a").hidden = false; b.hidden = true; box.querySelector(".wel-rate").hidden = false;
  }));
  view.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => {
    const box = b.closest(".wel-recall"); ga("welcome_first_action", { action: "recall", result: b.dataset.rate, where: kind });
    box.querySelector(".wel-rate").innerHTML = `<p class="wel-win">${icon("check")}${b.dataset.rate === "got" ? "Nice. That's your first recall done." : "That's how it sticks: it comes back in a couple of days."}</p>`;
    if (kind === "first") showPro(view, d);
  }));

  // screen 5: the free account (the same sign-in Gradify uses everywhere, said plainly)
  view.querySelector("#wel-signin")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button"), email = view.querySelector("#wel-email").value.trim(); btn.disabled = true;
    try {
      try { localStorage.setItem(RESUME, String(at("first"))); } catch { /* storage blocked: they land on Today instead */ }
      await store.signInWithEmail(email); ga("welcome_account", { method: "email" });
      view.querySelector(".wel-account").innerHTML = `<h3>Check your email</h3><p class="sub">We've sent a sign-in link to ${esc(email)}. Open it on this device to finish creating your account. Your study space is saved here meanwhile.</p><a class="btn btn-light lg" href="#/welcome/${at("first")}"><span>Carry on while I wait</span></a>`;
    } catch (err) { btn.disabled = false; d.toast(esc(err.message)); }
  });
  const wp = view.querySelector(".wel-account");
  if (wp) wirePasswordForm(wp, { store, toast: d.toast,
    onStart: () => { try { localStorage.setItem(RESUME, String(at("first"))); } catch { /* storage blocked */ } ga("welcome_account", { method: "password" }); },
    onConfirm: (email) => { wp.innerHTML = `<h3>Check your email</h3><p class="sub">We've sent a message to ${esc(email)}. Open it on this device to confirm your account, then sign in. Your study space is saved here meanwhile.</p><a class="btn btn-light lg" href="#/welcome/${at("first")}"><span>Carry on while I wait</span></a>`; } });
  view.querySelector("#wel-google")?.addEventListener("click", () => {
    try { localStorage.setItem(RESUME, String(at("first"))); } catch { /* storage blocked */ }
    ga("welcome_account", { method: "google" });
    store.signInWithGoogle().catch((err) => d.toast(esc(err.message)));
  });

  // screen 6: the first action
  view.querySelectorAll("[data-first]").forEach((a) => a.addEventListener("click", () => { ga("welcome_first_action", { action: a.dataset.first, where: kind }); document.documentElement.classList.remove("onb"); }));
  view.querySelector("#wel-done")?.addEventListener("click", () => { ga("welcome_complete"); document.documentElement.classList.remove("onb"); });
}

// what's said about the chosen subjects, only as strongly as coverage allows
function claimsHtml(ans, cat, esc) {
  const picked = ans.subjects.map((s) => cat.find((c) => c.slug === s)).filter(Boolean);
  if (!picked.length) return "";
  return picked.map((c) => `<span><b>${esc(c.name)}:</b> ${esc(claimFor(c.slug, ans.level).text)}</span>`).join("");
}

// the answers saved as the profile fields the rest of Gradify reads, once screen 3 is done
async function finishSetup(d, cat) {
  const a = cleanAnswers(d.learnerOf(d.getProfile()).welcome || {}), course = cat.find((c) => c.slug === a.subjects[0]) || null;
  const p = d.getProfile(), patch = profilePatch(a, course);
  if (p.goal && !a.level) delete patch.level;   // an earlier answer isn't overwritten by a skipped question
  d.setProfile(await d.store.saveProfile(patch));
  const l = d.learnerOf(d.getProfile());
  await d.saveLearner(d.store, { subjects: [...new Set([...(l.subjects || []), ...(course ? [course.site] : [])])], onboarded_at: l.onboarded_at || new Date().toISOString(), skipped_at: null });
  d.setProfile(await d.store.getProfile());
  globalThis.gradifyConsent?.event("welcome_setup_saved", { variant: welcomeVariant(), level: a.level || "none", subjects: a.subjects.length });
}

function previewHtml(setup, recall, course, ans, { icon, esc }) {
  const first = setup.actions[0];
  return `<div class="wel-preview">
    <article class="panel glass wel-next">
      <span class="kicker lo-kicker">${icon("calendar")}${setup.planFirst ? "Smart Plan · today" : "Up next"}</span>
      <h2>${esc(first.title)}${course && first.id !== "notes" ? ` · ${esc(course.name)}` : ""}</h2>
      <p class="sub">${esc(first.line)} ${setup.minutes}-minute sessions${ans.examDate ? `, with your exam on ${esc(new Date(ans.examDate + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }))}` : ""}.</p>
      ${first.why ? `<p class="wel-why">${icon("sparkles")}${esc(first.why)}.</p>` : ""}
      <ol class="wel-then">${setup.actions.slice(1, 4).map((x) => `<li>${icon(x.icon)}<span>${esc(x.title)}</span></li>`).join("")}</ol>
    </article>
    ${recallHtml(recall, { icon, esc }, "Try a quick recall question")}
  </div>`;
}

function recallHtml(recall, { icon, esc }, title) {
  return `<article class="panel glass wel-recall">
    <span class="kicker lo-kicker">${icon("brain")}${title}</span>
    <p class="wel-q">${esc(recall.q)}</p>
    <button type="button" class="btn btn-light lg" data-reveal><span>Show the answer</span></button>
    <p class="wel-a" hidden>${esc(recall.a)} <a href="${esc(recall.href)}">${esc(recall.lessonLabel)}</a></p>
    <div class="wel-rate" hidden><button type="button" class="btn btn-light btn-sm" data-rate="got"><span>I knew it</span></button><button type="button" class="btn btn-light btn-sm" data-rate="not"><span>Not yet</span></button></div>
  </article>`;
}

function firstHtml(course, recall, { icon, esc }) {
  const opt = (id, ic, t, line, href) => `<a class="onb-card wel-first" href="${esc(href)}" data-first="${id}" data-cta="welcome-${id}"><span class="onb-ic">${icon(ic)}</span><b>${esc(t)}</b><span>${esc(line)}</span></a>`;
  return `<div class="onb-cards">
      ${opt("notes", "feather", "Make your first flashcard set", "Paste notes (or use ours) and get a checked study pack.", "#/new")}
      ${course ? opt("lesson", "book", `A short ${course.name} lesson`, "One idea, explained, then a quick check.", `${course.page}#/learn`) : ""}
      ${course ? opt("practice", "checklist", "Try a practice question", "Answer one and see how it's marked.", `${course.page}#/practice`) : ""}
    </div>
    ${recallHtml(recall, { icon, esc }, "Or answer one right here")}
    <div id="wel-pro"></div>`;
}

// after a first win: what Pro adds, said as an outcome, with the price and the free plan both plain
function showPro(view, d) {
  const slot = view.querySelector("#wel-pro");
  if (!slot || !d.proOnSale() || !d.onFree()) return;
  ga("welcome_pro_view");
  slot.innerHTML = `<article class="panel glass wel-pro">
    <h2>Turn every subject into a revision system</h2>
    <p class="sub">Gradify Pro plans your week, keeps it on track when life gets in the way, and shows how ready you are for each exam.</p>
    <ul class="wel-fine">
      <li>${d.icon("check")}Smart Plan autopilot: your week planned, and kept on track</li>
      <li>${d.icon("check")}Readiness forecasts, and the cards fading first</li>
      <li>${d.icon("check")}Timed exams over each part of a course</li>
    </ul>
    <p class="wel-price">${d.esc(d.priceLabel())} · Cancel anytime. The free plan stays available.</p>
    <div class="row-actions"><a class="btn btn-primary lg" href="/pricing.html" data-cta="welcome-pro"><span>Explore Pro</span></a><a class="btn btn-ghost lg" href="#/today" data-cta="welcome-free"><span>Continue with Free</span></a></div>
  </article>`;
  slot.querySelector("[data-cta=welcome-pro]").addEventListener("click", () => ga("welcome_pro_click"));
  slot.querySelector("[data-cta=welcome-free]").addEventListener("click", () => { ga("welcome_continue_free"); document.documentElement.classList.remove("onb"); });
}
