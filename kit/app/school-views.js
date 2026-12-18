// School accounts (#/classes/school): join or make a school, see every linked class (admins), invite and manage
// teachers, move a class to another teacher, and share templates inside the school.
import { esc } from "../core/text.js";
import { confirmDestructive } from "../ui/overlay.js";

const ROLE = { admin: "Admin", teacher: "Teacher" };
const askOk = (title, body, label) => confirmDestructive({ title, body, confirm: label });

export async function renderSchool(view, c, api, head, btn, say, CSS) {
  const hash = location.hash.split("/");              // #/classes/school/<id>
  const sid = hash[3] && hash[3] !== "" ? hash[3] : null;
  if (sid) return one(view, api, sid, head, btn, say, CSS);
  const mine = await api.schools(), biller = await api.billingIs();
  view.innerHTML = `${CSS}<section class="sup classes">${head("Your school", "#/classes")}
    <p class="sub">A school account lets a head of department or admin see every linked class at a glance, move a class to another teacher, and keep a shared set of tasks. Admins see class names, counts and average scores: never individual students.</p>
    ${mine.length ? `<ul class="cl-list">${mine.map((s) => `<li class="panel glass"><a href="#/classes/school/${esc(s.id)}"><b>${esc(s.name)}</b> <span class="cl-chip">${esc(ROLE[s.role] || s.role)}</span><span class="sub">${s.teachers} teacher${s.teachers === 1 ? "" : "s"} · ${s.classes} class${s.classes === 1 ? "" : "es"}</span></a></li>`).join("")}</ul>` : ""}
    <form id="sc-new" class="panel glass"><label class="field"><span>Make a school</span><input name="name" maxlength="80" placeholder="Oakfield School" required></label><p>${btn("Make the school", 'type="submit"', true)}</p></form>
    <form id="sc-join" class="panel glass"><label class="field"><span>Join with a code</span><input name="code" maxlength="9" autocapitalize="characters" autocomplete="off" required style="font:700 18px ui-monospace,monospace;letter-spacing:.1em"></label><p>${btn("Join", 'type="submit"')}</p></form>
    ${biller ? `<p><a class="btn" href="#/classes/billing">Billing desk</a></p>` : ""}
    <p id="sc-msg" class="sub" role="status"></p></section>`;
  const msg = (t) => { view.querySelector("#sc-msg").textContent = t; };
  view.querySelector("#sc-new").onsubmit = async (e) => { e.preventDefault(); const r = await api.schoolCreate(e.target.name.value); if (r?.ok) location.hash = `#/classes/school/${r.id}`; else msg(r?.reason === "name" ? "Give the school a name (3 letters or more)." : r?.reason === "limit" ? "You can make up to 3 schools." : say(r, "Sign in to make a school.")); };
  view.querySelector("#sc-join").onsubmit = async (e) => { e.preventDefault(); const r = await api.schoolJoin(e.target.code.value); if (r?.ok) location.hash = `#/classes/school/${r.id}`; else msg(r?.reason === "invite" ? "That code isn't right, or it has been used or has run out." : say(r, "Sign in to join a school.")); };
}

async function one(view, api, sid, head, btn, say, CSS) {
  const d = await api.schoolDash(sid);
  if (!d?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Your school", "#/classes/school")}<p class="sub">${esc(say(d, "That school isn't available."))}</p></section>`; return; }
  const admin = d.role === "admin", mineClasses = (await api.mine()).filter((k) => k.role === "owner"), tpls = await api.templates(), shared = await api.schoolTemplates(sid);
  const an = admin ? await api.schoolAnalytics(sid) : null, lg = admin ? await api.schoolLogins(sid) : null, lic = await api.licence(sid), ord = admin ? await api.orders(sid) : null, sso = admin ? await api.ssoStatus(sid) : null, au = admin ? await api.schoolAudit(sid, {}, 0) : null, att = await api.schoolAttention(sid);
  const names = new Map(d.members.map((m) => [m.user, m.who]));
  const opt = (arr, f) => arr.map((x) => `<option value="${esc(x.id)}">${esc(f(x))}</option>`).join("");
  view.innerHTML = `${CSS}<section class="sup classes">${head(d.name, "#/classes/school")}
    <p class="sub">You are ${admin ? "an admin" : "a teacher"} here. ${admin ? "You can see every class linked to the school." : "You see your own linked classes."}</p>
    <div class="panel glass"><h3>Classes${admin ? " in the school" : ""}</h3>${d.classes.length ? `<div style="overflow:auto"><table><thead><tr><th>Class</th>${admin ? "<th>Teacher</th>" : ""}<th>Students</th><th>Tasks</th><th>Average</th><th>Last work done</th>${admin ? "<th></th>" : ""}</tr></thead><tbody>${d.classes.map((k) => `<tr><th scope="row">${k.owner === d.me ? `<a href="#/classes/${esc(k.id)}">${esc(k.name)}</a>` : esc(k.name)}</th>${admin ? `<td>${esc(names.get(k.owner) || "")}</td>` : ""}<td>${k.students}</td><td>${k.tasks}</td><td>${k.avg == null ? "–" : k.avg + "%"}</td><td>${k.last ? esc(String(k.last).slice(0, 10)) : "–"}</td>${admin ? `<td><form data-move="${esc(k.id)}" class="cl-inline"><select name="to" aria-label="Move ${esc(k.name)} to">${opt(d.members.filter((m) => m.user !== k.owner).map((m) => ({ id: m.user, who: m.who })), (m) => m.who)}</select>${btn("Move", 'type="submit"')}</form></td>` : ""}</tr>`).join("")}</tbody></table></div>` : `<p class="sub">No classes are linked yet.</p>`}
      ${mineClasses.length ? `<form id="sc-link" class="cl-inline"><label class="field"><span>Link one of your classes</span><select name="cls">${opt(mineClasses, (k) => k.name)}</select></label>${btn("Link", 'type="submit"', true)} ${btn("Unlink", 'data-unlink="1"')}</form>` : ""}</div>
    ${an?.ok ? analyticsPanel(an) : ""}
    <div class="panel glass"><h3>Needs attention <span class="sub">your classes</span></h3><ul class="cl-list">${(att?.items || []).map((x) => `<li><a href="#/classes/${esc(x.classId)}">${esc(x.nick)}</a> <span class="sub">${esc(x.class)} · ${esc(x.reason)}${x.avg == null ? "" : ` · ${x.avg}%`}</span></li>`).join("") || `<li class="sub">Nobody right now.</li>`}</ul><p class="sub">Low scores means under 50% over at least two tasks. No recent work means nothing handed in for 14 days in a class with two or more tasks.</p></div>
    ${mineClasses.length ? `<form id="sc-meta" class="panel glass"><h3>Describe a class</h3><label class="field"><span>Class</span><select name="cls">${opt(mineClasses, (k) => k.name)}</select></label>
      <label class="field"><span>Subject</span><input name="subject" maxlength="40" placeholder="Biology"></label><label class="field"><span>Year group</span><input name="year" maxlength="20" placeholder="Year 9"></label><label class="field"><span>Department</span><input name="dept" maxlength="40" placeholder="Science"></label>
      <label class="field" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" name="names"> <span>Let school admins see the nicknames of students who need attention</span></label><p>${btn("Save", 'type="submit"', true)}</p></form>` : ""}
    <div class="panel glass"><h3>Teachers</h3><ul class="cl-list">${d.members.map((m) => `<li>${esc(m.who)} <span class="cl-chip">${esc(ROLE[m.role])}</span> <span class="sub">${m.classes} class${m.classes === 1 ? "" : "es"}</span>${admin ? ` ${btn(m.role === "admin" ? "Make teacher" : "Make admin", `data-role="${esc(m.user)}" data-to="${m.role === "admin" ? "teacher" : "admin"}"`)} ${m.user === d.me ? "" : btn("Remove", `data-rm="${esc(m.user)}"`)}` : ""}</li>`).join("")}</ul>
      ${admin ? `<p>${btn("Invite a teacher", 'data-inv="teacher"')} ${btn("Invite an admin", 'data-inv="admin"')}</p><p id="sc-inv" class="sub" aria-live="polite">Codes work once, for a week. Before removing a teacher, move their classes: the ones you leave behind stay theirs and are unlinked.</p>` : ""}
      <p>${btn("Leave this school", 'data-leave="1"')}</p></div>
    ${admin && lg?.ok ? `<div class="panel glass"><h3>Sign-ins</h3><div style="overflow:auto"><table><thead><tr><th>Teacher</th><th>Last sign-in</th><th>Device</th><th>Days in last 30</th></tr></thead><tbody>${lg.items.map((x) => `<tr><th scope="row">${esc(x.who)}</th><td>${x.last ? esc(String(x.last).slice(0, 16).replace("T", " ")) : "never"}</td><td>${esc(x.device || "")}</td><td>${x.days}</td></tr>`).join("")}</tbody></table></div><p class="sub">Recorded when a teacher opens Classes (at most every half hour). No IP addresses are kept.</p></div>
    <div class="panel glass"><h3>Change log</h3><form id="sc-audq" class="cl-inline"><label class="field"><span>Search</span><input name="q" maxlength="60"></label><label class="field"><span>From</span><input name="from" type="date"></label><label class="field"><span>To</span><input name="to" type="date"></label>${btn("Search", 'type="submit"', true)}</form>
      <ul class="cl-list" id="sc-audres">${auditRows(au)}</ul><p class="sub">Entries that mention a student are left out. They are kept for ${au?.days || 365} days.</p>
      <form id="sc-ret" class="cl-inline"><label class="field"><span>Keep entries for</span><select name="d">${[30, 90, 180, 365, 730, 1095].map((n) => `<option value="${n}"${n === au?.days ? " selected" : ""}>${n} days</option>`).join("")}</select></label>${btn("Save", 'type="submit"')}</form></div>` : ""}
    ${admin && sso?.ok ? `<div class="panel glass"><h3>School sign-in</h3><p>${sso.domain ? `Teachers who sign in with the school login using an <b>@${esc(sso.domain)}</b> address join this school automatically as teachers, within your seats.` : "Not set up. School sign-in lets teachers use their school login instead of an email link. It is included with a paid licence."}</p><p class="sub">${sso.domain ? "Removing someone here does not stop them rejoining when they next sign in with the school login: ask Gradify to change the domain, or take their account off your school login first." : sso.licensed ? "To switch it on, ask Gradify from Help and support. We set it up with your IT team and check the domain is yours." : "Needs seats first (see below)."}</p></div>` : ""}
    ${lic?.ok ? `<div class="panel glass"><h3>Seats and invoices</h3><p>${lic.licensed ? `${lic.seats} seats until ${esc(String(lic.until))}.` : "Free: up to 5 people."} ${lic.used} in use.</p>
      ${admin ? `<ul class="cl-list">${(ord?.items || []).map((o) => `<li><b>${o.seats} seats for ${o.months} months</b> <span class="cl-chip">${esc(STATUS[o.status] || o.status)}</span>${o.po ? ` <span class="sub">PO ${esc(o.po)}</span>` : ""}${o.invoice ? ` <span class="sub">${esc(o.invoice)} · ${money(o.amount)} · due ${esc(String(o.due))}</span>` : ""} ${o.invoice ? btn("Print invoice", `data-inv-print="${esc(o.id)}"`) : ""} ${o.status === "requested" || o.status === "invoiced" ? btn("Cancel", `data-ocancel="${esc(o.id)}"`) : ""}</li>`).join("") || `<li class="sub">No orders yet.</li>`}</ul>
      <form id="sc-order" class="cl-inline"><label class="field"><span>Seats</span><input name="seats" type="number" min="1" max="2000" value="20" required></label><label class="field"><span>Months</span><select name="months"><option value="12">12</option><option value="24">24</option><option value="36">36</option><option value="6">6</option></select></label>
        <label class="field"><span>Purchase order number (optional)</span><input name="po" maxlength="40"></label><label class="field"><span>Bill to</span><input name="name" maxlength="120" required></label><label class="field"><span>Billing address</span><textarea name="address" rows="2" maxlength="400" required></textarea></label><label class="field"><span>Send the invoice to</span><input name="email" type="email" maxlength="120" required></label>
        <p>${btn("Ask for an invoice", 'type="submit"', true)}</p><p class="sub">We reply with an invoice and how to pay. Seats switch on when the payment is received. No card details are taken here.</p></form>` : ""}</div>` : ""}
    <div class="panel glass"><h3>Shared with the school</h3><ul class="cl-list">${shared.map((t) => `<li><b>${esc(t.title)}</b> <span class="sub">${esc(t.mode)} · ${t.cards} cards${t.subject ? ` · ${esc(t.subject)}` : ""} · ${t.mine ? "yours" : esc(t.who)}</span> ${mineClasses.length ? btn("Set in a class", `data-use="${esc(t.id)}"`) : ""} ${t.mine ? btn("Stop sharing", `data-unshare="${esc(t.id)}"`) : ""}</li>`).join("") || `<li class="sub">Nothing shared yet.</li>`}</ul>
      ${mineClasses.length ? `<label class="field"><span>Set shared tasks in</span><select id="sc-target">${opt(mineClasses, (k) => k.name)}</select></label>` : ""}
      ${tpls.length ? `<form id="sc-share" class="cl-inline"><label class="field"><span>Share one of your templates</span><select name="t">${opt(tpls, (t) => t.title)}</select></label>${btn("Share", 'type="submit"', true)}</form>` : `<p class="sub">Save a task as a template (in a class, under Edit tasks) to share it.</p>`}</div>
    <p id="sc-msg" class="sub" role="status"></p></section>`;
  const again = () => one(view, api, sid, head, btn, say, CSS), msg = (t) => { view.querySelector("#sc-msg").textContent = t; };
  view.onsubmit = async (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === "sc-link") { const r = await api.schoolSetClass(f.cls.value, sid); return r?.ok ? again() : msg(say(r)); }
    if (f.id === "sc-meta") { const r = await api.classMeta(f.cls.value, { subject: f.subject.value, year: f.year.value, dept: f.dept.value, names: f.names.checked }); return msg(r?.ok ? "Saved." : say(r)); }
    if (f.id === "sc-audq") { const r = await api.schoolAudit(sid, { q: f.q.value, from: f.from.value, to: f.to.value }, 0); view.querySelector("#sc-audres").innerHTML = auditRows(r); return; }
    if (f.id === "sc-ret") { const r = await api.schoolRetention(sid, +f.d.value); return msg(r?.ok ? "Saved. Older entries were removed." : say(r)); }
    if (f.id === "sc-order") { const r = await api.orderRequest(sid, { seats: +f.seats.value, months: +f.months.value, po: f.po.value, name: f.name.value, address: f.address.value, email: f.email.value }); return r?.ok ? again() : msg(say(r)); }
    if (f.id === "sc-share") { const r = await api.templateSchool(f.t.value, sid); return r?.ok ? again() : msg(say(r)); }
    if (f.dataset.move) { const r = await api.schoolReassign(f.dataset.move, f.to.value); return r?.ok ? again() : msg(say(r)); }
  };
  view.onclick = async (e) => {
    const g = (a) => e.target.closest(`[${a}]`);
    if (g("data-ocancel") && await askOk("Cancel this order?", "Nothing is charged.", "Cancel order")) { const r = await api.orderCancel(g("data-ocancel").dataset.ocancel); return r?.ok ? again() : msg(say(r)); }
    if (g("data-inv-print")) { const o = ord.items.find((x) => x.id === g("data-inv-print").dataset.invPrint); if (o) printInvoice(o, ord.school); return; }
    if (g("data-unlink")) { const r = await api.schoolSetClass(view.querySelector("#sc-link").cls.value, null); return r?.ok ? again() : msg(say(r)); }
    if (g("data-inv")) { const r = await api.schoolInvite(sid, g("data-inv").dataset.inv); view.querySelector("#sc-inv").innerHTML = r?.ok ? `Give them this code: <b class="lg-code" style="font-size:28px">${esc(r.code)}</b>` : esc(say(r, "That's the limit for now (5 open invites, 200 people).")); return; }
    if (g("data-role")) { const b = g("data-role"), r = await api.schoolRole(sid, b.dataset.role, b.dataset.to); return r?.ok ? again() : msg(say(r)); }
    if (g("data-rm") && await askOk("Remove this teacher?", "Their classes stay theirs but leave the school. Move them first if the school needs them.", "Remove")) { const r = await api.schoolLeave(sid, g("data-rm").dataset.rm); return r?.ok ? again() : msg(say(r)); }
    if (g("data-leave") && await askOk("Leave this school?", "Your classes stay yours but are unlinked from the school.", "Leave")) { const r = await api.schoolLeave(sid, d.me); if (r?.ok) location.hash = "#/classes/school"; else msg(say(r)); return; }
    if (g("data-unshare")) { const r = await api.templateSchool(g("data-unshare").dataset.unshare, null); return r?.ok ? again() : msg(say(r)); }
    if (g("data-use")) { const t = view.querySelector("#sc-target"); const r = await api.schoolUse(g("data-use").dataset.use, t.value, null); msg(r?.ok ? "Set. Find it in that class." : say(r)); }
  };
}

const STATUS = { requested: "Waiting for an invoice", invoiced: "Invoiced", paid: "Paid", cancelled: "Cancelled" };
const money = (p) => (p == null ? "" : `£${(p / 100).toFixed(2)}`);
const DIMS = [["dept", "Department"], ["year", "Year group"], ["subject", "Subject"]];
const pct = (v) => (v == null ? "–" : `${v}%`);
function analyticsPanel(an) {
  const max = Math.max(1, ...an.trend.map((w) => w.done));
  return `<div class="panel glass"><h3>School-wide</h3><p class="sub">Counts and averages only. Set a subject, year group and department on each class to fill these in.</p>
    ${DIMS.map(([k, label]) => `<h4>${label}</h4><div style="overflow:auto"><table><thead><tr><th>${label}</th><th>Classes</th><th>Students</th><th>Average</th><th>Active in 14 days</th><th>Need attention</th></tr></thead><tbody>${(an.groups[k] || []).map((g) => `<tr><th scope="row">${esc(g.key)}</th><td>${g.classes}</td><td>${g.students}</td><td>${pct(g.avg)}</td><td>${pct(g.active)}</td><td>${g.flagged}</td></tr>`).join("") || `<tr><td colspan="6" class="sub">No data yet.</td></tr>`}</tbody></table></div>`).join("")}
    <h4>Last 8 weeks</h4>${an.trend.length ? `<ul class="cl-list">${an.trend.map((w) => `<li><span class="sub">Week of ${esc(String(w.week))}</span> ${pct(w.avg)} average · ${w.done} tasks done <span class="cl-meter" role="img" aria-label="${w.done} tasks done"><i style="width:${Math.round((w.done / max) * 100)}%"></i></span></li>`).join("")}</ul>` : `<p class="sub">Nothing done yet.</p>`}
    <h4>Intervention list</h4><p class="sub">Classes whose teacher shares nicknames list them here; for the rest you see counts.</p>
    <ul class="cl-list">${an.classes.filter((c) => c.low || c.idle).map((c) => `<li><b>${esc(c.name)}</b> <span class="sub">${c.low} on low scores · ${c.idle} with no recent work${c.names ? "" : " (names not shared)"}</span></li>`).join("") || `<li class="sub">No class has anyone flagged.</li>`}
    ${an.attention.map((x) => `<li>${esc(x.nick)} <span class="sub">${esc(x.class)} · ${esc(x.reason)}</span></li>`).join("")}</ul></div>`;
}

const auditRows = (r) => (r?.items || []).map((x) => `<li><span class="sub">${esc(String(x.at).slice(0, 16).replace("T", " "))} · ${esc(x.class)}</span> ${esc(x.what)}</li>`).join("") || `<li class="sub">Nothing found.</li>`;

function printInvoice(o, school) {
  const w = window.open("", "_blank"); if (!w) return;
  w.document.write(`<!doctype html><title>Invoice ${esc(o.invoice)}</title><body style="font:15px system-ui;max-width:640px;margin:40px auto;line-height:1.5"><h1 style="margin:0">Invoice ${esc(o.invoice)}</h1><p>Issued ${esc(String(o.issued))} · Due ${esc(String(o.due))}${o.po ? ` · Your PO ${esc(o.po)}` : ""}</p>
    <p><b>${esc(o.name)}</b><br>${esc(o.address).replace(/\n/g, "<br>")}<br>${esc(o.email)}</p><table style="width:100%;border-collapse:collapse"><tr><th align="left">Gradify Teacher: ${esc(school || "school")}</th><th align="right">Amount</th></tr><tr><td style="border-top:1px solid #999;padding:8px 0">${o.seats} seats for ${o.months} months</td><td align="right" style="border-top:1px solid #999">${money(o.amount)}</td></tr></table>
    <h3>How to pay</h3><p style="white-space:pre-wrap">${esc(o.pay || "")}</p><p>${o.status === "paid" ? `Paid ${esc(String(o.paid))}. Thank you.` : "Seats switch on when the payment is received."}</p></body>`);
  w.document.close(); w.print();
}

/** The billing desk (#/classes/billing): for the people in billing_admins only. */
export async function renderBilling(view, c, api, head, btn, say, CSS) {
  const r = await api.billingOrders("");
  if (!r?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Billing desk", "#/classes/school")}<p class="sub">This page is for the billing team.</p></section>`; return; }
  view.innerHTML = `${CSS}<section class="sup classes">${head("Billing desk", "#/classes/school")}<p class="sub">Issue invoices by hand and mark them paid when the money arrives. Marking paid switches the seats on.</p>
    <ul class="cl-list">${r.items.map((o) => `<li class="panel glass"><b>${esc(o.school)}</b> <span class="cl-chip">${esc(STATUS[o.status] || o.status)}</span> <span class="sub">${o.seats} seats · ${o.months} months${o.po ? ` · PO ${esc(o.po)}` : ""} · ${esc(o.name)} · ${esc(o.email)}</span>
      <p class="sub">${esc(o.address)}</p>${o.invoice ? `<p class="sub">${esc(o.invoice)} · ${money(o.amount)} · due ${esc(String(o.due))}${o.paid ? ` · paid ${esc(String(o.paid))}` : ""}</p>` : ""}
      ${o.status === "requested" ? `<form data-issue="${esc(o.id)}" class="cl-inline"><label class="field"><span>Amount (£, with VAT if it applies)</span><input name="amt" type="number" min="0" step="0.01" required></label><label class="field"><span>Days to pay</span><input name="days" type="number" min="1" max="120" value="30" required></label><label class="field"><span>How to pay (shown on the invoice)</span><textarea name="pay" rows="3" maxlength="600" required></textarea></label>${btn("Issue invoice", 'type="submit"', true)}</form>` : ""}
      ${o.status === "invoiced" ? `<p>${btn("Mark paid", `data-paid="${esc(o.id)}"`, true)}</p>` : ""} ${o.status === "requested" || o.status === "invoiced" ? btn("Cancel", `data-bcancel="${esc(o.id)}"`) : ""}</li>`).join("") || `<li class="sub">No orders yet.</li>`}</ul><p id="bl-msg" class="sub" role="status"></p></section>`;
  const sc = await api.billingSchools();
  if (sc?.ok) view.querySelector("section").insertAdjacentHTML("beforeend", `<div class="panel glass"><h3>School sign-in domains</h3><p class="sub">Set a domain only after the school has proved it owns it and its login is registered in Supabase with the same domain (docs/SSO.md). Leave empty to switch off.</p><ul class="cl-list">${sc.items.map((x) => `<li><form data-sso="${esc(x.id)}" class="cl-inline"><b>${esc(x.name)}</b> <span class="cl-chip">${x.licensed ? "Licensed" : "No licence"}</span><label class="field"><span>Domain</span><input name="dom" maxlength="100" value="${esc(x.domain || "")}" placeholder="school.sch.uk"></label>${btn("Save", 'type="submit"')}</form></li>`).join("") || `<li class="sub">No schools yet.</li>`}</ul></div>`);
  const again = () => renderBilling(view, c, api, head, btn, say, CSS), msg = (t) => { view.querySelector("#bl-msg").textContent = t; };
  view.onsubmit = async (e) => { e.preventDefault(); const f = e.target; if (f.dataset.sso) { const x = await api.setSso(f.dataset.sso, f.dom.value); x?.ok ? again() : msg(say(x)); return; } if (!f.dataset.issue) return; const x = await api.billingIssue(f.dataset.issue, Math.round(parseFloat(f.amt.value) * 100), f.pay.value, +f.days.value); x?.ok ? again() : msg(say(x)); };
  view.onclick = async (e) => {
    const pd = e.target.closest("[data-paid]"), cn = e.target.closest("[data-bcancel]");
    if (pd && await askOk("Mark this paid?", "The school's seats switch on straight away.", "Mark paid")) { const x = await api.billingPaid(pd.dataset.paid, null); x?.ok ? again() : msg(say(x)); }
    if (cn && await askOk("Cancel this order?", "", "Cancel order")) { const x = await api.billingCancel(cn.dataset.bcancel); x?.ok ? again() : msg(say(x)); }
  };
}
