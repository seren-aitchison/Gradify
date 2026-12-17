// The Work card on screen (roadmap §12, P38 and P39; strategy minutes "the institution is a guest in the user's wallet"):
//   #/work          the learner's work cards: answer an offer, finish a card and choose what (if anything) to submit,
//                   take a submission back, renewals for compliance training, the institutions they belong to, leave
//   #/work/<code>   join a school, college or employer with its one-time code: what they'll see, then a yes
// The record is the learner's: cards they finished stay here after they leave, marked as no longer visible to anyone.
// Not on JuniorGradify. Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated, with no names or ids.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { currentSite } from "../core/site.js";
import { work } from "../data/institutions.js";
import { KINDS, SEES, NEVER_SEES, LEAVE_LINE, reasonText, cleanCode } from "../institution/rules.js";
import { statusText, renewals, reminderDue, cleanArtifact, mirror, hasWork } from "../cards/compliance/index.js";
import { confirmDestructive } from "../ui/overlay.js";
import { toastLine } from "../ui/feedback.js";   // their status lines go to the one toast

const ev_ = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back to your cards">${icon("x")}</a><span class="kicker">${icon("shield")}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const junior = (c) => /^JuniorGradify$/.test(currentSite() || "") || /^JuniorGradify$/.test(c.x.profile?.site || "");
const seesList = () => `<ul class="sup-list">${SEES.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><p class="sup-sub">${esc(NEVER_SEES)}</p>`;

// keep the Work card in the stack (and its face) in step with the record, without the artifacts
async function sync(c, cards, sent) {
  const assigned = new Set(c.x.learner.cards?.assigned || []);
  if (hasWork(cards)) assigned.add("compliance"); else assigned.delete("compliance");
  const patch = { work: { cards: mirror(cards), sent: (sent || c.x.learner.work?.sent || []).slice(-100) }, cards: { ...(c.x.learner.cards || {}), assigned: [...assigned] } };
  c.x.learner = { ...c.x.learner, ...patch };
  try { await c.saveLearner(patch); } catch { /* kept for next time */ }
}

export async function renderWork(view, c, arg = "") {
  if (junior(c)) { view.innerHTML = `<section class="sup">${head("Work")}<p class="sup-note">This part of Gradify isn't available here.</p></section>`; return; }
  if (c.store.mode !== "cloud") { view.innerHTML = `<section class="sup">${head("Work")}<p class="sup-note">Cards from a school, college or employer need an account. Everything else works without one.</p><a class="btn btn-primary pp-btn" href="#/account">Sign in</a></section>`; return; }
  const W = work(c.store), code = cleanCode(arg);
  if (code) return renderJoin(view, c, W, code);
  const [cards, insts] = await Promise.all([W.cards(), W.institutions()]);
  // in-app renewal reminders: one per band before an expiry, each shown once (kit/cards/compliance reminderDue)
  const sent = [...(c.x.learner.work?.sent || [])], notes = [];
  for (const w of cards) { const r = reminderDue(w, { sent }); if (r) { notes.push(r.body); sent.push(r.key); } }
  sync(c, cards, sent);
  const live = insts.filter((i) => !i.left_at), left = insts.filter((i) => i.left_at);
  const ren = renewals(cards);
  const cardHtml = (w) => {
    const gone = !w.visible_to_institution;
    const actions = gone ? "" : w.status === "offered" ? `${btn("Take it on", `data-accept="${esc(w.id)}"`, true)}${btn("Not now", `data-decline="${esc(w.id)}"`)}`
      : w.status === "declined" ? btn("Take it on after all", `data-accept="${esc(w.id)}"`)
      : w.status === "accepted" ? btn("Mark it done", `data-finish="${esc(w.id)}"`, true)
      : w.status === "done" ? `${w.artifact ? btn(w.shared ? "Take back what I submitted" : "Submit it to them", `data-share="${esc(w.id)}" data-on="${w.shared ? "0" : "1"}"`) : ""}${w.kind === "compliance" ? btn("I've done the refresher", `data-finish="${esc(w.id)}"`) : ""}` : "";
    return `<li class="panel glass sup-card" data-item="${esc(w.id)}"><p><b>${esc(w.title)}</b> <span class="small muted">· Work · ${esc(w.institution)}</span></p>
      <p class="sup-sub">${esc(w.done_rule)}</p>
      <p class="small">${esc(statusText(w))}${gone ? " · Only you can see this now" : w.status === "done" ? (w.shared ? " · They can see what you submitted" : " · They see that it's done, nothing more") : ""}</p>
      ${w.artifact ? `<p class="small muted">Your note: ${esc([w.artifact.title, w.artifact.note].filter(Boolean).join(" · "))}${w.artifact.link ? ` · <a href="${esc(w.artifact.link)}" rel="noopener" target="_blank">link</a>` : ""}</p>` : ""}
      <form class="sup-finish" data-form="${esc(w.id)}" hidden>
        <p class="sup-sub">What would you like to keep with it? This is yours. Sending it to ${esc(w.institution)} is up to you.</p>
        <label><span>Title (optional)</span><input class="input" name="title" maxlength="80" placeholder="e.g. Certificate"></label>
        <label><span>Note (optional)</span><textarea class="input" name="note" maxlength="600" rows="2"></textarea></label>
        <label><span>Link (optional)</span><input class="input" name="link" type="url" maxlength="300" placeholder="https://"></label>
        <label class="w-check"><input type="checkbox" name="share"><span>Submit this to ${esc(w.institution)}</span></label>
        <div class="sup-row"><button class="btn btn-primary pp-btn" type="submit">Done</button></div>
      </form>
      <div class="sup-row">${actions}</div></li>`;
  };
  const open = cards.filter((w) => w.visible_to_institution && w.status !== "done"), record = cards.filter((w) => w.status === "done" || !w.visible_to_institution);
  view.innerHTML = `<section class="sup" aria-labelledby="work-h">
    ${head("Work", "Cards from a school, college or employer you joined.")}
    <h1 id="work-h" class="sup-title">Your work cards</h1>
    ${notes.map((n) => `<p class="sup-note">${esc(n)}</p>`).join("")}
    ${ren.length && !notes.length ? `<p class="sup-note">${esc(ren[0].line)} ${esc(ren[0].why)}</p>` : ""}
    ${open.length ? `<ul class="sup-list work-list">${open.map(cardHtml).join("")}</ul>` : `<p class="sup-sub">Nothing to do here right now.</p>`}
    ${record.length ? `<h2 class="sup-h2">On your record</h2><ul class="sup-list work-list">${record.map(cardHtml).join("")}</ul>` : ""}
    <h2 class="sup-h2">Where you're a member</h2>
    ${live.length ? `<ul class="sup-list">${live.map((i) => `<li class="sup-row"><span><b>${esc(i.name)}</b> <span class="small muted">${esc(KINDS[i.kind] || "")} · shown as ${esc(i.shown_as)}</span></span>${btn("Leave", `data-leave="${esc(i.id)}" data-name="${esc(i.name)}"`)}</li>`).join("")}</ul>` : `<p class="sup-sub">None yet.</p>`}
    ${left.length ? `<p class="small muted">Left: ${left.map((i) => esc(i.name)).join(", ")}. They can't see anything of yours.</p>` : ""}
    <details class="sup-more"><summary>What an institution can see</summary>${seesList()}<p class="sup-sub">${esc(LEAVE_LINE)}</p></details>
    <form class="sup-row" data-code><label class="sr-only" for="work-code">A code from your school, college or employer</label><input id="work-code" class="input" maxlength="14" placeholder="Code from your school or employer" autocomplete="off">${btn("Join", 'type="submit"')}</form>
  </section>`;
  const root = view.firstElementChild, say = (t) => { toastLine().textContent = t || ""; };
  const again = () => c.rerender();
  root.querySelector("[data-code]").addEventListener("submit", (e) => { e.preventDefault(); const k = cleanCode(root.querySelector("#work-code").value); if (k.length === 10) location.hash = `#/work/${k}`; else say("That code should be 10 letters and numbers."); });
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.accept || t.dataset.decline) {
      t.disabled = true; const yes = Boolean(t.dataset.accept);
      const r = await W.answer(t.dataset.accept || t.dataset.decline, yes);
      if (r?.ok === false) { say(reasonText(r.reason)); t.disabled = false; return; }
      haptic(yes ? "saved" : "swipe"); ev_(yes ? "work_card_accepted" : "work_card_declined"); again();
    } else if (t.dataset.finish) {
      const f = root.querySelector(`[data-form="${CSS.escape(t.dataset.finish)}"]`); f.hidden = !f.hidden; if (!f.hidden) f.querySelector("input")?.focus();
    } else if (t.dataset.share) {
      t.disabled = true; const on = t.dataset.on === "1";
      const r = await W.share(t.dataset.share, on);
      if (r?.ok === false) { say(reasonText(r.reason)); t.disabled = false; return; }
      ev_("work_artifact_shared", { on }); again();
    } else if (t.dataset.leave) {
      if (!(await confirmDestructive({ title: `Leave ${t.dataset.name}?`, body: LEAVE_LINE, confirm: "Leave" }))) return;
      t.disabled = true; const r = await W.leave(t.dataset.leave);
      if (r?.ok === false) { say(reasonText(r.reason)); t.disabled = false; return; }
      haptic("swipe"); ev_("institution_left"); again();
    }
  });
  root.querySelectorAll("[data-form]").forEach((f) => f.addEventListener("submit", async (e) => {
    e.preventDefault(); const d = new FormData(f), art = cleanArtifact({ title: d.get("title"), note: d.get("note"), link: d.get("link") });
    const share = Boolean(d.get("share")) && Boolean(art);
    const b = f.querySelector("button[type=submit]"); b.disabled = true;
    const r = await W.complete(f.dataset.form, art, share);
    if (r?.ok === false) { say(reasonText(r.reason)); b.disabled = false; return; }
    haptic("milestone"); ev_("work_card_done", { submitted: share }); again();
  }));
}

async function renderJoin(view, c, W, code) {
  const p = await W.preview(code);
  if (p?.ok === false) { view.innerHTML = `<section class="sup">${head("Join")}<p class="sup-note">${esc(reasonText(p.reason))}</p><a class="btn btn-ghost pp-btn" href="#/work">Back to Work</a></section>`; return; }
  if (p.member) { location.replace("#/work"); return; }
  const suggested = c.x.profile?.display_name || "";
  view.innerHTML = `<section class="sup" aria-labelledby="join-h">
    ${head("Join", "")}
    <h1 id="join-h" class="sup-title">${esc(p.name)} would like to send you cards</h1>
    <p class="sup-sub">${esc(KINDS[p.kind] || "Organisation")}. If you say yes, they can see only this:</p>
    ${seesList()}
    <p class="sup-sub">${esc(LEAVE_LINE)} Each card they send, you can take on or not.</p>
    <form class="sup-finish" data-join>
      <label><span>The name they'll see</span><input class="input" name="name" maxlength="60" required value="${esc(suggested)}" autocomplete="name"></label>
      <label class="w-check"><input type="checkbox" name="yes" required><span>Yes, I'd like to join ${esc(p.name)} on these terms</span></label>
      <div class="sup-row"><button class="btn btn-primary pp-btn" type="submit">Join</button><a class="btn btn-ghost pp-btn" href="#/work">Not now</a></div>
    </form>
  </section>`;
  const root = view.firstElementChild;
  root.querySelector("[data-join]").addEventListener("submit", async (e) => {
    e.preventDefault(); const d = new FormData(e.target), b = e.target.querySelector("button[type=submit]");
    b.disabled = true;
    const r = await W.join(code, String(d.get("name") || ""), Boolean(d.get("yes")));
    if (r?.ok === false) { toastLine().textContent = reasonText(r.reason); b.disabled = false; return; }
    haptic("saved"); ev_("institution_joined", { kind: p.kind }); location.hash = "#/work";
  });
}
