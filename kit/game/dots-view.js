// Your year in Gradify, on the Journey page (journey.html) and the first tab of Progress in the app. Four views under
// one segmented control, and one Share action:
//   Year    every tracker the learner keeps, as a two-column grid of widgets, each in its own colour with its headline
//           figure, its last twelve weeks and a + to log today; tap one to zoom into its year (the headline number,
//           three stats, and the year as a ribbon, a month a row)
//   Week    the Lock-In Receipt
//   Topics  each unit of a course as a row of segments, one per lesson: done, started, not yet
//   Grade   the mark needed on the final
// Trackers: learning ones fill themselves in; logged ones (study hours, rate my day, sleep, period, water…) are
// tapped in; the learner can make their own (yes/no or a 1–4 scale), give any tracker its own colour, and choose
// which are on the grid. Their own habits from the habits board show up too.
// Share opens a small studio (kit/game/share-card.js): swipe between layouts (Tracker, Life grid, Milestone,
// Receipt, Topics, Grade), Story or Post, Obsidian / Paper / Tinted, and Hide numbers, on by default for private
// trackers (period, mood, did I cry).
// Everything is kept on this device ("gradify.dots"); own habits are read from the habits board's "gradify.habits".
// The numbers are in kit/game/dots.js.
//
//   mountDots(el, { events, courses, now })
import { TRACKERS, PALETTE, SURFACES, BOARD_THEMES, DEFAULT_SURFACE, DEFAULT_STACK, CUSTOM_ICONS, MONTH_NAMES, WEEKDAYS, SOURCE_NAMES, ROW_HUES, dayValues, levelOf, colourOf, summaryLine, headline, caption, milestone,
  customTracker, hueOf, themeFor, NOT_DONE, yearGrid, yearStats, monthStats, monthGrid, weekdayPattern, checkIn, weeklyPace, weeklyRest, weeksGrid, yearsWith, setLog, sourceOf, weekReceipt, gradeNeeded, courseMastery, topCourse, restoreLog, sampleYear, weekPair, compareWeeks, reviewMonth, monthReview, checkInStreak, trackerLevel, LEVELS, weekQuests, trophies, useFreezes, dotXP, MAX_FREEZES, comebacks, yearInDots, weekDays, SLIP_XP } from "./dots.js";
import { readFeed, onDots } from "./dots-bridge.js";
import { toast as uiToast } from "../ui/feedback.js";
import { esc } from "../core/text.js";
import { icon, ICONS } from "../core/icons.js";
import { glassSymbol } from "../core/glass-icons.js";
import { pausedDays, pauseFor, examWeek, pauseOn, PAUSE_KINDS, floorOf, chainOrder, chainLoops, combos, COMBO_XP, burnout, rescueLine } from "./kind.js";
import { compareDays, compareLine } from "./collect.js";
import { archetype, restState, comebacksOf, rarityOf, RARITY_NAMES, closeLine, windowRace, ghostWindow, raceLine, milestoneDays, bounceBack, dotStyleOf, lineupWeek } from "./collect.js";
import { hybridBadges, blockOf } from "./stream.js";
import { sealCapsule, capsuleState, capsuleDays, capsuleSuggestions, opensIn, CAPSULE_MAX, orbitOf, orbitSvg, stackLift, stackLine, ringsSvg } from "./story-more.js";
import { rhythmOf, rhythmLine, rhythmSvg, hourName, newSkill, dueSkills, checkSkill, skillLine, SKILL_STEPS, runwayOf, dailyMin, resetDue, weekOf, topThree, isMorning, briefOf, weekReview, dayEffort, effortLevel } from "./rhythm.js";
import { TRAINS, trainState, clock, hoursFor, chime, LAYERS, mixer, mixOf, bindSwipes, bindLoupe, bindPeek } from "./tactile.js";
import { sessionAt } from "./rivals.js";
import { focusSeries, areaPath, insightDays, dayPulse, rollingConsistency, calendarFinds, focusFriction } from "./lifeos.js";
import { suggestEnergy, staleTasks, bringTask, taskToMilestone, closingTime, capsuleOf, postcardDays } from "./lifeos.js";
import { newGoal, goalProgress, goalVelocity, goalRing, newTask, tasksOn, canAddTask, toggleTask, carryTasks, pruneTasks, MAX_TASKS, BUCKETS, bucketNow, bucketed, cleanPage, pageEmpty, PAGE_LIMITS, refIndex, linkRefs, mentionMatches, cleanCue, cueLine, voteLine, IDENTITY_IDEAS, CONTEXT_TAGS, leadInsights, BLUEPRINTS, applyBlueprint, weekStart, newProject, addMilestone, toggleMilestone, markMoved, projectStrip, reviewOf, reviewTitle, reviewsDue, vaultMarkdown, icsOf, icsBlocks, clockOf, fuzzy, parseDay, nextActionHint, setNext, markMovedNote, movedNote, lastMoved, weakDay, rescuePlans, rescueToday, WEEKDAYS as DAY_NAMES, topicHub, blueprintFrom, encodeBlueprint, decodeBlueprint, applyAnyBlueprint, dayLoad, flashback, skipLine, quickParse, snapValue, proofOf, PROOF_XP, ENERGY, energyToday, energyOrder, cleanHandoff, handoffDue, MARKS, cleanMark } from "./lifeos.js";
import { shareable, AUDIENCES, postFor, cardHtml, streamCss, clubFor, CLUBS, levelTitle, ghostPace, ghostLine, lifeShape } from "./stream.js";

const KEY = "gradify.dots";
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode: lasts this visit */ } };
// Today is for doing (today's check-in and the week's quests); Story is for looking back (the year in dots, notes,
// every tracker, the trophies)
const TABS = [["today", "Today"], ["story", "Story"], ["life", "Life"], ["week", "Week"], ["topics", "Topics"], ["grade", "Grade"]];
const fmt = (n) => Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1 });
const longDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const DAY = 864e5;
const at12 = (d) => new Date(`${d}T12:00:00`).getTime();
const keyOf = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// one snackbar for the whole board: each new message (and its Undo) takes the place of the last instead of stacking
const toast = (m, o = {}) => uiToast(m, { ...(o.undo ? {} : { timeout: 2800 }), ...o, key: "dt" });

export function mountDots(el, { events = [], courses = [], now = () => Date.now(), dock = false } = {}) {
  if (!el) return;
  let D = { surface: DEFAULT_SURFACE, tab: "today", zoom: null, colours: {}, pinned: DEFAULT_STACK, custom: [], logs: {}, grade: { current: 62, weight: 40, target: 70, subject: "" }, week: 0, share: {}, ...read(KEY) };
  // the board follows the site's light or dark mode ("auto": Clean or Obsidian) until a theme is picked. Once, boards
  // saved before Clean existed move to auto: they only ever had Obsidian because it was the default.
  if (!D.look2) { D.surface = "auto"; D.look2 = 1; }
  if (D.surface !== "auto" && !SURFACES[D.surface]) D.surface = "auto";
  // "my day ends at 3am": until then, logs, wins and tasks land on the day before (a late night is still that day)
  { const base = now; now = () => { const t = base(), h = new Date(t).getHours(), cut = Number(D.dayEnds) || 0; if (!cut || h >= cut) return t; const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime() - 60e3; }; }
  if (D.tab === "year") D.tab = D.zoom ? "story" : "today";   // the one Year tab became Today and Story
  if (!TABS.some(([k]) => k === D.tab)) D.tab = "today";
  let year = new Date(now()).getFullYear(), course = 0, busy = false, feed = readFeed(), checkDay = null, month = null, pick = null, memo = {};
  const save = () => write(D);
  const realEvs = events.filter((e) => e.k !== "game");
  // the sample year (D.sample): drawn instead of the learner's own data while it's on, never written anywhere
  let sampleData = null;
  const sample = () => (sampleData ||= sampleYear({ now: now() }));
  const evsNow = () => (D.sample ? sample().events : realEvs), logsNow = () => (D.sample ? sample().logs : D.logs), feedNow = () => (D.sample ? {} : feed);
  const hasOwnData = () => realEvs.some((e) => e.xp > 0) || Object.values(D.logs).some((days) => Object.values(days || {}).some((v) => Number(v) > 0)) || Object.keys(feed).length > 0;
  const realNames = Object.fromEntries(courses.map((c) => [c.slug, c.name || c.slug]));
  const names = () => D.sample ? Object.fromEntries(sample().courses.map((c) => [c.slug, c.name])) : realNames;

  // every tracker: built-in, the learner's own, then their habits from the habits board (checked in there)
  function trackers() {
    const own = (read("gradify.habits").own || []).map((h) => ({ id: h.id, name: h.name, icon: "check", hue: "plum", kind: "habit", levels: [{ min: 1, label: "Done" }], checks: h.checks || {} }));
    const all = [...Object.values(TRACKERS), ...(D.custom || []).map(customTracker), ...own], wk = D.sample ? null : D.weekly;
    const ic = D.sample ? null : D.icons;
    if (ic && Object.keys(ic).length) for (let i = 0; i < all.length; i++) if (ic[all[i].id]) all[i] = { ...all[i], icon: ic[all[i].id] };
    if (!wk || !Object.keys(wk).length) return all;
    const today = keyOf(now());   // "3 days a week": rest days on pace never count as missed (checkIn in dots.js)
    return all.map((t) => (wk[t.id] && !t.sensitive && t.kind !== "auto" ? { ...t, weekly: { n: wk[t.id], today } } : t));
  }
  const byId = (id) => trackers().find((t) => t.id === id) || null;
  const values = (t) => (D.sample && (t.kind === "habit" || t.custom) ? new Map() : dayValues(t, evsNow(), t.kind === "habit" ? { [t.id]: t.checks } : logsNow(), t.kind === "habit" ? {} : feedNow()));
  const siteDark = () => { try { return window.gradifyTheme?.resolved() === "dark" || document.documentElement.dataset.theme === "dark"; } catch { return false; } };
  const surfaceNow = () => (D.surface === "auto" ? (siteDark() ? "obsidian" : "clean") : D.surface);
  const pageSurface = () => (surfaceNow() === "tinted" ? "paper" : surfaceNow());
  const themeOf = (t, surface = pageSurface()) => themeFor(surface, hueOf(t, D.colours));
  const full = (t) => { const grid = yearGrid(values(t), t, { year, now: now() }); return { tracker: t, grid, stats: yearStats(grid), months: monthStats(grid) }; };
  const yearSpan = () => ({ from: new Date(year, 0, 1).getTime(), to: new Date(year + 1, 0, 1).getTime() });
  const valueLabel = (t, v) => t.options?.find(([x]) => x === v)?.[1] || `${fmt(v)}${t.unit ? ` ${t.unit}${v === 1 ? "" : "s"}` : ""}`;
  // the sample year shows off a fuller grid; the learner's own choice (D.pinned) is left as it was
  const SAMPLE_PINS = ["hours", "learning", "mood", "sleep", "water", "workout", "period", "phonefree"];
  const pinned = () => (D.sample ? SAMPLE_PINS : D.pinned).map(byId).filter(Boolean);
  const figure = (v, u) => `${esc(v)}${u ? `<i class="${u.length <= 2 ? "tight" : ""}">${esc(u)}</i>` : ""}`;
  const tint = (t) => { const th = themeOf(t); return `--hue:${th.hex};--acc:${th.accent}`; };

  // ---------- Year: the grid of widgets ----------
  function widget(t) {
    const f = full(t), th = themeOf(t), h = headline(t, f.stats), logged = t.kind === "logged";
    const tmr = keyOf(now() + DAY), echo = echoNow();
    const mx = weeksGrid(values(t), t, { now: now() }).map((col) => `<span>${col.map((c) => `<i class="${c.future ? "f" : ""}${c.today ? " t" : ""}${marks(t, c.d, c.lvl)}${echo && c.d === tmr ? " echo" : ""}" ${c.lvl && !c.future ? `style="--c:${colourOf(t, c.lvl, th)}"` : ""}></i>`).join("")}</span>`).join("");
    const sub = f.stats.best > 1 ? `Best run ${f.stats.best} days` : logged ? (f.stats.dots ? "Keep it going" : "Log your first day") : t.kind === "habit" ? "From your habits" : "Fills in as you study";
    const lv = levelOf2(t, f), word = t.dayWord || "day";
    const lvl = lv ? `<span class="dt-wlv"><b>Lv ${lv.level}</b><span class="dt-xp"><i style="width:${Math.round(lv.pct * 100)}%"></i></span><small>${lv.to ? `${lv.need} ${word}${lv.need === 1 ? "" : "s"} to Lv ${lv.level + 1}` : "Max level"}</small></span>` : "";
    const rest = restOf(t), tier = lv ? dotStyleOf(lv.level).tier : 1;
    return `<article class="dt-w${rest.fade ? " rest" : ""}" data-tier="${tier}" style="${tint(t)}${rest.fade ? `;--rest:${rest.fade}` : ""}${echoNow() ? `;--ek:${echoNow()}` : ""}">
      <button type="button" class="dt-wmain" data-zoom="${esc(t.id)}" aria-label="${esc(`${t.name}: ${h.value} ${h.unit}.${rest.fade ? ` Resting ${rest.gap} days.` : ""} Open its year`)}">
        <span class="dt-wh">${icon(t.icon || "check")}<b>${esc(t.name)}</b></span>
        <span class="dt-wfig">${figure(h.value, h.unit)}</span>${rest.fade ? `<span class="dt-wsub dt-rest">Resting ${rest.gap} days</span>` : lvl || `<span class="dt-wsub">${esc(sub)}</span>`}
        <span class="dt-mx" aria-hidden="true">${mx}</span></button>
      ${logged ? `<button type="button" class="dt-plus" data-quick="${esc(t.id)}" aria-label="${esc(`Log ${t.name}`)}"></button>` : ""}</article>`;
  }
  // what a dot carries besides its colour: a morning or evening half, a floor day, a pause
  const halfOf = (t, d) => (D.sample || !D.twice?.[t.id] ? 0 : Number(D.halves?.[t.id]?.[d]) || 0);
  const isFloor = (t, d) => !D.sample && !!D.floorDays?.[`${t.id}|${d}`];
  function marks(t, d, lvl) {
    if (!lvl) return pausedNow().has(d) ? " pz" : "";
    const h = halfOf(t, d);
    return `${h === 1 ? " h-am" : h === 2 ? " h-pm" : ""}${isFloor(t, d) ? " fl" : ""}`;
  }
  // a keystone habit done today: its colour echoes into tomorrow's dot on every card
  const echoNow = () => once("echo", () => { const k = D.keystone && byId(D.keystone); return k && !D.sample && (values(k).get(keyOf(now())) || 0) > 0 ? themeOf(k).hex : null; });
  // a habit left for a while gathers a little dust (this year's, never a private tracker, never in the sample)
  const restOf = (t) => (D.sample || t.sensitive || t.kind === "auto" || year !== new Date(now()).getFullYear() ? { gap: 0, fade: 0 } : restState(values(t), { now: now() }));
  // the game: a tracker levels up with the days it's logged this year (never a private one: no levels for periods)
  function levelOf2(t, f = full(t)) { return t.sensitive || !f.stats.dots || year !== new Date(now()).getFullYear() ? null : trackerLevel(f.stats.dots); }

  const introHtml = () => !D.sample && !hasOwnData() ? `<article class="dt-card2 dt-intro"><div><h3>See what a year looks like</h3><p>Preview a sample year with every tracker filled in, and try the share cards. It's clearly marked, never mixed with your own days, and gone in one tap.</p></div>
      <button type="button" class="dt-btn" data-sample="on">${icon("sparkles")}Preview a sample year</button></article>` : "";
  // nothing logged yet: one focused first action, three habits a tap away (Workout logs in one tap)
  function firstDotHtml() {
    if (D.sample || hasOwnData()) return "";
    const picks = ["workout", "hours", "water"].map(byId).filter(Boolean);
    return `<article class="dt-card2 dt-first"><span class="dt-gl">${glassSymbol(ICONS.sparkles, { size: 52, seed: "first", colours: ["#4641ff", "#f055dd"] })}</span><div><span class="dt-kick">Start here</span><h3>Log your first dot in under 30 seconds</h3><p>Pick one thing you did today. That's your first dot: the year fills in from there.</p></div>
      <div class="dt-firstb">${picks.map((t) => `<button type="button" class="dt-firstp" style="${tint(t)}" ${t.options?.length === 1 ? `data-firstdone="${esc(t.id)}"` : `data-firstlog="${esc(t.id)}"`}>${icon(t.icon || "check")}<span><b>${esc(t.name)}</b><small>${t.options?.length === 1 ? "Done today: one tap" : "Pick how much"}</small></span></button>`).join("")}</div>
      <div class="dt-onb"><span>Or set up a whole term in one tap</span><div class="dt-onbps">${BLUEPRINTS.map((b) => `<button type="button" class="dt-onbp" data-onboard="${b.id}"><span class="dt-gl">${glassSymbol(ICONS[b.icon] || ICONS.sparkles, { size: 30, seed: b.id, colours: b.colours })}</span><b>${esc(b.name)}</b></button>`).join("")}</div></div></article>`;
  }
  // Today: only what there is to do now, and a glimpse of the story it adds to
  // one contextual card at a time above the habits, the most urgent first; the rest wait behind "n more", and any of
  // them can be put away for the day. Focus mode keeps only the habits and today's three.
  let lastFocus = null, sessionClub = null, liveF = null, gridHi = null, fvol = 7, toolsOpen = false, focusTask = null, waveAt = null, ctxMore = false, handAsk = null, focusProj = null, smallFor = null, projFor = null, pcKey = null;
  function bannersNow() {
    const day = keyOf(now()), hid = D.ctxHide?.day === day ? new Set(D.ctxHide.keys) : new Set();
    const cal = D.sample ? [] : (D.cal || []).filter((e) => e.day === day);
    const all = [["handoff", handoffHtml()], ["plan", planHtml()], ["heavy", heavyBanner(cal)], ["first", firstStepHtml()], ["skills", skillsHtml()], ["runway", runwayHtml()], ["brief", briefHtml()], ["review", reviewHtml()], ["reset", reviewHtml() ? "" : resetCardHtml()], ["letters", lettersHtml()]];
    const out = all.filter(([k, h]) => h && (!hid.has(k) || (k === "review" && reviewForce)));
    // asked for from ⌘K: the review comes first
    return reviewForce ? [...out.filter(([k]) => k === "review"), ...out.filter(([k]) => k !== "review")] : out;
  }
  function bannerSlot() {
    const list = bannersNow(); if (!list.length) return "";
    const shown = ctxMore ? list : list.slice(0, 1), rest = list.length - 1;
    return `<div class="dt-ban">${shown.map(([k, h]) => `<div class="dt-ban1">${h}<div class="dt-banbar"><button type="button" class="dt-link sm" data-ctxhide="${k}">Hide for today</button>${k === shown[0][0] && rest > 0 ? `<button type="button" class="dt-link sm" data-ctxmore aria-expanded="${ctxMore}">${ctxMore ? "Show one" : `${rest} more`}</button>` : ""}</div></div>`).join("")}</div>`;
  }
  // a note left for next time: shown once you're back (a later day, or two hours on) until you've read it
  function handoffHtml() {
    if (D.sample || !handoffDue(D.handoff, now()) || (keyOf(D.handoff.made) === keyOf(now()) && closingNow())) return "";
    const h = D.handoff;
    return `<div class="dt-card2 dt-handoff">${icon("route")}<span><b>From last time${h.from ? `, after ${esc(h.from)}` : ""}</b>${linkRefs(esc(h.text))}</span><button type="button" class="dt-btn soft sm" data-handok>Got it</button></div>`;
  }
  // the ask, right after a task is ticked off or a focus block ends: optional, one line, gone when ignored
  function handAskHtml() {
    if (!handAsk || D.sample) return "";
    return `<form class="dt-card2 dt-handask" data-handask><label for="dt-ha">${icon("pencil")}<span>Leave yourself a 5-second note for next time <small>after ${esc(handAsk.from)}</small></span></label>
      <div class="dt-inline"><input id="dt-ha" name="h" maxlength="120" placeholder="Next: open the methods doc at para 3" autocomplete="off"><button class="dt-btn sm">Leave it</button><button type="button" class="dt-link sm" data-handno>Skip</button></div></form>`;
  }
  // a focus block that's been tucked away: a live deck on Today with the clock and its controls
  function liveDeckHtml() {
    if (!liveF || !liveF.min) return "";
    const f = focusSeries(D.sessions || [], { days: 7, now: now() }), a = areaPath(f.pts.map((p) => p.m), 300, 44);
    return `<article class="dt-card2 dt-ldeck" style="--h:${liveF.hex}"><div class="dt-lhead2"><span class="dt-live"><i></i>${liveF.mode === "train" ? "LIVE" : "FOCUS"}</span><span class="dt-lwhat">${esc(liveF.what)}</span></div>
      <button type="button" class="dt-ltime" data-lexpand aria-label="Open the focus screen">${esc(liveF.clock())}</button>
      <div class="dt-lctl"><button type="button" class="dt-lc x" data-lcancel aria-label="Cancel: nothing is logged">${icon("x")}</button>${liveF.mode === "solo" ? `<button type="button" class="dt-lc" data-lpause aria-label="${liveF.paused ? "Resume" : "Pause"}">${icon(liveF.paused ? "play" : "pause")}</button>` : ""}<button type="button" class="dt-lc" data-llap aria-label="Mark a lap">${icon("flag")}</button><button type="button" class="dt-btn dt-lfin" data-lfinish>${icon("check")}Finish</button></div>
      ${liveF.laps.length ? `<p class="dt-laps">${liveF.laps.map((m, i) => `<span>Lap ${i + 1} · ${m} min</span>`).join("")}</p>` : ""}
      ${f.total ? `<div class="dt-lvol"><span>This week <b>${fmtMins(f.total)}</b>${f.delta != null ? ` <em class="${f.delta >= 0 ? "up" : "dn"}">${f.delta >= 0 ? "↑" : "↓"} ${Math.abs(f.delta)}%</em>` : ""}</span><svg viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true"><path d="${a.fill}" class="f"/><path d="${a.line}" class="l"/></svg></div>` : ""}</article>`;
  }
  const fmtMins = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m} min`);
  // focus volume on Story: a smooth wave of minutes a day, 7, 14 or 30 days, against the period before
  // the last thirty days, against the thirty before: the share of habits in on each day, averaged
  function consistHtml() {
    if (D.sample || D.cleanGrid) return "";
    const list = listNow(), pz = pausedNow(), r = rollingConsistency((d) => { if (pz.has(d)) return null; const c = checkIn(list, d); return c.total ? c.done / c.total : null; }, { now: now() });
    if (!r) return "";
    return `<div class="dt-consist" role="img" aria-label="${esc(`Consistency over the last 30 days: ${r.pct}%${r.delta == null ? "" : r.delta === 0 ? ", level with the 30 before" : `, ${r.delta > 0 ? "up" : "down"} ${Math.abs(r.delta)} points on the 30 before`}`)}"><span><b>${r.pct}%</b><small>30-day consistency</small></span><span class="dt-cbar"><i style="width:${r.pct}%"></i>${r.prev != null ? `<em style="left:${r.prev}%" title="The 30 days before"></em>` : ""}</span>${r.delta != null ? `<em class="${r.delta > 0 ? "up" : r.delta < 0 ? "dn" : ""}">${r.delta ? `${r.delta > 0 ? "↑" : "↓"} ${Math.abs(r.delta)} pts` : "Level"}</em>` : ""}</div>`;
  }
  function focusVolHtml() {
    if (D.sample) return "";
    const f = focusSeries(D.sessions || [], { days: fvol, now: now() }); if (!f.total && !f.prev) return "";
    const a = areaPath(f.pts.map((p) => p.m), 320, 90);
    const wpick = `<div class="dt-wpick" role="group" aria-label="Days">${f.pts.map((p, i) => `<button type="button" data-wave="${i}" aria-pressed="${waveAt === i}" aria-label="${esc(`${longDate(p.d)}: ${p.m ? fmtMins(p.m) : "no focus"}`)}"></button>`).join("")}</div>`;
    return `<article class="dt-card2 dt-fvol"><div class="dt-fvhead"><div><span class="dt-kick">Focus volume</span><b>${fmtMins(f.total)}</b>${f.delta != null ? `<em class="${f.delta >= 0 ? "up" : "dn"}">${f.delta >= 0 ? "↑" : "↓"} ${Math.abs(f.delta)}%</em>` : ""}</div>
      <div class="dt-seg sm" role="radiogroup" aria-label="Period">${[7, 14, 30].map((n) => `<button type="button" role="radio" aria-checked="${n === fvol}" data-fvol="${n}">${n} days</button>`).join("")}</div></div>
      <div class="dt-wbox"><svg class="dt-wave" viewBox="0 0 320 90" preserveAspectRatio="none" role="img" aria-label="${esc(`${fmtMins(f.total)} of focus in the last ${fvol} days${f.delta != null ? `, ${f.delta >= 0 ? "up" : "down"} ${Math.abs(f.delta)}% on the ${fvol} before` : ""}`)}"><defs><linearGradient id="dt-wg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--dt-accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--dt-accent)" stop-opacity="0"/></linearGradient></defs><path d="${a.fill}" fill="url(#dt-wg)"/><path d="${a.line}" class="l"/></svg>${wpick}</div>
      <div class="dt-wticks" aria-hidden="true">${f.pts.map((p, i) => { const step = fvol <= 7 ? 1 : fvol <= 14 ? 2 : 5, last = i === f.pts.length - 1; return (fvol - 1 - i) % step === 0 || last ? `<span style="left:${(100 * i) / Math.max(1, f.pts.length - 1)}%">${last ? "Today" : esc(fvol <= 7 ? new Date(`${p.d}T12:00`).toLocaleDateString("en-GB", { weekday: "narrow" }) : String(new Date(`${p.d}T12:00`).getDate()))}</span>` : ""; }).join("")}</div>
      <p class="dt-fvfoot dt-wread" aria-live="polite">${waveAt != null && f.pts[waveAt] ? `<b>${esc(longDate(f.pts[waveAt].d))}</b><span>${f.pts[waveAt].m ? fmtMins(f.pts[waveAt].m) : "No focus"}</span>` : `<span>Tap a day to read it</span><span>${fmtMins(Math.round(f.total / Math.max(1, fvol)))} a day</span>`}</p></article>`;
  }
  // run my stack: the habits still open, one at a time, with a Next button and a rising chime
  function openStack() {
    if (D.sample) return sampleNotice();
    const day = keyOf(now()), queue = checkIn(listNow(), day).items.filter((x) => !x.done && x.tracker.kind === "logged").map((x) => x.tracker.id);
    if (!queue.length) return toast("Everything's in already.", { key: "dt-stack" });
    let i = 0, logged = 0;
    sheet("", (box, close) => {
      const draw = () => {
        const t = byId(queue[i]); if (!t) return close();
        const fl = floorOf(D.floors, t.id), yesno = t.options.length === 1, cur = D.logs[t.id]?.[day] || 0;
        box.innerHTML = `<header class="dt-sh" style="${tint(t)}">${icon("route")}<b>My stack · ${i + 1} of ${queue.length}</b>${closeX}</header>
          <div class="dt-stackstep" style="${tint(t)}"><span class="dt-well">${icon(t.icon || "check")}</span><b>${esc(t.name)}</b>${D.cues?.[t.id]?.after ? `<small>After ${esc(D.cues[t.id].after)}</small>` : ""}</div>
          <div class="dt-qpick2" role="group" aria-label="${esc(`Log ${t.name}`)}">${yesno ? `<button type="button" class="dt-btn" data-sv="1">${icon("check")}Done</button>` : t.options.map(([v, l]) => `<button type="button" class="dt-chip2" data-sv="${v}" aria-pressed="${cur === v}">${esc(l)}</button>`).join("")}${fl ? `<button type="button" class="dt-btn soft" data-sfloor>Minimum: ${esc(fl)}</button>` : ""}</div>
          <div class="dt-stacknav"><button type="button" class="dt-link sm" data-sskip>${i + 1 < queue.length ? "Skip for now" : "Leave it"}</button><button type="button" class="dt-btn" data-snext>${i + 1 < queue.length ? `Next habit<i class="dt-chev" aria-hidden="true">›</i>` : "Finish"}</button></div>
          <span class="dt-stackdots" aria-hidden="true">${queue.map((_, k) => `<i class="${k < i ? "d" : k === i ? "on" : ""}"></i>`).join("")}</span>`;
        const next = () => { if (i + 1 >= queue.length) { close(); toast(logged ? `Stack done: ${logged} logged.` : "Stack closed.", { key: "dt-stack" }); return; } i++; draw(); box.querySelector("[data-sv]")?.focus(); };
        box.querySelectorAll("[data-sv]").forEach((b) => b.addEventListener("click", () => { logDay(t, day, Number(b.dataset.sv), { quiet: true }); logged++; if (D.sound !== false) chime(Math.min(4, i + 1)); navigator.vibrate?.(8); next(); }));
        box.querySelector("[data-sfloor]")?.addEventListener("click", () => { logFloor(t, day); logged++; if (D.sound !== false) chime(Math.min(4, i + 1)); next(); });
        box.querySelector("[data-sskip]").addEventListener("click", next);
        box.querySelector("[data-snext]").addEventListener("click", next);
      };
      draw();
    }, { label: "Run my stack", cls: "dt-stacksheet" });
  }
  // auto-pilot energy: a suggestion from today's context tags or a packed calendar, never applied on its own
  function energySugHtml(day) {
    if (D.autoEnergy === false || D.energyNo === day) return "";
    const cal = (D.cal || []).filter((e) => e.day === day), sug = suggestEnergy({ tags: D.ctx?.[day] || [], busy: cal.length ? dayLoad(cal, 0).busy : 0 });
    if (!sug) return "";
    return `<p class="dt-esug">${icon("moon")}<span>Looks like a low-battery day: ${esc(sug.why)}.</span><button type="button" class="dt-btn sm" data-esug="${sug.mode}">Accept</button><button type="button" class="dt-link sm" data-esug="">Not today</button></p>`;
  }
  // once the day's in (or a dot's down on a low-battery day), Today turns to closing it out
  function closingNow() {
    if (D.sample || D.zen || !hasOwnData()) return null;
    const day = keyOf(now()), list = listNow(); if (!list.length) return null;
    const c = checkIn(list, day), energy = energyToday(D.energy, day);
    return closingTime({ perfect: c.perfect, done: c.done, energy }) ? { c, energy, day } : null;
  }
  function closeHtml(cl) {
    const saved = D.handoff && keyOf(D.handoff.made) === cl.day ? D.handoff : null;
    return `<article class="dt-card2 dt-close">${glassHead("reviews", "moon", "Close out the day", cl.c.perfect ? "Everything's in. Leave a line for tomorrow." : "Low battery, and a dot is down. That's the day.")}
      ${saved ? `<p class="dt-closed">${icon("route")}<span><b>Waiting for next time</b>${linkRefs(esc(saved.text))}</span><button type="button" class="dt-link sm" data-handredo>Change</button></p>`
        : `<form class="dt-inline" data-handask><input id="dt-ha" name="h" maxlength="120" placeholder="Next time: start with…" autocomplete="off" aria-label="A note for next time"><button class="dt-btn sm">Leave it</button></form>`}
      <button type="button" class="dt-srow" data-dayview="${cl.day}">${icon("pencil")}<span><b>Today's page</b><small>${D.pages?.[cl.day]?.win ? esc(D.pages[cl.day].win) : "A win, a line, what to start with tomorrow"}</small></span><i class="dt-chev" aria-hidden="true">›</i></button></article>`;
  }
  // what moved something on a day: the note, milestones, tasks, focus and verified dots
  function openProof(day, { project = null, goal = null } = {}) {
    const hs = goal ? goal.habits.map(byId).filter(Boolean) : [];
    const proofs = hs.map((t) => { const pf = proofFor(t, day); return pf ? `${t.name}: ${pf.line}` : ""; }).filter(Boolean);
    const sessions = (D.sessions || []).filter((x) => (project ? x.p === project.id : hs.some((t) => t.id === x.h)));
    const cap = capsuleOf({ project, day, tasks: (D.tasks || []).filter((t) => (goal ? t.goal === goal.id : true)), sessions, proofs });
    const name = project?.name || goal?.name || "";
    sheet(`<header class="dt-sh">${icon("check")}<b>${esc(longDate(day))}</b>${closeX}</header>
      <p class="dt-note">What moved ${esc(name)} that day.</p>
      ${cap.empty ? `<p class="dt-note">A dot, with nothing written down. Next time, a line on it fills this in.</p>` : `<ul class="dt-capsule">${cap.items.map(([ic, t]) => `<li>${icon(ic)}<span>${linkRefs(esc(t))}</span></li>`).join("")}</ul>`}
      <button type="button" class="dt-btn soft sm" data-capday="${day}">${icon("calendar")}Open the day</button>`, (box, close) => {
      box.querySelector("[data-capday]").addEventListener("click", () => { close(); openDay(day); });
    }, { label: `${name}, ${longDate(day)}` });
  }
  // high battery: the stretch, from your projects and North Stars
  function stretchHtml() {
    if (D.sample) return "";
    const p = (D.projects || []).find((x) => !x.archived && x.next), g = goalsNow()[0];
    if (!p && !g) return "";
    const gp = g ? goalProgress(g, vOf, D.tasks || [], { now: now() }) : null;
    return `<article class="dt-card2 dt-stretch">${glassHead("goals", "flame", "Stretch", "High battery: aim it at something big")}
      ${p ? `<button type="button" class="dt-srow" data-proj="${esc(p.id)}">${icon("forge")}<span><b>${esc(p.name)}</b><small>${esc(p.next)}</small></span><i class="dt-chev" aria-hidden="true">›</i></button>` : ""}
      ${g ? `<button type="button" class="dt-srow" data-goaledit="${esc(g.id)}">${icon("star")}<span><b>${esc(g.name)}</b><small>${Math.round(gp.share * 100)}% there</small></span><i class="dt-chev" aria-hidden="true">›</i></button>` : ""}
      <button type="button" class="dt-btn sm" data-stretchgo>${icon("clock")}50 minutes of deep work</button></article>`;
  }
  // yesterday's "start with", until the first dot of today
  function firstStepHtml() {
    if (D.sample) return "";
    const first = D.pages?.[keyOf(now() - DAY)]?.first; if (!first) return "";
    if (checkIn(listNow(), keyOf(now())).done > 0) return "";
    return `<p class="dt-first1 dt-card2">${icon("route")}<span><b>Yesterday you said start with</b>${linkRefs(esc(first))}</span></p>`;
  }
  function heavyBanner(cal) { const h = heavyHtml(cal); return h ? `<div class="dt-card2 dt-heavycard">${h}</div>` : ""; }
  function todayTabHtml() {
    if (D.zen && !D.sample) return `<div class="dt-otop">${liveDeckHtml()}${todayHtml()}${handAskHtml()}${tasksHtml()}</div><p class="dt-note">Focus mode: streaks, XP and the rest are hidden for now. Nothing is lost.</p>`;
    const hi = energyToday(D.energy, keyOf(now())) === "high", cl = closingNow();
    if (cl) return `${firstDotHtml()}${introHtml()}<div class="dt-otop dt-closing">${liveDeckHtml()}${closeHtml(cl)}${glimpseHtml()}${todayHtml()}${tasksHtml()}${bannerSlot()}${lineupHtml()}${questsHtml()}</div>
      <p class="dt-note">Kept on this device.</p>`;
    return `${firstDotHtml()}${introHtml()}<div class="dt-otop">${liveDeckHtml()}${bannerSlot()}${todayHtml()}${handAskHtml()}${hi ? stretchHtml() : ""}${tasksHtml()}${lineupHtml()}${questsHtml()}${glimpseHtml()}</div>
      <p class="dt-note">Kept on this device.</p>`;
  }
  // the last four weeks in dots, and the way into the whole story
  function glimpseHtml() {
    const y = storyNow(), all = y.months.flat().filter((c) => !c.future).slice(-28);
    if (!all.some((c) => c.lvl || c.shield)) return "";
    return `<button type="button" class="dt-card2 dt-glimpse" data-tab="story"><span class="dt-gtext"><span class="dt-kick">Your story</span><b>${y.stats.days} day${y.stats.days === 1 ? "" : "s"} in dots this year</b></span>
      <span class="dt-gdots" aria-hidden="true" data-peek>${all.map((c) => `<i class="l${c.lvl}${c.perfect ? " pf" : ""}${c.shield ? " sh" : ""}" title="${esc(dayTitle(c))}"></i>`).join("")}</span><span class="dt-gmore">See your story ${icon("route")}</span></button>`;
  }
  // Story: the year in dots across everything, notes as memories, the month, every tracker and the trophies
  function storyHtml() {
    const mc = monthCardHtml();
    return `${introHtml()}${storyHeroHtml()}${rhythmHtml()}${shapeHtml()}${memoriesHtml()}${mc}
      <div class="dt-ohead"><h3>All trackers</h3><span class="dt-oacts"><span class="dt-seg sm" role="radiogroup" aria-label="Show trackers as"><button type="button" role="radio" aria-checked="${!D.deck}" data-deck="0">Grid</button><button type="button" role="radio" aria-checked="${!!D.deck}" data-deck="1">Folders</button></span><button type="button" class="dt-link" data-manage>Edit</button></span></div>
      ${D.deck ? deckHtml() : `<div class="dt-widgets">${pinned().map(widget).join("")}<button type="button" class="dt-w dt-wadd" data-new>${icon("sparkles")}<b>New tracker</b><span>Yes/no or a 1–4 scale, in your colour</span></button></div>`}
      ${trophiesHtml()}
      <p class="dt-note">Tap a day to open it, a tracker to see its year. Kept on this device.</p>
      ${D.sample ? "" : `<div class="dt-sharebar"><button type="button" class="dt-sharepill" data-share>${icon("share")}Share my story</button></div>`}`;
  }
  // the folder deck: trackers grouped by the part of life they belong to, stacked like cards in a wallet; one opens
  // at a time and fans out into its widgets
  function deckHtml() {
    const groups = new Map();
    for (const t of pinned()) { const k = t.sensitive ? "private" : clubFor(t) || "other"; groups.set(k, [...(groups.get(k) || []), t]); }
    const NAMES = { ...Object.fromEntries(CLUBS.map(([k, n, ic]) => [k, [n, ic]])), private: ["Private", "lock"], other: ["Everything else", "check"] };
    const order = [...CLUBS.map(([k]) => k), "other", "private"].filter((k) => groups.has(k)), open = order.includes(D.deckOpen) ? D.deckOpen : null;
    return `<div class="dt-deck">${order.map((k) => {
      const ts = groups.get(k), [name, ic] = NAMES[k], days = ts.reduce((n, t) => n + full(t).stats.dots, 0), isOpen = open === k;
      return `<section class="dt-folder${isOpen ? " open" : ""}" style="${tint(ts[0])}">
        <button type="button" class="dt-ftab" data-folder="${k}" aria-expanded="${isOpen}"><span class="dt-fstack" aria-hidden="true">${ts.slice(0, 3).map((t, i) => `<i style="${tint(t)};--k:${i}"></i>`).join("")}</span>
          <span class="dt-fname">${icon(ic)}<b>${esc(name)}</b><small>${ts.length} tracker${ts.length === 1 ? "" : "s"}${k === "private" ? " · just you" : ` · ${fmt(days)} days this year`}</small></span><span class="dt-fchev" aria-hidden="true"></span></button>
        ${isOpen ? `<div class="dt-widgets">${ts.map(widget).join("")}</div>` : ""}</section>`;
    }).join("")}<button type="button" class="dt-folder dt-fnew" data-new>${icon("sparkles")}<b>New tracker</b></button></div>`;
  }
  const storyNow = () => once("story", () => yearInDots(listNow(), { year, now: now(), frozen: frozenNow() }));
  // ---------- together: who sees a habit, posting a check-in, the story on a profile (kit/game/dots-social.js) ----------
  // only someone signed in loads any of it; until then (and in the sample year) the board is all on this device
  let soc = { state: "off", aud: {}, story: "private" };
  const signedIn = () => { try { return Object.keys(localStorage).some((k) => /^sb-[\w-]+-auth-token$/.test(k)); } catch { return false; } };
  const audOf = (t) => (soc.state === "ready" ? soc.aud[t.id] || "" : "");
  const posted = new Set();
  const postable = (t, d) => !D.sample && soc.state === "ready" && shareable(t) && !!audOf(t) && d >= keyOf(now() - 2 * DAY) && d <= keyOf(now()) && (values(t).get(d) || 0) > 0;
  const storyLevels = () => Object.fromEntries(storyNow().months.flat().filter((c) => !c.future && c.lvl).map((c) => [c.d, c.lvl]));
  function shareHtml(t) {
    if (D.sample || soc.state === "loading" || soc.state === "down") return "";
    if (!shareable(t)) return `<article class="dt-card2 dt-sharec">${icon("lock")}<p><b>Always just you.</b> ${esc(t.name)} is private: it can't be shared or posted, and never counts on a board.</p></article>`;
    if (soc.state === "off") return `<article class="dt-card2 dt-sharec">${icon("people")}<p><b>Do it with friends.</b> Sign in to post your ${esc(t.name.toLowerCase())} check-ins to friends or a club, and collect props. <a href="/app.html#/account">Sign in</a></p></article>`;
    if (soc.state === "noprofile") return `<article class="dt-card2 dt-sharec">${icon("people")}<p><b>Do it with friends.</b> Make a community profile (a first name or nickname) to share this habit. <a href="/app.html#/community/profile">Make one</a></p></article>`;
    const a = audOf(t), d = keyOf(now()), done = posted.has(`${t.id}:${d}`);
    return `<article class="dt-card2 dt-sharec on"><div class="dt-shtop"><div><b>Who sees ${esc(t.name)}</b><small>${a === "friends" ? "Friends: people you follow who follow you back." : a === "community" ? "Everyone in the Gradify community." : "Just you. Nothing about it leaves this device."}</small></div>
      <div class="dt-seg sm" role="radiogroup" aria-label="${esc(`Who sees ${t.name}`)}">${AUDIENCES.map(([k, n, ic]) => `<button type="button" role="radio" aria-checked="${a === k}" data-aud="${k}" data-aid="${esc(t.id)}">${icon(ic)}${n}</button>`).join("")}</div></div>
      ${done ? `<p class="dt-posted">${icon("check")}Posted today. <a href="/app.html#/community/stream">See the stream</a></p>` : postable(t, d) ? `<button type="button" class="dt-btn" data-post="${esc(t.id)}" data-pday="${d}">${icon("share")}Post today's check-in</button>` : a ? `<p class="dt-posted">Check in today, then post it here or from the toast.</p>` : ""}</article>`;
  }
  function storyShareHtml() {
    if (D.sample || soc.state !== "ready") return "";
    return `<div class="dt-stshare"><span>${icon("people")}<span><b>On your profile</b><small>${soc.story === "private" ? "Your story is just you." : "One dot a day, never which habits. Private trackers never count."}</small></span></span>
      <div class="dt-seg sm" role="radiogroup" aria-label="Who sees your story on your profile">${AUDIENCES.map(([k, n, ic]) => `<button type="button" role="radio" aria-checked="${(soc.story === "private" ? "" : soc.story) === k}" data-saud="${k}">${icon(ic)}${n}</button>`).join("")}</div></div>`;
  }
  function openPost(t, d) {
    if (!postable(t, d)) return;
    streamCss();
    const v = values(t).get(d) || 0, yesno = t.options?.length === 1;
    const label = yesno ? "" : t.kind === "logged" ? valueLabel(t, v) : t.kind === "auto" ? `${fmt(v)} ${t.unit === "XP" ? "XP" : `${t.unit}${v === 1 ? "" : "s"}`}` : "";
    const lesson = ["learning", "lessons", "flashcards", "questions"].includes(t.id), a = audOf(t);
    sheet(`<header class="dt-sh">${icon("share")}<b>Post to ${a === "friends" ? "friends" : "the community"}</b>${closeX}</header>
      <div class="dt-postf"><div class="dt-pv"></div>
        <label><span>Add a line <small>optional · what others see</small></span><textarea name="cap" rows="2" maxlength="140" placeholder="How did it go?"></textarea><small class="dt-cc">0/140</small></label>
        <p class="dt-perr" aria-live="polite"></p>
        ${(() => { const s = d === keyOf(now()) && clubFor(t) ? sessionAt([clubFor(t)], Date.now()) : null; return s ? `<p class="dt-pstamp">${icon("flame")}Counts toward the ${esc(s.name)} stamp</p>` : ""; })()}
        ${D.lastCap?.[t.id] ? `<button type="button" class="dt-repeat sm" data-samecap>${icon("route")}<span>Same as last time: <b>${esc(D.lastCap[t.id])}</b></span></button>` : ""}
        <button type="button" class="dt-btn" data-go>${icon("share")}Post</button>
        <small class="dt-pnote">${icon("lock")}Your notes stay on this device. Change who sees ${esc(t.name)} on its page.</small></div>`, (box, close) => {
      const cap = box.querySelector("[name=cap]");
      if (lastFocus && lastFocus.hid === t.id && Date.now() - lastFocus.at < 2 * 36e5 && d === keyOf(now()) && !cap.value) cap.value = `${lastFocus.topic ? `${lastFocus.topic} · ` : ""}${lastFocus.min} min focus`.slice(0, 140);
      const row = () => postFor(t, d, { values: values(t), label, caption: cap.value, hue: hueOf(t, D.colours), lesson });
      const pv = () => { box.querySelector(".dt-pv").innerHTML = cardHtml({ ...row(), id: "preview", user_id: soc.me.user_id, name: soc.me.display_name, mine: true, kudos: 0, verified: false }, { now: now() }); box.querySelector(".dt-cc").textContent = `${cap.value.length}/140`; };
      cap.addEventListener("input", pv); pv(); cap.focus();
      box.querySelector("[data-samecap]")?.addEventListener("click", (e) => { cap.value = D.lastCap[t.id]; pv(); e.currentTarget.remove(); cap.focus(); });
      box.querySelector("[data-go]").addEventListener("click", async (e) => {
        const b = e.currentTarget; b.disabled = true;
        try {
          const xp0 = xpNow().level, r = await soc.post(row()); posted.add(`${t.id}:${d}`);
          { const c0 = cap.value.trim(); if (c0) { D.lastCap = { ...(D.lastCap || {}), [t.id]: c0.slice(0, 140) }; save(); } }
          if (r?.slip_name) { D.slips = { ...(D.slips || {}), [d]: (Number(D.slips?.[d]) || 0) + 1 }; save(); }
          close(); paint();
          if (r?.slip_name && xpNow().level > xp0) celebrate(el.querySelector(".dt-player"));
          toast(`Posted to ${a === "friends" ? "friends" : "the community"}${r?.slip_name ? ` · In ${r.slip_name}'s slipstream, +${SLIP_XP} XP` : ""}${r?.verified ? " · Verified by your Gradify activity" : ""}`, { key: "dt-post", action: { label: "See the stream", run: () => { location.href = "/app.html#/community/stream"; } } });
        } catch (err) {
          b.disabled = false;
          const m = `${err?.code || ""} ${err?.message || err}`;
          box.querySelector(".dt-perr").textContent = /23505|duplicate/.test(m) ? "You've already posted this one for that day." : String(err?.message || "Couldn't post. Try again.");
          if (/23505|duplicate/.test(m)) { posted.add(`${t.id}:${d}`); paint(); }
        }
      });
    }, { label: `Post ${t.name}`, cls: "dt-postsheet" });
  }
  // ---------- Story: the year in dots, six ways to look at it ----------
  // chapters ("eras"): a name over a stretch of days (Exam sprint, Summer reset), a bookmark and a shift in colour
  const erasNow = () => (D.sample ? [] : (D.eras || []).slice().sort((a, b) => (a.from < b.from ? -1 : 1)));
  const eraOf = (d) => erasNow().filter((e) => e.from <= d && d <= e.to).at(-1) || null;
  const eraHex = (e) => (PALETTE[e.hue] || PALETTE.plum).hex;
  // the days worth a sparkle: a habit's new level, the 100th day in dots
  const msNow = () => once("ms", () => milestoneDays(listNow(), { year, now: now(), dotDays: storyNow().months.flat().filter((c) => c.lvl && !c.future).map((c) => c.d) }));
  const bounceNow = () => once("bb", () => bounceBack(storyNow().months.flat().map((c) => ({ d: c.d, on: c.lvl > 0, future: c.future || c.today, shield: c.shield }))));
  // every state a day can be in: done (l1–l4, how much of it), perfect (a halo), a shield (a ring), missed (a small
  // muted dot), still to come (an empty ring), a milestone (a sparkle), a note, inside a chapter
  function storyCls(c) {
    if (c.future) return "fut";
    const hi = gridHi && !D.sample ? gridHiNow() : null, hcls = hi ? (hi.hit.has(c.d) ? " hl hit" : hi.after.has(c.d) ? " hl" : "") : "";
    return storyCls0(c) + hcls;
  }
  const gridHiNow = () => once("gridhi", () => { const t = byId(gridHi.habit), sl = byId("sleep"); return insightDays({ lead: gridHi.lead, ctx: D.ctx || {}, sleep: sl ? values(sl) : null, values: t ? values(t) : new Map(), now: now() }); });
  // shading by effort (a switch under the year): a day's depth is how much of it was in (40%), its focus minutes (40%,
  // full at 90) and whether a focus block was finished as planned (20%); days off are rest, never "missed"
  const focusByDay = () => once("fbd", () => { const m = new Map(); for (const s of D.sample ? [] : D.sessions || []) { const k = keyOf(s.t), o = m.get(k) || { min: 0, ok: false, blocks: 0 }; o.min += Number(s.m) || 0; if (s.ok) { o.ok = true; o.blocks++; } m.set(k, o); } return m; });
  const effortLvl = (c) => (c.lvl ? effortLevel(dayEffort({ done: c.done, total: c.total, ...(focusByDay().get(c.d) || {}) })) : 0);
  const effortOn = () => D.shade === "effort" && !D.sample;
  function storyCls0(c) {
    const e = eraOf(c.d);
    const pz = !c.lvl && pausedNow().get(c.d), eff = effortOn();
    return `l${eff ? effortLvl(c) : c.lvl}${c.perfect ? " pf" : ""}${pz ? ` pz pz-${pz}` : c.shield ? " sh" : ""}${!c.lvl && !c.shield && !c.today ? (eff ? " rest" : " miss") : ""}${eff && backNow().has(c.d) ? " cb" : ""}${msNow().has(c.d) ? " ms" : ""}${!D.sample && D.notes?.[c.d] ? " nt" : ""}${!D.sample && D.voice?.[c.d] ? " vm" : ""}${capsNow().has(c.d) ? " cap" : ""}${!D.sample && D.marks?.[c.d] ? " bm" : ""}${!D.sample && D.stamps?.[c.d] ? " evt" : ""}${c.today ? " now" : ""}${e ? " era" : ""}${e && e.from === c.d ? " eras" : ""}`;
  }
  const eraStyle = (c) => { const e = !c.future && eraOf(c.d); return e ? ` style="--eh:${eraHex(e)}"` : ""; };
  const dayTitle = (c) => `${longDate(c.d)}: ${c.shield ? "covered by a shield" : c.total ? `${c.done} of ${c.total}` : "nothing tracked"}${effortOn() && focusByDay().get(c.d)?.min ? ` · ${Math.round(focusByDay().get(c.d).min)} min focus` : ""}${c.perfect ? ", a perfect day" : ""}${msNow().has(c.d) ? ` · ${msNow().get(c.d).join(", ")}` : ""}${eraOf(c.d) ? ` · ${eraOf(c.d).name}` : ""}${!D.sample && D.marks?.[c.d] ? ` · ${D.marks[c.d].label}` : ""}`;
  const SVIEWS = [["year", "Year"], ["month", "Month"], ["week", "Week"], ["cmp", "Compare"], ["orbit", "Orbit"], ["rings", "Rings"], ["life", "Lifetime"], ["club", "Clubs"]];
  function storyHeroHtml() {
    const y = storyNow(), st = y.stats, back = backNow().size, sv = SVIEWS.some(([k]) => k === D.sview) ? D.sview : "year";
    let i = 0;
    const caps = capsNow(), dot = (c) => { i++; return c.future ? `<i class="fut${caps.has(c.d) ? " cap" : ""}" style="--i:${i}"${caps.has(c.d) ? ` title="${esc(`A letter to yourself opens here, ${opensIn(c.d, now())}`)}"` : ""}></i>` : `<i class="${storyCls(c)}" data-dayview="${c.d}" title="${esc(dayTitle(c))}" style="--i:${i}${eraOf(c.d) ? `;--eh:${eraHex(eraOf(c.d))}` : ""}"></i>`; };
    const yearView = () => `<div class="dt-sgrid">${y.months.map((m, k) => `<div class="dt-srow"><span class="dt-m">${MONTH_NAMES[k]}</span><span class="dt-srail">${m.map(dot).join("")}</span><span class="dt-n">${m.filter((c) => c.lvl).length || "–"}</span></div>`).join("")}</div>`;
    const cur = month || { y: year, m: new Date(now()).getMonth() }, mm = cur.y === year ? y.months[cur.m] : null;
    const calView = () => mm ? `<div class="dt-mhead"><button type="button" data-month="-1" ${cur.m === 0 ? "disabled" : ""} aria-label="Earlier month">‹</button><b>${MONTH_NAMES[cur.m]} ${cur.y}</b><button type="button" data-month="1" ${cur.m >= new Date(now()).getMonth() && cur.y === new Date(now()).getFullYear() ? "disabled" : ""} aria-label="Later month">›</button></div>
      <div class="dt-scal"><div class="dt-wd" aria-hidden="true">${WEEKDAYS.map((w) => `<span>${w}</span>`).join("")}</div><div class="dt-scells">${Array.from({ length: new Date(cur.y, cur.m, 1).getDay() }, () => "<span></span>").join("")}${mm.map((c) => c.future ? `<span class="fut">${c.day}</span>` : `<button type="button" class="${storyCls(c)}"${eraStyle(c)} data-dayview="${c.d}" aria-label="${esc(`${dayTitle(c)}. Open the day`)}">${c.day}</button>`).join("")}</div></div>` : "";
    const views = { year: yearView, month: calView, week: weekViewHtml, cmp: compareHtml, orbit: orbitHtml, rings: ringsHtml, life: lifeViewHtml, club: clubViewHtml };
    const bb = bounceNow();
    const vmins = D.sample ? 0 : (D.sessions || []).filter((x) => keyOf(x.t).startsWith(String(year))).reduce((a, x) => a + (x.m || 0), 0);
    const stats = [["Days in dots", fmt(st.days)], ["Verified hours", `${fmt(Math.round(vmins / 6) / 10)}h`], ["Comebacks", fmt(back)], ["Perfect days", fmt(st.perfect)]];
    const run = checkInStreak(listNow(), { now: now(), frozen: frozenNow() }), sh = shields();
    return `<article class="dt-card2 dt-story">
      <div class="dt-sthead"><div><span class="dt-kick">Your story</span><h3>${year} in dots</h3>${runLine()}</div>
        <div class="dt-stacts">${sv === "year" ? `<button type="button" class="dt-link" data-replay>${icon("sparkles")}Replay</button>` : ""}<button type="button" class="dt-link" data-wrapped>Your year</button><button type="button" class="dt-link" data-capsule>${icon("lock")}Letter</button><button type="button" class="dt-link" data-poster>${icon("print")}Print</button></div></div>
      <div class="dt-seg sm dt-sviews" role="radiogroup" aria-label="Show">${SVIEWS.map(([k, n]) => `<button type="button" role="radio" aria-checked="${sv === k}" data-sview="${k}">${n}</button>`).join("")}</div>
      <div class="dt-hero"><span class="dt-flank"><span class="dt-well big" style="--hue:#ff8a00">${icon("flame")}</span><b>${fmt(st.best)}</b><small>Best streak</small></span>
        <span class="dt-herobig"><b>${fmt(run.run)}</b><small>Day streak</small></span>
        <span class="dt-flank"><span class="dt-well big" style="--hue:#3c78d8">${icon("shield")}</span><b>${sh.n}</b><small>Shield${sh.n === 1 ? "" : "s"}</small></span></div>
      ${consistHtml()}
      <dl class="dt-ststats dt-tiles">${stats.map(([k, v]) => `<div><dd>${v}</dd><dt>${k}</dt></div>`).join("")}</dl>
      ${gridHi ? `<p class="dt-hibar">${icon("bulb")}<span>On the grid: ${esc(gridHi.line)} <small>Outlined: the days after. Filled: the ones it got done.</small></span><button type="button" class="dt-link sm" data-hiclear>Clear</button></p>` : ""}
      ${bb.offs >= 2 ? `<p class="dt-bounce">${icon("route")}<span>${bb.back === bb.offs ? `After every day off this year, you were back within two days <b>(${bb.offs} of ${bb.offs})</b>.` : `After a day off, you were back within two days <b>${bb.back} of ${bb.offs}</b> times (${Math.round(bb.rate * 100)}%).`}</span></p>` : ""}
      <div class="dt-sview${gridHi && sv === "year" ? " dt-hion" : ""}" role="group" aria-label="${esc(`${year}, one dot a day: ${st.days} days checked in`)}">${(views[sv] || yearView)()}</div>
      ${sv === "year" || sv === "month" ? `<p class="dt-legend2 dt-slegend"><span class="dt-ramp"><small>Less</small>${[0, 1, 2, 3, 4].map((l) => `<i class="l${l}"></i>`).join("")}<small>More</small></span><span class="pf"><i></i>Perfect</span><span class="sh"><i></i>Shield</span>${effortOn() ? `<span class="rest"><i></i>Rest</span><span class="cb"><i></i>Back again</span>` : `<span class="miss"><i></i>Missed</span>`}<span class="ms"><i></i>Milestone</span><span class="nt"><i></i>Note</span></p>
      ${D.sample ? "" : `<div class="dt-shade"><span>Shade by</span><div class="dt-seg sm" role="radiogroup" aria-label="Shade the year by"><button type="button" role="radio" aria-checked="${!effortOn()}" data-shade="checkins">Check-ins</button><button type="button" role="radio" aria-checked="${effortOn()}" data-shade="effort">Effort</button></div>${effortOn() ? `<small>Depth: focus minutes, how much of the day was in, finished blocks. Days off are rest.</small>` : ""}</div>`}` : ""}
      ${D.sample ? "" : `<p class="dt-grace">${icon("shield")}<span><b>${sh.n ? `${sh.n} streak shield${sh.n === 1 ? "" : "s"} ready` : "No shields yet"}</b> A shield covers one missed day, so your streak lives on. Clear the three weekly quests to earn one (up to ${MAX_FREEZES}).</span></p>`}
      ${erasHtml()}${storyShareHtml()}</article>${focusVolHtml()}`;
  }
  // ---------- app icons (kit/game/app-icons.js): milestones unlock icons, drawn in a colour from the palette ----------
  const shade = (hex, k = 0.28) => { const n = parseInt(hex.slice(1), 16), c = (v) => Math.round(v * (1 - k)).toString(16).padStart(2, "0"); return `#${c(n >> 16)}${c((n >> 8) & 255)}${c(n & 255)}`; };
  const iconState = () => once("icons", () => {
    const st = storyNow().stats, back90 = Array.from({ length: 90 }, (_, i) => keyOf(now() - i * DAY));
    const pillar = Math.max(0, ...pinned().filter((t) => !t.sensitive).map((t) => { const v = values(t); return back90.filter((d) => (v.get(d) || 0) > 0).length; }));
    return { comebacks: backNow().size, best: st.best, perfect: st.perfect, days: st.days, pillar, evolved: pinned().some((t) => (levelOf2(t)?.level || 0) >= 3) };
  });
  // a toast the first time a new icon unlocks (what was unlocked before this existed isn't news)
  async function iconCheck() {
    if (D.sample) return;
    const A = await import("./app-icons.js"), got = [...A.unlockedIcons(iconState())];
    if (!Array.isArray(D.iconsSeen)) { D.iconsSeen = got; save(); return; }
    const fresh = got.filter((id) => !D.iconsSeen.includes(id)); if (!fresh.length) return;
    D.iconsSeen = [...D.iconsSeen, ...fresh]; save();
    const x = A.APP_ICONS.find((i) => i.id === fresh[0]);
    toast(`New app icon unlocked: ${x.name}`, { key: "dt-icon", action: { label: "See it", run: () => openIcons(x.id) } });
  }
  function openIcons(start = null) {
    if (D.sample) return sampleNotice();
    import("./app-icons.js").then((A) => {
      const got = A.unlockedIcons(iconState()), cur = A.currentIcon();
      let pick = start || cur?.id || "classic", hue = D.iconHue && PALETTE[D.iconHue] ? D.iconHue : Object.keys(PALETTE)[0];
      sheet("", (box, close) => {
        const draw = () => {
          const hex = PALETTE[hue].hex, x = A.APP_ICONS.find((i) => i.id === pick);
          box.innerHTML = `<header class="dt-sh">${icon("grid")}<b>App icons</b>${closeX}</header>
            <ul class="dt-iconsgrid">${A.APP_ICONS.map((i) => { const on = got.has(i.id); return `<li><button type="button" class="dt-iconpick${on ? "" : " locked"}" data-ipick="${i.id}" aria-pressed="${i.id === pick}" ${on ? "" : "disabled"} aria-label="${esc(`${i.name}${on ? "" : `: locked. ${i.how}`}`)}"><span class="dt-iconimg">${A.iconSvg(i.id, on ? hex : "#a1a1aa", on ? shade(hex) : "#71717a")}${on ? "" : `<i>${icon("lock")}</i>`}</span><b>${esc(i.name)}</b><small>${esc(on ? (cur?.id === i.id ? "In use" : "Unlocked") : i.how)}</small></button></li>`; }).join("")}</ul>
            <div class="dt-field"><span>Colour</span>${swatches(hue, "data-ihue")}</div>
            <p class="dt-note">The tab icon changes on every page at once. A Home Screen icon can't change by itself on the web: on iPhone and iPad it uses this one the next time you add Gradify to the Home Screen.</p>
            <button type="button" class="dt-btn" data-iuse>Use ${esc(x.name)}</button>`;
          box.querySelectorAll("[data-ipick]").forEach((b) => b.addEventListener("click", () => { pick = b.dataset.ipick; draw(); box.querySelector(`[data-ipick="${pick}"]`)?.focus(); }));
          box.querySelectorAll("[data-ihue]").forEach((b) => b.addEventListener("click", () => { hue = b.dataset.ihue; draw(); box.querySelector(`[data-ihue="${hue}"]`)?.focus(); }));
          box.querySelector("[data-iuse]").addEventListener("click", async () => { D.iconHue = hue; save(); await A.useIcon(pick, hex, shade(hex)); close(); toast(`App icon: ${x.name}`, { key: "dt-icon", undo: cur ? () => A.useIcon(cur.id, ...(cur.colours || [])) : () => A.useIcon("classic") }); });
        };
        draw();
      }, { label: "App icons", cls: "dt-iconsheet" });
    });
  }
  // ---------- the rhythm finder (kit/game/rhythm.js): when in the day things get done ----------
  const rhythmNow = () => once("rhythm", () => {
    const pts = [...realEvs.filter((e) => e.t && e.k !== "game").map((e) => ({ t: e.t, w: 1 })), ...Object.values(D.times || {}).map((t) => ({ t, w: 0.7 })), ...(D.sessions || []).map((x) => ({ t: x.t + (x.m * 30000), w: Math.min(3, x.m / 25) }))];
    return { ...rhythmOf(pts, { now: now() }), lessons: realEvs.filter((e) => e.t && now() - e.t < 90 * DAY).length, ticks: Object.keys(D.times || {}).length, sessions: (D.sessions || []).length };
  });
  function rhythmHtml() {
    if (D.sample) return "";
    const r = rhythmNow();
    if (!r.n) return "";
    const src = [[r.lessons, "lesson", "lessons and reviews"], [r.ticks, "tick", "habit ticks"], [r.sessions, "focus session", "focus sessions"]].filter(([n]) => n).map(([n, one, many]) => `${n} ${n === 1 ? one : many}`).join(", ");
    return `<article class="dt-card2 dt-rhythmc"><div class="dt-qhead"><div><h3>Your rhythm</h3><small>From ${esc(src)}, the last 90 days</small></div></div>
      <div class="dt-rhythmrow">${rhythmSvg(r)}<p>${esc(rhythmLine(r))}${r.ok ? `<span class="dt-note">Lessons and reviews in Gradify count most: they're verified. Recent weeks count more than old ones.</span>` : ""}</p></div></article>`;
  }
  // ---------- keep it fresh: spaced check-ins for skills ----------
  function skillsHtml() {
    if (D.sample) return "";
    const due = dueSkills(D.skills, now());
    if (!due.length) return "";
    return `<article class="dt-card2 dt-skills"><div class="dt-qhead"><span class="dt-gl">${glassSymbol(ICONS.refresh, { size: 40, seed: "skills", colours: ["#1fae8c", "#40d4b1"] })}</span><div><h3>Keep it fresh</h3><small>${due.length === 1 ? "One skill" : `${due.length} skills`} to check in on</small></div><button type="button" class="dt-link" data-skills>Skills</button></div>
      <ul class="dt-sklist">${due.map((x) => `<li>${icon(x.icon || "sparkles")}<span><b>${esc(x.name)}</b><small>Still got it? ${esc(SKILL_STEPS[x.step])}-day check-in</small></span><span class="dt-skbtns"><button type="button" class="dt-btn soft sm" data-skshaky="${esc(x.id)}">Shaky</button><button type="button" class="dt-btn sm" data-skok="${esc(x.id)}">Got it</button></span></li>`).join("")}</ul></article>`;
  }
  function openSkills() {
    if (D.sample) return sampleNotice();
    sheet("", (box, close) => {
      const draw = () => {
        const list = (D.skills || []).filter((x) => !x.retired);
        box.innerHTML = `<header class="dt-sh">${icon("sparkles")}<b>Keep a skill fresh</b>${closeX}</header>
          <p class="dt-note">Learnt a song, a deck, a recipe, a proof? Gradify checks in at 3, 7, 14 and 30 days, then further apart. Shaky starts it again at three days: that's how things stick.</p>
          <form class="dt-skadd" data-skadd><input name="n" maxlength="40" placeholder="Wonderwall on guitar, Spanish verbs, Mum's dal…" aria-label="A skill" autocomplete="off" autofocus><button type="submit" class="dt-btn">Add</button></form>
          ${list.length ? `<ul class="dt-caplist">${list.map((x) => `<li>${icon(x.icon || "sparkles")}<span><b>${esc(x.name)}</b><small>${esc(skillLine(x, now()))}</small></span><button type="button" class="dt-link" data-skretire="${esc(x.id)}">Done with it</button></li>`).join("")}</ul>` : ""}`;
        box.querySelector("[data-skadd]").addEventListener("submit", (e) => { e.preventDefault(); try { D.skills = [...(D.skills || []), newSkill(new FormData(e.target).get("n"), { now: now() })]; save(); paint(); draw(); box.querySelector("[data-skadd] input")?.focus(); } catch (err) { toast(err.message, { key: "dt-skill" }); } });
        box.querySelectorAll("[data-skretire]").forEach((b) => b.addEventListener("click", () => { D.skills = (D.skills || []).map((x) => (x.id === b.dataset.skretire ? { ...x, retired: keyOf(now()) } : x)); save(); paint(); draw(); }));
      };
      draw();
    }, { label: "Keep a skill fresh" });
  }
  // ---------- the runway to an exam or deadline ----------
  const runwayNow = () => once("runway", () => {
    const dl = D.deadline; if (!dl?.day || D.sample) return null;
    const t = byId(dl.habit), v = t ? values(t) : new Map();
    let done = 0; for (const [d, x] of v) if (d >= (dl.set || d) && d <= keyOf(now()) && x > 0) done += t.options.length === 1 ? 1 : x;
    return { ...runwayOf(dl, done, { now: now() }), t, done };
  });
  const runLine = () => { const r = runwayNow(); return r && !r.passed ? `<small class="dt-runline">${icon("flag")}${r.left === 0 ? `${esc(D.deadline.name)} is today` : `${r.left} day${r.left === 1 ? "" : "s"} to ${esc(D.deadline.name)}`}</small>` : ""; };
  function runwayHtml() {
    const r = runwayNow(); if (!r) return "";
    const dl = D.deadline, t = r.t;
    if (r.passed) return `<article class="dt-card2 dt-runway done"><div class="dt-qhead"><div><h3>${esc(dl.name)} is behind you</h3><small>${esc(longDate(dl.day))}</small></div><button type="button" class="dt-link" data-deadline>New countdown</button></div></article>`;
    const unit = t?.id === "hours" ? "hours" : t?.options.length === 1 ? "days" : "";
    const min = t && dl.goal ? dailyMin(r.perDay, t.id === "hours" ? t.options : [[1]]) : 0;
    const n = Math.min(r.left + 1, 42), today = keyOf(now()), doneToday = t && (values(t).get(today) || 0) > 0;
    const dots = Array.from({ length: n }, (_, i) => `<i class="${i === 0 ? `now${doneToday ? " on" : ""}` : i === n - 1 && r.left < 42 ? "end" : ""}"></i>`).join("");
    const how = !dl.goal ? (t ? `One ${esc(t.name)} dot a day${floorOf(D.floors, t.id) ? `, or the floor (${esc(floorOf(D.floors, t.id))}) on a hard one` : ""}, and you'll walk in ready.` : "")
      : r.rest <= 0 ? `You've done the ${fmt(dl.goal)} ${unit} you planned. Anything more is a bonus: rest counts too.`
      : `<b>${fmt(min)} ${t.id === "hours" ? (min === 1 ? "hour" : "hours") : "a day"}</b>${t.id === "hours" ? " a day" : ""} gets you to ${fmt(dl.goal)} ${unit} with no cramming. ${r.pace === "ahead" ? "You're ahead." : r.pace === "behind" ? "A little behind: today's a good day to catch up." : "Right on pace."}`;
    return `<article class="dt-card2 dt-runway"><div class="dt-qhead"><span class="dt-gl">${glassSymbol(ICONS.flag, { size: 40, seed: "runway", colours: ["#4641ff", "#3c78d8"] })}</span><div><span class="dt-kick">Countdown</span><h3>${r.left === 0 ? `${esc(dl.name)} is today` : `${r.left} day${r.left === 1 ? "" : "s"} to ${esc(dl.name)}`}</h3><small>${esc(longDate(dl.day))}${dl.goal ? ` · ${fmt(r.done)} of ${fmt(dl.goal)} ${unit}` : ""}</small></div><button type="button" class="dt-link" data-deadline>Edit</button></div>
      ${dl.goal ? `<div class="dt-tbar" role="progressbar" aria-label="Toward the goal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(r.share * 100)}"><i style="width:${Math.round(r.share * 100)}%"></i></div>` : ""}
      <div class="dt-runrail" aria-hidden="true">${dots}${r.left >= 42 ? `<span>+${r.left - 41}</span>` : ""}</div>
      ${how ? `<p class="dt-runhow">${how}</p>` : ""}</article>`;
  }
  function openDeadline() {
    if (D.sample) return sampleNotice();
    const pool = pinned().filter((t) => t.kind === "logged" && !t.sensitive), cur = D.deadline || {};
    let name = cur.name || "", day = cur.day || "", habit = cur.habit && byId(cur.habit) ? cur.habit : (pool.find((t) => t.id === "hours") || pool[0])?.id || "", goal = cur.goal || "";
    sheet("", (box, close) => {
      box.innerHTML = `<header class="dt-sh">${icon("flag")}<b>Count down to an exam</b>${closeX}</header>
        <p class="dt-note">Today and your story turn into a runway: the days left, and the least each day needs so it all gets done without cramming.</p>
        <label class="dt-field"><span>What's coming</span><input data-dlname maxlength="30" value="${esc(name)}" placeholder="Finals, Maths paper 1, the essay" autofocus></label>
        <label class="dt-field"><span>On</span><input type="date" data-dlday min="${keyOf(now())}" value="${esc(day)}"></label>
        ${pool.length ? `<label class="dt-field"><span>Getting ready means</span><select data-dlhabit>${pool.map((t) => `<option value="${esc(t.id)}" ${t.id === habit ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>` : ""}
        <label class="dt-field"><span>A goal, if you have one <small>${habit === "hours" ? "hours in all" : "days in all"}</small></span><input type="number" data-dlgoal min="0" max="2000" step="1" value="${esc(goal)}" placeholder="Optional"></label>
        <div class="dt-row2"><button type="button" class="dt-btn" data-dlgo>${icon("flag")}Start the countdown</button>${cur.day ? `<button type="button" class="dt-link" data-dlend>Stop the countdown</button>` : ""}</div>`;
      const q = (k) => box.querySelector(k);
      q("[data-dlhabit]")?.addEventListener("change", (e) => { habit = e.target.value; q(".dt-field small") && (box.querySelectorAll(".dt-field small")[0].textContent = habit === "hours" ? "hours in all" : "days in all"); });
      q("[data-dlgo]").addEventListener("click", () => {
        name = q("[data-dlname]").value.trim().slice(0, 30); day = q("[data-dlday]").value; goal = Number(q("[data-dlgoal]").value) || 0;
        if (!name || !day || day < keyOf(now())) return toast("Give it a name and a day from today on.", { key: "dt-dl" });
        D.deadline = { name, day, habit, goal, set: cur.day === day && cur.set ? cur.set : keyOf(now()) }; save(); close(); paint(); toast(`Counting down to ${name}`, { key: "dt-dl" });
      });
      q("[data-dlend]")?.addEventListener("click", () => { const was = D.deadline; delete D.deadline; save(); close(); paint(); toast("Countdown stopped", { key: "dt-dl", undo: () => { D.deadline = was; save(); paint(); } }); });
    }, { label: "Count down to an exam" });
  }
  // ---------- the week in review: Sundays and Monday mornings (or from ⌘K), the week by effort, the days you came back,
  // one kind line, one button. Private trackers stay out, as everywhere the week is summed up ----------
  let reviewForce = false;
  const reviewWk = () => { const d = new Date(now()); return reviewForce || d.getDay() !== 1 ? weekOf(now()) : weekOf(now() - DAY); };
  function reviewHtml() {
    if (D.sample || !hasOwnData()) return "";
    const d = new Date(now()), due = d.getDay() === 0 || (d.getDay() === 1 && d.getHours() < 12), wk = reviewWk();
    if (!reviewForce && (!due || D.revHide === wk)) return "";
    const list = listNow().filter((x) => !x.tracker.sensitive), today = keyOf(now());
    const days = Array.from({ length: 7 }, (_, i) => keyOf(at12(wk) + i * DAY)).filter((x) => x <= today).map((x) => ({ d: x, ...checkIn(list, x) }));
    if (!days.length) return "";
    const r = weekReview(days, { focus: focusByDay(), back: backNow() }), wd = (x, f = "short") => new Date(at12(x)).toLocaleDateString("en-GB", { weekday: f });
    const fm = r.focusMin >= 60 ? `${Math.floor(r.focusMin / 60)}h ${String(r.focusMin % 60).padStart(2, "0")}m` : `${r.focusMin}m`;
    const pills = `${r.comebacks.slice(0, 3).map((x) => `<span class="dt-wrpill">${icon("route")}${esc(wd(x))} · Back again</span>`).join("")}${r.comebacks.length > 3 ? `<span class="dt-wrpill more">+${r.comebacks.length - 3}</span>` : ""}`;
    return `<article class="dt-card2 dt-wrev" aria-label="Week in review">
      <div class="dt-wrhead"><span class="dt-kick">Week in review</span><button type="button" class="dt-link sm" data-wrevx>Hide until next week</button></div>
      <div class="dt-wrdots" role="img" aria-label="${esc(r.rows.map((x) => `${wd(x.d, "long")}: ${x.done ? `${x.done} of ${x.total}${x.min ? `, ${Math.round(x.min)} min focus` : ""}${x.back ? ", back again" : ""}` : "rest"}`).join("; "))}">${r.rows.map((x) => `<span><i class="l${x.lvl}${x.done ? "" : " rest"}${x.back ? " cb" : ""}"></i><small>${esc(wd(x.d, "narrow"))}</small></span>`).join("")}</div>
      <dl class="dt-wrstats"><div><dd>${r.daysIn}/${r.rows.length}</dd><dt>days in</dt></div><div><dd>${fm}</dd><dt>focus</dt></div><div><dd>${r.blocks}</dd><dt>block${r.blocks === 1 ? "" : "s"} finished</dt></div></dl>
      ${pills ? `<div class="dt-wrpills">${pills}</div>` : ""}
      <p class="dt-wrline">${icon("sparkles")}<span>${esc(r.line)}</span></p>
      <div class="dt-wract"><button type="button" class="dt-btn" data-wrgo="${r.cta.mins}">${icon("clock")}${esc(r.cta.label)}</button>${resetDue(D.resetDone, now()) ? `<button type="button" class="dt-btn soft" data-reset>${icon("refresh")}Sunday reset</button>` : ""}</div></article>`;
  }
  // ---------- the Sunday reset: a minute at the end of the week ----------
  function resetCardHtml() {
    if (D.sample || !hasOwnData()) return "";
    const wk = resetDue(D.resetDone, now()); if (!wk) return "";
    return `<button type="button" class="dt-card2 dt-capcard dt-resetcard" data-reset><span class="dt-gl">${glassSymbol(ICONS.calendar, { size: 40, seed: "reset", colours: ["#4641ff", "#3c78d8"] })}</span><span><b>Sunday reset</b><small>A minute: look back at the week, then set up the next one</small></span></button>`;
  }
  function openReset() {
    if (D.sample) return sampleNotice();
    const wk = resetDue(D.resetDone, now()) || weekOf(now()), days = Array.from({ length: 7 }, (_, i) => keyOf(at12(wk) + i * DAY)).filter((d) => d <= keyOf(now()));
    const pool = pinned().filter((t) => !t.sensitive && t.kind !== "auto"), L = lineupNow();
    let step = 0, core = L.core.length ? [...L.core] : pool.slice(0, 3).map((t) => t.id), goals = { ...L.goals };
    const q = questsNow(), list = pinned().map((t) => ({ tracker: t, values: values(t) }));
    sheet("", (box, close) => {
      const steps = [
        ["The week", () => { const cs = days.map((d) => ({ d, ...checkIn(list, d) })), on = cs.filter((c) => c.done).length;
          return `<div class="dt-rweek">${cs.map((c) => `<span><i class="l${!c.done ? 0 : c.perfect ? 4 : c.pct >= 2 / 3 ? 3 : c.pct >= 1 / 3 ? 2 : 1}"></i><small>${new Date(at12(c.d)).toLocaleDateString("en-GB", { weekday: "narrow" })}</small></span>`).join("")}</div>
            <p class="dt-rline"><b>${on} of ${days.length} days</b> in dots${cs.filter((c) => c.perfect).length ? `, ${cs.filter((c) => c.perfect).length} perfect` : ""}. ${on >= 5 ? "A strong week." : on >= 3 ? "A solid week." : "A quiet week happens. Next one's fresh."}</p>`; }],
        ["Quests", () => q.quests.length ? `<ul class="dt-qlist">${q.quests.map((x) => `<li class="${x.done ? "done" : ""}">${icon(x.done ? "check" : x.icon)}<span><b>${esc(x.title)}</b></span></li>`).join("")}</ul><p class="dt-note">${q.done ? `${q.done} done: they go into your history and new ones start on Monday.` : "None finished this time. New ones start on Monday."}</p>` : `<p class="dt-note">No quests this week.</p>`],
        ["The bench", () => `<p class="dt-note">Starters are the habits you'll aim at this week. Tap to swap one with the bench. Up to four.</p>
          <div class="dt-rbench"><div><h4>Starters</h4>${core.map((id) => byId(id)).filter(Boolean).map((t) => `<button type="button" class="dt-chip2" data-rb="${esc(t.id)}" aria-pressed="true" style="${tint(t)}">${icon(t.icon || "check")}${esc(t.name)}</button>`).join("") || `<small>None yet</small>`}</div>
          <div><h4>Bench</h4>${pool.filter((t) => !core.includes(t.id)).map((t) => `<button type="button" class="dt-chip2" data-rb="${esc(t.id)}" aria-pressed="false" style="${tint(t)}">${icon(t.icon || "check")}${esc(t.name)}</button>`).join("") || `<small>Empty</small>`}</div></div>`],
        ["Next week", () => `<p class="dt-note">How many days for each? Go for what a normal week allows.</p><ul class="dt-rgoals">${core.map((id) => byId(id)).filter(Boolean).map((t) => { const g = goals[t.id] || 4; return `<li style="${tint(t)}">${icon(t.icon || "check")}<b>${esc(t.name)}</b><span class="dt-step"><button type="button" data-rg="${esc(t.id)}" data-d="-1" aria-label="${esc(`Fewer days of ${t.name}`)}">−</button><output>${g}</output><button type="button" data-rg="${esc(t.id)}" data-d="1" aria-label="${esc(`More days of ${t.name}`)}">+</button></span></li>`; }).join("")}</ul>`],
      ];
      const draw = () => {
        const [title, body] = steps[step];
        box.innerHTML = `<header class="dt-sh">${icon("refresh")}<b>Sunday reset</b><span class="dt-rsteps" aria-label="${esc(`Step ${step + 1} of ${steps.length}`)}">${steps.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</span>${closeX}</header>
          <h4 class="dt-rtitle">${esc(title)}</h4>${body()}
          <div class="dt-row2">${step ? `<button type="button" class="dt-link" data-rback>Back</button>` : "<span></span>"}<button type="button" class="dt-btn" data-rnext>${step === steps.length - 1 ? "Set up the week" : "Next"}</button></div>`;
        box.querySelectorAll("[data-rb]").forEach((b) => b.addEventListener("click", () => { const id = b.dataset.rb; if (core.includes(id)) core = core.filter((x) => x !== id); else if (core.length < 4) core = [...core, id]; else return toast("Four starters at most. Bench one first.", { key: "dt-reset" }); draw(); }));
        box.querySelectorAll("[data-rg]").forEach((b) => b.addEventListener("click", () => { const id = b.dataset.rg; goals[id] = Math.max(1, Math.min(7, (goals[id] || 4) + Number(b.dataset.d))); draw(); box.querySelector(`[data-rg="${CSS.escape(id)}"][data-d="${b.dataset.d}"]`)?.focus(); }));
        box.querySelector("[data-rback]")?.addEventListener("click", () => { step--; draw(); });
        box.querySelector("[data-rnext]").addEventListener("click", () => {
          if (step < steps.length - 1) { step++; draw(); box.querySelector("[data-rnext]")?.focus(); return; }
          if (q.done) D.questLog = [...(D.questLog || []), { week: wk, done: q.quests.filter((x) => x.done).map((x) => x.title) }].slice(-52);
          const next = keyOf(at12(wk) + 7 * DAY);
          D.lineup = { core, goals: Object.fromEntries(core.map((id) => [id, goals[id] || 4])), week: next, swaps: 0 }; D.resetDone = wk; save(); close(); paint();
          toast("Next week is set. Have a good Sunday.", { key: "dt-reset" });
        });
      };
      draw();
    }, { label: "Sunday reset", cls: "dt-resetsheet" });
  }
  // ---------- the morning brief: yesterday, today's three, open slipstreams ----------
  let slips = null;
  function briefNow() {
    const today = keyOf(now()), list = pinned().map((t) => ({ tracker: t, values: values(t) })), y = checkIn(list, keyOf(now() - DAY)), st = checkInStreak(list, { now: now(), frozen: frozenNow() });
    const rows = pinned().filter((t) => !t.sensitive && t.kind === "logged").map((t) => { const v = values(t); let n = 0; for (let i = 1; i <= 30; i++) if ((v.get(keyOf(now() - i * DAY)) || 0) > 0) n++; return { id: t.id, name: t.name, done: (v.get(today) || 0) > 0, c: n / 30 }; });
    const roots = Object.values(anchors()), first = [D.deadline?.habit, ...roots].filter(Boolean);
    return briefOf({ yesterday: { done: y.done, total: y.total }, streak: st.run, top: topThree(rows, { first }), slips: slips || [], due: dueSkills(D.skills, now()), runway: runwayNow(), deadline: D.deadline });
  }
  // the brief on the lock screen (push-send delivers it at the digest hour): tomorrow's, written from tonight's board.
  // Only names of non-private habits go up; mood, crying and period never do.
  function tomorrowBrief() {
    const tm = now() + DAY, list = pinned().filter((t) => !t.sensitive).map((t) => ({ tracker: t, values: values(t) })), y = checkIn(list, keyOf(now())), st = checkInStreak(list, { now: now(), frozen: frozenNow() });
    const rows = pinned().filter((t) => !t.sensitive && t.kind === "logged").map((t) => { const v = values(t); let n = 0; for (let i = 0; i < 30; i++) if ((v.get(keyOf(now() - i * DAY)) || 0) > 0) n++; return { id: t.id, name: t.name, done: false, c: n / 30 }; });
    const roots = Object.values(anchors()), first = [D.deadline?.habit, ...roots].filter(Boolean), rw = D.deadline ? runwayOf(D.deadline, 0, { now: tm }) : null;
    const b = briefOf({ yesterday: { done: y.done, total: y.total }, streak: y.done === y.total && y.total ? st.run : 0, top: topThree(rows, { first }), due: dueSkills(D.skills, tm), runway: rw, deadline: D.deadline });
    return b.lines.join(" ").slice(0, 300);
  }
  let briefT = 0;
  function briefSoon() {
    if (!D.briefPush || D.sample || soc.state !== "ready") return;
    clearTimeout(briefT); briefT = setTimeout(() => { soc.db.from("dot_briefs").upsert({ user_id: soc.me?.user_id, for_day: keyOf(now() + DAY), body: tomorrowBrief(), updated_at: new Date().toISOString() }).then(() => {}, () => {}); }, 4000);
  }
  function briefHtml() {
    if (D.sample || !hasOwnData() || !isMorning(now()) || D.briefSeen === keyOf(now())) return "";
    const b = briefNow();
    return `<article class="dt-card2 dt-brief"><div class="dt-qhead"><span class="dt-gl">${glassSymbol(ICONS.sun, { size: 40, seed: "brief", colours: ["#ff8a00", "#ffc002"] })}</span><div><span class="dt-kick">${icon("sun")}Morning brief</span><h3>${esc(b.title)}</h3></div><button type="button" class="dt-link" data-briefok>Got it</button></div>
      <ul class="dt-blines">${b.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></article>`;
  }
  // ---------- time capsules: a letter to a future dot (kit/game/story-more.js), on this device only ----------
  const capsNow = () => once("caps", () => (D.sample ? new Map() : capsuleDays(D.capsules || [])));
  function openCapsule() {
    if (D.sample) return sampleNotice();
    let day = "", text = "";
    sheet("", (box, close) => {
      const draw = () => {
        const sealed = (D.capsules || []).filter((c) => capsuleState(c, now()) === "sealed").sort((a, b) => (a.day < b.day ? -1 : 1));
        box.innerHTML = `<header class="dt-sh">${icon("lock")}<b>A letter to a future dot</b>${closeX}</header>
          <p class="dt-note">Write to the you who reaches that day. It's sealed: you can't read it again until then, and it stays on this device.</p>
          <label class="dt-field"><span>The letter</span><textarea rows="4" maxlength="${CAPSULE_MAX}" data-captext placeholder="What do you hope you'll have done? What should future you remember about now?" autofocus>${esc(text)}</textarea></label>
          <div class="dt-field"><span>Opens on</span><div class="dt-capdays">${capsuleSuggestions(now(), { exam: D.deadline?.day || "", examName: D.deadline?.name || "" }).map(([n, d]) => `<button type="button" class="dt-chip2" data-capday="${d}" aria-pressed="${d === day}">${esc(n)}<small>${esc(longDate(d))}</small></button>`).join("")}</div>
            <input type="date" data-capdate min="${keyOf(now() + DAY)}" value="${esc(day)}" aria-label="Or pick a day"></div>
          <button type="button" class="dt-btn" data-capseal ${day && text.trim() ? "" : "disabled"}>${icon("lock")}Seal it</button>
          ${sealed.length ? `<h4 class="dt-tgh">Sealed<small>${sealed.length}</small></h4><ul class="dt-caplist">${sealed.map((c) => `<li>${icon("lock")}<span><b>${esc(longDate(c.day))}</b><small>Written ${esc(longDate(c.sealed))} · opens ${esc(opensIn(c.day, now()))}</small></span></li>`).join("")}</ul>` : ""}`;
        const ta = box.querySelector("[data-captext]"), go = box.querySelector("[data-capseal]");
        const ready = () => { go.disabled = !(day && text.trim()); };
        ta.addEventListener("input", () => { text = ta.value; ready(); });
        box.querySelectorAll("[data-capday]").forEach((b) => b.addEventListener("click", () => { day = b.dataset.capday; draw(); box.querySelector(`[data-capday="${day}"]`)?.focus(); }));
        box.querySelector("[data-capdate]").addEventListener("change", (e) => { day = e.target.value; box.querySelectorAll("[data-capday]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.capday === day))); ready(); });
        go.addEventListener("click", () => {
          try { const c = sealCapsule(text, day, { now: now() }); D.capsules = [...(D.capsules || []), c]; save(); close(); paint(); toast(`Sealed. It opens ${opensIn(c.day, now())}, on ${longDate(c.day)}.`, { key: "dt-cap" }); }
          catch (err) { toast(err.message, { key: "dt-cap" }); }
        });
      };
      draw();
    }, { label: "A letter to a future dot" });
  }
  function openLetter(id) {
    const c = (D.capsules || []).find((x) => x.id === id); if (!c || capsuleState(c, now()) === "sealed") return;
    if (!c.opened) { c.opened = keyOf(now()); save(); paint(); }
    sheet(`<header class="dt-sh">${icon("sparkles")}<b>From you, ${esc(longDate(c.sealed))}</b>${closeX}</header><blockquote class="dt-letter">${esc(c.text)}</blockquote><p class="dt-note">Sealed ${esc(longDate(c.sealed))}, opened ${esc(longDate(c.opened))}.</p>`, null, { label: "A letter from you", cls: "dt-lettersheet" });
  }
  // letters whose day has come and haven't been read: a card at the top of Today
  function lettersHtml() {
    if (D.sample) return "";
    const ready = (D.capsules || []).filter((c) => capsuleState(c, now()) === "ready");
    return ready.map((c) => `<button type="button" class="dt-card2 dt-capcard" data-capopen="${esc(c.id)}"><span class="dt-capseal" aria-hidden="true">${icon("lock")}</span><span><b>A letter from you</b><small>Sealed ${esc(longDate(c.sealed))}, for today. Open it</small></span></button>`).join("");
  }
  // ---------- orbit: habits as a small solar system ----------
  function orbitHtml() {
    const hs = pinned().filter((t) => !t.sensitive).map((t) => ({ id: t.id, name: t.name, hex: themeOf(t).hex, values: values(t) }));
    if (!hs.length) return `<p class="dt-note">Put a habit or two on your overview to see them in orbit.</p>`;
    const rows = orbitOf(hs, { now: now() }), stars = rows.filter((r) => r.star);
    return `<div class="dt-orbitwrap">${orbitSvg(rows, { label: `Your habits in orbit: ${stars.length ? `${stars.map((r) => r.name).join(", ")} at the centre` : "no star yet"}` })}</div>
      <ul class="dt-orbitkey">${rows.map((r) => `<li style="--c:${r.hex}"><i class="${r.star ? "star" : ""}"></i><b>${esc(r.name)}</b><small>${Math.round(r.c * 30)}/30${r.m > 0 ? " · speeding up" : r.m < 0 ? " · slowing" : ""}</small></li>`).join("")}</ul>
      <p class="dt-note">The steadiest habits of the last 30 days burn at the centre; the rest orbit further out the less often they happen. A bright trail behind one means it's picking up this week, a faint one that it's slowing.</p>`;
  }
  // ---------- tree rings: every year on Gradify, the first at the core ----------
  function ringsHtml() {
    const ys = yearsWith(trackers().map(values), now()).sort((a, b) => a - b).slice(-12);
    const data = once("rings", () => ys.map((yy) => ({ year: yy, cells: yearInDots(listNow(), { year: yy, now: now(), frozen: frozenNow() }).months.flat() })));
    return `<div class="dt-ringwrap">${ringsSvg(data, { label: `Your years in rings: ${data.map((x) => `${x.year}, ${x.cells.filter((c) => c.lvl).length} days`).join("; ")}` })}</div>
      <p class="dt-note">${data.length === 1 ? "Each year on Gradify adds a ring around this one, like the rings of a tree." : `${data.length} years, the first at the core. January sits at twelve o'clock and runs clockwise.`}</p>`;
  }
  // ---------- compare: two habits, two years or two months, one laid over the other ----------
  // each dot splits on the diagonal: the first in its top half, the second in its bottom half; where they overlap
  // the dot is whole. Two habits this year (Study against Sleep), this year against last, this month against last.
  function compareHtml() {
    const C = { mode: "habits", ...(D.cmp || {}) }, list = pinned(), ids = list.map((t) => t.id);
    const a = byId(ids.includes(C.a) ? C.a : ids[0]), b = byId(ids.includes(C.b) && C.b !== a?.id ? C.b : ids.find((x) => x !== a?.id));
    const y = storyNow(), ny = new Date(now()).getFullYear(), m0 = new Date(now()).getMonth();
    const onStory = (s) => { const set = new Set(s.months.flat().filter((c) => c.lvl > 0).map((c) => c.d)); return (d) => set.has(d); };
    const key = (yy, m, day) => (day <= new Date(yy, m + 1, 0).getDate() ? `${yy}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : null);
    const today = keyOf(now()), past = (d) => (d && d <= today ? d : null);
    let rows, aOn, bOn, an, bn, ca, cb;
    if (C.mode === "years") {
      const prev = yearInDots(listNow(), { year: year - 1, now: now(), frozen: frozenNow() });
      aOn = onStory(y); bOn = onStory(prev); an = String(year); bn = String(year - 1); ca = "var(--st4)"; cb = "color-mix(in srgb, var(--dt-accent) 75%, var(--dt-card))";
      rows = MONTH_NAMES.map((n, m) => [n, Array.from({ length: 31 }, (_, i) => [past(key(year, m, i + 1)), key(year - 1, m, i + 1)])]);
    } else if (C.mode === "months") {
      const pm = new Date(ny, m0 - 1, 1);
      aOn = onStory(y); bOn = pm.getFullYear() === year ? aOn : onStory(yearInDots(listNow(), { year: pm.getFullYear(), now: now(), frozen: frozenNow() }));
      an = MONTH_NAMES[m0]; bn = MONTH_NAMES[pm.getMonth()]; ca = "var(--st4)"; cb = "color-mix(in srgb, var(--dt-accent) 75%, var(--dt-card))";
      rows = [["", Array.from({ length: 31 }, (_, i) => [past(key(ny, m0, i + 1)), key(pm.getFullYear(), pm.getMonth(), i + 1)])]];
    } else {
      if (!a || !b) return `<p class="dt-note">Put two habits on your overview to lay one over the other.</p>`;
      const va = values(a), vb = values(b); aOn = (d) => (va.get(d) || 0) > 0; bOn = (d) => (vb.get(d) || 0) > 0;
      an = a.name; bn = b.name; ca = themeOf(a).hex; cb = themeOf(b).hex;
      rows = MONTH_NAMES.map((n, m) => [n, Array.from({ length: 31 }, (_, i) => { const d = past(key(year, m, i + 1)); return [d, d]; })]);
    }
    // counted over days that have happened (on the first side); the second side's later days still show, lighter
    const r = compareDays(rows.flatMap(([, cells]) => cells).filter(([da]) => da), aOn, bOn), stack = C.mode === "habits" && !!C.stack;
    // stacked days: how much more often the second happens on the first's days (habits only)
    const lift = C.mode === "habits" ? stackLift(rows.flatMap(([, cells]) => cells).map(([da]) => da).filter(Boolean), aOn, bOn) : null;
    const cellAt = ([da, db]) => {
      if (!da && !db) return `<i class="x"></i>`;
      const x = !!(da && aOn(da)), z = !!(db && bOn(db)), what = x && z ? "both" : x ? an : z ? bn : "neither";
      return `<i class="cx${x ? " a" : ""}${z ? " b" : ""}${stack ? (x && z ? " stk" : " dim") : ""}${!da ? " fut" : ""}" ${da ? `data-dayview="${da}"` : ""} title="${esc(`${da ? longDate(da) : db}: ${what}`)}"></i>`;
    };
    const pick = (slot, cur) => `<select data-cmp-${slot} aria-label="${slot === "a" ? "First habit" : "Second habit"}">${list.map((t) => `<option value="${esc(t.id)}" ${t.id === cur?.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select>`;
    return `<div class="dt-cmpbar"><div class="dt-seg sm" role="radiogroup" aria-label="Compare">${[["habits", "Two habits"], ["years", "Two years"], ["months", "Two months"]].map(([m, l]) => `<button type="button" role="radio" aria-checked="${C.mode === m}" data-cmpmode="${m}">${l}</button>`).join("")}</div>
        ${C.mode === "habits" ? `<div class="dt-cmppick">${pick("a", a)}<span>with</span>${pick("b", b)}<button type="button" class="dt-chip2" data-cmpstack aria-pressed="${stack}">${icon("chain")}Stacked days</button></div>` : ""}</div>
      <div class="dt-cmpgrid" style="--ca:${ca};--cb:${cb}">${rows.map(([n, cells]) => `<div class="dt-srow"><span class="dt-m">${n}</span><span class="dt-srail">${cells.map(cellAt).join("")}</span><span class="dt-n"></span></div>`).join("")}</div>
      <p class="dt-cmpkey" style="--ca:${ca};--cb:${cb}"><span><i class="cx a"></i>${esc(an)}</span><span><i class="cx b"></i>${esc(bn)}</span><span><i class="cx a b"></i>Both</span></p>
      <p class="dt-cmpline"><b>${Math.round(r.overlap * 100)}%</b> overlap. ${esc(compareLine(r, an, bn))}</p>${lift ? `<p class="dt-cmplift">${lift.a >= 7 && lift.b >= 3 && lift.lift ? `<b>${lift.lift.toFixed(1)}×</b>` : ""}${esc(stackLine(lift, an, bn))}</p>` : ""}`;
  }
  // a week up close: every tracker, seven days, the day's dot underneath
  function weekViewHtml() {
    const days = weekDays(now(), D.swk || 0), list = pinned(), y = storyNow(), byDay = new Map(y.months.flat().map((c) => [c.d, c]));
    const today = keyOf(now()), head = days.map((d) => `<span class="${d === today ? "now" : ""}"><small>${new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${Number(d.slice(8))}</b></span>`).join("");
    const row = (t) => { const v = values(t), th = themeOf(t);
      return `<div class="dt-wkrow" style="${tint(t)}"><span class="dt-wkname">${icon(t.icon || "check")}<span>${esc(t.name)}</span></span>${days.map((d) => { const x = v.get(d) || 0, l = x > 0 ? levelOf(t, x) : 0;
        return d > today ? `<i class="fut"></i>` : `<i class="${l ? "on" : d === today ? "fut" : "miss"}" data-dayview="${d}" ${l ? `style="--c:${colourOf(t, l, th)}"` : ""} title="${esc(`${t.name}, ${longDate(d)}: ${x > 0 ? valueLabel(t, x) : "nothing"}`)}"></i>`; }).join("")}</div>`; };
    const from = new Date(`${days[0]}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }), to = new Date(`${days[6]}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    return `<div class="dt-mhead"><button type="button" data-swk="-1" aria-label="Earlier week">‹</button><b>${from} – ${to}</b><button type="button" data-swk="1" ${(D.swk || 0) >= 0 ? "disabled" : ""} aria-label="Later week">›</button></div>
      <div class="dt-wk"><div class="dt-wkrow head"><span></span>${head}</div>${list.map(row).join("")}
        <div class="dt-wkrow all"><span class="dt-wkname"><b>The day</b></span>${days.map((d) => { const c = byDay.get(d); return !c || c.future ? `<i class="fut"></i>` : `<i class="${storyCls(c)}" data-dayview="${d}"></i>`; }).join("")}</div></div>`;
  }
  // every year there's something in, as a block of weeks
  function lifeViewHtml() {
    const years = yearsWith(trackers().map(values), now());
    const block = (yy) => {
      const s = yy === year ? storyNow() : yearInDots(listNow(), { year: yy, now: now(), frozen: frozenNow() }), cells = s.months.flat(), lead = new Date(yy, 0, 1).getDay();
      return `<div class="dt-life"><button type="button" class="dt-lifey" data-lyear="${yy}"><b>${yy}</b><small>${s.stats.days} day${s.stats.days === 1 ? "" : "s"} · best run ${s.stats.best}</small></button>
        <div class="dt-lgrid" aria-hidden="true">${Array.from({ length: lead }, () => "<i class=\"x\"></i>").join("")}${cells.map((c) => `<i class="${c.future ? "fut" : `l${c.lvl}${c.perfect ? " pf" : ""}`}"></i>`).join("")}</div></div>`;
    };
    return `<div class="dt-lives">${years.map(block).join("")}</div><p class="dt-note">Every year you've kept, a column a week. Tap a year to open it.</p>`;
  }
  // by club: the last 26 weeks of each part of life, a cell a week (private trackers never count)
  function clubViewHtml() {
    const weeks = 26, end = new Date(now()); end.setHours(12, 0, 0, 0); end.setDate(end.getDate() + (6 - end.getDay()));
    const rows = CLUBS.map(([slug, name, ic]) => {
      const ts = trackers().filter((t) => shareable(t) && clubFor(t) === slug); if (!ts.length) return null;
      const vs = ts.map(values), onDay = (d) => vs.some((v) => (v.get(d) || 0) > 0);
      let total = 0;
      const cells = Array.from({ length: weeks }, (_, w) => { let n = 0; for (let k = 0; k < 7; k++) { const d = keyOf(end.getTime() - ((weeks - 1 - w) * 7 + (6 - k)) * DAY); if (d <= keyOf(now()) && onDay(d)) n++; } total += n; return n; });
      return { slug, name, ic, cells, total };
    }).filter(Boolean);
    if (!rows.length) return `<p class="dt-note">Pin a habit that belongs to a club (study, reading, fitness…) and it shows up here.</p>`;
    return `<div class="dt-clubs">${rows.map((r) => `<div class="dt-club"><span class="dt-wkname">${icon(r.ic)}<span>${esc(r.name)}</span></span><span class="dt-crail">${r.cells.map((n) => `<i class="l${n === 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 4}" title="${n} of 7 days"></i>`).join("")}</span><b>${r.total}</b></div>`).join("")}</div>
      <p class="dt-note">The last 26 weeks, a cell a week: the more days, the deeper. Private trackers never count.</p>`;
  }
  // bookmarks: single days that mattered (term starts, an exam, a trip, a breakthrough), flagged on the grid
  function marksHtml() {
    const ms = Object.entries(D.marks || {}).filter(([d]) => d.startsWith(String(year))).sort(([a], [b]) => (a < b ? -1 : 1));
    if (!ms.length) return "";
    return `<div class="dt-marks"><span class="dt-kick">Bookmarks</span>${ms.map(([d, m]) => `<button type="button" class="dt-mark" data-dayview="${d}">${icon(MARKS.find(([k]) => k === m.kind)?.[2] || "flag")}<span>${esc(m.label)}</span><small>${esc(new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</small></button>`).join("")}</div>`;
  }
  // chapters: bookmarks across the year, kept on this device
  function erasHtml() {
    if (D.sample) return "";
    const list = erasNow().filter((e) => e.to >= `${year}-01-01` && e.from <= `${year}-12-31`);
    return `<div class="dt-eras"><span class="dt-kick">Chapters</span>${list.map((e) => `<button type="button" class="dt-era" data-era="${esc(e.id)}" style="--eh:${eraHex(e)}"><i></i>${esc(e.name)}<small>${esc(new Date(`${e.from}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))} – ${esc(new Date(`${e.to}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</small></button>`).join("")}
      <button type="button" class="dt-era add" data-era="">${icon("pencil")}${list.length ? "New chapter" : "Name a chapter of your year"}</button></div>${marksHtml()}`;
  }
  function openEra(id) {
    const cur = (D.eras || []).find((e) => e.id === id) || { id: "", name: "", from: keyOf(now() - 13 * DAY), to: keyOf(now()), hue: "plum" };
    let hue = cur.hue;
    sheet(`<header class="dt-sh">${icon("pencil")}<b>${cur.id ? "Edit chapter" : "Name a chapter"}</b>${closeX}</header>
      <p class="dt-note">A stretch of your year with a name: Exam sprint, Summer reset, New job. It shows as a bookmark and a shift in colour on your story. Kept on this device.</p>
      <label class="dt-field"><span>Name</span><input name="ename" maxlength="28" placeholder="e.g. Exam sprint" value="${esc(cur.name)}" autocomplete="off" autofocus></label>
      <div class="dt-erange"><label class="dt-field"><span>From</span><input type="date" name="efrom" value="${esc(cur.from)}"></label><label class="dt-field"><span>To</span><input type="date" name="eto" value="${esc(cur.to)}"></label></div>
      <div class="dt-field"><span>Colour</span>${swatches(hue, "data-ehue")}</div>
      <p class="dt-perr" aria-live="polite"></p>
      <button type="button" class="dt-btn" data-esave>${cur.id ? "Save" : "Add chapter"}</button>${cur.id ? `<button type="button" class="dt-btn soft" data-epc>${icon("share")}Make a postcard</button><button type="button" class="dt-btn soft danger" data-edel>Delete chapter</button>` : ""}`, (box, close) => {
      box.querySelectorAll("[data-ehue]").forEach((b) => b.addEventListener("click", () => { hue = b.dataset.ehue; box.querySelectorAll("[data-ehue]").forEach((x) => x.setAttribute("aria-checked", String(x === b))); }));
      box.querySelector("[data-esave]").addEventListener("click", () => {
        const name = box.querySelector("[name=ename]").value.trim(), from = box.querySelector("[name=efrom]").value, to = box.querySelector("[name=eto]").value, err = box.querySelector(".dt-perr");
        if (!name) { err.textContent = "Give it a name."; return box.querySelector("[name=ename]").focus(); }
        if (!from || !to || to < from) { err.textContent = "Pick a start and an end, the end after the start."; return; }
        const e = { id: cur.id || `e${Date.now().toString(36)}`, name: name.slice(0, 28), from, to, hue };
        D.eras = [...(D.eras || []).filter((x) => x.id !== e.id), e].slice(-24); save(); close(); paint();
        toast(`Chapter: ${e.name}`, { key: "dt-era" });
      });
      box.querySelector("[data-epc]")?.addEventListener("click", () => { pcKey = `e:${cur.id}`; close(); openShare("postcard"); });
      box.querySelector("[data-edel]")?.addEventListener("click", () => { D.eras = (D.eras || []).filter((x) => x.id !== cur.id); save(); close(); paint(); });
    }, { label: "Chapter" });
  }
  const archetypeNow = () => archetype(trackers().map((t) => ({ tracker: t, values: values(t) })), { now: now() });
  // the shape of a life: the last 90 days by club (study, reading, fitness…), as a radar; private trackers never count
  function shapeHtml() {
    const rows = lifeShape(trackers().map((t) => ({ tracker: t, values: values(t) })), { now: now() });
    if (rows.filter((r) => r.days).length < 2) return "";
    const cx = 110, cy = 104, R = 78, n = rows.length, max = Math.max(...rows.map((r) => r.days), 1);
    const pt = (i, f) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f].map((v) => v.toFixed(1)).join(","); };
    const ring = (f) => rows.map((_, i) => pt(i, f)).join(" ");
    const top = [...rows].sort((a, b) => b.days - a.days)[0], ar = archetypeNow();
    return `<article class="dt-card2 dt-shape"><div class="dt-qhead"><div><h3>Life shape</h3><small>The last 90 days, by what you put them into</small></div></div>
      <div class="dt-arch ${ar.key}"><span class="dt-kick">${ar.key === "warming" ? "Your shape" : "You're a"}</span><b>${esc(ar.name)}</b><small>${esc(ar.key === "warming" ? `${ar.need} more active day${ar.need === 1 ? "" : "s"} and your shape shows.` : ar.line)}</small></div>
      <div class="dt-shbody"><svg viewBox="0 0 220 208" role="img" aria-label="${esc(`Life shape, last 90 days: ${rows.map((r) => `${r.name} ${r.days} days`).join(", ")}`)}">
        ${[1, .66, .33].map((f) => `<polygon class="g" points="${ring(f)}"/>`).join("")}${rows.map((_, i) => `<line class="g" x1="${cx}" y1="${cy}" x2="${pt(i, 1).split(",")[0]}" y2="${pt(i, 1).split(",")[1]}"/>`).join("")}
        <polygon class="s" points="${rows.map((r, i) => pt(i, Math.max(.06, r.days / max))).join(" ")}"/></svg>
        <ul>${rows.map((r) => `<li class="${r.days ? "" : "none"}">${icon(r.icon)}<span>${esc(r.name)}</span><b>${r.days}<small> day${r.days === 1 ? "" : "s"}</small></b></li>`).join("")}</ul></div>
      <p class="dt-next">Most of your days went into <b>${esc(top.name.toLowerCase())}</b>. Private trackers are never counted.</p></article>`;
  }
  // a line kept about a day, read back later: the newest first, a tap opens the day
  function memoriesHtml() {
    if (D.sample) return "";
    const notes = Object.entries(D.notes || {}).filter(([d]) => d.startsWith(String(year))).sort((a, b) => (a[0] < b[0] ? 1 : -1));
    if (!notes.length) return `<article class="dt-card2 dt-memories empty">${icon("pencil")}<p><b>Your notes live here.</b> Tap any day and add a line about it: a win, a rough patch, what it felt like. Months from now, it's the part you'll want to read.</p></article>`;
    return `<article class="dt-card2 dt-memories"><div class="dt-qhead"><div><h3>Notes</h3><small>${notes.length} day${notes.length === 1 ? "" : "s"} with a line this year</small></div></div>
      <ul>${notes.slice(0, D.allNotes ? 60 : 4).map(([d, t]) => `<li><button type="button" data-dayview="${d}"><time datetime="${d}">${esc(new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</time><span>${esc(t)}</span></button></li>`).join("")}</ul>
      ${notes.length > 4 ? `<button type="button" class="dt-link" data-allnotes>${D.allNotes ? "Show fewer" : `All ${notes.length} notes`}</button>` : ""}</article>`;
  }

  // ---------- Year: the game's weekly quests and the trophy case ----------
  const listNow = () => pinned().map((t) => ({ tracker: t, values: values(t) }));
  const once = (k, f) => (k in memo ? memo[k] : (memo[k] = f()));   // cleared on every paint
  const levelsNow = () => Object.fromEntries(pinned().map((t) => [t.id, levelOf2(t)?.level || 0]));
  const questsNow = () => once("q", () => weekQuests(listNow(), evsNow(), { now: now() }));
  const trophiesNow = () => once("t", () => trophies(listNow(), evsNow(), { now: now(), levels: levelsNow(), frozen: frozenNow() }));
  const slipsNow = () => (D.sample ? 0 : Object.entries(D.slips || {}).filter(([d]) => d.startsWith(String(new Date(now()).getFullYear()))).reduce((n, [, v]) => n + (Number(v) || 0), 0));
  const xpNow = () => once("x", () => dotXP(listNow(), evsNow(), { now: now(), levels: levelsNow(), frozen: frozenNow(), slips: slipsNow(), combos: D.sample ? 0 : combos((id) => (byId(id) ? values(byId(id)) : null), anchors(), { now: now() }) }));
  const backNow = () => once("b", () => new Set(comebacks(listNow(), { now: now(), frozen: frozenNow() })));
  const shields = () => (D.sample ? { n: 0, used: [] } : { n: D.freeze?.n || 0, used: D.freeze?.used || [] });
  // days set aside (Life happens: an exam week, travel, ill, rest) keep a streak going like a shield, and aren't misses
  const pausedNow = () => once("pz", () => (D.sample ? new Map() : pausedDays(D.pauses)));
  const frozenNow = () => once("fz", () => [...new Set([...shields().used, ...pausedNow().keys()])]);
  const stars = (n, of) => `<span class="dt-stars" role="img" aria-label="${n} of ${of} done">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? "on" : ""}">${icon("star")}</i>`).join("")}</span>`;
  function questsHtml() {
    const q = questsNow(); if (!q.quests.length) return "";
    const when = q.all ? "Week cleared" : q.left ? `${q.left} day${q.left === 1 ? "" : "s"} left` : "Last day";
    return `<article class="dt-card2 dt-quests${q.all ? " clear" : ""}">
      <div class="dt-qhead"><div><h3>Weekly quests</h3><small>${when}</small></div>${stars(q.done, q.quests.length)}</div>
      <ul class="dt-qlist">${q.quests.map((x) => `<li class="${x.done ? "done" : ""}">${icon(x.done ? "check" : x.icon)}<span><b>${esc(x.title)}</b><span class="dt-qbar"><i style="width:${Math.round(Math.min(1, x.have / x.goal) * 100)}%"></i></span></span><em>${fmt(Math.min(x.have, x.goal))}<small>/${x.goal}</small></em></li>`).join("")}</ul></article>`;
  }
  // ---------- the week's lineup: a few starters with a goal each, the rest on the bench, swaps for a chaotic week ----------
  const weekKey = () => weekDays(now(), 0)[0];
  function lineupNow() {
    const L = D.lineup || {}, ok = (id) => { const t = byId(id); return t && !t.sensitive; };
    return { core: (L.core || []).filter(ok).slice(0, 4), goals: L.goals || {}, swaps: L.week === weekKey() ? L.swaps || 0 : 0 };
  }
  function lineupHtml() {
    if (D.sample) return "";
    const L = lineupNow(), week = weekDays(now(), 0), today = keyOf(now()), left = week.filter((d) => d >= today).length;
    if (!L.core.length) return hasOwnData() ? `<button type="button" class="dt-card2 dt-lineup empty" data-lineup>${icon("star")}<span><b>Pick this week's lineup</b><small>Two to four habits to start, a goal of days for each. The rest wait on the bench.</small></span></button>` : "";
    const r = lineupWeek(L, week, (id) => { const t = byId(id); return t ? values(t) : null; });
    const bench = pinned().filter((t) => !t.sensitive && !L.core.includes(t.id) && t.kind !== "auto").length;
    return `<article class="dt-card2 dt-lineup"><div class="dt-qhead"><div><h3>This week's lineup</h3><small>${r.met === r.rows.length ? "Every starter met their goal" : `${r.met} of ${r.rows.length} goals met · ${left} day${left === 1 ? "" : "s"} left`}</small></div><button type="button" class="dt-link" data-lineup>${bench ? "Swap" : "Edit"}</button></div>
      <ul>${r.rows.map((x) => { const t = byId(x.id); return `<li class="${x.done ? "done" : ""}" style="${tint(t)}">${icon(t.icon || "check")}<span><b>${esc(t.name)}</b><span class="dt-lud" aria-hidden="true">${x.days.map((on, i) => `<i class="${on ? "on" : week[i] > today ? "fut" : ""}"></i>`).join("")}</span></span><em>${x.have}<small>/${x.goal}</small></em></li>`; }).join("")}</ul>
      ${bench ? `<p class="dt-next">${bench} on the bench${L.swaps ? ` · ${L.swaps} swap${L.swaps === 1 ? "" : "s"} this week` : ""}</p>` : ""}</article>`;
  }
  function openLineup() {
    const L = lineupNow(), pool = pinned().filter((t) => !t.sensitive && t.kind !== "auto");
    let core = [...L.core], goals = { ...L.goals };
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh">${icon("star")}<b>This week's lineup</b>${closeX}</header>
          <p class="dt-note">Start two to four habits this week and give each a goal of days. Busy week? Swap a starter for one on the bench. Nobody loses a streak over it.</p>
          <ul class="dt-mlist dt-lupick">${pool.map((t) => { const on = core.includes(t.id), g = goals[t.id] || 5;
            return `<li style="${tint(t)}"><span class="dt-mrow">${icon(t.icon || "check")}<span>${esc(t.name)}</span><small>${on ? "Starter" : "Bench"}</small></span>
              ${on ? `<span class="dt-lugoal" role="group" aria-label="${esc(`${t.name}: days this week`)}"><button type="button" data-lg="${esc(t.id)}" data-d="-1" aria-label="Fewer days">−</button><b>${g}</b><button type="button" data-lg="${esc(t.id)}" data-d="1" aria-label="More days">+</button></span>` : ""}
              <input type="checkbox" role="switch" data-lu="${esc(t.id)}" ${on ? "checked" : ""} ${!on && core.length >= 4 ? "disabled" : ""} aria-label="${esc(`${t.name} starts this week`)}"></li>`; }).join("")}</ul>
          <button type="button" class="dt-btn" data-lusave>Lock in the lineup</button>`;
        box.querySelectorAll("[data-lu]").forEach((c) => c.addEventListener("change", () => { const id = c.dataset.lu; core = c.checked ? [...core, id] : core.filter((x) => x !== id); draw(); box.querySelector(`[data-lu="${CSS.escape(id)}"]`)?.focus(); }));
        box.querySelectorAll("[data-lg]").forEach((b) => b.addEventListener("click", () => { const id = b.dataset.lg; goals[id] = Math.max(1, Math.min(7, (goals[id] || 5) + Number(b.dataset.d))); draw(); box.querySelector(`[data-lg="${CSS.escape(id)}"][data-d="${b.dataset.d}"]`)?.focus(); }));
        box.querySelector("[data-lusave]").addEventListener("click", () => {
          const was = new Set(L.core), changed = L.core.length && (core.length !== L.core.length || core.some((x) => !was.has(x)));
          D.lineup = { core, goals, week: weekKey(), swaps: L.swaps + (changed ? 1 : 0) }; save(); close(); paint();
          toast(changed ? "Lineup swapped. Good call." : "Lineup locked in.", { key: "dt-lineup" });
        });
      };
      draw();
    }, { label: "This week's lineup" });
  }
  function playerHtml() {
    if (year !== new Date(now()).getFullYear()) return "";
    const x = xpNow();
    return `<button type="button" class="dt-player" data-xp aria-label="${esc(`Level ${x.level}, ${fmt(x.into)} of ${fmt(x.into + x.need)} XP. How XP works`)}"><b>Lv ${x.level}</b><span class="dt-xpb"><i style="width:${Math.round(x.pct * 100)}%"></i></span><small>${fmt(x.into)} / ${fmt(x.into + x.need)} XP</small></button>`;
  }
  // ---------- the replay: the year filling in, dot by dot, in four seconds ----------
  function replay() {
    const g = el.querySelector(".dt-story .dt-sgrid"); if (!g) return;
    if (reduced()) return saveReplay();
    g.classList.remove("replay"); void g.offsetWidth; g.classList.add("replay");
    setTimeout(() => { g.classList.remove("replay"); toast("That's your year so far.", { key: "dt-replay", action: { label: "Save as video", run: saveReplay } }); }, 4600);
  }
  async function saveReplay() {
    if (busy) return; busy = true;
    try {
      toast("Making your replay…", { key: "dt-replay" });
      const S = await import("./share-card.js"), surf = pageSurface();
      const r = await S.recordReplay({ story: storyNow(), theme: themeFor(surf, "amber"), year, format: "post" });
      if (!r) { toast("This browser can't make a video. Share the Year in dots card instead.", { key: "dt-replay", action: { label: "Open it", run: () => openShare("wrapped") } }); return; }
      const how = await S.shareBlob(r.blob, { file: `${D.sample ? "sample-" : ""}my-${year}-in-dots.${r.ext}`, title: `My ${year} in dots` });
      if (how !== "cancelled") toast(how === "shared" ? "Replay shared." : "Replay saved.", { key: "dt-replay" });
    } catch (e) { console.warn("Replay", e); toast("Couldn't make the replay. Try again.", { key: "dt-replay" }); } finally { busy = false; }
  }
  // ---------- My year in dots: the year, looked back on ----------
  function wrappedNow() {
    const y = storyNow(), st = y.stats, months = y.months.map((m, k) => [k, m.filter((c) => c.lvl).length]), best = months.slice().sort((a, b) => b[1] - a[1])[0];
    const top = pinned().filter((t) => !t.sensitive).map(full).sort((a, b) => b.stats.dots - a.stats.dots)[0], ar = archetypeNow(), bb = bounceNow();
    const rows = [["Best month", best && best[1] ? `${MONTH_NAMES[best[0]]} · ${best[1]}` : "–"], ["Longest run", `${st.best} day${st.best === 1 ? "" : "s"}`], ["Perfect days", fmt(st.perfect)],
      ["Most kept", top?.stats.dots ? `${top.tracker.name}` : "–"], ["Comebacks", fmt(backNow().size)], ["Bounce-backs", bb.offs ? `${Math.round(bb.rate * 100)}%` : "–"]];
    return { y, st, rows, ar, top, trophies: trophiesNow().filter((x) => x.got), eras: erasNow().filter((e) => e.from.startsWith(String(year)) || e.to.startsWith(String(year))), notes: Object.keys(D.notes || {}).filter((d) => d.startsWith(String(year))).length + Object.keys(D.pins || {}).filter((k) => k.includes(`|${year}`)).length };
  }
  function openWrapped() {
    const w = wrappedNow();
    sheet(`<header class="dt-sh">${icon("sparkles")}<b>My ${year} in dots</b>${closeX}</header>
      <div class="dt-wrap">
        <div class="dt-wrapbig"><b>${fmt(w.st.days)}</b><span>days in dots${w.ar.key === "warming" ? "" : ` · <em>${esc(w.ar.name)}</em>`}</span></div>
        <dl class="dt-wrapstats">${w.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${w.eras.length ? `<div class="dt-wrapsec"><h4>Chapters</h4><ul>${w.eras.map((e) => `<li style="--eh:${eraHex(e)}"><i></i><b>${esc(e.name)}</b><small>${esc(new Date(`${e.from}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))} – ${esc(new Date(`${e.to}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</small></li>`).join("")}</ul></div>` : ""}
        ${w.trophies.length ? `<div class="dt-wrapsec"><h4>Trophies won</h4><p>${w.trophies.map((x) => esc(x.name)).join(" · ")}</p></div>` : ""}
        ${w.notes ? `<div class="dt-wrapsec"><h4>Kept in words</h4><p>${w.notes} note${w.notes === 1 ? "" : "s"} and field notes, still on this device.</p></div>` : ""}
        <button type="button" class="dt-btn" data-wshare>${icon("share")}Share my year</button>
        <button type="button" class="dt-btn soft" data-wreplay>${icon("sparkles")}Save the replay</button></div>`, (box, close) => {
      box.querySelector("[data-wshare]").addEventListener("click", () => { close(); openShare("wrapped"); });
      box.querySelector("[data-wreplay]").addEventListener("click", () => { close(); saveReplay(); });
    }, { label: `My ${year} in dots`, cls: "dt-wrapsheet" });
  }
  // ---------- the poster: the year as a vector print (kit/game/poster.js) ----------
  function openPoster() {
    let size = D.poster || "a4", period = D.zineP || "best";
    sheet("", (box, close) => {
      const draw = async () => {
        const P = await import("./poster.js"), y = storyNow(), st = y.stats, zine = size === "zine";
        let svg, periods = [];
        if (zine) {
          const Z = await import("./story-more.js");
          // the last finished six-week season, from this year's story
          const prev = blockOf(now() - 42 * DAY, 6), from = prev.mondays[0], to = keyOf(at12(prev.mondays[5]) + 6 * DAY), cells = y.months.flat().filter((c) => c.d >= from && c.d <= to);
          periods = Z.zinePeriods(y, { now: now(), season: cells.length >= 28 ? { index: prev.index, days: cells } : null });
          const p = periods.find((x) => x.key === period) || periods[0];
          if (p) {
            const inP = new Set(p.days.map((c) => c.d)), done = p.days.filter((c) => c.lvl && !c.future);
            let best = 0, run = 0; for (const c of p.days) { if (c.future) break; run = c.lvl ? run + 1 : 0; best = Math.max(best, run); }
            const notes = Object.entries(D.notes || {}).filter(([d, t]) => inP.has(d) && t.trim()).sort((m, n) => n[1].length - m[1].length).slice(0, 5).sort((m, n) => (m[0] < n[0] ? -1 : 1));
            const habits = pinned().filter((t) => !t.sensitive).map((t) => { const v = values(t); return { name: t.name, hex: themeOf(t).hex, on: new Set([...inP].filter((d) => (v.get(d) || 0) > 0)) }; }).filter((h) => h.on.size).sort((m, n) => n.on.size - m.on.size);
            svg = Z.zineSvg(p, { habits, notes, trophies: trophiesNow().filter((x) => x.got).map((x) => x.name), stats: [["days in dots", done.length], ["perfect days", done.filter((c) => c.perfect).length], ["best run", best], ["habits kept", habits.length]] });
          } else svg = "";
        } else svg = P.posterSvg(y, { size, year, paused: new Set(pausedNow().keys()), stats: [["days in dots", st.days], ["perfect days", st.perfect], ["best streak", st.best], ["comebacks", backNow().size]] });
        const sizes = [...Object.entries(P.POSTER_SIZES), ["zine", { name: "Mini-zine" }]];
        box.innerHTML = `<header class="dt-sh">${icon("print")}<b>Print your story</b>${closeX}</header>
          <div class="dt-seg sm" role="radiogroup" aria-label="Size">${sizes.map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === size}" data-psize="${k}">${v.name}</button>`).join("")}</div>
          ${zine && periods.length > 1 ? `<div class="dt-seg sm" role="radiogroup" aria-label="Which">${periods.map((x) => `<button type="button" role="radio" aria-checked="${x.key === (periods.find((q) => q.key === period) || periods[0]).key}" data-zp="${x.key}">${esc(x.name)}</button>`).join("")}</div>` : ""}
          <div class="dt-postprev${zine ? " zine" : ""}">${svg || `<p class="dt-note">Log a few days and your month will fill a booklet.</p>`}</div>
          <p class="dt-note">${zine ? "Eight pocket pages on one A4 sheet. Print it landscape, fold it in half the long way, cut along the marked line, and fold it into a booklet." : `Vector, so it's sharp at any size. In the print dialog, pick "Save as PDF" for a file to take to a print shop.`}</p>
          <button type="button" class="dt-btn" data-pprint ${svg ? "" : "disabled"}>${icon("print")}Print or save as PDF</button>`;
        box.querySelectorAll("[data-psize]").forEach((b) => b.addEventListener("click", () => { size = b.dataset.psize; D.poster = size; save(); draw().then(() => box.querySelector(`[data-psize="${size}"]`)?.focus()); }));
        box.querySelectorAll("[data-zp]").forEach((b) => b.addEventListener("click", () => { period = b.dataset.zp; D.zineP = period; save(); draw().then(() => box.querySelector(`[data-zp="${period}"]`)?.focus()); }));
        box.querySelector("[data-pprint]").addEventListener("click", async () => { const sz = zine ? (await import("./story-more.js")).ZINE : size; if (!P.printPoster(svg, sz)) toast("Pop-ups are blocked here, so it downloaded as an SVG instead.", { key: "dt-poster" }); close(); });
      };
      draw();
    }, { label: "Print your story", cls: "dt-postsheet" });
  }
  // ---------- voice memo dots (kit/game/voice.js): ten seconds about a day, on this device only ----------
  function wireVoice(box, d, draw) {
    const v = box.querySelector("[data-voice]"); if (!v) return;
    const bar = v.querySelector(".dt-vbar");
    v.querySelector("[data-vrec]")?.addEventListener("click", async (e) => {
      const b = e.currentTarget, V = await import("./voice.js");
      if (!V.canRecord()) { toast("This browser can't record here.", { key: "dt-voice" }); return; }
      let r; try { r = await V.recordMemo({ onTick: (p) => { bar.firstChild.style.width = `${p * 100}%`; } }); } catch { toast("No microphone, or it wasn't allowed. Nothing was recorded.", { key: "dt-voice" }); return; }
      bar.hidden = false; b.innerHTML = `${icon("stop")}Stop`; b.onclick = (ev) => { ev.stopImmediatePropagation(); r.stop(); };
      const blob = await r.done;
      await V.saveMemo(d, blob); D.voice = { ...(D.voice || {}), [d]: 1 }; save(); paint(); draw(); toast("Voice note saved on this device", { key: "dt-voice" });
      box.querySelector("[data-vplay]")?.focus();
    });
    v.querySelector("[data-vplay]")?.addEventListener("click", async () => {
      const blob = await (await import("./voice.js")).getMemo(d); if (!blob) { delete D.voice[d]; save(); draw(); return; }
      const url = URL.createObjectURL(blob), a = new Audio(url); a.onended = () => URL.revokeObjectURL(url); a.play().catch(() => {});
    });
    v.querySelector("[data-vdel]")?.addEventListener("click", async () => { await (await import("./voice.js")).deleteMemo(d); const { [d]: _x, ...rest } = D.voice || {}; D.voice = rest; save(); paint(); draw(); });
  }
  // ---------- the Day sheet: everything about one day, editable in place ----------
  function openDay(d) {
    if (!d || d > keyOf(now())) return;
    let editing = null, naming = false;
    sheet("", (box, close) => {
      const draw = () => {
        const l = listNow(), c = checkIn(l, d), sh = new Set(shields().used).has(d), back = backNow().has(d);
        const proofs = c.items.filter((x) => x.done && proofFor(x.tracker, d)).length;
        const xp = c.done * 10 + (c.perfect ? 50 : 0) + (back ? 25 : 0) + proofs * PROOF_XP;
        const badges = [c.perfect ? `<span class="dt-pday">${icon("sparkles")}Perfect day</span>` : "", sh ? `<span class="dt-shield">${icon("shield")}Shield</span>` : "", back ? `<span class="dt-back">${icon("route")}Comeback</span>` : ""].filter(Boolean).join("");
        const row = ({ tracker: t, v, done, after }) => {
          const th = themeOf(t), yesno = t.kind === "logged" && t.options.length === 1, cur = D.logs[t.id]?.[d];
          const value = done ? (t.kind === "logged" ? (yesno ? "Done" : valueLabel(t, v)) : t.kind === "auto" ? `${fmt(v)} ${t.unit === "XP" ? "XP" : `${t.unit}${v === 1 ? "" : "s"}`}` : "Done") : t.kind === "logged" ? "" : "Nothing yet";
          const ctl = t.kind !== "logged" ? "" : yesno ? `<button type="button" class="dt-tick ${done ? "on" : ""}" role="checkbox" aria-checked="${done}" data-dtog="${esc(t.id)}" ${D.sample ? "disabled" : ""} aria-label="${esc(`${t.name} on ${longDate(d)}`)}"></button>`
            : `<div class="dt-dchips">${t.options.map(([val, lab]) => `<button type="button" data-dv="${val}" data-did="${esc(t.id)}" ${D.sample ? "disabled" : ""} aria-pressed="${cur === val}" style="--c:${colourOf(t, levelOf(t, val), th)}">${esc(lab)}</button>`).join("")}</div>`;
          const pb = postable(t, d) && !posted.has(`${t.id}:${d}`) ? `<button type="button" class="dt-dpost" data-dpost="${esc(t.id)}" aria-label="${esc(`Post ${t.name}`)}" title="Post to ${audOf(t) === "friends" ? "friends" : "the community"}">${icon("share")}</button>` : "";
          const pin = done ? pinOf(t, d) : "", canPin = done && !D.sample;
          const pinRow = canPin ? (editing === t.id ? `<form class="dt-pinf" data-dotpinf="${esc(t.id)}"><input name="pin" maxlength="80" value="${esc(pin)}" placeholder="One line on this dot: what clicked, where you were" aria-label="${esc(`A line on ${t.name}`)}" autocomplete="off"><button type="submit" class="dt-btn sm">Pin</button></form>`
            : pin ? `<button type="button" class="dt-pinned" data-dotpin="${esc(t.id)}" aria-label="${esc(`Edit the line on ${t.name}`)}">${icon("pencil")}<span>${esc(pin)}</span></button>`
            : `<button type="button" class="dt-pinadd" data-dotpin="${esc(t.id)}">${icon("pencil")}Pin a line</button>`) : "";
          return `<li style="${tint(t)}" class="${yesno || t.kind !== "logged" ? "" : "scale"}${pb ? " pst" : ""}${pinRow ? " haspin" : ""}">${icon(t.icon || "check")}<span><b>${esc(t.name)}${done ? proofBadge(proofFor(t, d)) : ""}</b>${value || (done && proofFor(t, d)) ? `<small>${esc([value, done && proofFor(t, d) ? `verified: ${proofFor(t, d).line}` : ""].filter(Boolean).join(" · "))}${t.sensitive ? " · private" : ""}</small>` : ""}</span>${ctl}${pb}${pinRow ? `<div class="dt-pinrow">${pinRow}</div>` : ""}</li>`;
        };
        const pct = c.total ? Math.round((c.done / c.total) * 100) : 0, era = eraOf(d), ms = d.startsWith(String(year)) ? msNow().get(d) || [] : [];
        const mood = c.items.find((x) => x.tracker.scale === "mood" && x.done);
        box.innerHTML = `<header class="dt-sh">${icon("calendar")}<b>${esc(new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }))}</b>${closeX}</header>
          <div class="dt-day">
            <div class="dt-dsum"><span class="dt-dring${c.perfect ? " pf" : ""}" style="--p:${pct}" role="img" aria-label="${pct}% of the day checked in"><b>${pct}<small>%</small></b></span>
              <div class="dt-dsumt"><div><b>${c.done}</b> of ${c.total} checked in${xp ? ` · <em>+${xp} XP</em>` : ""}</div>${mood ? `<small>Felt ${esc(valueLabel(mood.tracker, mood.v).toLowerCase())} · private</small>` : ""}${era ? `<span class="dt-era sm" style="--eh:${eraHex(era)}"><i></i>${esc(era.name)}</span>` : ""}${badges ? `<div class="dt-dbadges">${badges}</div>` : ""}</div></div>
            ${ms.length ? `<ul class="dt-unlock">${ms.map((m) => `<li>${icon("sparkles")}<span>${esc(m)}</span></li>`).join("")}</ul>` : ""}
            ${flashHtml(d)}
            ${D.sample ? "" : `<div class="dt-bmrow" role="group" aria-label="Bookmark this day">${icon("flag")}${MARKS.map(([k, l]) => `<button type="button" class="dt-chip2 sm" aria-pressed="${D.marks?.[d]?.kind === k}" data-bm="${k}">${esc(k === "other" && D.marks?.[d]?.kind === "other" ? D.marks[d].label : l)}</button>`).join("")}${D.marks?.[d] && d <= keyOf(now()) ? `<button type="button" class="dt-link sm" data-bmpc>${icon("share")}Postcard</button>` : ""}</div>
              ${naming ? `<form class="dt-inline dt-bmf" data-bmf><input name="m" maxlength="30" placeholder="Name this day: first gig, moved flat…" autocomplete="off" aria-label="Name this day"><button class="dt-btn sm">Bookmark</button></form>` : ""}`}
            <ul class="dt-checks dt-drows">${c.items.map(row).join("")}</ul>
            <label class="dt-note2"><span>A line about the day <small>only on this device, never on a card</small></span>
              <textarea rows="2" maxlength="160" data-note placeholder="${D.sample ? "Notes are off in the sample year" : "What happened? How did it feel?"}" ${D.sample ? "disabled" : ""}>${esc(D.notes?.[d] || "")}</textarea></label>
            ${pageHtml(d)}
            ${D.sample ? "" : `<div class="dt-voice" data-voice><span class="dt-vlabel">${icon("mic")}<span>A voice note <small>ten seconds, kept on this device</small></span></span><span class="dt-vctl">${D.voice?.[d] ? `<button type="button" class="dt-btn soft" data-vplay>${icon("play")}Play</button><button type="button" class="dt-link" data-vdel>Delete</button>` : `<button type="button" class="dt-btn soft" data-vrec>${icon("mic")}Record</button>`}</span><i class="dt-vbar" hidden><b></b></i></div>`}</div>`;
        wireVoice(box, d, draw); wirePage(box, d, draw);
        box.querySelector("[data-bmpc]")?.addEventListener("click", () => { pcKey = `m:${d}`; close(); openShare("postcard"); });
        box.querySelectorAll("[data-bm]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.bm, cur = D.marks?.[d]; D.marks = { ...(D.marks || {}) };
          if (cur?.kind === k) delete D.marks[d];
          else if (k === "other") { naming = true; draw(); box.querySelector("[data-bmf] input")?.focus(); return; }
          else D.marks[d] = cleanMark(k);
          naming = false; save(); paint(); draw(); box.querySelector(`[data-bm="${k}"]`)?.focus();
        }));
        box.querySelector("[data-bmf]")?.addEventListener("submit", (e) => { e.preventDefault(); const m = cleanMark("other", e.target.m.value); naming = false; if (m) { D.marks = { ...(D.marks || {}), [d]: m }; save(); paint(); } draw(); });
        box.querySelector("[data-flash]")?.addEventListener("click", (e) => { const to = e.currentTarget.dataset.flash; close(); setTimeout(() => openDay(to), 0); });
        box.querySelectorAll("[data-dtog]").forEach((b) => b.addEventListener("click", () => {
          const t = byId(b.dataset.dtog), on = (values(t).get(d) || 0) > 0, fed = Object.keys(feedNow()[t.id]?.[d] || {}).length > 0;
          logDay(t, d, on ? (fed ? NOT_DONE : 0) : (fed && D.logs[t.id]?.[d] === NOT_DONE ? 0 : 1)); draw(); box.querySelector(`[data-dtog="${CSS.escape(t.id)}"]`)?.focus(); }));
        box.querySelectorAll("[data-dv]").forEach((b) => b.addEventListener("click", () => {
          const t = byId(b.dataset.did), v = Number(b.dataset.dv); logDay(t, d, v === D.logs[t.id]?.[d] ? 0 : v); draw(); box.querySelector(`[data-did="${CSS.escape(t.id)}"][data-dv="${v}"]`)?.focus(); }));
        box.querySelectorAll("[data-dpost]").forEach((b) => b.addEventListener("click", () => openPost(byId(b.dataset.dpost), d)));
        // a tap anywhere on a done-or-not row works its tick, as on Today
        box.querySelectorAll(".dt-drows li").forEach((li) => li.addEventListener("click", (e) => { if (e.target.closest("button, input, form, a, .dt-pinrow")) return; li.querySelector("button.dt-tick")?.click(); }));
        box.querySelectorAll("[data-dotpin]").forEach((b) => b.addEventListener("click", () => { editing = b.dataset.dotpin; draw(); box.querySelector(`[data-dotpinf="${CSS.escape(editing)}"] input`)?.focus(); }));
        box.querySelectorAll("[data-dotpinf]").forEach((f) => f.addEventListener("submit", (e) => {
          e.preventDefault(); const t = byId(f.dataset.dotpinf); setPin(t, d, f.elements.pin.value); editing = null; draw(); paint();
          box.querySelector(`[data-dotpin="${CSS.escape(t.id)}"]`)?.focus(); }));
        const note = box.querySelector("[data-note]"); let timer = 0;
        note?.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { const v = note.value.trim(); D.notes = { ...(D.notes || {}) }; if (v) D.notes[d] = v.slice(0, 160); else delete D.notes[d]; save(); paint(); }, 300); });
      };
      draw();
    }, { label: `The day: ${longDate(d)}`, cls: "dt-daysheet" });
  }
  function openXP() {
    const x = xpNow(), sh = shields();
    const rows = [["check", "Check-ins", x.parts.checkins, 10], ["sparkles", "Perfect days", x.parts.perfect, 50], ["route", "Comebacks", x.parts.comebacks, 25], ["star", "Quests done", x.parts.quests, 100], ["trophy", "Trophies", x.parts.trophies, 250], ...(x.parts.slips ? [["people", "Slipstreams", x.parts.slips, SLIP_XP]] : []), ...(x.parts.combos ? [["chain", "Chain combos", x.parts.combos, COMBO_XP]] : [])];
    sheet(`<header class="dt-sh">${icon("trophy")}<b>Level ${x.level}</b>${closeX}</header>
      <div class="dt-xpsheet"><div class="dt-xpbig"><b>${fmt(x.xp)}</b><span>XP this year · ${fmt(x.need)} to Level ${x.level + 1}</span></div>
      <ul>${rows.map(([ic, k, n, per]) => `<li>${icon(ic)}<span>${k}<small>${per} XP each</small></span><b>${fmt(n)}</b><em>+${fmt(n * per)}</em></li>`).join("")}</ul>
      <p>${icon("shield")}<span><b>Streak shields: ${sh.n} of ${MAX_FREEZES}.</b> Clear all three weekly quests to earn one. If you miss a day, a shield covers it and your streak lives on.</span></p></div>`, (box, close) => {}, { label: "How XP works" });
  }
  // a trophy as one of the site's glass icons: a tile in its rarity's colours behind frosted glass, a white symbol.
  // Locked ones are grey glass with a lock, and a ring for how close they are.
  const GLASS = { common: ["#3c78d8", "#40d4b1"], rare: ["#4641ff", "#3c78d8"], epic: ["#8b3dff", "#f055dd"], legendary: ["#ff8a00", "#ffc002"], comeback: ["#1fae8c", "#40d4b1"], locked: ["#a9a9b2", "#d4d4da"] };
  function trophyGlass(x) {
    const k = x.got ? rarityOf(x.id) : "locked";
    return glassSymbol(ICONS[x.got ? x.icon : "lock"] || ICONS.trophy, { size: 58, seed: x.id, colours: GLASS[k] || GLASS.common });
  }
  // skill-tree titles: two parts of life kept up together in the last 30 days (8+ days each). Private trackers never count.
  function hybridHtml() {
    if (D.sample) return "";
    const by = {}, today = now();
    for (const t of pinned()) { if (t.sensitive) continue; const c = clubFor(t); if (!c) continue; const v = values(t);
      for (let i = 0; i < 30; i++) if ((v.get(keyOf(today - i * DAY)) || 0) > 0) (by[c] ||= new Set()).add(keyOf(today - i * DAY)); }
    const r = hybridBadges(Object.fromEntries(Object.entries(by).map(([k, s2]) => [k, s2.size])));
    if (!r.got.length && !r.next) return "";
    const tile = (x, got) => `<li class="${got ? "got" : ""}"><span class="dt-tb">${glassSymbol(ICONS[x.icon] || ICONS.sparkles, { size: 58, seed: x.name, colours: got ? ["#1fae8c", "#4641ff"] : GLASS.locked })}</span><b>${esc(x.name)}</b><small class="${got ? "" : "close"}">${got ? "Last 30 days" : `${x.need} more day${x.need === 1 ? "" : "s"}`}</small></li>`;
    return `<h4 class="dt-tgh">Hybrid titles<small>${r.got.length}</small></h4><ul class="dt-tgrid">${r.got.map((x) => tile(x, true)).join("")}${r.next ? tile(r.next, false) : ""}</ul>`;
  }
  function trophiesHtml() {
    const list = trophiesNow(), got = list.filter((x) => x.got).length;
    const next = list.filter((x) => !x.got).sort((a, b) => b.have / b.goal - a.have / a.goal)[0];
    return `<article class="dt-card2 dt-trophies">
      <div class="dt-qhead"><div><h3>Trophies</h3><small>${got} of ${list.length} won this year</small></div><span class="dt-thacts"><button type="button" class="dt-link" data-appicons>${icon("grid")}App icons</button><span class="dt-tcount">${icon("trophy")}<b>${got}</b></span></span></div>
      ${[["Earned", list.filter((x) => x.got)], ["Next up", list.filter((x) => !x.got).sort((a, b) => b.have / b.goal - a.have / a.goal)]].filter(([, l]) => l.length).map(([h, l]) => `<h4 class="dt-tgh">${h}<small>${l.length}</small></h4>
      <ul class="dt-tgrid">${l.map((x) => `<li class="${x.got ? "got" : ""}${fresh.has(x.id) ? " new" : ""}" style="--p:${Math.round((x.have / x.goal) * 100)}" title="${esc(`${x.name}: ${x.desc}${x.got ? "" : ` (${fmt(x.have)} of ${x.goal})`}`)}">
        <span class="dt-tb">${trophyGlass(x)}</span><b>${esc(x.name)}</b><em class="dt-rar ${rarityOf(x.id)}">${RARITY_NAMES[rarityOf(x.id)]}</em><small class="${closeLine(x) ? "close" : ""}">${fresh.has(x.id) ? "New!" : x.got ? "Won" : closeLine(x) || `${fmt(x.have)}/${x.goal}`}</small></li>`).join("")}</ul>`).join("")}
      ${hybridHtml()}
      ${next ? `<p class="dt-next">Next up: <b>${esc(next.name)}</b>, ${esc(next.desc.charAt(0).toLowerCase() + next.desc.slice(1))} · <b>${fmt(next.goal - next.have)}</b> to go</p>` : `<p class="dt-next">Every trophy won this year.</p>`}</article>`;
  }
  // what's newly won since last time: trophies, quests, a cleared week (never in the sample, and silently the first time)
  const fresh = new Set();   // trophies won while this page has been open
  function newWins() {
    if (D.sample) return [];
    const t = trophiesNow(), q = questsNow(), won = new Set(D.won || []), out = [];
    for (const x of t) if (x.got && !won.has(x.id)) { out.push(`Trophy: ${x.name}!`); fresh.add(x.id); }
    const seen = D.qdone?.key === q.key ? new Set(D.qdone.ids) : new Set(), newly = q.quests.filter((x) => x.done && !seen.has(x.id));
    for (const x of newly) out.push(`Quest done: ${x.title}`);
    if (newly.length && q.all) {
      out.push("Week cleared!");
      if ((D.freeze?.n || 0) < MAX_FREEZES) { D.freeze = { n: (D.freeze?.n || 0) + 1, used: D.freeze?.used || [] }; out.push("+1 streak shield"); }
    }
    D.won = t.filter((x) => x.got).map((x) => x.id); D.qdone = { key: q.key, ids: q.quests.filter((x) => x.done).map((x) => x.id) }; save();
    return out;
  }

  // ---------- Year: the month just finished, for the first week of the next one ----------
  function monthCardHtml() {
    const r = review();
    if (!r.done || D.monthSeen === r.key || !(r.studied || r.rows.length)) return "";
    const first = new Date(r.year, r.month, 1).getDay(), studied = new Set(r.studiedDays);
    const kept = r.standout && (r.studied || r.standout !== r.rows[0]) ? `Kept up ${r.standout.tracker.name.toLowerCase()} ${r.standout.dots} ${r.standout.tracker.dayWord || "day"}s` : "";
    const line = [r.bestRun > 1 ? `${r.bestRun}-day best run` : "", r.hours ? `${fmt(r.hours)}h logged` : "", r.lessons ? `${r.lessons} lesson${r.lessons === 1 ? "" : "s"}` : "", kept].filter(Boolean).join(" · ");
    return `<article class="dt-card2 dt-mreview">
      <div class="dt-mrtop"><span class="dt-kick">Month in review</span><button type="button" class="dt-x" data-month-seen="${r.key}" aria-label="Dismiss ${esc(r.name)} in review">${icon("x")}</button></div>
      <div class="dt-mrbody"><div><h3>${r.studied || !r.rows[0] ? `${esc(r.name)}: <em>${r.studied}</em> of ${r.of} days studied` : `${esc(r.name)}: ${esc(r.rows[0].tracker.name)} on <em>${r.rows[0].dots}</em> ${r.rows[0].tracker.dayWord || "day"}${r.rows[0].dots === 1 ? "" : "s"}`}</h3>${line ? `<p>${esc(line)}</p>` : ""}
        <button type="button" class="dt-btn" data-share-month>${icon("share")}Share ${esc(r.name)}</button></div>
        <div class="dt-mrcal" role="img" aria-label="${esc(`${r.studied} days studied in ${r.name}`)}">${WEEKDAYS.map((w) => `<b>${w}</b>`).join("")}${Array.from({ length: first }, () => "<i class=\"x\"></i>").join("")}${Array.from({ length: r.of }, (_, i) => `<i class="${studied.has(`${r.year}-${String(r.month + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`) ? "on" : ""}"></i>`).join("")}</div></div></article>`;
  }

  // ---------- Year: today's check-in, and the six days before it ----------
  // one quest a single step away: said once, plainly, while today can still take it
  function rescueHtml() {
    if (D.sample) return "";
    const q = questsNow(), today = keyOf(now()), list = listNow(), c = checkIn(list, today);
    const todayDone = new Set(q.quests.filter((x) => (x.id === "checkin" && c.done > 0) || (x.id === "perfect" && c.perfect) || (x.id.startsWith("t:") && (values(byId(x.id.slice(2)) || { id: "" })?.get?.(today) || 0) > 0)).map((x) => x.id));
    const r = rescueLine({ quests: q.quests, left: q.left, todayDone, shieldRoom: shields().n < MAX_FREEZES, nameOf: (id) => byId(id)?.name.toLowerCase() || "" });
    return r ? `<p class="dt-rescue">${icon(r.clears ? "shield" : "star")}<span>${esc(r.line)}</span></p>` : "";
  }
  // fourteen days flat out on everything: a gentle word, and a rest dot a tap away (quiet for a week if waved off)
  function burnoutHtml() {
    if (D.sample || (D.burnQuiet && D.burnQuiet > keyOf(now())) || pausedNow().has(keyOf(now()))) return "";
    const b = burnout(listNow(), { now: now() });
    return b.on ? `<article class="dt-card2 dt-burn"><span class="dt-burni">${icon("leaf")}</span><div><h3>${b.days} days at full tilt</h3><p>Everything at its top, every day. That's a lot to carry. A rest day keeps your streak and gives the next fortnight something to stand on.</p>
      <div class="dt-burnb"><button type="button" class="dt-btn" data-restday>${icon("moon")}Take a rest dot today</button><button type="button" class="dt-btn soft" data-burnquiet>I'm good</button></div></div></article>` : "";
  }
  // the usual amount for a habit with values: what you logged most in the last fortnight, else its first step
  function usualOf(t) {
    const n = new Map(), v = values(t);
    for (let i = 1; i <= 14; i++) { const x = v.get(keyOf(now() - i * DAY)) || 0; if (x > 0) n.set(x, (n.get(x) || 0) + 1); }
    const top = [...n].sort((a, b) => b[1] - a[1])[0]?.[0];
    return t.options.some(([x]) => x === top) ? top : Math.min(...t.options.map(([x]) => x));
  }
  // calendar events that already did a habit: one tap logs them, or a switch logs them as they end
  const findsNow = (day) => once(`finds${day}`, () => {
    if (D.sample || day !== keyOf(now())) return [];
    const cal = (D.cal || []).filter((e) => e.day === day).map((e) => { const b = new Date(`${day}T00:00`).getTime(); return { title: e.title, start: b + e.start * 60000, end: b + e.end * 60000 }; });
    const hs = pinned().filter((t) => t.kind === "logged" && !t.sensitive).map((t) => ({ id: t.id, name: t.name, unit: t.unit, options: t.options, done: (values(t).get(day) || 0) > 0 }));
    const seen = new Set(D.afSeen?.[day] || []);
    return calendarFinds(hs, cal, { now: now() }).filter((f) => !seen.has(f.id));
  });
  function autoLogFinds() {
    if (!D.autoLog || D.sample) return;
    const day = keyOf(now()), fs = findsNow(day); if (!fs.length) return;
    D.afSeen = { [day]: [...(D.afSeen?.[day] || []), ...fs.map((f) => f.id)] }; save();
    for (const f of fs) { const t = byId(f.id); if (t) logDay(t, day, f.value, { quiet: true }); }
    toast(`From your calendar: ${fs.map((f) => f.name).join(", ")}.`, { key: "dt-af" });
  }
  function findsHtml(day) {
    const fs = D.autoLog ? [] : findsNow(day); if (!fs.length) return "";
    return `<div class="dt-finds">${icon("calendar")}<span><b>On your calendar today</b><small>${esc(fs.map((f) => `${f.titles[0]} → ${f.name}`).join(" · "))}</small></span><span class="dt-tacts">${fs.length > 1 ? `<button type="button" class="dt-btn sm" data-afall>Log all ${fs.length}</button>` : `<button type="button" class="dt-btn sm" data-afone="${esc(fs[0].id)}">Log ${esc(fs[0].name)}</button>`}<button type="button" class="dt-link sm" data-afno>Not these</button></span></div>`;
  }
  // an overloaded day: five or more still open late on, or on a heavy or low day; keep three in view
  function trimOffer(c, day, energy) {
    if (D.trim?.[day]?.length) return "";
    const open = c.items.filter((x) => !x.done && x.tracker.kind === "logged"), hr = new Date(now()).getHours();
    const busy = (D.cal || []).filter((e) => e.day === day).reduce((a, e) => a + (e.end - e.start), 0);
    if (open.length < 5 || !(hr >= 15 || energy === "low" || busy >= 240)) return "";
    return `<p class="dt-trimq">${icon("leaf")}<span>${open.length} still open. Pick the three that matter most?</span><button type="button" class="dt-chip2 sm" data-trim>Trim to 3 today</button></p>`;
  }
  function todayHtml() {
    const list = pinned().map((t) => ({ tracker: t, values: values(t) })), days = Array.from({ length: 7 }, (_, i) => keyOf(now() - (6 - i) * DAY));
    if (!list.length) return "";
    const day = days.includes(checkDay) ? checkDay : days[6], c = checkIn(list, day), pct = Math.round(c.pct * 100), st = checkInStreak(list, { now: now(), frozen: frozenNow() }), isToday = day === days[6], sh = shields(), iced = new Set(sh.used);
    const streak = st.run ? `<span class="dt-streak${st.today ? " lit" : ""}" title="${esc(`Best: ${st.best} days`)}">${icon("flame")}<b>${st.run}</b><span>day${st.run === 1 ? "" : "s"}</span></span>` : "";
    const shield = sh.n ? `<span class="dt-shield" title="${esc(`${sh.n} streak shield${sh.n === 1 ? "" : "s"}: a missed day won't break your streak`)}">${icon("shield")}<b>${sh.n}</b></span>` : "";
    const pz = pausedNow().get(day), pzk = pz && PAUSE_KINDS[pz], chains = anchors(), doneIds = new Set(c.items.filter((x) => x.done).map((x) => x.tracker.id));
    const energy = isToday && !D.sample ? energyToday(D.energy, day) : "";
    const pulse = isToday && !D.sample ? dayPulse({ hour: new Date(now()).getHours(), done: c.done, total: c.total, perfect: c.perfect, left: c.left.map((t) => t.name), streak: st.run, todayIn: st.today }) : "";
    const left = energy === "low" && !c.perfect ? "Low battery: one dot is a whole day, and the minimums count in full." : pz && !c.done ? "" : pulse ? pulse : c.perfect ? "" : isToday && !st.today && st.run ? `Check in today to keep your ${st.run}-day streak going` : c.left.length ? `${c.left.length} to go: ${c.left.slice(0, 3).map((t) => t.name).join(", ")}${c.left.length > 3 ? ` and ${c.left.length - 3} more` : ""}` : "";
    const pill = (d, i) => { const ci = checkIn(list, d), p = iced.has(d) ? 100 : Math.round(ci.pct * 100), wd = new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" });
      return `<button type="button" role="radio" aria-checked="${d === day}" data-cday="${d}" class="${i === 6 ? "now" : ""}${iced.has(d) ? " ice" : ""}${p >= 100 ? " full" : ""}" aria-label="${esc(`${i === 6 ? "Today" : longDate(d)}: ${iced.has(d) ? "covered by a shield" : `${ci.done} of ${ci.total}`}`)}"><span class="dt-dring"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="tr"/><circle cx="20" cy="20" r="17" class="pr" pathLength="100" stroke-dasharray="${p} 100"/></svg><b>${Number(d.slice(8))}</b></span><small>${i === 6 ? "Today" : wd.slice(0, 1)}</small></button>`; };
    // every row ends in the same round tick: yes/no trackers tick in one tap, the others open the log sheet on that
    // day, automatic ones and habits show their state; what was logged reads under the name
    const row = ({ tracker: t, v, done, after }) => {
      const src = t.kind === "logged" ? sourceOf(t.id, day, logsNow(), feedNow()) : null, yesno = t.kind === "logged" && t.options.length === 1;
      const value = !done || yesno ? "" : t.kind === "logged" ? valueLabel(t, v) : t.kind === "auto" ? `${fmt(v)} ${t.unit === "XP" ? "XP" : `${t.unit}${v === 1 ? "" : "s"}`}` : "";
      const from = t.kind === "auto" ? "Automatic" : t.kind === "habit" ? "Habits board" : src && src !== "manual" ? `from ${SOURCE_NAMES[src]}` : "";
      const sub = [value, from].filter(Boolean).join(" · ");
      const what = `${t.name} on ${longDate(day)}`;
      const ctl = t.kind !== "logged" ? `<span class="dt-tick ${done ? "on" : ""}" role="img" aria-label="${esc(`${what}: ${done ? "done" : "not yet"}`)}"></span>`
        : yesno ? `<button type="button" class="dt-tick ${done ? "on" : ""}" role="checkbox" aria-checked="${done}" data-toggle="${esc(t.id)}" aria-label="${esc(what)}"></button>`
        : `<button type="button" class="dt-tick ${done ? "on" : ""} more${pick === t.id ? " open" : ""}" data-pick="${esc(t.id)}" aria-expanded="${pick === t.id}" aria-label="${esc(`${done ? "Change" : "Log"} ${what}`)}"></button>`;
      const cur = D.logs[t.id]?.[day], th = themeOf(t);
      const chips = pick === t.id && t.kind === "logged" && !yesno ? `<li class="dt-qpick" style="${tint(t)}"><div role="group" aria-label="${esc(what)}">${t.options.map(([val, l]) => `<button type="button" data-qv="${val}" data-qid="${esc(t.id)}" aria-pressed="${cur === val}" style="--c:${colourOf(t, levelOf(t, val), th)}">${esc(l)}</button>`).join("")}${cur > 0 ? `<button type="button" class="clr" data-qv="0" data-qid="${esc(t.id)}">Clear</button>` : ""}</div></li>` : "";
      // twice a day: a morning half and an evening half, each a tap
      const half = halfOf(t, day), twice = yesno && !D.sample && D.twice?.[t.id];
      const ctl2 = twice ? `<span class="dt-halves" role="group" aria-label="${esc(what)}"><button type="button" class="dt-half am${half & 1 ? " on" : ""}" aria-pressed="${!!(half & 1)}" data-half="1" data-hid="${esc(t.id)}">AM</button><button type="button" class="dt-half pm${half & 2 ? " on" : ""}" aria-pressed="${!!(half & 2)}" data-half="2" data-hid="${esc(t.id)}">PM</button></span>` : ctl;
      const fl = !done && t.kind === "logged" && !D.sample ? floorOf(D.floors, t.id) : "";
      const anchor = after && byId(after), cue = anchor && doneIds.has(after) && !done;
      const cue1 = !done && !anchor && !D.sample && D.cues?.[t.id]?.after ? `After ${D.cues[t.id].after}${D.cues[t.id].where ? `, ${D.cues[t.id].where}` : ""}` : "";
      const wkp = t.weekly ? weeklyPace(values(t), day, t.weekly.n, keyOf(now())) : null;
      const wkl = wkp ? (wkp.met ? `${wkp.done} of ${wkp.n} this week: done for the week` : `${wkp.done} of ${wkp.n} this week${!done && weeklyRest(values(t), day, t.weekly.n, keyOf(now())) ? ", on pace" : ""}`) : "";
      const note = [anchor ? `After ${anchor.name}` : cue1, isFloor(t, day) && done ? `Floor: ${floorOf(D.floors, t.id) || "the small version"}` : "", wkl, sub].filter(Boolean).join(" · ");
      return `<li class="${anchor ? "chained" : ""}${cue ? " cue" : ""}" style="${tint(t)}" data-trow="${esc(t.id)}">${anchor ? `<span class="dt-link2" aria-hidden="true">${icon("chain")}</span>` : ""}${icon(t.icon || "check")}<span><b>${esc(t.name)}${done ? proofBadge(proofFor(t, day)) : ""}</b>${note ? `<small>${esc(note.charAt(0).toUpperCase() + note.slice(1))}</small>` : ""}${t.kind === "logged" && !yesno && !twice && !D.sample ? `<button type="button" class="dt-editp" data-pick="${esc(t.id)}" aria-label="${esc(`Pick a value for ${what}`)}">${done ? "Edit" : "Pick"}</button>` : ""}${fl ? `<button type="button" class="dt-floorb${energy === "low" ? " low" : ""}" data-floor="${esc(t.id)}" aria-label="${esc(`${energy === "low" ? "Minimum" : "Rough day?"} Log the floor version of ${t.name}: ${fl}`)}">${energy === "low" ? "Minimum:" : "Rough day?"} <b>${esc(fl)}</b></button>` : ""}</span>${ctl2}</li>${chips}`;
    };
    const hr = new Date(now()).getHours(), tod = hr < 5 || hr >= 21 ? "night" : hr < 10 ? "dawn" : hr < 17 ? "day" : "dusk";
    // done for today: everything ticked, so the board goes quiet (no nudges, offers or hints, just the dots)
    const calm = isToday && !D.sample && c.perfect && c.total > 0;
    // back after three or more quiet days: no backlog, one easy thing, and that's the whole day
    const quiet = (() => { for (let k = 1; k <= 30; k++) { const d0 = keyOf(now() - k * DAY); if (list.some((x) => (x.values.get(d0) || 0) > 0)) return k - 1; } return 30; })();
    const pickup = isToday && !D.sample && !pz && c.done === 0 && quiet >= 3 && c.total > 0;
    const easy = pickup ? (c.items.find((x) => !x.done && x.tracker.kind === "logged" && !x.tracker.sensitive && x.tracker.options.length === 1) || c.items.find((x) => !x.done && x.tracker.kind === "logged" && !x.tracker.sensitive))?.tracker : null;
    const quietRow = calm ? `<p class="dt-calmline">${icon("check")}<span><b>Done for today.</b> Nothing else needs you.</span></p>`
      : pickup ? `<div class="dt-pickup">${icon("leaf")}<span><b>Pick back up</b><small>${quiet >= 30 ? "It's been a while" : `${quiet} quiet days`}: nothing to catch up on. One dot is a whole day.</small></span>${easy ? `<button type="button" class="dt-btn sm" ${easy.options.length === 1 ? `data-toggle="${esc(easy.id)}"` : `data-log="${esc(easy.id)}"`}>${esc(easy.name)}</button>` : ""}</div>` : "";
    return `<article class="dt-card2 dt-today${c.perfect ? " perfect" : ""}${calm ? " calm" : ""}" data-tod="${isToday ? tod : "day"}">
      <div class="dt-thead"><h3><button type="button" class="dt-dayopen" data-dayview="${day}" aria-label="${esc(`Open ${isToday ? "today" : longDate(day)}`)}">${isToday ? "Today" : longDate(day)}${icon("calendar")}</button></h3><div class="dt-thr">${isToday && !D.sample ? `<button type="button" class="dt-zen" data-zen aria-pressed="${!!D.zen}" title="Focus mode: only today's habits">${icon(D.zen ? "sparkles" : "moon")}<span>${D.zen ? "Show all" : "Focus"}</span></button>` : ""}${D.zen ? "" : `${streak}${shield}`}${c.perfect ? `<span class="dt-pday">${icon("sparkles")}Perfect day</span>` : `<span class="dt-count"><b>${c.done}</b> of ${c.total}</span>`}</div></div>
      <div class="dt-tbar" role="progressbar" aria-label="Checked in" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      ${pzk ? `<p class="dt-pzline">${icon(pzk.icon)}<span><b>${esc(pzk.name)}</b>: ${isToday ? "today is" : "this day is"} set aside. No dot needed, and your streak is safe. Anything you log still counts.</span><button type="button" class="dt-link" data-unpause="${day}">End it</button></p>` : ""}
      ${quietRow}${left && !pickup && !calm ? `<p class="dt-left">${esc(left)}</p>` : ""}${isToday && !pz && !calm && !pickup ? rescueHtml() : ""}
      ${!isToday ? `<p class="dt-backdate">${icon("calendar")}<span>Filling in <b>${esc(longDate(day))}</b>: tap a habit to log it on that day</span><button type="button" class="dt-link sm" data-cday="${days[6]}">Back to today</button></p>` : ""}
      ${isToday && !D.sample && !energy && !calm ? energySugHtml(day) : ""}
      ${isToday && !D.sample ? `<div class="dt-energy" role="radiogroup" aria-label="Energy today"><span>Energy</span>${ENERGY.map(([k, l, ic]) => `<button type="button" role="radio" aria-checked="${energy === k}" data-energy="${k}" title="${esc(l)}">${icon(ic)}<span>${esc(l.replace(" battery", ""))}</span></button>`).join("")}</div>` : ""}
      ${isToday && !calm && !pickup ? findsHtml(day) : ""}${isToday && !D.sample && !calm && !pickup ? trimOffer(c, day, energy) : ""}
      <div class="dt-cdays" role="radiogroup" aria-label="Day" data-peek>${days.map(pill).join("")}</div>
      <ul class="dt-checks">${(() => { const ord = energyOrder(chainOrder(c.items, chains), energy, (x) => !!floorOf(D.floors, x.tracker.id)), later = new Set(isToday ? D.later?.[day] || [] : []), trim = new Set(isToday ? D.trim?.[day] || [] : []), now1 = ord.filter((x) => (!later.has(x.tracker.id) && !trim.has(x.tracker.id)) || x.done), eve = ord.filter((x) => later.has(x.tracker.id) && !trim.has(x.tracker.id) && !x.done), aside = ord.filter((x) => trim.has(x.tracker.id) && !x.done);
        return `${Object.keys(D.buckets || {}).length && !D.sample ? bucketRows(now1, row) : now1.map(row).join("")}${eve.length ? `<li class="dt-eve" aria-hidden="true">${icon("moon")}This evening</li>${eve.map((x) => row(x).replace('<li class="', '<li class="later ')).join("")}` : ""}${aside.length ? `<li class="dt-aside">${icon("leaf")}<span>Set aside today · ${aside.length}<small>They still count if you get to them</small></span><button type="button" class="dt-link sm" data-untrim>Bring back</button></li>` : ""}`; })()}</ul>
      <p class="dt-swipehint">Swipe a habit right to log it, a little right for its minimum; left for this evening, further left to focus on it.</p>
      <p class="dt-keyhint">${isToday && !D.sample ? `<kbd>1</kbd>–<kbd>9</kbd> tick · <kbd>F</kbd> focus · <kbd>N</kbd> note · <kbd>${/Mac|iPhone|iPad/.test(navigator.platform || "") ? "⌘" : "Ctrl"} K</kbd> anything` : ""}</p>
      <div class="dt-tools" role="group" aria-label="Tools">${isToday && !D.sample && c.items.filter((x) => !x.done && x.tracker.kind === "logged").length >= 2 ? `<button type="button" class="dt-tool stack" data-stack>${icon("route")}<span>Run my stack</span></button>` : ""}<button type="button" class="dt-tool" data-focus>${icon("clock")}<span>Focus</span></button><button type="button" class="dt-tool dt-tmore" data-tmore aria-expanded="${toolsOpen}" aria-controls="dt-tmore">${icon(toolsOpen ? "x" : "grid")}<span>${toolsOpen ? "Fewer" : "Tools"}</span></button>
        <div class="dt-tdrawer" id="dt-tmore" ${toolsOpen ? "" : "hidden"}><button type="button" class="dt-tool" data-lifehappens>${icon("moon")}<span>Pause days</span></button>${D.deadline?.day ? "" : `<button type="button" class="dt-tool" data-deadline>${icon("flag")}<span>Exam countdown</span></button>`}<button type="button" class="dt-tool" data-skills>${icon("sparkles")}<span>Skill check-in</span></button></div></div></article>${isToday ? burnoutHtml() : ""}`;
  }

  // ---------- Year: one tracker, zoomed in ----------
  // what kind of day it was, for every view of it: perfect (a gold ring), covered by a shield (dashed), a comeback,
  // a note kept (a pip)
  const perfectDays = () => once("pd", () => { const l = listNow(), out = new Set(); for (let t = new Date(year, 0, 1, 12).getTime(); keyOf(t) <= keyOf(now()); t += DAY) { const d = keyOf(t); if (checkIn(l, d).perfect) out.add(d); } return out; });
  // a line pinned to one dot (a habit on a day): kept on this device, never on a card or a post
  const pinOf = (t, d) => (D.sample ? "" : D.pins?.[`${t.id}|${d}`] || "");
  const setPin = (t, d, v) => { D.pins = { ...(D.pins || {}) }; const k = `${t.id}|${d}`; v = v.trim().slice(0, 80); if (v) D.pins[k] = v; else delete D.pins[k]; save(); };
  const dayCls = (d) => { const sh = new Set(shields().used), pz = pausedNow().get(d); return `${perfectDays().has(d) ? " pf" : ""}${pz ? ` pz pz-${pz}` : sh.has(d) ? " sh" : ""}${!D.sample && D.notes?.[d] ? " nt" : ""}`; };
  const legendHtml = () => `<p class="dt-legend2"><span class="pf"><i></i>Perfect day</span><span class="sh"><i></i>Shield</span><span class="nt"><i></i>Note</span><span>Tap a day to open it</span></p>`;
  function ribbonHtml({ tracker: t, grid, months }, th) {
    return grid.map((month, m) => `<div class="dt-rrow"><span class="dt-m">${MONTH_NAMES[m]}</span><span class="dt-rail">${Array.from({ length: 31 }, (_, i) => {
      const c = month[i]; if (!c) return `<i class="x"></i>`;
      const pin = c.lvl ? pinOf(t, c.d) : "", tip = esc(`${longDate(c.d)}: ${c.future ? "still to come" : c.v ? valueLabel(t, c.v) : "nothing"}${pin ? ` · “${pin}”` : ""}`);
      if (c.future) return `<i title="${tip}"></i>`;
      return c.lvl ? `<i class="${dayCls(c.d)}${pin ? " pin" : ""}${marks(t, c.d, c.lvl)}" data-dayview="${c.d}" title="${tip}" style="--c:${colourOf(t, c.lvl, th)}"></i>` : `<i class="${c.today ? "now" : ""}${dayCls(c.d)}" data-dayview="${c.d}" title="${tip}"></i>`;
    }).join("")}</span><span class="dt-n">${months[m].dots || "–"}</span></div>`).join("");
  }
  // a month in three numbers: active days, its total (or average, or share of days), and its best (or latest) day
  function monthSummary(t, g) {
    const cells = g.weeks.flat().filter((c) => c && !c.future), on = cells.filter((c) => c.lvl), word = t.dayWord || "day";
    const short = (d) => new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric" });
    const avg = on.length ? Math.round((g.total / on.length) * 10) / 10 : 0, scale = t.levels.length > 1;
    const amount = !on.length ? ["Total", "–"]
      : t.id === "sleep" ? ["Average", `${avg}h`]
      : t.scale === "mood" ? ["Average", `${avg.toFixed(1)} / 5`]
      : t.unit === "hour" ? ["Total", `${fmt(g.total)}h`]
      : scale && t.unit ? ["Total", `${fmt(g.total)} ${t.unit === "XP" ? "XP" : `${t.unit}${g.total === 1 ? "" : "s"}`}`]
      : ["Share of days", `${Math.round((on.length / Math.max(1, cells.length)) * 100)}%`];
    const best = scale ? on.slice().sort((a, b) => b.v - a.v)[0] : on.at(-1);
    // the best day reads as its value under its date ("Best · Thu 3" over "8h+"), so it fits a phone
    return [[`Active ${word}s`, String(on.length)], amount, best ? [`${scale ? "Best" : "Latest"} · ${short(best.d)}`, scale ? valueLabel(t, best.v) : "Done"] : [scale ? "Best day" : "Latest", "–"]];
  }
  // the month as a calendar, Sunday first, in the tracker's colour; the learner's own days can be tapped to log them
  function monthHtml(t, th, f) {
    const cur = month || { y: new Date(now()).getFullYear(), m: new Date(now()).getMonth() }, g = monthGrid(values(t), t, { year: cur.y, month: cur.m, now: now() });
    const thisMonth = new Date(now()), atNow = cur.y === thisMonth.getFullYear() && cur.m === thisMonth.getMonth(), logged = t.kind === "logged", pat = weekdayPattern(f.grid);
    const cell = (c) => {
      if (!c) return `<span class="dt-cx"></span>`;
      const pin = c.lvl && !c.future ? pinOf(t, c.d) : "", tip = `${longDate(c.d)}: ${c.future ? "still to come" : c.v ? valueLabel(t, c.v) : "nothing"}${pin ? ` · “${pin}”` : ""}`, style = c.lvl && !c.future ? ` style="--c:${colourOf(t, c.lvl, th)}"` : "";
      const cls = `${c.lvl && !c.future ? "on" : ""}${c.today ? " now" : ""}${c.future ? " fut" : dayCls(c.d)}${pin ? " pin" : ""}`;
      return !c.future ? `<button type="button" class="${cls}"${style} data-dayview="${c.d}" aria-label="${esc(`${tip}. Open the day`)}">${c.day}</button>` : `<span class="${cls}"${style} title="${esc(tip)}">${c.day}</span>`;
    };
    return `<article class="dt-card2 dt-month">
      <div class="dt-mhead"><button type="button" data-month="-1" aria-label="Earlier month">‹</button><b>${esc(g.name)}</b><button type="button" data-month="1" ${atNow ? "disabled" : ""} aria-label="Later month">›</button></div>
      <dl class="dt-mstrip">${monthSummary(t, g).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <div class="dt-cal"><div class="dt-wd" aria-hidden="true">${WEEKDAYS.map((d) => `<span>${d}</span>`).join("")}</div>${g.weeks.map((w) => `<div>${w.map(cell).join("")}</div>`).join("")}</div>
      ${pat && !pat.even ? `<p class="dt-pat">Most often on <b>${pat.best}</b> (${Math.round(pat.bestRate * 100)}%), least on <b>${pat.worst}</b> (${Math.round(pat.worstRate * 100)}%) this year.</p>` : pat ? `<p class="dt-pat">Spread evenly across the week this year.</p>` : ""}${legendHtml()}</article>`;
  }
  // field notes: the lines pinned to this habit's dots, newest first, a tap opens the day
  function fieldNotesHtml(t) {
    if (D.sample) return "";
    const list = Object.entries(D.pins || {}).filter(([k]) => k.startsWith(`${t.id}|${year}`)).map(([k, v]) => [k.split("|")[1], v]).sort((a, b) => (a[0] < b[0] ? 1 : -1));
    if (!list.length) return "";
    return `<article class="dt-card2 dt-memories dt-fnotes"><div class="dt-qhead"><div><h3>Field notes</h3><small>${list.length} line${list.length === 1 ? "" : "s"} pinned to ${esc(t.name.toLowerCase())} this year</small></div></div>
      <ul>${list.slice(0, 12).map(([d, v]) => `<li><button type="button" data-dayview="${d}"><time datetime="${d}">${esc(new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</time><span>${esc(v)}</span></button></li>`).join("")}</ul></article>`;
  }
  // the ghost: this month so far raced against last month to the same date
  function ghostHtml(t) {
    if (D.sample || t.sensitive || year !== new Date(now()).getFullYear()) return "";
    const pick = D.ghost?.[t.id] || { kind: "month" }, v = values(t), w = pick.kind === "month" ? null : ghostWindow(v, pick, { now: now() });
    const change = `<button type="button" class="dt-link" data-ghost="${esc(t.id)}">Race another</button>`, back = comebacksOf(v, { now: now() }).length;
    const cb = back ? `<small class="dt-cb">${icon("route")}${back} comeback${back === 1 ? "" : "s"} this year</small>` : "";
    if (w) {
      const r = windowRace(v, w, now()), strip = (days, cls) => `<span class="dt-gstrip ${cls}${r.n > 7 ? " long" : ""}">${days.map((x, i) => `<i class="${x ? "on" : ""}${cls === "me" && r.sparks[i] ? " spark" : ""}"></i>`).join("")}</span>`;
      return `<div class="dt-ghost">${icon("route")}<span><b>${esc(raceLine(r, w.label))}</b><small>Your last ${r.n} days: ${r.mine} · ${esc(w.label)}: ${r.ghost}</small>
        <span class="dt-grace" aria-hidden="true"><em>You</em>${strip(r.mineDays, "me")}<em>Ghost</em>${strip(r.ghostDays, "gh")}</span>${cb}</span>${change}</div>`;
    }
    const g = ghostPace(v, now());
    if (!g) return back ? `<div class="dt-ghost quiet">${icon("route")}<span>${cb}</span>${change}</div>` : "";
    return `<div class="dt-ghost">${icon("route")}<span><b>${esc(ghostLine(g))}</b><small>${g.mine} this month, ${g.ghost} by this date in ${esc(g.month)}</small>${cb}</span>${change}</div>`;
  }
  // pick the ghost to race: last month, your best week or 30 days, or any range of your own (kept on this device)
  function openGhost(t) {
    const v = values(t), cur = D.ghost?.[t.id] || { kind: "month" };
    const opts = [["month", "Last month", "This month so far against last month to the same date"], ["best7", "Best week", "Your last 7 days against your best 7 this year"], ["best30", "Best 30 days", "Your last 30 days against your best 30 this year"], ["range", "Pick a range", "Any 7 or 30 days of your own: exam week, a holiday"]];
    sheet(`<header class="dt-sh">${icon("route")}<b>Race a ghost</b>${closeX}</header>
      <div class="dt-gpick" role="radiogroup" aria-label="Ghost to race">${opts.map(([k, n, d]) => `<button type="button" role="radio" aria-checked="${cur.kind === k}" data-gk="${k}"><b>${n}</b><small>${d}</small></button>`).join("")}</div>
      <div class="dt-grange" ${cur.kind === "range" ? "" : "hidden"}>
        <label class="dt-field"><span>Starts</span><input type="date" name="gfrom" max="${keyOf(now() - 14 * DAY)}" value="${esc(cur.from || "")}"></label>
        <div class="dt-field"><span>Length</span><div class="dt-seg sm" role="radiogroup" aria-label="Length"><button type="button" role="radio" aria-checked="${cur.n !== 30}" data-gn="7">7 days</button><button type="button" role="radio" aria-checked="${cur.n === 30}" data-gn="30">30 days</button></div></div>
        <label class="dt-field"><span>Name it <small>optional</small></span><input name="glabel" maxlength="24" placeholder="e.g. Exam sprint" value="${esc(cur.label || "")}" autocomplete="off"></label></div>
      <p class="dt-perr" aria-live="polite"></p>
      <button type="button" class="dt-btn" data-gsave>Race it</button>`, (box, close) => {
      let kind = cur.kind, n = cur.n === 30 ? 30 : 7;
      const radio = (sel, attr, val) => box.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-checked", String(b.dataset[attr] === String(val))));
      box.querySelectorAll("[data-gk]").forEach((b) => b.addEventListener("click", () => { kind = b.dataset.gk; radio("[data-gk]", "gk", kind); box.querySelector(".dt-grange").hidden = kind !== "range"; }));
      box.querySelectorAll("[data-gn]").forEach((b) => b.addEventListener("click", () => { n = Number(b.dataset.gn); radio("[data-gn]", "gn", n); }));
      box.querySelector("[data-gsave]").addEventListener("click", () => {
        const pick = kind === "range" ? { kind, from: box.querySelector("[name=gfrom]").value, n, label: box.querySelector("[name=glabel]").value.trim() } : { kind };
        if (kind !== "month" && !ghostWindow(v, pick, { now: now() })) { box.querySelector(".dt-perr").textContent = kind === "range" ? (pick.from ? `Pick ${n} days that finished before your last ${n} began.` : "Pick a start date.") : "Not enough of this year to race yet."; return; }
        D.ghost = { ...(D.ghost || {}), [t.id]: pick }; save(); close(); paint(); el.querySelector(`[data-ghost="${CSS.escape(t.id)}"]`)?.focus();
      });
    }, { label: "Race a ghost" });
  }
  function levelHtml(t, f) {
    const lv = levelOf2(t, f); if (!lv) return "";
    const word = t.dayWord || "day", ti = levelTitle(lv.level, clubFor(t) || "");
    return `<div class="dt-level"><div class="dt-lvhead"><span class="dt-lvbadge">${icon("trophy")}Level ${lv.level} · ${esc(ti.title)}</span><span>${lv.to ? `<b>${lv.need}</b> more ${word}${lv.need === 1 ? "" : "s"} to Level ${lv.level + 1}` : "Top level: every day of a year"}</span></div>
      <div class="dt-lvtrack" role="progressbar" aria-label="${esc(`Level ${lv.level}, on the way to the next`)}" aria-valuemin="${lv.from}" aria-valuemax="${lv.to ?? lv.from}" aria-valuenow="${lv.days}"><i style="width:${Math.round(lv.pct * 100)}%"></i></div>
      <ol class="dt-ladder" aria-hidden="true">${LEVELS.map((n, i) => `<li class="${i + 1 < lv.level ? "on" : i + 1 === lv.level ? "now" : ""}" title="Level ${i + 1}: ${n} ${word}s"></li>`).join("")}</ol>
      ${ti.next ? `<p class="dt-lvnext">Level ${ti.nextAt} makes you <b>${esc(ti.next)}</b></p>` : ""}
      ${(() => { const ds = dotStyleOf(lv.level); return `<p class="dt-lvnext dt-dstyle" data-tier="${ds.tier}"><i style="--c:${themeOf(t).accent}"></i>Dots: <b>${ds.name}</b>${ds.next ? ` · ${ds.next} at Level ${ds.nextAt}` : " · every style unlocked"}</p>`; })()}</div>`;
  }
  function trackerHtml(t) {
    const f = full(t), { stats: s } = f, th = themeOf(t), top = topCourse(evsNow(), { ...yearSpan(), names: names() });
    const plural = (n) => (n === 1 ? "day" : "days"), h = headline(t, s);
    const stats = [["Current run", s.current, plural(s.current)], ["Best run", s.best, plural(s.best)],
      t.id === "hours" ? ["Logged", fmt(s.total), "h"] : t.id === "learning" && top ? ["Top subject", top.name, ""] : t.id === "sleep" || t.scale === "mood" ? ["Average", h.value, t.id === "sleep" ? "h" : "/ 5"] : ["Total", fmt(s.total), t.unit === "XP" ? "XP" : ""]];
    const others = pinned().filter((x) => x.id !== t.id).map(full).filter((o) => o.stats.dots);
    const years = yearsWith(trackers().map(values), now()), yi = years.indexOf(year), logged = t.kind === "logged";
    const head = `<div class="dt-sumhead">
        <span class="dt-title">${icon(t.icon || "check")}<b>${esc(t.name)}</b></span>
        ${years.length > 1 ? `<span class="dt-step"><button type="button" data-year="${years[yi + 1] ?? ""}" ${years[yi + 1] ? "" : "disabled"} aria-label="Earlier year">‹</button><b>${year}</b><button type="button" data-year="${years[yi - 1] ?? ""}" ${yi > 0 ? "" : "disabled"} aria-label="Later year">›</button></span>` : ""}
        <button type="button" class="dt-dot" data-settings="${esc(t.id)}" aria-label="${esc(`${t.name}: colour and settings`)}"></button>
        ${logged && s.dots ? `<button type="button" class="dt-link" data-log="${esc(t.id)}">${icon("pencil")}Log</button>` : ""}</div>`;
    const summary = s.dots ? `<article class="dt-card2 dt-summary">${head}
        <div class="dt-hero"><b>${fmt(s.dots)}</b><span><em>active ${t.dayWord || "day"}${s.dots === 1 ? "" : "s"}</em>${esc(caption(t, s) || `of ${s.days} so far`)}</span></div>
        <dl class="dt-stats">${stats.map(([k, v, u]) => `<div><dt>${esc(k)}</dt><dd class="${String(v).length > 7 ? "sm" : ""}">${figure(v, u)}</dd></div>`).join("")}</dl>${ghostHtml(t)}${levelHtml(t, f)}</article>`
      : `<article class="dt-card2 dt-summary">${head}<div class="dt-start"><div><h3>Start your ${year}</h3><p>${logged ? "Log today and it becomes the first mark on your year. A minute a day, and by the end of term you'll have something worth sharing." : t.kind === "habit" ? "Check this habit in on the habits board and it fills in here." : "Finish a lesson, review some cards or answer a few questions and today fills itself in."}</p></div>
          ${logged ? `<button type="button" class="dt-btn" data-log="${esc(t.id)}">${icon("pencil")}Log today</button>` : t.kind === "auto" ? `<a class="dt-btn" href="/explore.html">${icon("book")}Find a course</a>` : ""}</div></article>`;
    return `<button type="button" class="dt-back" data-zoom="">‹ All trackers</button>
      <div class="dt-zoom" style="${tint(t)};--dt-accent:${th.accent}">${summary}${cueCardHtml(t)}${shareHtml(t)}
      <div class="dt-seg sm dt-vseg" role="radiogroup" aria-label="Show"><button type="button" role="radio" aria-checked="${D.view !== "month"}" data-view="year">Year</button><button type="button" role="radio" aria-checked="${D.view === "month"}" data-view="month">Month</button></div>
      ${D.view === "month" ? monthHtml(t, th, f) : `<article class="dt-card2 dt-ribbon" role="group" aria-label="${esc(`${t.name} in ${year}, month by month: ${f.months.map((m) => `${MONTH_NAMES[m.m]} ${m.dots}`).join(", ")}`)}">${ribbonHtml(f, th)}${legendHtml()}</article>`}${fieldNotesHtml(t)}
      ${others.length ? `<article class="dt-card2 dt-others"><h3>Also this year</h3><ul>${others.map((o) => { const [first, ...rest] = summaryLine(o.tracker, o.stats);
        return `<li><button type="button" data-zoom="${esc(o.tracker.id)}" style="${tint(o.tracker)}">${icon(o.tracker.icon || "check")}<span>${esc(o.tracker.name)}</span><em><b>${esc(first)}</b>${rest.map((x) => ` · ${esc(x)}`).join("")}</em></button></li>`; }).join("")}</ul></article>` : ""}
      <p class="dt-note">${t.sensitive ? "Private: numbers are hidden by default when you share it. " : ""}Kept on this device.</p></div>`;
  }

  // ---------- Life OS: goals, projects, reviews, insights, tags, blueprints and the vault (kit/game/lifeos.js) ----------
  // Built from the dots already logged, so there's nothing to keep up: no databases, no formulas. On this device only.
  const LGLASS = { goals: ["#4641ff", "#3c78d8"], friction: ["#e0556b", "#ff8a00"], projects: ["#8b3dff", "#f055dd"], reviews: ["#1fae8c", "#40d4b1"], insights: ["#ff8a00", "#ffc002"], tags: ["#3c78d8", "#40d4b1"], blueprints: ["#4641ff", "#f055dd"], vault: ["#6b6b78", "#a9a9b2"], tasks: ["#3c78d8", "#4641ff"], page: ["#ff8a00", "#f055dd"] };
  const glassHead = (k, ic, title, sub = "", act = "") => `<div class="dt-lhead" data-k="${k}"><span class="dt-gl">${glassSymbol(ICONS[ic] || ICONS.sparkles, { size: 40, seed: k, colours: LGLASS[k] })}</span><div><h3>${esc(title)}</h3>${sub ? `<small>${esc(sub)}</small>` : ""}</div>${act}</div>`;
  const vOf = (id) => { const t = byId(id); return t ? values(t) : null; };
  const goalsNow = () => (D.sample ? [] : (D.goals || []).filter((g) => !g.archived));
  function goalCard(g) {
    const p = goalProgress(g, vOf, D.tasks || [], { now: now() }), cut = keyOf(now() - 27 * DAY);
    const recent = g.metric === "tasks" ? (D.tasks || []).filter((t) => t.goal === g.id && t.done && (t.doneDay || "") >= cut).length
      : g.metric === "sum" ? g.habits.reduce((a, id) => { let s = 0; for (const [d, v] of vOf(id) || []) if (v > 0 && d >= cut && d >= g.start) s += v; return a + s; }, 0)
      : [...p.days].filter((d) => d >= cut).length;
    const v = goalVelocity(g, p.done, recent, { now: now() }), hs = g.habits.map(byId).filter(Boolean), left = Math.max(0, Math.round((new Date(`${g.due}T12:00`) - new Date(`${keyOf(now())}T12:00`)) / DAY));
    const hue = PALETTE[g.hue]?.hex || "";
    return `<li class="dt-goal" ${hue ? `style="--gc:${hue}"` : ""}><span class="dt-gwrap">${goalRing(p.share, { size: 64 })}<b>${Math.round(p.share * 100)}<small>%</small></b></span>
      <span class="dt-gtext"><b>${esc(g.name)}</b><small>${fmt(p.done)} of ${fmt(g.target)} ${esc(g.unit || (g.metric === "days" ? "dots" : g.metric))} · ${left} day${left === 1 ? "" : "s"} left</small><em>${esc(v.line)}</em>
      ${hs.length ? `<span class="dt-glinks">${hs.map((t) => `<i style="${tint(t)}" title="${esc(t.name)}">${icon(t.icon || "check")}</i>`).join("")}</span>` : ""}${goalProofHtml(g, hs)}</span>
      <button type="button" class="dt-x2" data-goaledit="${esc(g.id)}" aria-label="${esc(`Edit ${g.name}`)}">${icon("pencil")}</button></li>`;
  }
  // the last fortnight of a North Star, a dot a day: filled where a linked habit was done, sealed where it was verified
  function goalProofHtml(g, hs) {
    if (D.sample || !hs.length) return "";
    const ds = Array.from({ length: 14 }, (_, i) => keyOf(now() - (13 - i) * DAY)).map((d) => ({ d, on: hs.some((t) => (values(t).get(d) || 0) > 0), v: hs.some((t) => (values(t).get(d) || 0) > 0 && proofFor(t, d)) }));
    const nv = ds.filter((x) => x.v).length; if (!ds.some((x) => x.on)) return "";
    return `<span class="dt-gproof" data-peek role="group" aria-label="${esc(`Verified on ${nv} of the last 14 days. Tap a dot to see what moved it`)}">${ds.map((x) => x.on ? `<button type="button" class="${x.v ? "v" : "on"}" data-gcap="${esc(g.id)}|${x.d}" aria-label="${esc(`${longDate(x.d)}${x.v ? ", verified" : ""}`)}"></button>` : "<i></i>").join("")}<small>${nv ? `${nv} verified` : ""}</small></span>`;
  }
  function lifeHtml() {
    if (D.sample) return `<article class="dt-card2"><p class="dt-note">Life OS is off in the sample year. Clear the sample to set goals, projects and reviews of your own.</p></article>`;
    const goals = goalsNow(), projects = (D.projects || []).filter((p) => !p.archived), due = reviewsDue(D.reviews || [], now()), q = D.quest?.week === weekStart(now()) ? D.quest : null;
    const ins = insightsNow(), ctxDays = Object.keys(D.ctx || {}).length;
    return `<div class="dt-life">
      <article class="dt-card2 dt-lcard">${glassHead("goals", "star", "North Stars", goals.length ? "Every dot on a linked habit moves its ring" : "A quarter or a year: link habits and every dot counts toward it", `<button type="button" class="dt-btn soft sm" data-goalnew>${icon("sparkles")}Goal</button>`)}
        ${goals.length ? `<ul class="dt-goals">${goals.map(goalCard).join("")}</ul>` : `<p class="dt-note">Try "Get a First", "Run a half marathon" or "100 revision hours".</p>`}
        ${q ? `<p class="dt-quest1">${icon("flag")}<span><b>This week's quest</b>${esc(q.text)}</span>${q.done ? `<span class="dt-pday">${icon("check")}Done</span>` : `<button type="button" class="dt-link" data-questdone>Done</button>`}</p>` : ""}</article>
      ${due.length ? `<article class="dt-card2 dt-lcard dt-rdue">${glassHead("reviews", "refresh", due[0].kind === "week" ? "Your week, written up" : "Your month, written up", "Stats, the bottleneck, the best run and your notes, kept on your timeline")}
        <div class="dt-rbtns">${due.map((r) => `<button type="button" class="dt-btn sm" data-review="${r.kind}:${r.key}">${r.kind === "week" ? "Write up last week" : "Write up the month"}</button>`).join("")}</div></article>` : ""}
      <article class="dt-card2 dt-lcard">${glassHead("projects", "forge", "Projects", "Milestones, and the days the work actually moved", `<button type="button" class="dt-btn soft sm" data-projnew>${icon("sparkles")}Project</button>`)}
        ${projects.length > 1 ? `<button type="button" class="dt-link sm dt-wtoggle" data-wallet aria-expanded="${!!D.walletOpen}">${D.walletOpen ? "Stack them" : `Fan out all ${projects.length}`}</button>` : ""}${projects.length ? `<ul class="dt-projs${projects.length > 1 ? ` dt-wallet${D.walletOpen ? " open" : ""}` : ""}">${projects.map((p) => { const s = projectStrip(p, { now: now() }), hex = PALETTE[p.hue]?.hex || PALETTE.indigo.hex;
          return `<li><button type="button" class="dt-proj" data-proj="${esc(p.id)}" style="--c:${hex}"><span class="dt-pi">${icon(p.icon || "forge")}</span><span class="dt-ptext"><b>${esc(p.name)}</b><small>${s.total ? `${s.done} of ${s.total} milestones · ` : ""}moved on ${s.moved} of the last 28 days</small>${p.next ? `<em class="dt-pnext">${icon("route")}${esc(p.next)}</em>` : `<em class="dt-pnext none">${icon("route")}No next action yet</em>`}
            <span class="dt-pstrip" aria-hidden="true" data-peek>${s.days.map((x) => `<i class="${x.on ? "on" : ""}" title="${esc(`${longDate(x.d)}: ${x.on ? movedNote(p, x.d) || "moved" : "not this day"}`)}"></i>`).join("")}</span></span></button></li>`; }).join("")}</ul>` : `<p class="dt-note">A dissertation, an EP, an app launch: long work, seen day by day.</p>`}</article>
      ${ctxDays < 7 ? "" : `<article class="dt-card2 dt-lcard">${glassHead("insights", "bulb", "What leads to what", "Private context on your days, and what follows. Never shared.", `<button type="button" class="dt-link" data-ctxtoday>${icon("pencil")}Tag today</button>`)}
        ${ins.length ? `<ul class="dt-ins">${ins.map((x) => `<li><span class="dt-insbar" aria-hidden="true"><i style="width:${Math.round(x.without * 100)}%"></i><i class="w" style="width:${Math.round(x.with * 100)}%"></i></span><span>${esc(x.line)}<button type="button" class="dt-link sm" data-ingrid="${esc(x.lead)}|${esc(x.habit)}">${icon("grid")}Show on grid</button></span></li>`).join("")}</ul>`
          : `<p class="dt-note">A few more tagged days and this finds what lifts your habits the next day, and what knocks them.</p>`}</article>`}
      ${frictionHtml()}
      ${ctxDays >= 7 ? "" : `<button type="button" class="dt-addctx" data-ctxtoday>${icon("sparkles")}Add context or a note to today</button>`}
      <button type="button" class="dt-card2 dt-libcard" data-library><span class="dt-gl">${glassSymbol(ICONS.layers, { size: 40, seed: "library", colours: LGLASS.blueprints })}</span><span><b>Library</b><small>Tags, past write-ups, blueprints and your vault</small></span><i class="dt-chev" aria-hidden="true">›</i></button>
      <p class="dt-note">${icon("lock")}Kept on this device. Press ${/Mac|iPhone|iPad/.test(navigator.platform || "") ? "⌘" : "Ctrl"} K anywhere on the board to log, jump or jot.</p></div>`;
  }
  // where the week and the focus blocks slip: the weekday that drops off, and the block lengths that get finished
  function frictionHtml() {
    const wk = weakNow(), fr = focusFriction(D.sessions || [], { now: now() });
    if (!wk && !fr) return "";
    const WD = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
    return `<article class="dt-card2 dt-lcard dt-friction">${glassHead("friction", "route", "Where it slips", "From the last eight weeks. Only you see this.")}
      <ul class="dt-frl">${wk ? `<li>${icon("calendar")}<span><b>${esc(WD[wk.dow] || "One weekday")}</b> ${esc(`drop to ${Math.round(wk.share * 100)}% against ${Math.round(wk.avg * 100)}% on other days${wk.worst?.name ? `; ${wk.worst.name} slips most` : ""}.`)}</span></li>` : ""}
      ${fr ? `<li>${icon("clock")}<span>${esc(fr.line)}<span class="dt-frbars">${fr.rows.map((r) => `<span><i style="height:${Math.max(4, Math.round(r.rate * 0.44))}px"></i><small>${r.pl}m · ${r.rate}%</small></span>`).join("")}</span></span></li>` : ""}</ul></article>`;
  }
  const insightsNow = () => once("ins", () => {
    if (D.sample) return [];
    const hs = pinned().filter((t) => !t.sensitive && t.kind === "logged" && t.id !== "sleep").map((t) => ({ id: t.id, name: t.name, values: values(t) }));
    const sl = byId("sleep"); return leadInsights(D.ctx || {}, hs, { now: now(), sleep: sl && D.pinned.includes("sleep") ? values(sl) : null });
  });
  // the Library: setup and archives, out of the daily scroll (tags, past write-ups, blueprints, the vault)
  function openLibrary() {
    if (D.sample) return sampleNotice();
    sheet("", (box) => {
      const draw = () => {
        const idx = refIndex({ pages: D.pages || {}, notes: D.notes || {}, pins: D.pins || {} }), refs = [...idx.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 24);
        box.innerHTML = `<header class="dt-sh"><span class="dt-gl">${glassSymbol(ICONS.layers, { size: 30, seed: "library", colours: LGLASS.blueprints })}</span><b>Library</b>${closeX}</header><div class="dt-life dt-lib">
      ${refs.length ? `<article class="dt-card2 dt-lcard">${glassHead("tags", "link", "Tags and mentions", "Write #exam or @reading in a note; tap one to see every day it came up")}
          <div class="dt-refs">${refs.map(([k, v]) => `<button type="button" class="dt-ref big" data-ref="${esc(k)}">${esc(k)}<b>${v.length}</b></button>`).join("")}</div></article>` : ""}
        ${(D.reviews || []).length ? `<article class="dt-card2 dt-lcard">${glassHead("reviews", "calendar", "Reviews", "Your timeline of weeks and months")}<ul class="dt-rlist">${(D.reviews || []).slice().reverse().slice(0, 8).map((r) => `<li><button type="button" class="dt-rrow" data-review="${r.kind}:${r.key}"><b>${esc(reviewTitle(r))}</b><small>${Math.round(r.share * 100)}% of habits${r.top ? ` · best run ${esc(r.top.name)}, ${r.top.best} days` : ""}</small></button></li>`).join("")}</ul></article>` : ""}
        <article class="dt-card2 dt-lcard">${glassHead("blueprints", "layers", "Blueprints", "One tap: habits, a 90-day goal, a weekly quest and a theme", `<button type="button" class="dt-btn soft sm" data-bpsave>${icon("sparkles")}Save mine</button>`)}
          <div class="dt-bps">${BLUEPRINTS.map((b) => `<button type="button" class="dt-bp${D.blueprint === b.id ? " on" : ""}" data-bp="${b.id}"><span class="dt-gl">${glassSymbol(ICONS[b.icon] || ICONS.sparkles, { size: 46, seed: b.id, colours: b.colours })}</span><b>${esc(b.name)}</b><small>${esc(b.blurb)}</small></button>`).join("")}</div>
          ${(D.myBps || []).length ? `<h4 class="dt-lsub">Yours</h4><ul class="dt-mybps">${D.myBps.map((b) => `<li><span class="dt-gl">${glassSymbol(ICONS.sparkles, { size: 34, seed: b.id, colours: b.colours })}</span><span><b>${esc(b.name)}</b><small>${esc(b.blurb)}</small></span>
            <button type="button" class="dt-btn soft sm" data-mybp="${esc(b.id)}">Use</button><button type="button" class="dt-x2" data-bpshare="${esc(b.id)}" aria-label="${esc(`Share ${b.name}`)}">${icon("share")}</button><button type="button" class="dt-x2" data-bpdel="${esc(b.id)}" aria-label="${esc(`Delete ${b.name}`)}">${icon("x")}</button></li>`).join("")}</ul>` : ""}
          <p class="dt-note">Save your setup as a blueprint and share it with a friend or study group. Private trackers never go in one.</p></article>
        <article class="dt-card2 dt-lcard">${glassHead("vault", "lock", "Your vault", "Your data, in files you own. Calendars both ways.")}
          <div class="dt-vault"><button type="button" class="dt-btn soft sm" data-vault="md">${icon("upload")}Markdown</button><button type="button" class="dt-btn soft sm" data-vault="json">${icon("upload")}JSON</button><button type="button" class="dt-btn soft sm" data-vault="ics">${icon("calendar")}Calendar (.ics)</button><label class="dt-btn soft sm dt-icsin">${icon("calendar")}Import .ics<input type="file" accept=".ics,text/calendar" data-icsin hidden></label></div>
          <p class="dt-note">Markdown opens in Obsidian or imports into Notion. The .ics file adds your focus blocks, tasks and exam day to Google or Apple Calendar; importing one shows that day's events on Today. Private trackers stay out of the Markdown unless you tick them in.</p>
          <label class="dt-switch sm"><span>Include private trackers and context tags in the Markdown</span><input type="checkbox" role="switch" data-vaultpriv ${D.vaultPriv ? "checked" : ""}></label></article>
        ${refs.length ? "" : `<p class="dt-note">Write #exam or @reading in a note or a win and your tags gather here.</p>`}</div>`;
      };
      draw();
      // the board's own click handler is outside the sheet: route the Library's buttons to the same actions
      box.addEventListener("click", (e) => { const b = e.target.closest("button, [data-icsin]"); if (!b || !box.contains(b)) return; const ds = b.dataset;
        if (ds.ref) { box.querySelector("[data-close]")?.click(); openRef(ds.ref); }
        else if (ds.review) { box.querySelector("[data-close]")?.click(); openReview(ds.review); }
        else if (ds.bp) { useBlueprint(ds.bp); draw(); }
        else if ("bpsave" in ds) { box.querySelector("[data-close]")?.click(); saveMyBlueprint(); }
        else if (ds.mybp) { const bp = (D.myBps || []).find((x) => x.id === ds.mybp); if (bp) useAnyBlueprint(bp); draw(); }
        else if (ds.bpshare) shareBlueprint(ds.bpshare);
        else if (ds.bpdel) { D.myBps = (D.myBps || []).filter((x) => x.id !== ds.bpdel); save(); paint(); draw(); }
        else if (ds.vault) exportVault(ds.vault); });
      box.addEventListener("change", (e) => { if (e.target.matches("[data-icsin]")) importIcs(e.target.files?.[0]); else if (e.target.matches("[data-vaultpriv]")) { D.vaultPriv = e.target.checked; save(); } });
    }, { label: "Library", cls: "dt-libsheet" });
  }
  function openGoal(id = null) {
    const g0 = (D.goals || []).find((g) => g.id === id), pool = pinned().filter((t) => !t.sensitive);
    let f = g0 ? { ...g0 } : { name: "", horizon: "quarter", metric: "days", target: "", habits: [], unit: "", hue: "indigo", due: "" };
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh">${icon("star")}<b>${g0 ? "Edit goal" : "A North Star"}</b>${closeX}</header>
          <label class="dt-field"><span>Goal</span><input name="name" maxlength="60" value="${esc(f.name)}" placeholder="e.g. Get a First, Run a half marathon" autocomplete="off"></label>
          <div class="dt-field"><span>By</span><div class="dt-seg sm" role="radiogroup" aria-label="By when">${[["quarter", "90 days"], ["year", "End of year"], ["custom", "A date"]].map(([k, l]) => `<button type="button" role="radio" aria-checked="${f.horizon === k}" data-gh="${k}">${l}</button>`).join("")}</div>
            ${f.horizon === "custom" ? `<input type="date" name="due" value="${esc(f.due || "")}" min="${keyOf(now() + DAY)}">` : ""}</div>
          <div class="dt-field"><span>Counts</span><div class="dt-seg sm" role="radiogroup" aria-label="What counts">${[["days", "Days done"], ["sum", "Amount logged"], ["tasks", "Tasks done"]].map(([k, l]) => `<button type="button" role="radio" aria-checked="${f.metric === k}" data-gm="${k}">${l}</button>`).join("")}</div></div>
          <div class="dt-row2"><label class="dt-field"><span>Target</span><input name="target" type="number" min="1" max="10000" value="${esc(f.target)}" placeholder="${f.metric === "days" ? "60" : "100"}"></label>
            <label class="dt-field"><span>Unit <small>optional</small></span><input name="unit" maxlength="16" value="${esc(f.unit)}" placeholder="${f.metric === "sum" ? "hours" : f.metric === "tasks" ? "tasks" : "days"}"></label></div>
          ${f.metric === "tasks" ? `<p class="dt-note">Link tasks to this goal when you add them on Today.</p>` : `<div class="dt-field"><span>Linked habits</span><div class="dt-chips2">${pool.map((t) => `<button type="button" class="dt-chip2" aria-pressed="${f.habits.includes(t.id)}" data-gl="${esc(t.id)}" style="${tint(t)}">${icon(t.icon || "check")}${esc(t.name)}</button>`).join("")}</div></div>`}
          <div class="dt-field"><span>Colour</span>${swatches(f.hue || "indigo", "data-ghue")}</div>
          <button type="button" class="dt-btn" data-gsave>${g0 ? "Save" : "Set the goal"}</button>${g0 ? `<button type="button" class="dt-link" data-gdel>Archive this goal</button>` : ""}`;
        const keep = () => { f.name = box.querySelector("[name=name]").value; f.target = box.querySelector("[name=target]").value; f.unit = box.querySelector("[name=unit]").value; const d = box.querySelector("[name=due]"); if (d) f.due = d.value; };
        box.querySelectorAll("[data-gh]").forEach((b) => b.addEventListener("click", () => { keep(); f.horizon = b.dataset.gh; draw(); }));
        box.querySelectorAll("[data-gm]").forEach((b) => b.addEventListener("click", () => { keep(); f.metric = b.dataset.gm; draw(); }));
        box.querySelectorAll("[data-gl]").forEach((b) => b.addEventListener("click", () => { keep(); const id2 = b.dataset.gl; f.habits = f.habits.includes(id2) ? f.habits.filter((x) => x !== id2) : [...f.habits, id2].slice(0, 6); draw(); }));
        box.querySelectorAll("[data-ghue]").forEach((b) => b.addEventListener("click", () => { keep(); f.hue = b.dataset.ghue; draw(); }));
        box.querySelector("[data-gdel]")?.addEventListener("click", () => { D.goals = (D.goals || []).map((g) => (g.id === id ? { ...g, archived: true } : g)); save(); close(); paint(); });
        box.querySelector("[data-gsave]").addEventListener("click", () => {
          keep();
          try {
            const due = f.horizon === "custom" ? f.due : g0 && g0.horizon === f.horizon ? g0.due : undefined;
            const g = { ...newGoal({ ...f, due, now: now() }), hue: f.hue };
            D.goals = g0 ? D.goals.map((x) => (x.id === id ? { ...g, id, start: g0.start } : x)) : [...(D.goals || []), g];
            save(); close(); paint(); toast(g0 ? "Goal saved." : `${g.name}: set. Every linked dot moves it now.`, { key: "dt-goal" });
          } catch (e) { toast(e.message, { key: "dt-goal" }); }
        });
      };
      draw();
    }, { label: "A goal" });
  }
  function openProject(id = null) {
    if (!id) {
      sheet("", (box, close) => {
        let hue = "plum";
        const draw = () => {
          box.innerHTML = `<header class="dt-sh">${icon("forge")}<b>New project</b>${closeX}</header><label class="dt-field"><span>Name</span><input name="name" maxlength="40" placeholder="Dissertation, Guitar EP, App launch" autocomplete="off"></label>
            <div class="dt-field"><span>Colour</span>${swatches(hue, "data-phue")}</div><button type="button" class="dt-btn" data-padd>Start it</button>`;
          box.querySelectorAll("[data-phue]").forEach((b) => b.addEventListener("click", () => { const v = box.querySelector("[name=name]").value; hue = b.dataset.phue; draw(); box.querySelector("[name=name]").value = v; }));
          box.querySelector("[data-padd]").addEventListener("click", () => { try { const p = newProject(box.querySelector("[name=name]").value, { hue, now: now() }); D.projects = [...(D.projects || []), p]; save(); close(); paint(); openProject(p.id); } catch (e) { toast(e.message, { key: "dt-proj" }); } });
        };
        draw();
      }, { label: "New project" });
      return;
    }
    sheet("", (box, close) => {
      let noting = false;
      const draw = () => {
        const p = (D.projects || []).find((x) => x.id === id); if (!p) return close();
        const s = projectStrip(p, { now: now(), n: 56 }), today = keyOf(now()), hex = PALETTE[p.hue]?.hex || PALETTE.indigo.hex, hint = nextActionHint(p.next), last = lastMoved(p, today), mv = p.days?.[today];
        box.innerHTML = `<header class="dt-sh">${icon(p.icon || "forge")}<b>${esc(p.name)}</b>${closeX}</header>
          <form class="dt-next${p.next ? "" : " empty"}" data-pnext style="--c:${hex}"><label for="dt-pn">${icon("route")}Next physical action</label>
            <div class="dt-inline"><input id="dt-pn" name="n" maxlength="100" value="${esc(p.next || "")}" placeholder="Draft 250 words on enzyme kinetics" autocomplete="off"><button class="dt-btn sm">Set</button></div>
            ${hint ? `<small>${esc(hint)}</small>` : ""}</form>
          ${last ? `<p class="dt-plast">${icon("pencil")}<span><b>Last time, ${esc(longDate(last.day))}</b>${linkRefs(esc(last.text))}</span></p>` : ""}
          <div class="dt-pbig" style="--c:${hex}"><span class="dt-pstrip big" data-peek role="group" aria-label="${esc(`Moved on ${s.moved} of the last 56 days. Tap a dot to see what moved it`)}">${s.days.map((x) => x.on ? `<button type="button" class="on" data-pcap="${x.d}" aria-label="${esc(`${longDate(x.d)}: what moved it`)}" title="${esc(x.d + (movedNote(p, x.d) ? `: ${movedNote(p, x.d)}` : ""))}"></button>` : `<i></i>`).join("")}</span>
            ${s.moved ? `<small class="dt-phint">Tap a coloured dot to see what moved it${matchMedia("(pointer: coarse)").matches ? ", or hold and slide" : ""}</small>` : ""}
            ${mv && !noting ? `<button type="button" class="dt-btn soft sm" data-pmoved>${icon("check")}Moved today</button>` : noting ? "" : `<button type="button" class="dt-btn sm" data-pmoved>I moved it today</button>`}</div>
          ${noting ? `<form class="dt-inline dt-pmnote" data-pmnote><input name="m" maxlength="100" placeholder="What moved? One line, for next time" autocomplete="off" aria-label="What moved today"><button class="dt-btn sm">Save</button></form>` : mv && typeof mv === "string" ? `<p class="dt-plast">${icon("check")}<span><b>Today</b>${linkRefs(esc(mv))}</span></p>` : ""}
          <ul class="dt-mls">${p.milestones.map((m) => `<li><button type="button" class="dt-tick ${m.done ? "on" : ""}" role="checkbox" aria-checked="${m.done}" data-ml="${esc(m.id)}" aria-label="${esc(m.text)}"></button><span><span class="dt-tt">${linkRefs(esc(m.text))}</span>${m.doneDay ? `<small>${esc(longDate(m.doneDay))}</small>` : ""}</span></li>`).join("")}</ul>
          <form class="dt-inline" data-mladd><input name="m" maxlength="80" placeholder="Add a milestone" autocomplete="off" aria-label="A new milestone"><button class="dt-btn sm">Add</button></form>
          <div class="dt-pacts"><button type="button" class="dt-btn soft sm" data-pfocus>${icon("clock")}Focus on this</button><button type="button" class="dt-link sm" data-parch>Archive the project</button></div>`;
        box.querySelector("[data-pnext]").addEventListener("submit", (e) => { e.preventDefault(); upd(id, (x) => setNext(x, e.target.n.value)); draw(); const h = nextActionHint((D.projects || []).find((x) => x.id === id)?.next); toast(h ? "Saved. It could be sharper, though." : "Next action locked in.", { key: "dt-pnext" }); });
        box.querySelector("[data-pmoved]")?.addEventListener("click", () => { if (mv) { upd(id, (x) => markMoved(x, today, false)); draw(); } else { noting = true; draw(); box.querySelector("[data-pmnote] input")?.focus(); } });
        box.querySelector("[data-pmnote]")?.addEventListener("submit", (e) => { e.preventDefault(); upd(id, (x) => markMovedNote(x, today, e.target.m.value)); noting = false; draw(); box.querySelector("#dt-pn")?.focus(); toast("Moved. Now: is the next action still right?", { key: "dt-pmoved" }); });
        box.querySelectorAll("[data-ml]").forEach((b) => b.addEventListener("click", () => { upd(id, (x) => toggleMilestone(x, b.dataset.ml, now())); draw(); box.querySelector(`[data-ml="${CSS.escape(b.dataset.ml)}"]`)?.focus(); }));
        box.querySelector("[data-mladd]").addEventListener("submit", (e) => { e.preventDefault(); const v = e.target.m.value; upd(id, (x) => addMilestone(x, v)); draw(); box.querySelector("[data-mladd] input")?.focus(); });
        box.querySelector("[data-parch]").addEventListener("click", () => { upd(id, (x) => ({ ...x, archived: true })); close(); });
        if (!box.dataset.peek) { box.dataset.peek = "1"; bindPeek(box, "[data-peek]"); }
        box.querySelectorAll("[data-pcap]").forEach((b) => b.addEventListener("click", () => openProof(b.dataset.pcap, { project: (D.projects || []).find((x) => x.id === id) })));
        box.querySelector("[data-pfocus]").addEventListener("click", () => { focusProj = id; close(); openFocus(); });
      };
      const upd = (pid, fn) => { D.projects = (D.projects || []).map((x) => (x.id === pid ? fn(x) : x)); save(); paint(); };
      draw();
      box.addEventListener("click", (e) => { const r = e.target.closest("[data-ref]"); if (r) { box.querySelector("[data-close]")?.click(); openRef(r.dataset.ref); } });
    }, { label: "Project" });
  }
  // a review: written once, kept on the timeline (D.reviews), with unfinished tasks carried to Monday in a tap
  function openReview(spec) {
    const [kind, key] = spec.split(":");
    let r = (D.reviews || []).find((x) => x.kind === kind && x.key === key);
    if (!r) {
      const hs = pinned().filter((t) => !t.sensitive && t.kind !== "auto").map((t) => ({ id: t.id, name: t.name, values: values(t) }));
      r = reviewOf(kind, key, { habits: hs, pages: D.pages || {}, tasks: D.tasks || [], notes: D.notes || {}, now: now() });
      D.reviews = [...(D.reviews || []), r].slice(-60); save(); paint();
    }
    sheet("", (box, close) => {
      const draw = () => {
        const to = new Date(now()).getDay() === 1 ? keyOf(now()) : weekStart(now() + 7 * DAY), open = (D.tasks || []).filter((t) => !t.done && t.day < to && t.day < keyOf(now())).length;
        box.innerHTML = `<header class="dt-sh">${glassSymbol(ICONS.refresh, { size: 30, seed: "review", colours: LGLASS.reviews })}<b>${esc(reviewTitle(r))}</b>${closeX}</header>
          <div class="dt-review">
            <div class="dt-rstat"><span class="dt-gwrap">${goalRing(r.share, { size: 76, stroke: 8 })}<b>${Math.round(r.share * 100)}<small>%</small></b></span><span><b>${r.done} of ${r.total} habit days</b><small>over ${r.days} day${r.days === 1 ? "" : "s"}</small></span></div>
            <dl class="dt-rgrid">${r.top ? `<div><dt>Best run</dt><dd>${esc(r.top.name)}, ${r.top.best} day${r.top.best === 1 ? "" : "s"}</dd></div>` : ""}${r.bottleneck ? `<div><dt>Bottleneck day</dt><dd>${esc(longDate(r.bottleneck.day))}: ${r.bottleneck.n} done</dd></div>` : ""}<div><dt>Tasks</dt><dd>${r.tasks.closed} done, ${r.tasks.open} open</dd></div></dl>
            <ul class="dt-rrows">${r.rows.map((x) => `<li><span>${esc(x.name)}</span><b>${x.n}/${r.days}</b></li>`).join("")}</ul>
            ${rescueBlock()}
            ${r.wins.length ? `<h4>Wins</h4><ul class="dt-rnotes">${r.wins.map((w) => `<li><small>${esc(longDate(w.d))}</small><span>${linkRefs(esc(w.text))}</span></li>`).join("")}</ul>` : ""}
            ${r.notes.length ? `<h4>Notes</h4><ul class="dt-rnotes">${r.notes.map((w) => `<li><small>${esc(longDate(w.d))}</small><span>${linkRefs(esc(w.text))}</span></li>`).join("")}</ul>` : ""}
            ${open ? `<button type="button" class="dt-btn" data-carry>Carry ${open} unfinished task${open === 1 ? "" : "s"} to ${new Date(now()).getDay() === 1 ? "today" : "Monday"}</button>` : ""}
            <button type="button" class="dt-link" data-rredo>Write it again from today's dots</button></div>`;
        box.querySelector("[data-carry]")?.addEventListener("click", () => {
          const c = carryTasks(D.tasks || [], to, { before: keyOf(now()) });
          D.tasks = c.tasks; save(); paint(); draw(); toast(`${c.moved} task${c.moved === 1 ? "" : "s"} carried to ${longDate(to)}${c.left ? `. ${c.left} didn't fit: three a day is the limit.` : "."}`, { key: "dt-carry" });
        });
        box.querySelectorAll("[data-plan]").forEach((b) => b.addEventListener("click", () => { pickPlan(b.dataset.plan); draw(); box.querySelector(`[data-plan="${b.dataset.plan}"]`)?.focus(); }));
        box.querySelector("[data-rredo]").addEventListener("click", () => { D.reviews = (D.reviews || []).filter((x) => x !== r); save(); close(); openReview(spec); });
      };
      draw();
    }, { label: "Review", cls: "dt-reviewsheet" });
  }
  // ---------- proof-of-work: a dot with a focus block, a lesson or a line behind it ----------
  const proofFor = (t, d) => (D.sample || t.kind === "auto" || t.sensitive ? null : proofOf({ id: t.id, name: t.name, day: d, sessions: D.sessions || [], events: realEvs, pin: D.pins?.[`${t.id}|${d}`] || "" }));
  const proofBadge = (pf) => (pf ? `<span class="dt-ver" title="${esc(`Verified: ${pf.line}`)}">${icon("check")}<span class="sr">Verified: ${esc(pf.line)}</span></span>` : "");
  // ---------- this day last year, once there's a year to look back on ----------
  const firstEver = () => once("first", () => { let f = null; for (const t of pinned()) for (const [d, v] of values(t)) if (v > 0 && (!f || d < f)) f = d; for (const d of Object.keys(D.pages || {})) if (!f || d < f) f = d; return f; });
  function flashHtml(d) {
    if (D.sample) return "";
    const f = flashback(d, { habits: pubHabits(), pages: D.pages || {}, notes: D.notes || {}, first: firstEver() }); if (!f) return "";
    return `<button type="button" class="dt-flash" data-flash="${f.day}"><span class="dt-gl">${glassSymbol(ICONS.clock, { size: 34, seed: "flash", colours: LGLASS.page })}</span><span><b>A year ago today</b>
      <small>${f.done.length ? esc(f.done.join(", ")) : "No dots, but you wrote this"}</small>${f.win ? `<em>${icon("trophy")}${esc(f.win)}</em>` : f.note ? `<em>${esc(f.note)}</em>` : ""}</span></button>`;
  }
  // ---------- the bottleneck weekday and its rescue plan (shown on Today on that day) ----------
  const pubHabits = () => pinned().filter((t) => !t.sensitive && t.kind !== "auto").map((t) => ({ id: t.id, name: t.name, values: values(t) }));
  const weakNow = () => once("weak", () => (D.sample ? null : weakDay(pubHabits(), { now: now() })));
  function rescueBlock() {
    const wk = weakNow(); if (!wk) return "";
    const plans = rescuePlans(wk, pubHabits()), cur = D.rescue;
    return `<section class="dt-rescue2"><h4>${icon("flag")}Rescue ${esc(wk.name)}s</h4>
      <p class="dt-note">Over eight weeks, ${esc(wk.name)} lands ${Math.round(wk.share * 100)}% of habits against ${Math.round(wk.avg * 100)}% on other days${wk.worst ? `, and ${esc(wk.worst.name)} slips most` : ""}. Pick a plan: it shows up on Today when it's needed.</p>
      <div class="dt-plans">${plans.map((p) => { const on = cur && cur.kind === p.kind && cur.dow === p.dow; return `<button type="button" class="dt-plan${on ? " on" : ""}" aria-pressed="${!!on}" data-plan="${p.kind}"><b>${esc(p.title)}</b><small>${esc(p.line)}</small></button>`; }).join("")}</div></section>`;
  }
  function pickPlan(kind) {
    const p = rescuePlans(weakNow(), pubHabits()).find((x) => x.kind === kind); if (!p) return;
    const on = D.rescue && D.rescue.kind === kind && D.rescue.dow === p.dow;
    D.rescue = on ? null : { kind: p.kind, dow: p.dow, habit: p.habit || null, keep: p.keep || [] }; save(); paint();
    toast(on ? "Plan off." : `${p.title}: set. You'll see it on Today.`, { key: "dt-plan" });
  }
  function planHtml() {
    if (D.sample || !D.rescue) return "";
    const names = Object.fromEntries(pinned().map((t) => [t.id, t.name])), r = rescueToday(D.rescue, { now: now(), names }); if (!r) return "";
    const act = r.kind === "minimum" && D.rescue.habit ? `<button type="button" class="dt-btn sm" data-rmin>${icon("clock")}Start 15 minutes</button>` : r.kind === "prep" ? `<button type="button" class="dt-btn sm" data-rprep>${icon("route")}Write the first step</button>` : "";
    return `<article class="dt-card2 dt-rplan">${glassHead("insights", "flag", DAY_NAMES[D.rescue.dow] + " plan", "Your rescue plan for the hard day")}<p>${esc(r.line)}</p><div class="dt-rbtns">${act}<button type="button" class="dt-link" data-rstop>Stop this plan</button></div></article>`;
  }
  // a topic hub: every note, task, milestone and project a #tag or @habit touched, and a strip of the days it came up
  function openRef(key) {
    const idx = refIndex({ pages: D.pages || {}, notes: D.notes || {}, pins: D.pins || {} }), list = idx.get(key) || [];
    const hab = key.startsWith("@") ? pinned().find((t) => !t.sensitive && mentionMatches(t.name, key.slice(1))) : null;
    const h = topicHub(key, { entries: list, tasks: D.tasks || [], projects: (D.projects || []).filter((p) => !p.archived), values: hab ? values(hab) : null, now: now() });
    const hex = hab ? themeOf(hab).accent : PALETTE.indigo.hex;
    sheet("", (box) => {
      box.innerHTML = `<header class="dt-sh"><span class="dt-gl">${glassSymbol(ICONS[key.startsWith("#") ? "link" : "people"], { size: 30, seed: key, colours: LGLASS.tags })}</span><b>${esc(key)}</b>${closeX}</header>
        <div class="dt-hub" style="--c:${hex}">
          <div class="dt-hubstat"><b>${h.touched}</b><span>${hab ? `${esc(hab.name)} days` : "days it came up"} in the last 12 weeks</span></div>
          <span class="dt-pstrip big dt-hubstrip" role="img" aria-label="${esc(`${h.touched} of the last 84 days`)}">${h.days.map((x) => `<i class="${x.on ? "on" : ""}${x.m && hab ? " m" : ""}" title="${x.d}"></i>`).join("")}</span>
          ${hab ? `<button type="button" class="dt-btn soft sm" data-refhab="${esc(hab.id)}" style="${tint(hab)}">${icon(hab.icon || "check")}See ${esc(hab.name)}'s year</button>` : ""}
          ${h.projects.length ? `<h4>Projects</h4><div class="dt-chips2">${h.projects.map((p) => `<button type="button" class="dt-chip2" data-refproj="${esc(p.id)}">${icon("forge")}${esc(p.name)}</button>`).join("")}</div>` : ""}
          ${h.tasks.length ? `<h4>Tasks</h4><ul class="dt-rnotes">${h.tasks.map((t) => `<li><small>${esc(longDate(t.day))}${t.done ? " · done" : ""}</small><span>${linkRefs(esc(t.text))}</span></li>`).join("")}</ul>` : ""}
          ${h.milestones.length ? `<h4>Milestones</h4><ul class="dt-rnotes">${h.milestones.map((m) => `<li><small>${esc(m.project)}${m.next ? " · next action" : m.done ? " · done" : ""}</small><span>${linkRefs(esc(m.text))}</span></li>`).join("")}</ul>` : ""}
          <h4>Notes and wins</h4>
          ${list.length ? `<ul class="dt-rnotes">${list.map((e) => `<li><button type="button" class="dt-link" data-refday="${e.day}">${esc(longDate(e.day))}</button><small>${esc(e.where)}</small><span>${linkRefs(esc(e.text))}</span></li>`).join("")}</ul>` : `<p class="dt-note">No notes mention it yet.</p>`}</div>`;
      box.addEventListener("click", (e) => {
        const d = e.target.closest("[data-refday]"); if (d) { box.querySelector("[data-close]")?.click(); openDay(d.dataset.refday); return; }
        const r = e.target.closest("[data-ref]"); if (r && r.dataset.ref !== key) { box.querySelector("[data-close]")?.click(); openRef(r.dataset.ref); return; }
        const pj = e.target.closest("[data-refproj]"); if (pj) { box.querySelector("[data-close]")?.click(); openProject(pj.dataset.refproj); return; }
        const hb = e.target.closest("[data-refhab]"); if (hb) { box.querySelector("[data-close]")?.click(); D.zoom = hb.dataset.refhab; D.tab = "story"; save(); paint(); }
      });
    }, { label: key });
  }
  // the 60-second start: pick a blueprint, untick what you don't want, land on Today with the first dot ready
  function openOnboard(id) {
    const bp = BLUEPRINTS.find((b) => b.id === id); if (!bp) return;
    const name = (h) => (typeof h === "string" ? TRACKERS[h]?.name : h.name), ic = (h) => (typeof h === "string" ? TRACKERS[h]?.icon : h.icon);
    let keep = new Set(bp.habits.map((_, i) => i));
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh"><span class="dt-gl">${glassSymbol(ICONS[bp.icon] || ICONS.sparkles, { size: 30, seed: bp.id, colours: bp.colours })}</span><b>${esc(bp.name)}</b>${closeX}</header>
          <p class="dt-onstep"><b>Step 2 of 2</b> Keep the habits you want. You can change any of it later.</p>
          <div class="dt-chips2">${bp.habits.map((h, i) => `<button type="button" class="dt-chip2" aria-pressed="${keep.has(i)}" data-onh="${i}">${icon(ic(h) || "check")}${esc(name(h) || "")}</button>`).join("")}</div>
          <p class="dt-plast">${icon("star")}<span><b>A 90-day goal</b>${esc(bp.goal.name)}</span></p><p class="dt-plast">${icon("flag")}<span><b>This week's quest</b>${esc(bp.quest)}</span></p>
          <button type="button" class="dt-btn" data-ongo ${keep.size ? "" : "disabled"}>Start with ${keep.size} habit${keep.size === 1 ? "" : "s"}</button>`;
        box.querySelectorAll("[data-onh]").forEach((b) => b.addEventListener("click", () => { const i = Number(b.dataset.onh); keep.has(i) ? keep.delete(i) : keep.add(i); draw(); box.querySelector(`[data-onh="${i}"]`)?.focus(); }));
        box.querySelector("[data-ongo]").addEventListener("click", () => {
          const hs = bp.habits.filter((_, i) => keep.has(i)), r = applyBlueprint(hasOwnData() ? D : { ...D, pinned: [] }, { ...bp, habits: hs, goal: { ...bp.goal, habits: bp.goal.habits.filter((h) => hs.includes(h)) } }, { now: now() });
          D = { ...r.D, tab: "today", onboarded: keyOf(now()) }; save(); close(); paint(); el.scrollIntoView({ block: "start" });
          toast(`You're set up. Tap your first dot.`, { key: "dt-bp" });
        });
      };
      draw();
    }, { label: `Set up ${bp.name}` });
  }
  function useBlueprint(id) {
    const bp = BLUEPRINTS.find((b) => b.id === id); if (!bp) return;
    if (D.sample) return sampleNotice();
    const r = applyBlueprint(D, bp, { now: now() });
    D = { ...r.D }; save(); paint();
    toast(`${bp.name} is set up${r.added.length ? `: ${r.added.join(", ")} added` : ""}, with a 90-day goal and this week's quest.`, { key: "dt-bp" });
  }
  // ---------- blueprints of your own: save, use, share as a link (no private trackers, nothing from your days) ----------
  function saveMyBlueprint() {
    if (D.sample) return sampleNotice();
    sheet("", (box, close) => {
      box.innerHTML = `<header class="dt-sh">${icon("layers")}<b>Save your setup</b>${closeX}</header>
        <label class="dt-field"><span>Name it</span><input name="n" maxlength="40" placeholder="e.g. Second-year chem term" autocomplete="off"></label>
        <p class="dt-note">Saves your public habits, your first goal and this week's quest. Private trackers, notes and days are never in a blueprint.</p>
        <button type="button" class="dt-btn" data-bpok>Save the blueprint</button>`;
      box.querySelector("[data-bpok]").addEventListener("click", () => {
        try { const bp = blueprintFrom(D, box.querySelector("[name=n]").value, { now: now() }); D.myBps = [...(D.myBps || []), bp].slice(-8); save(); close(); paint(); toast(`${bp.name}: saved. Share it from the Life tab.`, { key: "dt-bp" }); }
        catch (e) { toast(e.message, { key: "dt-bp" }); }
      });
    }, { label: "Save your setup" });
  }
  const bpLink = (bp) => `${location.origin}${location.pathname}#bp=${encodeBlueprint(bp)}`;
  async function shareBlueprint(id) {
    const bp = (D.myBps || []).find((b) => b.id === id); if (!bp) return;
    const url = bpLink(bp), text = `My Gradify blueprint: ${bp.name}`;
    try { if (navigator.share) { await navigator.share({ title: bp.name, text, url }); return; } } catch (e) { if (e?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); toast("Link copied. Anyone who opens it can set it up in a tap.", { key: "dt-bp" }); } catch { toast("Couldn't copy the link here.", { key: "dt-bp" }); }
  }
  function useAnyBlueprint(bp) {
    if (D.sample) return sampleNotice();
    const r = applyAnyBlueprint(D, bp, { now: now() }); D = { ...r.D }; save(); paint();
    toast(`${bp.name} is set up${r.added.length ? `: ${r.added.join(", ")} added` : ""}${r.goal ? `, aiming at ${r.goal.name}` : ""}.`, { key: "dt-bp" });
  }
  // a shared blueprint link: journey.html#bp=<code>. Shown first, applied only with a tap
  function openSharedBlueprint(bp) {
    sheet("", (box, close) => {
      box.innerHTML = `<header class="dt-sh"><span class="dt-gl">${glassSymbol(ICONS.layers, { size: 30, seed: "shared", colours: bp.colours })}</span><b>A shared blueprint</b>${closeX}</header>
        <h3 class="dt-bpname">${esc(bp.name)}</h3>${bp.blurb ? `<p class="dt-note">${esc(bp.blurb)}</p>` : ""}
        <div class="dt-chips2">${bp.habits.map((h) => `<span class="dt-chip2 ro">${icon(typeof h === "string" ? TRACKERS[h].icon : h.icon)}${esc(typeof h === "string" ? TRACKERS[h].name : h.name)}</span>`).join("")}</div>
        ${bp.goal ? `<p class="dt-note">${icon("star")}A 90-day goal: ${esc(bp.goal.name)}</p>` : ""}${bp.quest ? `<p class="dt-note">${icon("flag")}This week's quest: ${esc(bp.quest)}</p>` : ""}
        <button type="button" class="dt-btn" data-bpgo>Set it up</button><p class="dt-note">Adds habits beside yours. Nothing you've logged changes.</p>`;
      box.querySelector("[data-bpgo]").addEventListener("click", () => { close(); D.tab = "life"; useAnyBlueprint(bp); });
    }, { label: "A shared blueprint" });
  }
  function download(name, text, type) {
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([text], { type }));
    a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  function exportVault(kind) {
    if (D.sample) return sampleNotice();
    const stamp = keyOf(now());
    if (kind === "json") return download(`gradify-vault-${stamp}.json`, JSON.stringify({ app: "Gradify", exported: new Date().toISOString(), board: { ...D, sample: undefined } }, null, 2), "application/json");
    if (kind === "md") {
      const ts = trackers().filter((t) => t.kind !== "auto").map((t) => ({ name: t.name, sensitive: !!t.sensitive, values: values(t), label: t.options?.length > 1 ? (v) => valueLabel(t, v) : null }));
      return download(`gradify-vault-${year}.md`, vaultMarkdown({ trackers: ts, pages: D.pages || {}, notes: D.notes || {}, tasks: D.tasks || [], goals: goalsNow(), projects: (D.projects || []).filter((p) => !p.archived), reviews: D.reviews || [], ctx: D.ctx || {}, year, includePrivate: !!D.vaultPriv }), "text/markdown");
    }
    const blocks = (D.sessions || []).filter((s) => s.t > now() - 60 * DAY).map((s) => { const d = new Date(s.t), m = d.getHours() * 60 + d.getMinutes(); return { day: keyOf(s.t), start: m, end: Math.min(24 * 60 - 1, m + Math.max(5, s.m)), title: "Focus session (Gradify)" }; });
    download("gradify.ics", icsOf({ blocks, tasks: (D.tasks || []).filter((t) => t.day >= keyOf(now() - 7 * DAY)), deadline: D.deadline }), "text/calendar");
  }
  async function importIcs(file) {
    if (!file) return;
    if (file.size > 2e6) return toast("That calendar file is too big to read here.", { key: "dt-ics" });
    const ev = icsBlocks(await file.text(), { from: keyOf(now() - DAY), to: keyOf(now() + 30 * DAY) });
    D.cal = ev; save(); paint(); toast(ev.length ? `${ev.length} event${ev.length === 1 ? "" : "s"} from your calendar: today's show on Today.` : "No timed events in the next month in that file.", { key: "dt-ics" });
  }
  // ---------- Today: the top three tasks, the day's timeblocks and tomorrow's first step ----------
  let unfold = new Set();
  function tasksHtml() {
    if (D.sample || !hasOwnData()) return "";
    const day = checkDay || keyOf(now()), isToday = day === keyOf(now()), ts = tasksOn(D.tasks || [], day), cal = (D.cal || []).filter((e) => e.day === day);
    const goals = goalsNow(), fm = (id) => (D.sessions || []).filter((x) => x.k === id).reduce((a, x) => a + (x.m || 0), 0), undone = ts.filter((t) => !t.done).length;
    if (!ts.length && !cal.length && !isToday) return "";
    return `<article class="dt-card2 dt-tasks">${glassHead("tasks", "checklist", isToday ? "Top three today" : `Top three, ${longDate(day)}`, ts.length ? `${ts.filter((t) => t.done).length} of ${ts.length} done` : "One-off things, beside the habits")}
      ${cal.length ? `<ul class="dt-cal1">${cal.map((e) => `<li><b>${esc(clockOf(e.start))}</b><span>${esc(e.title)}</span><small>${esc(clockOf(e.end))}</small></li>`).join("")}</ul>` : ""}
      ${ts.length ? `<ul class="dt-tlist">${ts.map((t) => { const g = goals.find((x) => x.id === t.goal), p = (D.projects || []).find((x) => x.id === t.project);
        return `<li class="${t.done ? "done" : ""}"><button type="button" class="dt-tick ${t.done ? "on" : ""}" role="checkbox" aria-checked="${t.done}" data-task="${esc(t.id)}" aria-label="${esc(t.text)}"></button><span><span class="dt-tt">${linkRefs(esc(t.text))}</span>${g || p || fm(t.id) ? `<small>${g ? `${icon("star")}${esc(g.name)}` : ""}${p ? `${icon("forge")}${esc(p.name)}` : ""}${fm(t.id) ? `${icon("clock")}${fmtMins(fm(t.id))} focused` : ""}</small>` : ""}</span>${isToday && !t.done ? `<button type="button" class="dt-tfoc" data-tfocus="${esc(t.id)}" aria-label="${esc(`Focus on ${t.text}`)}" title="Focus on this">${icon("clock")}</button>` : ""}<button type="button" class="dt-x2" data-taskdel="${esc(t.id)}" aria-label="${esc(`Remove ${t.text}`)}">${icon("x")}</button></li>`; }).join("")}</ul>` : ""}
      ${isToday && undone && new Date(now()).getHours() >= 17 ? `<p class="dt-tmovel"><button type="button" class="dt-link sm" data-tmove>${icon("route")}Move ${undone === 1 ? "it" : `the ${undone} left`} to tomorrow</button></p>` : ""}
      ${isToday ? staleHtml(day) : ""}
      ${ts.length < MAX_TASKS ? `<form class="dt-inline" data-taskadd="${day}"><input name="t" maxlength="80" placeholder="${ts.length ? "Another one" : "Submit lab report, book dentist…"}" autocomplete="off" aria-label="A task for ${esc(longDate(day))}">
        ${goals.length || (D.projects || []).some((p) => !p.archived) ? `<select name="link" aria-label="Moves a goal or project"><option value="">No link</option>${goals.map((g) => `<option value="g:${esc(g.id)}">${esc(g.name)}</option>`).join("")}${(D.projects || []).filter((p) => !p.archived).map((p) => `<option value="p:${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select>` : ""}
        <button class="dt-btn sm">Add</button></form>` : ""}</article>`;
  }
  // unfinished tasks from earlier days: bring one over, and past three days a graceful off-ramp
  function staleHtml(day) {
    const st = staleTasks(D.tasks || [], day).slice(0, 3); if (!st.length) return "";
    const projs = (D.projects || []).filter((p) => !p.archived);
    return `<div class="dt-stale"><span class="dt-kick">Still open from earlier</span><ul>${st.map((t) => `<li><span><span class="dt-tt">${linkRefs(esc(t.text))}</span><small>${t.age >= 3 ? `${t.age} days waiting. Still the right thing?` : `From ${esc(longDate(t.day))}`}</small></span>
      ${smallFor === t.id ? `<form class="dt-inline" data-tsmallf="${esc(t.id)}"><input name="s" maxlength="80" placeholder="The first two minutes of it" autocomplete="off" aria-label="${esc(`A smaller first step for ${t.text}`)}"><button class="dt-btn sm">Bring it</button></form>`
        : projFor === t.id ? `<span class="dt-tacts">${projs.map((p) => `<button type="button" class="dt-chip2 sm" data-tprojto="${esc(t.id)}|${esc(p.id)}">${icon(p.icon || "forge")}${esc(p.name)}</button>`).join("")}<button type="button" class="dt-link sm" data-tcancel>Cancel</button></span>`
        : `<span class="dt-tacts">${t.age >= 3 ? `<button type="button" class="dt-link sm" data-tsmall="${esc(t.id)}">Smaller step</button>${projs.length ? `<button type="button" class="dt-link sm" data-tproj="${esc(t.id)}">To a project</button>` : ""}` : `<button type="button" class="dt-link sm" data-tbring="${esc(t.id)}">Do it today</button>`}<button type="button" class="dt-link sm" data-tdrop="${esc(t.id)}">Drop it</button></span>`}</li>`).join("")}</ul></div>`;
  }
  // a calm "heavy day" nudge: four hours or more of calendar beside five habits, and the gaps they still fit in
  function heavyHtml(cal) {
    if (!cal.length) return "";
    const hs = pinned().filter((t) => t.kind !== "auto"), l = dayLoad(cal, hs.length); if (!l.heavy) return "";
    // each habit still to do goes in one gap: the longest one in its part of the day, else the longest of all
    const day = checkDay || keyOf(now()), open = hs.filter((t) => !t.sensitive && t.id !== "sleep" && !((values(t).get(day) || 0) > 0));
    const pick = l.gaps.slice().sort((a, b) => (b.end - b.start) - (a.end - a.start)).slice(0, 3), fit = new Map(pick.map((g) => [g, []]));
    for (const t of open) { const bk = bucketOfId(t.id), g = pick.find((x) => x.bucket === bk) || pick[0]; if (g) fit.get(g).push(t); }
    const gaps = pick.sort((a, b) => a.start - b.start).map((g) => ({ ...g, fit: fit.get(g) }));
    return `<div class="dt-heavy">${icon("cloud")}<span><b>Heavy day: ${Math.floor(l.busy / 60)}h${l.busy % 60 ? ` ${l.busy % 60}m` : ""} booked</b><small>Floors count in full today. ${gaps.length ? "Where the habits still fit:" : "No long gaps: the floor versions are the plan."}</small>
      ${gaps.length ? `<ul>${gaps.map((g) => `<li><b>${esc(clockOf(g.start))}–${esc(clockOf(g.end))}</b>${g.fit.length ? g.fit.slice(0, 4).map((t) => `<i style="${tint(t)}">${icon(t.icon || "check")}${esc(t.name)}</i>`).join("") : "<em>a breather</em>"}</li>`).join("")}</ul>` : ""}</span></div>`;
  }
  // which part of the day each habit belongs to (set on its cue card); Today groups by it and folds finished parts
  const bucketOfId = (id) => D.buckets?.[id] || "";
  function bucketRows(items, row) {
    const day = checkDay || keyOf(now()), groups = bucketed(items.map((x) => ({ id: x.tracker.id, done: x.done, x })), bucketOfId), cur = bucketNow(now());
    return groups.map((g) => { const folded = g.folded && !unfold.has(`${day}|${g.k}`), n = g.rows.filter((r) => r.done).length;
      return `<li class="dt-bk${folded ? " folded" : ""}${g.k === cur && day === keyOf(now()) ? " now" : ""}"><button type="button" data-bk="${g.k}" aria-expanded="${!folded}">${icon(g.icon)}<b>${esc(g.name)}</b><small>${n === g.rows.length ? `${icon("check")}All done` : `${n} of ${g.rows.length}`}</small></button></li>${folded ? "" : g.rows.map((r) => row(r.x)).join("")}`; }).join("");
  }
  // ---------- cue cards: when, where and who each dot is a vote for ----------
  function cueCardHtml(t) {
    if (D.sample || t.sensitive || t.kind === "auto") return "";
    const c = D.cues?.[t.id], line = c ? cueLine(c, t.name) : "", n = full(t).stats.dots, b = BUCKETS.find(([k]) => k === bucketOfId(t.id));
    return `<article class="dt-card2 dt-cue">${glassHead("page", "bulb", "Cue card", line ? "" : "Make it obvious: a cue, a place, an identity")}
      ${line || c?.identity || c?.fallback ? `${line ? `<p class="dt-cueline">${esc(line)}</p>` : ""}${c?.fallback ? `<p class="dt-skip">${icon("shield")}<span>${esc(skipLine(c))}</span></p>` : ""}${c?.identity ? `<p class="dt-vote">${icon("check")}<span>${esc(voteLine(c, n))}</span></p>` : ""}${b ? `<p class="dt-note">${icon(b[2])}${esc(b[1])} on Today</p>` : ""}` : `<p class="dt-note">"After my morning coffee, I will ${esc(t.name.toLowerCase())} in the armchair." Every dot is a vote for who you're becoming.</p>`}
      <button type="button" class="dt-btn soft sm" data-cue="${esc(t.id)}">${icon("pencil")}${line || c?.identity ? "Edit the cue" : "Write the cue"}</button></article>`;
  }
  function openCue(id) {
    const t = byId(id); if (!t) return;
    let c = { ...cleanCue(D.cues?.[id]) }, bk = bucketOfId(id);
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh">${icon(t.icon || "check")}<b>${esc(t.name)}: the cue</b>${closeX}</header>
          <label class="dt-field"><span>After…</span><input name="after" maxlength="50" value="${esc(c.after)}" placeholder="my morning coffee" autocomplete="off"></label>
          <p class="dt-note">I will ${esc(t.name.toLowerCase())}</p>
          <label class="dt-field"><span>In… <small>optional</small></span><input name="where" maxlength="40" value="${esc(c.where)}" placeholder="the armchair" autocomplete="off"></label>
          <label class="dt-field"><span>If I'm tempted to skip, I'll… <small>optional, decided now</small></span><input name="fallback" maxlength="80" value="${esc(c.fallback)}" placeholder="just open the book for two minutes" autocomplete="off"></label>
          <label class="dt-field"><span>Every dot is a vote for becoming… <small>optional</small></span><input name="identity" maxlength="50" value="${esc(c.identity)}" placeholder="a disciplined builder" autocomplete="off" list="dt-ids"><datalist id="dt-ids">${IDENTITY_IDEAS.map((x) => `<option value="${esc(x)}">`).join("")}</datalist></label>
          <div class="dt-field"><span>Part of the day on Today</span><div class="dt-seg sm" role="radiogroup" aria-label="Part of the day">${[["", "Any"], ...BUCKETS.slice(0, 3).map(([k, l]) => [k, l])].map(([k, l]) => `<button type="button" role="radio" aria-checked="${bk === k}" data-cbk="${k}">${l}</button>`).join("")}</div></div>
          <button type="button" class="dt-btn" data-cuesave>Save the cue</button>`;
        const keep = () => { for (const k of ["after", "where", "identity", "fallback"]) c[k] = box.querySelector(`[name=${k}]`).value; };
        box.querySelectorAll("[data-cbk]").forEach((b) => b.addEventListener("click", () => { keep(); bk = b.dataset.cbk; draw(); }));
        box.querySelector("[data-cuesave]").addEventListener("click", () => {
          keep(); const cc = cleanCue(c); D.cues = { ...(D.cues || {}) }; if (cc.after || cc.where || cc.identity || cc.fallback) D.cues[id] = cc; else delete D.cues[id];
          D.buckets = { ...(D.buckets || {}) }; if (bk) D.buckets[id] = bk; else delete D.buckets[id];
          save(); close(); paint(); toast(cc.identity ? `Every ${t.name.toLowerCase()} dot is a vote for becoming ${cc.identity}.` : "Cue saved.", { key: "dt-cue" });
        });
      };
      draw();
    }, { label: "Cue card" });
  }
  // ---------- the day page: bullets, the win, tomorrow's first step, what you studied, private context ----------
  function pageHtml(d) {
    if (D.sample) return "";
    const p = D.pages?.[d] || {}, ctx = new Set(D.ctx?.[d] || []), touched = [...new Set(realEvs.filter((e) => e.course && keyOf(e.t) === d).map((e) => e.course))].map((c) => names()[c] || c).slice(0, 6);
    return `<section class="dt-page" aria-label="The day's page">
      <label class="dt-field"><span>${icon("trophy")}Win of the day</span><span class="dt-microw"><input data-pwin maxlength="100" value="${esc(p.win || "")}" placeholder="The one thing that went right" autocomplete="off">${micBtn("win")}</span></label>
      <div class="dt-field"><span>${icon("pencil")}Brain dump <small>#tags and @habits link up</small></span>
        <ul class="dt-bul">${(p.bullets || []).map((b, i) => `<li><span>${linkRefs(esc(b))}</span><button type="button" class="dt-x2" data-pbdel="${i}" aria-label="Remove">${icon("x")}</button></li>`).join("")}</ul>
        ${(p.bullets || []).length < PAGE_LIMITS.bullets ? `<form class="dt-inline" data-pbadd><input name="b" maxlength="140" placeholder="A thought, a #project, an @habit" autocomplete="off" aria-label="Add a note">${micBtn("dump")}<button class="dt-btn sm">Add</button></form>` : ""}</div>
      <label class="dt-field"><span>${icon("route")}Tomorrow's first step</span><input data-pfirst maxlength="100" value="${esc(p.first || "")}" placeholder="Open the lab report and write the method" autocomplete="off"></label>
      ${touched.length ? `<div class="dt-field"><span>${icon("book")}Studied in Gradify</span><div class="dt-chips2">${touched.map((n) => `<span class="dt-chip2 ro">${esc(n)}</span>`).join("")}</div></div>` : ""}
      <div class="dt-field"><span>${icon("lock")}Context <small>private, never shared or posted</small></span><div class="dt-chips2">${CONTEXT_TAGS.map(([k, l, ic]) => `<button type="button" class="dt-chip2" aria-pressed="${ctx.has(k)}" data-ctx="${k}">${icon(ic)}${esc(l)}</button>`).join("")}</div></div></section>`;
  }
  function wirePage(box, d, redraw) {
    const setP = (fn) => { const cur = D.pages?.[d] || {}, nx = cleanPage(fn(cur)); D.pages = { ...(D.pages || {}) }; if (pageEmpty(nx)) delete D.pages[d]; else D.pages[d] = nx; save(); };
    let tm = 0; const later = (fn) => { clearTimeout(tm); tm = setTimeout(fn, 350); };
    box.querySelector("[data-pwin]")?.addEventListener("input", (e) => later(() => { setP((p) => ({ ...p, win: e.target.value })); paint(); }));
    wireMic(box, "win", (t) => { const i = box.querySelector("[data-pwin]"); i.value = t.slice(0, 100); i.dispatchEvent(new Event("input")); });
    wireMic(box, "dump", (t) => { const f = box.querySelector("[data-pbadd]"); f.b.value = t.slice(0, 140); f.requestSubmit(); });
    box.querySelector("[data-pfirst]")?.addEventListener("input", (e) => later(() => { setP((p) => ({ ...p, first: e.target.value })); paint(); }));
    box.querySelector("[data-pbadd]")?.addEventListener("submit", (e) => { e.preventDefault(); const v = e.target.b.value.trim(); if (!v) return; setP((p) => ({ ...p, bullets: [...(p.bullets || []), v] })); paint(); redraw(); box.querySelector("[data-pbadd] input")?.focus(); });
    box.querySelectorAll("[data-pbdel]").forEach((b) => b.addEventListener("click", () => { const i = Number(b.dataset.pbdel); setP((p) => ({ ...p, bullets: (p.bullets || []).filter((_, j) => j !== i) })); paint(); redraw(); }));
    box.querySelectorAll("[data-ctx]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.ctx, cur = new Set(D.ctx?.[d] || []); cur.has(k) ? cur.delete(k) : cur.add(k);
      D.ctx = { ...(D.ctx || {}) }; if (cur.size) D.ctx[d] = [...cur]; else delete D.ctx[d];
      const cut = keyOf(now() - 400 * DAY); for (const x of Object.keys(D.ctx)) if (x < cut) delete D.ctx[x];
      save(); b.setAttribute("aria-pressed", String(!cur.has(k) === false));
    }));
    box.addEventListener("click", (e) => { const r = e.target.closest("[data-ref]"); if (r) { box.querySelector("[data-close]")?.click(); openRef(r.dataset.ref); } });
  }
  // ---------- ⌘K / Ctrl+K: log, jump, jot, start ----------
  function commands(q) {
    const out = [], day = keyOf(now()), add = (label, ic, run, hint = "", boost = 0) => { const s0 = fuzzy(q, label); out.push({ label, ic, run, hint, s: s0 ? s0 + boost : 0 }); };
    for (const t of pinned().filter((x) => x.kind === "logged")) { const on = (values(t).get(day) || 0) > 0; add(`${t.options.length === 1 && on ? "Undo" : "Log"} ${t.name}`, t.icon || "check", () => (t.options.length === 1 ? logDay(t, day, on ? 0 : 1) : openLog(t.id)), t.options.length === 1 ? "today" : "pick a value", 10); }
    add("Go to Today", "check", () => { D.tab = "today"; save(); paint(); }); add("Go to Story", "sparkles", () => { D.tab = "story"; D.zoom = null; save(); paint(); }); add("Go to Life", "star", () => { D.tab = "life"; save(); paint(); });
    add("Start a focus timer", "clock", () => openFocus()); add("New goal", "star", () => openGoal()); add("New project", "forge", () => openProject());
    add("Open today's page", "pencil", () => openDay(day)); add("Open the Library", "layers", () => openLibrary()); for (const [k, l] of [["compact", "Compact"], ["balanced", "Balanced"], ["spacious", "Spacious"]]) add(`Density: ${l}`, "grid", () => { D.density = k; save(); paint(); }); add(D.zen ? "Leave focus mode" : "Focus mode: just today's habits", "moon", () => { D.zen = !D.zen; D.tab = "today"; save(); paint(); }); add("Export the vault (Markdown)", "upload", () => exportVault("md"));
    for (const p of (D.projects || []).filter((x) => !x.archived)) add(`Project: ${p.name}`, "forge", () => openProject(p.id));
    for (const g of goalsNow()) add(`Goal: ${g.name}`, "star", () => openGoal(g.id));
    for (const e of D.eras || []) add(`Chapter: ${e.name}`, "layers", () => openEra(e.id));
    for (const [d, m] of Object.entries(D.marks || {})) add(`Bookmark: ${m.label} (${longDate(d)})`, "flag", () => openDay(d));
    for (const t of pinned().filter((x) => x.kind !== "auto")) add(`${t.name} settings`, "pencil", () => openSettings(t.id), "reminder, icon, floor");
    add("Manage habits and settings", "grid", () => openManage()); add("Pause days", "moon", () => openPause()); add("Exam countdown", "flag", () => openDeadline()); add("Skill check-in", "sparkles", () => openSkills()); add("Run my stack", "route", () => openStack());
    add("Week in review", "calendar", () => { reviewForce = true; D.tab = "today"; save(); paint(); el.querySelector(".dt-wrev")?.scrollIntoView({ block: "nearest" }); }); add("Export vault: Markdown", "upload", () => exportVault("md")); add("Export vault: JSON backup", "upload", () => exportVault("json")); add("Export to calendar (.ics)", "calendar", () => exportVault("ics"));
    for (const t of pinned()) add(`See ${t.name}'s year`, t.icon || "check", () => { D.zoom = t.id; D.tab = "story"; save(); paint(); });
    for (const k of refIndex({ pages: D.pages || {}, notes: D.notes || {}, pins: D.pins || {} }).keys()) add(`Open ${k}`, k.startsWith("#") ? "link" : "people", () => openRef(k));
    const qa = quickParse(q, { habits: pinned().filter((x) => x.kind === "logged") });
    if (qa.length && !(qa.length === 1 && ["task", "note"].includes(qa[0].kind))) {
      const say = qa.map((a) => (a.kind === "log" ? `${a.name}${a.amount !== 1 || byId(a.id)?.options.length > 1 ? ` +${fmtAmt(a, byId(a.id))}` : ""}` : a.kind === "ctx" ? a.label : a.kind === "win" ? `Win: ${a.text}` : a.kind === "first" ? `Tomorrow: ${a.text}` : a.kind === "task" ? `Task: ${a.text}` : `Note: ${a.text}`)).join(" · ");
      out.push({ label: say, ic: "sparkles", hint: "all at once", s: 1000, run: () => runQuick(qa, day) });
    }
    const jd = parseDay(q, now()); if (jd && jd <= day) out.push({ label: `Jump to ${longDate(jd)}`, ic: "calendar", run: () => openDay(jd), s: 999 });
    const text = q.replace(/^(note|task|todo)\s*:?\s*/i, "").trim();
    if (/^(task|todo)\b/i.test(q) && text) out.push({ label: `Add task: ${text}`, ic: "checklist", s: 998, run: () => { if (!canAddTask(D.tasks || [], day)) return toast("Three tasks today already. Finish one first.", { key: "dt-task" }); D.tasks = pruneTasks([...(D.tasks || []), newTask(text, day)], now()); save(); paint(); toast("Added to today's top three.", { key: "dt-task" }); } });
    else if (q.trim().length > 2) out.push({ label: `Jot on today's page: ${text || q.trim()}`, ic: "pencil", s: /^note\b/i.test(q) ? 998 : 0.5, run: () => { const p = D.pages?.[day] || {}; D.pages = { ...(D.pages || {}), [day]: cleanPage({ ...p, bullets: [...(p.bullets || []), text || q.trim()] }) }; save(); paint(); toast("Jotted on today's page.", { key: "dt-jot" }); } });
    return out.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 8);
  }
  const fmtAmt = (a, t) => (t?.unit === "hour" ? (a.amount < 1 ? `${Math.round(a.amount * 60)}m` : `${fmt(a.amount)}h`) : fmt(a.amount));
  // quick syntax: "+2h study; win: finished draft; ctx: poor sleep; first: open the report" logs it all in one go
  function runQuick(qa, day) {
    const done = [];
    for (const a of qa) {
      if (a.kind === "log") {
        const t = byId(a.id); if (!t) continue;
        const cur = values(t).get(day) || 0, v = t.options.length === 1 ? 1 : snapValue(t.options, cur + a.amount);
        logDay(t, day, v, { quiet: true }); done.push(t.name);
      } else if (a.kind === "ctx") {
        const cur = new Set(D.ctx?.[day] || []); cur.add(a.tag); D.ctx = { ...(D.ctx || {}), [day]: [...cur] }; done.push(a.label);
      } else if (a.kind === "task") {
        if (canAddTask(D.tasks || [], day)) { D.tasks = pruneTasks([...(D.tasks || []), newTask(a.text, day)], now()); done.push("a task"); }
      } else {
        const p = D.pages?.[day] || {}, nx = a.kind === "win" ? { ...p, win: a.text } : a.kind === "first" ? { ...p, first: a.text } : { ...p, bullets: [...(p.bullets || []), a.text] };
        D.pages = { ...(D.pages || {}), [day]: cleanPage(nx) }; done.push(a.kind === "win" ? "the win" : a.kind === "first" ? "tomorrow's first step" : "a note");
      }
    }
    save(); paint(); toast(done.length ? `Logged ${done.join(", ")}.` : "Nothing to log there.", { key: "dt-quick" });
  }
  let palOpen = false;
  function openPalette() {
    if (palOpen || D.sample) return; palOpen = true;
    sheet("", (box, close) => {
      let q = "", sel = 0, list = commands("");
      box.innerHTML = `<div class="dt-pal"><label class="dt-palin">${icon("search")}<input type="text" placeholder="Log a habit, jump to a date, “task: …”, “note: …”" aria-label="Command" autocomplete="off" spellcheck="false"><kbd>esc</kbd></label><ul role="listbox" aria-label="Commands"></ul><p class="dt-note">↑↓ to choose, ↵ to run. Try “+2h study; win: finished draft; ctx: poor sleep”, “3 dec”, or “task: book dentist”.</p></div>`;
      const inp = box.querySelector("input"), ul = box.querySelector("ul");
      const draw = () => { ul.innerHTML = list.map((c, i) => `<li role="option" aria-selected="${i === sel}" data-ci="${i}">${icon(c.ic)}<span>${esc(c.label)}</span>${c.hint ? `<small>${esc(c.hint)}</small>` : ""}</li>`).join("") || `<li class="none">Nothing matches. Press ↵ to jot it on today's page.</li>`; };
      const run = (i) => { const c = list[i]; if (!c) return; close(); setTimeout(() => c.run(), 0); };
      inp.addEventListener("input", () => { q = inp.value; sel = 0; list = commands(q); draw(); });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(list.length - 1, sel + 1); draw(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
        else if (e.key === "Enter") { e.preventDefault(); run(sel); }
      });
      ul.addEventListener("click", (e) => { const li = e.target.closest("[data-ci]"); if (li) run(Number(li.dataset.ci)); });
      draw(); setTimeout(() => inp.focus(), 0);
      const done = new MutationObserver(() => { if (!box.isConnected) { palOpen = false; done.disconnect(); } }); done.observe(document.body, { childList: true });
    }, { label: "Command bar", cls: "dt-palsheet" });
  }
  document.addEventListener("keydown", (e) => {
    if (!el.isConnected || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k" || e.altKey || e.shiftKey) return;
    e.preventDefault(); openPalette();
  });
  // keyboard flow on Today: 1–9 tick the habits in order, F starts focus on the next one left, N opens today's page
  document.addEventListener("keydown", (e) => {
    if (!el.isConnected || D.sample || D.tab !== "today" || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const tg = e.target; if (tg?.closest?.("input, textarea, select, [contenteditable], .dt-sheet") || document.querySelector(".dt-sheetbg")) return;
    const k = e.key.toLowerCase();
    if (/^[1-9]$/.test(k)) {
      const row = el.querySelectorAll(".dt-checks > li[data-trow]")[Number(k) - 1]; if (!row) return;
      const b = row.querySelector("[data-toggle], [data-pick], .dt-half:not(.on)"); if (!b) return;
      e.preventDefault(); const id = row.dataset.trow; b.click(); el.querySelector(`[data-trow="${CSS.escape(id)}"] :is([data-toggle], [data-pick])`)?.focus({ preventScroll: true });
    } else if (k === "f") {
      const day = keyOf(now()), next = pinned().find((t) => t.kind === "logged" && !t.sensitive && !((values(t).get(day) || 0) > 0));
      e.preventDefault(); if (next) { D.fhabit = next.id; save(); } openFocus();
    } else if (k === "n") { e.preventDefault(); openDay(keyOf(now())); }
  });

  // ---------- Week, Topics, Grade ----------
  const receipt = () => weekReceipt(evsNow(), logsNow(), { now: now(), weekOffset: D.week || 0, courseNames: names() });
  // the week against the one before: a week still going against the same days last week; nothing to say if the
  // week before was empty
  const comparison = () => {
    const p = weekPair(evsNow(), logsNow(), { now: now(), weekOffset: D.week || 0, courseNames: names() }), had = Object.values(p.prev.n).some((v) => v > 0);
    return had ? { rows: compareWeeks(p.cur, p.prev).slice(0, 4), sofar: p.sofar } : null;
  };
  // the month in review: the one just finished in the first week of a month, else this one so far
  const review = () => { const m = reviewMonth(now()); return { ...monthReview(trackers().filter((t) => t.kind !== "habit").map((t) => ({ tracker: t, values: values(t) })), evsNow(), { ...m, now: now(), names: names() }), done: m.done, key: m.key }; };
  function weekHtml() {
    const r = receipt(), f = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    return `<div class="dt-bar"><div class="dt-seg sm" role="radiogroup" aria-label="Week"><button type="button" role="radio" aria-checked="${!D.week}" data-week="0">This week</button><button type="button" role="radio" aria-checked="${D.week === -1}" data-week="-1">Last week</button></div></div>
      <article class="dt-receipt" aria-label="Lock-in receipt"><h3>GRADIFY</h3><p class="dt-rsub">LOCK-IN RECEIPT</p><p class="dt-rsub">${f(r.start).toUpperCase()} – ${f(r.end - 1).toUpperCase()}</p><hr>
        <dl>${r.lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><hr>
        ${r.top || r.bestDay ? `<dl>${r.top ? `<div><dt>Top subject</dt><dd>${esc(r.top)}</dd></div>` : ""}${r.bestDay ? `<div><dt>Best day</dt><dd>${longDate(r.bestDay.d).split(" ")[0]} · ${r.bestDay.xp} XP</dd></div>` : ""}</dl><hr>` : ""}
        ${(() => { const c = comparison(); return c?.rows.length ? `<p class="dt-rsub dt-vs">${c.sofar ? "VS THIS POINT LAST WEEK" : "VS THE WEEK BEFORE"}</p><dl>${c.rows.map((x) => `<div><dt>${esc(x.label)}</dt><dd class="${x.delta > 0 ? "up" : ""}">${esc(x.text)}</dd></div>`).join("")}</dl><hr>` : ""; })()}
        <p class="dt-total"><span>TOTAL</span><span>${r.xp} XP</span></p>
        <p class="dt-rsub">${r.days >= 5 ? "*** LOCKED IN ***" : r.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *"}</p></article>`;
  }
  const mastery = () => D.sample ? courseMastery(sample().courses, sample().events, { now: now() }) : courseMastery(courses, realEvs, { now: now() });
  const ring = (pct, hex, size = 132) => { const r = 54, c = 2 * Math.PI * r;
    return `<svg class="dt-ring" viewBox="0 0 132 132" width="${size}" height="${size}" aria-hidden="true"><circle cx="66" cy="66" r="${r}" /><circle cx="66" cy="66" r="${r}" style="stroke:${hex}" stroke-dasharray="${(c * pct).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 66 66)" /></svg>`; };
  function topicsHtml() {
    const list = mastery();
    if (!list.length) return `<article class="dt-card2 dt-empty">${icon("book")}<p>Start a course and each unit shows up here as a bar, filling in as you finish lessons.</p><a class="dt-btn soft" href="/explore.html">Explore courses</a></article>`;
    course = Math.min(course, list.length - 1); const c = list[course];
    const hexOf = (i) => themeFor(pageSurface(), ROW_HUES[i % ROW_HUES.length]).accent;
    const units = c.units.map((u, i) => ({ ...u, i })), going = units.filter((u) => u.done || u.started), later = units.filter((u) => !u.done && !u.started);
    const stats = [["Lessons", c.done, ""], ...(c.run ? [["Run", c.run, c.run === 1 ? "day" : "days"]] : []), ...(c.xp ? [["XP", fmt(c.xp), ""]] : [])];
    const bar = (u) => `<li style="--c:${hexOf(u.i)}"><span>${esc(u.title || "Lessons")}</span><em>${u.done}/${u.total}</em>
        <div class="dt-pbar" role="img" aria-label="${esc(`${u.title}: ${u.done} of ${u.total} done${u.started ? `, ${u.started} started` : ""}`)}"><i style="width:${(u.pct * 100).toFixed(1)}%"></i><i class="s" style="width:${((u.started / u.total) * 100).toFixed(1)}%"></i></div></li>`;
    const kind = c.slug === "all" ? "subject" : "topic";
    return `${list.length > 1 ? `<div class="dt-chips dt-subjects" role="radiogroup" aria-label="Subject">${list.map((x, i) => `<button type="button" role="radio" aria-checked="${i === course}" data-course="${i}">${esc(x.slug === "all" ? "All" : x.name)}</button>`).join("")}</div>` : ""}
      <div class="dt-stack2"><article class="dt-card2 dt-mastery">
        <div class="dt-ringbox">${ring(c.pct, themeFor(pageSurface(), "indigo").accent)}<b>${Math.round(c.pct * 100)}<i>%</i></b></div>
        <div class="dt-mtext"><h3>${esc(c.name)}</h3><p>${c.done} of ${c.total} lessons done${c.started ? `, ${c.started} started` : ""}</p>
          <dl class="dt-stats n${stats.length}">${stats.map(([k, v, u]) => `<div><dt>${k}</dt><dd>${v}${u ? `<i>${u}</i>` : ""}</dd></div>`).join("")}</dl></div></article>
      <article class="dt-card2 dt-bars"><h3>${going.length ? `In progress · ${going.length} ${kind}${going.length === 1 ? "" : "s"}` : `${c.slug === "all" ? "Subjects" : "Topics"}`}</h3>
        ${going.length ? `<ul>${going.map(bar).join("")}</ul>` : `<p class="dt-note">Finish a lesson and its ${kind} shows up here first.</p>`}
        ${later.length ? `<details class="dt-later"><summary>${later.length} ${kind}${later.length === 1 ? "" : "s"} not started</summary><ul>${later.map(bar).join("")}</ul></details>` : ""}</article></div>`;
  }
  function needHtml() {
    const G = D.grade, r = gradeNeeded(G);
    return !r ? `<p class="dt-note">Fill in the three numbers (0–100).</p>` : r.already ? `<small>You've already got it</small><b>0%</b><p>on the final still finishes on ${esc(G.target)}%.</p>` : r.possible ? `<small>You need</small><b>${fmt(r.needed)}%</b><p>on the final to finish on ${esc(G.target)}%.</p>` : `<small>Out of reach this time</small><b>${fmt(r.best)}%</b><p>is the most you can finish on. Worth checking the resit rules.</p>`;
  }
  function gradeHtml() {
    const G = D.grade, row = (name, label, unit, attrs) => `<label><span>${label}</span><span class="dt-in"><input name="${name}" type="number" ${attrs} value="${esc(G[name])}" inputmode="decimal"><em>${unit}</em></span></label>`;
    return `<div class="dt-stack2"><article class="dt-card2 dt-hero dt-need" aria-live="polite">${needHtml()}</article>
      <form class="dt-card2 dt-grade" data-grade-form>
        <label><span>Subject</span><span class="dt-in"><input name="subject" maxlength="40" value="${esc(G.subject || "")}" placeholder="Optional"></span></label>
        ${row("current", "Your mark so far", "%", 'min="0" max="100" step="0.1"')}${row("weight", "The final is worth", "%", 'min="1" max="100" step="1"')}${row("target", "You want to finish on", "%", 'min="0" max="100" step="0.1"')}</form></div>`;
  }

  function paint() {
    memo = {};
    if (D.autoLog && !D.sample) autoLogFinds();
    const th = themeFor(pageSurface(), "indigo"), zt = D.zoom && byId(D.zoom);
    if (D.zoom && !zt) D.zoom = null;
    el.style.cssText = `--dt-bg:${th.bg};--dt-card:${th.card};--dt-ink:${th.ink};--dt-mute:${th.mute};--dt-line:${th.line};--dt-track:${th.track};--dt-accent:${th.accent};--dt-accent2:${th.ramp[1]}`;
    el.dataset.dark = th.dark ? "1" : ""; el.dataset.surface = pageSurface(); el.classList.toggle("dt-zenon", !!D.zen && D.tab === "today" && !D.sample); el.dataset.density = ["compact", "spacious"].includes(D.density) ? D.density : "balanced"; el.classList.toggle("dt-cleangrid", !!D.cleanGrid && !D.sample);
    const view = { today: todayTabHtml, story: () => (zt ? trackerHtml(zt) : storyHtml()), life: lifeHtml, week: weekHtml, topics: topicsHtml, grade: gradeHtml }[D.tab]();
    el.innerHTML = `<header class="dt-top"><div><span class="dt-kick">Your year</span><h2>${year} in Gradify</h2></div>
        <span class="dt-topb"><button type="button" class="dt-btn soft dt-kbtn" data-palette aria-label="Command bar" title="Log, jump or jot (${/Mac|iPhone|iPad/.test(navigator.platform || "") ? "⌘" : "Ctrl "}K)">${icon("search")}<kbd>${/Mac|iPhone|iPad/.test(navigator.platform || "") ? "⌘" : "Ctrl "}K</kbd></button><button type="button" class="dt-btn soft dt-kbtn" data-library aria-label="Library" title="Library: tags, write-ups, blueprints and your vault">${icon("layers")}</button><button type="button" class="dt-btn" data-share>${icon("share")}Share</button></span></header>${playerHtml()}
      <div class="dt-seg" role="tablist" aria-label="Views">${TABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === D.tab}" data-tab="${k}">${l}</button>`).join("")}</div>
      ${D.sample ? `<div class="dt-sample" role="status"><span><b>Sample year</b>Made-up numbers to show what a year looks like. Nothing here is yours or saved.</span><button type="button" class="dt-btn soft" data-sample="off">Clear sample</button></div>` : ""}
      <div class="dt-view" role="tabpanel">${view}</div>`;
    paintDock();
  }

  // ---------- logging, with Undo ----------
  // Every quick log is saved at once and offered back with Undo (the shared notice, and ⌘Z / Ctrl+Z while it shows).
  // Undo puts that one day back as it was, and only if it hasn't been changed again since.
  const dayWord = (d) => (d === keyOf(now()) ? "today" : d === keyOf(now() - DAY) ? "yesterday" : longDate(d));
  // while the sample year is on, nothing is logged: the learner is offered their own year instead
  function sampleNotice() {
    toast("This is a sample year, so nothing is logged. Clear it to start your own.", { key: "dt-sample", action: { label: "Clear sample", run: () => setSample(false) } });
  }
  function setSample(on) {
    D.sample = on; save(); paint();
    if (!on) toast("Sample year cleared. This is yours now.", { key: "dt-sample", undo: () => { D.sample = true; save(); paint(); } });
  }
  // each dot rings a note of the pentatonic scale, climbing while you log in one sitting (Sounds in Trackers turns it off)
  let chimeRun = 0, chimeAt = 0;
  function logDay(t, day, v, { floor = false, quiet = false } = {}) {
    if (D.sample) return sampleNotice();
    // a floor day is flagged so its dot draws small; any other log of that day takes the flag away
    { const k = `${t.id}|${day}`, f = { ...(D.floorDays || {}) }; if (floor && v > 0) f[k] = 1; else delete f[k]; D.floorDays = f; }
    const before = D.logs[t.id]?.[day], list = () => pinned().map((x) => ({ tracker: x, values: values(x) }));
    const rest0 = day === keyOf(now()) ? restOf(t) : { gap: 0 };
    const lv0 = levelOf2(t)?.level || 0, perfect0 = checkIn(list(), day).perfect, xp0 = xpNow(), back0 = backNow().has(day);
    D.logs = setLog(D.logs, t.id, day, v); save(); paint();
    const after = D.logs[t.id]?.[day];
    if (after === before) return;
    // when in the day things get done (the rhythm finder): the moment a habit is first ticked today
    if (after > 0 && !(before > 0) && day === keyOf(now())) { const cut = keyOf(now() - 120 * DAY); D.times = Object.fromEntries(Object.entries({ ...(D.times || {}), [`${t.id}|${day}`]: now() }).filter(([k]) => k.slice(-10) >= cut)); save(); }
    if (after > 0 && !(before > 0) && !t.sensitive) {
      // a duel point (today or yesterday) and an open-session stamp (logged inside the club's weekend window)
      if (soc.state === "ready" && shareable(t) && (day === keyOf(now()) || day === keyOf(now() - DAY))) soc.db.rpc("dot_duel_mark", { p_tracker: t.id, p_day: day }).then(({ data }) => { if (data > 0) toast(`A point in your ${t.name} duel`, { key: "dt-duel" }); }).catch(() => {});
      const ses = day === keyOf(now()) && clubFor(t) ? sessionAt([clubFor(t)], Date.now()) : null;
      if (ses && !D.stamps?.[day]) { D.stamps = { ...(D.stamps || {}), [day]: ses.name }; save(); toast(`${ses.name} stamp: you checked in during the open session. Post it to count for the club.`, { key: "dt-evt" }); }
      briefSoon();
    }
    if (after > 0 && !(before > 0) && D.sound !== false && !quiet) { const n = Date.now() - chimeAt < 90000 ? chimeRun + 1 : 0; chimeRun = n; chimeAt = Date.now(); chime(n); }
    const what = after == null ? `${t.name} cleared` : after === NOT_DONE ? `${t.name}: not done` : t.options.length === 1 ? `${t.name}: done` : `${t.name}: ${valueLabel(t, after)}`;
    // the wins: a level reached, the last thing of the day ticked off, a quest, a trophy
    const lv1 = levelOf2(t)?.level || 0, perfect1 = checkIn(list(), day).perfect, wins = [], at = [];
    if (lv1 > lv0 && lv0) { wins.push(`${t.name} reached Level ${lv1}!`); at.push(() => el.querySelector(`.dt-w [data-zoom="${CSS.escape(t.id)}"]`)?.parentElement || el.querySelector(".dt-level")); }
    if (rest0.gap >= 2 && after > 0) {
      const n = comebacksOf(values(t), { now: now() }).length;
      wins.push(`${t.name} restored · comeback ${n}`);
      at.push(() => { const w = el.querySelector(`.dt-w [data-zoom="${CSS.escape(t.id)}"]`)?.parentElement; if (w && !reduced()) { w.classList.remove("restored"); void w.offsetWidth; w.classList.add("restored"); } return w || el.querySelector(".dt-summary"); });
    }
    // anchor chains: finishing the pair is a combo; finishing the anchor puts the next one in front of you
    const ch = anchors(), dayOn = (id) => (values(byId(id) || { id }).get?.(day) || 0) > 0;
    if (after > 0 && !(before > 0) && ch[t.id] && byId(ch[t.id]) && dayOn(ch[t.id])) { wins.push(`Combo! ${byId(ch[t.id]).name} → ${t.name} +${COMBO_XP} XP`); at.push(() => el.querySelector(`[data-trow="${CSS.escape(t.id)}"]`)); }
    const nextUp = after > 0 && !(before > 0) ? Object.keys(ch).filter((y) => ch[y] === t.id && byId(y) && D.pinned.includes(y) && !dayOn(y)).map(byId)[0] : null;
    if (nextUp) wins.push(`Next in your chain: ${nextUp.name}`);
    if (perfect1 && !perfect0) { wins.push("Perfect day!"); at.push(() => el.querySelector(".dt-today")); }
    if (backNow().has(day) && !back0) { wins.push("Welcome back! +25 XP"); at.push(() => el.querySelector(".dt-today")); }
    const xp1 = xpNow();
    if (xp1.level > xp0.level) { wins.push(`You reached Level ${xp1.level}!`); at.push(() => el.querySelector(".dt-player")); }
    const more = newWins();
    if (more.length) { wins.push(...more); paint(); at.push(() => el.querySelector(more.some((m) => m.startsWith("Trophy")) ? ".dt-trophies" : ".dt-quests")); }
    at.forEach((f) => celebrate(f()));
    // the keystone: a faint ripple runs out into tomorrow's dot on every card
    if (t.id === D.keystone && after > 0 && !(before > 0) && day === keyOf(now()) && !reduced()) el.querySelectorAll(".dt-mx i.echo").forEach((x, i) => { x.style.animationDelay = `${i * 40}ms`; x.classList.add("ripple"); });
    if (after > 0) iconCheck();
    const gain = xpNow().xp - xp0.xp;   // newWins may have added a quest or trophy
    if (gain > 0) floatXP(t.id, gain);
    if (gain > 0 && !reduced()) navigator.vibrate?.(wins.length ? [12, 40, 18] : 10);
    // the biggest win leads; the rest are counted, and new trophies glow in the case
    const rank = (w) => w.startsWith("You reached") ? -1 : w.includes(" restored · ") ? -0.6 : w.startsWith("Welcome back") ? -0.5 : w.startsWith("Week cleared") ? 0 : w.startsWith("Trophy") ? 1 : w.includes("reached Level") ? 2 : w.startsWith("Perfect") ? 3 : 4;
    const top = [...wins].sort((a, b) => rank(a) - rank(b));
    const share = postable(t, day) && !posted.has(`${t.id}:${day}`) ? { label: "Post", run: () => openPost(t, day) } : undefined;
    toast(top.length ? `${what} ${dayWord(day)} · ${top[0]}${top.length > 1 ? ` (+${top.length - 1} more)` : ""}` : `${what} ${dayWord(day)}`, { key: "dt-log", action: share, undo: () => {
      if (D.logs[t.id]?.[day] !== after) return false;
      D.logs = restoreLog(D.logs, t.id, day, before); save(); paint();
    } });
  }

  // twice a day: the morning and evening halves; either one lights the dot, both make it whole
  function logHalf(t, day, bit) {
    if (!t) return; if (D.sample) return sampleNotice();
    const cur = halfOf(t, day), next = cur ^ bit;
    D.halves = { ...(D.halves || {}), [t.id]: { ...(D.halves?.[t.id] || {}) } };
    if (next) D.halves[t.id][day] = next; else delete D.halves[t.id][day];
    const was = (D.logs[t.id]?.[day] || 0) > 0;
    if (!!next !== was) logDay(t, day, next ? 1 : 0); else { save(); paint(); toast(`${t.name}: ${next === 3 ? "morning and evening" : next === 1 ? "morning" : "evening"} ${dayWord(day)}`, { key: "dt-log" }); }
    el.querySelector(`[data-half="${bit}"][data-hid="${CSS.escape(t.id)}"]`)?.focus();
  }
  // the floor: the habit's smallest version, still a real dot (the scale's first step)
  function logFloor(t, day) {
    if (!t || t.kind !== "logged") return;
    const v = Math.min(...t.options.map(([x]) => x));
    logDay(t, day, v, { floor: true });
    el.querySelector(`[data-trow="${CSS.escape(t.id)}"] .dt-tick`)?.focus();
  }
  // ---------- swipes on Today: right logs the full dot, a little right the floor, left moves it to this evening ----------
  function onSwipe(r, it) {
    const t = byId(r.dataset.trow), day = checkDay || keyOf(now()); if (!t) return;
    r.dataset.swiped = "1";
    if (it === "focus") { if (t.kind !== "logged" || t.sensitive) return toast(`${t.name} can't take a focus block`, { key: "dt-swipe" }); D.fhabit = t.id; save(); return openFocus(); }
    if (it === "later") {
      if (day !== keyOf(now())) return;
      const L = new Set(D.later?.[day] || []), was = L.has(t.id); if (was) L.delete(t.id); else L.add(t.id);
      D.later = { [day]: [...L] }; save(); paint(); toast(was ? `${t.name} is back on today's list` : `${t.name} moved to this evening`, { key: "dt-later" }); return;
    }
    if (t.kind !== "logged") return toast(t.kind === "auto" ? `${t.name} fills itself in` : `${t.name} is ticked on the habits board`, { key: "dt-swipe" });
    if (it === "floor") return logFloor(t, day);
    const top = t.options.length === 1 ? 1 : Math.max(...t.options.map(([x]) => x));
    if (twiceOn(t)) { D.halves = { ...(D.halves || {}), [t.id]: { ...(D.halves?.[t.id] || {}), [day]: 3 } }; }
    logDay(t, day, top);
  }
  const twiceOn = (t) => !D.sample && !!D.twice?.[t.id] && t.options?.length === 1;
  bindSwipes(el, ".dt-today .dt-checks > li[data-trow]", (r, it) => { if (!D.sample) onSwipe(r, it); else sampleNotice(); });
  // press and hold on the story, then slide: a loupe magnifies the dots under your finger, a tiny tick per day
  bindPeek(el, "[data-peek]");
  bindLoupe(el, ".dt-sview", { label: (d, cell) => cell.getAttribute("title") || cell.getAttribute("aria-label") || longDate(d) });

  // ---------- focus: a timer of your own, or a study train everyone rides on the same clock ----------
  function openFocus() {
    if (D.sample) return sampleNotice();
    const logged = pinned().filter((t) => t.kind === "logged" && !t.sensitive);
    const task = focusTask; focusTask = null;
    let topic = (() => { try { const v = JSON.parse(localStorage.getItem("gradify.topic") || "null"); return v && Date.now() - v.at < 3 * 36e5 ? String(v.what) : ""; } catch { return ""; } })();
    let mode = D.fmode || "solo", mins = D.fmins || 25, train = D.ftrain || "50/10", hid = logged.some((t) => t.id === D.fhabit) ? D.fhabit : (logged.find((t) => t.id === "hours") || logged[0])?.id || "";
    sheet("", (box, close) => {
      const draw = () => {
        const st = trainState(train, Date.now()), bell = new Date(st.bell).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
        const rep = D.flast && !task && (D.flast.mode === "solo" || TRAINS[D.flast.train]) ? D.flast : null, repH = rep && byId(rep.hid);
        box.innerHTML = `<header class="dt-sh">${icon("clock")}<b>Focus</b>${closeX}</header>${rep ? `<button type="button" class="dt-repeat" data-frep>${icon("route")}<span>Repeat <b>${esc([rep.topic || repH?.name, rep.mode === "solo" ? `${rep.mins}m` : TRAINS[rep.train].name].filter(Boolean).join(" · "))}</b></span></button>` : ""}${task ? `<p class="dt-ftask">${icon("checklist")}<span>On <b>${esc(task.text)}</b></span></p>` : ""}${topic ? `<p class="dt-ftask">${icon("book")}<span>Topic <b>${esc(topic)}</b></span><button type="button" class="dt-link sm" data-ftopicx aria-label="Not this topic">Clear</button></p>` : ""}
          <div class="dt-seg sm" role="radiogroup" aria-label="How"><button type="button" role="radio" aria-checked="${mode === "solo"}" data-fm="solo">On my own</button><button type="button" role="radio" aria-checked="${mode === "train"}" data-fm="train">${icon("train")}Study train</button></div>
          ${mode === "solo" ? `<div class="dt-seg sm" role="radiogroup" aria-label="Minutes">${[10, 25, 50].map((m) => `<button type="button" role="radio" aria-checked="${m === mins}" data-fmins="${m}">${m} min</button>`).join("")}</div>`
            : `<div class="dt-seg sm" role="radiogroup" aria-label="Train">${Object.entries(TRAINS).map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === train}" data-ftrain="${k}">${v.name}</button>`).join("")}</div>
               <p class="dt-note">Everyone on the ${TRAINS[train].name} keeps the same clock: focus from the hour${train === "25/5" ? " and the half hour" : ""}, a break at the bell. ${st.phase === "focus" ? `It's in focus now: the next bell is at <b>${bell}</b>.` : `It's on a break: focus starts again at <b>${bell}</b>.`} With Studying now on, friends see you're on the train.</p>`}
          ${logged.length ? `<label class="dt-field"><span>Counts toward</span><select data-fhabit>${logged.map((t) => `<option value="${esc(t.id)}" ${t.id === hid ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>` : ""}
          <div class="dt-field"><span>Sound <small>tap a card to layer it in, as many as you like</small></span>${ambHtml()}</div>
          <button type="button" class="dt-btn" data-fgo>${mode === "solo" ? `Start ${mins} minutes` : `Board the ${TRAINS[train].name}`}</button>`;
        const pickers = { fm: (v) => { mode = v; }, fmins: (v) => { mins = Number(v); }, ftrain: (v) => { train = v; } };
        wireMix(box, null);
        box.querySelectorAll("[data-amb]").forEach((b) => b.addEventListener("click", () => { const r = box.querySelector(`[data-mix="${b.dataset.amb}"]`); r.value = Number(r.value) > 0 ? "0" : "60"; r.dispatchEvent(new Event("input")); const on = Number(r.value) > 0; b.closest(".dt-amb").classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.innerHTML = icon(on ? "pause" : "play"); }));
        for (const [k, f] of Object.entries(pickers)) box.querySelectorAll(`[data-${k}]`).forEach((b) => b.addEventListener("click", () => { f(b.dataset[k]); draw(); box.querySelector(`[data-${k}="${b.dataset[k]}"]`)?.focus(); }));
        box.querySelector("[data-fhabit]")?.addEventListener("change", (e) => { hid = e.target.value; });
        box.querySelector("[data-frep]")?.addEventListener("click", () => { close(); curtain({ mode: rep.mode, mins: rep.mins, train: rep.train, habit: byId(rep.hid), task: null, topic: rep.topic || "" }); D.flast = { ...rep, at: Date.now() }; save(); });
        box.querySelector("[data-ftopicx]")?.addEventListener("click", () => { topic = ""; try { localStorage.removeItem("gradify.topic"); } catch { /* fine */ } draw(); });
        box.querySelector("[data-fgo]").addEventListener("click", () => { D.fmode = mode; D.fmins = mins; D.ftrain = train; D.fhabit = hid; D.flast = { mode, mins, train, hid, topic, at: Date.now() }; save(); close(); curtain({ mode, mins, train, habit: byId(hid), task, topic }); });
      };
      draw();
    }, { label: "Focus" });
  }
  // credit focus minutes to a habit for today: Study hours counts them up; a yes/no habit is done; a scale gets its first step
  function creditFocus(t, minutes, { pl = 0, ok = false, k = null } = {}) {
    if (!t || minutes < 5) return;
    D.sessions = [...(D.sessions || []).slice(-300), { t: now() - minutes * 60000, m: Math.round(minutes), h: t.id, ...(focusProj ? { p: focusProj } : {}), ...(pl ? { pl } : {}), ...(ok ? { ok: 1 } : {}), ...(k ? { k } : {}) }];
    if (focusProj) { const day0 = keyOf(now()); D.projects = (D.projects || []).map((x) => (x.id === focusProj && !x.days?.[day0] ? markMoved(x, day0, true) : x)); focusProj = null; }
    handAsk = { from: `${t.name}, ${Math.round(minutes)} minutes` };
    const day = keyOf(now()); D.focusMin = { [day]: { ...(D.focusMin?.[day] || {}), [t.id]: (D.focusMin?.[day]?.[t.id] || 0) + Math.round(minutes) } };
    const total = D.focusMin[day][t.id], cur = D.logs[t.id]?.[day] || 0;
    const v = t.id === "hours" ? Math.max(cur, hoursFor(total, t.options)) : t.options.length === 1 ? 1 : cur || Math.min(...t.options.map(([x]) => x));
    if (v !== cur) logDay(t, day, v, { quiet: true }); else save();
  }
  // the soundscape mixer (kit/game/tactile.js): a slider a layer, saved for next time
  const mixHtml = () => { const m = mixOf(D); return `<div class="dt-mix">${Object.entries(LAYERS).map(([k, n]) => `<label class="dt-mixrow"><span>${esc(n)}</span><input type="range" min="0" max="100" step="5" value="${Math.round((m[k] || 0) * 100)}" data-mix="${k}" aria-label="${esc(n)}"></label>`).join("")}</div>`; };
  // the same layers as tall atmospheric cards in the focus sheet: a play button to layer one in, a level under it
  const AMB = { brown: ["Steady", "linear-gradient(160deg, #3b2a1f, #8a5a35 55%, #d8a06a)"], rain: ["Popular", "linear-gradient(160deg, #1d2a3f, #3c5f8a 55%, #9cc3e6)"], pages: ["Focus", "linear-gradient(160deg, #2b2521, #6b5a48 55%, #e3cfae)"], lofi: ["Mellow", "linear-gradient(160deg, #2a1f3b, #6a3f8a 55%, #e6a0c8)"] };
  const ambHtml = () => { const m = mixOf(D); return `<div class="dt-ambs" role="group" aria-label="Sound">${Object.entries(LAYERS).map(([k, n]) => { const on = (m[k] || 0) > 0, [tag, bg] = AMB[k] || ["", "linear-gradient(160deg, #222, #666)"];
    return `<div class="dt-amb${on ? " on" : ""}" style="--bg:${bg}"><span class="dt-ambtag">${esc(tag)}</span><b>${esc(n)}</b><button type="button" class="dt-ambplay" data-amb="${k}" aria-pressed="${on}" aria-label="${esc(n)}">${icon(on ? "pause" : "play")}</button><input type="range" min="0" max="100" step="5" value="${Math.round((m[k] || 0) * 100)}" data-mix="${k}" aria-label="${esc(`${n} level`)}"></div>`; }).join("")}</div>`; };
  // in the focus sheet a slider previews its layer for a few seconds; in the curtain it changes the live sound
  function wireMix(root, live) {
    let preview = null, pt = 0;
    root.querySelectorAll("[data-mix]").forEach((r) => r.addEventListener("input", () => {
      const k = r.dataset.mix, v = Number(r.value) / 100; D.mix = { ...mixOf(D), [k]: v }; delete D.fsound; save();
      if (live) return live.set(k, v);
      preview ||= mixer({}); for (const x of Object.keys(LAYERS)) preview.set(x, x === k ? v : 0);
      clearTimeout(pt); pt = setTimeout(() => { preview?.stop(); preview = null; }, 4000);
    }));
  }
  // the focus curtain: everything else folds away to one glowing dot, a ring counting down and, if you like, a sound
  function curtain({ mode, mins, train, habit, task = null, topic = "" }) {
    const c = document.createElement("div"), hex = habit ? themeOf(habit, "obsidian").hex : "#7c77ff", R = 96, L = 2 * Math.PI * R;
    c.className = "dt-curtain"; c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-label", "Focus");
    c.innerHTML = `<div class="dt-cin" style="--h:${hex}"><svg class="dt-cring" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="${R}" class="tr"/><circle cx="110" cy="110" r="${R}" class="pr" stroke-dasharray="${L}" stroke-dashoffset="0"/></svg>
      <span class="dt-cdot" aria-hidden="true"></span><b class="dt-ctime" aria-live="off">0:00</b><span class="dt-clabel"></span><div class="dt-cmix" hidden>${mixHtml()}</div>
      <div class="dt-cacts"><button type="button" class="dt-cmixb" aria-expanded="false">${icon("sound")}Sound</button><button type="button" class="dt-cmin">Minimise</button><button type="button" class="dt-cend">End</button></div><p class="dt-cstatus" role="status"></p></div>`;
    document.body.append(c); document.documentElement.classList.add("dt-curtained");
    const back = document.activeElement, $ = (q) => c.querySelector(q), t0 = Date.now();
    let end0 = t0 + mins * 60000, pausedAt = 0, cancelled = false;
    let snd = mixer(mixOf(D)), lock = null, credited = 0, lastPhase = null, timer = 0, done = false;
    navigator.wakeLock?.request("screen").then((l) => { lock = l; }).catch(() => {});
    if (mode === "train") import("./live.js").then((L) => L.goLive({ what: topic || `On the ${TRAINS[train].name}`, minutes: Math.ceil(trainState(train).left / 60000) })).catch(() => {});
    else if (topic) import("./live.js").then((L) => L.goLive({ what: topic, minutes: mins })).catch(() => {});
    const close = () => {
      liveF = null; if (c.hidden) paint();
      clearInterval(timer); snd.stop(); lock?.release?.().catch(() => {}); c.remove(); document.documentElement.classList.remove("dt-curtained"); document.removeEventListener("keydown", key);
      if (mode === "train" || topic) import("./live.js").then((L) => L.endLive()).catch(() => {});
      // the minutes since the last bell (or the start) count too, from five up
      const tail = mode === "solo" ? (done ? 0 : (Date.now() - t0) / 60000) : (lastPhase === "focus" ? (TRAINS[train].focus * 60000 - trainState(train).left) / 60000 : 0);
      const extra = cancelled ? 0 : mode === "train" ? Math.min(tail, (Date.now() - t0) / 60000) : Math.max(0, tail - (pausedMs + (pausedAt ? Date.now() - pausedAt : 0)) / 60000);
      if (cancelled) { toast("Focus cancelled. Nothing logged.", { key: "dt-focus" }); back?.focus?.(); return; }
      if (extra >= 5) creditFocus(habit, extra, { pl: mode === "solo" ? mins : 0, k: task?.id });
      // a solo block given up on early still says something about which lengths stick
      else if (mode === "solo" && !done && extra >= 1) D.sessions = [...(D.sessions || []).slice(-300), { t: now() - extra * 60000, m: Math.round(extra), pl: mins, ...(task ? { k: task.id } : {}) }];
      const total = credited + (extra >= 5 ? extra : 0);
      // focus inside an open club session: a dot is in, and posting it now earns the club's shared stamp
      const sc = sessionClub && Date.now() <= sessionClub.until + 15 * 60000 ? sessionClub : null; sessionClub = null;
      const day0 = keyOf(now()), canPost = sc && habit && total >= 5 && postable(habit, day0), open = canPost ? sessionAt([sc.club], Date.now()) : null;
      if (habit && total >= 5) lastFocus = { hid: habit.id, topic, min: Math.round(total), at: Date.now() };
      toast(total >= 5 ? `Focus: ${Math.round(total)} minutes${topic ? ` on ${topic}` : ""}${habit ? ` toward ${habit.name}` : ""}${open ? `. Post now: it counts toward the ${open.name} stamp.` : canPost ? ". Post it while it's fresh." : ""}` : "Focus ended", { key: "dt-focus", ...(canPost ? { action: { label: "Post", run: () => openPost(habit, day0) } } : {}) });
      back?.focus?.();
    };
    const key = (e) => { if (e.key === "Escape" && !c.hidden) minimise(); };
    let pausedMs = 0; const laps = [];
    const elapsed = () => Math.round(((pausedAt || Date.now()) - t0 - pausedMs) / 60000);
    const minimise = () => { liveF.min = true; c.hidden = true; document.documentElement.classList.remove("dt-curtained"); D.tab = "today"; save(); paint(); el.querySelector(".dt-ltime")?.focus(); };
    const expand = () => { c.hidden = false; document.documentElement.classList.add("dt-curtained"); paint(); $(".dt-cend").focus(); };
    liveF = { min: false, mode, hex, laps, paused: false, what: habit ? habit.name : mode === "train" ? `The ${TRAINS[train].name} train` : "Focus",
      clock: () => $(".dt-ctime").textContent, expand, finish: () => close(), cancel: () => { cancelled = true; close(); },
      lap: () => { laps.push(elapsed()); chime(1); paint(); }, pause: () => { if (mode !== "solo") return; if (pausedAt) { const d = Date.now() - pausedAt; pausedMs += d; end0 += d; pausedAt = 0; } else pausedAt = Date.now(); liveF.paused = !!pausedAt; paint(); el.querySelector("[data-lpause]")?.focus(); } };
    document.addEventListener("keydown", key);
    $(".dt-cend").addEventListener("click", close);
    $(".dt-cmin").addEventListener("click", minimise);
    $(".dt-cmixb").addEventListener("click", (e) => { const m = $(".dt-cmix"), open = m.hidden; m.hidden = !open; e.currentTarget.setAttribute("aria-expanded", String(open)); if (open) m.querySelector("input")?.focus(); });
    wireMix(c, snd);
    const tick = () => {
      let left, total, label;
      if (mode === "solo") { left = end0 - (pausedAt || Date.now()); total = mins * 60000; label = task ? `${task.text} · ${mins} minutes` : habit ? `${habit.name} · ${mins} minutes` : `${mins} minutes`;
        if (left <= 0 && !done) { done = true; credited += mins; creditFocus(habit, mins, { pl: mins, ok: true, k: task?.id }); chime(4); $(".dt-cstatus").textContent = "Done. That's a dot."; $(".dt-cend").textContent = "Close"; }
      } else {
        const st = trainState(train, Date.now()); left = st.left; total = (st.phase === "focus" ? TRAINS[train].focus : TRAINS[train].rest) * 60000;
        label = `${TRAINS[train].name} · ${st.phase === "focus" ? "focus" : "break"} until ${new Date(st.bell).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
        // the bell: a focus block just ended for everyone on the train, together
        if (lastPhase === "focus" && st.phase === "break") { const m = Math.min(TRAINS[train].focus, (Date.now() - t0) / 60000); credited += m; creditFocus(habit, m); chime(4); $(".dt-cstatus").textContent = "The bell. Break time, everyone."; }
        if (lastPhase === "break" && st.phase === "focus") { chime(0); $(".dt-cstatus").textContent = "Back to it."; }
        lastPhase = st.phase; c.dataset.phase = st.phase;
      }
      $(".dt-ctime").textContent = clock(Math.max(0, left)); $(".dt-clabel").textContent = pausedAt ? `${label} · paused` : label;
      const lt = el.querySelector(".dt-ltime"); if (lt) lt.textContent = clock(Math.max(0, left));
      $(".pr").setAttribute("stroke-dashoffset", String(L * (1 - Math.max(0, Math.min(1, left / total)))));
    };
    tick(); timer = setInterval(tick, 500); $(".dt-cend").focus();
  }

  // ---------- Life happens: a few days set aside ----------
  function addPause(p) {
    if (D.sample) return sampleNotice();
    const before = D.pauses || [];
    D.pauses = [...before, p].slice(-30); save(); paint();
    const n = pausedDays([p]).size;
    toast(`${PAUSE_KINDS[p.kind].name}: ${n === 1 ? (p.from === keyOf(now()) ? "today" : longDate(p.from)) : `${n} days`} set aside. Your streak is safe`, { key: "dt-pause", undo: () => { D.pauses = before; save(); paint(); } });
  }
  function openPause() {
    if (D.sample) return sampleNotice();
    let kind = "travel", n = 3, exam = "";
    const today = keyOf(now());
    sheet("", (box, close) => {
      const draw = () => {
        const p = kind === "exam" && exam ? examWeek(exam) : pauseFor(kind, today, n), days = pausedDays([p]).size;
        box.innerHTML = `<header class="dt-sh">${icon("moon")}<b>Life happens</b>${closeX}</header>
          <p class="dt-note">Days you set aside become quiet paused dots: no misses, no broken streak, no wall of grey to come back to. Anything you log on them still counts.</p>
          <div class="dt-pzkinds" role="radiogroup" aria-label="What's happening">${Object.entries(PAUSE_KINDS).map(([k, v]) => `<button type="button" role="radio" aria-checked="${k === kind}" data-pk="${k}">${icon(v.icon)}${v.name}</button>`).join("")}</div>
          ${kind === "exam" ? `<label class="dt-field"><span>Exam day <small>the seven days up to it are set aside</small></span><input type="date" data-exam value="${exam}" min="${today}"></label>`
            : `<div class="dt-field"><span>How long, from today</span><div class="dt-seg sm" role="radiogroup" aria-label="Days">${[1, 3, 7, 14].map((d) => `<button type="button" role="radio" aria-checked="${d === n}" data-pn="${d}">${d === 1 ? "Today" : `${d} days`}</button>`).join("")}</div></div>`}
          <button type="button" class="dt-btn" data-pgo ${kind === "exam" && !exam ? "disabled" : ""}>Set aside ${days} day${days === 1 ? "" : "s"}</button>
          ${(D.pauses || []).filter((x) => (x.to || x.from) >= today).length ? `<ul class="dt-pzlist">${(D.pauses || []).filter((x) => (x.to || x.from) >= today).map((x) => `<li>${icon(PAUSE_KINDS[x.kind].icon)}<span>${PAUSE_KINDS[x.kind].name}: ${longDate(x.from)}${x.to && x.to !== x.from ? ` to ${longDate(x.to)}` : ""}</span></li>`).join("")}</ul>` : ""}`;
        box.querySelectorAll("[data-pk]").forEach((b) => b.addEventListener("click", () => { kind = b.dataset.pk; draw(); box.querySelector(`[data-pk="${kind}"]`)?.focus(); }));
        box.querySelectorAll("[data-pn]").forEach((b) => b.addEventListener("click", () => { n = Number(b.dataset.pn); draw(); box.querySelector(`[data-pn="${n}"]`)?.focus(); }));
        box.querySelector("[data-exam]")?.addEventListener("change", (e) => { exam = e.target.value; draw(); box.querySelector("[data-exam]")?.focus(); });
        box.querySelector("[data-pgo]").addEventListener("click", () => { close(); addPause(p); });
      };
      draw();
    }, { label: "Life happens" });
  }

  // ---------- sheets ----------
  function sheet(html, wire, { cls = "", label = "" } = {}) {
    const back = document.activeElement, d = document.createElement("div");
    d.className = "dt-sheetbg"; d.innerHTML = `<div class="dt-sheet ${cls}" role="dialog" aria-modal="true" ${label ? `aria-label="${esc(label)}"` : ""} style="${el.style.cssText}" data-dark="${el.dataset.dark}">${html}</div>`;
    d.querySelector(".dt-sheet").dataset.surface = el.dataset.surface;
    const close = () => { d.remove(); removeEventListener("keydown", key); back?.isConnected ? back.focus({ preventScroll: true }) : el.querySelector("[data-tab][aria-selected=true]")?.focus(); };
    const key = (e) => { if (e.key === "Escape") close(); };
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) close(); });
    addEventListener("keydown", key); document.body.append(d);
    wire?.(d.querySelector(".dt-sheet"), close);
    (d.querySelector("[autofocus]") || d.querySelector("[aria-checked=true]") || d.querySelector("[data-close]"))?.focus();
    return d;
  }
  const swatches = (cur, attr) => `<div class="dt-swatches" role="radiogroup" aria-label="Colour">${Object.entries(PALETTE).map(([k, p]) => `<button type="button" role="radio" aria-checked="${k === cur}" ${attr}="${k}" aria-label="${p.name}" title="${p.name}" style="--c:${p.hex}"></button>`).join("")}</div>`;
  const closeX = `<button type="button" class="dt-x" data-close aria-label="Close">${icon("x")}</button>`;

  // Log: pick a day from the last week, then a value
  function openLog(id, start = null) {
    const t = byId(id); if (!t || t.kind !== "logged") return;
    if (D.sample) return sampleNotice();
    let day = start && start <= keyOf(now()) ? start : keyOf(now());
    const days = Array.from({ length: 7 }, (_, i) => keyOf(now() - i * DAY)), th = themeOf(t);
    if (!days.includes(day)) days[6] = day;
    sheet("", (box, close) => {
      box.style.setProperty("--dt-accent", th.accent);
      const draw = () => {
        const cur = D.logs[t.id]?.[day];
        box.innerHTML = `<header class="dt-sh" style="${tint(t)}">${icon(t.icon)}<b>${esc(t.name)}</b>${closeX}</header>
          <div class="dt-days" role="radiogroup" aria-label="Day">${days.map((d, i) => `<button type="button" role="radio" aria-checked="${d === day}" data-day="${d}"><small>${i === 0 ? "Today" : i === 1 ? "Yest." : new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${Number(d.slice(8))}</b>${Number(D.logs[t.id]?.[d]) > 0 ? "<i></i>" : ""}</button>`).join("")}</div>
          ${t.options.length >= 3 ? dialHtml(t, cur, th) : `<div class="dt-opts" role="group" aria-label="${esc(t.name)} on ${longDate(day)}">${t.options.map(([v, l]) => `<button type="button" data-val="${v}" aria-pressed="${cur === v}" style="--c:${colourOf(t, levelOf(t, v), th)}">${esc(l)}</button>`).join("")}</div>`}
          ${!cur && sourceOf(t.id, day, D.logs, feed) ? `<p class="dt-note">${esc(SOURCE_NAMES[sourceOf(t.id, day, D.logs, feed)])} filled this day in. Anything you pick here takes its place.</p>` : ""}
          ${cur ? `<button type="button" class="dt-btn soft" data-val="0">Clear ${longDate(day)}</button>` : ""}`;
        box.querySelectorAll("[data-day]").forEach((b) => b.addEventListener("click", () => { day = b.dataset.day; draw(); box.querySelector(`[data-day="${day}"]`)?.focus(); }));
        box.querySelectorAll("[data-val]").forEach((b) => b.addEventListener("click", () => { close(); logDay(t, day, Number(b.dataset.val)); }));
        wireDial(box, t, th, (v) => { close(); logDay(t, day, v); });
      };
      draw();
    }, { label: `Log ${t.name}` });
  }
  // ---------- the dial: a scale's amounts on a ruler you scrub with a thumb, snapping to each one ----------
  function dialHtml(t, cur, th) {
    const i0 = Math.max(0, t.options.findIndex(([v]) => v === cur)), start = cur ? i0 : Math.floor((t.options.length - 1) / 2), [v0, l0] = t.options[start];
    return `<div class="dt-dialbox"><output class="dt-dialv" style="--c:${colourOf(t, levelOf(t, v0), th)}">${esc(l0)}</output>
      <div class="dt-dial" role="slider" tabindex="0" aria-label="${esc(`${t.name}: how much`)}" aria-valuemin="0" aria-valuemax="${t.options.length - 1}" aria-valuenow="${start}" aria-valuetext="${esc(l0)}" data-dial="${start}">
        <div class="dt-dtrack">${t.options.map(([v, l], i) => `<button type="button" tabindex="-1" class="dt-dtick" data-di="${i}" style="--c:${colourOf(t, levelOf(t, v), th)}"><i></i><span>${esc(l)}</span></button>`).join("")}</div><span class="dt-dneedle" aria-hidden="true"></span></div>
      <button type="button" class="dt-btn" data-dialgo>Log ${esc(l0)}</button></div>`;
  }
  function wireDial(box, t, th, done) {
    const dial = box.querySelector(".dt-dial"); if (!dial) return;
    const track = dial.querySelector(".dt-dtrack"), ticks = [...dial.querySelectorAll(".dt-dtick")], out = box.querySelector(".dt-dialv"), go = box.querySelector("[data-dialgo]");
    let i = Number(dial.dataset.dial), raf = 0;
    const show = (k, scroll = false) => {
      k = Math.max(0, Math.min(ticks.length - 1, k)); const [v, l] = t.options[k];
      if (k !== i) { i = k; navigator.vibrate?.(6); }
      ticks.forEach((x, j) => x.classList.toggle("on", j === k));
      out.textContent = l; out.style.setProperty("--c", colourOf(t, levelOf(t, v), th)); go.textContent = `Log ${l}`;
      dial.setAttribute("aria-valuenow", String(k)); dial.setAttribute("aria-valuetext", l);
      if (scroll) track.scrollTo({ left: ticks[k].offsetLeft - (track.clientWidth - ticks[k].offsetWidth) / 2, behavior: reduced() ? "auto" : "smooth" });
    };
    const nearest = () => { const mid = track.scrollLeft + track.clientWidth / 2; let best = 0, d = Infinity; ticks.forEach((x, j) => { const c = x.offsetLeft + x.offsetWidth / 2, e = Math.abs(c - mid); if (e < d) { d = e; best = j; } }); return best; };
    track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => show(nearest())); }, { passive: true });
    ticks.forEach((x, j) => x.addEventListener("click", () => show(j, true)));
    dial.addEventListener("keydown", (e) => {
      const k = { ArrowLeft: i - 1, ArrowDown: i - 1, ArrowRight: i + 1, ArrowUp: i + 1, Home: 0, End: ticks.length - 1 }[e.key];
      if (k != null) { e.preventDefault(); show(k, true); } else if (e.key === "Enter") { e.preventDefault(); done(t.options[i][0]); }
    });
    go.addEventListener("click", () => done(t.options[i][0]));
    requestAnimationFrame(() => { track.scrollLeft = ticks[i].offsetLeft - (track.clientWidth - ticks[i].offsetWidth) / 2; show(i); });
  }
  // ---------- the dock: Today, Stream, Story, Clubs, and a + to log, floating at the bottom while the board's in view ----------
  // Only on the Journey page: inside the app, its own bottom bar stays the way around. Stream and Clubs open the stream.
  let dockEl = null;
  function mountDock() {
    if (!dock || dockEl) return;
    document.querySelectorAll(".dt-dock").forEach((x) => x.remove());   // the page repainted the board: one dock
    dockEl = document.createElement("nav"); dockEl.className = "dt-dock"; dockEl.setAttribute("aria-label", "Your dots");
    document.body.append(dockEl);
    const io = new IntersectionObserver(([e]) => { const on = e.isIntersecting; dockEl.classList.toggle("on", on); document.body.classList.toggle("dt-docked", on); dockEl.inert = !on; }, { rootMargin: "-30% 0px -30% 0px" });
    io.observe(el);
    dockEl.addEventListener("click", (e) => {
      const b = e.target.closest("[data-dock]"); if (!b) return;
      const k = b.dataset.dock;
      if (k === "today" || k === "story") { D.tab = k; if (k === "story") D.zoom = null; save(); paint(); el.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); }
      else if (k === "log") openQuick();
      else if (k === "clubs") { try { localStorage.setItem("gradify.stream.scope", JSON.stringify("clubs")); } catch { /* fine */ } }
    });
  }
  function paintDock() {
    if (!dockEl) return;
    dockEl.setAttribute("style", el.style.cssText); dockEl.dataset.dark = el.dataset.dark;
    const at = D.tab === "story" ? "story" : D.tab === "today" ? "today" : "";
    const ring = (() => { if (D.sample || !pinned().length) return null; const c = checkIn(listNow(), keyOf(now())); return c.total ? { p: Math.round(c.pct * 100), done: c.done, total: c.total } : null; })();
    const item = (k, label, ic, href) => href ? `<a class="dt-dk" href="${href}" data-dock="${k}">${icon(ic)}<span>${label}</span></a>`
      : `<button type="button" class="dt-dk" data-dock="${k}" ${at === k ? `aria-current="page"` : ""}>${icon(ic)}<span>${label}</span></button>`;
    dockEl.innerHTML = `<div class="dt-dpill">${item("today", "Today", "check")}${item("stream", "Stream", "people", "/app.html#/community/stream")}${item("story", "Story", "sparkles")}${item("clubs", "Clubs", "award", "/app.html#/community/stream")}</div>
      <button type="button" class="dt-dplus${ring ? " ring" : ""}" data-dock="log" ${ring ? `style="--p:${ring.p}"` : ""} aria-label="${ring ? esc(`Log a habit. ${ring.done} of ${ring.total} done today`) : "Log a habit"}"><i aria-hidden="true"></i></button>`;
  }
  // ---------- speak instead of type: the browser's own speech-to-text, only where it exists; nothing is recorded ----------
  const SpeechRec = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  const micBtn = (k) => (SpeechRec ? `<button type="button" class="dt-mic" data-mic="${k}" aria-label="Speak it" aria-pressed="false">${icon("mic")}</button>` : "");
  function wireMic(box, k, put) {
    const b = box.querySelector(`[data-mic="${k}"]`); if (!b || !SpeechRec) return;
    let rec = null;
    b.addEventListener("click", () => {
      if (rec) { rec.stop(); return; }
      rec = new SpeechRec(); rec.lang = "en-GB"; rec.interimResults = false; rec.maxAlternatives = 1;
      // "hashtag exam" and "at reading" become #exam and @reading, so spoken notes link up too
      rec.onresult = (e) => { const t = [...e.results].map((r) => r[0].transcript).join(" ").trim().replace(/\bhash ?tag\s+(\w+)/gi, "#$1").replace(/\bat sign\s+(\w+)/gi, "@$1"); if (t) put(t.charAt(0).toUpperCase() + t.slice(1)); };
      rec.onend = () => { rec = null; b.setAttribute("aria-pressed", "false"); b.classList.remove("on"); };
      rec.onerror = () => { toast("Couldn't hear that. Check the microphone permission.", { key: "dt-mic" }); };
      try { rec.start(); b.setAttribute("aria-pressed", "true"); b.classList.add("on"); } catch { rec = null; }
    });
  }
  // the dock's +: every habit you log, a tap from done
  function openQuick() {
    if (D.sample) return sampleNotice();
    const day = keyOf(now()), list = pinned().filter((t) => t.kind === "logged");
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh">${icon("pencil")}<b>Log today</b>${closeX}</header>
          <ul class="dt-mlist dt-quick">${list.map((t) => { const v = values(t).get(day) || 0, yes = t.options.length === 1;
            return `<li style="${tint(t)}"><button type="button" class="dt-mrow" data-ql="${esc(t.id)}">${icon(t.icon || "check")}<span>${esc(t.name)}</span><small>${v > 0 ? (yes ? "Done" : valueLabel(t, v)) : yes ? "Tap: done" : "Pick how much"}</small></button>${v > 0 ? `<span class="dt-tick on" aria-hidden="true"></span>` : ""}</li>`; }).join("")}</ul>
          ${list.length ? "" : `<p class="dt-note">Pin a habit you log yourself (study hours, water, a workout) and it shows up here.</p>`}
          <form class="dt-qsmart" data-qsmart><label class="dt-palin">${icon("sparkles")}<input name="q" placeholder="+2h study; win: finished draft; ctx: poor sleep" aria-label="Log in words" autocomplete="off" spellcheck="false">${micBtn("qs")}</label>
            <small class="dt-qprev" aria-live="polite">Say it or type it: several things at once, split by ;</small></form>`;
        const qi = box.querySelector("[data-qsmart] input"), prev = box.querySelector(".dt-qprev"), habits = () => pinned().filter((x) => x.kind === "logged");
        const show = () => { const qa = quickParse(qi.value, { habits: habits() }); prev.textContent = qa.length ? `↵ ${qa.map((a) => (a.kind === "log" ? a.name : a.kind === "ctx" ? a.label : a.kind === "win" ? "win" : a.kind === "first" ? "tomorrow's first step" : a.kind)).join(" · ")}` : qi.value.trim() ? "↵ jots it on today's page" : "Say it or type it: several things at once, split by ;"; };
        qi.addEventListener("input", show);
        wireMic(box, "qs", (txt) => { qi.value = qi.value ? `${qi.value}; ${txt}` : txt; show(); });
        box.querySelector("[data-qsmart]").addEventListener("submit", (e) => {
          e.preventDefault(); const v = qi.value.trim(); if (!v) return;
          const qa = quickParse(v, { habits: habits() });
          runQuick(qa.length ? qa : [{ kind: "note", text: v }], day); qi.value = ""; draw();
        });
        box.querySelectorAll("[data-ql]").forEach((b) => b.addEventListener("click", () => {
          const t = byId(b.dataset.ql);
          if (t.options.length === 1) { const on = (values(t).get(day) || 0) > 0; logDay(t, day, on ? 0 : 1); draw(); box.querySelector(`[data-ql="${CSS.escape(t.id)}"]`)?.focus(); }
          else { close(); openLog(t.id); }
        }));
      };
      draw();
    }, { label: "Log today", cls: "dt-quicksheet" });
  }
  // one tracker's colour, whether it's on the grid, and (for the learner's own) deleting it
  function openSettings(id, after = null) {
    const t = byId(id); if (!t) return;
    sheet("", (box, close) => {
      const draw = () => {
        const on = D.pinned.includes(id), hue = hueOf(t, D.colours);
        box.innerHTML = `<header class="dt-sh" style="${tint(t)}">${icon(t.icon || "check")}<b>${esc(t.name)}</b>${closeX}</header>
          <div class="dt-field"><span>Colour</span>${swatches(hue, "data-hue")}</div>
          ${t.sensitive ? "" : `<div class="dt-field"><span>Icon</span><div class="dt-icons" role="radiogroup" aria-label="Icon">${[...new Set([TRACKERS[id]?.icon || (D.custom || []).find((c) => c.id === id)?.icon || "check", ...CUSTOM_ICONS])].map((n) => `<button type="button" role="radio" aria-checked="${n === (t.icon || "check")}" data-tic="${n}" aria-label="${esc(n)}">${icon(n)}</button>`).join("")}</div></div>`}
          <label class="dt-switch"><span>Show on the overview</span><input type="checkbox" role="switch" data-pin ${on ? "checked" : ""}></label>
          ${t.sensitive ? `<p class="dt-note">Private: numbers are hidden by default when you share it.</p>` : ""}
          ${habitExtrasHtml(t)}
          ${t.custom ? `<button type="button" class="dt-btn soft danger" data-del>Delete tracker</button>` : ""}
          <button type="button" class="dt-btn" data-close>Done</button>`;
        box.querySelectorAll("[data-hue]").forEach((b) => b.addEventListener("click", () => { D.colours = { ...D.colours, [id]: b.dataset.hue }; save(); paint(); draw(); box.querySelector(`[data-hue="${b.dataset.hue}"]`)?.focus(); }));
        box.querySelectorAll("[data-tic]").forEach((b) => b.addEventListener("click", () => { const def = TRACKERS[id]?.icon || (D.custom || []).find((c) => c.id === id)?.icon || "check"; D.icons = { ...(D.icons || {}) }; if (b.dataset.tic === def) delete D.icons[id]; else D.icons[id] = b.dataset.tic; save(); paint(); draw(); box.querySelector(`[data-tic="${b.dataset.tic}"]`)?.focus(); }));
        box.querySelector("[data-pin]").addEventListener("change", (e) => { D.pinned = e.target.checked ? [...D.pinned.filter((x) => x !== id), id] : D.pinned.filter((x) => x !== id); save(); paint(); });
        wireHabitExtras(box, t, draw);
        box.querySelector("[data-del]")?.addEventListener("click", (e) => {
          if (!e.currentTarget.dataset.sure) { e.currentTarget.dataset.sure = "1"; e.currentTarget.textContent = "Tap again to delete it and its days"; return; }
          D.custom = D.custom.filter((c) => c.id !== id); D.pinned = D.pinned.filter((x) => x !== id); const { [id]: _gone, ...rest } = D.logs; D.logs = rest;
          if (D.zoom === id) D.zoom = null; save(); paint(); close();
        });
      };
      draw();
    }, { label: `${t.name} settings` });
    after?.();
  }
  // ---------- one habit's kinder settings: its floor, its chain, keystone, twice a day, a link that logs it ----------
  const loggable = (t) => t.kind === "logged";
  const anchors = () => D.chains || {};
  function habitExtrasHtml(t) {
    if (D.sample) return "";
    const opts = pinned().filter((x) => x.id !== t.id && !chainLoops(anchors(), t.id, x.id));
    const floor = floorOf(D.floors, t.id), twice = !!D.twice?.[t.id], key = D.keystone === t.id;
    return `<div class="dt-extras">
      ${loggable(t) && !t.sensitive ? `<label class="dt-field"><span>Floor version <small>for rough days: still a real dot</small></span><input data-floor-in maxlength="40" value="${esc(floor)}" placeholder="${esc(t.id === "hours" ? "10 minutes of flashcards" : t.id === "workout" ? "A 10-minute stretch" : "The tiniest version")}" autocomplete="off"></label>` : ""}
      ${!t.sensitive ? `<label class="dt-field"><span>After… <small>an anchor chain: this shows up once that's done</small></span><select data-chain-in><option value="">Nothing: it stands alone</option>${opts.map((x) => `<option value="${esc(x.id)}" ${anchors()[t.id] === x.id ? "selected" : ""}>After ${esc(x.name)}</option>`).join("")}</select></label>` : ""}
      ${!t.sensitive && t.kind !== "auto" ? `<div class="dt-field"><span>How often <small>a flexible week: rest days on pace never count as missed</small></span><div class="dt-seg sm" role="radiogroup" aria-label="How often">${[[0, "Daily"], [2, "2×"], [3, "3×"], [4, "4×"], [5, "5× a week"]].map(([n, l]) => `<button type="button" role="radio" aria-checked="${(D.weekly?.[t.id] || 0) === n}" data-weekly="${n}">${l}</button>`).join("")}</div></div>` : ""}
      ${!t.sensitive ? `<label class="dt-switch"><span>Keystone habit <small>logging it sends a ripple into tomorrow</small></span><input type="checkbox" role="switch" data-key-in ${key ? "checked" : ""}></label>` : ""}
      ${loggable(t) && t.options.length === 1 ? `<label class="dt-switch"><span>Twice a day <small>morning and evening halves</small></span><input type="checkbox" role="switch" data-twice-in ${twice ? "checked" : ""}></label>` : ""}
      ${loggable(t) ? `<div class="dt-field"><span>Tap to log <small>an NFC tag, a QR sticker or a Siri Shortcut</small></span><div class="dt-taprow"><button type="button" class="dt-btn soft" data-tap-copy>${icon("link")}Copy link</button>${"NDEFReader" in window ? `<button type="button" class="dt-btn soft" data-tap-nfc>${icon("nfc")}Write NFC tag</button>` : ""}<button type="button" class="dt-btn soft" data-tap-qr>${icon("qr")}QR code</button></div><div class="dt-qrbox" hidden></div></div>` : ""}
    </div>`;
  }
  const tapLink = (t) => `${location.origin}/journey.html#log=${encodeURIComponent(t.id)}`;
  function wireHabitExtras(box, t, draw) {
    box.querySelector("[data-floor-in]")?.addEventListener("change", (e) => { const v = e.target.value.trim().slice(0, 40); D.floors = { ...(D.floors || {}) }; if (v) D.floors[t.id] = v; else delete D.floors[t.id]; save(); paint(); });
    box.querySelector("[data-chain-in]")?.addEventListener("change", (e) => { D.chains = { ...anchors() }; if (e.target.value) D.chains[t.id] = e.target.value; else delete D.chains[t.id]; save(); paint(); });
    box.querySelectorAll("[data-weekly]").forEach((b) => b.addEventListener("click", () => { const n = Number(b.dataset.weekly); D.weekly = { ...(D.weekly || {}) }; if (n) D.weekly[t.id] = n; else delete D.weekly[t.id]; memo = {}; save(); paint(); draw?.(); box.querySelector(`[data-weekly="${n}"]`)?.focus(); }));
    box.querySelector("[data-key-in]")?.addEventListener("change", (e) => { D.keystone = e.target.checked ? t.id : D.keystone === t.id ? null : D.keystone; save(); paint(); });
    box.querySelector("[data-twice-in]")?.addEventListener("change", (e) => { D.twice = { ...(D.twice || {}), [t.id]: e.target.checked }; if (!e.target.checked) delete D.twice[t.id]; save(); paint(); });
    box.querySelector("[data-tap-copy]")?.addEventListener("click", async (e) => { try { await navigator.clipboard.writeText(tapLink(t)); e.currentTarget.lastChild.textContent = "Copied"; } catch { prompt("Copy this link", tapLink(t)); } });
    box.querySelector("[data-tap-nfc]")?.addEventListener("click", async (e) => {
      const b = e.currentTarget; b.lastChild.textContent = "Hold a tag to your phone…";
      try { await new window.NDEFReader().write({ records: [{ recordType: "url", data: tapLink(t) }] }); b.lastChild.textContent = "Tag written"; } catch { b.lastChild.textContent = "Couldn't write it"; }
    });
    box.querySelector("[data-tap-qr]")?.addEventListener("click", async () => {
      const q = box.querySelector(".dt-qrbox"); if (!q.hidden) { q.hidden = true; return; }
      const { qrSvg } = await import("../core/qr.js");
      q.innerHTML = `${qrSvg(tapLink(t))}<p class="dt-note">Print it and stick it where the habit happens: on a water bottle, a desk, a guitar case. Scanning it logs ${esc(t.name)} for today. For Siri: Shortcuts → New → Open URL, paste the link, then name it "Log ${esc(t.name.toLowerCase())}".</p>`;
      q.hidden = false;
    });
  }
  // all trackers: which are on the grid, and a way into each one's settings
  function openManage() {
    sheet("", (box, close) => {
      const draw = () => {
        box.innerHTML = `<header class="dt-sh"><b>Trackers</b>${closeX}</header>
          <ul class="dt-mlist">${trackers().map((t) => `<li style="${tint(t)}"><button type="button" class="dt-mrow" data-open="${esc(t.id)}">${icon(t.icon || "check")}<span>${esc(t.name)}</span><small>${t.kind === "auto" ? "Automatic" : t.kind === "habit" ? "Habit" : t.custom ? "Yours" : "You log it"}</small></button>
            <input type="checkbox" role="switch" data-pin="${esc(t.id)}" ${D.pinned.includes(t.id) ? "checked" : ""} aria-label="${esc(`Show ${t.name} on the overview`)}"></li>`).join("")}</ul>
          <div class="dt-field"><span>Theme</span><div class="dt-themes dt-tgrid2" role="radiogroup" aria-label="Theme"><button type="button" role="radio" aria-checked="${D.surface === "auto"}" data-mtheme="auto"><i class="auto" style="--a:#ffffff;--b:#08080c;--c:#1d1d1f"></i>Match the site</button>${BOARD_THEMES.map((k) => `<button type="button" role="radio" aria-checked="${D.surface === k}" data-mtheme="${k}"><i style="--a:${SURFACES[k].bg};--b:${SURFACES[k].card};--c:${SURFACES[k].ink}"></i>${SURFACES[k].name}</button>`).join("")}</div></div>
          <label class="dt-switch"><span>Log calendar matches for me <small>when an imported event like "Gym" or "Revision" ends, its habit gets its dot. Private trackers are never touched.</small></span><input type="checkbox" role="switch" data-autolog ${D.autoLog ? "checked" : ""}></label>
          <label class="dt-switch"><span>Clean grid <small>just the dots: no numbers, XP or streaks</small></span><input type="checkbox" role="switch" data-cleangrid ${D.cleanGrid ? "checked" : ""}></label>
          <div class="dt-field"><span>Density <small>compact for scanning, spacious for calm evenings</small></span><div class="dt-seg sm" role="radiogroup" aria-label="Density">${[["compact", "Compact"], ["balanced", "Balanced"], ["spacious", "Spacious"]].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(D.density || "balanced") === k}" data-density="${k}">${l}</button>`).join("")}</div></div>
          <div class="dt-field"><span>My day ends at <small>for late nights: logs before then count for the day before</small></span><div class="dt-seg sm" role="radiogroup" aria-label="My day ends at">${[[0, "Midnight"], [2, "2am"], [3, "3am"], [4, "4am"]].map(([n, l]) => `<button type="button" role="radio" aria-checked="${(Number(D.dayEnds) || 0) === n}" data-dayends="${n}">${l}</button>`).join("")}</div></div>
          <label class="dt-switch"><span>Sounds and haptics <small>a soft chime with each dot</small></span><input type="checkbox" role="switch" data-sound-in ${D.sound !== false ? "checked" : ""}></label>
          ${soc.state === "ready" ? `<label class="dt-switch"><span>Morning brief on my lock screen <small>yesterday, today's three and any countdown, at your digest hour, when notifications are on. Private trackers stay out.</small></span><input type="checkbox" role="switch" data-briefpush ${D.briefPush ? "checked" : ""}></label>` : ""}
          <button type="button" class="dt-btn soft" data-new>${icon("sparkles")}New tracker</button>
          <button type="button" class="dt-link" data-sample-toggle>${D.sample ? "Clear the sample year" : "Preview a sample year"}</button>`;
        box.querySelectorAll("[data-pin]").forEach((c) => c.addEventListener("change", () => { const id = c.dataset.pin; D.pinned = c.checked ? [...D.pinned.filter((x) => x !== id), id] : D.pinned.filter((x) => x !== id); save(); paint(); }));
        box.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => { close(); openSettings(b.dataset.open); }));
        box.querySelector("[data-new]").addEventListener("click", () => { close(); openNew(); });
        box.querySelector("[data-autolog]")?.addEventListener("change", (e) => { D.autoLog = e.target.checked; save(); paint(); toast(D.autoLog ? "Calendar matches log themselves." : "Calendar matches will ask first.", { key: "dt-af" }); });
        box.querySelector("[data-cleangrid]")?.addEventListener("change", (e) => { D.cleanGrid = e.target.checked; save(); paint(); toast(D.cleanGrid ? "Clean grid: just the dots." : "Numbers are back.", { key: "dt-clean" }); });
        box.querySelectorAll("[data-density]").forEach((b) => b.addEventListener("click", () => { D.density = b.dataset.density; save(); paint(); draw(); box.querySelector(`[data-density="${b.dataset.density}"]`)?.focus(); }));
        box.querySelectorAll("[data-dayends]").forEach((b) => b.addEventListener("click", () => { D.dayEnds = Number(b.dataset.dayends); save(); paint(); draw(); box.querySelector(`[data-dayends="${b.dataset.dayends}"]`)?.focus(); }));
        box.querySelector("[data-sound-in]").addEventListener("change", (e) => { D.sound = e.target.checked; save(); if (e.target.checked) chime(0); });
        box.querySelector("[data-briefpush]")?.addEventListener("change", (e) => { D.briefPush = e.target.checked; save(); if (D.briefPush) { briefSoon(); toast("Your brief will arrive with your morning notification. Turn notifications on in Settings if they're off.", { key: "dt-brief" }); } else soc.db.from("dot_briefs").delete().eq("for_day", keyOf(now() + DAY)).then(() => {}, () => {}); });
        box.querySelector("[data-sample-toggle]").addEventListener("click", () => { close(); setSample(!D.sample); });
        box.querySelectorAll("[data-mtheme]").forEach((b) => b.addEventListener("click", () => { D.surface = b.dataset.mtheme; save(); paint(); box.setAttribute("style", el.style.cssText); box.dataset.dark = el.dataset.dark; box.dataset.surface = el.dataset.surface; draw(); box.querySelector(`[data-mtheme="${D.surface}"]`)?.focus(); }));
      };
      draw();
    }, { label: "Trackers" });
  }
  // a tracker of the learner's own
  function openNew() {
    let mode = "yesno", hue = Object.keys(PALETTE)[(D.custom.length + 5) % 8], ic = "check";
    sheet("", (box, close) => {
      const draw = (keepName = "") => {
        box.innerHTML = `<header class="dt-sh"><b>New tracker</b>${closeX}</header>
          <label class="dt-field"><span>Name</span><input name="name" maxlength="32" placeholder="e.g. Guitar practice" autocomplete="off" value="${esc(keepName)}" autofocus></label>
          <div class="dt-field"><span>Each day is</span><div class="dt-seg sm" role="radiogroup" aria-label="Each day is"><button type="button" role="radio" aria-checked="${mode === "yesno"}" data-mode="yesno">Done or not</button><button type="button" role="radio" aria-checked="${mode === "scale"}" data-mode="scale">A 1–4 scale</button></div></div>
          <div class="dt-field"><span>Colour</span>${swatches(hue, "data-hue")}</div>
          <div class="dt-field"><span>Icon</span><div class="dt-icons" role="radiogroup" aria-label="Icon">${CUSTOM_ICONS.map((n) => `<button type="button" role="radio" aria-checked="${n === ic}" data-ic="${n}" aria-label="${n}" style="--c:${PALETTE[hue].hex}">${icon(n)}</button>`).join("")}</div></div>
          <button type="button" class="dt-btn" data-add>Add tracker</button>`;
        const name = box.querySelector("[name=name]");
        const redraw = () => { const v = name.value; draw(v); };
        box.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; redraw(); box.querySelector(`[data-mode="${mode}"]`)?.focus(); }));
        box.querySelectorAll("[data-hue]").forEach((b) => b.addEventListener("click", () => { hue = b.dataset.hue; redraw(); box.querySelector(`[data-hue="${hue}"]`)?.focus(); }));
        box.querySelectorAll("[data-ic]").forEach((b) => b.addEventListener("click", () => { ic = b.dataset.ic; redraw(); box.querySelector(`[data-ic="${ic}"]`)?.focus(); }));
        box.querySelector("[data-add]").addEventListener("click", () => {
          const n = name.value.trim(); if (!n) { name.focus(); name.setAttribute("aria-invalid", "true"); return; }
          const id = `c:${Date.now().toString(36)}`;
          D.custom = [...(D.custom || []), { id, name: n, icon: ic, hue, mode }]; D.pinned = [...D.pinned, id]; save(); close(); paint();
          el.querySelector(`[data-zoom="${CSS.escape(id)}"]`)?.focus();
        });
      };
      draw();
    }, { label: "New tracker" });
  }

  // ---------- the share studio ----------
  function layouts() {
    const lifeRows = pinned().map(full).filter((r) => r.stats.dots), ms = milestone(trackers().map(full));
    return [["tracker", "Tracker"], ...(shareable(shareTracker()) ? [["sticker", "Sticker"]] : []), ["wrapped", "Year in dots"], ["life", "Life grid"], ...(ms ? [["milestone", "Milestone"]] : []), ...(postcards().length ? [["postcard", "Postcard"]] : []), ...(review().studied || review().rows.length ? [["month", "Month"]] : []), ["receipt", "Receipt"], ...(mastery().length ? [["topics", "Mastery"]] : []), ["grade", "Grade"]]
      .map(([k, l]) => ({ k, l, ms, lifeRows }));
  }
  // chapters and bookmarks, as postcards: the days, a few numbers and the win
  function postcards() {
    if (D.sample) return [];
    const today = keyOf(now()), shift = (d, n) => keyOf(new Date(`${d}T12:00`).getTime() + n * DAY), dl = (d) => new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    const eras = (D.eras || []).filter((e) => e.from <= today).map((e) => ({ key: `e:${e.id}`, kind: "chapter", title: e.name, icon: "layers", from: e.from, to: e.to < today ? e.to : today, range: `${dl(e.from)} – ${dl(e.to)}` }));
    const marks = Object.entries(D.marks || {}).filter(([d]) => d <= today).map(([d, m]) => ({ key: `m:${d}`, kind: "mark", title: m.label, icon: MARKS.find(([k]) => k === m.kind)?.[2] || "flag", from: shift(d, -7), to: shift(d, 7) < today ? shift(d, 7) : today, mark: d, range: longDate(d) }));
    return [...eras, ...marks].sort((a, b) => (a.to < b.to ? 1 : -1));
  }
  function postcardOf(pc) {
    const list = listNow(), lv = (d) => { const c = checkIn(list, d); return !c.total || !c.done ? 0 : c.perfect ? 4 : Math.max(1, Math.min(3, Math.ceil(c.pct * 3))); };
    const days = postcardDays(pc.from, pc.to, lv, { perfect: (d) => checkIn(list, d).perfect, mark: pc.mark || null });
    const mins = (D.sessions || []).filter((x) => { const d = keyOf(x.t); return d >= pc.from && d <= pc.to; }).reduce((a, x) => a + (x.m || 0), 0);
    const dots = days.filter((x) => x.lvl).length, pf = days.filter((x) => x.pf).length;
    const wins = days.map((x) => D.pages?.[x.d]?.win).filter(Boolean), win = pc.mark ? D.pages?.[pc.mark]?.win || "" : wins[wins.length - 1] || "";
    const stats = [[String(dots), `day${dots === 1 ? "" : "s"} in dots`], ...(pf ? [[String(pf), `perfect day${pf === 1 ? "" : "s"}`]] : []), ...(mins >= 30 ? [[`${fmt(Math.round(mins / 6) / 10)}h`, "verified focus"]] : [])];
    return { ...pc, days, stats, win };
  }
  const shareTracker = () => (D.zoom && byId(D.zoom)) || pinned().map(full).sort((a, b) => b.stats.dots - a.stats.dots)[0]?.tracker || TRACKERS.hours;
  async function cardFor(layout, { format, priv }) {
    const S = await import("./share-card.js"), surf = surfaceNow();
    await document.fonts?.ready?.catch?.(() => {});
    if (layout === "tracker") {
      const t = shareTracker(), th = themeOf(t, surf), others = pinned().filter((x) => x.id !== t.id).map((x) => ({ ...full(x), theme: themeOf(x, surf) }));
      const f = full(t);
      return [S.drawYear({ main: f, others, theme: th, year, format, priv, cap: caption(t, f.stats), top: t.id === "learning" ? topCourse(evsNow(), { ...yearSpan(), names: names() }) : null }), `gradify-${t.id}-${year}.png`, `${t.name} · ${year}`];
    }
    if (layout === "sticker") {
      const t = shareTracker(), v = values(t), f = full(t), lv = levelOf2(t, f), ck = clubFor(t), cl = CLUBS.find(([k]) => k === ck);
      const cells = Array.from({ length: 30 }, (_, k) => ({ lvl: levelOf(t, v.get(keyOf(now() - (29 - k) * DAY)) || 0) }));
      const ar = archetypeNow();
      return [S.drawSticker({ tracker: t, cells, theme: themeOf(t, surf), streak: f.stats.current, title: lv ? levelTitle(lv.level, ck || "").title : "", club: cl ? { name: cl[1], icon: cl[2] } : null, shape: ar.key === "warming" ? "" : ar.name, style: D.share?.sticker === "constellation" ? "constellation" : "grid", bare: !!priv }), `gradify-${t.id}-sticker.png`, `${t.name}: my last 30 days`];
    }
    if (layout === "wrapped") {
      const w = wrappedNow(), th = themeFor(surf === "tinted" ? "paper" : surf, "amber");
      return [S.drawWrapped({ story: w.y, theme: th, year, rows: w.rows.slice(0, 4), shape: w.ar.key === "warming" ? "" : w.ar.name, format, priv }), `my-${year}-in-dots.png`, `My ${year} in dots`];
    }
    if (layout === "life") {
      let rows = pinned().map(full).filter((r) => r.stats.dots); if (!rows.length) rows = pinned().map(full);
      rows = rows.map((r) => ({ ...r, theme: themeOf(r.tracker, surf) }));
      return [S.drawLife({ rows, theme: rows[0]?.theme || themeFor(surf, "indigo"), year, format, priv }), `my-${year}-in-gradify.png`, `My ${year} in Gradify`];
    }
    if (layout === "postcard") { const L0 = postcards(), pc = L0.find((x) => x.key === pcKey) || L0[0]; if (!pc) return null; pcKey = pc.key; return [S.drawPostcard({ card: postcardOf(pc), theme: themeFor(surf === "tinted" ? "paper" : surf, "amber"), format, priv }), `gradify-${pc.kind}-${(pc.mark || pc.from)}.png`, pc.title]; }
    if (layout === "milestone") { const ms = milestone(trackers().map(full)); return ms ? [S.drawMilestone({ ms, theme: themeOf(ms.tracker, surf), year, format, priv }), "gradify-milestone.png", `${ms.n} ${ms.label}`] : null; }
    const th = themeFor(surf, "indigo");
    if (layout === "receipt") return [S.drawReceipt({ receipt: receipt(), theme: th, format, compare: comparison() }), "gradify-lock-in-receipt.png", "My lock-in receipt"];
    if (layout === "month") {
      const r = review(), rows = r.rows.filter((x) => x.tracker.id !== "learning" && x.tracker.id !== "hours").map((x) => ({ ...x, theme: themeOf(x.tracker, surf) }));
      return [S.drawMonth({ review: r, rows, theme: th, format, priv }), `gradify-${r.key}.png`, `${r.name} in Gradify`];
    }
    if (layout === "topics") { const list = mastery(), c = list[Math.min(course, list.length - 1)]; return c ? [S.drawMastery({ m: c, theme: th, format, priv }), "gradify-mastery.png", `${c.name}: ${Math.round(c.pct * 100)}%`] : null; }
    const r = gradeNeeded(D.grade); return r ? [S.drawGrade({ result: r, input: D.grade, theme: th, subject: D.grade.subject, format }), "gradify-grade-needed.png", "Grade needed"] : null;
  }
  // Hide numbers starts on when the card shows a private tracker (period, mood, did I cry)
  function privateByDefault(layout) {
    if (layout === "tracker") return !!shareTracker().sensitive;
    if (layout === "life") return pinned().map(full).filter((r) => r.stats.dots).slice(0, 6).some((r) => r.tracker.sensitive);
    if (layout === "month") return review().rows.filter((x) => x.tracker.id !== "learning" && x.tracker.id !== "hours").slice(0, 4).some((x) => x.tracker.sensitive);
    return false;
  }
  async function openShare(start = null) {
    if (busy) return; busy = true;
    try {
      const S = await import("./share-card.js");
      const L = layouts(), tabDefault = { today: "life", story: D.zoom ? "tracker" : "wrapped", week: "receipt", topics: "topics", grade: "grade" }[D.tab];
      const want = start || tabDefault;
      let layout = L.some((x) => x.k === want) ? want : "tracker", format = S.FORMATS[D.share?.format] ? D.share.format : "story", priv = null, made = null;
      sheet("", (box) => {
        box.classList.add("dt-studio");
        const render = async (focusSel) => {
          const p = priv ?? privateByDefault(layout);
          made = await cardFor(layout, { format, priv: p });
          if (!made) { layout = "tracker"; made = await cardFor(layout, { format, priv: priv ?? privateByDefault(layout) }); }
          // a card from the sample year says so on the image itself, so it can't pass for someone's real year
          if (D.sample && made) { S.stampSample(made[0]); made = [made[0], `sample-${made[1]}`, `${made[2]} (sample)`]; }
          const [c, , ttl] = made, i = L.findIndex((x) => x.k === layout);
          box.innerHTML = `<div class="dt-shotwrap" data-swipe><img class="dt-shot ${layout === "sticker" ? "sticker" : format}" src="${c.toDataURL("image/png")}" alt="${esc(ttl)}" draggable="false">
              <span class="dt-pager" aria-hidden="true">${L.map((x, j) => `<i class="${j === i ? "on" : ""}"></i>`).join("")}</span></div>
            <div class="dt-chips" role="radiogroup" aria-label="Layout">${L.map((x) => `<button type="button" role="radio" aria-checked="${x.k === layout}" data-layout="${x.k}">${x.l}</button>`).join("")}</div>
            <div class="dt-controls">
              ${layout === "postcard" ? `<div class="dt-chips" role="radiogroup" aria-label="Which postcard">${postcards().map((x) => `<button type="button" role="radio" aria-checked="${x.key === pcKey}" data-pc="${esc(x.key)}">${esc(x.title)}</button>`).join("")}</div>` : ""}
              ${layout === "sticker" ? `<p class="dt-sthint">See-through PNG: lay it over a photo or a story.</p>` : ""}<div class="dt-seg sm" role="radiogroup" aria-label="Format" ${layout === "sticker" ? "hidden" : ""}>${Object.entries(S.FORMATS).map(([k, f]) => `<button type="button" role="radio" aria-checked="${k === format}" data-format="${k}">${f.name} ${k === "story" ? "9:16" : "4:5"}</button>`).join("")}</div>
              <div class="dt-chips dt-themes" role="radiogroup" aria-label="Background">${["clean", "obsidian", "paper", "tinted", ...BOARD_THEMES.slice(3)].map((k) => `<button type="button" role="radio" aria-checked="${k === surfaceNow()}" data-surface="${k}"><i style="--a:${SURFACES[k].bg};--c:${SURFACES[k].ink}"></i>${SURFACES[k].name}</button>`).join("")}</div>
              ${layout === "sticker" ? `<div class="dt-seg sm" role="radiogroup" aria-label="Sticker style">${[["grid", "Grid"], ["constellation", "Constellation"]].map(([k, n]) => `<button type="button" role="radio" aria-checked="${(D.share?.sticker === "constellation" ? "constellation" : "grid") === k}" data-sstyle="${k}">${n}</button>`).join("")}</div>
              <label class="dt-switch"><span>Hide stats</span><input type="checkbox" role="switch" data-priv ${p ? "checked" : ""}></label>` : ""}
              ${["receipt", "grade", "sticker"].includes(layout) ? "" : `<label class="dt-switch"><span>Hide numbers</span><input type="checkbox" role="switch" data-priv ${p ? "checked" : ""}></label>`}</div>
            <div class="dt-shotacts"><button type="button" class="dt-btn" data-go-share>${icon("share")}Share</button><button type="button" class="dt-btn soft" data-go-save>${icon("upload")}Save image</button><button type="button" class="dt-x" data-close aria-label="Close">${icon("x")}</button></div>
            <p class="dt-status" role="status">${D.sample ? "Sample year: the card is marked as sample data." : ""}</p>`;
          box.setAttribute("style", el.style.cssText); box.dataset.dark = el.dataset.dark;
          if (focusSel) box.querySelector(focusSel)?.focus();
          wire();
        };
        const go = (k, sel) => { layout = k; priv = null; render(sel || `[data-layout="${k}"]`); };
        const wire = () => {
          box.querySelectorAll("[data-layout]").forEach((b) => b.addEventListener("click", () => go(b.dataset.layout)));
          box.querySelectorAll("[data-format]").forEach((b) => b.addEventListener("click", () => { format = b.dataset.format; D.share = { ...D.share, format }; save(); render(`[data-format="${format}"]`); }));
          box.querySelectorAll("[data-surface]").forEach((b) => b.addEventListener("click", () => { D.surface = b.dataset.surface; save(); paint(); render(`[data-surface="${D.surface}"]`); }));
          box.querySelectorAll("[data-pc]").forEach((b) => b.addEventListener("click", () => { pcKey = b.dataset.pc; render(`[data-pc="${CSS.escape(pcKey)}"]`); }));
          box.querySelectorAll("[data-sstyle]").forEach((b) => b.addEventListener("click", () => { D.share = { ...D.share, sticker: b.dataset.sstyle }; save(); render(`[data-sstyle="${b.dataset.sstyle}"]`); }));
          box.querySelector("[data-priv]")?.addEventListener("change", (e) => { priv = e.target.checked; render("[data-priv]"); });
          // swipe the preview to move between layouts
          const sw = box.querySelector("[data-swipe]"); let x0 = null;
          sw.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
          sw.addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) < 40) return; const i = L.findIndex((x) => x.k === layout), j = Math.max(0, Math.min(L.length - 1, i + (dx < 0 ? 1 : -1))); if (j !== i) go(L[j].k, "[data-swipe]"); });
          sw.tabIndex = 0; sw.setAttribute("aria-label", "Card preview. Use the left and right arrow keys to change layout");
          sw.addEventListener("keydown", (e) => { if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return; e.preventDefault(); const i = L.findIndex((x) => x.k === layout), j = Math.max(0, Math.min(L.length - 1, i + (e.key === "ArrowRight" ? 1 : -1))); if (j !== i) go(L[j].k, "[data-swipe]"); });
          const done = (how) => { const st = box.querySelector(".dt-status"); if (how === "cancelled" || !st) return; st.textContent = D.sample ? `${how === "shared" ? "Shared" : "Saved"}, marked as a sample.` : how === "shared" ? "Shared. Nice year." : "Saved. Nice year."; celebrate(box.querySelector(".dt-shotwrap")); };
          box.querySelector("[data-go-share]").addEventListener("click", async () => done(await S.shareCanvas(made[0], { file: made[1], title: made[2] })));
          box.querySelector("[data-go-save]").addEventListener("click", async () => done(await S.saveCanvas(made[0], made[1])));
        };
        render("[aria-checked=true][data-layout]");
      }, { label: "Share a card" });
    } catch (e) { console.warn("Share card", e); } finally { busy = false; }
  }
  function floatXP(id, gain) {
    const at = el.querySelector(`.dt-checks [data-toggle="${CSS.escape(id)}"], .dt-checks [data-pick="${CSS.escape(id)}"]`) || el.querySelector(`.dt-w [data-zoom="${CSS.escape(id)}"]`) || el.querySelector(".dt-player");
    if (!at) return;
    const f = document.createElement("span"); f.className = "dt-float"; f.textContent = `+${fmt(gain)} XP`; f.setAttribute("aria-hidden", "true");
    (at.closest("li") || at.parentElement).append(f); setTimeout(() => f.remove(), 1200);
  }
  // a small burst of the palette from the card, once it's shared or saved (not with reduced motion)
  function celebrate(at) {
    if (!at || reduced()) return;
    at.classList.remove("yay"); void at.offsetWidth; at.classList.add("yay");
    const hues = Object.values(PALETTE).map((p) => p.hex);
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("i"), a = (i / 14) * Math.PI * 2, r = 90 + (i % 3) * 30;
      s.className = "dt-burst"; s.style.cssText = `--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;background:${hues[i % hues.length]}`;
      at.append(s); setTimeout(() => s.remove(), 900);
    }
  }

  el.addEventListener("click", (e) => {
    const dv = e.target.closest("[data-dayview]");
    if (dv && el.contains(dv)) return openDay(dv.dataset.dayview);
    // a tap on a row with values logs the usual amount (the Pick/Edit pill and the tick open the picker)
    const rw = !e.target.closest("button, a, input") && e.target.closest(".dt-checks li[data-trow]");
    if (rw && el.contains(rw) && !D.sample && !rw.querySelector(".dt-half")) {
      const t = byId(rw.dataset.trow), day = checkDay || keyOf(now());
      if (t && t.kind === "logged" && t.options.length > 1 && !((values(t).get(day) || 0) > 0)) {
        const v = usualOf(t); logDay(t, day, v, { quiet: true }); chime(1);
        return toast(`${t.name}: ${valueLabel(t, v)}. Edit to change it.`, { key: "dt-usual", undo: () => logDay(t, day, 0, { quiet: true }) });
      }
    }
    // a tap anywhere on a check-in row works its tick
    const b = e.target.closest("button") || e.target.closest(".dt-checks li")?.querySelector("button.dt-tick"); if (!b || !el.contains(b)) return;
    const ds = b.dataset;
    if (ds.tab) { D.tab = ds.tab; if (ds.tab === "story") D.zoom = null; save(); paint(); el.querySelector(`[data-tab="${ds.tab}"][role=tab]`)?.focus(); if (b.classList.contains("dt-glimpse")) el.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); }
    else if (ds.aud != null && ds.aid) {
      const t = byId(ds.aid), a = ds.aud;
      soc.setAudience(t.id, a).then(() => { if (a) toast(`${t.name}: ${a === "friends" ? "friends" : "the community"} can see what you post`, { key: "dt-aud" }); else toast(`${t.name} is just you again. Its posts are deleted.`, { key: "dt-aud" }); })
        .catch((err) => toast(err?.message || "Couldn't change that. Try again.", { key: "dt-aud" }));
      paint(); el.querySelector(`[data-aid="${CSS.escape(t.id)}"][data-aud="${a}"]`)?.focus(); }
    else if (ds.post) openPost(byId(ds.post), ds.pday);
    else if (ds.ghost) openGhost(byId(ds.ghost));
    else if (ds.saud != null) {
      const a = ds.saud || "private";
      soc.setStory(a, storyLevels()).then(() => { D.storySync = keyOf(now()); save(); toast(a === "private" ? "Your story is just you again. It's deleted from your profile." : `Your story is on your profile for ${a === "friends" ? "friends" : "the community"}`, { key: "dt-aud" }); })
        .catch((err) => toast(err?.message || "Couldn't change that. Try again.", { key: "dt-aud" }));
      paint(); el.querySelector(`[data-saud="${ds.saud}"]`)?.focus(); }
    else if (ds.half && ds.hid) logHalf(byId(ds.hid), checkDay || keyOf(now()), Number(ds.half));
    else if (ds.floor) logFloor(byId(ds.floor), checkDay || keyOf(now()));
    else if ("lifehappens" in ds) openPause();
    else if ("focus" in ds) openFocus();
    else if (ds.unpause) { const keep = D.pauses || [], p = pauseOn(keep, ds.unpause); if (p) { D.pauses = keep.filter((x) => x !== p); save(); paint(); toast(`${PAUSE_KINDS[p.kind].name} ended`, { key: "dt-pause", undo: () => { D.pauses = [...(D.pauses || []), p]; save(); paint(); } }); } }
    else if ("restday" in ds) { addPause(pauseFor("rest", keyOf(now()), 1)); }
    else if ("burnquiet" in ds) { D.burnQuiet = keyOf(now() + 7 * DAY); save(); paint(); }
    else if ("poster" in ds) openPoster();
    else if ("cmpstack" in ds) { D.cmp = { ...(D.cmp || {}), stack: !D.cmp?.stack }; save(); paint(); el.querySelector("[data-cmpstack]")?.focus(); }
    else if ("capsule" in ds) openCapsule();
    else if ("deadline" in ds) openDeadline();
    else if ("appicons" in ds) openIcons();
    else if ("skills" in ds) openSkills();
    else if (ds.skok || ds.skshaky) { const id = ds.skok || ds.skshaky, ok = !!ds.skok; D.skills = (D.skills || []).map((x) => (x.id === id ? checkSkill(x, ok, { now: now() }) : x)); save(); paint(); const sk = D.skills.find((x) => x.id === id); toast(ok ? `${sk.name}: still got it. Next check-in ${skillLine(sk, now()).split("next ")[1]}.` : `${sk.name}: back to a check-in in three days. That's how it sticks.`, { key: "dt-skill" }); }
    else if ("wrevx" in ds) { const wk = reviewWk(), was = D.revHide; D.revHide = wk; reviewForce = false; save(); paint(); toast("Week in review hidden until next week", { key: "dt-wrev", undo: () => { D.revHide = was; save(); paint(); } }); }
    else if (ds.wrgo) { D.fmode = "solo"; D.fmins = Number(ds.wrgo) || 25; save(); openFocus(); }
    else if ("reset" in ds) openReset();
    else if (ds.bk) { const k = `${checkDay || keyOf(now())}|${ds.bk}`; unfold.has(k) ? unfold.delete(k) : unfold.add(k); paint(); el.querySelector(`[data-bk="${ds.bk}"]`)?.focus(); }
    else if (ds.task) { D.tasks = toggleTask(D.tasks || [], ds.task, now()); save(); paint(); const t = (D.tasks || []).find((x) => x.id === ds.task); if (t?.done) { navigator.vibrate?.(8); if (D.sound !== false) chime(2); handAsk = { from: t.text }; paint(); } el.querySelector(`[data-task="${CSS.escape(ds.task)}"]`)?.focus(); }
    else if (ds.taskdel) { D.tasks = (D.tasks || []).filter((x) => x.id !== ds.taskdel); save(); paint(); }
    else if ("goalnew" in ds) openGoal();
    else if (ds.goaledit) openGoal(ds.goaledit);
    else if ("projnew" in ds) openProject();
    else if (ds.proj) openProject(ds.proj);
    else if (ds.review) openReview(ds.review);
    else if (ds.ref) openRef(ds.ref);
    else if (ds.bp) useBlueprint(ds.bp);
    else if ("bpsave" in ds) saveMyBlueprint();
    else if (ds.mybp) { const bp = (D.myBps || []).find((b) => b.id === ds.mybp); if (bp) useAnyBlueprint(bp); }
    else if (ds.bpshare) shareBlueprint(ds.bpshare);
    else if (ds.bpdel) { const before = D.myBps; D.myBps = (D.myBps || []).filter((b) => b.id !== ds.bpdel); save(); paint(); toast("Blueprint deleted.", { key: "dt-bp", undo: () => { D.myBps = before; save(); paint(); } }); }
    else if ("rmin" in ds) { D.fmins = 15; if (D.rescue?.habit) D.fhabit = D.rescue.habit; save(); openFocus(); }
    else if ("rprep" in ds) openDay(keyOf(now()));
    else if ("rstop" in ds) { D.rescue = null; save(); paint(); toast("Plan off.", { key: "dt-plan" }); }
    else if (ds.vault) exportVault(ds.vault);
    else if ("questdone" in ds) { D.quest = { ...D.quest, done: true }; save(); paint(); toast("Quest done. +50 XP of pride.", { key: "dt-quest" }); }
    else if (ds.cue) openCue(ds.cue);
    else if ("ctxtoday" in ds) openDay(keyOf(now()));
    else if ("palette" in ds) openPalette();
    else if ("library" in ds) openLibrary();
    else if (ds.energy) { const day = keyOf(now()), was = energyToday(D.energy, day); D.energy = was === ds.energy ? null : { day, mode: ds.energy }; save(); paint(); el.querySelector(`[data-energy="${ds.energy}"]`)?.focus();
      if (!was || was !== ds.energy) toast(ds.energy === "low" ? "Low battery: the minimums are the plan today." : ds.energy === "high" ? "High battery: a stretch is waiting under Today." : "Steady it is.", { key: "dt-energy" }); }
    else if ("handok" in ds) { D.handoff = null; save(); paint(); }
    else if ("handno" in ds) { handAsk = null; paint(); }
    else if ("stack" in ds) openStack();
    else if ("tmore" in ds) { toolsOpen = !toolsOpen; paint(); el.querySelector("[data-tmore]")?.focus(); }
    else if ("trim" in ds) { const day = keyOf(now()), c = checkIn(listNow(), day), en = energyToday(D.energy, day), open = energyOrder(chainOrder(c.items, anchors()), en, (x) => !!floorOf(D.floors, x.tracker.id)).filter((x) => !x.done && x.tracker.kind === "logged");
      D.trim = { [day]: open.slice(3).map((x) => x.tracker.id) }; save(); paint(); toast(`Three in view. ${open.length - 3} set aside, no harm done.`, { key: "dt-trim", undo: () => { D.trim = null; save(); paint(); } }); }
    else if ("untrim" in ds) { D.trim = null; save(); paint(); }
    else if (ds.afone || "afall" in ds) { const day = keyOf(now()), fs = findsNow(day).filter((f) => !ds.afone || f.id === ds.afone); for (const f of fs) { const t = byId(f.id); if (t) logDay(t, day, f.value, { quiet: true }); }
      D.afSeen = { [day]: [...(D.afSeen?.[day] || []), ...fs.map((f) => f.id)] }; save(); paint(); chime(2); toast(`Logged ${fs.map((f) => f.name).join(", ")} from your calendar.`, { key: "dt-af" }); }
    else if ("afno" in ds) { const day = keyOf(now()); D.afSeen = { [day]: [...(D.afSeen?.[day] || []), ...findsNow(day).map((f) => f.id)] }; save(); paint(); }
    else if (ds.tfocus) { const t = (D.tasks || []).find((x) => x.id === ds.tfocus); if (t) { focusTask = t; focusProj = t.project || null; const g = goalsNow().find((x) => x.id === t.goal), h = (g?.habits || []).map(byId).find((x) => x && x.kind === "logged" && !x.sensitive); if (h) { D.fhabit = h.id; save(); } openFocus(); } }
    else if ("tmove" in ds) { const day = keyOf(now()), tm = keyOf(now() + DAY), room = MAX_TASKS - tasksOn(D.tasks || [], tm).length, mv = tasksOn(D.tasks || [], day).filter((t) => !t.done).slice(0, Math.max(0, room)).map((t) => t.id);
      if (!mv.length) return toast("Tomorrow's three are full already.", { key: "dt-task" });
      const before = D.tasks; D.tasks = (D.tasks || []).map((t) => (mv.includes(t.id) ? { ...t, day: tm } : t)); save(); paint(); toast(`${mv.length} moved to tomorrow.`, { key: "dt-task", undo: () => { D.tasks = before; save(); paint(); } }); }
    else if ("lexpand" in ds) liveF?.expand();
    else if ("lcancel" in ds) liveF?.cancel();
    else if ("lpause" in ds) liveF?.pause();
    else if ("llap" in ds) liveF?.lap();
    else if ("lfinish" in ds) liveF?.finish();
    else if (ds.wave) { const i = Number(ds.wave); waveAt = waveAt === i ? null : i; paint(); el.querySelector(`[data-wave="${i}"]`)?.focus({ preventScroll: true }); }
    else if (ds.fvol) { fvol = Number(ds.fvol) || 7; waveAt = null; paint(); el.querySelector(`[data-fvol="${fvol}"]`)?.focus(); }
    else if (ds.ingrid) { const [lead, habit] = ds.ingrid.split("|"), x = insightsNow().find((y) => y.lead === lead && y.habit === habit); if (x) { gridHi = { lead, habit, line: x.line }; D.tab = "story"; D.sview = "year"; save(); paint(); el.querySelector(".dt-sview")?.scrollIntoView({ block: "center" }); el.querySelector("[data-hiclear]")?.focus({ preventScroll: true }); } }
    else if ("hiclear" in ds) { gridHi = null; paint(); }
    else if ("wallet" in ds) { D.walletOpen = !D.walletOpen; save(); paint(); el.querySelector("[data-wallet]")?.focus(); }
    else if ("esug" in ds) { const day = keyOf(now()); if (ds.esug) { D.energy = { day, mode: ds.esug }; toast("Low battery: the minimums are the plan today.", { key: "dt-energy" }); } else D.energyNo = day; save(); paint(); el.querySelector("[data-energy]")?.focus(); }
    else if ("handredo" in ds) { D.handoff = null; save(); paint(); el.querySelector("#dt-ha")?.focus(); }
    else if (ds.gcap) { const [gid, d] = ds.gcap.split("|"), g = goalsNow().find((x) => x.id === gid); if (g) openProof(d, { goal: g }); }
    else if (ds.tbring || ds.tsmall || ds.tproj || ds.tdrop || ds.tprojto || "tcancel" in ds) {
      const today = keyOf(now());
      if (ds.tbring) { if (!canAddTask(D.tasks || [], today)) return toast("Today already has three. Finish or drop one first.", { key: "dt-task" }); D.tasks = bringTask(D.tasks || [], ds.tbring, today); save(); paint(); toast("On today's three.", { key: "dt-task" }); }
      else if (ds.tsmall) { smallFor = ds.tsmall; projFor = null; paint(); el.querySelector("[data-tsmallf] input")?.focus(); }
      else if (ds.tproj) { projFor = ds.tproj; smallFor = null; paint(); el.querySelector("[data-tprojto]")?.focus(); }
      else if (ds.tprojto) { const [tid, pid] = ds.tprojto.split("|"), r = taskToMilestone(D.projects || [], D.tasks || [], tid, pid); projFor = null; if (r) { D.projects = r.projects; D.tasks = r.tasks; save(); toast(`Now a milestone of ${(D.projects.find((p) => p.id === pid) || {}).name}.`, { key: "dt-task" }); } paint(); }
      else if ("tcancel" in ds) { projFor = null; smallFor = null; paint(); }
      else { const before = D.tasks || [], gone = before.find((t) => t.id === ds.tdrop); D.tasks = before.filter((t) => t.id !== ds.tdrop); save(); paint(); toast("Dropped. No guilt: it wasn't today's.", { key: "dt-task", undo: () => { D.tasks = [...(D.tasks || []), gone]; save(); paint(); } }); }
    }
    else if ("stretchgo" in ds) { D.fmins = 50; save(); openFocus(); }
    else if (ds.onboard) openOnboard(ds.onboard);
    else if (ds.ctxhide) { const day = keyOf(now()), cur = D.ctxHide?.day === day ? D.ctxHide.keys : []; D.ctxHide = { day, keys: [...new Set([...cur, ds.ctxhide])] }; save(); paint(); toast("Hidden until tomorrow.", { key: "dt-ctxhide", undo: () => { D.ctxHide = { day, keys: cur }; save(); paint(); } }); }
    else if ("ctxmore" in ds) { ctxMore = !ctxMore; paint(); el.querySelector("[data-ctxmore]")?.focus(); }
    else if ("zen" in ds) { D.zen = !D.zen; save(); paint(); el.querySelector("[data-zen]")?.focus(); toast(D.zen ? "Focus mode: just today's habits." : "Everything's back.", { key: "dt-zen" }); }
    else if ("briefok" in ds) { D.briefSeen = keyOf(now()); save(); paint(); }
    else if (ds.capopen) openLetter(ds.capopen);
    else if (ds.cmpmode) { D.cmp = { ...(D.cmp || {}), mode: ds.cmpmode }; save(); paint(); el.querySelector(`[data-cmpmode="${ds.cmpmode}"]`)?.focus(); }
    else if (ds.sview) { D.sview = ds.sview; save(); paint(); el.querySelector(`[data-sview="${ds.sview}"]`)?.focus(); }
    else if (ds.deck != null) { D.deck = ds.deck === "1"; save(); paint(); el.querySelector(`[data-deck="${ds.deck}"]`)?.focus(); }
    else if (ds.folder) { D.deckOpen = D.deckOpen === ds.folder ? null : ds.folder; save(); paint(); el.querySelector(`[data-folder="${ds.folder}"]`)?.focus(); }
    else if (ds.swk) { D.swk = Math.min(0, (D.swk || 0) + Number(ds.swk)); save(); paint(); el.querySelector(`[data-swk="${ds.swk}"]`)?.focus(); }
    else if (ds.lyear) { year = Number(ds.lyear); D.sview = "year"; save(); paint(); el.querySelector("[data-sview=year]")?.focus(); }
    else if (ds.era != null) openEra(ds.era);
    else if ("replay" in ds) replay();
    else if ("wrapped" in ds) openWrapped();
    else if (ds.lineup != null) openLineup();
    else if ("allnotes" in ds) { D.allNotes = !D.allNotes; save(); paint(); }
    else if (ds.zoom != null) { const from = D.zoom; D.zoom = ds.zoom || null; D.tab = "story"; save(); paint(); (D.zoom ? el.querySelector(".dt-back") : el.querySelector(`[data-zoom="${CSS.escape(from || "")}"]`) || el.querySelector("[data-zoom]"))?.focus(); el.querySelector(".dt-view")?.scrollIntoView?.({ block: "nearest" }); }
    else if (ds.quick) openLog(ds.quick);
    else if (ds.firstdone || ds.firstlog) {
      const id = ds.firstdone || ds.firstlog; if (!D.pinned.includes(id)) { D.pinned = [...D.pinned, id]; save(); }
      if (ds.firstdone) logDay(byId(id), keyOf(now()), 1); else openLog(id);
    }
    else if (ds.log) openLog(ds.log, ds.day || null);
    else if (ds.toggle) {
      // ticking sets the day; unticking clears it, or marks it "not done" when another section filled it in
      const id = ds.toggle, day = checkDay || keyOf(now()), t = byId(id), on = (values(t).get(day) || 0) > 0, fed = Object.keys(feedNow()[id]?.[day] || {}).length > 0;
      logDay(t, day, on ? (fed ? NOT_DONE : 0) : (fed && D.logs[id]?.[day] === NOT_DONE ? 0 : 1)); el.querySelector(`[data-toggle="${CSS.escape(ds.toggle)}"]`)?.focus(); }
    else if (ds.pick) { pick = pick === ds.pick ? null : ds.pick; paint(); el.querySelector(pick ? `[data-qid="${CSS.escape(pick)}"]` : `[data-pick="${CSS.escape(ds.pick)}"]`)?.focus(); }
    else if (ds.qv != null && ds.qid) {
      const t = byId(ds.qid), day = checkDay || keyOf(now()), v = Number(ds.qv);
      pick = null; logDay(t, day, v === D.logs[t.id]?.[day] ? 0 : v); el.querySelector(`[data-pick="${CSS.escape(t.id)}"]`)?.focus(); }
    else if (ds.shade) { D.shade = ds.shade === "effort" ? "effort" : "checkins"; save(); paint(); el.querySelector(`[data-shade="${D.shade}"]`)?.focus(); }
    else if ("xp" in ds) openXP();
    else if (ds.cday) { checkDay = ds.cday; pick = null; paint(); el.querySelector(`[data-cday="${ds.cday}"]`)?.focus(); }
    else if (ds.view) { D.view = ds.view; save(); paint(); el.querySelector(`[data-view="${ds.view}"]`)?.focus(); }
    else if (ds.month) { const c = month || { y: new Date(now()).getFullYear(), m: new Date(now()).getMonth() }, d = new Date(c.y, c.m + Number(ds.month), 1); month = { y: d.getFullYear(), m: d.getMonth() }; paint(); el.querySelector(`[data-month="${ds.month}"]`)?.focus(); }
    else if (ds.course != null) { course = Number(ds.course); paint(); el.querySelector(`[data-course="${ds.course}"]`)?.focus(); }
    else if (ds.settings) openSettings(ds.settings);
    else if ("manage" in ds) openManage();
    else if (ds.sample) { setSample(ds.sample === "on"); el.querySelector(ds.sample === "on" ? "[data-sample=off]" : "[data-tab][aria-selected=true]")?.focus(); }
    else if ("new" in ds) openNew();
    else if (ds.year) { year = Number(ds.year); paint(); }
    else if (ds.week != null) { D.week = Number(ds.week); save(); paint(); el.querySelector(`[data-week="${ds.week}"]`)?.focus(); }
    else if ("share" in ds) openShare();
    else if ("shareMonth" in ds) openShare("month");
    else if (ds.monthSeen) { D.monthSeen = ds.monthSeen; save(); paint(); el.querySelector("[data-tab][aria-selected=true]")?.focus(); }
  });
  el.addEventListener("submit", (e) => {
    const ha = e.target.closest("[data-handask]");
    if (ha) { e.preventDefault(); const h = cleanHandoff(ha.elements.h.value, handAsk?.from, now()); handAsk = null; if (h) { D.handoff = h; save(); toast("Saved. It'll be waiting when you're back.", { key: "dt-hand" }); } paint(); return; }
    const sf = e.target.closest("[data-tsmallf]");
    if (sf) { e.preventDefault(); const today = keyOf(now()); if (!canAddTask(D.tasks || [], today)) { toast("Today already has three. Finish or drop one first.", { key: "dt-task" }); return; } D.tasks = bringTask(D.tasks || [], sf.dataset.tsmallf, today, sf.elements.s.value); smallFor = null; save(); paint(); toast("Smaller, and on today's three.", { key: "dt-task" }); return; }
    const f = e.target.closest("[data-taskadd]"); if (!f) return;
    e.preventDefault(); const day = f.dataset.taskadd, text = f.elements.t.value, link = f.elements.link?.value || "";
    if (!canAddTask(D.tasks || [], day)) return toast("Three a day keeps it doable. Finish or remove one first.", { key: "dt-task" });
    try { D.tasks = pruneTasks([...(D.tasks || []), newTask(text, day, { goal: link.startsWith("g:") ? link.slice(2) : null, project: link.startsWith("p:") ? link.slice(2) : null })], now()); save(); paint(); el.querySelector("[data-taskadd] input")?.focus(); }
    catch (err) { toast(err.message, { key: "dt-task" }); }
  });
  el.addEventListener("change", (e) => {
    if (e.target.matches("[data-icsin]")) { importIcs(e.target.files?.[0]); e.target.value = ""; return; }
    if (e.target.matches("[data-vaultpriv]")) { D.vaultPriv = e.target.checked; save(); return; }
    const s2 = e.target.closest("[data-cmp-a], [data-cmp-b]"); if (!s2) return;
    const slot = "cmpA" in s2.dataset ? "a" : "b"; D.cmp = { ...(D.cmp || {}), [slot]: s2.value }; save(); paint(); el.querySelector(`[data-cmp-${slot}]`)?.focus();
  });
  el.addEventListener("input", (e) => {
    const f = e.target.closest("[data-grade-form]"); if (!f) return;
    const fd = new FormData(f); D.grade = { subject: String(fd.get("subject") || "").slice(0, 40), current: fd.get("current"), weight: fd.get("weight"), target: fd.get("target") }; save();
    const out = el.querySelector(".dt-need"); if (out) out.innerHTML = needHtml();
  });
  // ?sample (a link from a video, say) opens the preview, but only for someone with no year of their own yet
  if (!D.sample && !hasOwnData() && new URLSearchParams(location.search).has("sample")) { D.sample = true; save(); }
  // dots sent by other sections (Gradify Fit, the app): repaint when they arrive, here or in another tab
  onDots((f) => { feed = f; if (el.isConnected) paint(); });
  if (!D.sample && !Array.isArray(D.won)) newWins();
  if (!D.sample && !Array.isArray(D.iconsSeen) && hasOwnData()) iconCheck();   // what was already won before trophies existed isn't news
  if (!D.sample && D.freeze?.n) {
    // a paused day is already covered: shields are only spent on real misses, and only real shield days are kept
    const pz = pausedNow(), r = useFreezes(listNow(), { now: now(), freeze: { ...D.freeze, used: frozenNow() } });
    r.freeze.used = r.freeze.used.filter((d) => !pz.has(d) || (D.freeze.used || []).includes(d));
    if (r.saved.length) { D.freeze = r.freeze; save(); setTimeout(() => toast(`A streak shield covered ${r.saved.length === 1 ? "yesterday" : `${r.saved.length} missed days`}. Your ${r.run}-day streak lives on`, { key: "dt-shield" }), 400); }
  }
  mountDock();
  paint();
  // a tap link (an NFC tag, a QR sticker, a Siri Shortcut): journey.html#log=<tracker>. A yes/no habit is logged for
  // today at once, with Undo; a scale opens its sheet (or its dial). Done once, then the address is tidied.
  const tapIn = () => {
    const m = /(?:^#|&)log=([^&]+)/.exec(location.hash); if (!m) return;
    const t = byId(decodeURIComponent(m[1])); history.replaceState(null, "", location.pathname + location.search);
    if (!t || t.kind !== "logged") return toast("That tag points at a habit that isn't here any more.", { key: "dt-tap" });
    D.tab = "today"; save(); paint(); el.scrollIntoView({ block: "start" });
    if (t.options.length === 1) { if ((values(t).get(keyOf(now())) || 0) > 0) toast(`${t.name} is already done today`, { key: "dt-tap" }); else logDay(t, keyOf(now()), 1); }
    else openLog(t.id);
  };
  setTimeout(tapIn, 0); window.addEventListener("hashchange", tapIn);
  // #focus=1 (an open club session on Stream): straight into the focus sheet, then the address is tidied
  const focusIn = () => {
    if (!/(?:^#|&)focus=1\b/.test(location.hash)) return;
    const q = new URLSearchParams(location.hash.slice(1)), until = Number(q.get("until")) || 0, club = (q.get("club") || "").replace(/[^a-z-]/g, "").slice(0, 24);
    history.replaceState(null, "", location.pathname + location.search); if (D.sample) return;
    sessionClub = club && until > Date.now() ? { club, until } : null;
    // a way back to the club you came from, for this visit
    if (club && !document.querySelector(".dt-backc")) { const a = document.createElement("a"); a.className = "dt-backc"; a.href = `/app.html#/community/stream?club=${encodeURIComponent(club)}`; a.innerHTML = `<span aria-hidden="true">←</span> Back to ${esc(CLUBS.find(([k]) => k === club)?.[1] || "the club")}`; el.before(a); }
    D.tab = "today"; save(); paint(); openFocus();
  };
  setTimeout(focusIn, 0); window.addEventListener("hashchange", focusIn);
  const bpIn = () => {
    const m = /(?:^#|&)bp=([A-Za-z0-9_-]+)/.exec(location.hash); if (!m) return;
    history.replaceState(null, "", location.pathname + location.search);
    const bp = decodeBlueprint(m[1]); if (!bp) return toast("That blueprint link didn't come through whole.", { key: "dt-bp" });
    if (D.sample) return toast("Clear the sample year first, then open the link again.", { key: "dt-bp" });
    openSharedBlueprint(bp);
  };
  setTimeout(bpIn, 0); window.addEventListener("hashchange", bpIn);
  // the site's sun/moon switch: a board on "Match the site" follows it
  document.addEventListener("gradify:theme", () => { if (el.isConnected && D.surface === "auto") paint(); });
  // signed in: who sees each habit, and keep a shared story up to date (once a day)
  if (signedIn()) import("./dots-social.js").then(({ createSocial }) => {
    soc = createSocial({ onChange: () => { if (el.isConnected) paint(); } });
    return soc.start().then(() => {
      if (soc.state === "ready" && !D.sample && soc.story !== "private" && D.storySync !== keyOf(now())) soc.syncStory(storyLevels()).then(() => { D.storySync = keyOf(now()); save(); }).catch(() => {});
      // ripples from accountability partners: felt once, here, as well as on the lock screen
      if (soc.state === "ready") soc.db.rpc("dot_pings_take").then(({ data, error }) => {
        if (error || !data?.length || !el.isConnected) return;
        const names = [...new Set(data.map((p) => p.from_name))], h = data.find((p) => p.habit)?.habit;
        navigator.vibrate?.([8, 60, 8, 60, 8]);
        const t = el.querySelector(".dt-today"); if (t && !reduced()) { t.classList.remove("rippled"); void t.offsetWidth; t.classList.add("rippled"); }
        toast(`${names.join(" and ")} sent you a ripple${h ? ` about ${h}` : ""}: still time tonight.`, { key: "dt-ripple" });
      }).catch(() => {});
      briefSoon();
      // the morning brief names friends with a slipstream open
      if (soc.state === "ready" && isMorning(now()) && D.briefSeen !== keyOf(now())) soc.db.rpc("dot_slipstreams").then(({ data }) => { slips = (data || []).map((x) => ({ name: x.name, habit: x.habit })); if (slips.length && el.isConnected) paint(); }).catch(() => {});
    });
  }).catch(() => {});
  return { paint };
}
