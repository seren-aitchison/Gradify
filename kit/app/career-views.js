// The Career card and the rest of the wallet's proof tools on screen (packets P40, P25, P26; strategy minutes §10, §14):
//   #/career            the Career card (behind a flag that starts off: kit/cards/career/index.js careerOn): questions to
//                       draft from, saved answers, and the way into the Mirror and role matching
//   #/career/story/<q>  a 60-second STAR draft from the learner's own record; every sentence from the record shows the
//                       evidence and Evidence Grade it came from, and the learner edits every word
//   #/career/mirror     the AI Interview Mirror (course-tutor mode "interview"); without Gradify AI, Gradify's own checks
//   #/career/role       Reverse Verification, narrowly: paste what a role asks for, see what your record has (private)
//   #/request/<code>    a verifier asks for proof: who is asking, whether Gradify could check it, and the holder's yes
//   #/bring             the Portability Bridge: bring in Open Badges 3.0, W3C VCs and Gradify credentials
// Buttons are .pp-btn (44px, 15px, 12px corners); listeners go on view.firstElementChild. Events are consent-gated and
// carry no names, content or ids. Nothing here ranks or scores anyone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { callFunction } from "../data/functions.js";
import { qrSvg } from "../wallet/qr.js";
import { proofSnapshot, PROOF_FIELDS } from "../wallet/evidence.js";
import { ISSUER } from "../wallet/vc.js";
import { decodeRequest, checkVerifier, approve } from "../wallet/verifier.js";
import { ingest, profileOf, keep, MAX_ITEMS } from "../wallet/ingest.js";
import { careerOn } from "../cards/career/index.js";
import { careerEvidence, QUESTIONS, questionById, draftStory, storyText, seconds, unsupported, savedStory, PART_LABELS } from "../cards/career/stories.js";
import { mirrorTurn, localTurn } from "../cards/career/mirror.js";
import { parseNeeds, roleMatch } from "../cards/career/roles.js";
import { gradeChip } from "./record-views.js";
import { proofUrl } from "./cards-view.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false) => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}">${label}</a>`;
const head = (ic, title, sub, back = "#/cards") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const chip = (it) => (it.grade ? gradeChip(it.grade) : `<span class="grade-chip grade-issuer" title="${esc(it.label || "")}">${esc("Signed by its issuer")}</span>`);
// Gradify's own key from this site; other did:web keys over HTTPS (their website has to allow it)
const fetchDid = async (url, did) => { const r = await fetch(did === ISSUER.id ? "/.well-known/did.json" : url); if (!r.ok) throw new Error("no key"); return r.json(); };
const itemsOf = (c) => careerEvidence({ ev: c.x.ev, attempts: c.attempts || [], names: c.names || {}, reviews: c.reviews || [], quals: c.x.learner.quals || [], imported: c.x.learner.imported || [] });

// ---------- #/career ----------
export async function renderCareer(view, c, arg, more = []) {
  if (!careerOn()) {
    view.innerHTML = `<section class="sup" aria-labelledby="cr-h">${head("briefcase", "Career")}
      <h1 id="cr-h" class="sup-title">Career is coming soon.</h1>
      <p class="sup-sub">It will turn your record into interview answers in your own words, and let you practise them. In the meantime you can bring credentials from elsewhere into your record.</p>
      <div class="sup-row">${link("Bring in a credential", "#/bring", true)}${link("Your wallet", "#/wallet")}</div></section>`;
    return;
  }
  const items = itemsOf(c);
  if (arg === "story") return renderStory(view, c, items, more[0]);
  if (arg === "mirror") return renderMirror(view, c, items);
  if (arg === "role") return renderRole(view, c, items);
  const stories = c.x.learner.career?.stories || [];
  view.innerHTML = `<section class="sup" aria-labelledby="cr-h">
    ${head("briefcase", "Career", "Your next move. Everything here is built from your own record, and you edit every word.")}
    <h1 id="cr-h" class="sup-title">${items.length ? "Turn your record into interview answers." : "Your record is empty for now."}</h1>
    ${items.length ? "" : `<p class="sup-sub">Add a qualification, answer some marked course questions, or bring in a credential, and the drafts fill in from there.</p>`}
    <div class="sup-row">${link("Practise with the Mirror", "#/career/mirror", true)}${link("Match a role", "#/career/role")}${link("Bring in a credential", "#/bring")}</div>
    <article class="panel glass sup-card"><h2 class="sup-h">Draft a 60-second answer</h2>
      <ul class="adm-list">${QUESTIONS.map((q) => { const n = draftStory(q, items).parts.filter((p) => !p.prompt).length; return `<li class="q-item"><div class="q-main"><strong>${esc(q.q)}</strong><span class="adm-meta">${n ? `${n} ${n === 1 ? "sentence" : "sentences"} from your record` : "Nothing in your record for this yet: you'd write it all"}</span></div>${link("Draft", `#/career/story/${q.id}`)}</li>`; }).join("")}</ul></article>
    ${stories.length ? `<article class="panel glass sup-card"><h2 class="sup-h">Your answers</h2><ul class="adm-list">${stories.map((s) => `<li class="q-item" data-id="${esc(s.id)}"><div class="q-main"><strong>${esc(s.question)}</strong><span class="adm-meta">${esc(storyText(s).slice(0, 160))}${storyText(s).length > 160 ? "…" : ""} · about ${seconds(storyText(s))} seconds</span></div><span class="pp-actions">${link("Edit", `#/career/story/${s.qid}`)}${btn("Delete", `data-del="${esc(s.id)}"`)}</span></li>`).join("")}</ul></article>` : ""}
  </section>`;
  view.firstElementChild.addEventListener("click", async (e) => {
    const d = e.target.closest("[data-del]"); if (!d) return;
    const next = stories.filter((s) => s.id !== d.dataset.del);
    await c.saveLearner({ career: { ...(c.x.learner.career || {}), stories: next } }); c.x.learner = { ...c.x.learner, career: { ...(c.x.learner.career || {}), stories: next } };
    haptic("swipe"); c.rerender();
  });
}

function renderStory(view, c, items, qid) {
  const q = questionById(qid); if (!q) { location.hash = "#/career"; return; }
  const old = (c.x.learner.career?.stories || []).find((s) => s.qid === qid);
  const story = old || draftStory(q, items), byId = Object.fromEntries(items.map((i) => [i.id, i]));
  const part = (p, i) => {
    const it = p.evidence ? byId[p.evidence] : null;
    return `<label class="cr-part"><span class="cr-part-h"><b>${esc(PART_LABELS[p.part])}</b>${it ? chip(it) : ""}</span>
      <textarea class="input" rows="2" maxlength="600" data-i="${i}" placeholder="${esc(p.prompt ? p.text.replace(/^\[|\]$/g, "") : "")}">${p.prompt ? "" : esc(p.text)}</textarea>
      ${it ? `<span class="adm-meta">From your record: ${esc(it.line)}</span>` : ""}</label>`;
  };
  view.innerHTML = `<section class="sup" aria-labelledby="st-h">
    ${head("briefcase", "Draft an answer", "Sentences from your record show where they came from and how it was proven. The rest is yours to write: only you know it.", "#/career")}
    <h1 id="st-h" class="sup-title">${esc(q.q)}</h1>
    <form class="panel glass sup-card" data-story>${story.parts.map(part).join("")}
      <p class="sup-sub" data-live aria-live="polite"></p>
      <div class="sup-row">${btn("Save", 'type="submit"', true)}${link("Practise it", "#/career/mirror")}</div></form>
  </section>`;
  const root = view.firstElementChild, form = root.querySelector("[data-story]"), live = root.querySelector("[data-live]");
  const edits = () => Object.fromEntries([...form.querySelectorAll("textarea")].map((t) => [t.dataset.i, t.value.trim() || story.parts[t.dataset.i].text]));
  const refresh = () => {
    const s = savedStory(story, edits()), text = storyText(s), odd = unsupported(text, items);
    live.textContent = `${text ? `About ${seconds(text)} seconds out loud.` : "Write a sentence or two to see how long it takes to say."}${odd.length ? ` Not in your record: ${odd.join(", ")}. Check ${odd.length === 1 ? "it" : "them"} before you use ${odd.length === 1 ? "it" : "them"}.` : ""}`;
  };
  form.addEventListener("input", refresh); refresh();
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const s = { ...savedStory(story, edits()), id: old?.id || savedStory(story).id };
    const next = [s, ...(c.x.learner.career?.stories || []).filter((x) => x.qid !== qid)].slice(0, 20);
    await c.saveLearner({ career: { ...(c.x.learner.career || {}), stories: next } }); c.x.learner = { ...c.x.learner, career: { ...(c.x.learner.career || {}), stories: next } };
    haptic("saved"); ev_("career_story_saved", { from_record: s.parts.filter((p) => p.evidence).length });
    location.hash = "#/career";
  });
}

function renderMirror(view, c, items) {
  const turns = [], conversationId = globalThis.crypto?.randomUUID?.() || null;
  view.innerHTML = `<section class="sup" aria-labelledby="mi-h">
    ${head("briefcase", "Interview Mirror", "Practice, not a test: one question at a time, from your own record, with feedback on how you put it. Nothing is scored or kept.", "#/career")}
    <h1 id="mi-h" class="sup-title">Say it out loud first, then type what you said.</h1>
    <label class="cr-part"><span>The role you're practising for (optional)</span><input class="input" data-role maxlength="120" placeholder="e.g. Paralegal apprenticeship"></label>
    <div class="cr-log" data-log aria-live="polite"></div>
    <form class="panel glass sup-card" data-answer hidden><label class="cr-part"><span>Your answer</span><textarea class="input" rows="5" maxlength="1500" required></textarea></label>
      <div class="sup-row">${btn("Send", 'type="submit"', true)}</div></form>
    <div class="sup-row">${btn("Start", "data-start", true)}</div>
  </section>`;
  const root = view.firstElementChild, log = root.querySelector("[data-log]"), form = root.querySelector("[data-answer]"), start = root.querySelector("[data-start]");
  const say = (who, text, extra = "") => { log.insertAdjacentHTML("beforeend", `<div class="cr-turn cr-${who}"><b>${who === "interviewer" ? "Interviewer" : who === "you" ? "You" : "Feedback"}</b><p>${esc(text)}</p>${extra}</div>`); };
  let noted = false;
  const step = async () => {
    const role = root.querySelector("[data-role]").value;
    const r = await mirrorTurn(callFunction, c.store, { items, role, turns, conversationId }).catch(() => localTurn({ items, turns }));
    if (r.feedback) say("feedback", r.feedback, r.used?.length ? `<p class="adm-meta">From your record: ${r.used.map((id) => esc(items.find((i) => i.id === id)?.title || "")).filter(Boolean).join(", ")}</p>` : "");
    if (r.local && !noted) { noted = true; log.insertAdjacentHTML("beforeend", `<p class="sup-note">${r.why === "signin" ? "Sign in to practise with Gradify AI. Until then, these are Gradify's own checks." : "Gradify AI isn't available just now, so these are Gradify's own checks."}</p>`); }
    turns.push({ role: "interviewer", text: r.next }); say("interviewer", r.next);
    ev_("career_mirror_turn", { ai: !r.local, n: Math.ceil(turns.length / 2) });
  };
  start.addEventListener("click", async () => { start.closest(".sup-row").hidden = true; form.hidden = false; await step(); form.querySelector("textarea").focus(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const ta = form.querySelector("textarea"), a = ta.value.trim(); if (!a) return;
    const b = form.querySelector("button"); b.disabled = true;
    turns.push({ role: "learner", text: a }); say("you", a); ta.value = "";
    await step(); b.disabled = false; ta.focus();
  });
}

function renderRole(view, c, items) {
  view.innerHTML = `<section class="sup" aria-labelledby="ro-h">
    ${head("briefcase", "Match a role", "Paste what a job, course or apprenticeship asks for. Gradify compares it with your own record only, on this device. Nothing is sent or saved.", "#/career")}
    <h1 id="ro-h" class="sup-title">What does the role ask for?</h1>
    <form class="panel glass sup-card" data-role><label class="cr-part"><span>One thing per line</span><textarea class="input" rows="6" maxlength="2000" placeholder="Attention to detail&#10;Legal research&#10;Working in a team"></textarea></label>
      <div class="sup-row">${btn("Compare with my record", 'type="submit"', true)}</div></form>
    <div data-out aria-live="polite"></div></section>`;
  const root = view.firstElementChild, out = root.querySelector("[data-out]");
  root.querySelector("[data-role]").addEventListener("submit", (e) => {
    e.preventDefault(); const needs = parseNeeds(e.target.querySelector("textarea").value);
    if (!needs.length) { out.innerHTML = `<p class="sup-sub">Add at least one thing the role asks for.</p>`; return; }
    const m = roleMatch(needs, items), label = { verified: "Backed by something verified", self: "In your own record", gap: "Not in your record yet" };
    out.innerHTML = `<p class="sup-title">${esc(m.line)}</p><ul class="adm-list">${m.needs.map((n) => `<li class="q-item"><div class="q-main"><strong>${esc(n.need)}</strong><span class="adm-meta">${label[n.status]}</span>
      ${n.have.map((h) => `<span class="adm-meta">${esc(h.line)} ${chip(h)}</span>`).join("")}${n.next ? `<span class="adm-nudge">${esc(n.next)}</span>` : ""}</div>${n.status === "gap" ? link("Search", `#/search?q=${encodeURIComponent(n.need)}`) : ""}</li>`).join("")}</ul>`;
    ev_("career_role_matched", { needs: needs.length, gaps: m.needs.filter((n) => n.status === "gap").length });
  });
}

// ---------- #/request/<code>: a verifier asks for proof ----------
export async function renderRequest(view, c, code) {
  const req = decodeRequest(code || ""), chk = await checkVerifier(req, { fetchDid });
  const tone = chk.status === "verified" ? "good" : chk.canApprove ? "warn" : "bad";
  const asked = new Set(chk.fields.length ? chk.fields : ["assessed"]);
  view.innerHTML = `<section class="sup" aria-labelledby="rq-h">
    ${head("shield", "A request for your proof", "You choose what to share, with whom. You can switch it off at any time.", "#/wallet")}
    <h1 id="rq-h" class="sup-title">${esc(chk.head)}</h1>
    <div class="sup-note rq-${tone}">${esc(chk.line)}</div>
    ${chk.canApprove ? `<dl class="rq-who"><dt>Who</dt><dd>${esc(chk.name)}${chk.domain ? ` (${esc(chk.domain)})` : ""}</dd>${chk.purpose ? `<dt>What for</dt><dd>${esc(chk.purpose)}</dd>` : ""}</dl>
    <form class="panel glass sup-card" data-approve><h2 class="sup-h">What to share</h2>
      ${PROOF_FIELDS.map((f) => `<label class="cr-check"><input type="checkbox" name="f" value="${f.id}" ${asked.has(f.id) ? "checked" : ""}> <span><b>${esc(f.label)}</b><span class="adm-meta">${esc(f.hint)}${asked.has(f.id) ? " · asked for" : ""}</span></span></label>`).join("")}
      ${chk.needsAck ? `<label class="cr-check"><input type="checkbox" name="ack" required> <span>I know who this is from.</span></label>` : ""}
      <div class="sup-row">${btn("Approve and make the link", 'type="submit"', true)}${link("Not now", "#/wallet")}</div>
      <div data-made aria-live="polite"></div></form>` : `<div class="sup-row">${link("Back to your wallet", "#/wallet", true)}</div>`}
  </section>`;
  ev_("verifier_request_open", { status: chk.status });
  const form = view.firstElementChild.querySelector("[data-approve]"); if (!form) return;
  const made = form.querySelector("[data-made]");
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(form), b = form.querySelector("button[type=submit]");
    let share; try { share = approve(chk, { fields: f.getAll("f"), ack: f.get("ack") === "on", request: req }); } catch (err) { made.innerHTML = `<p class="sup-sub">${esc(err.message)}</p>`; return; }
    if (!c.store?.db) { made.innerHTML = `<p class="sup-sub">Sign in to share proof. Your record stays on this device until you do.</p>`; return; }
    b.disabled = true;
    try {
      const snapshot = proofSnapshot({ ev: c.x.ev, reviews: c.reviews || [], attempts: c.attempts || [], names: c.names || {}, subject: c.x.learner.welcome?.focus || null }, share.fields);
      const { data, error } = await c.store.db.rpc("create_proof", { p_title: `For ${share.name}`.slice(0, 120), p_fields: share.fields, p_snapshot: snapshot, p_days: 30 });
      if (error || !data?.ok) throw new Error(data?.reason === "too many" ? "You have 20 live links. Switch one off first." : "The link couldn't be made just now. Try again in a moment.");
      const s = await c.store.db.rpc("approve_share", { p_kind: "proof", p_ref: data.token, p_name: share.name, p_domain: share.domain, p_purpose: share.purpose, p_request: share.request });
      if (s.error || !s.data?.ok) { await c.store.db.rpc("revoke_proof", { p_token: data.token }); throw new Error("Sharing with a named verifier needs Gradify's next update. Nothing was shared."); }
      const url = proofUrl(data.token);
      made.innerHTML = `<div class="w-qr">${qrSvg(url, { label: "QR code for the link", size: 168 })}<div><p>Send this link to ${esc(share.name)}. Their page shows they're who you shared it with, and when you approved it.</p><div class="pp-actions">${btn("Copy link", "data-copy", true)}</div></div></div>`;
      made.querySelector("[data-copy]").addEventListener("click", async (ev) => { try { await navigator.clipboard.writeText(url); ev.target.textContent = "Copied"; } catch { c.toast(esc(url)); } });
      haptic("saved"); ev_("verifier_approved", { verified: share.verified, fields: share.fields.length });
    } catch (err) { made.innerHTML = `<p class="sup-sub">${esc(err.message)}</p>`; b.disabled = false; }
  });
}

// ---------- #/bring: the Portability Bridge ----------
export async function renderBridge(view, c) {
  const have = profileOf(c.x.learner.imported || []);
  const row = (it) => `<li class="q-item"><div class="q-main"><strong>${esc(it.title)}</strong><span class="adm-meta">${esc(it.issuer?.name || "")}${it.issued ? ` · ${esc(new Date(it.issued).toLocaleDateString("en-GB", { month: "long", year: "numeric" }))}` : ""}${it.expired ? " · expired" : ""}</span>
    ${it.says ? `<span class="adm-meta">${esc(it.says)}</span>` : ""}<span class="adm-meta">${chip(it)} ${esc(it.trust === "gradify" ? "" : it.label)}</span></div>${btn("Remove", `data-rm="${esc(it.id || it.title)}"`)}</li>`;
  view.innerHTML = `<section class="sup" aria-labelledby="br-h">
    ${head("upload", "Bring in a credential", "Open Badges 3.0, W3C Verifiable Credentials (and CLR records holding them), and Gradify's own. Each one says who issued it and whether its signature checks.", "#/wallet")}
    <h1 id="br-h" class="sup-title">${have.items.length ? `${have.items.length} from elsewhere on your record.` : "Bring your credentials into one place."}</h1>
    <form class="panel glass sup-card" data-bring>
      <label class="btn btn-ghost pp-btn">Choose files<input type="file" accept=".json,.jsonld,application/json,application/ld+json,.jwt,text/plain" multiple hidden></label>
      <label class="cr-part"><span>Or paste one</span><textarea class="input" rows="4" spellcheck="false" placeholder='{ "type": ["VerifiableCredential", "OpenBadgeCredential"], ... }'></textarea></label>
      <div class="sup-row">${btn("Check and add", 'type="submit"', true)}</div><div data-out aria-live="polite"></div></form>
    ${have.issuers.map((g) => `<article class="panel glass sup-card"><h2 class="sup-h">${esc(g.issuer?.name || "Unknown issuer")}</h2><ul class="adm-list">${g.items.map(row).join("")}</ul></article>`).join("")}
    <p class="sup-sub">Only Gradify's own signed credentials carry an Evidence Grade. Others show who signed them; anything Gradify couldn't check is self-reported. The files themselves aren't kept, only what they say.</p>
  </section>`;
  const root = view.firstElementChild, form = root.querySelector("[data-bring]"), out = form.querySelector("[data-out]");
  const save = async (list) => { const next = profileOf(list).items.slice(0, MAX_ITEMS).map(keep); c.x.learner = { ...c.x.learner, imported: next }; await c.saveLearner({ imported: next }); };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const files = [...form.querySelector("input[type=file]").files].filter((f) => f.size < 300000).slice(0, 10), pasted = form.querySelector("textarea").value.trim();
    const texts = [...(await Promise.all(files.map((f) => f.text()))), ...(pasted ? [pasted] : [])];
    if (!texts.length) { out.innerHTML = `<p class="sup-sub">Choose a file or paste a credential first.</p>`; return; }
    const res = await Promise.all(texts.map((t) => ingest(t, { fetchDid })));
    const items = res.flatMap((r) => r.items).map((i) => ({ ...i, added: new Date().toISOString().slice(0, 10) })), skipped = res.flatMap((r) => r.skipped);
    if (items.length) await save([...(c.x.learner.imported || []), ...items]);
    ev_("credentials_imported", { n: items.length, gradify: items.filter((i) => i.trust === "gradify").length, issuer: items.filter((i) => i.trust === "issuer").length, unverified: items.filter((i) => i.trust === "unverified").length, skipped: skipped.length });
    haptic(items.length ? "saved" : "incorrect");
    if (!skipped.length) return c.rerender();
    out.innerHTML = `${items.length ? `<p class="sup-sub">Added ${items.length}.</p>` : ""}<ul>${skipped.map((s) => `<li class="sup-sub">${esc(s.reason)}</li>`).join("")}</ul>${items.length ? btn("Done", "data-done") : ""}`;
    out.querySelector("[data-done]")?.addEventListener("click", () => c.rerender());
  });
  root.addEventListener("click", async (e) => {
    const r = e.target.closest("[data-rm]"); if (!r) return;
    await save((c.x.learner.imported || []).filter((i) => (i.id || i.title) !== r.dataset.rm)); haptic("swipe"); c.rerender();
  });
}
