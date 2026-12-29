// The Local Skills Exchange on screen (#/exchange; kit/exchange/skills.js; strategy minutes §15). Switched off unless
// LOCAL_EXCHANGE is true in gradify.config.js. Gradify checks the skill, never the person or the event:
//   - your offers and requests are a private list, read by no one else (there is no directory and no search);
//   - "Show a skill" sends evidence (a video link, a photo or file link, a checklist from a second adult) to a Gradify
//     reviewer, who checks it against set criteria; a pass is a signed credential in your wallet;
//   - nothing here arranges, suggests or locates a meeting. Buttons are .pp-btn. Events are consent-gated.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { LOCAL_EXCHANGE } from "../../gradify.config.js";
import { KINDS, CATEGORIES, LEVELS, CRITERIA, EVIDENCE_KINDS, STATUS_LINES, GATE_COPY, exchangeGate, newListing, addListing, removeListing, newSubmission } from "../exchange/skills.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const opts = (list, sel) => list.map(([k, v]) => `<option value="${k}"${k === sel ? " selected" : ""}>${esc(v)}</option>`).join("");
export const exchangeOn = (learner = {}, site = null) => exchangeGate({ flag: LOCAL_EXCHANGE, site, learner }).open;

const SAFETY = `<section class="panel glass sup-card" aria-labelledby="xc-safe"><h2 id="xc-safe" class="sup-h">What this is, and isn't</h2>
  <ul class="ch-list">
    <li>Gradify checks the skill you show. It doesn't check who anyone is, and it doesn't arrange, host or supervise any meeting.</li>
    <li>There's no list of people and no search. What you write below is private to you.</li>
    <li>If you teach or learn with someone, that's your own arrangement and your own responsibility. Meet somewhere public, tell someone where you'll be, and keep your address and contact details to yourself.</li>
    <li>For adults only. Gradify can't check an age, so this relies on you being 18 or over.</li>
  </ul></section>`;

export async function renderExchange(view, c) {
  const learner = c.x.learner || {}, gate = exchangeGate({ flag: LOCAL_EXCHANGE, site: c.site || null, learner });
  const head = `<header class="sup-head"><a class="sup-back" href="#/wallet" aria-label="Back to your wallet">${icon("x")}</a><span class="kicker">${icon("award")}Local Skills Exchange</span></header>`;
  if (gate.why === "off" || gate.why === "child_site" || gate.why === "young") {
    view.innerHTML = `<section class="sup">${head}<p class="sup-sub">${esc(GATE_COPY[gate.why])}</p></section>`; return;
  }
  if (gate.why === "needs_adult") {
    view.innerHTML = `<section class="sup" aria-labelledby="xc-h">${head}<h1 id="xc-h" class="sup-title">Show a practical skill, get it checked.</h1>${SAFETY}
      <form class="panel glass sup-card" data-join><label class="adm-meta"><input type="checkbox" name="adult" required> I'm 18 or over.</label>
        <div class="sup-row">${btn("Go on", 'type="submit"', true)}</div><p class="small muted" data-msg aria-live="polite"></p></form></section>`;
    view.querySelector("[data-join]").addEventListener("submit", async (e) => {
      e.preventDefault(); const msg = view.querySelector("[data-msg]");
      try {
        if (c.store.mode === "cloud") { const { callFunction } = await import("../data/functions.js"); await callFunction(c.store, "skill-check", { action: "join", adult: true, site: c.site || null }, { fallback: "That didn't save. Try again in a moment." }); }
        await c.saveLearner({ exchange: { ...(learner.exchange || {}), adult: true } }); ev_("exchange_joined", {}); c.rerender();
      } catch (err) { msg.textContent = err.message; }
    });
    return;
  }

  const listings = learner.exchange?.listings || [];
  const checks = c.store.mode === "cloud" ? await c.store.db.from("skill_checks").select("id,skill,status,reviewer_note,submitted_at,decided_at").order("submitted_at", { ascending: false }).limit(20).then((r) => r.data || [], () => []) : [];
  const day = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const row = (l) => `<li class="q-item"><div class="q-main"><strong>${esc(l.skill)}</strong><span class="adm-meta">${esc(KINDS[l.kind])} · ${esc(CATEGORIES.find(([k]) => k === l.category)?.[1] || "")} · ${esc(LEVELS.find(([k]) => k === l.level)?.[1] || "")}</span>${l.note ? `<span class="adm-meta">${esc(l.note)}</span>` : ""}</div>${btn("Remove", `data-del="${esc(l.id)}" aria-label="Remove ${esc(l.skill)}"`)}</li>`;
  view.innerHTML = `<section class="sup" aria-labelledby="xc-h">${head}
    <h1 id="xc-h" class="sup-title">Show a practical skill, get it checked.</h1>
    <p class="sup-sub">A Gradify reviewer checks the evidence you send against set criteria. If it's all there, the skill goes in your wallet as a signed credential anyone can check.</p>
    ${SAFETY}
    <section class="panel glass sup-card" aria-labelledby="xc-list"><h2 id="xc-list" class="sup-h">Your private list</h2>
      <p class="adm-meta">Skills you can teach and skills you want to learn. Only you see this.</p>
      ${listings.length ? `<ul class="adm-list">${listings.map(row).join("")}</ul>` : ""}
      <form data-listing><div class="adm-preview">
        <label>I<select class="input" name="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <label>Skill<input class="input" name="skill" maxlength="60" required placeholder="e.g. Replacing a bike inner tube"></label>
        <label>Kind of skill<select class="input" name="category">${opts(CATEGORIES, "other")}</select></label>
        <label>Where you're at<select class="input" name="level">${opts(LEVELS, "beginner")}</select></label>
        <label>A note to yourself (optional)<input class="input" name="note" maxlength="200" placeholder="No contact details or places"></label>
        <div class="sup-row">${btn("Add to my list", 'type="submit"', true)}</div></div><p class="small" data-msg-l aria-live="polite"></p></form></section>
    <section class="panel glass sup-card" aria-labelledby="xc-show"><h2 id="xc-show" class="sup-h">Show a skill</h2>
      ${c.store.mode !== "cloud" ? `<p class="adm-meta">Sign in to send evidence to a reviewer.</p>` : `
      <p class="adm-meta">The reviewer checks these, in order to say yes:</p><ul class="ch-list">${CRITERIA.map((k) => `<li>${esc(k.text)}</li>`).join("")}</ul>
      <form data-submit><div class="adm-preview">
        <label>Skill<input class="input" name="skill" maxlength="60" required list="xc-skills" placeholder="Which skill are you showing?"><datalist id="xc-skills">${listings.filter((l) => l.kind === "offer").map((l) => `<option value="${esc(l.skill)}">`).join("")}</datalist></label>
        <label>What you did and how<textarea class="input" name="account" rows="4" maxlength="600" required placeholder="The steps, in your own words, and why you did them that way."></textarea></label>
        <label>${esc(EVIDENCE_KINDS.video)}: a link (https)<input class="input" name="video" type="url" placeholder="https://"></label>
        <label>${esc(EVIDENCE_KINDS.artifact)}: a link (https)<input class="input" name="artifact" type="url" placeholder="https://"></label>
        <fieldset><legend class="adm-meta">Optional: a second adult watched and ticked these off (first name only)</legend>
          <label>First name<input class="input" name="peer" maxlength="60"></label>
          ${CRITERIA.map((k) => `<label class="adm-meta"><input type="checkbox" name="met" value="${k.id}"> ${esc(k.text)}</label>`).join("")}</fieldset>
        <label class="adm-meta"><input type="checkbox" name="consent"> No one else can be identified in this evidence, or they've agreed to it.</label>
        <div class="sup-row">${btn("Send for review", 'type="submit"', true)}</div></div><p class="small" data-msg-s aria-live="polite"></p></form>`}
    </section>
    ${checks.length ? `<section class="panel glass sup-card" aria-labelledby="xc-st"><h2 id="xc-st" class="sup-h">Sent for review</h2><ul class="adm-list">${checks.map((k) => `<li class="q-item"><div class="q-main"><strong>${esc(k.skill)}</strong><span class="adm-meta">${esc(STATUS_LINES[k.status] || "")} · ${day(k.submitted_at)}</span>${k.reviewer_note ? `<span class="adm-meta">${esc(k.reviewer_note)}</span>` : ""}</div>${k.status === "verified" ? `<a class="btn btn-ghost pp-btn" href="#/wallet">Open wallet</a>` : ""}</li>`).join("")}</ul></section>` : ""}
  </section>`;

  const root = view.firstElementChild;
  root.querySelector("[data-listing]").addEventListener("submit", async (e) => {
    e.preventDefault(); const r = newListing(Object.fromEntries(new FormData(e.target)));
    if (r.error) { root.querySelector("[data-msg-l]").textContent = r.error; return; }
    const next = addListing(listings, r.listing); c.x.learner = { ...learner, exchange: { ...(learner.exchange || {}), listings: next } };
    await c.saveLearner({ exchange: c.x.learner.exchange }); haptic("saved"); ev_("exchange_listing_added", { kind: r.listing.kind }); c.rerender();
  });
  root.addEventListener("click", async (e) => {
    const d = e.target.closest("[data-del]"); if (!d) return;
    const ex = { ...(learner.exchange || {}), listings: removeListing(listings, d.dataset.del) }; c.x.learner = { ...learner, exchange: ex }; await c.saveLearner({ exchange: ex }); c.rerender();
  });
  root.querySelector("[data-submit]")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target), msg = root.querySelector("[data-msg-s]"), b = e.target.querySelector("button[type=submit]");
    const items = [];
    if (f.get("video")) items.push({ kind: "video", url: f.get("video") });
    if (f.get("artifact")) items.push({ kind: "artifact", url: f.get("artifact") });
    if (f.get("peer")) items.push({ kind: "checklist", name: f.get("peer"), met: f.getAll("met") });
    const r = newSubmission({ skill: f.get("skill"), account: f.get("account"), items, consentOthers: f.get("consent") === "on" });
    if (r.error) { msg.textContent = r.error; return; }
    b.disabled = true;
    try {
      const { callFunction } = await import("../data/functions.js");
      await callFunction(c.store, "skill-check", { action: "submit", submission: r.submission, site: c.site || null }, { fallback: "That didn't send. Try again in a moment." });
      haptic("saved"); ev_("skill_submitted", { items: r.submission.items.length }); c.rerender();
    } catch (err) { msg.textContent = err.message; b.disabled = false; }
  });
}
