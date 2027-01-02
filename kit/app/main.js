// Gradify app: bring your notes, get a checked study pack, revise it, and watch your progress.
// Every screen reads and writes the same store, so they always agree.
import { TOOL_HUES } from "./tool-art.js";
import { profileHero } from "./profile-hero.js";
import { examSeasonLine } from "../data/compare.js";
import { passwordFormHtml, wirePasswordForm } from "./password-form.js";
import { heroArt } from "../ui/art.js";
import { diagram } from "./subject-motifs.js";
import { markNative } from "../native/bridge.js";
import { pushDue } from "../native/widget.js";
import { indexDecks } from "../native/shortcuts.js";
markNative();   // inside the phone app: tells the page (CSS hides website-only chrome)
import { toast as uiToast } from "../ui/feedback.js";
import { errorState, wireEmpty } from "../ui/states.js";
import { GROUPS, canonicalSite } from "../core/sites.js";
import { icon } from "../core/icons.js";
import { syncCardBar } from "../ui/card-bar.js";
import { fillCardGap, decorateCard } from "../ui/card-screens.js";
import { ONB_LEVELS, WEEK, levelFor, onboardingPatch } from "./onboarding.js";
import { shareLink, cardsFrom, PENDING as PENDING_PACK } from "../data/share-pack.js";
import { claimIfReferred, myCode, myStats, myProgress, linkFor, REWARDS_ON } from "../data/referrals.js";
// your own progress towards the referral reward, in one line (counts from my_referral_progress)
const progressLine = (p) => (p ? `${Math.min(p.my_packs, p.needed)} of ${p.needed} checked packs done${p.friends_joined ? ` · ${p.friends_met} of ${p.friends_joined} friends there too` : ""}.` : null);
import { publishPanelHtml, wirePublishPanel, renderMyLibrary, renderReview } from "./library-views.js";
import { dailyLoopHtml, wireDailyLoop, quietHtml, dayMode } from "./daily-views.js";
import { todayOffer, offerHtml, wireOffer as wireIntelOffer, insightFor, wireInsight } from "./state-views.js";
import { todaySignals, signalsHtml, oneThingHtml, microGoalHtml, wireSignals } from "./signals-views.js";
import { framing } from "../intel/goals.js";
import { LOCAL_EXCHANGE } from "../../gradify.config.js";
import { compassTime } from "../wallet/compass.js";
import { savePrefs } from "../core/push.js";
import { renderWelcome, setupCardHtml, welcomeVariant, welcomeResume, loadCatalogue } from "./welcome-view.js";
import { actionCard } from "../core/action-card.js";
import { tile, ink } from "../core/colour.js";
import { LocalStore, CloudStore, cloudConfigured, scopeToSite, authProviders } from "../data/store.js";
import { describePlan, mySubscription, myAllowance, featureLabel, openPortal, startCheckout, restorePurchases, storeOf, planOf, AI_ALLOWANCES, PLAN_PRICES } from "../data/billing.js";
import { aiAccess, withdrawConsent, deleteMyFeedback } from "../data/ai-access.js";
import { askAiConsent } from "../ui/ai-consent.js";
import { openAiReport } from "../ui/ai-feedback.js";
import { retireOffer } from "../data/offer.js";
import { learnerOf, saveLearner, syncMirror, needsSetup, applyPrefs, PRIOR } from "../data/profile.js";
import { trackView } from "../core/analytics.js";
import { captureFirstTouch, recordFirstTouch } from "../core/attribution.js";
import { watchSavePrompt, recordSavePrompt } from "../core/save-prompt.js";
import { takeHandoff } from "../data/handoff.js";
captureFirstTouch();
applyPrefs();
import { currentSite, nameHtml, pathOf } from "../core/site.js";
// on a sub-site (getgradify.com/medgradify/), the app belongs to that site
const SITE = currentSite();
// the Pro launch offer is retired (P06, no blanket discounts): clear any copy this browser kept (kit/data/offer.js)
retireOffer();
trackView(SITE || "Gradify app");
import { reviewCard } from "../notes/pack.js";
import { gradeTyped, VERDICT_TEXT } from "../learning/typed.js";
import { focusFromProfiles } from "../learning/focus.js";
import { access, forgetAccess, plusPanelHtml, promptPlus, deviceStatus, switchDevice, readOnly } from "../data/plan.js";
import { packOffer, packPlan, packExam, packPreviewHtml, examSeason, examSeasonHtml, trialLine, wireProPreview } from "./pro-preview.js";
import { schedule, preview, isDue, isLearned, fmtInterval, RATINGS } from "../learning/srs.js";
import { topicProfiles, topicName as tidyTopic, practiceOrder, LEVELS } from "../learning/mastery.js";
import { undoWindow } from "../learning/undo.js";
import { sixHtml, calibrationHtml, HOW } from "../learning/mastery-view.js";
import { levelOf as gameLevelOf } from "../game/engine.js";
import { loadLearner, COURSES, LIVE_COURSES, leafKind } from "../learning/learner-data.js";
// Screens the first one never needs load when they're opened, not before the app draws: each name below stands in
// for the module's own export and loads the module on its first call (every one is a route renderer, awaited by
// route(), whose error state covers a failed load, or a call whose result isn't used)
// Today's dashboard, the plan, intelligence, support and quick-note views are not needed for the welcome (most
// visitors' first screen on a phone), so they load once it's on screen: route() and model() wait for them before
// anything that uses them, and they're fetched in the background as soon as the first screen has drawn.
let spineContext, updateFab, renderCards, renderWallet, compassCardHtml, renderHabits, renderWellbeing, renderFitness, renderAdmin, recoveryNow, recoveryCardHtml, sessionSound, renderJot, jotStripHtml, wireJotStrip, takePackDraft, exportJots, clearJots, runAutopilot, briefingHtml, catchUpHtml, opportunitiesWidget, tellHtml, wireTell, decomposeHtml, wireDecompose, wireAutopilot, modesHtml, boardHtml, wireBoard, DEFAULT_WIDGETS, renderAcademic, academicPanelHtml, wireAcademicPanel, calendarPanelHtml, wireCalendar, intelStripHtml, nextHtml, upcomingHtml, rescheduleHtml, forecastWidget, askWidget, conceptPileWidget, wireIntel, applyMoves, renderIntelPage, renderKnowledgePage, renderRevisePage, askHtml, wireAsk, smartPlanHtml, wireSmartPlan, planWeek;
let viewsP = null;
function loadViews() {
  return (viewsP ||= Promise.all([import("./cards-view.js"), import("./support-views.js"), import("../notes/jot.js"), import("./autopilot-views.js"), import("./widgets.js"), import("./academic-views.js"), import("./intel-views.js")]).then(([m0, m1, m2, m3, m4, m5, m6]) => {
    ({ spineContext, updateFab, renderCards, renderWallet, compassCardHtml } = m0);
    ({ renderHabits, renderWellbeing, renderFitness, renderAdmin, recoveryNow, recoveryCardHtml, sessionSound } = m1);
    ({ renderJot, jotStripHtml, wireJotStrip, takePackDraft, exportJots, clearJots } = m2);
    ({ runAutopilot, briefingHtml, catchUpHtml, opportunitiesWidget, tellHtml, wireTell, decomposeHtml, wireDecompose, wireAutopilot, modesHtml } = m3);
    ({ boardHtml, wireBoard, DEFAULT_WIDGETS } = m4);
    ({ renderAcademic, academicPanelHtml, wireAcademicPanel } = m5);
    ({ calendarPanelHtml, wireCalendar, intelStripHtml, nextHtml, upcomingHtml, rescheduleHtml, forecastWidget, askWidget, conceptPileWidget, wireIntel, applyMoves, renderIntelPage, renderKnowledgePage, renderRevisePage, askHtml, wireAsk, smartPlanHtml, wireSmartPlan, planWeek } = m6);
  }).catch((e) => { viewsP = null; throw e; }));
}
function lazyModule(load, names) {
  let p = null;
  const get = () => (p ||= load().catch((e) => { p = null; throw e; }));
  return Object.fromEntries(names.map((n) => [n, (...a) => get().then((m) => m[n](...a))]));
}
const { renderQualifications, renderChapter, renderBring } = lazyModule(() => import("./record-views.js"), ["renderQualifications", "renderChapter", "renderBring"]);
const { renderRequest } = lazyModule(() => import("./request-views.js"), ["renderRequest"]);
const { renderWork } = lazyModule(() => import("./work-views.js"), ["renderWork"]);
const { renderSocial, renderId, renderConnect, renderPeople, renderCircles, renderProofOfDay, renderSwipe } = lazyModule(() => import("./social-views.js"), ["renderSocial", "renderId", "renderConnect", "renderPeople", "renderCircles", "renderProofOfDay", "renderSwipe"]);
const { renderPrint } = lazyModule(() => import("./print-views.js"), ["renderPrint"]);
const { renderLive } = lazyModule(() => import("./live-views.js"), ["renderLive"]);
const { renderClasses, renderClassStudent } = lazyModule(() => import("./class-views.js"), ["renderClasses", "renderClassStudent"]);
const { renderAiTools } = lazyModule(() => import("./ai-views.js"), ["renderAiTools"]);
const { renderExplain } = lazyModule(() => import("./explainback-views.js"), ["renderExplain"]);
const { renderStats } = lazyModule(() => import("./stats-view.js"), ["renderStats"]);
const { renderLessonToday } = lazyModule(() => import("./today-lesson.js"), ["renderLessonToday"]);
const { renderPath, renderMake, renderMe } = lazyModule(() => import("./phone-views.js"), ["renderPath", "renderMake", "renderMe"]);
const { renderMark } = lazyModule(() => import("./photomark-views.js"), ["renderMark"]);
const { renderMock } = lazyModule(() => import("./mock-views.js"), ["renderMock"]);
const { renderShareProgress } = lazyModule(() => import("./share-progress-view.js"), ["renderShareProgress"]);
const { renderStudio, renderVision, firstMinute } = lazyModule(() => import("./studio-views.js"), ["renderStudio", "renderVision", "firstMinute"]);
const { renderCareer } = lazyModule(() => import("./career-views.js"), ["renderCareer"]);
const { renderExchange } = lazyModule(() => import("./exchange-views.js"), ["renderExchange"]);
const { renderCollections, tagDialog } = lazyModule(() => import("./collections-view.js"), ["renderCollections", "tagDialog"]);
const { renderExamQ } = lazyModule(() => import("./examq-views.js"), ["renderExamQ"]);
const { mountExamPlan, mountExamToday } = lazyModule(() => import("./examplan-views.js"), ["mountExamPlan", "mountExamToday"]);
const { renderSubjects } = lazyModule(() => import("./subjects-views.js"), ["renderSubjects"]);
const { renderMyWork } = lazyModule(() => import("./work-gallery.js"), ["renderMyWork"]);
const { renderHistory } = lazyModule(() => import("./history-view.js"), ["renderHistory"]);
// the journey (and through it the year-in-dots view and Life OS, about 300 KB) loads when a screen first needs it,
// not before the first screen draws: both calls already return promises
const studioModule = () => import("../notes/studio.js");
const { readFile } = lazyModule(studioModule, ["readFile"]);
const { generate, regenerateCard, generateQuestions } = lazyModule(() => import("../notes/engine.js"), ["generate", "regenerateCard", "generateQuestions"]);
const journeyModule = () => import("../game/journey.js");
const mountJourney = (...a) => journeyModule().then((m) => m.mountJourney(...a));
const journeySummary = (...a) => journeyModule().then((m) => m.journeySummary(...a));
import { momentum } from "../game/self.js";
import { AREAS, METRICS, PERIODS, HABIT_MODES, validateGoal, goalProgress, focusGoals } from "../learning/goals.js";
import { goalData } from "../learning/goal-data.js";
import { PLUS_ON_SALE } from "../data/billing.js";
import { cockpitHtml, wireCockpit, welcomeHtml } from "./cockpit.js";
import { hydrate as glassIcons } from "../core/glass-icons.js";
import { haptic, hapticsOn, setHaptics, hapticsSupported, hapticProfile, setHapticProfile } from "../core/haptics.js";
import { complete } from "../core/complete.js";
import { offerInstall, countVisit } from "../core/install.js";
import { loadModel } from "../intel/model.js";
import { intelOf } from "../intel/schedule.js";
import { modeOf } from "../intel/autopilot.js";
import { record, answerEvent, forgotEvent, stageEvents } from "../intel/ledger.js";
import { learnerMemory } from "../intel/memory.js";
import { notifyPanelHtml, wireNotify, notifyAskHtml, wireNotifyAsk, startReminders } from "./notify-views.js";
import { mountIntel3 } from "./intel3-views.js";
import { plannerHtml, wirePlanner, renderSession, sessionPill } from "./session-views.js";
import { consent, consentPanelHtml, wireConsent } from "../data/outcomes.js";
import { orderCards } from "../intel/order.js";
import { weightedGraph, usable } from "../intel/graph.js";
import { dependencyGraph } from "../intel/debt.js";
import { renderMy, MY_CHILD } from "./my-views.js";

const $ = (s, el = document) => el.querySelector(s);
import { esc } from "../core/text.js";
import { mountAppNav, allScreens, appActions } from "./app-nav.js";
import { PHONE_SHELL_LIVE } from "./phone-flag.js";
import { mountQuickDock, startTimer } from "../ui/quick-dock.js";
import { openModal } from "../ui/overlay.js";
import { mountQuickKeys, setPageOps, deferredDelete, undoable, download, cardsCsv, fileName, mountMultiSelect, stopMultiSelect, saveMany, sendOrKeep, renameInPlace } from "../ui/quick-actions.js";
import { LIFE_SCREENS } from "./life-routes.js";
import { attachAccount, exportState, list as stateList, batch as stateBatch, SYNCED, subscribe as subscribeState } from "../data/learner-state.js";
import { segmentedHtml, wireSegmented } from "../ui/disclosure.js";
import { mountPathwayBar, pathwaysPanel, clearPathways, bindPathways } from "../ui/workflow.js";
import { clearSearchMemory } from "../search/memory.js";
import { mountInbox, clearInbox, saveInboxSettings, inboxSettings } from "../ui/inbox.js";
import { mountTips } from "../ui/tips.js";
import { feedInbox, watchSync, inboxActions } from "./inbox-feed.js";
import { encodeTest } from "../assess/target-test.js";
import { clearDrafts, autosave, validate, conditional, wireTimeShortcuts, wireDateShortcuts, templates, valuesOf, combobox, chipSelect, nextQuarter, addMinutes, DURATIONS } from "../ui/forms.js";
import { learningContext, prefill, nextQuestion, dismissedQuestions, dismissQuestion, BOARD_NAMES } from "../data/context.js";
import { fingerprint } from "../data/importer.js";
const readJsonSafe = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };
import { toTrash } from "../data/organise.js";
import { mountConnections } from "../ui/connections.js";
import { mountResourceActions } from "../ui/resource-actions.js";
import { mistakes, mistakesByLesson, forget, retitle } from "../data/links.js";
import { resource, rid as makeRid } from "../core/resource.js";
import { logEvent, history as activity } from "../ui/history.js";
import { pickUp, switchTo, workspace } from "../ui/workspace.js";
import { thisDevice } from "../ui/responsive.js";
import { continueItems, continueHtml } from "./continue-view.js";
import { myCourses } from "../ui/global-nav.js";
import { confirmDestructive } from "../ui/overlay.js";
import { deleteMyAccount } from "../data/account.js";
const DAY = 864e5;
const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const today = () => dayKey(new Date());
const n0 = (x) => Number(x || 0).toLocaleString("en-GB");
const fmtDate = (d, o = { day: "numeric", month: "short" }) => new Date(d).toLocaleDateString("en-GB", o);
const SITES = GROUPS.flatMap((g) => g.items).filter((s) => s.n !== "Klerio");
const siteOf = (n) => SITES.find((s) => s.n === n) || { n: "Gradify", c: "f055dd", i: "sparkles" };
// the same level curve as every course and the Journey page (kit/game/engine.js)
const levelOf = (xp) => gameLevelOf(xp).n;
const xpForLevel = (l) => 50 * (l - 1) * l;
const SEC_PER_CARD = 25;
// FSRS options: the learner's desired retention, and their exam date (no card is scheduled after it)
const srsOpts = () => ({ retention: Number(learnerOf(profile).intel?.retention) || 0.9, examDate: profile.exam_date || null });

let store, profile, view = $("#view");
// what this learner's plan includes (kit/data/plan.js); everything is open until Pro goes on sale
let ACCESS = { plan: "free", enforced: false, has: () => true };
// dashboard widgets that are Gradify Intelligence (Pro): forecasts, readiness, planning by conversation, suggestions
const INTEL_WIDGETS = new Set(["s-ready", "w-forecast", "w-tell", "w-opps", "w-debt", "b-exam"]);

// ---------- Toast ----------
// the shared toast (kit/ui/feedback.js): the same on every Gradify page; opts.undo adds Undo
// the app's messages are written as HTML; a tool handed this toast may pass the shared { html } form too
function toast(msg, opts = {}) { return uiToast(typeof msg === "string" ? { html: msg } : msg, { timeout: 4500, ...opts }); }

// ---------- Derived numbers (one place, used by every screen) ----------
async function stats() {
  const [cards, acts, allReviews, docs] = await Promise.all([store.listCards(), store.listActivity(400), store.listReviews(400), store.listDocuments()]);
  indexDecks(docs);   // Spotlight finds your decks by name (kit/native/shortcuts.js; does nothing outside the iPhone app)
  const reviews = allReviews.filter((r) => Date.parse(r.reviewed_at) >= Date.now() - 30 * DAY);
  const byDay = {};
  for (const a of acts) { const k = dayKey(a.at); byDay[k] = (byDay[k] || 0) + 1; }
  let streak = 0;
  for (let d = new Date(), first = true; ; first = false) {
    const k = dayKey(d);
    if (byDay[k]) streak++; else if (!first) break;
    d = new Date(+d - DAY);
    if (streak > 3650) break;
  }
  let longest = 0, run = 0;
  for (let i = 365; i >= 0; i--) { if (byDay[dayKey(Date.now() - i * DAY)]) longest = Math.max(longest, ++run); else run = 0; }
  const live = cards.filter((c) => !c.suspended);
  const due = live.filter((c) => isDue(c));
  const learned = live.filter(isLearned);
  const right = reviews.filter((r) => r.rating !== "again").length;
  return {
    cards: live, due, learned, docs, acts, byDay, streak, longest, momentum: momentum(Object.keys(byDay)), learningDays: Object.keys(byDay).length,
    accuracy: reviews.length ? right / reviews.length : null, reviews30: reviews.length,
    // readiness: average mastery across topics, weighted by how many cards each has
    topics: topicProfiles(live, allReviews, { examDate: profile.exam_date || null }),
    get readiness() { const t = this.topics, n = t.reduce((a, x) => a + x.cards, 0); return n ? t.reduce((a, x) => a + x.mastery * x.cards, 0) / n : 0; },
    xp: profile.xp || acts.reduce((a, x) => a + (x.xp || 0), 0),
  };
}

// ---------- LifeOS sections ----------
// One navigation for every Gradify site's app, drawn here so the 33 app pages share it. Five sections, each a plain
// group of the screens it holds, so every screen is one click from anywhere and nothing waits behind a "More":
//   Today     what to do now and when        Learn     what you study from
//   Study     what you practise with         Library   what you keep        Progress  how it's going
// Settings sits on its own at the end (and behind the account button in the top bar). Every screen keeps its own URL.
// [section id, label, icon, [[route, label, icon], …]]; a section opens its first screen
const SECTIONS = [
  ["today", "Today", "home", [["today", "Today", "home"], ["search", "Search", "search"], ...(MY_CHILD.test(SITE || "") ? [] : [["my", "MyGradify", "cap"]]), ["plan", "Smart Plan", "calendar"], ["goals", "Path", "route"]]],
  ["learn", "Courses", "cap", [["learning", "Courses", "cap"], ["curriculum", "My curriculum", "book"], ["classroom", "Gradify Learn", "people"], ["knowledge", "My Knowledge", "brain"], ["earth", "Earth", "globe"]]],
  ["study", "Study", "layers", [["study", "Flashcards", "layers"], ["revise", "Revision Centre", "checklist"], ["tools", "Tools", "forge"], ["ai", "Gradify AI", "bulb"], ["papers", "Exam papers", "book"]]],
  ["library", "Library", "book", [["notes", "Notes", "feather"], ["library", "Your library", "book"], ["collections", "Collections", "board"], ["new", "Add notes", "upload"], ["community", "Community", "people"]]],
  ["progress", "Progress", "trend", [["progress", "Progress", "trend"], ["intel", "Intelligence", "sparkles"], ["history", "History", "clock"], ["share-progress", "Share with a parent", "people"]]],
  // Fitness: Home, Training, Nutrition, Progress (the 3D body) and the AI Coach (kit/app/fitness/)
  ["fitness", "Fitness", "dumbbell", [["fitness", "Fitness", "dumbbell"], ["recovery", "Study recovery", "heart"]]],
  // Gradify Life: the rest of a life in the same plan (kit/app/life-views.js, docs/product/LIFEOS.md)
  ["life", "Life", "sparkles", [["life", "Life", "home"], ["lifeinbox", "Life inbox", "upload"], ["lifetasks", "Tasks", "checklist"], ["lifesearch", "Search", "search"], ["lifereview", "Weekly review", "checklist"], ["focus", "Focus", "clock"], ["lifeanalytics", "Analytics", "trend"],
    ["balance", "Reality check", "scales"], ["timeline", "Timeline", "route"], ["graph", "Connections", "share"], ["journal", "Journal", "feather"], ["decisions", "Decisions", "scales"],
    ["future", "Future self", "star"], ["seasons", "Seasons", "leaf"], ["automations", "Automations", "forge"], ["vault", "Emergency vault", "lock"], ["lifeprivacy", "Life privacy", "shield"], ["lifeshared", "Shared spaces", "people"], ["lifesecurity", "Life security", "lock"], ["lifesettings", "Life settings", "cog"]]],
];
const SETTINGS = ["account", "Settings", "cog"];
// progressive disclosure: these wait behind each section's "N more" in the sidebar until the learner opens the extras
// or uses one, then stay (kit/app/app-nav.js). The rest are what most learners need most days.
const ADVANCED = new Set(["recovery", "my", "goals", "curriculum", "knowledge", "earth", "community", "intel", "history", "balance", "timeline", "graph", "journal", "decisions", "future", "seasons", "automations", "vault", "lifeprivacy", "lifeanalytics", "lifesecurity", "lifesettings", "lifeshared"]);
// screens that belong to another screen's place in the navigation (a pack lives in your library, a topic in Progress)
const SCREEN_OF = { academic: "my", deck: "library", import: "library", jot: "notes", topic: "progress", goal: "goals", session: "study", lifesetup: "life" };
const screenOf = (route) => SCREEN_OF[route] || route;
const sectionOf = (route) => SECTIONS.find(([, , , screens]) => screens.some(([r]) => r === screenOf(route)))?.[0] || null;
const screenLabel = (route) => (route === "account" ? SETTINGS[1] : SECTIONS.flatMap(([, , , x]) => x).find(([r]) => r === screenOf(route))?.[1]) || "";
// a small lock on the sections that need Gradify Pro, once the learner's plan is known (only while Pro is on sale)
const LOCKED = { intel: "intelligence" };
function markLocks() {
  for (const a of document.querySelectorAll(".lo-side a, .tabbar a")) {
    const f = LOCKED[a.dataset.route], locked = Boolean(f && ACCESS.enforced && !ACCESS.has(f));
    a.classList.toggle("plus-locked", locked);
    a.querySelector(".nav-lock")?.remove();
    if (locked) { a.insertAdjacentHTML("beforeend", `<span class="nav-lock" title="Gradify Pro">${icon("lock")}</span>`); a.setAttribute("aria-label", `${a.textContent.trim()} (Gradify Pro)`); }
  }
}
// the sidebar (a rail of icons, folding sections, Pinned and Recent), the phone's drawer and tab bar, breadcrumbs and
// ⌘K search: kit/app/app-nav.js
const appNav = mountAppNav({ sections: SECTIONS, settings: SETTINGS, screenOf, sectionOf, icon, haptic, appName: SITE || "Gradify", afterPaint: () => markLocks(), advanced: ADVANCED, store: async () => store });
// the phone shell (docs/PHONE-SHELL.md): four tabs and the Gradify card stack on a phone. Off until PHONE_SHELL_LIVE is true.
if (PHONE_SHELL_LIVE) import("./phone-shell.js").then(async (m) => { (await import("./phone-style.js")).phStyle(); m.mountPhoneDock({ haptic }); }).catch((e) => console.warn("Phone shell", e?.message));
/** Explore in 3D: every model and molecule on one screen (kit/react-src/explore3d.tsx). */
async function renderExplore3d(view = routeStage) {
  const $ = (sel, el = view) => el.querySelector(sel);
  view.innerHTML = `<section class="x3" aria-labelledby="x3-h"><h1 id="x3-h">Explore in 3D</h1><p class="sub">Turn it, zoom in, tap any part.</p><div id="x3-root"><p class="sub">Loading the models…</p></div></section>`;
  if (!document.querySelector("link[data-react-css]")) { const css = document.createElement("link"); css.rel = "stylesheet"; css.dataset.reactCss = ""; css.href = new URL("../vendor/react-ui.css", import.meta.url).href; document.head.append(css); }
  try {
    const [ui, mols] = await Promise.all([import("../vendor/react-ui.js"), import("../visuals/molecule.js").then((m) => m.molecules()).catch(() => [])]);
    const root = $("#x3-root");
    if (root) ui.mountExplore(root, mols.filter((m) => m.ok !== false));
  } catch { const root = $("#x3-root"); if (root) root.innerHTML = `<p class="sub">The 3D library didn't load. Check your connection and try again.</p>`; }
}

// the floating quick tools: a timer that keeps running between screens, a quick note, capture and search
mountQuickDock({ app: location.pathname, store: async () => store });
// "From your phone" on Today: the workspace tab opens at the same point on the page it was at on the other device
// and when the other device's tabs arrive after Today has drawn (the first sync after opening), Today shows them. Only
// that tile changes, in place and at once: nothing waits on data, so it can't land on a screen opened meanwhile
let todayAway = null, todayBlocks = null;
// what "Pick up where you left off" is made from; blocks: today's plan, which Today has already loaded
const contInputs = (blocks) => ({ course: myCourses()[0] || null, hist: activity(), mistakes: mistakes(), away: (todayAway = awayNow()), here: thisDevice(),
  session: (() => { try { return JSON.parse(localStorage.getItem("gradify.session")); } catch { return null; } })(), blocks });
const awayKey = (t) => (t ? `${t.href}|${t.at}` : "");
// only with an account: another device's tabs can only come from one, and a signed-out browser may still hold the
// last account's record, which isn't the next person's to see
const awayNow = () => (store?.mode === "cloud" ? pickUp() : null);
subscribeState((kinds) => {
  if (kinds && !kinds.includes("tab")) return;
  if (awayKey(awayNow()) === awayKey(todayAway)) return;
  const slot = view.querySelector(".today .ct-slot");
  if (!slot || !todayBlocks) return;   // Today isn't drawn (yet): its next drawing picks the tab up
  // the whole list again, from the same inputs as Today's own drawing, so one place is never offered twice and a
  // tile the other device's had stood in for comes back when it goes
  slot.innerHTML = continueHtml(continueItems(contInputs(todayBlocks)), { appPath: location.pathname });
});
document.addEventListener("click", (e) => {
  const a = e.target.closest?.("a.ct-tile[data-ws]"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  const tab = workspace().tabs.find((t) => t.id === a.dataset.ws); if (!tab) return;
  e.preventDefault(); switchTo(tab);
});
// pathways (kit/ui/workflow.js): the live one on one line at the bottom, here as on every course page
mountPathwayBar({ store: async () => store });
// the notification centre (kit/ui/inbox.js): a bell beside the sync status, with what's worth knowing and what to do
mountInbox(document.querySelector(".gx-sync") || document.querySelector(".lo-searchbtn"));
// every hint written as title="…" becomes a tooltip that shows on keyboard focus too, stays while hovered and Escape hides
mountTips();
watchSync();
inboxActions({ store: { listBlocks: (...a) => store.listBlocks(...a), saveBlock: (b) => store.saveBlock(b) }, rerender: () => rerender(), onDone: (b) => blockDone(b) });
mountQuickKeys({ app: location.pathname, store: async () => store });
// the pricing page lives on getgradify.com; sub-sites served elsewhere link to it there
const PRICING = /(^|\.)getgradify\.com$|^localhost/.test(location.hostname) ? "/pricing.html" : "https://getgradify.com/pricing.html";

// ---------- Router ----------
const NO_SPOTS = new Set(["examq", "papers", "subjects", "subject", "cards", "exams", "homework", "timetable", "sleep", "next-steps", "welcome", "start", "study", "swipe", "review", "print", "card", "id", "invite", "shared"]);   // screens that are a session or a card, not a page
const routes = { subjects: (a, more, view) => renderSubjects(view, a, more[0], store),
    subject: (a, more, view) => renderSubjects(view, a, more[0], store),
    examq: (a, more, view) => renderExamQ(view, a, more[0], store), mywork: (a, more, view) => renderMyWork(view), invite: renderInvite, library: renderLibraryRoute, review: renderReviewRoute, "import-plan": renderImportPlan, shared: renderShared, welcome: (a, more, view) => renderWelcome(a, welcomeDeps(view)), offer: renderOffer, today: renderToday, start: renderStart, new: renderNew, deck: renderDeck, study: renderStudy, topic: renderTopic, progress: renderProgress, plan: renderPlan, account: renderAccount, academic: renderAcademicRoute, my: renderMyRoute, cards: renderCardsRoute, exams: studentRoute("exams"), homework: studentRoute("homework"), timetable: studentRoute("timetable"), sleep: studentRoute("sleep"), "next-steps": studentRoute("next-steps"), wallet: renderWalletRoute,
  // Gradify Learn (learn.html, docs/LEARN.md) is its own page: students and parents use it without an account
  classroom: (a, more, view) => location.replace("/learn.html"),
  habits: () => renderSupport(renderHabits), wellbeing: () => renderSupport(renderWellbeing), recovery: () => renderSupport(renderFitness), fitness: (a) => renderSupport((v, c) => import("./fitness/shell.js").then((m) => m.renderFitnessApp(v, c, a))), admin: () => renderSupport(renderAdmin),
  // the optional social layer and the Learn swipe feed (kit/app/social-views.js)
  social: () => renderSupport(social(renderSocial)), id: () => renderSupport(social(renderId)), connect: (a) => renderSupport(social((v, c) => renderConnect(v, c, a))),
  people: () => renderSupport(social(renderPeople)), circles: (a) => renderSupport(social((v, c) => renderCircles(v, c, a))), "proof-of-day": () => renderSupport(social(renderProofOfDay)),
  swipe: (a) => renderSupport(social((v, c) => renderSwipe(v, c, a))),
  print: () => renderSupport(renderPrint),
  // the Work card: cards from a school, college or employer the learner joined (kit/app/work-views.js)
  work: (a) => renderSupport((v, c) => renderWork(v, c, a)),
  // the Studio, the small things and vision boards (kit/app/studio-views.js)
  // Gradify AI study tools (kit/app/ai-views.js): summariser, exam predictor, practice exam, podcast, notes assistant, gaps, voice quiz
  ai: (a) => renderSupport((v, c) => renderAiTools(v, c, a)),
  "3d": (a, more, view) => renderExplore3d(view),
  explain: () => renderSupport((v, c) => renderExplain(v, c)),
  // the phone shell's screens (kit/app/phone-views.js): Path, Studio and Me, beside Today
  stats: (a, more, view) => renderStats(view, a, store),
    "lesson-today": (a, more, view) => renderLessonToday(view, a),
  path: () => renderSupport(renderPath), make: () => renderSupport(renderMake), me: () => renderSupport(renderMe),
  // photo marking (kit/app/photomark-views.js): photograph a handwritten answer, marked against the mark scheme; behind PHOTO_MARK_LIVE
  mark: () => renderSupport((v, c) => renderMark(v, c)),
  // exam boards' own past paper pages, and sharing a study summary with a parent
  papers: (a, more, view) => renderMock(view, a, more[0], store), "share-progress": () => renderSupport(renderShareProgress),
  // live quiz game (kit/app/live-views.js, kit/live/): host from a flashcard set, players join with a code
  live: (a, more) => renderSupport((v, c) => renderLive(v, c, a, more)),
  // teacher classes (kit/app/class-views.js): a teacher sets flashcard sets as tasks; students join with a code and a nickname
  classes: (a) => renderSupport((v, c) => renderClasses(v, c, a)),
  class: (a, more) => renderSupport((v) => renderClassStudent(v, a, more)),
  studio: (a, more) => renderSupport((v, c) => renderStudio(v, c, a, more)), vision: (a) => renderSupport((v, c) => renderVision(v, c, a)),
  qualifications: () => renderSupport(renderQualifications), bring: () => renderSupport(renderBring), request: (a) => renderSupport((v, c) => renderRequest(v, c, a)), chapter: () => renderSupport(renderChapter), career: () => renderSupport(renderCareer),
  ...(LOCAL_EXCHANGE ? { exchange: () => renderSupport(renderExchange) } : {}) };
// ---------- Section tabs: each LifeOS section's own top bar ----------
// Every section's page is split into a few panes, shown one at a time from tabs in the top bar (white labels, a
// rainbow line under the one that's open), so each is a short scroll. A pane is an element marked data-pane="id", or
// one matching the tab's selectors; anything else (the page's heading) shows on every tab. The tab a learner was on
// is remembered for each section during the visit.
const SECTION_TABS = {
  today: [["overview", "Overview", ".cp-welcome, .notify-ask, .ap-brief, .ap-catch, .i-resched, .i-next"], ["week", "This week", ""], ["plan", "Study plan", ""], ["widgets", "Widgets", ".board"]],
  intel: [["overview", "Overview", ".intel-strip"], ["readiness", "Readiness", ""], ["free", "Free time", ""], ["evidence", "Concepts", ""], ["cards", "Card coach", ""], ["learning", "How you study", ""], ["control", "Controls", ""], ["log", "Activity", ""]],
  plan: [["day", "Day", ".ap-catch, .i-resched, .i-dayplan"], ["tell", "Tell Gradify", ".ap-tell"], ["week", "Calendar", "h2.lo-h, .add-block, .pc"], ["month", "Coming up", ".cal-top"], ["calendars", "Calendars", ".cal-sync"]],
  revise: [["queue", "Queue", ".seg-chips, .r-list, .revise-page > article.panel:not([data-pane])"], ["breakdown", "Break it down", ""], ["ease", "Ease off", ""]],
  knowledge: [["stages", "Stages", ".k-funnel, .k-grid, .knowledge-page > article.panel:not([data-pane])"], ["debt", "Knowledge debt", ""], ["courses", "Courses", ""]],
  progress: [["year", "Your year", ".today > article.panel, section > article.panel:first-of-type"], ["mastery", "Mastery", ".prog-grid"], ["journey", "Level and quests", ".lo-journey"]],
  account: [["account", "Account", "#plan-panel, article:has(#signin), article:has(#signout), article:has(.signin)"], ["learning", "Your learning", "form.setup-form"], ["prefs", "Preferences", ".notify, article:has(#haptics)"], ["data", "Your data", "article:has(#export), .oc-consent"]],
  ai: [["ask", "Ask Gradify", ".i-ask"], ["features", "Gradify AI", ".ai-allow, .ai-tools, .ai-route > p.sub:last-child"]],
};
const activeTab = new Map();
// Phones put a section's tabs on a second row of the top bar. tabify() can only run once the screen has drawn (the
// tabs depend on which panes it has), so a bar that grew then would push the page down after it was painted (layout
// shift). Instead the row is reserved as the opening starts, for screens expected to have tabs, and kept for that
// opening whatever tabify finds; a screen that turned out to have none isn't reserved the next time.
const tablessScreens = new Set();
function reserveTabRow(name) {
  document.querySelector(".app-bar")?.classList.toggle("tabs-due", !!SECTION_TABS[name] && !tablessScreens.has(name));
}
// on arrival too, in the same task that builds the shell (mountAppNav, above), so the breadcrumbs and the section's
// screens are first painted below the reserved row rather than moved down when route() runs
reserveTabRow((location.hash.replace(/^#\/?/, "").split("?")[0] || "today").split("/")[0]);
function tabify(name) {
  const bar = document.querySelector(".app-nav");
  const tabs = SECTION_TABS[name], root = view.querySelector(":scope > section") || view;
  const label = screenLabel(name);
  // no tabs on this screen: just its name, and no longer a tablist (a tablist with no tabs misleads screen readers)
  if (!tabs) { if (bar) { bar.removeAttribute("role"); bar.innerHTML = label ? `<span class="tab-title">${esc(label)}</span>` : ""; } return; }
  const ids = tabs.map(([id]) => id);
  const paneOf = (el) => {
    if (el.dataset.pane && ids.includes(el.dataset.pane)) return el.dataset.pane;
    for (const [id, , sel] of tabs) if (sel && sel.split(",").some((x) => { try { return el.matches(x.trim()); } catch { return false; } })) return id;
    return el.dataset.pane ? ids[ids.length - 1] : null;
  };
  const kids = [...root.children].map((el) => ({ el, pane: paneOf(el) }));
  const present = ids.filter((id) => kids.some((k) => k.pane === id));
  if (present.length < 2) { tablessScreens.add(name); if (bar) { bar.removeAttribute("role"); bar.innerHTML = `<span class="tab-title">${esc(label)}</span>`; } return; }
  tablessScreens.delete(name);
  let cur = activeTab.get(name);
  if (!present.includes(cur)) cur = present[0];
  const show = (id) => {
    cur = id; activeTab.set(name, id);
    // tabs within a screen slide the way the tab lies: right of the last one from the right, left of it from the left
    const before = present.indexOf(root.dataset.tab), after = present.indexOf(id);
    if (before >= 0 && before !== after) for (const k of kids) if (k.pane === id) { k.el.classList.remove("g-pane-on", "g-pane-back"); void k.el.offsetWidth; k.el.classList.add(after > before ? "g-pane-on" : "g-pane-back"); }
    for (const k of kids) if (k.pane) k.el.hidden = k.pane !== id;
    bar?.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    root.dataset.tab = id;
  };
  if (bar) {
    bar.innerHTML = tabs.filter(([id]) => present.includes(id)).map(([id, l]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="false">${esc(l)}</button>`).join("");
    bar.setAttribute("role", "tablist");
    bar.onclick = (e) => { const b = e.target.closest("[data-tab]"); if (!b) return; haptic("tap"); show(b.dataset.tab); scrollTo({ top: 0, behavior: "smooth" }); };
    import("./motion.js").then((m) => m.slide(bar)).catch(() => {});
  }
  show(cur);
}

// ---------- Gradify Intelligence: one model for every screen ----------
// In "auto" mode, missed Gradify blocks are moved first (once per visit to a screen), then the model is rebuilt.
async function model({ autoMove = true } = {}) {
  await loadViews();
  const L = await learnerAcross().catch(() => null);
  const courseNext = (L?.next || []).filter((x) => x.site);
  let m = await loadModel(store, profile, { courseNext, courses: L?.courses || [] });
  // Adaptive and Autopilot act on their own (moving missed sessions, keeping the week planned, recovering), then
  // the model is rebuilt so the screen shows the result; every change is in the log with an undo
  if (autoMove && ACCESS.has("intelligence") && modeOf(m.intel) !== "copilot") {
    const made = await runAutopilot(m, apctx()).catch((e) => { console.warn("Autopilot", e); return []; });
    if (made.length) { profile = await store.getProfile(); m = await loadModel(store, profile, { courseNext, courses: L?.courses || [] }); }
    m.made = made;
  } else if (autoMove && ACCESS.has("intelligence") && m.missed.moves.length) {
    // Co-pilot too: a missed session that fits without making any day longer is moved silently (strategy minutes §17);
    // only a move that would add time is asked (rescheduleHtml)
    await applyMoves(m, store).catch(() => {});
    m = await loadModel(store, profile, { courseNext, courses: L?.courses || [] });
  }
  m.L = L;
  m.storeMode = store.mode;
  if (!remindersStarted && m.intel.notify?.on) { remindersStarted = true; startReminders(() => model({ autoMove: false }), m.intel.notify); }
  // the notification centre's live items, and its quiet hours (the same as the phone's) mirrored onto this device
  try {
    const q = m.intel.notify ? { from: m.intel.notify.quietFrom ?? 21 * 60 + 30, to: m.intel.notify.quietTo ?? 8 * 60 } : { from: 21 * 60 + 30, to: 8 * 60 };
    const cur = inboxSettings(); if (!cur.quiet || cur.quiet.from !== q.from || cur.quiet.to !== q.to) saveInboxSettings({ ...cur, quiet: q });
    const goals = await store.listGoals().catch(() => []);
    feedInbox(m, { rebuild: () => model({ autoMove: false }), extraDates: [...(profile.exam_date ? [{ day: profile.exam_date, title: "Your exam", kind: "exam" }] : []), ...goals.filter((g) => g.status === "active" && g.target_date).map((g) => ({ day: g.target_date, title: g.title, kind: "goal" }))] });
  } catch (e) { console.warn("Notifications", e); }
  return m;
}
let remindersStarted = false;
async function saveIntel(patch) {
  const cur = intelOf(learnerOf(profile));
  await saveLearner(store, { intel: { ...cur, ...patch } });
  profile = await store.getProfile();
}
const rerender = () => route();
const apctx = () => ({ store, toast, rerender, saveIntel, intel: () => intelOf(learnerOf(profile)), saveProfile: async (p) => { profile = await store.saveProfile(p); } });
// a gentle flow in as each screen opens. Boxes keep one quiet border, so colour is left for what matters on the screen.
function decorate(root) {
  const boxes = root.querySelectorAll(".panel, .cp-card, .cp-mini, .wd:not(.wd-raw), .i-next, .i-dayplan, .i-resched, .k-card, .r-list > li > a, .ai-tool, .start-card:not(.primary)");
  boxes.forEach((el, i) => { el.style.setProperty("--i", Math.min(i, 14)); el.classList.add("flow"); });
}

// shared to Gradify from another app (manifest share_target): it goes into the Life inbox
{ const q = new URLSearchParams(location.search); const shared = [q.get("title"), q.get("text"), q.get("url")].filter(Boolean).join(" ").trim();
  // by characters, not UTF-16 units, so an emoji is never cut in half (that would make encodeURIComponent throw)
  if (shared) { try { history.replaceState(null, "", `${location.pathname}#/lifeinbox?add=${encodeURIComponent(Array.from(shared).slice(0, 500).join(""))}`); } catch { /* unreadable share: ignore it */ } } }
// what the welcome screens need from the app (kit/app/welcome-view.js)
// what the welcome screens need; the welcome route hands in its own view (see route), so a slow one never draws over another
const welcomeDeps = (stage = view) => ({ view: stage, store, icon, esc, toast, saveLearner, learnerOf, getProfile: () => profile, setProfile: (p) => { profile = p; },
  cloudReady: () => cloudConfigured(), signedIn: () => store?.mode === "cloud", proOnSale: () => PLUS_ON_SALE,
  onFree: () => ACCESS.enforced && ACCESS.plan === "free", priceLabel: () => `£${PLAN_PRICES.plus.month / 100}/month` });

// each opening of a screen has a number: one that finishes after another has started (its data was slow, and the
// learner moved on) doesn't put its error, tabs or arrival over the screen that's showing now
let routeSeq = 0;
let studySession = null;   // the study session answering the keyboard, so a newer opening can stop it
// …and its own view of the page. While it's the latest opening, its view is the page (#view); once another has
// started, the same object quietly becomes a detached element, so a screen whose data came late finishes drawing off
// the page instead of over the one now showing. Every screen writes through it: the screens here take it as their
// own `view`, the others are handed it. (The module's `view` stays the page itself, for what runs between screens.)
let routeStage = view;
function stageFor(seq) {
  const page = view, off = document.createElement("div");
  const at = () => (seq === routeSeq ? page : off);
  return new Proxy(page, {
    get(_, k) { const t = at(), v = Reflect.get(t, k, t); return typeof v === "function" ? v.bind(t) : v; },
    set(_, k, v) { return Reflect.set(at(), k, v); },
    has(_, k) { return k in at(); },
  });
}
// a new screen slides and fades in, its cards one after another (kit/app/app.css, "Arriving"). The class comes off
// again, so a screen redrawing itself later does not replay it.
const flag = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, v); return localStorage.getItem(k); } catch { return "done"; } };
// once on each device: in the app for everyone (so an update shows it too), on the web for someone new
function introDue() {
  if (flag("gradify.intro") || !(globalThis.Capacitor?.isNativePlatform?.() || needsSetup(profile))) return false;
  flag("gradify.intro", "1"); flag("gradify.tour", "due");
  return Boolean(globalThis.Capacitor?.isNativePlatform?.());
}
function guide() {
  if ((location.hash && location.hash !== "#/today") || flag("gradify.tour") !== "due") return;
  setTimeout(() => import("./tour.js").then((m) => { if (!location.hash || location.hash === "#/today") m.tour(document, () => flag("gradify.tour", "done")); }).catch(() => {}), 900);
}
let arriveTimer;
// which way the slide goes: back to a screen just left comes from the left, anywhere new from the right
const trail = [];
function direction() {
  const at = location.hash || "#/today";
  if (trail[trail.length - 1] === at) return "same";
  if (trail[trail.length - 2] === at) { trail.pop(); return "back"; }
  trail.push(at); if (trail.length > 30) trail.shift();
  return trail.length > 1 ? "on" : "same";
}
function arrive() {
  clearTimeout(arriveTimer);
  view.dataset.dir = direction();
  guide();
  import("./fx.js").then((fx) => { fx.watchTaps(document); fx.zoom(document); fx.liven(view); }).catch(() => {});
  view.classList.remove("g-enter"); void view.offsetWidth; view.classList.add("g-enter");
  arriveTimer = setTimeout(() => view.classList.remove("g-enter"), 1000);
}
async function route() {
  // every navigation gets a number: work started for an earlier screen (a slow Life render) checks it before writing
  globalThis.__gradifyRoute = (globalThis.__gradifyRoute || 0) + 1;
  const nav = globalThis.__gradifyRoute;
  // #/name/arg/…: each view gets its first argument, and any further parts of the route (#/goal/edit/<id>)
  // a query after the route (#/new?x=1) is not part of it
  const [name, arg, ...more] = (location.hash.replace(/^#\/?/, "").split("?")[0] || "today").split("/");
  // someone new can try Gradify first: add notes (or the sample), get a pack, study it.
  // Opening the app itself ("Open Gradify", "Start free": no screen named) lands someone new on Bring your notes.
  // Any screen they ask for opens directly: set-up (#/start, "What do you want to achieve?") is never put in front of
  // a destination. It's offered instead, as a card on Today and from Account (docs/product/UX-SPEC.md, onboarding).
  // Someone new gets the welcome (#/welcome: how they like to learn, then their study space). Once the
  // "welcome-first-screen" experiment is approved and running, half of consenting visitors go straight to Bring your
  // notes instead, so the welcome is measured against the old first screen (kit/core/experiments.js). A subject's own
  // app (/lawgradify/app.html) already knows the subject, so it keeps Bring your notes first.
  // Back from a sign-in link made on the welcome's account screen, they carry on where they were.
  if (!location.hash.replace(/^#\/?/, "")) { const back = welcomeResume(); if (back) { location.replace(back); return; } }
  // the first opening of the app starts with the welcome questions, then the guide on Today (kit/app/tour.js)
  if (!location.hash.replace(/^#\/?/, "") && introDue()) { location.replace("#/welcome/1"); return; }
  if (needsSetup(profile) && !location.hash.replace(/^#\/?/, "")) { location.replace(SITE || welcomeVariant() === "notes-first" ? "#/new" : "#/welcome/1"); return; }
  // app.html guessed before the first paint whether set-up or the welcome opens (html.onb hides the bars): any other
  // screen shows them
  if (name !== "welcome" && name !== "start") document.documentElement.classList.remove("onb");
  appNav.markCurrent();
  syncCardBar(name, icon);
  // a Pro prompt belongs to the screen that opened it: leaving the screen closes it
  document.querySelector("dialog.plus-prompt")?.close();
  const seq = ++routeSeq;
  studySession?.abort();   // a study session stops answering the keyboard as soon as another opening starts
  reserveTabRow(name);
  // a screen change never leaves the page locked: if no dialog is open, any scroll lock left behind is cleared
  if (!document.querySelector('[aria-modal="true"], .gx-ov')) { document.documentElement.classList.remove("gx-lock"); }
  if (!document.querySelector(".cx-tree.open")) document.documentElement.classList.remove("cx-lock");
  view.innerHTML = '<div class="loading" aria-busy="true"></div>';
  routeStage = stageFor(seq);
  // the section's tabs (hiding the panes not shown) as soon as the screen writes its page, not once it has finished:
  // many screens draw, then await more (Plan's calendar), and the browser paints in between, so panes hidden only at
  // the end would pull everything below them up after the first paint (layout shift). A MutationObserver's callback
  // runs before the next paint. tabify runs again at the end, for panes that arrived later.
  const early = new MutationObserver(() => {
    if (seq !== routeSeq) { early.disconnect(); return; }
    if (view.querySelector(":scope > .loading")) return;
    early.disconnect(); tabify(name); arrive();
  });
  early.observe(view, { childList: true });
  document.documentElement.classList.remove("xq-full");   // exam practice takes the whole screen (kit/app/examq-views.js)
  try {
    if (name !== "welcome" && name !== "start") await loadViews();
    await (routes[name] || renderToday)(arg, more, routeStage);
  } catch (e) {
    if (seq !== routeSeq) return; console.error(e);
    // the same error state as every tool: what went wrong, and Try again (this screen once more) or back to Today
    view.innerHTML = errorState({ what: `${screenLabel(name) || "This screen"} didn't load`, why: /fetch|network|load failed|import/i.test(String(e?.message)) ? "Gradify couldn't reach it just now: check your connection." : e?.message || "", back: name === "today" ? null : { label: "Back to Today", href: "#/today" } });
    wireEmpty(view, [{ run: () => route() }]);
  }
  early.disconnect();
  if (seq !== routeSeq) return;
  // the first screen has drawn: fetch the rest of the views quietly, so the next screen opens without a wait
  if (!viewsP) (globalThis.requestIdleCallback || setTimeout)(() => loadViews().catch(() => {}));
  decorate(view);
  tabify(name);
  // small drawings dotted about every screen (kit/ui/spot.js), then the quiet illustration for any empty stretch above a card bar
  // the screen's own box, or the whole view where a screen writes its heading and panels side by side
  const page = view.children.length === 1 ? view.firstElementChild : view;
  if (!NO_SPOTS.has(name)) try { decorateCard(page, name); } catch (e) { console.warn("spots", e); }
  if (document.documentElement.classList.contains("card-route")) fillCardGap(page, name + (new URLSearchParams(location.hash.split("?")[1] || "").get("s") ? "?s=" + new URLSearchParams(location.hash.split("?")[1]).get("s") : ""));
  appNav.arrived(name);
  sessionPill(name);
  // 3D glass icons from the learner's subject set (kit/core/glass-icons.js), matched to each card, pack and lesson
  glassIcons(view, profile.site || "Gradify").catch(() => {});
  // Google sign-in is offered only when the project has it switched on (see authProviders in kit/data/store.js)
  if (view.querySelector("#google, #save-google, #apple, #save-apple")) authProviders().then((p) => {
    if (!p.google) view.querySelectorAll("#google, #save-google").forEach((b) => { b.hidden = true; });
    if (!p.apple) view.querySelectorAll("#apple, #save-apple").forEach((b) => { b.hidden = true; });   // hidden until Supabase's Apple provider is on
  });
  view.focus({ preventScroll: true });
  // "q" (capture into Life) from another screen: focus the capture box once this route has finished, if it's still the one asked for
  if (nav === globalThis.__gradifyRoute && globalThis.__lifeFocusCapture && globalThis.__lifeFocusCapture === location.hash.split("?")[0]) { globalThis.__lifeFocusCapture = null; view.querySelector(".l-cap input")?.focus(); }
  scrollTo(0, 0);
}

// ---------- First-time setup ----------
const GOALS = [
  { id: "exam", t: "Pass an exam", d: "Revise for a test with a date", i: "flame" },
  { id: "course", t: "Keep up with my course", d: "Turn every lecture into flashcards", i: "cap" },
  { id: "qualification", t: "Get a qualification", d: "Professional or career exams", i: "award" },
  { id: "curious", t: "Learn something new", d: "No deadline, just progress", i: "bulb" },
];
const picks = {}; // choices made during setup, saved together at the end
// accessibility settings, shared by set-up and Account; applied on every Gradify site
const prefsFields = (pr) => `<fieldset class="setup-prefs"><legend>Display</legend>
  <label class="check"><input type="checkbox" name="motion" ${pr.motion === "reduce" ? "checked" : ""}> <span>Reduce motion (no animations)</span></label>
  <label class="check"><input type="checkbox" name="text" ${pr.text === "large" ? "checked" : ""}> <span>Larger text</span></label>
  <label class="theme-pick"><span>Appearance <em>on this device, on every Gradify site</em></span><select name="theme">${[["light", "Light"], ["dark", "Dark"], ["system", "Match my device"]].map(([v, l]) => `<option value="${v}" ${(globalThis.gradifyTheme?.get() || "light") === v ? "selected" : ""}>${l}</option>`).join("")}</select></label></fieldset>`;
// appearance is a choice for this device (kit/core/theme-boot.js), so it's applied here rather than saved to the account
const prefsFrom = (f) => { if (f.get("theme")) globalThis.gradifyTheme?.set(f.get("theme")); return { motion: f.get("motion") ? "reduce" : "auto", text: f.get("text") ? "large" : "normal" }; };
// the subjects most learners pick, shown first in set-up; the rest are one tap (or a search) away
// what learners call each site's subject: set-up asks about subjects, not site names
const SUBJECT = {
  UnderGradify: "Any university subject", PostGradify: "Postgraduate study and research", ProGradify: "Professional skills and CPD",
  EduGradify: "Teaching", YouthGradify: "School and GCSEs (13 to 18)", JuniorGradify: "Primary school (5 to 12)",
  LawGradify: "Law", BusinessGradify: "Business and management", FinanceGradify: "Finance and accounting", InvestorGradify: "Investing",
  MedGradify: "Medicine", DentalGradify: "Dentistry", VetGradify: "Veterinary science", NurseGradify: "Nursing and midwifery",
  PharmaGradify: "Pharmacy", HealthGradify: "Health and wellbeing", PsychGradify: "Psychology", InternshipGradify: "Internships and work experience",
  EngineerGradify: "Engineering", MathGradify: "Maths", SciGradify: "Biology, chemistry and physics", EcoGradify: "Ecology and environment",
  SocGradify: "Sociology", HistoryGradify: "History", LitGradify: "English and literature", LanguageGradify: "Languages",
  ArtGradify: "Art and design", MusicGradify: "Music", SportGradify: "Sport and exercise science", CreateGradify: "Design and creativity",
  "TechGradify": "Coding, data science and AI",
};
// the same subjects as they're said in a sentence ("a Maths exam", "Law it is"); left out where no short name reads well
const SPOKEN = { LawGradify: "Law", BusinessGradify: "Business", FinanceGradify: "Finance", MedGradify: "Medicine", DentalGradify: "Dentistry",
  VetGradify: "Veterinary science", NurseGradify: "Nursing", PharmaGradify: "Pharmacy", PsychGradify: "Psychology", EngineerGradify: "Engineering",
  MathGradify: "Maths", SciGradify: "Science", EcoGradify: "Ecology", SocGradify: "Sociology", HistoryGradify: "History", LitGradify: "English",
  LanguageGradify: "Languages", ArtGradify: "Art and design", MusicGradify: "Music", SportGradify: "Sport science", TechGradify: "Computing", EduGradify: "Teaching" };
const subjectOf = (n) => SUBJECT[canonicalSite(n)] || canonicalSite(String(n || ""));
// how long a study block usually is: the learner's daily time, as one of the usual lengths (a smart default)
const blockMinutes = () => { const d = Number(profile?.daily_minutes) || 25; return [15, 25, 45, 60, 90].reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a), 25); };
const POPULAR = ["UnderGradify", "MedGradify", "LawGradify", "NurseGradify", "PsychGradify", "BusinessGradify"];
const pickBtn = (s) => `<button type="button" class="site-pick ${profile.site === s.n ? "on" : ""}" data-site="${esc(s.n)}" data-s="${esc((subjectOf(s.n) + " " + s.n + " " + s.d).toLowerCase())}" style="--c:#${s.c};--tile:${tile(s.c)};--ink:${ink(s.c)}"><span class="icon">${icon(s.i)}</span><span><b>${esc(subjectOf(s.n))}</b><em>${esc(s.who || s.d.split(/[:.]/)[0])}<small>on ${esc(s.n.replace(" · ForgeLab", ""))}</small></em></span></button>`;

// ---------- Save your work: the sign-up ask, shown once a learner has something worth keeping ----------
function savePanel(title, line) {
  return `<article class="panel glass save-panel" id="save-panel"><div><h3>${title}</h3><p class="sub">${line}</p></div>
    <form id="save-signin" class="signin"><label class="sr-only" for="save-email">Email</label><input id="save-email" type="email" required placeholder="you@example.com" autocomplete="email"><button class="btn btn-primary lg btn-sm" type="submit"><span>Email me a link</span></button></form>
    <button type="button" class="btn btn-light lg btn-sm" id="save-google" data-web-only><span>Continue with Google</span></button>
    <button type="button" class="btn btn-light lg btn-sm" id="save-apple" data-ios-only><span>Continue with Apple</span></button>
    ${passwordFormHtml("save", { esc })}
    <p class="sub save-fine">Free. No card. Everything on this device moves into your account.</p></article>`;
}
function wireSavePanel(root) {
  const $ = (sel) => root.querySelector(sel);   // the caller's own view
  $("#save-signin")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    btn.disabled = true;
    try { await store.signInWithEmail($("#save-email").value.trim()); $("#save-panel").innerHTML = `<div><h3>Check your email</h3><p class="sub">We've sent a sign-in link to ${esc($("#save-email").value.trim())}. Open it on this device and your pack is saved to your account.</p></div>`; }
    catch (err) { btn.disabled = false; toast(esc(err.message)); }
  });
  const sp = $("#save-panel");
  if (sp) wirePasswordForm(sp, { store, toast: (m) => toast(esc(m)), onConfirm: (email) => { sp.innerHTML = `<div><h3>Check your email</h3><p class="sub">We've sent a message to ${esc(email)}. Open it on this device to confirm your account, then sign in and your pack is saved.</p></div>`; } });
  $("#save-google")?.addEventListener("click", () => store.signInWithGoogle().catch((err) => toast(esc(err.message))));
  $("#save-apple")?.addEventListener("click", () => store.signInWithApple().catch((err) => toast(esc(err.message))));
}
// the same save prompt on any other screen that has made something worth keeping (the Tools results: a video's notes,
// a converted mind map), counted the same way. Only for someone signed out, where accounts are switched on. → shown?
function mountSavePrompt(slot, where, title, line) {
  if (!slot || store?.mode === "cloud" || !cloudConfigured()) return false;
  document.querySelectorAll("#save-panel").forEach((x) => x.remove());   // one at a time: its ids are fixed
  slot.innerHTML = savePanel(esc(title), esc(line));
  wireSavePanel(slot);   // the slot it was drawn in (step 15: a panel wires only its own elements)
  watchSavePrompt(slot.querySelector("#save-panel"), where);   // counted once it's on screen (kit/core/save-prompt.js)
  return true;
}
// once signed in: an easy way to bring a study group along (tagged, so invites show up in first_touch)
function sharePanel() {
  return `<article class="panel glass share-panel"><div><h3>Revising with friends?</h3><p class="sub">Send them Gradify. They can turn their own notes into checked flashcards in about a minute, free.</p></div>
    <button type="button" class="btn btn-light lg btn-sm" id="share-gradify"><span>Share Gradify</span></button>${store?.mode === "cloud" ? `<a class="sub" href="#/invite">Your invite link and friends who joined</a>` : ""}</article>`;
}
function wireSharePanel(root) {   // the caller's own view
  root.querySelector("#share-gradify")?.addEventListener("click", async () => {
    const url = store?.mode === "cloud" ? await myCode(store).then(linkFor).catch(() => "https://getgradify.com/?utm_source=invite&utm_medium=share") : "https://getgradify.com/?utm_source=invite&utm_medium=share";
    globalThis.gradifyConsent?.event("referral_link_share", { where: "panel" });
    const text = "I'm using Gradify to turn my notes into flashcards. It's free:";
    try { if (navigator.share) { await navigator.share({ title: "Gradify", text, url }); return; } } catch { return; /* cancelled */ }
    try { await navigator.clipboard.writeText(`${text} ${url}`); toast("Link copied. Paste it in your group chat."); } catch { toast(url); }
  });
}

// a study pack sent as a link (kit/data/share-pack.js): the friend studies it free, then saves it to their own Gradify
function packShareHtml(n) {
  return `<article class="panel glass share-panel"><div><h3>Revising with friends?</h3><p class="sub">Send them this pack. They can study ${n > 60 ? "the first 60" : `all ${n}`} cards free, no account needed, and save them to their own Gradify.</p></div>
    <button type="button" class="btn btn-light lg btn-sm" id="share-pack"><span>Share this pack</span></button></article>`;
}
function wirePackShare(view, title, cards) {   // the caller's own view
  view.querySelector("#share-pack")?.addEventListener("click", async () => {
    const url = await shareLink(title, cards, location.origin.includes("localhost") ? location.origin : "https://getgradify.com");
    globalThis.gradifyConsent?.event("pack_share", { cards: Math.min(cards.length, 60) });
    const text = `${title}: flashcards to revise with. Free on Gradify:`;
    try { if (navigator.share) { await navigator.share({ title, text, url }); return; } } catch { return; /* cancelled */ }
    try { await navigator.clipboard.writeText(url); toast("Link copied. Paste it in your group chat."); } catch { toast("Couldn't copy the link on this browser."); }
  });
}
// #/shared: a pack saved from pack.html becomes the learner's own study pack, then opens
async function renderShared() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  let raw = null;
  try { raw = sessionStorage.getItem(PENDING_PACK) || localStorage.getItem(PENDING_PACK); sessionStorage.removeItem(PENDING_PACK); localStorage.removeItem(PENDING_PACK); } catch { /* storage blocked */ }
  let pack = null; try { pack = cardsFrom({ v: 1, t: JSON.parse(raw).title, c: JSON.parse(raw).cards.map((c) => [c.front, c.back, c.topic]) }); } catch { pack = null; }
  if (!pack) { view.innerHTML = `<div class="panel glass"><h3>No shared pack to save</h3><p class="sub">Open the link you were sent again, then press “Save to my Gradify”.</p><a class="btn btn-primary lg" href="#/new"><span>Make a pack from my notes</span></a></div>`; return; }
  const doc = await store.addDocument({ title: pack.title, site: profile.site, file_name: null, pages: null, text: "" });
  await store.addCards(pack.cards.map((c) => ({ document_id: doc.id, topic: c.topic, front: c.front, back: c.back, kind: "definition", grounded: "bonus" })));
  globalThis.gradifyConsent?.event("pack_saved", { cards: pack.cards.length });
  toast(`Saved ${pack.cards.length} cards to your Gradify.`);
  if (view === routeStage) location.replace(`#/deck/${doc.id}`);   // only while it's still the screen showing: the pack is saved either way
}

// #/invite: the learner's own invite link and how many friends joined and subscribed (counts only). Rewards are off
// until the owner switches them on (kit/data/referrals.js REWARDS_ON), so nothing here promises one.
async function renderInvite() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  if (store?.mode !== "cloud") { view.innerHTML = `<div class="panel glass"><h3>Invite friends</h3><p class="sub">Sign in to get your own invite link.</p><a class="btn btn-primary lg" href="#/account"><span>Sign in</span></a></div>`; return; }
  const [code, st] = await Promise.all([myCode(store), myStats(store).catch(() => ({ joined: 0, paying: 0, rewarded: 0 }))]);
  // the progress-gated reward: the server re-checks both sides' checked packs (only once the owner has switched it on)
  const progress = REWARDS_ON ? progressLine(await myProgress(store).catch(() => null)) : null;
  const url = linkFor(code);
  view.innerHTML = `<section class="invite"><h1>Invite friends to Gradify</h1>
    <p class="sub">Revising is easier together. Send your link: your friends get the same free Gradify, and you can see how many joined.</p>
    <div class="panel glass invite-link"><input readonly value="${esc(url)}" aria-label="Your invite link"><div class="row-actions"><button type="button" class="btn btn-primary lg" id="inv-share"><span>Share my link</span></button><button type="button" class="btn btn-light lg" id="inv-copy"><span>Copy</span></button></div></div>
    <div class="deck-stats"><div><b>${st.joined}</b><span>friends joined</span></div><div><b>${st.paying}</b><span>on Gradify Pro</span></div>${REWARDS_ON ? `<div><b>${st.rewarded}</b><span>rewards earned</span></div>` : ""}</div>
    ${progress ? `<p class="sub" data-ref-progress>${esc(progress)}</p>` : ""}
    <p class="sub">${REWARDS_ON ? "" : "We only count friends who join through your link. You'll see their number, never who they are."}</p></section>`;
  const text = "I revise with Gradify: free notes-to-flashcards, revision plans and calculators. Join me:";
  $("#inv-copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(url); toast("Copied. Paste it in your group chat."); globalThis.gradifyConsent?.event("referral_link_copy"); } catch { toast(esc(url)); } });
  $("#inv-share").addEventListener("click", async () => {
    globalThis.gradifyConsent?.event("referral_link_share", { where: "invite" });
    try { if (navigator.share) { await navigator.share({ title: "Gradify", text, url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(`${text} ${url}`); toast("Copied. Paste it in your group chat."); } catch { toast(esc(url)); }
  });
}

// #/library (your submissions) and #/review (moderators): kit/app/library-views.js
function renderLibraryRoute(arg, more, view = routeStage) { return renderMyLibrary({ view, store, esc, toast, signedIn: store?.mode === "cloud" }); }
function renderReviewRoute(arg, more, view = routeStage) { return renderReview({ view, store, esc, toast, signedIn: store?.mode === "cloud" }); }
// #/import-plan: a timetable made with the free revision timetable generator (tools/revision-timetable-generator/)
// becomes study blocks in the learner's plan. Checked on the way in; anything already in the plan isn't added twice.
async function renderImportPlan() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  let raw = null; try { raw = JSON.parse(localStorage.getItem("gradify.import.plan") || "null"); localStorage.removeItem("gradify.import.plan"); } catch { raw = null; }
  const blocks = (Array.isArray(raw?.blocks) ? raw.blocks : []).filter((b) => /^\d{4}-\d{2}-\d{2}$/.test(b?.day || "") && b.day >= today()
    && Number.isInteger(b.start_min) && Number.isInteger(b.end_min) && b.start_min >= 0 && b.end_min > b.start_min && b.end_min <= 1440 && typeof b.title === "string").slice(0, 400);
  if (!blocks.length) { view.innerHTML = `<div class="panel glass"><h3>No timetable to add</h3><p class="sub">Make one with the free revision timetable generator, then press “add this timetable to your Smart Plan”.</p><a class="btn btn-primary lg" href="/tools/revision-timetable-generator/"><span>Make a revision timetable</span></a></div>`; return; }
  view.innerHTML = '<div class="loading" aria-busy="true"></div>';
  const have = await store.listBlocks(blocks[0].day, blocks.at(-1).day).catch(() => []);
  const key = (b) => `${b.day}|${b.start_min}|${String(b.title).trim().toLowerCase()}`, seen = new Set(have.map(key));
  let added = 0;
  for (const b of blocks) {
    if (seen.has(key(b))) continue;
    try { await store.saveBlock({ day: b.day, start_min: b.start_min, end_min: b.end_min, title: b.title.slice(0, 120), cal: "study" }); added++; seen.add(key(b)); }
    catch (e) { console.warn("Block not added", e?.message); break; }
  }
  globalThis.gradifyConsent?.event("timetable_imported", { blocks: added });
  toast(added ? `Added ${added} study blocks to your Smart Plan.` : "Your timetable is already in your Smart Plan.");
  if (view === routeStage) location.replace("#/plan");   // only while it's still the screen showing: the blocks are added either way
}

// ---------- The retired launch offer ----------
// The £5 first-month offer was removed (docs/strategy/ROADMAP.md P06: no blanket discounts, no countdowns). Old links
// to #/offer land on Today. What Pro adds, and what Free keeps, is on pricing.html.
function renderOffer() { location.replace("#/today"); }

// Onboarding (Lesson System Brief v2, pillar 3; the owner's reference is one question per screen): full screen, a
// back arrow and a segmented progress bar, one question with large choice cards, and one Continue that lights up once
// something is chosen. Four screens: what you study (skipped on a subject site, which already says), at what level,
// any exam or deadline, and time per week. The goal is inferred from the answers; it saves the same profile fields
// as before (goal, site, level, exam_date, daily_minutes, and the learner record), so nothing downstream changes.
async function renderStart(stepArg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  // onboarding without a questionnaire: only what Gradify can't already tell (kit/data/context.js). The subject comes
  // from the site, or the course the learner opened last; the level from the site when it says (Junior, Youth, Post,
  // Pro) or what's known; study time starts at a sensible 25 minutes. Each question can be skipped, and every answer
  // is changeable later in Settings.
  const p = profile, ctx = await learningContext(p, {}, { subjectName: subjectOf });
  picks.site ||= SITE || p.site || ctx.course?.site || "";
  const siteSays = /^(JuniorGradify|YouthGradify|PostGradify|ProGradify)$/.test(picks.site || "");
  // a fresh profile carries a default level, so a level counts as known only once the learner has answered (a goal is set)
  const levelKnown = siteSays || Boolean(p.goal && p.level);
  const order = [...(SITE || ctx.course?.site ? [] : ["subject"]), ...(levelKnown ? [] : ["level"]), "deadline"];
  if (!order.length) order.push("deadline");
  const step = Math.min(Math.max(Number(stepArg) || 1, 1), order.length), kind = order[step - 1];
  // a site that says the level (Junior, Youth, Post, Pro) decides it, even over an older saved answer, since it isn't asked
  picks.level ||= siteSays ? levelFor(picks.site, {}) : levelFor(picks.site, p);
  if (picks.deadline === undefined) picks.deadline = p.exam_date || (p.goal && !p.exam_date ? "" : undefined);
  picks.week ||= (WEEK.find((w) => w[3] >= Number(p.daily_minutes || 0)) || WEEK[1])[0];
  document.documentElement.classList.add("onb");
  addEventListener("hashchange", () => { if (!/^#\/start/.test(location.hash)) document.documentElement.classList.remove("onb"); }, { once: true });
  // the questions are asked as a conversation: each one picks up what's already known ("Chemistry it is. …")
  const spoken = SPOKEN[canonicalSite(picks.site || "")] || "", course = ctx.course?.name && (!SITE || ctx.course.site === SITE) ? ctx.course.name : spoken;
  const lead = step > 1 && order[step - 2] === "subject" ? (spoken ? `${spoken} it is. ` : "Good choice. ") : step > 1 && order[step - 2] === "level" ? "Got it. " : "";
  const an = (w) => (/^[aeiou]/i.test(w) ? "an" : "a");
  const card = (val, t, d, ic, on) => `<button type="button" class="onb-card" data-v="${esc(val)}" aria-pressed="${on ? "true" : "false"}">${ic ? `<span class="onb-ic">${icon(ic)}</span>` : ""}<b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ""}</button>`;
  const Q = {
    subject: ["What would you like to learn first?", "Pick one to start with. You can add more whenever you like.",
      `<div class="onb-cards">${POPULAR.map((n) => SITES.find((x) => x.n === n)).filter(Boolean).map((x) => card(x.n, subjectOf(x.n), x.who, x.i, picks.site === x.n)).join("")}</div>
       <label class="onb-search"><span class="sr-only">Search every subject</span><input id="onb-q-search" type="search" placeholder="Something else? Search, e.g. history, maths, nursing" autocomplete="off"></label>
       <div class="onb-cards onb-more" hidden>${SITES.filter((x) => x.n !== "Klerio" && !POPULAR.includes(x.n)).map((x) => card(x.n, subjectOf(x.n), x.who, x.i, picks.site === x.n).replace('class="onb-card"', `class="onb-card" data-s="${esc((subjectOf(x.n) + " " + x.n + " " + x.d).toLowerCase())}"`)).join("")}</div>`, () => picks.site],
    level: [`${lead}What level are you studying ${course && !lead ? esc(course) : ""} at?`.replace("  ", " "), "So explanations and questions land at the right depth.", `<div class="onb-cards">${ONB_LEVELS.map(([v, t, d, ic]) => card(v, t, d, ic, picks.level === v)).join("")}</div>`, () => picks.level],
    deadline: [`${lead}Is there ${course ? `${an(course)} ${esc(course)} exam` : "an exam or deadline"} coming up?`, "If there is, Gradify works backwards from the date. If not, you'll go at your own pace.",
      `<div class="onb-cards">${card("yes", "Yes, there's a date", "An exam, an assessment or a deadline", "calendar", picks.deadline !== undefined && picks.deadline !== "")}${card("no", "Not right now", "I'll learn at my own pace", "route", picks.deadline === "")}</div>
       <div class="onb-date" ${picks.deadline !== undefined && picks.deadline !== "" ? "" : "hidden"}><label><span>When is it?</span><input type="date" id="onb-date" min="${today()}" value="${esc(picks.deadline || "")}"></label><p class="onb-echo" aria-live="polite">${esc(untilText(picks.deadline, { short: true }))}</p></div>`, () => picks.deadline === "" || Boolean(picks.deadline)],
    time: ["How much time do you have each week?", "Your plan uses what you really have. You can change it any time.", `<div class="onb-cards">${WEEK.map(([v, t, d]) => card(v, t, d, "clock", picks.week === v)).join("")}</div>`, () => Boolean(picks.week)],
  }[kind];
  // on the first screen, say what was worked out instead of asking it
  const levelName = !order.includes("level") ? ONB_LEVELS.find(([v]) => v === picks.level)?.[1] || "" : "";
  const fromCourse = !order.includes("subject") && !SITE && ctx.course?.name;
  const knew = fromCourse ? `Starting with ${esc(ctx.course.name)}, the course you opened last${levelName ? `, at ${esc(levelName.toLowerCase())} level` : ""}.`
    : [!order.includes("subject") && picks.site ? subjectOf(picks.site) : "", levelName].filter(Boolean).length ? `Already set from where you are: ${esc([!order.includes("subject") && picks.site ? subjectOf(picks.site) : "", levelName].filter(Boolean).join(", "))}.` : "";
  const known = step === 1 && knew ? `<p class="onb-known">${icon("check")}<span>${knew} Change it any time in Settings.</span></p>` : "";
  view.innerHTML = `<section class="onb-screen" aria-labelledby="onb-q">
    <div class="onb-top"><a class="onb-back" href="${step > 1 ? `#/start/${step - 1}` : "#/today"}" aria-label="${step > 1 ? "Back" : "Leave set-up"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <ol class="onb-prog" aria-label="Question ${step} of ${order.length}">${order.map((_, k) => `<li class="${k < step - 1 ? "done" : k === step - 1 ? "here" : ""}"></li>`).join("")}</ol></div>
    <div class="onb-head"><span class="onb-mascot" aria-hidden="true">${icon("sparkles")}</span><div class="onb-say"><h1 id="onb-q" tabindex="-1">${Q[0]}</h1><p>${Q[1]}</p>${known}</div></div>
    ${Q[2]}
    <div class="onb-foot"><button type="button" class="btn btn-primary lg onb-go" ${Q[3]() ? "" : "disabled"}>${step === order.length ? "Start learning" : "Continue"}</button>
      <button type="button" class="onb-skip" id="next-skip">Skip this question</button>
      <button type="button" class="onb-skip" id="skip">Skip set-up</button></div>
  </section>`;
  const go = view.querySelector(".onb-go"), ready = () => { go.disabled = !Q[3](); };
  view.querySelector("#onb-q").focus({ preventScroll: true });
  view.querySelectorAll(".onb-card").forEach((b) => b.addEventListener("click", () => {
    b.closest(".onb-screen").querySelectorAll(".onb-card").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const v = b.dataset.v;
    if (kind === "subject") picks.site = v;
    else if (kind === "level") picks.level = v;
    else if (kind === "time") picks.week = v;
    else { const d = view.querySelector(".onb-date"); d.hidden = v !== "yes"; picks.deadline = v === "yes" ? (view.querySelector("#onb-date").value || null) : ""; if (v === "yes") view.querySelector("#onb-date").focus(); }
    ready();
  }));
  const dateIn = view.querySelector("#onb-date");
  if (dateIn) {
    wireDateShortcuts(dateIn, { kind: "deadline" });
    dateIn.addEventListener("input", (e) => { picks.deadline = e.target.value || null; view.querySelector(".onb-echo").textContent = untilText(e.target.value, { short: true }); ready(); });
  }
  view.querySelector("#onb-q-search")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase(), more = view.querySelector(".onb-more"); more.hidden = !q;
    more.querySelectorAll(".onb-card").forEach((b) => { b.hidden = q && !b.dataset.s.includes(q); });
  });
  $("#skip").addEventListener("click", async () => { await saveLearner(store, { skipped_at: new Date().toISOString() }); profile = await store.getProfile(); document.documentElement.classList.remove("onb"); location.hash = "#/today"; });
  // skipping one question keeps going with a sensible default (no deadline: own pace; level: from the site)
  $("#next-skip").addEventListener("click", () => { if (kind === "deadline") picks.deadline = ""; go.disabled = false; go.click(); });
  go.addEventListener("click", async () => {
    if (go.disabled) return;
    if (step < order.length) { location.hash = `#/start/${step + 1}`; return; }
    go.disabled = true;
    const site = picks.site || SITE || "UnderGradify", patch = onboardingPatch({ site, level: picks.level, deadline: picks.deadline || null, week: picks.week });
    if (!p.daily_minutes) patch.daily_minutes = 25;   // not asked: a sensible start, changeable in Settings
    profile = await store.saveProfile(patch);
    const l = learnerOf(profile);
    await saveLearner(store, { subjects: [...new Set([...l.subjects, site])], prior: { [site]: l.prior[site] || "new" }, prefs: l.prefs, onboarded_at: l.onboarded_at || new Date().toISOString(), skipped_at: null });
    profile = await store.getProfile();
    document.documentElement.classList.remove("onb");
    academicFromStart = ["undergraduate", "postgraduate"].includes(patch.level) && !/^(JuniorGradify|YouthGradify)$/.test(site);
    location.hash = academicFromStart ? "#/academic/1" : "#/new";
  });
}

// ---------- Add notes ----------
async function renderNew(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  // its own elements only: an opening of New that a newer one has replaced wires the form it drew (off the page), never the newer one's
  const $ = (sel, el = view) => el.querySelector(sel);
  const s = siteOf(profile.site);
  // Gradify AI reads the notes only when it's switched on for this learner, not just because they're signed in
  const user = store.mode === "cloud" && (await store.user());
  const ai = user && (await myAllowance(store).catch(() => [])).some((u) => u.feature === "pack" && u.enabled);
  view.innerHTML = `<section class="new">
    ${needsSetup(profile) ? "" : `<span class="kicker">${esc(s.n)}</span>`}
    <h1>Bring your notes</h1>
    <p class="sub"><b>Built with AI, checked against the evidence.</b> Add PDFs, slides, photos of your notes or a YouTube link, as many as you like, or paste them. Gradify turns them into flashcards, each matched to the line it came from, in about a minute.</p>
    ${needsSetup(profile) ? `<p class="try-sample"><button type="button" class="btn btn-ghost lg" data-sample-top><span>${icon("sparkles")} No notes to hand? Try it with sample notes</span></button></p>` : ""}
    <div class="engine-note ${ai ? "ai" : ""}">${ai ? `${icon("sparkles")}<span><b>Gradify AI</b> (Claude) will read your notes. Every flashcard is checked against them. <a href="/privacy.html#ai">How Gradify uses AI</a></span>` : `${icon("lock")}<span><b>Working on this device.</b> The quick extractor runs in your browser. It works best on notes written in full sentences or as “term: definition” lines. ${user ? "Gradify AI, for messy notes and scans, isn't switched on yet." : cloudConfigured() ? '<a href="#/account">Sign in</a> to keep your packs on every device.' : ""}</span>`}</div>
    <form id="upload" class="upload panel glass">
      ${needsSetup(profile) ? "" : `<p class="sub new-ctx">${icon("book")}<span>For <b>${esc(subjectOf(profile.site || s.n))}</b>${profile.level ? ` · ${esc((ONB_LEVELS.find(([v]) => v === profile.level) || [, ""])[1])}` : ""}: the questions are pitched to it. <a href="#/account">Change</a></span></p>`}
      <label class="dropzone" id="drop"><input type="file" id="file" accept=".pdf,.pptx,.txt,.md,.jpg,.jpeg,.png,.webp,.mp3,.m4a,.wav,.mp4,.mov,.webm,audio/*,video/*,image/jpeg,image/png,image/webp,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain" multiple><span class="dz-ico">${icon("upload")}</span><span><b><span class="dz-mouse">Drop files here or choose them</span><span class="dz-touch">Choose files or take a photo</span></b><em>PDFs, PowerPoints, text files and photos of notes · several at once</em></span></label>
      <ul class="src-list" id="srcs" hidden aria-label="Sources added"></ul><p class="sub" id="srcs-sum" aria-live="polite"></p>
      <div id="rec" class="rec-host"></div><div id="rec-job" class="rec-host" hidden></div>
      <div class="yt-add"><label class="sr-only" for="yt-url">YouTube or Google Docs link</label><input id="yt-url" type="url" inputmode="url" placeholder="…or add a YouTube or Google Docs link" autocomplete="off"><button type="button" class="btn btn-ghost" id="yt-go"><span>Add link</span></button></div>
      <label class="sr-only" for="text">Or paste your notes</label>
      <textarea id="text" name="text" rows="8" placeholder="…or paste your notes here"></textarea>
      <label class="title-field"><span>Title</span><input id="title" name="title" placeholder="e.g. Cardiac cycle, lecture 4" maxlength="120"></label>
      <div class="row-actions"><button class="btn btn-primary lg" type="submit" id="go"><span>Make my study pack</span></button><button type="button" class="btn btn-ghost lg" id="sample"><span>Try sample notes</span></button></div>
      <p class="sub" id="status" aria-live="polite"></p>
    </form></section>`;
  // several sources at once: files, photos of notes, YouTube videos (kit/notes/sources.js); the typed notes are one more
  const SRC = await import("../notes/sources.js");
  const sources = []; let pages = null, serial = 0;
  const status = $("#status");
  const paintSources = () => {
    const box = $("#srcs"); box.hidden = !sources.length;
    box.innerHTML = sources.map((x) => `<li class="src-item">${x.thumb ? `<img src="${esc(x.thumb)}" alt="" width="36" height="36">` : `<span class="src-ic">${icon(x.kind === "video" || x.kind === "audio" ? "play" : x.kind === "image" ? "upload" : "book")}</span>`}<span class="src-name"><b>${esc(x.name)}</b><em>${esc(x.note || "")}</em></span><button type="button" class="src-x" data-rm="${x.id}" aria-label="Remove ${esc(x.name)}">${icon("x")}</button></li>`).join("");
    const sum = SRC.summary(sources); $("#srcs-sum").textContent = sum ? `${sum} added` : "";
    if (sources.length === 1 && !$("#title").value) $("#title").value = sources[0].name.replace(/\.[a-z]+$/i, "").replace(/[_-]+/g, " ");
  };
  async function addFile(file) {
    const AUD = await import("../notes/audio.js");
    if (AUD.isRecording(file)) return addRecording(file, AUD);
    const kind = SRC.kindOf(file);
    if (kind === "other") return `${file.name}: Gradify reads PDFs, PowerPoints, text files and JPEG, PNG or WebP photos. (iPhone photos: set Camera to “Most Compatible”, or screenshot the page.)`;
    if (file.size > SRC.LIMITS.fileMB * 1e6) return `${file.name} is over ${SRC.LIMITS.fileMB} MB. Split it and add the parts one at a time.`;
    const src = { id: ++serial, kind, name: file.name, key: `${file.name}:${file.size}` };
    if (kind === "image") { const im = await SRC.fitImage(file); src.image = { type: im.type, data: im.data }; src.thumb = im.url; src.note = "Photo: Gradify AI will read it"; }
    else {
      const text = (await readFile(file)).trim(); src.text = text; src.pages = (text.match(/\f/g) || []).length || null;
      src.note = `${text.split(/\s+/).filter(Boolean).length.toLocaleString("en-GB")} words`;
      if (kind === "pdf" && text.length < 200) {
        const buf = new Uint8Array(await file.arrayBuffer()); let bin = ""; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
        src.pdf = btoa(bin); src.scanned = true; src.note = "Scanned pages: Gradify AI will read them";
      } else if (!text) return `${file.name} has no text to read. Paste your notes in instead.`;
    }
    const why = SRC.whyNot(sources, src); if (why) return why;
    sources.push(src); return "";
  }
  // a lecture or video file: decoded here, cut into pieces and turned into text by the transcribe function (needs a sign-in)
  async function addRecording(file, AUD) {
    if (store.mode !== "cloud" || !(await store.session?.().catch(() => null))) return `Sign in to turn ${file.name} into text, or paste a transcript instead.`;
    if (file.size > 400e6) return `${file.name} is too big. Cut it shorter and add the parts one at a time.`;
    status.textContent = `Reading the sound in ${file.name}…`;
    const { samples, seconds } = await AUD.decode(file);
    if (seconds > AUD.MAX_MINUTES * 60) return `${file.name} is ${Math.round(seconds / 60)} minutes long. Recordings can be up to ${AUD.MAX_MINUTES} minutes each, and you can turn ${AUD.MAX_MINUTES} minutes into text a day. Cut it shorter, or add the parts one at a time.`;
    const { callFunction } = await import("../data/functions.js"), { transcriptPreview } = await import("./record-panel.js");
    const job = $("#rec-job"), ctl = new AbortController(); job.hidden = false;
    job.innerHTML = `<div class="rec-card"><p class="rec-row"><b id="rj-t">Turning ${esc(file.name)} into text…</b></p><div class="rec-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="rj-b" style="width:0%"></i></div><p class="rec-row"><button type="button" class="btn btn-ghost" id="rj-x">Cancel</button> <span class="sub">${Math.round(seconds / 60) || 1} min of sound. Cancelling keeps what you've used today.</span></p></div>`;
    job.querySelector("#rj-x").onclick = () => ctl.abort();
    let text;
    try {
      text = await AUD.transcribe(samples, async (blob, secs) => (await callFunction(store, "transcribe", { audio: await AUD.b64(blob), seconds: secs, language: "en" }, { fallback: "Couldn't turn the recording into text.", timeout: 120000 }))?.text || "",
        (i, n) => { const pct = Math.round((i / n) * 100), bar = job.querySelector("#rj-b"); if (bar) { bar.style.width = `${pct}%`; bar.parentElement.setAttribute("aria-valuenow", String(pct)); } const t = job.querySelector("#rj-t"); if (t && n > 1) t.textContent = `Turning ${file.name} into text… part ${Math.min(i + 1, n)} of ${n}`; }, ctl.signal);
    } catch (err) { job.hidden = true; job.innerHTML = ""; if (err?.cancelled) return `Cancelled. ${file.name} was not added.`; throw err; }
    job.hidden = true; job.innerHTML = "";
    if (!text) return `Nothing could be heard in ${file.name}.`;
    // the text is shown for checking first; it is added only when the learner says so
    transcriptPreview($("#rec-job"), { title: `Check the text from ${file.name}`, note: `${Math.round(seconds / 60) || 1} min · from speech, so fix any names or terms before you add it.`, text,
      onAdd: (t) => { if (!t) return; const src = { id: ++serial, kind: "audio", name: file.name, key: `${file.name}:${file.size}`, text: t, note: `Recording · ${Math.round(seconds / 60) || 1} min · ${t.split(/\s+/).length.toLocaleString("en-GB")} words, from speech` }; const why = SRC.whyNot(sources, src); if (why) { status.textContent = why; return; } sources.push(src); paintSources(); status.textContent = `${SRC.summary(sources)} ready.`; },
      onDiscard: () => { status.textContent = "Recording not added."; } });
    return "";
  }
  async function take(list) {
    const files = [...(list?.length === undefined ? [list] : list)].filter(Boolean); if (!files.length) return;
    const problems = [];
    for (const file of files) {
      status.textContent = `Reading ${file.name}…`;
      try { const why = await addFile(file); if (why) problems.push(why); }
      catch (err) { problems.push(/pptx|\.ppt\b/i.test(file.name) && err?.message ? err.message : `Couldn't read ${file.name}. Try a PDF, a .pptx, a .txt file or a photo.`); }
    }
    paintSources();
    status.textContent = [sources.length ? `${SRC.summary(sources)} ready.` : "", ...problems].filter(Boolean).join(" ");
  }
  $("#srcs").addEventListener("click", (e) => { const x = e.target.closest("[data-rm]"); if (!x) return; const i = sources.findIndex((v) => String(v.id) === x.dataset.rm); if (i >= 0) sources.splice(i, 1); paintSources(); status.textContent = ""; });
  // a YouTube link: its captions come through the youtube-notes function (as in Tools → YouTube to notes)
  $("#yt-go").addEventListener("click", async () => {
    const url = $("#yt-url").value.trim(); if (!url) return;
    if (SRC.isGoogleLink(url)) {   // a Google Doc, Slides deck or Sheet shared as "anyone with the link" (supabase/functions/drive-import)
      status.textContent = "Reading the Google file…";
      try {
        const { callFunction } = await import("../data/functions.js"), d = await callFunction(store, "drive-import", { url }, { fallback: "Couldn't read that Google file." });
        const src = { id: ++serial, kind: "text", name: d.title, key: `g:${url}`, text: d.text, note: `Google ${d.kind === "spreadsheets" ? "Sheet" : d.kind === "presentation" ? "Slides" : "Doc"} · ${d.text.split(/\s+/).length.toLocaleString("en-GB")} words${d.truncated ? " (the first part)" : ""}` };
        const why = SRC.whyNot(sources, src); if (why) { status.textContent = why; return; }
        sources.push(src); $("#yt-url").value = ""; paintSources(); status.textContent = `${SRC.summary(sources)} ready.`;
      } catch (err) { status.textContent = err.message || "Couldn't read that Google file."; }
      return;
    }
    status.textContent = "Reading the video…";
    try {
      const { fetchCaptions } = await import("../tools/youtube.js"), d = await fetchCaptions(url), text = SRC.transcriptText(d);
      if (!text) throw new Error("That video has no captions to read. Open its transcript on YouTube, paste it into the notes box, and add it that way.");
      const src = { id: ++serial, kind: "video", name: d.title || "YouTube video", key: `yt:${d.id || url}`, text, note: `${d.auto ? "Automatic captions, so a few words may be wrong" : "Video captions"} · ${text.split(/\s+/).length.toLocaleString("en-GB")} words` };
      const why = SRC.whyNot(sources, src); if (why) { status.textContent = why; return; }
      sources.push(src); $("#yt-url").value = ""; paintSources(); status.textContent = `${SRC.summary(sources)} ready.`;
    } catch (err) { status.textContent = err.message || "Couldn't read that video."; }
  });
  import("./record-panel.js").then(({ recordPanel }) => recordPanel($("#rec"), { onStatus: (m) => { status.textContent = m; }, onAdd: (t, secs) => { const src = { id: ++serial, kind: "audio", name: `Lecture ${new Date().toLocaleDateString("en-GB")}`, key: `rec:${Date.now()}`, text: t, note: `Recording · ${Math.max(1, Math.round(secs / 60))} min · ${t.split(/\s+/).length.toLocaleString("en-GB")} words, from speech` }; const why = SRC.whyNot(sources, src); if (why) { status.textContent = why; return; } sources.push(src); paintSources(); status.textContent = `${SRC.summary(sources)} ready.`; } }));
  $("#yt-url").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#yt-go").click(); } });
  $("#file").addEventListener("change", (e) => { take(e.target.files); e.target.value = ""; });
  // pasted text that is really a list of flashcards: offer the importer, which checks duplicates and keeps the order
  { let hint = null; $("#text").addEventListener("input", async (e) => {
      const { looksLikeCards } = SRC, yes = looksLikeCards(e.target.value);
      if (!yes) { hint?.remove(); hint = null; return; }
      if (hint) return;
      hint = document.createElement("p"); hint.className = "sub cards-hint"; hint.innerHTML = `This looks like a list of flashcards. <button type="button" class="btn btn-ghost">Import it as flashcards instead</button>`;
      e.target.after(hint);
      hint.querySelector("button").addEventListener("click", async () => { const { putHandoff } = await import("../data/handoff.js"); await putHandoff({ text: $("#text").value, title: $("#title").value, from: "cards" }); location.hash = "#/import"; });
    }); }
  const drop = $("#drop");
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); take(e.dataTransfer.files); });
  $("#sample").addEventListener("click", async () => { $("#text").value = (await studioModule()).SAMPLE; $("#title").value = "Cardiac cycle"; status.textContent = "Sample notes added. Press “Make my study pack”."; });
  if (arg === "sample") $("#sample").click();
  // the sample, from the top of the page: fill it in and make the pack straight away
  view.querySelector("[data-sample-top]")?.addEventListener("click", () => { $("#sample").click(); $("#upload").requestSubmit(); });
  // a quick note sent here to become flashcards (kit/notes/jot.js)
  { const d = takePackDraft(); if (d) { $("#text").value = d.text; $("#title").value = d.title; status.textContent = "Your note is ready. Press “Make my study pack”."; } }
  // a file or notes chosen on a landing page (/pdf-to-flashcards/ …, kit/data/handoff.js): ready here, no second upload
  takeHandoff().then(async (h) => {
    if (!h) return;
    if (h.file) await take(h.file);
    else if (h.text) { $("#text").value = h.text; status.textContent = "Your notes are ready. Press “Make my study pack”."; }
    if (h.title && !$("#title").value) $("#title").value = h.title;
    if (h.file && sources.length) status.textContent += " Press “Make my study pack”.";
    $("#go")?.scrollIntoView({ block: "center" });
  }).catch(() => {});
  // working sent from a free calculator (/tools/…): #/new?title=…&text=… (assets/tools-plan.js, "turn this working into flashcards")
  { const q = new URLSearchParams(location.hash.split("?")[1] || ""), t = q.get("text"); if (t) { $("#text").value = t.slice(0, 4000); $("#title").value = (q.get("title") || "").slice(0, 120); status.textContent = "Your calculation is ready. Press “Make my study pack” to turn it into flashcards."; } }
  // text sent from the browser extension or bookmarklet (kit/data/clip.js): in the notes box, with its title, ready to make into a pack
  if (/[?&]clip=1\b/.test(location.hash)) { const { takeClip } = await import("../data/clip.js"); let clip = takeClip(); for (let i = 0; !clip && i < 15; i++) { await new Promise((r) => setTimeout(r, 100)); clip = takeClip(); }   /* the extension hands it over a moment after the page opens */ if (clip) { $("#text").value = clip.text; $("#title").value = clip.title; status.textContent = clip.truncated ? "Your clip was long, so only the first part is here. Press “Make my study pack” when you're ready." : "Your clip is ready. Press “Make my study pack” to turn it into flashcards."; } }
  // pasted notes are kept as a draft (an accidental reload doesn't lose them), and the same notes made into a set before
  // are noticed before making another (kit/ui/forms.js, kit/data/importer.js fingerprint)
  const notesDraft = autosave($("#upload"), "notes:new");
  let again = false;
  $("#upload").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = SRC.combine(sources, $("#text").value);
    const title = $("#title").value.trim() || "My notes";
    const { images, pdfBase64 } = SRC.attachments(sources);
    if (!text && !pdfBase64 && !images.length) { status.textContent = "Add a file, a photo or a video, or paste some notes first."; $("#text").focus(); return; }
    const fp = text.length > 40 ? fingerprint(text) : null, made = fp ? readJsonSafe("gradify.made", {})[fp] : null;
    if (made && !again) {
      const still = (await store.listDocuments().catch(() => [])).some((d) => d.id === made.id);
      if (still) {
        status.innerHTML = `You made <a href="#/deck/${esc(made.id)}">${esc(made.title)}</a> from these same notes on ${esc(fmtDate(made.at.slice(0, 10), { day: "numeric", month: "long" }))}. <button type="button" class="gx-link" id="make-again">Make another set anyway</button>`;
        $("#make-again").addEventListener("click", () => { again = true; $("#upload").requestSubmit(); });
        return;
      }
    }
    const btn = $("#go");
    btn.disabled = true;
    btn.querySelector("span").textContent = ai ? "Gradify AI is reading your notes…" : "Making your pack…";
    status.textContent = ai ? "This usually takes 30 to 90 seconds." : "";
    try {
      // what the learner's own results say this pack should contain more of (Gradify AI only; fixed values, never free text)
      const focus = ai ? await store.listCards().then(async (cards) => focusFromProfiles(topicProfiles(cards, await store.listReviews(400)))).catch(() => []) : [];
      const out = await generate({ text, pdfBase64, images, title, site: profile.site, level: profile.level, store, focus });
      if (!out.cards.length) throw new Error("No flashcards could be made from these notes. Try notes written in full sentences, or as “term: definition” lines.");
      const doc = await store.addDocument({ title: out.pack.title || title, site: profile.site, file_name: sources.length === 1 ? sources[0].name : sources.length ? `${sources.length} sources` : null, pages: sources.length === 1 ? sources[0].pages ?? null : null, text });
      if (out.engine === "claude" && store.linkPack) await store.linkPack(out.packId, doc.id);
      else await store.addPack({ document_id: doc.id, engine: out.engine, model: out.model, pack: out.pack, stats: out.stats });
      await store.addCards(out.cards.map((c) => ({ document_id: doc.id, topic: c.topic, front: c.front, back: c.back, kind: c.kind, source_quote: c.sourceQuote, source_page: c.sourcePage, grounded: c.grounded })));
      await store.logActivity({ site: profile.site, kind: "pack", xp: 15, detail: { title: doc.title, cards: out.cards.length } });
      // dates in the notes become plan items
      for (const d of out.pack.dates || []) if (d.date && d.date >= today()) await store.saveBlock({ day: d.date, start_min: 9 * 60, end_min: 9 * 60 + 30, title: d.what, cal: d.kind === "exam" ? "exam" : "deadline" });
      // Google Analytics, with consent (kit/core/consent.js): the activation step, a pack made from the learner's own notes
      try { globalThis.gradifyConsent?.event("notes_pack_completed", { cards: out.cards.length, engine: out.engine, checked: Math.round((out.cards.filter((c) => c.grounded === "yes").length / out.cards.length) * 100) }); } catch { /* analytics off */ }
      complete("Study pack ready", { sub: `${out.cards.length} cards from ${doc.title}` });
      if (out.notice) toast(esc(out.notice));
      record(store, { event: "pack_made", site: profile.site, concept: doc.id, source: out.engine, detail: { cards: out.cards.length, title: doc.title.slice(0, 120) } });
      store.logEvidence?.({ event: "pack_completed", site: profile.site, card: "learn", grade: "self", ref: `doc:${doc.id}`, metrics: { items: out.cards.length }, detail: { title: doc.title.slice(0, 120) } });
      setTimeout(() => offerInstall({ reason: "Revise this pack anywhere: get the Gradify app for iPhone, iPad and Mac." }), 2600);
      logEvent({ act: "created", href: `${location.pathname}#/deck/${doc.id}`, title: doc.title, kind: "pack", where: `Study pack · ${out.cards.length} flashcards` });
      notesDraft.clear();
      if (fp) { const log = readJsonSafe("gradify.made", {}); log[fp] = { id: doc.id, title: doc.title || title, at: new Date().toISOString() }; try { localStorage.setItem("gradify.made", JSON.stringify(Object.fromEntries(Object.entries(log).slice(-200)))); } catch { /* fine */ } }
      location.hash = `#/deck/${doc.id}`;
    } catch (err) {
      status.textContent = err.message;
      btn.disabled = false;
      btn.querySelector("span").textContent = "Make my study pack";
    }
  });
}

// ---------- A deck: check, edit and fix the cards ----------
const GROUNDED = {
  yes: ["ok", "Checked against your notes"],
  partly: ["warn", "Partly matches your notes. Worth a look"],
  no: ["bad", "Couldn't find this in your notes. Check it"],
  bonus: ["info", "Extra from Gradify AI, not in your notes"],
};
// The moment of value: a study pack has just been made. Learners on Free see what Gradify Pro would do with this pack
// (kit/app/pro-preview.js): its Smart Plan dates, readiness and a timed test, with the reverse trial if they haven't
// had it. "Not now" rests it for 7 days. Only when Pro is on sale and plans are enforced for this learner.
const UPSELL_KEY = "gradify.upsell.deck", SEASON_KEY = "gradify.upsell.season";
function deckUpgradeHtml(n, title = "this pack", packs = 1) {
  const offer = packOffer({ onSale: PLUS_ON_SALE, enforced: ACCESS.enforced, plan: ACCESS.plan, cloud: store.mode === "cloud", cards: n, trialUsed: ACCESS.trialUsed, restedAt: Number(readJsonSafe(UPSELL_KEY, 0)) || 0 });
  if (!offer) return "";
  return packPreviewHtml({ n, title, offer, first: packs <= 1, plan: packPlan(n, { examDate: profile.exam_date, minutes: profile.daily_minutes || 25 }), exam: packExam(n) }, { icon, esc, price: `£${PLAN_PRICES.plus.month / 100}/month` });
}
const proDeps = (where, restKey) => ({ store, toast, esc, startCheckout, forgetAccess, where, restKey, onStarted: async () => { ACCESS = await access(store, { fresh: true }); route(); } });
// Today, while the reverse trial runs: how long is left, said once, calmly (no countdown to a sale)
function trialBannerHtml() {
  const t = ACCESS.plan === "plus" ? trialLine(ACCESS.trialEnds) : null;
  return t ? `<p class="sub pp-trial" role="status">${icon("sparkles")}${esc(t.line)}${t.days <= 2 ? ` <a href="/pricing.html" data-cta="trial-keep">Keep Pro</a>` : ""}</p>` : "";
}
// Today, with an exam 1 day to 6 weeks away: what Pro's timed mocks and readiness forecast are for (kit/app/pro-preview.js)
function examSeasonCardHtml() {
  const e = examSeason({ onSale: PLUS_ON_SALE, enforced: ACCESS.enforced, plan: ACCESS.plan, cloud: store.mode === "cloud", examDate: profile.exam_date, trialUsed: ACCESS.trialUsed, restedAt: Number(readJsonSafe(SEASON_KEY, 0)) || 0 });
  return e ? examSeasonHtml(e, { icon, esc }) : "";
}
function wireDeckUpgrade(view) { wireProPreview(view, proDeps("deck", UPSELL_KEY)); }   // the deck's own view
async function renderDeck(id) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const docs = await store.listDocuments();
  const doc = docs.find((d) => d.id === id);
  if (!id || !doc || hiddenPacks.has(id)) return renderNotes(view);
  const [cards, pack] = await Promise.all([store.listCards({ documentId: id }), store.getPack(id)]);
  // another screen opened while this one's cards loaded: it neither draws nor registers its page actions there
  if (view !== routeStage) return;
  // after a save or an edit, draw this set again, but only while it's still the screen showing
  const redraw = () => (view === routeStage ? renderDeck(id) : undefined);
  const st = pack?.stats || {};
  const flagged = cards.filter((c) => c.grounded === "no" || c.grounded === "partly");
  const due = cards.filter((c) => isDue(c) && !c.suspended);
  const topics = [...new Set(cards.map((c) => c.topic || "Cards"))];
  const deeper = { why: cards.filter((c) => c.kind === "why").length, apply: cards.filter((c) => c.kind === "apply").length };
  view.innerHTML = `<section class="deck">
    <a class="back" href="#/library">← Your library</a>
    <div class="deck-head">
      <div><span class="kicker">${[doc.site || profile.site, fmtDate(doc.created_at)].filter(Boolean).map(esc).join(" · ")}</span><h1>${esc(doc.title)}</h1>
        <span class="engine-badge ${pack?.engine === "claude" ? "ai" : ""}">${pack?.engine === "claude" ? `${icon("sparkles")}Made by Gradify AI` : `${icon("lock")}Made on this device`}</span></div>
      <a class="btn btn-primary lg" href="#/study/${id}"><span>${due.length ? `Revise ${due.length} ${due.length === 1 ? "card" : "cards"}` : "Practise anyway"}</span></a>
    </div>
    <div class="deck-stats">
      <div><b>${cards.length}</b><span>cards</span></div>
      <div><b>${cards.length ? Math.round((cards.filter((c) => c.grounded === "yes").length / cards.length) * 100) : 0}%</b><span>checked against notes</span></div>
      <div class="${flagged.length ? "warn" : ""}"><b>${flagged.length}</b><span>to check</span></div>
      <div><b>${cards.filter(isLearned).length}</b><span>learned</span></div>
    </div>
    ${deckUpgradeHtml(cards.length, doc.title, docs.length)}
    ${needsSetup(profile) ? setupNudgeHtml("Tell it your goal and exam date, and it schedules these cards and your next ones around it. About a minute.") : ""}
    ${store.mode !== "cloud" && cloudConfigured() ? savePanel(`Save these ${cards.length} cards to your free account`, "Keep this pack on every device, and let Gradify plan your revision around your exam.") : ""}
    ${cards.length ? packShareHtml(cards.length) : sharePanel()}
    ${publishPanelHtml({ signedIn: store.mode === "cloud", title: doc.title, n: cards.length, esc })}
    ${(pack?.pack?.unclear || []).length ? `<div class="unclear panel glass"><b>${icon("bell")}Unclear in your notes</b><ul>${pack.pack.unclear.map((u) => `<li>${esc(u)}</li>`).join("")}</ul></div>` : ""}
    ${flagged.length ? `<p class="sub">Cards marked <span class="g-pill warn">to check</span> couldn't be fully matched to your notes. Edit them, regenerate them or delete them before you revise.</p>` : ""}
    <div class="deeper panel glass">
      <div><b>${icon("brain")}Explain and apply</b>
        <p class="sub">${deeper.why || deeper.apply ? `${deeper.why} ${deeper.why === 1 ? "question asks" : "questions ask"} you to explain why, and ${deeper.apply} to apply what you know. They're what Gradify uses to measure explanation and application.` : "Recall cards show you remember. These questions show you understand: explaining why something happens, and using it on a problem you haven't seen."}</p></div>
      <button type="button" class="btn ${deeper.why || deeper.apply ? "btn-ghost" : "btn-light"} lg btn-sm" id="add-deeper"><span>${deeper.why || deeper.apply ? "Write more" : "Add explain and apply questions"}</span></button>
    </div>
    <div class="deck-tools"><button type="button" class="btn btn-ghost lg btn-sm" id="add-card"><span>+ Add a card</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm danger" id="del-deck"><span>Delete these notes</span></button></div>
    ${topics.map((t) => `<h3 class="topic-h">${esc(tidyTopic(t))}</h3><div class="card-list">${cards.filter((c) => (c.topic || "Cards") === t).map(cardRow).join("")}</div>`).join("")}
  </section>`;
  wireSavePanel(view);
  watchSavePrompt($("#save-panel"), "deck");   // counted once it's on screen (kit/core/save-prompt.js)
  wireSharePanel(view);
  wirePackShare(view, doc.title, cards);
  if (view.querySelector("#lib-panel")) loadCatalogue().then((catalogue) => wirePublishPanel({ view, store, cards, catalogue, toast, esc }));
  wireDeckUpgrade(view);
  // what this set goes with: the lessons on the same topic in every course, and whatever the learner linked it to
  retitle(makeRid("pack", id), doc.title);
  {
    const host = document.createElement("section"); host.className = "panel glass deck-conn";
    view.querySelector(".deck-tools")?.after(host);
    mountConnections(host, resource(makeRid("pack", id), { title: doc.title, sub: `Flashcard set · ${cards.length} cards`, href: `${location.pathname}#/deck/${id}`, terms: topics.filter((t) => t !== "Cards"), headings: cards.slice(0, 40).map((c) => c.front) }), { app: location.pathname });
  }
  // each card is a resource of its own: pin it, link it to a lesson, save it to a collection, note on it, schedule it
  for (const el of view.querySelectorAll(".c-row[data-id]")) {
    const c = cards.find((x) => x.id === el.dataset.id); if (!c) continue;
    mountResourceActions(el.querySelector(".c-actions"), () => resource(makeRid("card", c.id), { title: c.front.length > 90 ? `${c.front.slice(0, 89)}…` : c.front, sub: `Flashcard · ${doc.title}`, href: `${location.pathname}#/deck/${id}?card=${c.id}` }), { store: async () => store, app: location.pathname, where: "afterbegin", label: "This card: more actions" });
  }
  // what this set can do, in the page's ••• menu and on the keyboard ("." then R, D, E, X; F2; ⌘⌫)
  setPageOps({
    ...(/^kb:/.test(doc.file_name || "") ? {} : { rename: () => renameInPlace(view.querySelector(".deck-head h1"), doc.title, async (t) => { await store.renameDocument(id, t); doc.title = t; retitle(makeRid("pack", id), t); }, { label: "Name of this flashcard set" }) }),
    duplicate: () => duplicatePacks([doc]),
    // the cards as they are now (one may have been deleted on this page since it was drawn)
    export: async () => { const now = await store.listCards({ documentId: id }).catch(() => cards); download(fileName(doc.title, "csv"), cardsCsv(now), "text/csv"); toast(`Downloaded ${now.length} cards as a spreadsheet (CSV).`); },
    delete: () => deletePacks([doc], { leave: true }),
  });
  // several cards at once (bulk editing): give them a topic, move them to another set, mark them checked, or delete them
  if (cards.length > 1) {
    // the Select toggle sits with the set's other tools, so it's found where cards are added, not as a row of its own
    const head = view.querySelector("#add-card");
    const pick = (ids) => cards.filter((c) => ids.includes(c.id));
    const again = () => redraw();
    mountMultiSelect(view.querySelector(".deck"), { item: ".c-row", key: (el) => el.dataset.id, name: (el) => el.querySelector(".c-front")?.textContent || "", toggleHost: head, toggleWhere: "afterend", actions: [
      { id: "topic", label: "Set topic…", icon: "flag", run: (ids) => bulkTopic(pick(ids), topics.filter((t) => t !== "Cards"), again) },
      { id: "move", label: "Move to a set…", icon: "inbox", run: (ids) => bulkMove(pick(ids), id, again) },
      { id: "ok", label: "Mark checked", icon: "check", run: async (ids) => { const xs = pick(ids), was = xs.map((c) => [c.id, c.grounded, c.edited]); await Promise.all(xs.map((c) => store.updateCard(c.id, { grounded: "yes", edited: true }))); undoable(`Marked ${xs.length} cards as checked.`, async () => { await Promise.all(was.map(([cid, g, ed]) => store.updateCard(cid, { grounded: g, edited: ed }))); again(); }, { label: "checked" }); again(); } },
      { id: "delete", label: "Delete", icon: "trash", run: (ids) => { const xs = pick(ids); deferredDelete({ html: `Deleted ${xs.length} cards.`, label: `${xs.length} cards`,
        hide: () => xs.forEach((c) => { const el = view.querySelector(`.c-row[data-id="${CSS.escape(c.id)}"]`); if (el) el.hidden = true; }),
        restore: () => again(),
        commit: async () => { for (const c of xs) { await store.deleteCard(c.id); forget(makeRid("card", c.id), { href: `${location.pathname}#/deck/${id}?card=${c.id}` }); } } }); } },
    ] });
  }
  const list = view.querySelector(".deck");
  list.addEventListener("click", async (e) => {
    const row = e.target.closest(".c-row");
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (e.target.closest("#add-card")) {
      const [c] = await store.addCards([{ document_id: id, topic: "My cards", front: "New question", back: "Answer", kind: "definition", grounded: "bonus", edited: true }]);
      await redraw();
      const el = view.querySelector(`[data-id="${c.id}"]`);
      el?.querySelector('[data-act="edit"]').click();
      return;
    }
    if (e.target.closest("#add-deeper")) {
      const btn = e.target.closest("button");
      btn.disabled = true; btn.querySelector("span").textContent = store.mode === "cloud" ? "Gradify AI is writing questions…" : "Writing questions…";
      try {
        const full = await store.getDocument(id);
        const have = new Set(cards.map((c) => c.front.trim().toLowerCase()));
        const fresh = (await generateQuestions({ text: full.text || "", title: doc.title, site: doc.site || profile.site, level: profile.level, topics, store }))
          .filter((c) => !have.has(c.front.trim().toLowerCase()));
        if (!fresh.length) {
          toast(store.mode === "cloud" ? "No new questions this time. Try again, or add your own." : "These notes don't give Gradify enough to write new explain or apply questions on this device. Sign in to use Gradify AI, or add your own.");
          redraw(); return;
        }
        await store.addCards(fresh.map((c) => ({ document_id: id, topic: c.topic, front: c.front, back: c.back, kind: c.kind, source_quote: c.sourceQuote, source_page: c.sourcePage, grounded: c.grounded })));
        toast(`Added ${fresh.length} ${fresh.length === 1 ? "question" : "questions"}.`);
        redraw();
      } catch (err) { toast(esc(err.message)); redraw(); }
      return;
    }
    if (e.target.closest("#del-deck")) { deletePacks([doc], { leave: true }); return; }
    if (!row || !act) return;
    const card = cards.find((c) => c.id === row.dataset.id);
    if (act === "edit") {
      row.classList.add("editing");
      row.querySelector(".c-body").innerHTML = `<label><span>Type</span><select class="e-kind">${[["definition", "Recall"], ["cloze", "Fill the gap"], ["why", "Explain why"], ["apply", "Apply it"]].map(([k, l]) => `<option value="${k}" ${(card.kind === k || (k === "definition" && !["cloze", "why", "apply"].includes(card.kind))) ? "selected" : ""}>${l}</option>`).join("")}</select></label><label><span>Question</span><textarea class="e-front" rows="2">${esc(card.front)}</textarea></label><label><span>Answer</span><textarea class="e-back" rows="3">${esc(card.back)}</textarea></label>
        <div class="row-actions"><button type="button" class="btn btn-light lg btn-sm" data-act="save"><span>Save</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-act="cancel"><span>Cancel</span></button></div>`;
      row.querySelector(".e-front").focus();
    } else if (act === "cancel") redraw();
    else if (act === "save") {
      const front = row.querySelector(".e-front").value.trim(), back = row.querySelector(".e-back").value.trim();
      if (!front || !back) { toast("A card needs a question and an answer."); return; }
      const kind = row.querySelector(".e-kind").value;
      // "Recall" covers definition and reverse cards, so a reverse card keeps its kind
      await store.updateCard(card.id, { front, back, edited: true, kind: kind === "definition" && card.kind === "reverse" ? "reverse" : kind, grounded: card.grounded === "no" || card.grounded === "partly" ? "bonus" : card.grounded });
      toast("Saved.");
      logEvent({ act: "edited", href: `${location.pathname}#/deck/${id}`, title: view.querySelector("h1")?.textContent?.trim() || "A study pack", kind: "pack", where: "Study pack · flashcards", n: 1, unit: "cards" });
      redraw();
    } else if (act === "regen") {
      e.target.closest("button").disabled = true;
      try {
        const next = await regenerateCard({ card, notes: doc.text || "", store });
        await store.updateCard(card.id, { ...next, edited: true });
        redraw();
      } catch (err) { toast(esc(err.message)); e.target.closest("button").disabled = false; }
    } else if (act === "del") {
      await store.deleteCard(card.id);
      forget(makeRid("card", card.id), { href: `${location.pathname}#/deck/${id}?card=${card.id}` });
      row.remove();
      toast("Card deleted.");
    } else if (act === "ok") {
      await store.updateCard(card.id, { grounded: "yes", edited: true });
      redraw();
    }
  });
}
// what the card reviewer (kit/notes/pack.js) found, in words a learner can act on
const ISSUES = {
  leak: "The question gives the answer away. Edit it",
  vague: "Starts with “it” or “this”. Say what it is",
  "long-front": "A long question. Try splitting it",
  "long-back": "A long answer. Try splitting it",
  "yes-no": "A yes-or-no question. Ask for the fact instead",
  negative: "Asks what isn't true, which is easy to misread",
};
function cardRow(c) {
  let [cls, label] = GROUNDED[c.grounded] || GROUNDED.bonus;
  const issue = c.edited ? null : reviewCard(c).find((i) => ISSUES[i]);
  if (issue && c.grounded !== "no") [cls, label] = ["warn", ISSUES[issue]];
  return `<article class="c-row panel glass" data-id="${c.id}">
    <div class="c-body">${c.kind === "why" || c.kind === "apply" ? `<span class="kind-tag ${c.kind}">${c.kind === "why" ? "Explain" : "Apply"}</span>` : ""}<p class="c-front">${esc(c.front)}</p><p class="c-back">${esc(c.back)}</p>
      ${c.edited ? `<p class="c-src"><span class="g-pill info">Edited by you</span>${c.source_quote ? ` Source: “${esc(c.source_quote)}”` : ""}</p>`
        : c.source_quote ? `<p class="c-src"><span class="g-pill ${cls}">${label}</span> “${esc(c.source_quote)}”${c.source_page ? ` · page ${c.source_page}` : ""}</p>` : `<p class="c-src"><span class="g-pill ${cls}">${label}</span></p>`}
    </div>
    <div class="c-actions">
      <button type="button" class="icon-btn" data-act="edit" aria-label="Edit card" title="Edit">${icon("pencil")}</button>
      <button type="button" class="icon-btn" data-act="regen" aria-label="Regenerate card" title="Write a new version">${icon("sparkles")}</button>
      ${c.grounded === "no" || c.grounded === "partly" ? `<button type="button" class="icon-btn" data-act="ok" aria-label="Mark as correct" title="It's correct">${icon("check")}</button>` : ""}
      <button type="button" class="icon-btn" data-act="del" aria-label="Delete card" title="Delete">${icon("x")}</button>
    </div>
    <span class="c-meta">${c.reps ? `Next review ${new Date(c.due_at) <= new Date() ? "now" : fmtDate(c.due_at)}` : "New"}</span>
  </article>`;
}

// ---------- several cards at once ----------
function bulkTopic(xs, topics, after) {
  const m = openModal({ title: `Topic for ${xs.length} cards`, body: `<form class="cx-edit"><label><span>Topic</span><input name="topic" list="bt-list" maxlength="80" required placeholder="e.g. Cell structure" value="${esc(xs.every((c) => c.topic === xs[0].topic) ? xs[0].topic || "" : "")}"><datalist id="bt-list">${topics.map((t) => `<option value="${esc(t)}">`).join("")}</datalist></label>${topics.length ? `<p class="gx-org-sug">${topics.slice(0, 8).map((t) => `<button type="button" class="gx-chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</p>` : ""}</form>`,
    actions: [{ label: "Cancel" }, { label: "Set topic", primary: true, run: () => { go(m.box.querySelector("[name=topic]").value); return false; } }] });
  const go = async (t) => {
    const topic = String(t || "").trim().slice(0, 80); if (!topic) { m.box.querySelector("[name=topic]").focus(); return false; }   // the dialog stays open
    const was = xs.map((c) => [c.id, c.topic]);
    await Promise.all(xs.map((c) => store.updateCard(c.id, { topic })));
    m.close?.(); undoable(`Set the topic of ${xs.length} cards to <b>${esc(topic)}</b>.`, async () => { await Promise.all(was.map(([cid, tp]) => store.updateCard(cid, { topic: tp }))); after(); }, { label: topic });
    after();
  };
  m.box.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) go(b.dataset.t); });
  m.box.addEventListener("submit", (e) => { e.preventDefault(); go(m.box.querySelector("[name=topic]").value); });
  setTimeout(() => m.box.querySelector("input")?.focus(), 40);
}
async function bulkMove(xs, from, after) {
  const docs = (await store.listDocuments()).filter((d) => d.id !== from && !hiddenPacks.has(d.id));
  if (!docs.length) { toast("There's no other set to move them to. Make one from Add notes or Import first."); return; }
  const m = openModal({ title: `Move ${xs.length} cards to…`, body: `<form class="cx-edit"><label><span>Set</span><select name="to">${docs.map((d) => `<option value="${esc(d.id)}">${esc(d.title)}</option>`).join("")}</select></label><p class="sub">Their progress moves with them.</p></form>`,
    actions: [{ label: "Cancel" }, { label: "Move them", primary: true, run: async () => {
      const to = m.box.querySelector("[name=to]").value, name = docs.find((d) => d.id === to)?.title || "the set";
      await Promise.all(xs.map((c) => store.updateCard(c.id, { document_id: to })));
      undoable(`Moved ${xs.length} cards to <a href="#/deck/${esc(to)}">${esc(name)}</a>.`, async () => { await Promise.all(xs.map((c) => store.updateCard(c.id, { document_id: from }))); after(); }, { label: name });
      after();
    } }] });
  combobox(m.box.querySelector("[name=to]"), { placeholder: "Type a set's name" });
}

// ---------- All notes ----------
// ---------- flashcard sets: delete (with Undo), duplicate ----------
// A deleted set is hidden at once and really deleted once its notice has gone, so Undo needs nothing rebuilt.
const hiddenPacks = new Set();
function deletePacks(docs, { leave = false } = {}) {
  const ids = docs.map((d) => d.id), one = docs.length === 1;
  deferredDelete({
    html: one ? `Deleted <b>${esc(docs[0].title)}</b>.` : `Deleted ${docs.length} flashcard sets.`, label: one ? docs[0].title : `${docs.length} flashcard sets`,
    hide: () => { ids.forEach((x) => hiddenPacks.add(x)); if (leave) location.hash = "#/library"; else route(); },
    restore: () => { ids.forEach((x) => hiddenPacks.delete(x)); route(); },
    commit: async () => {
      // every set is tried even if one fails; the ones that couldn't be deleted come back (restore), the rest are gone
      let failed = 0;
      for (const id of ids) {
        try {
          // if the cards can't be listed the set isn't deleted: their links, places, notes and pins would be left behind
          const cards = await store.listCards({ documentId: id });
          // into Recently deleted first (kit/data/organise.js, this device, 30 days): the set, its cards and where
          // each card had got to, so restoring it brings back the learning too
          const [full, pack] = await Promise.all([store.getDocument(id).catch(() => null), store.getPack(id).catch(() => null)]);
          toTrash({ kind: "pack", label: full?.title || docs.find((d) => d.id === id)?.title || "Flashcard set", n: cards.length,
            payload: { doc: { title: full?.title, site: full?.site, file_name: full?.file_name ?? null, pages: full?.pages ?? null, text: String(full?.text || "").slice(0, 100_000) },
              pack: pack ? { engine: pack.engine, model: pack.model, pack: pack.pack, stats: pack.stats } : null,
              cards: cards.map(({ id: _i, user_id: _u, document_id: _d, created_at: _c, ...rest }) => rest) } });
          await store.deleteDocument(id);
          // the set and its cards are gone: so are their links, collection places, notes, schedules and pins
          forget(makeRid("pack", id), { href: `${location.pathname}#/deck/${id}` });
          for (const c of cards) forget(makeRid("card", c.id), { href: `${location.pathname}#/deck/${id}?card=${c.id}` });
          hiddenPacks.delete(id);
        } catch (e) { failed++; console.warn("delete", e); }
      }
      if (failed) throw new Error(`${failed} of ${ids.length} stayed`);
    },
  });
}
/** a deleted set back from Recently deleted, with its cards and their progress (Collections › Recently deleted) */
async function restorePack(entry) {
  const { doc, pack, cards = [] } = entry.payload || {};
  const made = await store.addDocument({ title: doc?.title || entry.label, site: doc?.site, file_name: doc?.file_name ?? null, pages: doc?.pages ?? null, text: doc?.text || "" });
  try {
    if (pack) await store.addPack({ document_id: made.id, ...pack });
    if (cards.length) await store.addCards(cards.map((c) => ({ ...c, document_id: made.id })));
  } catch (err) { await store.deleteDocument(made.id).catch(() => {}); throw err; }
  return made;
}
/** a copy of each set with its cards (progress starts again: the copy is for changing, not a second schedule) */
async function duplicatePacks(docs) {
  // each copy is counted as soon as it exists, so one that fails half-way (its cards not added) is taken away again
  // rather than left as a set with no cards
  const made = [];
  try {
    for (const d of docs) {
      const [full, pack, cards] = await Promise.all([store.getDocument(d.id), store.getPack(d.id), store.listCards({ documentId: d.id })]);
      const copy = await store.addDocument({ title: `${d.title} (copy)`.slice(0, 200), site: d.site, file_name: null, pages: full?.pages ?? null, text: full?.text || "" });
      made.push(copy);
      if (pack) await store.addPack({ document_id: copy.id, engine: pack.engine, model: pack.model, pack: pack.pack, stats: pack.stats });
      if (cards.length) await store.addCards(cards.map((c) => ({ document_id: copy.id, topic: c.topic, front: c.front, back: c.back, kind: c.kind, source_quote: c.source_quote ?? null, source_page: c.source_page ?? null, grounded: c.grounded, edited: Boolean(c.edited) })));
    }
    undoable(made.length === 1 ? `Made <a href="#/deck/${made[0].id}">${esc(made[0].title)}</a>.` : `Made ${made.length} copies.`, async () => { for (const c of made) await store.deleteDocument(c.id); route(); }, { label: made.length === 1 ? made[0].title : `${made.length} copies` });
    if (made.length === 1 && location.hash.startsWith("#/deck/")) location.hash = `#/deck/${made[0].id}`; else route();
  } catch (err) {
    for (const c of made) await store.deleteDocument(c.id).catch(() => {});
    toast(`Couldn't duplicate ${docs.length === 1 ? "it" : "them"}: ${esc(err.message || "try again")}. Nothing was copied.`);
    route();
  }
}

async function renderNotes(view = routeStage) {   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const [allDocs, cards, reviews, L] = await Promise.all([store.listDocuments(), store.listCards(), store.listReviews(400), learnerAcross()]);
  // another screen opened while these loaded: this opening leaves the page, and its selection, alone
  if (view !== routeStage) return;
  const docs = allDocs.filter((d) => !hiddenPacks.has(d.id));
  stopMultiSelect();   // drawn again: the last selection ends, whether or not this one offers selecting
  const courseCards = (L?.courses || []).filter((c) => c.cards || c.revisit);
  // each deck's bar is its topics' mastery, weighted by how many cards each topic has
  const topics = topicProfiles(cards, reviews);
  const masteryOf = (docId) => { const ts = topics.filter((t) => t.documentId === docId), n = ts.reduce((a, t) => a + t.cards, 0); return n ? ts.reduce((a, t) => a + t.mastery * t.cards, 0) / n : 0; };
  view.innerHTML = `<section class="notes">
    <div class="deck-head"><div><span class="kicker lo-kicker">${icon("layers")}Library</span><h1>Your library</h1><p class="sub">Your own notes and their flashcards, and the flashcards and questions you're revising in each Gradify course.</p></div><span class="row-actions"><a class="btn btn-ghost lg" href="#/import"><span>${icon("upload")} Import flashcards</span></a><a class="btn btn-primary lg" href="#/new"><span>+ Add notes</span></a></span></div>
    ${jotStripHtml()}
    ${courseCards.length ? `<h2 class="lo-h">From your courses</h2><div class="lo-grid">${courseCards.map((c) => `<article class="panel glass course-card"><div class="cc-top"><span class="cc-site">${esc(c.site)}</span></div><h3>${esc(c.name)}</h3>
      <p class="sub">${c.cards} flashcard${c.cards === 1 ? "" : "s"}${c.dueCards ? ` · ${c.dueCards} due` : " · nothing due"}${c.revisit ? ` · ${c.revisit} question${c.revisit === 1 ? "" : "s"} to revisit` : ""}</p>
      <div class="row-actions">${c.href && (c.dueCards || c.revisit) ? `<a class="btn btn-light lg btn-sm" href="${c.href}#/review"><span>Review now</span></a>` : ""}${c.href ? `<a class="btn btn-ghost lg btn-sm" href="${c.href}"><span>Open course</span></a>` : ""}</div></article>`).join("")}</div>
      <h2 class="lo-h">From your notes</h2>` : ""}
    ${docs.length ? `<div class="doc-grid">${docs.map((d) => {
      const cs = cards.filter((c) => c.document_id === d.id);
      const due = cs.filter((c) => isDue(c)).length;
      const s = siteOf(d.site);
      const m = masteryOf(d.id);
      return `<a class="doc panel glass" href="#/deck/${d.id}" data-doc="${d.id}" style="--c:#${s.c};--tile:${tile(s.c)};--ink:${ink(s.c)}"><span class="doc-g3d" data-g3d="${esc(d.title)}" data-g3d-size="52" data-g3d-site="${esc(d.site || profile.site || "Gradify")}" data-g3d-unique></span><b>${esc(d.title)}</b>
        <span class="sub">${cs.length} cards · ${due ? `${due} due` : "nothing due"} · ${fmtDate(d.created_at)}</span><span class="goal-bar" title="${Math.round(m * 100)}% mastery"><i style="width:${Math.round(m * 100)}%"></i></span></a>`;
    }).join("")}</div>` : actionCard({ cls: "empty-action", kicker: "Start here", title: "No study packs yet", why: "Add a PDF or paste your notes, or turn a quick note into one, and Gradify makes flashcards from them.", iconSvg: icon("upload"), actions: [{ label: "Add notes", icon: "upload", href: "#/new" }] })}
  </section>`;
  wireJotStrip(view);
  // select several sets and act on them together
  const grid = view.querySelector(".doc-grid");
  if (grid && docs.length > 1) {
    const pick = (ids) => docs.filter((d) => ids.includes(d.id));
    const packRes = (d) => resource(makeRid("pack", d.id), { title: d.title, sub: "Flashcard set", href: `${location.pathname}#/deck/${d.id}` });
    const head = document.createElement("div"); head.className = "gx-ms-head"; grid.before(head);
    mountMultiSelect(grid, { item: ".doc", key: (el) => el.dataset.doc, name: (el) => el.querySelector("b")?.textContent || "", toggleHost: head, actions: [
      { id: "save", label: "Save to a folder", icon: "inbox", run: (ids) => saveMany(pick(ids).map(packRes)) },
      { id: "tag", label: "Tag…", icon: "flag", run: (ids) => { tagDialog(pick(ids).map(packRes)).catch((e) => console.warn("Tags", e)); } },
      { id: "dup", label: "Duplicate", icon: "copy", run: (ids) => duplicatePacks(pick(ids)) },
      { id: "export", label: "Export", icon: "download", run: async (ids) => { const cs = cards.filter((c) => ids.includes(c.document_id)); download(fileName(ids.length === 1 ? pick(ids)[0].title : "gradify-flashcards", "csv"), cardsCsv(cs), "text/csv"); toast(`Downloaded ${cs.length} cards as a spreadsheet (CSV).`); } },
      { id: "delete", label: "Delete", icon: "trash", run: (ids) => deletePacks(pick(ids)) },
    ] });
  }
}
routes.library = renderNotes;
// Gradify Notes (kit/notes/kb): the knowledge base, loaded when opened. It reads the rest of the hash itself.
routes.notes = async (arg, more, view) => (await import("../notes/kb/view.js")).renderNotesKb(view, { store, toast, site: profile.site || SITE || "Gradify", profile });
routes.jot = (arg, more, view) => renderJot(view, arg, { toast });
// Tools (kit/tools): the lesson search, mind map creator, flashcard creator and notes converter, loaded when opened
routes.tools = async (arg, more, view) => (await import("../tools/tools.js")).renderTools(view, { store, toast, site: profile.site || "Gradify", pricing: PRICING, savePrompt: mountSavePrompt });

// ---------- Revision session ----------
// Answering a card: first say how sure you are (that's evidence too: confident wrong answers point
// to misconceptions), then see the answer and rate it.
const SURE_BUTTONS = [["sure", "I know it", "J"], ["unsure", "Not sure", "K"], ["guess", "No idea", "L"]];
async function renderStudy(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  // #/study/<deck id>, or #/study/t:<topic key> for a targeted practice session on one topic
  const topicKey = arg?.startsWith("t:") ? decodeURIComponent(arg.slice(2)) : null;
  // #/study/kb:<rem id>|<mode>: cards from Gradify Notes (kit/notes/kb/view-study.js studyQueue)
  const kbSpec = arg?.startsWith("kb:") ? decodeURIComponent(arg.slice(3)) : null;
  // #/study/min:<n>: a micro-session, the due cards that fit in n minutes (2, 5, 10…), for when there's only a moment
  const minSpec = arg?.startsWith("min:") ? Math.max(1, Math.min(60, Number(arg.slice(4)) || 5)) : null;
  // #/study/card:<id>: just one card (Today's 10-second win, kit/intel/daily.js tenSecondWin)
  const oneCard = arg?.startsWith("card:") ? decodeURIComponent(arg.slice(5)) : null;
  if (minSpec || oneCard) arg = null;
  const deckId = kbSpec ? null : topicKey ? topicKey.split("|")[0] : arg;
  // Free: 5 flashcard sets in all (kit/data/limits.js), once Pro is on sale
  const { gate, lockedHtml } = await import("../data/limits.js");
  if (!(await gate("flashcards", deckId || (kbSpec ? "notes" : "due"), { store, pricing: PRICING }))) { view.innerHTML = lockedHtml("flashcards", { pricing: PRICING }); return; }
  const all = await store.listCards(deckId ? { documentId: deckId } : {});
  let queue, practice = false, topicName = null, kb = null;
  if (oneCard) {
    queue = all.filter((c) => String(c.id) === oneCard); practice = true;
  } else if (kbSpec) {
    kb = await (await import("../notes/kb/view-study.js")).studyQueue(kbSpec, all);
    ({ queue, practice } = kb); topicName = kb.label;
  } else if (topicKey) {
    const [p] = topicProfiles(all, await store.listReviews(400)).filter((x) => x.key === topicKey);
    topicName = p?.topic || "Topic";
    queue = p ? practiceOrder(all.filter((c) => `${c.document_id}|${c.topic || "Cards"}` === topicKey), p).slice(0, 12) : [];
  } else {
    queue = all.filter((c) => isDue(c) && !c.suspended);
    practice = !queue.length && deckId;
    if (practice) queue = [...all].sort(() => Math.random() - 0.5);
  }
  // a session fits the learner's daily time, or the few minutes they chose (a micro-session: at least 3 cards)
  const cap = minSpec ? Math.max(3, Math.round((minSpec * 60) / SEC_PER_CARD)) : Math.max(10, Math.round(((profile.daily_minutes || 20) * 60) / SEC_PER_CARD));
  // Intelligence 3.0 card order (kit/intel/order.js): fading and important cards first, foundations before what
  // builds on them, sure-but-wrong cards early, new cards capped, topics interleaved, fitted to the learner's minutes.
  // Practice and topic sessions keep their own order.
  let ordered = false;
  if (!topicKey && !kb && !practice && queue.length > 1 && ACCESS.has("intelligence")) {
    try {
      const reviews = await store.listReviews(400), concepts = learnerMemory({ cards: all, reviews, examDate: profile.exam_date || null });
      const edges = usable(weightedGraph({ noteEdges: dependencyGraph(all), concepts }));
      const fitted = orderCards(queue, { concepts, edges, reviews, examDate: profile.exam_date || null, minutes: minSpec || profile.daily_minutes || 20 }).queue;
      // a slow learner's two minutes can fit no card by the estimate: then it's still the due cards, a few of them,
      // not "all caught up"
      if (fitted.length) { queue = fitted; ordered = true; }
    } catch (e) { console.warn("Card ordering fell back to due date", e); }
  }
  // image occlusion cards from Gradify Notes show their image
  if (queue.some((c) => c.kind === "occlusion" && !c._front)) queue = await (await import("../notes/kb/view-study.js")).decorateAny(queue).catch(() => queue);
  if (!ordered && !topicKey && !kb) queue.sort((a, b) => (a.reps ? 0 : 1) - (b.reps ? 0 : 1) || new Date(a.due_at) - new Date(b.due_at));
  queue = queue.slice(0, cap);
  // the ledger: the session starts, and a snapshot of what the learner knew, to see what changed by the end
  const before = queue.length && !practice ? learnerMemory({ cards: all, reviews: await store.listReviews(400) }) : null;
  let finished = false, answeredSoFar = 0;
  if (queue.length) sessionSound(learnerOf(profile), true);   // the Study Soundscape, if the learner chose it (Wellbeing card)
  if (queue.length) record(store, { event: "session_started", site: profile.site, concept: topicKey, source: practice ? "practice" : topicKey ? "topic" : "due", detail: { cards: queue.length } });
  if (queue.length) globalThis.gradifyConsent?.event("flashcard_session_start", { cards: queue.length, mode: practice ? "practice" : topicKey ? "topic" : "due" });   // Google Analytics, with consent (kit/core/consent.js)
  addEventListener("hashchange", () => { if (!finished) sessionSound(learnerOf(profile), false); if (!finished && answeredSoFar) record(store, { event: "session_abandoned", site: profile.site, concept: topicKey, detail: { answered: answeredSoFar, of: queue.length } }); }, { once: true });
  if (!queue.length) {
    view.innerHTML = actionCard({ cls: "empty-action", kicker: "Nothing due", title: topicKey ? "No cards in this topic" : "All caught up", iconSvg: icon("check"),
      why: kb ? "Nothing here is due right now. Practise all of them from the document's Practise button, or come back later." : "Nothing is due right now. Add more notes, or come back later.",
      actions: [{ label: kb ? "Back to your notes" : "Add notes", icon: kb ? "book" : "upload", href: kb ? kb.back : "#/new" }, { label: "Back to Today", icon: "home", href: "#/today", soft: true }] });
    return;
  }
  const total = queue.length;
  const results = { again: 0, hard: 0, good: 0, easy: 0 };
  let i = 0, shown = false, sure = null, t0 = Date.now(), xp = 0;
  let sureN = 0, sureRight = 0;   // felt sure against got it, shown at the end
  const again = [];
  // a rating waits a few seconds before it's saved, so a mis-tap can be taken back (kit/learning/undo.js)
  const held = undoWindow(5000);
  let snap = null, wrap = null, pill = null;
  const ui = () => (pill ||= import("../vendor/react-ui.js"));
  const hideUndo = () => { pill?.then((m) => m.hideUndo()).catch(() => {}); };
  let attempt = "";
  let grade = null;   // how close a typed answer was (kit/learning/typed.js), once the card is turned over
  const reveal = () => {
    const c = queue[i];
    if (!c) return;
    hideUndo();   // turning the next card over puts the pill away; the rating still saves when its window closes
    attempt = view.querySelector("#typed, #attempt")?.value ?? attempt;
    grade = c.kind === "why" || c.kind === "apply" ? null : gradeTyped(attempt, c.back);
    shown = true; draw();
  };
  const draw = () => {
    const c = queue[i];
    const p = preview(c, srsOpts());
    const deep = c.kind === "why" || c.kind === "apply";
    view.innerHTML = `<section class="study-session">
      <div class="sess-top"><a href="${kb ? kb.back : topicKey ? `#/topic/${encodeURIComponent(topicKey)}` : deckId ? `#/deck/${deckId}` : "#/today"}" class="back">✕ End</a><span class="goal-bar"><i style="width:${(i / total) * 100}%"></i></span><span class="sub">${Math.min(i + 1, total)} / ${total}${practice ? " · practice" : ""}${topicName ? ` · ${esc(topicName)}` : ""}${ordered ? ` · <span title="Fading and important cards first, foundations before what builds on them, topics mixed">ordered by Gradify</span>` : ""}</span></div>
      <article class="flash-card ${shown ? "shown" : "enter"}${queue.length - i > 2 ? " peek-2" : queue.length - i > 1 ? " peek-1" : ""}" aria-live="polite">
        <span class="fc-icon" data-g3d="${esc(`${c.topic || ""} ${c.front}`)}" data-g3d-size="58"></span>
        <span class="kicker">${deep ? `<b class="kind-tag ${c.kind}">${c.kind === "why" ? "Explain" : "Apply"}</b>` : ""}${esc(c.topic || "")}${c.reps ? "" : " · new"}</span>
        ${c._front ? `<div class="fc-front fc-img">${shown ? c._back : c._front}</div>` : `<p class="fc-front">${esc(c.front)}</p>`}
        ${!deep && !shown ? `<label class="fc-type"><span class="sr-only">Type your answer (optional)</span><input id="typed" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Type your answer, or just think it" value="${esc(attempt)}"></label>` : ""}
        ${deep && !shown ? `<label class="fc-write"><span>${c.kind === "why" ? "Explain it in your own words" : "Work it out"} <em>optional, just for you</em></span><textarea id="attempt" rows="3" placeholder="${c.kind === "why" ? "Because…" : "It would…, because…"}">${esc(attempt)}</textarea></label>` : ""}
        ${shown && grade ? `<div class="fc-typed v-${grade.verdict}" role="status"><b>${VERDICT_TEXT[grade.verdict]}</b><span>You typed “${esc(attempt)}”</span></div>` : ""}
        ${shown ? `${deep && attempt.trim() ? `<div class="fc-compare"><span>Your answer</span><p>${esc(attempt)}</p></div><span class="fc-model">Model answer</span>` : ""}<p class="fc-back">${esc(c.back)}</p>${c.source_quote ? `<p class="c-src">From your notes: “${esc(c.source_quote)}”</p>` : ""}${deep ? `<p class="c-src">Rate how close your ${c.kind === "why" ? "explanation" : "reasoning"} was, not just the result.</p>` : ""}` : ""}
      </article>
      ${shown ? `<div class="rate4" role="group" aria-label="How well did you know it?">${RATINGS.map((r, k) => `<button type="button" class="r-${r}${grade?.suggest === r ? " suggested" : ""}" data-r="${r}"${grade?.suggest === r ? ' aria-describedby="suggest-note"' : ""}><b>${r[0].toUpperCase() + r.slice(1)}</b><span>${fmtInterval(p[r])}</span><kbd>${k + 1}</kbd></button>`).join("")}${grade ? `<p class="suggest-note" id="suggest-note">Suggested from what you typed</p>` : ""}</div>`
        : `<div class="sure" role="group" aria-label="How sure are you? Choosing one shows the answer.">
            <span class="sure-q">How sure are you?</span>
            ${SURE_BUTTONS.map(([k, label, key]) => `<button type="button" data-sure="${k}" class="sure-${k}"><b>${label}</b><kbd>${key}</kbd></button>`).join("")}
            <button type="button" class="sure-skip" id="reveal">Just show me <kbd>Space</kbd></button>
          </div>`}
    </section>`;
    glassIcons(view, profile.site || "Gradify").catch(() => {});
  };
  const rate = async (r) => {
    const c = queue[i];
    if (!c) return;
    haptic(r === "again" ? "incorrect" : "correct");
    snap = { r, i, sure, grade, attempt, xp, sureN, sureRight, queued: queue.length, againN: again.length, ms: Date.now() - t0 };
    // in a topic session, cards that aren't due yet only move if you've forgotten them
    const reschedule = !practice && (!topicKey || !c.reps || isDue(c) || r === "again");
    const next = reschedule ? schedule(c, r, kb?.examDate ? { ...srsOpts(), examDate: kb.examDate } : srsOpts()) : {};
    results[r]++; answeredSoFar++;
    if (sure === "sure") { sureN++; if (r !== "again") sureRight++; }
    xp += r === "again" ? 1 : 2;
    const ev = answerEvent(c, { rating: r, confidence: sure, ms: Date.now() - t0, mode: practice ? "practice" : "scheduled", site: profile.site });
    const review = { card_id: c.id, rating: r, interval_days: next.interval_days ?? null, ms: Date.now() - t0, confidence: sure, mode: reschedule ? "scheduled" : "practice" };
    held.hold(async () => {
      record(store, ev);
      const forgot = forgotEvent(c, r, profile.site); if (forgot) record(store, forgot);
      if (practice) return;
      if (reschedule) await store.updateCard(c.id, next);
      await store.addReview(review);
    });
    if (!practice && r === "again" && !again.includes(c.id) && (!minSpec || queue.length < cap)) { again.push(c.id); queue.push({ ...c, ...next }); }   // a short session stays short: the rest come back when due
    i++; shown = false; sure = null; attempt = ""; grade = null; t0 = Date.now();
    const label = `Rated ${r[0].toUpperCase()}${r.slice(1)}${reschedule ? ` · back in ${fmtInterval(preview(c, srsOpts())[r])}` : ""}`;
    ui().then((m) => { if (held.open) m.showUndo(label, undo, held.ms); }).catch((e) => console.warn("Undo could not load", e));
    if (i >= queue.length) {
      // the last card gets the same chance: the results wait for the window to close, or for a tap
      view.innerHTML = `<section class="study-session fc-wrap"><h1>That was the last card</h1><button type="button" class="btn btn-primary lg" id="results"><span>See results</span></button></section>`;
      wrap = setTimeout(done, held.ms);
      return;
    }
    draw();
  };
  const done = async () => {
    if (wrap === null) return;
    clearTimeout(wrap); wrap = null; hideUndo();
    await held.flush();
    return finish();
  };
  const undo = () => {
    if (!snap || !held.cancel()) return;
    haptic("tap"); hideUndo(); clearTimeout(wrap); wrap = null;
    ({ i, sure, grade, attempt, xp, sureN, sureRight } = snap);
    results[snap.r]--; answeredSoFar--;
    queue.length = snap.queued; again.length = snap.againN;
    shown = true; t0 = Date.now() - snap.ms; snap = null;
    draw();
  };
  const finish = async () => {
    removeEventListener("keydown", keys);
    const answered = Object.values(results).reduce((a, b) => a + b, 0);
    xp += 10;
    const act = await store.logActivity({ site: profile.site, kind: "session", xp: Math.min(xp, 500), detail: { cards: answered, ...results, practice: Boolean(practice), topic: topicName } });
    finished = true; sessionSound(learnerOf(profile), false);
    // the evidence ledger, silently: no "saved" pop-up (the wallet is a mirror, not a reward)
    if (!practice && answered && act?.id != null) store.logEvidence?.({ event: "drill_completed", site: profile.site, card: "learn", grade: "self", ref: `act:${act.id}`, metrics: { items: answered, accuracy: Math.round((1 - results.again / answered) * 1000) / 1000 }, detail: topicName ? { topic: String(topicName).slice(0, 120) } : null });
    logEvent({ act: "studied", href: `${location.pathname}${deckId ? `#/deck/${deckId}` : "#/study"}`, title: topicName || "Flashcards", kind: "flashcards", where: practice ? "Flashcards · practice" : "Flashcards", n: answered, unit: "cards" });
    record(store, { event: "session_finished", site: profile.site, concept: topicKey, detail: { answered, ...results } });
    globalThis.gradifyConsent?.event("flashcard_session_complete", { cards: answered, practice: Boolean(practice) });
    if (before) { const after = learnerMemory({ cards: await store.listCards(deckId ? { documentId: deckId } : {}), reviews: await store.listReviews(400) }); for (const e of stageEvents(before, after, profile.site)) record(store, e); }
    // tick off today's review block in the plan, once nothing is left due (a few minutes' session isn't the whole review)
    const stillDue = (await store.listCards()).some((c) => isDue(c) && !c.suspended);
    const blocks = stillDue ? [] : await store.listBlocks(today(), today());
    for (const b of blocks) if (b.auto && !b.done && /review/i.test(b.title)) await store.saveBlock({ ...b, done: true });
    profile = await store.getProfile();
    const s = await stats();
    const right = answered - results.again;
    haptic("complete");   // the end screen below is the confirmation: no "Done" sheet over it as well
    queueMicrotask(() => import("./fx.js").then((fx) => fx.burst(view.querySelector(".done-burst"))).catch(() => {}));
    setTimeout(() => offerInstall({ reason: "Your next reviews will be ready tomorrow. Get the Gradify app for iPhone, iPad and Mac." }), 1900);
    view.innerHTML = `<section class="done-screen">
      <div class="done-burst"><span class="t-success-check" data-state="in" aria-hidden="true"><svg viewBox="0 0 48 48"><path pathLength="20" d="M11 25.5l9 9 17-19"/></svg></span></div>
      <h1>Session done</h1>
      <p class="sub">${answered} ${answered === 1 ? "answer" : "answers"} · ${Math.round((right / answered) * 100)}% right first time<span class="g-pts"> · +${Math.min(xp, 500)} XP</span></p>
      <div class="deck-stats">
        <div class="g-pts"><b>${s.momentum.n}/${s.momentum.of}</b><span>days, last fortnight</span></div>
        <div><b>${s.learned.length}</b><span>cards learned</span></div>
        <div><b>${s.due.length}</b><span>still due</span></div>
        <div class="g-pts"><b>Level ${levelOf(s.xp)}</b><span>${s.xp} XP</span></div>
      </div>
      ${sureN ? `<p class="sub cal-line">You said “I know it” ${sureN} ${sureN === 1 ? "time" : "times"} and got ${sureRight} of ${sureN === 1 ? "it" : "them"} right.</p>` : ""}
      <p class="fc-laptop"><button type="button" class="btn btn-ghost lg" id="laptop"><span>Carry on with exam questions on a laptop</span></button></p>
      <div class="rate-sum">${RATINGS.map((r) => `<span class="r-${r}"><b>${results[r]}</b>${r}</span>`).join("")}</div>
      ${topicKey ? `<div class="row-actions"><a class="btn btn-primary lg" href="#/topic/${encodeURIComponent(topicKey)}"><span>See ${esc(topicName)}'s mastery</span></a><a class="btn btn-ghost lg" href="#/today"><span>Back to Today</span></a></div>`
        : `<div class="row-actions"><a class="btn btn-primary lg" href="#/today"><span>Back to Today</span></a><a class="btn btn-ghost lg" href="#/progress"><span>See progress</span></a></div>`}
    </section>`;
    view.querySelector("#laptop")?.addEventListener("click", async (e) => {
      const label = e.currentTarget.querySelector("span");
      const how = await (await import("../native/bridge.js")).share({ title: "Gradify exam papers", text: "Open on your computer and sign in with the same account.", url: "https://getgradify.com/app.html#/papers" });
      if (how === "copied") label.textContent = "Link copied: open it on your laptop";
    });
  };
  const keys = (e) => {
    // typing an answer: ⌘/Ctrl+Enter shows the model answer
    // a typed answer: Enter turns the card over and grades it
    if (e.key === "z" && !e.target.closest("input, textarea") && held.open) { e.preventDefault(); undo(); return; }
    if (e.target.closest("input, textarea")) { if (!shown && e.key === "Enter" && (e.target.id === "typed" || e.metaKey || e.ctrlKey)) { e.preventDefault(); reveal(); } return; }
    if (!shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); reveal(); }
    else if (!shown && SURE_BUTTONS.some(([, , k]) => k.toLowerCase() === e.key.toLowerCase())) { sure = SURE_BUTTONS.find(([, , k]) => k.toLowerCase() === e.key.toLowerCase())[0]; reveal(); }
    else if (shown && ["1", "2", "3", "4"].includes(e.key)) rate(RATINGS[+e.key - 1]);
  };
  // listeners last only as long as this session; otherwise a second session in the same visit
  // would also answer for the first
  // a newer opening has started while this one loaded: it doesn't take the keyboard (it's drawing off the page)
  if (view !== routeStage) return;
  // and the earlier session stops answering: Undo can open the same study screen again without the address changing
  studySession?.abort();
  const session = studySession = new AbortController();
  addEventListener("keydown", keys, { signal: session.signal });
  addEventListener("hashchange", () => session.abort(), { once: true });
  // whatever is still waiting is saved if the screen or the app goes away
  const save = () => { held.flush(); };
  addEventListener("pagehide", save, { signal: session.signal });
  document.addEventListener("visibilitychange", () => { if (document.hidden) save(); }, { signal: session.signal });
  session.signal.addEventListener("abort", () => { clearTimeout(wrap); wrap = null; hideUndo(); save(); });
  view.addEventListener("click", (e) => {
    if (e.target.closest("#results")) { done(); return; }
    if (!shown) attempt = view.querySelector("#typed, #attempt")?.value ?? attempt;
    if (e.target.closest("#reveal")) { reveal(); return; }
    const sb = e.target.closest("[data-sure]");
    if (sb) { haptic(sb.dataset.sure === "sure" ? "thud" : "tap"); sure = sb.dataset.sure; reveal(); return; }
    const r = e.target.closest("[data-r]");
    if (r) rate(r.dataset.r);
  }, { signal: session.signal });
  draw();
}

// ---------- Today ----------
async function ensureReviewBlock(s) {
  const blocks = await store.listBlocks(today(), today());
  const mins = Math.max(5, Math.min(profile.daily_minutes || 20, Math.ceil((s.due.length * SEC_PER_CARD) / 60)));
  const existing = blocks.find((b) => b.auto && /review/i.test(b.title));
  if (s.due.length && !existing) {
    const now = new Date();
    const start = Math.min(22 * 60, Math.ceil((now.getHours() * 60 + now.getMinutes() + 15) / 15) * 15);
    return [...blocks, await store.saveBlock({ day: today(), start_min: start, end_min: Math.min(1440, start + mins), title: `Review ${s.due.length} due cards`, cal: "study", auto: true })];
  }
  return blocks;
}
// the widget board's data, fresh: what one widget's Refresh redraws from (renderToday builds the same for the page)
async function boardData() {
  const [s, L, G] = await Promise.all([stats(), learnerAcross().catch(() => null), journeySummary({ store }).catch(() => null)]);
  const M = await model({ autoMove: false });
  const xp = G ? G.xp : s.xp, lv = levelOf(xp);
  return { m: M, s, G, L, mo: G?.momentum || s.momentum, xp, lv, xpForLevel, heat: heatmap(s.byDay), topicHref, studyHref };
}
// one flashcard answered outside a session (the Quick flashcards widget): the same records a session makes for it
async function reviewOne(c, r, ms = null) {
  const due = !c.reps || isDue(c) || r === "again";
  const next = due ? schedule(c, r, srsOpts()) : {};
  record(store, answerEvent(c, { rating: r, confidence: null, ms, mode: due ? "scheduled" : "practice", site: profile.site }));
  const forgot = forgotEvent(c, r, profile.site); if (forgot) record(store, forgot);
  if (due) await store.updateCard(c.id, next);
  await store.addReview({ card_id: c.id, rating: r, interval_days: next.interval_days ?? null, ms, confidence: null, mode: due ? "scheduled" : "practice" });
  await store.logActivity({ site: profile.site, kind: "review", xp: r === "again" ? 1 : 2, detail: { cards: 1, from: "widget" } });
  logEvent({ act: "studied", href: `${location.pathname}#/study`, title: "Flashcards", kind: "flashcards", where: "Quick flashcards", n: 1, unit: "cards" });
}
// Micro-sessions and gentle recovery, on Today. After three or more days away, a calm welcome back that starts small
// (no backlog to clear, nothing to catch up on in one go). Otherwise, when cards are due, a short
// "Got a few minutes?" row: each choice is a review that fits that time (#/study/min:<n>), done in one tap.
// Pure apart from the dismissed day, kept on this device.
const WB_KEY = "gradify.welcomeback";
export function microHtml(s, now = Date.now()) {
  if (!s.cards.length) return "";
  const days = Object.keys(s.byDay || {}).sort(), last = days.at(-1);
  const away = last ? Math.floor((new Date(dayKey(now)) - new Date(last)) / DAY) : 0;
  let dismissed = ""; try { dismissed = localStorage.getItem(WB_KEY) || ""; } catch { /* none */ }
  const fits = (m) => Math.min(s.due.length, Math.max(3, Math.round((m * 60) / SEC_PER_CARD)));
  // after 3+ days away, Today's Restart card speaks (kit/app/daily-views.js); the minutes row waits for another day
  if (away >= 3 && dismissed !== dayKey(now)) return "";
  if (!s.due.length) return "";
  return `<div class="micro micro-row" role="group" aria-labelledby="micro-h"><span id="micro-h" class="micro-k">Got a few minutes?</span>
    ${[2, 5, 10].map((m) => `<a class="cp-pill" href="#/study/min:${m}">${m} min <small>${fits(m)} ${fits(m) === 1 ? "card" : "cards"}</small></a>`).join("")}</div>`;
}

function heatmap(byDay, weeks = 16) {
  const end = new Date(); const start = new Date(+end - (weeks * 7 - 1) * DAY);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  let cells = "";
  for (let d = new Date(start); d <= end; d = new Date(+d + DAY)) {
    const n = byDay[dayKey(d)] || 0;
    const lv = n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4;
    cells += `<i class="l${lv} ${dayKey(d) === today() ? "today" : ""}" title="${fmtDate(d, { weekday: "short", day: "numeric", month: "short" })}: ${n} ${n === 1 ? "activity" : "activities"}"></i>`;
  }
  return `<div class="hm" style="--weeks:${Math.ceil(((+end - +start) / DAY + 1) / 7)}">${cells}</div>`;
}
// Set-up, offered and never imposed: someone who hasn't said what they're working towards sees this card (on Today and
// under a new study pack); nothing is put in front of the screen they asked for (route()).
function setupNudgeHtml(why) {
  return actionCard({ tag: "aside", cls: "setup-nudge", kicker: "Your next step", title: "Want Gradify to plan your revision?", why, iconSvg: icon("calendar"), actions: [{ label: "Set up my study space", icon: "calendar", href: "#/welcome/1" }] });
}

// ---------- one question at a time, and unfinished forms (docs/FORMS.md) ----------
// Instead of a long set-up form: the single next thing worth knowing (kit/data/context.js nextQuestion), asked on
// Today, answerable in one tap, skippable, and changeable later in Settings. Never asked twice once answered or skipped.
// The question is worked out apart from drawing it: Today works it out alongside its own data and draws the card in
// the same task as the page, so the card is there at the first paint instead of pushing everything below it down.
async function contextQuestion() {
  if (needsSetup(profile)) return null;
  const ctx = await learningContext(profile, {}, { subjectName: subjectOf });
  const q = nextQuestion(ctx, { dismissed: dismissedQuestions() });
  return q ? { q, ctx } : null;
}
// ready: what contextQuestion() gave, when it was worked out beforehand (drawn without waiting)
async function contextAskInto(slot, ready) {
  if (!slot) return;
  const asked = ready === undefined ? await contextQuestion() : ready;
  if (!asked) { slot.innerHTML = ""; return; }
  const { q, ctx } = asked;
  // the design system's action card, asking in a sentence, answered in place
  const course = ctx.course?.name || ctx.subject;
  const title = q.key === "examDate" ? (course ? `When's your ${course} exam?` : q.q) : q.key === "board" ? (course ? `Which board is your ${course} exam with?` : q.q) : q.q;
  const actions = q.key === "examDate" || q.key === "examPassed" ? [{ label: "No exam: at my own pace", icon: "route", soft: true, attrs: "data-none" }, { label: "Not now", soft: true, attrs: "data-skip" }]
    : q.key === "board" ? [{ label: "Not sure", soft: true, attrs: 'data-board=""' }, { label: "Not now", soft: true, attrs: "data-skip" }]
    : [{ label: "Choose a subject", icon: "book", href: "#/start" }, { label: "Not now", soft: true, attrs: "data-skip" }];
  slot.innerHTML = actionCard({ tag: "aside", cls: "ctx-q", kicker: "One quick question", title, why: q.why, iconSvg: icon(q.key === "board" ? "badge" : "calendar"), art: false, actions });
  const text = slot.querySelector(".g-action-text"), acts = slot.querySelector(".g-action-buttons");
  if (q.key === "examDate" || q.key === "examPassed") {
    acts.insertAdjacentHTML("beforebegin", `<form class="ctx-q-form"><label><span class="sr-only">Exam date</span><input type="date" name="d" min="${today()}" required></label><button class="g-act" type="submit"><span>Save</span></button><p class="ctx-q-echo" aria-live="polite"></p></form>`);
    const date = text.querySelector("input[type=date]"), echo = text.querySelector(".ctx-q-echo");
    wireDateShortcuts(date, { kind: "deadline" });
    // say back what the date means, so the answer feels heard
    date.addEventListener("change", () => { echo.textContent = untilText(date.value); });
    text.querySelector(".ctx-q-form").addEventListener("submit", async (e) => { e.preventDefault(); if (!date.value) { date.focus(); return; } profile = await store.saveProfile({ exam_date: date.value, goal: profile.goal === "curious" ? "exam" : profile.goal || "exam" }); done(`Saved: your plan works back from ${fmtDate(date.value, { day: "numeric", month: "long" })}. Change it any time in Settings.`); });
  } else if (q.key === "board") {
    acts.insertAdjacentHTML("beforebegin", `<div class="ctx-q-chips gx-sugg" role="group" aria-label="Exam boards">${Object.entries(BOARD_NAMES).map(([k, n]) => `<button type="button" data-board="${k}">${esc(n)}</button>`).join("")}</div>`);
  }
  async function done(msg) { dismissQuestion(q.key); if (msg) toast(msg, { tone: "ok" }); await contextAskInto(slot); }
  slot.onclick = async (e) => {
    if (e.target.closest("[data-skip]")) { done(); return; }
    if (e.target.closest("[data-none]")) { profile = await store.saveProfile({ exam_date: null, goal: "curious" }); done("Saved: learning at your own pace. Add an exam date any time in Settings."); return; }
    const b = e.target.closest("[data-board]"); if (b) { await saveLearner(store, { board: b.dataset.board || null }); profile = await store.getProfile(); done(b.dataset.board ? `Saved: ${BOARD_NAMES[b.dataset.board]}. Search and specifications show its content first.` : ""); }
  };
}
// says back what an exam date means, so the answer feels heard: "That's 6 weeks away: …"
function untilText(v, { short = false } = {}) {
  const days = v ? Math.round((Date.parse(`${v}T12:00`) - Date.now()) / 864e5) : 0;
  if (days <= 0) return "";
  const when = `That's ${days === 1 ? "tomorrow" : days < 14 ? `${days} days away` : `${Math.round(days / 7)} weeks away`}`;
  return short ? `${when}.` : `${when}: your plan will aim to finish a little before it.`;
}
// drafts this device kept of forms left part-way (autosave in kit/ui/forms.js): where to finish them
const DRAFT_PLACES = [[/^plan:block$/, "A study block", "#/plan"], [/^goal:new$/, "A new goal", "#/goal/new"], [/^goal:(.+)$/, "Changes to a goal", (m) => `#/goal/edit/${encodeURIComponent(m[1])}`], [/^notes:new$/, "Notes for flashcards", "#/new"], [/^import$/, "A flashcard import", "#/import"]];
async function draftsInto(slot) {
  if (!slot) return;
  const { drafts, dropDraft } = await import("../ui/forms.js");
  const list = Object.entries(drafts()).map(([k, d]) => { const p = DRAFT_PLACES.find(([re]) => re.test(k)); if (!p) return null; const m = k.match(p[0]); return { k, label: p[1], href: typeof p[2] === "function" ? p[2](m) : p[2], title: d.v.title || "", t: d.t }; }).filter(Boolean).sort((a, b) => b.t - a.t);
  if (!list.length) { slot.innerHTML = ""; return; }
  // one quiet line, only when something was left part-way: carry on, or let it go
  const d = list[0];
  slot.innerHTML = `<p class="drafts-line">${icon("pencil")}<span>You left ${esc(d.label.toLowerCase())}${d.title ? ` (“${esc(d.title)}”)` : ""} part-way.${list.length > 1 ? ` <small>And ${list.length - 1} more.</small>` : ""}</span><a class="gx-link" href="${esc(d.href)}">Carry on</a><button type="button" class="gx-link" data-drop="${esc(d.k)}">Discard</button></p>`;
  slot.onclick = (e) => { const b = e.target.closest("[data-drop]"); if (b) { dropDraft(b.dataset.drop); draftsInto(slot); } };
}

// the lesson the learner was last in (gradify.recent), as a pathway's context: for Today's one-tap pathway starts
let pathsPanel = null;
function lastLessonCtx() {
  let list = []; try { list = JSON.parse(localStorage.getItem("gradify.recent") || "[]"); } catch { /* none */ }
  const r = list.find((x) => /#\/lesson\/[\w-]+/.test(x?.href || "")); if (!r) return null;
  const u = new URL(r.href, location.href), lesson = u.hash.match(/#\/lesson\/([\w-]+)/)[1];
  return { coursePath: u.pathname, lesson, lessonTitle: r.title || r.course || "your last lesson", course: r.course, site: r.site, app: location.pathname, back: r.href, rid: `lesson:${u.pathname}${lesson}`, tests: encodeTest({ minutes: 5, scope: "lessons", lessons: [lesson] }) };
}
// the questions missed in the last week (latest answer "again"), newest first: for Today's 10-second win
function missedLately(cards, reviews, now = Date.now()) {
  const last = new Map();
  for (const r of reviews) { const t = Date.parse(r.at || r.created_at); if (now - t < 7 * DAY && (!last.has(r.card_id) || t > last.get(r.card_id).t)) last.set(r.card_id, { t, again: r.rating === "again" }); }
  const byId = new Map(cards.map((c) => [c.id, c]));
  return [...last].filter(([, v]) => v.again).sort((a, b) => b[1].t - a[1].t).map(([id]) => byId.get(id)).filter((c) => c && !c.suspended);
}
const accuracyOf = (reviews) => (reviews.length >= 10 ? reviews.filter((r) => r.rating !== "again").length / reviews.length : null);
async function renderToday() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const mine = routeSeq;   // the route() call that asked for Today (or fell back to it for an unknown route)
  // Quiet Mode: nothing is expected today, so Today is just that (kit/app/daily-views.js)
  if (dayMode(intelOf(learnerOf(profile))) === "quiet") { view.innerHTML = quietHtml(); wireDailyLoop(view, apctx()); return; }
  // the First Minute (kit/app/studio-views.js): a 2-second breath and one line, once a day, only if turned on
  firstMinute(learnerOf(profile), async (patch) => { await saveLearner(store, patch); profile = await store.getProfile(); }).catch((e) => console.warn("First minute", e));
  const askP = contextQuestion().catch(() => null);   // "One quick question", ready for the first paint (contextAskInto)
  const [s, L, sub, G, GO] = await Promise.all([stats(), learnerAcross(), store.mode === "cloud" ? mySubscription(store).catch(() => null) : null, journeySummary({ store }).catch(() => null), loadGoals().catch(() => ({ goals: [], progress: {}, unavailable: "x" }))]);
  const blocks = (await ensureReviewBlock(s)).sort((a, b) => a.start_min - b.start_min);
  const [reviews, ahead] = await Promise.all([store.listReviews(400).catch(() => []), store.listBlocks(today(), dayKey(Date.now() + 14 * DAY)).catch(() => [])]);
  const allowance = store.mode === "cloud" ? myAllowance(store).then((u) => u.map((x) => ({ ...x, label: featureLabel(x.feature) }))) : null;
  const site = siteOf(profile.site);
  // level and Momentum as the Journey works them out, so every screen agrees
  const gxp = G ? G.xp : s.xp, mo = G?.momentum || s.momentum;
  const lv = levelOf(gxp), into = gxp - xpForLevel(lv), need = xpForLevel(lv + 1) - xpForLevel(lv);
  const examIn = profile.exam_date ? Math.ceil((new Date(profile.exam_date) - new Date(today())) / DAY) : null;
  const mins = Math.ceil((s.due.length * SEC_PER_CARD) / 60);
  // One answer to "what should I do next?": a misconception first (it spreads), then due reviews
  // (cheap now, expensive later), then whichever topic the Mastery Engine ranks highest.
  const shaky = s.topics.find((t) => t.level === "shaky");
  const top = s.topics.find((t) => t.next.kind !== "done");
  const dueTopics = new Set(s.due.map((c) => `${c.document_id}|${c.topic || "Cards"}`)).size;
  // with no flashcards yet, the most important step across the learner's courses comes first
  const top0 = L?.next?.[0];
  const pick = s.topics.find((t) => t.due > 0);
  const next = !s.cards.length && top0
    ? { t: esc(top0.label), d: esc(top0.why), href: esc(top0.href), cta: "Start" }
    : !s.cards.length
    ? { t: "Add your first notes", d: "Upload a PDF or paste your notes. Gradify turns them into flashcards you can trust.", href: "#/new", cta: "Add notes" }
    : shaky ? { t: `${shaky.next.label}: ${esc(shaky.topic)}`, d: esc(shaky.next.why), href: studyHref(shaky.key), cta: `Start · ${shaky.next.mins} min` }
    // never the whole backlog: one topic, a short set
    : pick
      ? { t: `Next up: ${esc(pick.topic)}`, d: `A short set of ${Math.min(12, pick.due)} ${Math.min(12, pick.due) === 1 ? "card" : "cards"}. One topic at a time is enough.`, href: studyHref(pick.key), cta: `Start · ${Math.max(2, Math.ceil((Math.min(12, pick.due) * SEC_PER_CARD) / 60))} min` }
      : top ? { t: `Next up: ${esc(top.topic)}`, d: esc(top.next.why), href: stepHref(top), cta: top.next.kind === "deepen" ? "Open the deck" : `Start · ${top.next.mins} min` }
      : { t: "You're all caught up", d: "Every topic is mastered and nothing is due. Add the next lecture's notes while it's fresh.", href: "#/new", cta: "Add notes" };
  // Realistic workload: what today needs, against the time you said you have
  const capMins = profile.daily_minutes || 20;
  const fading = s.topics.filter((t) => t.level === "fading");
  const notReady = s.topics.reduce((a, t) => a + t.cards * (1 - t.mastery), 0);
  const needPerDay = examIn > 0 ? Math.ceil((notReady * SEC_PER_CARD * 2.5) / 60 / examIn) : null; // each card needs ~2–3 more answers
  const briefing = [];
  if (s.cards.length) briefing.push({ ico: "clock", c: mins > capMins ? "warn" : "", t: !s.due.length ? "No reviews due today" : mins > capMins ? `${capMins} minutes is enough for today` : `${mins} min of reviews today`, d: mins > capMins ? "Start with the topic above. The rest can wait." : `You said you have ${capMins} min a day.` });
  if (fading.length) briefing.push({ ico: "alert", c: "warn", t: `${fading.length} ${fading.length === 1 ? "topic is" : "topics are"} fading`, d: `${fading.slice(0, 3).map((t) => esc(t.topic)).join(", ")}. You knew ${fading.length === 1 ? "it" : "them"}, but haven't practised recently.`, href: studyHref(fading[0].key), cta: "Review" });
  if (needPerDay != null && s.cards.length) briefing.push({ ico: "calendar", c: needPerDay > capMins ? "risk" : "", t: needPerDay > capMins ? `Exam risk: you need about ${needPerDay} min a day` : `On track for your exam`, d: needPerDay > capMins ? `At ${capMins} min a day you won't reach mastery on everything in ${examIn} days. Add time in Plan, or focus on the topics below.` : `${needPerDay < 5 ? "A few minutes a day" : `About ${needPerDay} min a day`} keeps every topic on course for mastery in ${examIn} days.`, href: needPerDay > capMins ? "#/plan" : null, cta: "Open Plan" });
  const hour = new Date().getHours();
  const courses = L?.courses || [];
  const examCourse = courses.find((c) => c.examDate) || null;
  const cockpitCtx = { s, reviews, blocks: ahead, docs: s.docs, profile, examIn, mins, topicHref, studyHref, allowance, store, onDone: async (b) => { await blockDone(b); rerender(); } };
  const M = await model();
  // course steps from every site; steps from the learner's own notes are already in "what to do next"
  const acrossNext = (L?.next || []).filter((x) => x.site);
  // nothing to revise and no course yet: the welcome card is the whole job, so nothing else competes with it
  const firstRun = !s.cards.length && !courses.length;
  // the widget board: its data (also rebuilt for one widget's refresh: boardData) and the learner's widgets, in order
  const boardD = { m: M, s, G, L, mo, xp: gxp, lv, xpForLevel, heat: heatmap(s.byDay), topicHref, studyHref };
  const boardIds = (Array.isArray(M.intel.widgets) ? M.intel.widgets : DEFAULT_WIDGETS).filter((id) => ACCESS.has("intelligence") || !INTEL_WIDGETS.has(id));
  // the data took a while and the learner has gone elsewhere meanwhile: Today doesn't draw over that screen
  // the welcome's answers put their actions first (kit/app/welcome.js studySetup), with the first chosen course
  const wel = learnerOf(profile).welcome, welcomeCourse = wel?.subjects?.length ? (await loadCatalogue()).find((c) => c.slug === wel.subjects[0]) || null : null;
  const asked = await askP;
  if (mine !== routeSeq) return;
  const X = spineContext({ s, m: M, profile, learner: learnerOf(profile), reviews });
  updateFab(X);
  // a Fallow after a Season: the daily loop rests and the wallet is the main surface (kit/wallet/seasons.js)
  if (X.sn.kind === "fallow") { await renderCards(view, spineCtx(X, { reviews })); return; }
  // Gradify Intelligence: one question at most (kit/intel/state.js), and on Sunday evening the week's insight in the Compass
  const offerNow = firstRun ? null : todayOffer(X, M), sgNow = firstRun ? null : (() => { try { return todaySignals(X, M, { taken: Boolean(offerNow) }); } catch (e) { console.warn("Signals", e); return null; } })();
  const frame = firstRun ? null : framing(Date.now(), { examIn });
  const insightNow = !firstRun && compassTime() ? insightFor(X, reviews) : null;
  // on the phone shell the top of Today is the new one (kit/app/phone-today.js); everything below it is unchanged
  const PT = PHONE_SHELL_LIVE && matchMedia("(max-width: 700px)").matches
    ? await Promise.all([import("./phone-today.js"), import("./phone-style.js")]).then(([t, st]) => { st.phStyle(); return t.phoneTodayHtml({ lv, into, need, due: s.due.length, reviewed: reviews.filter((r) => new Date(r.reviewed_at).toDateString() === new Date().toDateString()).length, topics: s.topics, byDay: s.byDay, next, blocks, courses: LIVE_COURSES, art: heroArt(firstRun ? "path" : mo.n ? "streak" : "cards") }); }).catch(() => "") : "";
  if (PT) queueMicrotask(() => import("./motion.js").then((m) => m.play(view)).catch(() => {}));
  view.innerHTML = `<section class="today">
    ${PT || `<div class="today-head"><div><span class="kicker lo-kicker">${icon("home")}Command Centre · ${fmtDate(Date.now(), { weekday: "long", day: "numeric", month: "long" })}</span>
      <h1>${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}${profile.display_name ? `, ${esc(profile.display_name)}` : ""} <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="sub lo-hello">${s.cards.length ? `${n0(s.cards.length)} flashcards across ${n0(s.docs.length)} study ${s.docs.length === 1 ? "pack" : "packs"}${mo.n ? `<span class="g-pts"> · ${mo.n} of the last ${mo.of} days</span>` : ""}.` : "Nice to have you here."}</p>${frame ? `<p class="small muted lo-frame">${esc(frame)}</p>` : ""}</div>
      ${heroArt(firstRun ? "path" : mo.n ? "streak" : "cards", { cls: "today-art" })}</div>`}
    <div class="ct-slot" data-pane="overview">${continueHtml(continueItems(contInputs(todayBlocks = ahead.filter((b) => b.day === today()))), { appPath: location.pathname })}</div>
    <div id="exam-today" data-pane="overview"></div>
    ${firstRun ? "" : dailyLoopHtml({ s, m: M, ahead, missedCards: missedLately(s.cards, reviews), accuracy: accuracyOf(reviews) })}
    ${!firstRun && compassTime() ? compassCardHtml(X, reviews, insightNow) : ""}
    ${firstRun ? "" : recoveryCardHtml(recoveryNow(X, reviews))}
    ${sgNow?.oneThing ? oneThingHtml(M.prio?.items?.[0]) : ""}
    ${offerHtml(offerNow) || signalsHtml(sgNow)}
    ${sgNow?.microGoal ? microGoalHtml(sgNow.microGoal, sgNow.progress) : ""}
    ${firstRun ? "" : `<a class="panel glass sw-entry" href="#/swipe">${icon("layers")}<span><b>Learn swipe</b><span class="small muted">10 quick items, then it stops. Every answer counts.</span></span></a>`}
    ${microHtml(s)}
    ${setupCardHtml(learnerOf(profile).welcome, welcomeCourse, { icon, esc })}
    ${trialBannerHtml()}
    ${examSeasonCardHtml()}
    ${needsSetup(profile) ? setupNudgeHtml("Your goal and exam date in. A study plan out.") : ""}
    <div id="ctx-ask"></div><div id="drafts-slot"></div><div id="paths-slot"></div>
    ${firstRun ? welcomeHtml(profile.display_name) : ""}
    ${ACCESS.has("calendar") ? notifyAskHtml(M) : ""}
    ${ACCESS.has("intelligence") ? `${briefingHtml(M, { made: M.made || [] })}
    ${catchUpHtml(M) || rescheduleHtml(M)}` : ""}
    ${firstRun ? "" : nextHtml(M)}
    ${firstRun ? "" : plannerHtml(M)}
    ${boardHtml(boardD, boardIds)}
    ${ACCESS.has("intelligence") ? "" : plusPanelHtml("intelligence", { pricing: PRICING, compact: true })}
  </section>`;
  // on the phone each part of Today has its own tab, so choosing one changes what's in front of you
  if (PT) for (const el of view.querySelector(":scope > section").children) el.dataset.pane ||= el.matches(".board") ? "widgets" : el.matches(".pt-more") ? "week" : el.matches(".planner, .plus-lock, .ss-plan") ? "plan" : "overview";
  { const slot = view.querySelector("#exam-today"); if (slot && (profile.site || "Gradify") === "Gradify") Promise.resolve(mountExamToday(slot, store)).catch((e) => console.warn("Exam plan", e)); }
  contextAskInto(view.querySelector("#ctx-ask"), asked).catch(() => {}); draftsInto(view.querySelector("#drafts-slot")).catch(() => {});
  pathsPanel?.stop(); pathsPanel = pathwaysPanel(view.querySelector("#paths-slot"), { here: lastLessonCtx(), store: async () => store });
  wireDailyLoop(view, apctx()); haptic("home");
  wireIntelOffer(view, offerNow, spineCtx(X, { reviews }));
  if (sgNow) wireSignals(view.firstElementChild, { sg: sgNow, intel: () => intelOf(learnerOf(profile)), saveIntel, store, rerender, toast, minutes: M.dailyMinutes }); wireInsight(view, insightNow, spineCtx(X, { reviews }));
  wireProPreview(view.querySelector(".pp-season")?.parentElement, proDeps("today", SEASON_KEY));
  view.querySelector("[data-wb-close]")?.addEventListener("click", (e) => { try { localStorage.setItem(WB_KEY, dayKey(Date.now())); } catch { /* this visit only */ } e.target.closest(".welcome-back")?.remove(); });
  wireCockpit(view, cockpitCtx);
  wirePlanner(view, M);
  wireIntel(view, M, { store, toast, rerender });
  wireAutopilot(view, M, apctx());
  wireTell(view, M, apctx());
  wireNotifyAsk(view, M, apctx());
  wireBoard(view, { ...apctx(), complete, chosen: boardIds, reviewOne, startTimer, reload: boardData }, boardD);
}

// ---------- LifeOS: across every Gradify site ----------
// The learner's courses, flashcard decks and ranked next steps from every site (kit/learning/learner-data.js), read
// through this app's own store. On a sub-site, only that site's courses and steps.
async function learnerAcross() {
  const L = await loadLearner({ store }).catch((e) => { console.warn("LifeOS: couldn't gather courses", e); return null; });
  if (!L) return null;
  if (!SITE) return L;
  const mine = (x) => !x.site || x.site === SITE;
  return { ...L, courses: L.courses.filter(mine), next: L.next.filter(mine) };
}
const PACE = { behind: ["risk", "Behind your exam pace"], tight: ["warn", "Tight for your exam"], "on-track": ["ok", "On track"], ahead: ["ok", "Ahead of pace"], "no-date": ["", "No exam date set"], done: ["ok", "Finished"], past: ["", "Exam date passed"] };
function courseCard(c) {
  const pct = c.written ? Math.round((100 * c.done) / c.written) : 0, [tone, paceLabel] = PACE[c.pace?.status] || ["", ""];
  return `<article class="panel glass course-card">
    <div class="cc-top"><span class="cc-site">${esc(c.site)}</span>${paceLabel ? `<span class="cc-pace ${tone}">${esc(paceLabel)}</span>` : ""}</div>
    <h3>${esc(c.name)}</h3>
    <div class="goal-bar" role="img" aria-label="${c.done} of ${c.written} lessons"><i style="width:${pct}%"></i></div>
    <p class="sub">${c.done} of ${c.written} lessons · ${pct}%${c.dueCards ? ` · ${c.dueCards} flashcards due` : ""}${c.revisit ? ` · ${c.revisit} questions to revisit` : ""}</p>
    <div class="row-actions">${c.next && c.href ? `<a class="btn btn-light lg btn-sm" href="${c.href}#/lesson/${encodeURIComponent(c.next.id)}"><span>Continue: ${esc(c.next.title)}</span></a>` : ""}${c.href ? `<a class="btn btn-ghost lg btn-sm" href="${c.href}"><span>Open course</span></a>` : ""}</div>
  </article>`;
}
function nextList(items) {
  return `<ol class="lo-next">${items.map((x) => `<li><a href="${esc(x.href)}"><span class="lo-site">${esc(x.site || "Your notes")}</span><b>${esc(x.label)}</b><em>${esc(x.why)}</em></a></li>`).join("")}</ol>`;
}
// sites to start with when a learner has no course yet: the built course sites, this learner's own first
function courseFolders(L, n = 12) {
  const started = new Set((L?.courses || []).map((c) => c.slug));
  return Object.entries(LIVE_COURSES).filter(([slug]) => !started.has(slug)).slice(0, n).map(([slug, href], i) =>
    `<a href="${href}" style="--c:${TOOL_HUES[i % TOOL_HUES.length]}"><i aria-hidden="true">${diagram({ nursing: "health", pharmacy: "chemistry", medicine: "biology", veterinary: "biology", dentistry: "health" }[slug] || slug)}</i><b>${esc(slug[0].toUpperCase() + slug.slice(1))}</b></a>`).join("");
}
function proCard(sub) {
  const plan = sub ? describePlan(sub) : null;
  if (plan && plan.plan !== "free") return `<article class="panel glass lo-pro on"><span class="lo-pro-badge"><span class="pro-gem" aria-hidden="true"></span>${plan.plan === "plus" ? "Gradify Pro" : "Gradify Ultra"}</span><p class="sub">${esc(plan.line)}</p><a class="see" href="#/account">Manage</a></article>`;
  return `<article class="panel glass lo-pro"><span class="lo-pro-badge"><span class="pro-gem" aria-hidden="true"></span>${PLUS_ON_SALE ? "Gradify Pro" : "Gradify Pro · opening soon"}</span>
    <h3>Let Gradify run your studying</h3>
    <p class="sub">Smart Plan autopilot, readiness forecasts, exam preparation, calendar sync and every device${PLUS_ON_SALE ? "" : ". Until Pro opens, everything on Gradify is free"}.</p>
    <a class="btn btn-ghost lg btn-sm" href="${PRICING}"><span>See plans</span></a></article>`;
}

// everything waiting for review today, wherever it lives: course flashcards and questions, and decks from notes
function dueHtml(s, courses) {
  const rows = [
    ...courses.filter((c) => c.dueCards || c.revisit).map((c) => ({ label: c.name, site: c.site, n: (c.dueCards || 0) + (c.revisit || 0), what: [c.dueCards ? `${c.dueCards} flashcard${c.dueCards === 1 ? "" : "s"}` : "", c.revisit ? `${c.revisit} question${c.revisit === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · "), href: c.href ? `${c.href}#/review` : "#/learning" })),
    ...(s.due.length ? [{ label: "Your notes", site: "Library", n: s.due.length, what: `${s.due.length} flashcard${s.due.length === 1 ? "" : "s"}`, href: "#/study" }] : []),
  ].sort((a, b) => b.n - a.n);
  const total = rows.reduce((a, r) => a + r.n, 0);
  pushDue(total);   // the Home Screen widget shows this number (kit/native/widget.js; does nothing outside the iPhone app)
  return `<article class="panel glass lo-due"><div class="panel-head"><h3>Due for review</h3><span class="pill-dark">${total ? `${total} today` : "all clear"}</span></div>
    ${rows.length ? `<ul class="lo-courses">${rows.slice(0, 5).map((r) => `<li><a href="${esc(r.href)}"><span><b>${esc(r.label)}</b><em>${esc(r.what)}</em></span><span></span><em>Review</em></a></li>`).join("")}</ul><p class="sub">Reviewing just before you'd forget is what makes learning last.</p>`
      : `<p class="sub">Nothing is due anywhere. Reviews appear here as flashcards and questions come back round.</p>`}
  </article>`;
}

// ---------- Goals ----------
// Goals live in the learner's store (public.goals); their progress is worked out each time from existing records
// (kit/learning/goals.js, kit/learning/goal-data.js), never stored.
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/London"; } catch { return "Europe/London"; } })();
const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
async function loadGoals() {
  let goals = [];
  try { goals = await store.listGoals(); } catch (e) { console.warn("Goals", e?.message); return { goals: [], progress: {}, unavailable: "Goals aren't switched on for Gradify accounts yet, or couldn't be reached. Nothing you've set is lost; try again shortly." }; }
  const data = await goalData(store, goals);
  return { goals, data, progress: Object.fromEntries(goals.map((g) => [g.id, goalProgress(g, data)])) };
}
const areaLabel = (a) => AREAS.find(([k]) => k === a)?.[1] || "Learning";
const courseName = (slug) => (slug ? slug[0].toUpperCase() + slug.slice(1) : "");
function goalSummaryLine(g, p) {
  if (!p.available) return p.note;
  const bits = [];
  if (p.value != null && p.target) bits.push(`${Math.round(p.value * 10) / 10} of ${p.target} ${p.unit || ""}`.trim());
  if (g.metric) bits.push(`${METRICS[`${g.metric.source}:${g.metric.metric}`]?.label.replace(/ \(any site, or one\)/, "")}${g.metric.course ? `: ${courseName(g.metric.course)}` : ""}${g.metric.site ? ` (${g.metric.site})` : ""}, ${{ since_start: "since you set it", week: "this week", month: "this month", all_time: "in total" }[g.metric.period] || ""}`);
  if (p.milestones.total) bits.push(`${p.milestones.done} of ${p.milestones.total} steps`);
  if (p.habit) bits.push(`${p.habit.label}: ${p.habit.hit} of ${p.habit.required} this week`);
  return bits.join(" · ");
}
function habitDots(h) {
  if (!h) return "";
  return `<span class="hb-week" role="img" aria-label="This week: ${h.hit} of ${h.required} days">${h.keys.map((k, i) => `<i class="${h.done.includes(k) ? "on" : ""} ${k === h.today ? "today" : ""}" title="${k}">${DAY_LETTERS[i]}</i>`).join("")}</span>`;
}
function goalCard(g, p, { compact = false } = {}) {
  const pct = p.pct == null ? null : Math.round(p.pct * 100);
  const due = p.daysLeft == null ? "" : p.overdue ? `<span class="gl-due late">${-p.daysLeft} day${p.daysLeft === -1 ? "" : "s"} overdue</span>` : `<span class="gl-due">${p.daysLeft === 0 ? "Due today" : `${p.daysLeft} day${p.daysLeft === 1 ? "" : "s"} left`}</span>`;
  return `<article class="panel glass goal ${g.status} ${p.available ? "" : "unavailable"}" data-goal="${esc(g.id)}">
    <div class="gl-top"><span class="gl-area">${esc(areaLabel(g.area))}${g.site ? ` · ${esc(g.site)}` : ""}</span>${g.pinned ? `<span class="gl-pin">${icon("star")} Pinned</span>` : ""}${g.status === "paused" ? `<span class="gl-pin">Paused</span>` : ""}${due}</div>
    <h3>${esc(g.title)}</h3>
    ${pct != null ? `<div class="goal-bar" role="img" aria-label="${pct}% done"><i style="width:${pct}%"></i></div>` : ""}
    <p class="sub">${esc(goalSummaryLine(g, p))}${pct != null ? ` · ${pct}%` : ""}</p>
    ${habitDots(p.habit)}
    ${compact ? "" : `<div class="row-actions gl-actions">
      ${g.status === "active" && g.target && !g.metric ? `<button type="button" class="btn btn-light lg btn-sm" data-act="plus"><span>+1 ${esc(g.unit || "")}</span></button>` : ""}
      <a class="btn btn-ghost lg btn-sm" href="#/goal/edit/${encodeURIComponent(g.id)}"><span>Edit</span></a>
      ${g.status === "active" ? `<button type="button" class="btn btn-ghost lg btn-sm" data-act="pin"><span>${g.pinned ? "Unpin" : "Pin to Command Centre"}</span></button>
        <button type="button" class="btn btn-ghost lg btn-sm" data-act="pause"><span>Pause</span></button>
        <button type="button" class="btn btn-ghost lg btn-sm" data-act="done"><span>Mark done</span></button>` : ""}
      ${g.status === "paused" ? `<button type="button" class="btn btn-ghost lg btn-sm" data-act="resume"><span>Resume</span></button>` : ""}
      ${g.status === "done" || g.status === "archived" ? `<button type="button" class="btn btn-ghost lg btn-sm" data-act="resume"><span>Make active again</span></button>` : ""}
      ${g.status !== "archived" ? `<button type="button" class="btn btn-ghost lg btn-sm" data-act="archive"><span>Archive</span></button>` : `<button type="button" class="btn btn-ghost lg btn-sm danger" data-act="delete"><span>Delete</span></button>`}
    </div>`}
  </article>`;
}
// one change to a goal, refused if another device saved it first
async function changeGoal(g, patch, done) {
  try { await store.saveGoal({ ...g, ...patch }, { expect: g.updated_at }); if (done) { if (patch.status === "done") complete("Goal complete", { sub: g.title }); else toast(done); } }
  catch (e) { toast(esc(e.conflict ? e.message : `Couldn't save: ${e.message}`)); }
  route();
}
function wireGoalActions(goals) {
  view.querySelectorAll("[data-goal] [data-act]").forEach((b) => b.addEventListener("click", async () => {
    const g = goals.find((x) => x.id === b.closest("[data-goal]").dataset.goal); if (!g) return;
    const act = b.dataset.act;
    if (act === "plus") return changeGoal(g, { manual_value: Number(g.manual_value || 0) + 1 });
    if (act === "pin") return changeGoal(g, { pinned: !g.pinned });
    if (act === "pause") return changeGoal(g, { status: "paused" }, "Paused. It won't show in the Command Centre.");
    if (act === "resume") return changeGoal(g, { status: "active", done_at: null });
    if (act === "done") return changeGoal(g, { status: "done", done_at: new Date().toISOString(), pinned: false }, "Goal complete. Well done.");
    if (act === "archive") return changeGoal(g, { status: "archived", pinned: false }, "Archived.");
    if (act === "delete") { if (!(await confirmDestructive({ title: `Delete "${g.title}"?`, body: "The goal and its progress go for good. (Archive it instead to keep it out of the way.)", confirm: "Delete the goal" }))) return; await store.deleteGoal(g.id); toast("Deleted."); route(); }
  }));
}

async function renderGoals() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const { goals, progress, unavailable } = await loadGoals();
  const by = (st) => goals.filter((g) => g.status === st);
  const active = [...by("active")].sort((a, b) => (b.pinned - a.pinned) || ((progress[a.id].daysLeft ?? 9999) - (progress[b.id].daysLeft ?? 9999)));
  const recent = by("done").sort((a, b) => String(b.done_at).localeCompare(String(a.done_at)));
  view.innerHTML = `<section class="lifeos-page goals-page">
    <div class="deck-head"><div><span class="kicker lo-kicker">${icon("trophy")}My Goals</span><h1>Your goals</h1><p class="sub">Learning, career, skills, health and personal goals. Progress on courses, XP, study days and flashcards updates by itself from what you do on Gradify.</p></div><a class="btn btn-primary lg" href="#/goal/new"><span>+ New goal</span></a></div>
    ${unavailable ? `<article class="panel glass"><h3>Goals aren't available right now</h3><p class="sub">${esc(unavailable)}</p></article>` : ""}
    ${active.length ? `<div class="lo-grid">${active.map((g) => goalCard(g, progress[g.id])).join("")}</div>`
      : `<article class="panel glass lo-empty"><h3>No active goals</h3><p class="sub">Set a goal and link it to what Gradify already tracks, such as lessons in a course, XP each week or days you study, or count something yourself.</p><a class="btn btn-light lg btn-sm" href="#/goal/new"><span>Set a goal</span></a></article>`}
    ${by("paused").length ? `<h2 class="lo-h">Paused</h2><div class="lo-grid">${by("paused").map((g) => goalCard(g, progress[g.id])).join("")}</div>` : ""}
    ${recent.length ? `<h2 class="lo-h">Completed</h2><div class="lo-grid">${recent.map((g) => goalCard(g, progress[g.id])).join("")}</div>` : ""}
    ${by("archived").length ? `<details class="gl-archived"><summary>Archived (${by("archived").length})</summary><div class="lo-grid">${by("archived").map((g) => goalCard(g, progress[g.id])).join("")}</div></details>` : ""}
  </section>`;
  wireGoalActions(goals);
}
routes.goals = renderGoals;

// create or edit one goal
async function renderGoalForm(arg, more = []) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  // #/goal/new, or #/goal/edit/<id> (the id arrives as the route's next part)
  const mode = arg || "new", id = more[0] || "";
  const goals = await store.listGoals().catch(() => []);
  const g = mode === "edit" ? goals.find((x) => x.id === decodeURIComponent(id)) : null;
  if (mode === "edit" && !g) { view.innerHTML = `<article class="panel glass"><h3>That goal isn't here any more</h3><a class="see" href="#/goals">Back to your goals</a></article>`; return; }
  const kind = g ? (g.metric ? "tracked" : g.habit ? "habit" : g.target ? "counted" : "checklist") : "tracked";
  const m = g?.metric || {}, h = g?.habit || {};
  const sites = SITES.filter((x) => x.built);
  view.innerHTML = `<section class="lifeos-page goal-form-page">
    <a class="see" href="#/goals">← Your goals</a>
    <h1>${g ? "Edit goal" : "New goal"}</h1>
    <form class="panel glass setup-form goal-form" id="goal-form" novalidate>
      <label class="wide"><span>Goal</span><input name="title" maxlength="120" required value="${esc(g?.title || "")}" placeholder="e.g. Finish Contract Law, or Run three times a week"></label>
      <label><span>Area</span><select name="area">${AREAS.map(([k, l]) => `<option value="${k}" ${(g?.area || "learning") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label><span>Target date (optional)</span><input type="date" name="target_date" value="${esc(g?.target_date || "")}"></label>
      <fieldset class="wide gf-kind"><legend>How is progress measured?</legend>
        ${[["tracked", "Gradify tracks it", "Lessons, schools or XP in a course, XP across Gradify, study days, or flashcard reviews"], ["counted", "I count it", "Something Gradify can't see, like applications sent or books read"], ["habit", "A habit", "Every day, chosen days, or a number of days a week, from your activity"], ["checklist", "A checklist", "Steps you tick off"]].map(([k, t, d]) => `<label class="gf-opt"><input type="radio" name="kind" value="${k}" ${kind === k ? "checked" : ""}><span><b>${t}</b><em>${d}</em></span></label>`).join("")}
      </fieldset>
      <div class="wide gf-part" data-part="tracked">
        <label><span>What it measures</span><select name="metric">${Object.entries(METRICS).map(([k, d]) => `<option value="${k}" ${`${m.source}:${m.metric}` === k ? "selected" : ""}>${d.label}</option>`).join("")}</select></label>
        <label data-needs="course"><span>Course</span><select name="course">${Object.keys(COURSES).filter((c) => LIVE_COURSES[c] || c === m.course).map((c) => `<option value="${c}" ${m.course === c ? "selected" : ""}>${esc(courseName(c))}</option>`).join("")}</select></label>
        <label data-needs="site"><span>Site (optional)</span><select name="msite"><option value="">Any Gradify site</option>${sites.map((x) => `<option ${m.site === x.n ? "selected" : ""}>${esc(x.n)}</option>`).join("")}</select></label>
        <label><span>Counted</span><select name="period">${PERIODS.map(([k, l]) => `<option value="${k}" ${(m.period || "since_start") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label><span>Target</span><input type="number" name="ttarget" min="1" step="1" value="${g?.metric ? esc(g.target) : ""}" placeholder="e.g. 20"></label>
      </div>
      <div class="wide gf-part" data-part="counted">
        <label><span>Target</span><input type="number" name="ctarget" min="1" step="1" value="${!g?.metric && g?.target ? esc(g.target) : ""}" placeholder="e.g. 3"></label>
        <label><span>Unit</span><input name="unit" maxlength="24" value="${!g?.metric ? esc(g?.unit || "") : ""}" placeholder="e.g. applications"></label>
        <label><span>So far</span><input type="number" name="manual_value" min="0" step="1" value="${esc(g?.manual_value ?? 0)}"></label>
      </div>
      <div class="wide gf-part" data-part="habit">
        <label><span>How often</span><select name="hmode">${HABIT_MODES.map(([k, l]) => `<option value="${k}" ${(h.mode || "per_week") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <fieldset data-needs="weekdays" class="gf-days"><legend>Days</legend>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => `<label><input type="checkbox" name="hday" value="${i + 1}" ${(h.days || []).includes(i + 1) ? "checked" : ""}> ${d}</label>`).join("")}</fieldset>
        <label data-needs="per_week"><span>Days a week</span><input type="number" name="per_week" min="1" max="7" value="${esc(h.per_week || 3)}"></label>
        <label><span>What counts</span><select name="hwhat"><option value="">Any learning on Gradify</option><option value="kind:workout" ${h.kind === "workout" ? "selected" : ""}>A logged workout (SportGradify)</option>${sites.map((x) => `<option value="site:${esc(x.n)}" ${h.site === x.n ? "selected" : ""}>Activity on ${esc(x.n)}</option>`).join("")}</select></label>
      </div>
      <div class="wide gf-steps"><span class="gf-label">Steps (optional for every kind of goal)</span>
        <ul id="gf-steps">${(g?.milestones || []).map((x) => `<li data-id="${esc(x.id)}" data-done="${esc(x.done_at || "")}"><label><input type="checkbox" ${x.done_at ? "checked" : ""}> <input class="gf-step" value="${esc(x.title)}" maxlength="120" aria-label="Step"></label><button type="button" class="icon-btn" data-del aria-label="Remove step">${icon("x")}</button></li>`).join("")}</ul>
        <button type="button" class="btn btn-ghost lg btn-sm" id="gf-add"><span>+ Add a step</span></button></div>
      <p class="sub gf-errors" id="gf-errors" role="alert"></p>
      <div class="wide row-actions"><button class="btn btn-primary lg" type="submit"><span>${g ? "Save goal" : "Create goal"}</span></button><a class="btn btn-ghost lg" href="#/goals"><span>Cancel</span></a></div>
    </form>
  </section>`;
  const form = view.querySelector("#goal-form");
  const show = () => {
    const k = form.kind.value, metric = METRICS[form.metric.value], hm = form.hmode.value;
    form.querySelectorAll(".gf-part").forEach((el) => { el.hidden = el.dataset.part !== k; });
    form.querySelector('[data-needs="course"]').hidden = !metric?.needsCourse;
    form.querySelector('[data-needs="site"]').hidden = form.metric.value !== "activity:days";
    form.querySelector('[data-needs="weekdays"]').hidden = hm !== "weekdays";
    form.querySelector('[data-needs="per_week"]').hidden = hm !== "per_week";
  };
  form.addEventListener("change", show); show();
  // forms that don't get in the way (kit/ui/forms.js): a new goal starts on the course being studied; deadlines have
  // quick dates; the long course list is searchable; what's written is kept as a draft until it's saved
  if (!g) { const ctx = await learningContext(profile, {}, { subjectName: subjectOf }); if (ctx.course?.slug && [...form.course.options].some((o) => o.value === ctx.course.slug)) form.course.value = ctx.course.slug; if (ctx.examDate && !form.target_date.value) form.target_date.placeholder = ctx.examDate; }
  wireDateShortcuts(form.target_date, { kind: "deadline" });
  combobox(form.course, { placeholder: "Type a course" });
  validate(form);
  const stepRow = (t = "") => `<li data-id="" data-done=""><label><input type="checkbox"> <input class="gf-step" value="${esc(t)}" maxlength="120" aria-label="Step"></label><button type="button" class="icon-btn" data-del aria-label="Remove step">${icon("x")}</button></li>`;
  // the checklist steps go into the draft too, through one hidden field, and are rebuilt when it's put back
  form.insertAdjacentHTML("beforeend", `<input type="hidden" name="steps_draft">`);
  const stepsField = form.steps_draft, syncSteps = (e) => { if (e?.target === stepsField) return; stepsField.value = JSON.stringify([...view.querySelectorAll("#gf-steps li")].map((li) => [li.querySelector(".gf-step").value, li.querySelector("input[type=checkbox]").checked, li.dataset.id || "", li.dataset.done || ""])); };
  syncSteps();
  form.addEventListener("input", syncSteps, true); form.addEventListener("change", syncSteps, true); form.addEventListener("click", () => setTimeout(syncSteps), true);
  const restoreSteps = () => {
    let rows; try { rows = JSON.parse(stepsField.value || "null"); } catch { rows = null; }
    if (!Array.isArray(rows)) return;
    const ul = view.querySelector("#gf-steps"); ul.innerHTML = rows.map(() => stepRow()).join("");
    [...ul.children].forEach((li, i) => { const [t, done, id, at] = rows[i]; li.querySelector(".gf-step").value = t || ""; li.querySelector("input[type=checkbox]").checked = Boolean(done); li.dataset.id = id || ""; li.dataset.done = at || ""; });
  };
  const gdraft = autosave(form, `goal:${g ? g.id : "new"}`, { onRestore: () => { restoreSteps(); show(); } });
  view.querySelector("#gf-add").addEventListener("click", () => { view.querySelector("#gf-steps").insertAdjacentHTML("beforeend", stepRow()); view.querySelector("#gf-steps li:last-child .gf-step").focus(); });
  view.querySelector("#gf-steps").addEventListener("click", (e) => { if (e.target.closest("[data-del]")) e.target.closest("li").remove(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const k = form.kind.value, [source, metric] = form.metric.value.split(":");
    const milestones = [...view.querySelectorAll("#gf-steps li")].map((li) => ({ id: li.dataset.id || undefined, title: li.querySelector(".gf-step").value, done_at: li.querySelector("input[type=checkbox]").checked ? (li.dataset.done || new Date().toISOString()) : null }));
    const what = form.hwhat.value;
    const draft = {
      ...(g || {}), id: g?.id, title: form.title.value, area: form.area.value, target_date: form.target_date.value || null, tz: g?.tz || TZ,
      site: k === "tracked" && METRICS[form.metric.value]?.needsCourse ? null : (g?.site ?? null), status: g?.status || "active", pinned: g?.pinned ?? false, milestones,
      metric: k === "tracked" ? { source, metric, course: form.course.value, site: form.msite.value || undefined, period: form.period.value } : null,
      target: k === "tracked" ? form.ttarget.value : k === "counted" ? form.ctarget.value : null,
      unit: k === "counted" ? (form.unit.value.trim() || null) : null,
      manual_value: k === "counted" ? Number(form.manual_value.value || 0) : null,
      habit: k === "habit" ? { mode: form.hmode.value, days: [...form.querySelectorAll("[name=hday]:checked")].map((x) => Number(x.value)), per_week: Number(form.per_week.value), ...(what.startsWith("kind:") ? { kind: what.slice(5) } : what.startsWith("site:") ? { site: what.slice(5) } : {}) } : null,
    };
    const { goal, errors } = validateGoal(draft);
    if (k === "checklist" && !goal.milestones.length) errors.push("Add at least one step.");
    if (errors.length) { view.querySelector("#gf-errors").textContent = errors.join(" "); return; }
    if (goal.metric?.course) goal.site = SITES.find((x) => COURSES[goal.metric.course]?.startsWith(`/${x.n.toLowerCase()}`))?.n || goal.site || null;
    try {
      await store.saveGoal(goal, { expect: g ? g.updated_at : null });
      logEvent({ act: g ? "edited" : "created", href: `${location.pathname}#/goals`, title: goal.title || "A goal", kind: "goal", where: "Path · goal" });
      gdraft.clear(); toast(g ? "Goal saved." : "Goal created."); location.hash = "#/goals";
    } catch (err) { view.querySelector("#gf-errors").textContent = err.conflict ? err.message : `Couldn't save: ${err.message}`; }
  });
}
routes.goal = renderGoalForm;

// the Command Centre's goals: a few in focus, today's habits, and what was finished recently
function goalsPanel({ goals, progress, unavailable }) {
  if (unavailable) return "";
  const focus = focusGoals(goals, progress, 3), done = goals.filter((g) => g.status === "done" && g.done_at && Date.now() - Date.parse(g.done_at) < 14 * DAY);
  const habitsToday = goals.filter((g) => g.status === "active" && progress[g.id]?.habit?.todayRequired && !progress[g.id]?.habit?.todayDone);
  const more = goals.filter((g) => g.status === "active").length - focus.length;
  return `<article class="panel glass lo-goals"><div class="panel-head"><h3>Goals</h3><a class="see" href="#/goals">${more > 0 ? `All goals (${more} more)` : "All goals"}</a></div>
    ${focus.length ? `<div class="lo-goal-list">${focus.map((g) => goalCard(g, progress[g.id], { compact: true })).join("")}</div>`
      : `<p class="sub">No active goals. <a href="#/goal/new">Set one</a>, such as finishing a course by a date or studying four days a week.</p>`}
    ${habitsToday.length ? `<p class="sub lo-hb-today">${icon("flame")} Today: ${habitsToday.map((g) => esc(g.title)).join(", ")}</p>` : ""}
    ${done.length ? `<p class="sub">${icon("check")} Recently completed: ${done.map((g) => esc(g.title)).join(", ")}</p>` : ""}
  </article>`;
}

// ---------- My Learning ----------
async function renderLearning() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const [L, s] = await Promise.all([learnerAcross(), stats()]);
  const courses = L?.courses || [];
  view.innerHTML = `<section class="lifeos-page">
    <header class="lo-head"><span class="kicker">${icon("book")}My Learning</span><h1>Everything you're learning</h1>
      <p class="sub">Your courses on ${SITE ? esc(SITE) : "every Gradify site"} and the flashcards from your own notes, with what to do next in each.</p></header>
    ${L?.next?.length ? `<article class="panel glass"><div class="panel-head"><h3>Do next, across your learning</h3><span class="pill-dark">ranked by what matters most</span></div>${nextList(L.next.slice(0, 5))}</article>` : ""}
    <h2 class="lo-h">Courses</h2>
    ${courses.length ? `<div class="lo-grid">${courses.map(courseCard).join("")}</div>`
      : `<article class="panel glass lo-empty"><h3>No courses started yet</h3><p class="sub">Open any Gradify course and finish a lesson: it appears here with your progress and pace.</p><div class="mini-folders">${courseFolders(L, 12)}</div></article>`}
    <h2 class="lo-h">Flashcards from your notes</h2>
    ${s.cards.length ? `<article class="panel glass"><div class="deck-stats">
        <div><b>${s.docs.length}</b><span>${s.docs.length === 1 ? "deck" : "decks"}</span></div><div><b>${s.cards.length}</b><span>cards</span></div>
        <div><b>${s.learned.length}</b><span>learned</span></div></div>
        <div class="row-actions">${s.due.length ? `<a class="btn btn-light lg btn-sm" href="#/study"><span>${s.due.length > 12 ? "Quick review" : `Review ${s.due.length} due`}</span></a>` : ""}<a class="btn btn-ghost lg btn-sm" href="#/library"><span>Open your library</span></a><a class="btn btn-ghost lg btn-sm" href="#/new"><span>Add notes</span></a></div></article>`
      : `<article class="panel glass lo-empty"><h3>Turn your own notes into flashcards</h3><p class="sub">Paste or upload notes and Gradify makes flashcards, each checked against what you wrote, then schedules your reviews.</p><a class="btn btn-light lg btn-sm" href="#/new"><span>Add notes</span></a></article>`}
    ${courses.length ? `<h2 class="lo-h">More Gradify courses</h2><div class="mini-folders">${courseFolders(L, 12)}</div>` : ""}
  </section>`;
}
routes.learning = renderLearning;

// ---------- Topic: its mastery profile ----------
const pctOf = (v) => `${Math.round(v * 100)}%`;
const levelPill = (level) => `<span class="lvl-pill lvl-${level}">${LEVELS[level].label}</span>`;
const topicHref = (key) => `#/topic/${encodeURIComponent(key)}`;
const studyHref = (key) => `#/study/t:${encodeURIComponent(key)}`;
// where a topic's next step happens: adding questions is on the deck page, everything else is a session
const stepHref = (t) => (t.next.kind === "deepen" ? `#/deck/${t.documentId}` : studyHref(t.key));
// where each dimension's evidence comes from, for a deck of flashcards
const SIX_HOW = {
  ...HOW,
  recognition: "Flashcards don't test this: it comes from multiple-choice questions in Gradify courses.",
  recall: "Answer some of this topic's cards to measure it.",
  explain: "Comes from Explain questions. Add them from this topic's deck, then answer a few.",
  apply: "Comes from Apply questions. Add them from this topic's deck, then answer a few. Gradify won't guess.",
  transfer: "Comes from mixed exams in Gradify courses. Flashcards on their own can't show it.",
  retention: "Measured when you answer a card again a day or more after last seeing it.",
};
async function renderTopic(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const key = decodeURIComponent(arg || "");
  const s = await stats();
  const t = s.topics.find((x) => x.key === key);
  if (!t) { view.innerHTML = `<div class="empty-state panel glass"><h3>Topic not found</h3><p class="sub">It may have been deleted.</p><a class="btn btn-ghost lg" href="#/progress"><span>Back to Progress</span></a></div>`; return; }
  const doc = s.docs.find((d) => d.id === t.documentId);
  const seenAgo = t.lastSeen ? Math.floor((Date.now() - t.lastSeen) / DAY) : null;
  view.innerHTML = `<section class="topic-page">
    <a class="back" href="#/progress">← Progress</a>
    <div class="topic-head">
      <div><span class="kicker">${esc(doc?.title || "Your notes")}</span><h1>${esc(t.topic)}</h1>
        <p class="sub">${levelPill(t.level)} ${LEVELS[t.level].note}</p></div>
      <div class="ring-sm big" aria-label="Mastery ${pctOf(t.mastery)}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="track"/><circle cx="40" cy="40" r="34" class="fill" style="stroke-dasharray:${2 * Math.PI * 34};stroke-dashoffset:${2 * Math.PI * 34 * (1 - t.mastery)}"/></svg><b>${pctOf(t.mastery)}</b><span>mastery</span></div>
    </div>
    <article class="panel glass next-up step-${t.next.kind}" style="--c:${t.next.kind === "misconception" ? "#ff5a4d" : t.next.kind === "review" ? "#ffb44d" : "#4fe0a6"}">
      <span class="kicker">${icon("flame")}Next step${t.next.mins ? ` · about ${t.next.mins} min` : ""}</span>
      <h2>${esc(t.next.label)}</h2><p class="sub">${esc(t.next.why)}</p>
      ${t.next.kind === "done" ? "" : `<a class="btn btn-light lg" href="${stepHref(t)}"><span>${t.next.kind === "deepen" ? "Open the deck" : "Start"}</span></a>`}
    </article>
    <div class="prog-grid">
      <article class="panel glass"><div class="panel-head"><h3>Mastery profile</h3><span class="pill-dark">from your answers</span></div>
        ${sixHtml(t.six, { how: SIX_HOW })}${calibrationHtml(t.six)}${t.next.kind !== "done" && Object.values(t.six.dims).some((v) => v.certainty === "none") ? `<a class="btn btn-primary mx-go" href="${stepHref(t)}"><span>Practise to fill the gaps</span></a>` : ""}
      </article>
      <div class="topic-side">
        ${t.misconceptions.length ? `<article class="panel glass warn-card"><div class="panel-head"><h3>Possible misconceptions</h3></div>
          <p class="sub">You said you knew these, then got them wrong. Check the answer against your notes.</p>
          <ul class="mis-list">${t.misconceptions.map((m) => `<li>${esc(m.front)}</li>`).join("")}</ul></article>` : ""}
        ${t.underconfident >= 3 ? `<article class="panel glass"><h3>You know more than you think</h3><p class="sub">${t.underconfident} times you weren't sure, but got it right. Trust yourself a little more in the exam.</p></article>` : ""}
        <article class="panel glass"><div class="panel-head"><h3>Cards</h3><a class="see" href="#/deck/${t.documentId}">Open deck</a></div>
          <div class="deck-stats two"><div><b>${t.seen}<small>/${t.cards}</small></b><span>tested</span></div><div><b>${t.due}</b><span>due now</span></div>
          <div><b>${t.fresh}</b><span>not started</span></div><div><b>${seenAgo == null ? "–" : seenAgo === 0 ? "Today" : `${seenAgo}d`}</b><span>last practised</span></div></div>
        </article>
        <details class="panel glass how"><summary>How Gradify works this out</summary>
          <p class="sub">Every score comes from your own answers, with recent ones counting more. Recall comes from definition, fill-the-gap and reverse cards; explanation from Explain questions; application from Apply questions. Retention estimates how much you'd remember if tested right now, from when you last saw each card and how long you've been remembering it. Depth measures how long your memory of each card has lasted between reviews: everything looks remembered straight after a session, so mastery only grows as cards survive longer gaps. A topic is mastered only when you've answered every card, each more than once, with recall and retention above 85% and memories lasting a week or more.</p></details>
      </div>
    </div>
  </section>`;
}

// ---------- Progress ----------
// ---------- the spine: the Primary Card Stack, the wallet, Seasons (kit/app/cards-view.js) ----------
const spineCtx = (x, extra = {}) => ({ x, store, toast, rerender, reviews: [], site: SITE, ...extra,
  saveLearner: async (patch) => { await saveLearner(store, patch); profile = await store.getProfile(); },
  // a Fallow pauses the daily loop, notifications included (kit/intel/nudges.js fallowUntil)
  intel: () => intelOf(learnerOf(profile)),
  // an Alter Ego day softens the morning notification too (kit/intel/nudges.js alter)
  setAlter: async (alter) => { const n = intelOf(learnerOf(profile)).notify; if (!n) return; const next = { ...n, alter }; await saveIntel({ notify: next }); if (next.on) await savePrefs(store, next).catch(() => {}); },
  setFallow: async (day) => { const n = intelOf(learnerOf(profile)).notify; if (!n) return; const next = { ...n, fallowUntil: day || null }; await saveIntel({ notify: next }); if (next.on) await savePrefs(store, next).catch(() => {}); } });
async function spineData() {
  const [s, m, events, reviews, attempts, catalogue] = await Promise.all([stats(), model({ autoMove: false }).catch(() => null), store.listEvents?.(800).catch(() => []) ?? [], store.listReviews(2000).catch(() => []),
    store.listAttempts?.(800).catch(() => []) ?? [], loadCatalogue().catch(() => [])]);
  // course slugs to names, so the wallet and credentials say "Law", not "law"
  const names = Object.fromEntries((catalogue || []).map((c) => [c.slug, c.name]));
  return { x: spineContext({ s, m, profile, learner: learnerOf(profile), events, reviews }), reviews, attempts, names };
}
// Your Gradify and its pages: revision, exams, homework, timetable, sleep and next steps (kit/app/student-life.js)
function studentRoute(id) {
  return async () => { const view = routeStage, mine = routeSeq, m = await import("./student-life.js"); if (mine === routeSeq) await m.renderStudentLife(view, id, store); };
}
async function renderCardsRoute() { await studentRoute("cards")(); }
async function renderWalletRoute() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const mine = routeSeq, { x, reviews, attempts, names } = await spineData(); if (mine !== routeSeq) return;
  updateFab(x); await renderWallet(view, spineCtx(x, { reviews, attempts, names }));
  if (location.hash.endsWith("#seasons")) $("#seasons")?.scrollIntoView({ block: "start" });
}
// the support cards (kit/app/support-views.js): Habits, Wellbeing, Fitness, Life Admin
// the social screens, unless the owners have paused the community features (kit/app/community-switch.js)
const social = (draw) => async (view, c) => {
  const { communityOpen, pausedPanel } = await import("./community-switch.js");
  if (await communityOpen(store?.mode === "cloud" ? store.db : null)) return draw(view, c);
  view.innerHTML = `<section class="community-route cm">${pausedPanel()}</section>`;
};
async function renderSupport(draw) {
  const view = routeStage;   // the route's own view, taken before anything loads (see route)
  const mine = routeSeq, { x, reviews, attempts, names } = await spineData(); if (mine !== routeSeq) return;
  updateFab(x); await draw(view, spineCtx(x, { reviews, attempts, names }));
}
async function renderProgress() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const s = await stats();
  const docs = s.docs;
  const forecast = Array.from({ length: 7 }, (_, k) => {
    const end = new Date(today()).getTime() + (k + 1) * DAY;
    const start = k === 0 ? -Infinity : end - DAY;
    return s.cards.filter((c) => { const t = new Date(c.due_at).getTime(); return t >= start && t < end; }).length;
  });
  const fmax = Math.max(1, ...forecast);
  view.innerHTML = `<section class="progress">
    <span class="kicker lo-kicker">${icon("trend")}My Progress</span>
    <h1>Your progress</h1>
    <p class="sub lo-intro">Your activity on every Gradify site, mastery of the topics in your own notes, and below it your level, quests and achievements.</p>
    <p class="share-progress"><button type="button" class="btn btn-ghost btn-sm" id="share-progress">Share my progress (image)</button></p>
    <article class="panel glass"><div class="panel-head"><h3>Your year</h3><span class="pill-dark">${Object.keys(s.byDay).length} active days</span></div><div class="hm-scroll">${heatmap(s.byDay, 52)}</div></article>
    <article class="panel glass tree-panel lo-tree" data-pane="year"><div class="panel-head"><div><h3>Your Gradify Tree</h3><p class="sub">It grows with every lesson, quiz and set of cards.</p></div></div>
      <div class="grow-body"><div class="gd-wrap" id="lo-tree-svg"></div><aside class="grow-side" id="lo-tree-side"></aside></div></article>
    <div class="prog-grid">
      <article class="panel glass"><div class="panel-head"><h3>Mastery by topic</h3><span class="pill-dark">most urgent first</span></div>
        ${s.topics.length ? `<ul class="mastery">${s.topics.map((t) => {
          const d = docs.find((x) => x.id === t.documentId);
          return `<li><a href="${topicHref(t.key)}"><span><b>${esc(t.topic)}</b><em>${esc(d?.title || "")}</em></span><span class="m-mid">${levelPill(t.level)}<span class="goal-bar"><i style="width:${Math.round(t.mastery * 100)}%"></i></span></span><em>${pctOf(t.mastery)}</em></a></li>`;
        }).join("")}</ul>` : `<p class="sub">Add notes to see your topics here.</p>`}
      </article>
      <article class="panel glass"><div class="panel-head"><h3>Reviews due this week</h3></div>
        <div class="forecast">${forecast.map((n, k) => `<div><span>${n}</span><i style="height:${(n / fmax) * 100}%"></i><em>${k === 0 ? "Today" : fmtDate(Date.now() + k * DAY, { weekday: "short" })}</em></div>`).join("")}</div>
      </article>
    </div>
    <section class="dt-board" id="lo-dots" data-pane="year" aria-label="Your year in Gradify"><div class="dt-skel" aria-hidden="true"><i class="t"></i><i class="c"></i><i class="c"></i><i class="c"></i><i class="c"></i></div></section>
    <section class="gj lo-journey" id="lo-journey" aria-label="Level, quests and achievements"><p class="sub">Loading your level, quests and achievements…</p></section>
  </section>`;
  drawMyTree(view, s.acts).catch((e) => console.warn("Tree", e));
  $("#share-progress")?.addEventListener("click", () => progressCard(s, forecast).catch((e) => { console.warn("Share card", e); toast("Couldn't make the image."); }));
  // the Journey (kit/game/journey.js) lives here too, with its own styles, loaded once
  if (!document.querySelector("link[data-game-css]")) document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" data-game-css href="${new URL("../styles/game.css", import.meta.url)}">`);
  mountJourney($("#lo-journey"), { embedded: true, store, dotsEl: $("#lo-dots") }).catch((e) => { console.warn("Journey", e); });
}

// "Share my progress": a 1080×1350 image of the learner's active days, Gradify Tree, top topics by mastery and reviews
// due this week, with a small getgradify.com credit, for a study server, a story or #StudyTok. Made in the browser.
async function progressCard(s, forecast) {
  const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, "#4641ff"); grad.addColorStop(.4, "#f055dd"); grad.addColorStop(.75, "#ff5600"); grad.addColorStop(1, "#ffc002");
  g.fillStyle = "#0b0b0b"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#fff"; g.font = "700 64px Inter, system-ui, sans-serif"; g.fillText("My study progress", 70, 130);
  g.font = "500 36px Inter, system-ui, sans-serif"; g.globalAlpha = .8;
  g.fillText(`${Object.keys(s.byDay).length} active days · ${forecast.reduce((a, b) => a + b, 0)} reviews due this week`, 70, 190); g.globalAlpha = 1;
  // the tree: drawn flat (SVG) off-screen, because on screen it may be the 3D island, which a canvas can't copy
  const { drawTreeFlat } = await import("../lifeos/tree.js"), { sites, bars } = treeData(s.acts), tmp = document.createElement("div");
  let seed = 7; const rand = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  try { drawTreeFlat(tmp, { sites: sites.length ? sites : [{ n: "Gradify", c: "4641ff", act: 0, k: 0, creds: [], leaves: { lesson: 0, flashcard: 0, quiz: 0 } }], bars, rand }); } catch (e) { console.warn("Tree for the card", e); }
  const svg = tmp.querySelector("svg");
  if (svg) {
    // an SVG without its own size draws at zero size, and page CSS doesn't reach the image: size and namespace it
    const copy = svg.cloneNode(true); copy.setAttribute("width", "600"); copy.setAttribute("height", "420"); copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await new Promise((r) => { img.onload = r; img.onerror = r; });
    try { g.drawImage(img, 240, 230, 600, 420); } catch { /* skip the tree */ }
  }
  g.font = "600 40px Inter, system-ui, sans-serif"; g.fillText("Mastery by topic", 70, 730);
  s.topics.slice(0, 5).forEach((t, i) => {
    const y = 790 + i * 92, m = Math.max(0, Math.min(1, (t.mastery ?? 0) > 1 ? t.mastery / 100 : t.mastery ?? 0));
    g.font = "500 32px Inter, system-ui, sans-serif"; g.fillStyle = "#fff"; g.fillText(String(t.topic).slice(0, 34), 70, y);
    g.fillStyle = "rgba(255,255,255,.15)"; g.fillRect(70, y + 18, 940, 18); g.fillStyle = grad; g.fillRect(70, y + 18, 940 * m, 18);
  });
  if (!s.topics.length) { g.font = "500 32px Inter, system-ui, sans-serif"; g.globalAlpha = .7; g.fillText("Just getting started.", 70, 800); g.globalAlpha = 1; }
  g.fillStyle = "#fff"; g.globalAlpha = .6; g.font = "500 30px Inter, system-ui, sans-serif"; g.fillText("getgradify.com · flashcards checked against your notes", 70, H - 60);
  const blob = await new Promise((r) => c.toBlob(r, "image/png")), file = new File([blob], "my-gradify-progress.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: "My study progress" }); return; } catch (e) { if (e?.name === "AbortError") return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
}

// The Gradify Tree (kit/lifeos/tree.js), from the learner's own activity log: a limb per site studied on in the last
// 30 days (or ever, if nothing recent), its leaves filling out with that site's activity; the island's grass is the
// last 60 days; gold fruit for every 500 XP earned on a site.
export function treeData(acts, now = Date.now()) {
  const recent = acts.filter((a) => now - Date.parse(a.at) < 30 * DAY);
  const bySite = new Map();
  for (const a of acts) { const k = a.site || "Gradify"; const r = bySite.get(k) || { act: 0, xp: 0 }; r.xp += a.xp || 0; bySite.set(k, r); }
  // each lesson, flashcard session and quiz in the last 30 days is a leaf on that site's tree (leafKind, learner-data.js)
  for (const a of recent) { const r = bySite.get(a.site || "Gradify"); r.act++; r.leaves ||= { lesson: 0, flashcard: 0, quiz: 0 }; const k = leafKind(a.kind); if (k) r.leaves[k]++; }
  const sites = [...bySite.entries()].sort((p, q) => q[1].act - p[1].act || q[1].xp - p[1].xp).slice(0, 8)
    .map(([n, r]) => ({ n, c: siteOf(n).c, act: r.act, k: Math.min(1, r.act / 36), leaves: r.leaves || { lesson: 0, flashcard: 0, quiz: 0 }, creds: Array.from({ length: Math.min(4, Math.floor(r.xp / 500)) }, (_, i) => ({ site: n, t: `${(i + 1) * 500} XP` })) }));
  const bars = Array.from({ length: 60 }, (_, i) => { const day = new Date(now - (59 - i) * DAY).toDateString(); return acts.filter((a) => new Date(a.at).toDateString() === day).length; });
  return { sites, bars };
}
async function drawMyTree(view, acts) {   // into the Progress opening's own view
  const el = view.querySelector("#lo-tree-svg"); if (!el) return;
  const { gardenHtml } = await import("./garden.js");
  const { sites, bars } = treeData(acts);
  el.innerHTML = gardenHtml(sites.filter((x) => x.act), acts.filter((a) => Date.now() - Date.parse(a.at) < 30 * DAY).length);
  const side = view.querySelector("#lo-tree-side"); if (!side) return;
  const L3 = sites.reduce((a, x) => ({ lesson: a.lesson + x.leaves.lesson, flashcard: a.flashcard + x.leaves.flashcard, quiz: a.quiz + x.leaves.quiz }), { lesson: 0, flashcard: 0, quiz: 0 });
  const leaves = L3.lesson + L3.flashcard + L3.quiz, fruit = sites.reduce((a, x) => a + x.creds.length, 0);
  side.innerHTML = `<div class="grow-stats"><div><b>${leaves}</b><span>lessons, cards and quizzes, 30 days</span></div><div><b>${bars.slice(-7).reduce((x, y) => x + y, 0)}</b><span>activities this week</span></div><div><b>${fruit}</b><span>${fruit === 1 ? "badge" : "badges"} (500 XP each)</span></div></div>`;
}

// ---------- Plan ----------
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// a planned session done (in the calendar or from Today): the tick, the learning event and the XP, as always
async function blockDone(b) {
  complete("Session done", { sub: b.title });
  record(store, { event: "plan_block_done", site: profile.site, detail: { title: String(b.title).slice(0, 120), mins: b.end_min - b.start_min, auto: Boolean(b.auto), start_min: b.start_min } });
  await store.logActivity({ site: profile.site, kind: "block", xp: Math.min(60, Math.round((b.end_min - b.start_min) / 3)), detail: { title: b.title } }).catch(() => {});
}
async function renderPlan(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const s = await stats();
  await ensureReviewBlock(s);
  const M = await model();
  const days = Array.from({ length: 7 }, (_, k) => dayKey(Date.now() + k * DAY));
  const [blocks, ahead, L, goalsAll] = await Promise.all([store.listBlocks(days[0], days[6]), store.listBlocks(days[0], dayKey(Date.now() + 120 * DAY)).catch(() => []), learnerAcross(), store.listGoals().catch(() => [])]);
  const goalDates = goalsAll.filter((g) => g.status === "active" && g.target_date && g.target_date >= days[0]);
  // coming up: the exam date, dated items from notes (exam and deadline blocks), and each course's pace towards it
  const examIn = profile.exam_date ? Math.ceil((new Date(profile.exam_date) - new Date(today())) / DAY) : null;
  const upcoming = [
    ...(examIn != null && examIn >= 0 ? [{ day: profile.exam_date, title: `Exam${profile.site ? ` (${profile.site})` : ""}`, kind: "exam" }] : []),
    ...ahead.filter((b) => b.cal === "exam" || b.cal === "deadline").map((b) => ({ day: b.day, title: b.title, kind: b.cal })),
    ...goalDates.map((g) => ({ day: g.target_date, title: g.title, kind: "goal" })),
  ].sort((a, b) => a.day.localeCompare(b.day)).slice(0, 8);
  const paced = (L?.courses || []).filter((c) => c.examDate && c.pace && !["done", "no-date"].includes(c.pace.status));
  view.innerHTML = `<section class="planner">
    <div class="deck-head"><div><span class="kicker lo-kicker">${icon("calendar")}Smart Plan</span><h1>${ACCESS.has("intelligence") ? "Your plan, worked out for you" : "Your study plan"}</h1><p class="sub">${ACCESS.has("intelligence") ? `Gradify builds each day from what matters most (misconceptions, fading memory, deadlines, due cards and new material) and fits it into your free time, with breaks. <a href="#/intel">Change your hours and energy</a>.` : "Plan your study blocks for the week. With Gradify Pro, Gradify works out the plan for you."}</p></div>${ACCESS.has("intelligence") ? `<button type="button" class="btn btn-primary lg" id="autoplan"><span>Plan my week</span></button>` : ""}</div>
    ${ACCESS.has("intelligence") ? `${catchUpHtml(M) || rescheduleHtml(M)}
    ${tellHtml()}
    ${smartPlanHtml(M, arg)}` : ""}
    ${ACCESS.has("calendar") || M.intel.calendars_retired?.seen === false || M.blocks.some((b) => ["external", "away", "allday", "ext-exam", "ext-deadline"].includes(b.cal)) ? calendarPanelHtml(M) : ""}
    <div id="exam-plan"></div>
    <div class="cal-top">
      <article class="panel glass"><div class="panel-head"><h3>Coming up</h3></div>
        ${upcoming.length ? `<ul class="upcoming">${upcoming.map((u) => { const n = Math.ceil((new Date(u.day) - new Date(today())) / DAY); return `<li class="${u.kind}"><time><b>${new Date(u.day).getDate()}</b>${fmtDate(u.day, { month: "short" })}</time><span><b>${esc(u.title)}</b><em>${u.kind === "exam" ? "Exam" : u.kind === "goal" ? "Goal" : "Deadline"} · ${n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`}</em></span></li>`; }).join("")}</ul>`
          : `<p class="sub">No exams or deadlines yet. Set your exam date in <a href="#/account">Account</a>; dates in notes you add (exams, deadlines) appear here too.</p>`}
        ${paced.length ? `<h4 class="brief-h">Course pace</h4><ul class="upcoming pace">${paced.map((c) => { const [tone, label] = PACE[c.pace.status] || ["", c.pace.status]; return `<li><span><b>${esc(c.name)}</b><em class="${tone}">${esc(label)}${c.pace.needPerDay ? ` · about ${Math.round(c.pace.needPerDay * 10) / 10} lessons a day` : ""}</em></span></li>`; }).join("")}</ul>` : ""}
      </article>
    </div>
    <h2 class="lo-h">Your calendar</h2>
    <form class="panel glass add-block composer" id="add-block" aria-label="Add a study block">
      <div data-draft-note></div>
      <label class="composer-what"><span class="sr-only">What will you study?</span><input name="title" placeholder="What will you study?" required maxlength="80" data-required-msg="Say what you'll study, e.g. Physiology reading" autocomplete="off"></label>
      <div class="composer-when">
        <div class="composer-part"><span class="composer-k">On</span>${segmentedHtml("day", days.map((d, k) => [d, k === 0 ? "Today" : k === 1 ? "Tomorrow" : fmtDate(d, { weekday: "short" })]), days[0], "Day")}<input type="hidden" name="day" value="${days[0]}"></div>
        <div class="composer-part"><label class="composer-k" for="ab-from">At</label><input id="ab-from" type="time" name="from" value="${nextQuarter()}" step="900" required></div>
        <div class="composer-part"><span class="composer-k">For</span>${segmentedHtml("mins", DURATIONS.map(([m]) => [String(m), m < 60 ? `${m} min` : m === 60 ? "1 hr" : "1½ hr"]), String(blockMinutes()), "How long")}<input type="hidden" name="mins" value="${blockMinutes()}"></div>
        <button class="btn btn-primary lg btn-sm composer-go" type="submit"><span>${icon("calendar")} Add to my week</span></button>
      </div>
    </form>
    <div class="pc" id="pcal" aria-label="Your calendar"><p class="sub">Loading your calendar…</p></div>
    ${ACCESS.has("intelligence") ? "" : plusPanelHtml("intelligence", { pricing: PRICING, compact: true })}
    ${ACCESS.has("calendar") ? "" : plusPanelHtml("calendar", { pricing: PRICING, compact: true })}
  </section>`;
  Promise.resolve(mountExamPlan(view.querySelector("#exam-plan"), store)).catch((e) => console.warn("Exam plan", e));
  // Add a block: starts at the next quarter hour for as long as the learner usually studies, named after what they're
  // studying; quick times and lengths; drafts kept; a block made often can be saved as a template (kit/ui/forms.js)
  {
    const form = view.querySelector("#add-block"), toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
    const title = form.querySelector("[name=title]");
    // opened from a lesson's Create › Study plan: the block is already named for it, ready for a day and a time
    { const want = new URLSearchParams(location.hash.split("?")[1] || "").get("title"); if (want) { title.value = want.slice(0, 120); setTimeout(() => form.querySelector("[name=from]")?.focus(), 60); } }
    // the form is wired without waiting (the quick times it adds under "At" would otherwise move the page after its
    // first paint); only the placeholder waits for what the learner is studying
    learningContext(profile, {}, { subjectName: subjectOf }).then((ctx) => { if (ctx.course?.name) title.placeholder = `What will you study? e.g. ${ctx.course.name} revision`; }).catch(() => {});
    // the day and length are segmented choices (the design system's .gx-seg) writing to hidden fields the form submits
    const syncSegs = () => form.querySelectorAll(".gx-seg").forEach((g) => { const v = form.querySelector(`[name=${g.dataset.seg}]`).value; g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v))); });
    wireSegmented(form, (v, name) => { const el = form.querySelector(`[name=${name}]`); el.value = v; el.dispatchEvent(new Event("change", { bubbles: true })); tShort.repaint(); });
    const tShort = wireTimeShortcuts(form.querySelector("[name=from]"), { day: () => form.querySelector("[name=day]").value });
    // a draft from an earlier day may name a day that's gone: it comes back on today, which the day choice then shows
    const keepDay = () => { const d = form.querySelector("[name=day]"); if (!days.includes(d.value)) d.value = days[0]; syncSegs(); };
    const draft = autosave(form, "plan:block", { start: valuesOf(form), onRestore: keepDay });
    templates(form, "plan-block", { omit: ["day"], onApply: syncSegs, describe: (v) => `${v.from} for ${v.mins} minutes` });
    validate(form, {
      // a block has to fit in the day: one starting at 23:59 would last no time at all
      rules: { from: (t) => (t && toMin(t) > 23 * 60 + 45 ? "Choose 23:45 or earlier, so the block fits in the day" : "") },
      onValid: async (v) => {
        if (!days.includes(v.day)) { v.day = days[0]; form.querySelector("[name=day]").value = v.day; syncSegs(); }
        const a = toMin(v.from), b = Math.min(24 * 60 - 1, a + Number(v.mins));
        if (!(b > a)) return;
        await store.saveBlock({ day: v.day, start_min: a, end_min: b, title: String(v.title).trim(), cal: "study" });
        draft.clear();
        logEvent({ act: "created", href: `${location.pathname}#/plan`, title: String(v.title).trim() || "A study block", kind: "block", where: `Smart Plan · ${v.day}` });
        if (view === routeStage) renderPlan();   // only while the plan is still the screen showing
      },
    });
  }
  // the calendar: day, week, month and agenda, drag and drop, editing in place, routines, recovery (kit/app/calendar-view.js)
  {
    const [{ mountCalendar }, { rhythmMap, peakWindow }] = await Promise.all([import("./calendar-view.js"), import("../intel/rhythm.js")]);
    // the learner's best window (Rhythm Map): Gradify's sessions outside it read "Optional review", never missed
    const peak = peakWindow(rhythmMap({ reviews: await store.listReviews(400).catch(() => []) }));
    const subjects = [...new Set([...(L?.courses || []).map((c) => c.name), ...(profile.subjects || [])].filter(Boolean))];
    mountCalendar(view.querySelector("#pcal"), {
      store, toast, complete, rerender, saveIntel, onDone: blockDone, intel: () => intelOf(learnerOf(profile)), items: () => M.prio.items, peak, minutes: M.dailyMinutes, subjects, smart: ACCESS.has("intelligence"), print: { profile, subjects, sites: SITES, extraDates: profile.exam_date ? [{ day: profile.exam_date, title: "Your exam" }] : [] },
      extraDates: [...(profile.exam_date ? [{ day: profile.exam_date, title: `Your exam${profile.site ? ` (${profile.site})` : ""}`, kind: "exam" }] : []), ...goalDates.map((g) => ({ day: g.target_date, title: g.title, kind: "goal" }))],
    }).catch((e) => { console.warn("Calendar", e); view.querySelector("#pcal").innerHTML = `<p class="sub">The calendar couldn't load just now. Your plan is safe: try again in a moment.</p>`; });
  }
  wireSmartPlan(view, M, { store, toast, rerender }, arg);
  wireCalendar(view, M, { store, toast, saveIntel, rerender, complete, intel: () => intelOf(learnerOf(profile)) });
  wireAutopilot(view, M, apctx());
  wireTell(view, M, apctx());
  $("#autoplan")?.addEventListener("click", async (e) => {
    e.currentTarget.disabled = true;
    const made = await planWeek(M, store, s.cards);
    if (made) complete("Week planned", { sub: `${made} ${made === 1 ? "session" : "sessions"} in your free time` });
    else toast("Your week already has Gradify sessions, or no free time is set.");
    if (view === routeStage) renderPlan(arg);
  });
}

// ---------- Account ----------
// ---------- MyGradify: your course (kit/app/academic-views.js) ----------
async function renderMyRoute(arg, more = []) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  await renderMy(arg, more, { view, store, site: SITE || profile.site, toast, profile: () => profile, refresh: async () => { profile = await store.getProfile(); syncMirror(profile); }, rerender: () => route() });
}
let academicFromStart = false;
async function renderAcademicRoute(step) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  await renderAcademic(step, {
    view, store, site: SITE || profile.site, toast,
    profile: () => profile,
    refresh: async () => { profile = await store.getProfile(); syncMirror(profile); },
    rerender: () => route(),
    next: () => (academicFromStart ? "#/new" : "#/my"),
  });
}
async function renderAccount() {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const consentNow = await consent(store).catch(() => null);
  const user = store.mode === "cloud" ? await store.user() : null;
  const s = siteOf(profile.site);
  const hero = await profileHero(store, profile.display_name).catch((e) => { console.warn("Profile", e); return ""; });
  view.innerHTML = `<section class="account">
    <h1>Account</h1>
    <div data-pane="account">${hero}</div>
    <article class="panel glass">
      ${user ? `<div class="panel-head"><div><h3>Signed in</h3><p class="sub">${esc(user.email)} · your notes and progress are saved to your Gradify account.</p></div><button type="button" class="btn btn-ghost lg btn-sm" id="signout"><span>Sign out</span></button></div>
        <form id="newpw" class="signin pw-form" novalidate><label for="newpw-pass">Set or change your password</label><span class="pw-wrap"><input id="newpw-pass" type="password" minlength="8" autocomplete="new-password" aria-describedby="newpw-hint"><button type="button" class="btn btn-ghost btn-sm" id="newpw-show" aria-controls="newpw-pass" aria-pressed="false">Show password</button></span><p class="sub" id="newpw-hint">At least 8 characters. This is also where you land after a password reset email.</p><p class="pw-err" role="alert"></p><button class="btn btn-primary lg btn-sm" type="submit"><span>Save password</span></button></form>`
        : cloudConfigured() ? `<h3>Save your progress to a Gradify account</h3><p class="sub">Sign in to keep your notes on every device and to use Gradify AI. Anything on this device moves across.</p>
          <form id="signin" class="signin"><label class="sr-only" for="email">Email</label><input id="email" type="email" required placeholder="you@example.com" autocomplete="email"><button class="btn btn-primary lg btn-sm" type="submit"><span>Email me a sign-in link</span></button></form>
          <button type="button" class="btn btn-ghost lg btn-sm" id="google" data-web-only><span>Continue with Google</span></button>
          <button type="button" class="btn btn-ghost lg btn-sm" id="apple" data-ios-only><span>Continue with Apple</span></button>
          ${passwordFormHtml("acct", { esc })}`
        : `<h3>Saved on this device</h3><p class="sub">Gradify accounts aren't switched on yet, so your notes and progress are saved in this browser${store.persistent ? "" : " for this visit only (this browser is blocking storage)"}. Export a copy below to keep it safe.</p>`}
    </article>
    ${user ? `<article class="panel glass plan-panel" id="plan-panel" aria-live="polite"><h3>Your plan</h3><p class="sub">Checking your plan…</p></article>` : ""}
    ${academicPanelHtml(learnerOf(profile), { site: SITE || profile.site })}
    <article class="panel glass"><div class="panel-head"><div><h3>Live quiz</h3><p class="sub">Run a quiz from a flashcard set for your class or study group. Everyone joins on their own phone with a code, answers against the clock and sees the leaderboard. No accounts needed to play.</p></div><a class="btn btn-ghost pp-btn" href="#/live">${icon("people")}<span>Host or join</span></a></div></article>
    <article class="panel glass"><div class="panel-head"><div><h3>Classes</h3><p class="sub">Teachers: make a class, set a flashcard set as a task and see who has done it. Students join with a code and a nickname, no account.</p></div><a class="btn btn-ghost pp-btn" href="#/classes">${icon("people")}<span>Your classes</span></a> <a class="btn btn-ghost pp-btn" href="#/class">${icon("book")}<span>My tasks</span></a></div></article>
    <article class="panel glass"><div class="panel-head"><div><h3>AI study tools</h3><p class="sub">Summarise a lecture, predict your exam and plan revision, make a practice exam or a podcast from your notes, and check your notes against your syllabus. A free voice quiz reads your flashcards aloud.</p></div><a class="btn btn-ghost pp-btn" href="#/ai">${icon("sparkles")}<span>Open</span></a></div></article>
    <article class="panel glass"><div class="panel-head"><div><h3>Studio</h3><p class="sub">Colours, app icon, notification sound, widgets on your cards, and a setup to share or remix. All free.</p></div><a class="btn btn-ghost pp-btn" href="#/studio">${icon("palette")}<span>Studio</span></a></div></article>
    ${user && !/^JuniorGradify$/.test(SITE || profile.site || "") ? `<article class="panel glass"><div class="panel-head"><div><h3>Visibility and people</h3><p class="sub">Solo by default. Connect with people you choose by Gradify ID, give props, join a circle. No counts, no rankings, no directory.</p></div><a class="btn btn-ghost pp-btn" href="#/social">${icon("lock")}<span>Visibility</span></a></div></article>` : ""}
    <form class="panel glass setup-form" id="prefs">
      <h3>Your learning</h3>
      <label><span>Goal</span><select name="goal">${GOALS.map((g) => `<option value="${g.id}" ${profile.goal === g.id ? "selected" : ""}>${g.t}</option>`).join("")}</select></label>
      ${SITE ? "" : `<label><span>Subject</span><select name="site">${SITES.map((x) => `<option ${x.n === s.n ? "selected" : ""}>${esc(x.n)}</option>`).join("")}</select></label>`}
      <label data-show-if="goal=exam,qualification"><span>Exam date</span><input type="date" name="exam_date" value="${profile.exam_date || ""}"></label>
      <label data-show-if="level=school"><span>Exam board (optional)</span><select name="board"><option value="">Not sure, or none</option>${Object.entries(BOARD_NAMES).map(([k, n]) => `<option value="${k}" ${learnerOf(profile).board === k ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
      <div class="wide"><span class="gf-label">Your subjects</span><div id="pf-subjects"></div><small class="sub">Every Gradify site you study on. Search, the course switcher and new notes start with these.</small></div>
      <label><span>Daily study time</span><select name="daily_minutes">${[...new Set([10, 20, 25, 30, 45, 60, 90, Number(profile.daily_minutes) || 25])].sort((a, b) => a - b).map((m) => `<option value="${m}" ${(Number(profile.daily_minutes) || 25) === m ? "selected" : ""}>${m} minutes</option>`).join("")}</select></label>
      <label><span>Level</span><select name="level">${[["school", "School"], ["undergraduate", "University"], ["postgraduate", "Postgraduate"], ["professional", "Professional"]].map(([v, l]) => `<option value="${v}" ${profile.level === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label><span>What you already know about ${esc(s.n)}</span><select name="prior">${PRIOR.map(([v, l]) => `<option value="${v}" ${(learnerOf(profile).prior[s.n] || "new") === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      ${prefsFields(learnerOf(profile).prefs)}
      <p class="sub">Every Gradify site uses these: courses pace your plan from your exam date and daily time. Changes save as you make them.${learnerOf(profile).onboarded_at ? "" : ` <a href="#/start">Run set-up</a>`}</p>
      <div class="row-actions" data-form-actions><span id="pf-state" class="gx-fstate"></span></div>
    </form>
    <article class="panel glass" data-pane="prefs"><div class="panel-head"><div><h3>Reading and accessibility</h3><p class="sub">Page size, font, spacing, line length, background tint, contrast, motion, focus mode, read aloud and how long your study blocks are. Each one separately, on every Gradify page.</p></div><button type="button" class="btn btn-light lg btn-sm" id="open-access"><span>Change</span></button></div></article>
    ${hapticsSupported() ? `<article class="panel glass"><div class="panel-head"><div><h3>Haptics</h3><p class="sub">One pattern for each moment: a light rising tap for a right answer, a soft thud for a wrong one, three beats when a session is done. Choose how strong.</p></div><label class="switch"><input type="checkbox" id="haptics" role="switch" ${hapticsOn() ? "checked" : ""}><span class="sw-track lg" aria-hidden="true"><span class="sw-knob"></span></span></label></div>
      <div class="pp-actions" role="radiogroup" aria-label="Haptic strength">${[["soft", "Soft"], ["crisp", "Crisp"], ["warm", "Warm"], ["silent", "Silent"]].map(([v, t]) => `<button type="button" class="btn ${hapticProfile() === v ? "btn-primary" : "btn-ghost"} pp-btn" role="radio" aria-checked="${hapticProfile() === v}" data-hprofile="${v}"><span>${t}</span></button>`).join("")}</div></article>` : ""}
    <div id="notify-slot"></div>
    <article class="panel glass"><h3>Your data</h3><p class="sub">${SITE ? `It's yours. Download or delete everything you've added on ${esc(SITE)}. Your notes on other Gradify sites stay as they are.` : "It's yours. Download everything, or delete it."}</p>
      <div class="row-actions"><button type="button" class="btn btn-light lg btn-sm" id="export"><span>Download my data</span></button><button type="button" class="btn btn-ghost lg btn-sm danger" id="wipe"><span>Delete all my data</span></button>${user ? `<button type="button" class="btn btn-ghost lg btn-sm danger" id="delete-account"><span>Delete my account</span></button>` : ""}</div>${user ? `<p class="sub">Deleting your account removes your sign-in and everything saved to it, and cancels any subscription. It can't be undone.</p>` : ""}</article>
    ${workspaceDataHtml()}
    ${consentPanelHtml(consentNow, esc)}
  </section>`;
  if (user) renderBillingPlan();
  wireAcademicPanel(view, { store, toast, refresh: async () => { profile = await store.getProfile(); syncMirror(profile); }, rerender: () => route() });
  // "Your learning" saves itself a moment after each change, and says so (Saving… → Saved); fields show only when they
  // apply (an exam date with an exam to sit, a board at school); the long subject list is searchable
  {
    const form = $("#prefs"), state = $("#pf-state");
    conditional(form);
    wireDateShortcuts(form.exam_date, { kind: "deadline" });
    if (form.site) combobox(form.site, { placeholder: "Type a subject" });
    let subjects = [...learnerOf(profile).subjects];
    chipSelect($("#pf-subjects"), { options: SITES.filter((x) => x.built).map((x) => [x.n, `${subjectOf(x.n)} (${x.n})`]), value: subjects, label: "Add a subject", placeholder: "Add a subject", onChange: (v) => { subjects = v; queue(); } });
    let t = 0;
    const show = (st) => { state.dataset.state = st; state.innerHTML = st === "saving" ? `${icon("cloud")}<span>Saving…</span>` : st === "saved" ? `${icon("check")}<span>Saved</span>` : st === "failed" ? `${icon("alert")}<span>Couldn't save: try again</span>` : st === "unsaved" ? `<span>Unsaved changes</span>` : ""; };
    const save = async () => {
      const f = new FormData(form), site = SITE || f.get("site");
      show("saving");
      try {
        profile = await store.saveProfile({ goal: f.get("goal"), site, exam_date: f.get("exam_date") || null, daily_minutes: Number(f.get("daily_minutes")), level: f.get("level") });
        const l = learnerOf(profile);
        await saveLearner(store, { subjects: [...new Set([...subjects, site])], prior: { ...l.prior, [site]: f.get("prior") }, prefs: prefsFrom(f), board: f.get("level") === "school" ? (f.get("board") || null) : (l.board || null) });
        profile = await store.getProfile();
        show("saved");
      } catch (err) { console.warn(err); show("failed"); }
    };
    // one save at a time, in order: each reads the form when it runs, so the last one sends what's there now
    let pending = Promise.resolve();
    const saveInOrder = () => (pending = pending.then(save, save));
    const queue = () => { show("unsaved"); clearTimeout(t); t = setTimeout(saveInOrder, 500); };
    form.addEventListener("change", queue);
    form.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(t); saveInOrder(); });
  }
  $("#open-access")?.addEventListener("click", (e) => window.gradifyAccess?.open(e.currentTarget));
  $("#haptics")?.addEventListener("change", (e) => { setHaptics(e.target.checked); haptic("complete"); });
  view.querySelectorAll("[data-hprofile]").forEach((b) => b.addEventListener("click", () => {
    setHapticProfile(b.dataset.hprofile);
    view.querySelectorAll("[data-hprofile]").forEach((x) => { const on = x === b; x.classList.toggle("btn-primary", on); x.classList.toggle("btn-ghost", !on); x.setAttribute("aria-checked", String(on)); });
    haptic("complete");
  }));
  { const nm = { intel: intelOf(learnerOf(profile)), storeMode: store.mode }; const slot = $("#notify-slot"); if (slot) { slot.outerHTML = notifyPanelHtml(nm); wireNotify(view, nm, apctx()); } }
  wireConsent(view, store, toast);
  wireWorkspaceData(view);
  $("#export").addEventListener("click", async () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ ...(await store.exportAll()), quick_notes: exportJots() }, null, 2)], { type: "application/json" }));
    a.download = `gradify-data-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#wipe").addEventListener("click", async () => {
    if (!(await confirmDestructive({ title: "Delete everything?", body: "All your notes, flashcards, review history, plan and progress go for good. Export them first if you might want them.", confirm: "Delete everything" }))) return;
    await store.wipe();
    clearJots();   // quick notes live beside the store, on this device (kit/notes/jot.js)
    profile = await store.getProfile();
    location.hash = "#/start";
  });
  $("#delete-account")?.addEventListener("click", async () => {
    // a subscription bought in the App Store or Google Play can only be cancelled there: deleting the account doesn't stop the charges
    const sub = await mySubscription(store).catch(() => null), via = planOf(sub) !== "free" ? storeOf(sub) : null;
    const storeNote = via ? ` Deleting your account does not cancel your ${via === "apple" ? "App Store" : "Google Play"} subscription: cancel it first in your ${via === "apple" ? "Apple ID subscription settings" : "Google Play subscription settings"}, or you will keep being charged.` : "";
    if (!(await confirmDestructive({ title: "Delete your account?", body: `Your sign-in, notes, flashcards, review history, plan and progress go for good. Download your data first if you might want it.${storeNote}`, confirm: "Delete my account" }))) return;
    try {
      await deleteMyAccount(store);
      clearJots();
      try { await store.signOut(); } catch { /* the account is gone; the sign-in goes with it */ }
      toast("Your account has been deleted.");
      location.hash = "#/start"; location.reload();
    } catch (err) { toast(esc(err.message)); }
  });
  $("#signin")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try { await store.signInWithEmail($("#email").value.trim()); toast("Check your email for a sign-in link."); } catch (err) { toast(esc(err.message)); }
  });
  { const ap = $("#signin")?.closest("article"); if (ap) wirePasswordForm(ap, { store, toast: (m) => toast(esc(m)), onConfirm: (email) => toast(`Check ${esc(email)} to confirm your account, then sign in.`) }); }
  $("#newpw-show")?.addEventListener("click", (e) => { const f = $("#newpw-pass"), on = f.type === "password"; f.type = on ? "text" : "password"; e.currentTarget.setAttribute("aria-pressed", String(on)); e.currentTarget.textContent = on ? "Hide password" : "Show password"; });
  $("#newpw")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = $("#newpw-pass"), err = e.target.querySelector(".pw-err");
    if (f.value.length < 8) { err.textContent = "Choose a password of at least 8 characters."; f.focus(); return; }
    try { await store.updatePassword(f.value); f.value = ""; err.textContent = ""; toast("Password saved."); } catch (x) { err.textContent = x.message; }
  });
  $("#google")?.addEventListener("click", () => store.signInWithGoogle().catch((err) => toast(esc(err.message))));
  $("#apple")?.addEventListener("click", () => store.signInWithApple().catch((err) => toast(esc(err.message))));
  // signing out forgets this device's recent and saved searches too, so the next person on it doesn't see them
  // this device's personal leftovers go first, so the reload that follows sign-out can't leave any behind
  $("#signout")?.addEventListener("click", async () => {
    // Gradify Life is the most personal part: once it's safely in the account, this browser forgets its copy (if
    // anything couldn't sync yet, the copy stays rather than lose it)
    // the next person on this browser must never see this learner's Life: once synced it's forgotten here; changes that
    // couldn't sync are named, and signing out removes them (or stay signed in to keep them); a failed clear stops sign-out
    try {
      // private saves still being encrypted finish first (and Life locks), so every change is counted before the clear
      await import("./life-ui.js").then((m) => m.settleLife()).catch(() => {});
      const st = await import("../data/learner-state.js"); await st.syncNow();
      const left = st.pendingOf("life");
      if (left && !(await confirmDestructive({ title: "Sign out and remove unsynced Life changes?", body: `${left} Life change${left === 1 ? " hasn't" : "s haven't"} reached your account yet (you may be offline). Signing out removes ${left === 1 ? "it" : "them"} from this browser, so nobody else using it can see ${left === 1 ? "it" : "them"}. Stay signed in to keep ${left === 1 ? "it" : "them"} until ${left === 1 ? "it syncs" : "they sync"}.`, confirm: "Sign out and remove" }))) return;
      // no sync may start (or still be running) once the copy is cleared, or it could pull Life straight back in
      const sync = await st.pauseSync();
      try { st.forgetLocal("life"); } catch (x) { sync.resume(); throw x; }
    } catch { toast(esc("Couldn't clear Life from this browser, so you're still signed in. Try again.")); return; }
    // only once sign-out is going ahead: cancelling above keeps drafts and everything else (static imports: nothing to fetch)
    clearSearchMemory(); clearDrafts(); clearPathways(); clearInbox();
    await store.signOut(); location.reload();
  });
}

// The learner's Gradify plan on the Account page: Free, Pro or Ultra, what needs doing, Manage billing, and Gradify AI used
// this month. The subscription row is the learner's own (row-level security); only the billing webhook writes it.
async function renderBillingPlan() {
  const box = $("#plan-panel");
  if (!box) return;
  const pricing = /(^|\.)getgradify\.com$|^localhost/.test(location.hostname) ? "/pricing.html" : "https://getgradify.com/pricing.html";
  let sub, uses = [], access = null;
  try { [sub, uses, access] = await Promise.all([mySubscription(store), myAllowance(store).catch(() => []), aiAccess(store).catch(() => null)]); }
  catch { box.innerHTML = `<h3>Your plan</h3><p class="sub">Your plan couldn't be loaded just now. Your notes and progress aren't affected. <a href="${pricing}">See plans</a></p>`; return; }
  const p = describePlan(sub);
  const tone = { ok: "✓", warn: "!", info: "i" }[p.tone];
  const on = access?.entitled !== false && uses.some((u) => u.enabled);
  // the exam-season line (kit/data/compare.js): the time to the learner's own exam, never a deadline for buying
  const examLine = examSeasonLine(profile.exam_date);
  const usage = uses.length && on
    ? `<ul class="plan-uses">${uses.map((u) => `<li><span>${esc(featureLabel(u.feature))}</span><b>${u.used} of ${u.allowance}</b></li>`).join("")}</ul><p class="sub">Gradify AI used this month${uses[0]?.period_end ? `, resetting on ${new Date(uses[0].period_end).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}` : ""}.</p>`
    : access && !access.entitled ? `<p class="sub">Gradify AI is part of Gradify Pro and Ultra.</p>`
    : `<p class="sub">Gradify AI isn't switched on yet. Your allowance will show here when it is.</p>`;
  // permission and reports (kit/data/ai-access.js). Reports stay open after leaving a paid plan.
  const ai = access ? `<div class="ai-privacy"><p class="sub">${access.consented ? "You've allowed Gradify AI to use your material." : "Gradify AI won't use your material until you allow it."} <a href="/privacy.html#ai">How Gradify uses AI</a></p>
    <div class="row-actions">${access.consented ? `<button type="button" class="btn btn-ghost lg btn-sm" id="ai-withdraw"><span>Withdraw AI permission</span></button>` : access.entitled ? `<button type="button" class="btn btn-ghost lg btn-sm" id="ai-allow"><span>Allow Gradify AI</span></button>` : ""}<button type="button" class="btn btn-ghost lg btn-sm" id="ai-report"><span>Report an AI answer</span></button><button type="button" class="btn btn-ghost lg btn-sm" id="ai-forget"><span>Delete my AI reports</span></button></div></div>` : "";
  box.innerHTML = `<div class="panel-head"><div><h3>Your plan: ${esc(p.title)}</h3><p class="sub plan-line ${p.tone}"><span aria-hidden="true">${tone}</span> ${esc(p.line)}</p></div>
      <div class="row-actions">${p.manage ? `<button type="button" class="btn btn-light lg btn-sm" id="manage-billing"><span>Manage billing</span></button>` : ""}<button type="button" class="btn btn-ghost lg btn-sm" id="restore-purchases" data-restore><span>Restore purchases</span></button><a class="btn btn-ghost lg btn-sm" href="${pricing}"><span>${p.plan === "free" ? "See Gradify Pro" : "See plans"}</span></a></div></div>
    ${p.plan === "free" && PLUS_ON_SALE && examLine ? `<p class="sub plan-exam">${icon("calendar")}${esc(examLine)}</p>` : ""}
    ${usage}${ai}`;
  $("#ai-withdraw")?.addEventListener("click", async () => {
    try { await withdrawConsent(store); toast("Permission withdrawn. Gradify AI won't use your material."); renderBillingPlan(); }
    catch { toast("That couldn't be saved. Please try again."); }
  });
  $("#ai-allow")?.addEventListener("click", async () => { if (await askAiConsent(store)) renderBillingPlan(); });
  $("#ai-report")?.addEventListener("click", () => openAiReport(store));
  $("#ai-forget")?.addEventListener("click", async () => {
    if (!(await confirmDestructive({ title: "Delete your AI reports?", body: "Every rating and report you've sent about AI answers goes for good.", confirm: "Delete them" }))) return;
    try { await deleteMyFeedback(store); toast("Deleted."); } catch { toast("They couldn't be deleted. Please try again."); }
  });
  $("#restore-purchases")?.addEventListener("click", async (e) => {
    const b = e.currentTarget; b.disabled = true; b.querySelector("span").textContent = "Restoring…";
    try { await restorePurchases(store); }
    catch (err) { b.disabled = false; b.querySelector("span").textContent = "Restore purchases"; toast(esc(err.message)); }
  });
  $("#manage-billing")?.addEventListener("click", async (e) => {
    const b = e.currentTarget; b.disabled = true; b.querySelector("span").textContent = "Opening…";
    try { await openPortal(store, `${location.pathname}#/account`); }
    catch (err) { b.disabled = false; b.querySelector("span").textContent = "Manage billing"; toast(esc(err.message)); }
  });
}

// ---------- Earth: the learner's subject as a world, with their real topics and mastery ----------
// Each built Gradify site has a learning map (kit/earth/subject-map.js) that sorts the learner's own topics into the
// subject's areas. Here it's shown inside LifeOS, for the subject they're studying, with a switch between subjects.
async function renderEarth(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const L = await learnerAcross().catch(() => null);
  const mine = [...new Set([profile.site, ...learnerOf(profile).subjects, ...(L?.courses || []).map((c) => c.site)])].map(siteOf).filter((x) => x.built);
  const choice = mine.find((x) => x.n === decodeURIComponent(arg || "")) || mine[0];
  view.innerHTML = `<section class="earth-route">
    <span class="kicker lo-kicker">${icon("globe")}Gradify Earth</span>
    <h1>Your subject, as a world</h1>
    <p class="sub">Each area of ${choice ? esc(choice.n) : "your subject"} is a region and each topic is a pin. Topics from your own notes take the place of the ones they match, lit by your real mastery. Pins you haven't studied yet show example progress, and say so.</p>
    ${mine.length > 1 ? `<div class="seg-chips">${mine.map((x) => `<a class="chip" href="#/earth/${encodeURIComponent(x.n)}"${x === choice ? ' aria-current="page"' : ""}>${esc(x.n)}</a>`).join("")}</div>` : ""}
    ${choice ? `<div class="earth-frame panel glass"><iframe src="${pathOf(choice)}map.html" title="${esc(choice.n)} learning map" loading="lazy"></iframe></div>
      <p class="sub"><a href="${pathOf(choice)}map.html" target="_blank" rel="noopener">Open the map full screen ↗</a></p>`
    : `<article class="panel glass"><h3>No map for this subject yet</h3><p class="sub">Choose a subject with a Gradify site in <a href="#/account">Settings</a> and its world appears here.</p></article>`}
  </section>`;
}
routes.earth = renderEarth;

// ---------- Gradify AI: what it does for you, and how much of this month's allowance is left ----------
async function renderAi(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  const M = await model({ autoMove: false });
  const user = store.mode === "cloud" ? await store.user() : null;
  const uses = user ? await myAllowance(store).catch(() => []) : [];
  const access = user ? await aiAccess(store).catch(() => null) : null;
  const on = uses.filter((u) => u.enabled);
  const docs = await store.listDocuments().catch(() => []);
  const s = siteOf(profile.site);
  const tools = [
    ["upload", "Study packs from messy notes", "Reads handwriting-heavy PDFs, diagrams and scans, and checks every card against what you wrote.", "#/new", "Add notes"],
    ["brain", "Explain and apply questions", "Questions that make you explain why and use an idea on a problem you haven't seen.", docs[0] ? `#/deck/${docs[0].id}` : "#/new", docs[0] ? "Open your latest pack" : "Make a pack first"],
    ["book", "A tutor in every lesson", "Talk a topic through, get questioned like a viva, or ask why something works, grounded in the lesson's notes.", "#/learning", "Go to your courses"],
    ["checklist", "Fix a card", "Regenerate any card that doesn't match your notes, straight from the pack.", docs[0] ? `#/deck/${docs[0].id}` : "#/library", "Open a pack"],
  ];
  view.innerHTML = `<section class="ai-route">
    <span class="kicker lo-kicker">${icon("sparkles")}Gradify AI</span>
    <h1>An assistant that works from your own notes</h1>
    <p class="sub">Gradify AI (Claude) only answers from your notes and Gradify's lessons, so you can check every answer against the source. <a href="/privacy.html#ai">How Gradify uses AI</a></p>
    ${askHtml(arg ? decodeURIComponent(arg) : "")}
    <article class="panel glass ai-allow">
      ${user && access && !access.entitled ? `<h3>Gradify AI is part of Gradify Pro and Ultra</h3><p class="sub">Everything you use on Free stays as it is, including making study packs on this device.</p><a class="btn btn-light lg btn-sm" href="${PRICING}"><span>See plans</span></a>`
      : user ? (on.length ? `<div class="panel-head"><h3>This month</h3><a class="see" href="${PRICING}">Plans</a></div><ul class="plan-uses">${on.map((u) => `<li><span>${esc(featureLabel(u.feature))}</span><b>${u.used} of ${u.allowance}</b></li>`).join("")}</ul>`
        : `<h3>Gradify AI isn't switched on yet</h3><p class="sub">Your allowance will show here when it is. Everything else in Gradify works now.</p>`)
      : `<h3>Sign in to use Gradify AI</h3><p class="sub">It's part of Gradify Pro and Ultra. Your notes and cards on this device move into your account.</p><a class="btn btn-light lg btn-sm" href="#/account"><span>Sign in</span></a>`}
    </article>
    <div class="ai-tools">${tools.map(([ic, t, d, href, cta]) => `<a class="panel glass ai-tool" href="${href}"><span class="ai-ico">${icon(ic)}</span><b>${t}</b><span class="sub">${d}</span><span class="see">${cta} →</span></a>`).join("")}</div>
    <p class="sub">Studying ${esc(s.n)}. Ask Gradify answers from your own evidence in this browser; when you use Gradify AI, the text it needs is sent to Anthropic's Claude API. <a href="/privacy.html#ai">How Gradify uses AI and what it sends</a>.</p>
  </section>`;
  wireAsk(view, M, { store, ai: Boolean(user), signin: store.mode !== "cloud" && cloudConfigured() });
  import("../ui/orb.js").then((m) => m.orb(view.querySelector(".ai-route"), { state: "breathing", size: 64 })).catch(() => {});
}
routes.ai = renderAi;

// ---------- Intelligence, My Knowledge, Revision Centre (kit/app/intel-views.js) ----------
routes.intel = async (arg, more, view) => {
  if (!ACCESS.has("intelligence")) { view.innerHTML = `<section class="intel-page"><div class="deck-head"><div><span class="kicker lo-kicker">${icon("sparkles")}Gradify Intelligence</span><h1>Let Gradify run your studying</h1></div></div>${plusPanelHtml("intelligence", { pricing: PRICING })}${plusPanelHtml("calendar", { pricing: PRICING, compact: true })}</section>`; promptPlus("intelligence", { pricing: PRICING, signedIn: store.mode === "cloud" }); return; }
  const m = await model(); renderIntelPage(view, m, { toast, saveIntel, modes: modesHtml(m) }); view.querySelector(".intel-page .learned")?.insertAdjacentHTML("beforebegin", notifyPanelHtml(m)); mountIntel3(view, m, apctx()); wireAutopilot(view, m, apctx()); wireNotify(view, m, apctx()); };
routes.knowledge = async (arg, more, view) => { const m = await model({ autoMove: false }); renderKnowledgePage(view, m, { courses: m.L?.courses || [] }); };
routes.revise = async (arg, more, view) => { const m = await model({ autoMove: false }); renderRevisePage(view, m, arg); view.querySelector(".revise-page .seg-chips")?.insertAdjacentHTML("beforebegin", mistakesHtml() + decomposeHtml()); wireDecompose(view, m, apctx()); };

// ---------- Community (kit/app/community.js): chats, study groups, friends' and school leaderboards, tutors, mentors, internships ----------
let catalogueP = null;
async function renderCommunity(arg) {
  const view = routeStage;   // this screen's own view: stands in for the page only while it's the latest (see route)
  const $ = (sel, el = view) => el.querySelector(sel);   // its own elements only: an opening that a newer one replaced never wires the newer one's
  catalogueP ||= fetch(new URL("../api/v1/catalogue.json", import.meta.url)).then((r) => r.json()).catch(() => ({ courses: [] }));
  const [{ renderCommunity: draw }, cat] = await Promise.all([import("./community.js"), catalogueP]);
  const courses = (cat.courses || []).map((c) => ({ slug: c.slug, name: c.name, site: c.site }));
  // the subjects this learner studies: their site's courses, and any course they've started on this device
  const started = courses.filter((c) => { try { return localStorage.getItem(`gradify.course.${c.slug}`); } catch { return false; } }).map((c) => c.slug);
  const subjects = [...new Set([...courses.filter((c) => profile.site && c.site === profile.site).map((c) => c.slug), ...started])];
  await draw({ view, store, toast, courses, subjects, appProfile: profile }, arg);
  view.querySelector(".community-route")?.insertAdjacentHTML("beforeend", sharePanel());
  wireSharePanel(view);
}
routes.community = renderCommunity;
routes.history = (arg, more, view) => renderHistory(view, { toast });
// Search (kit/search/view.js): everything in Gradify and everything of the learner's, grouped, filtered and previewed
routes.search = async (arg, more, view) => { await (await import("../search/view.js")).renderSearch(view, { store: async () => store, app: location.pathname, site: SITE || null, toast,
  screens: allScreens(SECTIONS, SETTINGS), actions: appActions() });
  // came from a topic in the stream: one tap back to the club tab you were on
  try { const b = JSON.parse(sessionStorage.getItem("gradify.back") || "null"); if (b && Date.now() - b.at < 18e5 && /^#\/community\/stream/.test(b.href) && !view.querySelector(".back-chip")) { const a = document.createElement("a"); a.className = "back-chip"; a.href = b.href; a.textContent = `← ${b.label}`; a.addEventListener("click", () => sessionStorage.removeItem("gradify.back")); view.prepend(a); } } catch { /* fine */ } };
// Import flashcards (kit/app/import-view.js): preview, column matching, duplicates, progress, resume, confirmation
routes.import = async (arg, more, view) => (await import("./import-view.js")).renderImport(view, { store, toast, site: profile.site || SITE || "Gradify", subject: (await learningContext(profile, {}, { subjectName: subjectOf })).course?.name || "" });
routes.collections = (arg, more, view) => renderCollections(view, arg, { toast, more, store: async () => store, restorePack });
// Settings › Your data: the learner's workspace record (kit/data/learner-state.js), what's in it, a copy of it, and
// removing it from every device. Not content: notes, cards and progress are listed and deleted above.
const STATE_NAMES = { pin: "pins", tab: "workspace tabs", activity: "history lines", link: "links between resources", collection: "collections", collitem: "items in collections", note: "notes on resources", mistake: "mistakes to revisit", sched: "scheduled resources" };
function workspaceDataHtml() {
  const counts = [...SYNCED].map((k) => [k, stateList(k).length]).filter(([, n]) => n);
  return `<article class="panel glass" data-pane="data" id="ws-data"><h3>Your workspace record</h3>
    <p class="sub">What Gradify keeps so it can pick up where you left off: ${counts.length ? counts.map(([k, n]) => `${n} ${STATE_NAMES[k]}`).join(", ") : "nothing yet"}. Signed in, it's kept in your account so it's the same on every device; it holds titles, places and states, never the content of your notes or answers.</p>
    <div class="row-actions"><button type="button" class="btn btn-light lg btn-sm" id="ws-export"><span>Download it</span></button><button type="button" class="btn btn-ghost lg btn-sm danger" id="ws-clear"><span>Clear it everywhere</span></button></div></article>`;
}
function wireWorkspaceData(view) {   // the caller's own view
  view.querySelector("#ws-export")?.addEventListener("click", () => {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([JSON.stringify(exportState(), null, 2)], { type: "application/json" })), download: "gradify-workspace.json" });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  view.querySelector("#ws-clear")?.addEventListener("click", async () => {
    if (!(await confirmDestructive({ title: "Clear your workspace on every device?", body: "Your pins, workspace tabs, history, links, collections, notes on resources and mistakes to revisit go. Your notes, flashcards, plan and progress aren't affected.", confirm: "Clear my workspace" }))) return;
    stateBatch((b) => { for (const k of SYNCED) for (const e of stateList(k)) b.del(k, e.key); });
    toast("Workspace record cleared."); route();
  });
}
// mistakes from every course (kit/data/links.js), by the lesson that teaches them, on the Revision Centre's queue
function mistakesHtml() {
  const groups = mistakesByLesson(mistakes()); if (!groups.length) return "";
  const n = groups.reduce((a, g) => a + g.items.length, 0);
  return `<article class="panel glass r-mist"><div class="panel-head"><div><h3>${icon("alert")} Mistakes to revisit</h3><p class="sub">${n} question${n === 1 ? "" : "s"} you got wrong in your courses and haven't got right since. Each goes when you answer it correctly.</p></div></div>
    <ul class="r-mistl">${groups.slice(0, 8).map((g) => `<li><a href="${esc(g.items[0].href || g.lesson?.href || "#")}"><b>${esc(g.lesson?.title || "A lesson")}</b><small>${g.items.length} question${g.items.length === 1 ? "" : "s"} · ${esc(g.lesson?.sub || "")}</small></a></li>`).join("")}</ul></article>`;
}
routes.session = (arg, more, view) => renderSession({ view, store, toast });
// Gradify Life (kit/app/life-views.js): loaded the first time a Life screen opens, so studying stays as fast as it was
for (const name of LIFE_SCREENS) {
  routes[name] = async (arg, more = [], view = routeStage) => (await import("./life-views.js")).renderLife(name, arg, more, { view, store, toast, rerender });
}
// Life's reminders and deadlines reach the notification centre on any screen, once Life is set up (and every 10 minutes)
const lifeNotices = async () => { try { const st = await import("../data/learner-state.js"); if (!st.get("life", "_set")?.setup) return; const [{ lifeContext }, { refreshNotices }] = await Promise.all([import("./life-ui.js"), import("./life-tools.js")]); refreshNotices(lifeContext({ store, toast, rerender })); } catch { /* Life not used */ } };
setTimeout(lifeNotices, 4000); setInterval(lifeNotices, 10 * 60e3);
routes.curriculum = async (arg, more, view) => (await import("./curriculum-views.js")).renderCurriculum({ view, store, toast, profile: await store.getProfile() });

// ---------- Free on a second device ----------
function showDeviceBanner(cloud, device) {
  const when = (iso) => new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const can = !device.canSwitchAt || new Date(device.canSwitchAt) <= new Date();
  view.insertAdjacentHTML("beforebegin", `<aside class="device-banner panel glass" role="status">
    <div><b>You're studying on another device.</b> <span class="sub">Gradify Free studies on one device at a time. Everything you've made is safe and you can look at it here, but changes are saved only on your study device.</span></div>
    <div class="row-actions">${can ? `<button class="btn btn-light btn-sm" id="device-here" type="button"><span>Study on this device instead</span></button>` : `<span class="sub">You can move here from ${esc(when(device.canSwitchAt))}.</span>`}
      <a class="btn btn-ghost btn-sm" href="${PRICING}"><span>Every device with Pro</span></a></div>
  </aside>`);
  $("#device-here")?.addEventListener("click", async (e) => {
    e.currentTarget.disabled = true;
    try { await switchDevice(cloud); location.reload(); }
    catch (err) { e.currentTarget.disabled = false; toast(err.message === "too_soon" ? `You can move here from ${esc(when(err.canSwitchAt))}.` : esc(err.message)); }
  });
}

// ---------- Start ----------
// a network step that takes too long is treated as failed, so a slow or unreachable server never leaves a blank screen
const within = (p, ms, what) => Promise.race([Promise.resolve(p), new Promise((_, no) => setTimeout(() => no(new Error(`${what} took too long`)), ms))]);
async function boot() {
  try { await start(); }
  catch (e) {
    // the account couldn't be reached or read: open on this device rather than show nothing, and say so
    console.error("Gradify couldn't open your account", e);
    try {
      store = new LocalStore(); ACCESS = await access(store); profile = await store.getProfile();
      $("#mode").innerHTML = `${icon("lock")}<span>On this device</span>`;
      view.insertAdjacentHTML("beforebegin", `<aside class="device-banner panel glass" role="status"><div><b>Couldn't reach your account just now.</b> <span class="sub">You're on this device's copy. Nothing in your account is lost.</span></div><div class="row-actions"><button class="btn btn-light btn-sm" type="button" id="boot-retry"><span>Try again</span></button></div></aside>`);
      $("#boot-retry")?.addEventListener("click", () => location.reload());
      markLocks();
      addEventListener("hashchange", route);
      route();
    } catch (e2) {
      console.error(e2);
      view.innerHTML = `<div class="panel glass"><h3>Gradify couldn't start</h3><p class="sub">${esc(e2.message || String(e2))}</p><button class="btn btn-light btn-sm" type="button" data-reload><span>Try again</span></button></div>`;
      view.querySelector("[data-reload]").addEventListener("click", () => location.reload());
    }
  }
}
async function start() {
  const local = new LocalStore();
  const cloud = await within(CloudStore.create(), 10000, "Connecting");
  const user = cloud ? await within(cloud.user(), 12000, "Signing in") : null;
  // signed out, the Supabase client isn't downloaded until someone starts signing in (kit/data/store.js)
  let cloudP = null;
  const signIn = () => (cloudP ||= (cloud ? Promise.resolve(cloud) : CloudStore.create({ load: true })).then((c) => {
    if (c) { if (c !== cloud) c.onAuth((u) => { if (u) location.reload(); }); return c; }   // signed in: reload into the account
    cloudP = null;   // let the next try load it again
    throw new Error("Couldn't reach sign-in. Check your connection and try again.");
  }));
  store = user ? cloud : (cloudConfigured() ? Object.assign(local, { signInWithEmail: (e) => signIn().then((c) => c.signInWithEmail(e)), signInWithGoogle: () => signIn().then((c) => c.signInWithGoogle()), signInWithApple: () => signIn().then((c) => c.signInWithApple()), signUpWithPassword: (e, p) => signIn().then((c) => c.signUpWithPassword(e, p)), signInWithPassword: (e, p) => signIn().then((c) => c.signInWithPassword(e, p)), resetPassword: (e) => signIn().then((c) => c.resetPassword(e)) }) : local);
  // Free studies on one active device: on any other, everything stays readable and nothing is changed (kit/data/plan.js)
  const device = user ? await within(deviceStatus(cloud), 8000, "Checking this device").catch(() => ({ active: true })) : { active: true };
  if (user && device.active && local.hasData() && !localStorage.getItem(`gradify.moved.${user.id}`)) {
    try {
      // goals move on their own (below); any not moved yet must survive this wipe
      const keep = await local.listGoals();
      await cloud.importLocal(local); localStorage.setItem(`gradify.moved.${user.id}`, "1"); await local.wipe();
      for (const g of keep) await local.saveGoal(g);
      toast("Moved your notes and progress from this device into your account.");
    }
    catch (e) { console.error(e); toast("Couldn't move this device's data into your account. It's still saved here."); }
  }
  // goals made on this device move into the account; retried on every signed-in visit until they're all there
  if (user) { try { const r = await cloud.moveGoals(local); if (r.moved) toast(`Moved ${r.moved} goal${r.moved === 1 ? "" : "s"} from this device into your account.`); } catch (e) { console.warn("Goals stay on this device for now", e?.message); } }
  // someone who chose "Sign in to get Gradify Pro" on the pricing page goes straight back to pay (set by pricing.html; one hop, same-site paths only)
  if (user) { try { const back = localStorage.getItem("gradify.after-signin"); if (back) { localStorage.removeItem("gradify.after-signin"); if (/^\/[a-z0-9\-./]*$/i.test(back) && !back.startsWith("//")) { location.replace(back); return; } } } catch { /* storage blocked */ } }
  if (user) recordFirstTouch(cloud.db, user).then(() => recordSavePrompt(cloud.db, user));
  if (user) claimIfReferred(cloud, user).catch(() => {});   // a friend's invite link (kit/data/referrals.js)
  // the learner's record (pins, tabs, history, links, collections…) syncs with the account (kit/data/learner-state.js)
  if (user) attachAccount(cloud).catch(() => {});
  // another account (or none) on this device: the last one's pathways and notifications go
  if (bindPathways(user?.id || null)) clearInbox();
  cloud?.onAuth((u) => { if (Boolean(u) !== Boolean(user)) location.reload(); });
  // on a sub-site, the app only sees that site's notes and progress
  if (SITE) { store = scopeToSite(store, SITE); picks.site = SITE; }
  if (!device.active) { store = readOnly(store, "You're on Free, which studies on one device. Move your studying here, or get Gradify Pro to study on every device."); showDeviceBanner(cloud, device); }
  ACCESS = await within(access(store), 8000, "Checking your plan").catch(() => ({ plan: "free", enforced: false, has: () => true }));
  profile = await within(store.getProfile(), 12000, "Loading your profile");
  markLocks();
  sendOrKeep(async () => store).catch(() => {});   // reports and feedback that waited on this device
  syncMirror(profile);   // the account's settings, for every site in this browser
  import("../core/studying.js").then((m) => m.syncStudying(store)).catch(() => {});   // "Your courses", on every device
  // calendar links saved before November 2026 are removed from the account and this browser (a feed link works like
  // a password); events already imported from them stay in the plan, and the calendar panel says so once
  {
    const { retiredIntel } = await import("../intel/calsync.js");
    const next = retiredIntel(learnerOf(profile).intel);
    if (next) { await saveLearner(store, { intel: next }).catch((e) => console.warn("Calendar links not removed yet", e?.message)); profile = await store.getProfile(); }
  }
  // arriving from a site card on getgradify.com: "Study MedGradify in Gradify"
  const fromSite = SITE ? null : new URLSearchParams(location.search).get("site");
  if (fromSite && SITES.some((x) => x.n === fromSite)) {
    picks.site = fromSite;
    if (profile.goal && profile.site !== fromSite) { profile = await store.saveProfile({ site: fromSite }); toast(`Switched to ${esc(fromSite)}.`); }
    history.replaceState(null, "", location.pathname + location.hash);
  }
  // a sub-site's own name and icon in the top bar
  if (SITE) {
    const s = siteOf(SITE), brand = $(".brand");
    if (brand) brand.dataset.sub = "1";
    if (brand) brand.innerHTML = `<span class="icon" style="--c:#${s.c};--tile:${tile(s.c)};--ink:${ink(s.c)}">${icon(s.i)}</span>${nameHtml(s)}`;
    document.title = SITE;
  }
  $("#mode").innerHTML = user ? `${icon("check")}<span>${esc(user.email)}</span>` : `${icon("lock")}<span>On this device</span>`;
  addEventListener("hashchange", route);
  route();
  // a returning learner is offered the Gradify app on the App Store (once the listing is live; dismissing it keeps it away for three weeks)
  if (countVisit() >= 2) setTimeout(() => offerInstall(), 6000);
}
boot();
