// The spine on screen (docs/STRATEGY-BUILD-PLAN.md batch 5; strategy minutes §14, §19, §23, §24):
//   #/cards    the Primary Card Stack: one full-screen card, one action, one Start button and a tiny wallet preview.
//              Swipe up (or the handle, or ↑) for the stack of other cards; down to return. Cards are earned.
//   #/wallet   wallet v0, private: the Living Competency Profile, the latest artifact, Proof of Growth, the Season
//              Calendar and Seasons, the Compass and the Direction question, and one-click Proof links.
//   the card selector: a round button, bottom right, from session 3 (kit/cards/registry.js selectorState).
// Silent capture: nothing here says "saved!". Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated.
import { esc } from "../core/text.js";
import { art } from "../ui/art.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { CARDS, cardById, cardStates, selectorState, primaryOf, stackOrder } from "../cards/registry.js";
import { evidenceFrom, latestArtifact, livingProfile, proofOfGrowth, growthSpark, weekReview, proofSnapshot, PROOF_FIELDS } from "../wallet/evidence.js";
import { seasonNow, PRESETS, newSeason, endSeason, endFallow, examSuggestion, seasonCalendar, bounds } from "../wallet/seasons.js";
import { compass, direction } from "../wallet/compass.js";
import { qrSvg } from "../wallet/qr.js";
import { momentum } from "../game/self.js";
import { weatherPattern, wellbeingEarned, todayWord, alterToday } from "../cards/wellbeing/index.js";
import { board } from "../cards/habits/starter.js";
import { adminView } from "../cards/life_admin/index.js";
import { hoursByDay, fitnessEarned, recovery } from "../cards/fitness/index.js";
import { evidenceHtml, credentialsHtml, wireCredentials, gradeChip } from "./record-views.js";
import { gradeOf } from "../wallet/grade.js";
import { insightFor, insightAskHtml, wireInsight, pausedHtml, resumed } from "./state-views.js";
import { isPaused } from "../intel/state.js";
import { slotsOf } from "../game/studio.js";
import { companion } from "../game/companion.js";
import { pinToday, lastWin } from "../game/delight.js";
import { careerContext } from "./career-views.js";
import { screenParam, keepOnly } from "../ui/card-screens.js";

const ev_ = (n, p) => globalThis.gradifyConsent?.event(n, p);
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false, attrs = "") => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}" ${attrs}>${label}</a>`;
const fmtDay = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** What the cards and wallet need, from what the app already loads. */
export function spineContext({ s, m = null, profile, learner, events = [], reviews = [] }) {
  const sessions = (s.acts || []).filter((a) => a.kind === "session" && !a.detail?.practice && a.detail?.cards > 0).length;
  const c = learner.cards || {}, seasons = learner.seasons || [];
  const load = loadSignals({ s, profile, reviews });
  const states = cardStates({ sessions, added: c.added || [], assigned: c.assigned || [], course: learner.welcome?.focus || null,
    load: { fitness: fitnessEarned(load), wellbeing: wellbeingEarned(load) }, record: { qualifications: (learner.quals || []).length > 0 }, using: (learner.admin?.tasks || []).length ? ["life_admin"] : [] });
  const sn = seasonNow(seasons);
  const primary = primaryOf(states, { chosen: c.primary || null, season: sn.kind === "season" ? sn.season.card : null });
  const ev = evidenceFrom({ docs: s.docs || [], cards: s.cards || [], activity: s.acts || [], events });
  const dl = (m?.deadlines || []).map((d) => ({ title: d.title, days: Math.round((Date.parse(`${d.day}T12:00`) - Date.parse(`${m.today}T12:00`)) / 864e5) })).filter((d) => d.days >= 0).sort((a, b) => a.days - b.days)[0] || null;
  return { s, m, profile, learner, sessions, states, seasons, sn, primary, ev, deadline: dl, lastUsed: c.lastUsed || {}, load };
}
const dk = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
/** Study load from what the learner already has (never a diagnosis): long days, late nights, runs of days, the exam. */
export function loadSignals({ s, profile = {}, reviews = [], now = Date.now() }) {
  const hours = hoursByDay(reviews.map((r) => ({ at: r.at || r.reviewed_at || r.created_at })), { now });
  const days = new Set(Object.keys(s.byDay || {}));
  let streakDays = 0; for (let i = 0; i < 30 && days.has(dk(now - i * 864e5)); i++) streakDays++;
  const late = new Set((s.acts || []).map((a) => new Date(Date.parse(a.at || a.created_at))).filter((d) => now - d < 7 * 864e5 && (d.getHours() >= 23 || d.getHours() < 3)).map((d) => dk(+d)));
  const examIn = profile.exam_date ? Math.round((Date.parse(`${profile.exam_date}T12:00`) - Date.parse(`${dk(now)}T12:00`)) / 864e5) : null;
  return { longestDayH: Math.max(0, ...Object.values(hours)), todayH: hours[dk(now)] || 0, longDay: (hours[dk(now)] || 0) >= 4, lateNights: late.size, streakDays, examIn };
}

// ---------- the card selector ----------
export function updateFab(x) {
  const sel = selectorState(x.states, { sessions: x.sessions, deadline: x.deadline });
  let fab = document.querySelector(".card-fab");
  if (!sel.show) { fab?.remove(); return; }
  if (!fab) { fab = document.createElement("a"); fab.className = "card-fab"; fab.href = "#/cards"; document.body.append(fab); fab.addEventListener("click", () => haptic("swipe")); }
  fab.setAttribute("aria-label", `Your cards${sel.badge ? `: ${sel.badge}` : sel.dot ? ": a new card is ready" : ""}`);
  fab.innerHTML = `<span class="card-fab-card" aria-hidden="true">${icon(sel.icon)}</span>${sel.dot ? '<i class="card-fab-dot" aria-hidden="true"></i>' : ""}${sel.badge ? `<span class="card-fab-badge">${esc(sel.badge)}</span>` : ""}`;
}

// a card's one action today (each card's own module; a card never reaches into another's folder)
async function faceOf(id, x) {
  const c = cardById(id); if (!c?.module) return null;
  const mod = await c.module(), top = x.m?.prio?.items?.[0];
  const academic = x.learner.academic || {};
  const wb = x.learner.wellbeing || {}, alter = alterToday(wb);
  if (id === "habits") { const b = board(x.learner.habits || {}, { alter: Boolean(alter) }).filter((h) => h.on); return mod.todayFace({ due: b.filter((h) => !h.done).length, done: b.filter((h) => h.done).length }); }
  if (id === "wellbeing") return mod.todayFace({ word: todayWord(wb), alter });
  if (id === "fitness") return mod.todayFace({ rec: recovery({ today: { hours: x.load?.todayH || 0, drop: null }, examIn: x.load?.examIn ?? null }) });
  if (id === "life_admin") return mod.todayFace({ view: adminView(x.learner.admin || {}) });
  if (id === "career") return mod.todayFace(await careerContext(x));
  if (id === "compliance") return mod.todayFace({ cards: x.learner.work?.cards || [] });
  if (id === "qualifications") return mod.todayFace({ quals: x.learner.quals || [], deadline: x.deadline, offering: academic.offering?.name || null });
  return mod.todayFace({
    top: top ? { title: top.title, mins: top.mins, href: top.href, why: top.why } : null, due: x.s.due?.length || 0, cards: x.s.cards?.length || 0,
    offering: academic.offering?.name || null, deadline: x.deadline,
  });
}

const spark = (bits) => `<span class="mini-spark" aria-hidden="true">${bits.map((b) => `<i class="${b ? "on" : ""}"></i>`).join("")}</span>`;
const walletPreview = (x) => {
  const last = latestArtifact(x.ev), mo = momentum(Object.keys(x.s.byDay || {}));
  return `<a class="pcard-wallet" href="#/wallet"><span>${last ? `${icon(last.type === "pack_completed" ? "book" : "check")}<span class="truncate">${esc(last.title)}</span>` : `${icon("wallet") || icon("star")}<span>Your wallet</span>`}</span>${spark(mo.spark)}<span class="sr-only">${esc(mo.line || "")}</span></a>`;
};

// ---------- the Studio's widget slots under a card (kit/game/studio.js; none unless the learner picks some) ----------
/** Up to three small widgets the learner chose for this card in the Studio. */
export function slotsHtml(x, cardId) {
  const ids = slotsOf(x.learner.studio || {}, cardId); if (!ids.length) return "";
  const days14 = Object.keys(x.s.byDay || {}).filter((d) => Date.parse(`${d}T12:00`) > Date.now() - 14 * 864e5).length;
  const one = (id) => {
    if (id === "momentum") { const mo = momentum(Object.keys(x.s.byDay || {})); return [icon("sparkles"), `${mo.n} of ${mo.of} days`, "#/progress"]; }
    if (id === "deadline") return [icon("calendar"), x.deadline ? `${x.deadline.days} ${x.deadline.days === 1 ? "day" : "days"}: ${x.deadline.title}` : "No dates yet", "#/plan"];
    if (id === "latest") { const l = latestArtifact(x.ev); return [icon("wallet") || icon("star"), l ? l.title : "Nothing yet", "#/wallet"]; }
    if (id === "companion") return [icon("sun"), companion({ ...(x.load || {}), days14 }).line, "#/wellbeing"];
    if (id === "pin") return [icon("flag"), pinToday(x.learner.delight || {}) || "Pin today's one thing", "#/studio/small?pin"];
    if (id === "win") return [icon("award"), lastWin(x.learner.delight || {})?.text || "Save a win", "#/studio/small?win"];
    return null;
  };
  return `<div class="pcard-slots">${ids.map(one).filter(Boolean).map(([ic, t, href]) => `<a class="pcard-slot" href="${href}">${ic}<span class="truncate">${esc(t)}</span></a>`).join("")}</div>`;
}
const lookOf = (x, id, colour) => { const l = x.learner.studio?.cards?.[id] || {}; return { colour: l.colour || colour, pat: l.pattern && l.pattern !== "plain" ? ` pat-${l.pattern}` : "" }; };

// a drawing for each card, in the style of the lesson diagrams (kit/ui/art.js): large on the primary card, small on each card in the stack
const CARD_ART = { learn: "course", wallet: "medal", qualifications: "certificate", habits: "streak", life_admin: "plan", wellbeing: "sun", career: "business", fitness: "dumbbell", compliance: "shield", fallow: "moon" };
const heroArt = (id) => `<div class="pcard-art" aria-hidden="true">${art(CARD_ART[id] || "lesson")}</div>`;
const miniArt = (id) => `<span class="scard-art" aria-hidden="true">${art(CARD_ART[id] || "lesson")}</span>`;

// ---------- #/cards: the Primary Card Stack ----------
export async function renderCards(view, ctx) {
  const x = ctx.x, order = stackOrder(x.states, { primary: x.primary, lastUsed: x.lastUsed }), pc = cardById(x.primary);
  const fallow = x.sn.kind === "fallow";
  const f = fallow ? null : await faceOf(x.primary, x);
  const offer = examSuggestion({ examDate: x.profile.exam_date || null, seasons: x.seasons, primary: x.primary });
  const seasonLine = x.sn.kind === "season" ? `${esc(x.sn.season.name)} · week ${x.sn.week} of ${x.sn.of}` : "";
  const primaryHtml = fallow
    ? `<article class="pcard fallow" style="--card:#64748b" aria-labelledby="pc-h">${heroArt("fallow")}<span class="pcard-kicker">${icon("moon")}Fallow</span>
        <h1 id="pc-h">${esc(x.sn.season.name)} is done. The daily loop is resting.</h1>
        <p class="pcard-why">Nothing is asked of you for ${x.sn.daysLeft === 1 ? "another day" : `${x.sn.daysLeft} more days`}. Your wallet keeps everything you did.</p>
        <div class="pp-actions">${link("Open your wallet", "#/wallet", true)}${btn("I'm ready again", "data-ready")}${link("Start a new season", "#/wallet#seasons")}</div></article>`
    : `<article class="pcard${lookOf(x, pc.id, pc.colour).pat}" style="--card:${lookOf(x, pc.id, pc.colour).colour}" aria-labelledby="pc-h">${heroArt(pc.id)}<span class="pcard-kicker">${icon(pc.icon)}${esc(pc.name)}${seasonLine ? ` · ${seasonLine}` : ""}</span>
        <h1 id="pc-h">${esc(f.action)}</h1>${f.why ? `<p class="pcard-why">${esc(f.why)}</p>` : ""}
        <div class="pp-actions">${link(esc(f.cta), f.href, true, 'data-start')}</div>
        ${offer ? `<p class="pcard-offer">${esc(offer.line)} ${btn("Start exam season", "data-exam-season")}</p>` : ""}
        ${slotsHtml(x, pc.id)}${walletPreview(x)}</article>`;
  const list = order.filter((c) => !c.primary).map((c) => {
    const m = cardById(c.id), dim = c.untouched || c.status === "coming_soon" || c.status === "locked";
    const paused = c.status === "active" && isPaused(x.learner.cards?.paused, c.id) ? x.learner.cards.paused[c.id] : null;
    const body = paused ? pausedHtml(c.id, paused) : c.status === "active" ? `<div class="pp-actions"><a class="btn btn-ghost pp-btn" href="#/cards" data-face="${c.id}">Open</a>${btn("Make primary", `data-primary="${c.id}"`)}</div>`
      : c.status === "available" ? `<p>${esc(c.prompt || "")}</p><div class="pp-actions">${btn("Add card", `data-add="${c.id}"`, true)}</div>`
      : c.status === "coming_soon" ? `<form class="scard-wait" data-wait="${c.id}"><label><span class="sr-only">Email for ${esc(c.name)}</span><input type="email" name="e" placeholder="Email me when it opens" autocomplete="email" required></label>${`<button class="btn btn-ghost pp-btn" type="submit">Tell me</button>`}</form>`
      : `<p class="small muted">${m.trigger.kind === "record" ? "Opens once you've added a qualification." : `Opens after ${m.trigger.count || 5} review sessions.`}</p>`;
    return `<article class="scard ${dim || paused ? "dim" : ""} st-${c.status}${lookOf(x, c.id, c.colour).pat}" style="--card:${lookOf(x, c.id, c.colour).colour}" aria-labelledby="sc-${c.id}">${miniArt(c.id)}<div class="scard-top"><span class="scard-ic" aria-hidden="true">${icon(c.icon)}</span><h2 id="sc-${c.id}">${esc(c.name)}</h2><span class="scard-st">${{ active: "", available: "New", coming_soon: "Coming soon", locked: "Locked" }[c.status]}</span></div>${body}</article>`;
  }).join("");
  view.innerHTML = `<section class="cstack" data-open="false">
    ${primaryHtml}
    <button type="button" class="cstack-handle" aria-expanded="false" aria-controls="cstack-list">${icon("chevron-up") || "⌃"}<span>Your cards</span></button>
    <div class="cstack-list" id="cstack-list" hidden>${list}
      <p class="small muted cstack-note">${x.states.filter((s) => s.status === "active").length === 1 ? "More coming as you progress." : "Swipe down to go back to your primary card."}</p></div>
  </section>`;
  haptic("home");
  wireCards(view, ctx);
}

function wireCards(view, ctx) {
  const root = view.querySelector(".cstack"), list = root.querySelector(".cstack-list"), handle = root.querySelector(".cstack-handle");
  const open = (on) => { if ((root.dataset.open === "true") === on) return; root.dataset.open = String(on); list.hidden = !on; handle.setAttribute("aria-expanded", String(on)); haptic("swipe"); if (on) list.querySelector("button, a, input")?.focus({ preventScroll: true }); };
  handle.addEventListener("click", () => open(root.dataset.open !== "true"));
  let y0 = null;
  root.addEventListener("pointerdown", (e) => { if (!e.target.closest("input, textarea")) y0 = e.clientY; });
  root.addEventListener("pointerup", (e) => { if (y0 == null) return; const dy = e.clientY - y0; y0 = null; if (dy < -50) open(true); else if (dy > 50 && scrollY < 10) open(false); });
  root.addEventListener("keydown", (e) => { if (e.target.closest("input, textarea")) return; if (e.key === "ArrowUp") { open(true); e.preventDefault(); } else if (e.key === "ArrowDown" && root.dataset.open === "true") { open(false); e.preventDefault(); } });
  const saveCards = async (patch) => { const cur = ctx.x.learner.cards || {}; await ctx.saveLearner({ cards: { ...cur, ...patch } }); };
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    if (t.matches("[data-start]")) { haptic("start"); ev_("primary_card_start", { card: ctx.x.primary }); await saveCards({ lastUsed: { ...ctx.x.lastUsed, [ctx.x.primary]: Date.now() } }); }
    else if (t.matches("[data-add]")) { haptic("saved"); const id = t.dataset.add; await saveCards({ added: [...new Set([...(ctx.x.learner.cards?.added || []), id])] }); ev_("card_added", { card: id }); ctx.rerender(); }
    else if (t.matches("[data-primary]")) { haptic("saved"); await saveCards({ primary: t.dataset.primary }); ev_("primary_card_set", { card: t.dataset.primary }); ctx.rerender(); }
    else if (t.matches("[data-face]")) { e.preventDefault(); const f = await faceOf(t.dataset.face, ctx.x); await saveCards({ lastUsed: { ...ctx.x.lastUsed, [t.dataset.face]: Date.now() } }); location.href = f.href; }
    else if (t.matches("[data-exam-season]")) { const o = examSuggestion({ examDate: ctx.x.profile.exam_date, seasons: ctx.x.seasons }); if (o) { if (ctx.x.primary !== "learn") await saveCards({ primary: "learn" }); haptic("milestone"); await ctx.saveLearner({ seasons: [...ctx.x.seasons, o.season] }); ev_("season_started", { preset: "exam" }); ctx.rerender(); } }
    else if (t.matches("[data-ready]")) { await readyAgain(ctx); }
    else if (t.matches("[data-resume]")) { haptic("saved"); await ctx.saveLearner({ cards: resumed(ctx.x.learner.cards, t.dataset.resume) }); ev_("card_resumed", { card: t.dataset.resume }); ctx.rerender(); }
  });
  root.querySelectorAll("[data-wait]").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault(); const id = form.dataset.wait, email = form.querySelector("input").value;
    try { const { joinWaitlist } = await import("../data/waitlist.js"); const msg = await joinWaitlist(email, `Gradify ${cardById(id).name} card`); form.outerHTML = `<p class="small">${esc(msg)}</p>`; ev_("card_waitlist", { card: id }); }
    catch (err) { ctx.toast(esc(err.message)); }
  }));
}

async function readyAgain(ctx) {
  const sn = ctx.x.sn; if (sn.kind !== "fallow") return;
  haptic("restart");
  await ctx.saveLearner({ seasons: ctx.x.seasons.map((s) => (s.id === sn.season.id ? endFallow(s) : s)) });
  await ctx.setFallow?.(null);
  ev_("fallow_ended", {});
  ctx.rerender();
}

// ---------- #/wallet ----------
const sparkSvg = (vals) => {
  const pts = vals.map((v, i) => (v == null ? null : [i * (100 / Math.max(1, vals.length - 1)), 36 - v * 32])).filter(Boolean);
  if (pts.length < 2) return "";
  return `<svg class="pog-spark" viewBox="-2 0 104 40" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
};

export async function renderWallet(view, ctx) {
  const x = ctx.x, reviews = ctx.reviews || [], subject = x.learner.welcome?.focus || null;
  const prof = livingProfile({ ev: x.ev, reviews, subject }), pog = proofOfGrowth(reviews), last = latestArtifact(x.ev);
  const wk = weekReview({ ev: x.ev, reviews }), memory = x.learner.compass || [];
  const ins = insightFor(x, reviews), comp = compass(wk, { memory, weather: weatherOf(x), insight: ins }), q = direction(wk, { weeksActive: weeksActive(x.s.byDay) });
  const answered = memory.find((m) => m.week === wk.from);
  const cal = seasonCalendar(x.seasons);
  const links = ctx.store.mode === "cloud" ? await ctx.store.db.from("proof_links").select("token,title,fields,created_at,expires_at,revoked_at,views").order("created_at", { ascending: false }).limit(20).then((r) => r.data || [], () => []) : [];
  const live = links.filter((l) => !l.revoked_at && Date.parse(l.expires_at) > Date.now());
  const creds = await credentialsHtml(ctx);
  view.innerHTML = `<section class="wallet">
    <span class="kicker lo-kicker">${icon("lock")}Your wallet · private</span>
    <h1>What your record shows</h1>
    <p class="sub">Everything here is worked out from what you've done, and kept private. Nothing is shared unless you make a link.</p>
    <div class="wallet-grid">
      <article class="panel glass w-profile" aria-labelledby="w-prof"><h2 id="w-prof">Living profile</h2>
        <p class="w-big">${prof ? esc(prof) : "This fills in on its own as you make packs and review them."}</p>${prof ? `<p>${gradeChip("self")} <span class="small muted">Flashcard recall you rated, and packs you made</span></p>` : ""}</article>
      <article class="panel glass" aria-labelledby="w-pog"><h2 id="w-pog">Proof of Growth</h2>
        ${pog ? `<p class="w-big">${esc(pog.line)}</p>` : `<p class="sub">When your accuracy has clearly gone up against your own past, it shows here. It never shows a drop as a comparison.</p>`}
        ${sparkSvg(growthSpark(reviews))}${pog ? `<p>${gradeChip("self")} <span class="small muted">From flashcard recall you rated</span></p>` : ""}</article>
      <article class="panel glass" aria-labelledby="w-last"><h2 id="w-last">Latest</h2>
        ${last ? `<p><b>${esc(last.title)}</b><br><span class="small muted">${last.type === "pack_completed" ? `Study pack · ${last.metrics.items} ${last.metrics.items === 1 ? "card" : "cards"}${last.metrics.checked ? " · checked" : ""}` : last.type === "skill_verified" ? "Practical skill, checked by a Gradify reviewer" : `Review session · ${last.metrics.items} answers · ${Math.round((last.metrics.accuracy || 0) * 100)}%`} · ${new Date(last.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></p><p>${gradeChip(gradeOf(last))}</p>` : `<p class="sub">Your first pack or review session appears here.</p>`}</article>
      <article class="panel glass w-compass" aria-labelledby="w-comp"><h2 id="w-comp">${icon("compass") || icon("sparkles")} Compass</h2>
        ${comp ? `<p class="w-big">${esc(comp.line)}</p>${insightAskHtml(comp)}` : ""}
        ${q ? `<form class="w-dir" data-dir><label><span>${esc(q)}</span><textarea name="a" rows="2" maxlength="280" placeholder="One sentence is enough. Or ignore it.">${answered ? esc(answered.a) : ""}</textarea></label><div class="pp-actions"><button class="btn btn-ghost pp-btn" type="submit">${answered ? "Update" : "Keep it"}</button></div></form>` : ""}</article>
    </div>
    ${evidenceHtml(x, ctx.attempts || [], ctx.names || {})}
    ${seasonsHtml(x, cal)}
    ${creds}
    ${proofHtml(ctx, live)}
  </section>`;
  { const sc = screenParam(), sec = view.firstElementChild;
    if (sc === "evidence") keepOnly(sec, (el) => el.matches(".w-evidence, .lo-kicker"));
    else if (sc === "seasons") keepOnly(sec, (el) => el.matches(".w-seasons, .lo-kicker"));
    else if (sc === "sharing") keepOnly(sec, (el) => el.matches(".w-proof, .w-cred, .lo-kicker"));
    else keepOnly(sec, (el) => !el.matches(".w-evidence, .w-seasons, .w-proof, .w-cred")); }
  wireWallet(view, ctx, { wk, q, live }); wireCredentials(view, ctx); if (comp?.kind === "insight") wireInsight(view, ins, ctx);
  // a learner who signed in before the ledger existed: their history becomes evidence once (silently)
  if (ctx.store.mode === "cloud") { try { if (!localStorage.getItem("gradify.backfilled")) { await ctx.store.backfillEvidence?.(); localStorage.setItem("gradify.backfilled", "1"); } } catch { /* next time */ } }
}

const weeksActive = (byDay = {}) => { let n = 0; for (let w = 0; w < 12; w++) { const has = Object.keys(byDay).some((d) => { const t = Date.parse(`${d}T12:00`), age = (Date.now() - t) / 864e5; return age >= w * 7 && age < (w + 1) * 7; }); if (!has) break; n++; } return n; };

function seasonsHtml(x, cal) {
  const sn = x.sn, year = new Date().getFullYear();
  const now = sn.kind === "season" ? `<p class="w-big">${esc(sn.season.name)}: week ${sn.week} of ${sn.of}, ${sn.daysLeft} ${sn.daysLeft === 1 ? "day" : "days"} to go.</p><div class="pp-actions">${btn("End this season", `data-end-season="${esc(sn.season.id)}"`)}</div>`
    : sn.kind === "fallow" ? `<p class="w-big">Fallow after ${esc(sn.season.name)}. The daily loop is resting.</p><div class="pp-actions">${btn("I'm ready again", "data-ready")}</div>`
    : `<p class="sub">A Season is a stretch you choose to focus on. Afterwards comes a Fallow: two weeks where the app asks nothing of you.</p>`;
  return `<article class="panel glass w-seasons" id="seasons" aria-labelledby="w-sea"><h2 id="w-sea">Seasons</h2>
    ${now}
    ${sn.kind !== "season" ? `<form class="w-season-new" data-season-new>
      <div class="pp-actions" role="group" aria-label="Start a season">${PRESETS.map((p) => btn(`${esc(p.name)} <small>${p.weeks < 13 ? `${p.weeks} weeks` : "3 months"}</small>`, `data-preset="${p.id}"`)).join("")}</div>
      <div class="w-season-own"><label><span>Or name your own</span><input name="name" maxlength="60" placeholder="e.g. Driving test"></label><label><span>Weeks</span><input name="weeks" type="number" min="1" max="52" value="6"></label><button class="btn btn-ghost pp-btn" type="submit">Start</button></div></form>` : ""}
    <div class="season-cal" aria-label="Your ${year}">${["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((mm) => `<span>${mm}</span>`).join("")}
      <div class="season-bar">${cal.map((b) => `<i class="${b.kind}" style="left:${b.startPct.toFixed(2)}%;width:${Math.max(0.6, b.widthPct).toFixed(2)}%" title="${esc(b.name)}: ${fmtDay(b.from)} to ${fmtDay(b.to)}"></i>`).join("")}</div></div>
    <ul class="sr-only">${cal.map((b) => `<li>${esc(b.name)}: ${fmtDay(b.from)} to ${fmtDay(b.to)}</li>`).join("")}</ul>
  </article>`;
}

function proofHtml(ctx, live) {
  if (ctx.store.mode !== "cloud") return `<article class="panel glass w-proof" aria-labelledby="w-proof-h"><h2 id="w-proof-h">Share my progress</h2><p class="sub">Sign in to make a Proof page: a clean link and QR code showing only what you pick, that you can switch off any time.</p>${link("Sign in", "#/account")}</article>`;
  return `<article class="panel glass w-proof" aria-labelledby="w-proof-h"><h2 id="w-proof-h">Share my progress</h2>
    <p class="sub">A Proof page is a clean link and QR code, no login needed. You pick what's on it, it expires, and you can switch it off. It shows what your Gradify record says, with how each part was proven. For something anyone can check cryptographically, make a signed credential above.</p>
    <form class="w-proof-new" data-proof-new>
      <fieldset><legend>Show</legend>${PROOF_FIELDS.map((f, i) => `<label class="w-check"><input type="checkbox" name="f" value="${f.id}" ${(f.id === "assessed" ? (ctx.attempts || []).length > 0 : i < 3) ? "checked" : ""}><span><b>${esc(f.label)}</b><em>${esc(f.hint)}</em></span></label>`).join("")}</fieldset>
      <div class="w-season-own"><label><span>Title</span><input name="title" maxlength="120" value="My progress"></label><label><span>Expires after</span><select name="days"><option value="7">1 week</option><option value="30" selected>30 days</option><option value="90">90 days</option></select></label></div>
      <div class="pp-actions"><button class="btn btn-primary pp-btn" type="submit">Make the link</button></div>
    </form>
    <div class="w-proof-made" aria-live="polite"></div>
    ${live.length ? `<h3 class="w-sub">Live links</h3><ul class="w-links">${live.map((l) => `<li><span><b>${esc(l.title)}</b><span class="small muted">${l.fields.length} ${l.fields.length === 1 ? "field" : "fields"} · until ${new Date(l.expires_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · opened ${l.views} ${l.views === 1 ? "time" : "times"}</span></span><span class="pp-actions">${btn("Copy", `data-copy="${esc(l.token)}"`)}${btn("Switch off", `data-revoke="${esc(l.token)}"`)}</span></li>`).join("")}</ul>` : ""}
  </article>`;
}
export const proofUrl = (token) => new URL(`/proof.html#t=${encodeURIComponent(token)}`, location.origin).href;

function wireWallet(view, ctx, { wk, q }) {
  const x = ctx.x;
  view.querySelector("[data-dir]")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const a = e.target.querySelector("textarea").value.trim(); if (!a) return;
    const memory = [{ week: wk.from, q, a: a.slice(0, 280), at: Date.now() }, ...(x.learner.compass || []).filter((m) => m.week !== wk.from)].slice(0, 12);
    await ctx.saveLearner({ compass: memory }); haptic("saved"); ev_("direction_answered", {});
    e.target.querySelector("button").textContent = "Update";
  });
  const start = async (season, preset) => { haptic("milestone"); await ctx.saveLearner({ seasons: [...x.seasons, season] }); await ctx.setFallow?.(null); ev_("season_started", { preset }); ctx.rerender(); };
  view.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => { const p = PRESETS.find((y) => y.id === b.dataset.preset); start(newSeason(p), p.id); }));
  view.querySelector("[data-season-new]")?.addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.target); if (!String(f.get("name")).trim()) { e.target.querySelector("[name=name]").focus(); return; } start(newSeason({ name: f.get("name"), weeks: f.get("weeks"), card: "learn" }), "own"); });
  view.querySelector("[data-end-season]")?.addEventListener("click", async (e) => {
    const id = e.target.closest("[data-end-season]").dataset.endSeason, ended = x.seasons.map((s) => (s.id === id ? endSeason(s) : s));
    await ctx.saveLearner({ seasons: ended }); const s = ended.find((y) => y.id === id); await ctx.setFallow?.(bounds(s).fallowEnd); haptic("winddown"); ev_("season_ended", {}); ctx.rerender();
  });
  view.querySelector("[data-ready]")?.addEventListener("click", () => readyAgain(ctx));
  const made = view.querySelector(".w-proof-made");
  view.querySelector("[data-proof-new]")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target), fields = f.getAll("f");
    if (!fields.length) { made.innerHTML = `<p class="small">Pick at least one thing to show.</p>`; return; }
    const snapshot = proofSnapshot({ ev: x.ev, reviews: ctx.reviews || [], attempts: ctx.attempts || [], names: ctx.names || {}, subject: x.learner.welcome?.focus || null }, fields);
    const b = e.target.querySelector("button[type=submit]"); b.disabled = true;
    try {
      const { data, error } = await ctx.store.db.rpc("create_proof", { p_title: String(f.get("title") || ""), p_fields: fields, p_snapshot: snapshot, p_days: Number(f.get("days")) });
      if (error || !data?.ok) throw new Error(data?.reason === "too many" ? "You have 20 live links. Switch one off first." : "The Proof page couldn't be made just now. Try again in a moment.");
      const url = proofUrl(data.token);
      made.innerHTML = `<div class="w-qr">${qrSvg(url, { label: "QR code for your Proof page", size: 168 })}<div><p><a href="${esc(url)}" target="_blank" rel="noopener">Open your Proof page</a></p><div class="pp-actions">${btn("Copy link", `data-copy="${esc(data.token)}"`, true)}</div><p class="small muted">Anyone with the link can see it until ${new Date(data.expires_at).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}.</p></div></div>`;
      haptic("saved"); ev_("proof_link_created", { fields: fields.length, days: Number(f.get("days")) });
    } catch (err) { made.innerHTML = `<p class="small">${esc(err.message)}</p>`; }
    b.disabled = false;
  });
  view.querySelector(".w-proof")?.addEventListener("click", async (e) => {
    const c = e.target.closest("[data-copy]"), r = e.target.closest("[data-revoke]");
    if (c) { try { await navigator.clipboard.writeText(proofUrl(c.dataset.copy)); c.textContent = "Copied"; haptic("correct"); } catch { ctx.toast(esc(proofUrl(c.dataset.copy))); } }
    if (r) { r.disabled = true; await ctx.store.db.rpc("revoke_proof", { p_token: r.dataset.revoke }); haptic("swipe"); ev_("proof_link_revoked", {}); r.closest("li")?.remove(); }
  });
}

// the days with learning past 10pm, for the Weather Report's pattern
const lateDays = (acts = []) => new Set(acts.map((a) => new Date(Date.parse(a.at || a.created_at))).filter((d) => d.getHours() >= 22).map((d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`));
const weatherOf = (x) => weatherPattern(x.learner.wellbeing || {}, { late: lateDays(x.s.acts) });
/** Today, Sunday evening: the Compass in one line (the wallet has it all week). */
export function compassCardHtml(x, reviews, insight = null) {
  const c = compass(weekReview({ ev: x.ev, reviews }), { memory: x.learner.compass || [], weather: weatherOf(x), insight });
  if (!c) return "";
  return `<aside class="daily compass-card"><span class="ten-win-ico" aria-hidden="true">${icon("compass") || icon("sparkles")}</span><div><b>This week</b><span class="small">${esc(c.line)}</span>${insightAskHtml(c)}</div>${link("Open your wallet", "#/wallet")}</aside>`;
}
export const CARD_IDS = CARDS.map((c) => c.id);
