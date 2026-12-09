// The Gradify Admin portal's screens (admin.html; strategy minutes §12, steps 1 to 3 and 6). Web only. Four panes:
// Card templates, Groups, Assign, and the Completion dashboard (name, card, status, time; nothing else). The page asks
// for no personal data and the dashboard can't show any: see dashboard.js. Off while the flag is off (flag.js).
import { esc } from "../core/text.js";
import { institutionsOn } from "./flag.js";
import * as api from "./client.js";
import { validateTemplate, validateGroup, describeRule, nextDue, dueFor, GROUP_KINDS, ARTIFACTS } from "./rules.js";
import { board, toCsv, STATUS_LABEL } from "./dashboard.js";
import { matrixRows, AUDIENCES } from "./matrix.js";

const today = () => new Date().toISOString().slice(0, 10);
const when = (t) => (t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "");
const MARK = { yes: "Yes", no: "No", grant: "Only with their grant", link: "Only what they picked", planned: "Not built yet" };

export async function mountAdmin(root, { db, on } = {}) {
  if (!institutionsOn(on)) { root.innerHTML = `<h1>Gradify Admin isn't open yet</h1><p class="sub">When it opens, institutions will be able to assign cards and see who's finished. Nothing is collected here.</p>`; return; }
  const { data: sess } = await db.auth.getSession();
  if (!sess?.session) return signIn(root, db, () => mountAdmin(root, { db, on }));
  const { data: insts } = await Promise.resolve(db.from("institutions").select("id, name")).catch(() => ({ data: [] }));
  if (!insts?.length) { root.innerHTML = `<h1>No institution on this account</h1><p class="sub">This account isn't an admin of an institution. Institutions are set up by Gradify, not from this page.</p>`; return; }
  const inst = insts[0];
  let pane = "templates";
  const load = async () => {
    const [{ data: templates }, { data: groups }, rows] = await Promise.all([
      Promise.resolve(db.from("card_templates").select("*").is("archived_at", null).order("created_at")).catch(() => ({ data: [] })),
      Promise.resolve(db.from("institution_groups").select("*").order("created_at")).catch(() => ({ data: [] })),
      api.completions(db, inst.id, { on }),
    ]);
    return { templates: templates || [], groups: groups || [], rows };
  };
  const draw = async (note = "") => {
    const d = await load(), b = board(rows_(d), { today: today() });
    const tabs = [["templates", "Card templates"], ["groups", "Groups"], ["assign", "Assign"], ["dashboard", "Dashboard"], ["access", "What you can see"]];
    root.innerHTML = `<div><p class="kicker">Gradify Admin</p><h1>${esc(inst.name)}</h1></div>
      <nav class="tabs" role="tablist">${tabs.map(([id, l]) => `<button type="button" role="tab" class="btn ${pane === id ? "btn-primary" : "btn-ghost"} pp-btn" aria-selected="${pane === id}" data-pane="${id}">${l}</button>`).join(" ")}</nav>
      <p class="fine" role="status">${esc(note)}</p>${paneHtml(pane, d, b)}`;
  };
  const rows_ = (d) => d.rows;
  const paneHtml = (id, d, b) => {
    if (id === "templates") return `<section class="box"><h2>Card templates</h2>
      <ul class="list">${d.templates.map((t) => `<li><strong>${esc(t.name)}</strong> <span class="fine">${esc(describeRule(t.rule))}${t.audience ? ` · ${esc(t.audience)}` : ""} · ${esc(ARTIFACTS[t.artifact])}</span></li>`).join("") || `<li class="fine">None yet.</li>`}</ul>
      <form data-template class="form"><label>Name <input name="name" required maxlength="80" placeholder="e.g. Fire safety refresher"></label>
        <label>When is it due <select name="kind"><option value="annual">Every year</option><option value="months">Every n months</option><option value="once">Once, on a date</option></select></label>
        <label>Months (if every n months) <input name="months" type="number" min="1" max="99" value="36"></label>
        <label>Date (if once) <input name="date" type="date"></label>
        <label>Opens this many days before it's due <input name="lead" type="number" min="0" max="365" value="30"></label>
        <label>Audience (a label) <input name="audience" maxlength="80" placeholder="e.g. all site staff"></label>
        <label>What proves it's done <select name="artifact">${Object.entries(ARTIFACTS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <button class="btn btn-primary pp-btn" type="submit">Create template</button></form></section>`;
    if (id === "groups") return `<section class="box"><h2>Groups</h2>
      <ul class="list">${d.groups.map((g) => `<li><strong>${esc(g.name)}</strong> <span class="fine">${esc(GROUP_KINDS[g.kind])} · join code <code>${esc(g.join_code)}</code></span></li>`).join("") || `<li class="fine">None yet.</li>`}</ul>
      <p class="fine">People join a group with its code, and choose the name you'll see. You never see their account.</p>
      <form data-group class="form"><label>Name <input name="name" required maxlength="60" placeholder="e.g. Site A, or Nurses"></label>
        <label>Kind <select name="kind">${Object.entries(GROUP_KINDS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <button class="btn btn-primary pp-btn" type="submit">Create group</button></form></section>`;
    if (id === "assign") return `<section class="box"><h2>Assign a card to a group</h2>${d.templates.length && d.groups.length ? `
      <form data-assign class="form"><label>Card <select name="template">${d.templates.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join("")}</select></label>
        <label>Group <select name="group">${d.groups.map((g) => `<option value="${esc(g.id)}">${esc(g.name)}</option>`).join("")}</select></label>
        <label>Due date <input name="due" type="date" required value="${esc(nextDue(d.templates[0].rule)?.due || "")}"></label>
        <p class="fine">Everyone in the group gets an invitation, and so does anyone who joins later. They choose whether to accept.</p>
        <button class="btn btn-primary pp-btn" type="submit">Send invitations</button></form>` : `<p class="fine">Create a template and a group first.</p>`}</section>`;
    if (id === "dashboard") return `<section class="box"><h2>Completion</h2>
      ${b.cards.length ? `<ul class="list">${b.cards.map((c) => `<li><strong>${esc(c.card)}</strong> <span class="fine">${c.completed} of ${c.total} completed${c.outstanding ? `, ${c.outstanding} to go` : ""}${c.overdue ? `, ${c.overdue} past due` : ""}</span></li>`).join("")}</ul>
      <table class="tbl"><thead><tr><th>Name</th><th>Card</th><th>Status</th><th>Time</th></tr></thead><tbody>${b.rows.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.card)}</td><td>${esc(STATUS_LABEL[r.status])}${r.overdue ? " (past due)" : ""}</td><td>${esc(when(r.at))}</td></tr>`).join("")}</tbody></table>
      <button class="btn btn-ghost pp-btn" type="button" data-csv>Download as CSV</button>` : `<p class="fine">Nothing yet.</p>`}
      <p class="fine">Name, card, status and time, only for people who accepted and haven't switched it off. No grades, no time on task, no other cards.</p></section>`;
    return `<section class="box"><h2>What you can see, and what people control</h2><p class="fine">One list per card. You only ever see the card you assigned, and four fields of it.</p>
      <table class="tbl"><thead><tr><th></th>${AUDIENCES.map((a) => `<th>${a === "self" ? "The person" : a === "partner" ? "A partner" : "An institution"}</th>`).join("")}</tr></thead>
      <tbody>${matrixRows().map((r) => `<tr><td>${esc(r.what)}</td>${AUDIENCES.map((a) => `<td>${esc(MARK[r[a]])}</td>`).join("")}</tr>`).join("")}</tbody></table></section>`;
  };
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-pane],[data-csv]"); if (!t) return;
    if (t.dataset.csv) { const { rows } = await load(); const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv" })), download: "completion.csv" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); return; }
    pane = t.dataset.pane; draw();
  });
  root.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
    if (e.target.matches("[data-template]")) {
      const v = validateTemplate({ name: f.name, audience: f.audience, artifact: f.artifact, rule: { kind: f.kind, months: f.months, date: f.date, lead_days: f.lead } });
      if (!v.ok) return draw(v.errors.join(" "));
      const r = await api.createTemplate(db, inst.id, v.template, { on }); return draw(r.ok ? "Template created." : "That didn't save. Check the details and try again.");
    }
    if (e.target.matches("[data-group]")) {
      const v = validateGroup(f); if (!v.ok) return draw(v.errors.join(" "));
      const r = await api.createGroup(db, inst.id, v.group, { on }); return draw(r.ok ? `Group created. Join code: ${r.join_code}` : "That didn't save. Try again.");
    }
    if (e.target.matches("[data-assign]")) {
      const t = (await load()).templates.find((x) => x.id === f.template), due = dueFor(t?.rule, f.due, {});
      const r = await api.assign(db, f.template, f.group, due, { on }); return draw(r.ok ? `${r.invited} ${r.invited === 1 ? "invitation" : "invitations"} sent.` : "That didn't send. Try again.");
    }
  });
  draw();
}

function signIn(root, db, done) {
  root.innerHTML = `<h1>Gradify Admin</h1><p class="sub">Sign in with the account your institution set up with Gradify.</p>
    <form class="form box" data-signin><label>Email <input name="email" type="email" required autocomplete="username"></label><label>Password <input name="password" type="password" required autocomplete="current-password"></label>
    <button class="btn btn-primary pp-btn" type="submit">Sign in</button><p class="fine" role="status" data-note></p></form>`;
  root.querySelector("[data-signin]").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    const { error } = await db.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) root.querySelector("[data-note]").textContent = "That didn't work. Check your email and password."; else done();
  });
}
