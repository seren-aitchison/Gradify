// The library in the app (docs/LIBRARY.md): publish a study pack for review (on its page), see your submissions
// (#/library), and, for moderators only, review the queue (#/review). Nothing is public until a moderator approves it.
import { LEVELS, RULES_URL, STATUS_TEXT, submissionProblems, libraryCards, slugFor, submitToLibrary, mySubmissions, withdrawSubmission, isModerator, reviewQueue, reportsFor, moderate } from "../data/library.js";
import { confirmDestructive } from "../ui/overlay.js";

const ev = (name, p = {}) => { try { globalThis.gradifyConsent?.event(name, p); } catch { /* analytics off */ } };

/** The panel on a study pack's page: signed in only (a public resource needs an author who can withdraw it). */
export function publishPanelHtml({ signedIn, title, n, esc }) {
  if (!signedIn || n < 5) return "";
  return `<article class="panel glass lib-panel" id="lib-panel"><div><h3>Help other students revise</h3>
    <p class="sub">Send this pack to the Gradify library. A person at Gradify checks it before it's public; once approved, anyone can find it, study it free and save it. You can withdraw it at any time.</p></div>
    <button type="button" class="btn btn-light lg btn-sm" id="lib-open"><span>Submit to the library</span></button>
    <form id="lib-form" class="lib-form" hidden>
      <label>Title<input name="title" maxlength="90" required value="${esc(String(title).slice(0, 90))}"></label>
      <label>Subject<select name="subject" required><option value="">Choose…</option></select></label>
      <label>Level<select name="level" required>${LEVELS.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
      <label>What it covers <em>(optional)</em><textarea name="description" maxlength="300" rows="2"></textarea></label>
      <label class="check"><input type="checkbox" name="rights"> <span>I wrote these cards myself, they contain no one's personal details, and I have the right to share them. They're not copied from textbooks, paid revision guides, past papers or mark schemes (<a href="${RULES_URL}" target="_blank" rel="noopener">library rules</a>).</span></label>
      <p class="lib-problems" role="alert" aria-live="polite"></p>
      <button class="btn btn-primary lg btn-sm" type="submit"><span>Send for review</span></button>
    </form></article>`;
}
export function wirePublishPanel({ view, store, cards, catalogue, toast, esc }) {
  const panel = view.querySelector("#lib-panel"); if (!panel) return;
  const form = panel.querySelector("#lib-form"), sel = form.querySelector("[name=subject]");
  sel.insertAdjacentHTML("beforeend", catalogue.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join(""));
  panel.querySelector("#lib-open").addEventListener("click", (e) => { e.currentTarget.hidden = true; form.hidden = false; form.querySelector("[name=title]").focus(); ev("library_submit_open"); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form), s = { title: f.get("title"), subject: f.get("subject"), level: f.get("level"), description: f.get("description"), cards, rightsConfirmed: Boolean(f.get("rights")) };
    const problems = submissionProblems(s), out = form.querySelector(".lib-problems");
    if (problems.length) { out.innerHTML = problems.map(esc).join("<br>"); return; }
    const btn = form.querySelector("button[type=submit]"); btn.disabled = true;
    try {
      await submitToLibrary(store, s); ev("library_submitted", { cards: libraryCards(cards).length, level: s.level });
      panel.innerHTML = `<div><h3>Sent for review</h3><p class="sub">Thank you. A person at Gradify will check it, usually within a few days. Follow it in <a href="#/library">your library submissions</a>.</p></div>`;
    } catch (err) { btn.disabled = false; out.textContent = err.message; toast(esc(err.message)); }
  });
}

/** #/library: the student's own submissions, their status and the reviewer's note, with withdraw. */
export async function renderMyLibrary({ view, store, esc, toast, signedIn }) {
  if (!signedIn) { view.innerHTML = `<div class="panel glass"><h3>Your library submissions</h3><p class="sub">Sign in to submit study packs to the Gradify library and follow their review.</p><a class="btn btn-primary lg" href="#/account"><span>Sign in</span></a></div>`; return; }
  const rows = await mySubmissions(store).catch((e) => { toast(esc(e.message)); return []; });
  view.innerHTML = `<section class="lib-mine"><h1>Your library submissions</h1><p class="sub">Packs you've sent to the <a href="/library/">Gradify library</a>. Nothing is public until a person at Gradify approves it.</p>
    ${rows.length ? `<ul class="lib-list">${rows.map((r) => `<li><div><b>${esc(r.title)}</b><span class="g-pill ${r.status === "approved" ? "ok" : r.status === "pending" ? "" : "warn"}">${esc(STATUS_TEXT[r.status] || r.status)}</span>${r.review_note ? `<p class="sub">Reviewer: ${esc(r.review_note)}</p>` : ""}</div>
      ${["pending", "approved", "changes_requested", "unpublished"].includes(r.status) ? `<button type="button" class="btn btn-ghost btn-sm" data-withdraw="${esc(r.id)}"><span>Withdraw</span></button>` : ""}</li>`).join("")}</ul>` : `<p>You haven't submitted anything yet. Open one of your study packs and choose “Submit to the library”.</p>`}
  </section>`;
  view.querySelectorAll("[data-withdraw]").forEach((b) => b.addEventListener("click", async () => {
    if (!(await confirmDestructive({ title: "Withdraw this pack from the library?", body: "It stops being public straight away.", confirm: "Withdraw it", cancel: "Keep it public" }))) return;
    try { await withdrawSubmission(store, b.dataset.withdraw); toast("Withdrawn."); await renderMyLibrary({ view, store, esc, toast, signedIn }); } catch (e) { toast(esc(e.message)); }
  }));
}

/** #/review: moderators only. Preview every card, then approve (under an editable address), ask for changes, reject or unpublish. */
export async function renderReview({ view, store, esc, toast, signedIn }) {
  if (!signedIn || !(await isModerator(store))) { view.innerHTML = `<div class="panel glass"><h3>Library review</h3><p class="sub">This page is for Gradify's library moderators.</p></div>`; return; }
  const rows = await reviewQueue(store), reports = await reportsFor(store, rows.map((r) => r.id)).catch(() => []);
  const byId = (id) => reports.filter((x) => x.resource_id === id);
  view.innerHTML = `<section class="lib-review"><h1>Library review</h1><p class="sub">${rows.length} waiting. Check each card: written by the student, accurate, useful, no personal details, nothing copied from paid or exam-board material. Approved packs become public pages and can be indexed by search engines.</p>
    ${rows.map((r) => `<article class="panel glass lib-item" data-id="${esc(r.id)}">
      <h2>${esc(r.title)}</h2><p class="sub">${esc(r.subject)} · ${esc(r.level)} · ${r.cards.length} cards · ${esc(STATUS_TEXT[r.status])}${r.submitted_at ? ` · sent ${esc(new Date(r.submitted_at).toLocaleDateString("en-GB"))}` : ""}</p>
      ${r.description ? `<p>${esc(r.description)}</p>` : ""}
      ${byId(r.id).length ? `<div class="lib-reports"><b>Reports</b><ul>${byId(r.id).map((x) => `<li>${esc(x.reason)}${x.details ? `: ${esc(x.details)}` : ""}</li>`).join("")}</ul></div>` : ""}
      <ol class="lib-cards">${r.cards.map(([f, b]) => `<li><b>${esc(f)}</b><span>${esc(b)}</span></li>`).join("")}</ol>
      ${submissionProblems({ title: r.title, subject: r.subject, level: r.level, description: r.description || "", cards: r.cards.map(([front, back, topic]) => ({ front, back, topic })), rightsConfirmed: r.rights_confirmed }).map((p) => `<p class="lib-flag">⚠ ${esc(p)}</p>`).join("")}
      <label>Address<input name="slug" value="${esc(slugFor(r))}" pattern="[a-z0-9]+(-[a-z0-9]+)*"></label>
      <label>Note to the student <em>(needed to ask for changes or reject)</em><textarea name="note" rows="2" maxlength="1000"></textarea></label>
      <div class="row-actions"><button type="button" class="btn btn-primary btn-sm" data-act="approved"><span>${r.status === "approved" ? "Keep published" : "Approve and publish"}</span></button><button type="button" class="btn btn-light btn-sm" data-act="changes_requested"><span>Ask for changes</span></button><button type="button" class="btn btn-ghost btn-sm" data-act="rejected"><span>Reject</span></button>${r.status === "approved" ? `<button type="button" class="btn btn-ghost btn-sm danger" data-act="unpublished"><span>Unpublish</span></button>` : ""}</div>
    </article>`).join("") || "<p>Nothing to review. 🎉</p>"}</section>`;
  view.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", async () => {
    const box = b.closest(".lib-item"), act = b.dataset.act, note = box.querySelector("[name=note]").value.trim() || null, slug = box.querySelector("[name=slug]").value.trim();
    if ((act === "changes_requested" || act === "rejected") && !note) { toast("Add a note so the student knows why."); return; }
    try { await moderate(store, box.dataset.id, act, { note, slug: act === "approved" ? slug : null }); ev("library_moderated", { action: act }); box.remove(); toast(act === "approved" ? `Published at /library/${slug}/ (search pages update within two hours).` : "Done."); }
    catch (e) { toast(esc(e.message)); }
  }));
}
