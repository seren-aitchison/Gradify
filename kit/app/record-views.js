// Proof employers trust, on screen (docs/STRATEGY-BUILD-PLAN.md batch 7; strategy minutes §14, §22):
//   #/qualifications  the Qualifications card: what's earned or predicted, UCAS points, expiry dates, and Gradify's own
//                     marked answers next to a qualification they back
//   #/chapter         The Chapter: the year as a story, and a Chapter Card to share (only the parts picked)
//   in the wallet     the Evidence Grade on every item (evidenceHtml) and signed credentials (credentialsHtml)
// Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated. Nothing here ranks or compares anyone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { qrSvg } from "../wallet/qr.js";
import { GRADES, gradeOf, gradeLabel, assessedSummary, credentialReady, CREDENTIAL_MIN } from "../wallet/grade.js";
import { chapter, chapterYear, chapterReady, CARD_PICKS } from "../wallet/chapter.js";
import { FLAGS } from "../data/features.js";
import { levelOf, FRAMEWORKS } from "../cards/qualifications/frameworks.js";
import { KINDS, STATUSES, ucasPoints, tariff, newQual, expiring, sorted, backing } from "../cards/qualifications/record.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const fmtDay = (d) => (d ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T12:00:00` : d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
export const gradeChip = (g) => `<span class="grade-chip grade-${GRADES[g] ? g : "self"}" title="${esc((GRADES[g] || GRADES.self).how)}">${g === "self" || !GRADES[g] ? "" : icon("check")}${esc(gradeLabel(g))}</span>`;
export const verifyUrl = (id) => new URL(`/verify.html#c=${encodeURIComponent(id)}`, location.origin).href;
const head = (ic, title, sub) => `<header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back to your cards">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;

// ---------- #/qualifications ----------
export async function renderQualifications(view, c) {
  const x = c.x, quals = x.learner.quals || [], subs = assessedSummary(c.attempts || [], { names: c.names || {} }).subjects;
  const t = tariff(quals), ex = expiring(quals);
  const row = (q) => {
    const pts = ucasPoints(q), b = q.status === "achieved" || q.status === "predicted" || q.status === "studying" ? backing(q, subs) : null, e = ex.find((y) => y.id === q.id), lv = levelOf(q);
    return `<li class="q-item" data-id="${esc(q.id)}"><div class="q-main"><strong>${esc(q.subject || KINDS[q.kind].label)}</strong>
      <span class="adm-meta">${esc(KINDS[q.kind].label)}${q.grade ? ` · ${esc(q.grade)}` : ""} · ${esc(STATUSES[q.status])}${q.awarded ? ` · ${fmtDay(q.awarded)}` : ""}${q.issuer ? ` · ${esc(q.issuer)}` : ""}${pts != null ? ` · ${pts} UCAS points` : ""}${lv ? ` · <abbr title="${esc(`${FRAMEWORKS[lv.fw].name}${lv.eqf ? `; ${FRAMEWORKS.eqf.name}` : ""}`)}">${esc(lv.line)}</abbr>` : ""}</span>
      ${e ? `<span class="adm-nudge">${esc(e.line)}</span>` : q.expires ? `<span class="adm-meta">Valid until ${fmtDay(q.expires)}</span>` : ""}
      <span class="q-grades">${gradeChip("self")}${b ? ` ${gradeChip("assessment")} <span class="adm-meta">Backed by Gradify: ${esc(b.line)}</span>` : ""}</span></div>
      ${btn("Remove", `data-remove="${esc(q.id)}" aria-label="Remove ${esc(q.subject)}"`)}</li>`;
  };
  view.innerHTML = `<section class="sup" aria-labelledby="q-h">
    ${head("badge", "Qualifications", "The record of what you've earned. You add these yourself, so they show as self-reported; where Gradify's marked answers back one, that shows too.")}
    <h1 id="q-h" class="sup-title">${quals.length ? (t.any ? `${t.achieved ? `${t.achieved} UCAS points achieved` : "No UCAS points achieved yet"}${t.predicted > t.achieved ? `, ${t.predicted} with predictions` : ""}.` : `${quals.length} on your record.`) : "Add what you've earned, or what you're working towards."}</h1>
    ${t.any ? `<p class="sup-sub">UCAS Tariff points, from UCAS's tables. Universities often make offers in grades instead, so check each course's entry requirements.</p>` : ""}
    ${ex.length ? `<div class="sup-note">${ex.map((e) => esc(e.line)).join(". ")}.</div>` : ""}
    ${quals.length ? `<ul class="adm-list">${sorted(quals).map(row).join("")}</ul>` : ""}
    <form class="panel glass sup-card q-form" data-qual>
      <h2 class="sup-h">Add one</h2>
      <div class="adm-preview">
        <label>Subject or name<input class="input" name="subject" maxlength="80" required placeholder="e.g. Biology, First aid at work"></label>
        <label>Type<select class="input" name="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join("")}</select></label>
        <label>Grade<input class="input" name="grade" maxlength="20" list="q-grades" placeholder="e.g. A"><datalist id="q-grades">${KINDS.a_level.grades.map((g) => `<option value="${g}">`).join("")}</datalist></label>
        <label>Status<select class="input" name="status">${Object.entries(STATUSES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
        <label>Awarded (or expected)<input class="input" type="date" name="awarded"></label>
        <label>Expires<input class="input" type="date" name="expires"></label>
        <label>Awarded by<input class="input" name="issuer" maxlength="80" placeholder="e.g. AQA, St John Ambulance"></label>
        <div class="sup-row">${btn("Add it", 'type="submit"', true)}</div>
      </div>
    </form>
    ${x.deadline ? `<p class="sup-sub">Next deadline: ${esc(x.deadline.title)}, ${x.deadline.days === 0 ? "today" : x.deadline.days === 1 ? "tomorrow" : `in ${x.deadline.days} days`}. <a href="#/plan">Open the plan</a></p>` : ""}
  </section>`;
  const root = view.firstElementChild, form = root.querySelector("[data-qual]");
  const grades = form.querySelector("#q-grades"), kindSel = form.querySelector("[name=kind]");
  kindSel.addEventListener("change", () => { grades.innerHTML = (KINDS[kindSel.value].grades || []).map((g) => `<option value="${g}">`).join(""); });
  const save = async (next) => { c.x.learner = { ...c.x.learner, quals: next }; await c.saveLearner({ quals: next, cards: { ...(x.learner.cards || {}), lastUsed: { ...(x.learner.cards?.lastUsed || {}), qualifications: Date.now() } } }); };
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const q = newQual(Object.fromEntries(new FormData(form)));
    if (!q.subject) return form.querySelector("[name=subject]").focus();
    await save([...(c.x.learner.quals || []), q].slice(-80)); haptic("saved"); ev_("qualification_added", { kind: q.kind, status: q.status, expires: Boolean(q.expires) }); c.rerender();
  });
  root.addEventListener("click", async (e) => {
    const r = e.target.closest("[data-remove]"); if (!r) return;
    await save((c.x.learner.quals || []).filter((q) => q.id !== r.dataset.remove)); c.rerender();
  });
}

// ---------- #/chapter ----------
export async function renderChapter(view, c) {
  const x = c.x, year = chapterYear(), ch = chapter({ ev: x.ev, reviews: c.reviews || [], attempts: c.attempts || [], seasons: x.seasons || [], byDay: x.s.byDay || {}, names: c.names || {}, year });
  const ready = chapterReady();
  const list = (items) => `<ul class="ch-list">${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
  view.innerHTML = `<section class="sup chapter" aria-labelledby="ch-h">
    ${head("book", `Your ${year} Chapter${ready ? "" : " so far"}`, ready ? null : "The Chapter is complete in December. This is the story so far.")}
    <h1 id="ch-h" class="sup-title">${esc(ch.headline)}</h1>
    ${ch.empty ? "" : `
    ${ch.bests.length ? `<div class="panel glass sup-card"><h2 class="sup-h">Personal Bests</h2>${list(ch.bests.map((b) => `${b.label}: ${b.line}`))}</div>` : ""}
    ${ch.growth.length ? `<div class="panel glass sup-card"><h2 class="sup-h">Proof of Growth</h2>${list(ch.growth.map((g) => g.line))}<p>${gradeChip("assessment")}</p></div>` : ""}
    ${ch.seasons.length ? `<div class="panel glass sup-card"><h2 class="sup-h">Seasons</h2>${list(ch.seasons.map((s) => s.line))}</div>` : ""}
    ${ch.insight ? `<p class="sup-note">${esc(ch.insight)}</p>` : ""}
    <form class="panel glass sup-card" data-card><h2 class="sup-h">${icon("share")}The Chapter Card</h2>
      <p class="sup-sub">An image of what you did this year: no rankings, nothing to compare. You pick exactly what's on it.</p>
      <fieldset class="ch-picks"><legend class="sr-only">Show on the card</legend>${CARD_PICKS.map((p, i) => `<label class="sup-check"><input type="checkbox" name="p" value="${p.id}" ${i === 0 ? "checked" : ""}> ${esc(p.label)}</label>`).join("")}
        <label class="sup-check"><input type="checkbox" name="priv"> Hide numbers</label></fieldset>
      <div class="sup-row" role="group" aria-label="Shape">${btn("Story (9:16)", 'data-fmt="story"', true)}${btn("Post (4:5)", 'data-fmt="post"')}</div>
      <div class="ch-preview" aria-live="polite"></div>
    </form>`}
  </section>`;
  if (ch.empty) return;
  const root = view.firstElementChild, form = root.querySelector("[data-card]"), out = root.querySelector(".ch-preview");
  let fmt = "story", canvas = null;
  const draw = async () => {
    const S = await import("../game/share-card.js"), { themeFor } = await import("../game/dots.js");
    const dark = matchMedia?.("(prefers-color-scheme: dark)").matches;
    const f = new FormData(form), picks = f.getAll("p");
    canvas = S.drawChapter({ ch, theme: themeFor(dark ? "obsidian" : "clean", "indigo"), format: fmt, picks: picks.length ? picks : ["headline"], priv: f.has("priv") });
    canvas.className = "ch-canvas"; canvas.setAttribute("role", "img"); canvas.setAttribute("aria-label", `Your ${year} Chapter Card`);
    out.replaceChildren(canvas, Object.assign(document.createElement("div"), { className: "sup-row", innerHTML: `${btn(`${icon("share")}<span>Share</span>`, "data-share", true)}${btn("Save image", "data-save")}` }));
  };
  form.addEventListener("change", draw);
  root.addEventListener("click", async (e) => {
    const f = e.target.closest("[data-fmt]");
    if (f) { fmt = f.dataset.fmt; root.querySelectorAll("[data-fmt]").forEach((b) => { b.classList.toggle("btn-primary", b === f); b.classList.toggle("btn-ghost", b !== f); }); return draw(); }
    if (!canvas) return;
    const S = await import("../game/share-card.js"), picks = new FormData(form).getAll("p");
    if (e.target.closest("[data-share]")) { await S.shareCanvas(canvas, { file: `my-${year}-chapter.png`, title: `My ${year} Chapter` }); haptic("milestone"); ev_("chapter_card_shared", { picks: picks.length, format: fmt }); }
    if (e.target.closest("[data-save]")) { await S.saveCanvas(canvas, `my-${year}-chapter.png`); ev_("chapter_card_saved", { picks: picks.length, format: fmt }); }
  });
  ev_("chapter_open", { ready });
  draw().catch(() => {});
}

// ---------- in the wallet: the Evidence Grade on every item ----------
export function evidenceHtml(x, attempts = [], names = {}) {
  const a = assessedSummary(attempts, { names }), recent = x.ev.slice(0, 8);
  const what = (e) => (e.type === "pack_completed" ? `Study pack · ${e.metrics?.items || 0} cards${e.metrics?.checked ? " · checked" : ""}` : e.type === "drill_completed" ? `Flashcard reviews · ${e.metrics?.items || 0} answers` : e.type === "habit_done" ? "Habit" : e.type === "skill_checked" ? `Practical skill · ${e.metrics?.items || 0} items${e.metrics?.checker ? ` · checked by ${e.metrics.checker === "assessor" ? "an assessor" : "a peer"}` : ""}` : "Record");
  return `<article class="panel glass w-evidence" aria-labelledby="w-ev"><h2 id="w-ev">How it was proven</h2>
    <p class="sub">Every item says how it was proven. Only answers Gradify marked count as verified; anything you rated or made yourself is self-reported.</p>
    ${a.all ? `<div class="w-assessed"><p class="w-big">${esc(a.all.line)}</p>${gradeChip("assessment")}${a.subjects.length > 1 ? `<ul class="ch-list">${a.subjects.slice(0, 6).map((s) => `<li>${esc(s.line)}</li>`).join("")}</ul>` : ""}</div>`
      : `<p class="sub">Course questions you answer in Gradify's courses are marked as you go, and show here as ${gradeChip("assessment")}.</p>`}
    ${recent.length ? `<ul class="w-ev-list">${recent.map((e) => `<li><span><b>${esc(e.title)}</b><span class="small muted">${esc(what(e))} · ${new Date(e.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></span>${gradeChip(gradeOf(e))}</li>`).join("")}</ul>` : ""}
    <div class="pp-actions"><a class="btn btn-ghost pp-btn" href="#/chapter">${icon("book")}<span>Your ${chapterYear()} Chapter</span></a><a class="btn btn-ghost pp-btn" href="#/qualifications">${icon("badge")}<span>Qualifications</span></a>${FLAGS.skillChecks ? `<a class="btn btn-ghost pp-btn" href="#/skills">${icon("check")}<span>Practical skills</span></a>` : ""}<a class="btn btn-ghost pp-btn" href="#/social">${icon("lock")}<span>Visibility</span></a></div>
  </article>`;
}

// ---------- in the wallet: signed credentials ----------
export async function credentialsHtml(ctx) {
  const attempts = ctx.attempts || [], names = ctx.names || {}, a = assessedSummary(attempts, { names });
  if (ctx.store.mode !== "cloud") return `<article class="panel glass w-cred" aria-labelledby="w-cred-h"><h2 id="w-cred-h">${icon("award")}Signed credentials</h2><p class="sub">Sign in to turn your marked answers into a signed credential anyone can check.</p><p class="small"><a href="#/bring">Bring in a credential from elsewhere</a>: Open Badges 3.0 or W3C Verifiable Credentials, from a school, college or course.</p></article>`;
  const list = await ctx.store.db.from("credentials").select("id,subject,created_at,valid_until,revoked_at,credential").order("created_at", { ascending: false }).limit(20).then((r) => r.data || [], () => []);
  const live = list.filter((l) => !l.revoked_at);
  const options = [...(credentialReady(a.all) && a.subjects.length > 1 ? [{ v: "", label: `All my courses (${a.all.answers} answers)` }] : []), ...a.subjects.filter(credentialReady).map((s) => ({ v: s.subject, label: `${s.name} (${s.answers} answers)` }))];
  return `<article class="panel glass w-cred" aria-labelledby="w-cred-h"><h2 id="w-cred-h">${icon("award")}Signed credentials</h2>
    <p class="sub">A signed credential (Open Badges 3.0) states your marked answers in plain words. Anyone can check it's genuine on Gradify's verify page or with any Open Badges verifier, without an account. It never includes your email or account. You can switch it off at any time.</p>
    ${options.length ? `<form class="w-season-own" data-cred-new><label><span>For</span><select name="subject">${options.map((o) => `<option value="${esc(o.v)}">${esc(o.label)}</option>`).join("")}</select></label>
      <label><span>Name to show (optional)</span><input name="holder" maxlength="80" autocomplete="name" placeholder="Leave blank to keep it off"></label>
      <button class="btn btn-primary pp-btn" type="submit">Sign it</button></form>`
      : `<p class="sub">A credential needs at least ${CREDENTIAL_MIN.answers} marked course answers on ${CREDENTIAL_MIN.days} different days${a.all ? `. So far: ${a.all.answers} on ${a.all.days} ${a.all.days === 1 ? "day" : "days"}` : ""}.</p>`}
    <div class="w-cred-made" aria-live="polite"></div>
    ${live.length ? `<ul class="w-links">${live.map((l) => `<li><span><b>${esc(l.credential?.name || "Credential")}</b><span class="small muted">${esc(l.credential?.credentialSubject?.achievement?.description || "")} · signed ${fmtDay(l.created_at)}</span></span><span class="pp-actions">${btn("Copy link", `data-cred-copy="${esc(l.id)}"`)}${btn("Download", `data-cred-dl="${esc(l.id)}"`)}${FLAGS.europassExport ? btn("Europass copy", `data-cred-elm="${esc(l.id)}" title="An unsigned copy in the European Learning Model, pointing to this signed credential"`) : ""}${btn("Switch off", `data-cred-revoke="${esc(l.id)}"`)}</span></li>`).join("")}</ul>` : ""}
    <p class="small"><a href="#/bring">Bring in a credential from elsewhere</a>: Open Badges 3.0 or W3C Verifiable Credentials, from a school, college or course.</p>
  </article>`;
}
export function wireCredentials(view, ctx) {
  const box = view.querySelector(".w-cred"); if (!box) return;
  const made = box.querySelector(".w-cred-made");
  box.querySelector("[data-cred-new]")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target), b = e.target.querySelector("button[type=submit]"); b.disabled = true;
    const subject = String(f.get("subject") || "") || null;
    try {
      const { callFunction } = await import("../data/functions.js");
      const r = await callFunction(ctx.store, "issue-credential", { subject, holder: String(f.get("holder") || "").trim() || null, name: subject ? ctx.names?.[subject] || null : null }, { fallback: "The credential couldn't be signed just now. Try again in a moment." });
      const url = verifyUrl(r.id);
      made.innerHTML = `<div class="w-qr">${qrSvg(url, { label: "QR code to check your credential", size: 168 })}<div><p><b>${esc(r.credential.name)}</b><br>${esc(r.credential.credentialSubject.achievement.description)}</p><p><a href="${esc(url)}" target="_blank" rel="noopener">Check it on the verify page</a></p>${btn("Copy link", `data-cred-copy="${esc(r.id)}"`, true)}</div></div>`;
      haptic("milestone"); ev_("credential_issued", { scope: subject ? "subject" : "all" });
    } catch (err) { made.innerHTML = `<p class="small">${esc(err.message)}</p>`; }
    b.disabled = false;
  });
  box.addEventListener("click", async (e) => {
    const c = e.target.closest("[data-cred-copy]"), d = e.target.closest("[data-cred-dl]"), r = e.target.closest("[data-cred-revoke]"), m = e.target.closest("[data-cred-elm]");
    if (m) {
      const [{ data }, { elmFrom }] = await Promise.all([ctx.store.db.from("credentials").select("credential").eq("id", m.dataset.credElm).maybeSingle(), import("../wallet/elm.js")]);
      const doc = data && elmFrom(data.credential, { verifyUrl: verifyUrl(m.dataset.credElm) });
      if (doc) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(doc, null, 2)], { type: "application/ld+json" })); a.download = "gradify-credential-europass.jsonld"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); ev_("credential_downloaded", { format: "elm" }); }
    }
    if (c) { try { await navigator.clipboard.writeText(verifyUrl(c.dataset.credCopy)); c.textContent = "Copied"; haptic("correct"); } catch { ctx.toast(esc(verifyUrl(c.dataset.credCopy))); } }
    if (d) {
      const { data } = await ctx.store.db.from("credentials").select("credential").eq("id", d.dataset.credDl).maybeSingle();
      if (data) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data.credential, null, 2)], { type: "application/json" })); a.download = "gradify-credential.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); ev_("credential_downloaded", { format: "ob3" }); }
    }
    if (r) { r.disabled = true; await ctx.store.db.rpc("revoke_credential", { p_id: r.dataset.credRevoke }); haptic("swipe"); ev_("credential_revoked", {}); r.closest("li")?.remove(); }
  });
}
