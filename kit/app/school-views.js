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
  const names = new Map(d.members.map((m) => [m.user, m.who]));
  const opt = (arr, f) => arr.map((x) => `<option value="${esc(x.id)}">${esc(f(x))}</option>`).join("");
  view.innerHTML = `${CSS}<section class="sup classes">${head(d.name, "#/classes/school")}
    <p class="sub">You are ${admin ? "an admin" : "a teacher"} here. ${admin ? "You can see every class linked to the school." : "You see your own linked classes."}</p>
    <div class="panel glass"><h3>Classes${admin ? " in the school" : ""}</h3>${d.classes.length ? `<div style="overflow:auto"><table><thead><tr><th>Class</th>${admin ? "<th>Teacher</th>" : ""}<th>Students</th><th>Tasks</th><th>Average</th><th>Last work done</th>${admin ? "<th></th>" : ""}</tr></thead><tbody>${d.classes.map((k) => `<tr><th scope="row">${k.owner === d.me ? `<a href="#/classes/${esc(k.id)}">${esc(k.name)}</a>` : esc(k.name)}</th>${admin ? `<td>${esc(names.get(k.owner) || "")}</td>` : ""}<td>${k.students}</td><td>${k.tasks}</td><td>${k.avg == null ? "–" : k.avg + "%"}</td><td>${k.last ? esc(String(k.last).slice(0, 10)) : "–"}</td>${admin ? `<td><form data-move="${esc(k.id)}" class="cl-inline"><select name="to" aria-label="Move ${esc(k.name)} to">${opt(d.members.filter((m) => m.user !== k.owner).map((m) => ({ id: m.user, who: m.who })), (m) => m.who)}</select>${btn("Move", 'type="submit"')}</form></td>` : ""}</tr>`).join("")}</tbody></table></div>` : `<p class="sub">No classes are linked yet.</p>`}
      ${mineClasses.length ? `<form id="sc-link" class="cl-inline"><label class="field"><span>Link one of your classes</span><select name="cls">${opt(mineClasses, (k) => k.name)}</select></label>${btn("Link", 'type="submit"', true)} ${btn("Unlink", 'data-unlink="1"')}</form>` : ""}</div>
    <div class="panel glass"><h3>Teachers</h3><ul class="cl-list">${d.members.map((m) => `<li>${esc(m.who)} <span class="cl-chip">${esc(ROLE[m.role])}</span> <span class="sub">${m.classes} class${m.classes === 1 ? "" : "es"}</span>${admin ? ` ${btn(m.role === "admin" ? "Make teacher" : "Make admin", `data-role="${esc(m.user)}" data-to="${m.role === "admin" ? "teacher" : "admin"}"`)} ${m.user === d.me ? "" : btn("Remove", `data-rm="${esc(m.user)}"`)}` : ""}</li>`).join("")}</ul>
      ${admin ? `<p>${btn("Invite a teacher", 'data-inv="teacher"')} ${btn("Invite an admin", 'data-inv="admin"')}</p><p id="sc-inv" class="sub" aria-live="polite">Codes work once, for a week. Before removing a teacher, move their classes: the ones you leave behind stay theirs and are unlinked.</p>` : ""}
      <p>${btn("Leave this school", 'data-leave="1"')}</p></div>
    <div class="panel glass"><h3>Shared with the school</h3><ul class="cl-list">${shared.map((t) => `<li><b>${esc(t.title)}</b> <span class="sub">${esc(t.mode)} · ${t.cards} cards${t.subject ? ` · ${esc(t.subject)}` : ""} · ${t.mine ? "yours" : esc(t.who)}</span> ${mineClasses.length ? btn("Set in a class", `data-use="${esc(t.id)}"`) : ""} ${t.mine ? btn("Stop sharing", `data-unshare="${esc(t.id)}"`) : ""}</li>`).join("") || `<li class="sub">Nothing shared yet.</li>`}</ul>
      ${mineClasses.length ? `<label class="field"><span>Set shared tasks in</span><select id="sc-target">${opt(mineClasses, (k) => k.name)}</select></label>` : ""}
      ${tpls.length ? `<form id="sc-share" class="cl-inline"><label class="field"><span>Share one of your templates</span><select name="t">${opt(tpls, (t) => t.title)}</select></label>${btn("Share", 'type="submit"', true)}</form>` : `<p class="sub">Save a task as a template (in a class, under Edit tasks) to share it.</p>`}</div>
    <p id="sc-msg" class="sub" role="status"></p></section>`;
  const again = () => one(view, api, sid, head, btn, say, CSS), msg = (t) => { view.querySelector("#sc-msg").textContent = t; };
  view.onsubmit = async (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === "sc-link") { const r = await api.schoolSetClass(f.cls.value, sid); return r?.ok ? again() : msg(say(r)); }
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
