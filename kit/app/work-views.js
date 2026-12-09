// #/work: what an institution has assigned you (strategy minutes §12, steps 4 and 5; kit/institutions/). The institution
// is a guest in your wallet. This screen shows what each one can see (four fields of one card, nothing else), lets you
// accept, decline, mark done, switch their access off, leave, and export your records. Off until the flag is on
// (kit/institutions/flag.js). Buttons are .pp-btn. No countdowns, no "you'll lose" wording.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { institutionsOn } from "../institutions/flag.js";
import * as api from "../institutions/client.js";
import { inviteCopy, dueLine, LEAVE_COPY, WORK_TAG } from "../institutions/invite.js";
import { seesLine } from "../institutions/grants.js";
import { recordLine, exportRecords } from "../institutions/record.js";

const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const today = () => new Date().toISOString().slice(0, 10);

export async function renderWork(view, c) {
  if (!institutionsOn()) { view.innerHTML = `<section class="sup"><h1 class="sup-title">Nothing here yet</h1><p class="sup-sub"><a href="#/cards">Back to your cards</a></p></section>`; return; }
  const db = c.store?.db, work = await api.myWork(db), records = await api.myRecords(db);
  const sync = () => api.syncWork({ db, store: c.store, setWork: async ({ assigned, work: w }) => { const cards = { ...(c.x.learner.cards || {}), assigned, work: w }; c.x.learner = { ...c.x.learner, cards }; await c.saveLearner({ cards }); } }).catch(() => {});
  const row = (w) => {
    const inv = w.status === "invited", live = w.status === "accepted" || w.status === "completed";
    const copy = inviteCopy({ institution: w.institution, card: w.card, due: w.due });
    return `<li class="panel glass sup-card" data-id="${esc(w.id)}">
      <span class="kicker">${icon("shield")}${esc(WORK_TAG)} · ${esc(w.institution)}</span>
      <h2>${esc(w.card)}</h2>
      <p class="sup-sub">${esc(inv ? copy.body : dueLine(w, today()))}</p>
      <p class="sup-sub">${esc(inv ? copy.note : w.sees?.length ? seesLine(w.sees) : "They can't see anything about this card.")}</p>
      <div class="pp-actions">${inv ? `${btn(esc(copy.accept), `data-accept="${esc(w.id)}"`, true)}${btn(esc(copy.decline), `data-decline="${esc(w.id)}"`)}` : ""}
        ${w.status === "accepted" ? btn("I've done this", `data-complete="${esc(w.id)}"`, true) : ""}
        ${live && w.sees?.length ? btn("Stop them seeing this", `data-revoke="${esc(w.grant_id)}"`) : ""}</div></li>`;
  };
  const insts = [...new Map(work.map((w) => [w.institution_id, w.institution])).entries()];
  view.innerHTML = `<section class="sup" aria-labelledby="wk-h">
    <header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back to your cards">${icon("x")}</a><span class="kicker">${icon("shield")}${esc(WORK_TAG)}</span></header>
    <h1 id="wk-h" class="sup-title">${work.length ? "Assigned to you" : "Nothing assigned to you"}</h1>
    <p class="sup-sub">An institution can be a guest in your wallet. It only ever sees the one card it gave you, and you decide whether it does.</p>
    ${work.length ? `<ul class="adm-list">${work.map(row).join("")}</ul>` : ""}
    <form class="panel glass sup-card" data-join><h2>Join with a code</h2><p class="sup-sub">Your institution gives you a code. Pick the name you'd like them to see. It doesn't have to be your account name.</p>
      <label>Code <input name="code" required maxlength="40" autocomplete="off"></label> <label>Your name <input name="name" required maxlength="60"></label>
      <button type="submit" class="btn btn-primary pp-btn">Join</button><p class="small" role="status" data-note></p></form>
    ${records.length ? `<article class="panel glass sup-card"><h2>Your records</h2><p class="sup-sub">These are yours. They stay here if you leave or switch an institution's access off.</p>
      <ul class="adm-list">${records.map((r) => `<li>${esc(recordLine(r))}</li>`).join("")}</ul>${btn("Download my records", "data-export")}</article>` : ""}
    ${insts.length ? `<article class="panel glass sup-card"><h2>${esc(LEAVE_COPY.title)}</h2><p class="sup-sub">${esc(LEAVE_COPY.stops)} ${esc(LEAVE_COPY.stays)}</p>
      ${insts.map(([id, n]) => btn(`Leave ${esc(n)}`, `data-leave="${esc(id)}"`)).join(" ")}</article>` : ""}
  </section>`;
  const done = async (p) => { await p; await sync(); await renderWork(view, c); };
  view.onclick = (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.accept) done(api.accept(db, t.dataset.accept));
    else if (t.dataset.decline) done(api.decline(db, t.dataset.decline));
    else if (t.dataset.complete) done(api.complete(db, t.dataset.complete));
    else if (t.dataset.revoke) done(api.revokeGrant(db, t.dataset.revoke));
    else if (t.dataset.leave) done(api.leave(db, t.dataset.leave));
    else if (t.dataset.export) {
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([exportRecords(records)], { type: "application/json" })), download: "gradify-work-records.json" });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  };
  view.querySelector("[data-join]")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target), note = view.querySelector("[data-note]");
    const r = await api.joinGroup(db, String(f.get("code")), String(f.get("name")));
    if (r.ok) { await sync(); return renderWork(view, c); }
    note.textContent = r.reason === "missing" ? "That code isn't right. Check it with your institution." : "That didn't work. Try again in a moment.";
  });
}
