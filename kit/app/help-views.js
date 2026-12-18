// Help, status and the support desk (#/classes/help, #/classes/status, #/classes/desk).
import { esc } from "../core/text.js";

const CAT = { question: "A question", bug: "Something is broken", billing: "Billing", account: "My account", other: "Something else" };
const STATE = { open: "Open", waiting: "We've replied", solved: "Solved" };
const SEV = { minor: "Minor problem", major: "Major problem", maintenance: "Planned maintenance" };
const INC = { investigating: "Investigating", identified: "Identified", monitoring: "Monitoring", resolved: "Resolved" };
const when = (x) => esc(String(x || "").slice(0, 16).replace("T", " "));
const msg = (view, t) => { const m = view.querySelector("#hp-msg"); if (m) m.textContent = t; };

export async function renderStatus(view, c, api, head, btn, say, CSS) {
  const r = await api.status();
  const ok = r?.ok, active = ok ? r.incidents.filter((i) => i.state !== "resolved") : [];
  view.innerHTML = `${CSS}<section class="sup classes">${head("Gradify status", "#/classes")}
    <div class="panel glass" role="status"><h3>${!ok ? "We couldn't check right now" : active.length ? "There is a problem we're working on" : "No problems reported"}</h3>
      <p class="sub">${!ok ? "That may mean your connection is down, or the service is." : "This page is updated by hand by the people running Gradify. It is not an automatic monitor."}</p></div>
    ${ok ? `<ul class="cl-list">${r.incidents.map((i) => `<li class="panel glass"><b>${esc(i.title)}</b> <span class="cl-chip ${i.state === "resolved" ? "ok" : "bad"}">${esc(INC[i.state])}</span> <span class="sub">${esc(SEV[i.severity])} · ${when(i.at)}</span>
      <ul>${i.updates.map((u) => `<li><span class="sub">${when(u.at)} · ${esc(INC[u.state])}</span> ${esc(u.body)}</li>`).join("")}</ul></li>`).join("") || `<li class="sub">Nothing in the last 30 days.</li>`}</ul>` : ""}
    <p><a class="btn" href="#/classes/help">Get help</a></p></section>`;
}

export async function renderHelp(view, c, api, head, btn, say, CSS) {
  const [mine, targets, agent, schools, st] = await Promise.all([api.helpMine(), api.helpTargets(), api.helpIsAgent(), api.schools(), api.status()]);
  const active = st?.ok ? st.incidents.filter((i) => i.state !== "resolved") : [];
  const eta = [targets.high ? `urgent: ${targets.high} hours` : "", targets.normal ? `usual: ${targets.normal} hours` : ""].filter(Boolean).join(", ");
  view.innerHTML = `${CSS}<section class="sup classes">${head("Help", "#/classes")}
    ${active.length ? `<div class="panel glass" role="alert"><b>Known problem:</b> ${esc(active[0].title)}. <a href="#/classes/status">See the status page</a></div>` : `<p class="sub"><a href="#/classes/status">Status page</a></p>`}
    ${agent ? `<p><a class="btn" href="#/classes/desk">Support desk</a></p>` : ""}
    <form id="hp-new" class="panel glass"><h3>Ask us</h3><label class="field"><span>About</span><select name="cat">${Object.entries(CAT).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
      ${schools.length ? `<label class="field"><span>On behalf of</span><select name="school"><option value="">Just me</option>${schools.filter((x) => x.role === "admin").map((x) => `<option value="${esc(x.id)}">${esc(x.name)} (admins can see it)</option>`).join("")}</select></label>` : ""}
      <label class="field"><span>Subject</span><input name="subject" maxlength="120" required></label><label class="field"><span>What's happening?</span><textarea name="body" rows="5" maxlength="4000" required></textarea></label>
      <p>${btn("Send", 'type="submit"', true)}</p><p class="sub">${eta ? `We aim to reply within ${esc(eta)}.` : "We reply as soon as we can."} Please don't include students' names or passwords.</p></form>
    <h3>Your tickets</h3><ul class="cl-list">${mine.map((t) => `<li class="panel glass"><a href="#/classes/help/${esc(t.id)}" data-open="${esc(t.id)}"><b>${esc(t.subject)}</b> <span class="cl-chip">${esc(STATE[t.status])}</span> <span class="sub">${esc(CAT[t.category])} · ${t.messages} message${t.messages === 1 ? "" : "s"} · ${when(t.updated)}${t.mine ? "" : " · from a colleague"}</span></a></li>`).join("") || `<li class="sub">None yet.</li>`}</ul>
    <div id="hp-thread"></div><p id="hp-msg" class="sub" role="status"></p></section>`;
  view.querySelector("#hp-new").onsubmit = async (e) => { e.preventDefault(); const f = e.target, r = await api.helpOpen(f.cat.value, f.subject.value, f.body.value, f.school?.value || null); if (r?.ok) renderHelp(view, c, api, head, btn, say, CSS); else msg(view, r?.reason === "limit" ? "You have 5 open tickets. Close one first." : say(r, "Sign in to contact us.")); };
  view.onclick = async (e) => { const a = e.target.closest("[data-open]"); if (!a) return; e.preventDefault(); thread(view, api, a.dataset.open, btn, say, () => renderHelp(view, c, api, head, btn, say, CSS), "#hp-thread"); };
}

async function thread(view, api, id, btn, say, again, sel) {
  const t = await api.helpThread(id), box = view.querySelector(sel);
  if (!t?.ok) { box.innerHTML = `<p class="sub">${esc(say(t))}</p>`; return; }
  box.innerHTML = `<div class="panel glass"><h3>${esc(t.subject)} <span class="cl-chip">${esc(STATE[t.status])}</span></h3><ul class="cl-list">${t.messages.map((m) => `<li><span class="sub">${esc(m.by)} · ${when(m.at)}</span><p style="white-space:pre-wrap;margin:2px 0">${esc(m.body)}</p></li>`).join("")}</ul>
    ${t.status === "solved" ? `<p class="sub">This is solved. Reply to reopen it.</p>` : ""}<form id="hp-reply"><label class="field"><span>Reply</span><textarea name="b" rows="3" maxlength="4000" required></textarea></label><p>${btn("Send", 'type="submit"', true)} ${t.status === "solved" ? "" : btn("Mark solved", 'data-solve="1"')}</p></form></div>`;
  box.querySelector("#hp-reply").onsubmit = async (e) => { e.preventDefault(); const r = await api.helpReply(id, e.target.b.value); if (r?.ok) { await thread(view, api, id, btn, say, again, sel); } else msg(view, say(r)); };
  box.onclick = async (e) => { if (e.target.closest("[data-solve]")) { await api.helpSolve(id); again(); } };
}

export async function renderDesk(view, c, api, head, btn, say, CSS) {
  const r = await api.deskQueue("");
  if (!r?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Support desk", "#/classes/help")}<p class="sub">This page is for the support team.</p></section>`; return; }
  const st = await api.status();
  view.innerHTML = `${CSS}<section class="sup classes">${head("Support desk", "#/classes/help")}
    <div class="panel glass"><h3>Reply targets</h3><form id="dk-sla" class="cl-inline"><label class="field"><span>Usual: first reply within (hours, blank for none)</span><input name="normal" type="number" min="1" max="720" value="${esc(r.sla.normal ?? "")}"></label><label class="field"><span>Urgent</span><input name="high" type="number" min="1" max="720" value="${esc(r.sla.high ?? "")}"></label>${btn("Save", 'type="submit"')}</form><p class="sub">Shown to teachers only once set. Tickets past their target are marked late.</p></div>
    <ul class="cl-list">${r.items.map((t) => `<li class="panel glass"><b>${esc(t.subject)}</b> <span class="cl-chip ${t.overdue ? "bad" : ""}">${t.overdue ? "Late · " : ""}${esc(STATE[t.status])}</span>${t.priority === "high" ? ` <span class="cl-chip bad">Urgent</span>` : ""} <span class="sub">${esc(CAT[t.category])} · ${esc(t.who)}${t.school ? ` · ${esc(t.school)}` : ""} · ${t.hours}h old</span>
      <p>${btn("Open", `data-open="${esc(t.id)}"`)} ${btn(t.priority === "high" ? "Make usual" : "Make urgent", `data-pri="${esc(t.id)}" data-status="${esc(t.status)}" data-to="${t.priority === "high" ? "normal" : "high"}"`)}</p></li>`).join("") || `<li class="sub">Nothing waiting.</li>`}</ul>
    <div id="dk-thread"></div>
    <div class="panel glass"><h3>Status page</h3><form id="dk-post" class="cl-inline"><label class="field"><span>Title</span><input name="t" maxlength="120" required></label><label class="field"><span>Kind</span><select name="s">${Object.entries(SEV).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label><label class="field"><span>What we know</span><textarea name="b" rows="2" maxlength="1000" required></textarea></label>${btn("Post", 'type="submit"', true)}</form>
      <ul class="cl-list">${(st?.incidents || []).filter((i) => i.state !== "resolved").map((i) => `<li><b>${esc(i.title)}</b> <span class="cl-chip">${esc(INC[i.state])}</span><form data-upd="${esc(i.id)}" class="cl-inline"><label class="field"><span>New state</span><select name="s">${Object.entries(INC).map(([k, v]) => `<option value="${k}"${k === i.state ? " selected" : ""}>${v}</option>`).join("")}</select></label><label class="field"><span>Update</span><input name="b" maxlength="1000" required></label>${btn("Post update", 'type="submit"')}</form></li>`).join("") || `<li class="sub">No open incidents.</li>`}</ul></div><p id="hp-msg" class="sub" role="status"></p></section>`;
  const again = () => renderDesk(view, c, api, head, btn, say, CSS), num = (v) => (v === "" ? null : +v);
  view.onsubmit = async (e) => {
    e.preventDefault(); const f = e.target;
    if (f.id === "dk-sla") { const a = await api.deskSla("normal", num(f.normal.value)), b = await api.deskSla("high", num(f.high.value)); return a?.ok && b?.ok ? again() : msg(view, say(a?.ok ? b : a)); }
    if (f.id === "dk-post") { const x = await api.statusPost(f.t.value, f.s.value, f.b.value); return x?.ok ? again() : msg(view, say(x)); }
    if (f.dataset.upd) { const x = await api.statusUpdate(f.dataset.upd, f.s.value, f.b.value); return x?.ok ? again() : msg(view, say(x)); }
  };
  view.onclick = async (e) => {
    const o = e.target.closest("[data-open]"), p = e.target.closest("[data-pri]");
    if (o) return thread(view, api, o.dataset.open, btn, say, again, "#dk-thread");
    if (p) { const x = await api.deskSet(p.dataset.pri, p.dataset.status, p.dataset.to); if (x?.ok) again(); }
  };
}
