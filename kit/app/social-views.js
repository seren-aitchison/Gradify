// The optional social layer and the Learn swipe feed (docs/STRATEGY-BUILD-PLAN.md batch 8; strategy minutes,
// "social without the scoreboard"). Everything here is off until switched on, and Anonymous is the default.
//   #/social         visibility: the spectrum (one tap), per-card rules in Selective, name, mask, who can ask
//   #/id             your Gradify ID: mask, a one-time code (QR and link), the check pattern, a fresh code
//   #/connect/<code> someone's ID: a preview (name and mask only) and a request they must accept
//   #/people         connections and requests, props to give (effort tags, no counts), props received (48h), Shield
//   #/circles        5–10 people, one shared bar, dissolves at the goal; your own share only if you ask
//   #/proof-of-day   one thing from today's wallet, an optional photo, for connections only, gone in 48h
//   #/swipe          a feed that ends: 10 items or 5 minutes, course questions marked, a wrong answer goes deeper
// No ranking, no counts of props or of connections shown to others, no directory, no search. Shield is on every surface: one tap hides a
// person, a prop, a post or a circle for good, and the other side is never told.
// Sites for children (JuniorGradify) don't show the social layer. Buttons are .pp-btn (44px, 15px, 12px corners).
// Events are consent-gated and carry no names, codes or content.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { currentSite } from "../core/site.js";
import { qrSvg } from "../wallet/qr.js";
import { social } from "../data/social.js";
import { maskSvg, newMask, cleanMask, fingerprintSvg, COLOURS, PATTERNS, SHAPES, SYMBOLS } from "../social/mask.js";
import { MODES, MODE_ORDER, STATUSES, PROP_TAGS, GOALS, SHARE_CARDS, childSite, canPost, proofCaption, reasonText, circleBar, ago } from "../social/rules.js";
import { lessonItems, packItems, buildDeck, confirmFor, optionsOf, atEnd, swipeSummary, ENDPOINT } from "../learning/swipe.js";
import { parseNotes } from "../course/notes.js";
import { markQuestion } from "../assess/questions.js";
import { makeAttempt } from "../assess/attempts.js";
import { confirmDestructive } from "../ui/overlay.js";
import { toastLine } from "../ui/feedback.js";   // their status lines go to the one toast

const ev_ = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (ic, title, sub, back = "#/social") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const shieldBtn = (kind, ref, what) => `<button type="button" class="btn btn-ghost pp-btn soc-shield" data-shield="${kind}" data-ref="${esc(ref)}" aria-label="Shield: hide ${esc(what)} for good">${icon("shield")}Shield</button>`;
const who = (p, size = 40) => `<span class="soc-who">${maskSvg(p.mask, { size, label: p.name || "Mask" })}<strong>${esc(p.name || "Someone")}</strong></span>`;
const blocked = (view, title, line) => { view.innerHTML = `<section class="sup">${head("people", title, "", "#/cards")}<p class="sup-note">${esc(line)}</p><a class="btn btn-primary pp-btn" href="#/account">Sign in</a></section>`; };
const reply = (el, r, okText) => { el.textContent = r?.ok === false ? reasonText(r.reason) : okText; };

/** Shield on any surface: confirm in words, then hide the thing for good. The other side is never told. */
function wireShield(root, S, after) {
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-shield]"); if (!b) return;
    const kind = b.dataset.shield, what = { person: "this person: no more requests, props or posts from them, and you'll be disconnected", prop: "this prop", post: "this post", circle: "this circle: you'll leave it" }[kind];
    if (!(await confirmDestructive({ title: `Shield ${what}?`, body: "They won't be told.", confirm: "Shield" }))) return;
    b.disabled = true;
    const r = await S.shield(kind, b.dataset.ref);
    haptic("swipe"); ev_("shield_used", { kind });
    if (r?.ok !== false) { b.closest("[data-item]")?.remove(); after?.(); }
    else b.disabled = false;
  });
}

// the social layer needs an account; children's sites never show it
function gate(view, c, title) {
  if (childSite(currentSite()) || childSite(c.x.profile?.site)) { blocked(view, title, "This part of Gradify isn't available here."); return false; }
  if (c.store.mode !== "cloud") { blocked(view, title, "Connecting with people needs an account. Everything else works without one, and solo is the full version of Gradify."); return false; }
  return true;
}

// ---------- #/social ----------
export async function renderSocial(view, c) {
  if (!gate(view, c, "Visibility")) return;
  const S = social(c.store), me = await S.me();
  let p = me?.profile ? { ...me.profile, mask: cleanMask(me.profile.mask) } : { mode: "anonymous", status: "closed", name: "", mask: newMask(), rules: {}, age_ok: false, policy: false };
  const draw = () => {
    const on = p.mode !== "anonymous";
    root.innerHTML = `${head("lock", "Visibility", "", "#/cards")}
      <h1 id="soc-h" class="sup-title">${esc(MODES[p.mode].line)}</h1>
      <p class="sup-sub">Gradify works fully on your own. Connecting is optional, and nothing here ranks anyone: no follower counts, no prop counts, no public profiles, no search.</p>
      <div class="soc-spectrum" role="radiogroup" aria-label="Who can see you">
        ${MODE_ORDER.map((k) => `<button type="button" role="radio" aria-checked="${p.mode === k}" class="soc-mode${p.mode === k ? " is-on" : ""}" data-mode="${k}"><strong>${esc(MODES[k].label)}</strong><span>${esc(MODES[k].detail)}</span></button>`).join("")}
      </div>
      ${on ? `<article class="panel glass sup-card">
        <h2 class="sup-h">${icon("badge")}How people see you</h2>
        <div class="soc-maskrow">${maskSvg(p.mask, { size: 88, label: p.name || "Your mask" })}
          <label class="soc-field">Display name<input class="input" name="name" maxlength="30" autocomplete="nickname" value="${esc(p.name)}" placeholder="Not your full name, unless you want it"></label></div>
        <div class="soc-maskpick">
          ${[["colour", COLOURS, "Colour"], ["pattern", PATTERNS, "Pattern"], ["shape", SHAPES, "Shape"], ["symbol", SYMBOLS, "Symbol"]].map(([k, o, l]) => `<label class="soc-field">${l}<select class="input" name="${k}">${Object.keys(o).map((v) => `<option value="${v}"${p.mask[k] === v ? " selected" : ""}>${esc(typeof o[v] === "string" && !o[v].startsWith("#") ? o[v] : v[0].toUpperCase() + v.slice(1))}</option>`).join("")}</select></label>`).join("")}
        </div>
        ${btn(`${icon("refresh")}Roll a new mask`, "data-roll")}
        <fieldset class="soc-status"><legend class="sup-sub">Who can ask to connect with your Gradify ID</legend>
          ${Object.entries(STATUSES).map(([k, s]) => `<label class="sup-check"><input type="radio" name="status" value="${k}"${p.status === k ? " checked" : ""}><span><strong>${esc(s.label)}</strong>: ${esc(s.line)}</span></label>`).join("")}
        </fieldset>
        ${p.mode === "selective" ? `<fieldset class="soc-rules"><legend class="sup-sub">Cards your connections can see in Proof of Day</legend>
          ${Object.entries(SHARE_CARDS).map(([k, l]) => `<label class="sup-check"><input type="checkbox" name="rule" value="${k}"${p.rules?.[k] === "connections" ? " checked" : ""}>${esc(l)}</label>`).join("")}</fieldset>` : ""}
        ${p.mode === "selective" || p.mode === "public" ? `<fieldset class="soc-age"><legend class="sup-sub">Before you post anything</legend>
          <label class="sup-check"><input type="checkbox" name="age_ok"${p.age_ok ? " checked" : ""}>I'm 16 or over</label>
          <label class="sup-check"><input type="checkbox" name="policy"${p.policy ? " checked" : ""}>I agree to the <a href="/community-policy.html" target="_blank" rel="noopener">community policy</a></label></fieldset>` : ""}
      </article>` : `<p class="sup-note">${icon("lock")} Anonymous: no profile, no Gradify ID, nothing to find. You can change this at any time.</p>`}
      <div class="sup-row">${btn("Save", "data-save", true)}${on && me?.profile && me.profile.mode !== "anonymous" ? `<a class="btn btn-ghost pp-btn" href="#/id">${icon("qr")}Your Gradify ID</a><a class="btn btn-ghost pp-btn" href="#/people">${icon("people")}People</a><a class="btn btn-ghost pp-btn" href="#/circles">${icon("compare")}Circles</a>` : ""}</div>
      `;
  };
  const read = () => {
    const f = root;
    const v = (n) => f.querySelector(`[name="${n}"]`);
    if (v("name")) p.name = v("name").value.trim();
    for (const k of ["colour", "pattern", "shape", "symbol"]) if (v(k)) p.mask[k] = v(k).value;
    const st = f.querySelector('[name="status"]:checked'); if (st) p.status = st.value;
    if (p.mode === "selective") p.rules = Object.fromEntries([...f.querySelectorAll('[name="rule"]')].filter((i) => i.checked).map((i) => [i.value, "connections"]));
    if (v("age_ok")) p.age_ok = v("age_ok").checked;
    if (v("policy")) p.policy = v("policy").checked;
  };
  // one root for the screen, redrawn inside, so its listeners stay attached
  view.innerHTML = `<section class="sup soc" aria-labelledby="soc-h"></section>`;
  const root = view.firstElementChild;
  draw();
  root.addEventListener("click", async (e) => {
    const m = e.target.closest("[data-mode]");
    if (m) { read(); p.mode = m.dataset.mode; if (p.mode !== "anonymous" && p.status === "closed" && !me?.profile) p.status = "open"; draw(); haptic("tap"); return; }
    if (e.target.closest("[data-roll]")) { read(); p.mask = newMask(); draw(); return; }
    if (e.target.closest("[data-save]")) {
      read();
      const r = await S.save(p), t = toastLine();
      if (r?.ok === false) { t.textContent = reasonText(r.reason); return; }
      p = { ...p, ...r, mask: cleanMask(r?.mask || p.mask) };
      ev_(me?.profile ? "social_mode_set" : "social_enabled", { mode: p.mode });
      haptic("success"); c.toast?.(p.mode === "anonymous" ? "Anonymous. Everything stays yours." : "Saved."); c.rerender?.();
    }
  });
  root.addEventListener("change", (e) => { if (e.target.matches("select")) { read(); const svg = root.querySelector(".soc-maskrow svg"); if (svg) svg.outerHTML = maskSvg(p.mask, { size: 88, label: p.name || "Your mask" }); } });
}

// ---------- #/id ----------
export async function renderId(view, c) {
  if (!gate(view, c, "Gradify ID")) return;
  const S = social(c.store), me = await S.me(), p = me?.profile;
  if (!p || p.mode === "anonymous") { blocked(view, "Gradify ID", "You're anonymous, so there's no Gradify ID. Choose a private profile or more under Visibility to make one."); view.querySelector(".sup").insertAdjacentHTML("beforeend", `<a class="btn btn-primary pp-btn" href="#/social">Visibility</a>`); return; }
  let tok = null;
  const link = () => new URL(`/app.html#/connect/${encodeURIComponent(tok.token)}`, location.origin).href;
  const draw = () => {
    view.innerHTML = `<section class="sup soc" aria-labelledby="id-h">
      ${head("qr", "Gradify ID", "A door, not a window: there's no directory and no search. Someone can only ask to connect if you give them this code, and you accept.")}
      <h1 id="id-h" class="sup-title">${esc(p.name)}</h1>
      <article class="panel glass sup-card soc-idcard">
        <div class="soc-idtop">${maskSvg(p.mask, { size: 72, label: p.name })}<div><strong>${esc(p.name)}</strong><span class="adm-meta">${esc(STATUSES[p.status].label)}: ${esc(STATUSES[p.status].line)}</span></div></div>
        ${tok?.ok === false ? `<p class="sup-note">${esc(reasonText(tok.reason))}${tok.reason === "closed" ? ' <a href="#/social">Change who can ask</a>.' : ""}</p>` : tok ? `
          <div class="soc-qr">${qrSvg(link(), { label: "Your Gradify ID code", size: 220 })}</div>
          <div class="soc-check">${fingerprintSvg(tok.token)}<span class="adm-meta">Check pattern: if you're together, the other screen should show the same one.</span></div>
          <p class="adm-meta">Works once, until ${new Date(tok.expires_at).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })}. A fresh code retires this one.</p>
          <div class="sup-row">${btn(`${icon("share")}Share code`, "data-share", true)}${btn(`${icon("refresh")}Fresh code`, "data-fresh")}</div>` : ""}
      </article>
      <p class="sup-sub">${me.connections ? `${me.connections} connection${me.connections === 1 ? "" : "s"}.` : "No connections yet."}${me.incoming ? ` <a href="#/people">${me.incoming} waiting for you</a>.` : ""}</p>
    </section>`;
  };
  tok = await S.token(); if (tok?.ok !== false) ev_("gradify_id_shown", {});
  draw();
  view.firstElementChild.addEventListener("click", async (e) => {
    if (e.target.closest("[data-fresh]")) { tok = await S.token(); draw(); haptic("tap"); return; }
    if (e.target.closest("[data-share]")) {
      const url = link();
      try { if (navigator.share) await navigator.share({ title: "Connect on Gradify", url }); else { await navigator.clipboard.writeText(url); c.toast?.("Link copied. It works once."); } } catch { /* cancelled */ }
    }
  });
}

// ---------- #/connect/<code> ----------
export async function renderConnect(view, c, code) {
  if (!gate(view, c, "Connect")) return;
  const S = social(c.store), token = decodeURIComponent(code || ""), pv = token ? await S.preview(token) : { ok: false, reason: "expired" };
  view.innerHTML = `<section class="sup soc" aria-labelledby="cn-h">
    ${head("people", "Connect", "", "#/people")}
    ${pv?.ok === false ? `<h1 id="cn-h" class="sup-title">${esc(reasonText(pv.reason))}</h1>` : pv.mine ? `<h1 id="cn-h" class="sup-title">This is your own code.</h1>` : `
      <h1 id="cn-h" class="sup-title">Connect with ${esc(pv.name)}?</h1>
      <article class="panel glass sup-card"><div class="soc-idtop">${maskSvg(pv.mask, { size: 72, label: pv.name })}<div><strong>${esc(pv.name)}</strong><span class="adm-meta">${esc(STATUSES[pv.status]?.label || "")}</span></div></div>
        <div class="soc-check">${fingerprintSvg(token)}<span class="adm-meta">If you're together, check this matches the pattern on their screen.</span></div>
        <p class="sup-sub">They'll see your name and mask, and decide. Nothing else about either of you is shared. Connected people can give each other props and see Proof of Day if they've switched it on.</p>
        <div class="sup-row">${btn("Ask to connect", "data-ask", true)}<a class="btn btn-ghost pp-btn" href="#/today">Not now</a></div>
        </article>`}
  </section>`;
  view.firstElementChild.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-ask]"); if (!b) return;
    b.disabled = true;
    const r = await S.request(token), t = toastLine();
    if (r?.reason === "anonymous") { t.innerHTML = `${esc(reasonText(r.reason))} <a href="#/social">Visibility</a>`; b.disabled = false; return; }
    reply(t, r, "Asked. They'll see it next time they open Gradify."); ev_("connect_requested", { ok: r?.ok !== false });
    if (r?.ok !== false) haptic("success"); else b.disabled = false;
  });
}

// ---------- #/people ----------
export async function renderPeople(view, c) {
  if (!gate(view, c, "People")) return;
  const S = social(c.store), [me, people, props] = await Promise.all([S.me(), S.connections(), S.props()]);
  if (!me?.profile || me.profile.mode === "anonymous") { blocked(view, "People", "You're anonymous. Choose a private profile or more under Visibility to connect with people."); view.querySelector(".sup").insertAdjacentHTML("beforeend", `<a class="btn btn-primary pp-btn" href="#/social">Visibility</a>`); return; }
  const by = (s) => people.filter((x) => x.state === s);
  const propFor = (x) => `<details class="sup-more soc-give"><summary>${icon("heart")}Give a prop</summary>
    <div class="soc-tags">${Object.entries(PROP_TAGS).map(([k, t]) => btn(esc(t.label), `data-prop="${k}" data-to="${esc(x.id)}"`)).join("")}</div>
    <label class="sup-check"><input type="checkbox" data-reveal="${esc(x.id)}">Show them it was me</label></details>`;
  view.innerHTML = `<section class="sup soc" aria-labelledby="pp-h">
    ${head("people", "People", "Props are for effort, not results. Nobody sees how many anyone has, and they fade after 48 hours.")}
    <h1 id="pp-h" class="sup-title">${by("connected").length ? `${by("connected").length} connection${by("connected").length === 1 ? "" : "s"}` : "Nobody yet, and that's fine."}</h1>
    ${props.length ? `<article class="panel glass sup-card"><h2 class="sup-h">${icon("heart")}For you</h2><ul class="adm-list">${props.map((p) => `<li class="soc-row" data-item>
      <span class="soc-prop">${esc(PROP_TAGS[p.tag]?.label || "Prop")}</span><span class="adm-body">${p.from ? `From ${esc(p.from.name)}` : "From one of your people"} ${esc(PROP_TAGS[p.tag]?.line || "")}<span class="adm-meta">${esc(ago(p.at))}</span></span>${shieldBtn("prop", p.id, "this prop")}</li>`).join("")}</ul></article>` : ""}
    ${by("incoming").length ? `<article class="panel glass sup-card"><h2 class="sup-h">${icon("bell")}Asking to connect</h2><ul class="adm-list">${by("incoming").map((x) => `<li class="soc-row" data-item>${who(x)}
      <span class="sup-row">${btn("Accept", `data-accept="${esc(x.id)}"`, true)}${btn("Decline", `data-decline="${esc(x.id)}"`)}${shieldBtn("person", x.id, x.name)}</span></li>`).join("")}</ul></article>` : ""}
    ${by("connected").length ? `<ul class="adm-list">${by("connected").map((x) => `<li class="soc-row soc-person" data-item>${who(x)}<span class="sup-row">${btn("Remove", `data-remove="${esc(x.id)}" aria-label="Remove ${esc(x.name)}"`)}${shieldBtn("person", x.id, x.name)}</span>${propFor(x)}</li>`).join("")}</ul>` : `<p class="sup-note">Share your <a href="#/id">Gradify ID</a> with someone you know. They ask, you accept.</p>`}
    ${by("outgoing").length ? `<details class="sup-more"><summary>Waiting for them (${by("outgoing").length} of 10)</summary><ul class="adm-list">${by("outgoing").map((x) => `<li class="soc-row" data-item>${who(x, 32)}${btn("Cancel", `data-remove="${esc(x.id)}"`)}</li>`).join("")}</ul></details>` : ""}
    <div class="sup-row"><a class="btn btn-ghost pp-btn" href="#/id">${icon("qr")}Your Gradify ID</a><a class="btn btn-ghost pp-btn" href="#/circles">${icon("compare")}Circles</a>${by("connected").length ? `<a class="btn btn-ghost pp-btn" href="#/proof-of-day">${icon("sun")}Proof of Day</a>` : ""}</div>
  </section>`;
  const root = view.firstElementChild, t = toastLine();
  wireShield(root, S);
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-accept],[data-decline],[data-remove],[data-prop]"); if (!b) return;
    b.disabled = true;
    if (b.dataset.accept || b.dataset.decline) {
      const yes = Boolean(b.dataset.accept); await S.answer(b.dataset.accept || b.dataset.decline, yes);
      ev_("connect_answered", { accepted: yes }); haptic(yes ? "success" : "tap"); c.rerender?.(); return;
    }
    if (b.dataset.remove) { if (!(await confirmDestructive({ title: "Remove this connection?", body: "They won't be told.", confirm: "Remove" }))) { b.disabled = false; return; } await S.remove(b.dataset.remove); b.closest("[data-item]")?.remove(); return; }
    const to = b.dataset.to, reveal = root.querySelector(`[data-reveal="${CSS.escape(to)}"]`)?.checked;
    const r = await S.giveProp(to, b.dataset.prop, reveal);
    // the server always answers ok to a prop (so nobody can probe who blocks them): one prop a day per person
    t.textContent = r?.ok === false ? reasonText(r.reason) : `Sent: ${PROP_TAGS[b.dataset.prop].label}.`;
    ev_("prop_given", { tag: b.dataset.prop, reveal: Boolean(reveal) }); haptic("success");
    b.closest(".soc-give")?.removeAttribute("open");
  });
}

// ---------- #/circles ----------
export async function renderCircles(view, c, id) {
  if (!gate(view, c, "Circles")) return;
  const S = social(c.store);
  if (id) return renderCircle(view, c, S, id);
  const list = await S.circles();
  view.innerHTML = `<section class="sup soc" aria-labelledby="ci-h">
    ${head("compare", "Circles", "5 to 10 people, one shared goal, one bar. Nobody's number is shown, and when the goal is met the circle dissolves.")}
    <h1 id="ci-h" class="sup-title">${list.length ? "Your circles" : "Do something together, then let it go."}</h1>
    ${list.length ? `<ul class="adm-list">${list.map((x) => `<li class="soc-row"><a class="soc-link" href="#/circles/${esc(x.id)}"><strong>${esc(x.name)}</strong><span class="adm-meta">${esc(GOALS[x.goal]?.unit(x.target) || "")} · ${x.members} ${x.members === 1 ? "person" : "people"}${x.dissolved_at ? " · done" : ""}</span></a></li>`).join("")}</ul>` : ""}
    <form class="panel glass sup-card" data-create>
      <h2 class="sup-h">${icon("sparkles")}Start a circle</h2>
      <label class="soc-field">Name<input class="input" name="name" maxlength="40" required placeholder="Mock exam fortnight"></label>
      <label class="soc-field">Goal<select class="input" name="goal">${Object.entries(GOALS).map(([k, g]) => `<option value="${k}">${esc(g.label)}</option>`).join("")}</select></label>
      <p class="adm-meta" data-goal-line>${esc(GOALS.study_days.line)}</p>
      <div class="sup-row"><label class="soc-field">Together, reach<input class="input" name="target" type="number" min="3" max="1000" value="20" inputmode="numeric"></label>
        <label class="soc-field">Within (days)<input class="input" name="days" type="number" min="1" max="60" value="14" inputmode="numeric"></label></div>
      ${btn("Start it", 'type="submit"', true)}
    </form>
    <form class="panel glass sup-card" data-join><h2 class="sup-h">${icon("link")}Join with a code</h2>
      <div class="sup-row"><input class="input" name="code" maxlength="12" autocapitalize="characters" autocomplete="off" placeholder="Circle code" aria-label="Circle code" required>${btn("Join", 'type="submit"', true)}</div></form>
  </section>`;
  const root = view.firstElementChild, t = toastLine();
  { const want = new URLSearchParams(location.hash.split("?")[1] || "").get("goal"); // Fitness links here with ?goal=workouts
    if (want && GOALS[want]) { const sel = root.querySelector('[name="goal"]'); sel.value = want; root.querySelector("[data-goal-line]").textContent = GOALS[want].line; if (want === "workouts") { root.querySelector('[name="target"]').value = 12; root.querySelector('[name="name"]').placeholder = "Gym crew, this fortnight"; } } }
  root.querySelector('[name="goal"]').addEventListener("change", (e) => { root.querySelector("[data-goal-line]").textContent = GOALS[e.target.value].line; });
  root.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    const r = e.target.matches("[data-create]") ? await S.circleCreate(String(f.get("name")), String(f.get("goal")), Number(f.get("target")), Number(f.get("days"))) : await S.circleJoin(String(f.get("code")).trim());
    if (r?.ok === false) { t.textContent = reasonText(r.reason); return; }
    ev_(e.target.matches("[data-create]") ? "circle_created" : "circle_joined", {}); haptic("success");
    location.hash = `#/circles/${r.id}`;
  });
}
async function renderCircle(view, c, S, id) {
  const v = await S.circle(id);
  if (v?.ok === false) { blocked(view, "Circles", reasonText(v.reason)); return; }
  const bar = circleBar(v), compare = sessionStorage.getItem(`circle-compare:${id}`) === "1";
  view.innerHTML = `<section class="sup soc" aria-labelledby="cv-h">
    ${head("compare", "Circle", "", "#/circles")}
    <h1 id="cv-h" class="sup-title">${esc(v.name)}</h1>
    <article class="panel glass sup-card${bar.done ? " is-done" : ""}">
      <div class="soc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${bar.pct}" aria-label="Shared progress"><i style="width:${bar.pct}%"></i></div>
      <p class="sup-sub">${esc(bar.line)}</p>
      <p class="adm-meta">${esc(GOALS[v.goal]?.line || "")}</p>
      <label class="sup-check"><input type="checkbox" data-compare${compare ? " checked" : ""}>Compare with Circle: show me my own part (only you see it)</label>
      ${compare ? `<p class="sup-note">You've added ${esc(GOALS[v.goal]?.unit(v.mine) || v.mine)}. Every bit counts the same.</p>` : ""}
    </article>
    <ul class="soc-members" aria-label="Members">${v.members.map((m) => `<li data-item>${who(m, 32)}</li>`).join("")}</ul>
    ${bar.done ? "" : `<p class="sup-sub">Invite someone with the code <strong class="soc-code">${esc(v.code)}</strong> (up to 10 people).</p>`}
    <div class="sup-row">${bar.done ? "" : btn("Copy code", "data-copy")}${btn("Leave", "data-leave")}${shieldBtn("circle", v.id, "this circle")}</div>
  </section>`;
  const root = view.firstElementChild;
  wireShield(root, S, () => { location.hash = "#/circles"; });
  root.addEventListener("change", (e) => { if (e.target.matches("[data-compare]")) { sessionStorage.setItem(`circle-compare:${id}`, e.target.checked ? "1" : "0"); ev_("circle_compare", { on: e.target.checked }); c.rerender?.(); } });
  root.addEventListener("click", async (e) => {
    if (e.target.closest("[data-copy]")) { try { await navigator.clipboard.writeText(v.code); c.toast?.("Code copied."); } catch { /* no clipboard */ } }
    if (e.target.closest("[data-leave]") && (await confirmDestructive({ title: "Leave this circle?", body: "What you've added stays in the total.", confirm: "Leave" }))) { await S.circleLeave(v.id); location.hash = "#/circles"; }
  });
}

// ---------- #/proof-of-day ----------
// a photo is redrawn on a canvas: smaller, JPEG, and with its location and camera data left behind
export async function photoData(file, { max = 960, limit = 290000 } = {}) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement("canvas");
  cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
  cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
  for (const q of [0.72, 0.6, 0.48, 0.36]) { const d = cv.toDataURL("image/jpeg", q); if (d.length <= limit) return d; }
  return null;
}
export async function renderProofOfDay(view, c) {
  if (!gate(view, c, "Proof of Day")) return;
  const S = social(c.store), [me, feed] = await Promise.all([S.me(), S.feed()]);
  const p = me?.profile, today = new Date().toDateString();
  const items = (c.x.ev || []).filter((i) => new Date(i.at).toDateString() === today).slice(0, 8);
  const pick = items[0] || null, gateOk = canPost(p, pick?.card === "life_admin" ? "habits" : pick?.card || "learn");
  let photo = null;
  view.innerHTML = `<section class="sup soc" aria-labelledby="pd-h">
    ${head("sun", "Proof of Day", "One thing you did today, for your connections only. It fades after 48 hours. No likes, no counts.", "#/people")}
    <h1 id="pd-h" class="sup-title">${pick ? "Share one thing from today?" : "Nothing from today yet."}</h1>
    ${!gateOk.ok ? `<p class="sup-note">${esc(gateOk.why)} <a href="#/social">Visibility</a></p>` : pick ? `<form class="panel glass sup-card" data-post>
      <fieldset class="soc-pick"><legend class="sup-sub">From today's wallet</legend>${items.map((i, n) => `<label class="sup-check"><input type="radio" name="item" value="${n}"${n ? "" : " checked"}>${esc(proofCaption(i))}</label>`).join("")}</fieldset>
      <label class="soc-field">Add a photo (optional)<input class="input" type="file" name="photo" accept="image/*"></label>
      <p class="adm-meta">Photos are made smaller and saved without location or camera details. Don't include faces or anything private. See the <a href="/community-policy.html" target="_blank" rel="noopener">community policy</a>.</p>
      <div class="soc-photo" hidden></div>
      ${btn("Post for my connections", 'type="submit"', true)}
      </form>` : `<p class="sup-sub">Study, make a pack or keep a habit, and it'll be here to share.</p>`}
    <h2 class="sup-h">${icon("people")}From your people</h2>
    ${feed.length ? `<ul class="soc-feed">${feed.map((f) => `<li class="panel glass sup-card" data-item>${who(f, 36)}<p>${esc(f.artifact?.caption || "")}</p>${f.photo && /^data:image\/jpeg;base64,/.test(f.photo) ? `<img src="${f.photo}" alt="Photo from ${esc(f.name)}" loading="lazy">` : ""}
      <span class="adm-meta">${esc(ago(f.at))}</span><span class="sup-row">${f.mine ? btn("Delete", `data-del="${esc(f.post)}"`) : `${btn(`${icon("heart")}Prop`, `data-prop-post="${esc(f.id)}"`)}${shieldBtn("post", f.post, "this post")}`}</span></li>`).join("")}</ul>` : `<p class="sup-sub">Nothing in the last 48 hours.</p>`}
  </section>`;
  const root = view.firstElementChild;
  wireShield(root, S);
  root.querySelector('[name="photo"]')?.addEventListener("change", async (e) => {
    const f = e.target.files?.[0], box = root.querySelector(".soc-photo");
    photo = f ? await photoData(f).catch(() => null) : null;
    box.hidden = !photo; box.innerHTML = photo ? `<img src="${photo}" alt="Your photo">` : "";
    if (f && !photo) toastLine().textContent = reasonText("photo");
  });
  root.addEventListener("submit", async (e) => {
    e.preventDefault();
    const i = items[Number(new FormData(e.target).get("item")) || 0], card = i.card === "life_admin" ? "habits" : i.card || "learn";
    const r = await S.post(card, { type: i.type, title: String(i.title || "").slice(0, 120), caption: proofCaption(i), grade: i.grade || "self" }, photo);
    const t = toastLine();
    reply(t, r, "Posted. Your connections can see it for 48 hours.");
    if (r?.ok !== false) { ev_("proof_posted", { card, photo: Boolean(photo) }); haptic("success"); c.rerender?.(); }
  });
  root.addEventListener("click", async (e) => {
    const d = e.target.closest("[data-del]");
    if (d && (await confirmDestructive({ title: "Delete this post?", confirm: "Delete it" }))) { await S.deletePost(Number(d.dataset.del)); d.closest("[data-item]")?.remove(); }
    const pp = e.target.closest("[data-prop-post]");
    if (pp) { await S.giveProp(pp.dataset.propPost, "showed_up", false); pp.disabled = true; pp.textContent = "Sent"; ev_("prop_given", { tag: "showed_up", reveal: false, from: "proof" }); haptic("success"); }
  });
}

// ---------- #/swipe ----------
async function courseItems(slug, attempts) {
  const cfg = (await import(`../courses/${slug}/course.js`)).default;
  const units = (cfg.written || []).filter(Boolean);
  if (!units.length) return [];
  // the school answered least so far, so the feed walks the course rather than repeating one part
  const n = (u) => attempts.filter((a) => a.subject === slug && (a.unit === u || a.question?.id?.startsWith?.(`${slug}-${u}-`) || String(a.question_id || "").startsWith(`${slug}-${u}-`))).length;
  const unit = [...units].sort((a, b) => n(a) - n(b))[0];
  return lessonItems(parseNotes(await cfg.notes(unit)), { slug, unit });
}
export async function renderSwipe(view, c, source) {
  const x = c.x, attempts = c.attempts || [], names = c.names || {};
  const focus = x.learner?.welcome?.focus;
  const courses = Object.keys(names).filter((s) => s !== "general");
  const right = new Set(attempts.filter((a) => a.correct).map((a) => a.question?.id || a.question_id).filter(Boolean));
  const mine = packItems(x.s?.cards || []);
  const pickSource = source || (focus && names[focus] ? focus : mine.length ? "packs" : courses.includes("biology") ? "biology" : courses[0]);
  if (!pickSource) { blocked(view, "Learn swipe", "Open a course or make a study pack first."); return; }
  let all = [];
  try { all = pickSource === "packs" ? mine : await courseItems(pickSource, attempts); } catch { all = []; }
  if (!all.length) { blocked(view, "Learn swipe", pickSource === "packs" ? "None of your packs are checked yet. Make a pack from your notes, then come back." : "This course has no questions to swipe yet."); return; }
  const deck = buildDeck(all, { right, seed: Date.now() % 1e6 });
  const st = { i: 0, done: 0, startedAt: Date.now(), results: [], deeper: null, confirm: null, shown: Date.now() };
  const title = pickSource === "packs" ? "your packs" : names[pickSource] || pickSource;
  ev_("swipe_started", { source: pickSource === "packs" ? "packs" : "course" });

  const card = (it) => it.kind === "q" ? `<article class="panel glass sw-card" data-key="${esc(it.key)}"><span class="adm-meta">${esc(it.lessonTitle)}</span><h2 class="sw-q">${esc(it.q)}</h2>
      <div class="sw-opts">${optionsOf(it).map((o) => `<button type="button" class="btn btn-ghost pp-btn sw-opt" data-ans="${esc(o)}">${esc(o)}</button>`).join("")}</div></article>`
    : `<article class="panel glass sw-card"><span class="adm-meta">${esc(it.topic)}</span><h2 class="sw-q">${esc(it.front)}</h2>
      <details class="sw-flip"><summary class="btn btn-ghost pp-btn">Show the answer</summary><p>${esc(it.back)}</p>
      <div class="sup-row">${btn("Knew it", 'data-rate="knew"', true)}${btn("Not yet", 'data-rate="again"')}</div></details></article>`;
  const deeperHtml = (it) => `<article class="panel glass sw-card sw-deeper" aria-label="Going deeper"><span class="kicker">${icon("layers")}Go deeper</span>
      <p><strong>${esc(it.right)}</strong></p>${it.why ? `<p>${esc(it.why)}</p>` : ""}
      ${it.summary.length ? `<ul class="sw-sum">${it.summary.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      <div class="sup-row">${btn(st.confirm ? "Check it with one question" : "Next", "data-on", true)}</div></article>`;
  const end = () => {
    const sum = swipeSummary(st.results);
    ev_("swipe_finished", { items: sum.items, deeper: sum.deeper, minutes: Math.round((Date.now() - st.startedAt) / 6e4) });
    root.innerHTML = `${head("layers", "Learn swipe", "", "#/today")}<h1 class="sup-title">That's the end.</h1>
      <p class="sup-sub">${esc(sum.line)} The feed stops here on purpose: ${ENDPOINT.items} items or ${ENDPOINT.minutes} minutes.</p>
      ${pickSource !== "packs" && sum.questions ? `<p class="sup-note">${icon("check")}Your answers are marked by Gradify, so they count as assessed in your wallet.</p>` : ""}
      <div class="sup-row">${sum.drill ? `<a class="btn btn-primary pp-btn" href="#/review">Drill what you missed</a>` : ""}<a class="btn ${sum.drill ? "btn-ghost" : "btn-primary"} pp-btn" href="#/today">Back to Today</a><button type="button" class="btn btn-ghost pp-btn" data-again>Another 10</button></div>`;
  };
  const draw = () => {
    if (!st.deeper && (st.i >= deck.length || atEnd(st))) return end();
    const it = st.deeper ? null : deck[st.i];
    root.innerHTML = `${head("layers", "Learn swipe", `From ${title}. Every answer counts as evidence.`, "#/today")}
      <div class="sw-progress" aria-label="Item ${Math.min(st.done + 1, ENDPOINT.items)} of ${ENDPOINT.items}">${Array.from({ length: ENDPOINT.items }, (_, k) => `<i class="${k < st.done ? "is-done" : ""}"></i>`).join("")}</div>
      <div class="sw-stage">${st.deeper ? deeperHtml(st.deeper) : st.confirm && st.confirmNow ? card(st.confirm) : card(it)}</div>
      `;
    st.shown = Date.now();
  };
  const log = async (it, response, result, context = "review") => {
    try {
      await c.store.logAttempts([makeAttempt({ site: x.profile?.site || "Gradify", subject: it.slug, context, contextId: "swipe", Q: it.Q, key: it.key, unit: it.unit, response, result, meta: { ms: Date.now() - st.shown } })]);
    } catch { /* kept for the next sync */ }
  };
  view.innerHTML = `<section class="sup sw" aria-label="Learn swipe"></section>`;
  const root = view.firstElementChild;
  draw();
  root.addEventListener("click", async (e) => {
    if (e.target.closest("[data-again]")) { c.rerender?.(); return; }
    const a = e.target.closest("[data-ans]");
    if (a) {
      const it = st.confirmNow ? st.confirm : deck[st.i], result = markQuestion(it.Q, a.dataset.ans);
      root.querySelectorAll(".sw-opt").forEach((b) => { b.disabled = true; if (b.dataset.ans === it.right) b.classList.add("is-right"); else if (b === a) b.classList.add("is-wrong"); });
      haptic(result.correct ? "success" : "tap");
      await log(it, a.dataset.ans, result);
      if (st.confirmNow) { st.results.at(-1).confirmed = result.correct; st.confirm = null; st.confirmNow = false; st.i++; st.done++; setTimeout(draw, 700); return; }
      st.results.push({ kind: "q", correct: result.correct, deeper: !result.correct });
      if (result.correct) { st.i++; st.done++; setTimeout(draw, 600); return; }
      // a wrong answer goes sideways: the why and the summary, then one more question from the same lesson
      st.confirm = confirmFor(it, all, deck); st.deeper = it; ev_("swipe_deeper", {});
      setTimeout(() => { root.querySelector(".sw-stage")?.classList.add("is-sideways"); setTimeout(draw, 220); }, 700);
      return;
    }
    if (e.target.closest("[data-on]")) { st.deeper = null; if (st.confirm) st.confirmNow = true; else { st.i++; st.done++; } draw(); return; }
    const r = e.target.closest("[data-rate]");
    if (r) {
      const it = deck[st.i];
      st.results.push({ kind: "card", rating: r.dataset.rate });
      st.i++; st.done++; haptic("tap");
      if (st.done >= ENDPOINT.items || st.i >= deck.length || atEnd(st)) {
        // own cards are self-rated: one ledger row for the whole swipe, graded self
        const cards = st.results.filter((y) => y.kind === "card"), knew = cards.filter((y) => y.rating === "knew").length;
        try {
          const act = await c.store.logActivity({ site: x.profile?.site || "Gradify", kind: "swipe", xp: 0, detail: { cards: cards.length, knew, topic: it.topic || null } });
          if (act?.id != null) c.store.logEvidence?.({ event: "drill_completed", site: x.profile?.site, card: "learn", grade: "self", ref: `swipe:${act.id}`, metrics: { items: cards.length, accuracy: cards.length ? Math.round((knew / cards.length) * 1000) / 1000 : 0 }, detail: { title: "Learn swipe" } });
        } catch { /* offline: nothing lost but the ledger row */ }
      }
      draw();
    }
  });
  // swipe left or right on a pack card (after the answer shows) to rate it
  let sx = null;
  root.addEventListener("pointerdown", (e) => { if (e.target.closest(".sw-flip[open]")) sx = e.clientX; });
  root.addEventListener("pointerup", (e) => {
    if (sx == null) return; const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 80) root.querySelector(`[data-rate="${dx > 0 ? "knew" : "again"}"]`)?.click();
  });
}
