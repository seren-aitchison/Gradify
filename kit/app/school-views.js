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
  const mine = await api.schools();
  view.innerHTML = `${CSS}<section class="sup classes">${head("Your school", "#/classes")}
    <p class="sub">A school account lets a head of department or admin see every linked class at a glance, move a class to another teacher, and keep a shared set of tasks. Admins see class names, counts and average scores: never individual students.</p>
    ${mine.length ? `<ul class="cl-list">${mine.map((s) => `<li class="panel glass"><a href="#/classes/school/${esc(s.id)}"><b>${esc(s.name)}</b> <span class="cl-chip">${esc(ROLE[s.role] || s.role)}</span><span class="sub">${s.teachers} teacher${s.teachers === 1 ? "" : "s"} · ${s.classes} class${s.classes === 1 ? "" : "es"}</span></a></li>`).join("")}</ul>` : ""}
    <form id="sc-new" class="panel glass"><label class="field"><span>Make a school</span><input name="name" maxlength="80" placeholder="Oakfield School" required></label><p>${btn("Make the school", 'type="submit"', true)}</p></form>
    <form id="sc-join" class="panel glass"><label class="field"><span>Join with a code</span><input name="code" maxlength="9" autocapitalize="characters" autocomplete="off" required style="font:700 18px ui-monospace,monospace;letter-spacing:.1em"></label><p>${btn("Join", 'type="submit"')}</p></form>
    <p id="sc-msg" class="sub" role="status"></p></section>`;
  const msg = (t) => { view.querySelector("#sc-msg").textContent = t; };
  view.querySelector("#sc-new").onsubmit = async (e) => { e.preventDefault(); const r = await api.schoolCreate(e.target.name.value); if (r?.ok) location.hash = `#/classes/school/${r.id}`; else msg(r?.reason === "name" ? "Give the school a name (3 letters or more)." : r?.reason === "limit" ? "You can make up to 3 schools." : say(r, "Sign in to make a school.")); };
  view.querySelector("#sc-join").onsubmit = async (e) => { e.preventDefault(); const r = await api.schoolJoin(e.target.code.value); if (r?.ok) location.hash = `#/classes/school/${r.id}`; else msg(r?.reason === "invite" ? "That code isn't right, or it has been used or has run out." : say(r, "Sign in to join a school.")); };
}

async function one(view, api, sid, head, btn, say, CSS) {
  const d = await api.schoolDash(sid);
  if (!d?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Your school", "#/classes/school")}<p class="sub">${esc(say(d, "That school isn't available."))}</p></section>`; return; }
  const admin = d.role === "admin", mineClasses = (await api.mine()).filter((k) => k.role === "owner"), tpls = await api.templates(), shared = await api.schoolTemplates(sid);
  const an = admin ? await api.schoolAnalytics(sid) : null, lg = admin ? await api.schoolLogins(sid) : null, au = admin ? await api.schoolAudit(sid, {}, 0) : null, att = await api.schoolAttention(sid);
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
    if (f.id === "sc-share") { const r = await api.templateSchool(f.t.value, sid); return r?.ok ? again() : msg(say(r)); }
    if (f.dataset.move) { const r = await api.schoolReassign(f.dataset.move, f.to.value); return r?.ok ? again() : msg(say(r)); }
  };
  view.onclick = async (e) => {
    const g = (a) => e.target.closest(`[${a}]`);
    if (g("data-unlink")) { const r = await api.schoolSetClass(view.querySelector("#sc-link").cls.value, null); return r?.ok ? again() : msg(say(r)); }
    if (g("data-inv")) { const r = await api.schoolInvite(sid, g("data-inv").dataset.inv); view.querySelector("#sc-inv").innerHTML = r?.ok ? `Give them this code: <b class="lg-code" style="font-size:28px">${esc(r.code)}</b>` : esc(say(r, "That's the limit for now (5 open invites, 200 people).")); return; }
    if (g("data-role")) { const b = g("data-role"), r = await api.schoolRole(sid, b.dataset.role, b.dataset.to); return r?.ok ? again() : msg(say(r)); }
    if (g("data-rm") && await askOk("Remove this teacher?", "Their classes stay theirs but leave the school. Move them first if the school needs them.", "Remove")) { const r = await api.schoolLeave(sid, g("data-rm").dataset.rm); return r?.ok ? again() : msg(say(r)); }
    if (g("data-leave") && await askOk("Leave this school?", "Your classes stay yours but are unlinked from the school.", "Leave")) { const r = await api.schoolLeave(sid, d.me); if (r?.ok) location.hash = "#/classes/school"; else msg(say(r)); return; }
    if (g("data-unshare")) { const r = await api.templateSchool(g("data-unshare").dataset.unshare, null); return r?.ok ? again() : msg(say(r)); }
    if (g("data-use")) { const t = view.querySelector("#sc-target"); const r = await api.schoolUse(g("data-use").dataset.use, t.value, null); msg(r?.ok ? "Set. Find it in that class." : say(r)); }
  };
}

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
