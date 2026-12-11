// Gradify Admin (institution.html): the web-only page for a school, college or employer (roadmap §12, P38 and P39).
// Create an institution, invite members by one-time code, make Card Templates (title, what counts as done, a due date,
// and for compliance training how long it stays valid), assign them, and see the dashboard: for each member, only the
// name they chose, the card, its status and when it changed, and anything they chose to submit.
// Needs a Gradify sign-in (the app's). Every call goes through the security-definer functions in
// supabase/migrations/20261221120000_institutions.sql. Buttons are .pp-btn. Events are consent-gated with no names or ids.
import { CloudStore } from "../data/store.js";
import { institutionAdmin } from "../data/institutions.js";
import { KINDS, ADMIN_STATUS, CONTRACTS_ON, reasonText, templateFrom, dashboardGrid, templateSummary, ADMIN_SEES } from "./rules.js";

import { esc } from "../core/text.js";
import { confirmDestructive } from "../ui/overlay.js";
const ev_ = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const when = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
const day = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
const joinUrl = (code) => new URL(`/app.html#/work/${code}`, location.origin).href;

export async function mountAdmin(root) {
  const store = await CloudStore.create().catch(() => null);
  const user = store ? (await store.db.auth.getUser().catch(() => ({ data: {} }))).data?.user : null;
  if (!store || !user) {
    root.innerHTML = `<section class="box"><h1>Gradify Admin</h1><p class="sub">Sign in with your Gradify account first, then come back to this page.</p>
      <p><a class="btn btn-primary pp-btn" href="/app.html#/account">Sign in</a></p></section>`;
    return;
  }
  const A = institutionAdmin(store);
  let current = null;
  const say = (t) => { const el = root.querySelector("[data-say]"); if (el) el.textContent = t || ""; };

  async function home() {
    const mine = await A.mine();
    if (!current && mine.length) current = mine[0].id;
    if (!current) return createForm(mine);
    return dashboard(mine);
  }

  function createForm(mine) {
    root.innerHTML = `<section class="box"><p class="kicker">Gradify Admin</p><h1>Set up your institution</h1>
      <p class="sub">You'll be able to invite people by code and send them cards. They choose whether to join, and see exactly what you'll see.</p>
      ${pilotNote()}
      <form data-create class="form"><label><span>Name</span><input name="name" maxlength="80" required placeholder="e.g. Riverside College"></label>
        <label><span>Type</span><select name="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <p class="fine" data-say role="status" aria-live="polite"></p>
        <div class="row"><button class="btn btn-primary pp-btn" type="submit">Create</button>${mine.length ? btn("Cancel", "data-cancel") : ""}</div></form></section>`;
    const box = root.firstElementChild;
    box.querySelector("[data-cancel]")?.addEventListener("click", () => { current = mine[0].id; home(); });
    box.querySelector("[data-create]").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      const r = await A.create(String(f.get("name") || ""), String(f.get("kind")));
      if (r?.ok === false) { say(reasonText(r.reason)); return; }
      current = r.id; ev_("institution_created", { kind: r.kind }); home();
    });
  }

  const pilotNote = () => (CONTRACTS_ON ? "" : `<p class="fine">This is a free pilot. There's nothing to pay and no contract to sign.</p>`);

  async function dashboard(mine) {
    const d = await A.dashboard(current);
    if (d?.ok === false) { root.innerHTML = `<section class="box"><p class="sub">${esc(reasonText(d.reason))}</p></section>`; return; }
    const g = dashboardGrid(d), sum = templateSummary(d);
    const cell = (c) => (c ? `<span class="st st-${esc(c.status)}">${esc(ADMIN_STATUS[c.status] || c.status)}</span><span class="fine">${esc(when(c.at))}${c.valid_until ? ` · valid until ${esc(day(c.valid_until))}` : ""}</span>${c.artifact ? `<details><summary>What they submitted</summary><p>${esc([c.artifact.title, c.artifact.note].filter(Boolean).join(" · "))}${c.artifact.link ? ` <a href="${esc(c.artifact.link)}" rel="noopener noreferrer" target="_blank">link</a>` : ""}</p></details>` : ""}` : `<span class="fine">Not assigned</span>`);
    root.innerHTML = `<div class="stack">
      <section class="box"><div class="row spread"><div><p class="kicker">Gradify Admin · ${esc(KINDS[d.institution.kind] || "")}</p><h1>${esc(d.institution.name)}</h1></div>
        <div class="row">${mine.length > 1 ? `<label><span class="sr-only">Institution</span><select data-pick>${mine.map((i) => `<option value="${esc(i.id)}" ${i.id === current ? "selected" : ""}>${esc(i.name)}</option>`).join("")}</select></label>` : ""}${btn("New institution", "data-new")}</div></div>
        <p class="sub">${d.members.length} ${d.members.length === 1 ? "member" : "members"}${d.invites_open ? ` · ${d.invites_open} ${d.invites_open === 1 ? "code" : "codes"} not used yet` : ""}</p>
        <details><summary>What you can see</summary><p class="fine">Each member decides to join, and can leave at any time; when they leave you lose access to their cards. You see only:</p><ul class="fine">${ADMIN_SEES.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></details>
        ${pilotNote()}
        <p class="fine" data-say role="status" aria-live="polite"></p></section>

      <section class="box"><h2>Invite someone</h2><p class="sub">Each code works once, for one person, for 14 days. Send it however you normally would.</p>
        <div class="row">${btn("Make a code", "data-invite", true)}</div><div data-code aria-live="polite"></div></section>

      <section class="box"><h2>Cards</h2>
        ${d.templates.length ? `<ul class="list">${d.templates.map((t) => { const s = sum[t.id] || {}; return `<li><div><b>${esc(t.title)}</b> <span class="fine">${t.kind === "compliance" ? `Compliance · valid ${t.valid_months} months` : "Task"}${t.due_date ? ` · due ${esc(day(t.due_date))}` : ""}</span><p class="fine">Done means: ${esc(t.done_rule)}</p><p class="fine">${s.done || 0} done · ${s.accepted || 0} accepted · ${s.offered || 0} waiting${s.declined ? ` · ${s.declined} not taken on` : ""}${s.expired ? ` · ${s.expired} expired` : ""}</p></div>
          <div class="row"><label><span class="sr-only">Assign to</span><select data-to="${esc(t.id)}"><option value="">Everyone</option>${d.members.map((m) => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join("")}</select></label>${btn("Assign", `data-assign="${esc(t.id)}"`)}</div></li>`; }).join("")}</ul>` : `<p class="sub">No cards yet. Make one below.</p>`}
        <form data-template class="form"><h3>New card</h3>
          <label><span>Title</span><input name="title" maxlength="80" required placeholder="e.g. Fire safety refresher"></label>
          <label><span>What counts as done</span><textarea name="done_rule" maxlength="400" rows="2" required placeholder="e.g. Finish the online module and upload the certificate"></textarea></label>
          <label><span>Due date (optional)</span><input name="due_date" type="date"></label>
          <label><span>Type</span><select name="kind"><option value="task">A one-off task</option><option value="compliance">Training that has to be renewed</option></select></label>
          <label data-months hidden><span>Stays valid for (months)</span><input name="valid_months" type="number" min="1" max="120" value="12"></label>
          <div class="row"><button class="btn btn-primary pp-btn" type="submit">Make the card</button></div></form></section>

      <section class="box"><h2>Dashboard</h2>
        ${g.rows.length && g.columns.length ? `<div class="scroll"><table><thead><tr><th scope="col">Member</th>${g.columns.map((c) => `<th scope="col">${esc(c.title)}</th>`).join("")}<th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>${g.rows.map((r) => `<tr><th scope="row">${esc(r.name)}</th>${r.cells.map((c) => `<td>${cell(c)}</td>`).join("")}<td>${btn("Remove", `data-remove="${esc(r.id)}" data-name="${esc(r.name)}"`)}</td></tr>`).join("")}</tbody></table></div>`
          : `<p class="sub">${g.rows.length ? "Make a card and assign it to see progress here." : "Members appear here once they've joined with a code."}</p>`}</section>
    </div>`;
    const box = root.firstElementChild;
    box.querySelector("[data-pick]")?.addEventListener("change", (e) => { current = e.target.value; home(); });
    box.querySelector("[data-new]").addEventListener("click", () => createForm(mine));
    const kind = box.querySelector("[data-template] [name=kind]");
    kind.addEventListener("change", () => { box.querySelector("[data-months]").hidden = kind.value !== "compliance"; });
    box.querySelector("[data-template]").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
      const { template, problem } = templateFrom(f);
      if (problem) { say(reasonText(problem)); return; }
      const r = await A.template(current, template);
      if (r?.ok === false) { say(reasonText(r.reason)); return; }
      ev_("institution_template_created", { kind: template.kind }); home();
    });
    box.addEventListener("click", async (e) => {
      const t = e.target.closest("button"); if (!t) return;
      if (t.matches("[data-invite]")) {
        t.disabled = true; const r = await A.invite(current); t.disabled = false;
        if (r?.ok === false) { say(reasonText(r.reason)); return; }
        box.querySelector("[data-code]").innerHTML = `<p><b class="code">${esc(r.code)}</b></p><p class="fine">They enter it in Gradify under Work, or open <a href="${esc(joinUrl(r.code))}">${esc(joinUrl(r.code))}</a>. Until ${esc(when(r.expires_at))}.</p>`;
        ev_("institution_invite_made");
      } else if (t.dataset.assign) {
        const to = box.querySelector(`[data-to="${CSS.escape(t.dataset.assign)}"]`).value || null;
        t.disabled = true; const r = await A.assign(t.dataset.assign, to); t.disabled = false;
        if (r?.ok === false) { say(reasonText(r.reason)); return; }
        say(r.assigned ? `Sent to ${r.assigned} ${r.assigned === 1 ? "person" : "people"}. Each of them decides whether to take it on.` : "Everyone you picked already has this card open.");
        ev_("institution_card_assigned", { n: r.assigned }); setTimeout(home, 1200);
      } else if (t.dataset.remove) {
        if (!(await confirmDestructive({ title: `Remove ${t.dataset.name}?`, body: "Your access to their cards ends straight away. They keep their own record.", confirm: "Remove" }))) return;
        const r = await A.remove(t.dataset.remove);
        if (r?.ok === false) { say(reasonText(r.reason)); return; }
        ev_("institution_member_removed"); home();
      }
    });
  }
  await home();
}
