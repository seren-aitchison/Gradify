// Classes: #/classes (a teacher's classes: make one, share its code and link, set a flashcard set as a task, see who has
// done it), #/class (a student's tasks) and #/class/join/<code>. Students need no account, only a nickname.
// Teachers see nicknames and scores and nothing else; a student's token never leaves their device (kit/data/classes.js).
import { esc } from "../core/text.js";
import { publicOrigin, inApp } from "../core/origin.js";
import { icon } from "../core/icons.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { cloudConfigured, loadSupabase } from "../data/store.js";
import { nameProblem } from "../core/names.js";
import { makeExam, markWork } from "../ai/tools.js";
import { seatingEditor } from "./seating-view.js";
import { buildQuestions, isRight, points } from "../live/game.js";
import { BOARDS, boardName, specTag, specChoices } from "../data/exam-boards.js";
import { checkCards, checkPack, blocking, LICENCE_NAMES } from "../data/quiz-quality.js";
import { teacher, student, savedToken, saveToken, dashboardCsv, taskStats, shuffle, taskState, needsAttention, sees, tagStats, trend, parseRoster, summaryHtml, fastFinish, activeDays, parseAnswers, markingSummary, tasksIcs, reminderLines, reminderHour } from "../data/classes.js";
import { offlineNote } from "../data/classes-offline.js";
import { qrSvg } from "../wallet/qr.js";
import { confetti } from "../live/confetti.js";
import { cue } from "../live/sounds.js";
import { haptic } from "../native/bridge.js";
import { confirmDestructive, askText as askTextBox } from "../ui/overlay.js";
const askText = (title, label) => askTextBox({ title, label, confirm: "Send", multiline: true });
import { CSS } from "./live-views.js";   // the live quiz's look (tiles, big text, rainbow bar), shared
const ok = (title, body, confirm) => confirmDestructive({ title, body, confirm });

const CHIPS = { done: ["Done", "ok"], overdue: ["Overdue", "bad"], soon: ["Due soon", "warn"] };
const chip = (st) => (CHIPS[st] ? `<span class="cl-chip ${CHIPS[st][1]}">${CHIPS[st][0]}</span>` : "");
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, back = "#/cards") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("people")}${esc(title)}</span></header>`;
const joinLink = (code) => `${publicOrigin()}${inApp() ? "/" : location.pathname.replace(/[^/]*$/, "")}app.html#/class/join/${code}`;
const REASONS = { "public domain": "That is a public email domain (like gmail.com), not a school.", domain: "That doesn't look like a domain, e.g. school.sch.uk.", licence: "The school needs a running licence first.", taken: "Another school already uses that domain.",  seats: "The school has used all its seats. Ask for more under Seats and invoices.", details: "Add a billing name, an address and a valid email.", status: "That order has already moved on.", lastadmin: "A school needs at least one admin.", member: "That teacher isn't in the school.", cotutor: "Only a co-teacher in this class can take it over. Make them a co-teacher first.", invite: "That invite code isn't right or has run out.", meta: "Add a subject and a year first (under Share).", personal: "Remove email addresses, phone numbers and handles: shared tasks can't contain contact details.", copyright: "It looks like it includes copyrighted material (a paid guide or past paper). Only share what you wrote yourself.", "signed out": "Sign in to run a class.", limit: "That's the limit for now. Archive a class you've finished with, then try again.", name: "Give it a name.", "too few": "A task needs at least three cards.", full: "That class is full (60 students).", missing: "That class code isn't right, or the class has finished.", offline: "Classes need Gradify's online service, which isn't available here.", "not yours": "That isn't one of your classes.", rude_name: "Please pick a friendlier name. Your teacher and class will see it.", few: "The class hasn't missed enough cards yet (at least three different ones).", marked: "That answer has been marked, so it can't be changed.", written: "Add a question (at least a few words), a mark scheme, and the marks (1 to 50).", empty: "Write something first.", "too many": "You have a few questions waiting already. Your teacher will answer them soon.", locked: "This class isn't taking new students right now. Ask your teacher." };
const say = (r, fallback = "Something went wrong. Try again.") => REASONS[r?.reason] || fallback;
async function anonClient() {
  if (!cloudConfigured() || !(await loadSupabase())) throw new Error(REASONS.offline);
  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

// ---------- the teacher ----------
const deviceLabel = () => { const u = navigator.userAgent || "", b = /Edg\//.test(u) ? "Edge" : /Chrome\//.test(u) ? "Chrome" : /Firefox\//.test(u) ? "Firefox" : /Safari\//.test(u) ? "Safari" : "A browser", o = /Windows/.test(u) ? "Windows" : /iPhone|iPad/.test(u) ? "iOS" : /Android/.test(u) ? "Android" : /Mac OS/.test(u) ? "macOS" : /Linux/.test(u) ? "Linux" : "a device"; return `${b} on ${o}`; };
export async function renderClasses(view, c, arg) {
  const api = teacher(c.store);
  if (arg === "help" || arg === "status" || arg === "desk") { const m = await import("./help-views.js"); return m[arg === "help" ? "renderHelp" : arg === "status" ? "renderStatus" : "renderDesk"](view, c, api, head, btn, say, CSS); }
  if (arg === "billing") { const { renderBilling } = await import("./school-views.js"); return renderBilling(view, c, api, head, btn, say, CSS); }
  if (arg === "school") { const { renderSchool } = await import("./school-views.js"); return renderSchool(view, c, api, head, btn, say, CSS); }
  if (arg && arg !== "new") return renderClass(view, c, api, arg);
  const mine = await api.mine();
  api.loginRecord(deviceLabel()).catch(() => {});
  view.innerHTML = `${CSS}<section class="sup classes">${head("Your classes")}<p class="sub">Make a class, share its code, set a flashcard set as a task and see who has done it. Students need no account: just a nickname. You see nicknames and scores, nothing else.</p>
    <form id="cl-new" class="panel glass"><label class="field"><span>Class name</span><input id="cl-name" maxlength="60" placeholder="e.g. Year 11 Biology" required></label><p>${btn("Make the class", 'type="submit"', true)}</p><p id="cl-msg" class="sub" aria-live="polite"></p></form>
    <details class="panel glass cl-set"><summary><b>Join a class as staff</b> <span class="sub">with a code from the class's teacher</span></summary><form id="cl-staff" class="cl-inline"><label class="field"><span>Assistant code</span><input name="code" maxlength="9" autocomplete="off" autocapitalize="characters" style="font:700 18px ui-monospace,monospace;letter-spacing:.1em" required></label>${btn("Join", 'type="submit"')}</form><p id="cl-smsg" class="sub" aria-live="polite">Assistants see results and can comment. They can't set or remove work.</p></details>
    <div class="panel glass" id="cl-rem" hidden><h3>Needs you</h3><ul class="cl-list" id="cl-remlist"></ul><label class="field" style="flex-direction:row;gap:8px;align-items:center"><input type="checkbox" id="cl-remon"> <span>Remind me on this device while Gradify is open (weekdays, 7am to 7pm)</span></label><p class="sub" id="cl-remmsg" aria-live="polite"></p></div>
    <details class="panel glass cl-set" id="cl-logins"><summary><b>Your recent sign-ins</b> <span class="sub">check nobody else has been in your account</span></summary><ul class="cl-list" id="cl-loginlist"><li class="sub">Loading…</li></ul></details>
    <p><a class="btn" href="#/classes/school">Your school</a> <a class="btn" href="#/classes/help">Help and status</a> ${btn("Download everything I hold (JSON)", 'data-act="export"')}</p>
    ${mine.length ? `<ul class="cl-list">${mine.map((k) => `<li class="panel glass"><a href="#/classes/${esc(k.id)}"><b>${esc(k.name)}</b>${k.role === "assistant" ? ` <span class="cl-chip">Assistant</span>` : k.role === "co-teacher" ? ` <span class="cl-chip">Co-teacher</span>` : ""}<span class="sub">Code ${esc(k.code)} · ${k.students} student${k.students === 1 ? "" : "s"} · ${k.tasks} task${k.tasks === 1 ? "" : "s"}</span></a></li>`).join("")}</ul>` : `<p class="sub">No classes yet.</p>`}</section>`;
  view.onclick = async (e) => { if (e.target.closest("[data-act=export]")) { const x = await api.exportAll(); if (x?.classes) import("../ui/quick-actions.js").then(({ download }) => download("gradify-my-classes.json", JSON.stringify(x, null, 2), "application/json")); else view.querySelector("#cl-msg").textContent = say(x); } };
  api.reminders().then((items) => {
    const lines = reminderLines(items); if (!lines.length || !view.isConnected) return;
    view.querySelector("#cl-rem").hidden = false; view.querySelector("#cl-remlist").innerHTML = lines.map((l) => `<li><a href="${esc(l.href)}">${esc(l.text)}</a></li>`).join("");
    const on = view.querySelector("#cl-remon"), note = view.querySelector("#cl-remmsg"); on.checked = localStorage.getItem("gradify.classRemind") === "1" && globalThis.Notification?.permission === "granted";
    if (on.checked && reminderHour() && localStorage.getItem("gradify.classRemindDay") !== new Date().toDateString()) { localStorage.setItem("gradify.classRemindDay", new Date().toDateString()); try { new Notification("Gradify Classes", { body: lines[0].text + (lines.length > 1 ? ` (and ${lines.length - 1} more)` : ""), tag: "gradify-classes" }); } catch { /* not allowed here */ } }
    on.onchange = async () => {
      if (!on.checked) { localStorage.setItem("gradify.classRemind", "0"); note.textContent = "Reminders are off."; return; }
      if (!globalThis.Notification) { on.checked = false; note.textContent = "This browser can't show notifications."; return; }
      const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
      if (perm !== "granted") { on.checked = false; note.textContent = "Notifications are blocked for Gradify. Allow them in your browser settings."; return; }
      localStorage.setItem("gradify.classRemind", "1"); note.textContent = "On. You'll get one a day, only when something is waiting, and only while Gradify is open.";
    };
  }).catch(() => {});
  view.querySelector("#cl-logins").addEventListener("toggle", async (ev) => { if (ev.target.open && !ev.target.dataset.on) { ev.target.dataset.on = "1"; const l = await api.myLogins(); view.querySelector("#cl-loginlist").innerHTML = l.map((x) => `<li>${esc(String(x.at).slice(0, 16).replace("T", " "))} <span class="sub">${esc(x.device || "")}</span></li>`).join("") || `<li class="sub">Nothing yet.</li>`; } });
  view.querySelector("#cl-staff").addEventListener("submit", async (e) => {
    e.preventDefault(); const r = await api.joinStaff(e.target.code.value);
    if (r?.ok) location.hash = `#/classes/${r.id}`; else view.querySelector("#cl-smsg").textContent = r?.reason === "invite" ? "That code isn't right, or it has been used or has run out. Ask for a new one." : r?.reason === "yours" ? "That's your own class." : say(r, "Sign in to join as an assistant.");
  });
  view.querySelector("#cl-new").addEventListener("submit", async (e) => {
    e.preventDefault(); const r = await api.create(view.querySelector("#cl-name").value);
    if (r?.ok) location.hash = `#/classes/${r.id}`; else view.querySelector("#cl-msg").textContent = say(r);
  });
}

const YEARS = ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13", "University"];
const STATUS_TEXT = { private: "Private", pending: "Waiting for review", public: "Shared", rejected: "Not accepted" };
export async function libraryBox(api, id, tpls, again, root = document) {
  const $ = (q) => root.querySelector(q);
  const box = $("#cl-libbox"); if (!box) return;
  const opts = (arr, cur) => `<option value="">Any</option>${arr.map((v) => `<option${v === cur ? " selected" : ""}>${esc(v)}</option>`).join("")}`;
  const mine = tpls.map((x) => `<li class="panel glass"><b>${esc(x.title)}</b> <span class="cl-chip">${esc(STATUS_TEXT[x.status] || x.status)}</span>${x.note ? ` <span class="sub">${esc(x.note)}</span>` : ""}${x.status === "public" ? ` <span class="sub">used ${x.uses} time${x.uses === 1 ? "" : "s"}</span>` : ""}
    <details><summary>Share details</summary><form data-meta="${esc(x.id)}"><label class="field"><span>Subject</span><input name="subject" maxlength="40" value="${esc(x.subject || "")}" placeholder="Biology"></label>
      <label class="field"><span>Year</span><select name="year">${opts(YEARS, x.year)}</select></label><label class="field"><span>Topic</span><input name="topic" maxlength="80" value="${esc(x.topic || "")}" placeholder="Cell transport"></label>
      <label class="field"><span>Exam board (optional)</span><input name="board" maxlength="30" list="cl-boards" value="${esc(x.board || "")}" placeholder="AQA"></label>
      <label class="field"><span>Description</span><textarea name="description" rows="2" maxlength="400">${esc(x.description || "")}</textarea></label>
      <label class="field"><span>Shown as</span><input name="author" maxlength="40" value="${esc(x.author || "")}" placeholder="A Gradify teacher"></label>
      <p>${btn("Save details", 'type="submit"')} ${x.status === "private" || x.status === "rejected" ? btn("Offer to all teachers", 'data-share="1"', true) : btn("Make private", 'data-share="0"')}</p>
      <p class="sub">Shared tasks are checked by a person before anyone else sees them. Don\'t include contact details or other people\'s copyrighted material.</p></form></details></li>`).join("");
  box.innerHTML = `<datalist id="cl-boards">${BOARDS.map((b) => `<option value="${esc(b.id)}">`).join("")}</datalist><form id="cl-libq"><label class="field"><span>Search</span><input name="q" maxlength="60" placeholder="osmosis"></label>
    <label class="field"><span>Subject</span><input name="subject" maxlength="40"></label><label class="field"><span>Year</span><select name="year">${opts(YEARS)}</select></label>
    <label class="field"><span>Exam board</span><input name="board" maxlength="30" list="cl-boards"></label>
    <label class="field"><span>Kind</span><select name="mode"><option value="">Any</option><option value="cards">Cards</option><option value="quiz">Quiz</option><option value="game">Game</option><option value="exam">Exam</option><option value="written">Written</option></select></label>
    <p>${btn("Search", 'type="submit"', true)}</p></form><div id="cl-libres" aria-live="polite"></div>
    <h4>Your templates</h4>${mine ? `<ul class="cl-list">${mine}</ul>` : `<p class="sub">Save a task as a template (Edit tasks) to share it.</p>`}<p id="cl-libmsg" class="sub" role="status"></p><div id="cl-libmod"></div>`;
  const msg = (t) => { $("#cl-libmsg").textContent = t; };
  let found = [], mod = false;
  const draw = () => { $("#cl-libres").innerHTML = found.length ? `<ul class="cl-list">${found.map((x, i) => `<li class="panel glass"><b>${esc(x.title)}</b>${x.verified ? ` <span class="cl-chip" title="A Gradify moderator checked this set on ${esc(x.verified)}">Checked</span>` : ""} <span class="sub">${esc(x.subject || "")} · ${esc(x.year || "")}${x.topic ? ` · ${esc(x.topic)}` : ""}${x.board ? ` · ${esc(x.board)}` : ""} · ${x.cards} cards · by ${esc(x.author)} · used ${x.uses}${x.remixes ? ` · ${x.remixes} cop${x.remixes === 1 ? "y" : "ies"} edited` : ""}</span>${x.credit ? `<p class="sub">Credit: ${esc(x.credit)}${x.licence ? ` (${esc(LICENCE_NAMES[x.licence] || x.licence)})` : ""}</p>` : ""}${x.description ? `<p class="sub">${esc(x.description)}</p>` : ""}
    <p>${btn("Set in this class", `data-use="${i}"`, true)} ${btn("Save a copy", `data-copy="${i}"`)} ${x.mine ? "" : btn("Report", `data-rep="${i}"`)} ${mod ? btn(x.verified ? "Remove checked mark" : "Mark as checked", `data-ver="${i}"`) : ""}</p></li>`).join("")}</ul>` : `<p class="sub">Nothing found. Try fewer filters.</p>`; };
  $("#cl-libq").onsubmit = async (e) => { e.preventDefault(); const f = e.target; found = await api.libSearch({ q: f.q.value, subject: f.subject.value, year: f.year.value, board: boardName(f.board.value), mode: f.mode.value }); draw(); };
  box.onclick = async (e) => {
    const g = (a) => { const b = e.target.closest(`[${a}]`); return b ? found[+b.getAttribute(a)] : null; };
    const vr = g("data-ver"); if (vr) { const r = await api.libVerify(vr.id, !vr.verified); if (r?.ok) { found = await api.libSearch({ q: $("#cl-libq").q.value, subject: $("#cl-libq").subject.value, year: $("#cl-libq").year.value, board: boardName($("#cl-libq").board.value), mode: $("#cl-libq").mode.value }); draw(); } else msg(say(r)); return; }
    const u = g("data-use"), cp = g("data-copy"), rp = g("data-rep");
    if (u) { const r = await api.libUse(u.id, id, null); if (r?.ok) return again(); msg(say(r)); }
    else if (cp) { const r = await api.libSave(cp.id); if (r?.ok) return again(); msg(say(r)); }
    else if (rp) { const why = await askText("Report this task", "What is wrong with it?"); if (why) { const r = await api.libReport(rp.id, why); msg(r?.ok ? "Thanks. A moderator will look if others report it too." : say(r)); } }
    const sh = e.target.closest("[data-share]"); if (sh) { e.preventDefault(); const f = sh.closest("form"); await api.templateMeta(f.dataset.meta, Object.fromEntries(new FormData(f))); const r = await api.templateShare(f.dataset.meta, sh.dataset.share === "1"); if (r?.ok) return again(); msg(say(r)); }
  };
  box.onsubmit = async (e) => { const f = e.target.closest("form[data-meta]"); if (!f) return; e.preventDefault(); const r = await api.templateMeta(f.dataset.meta, Object.fromEntries(new FormData(f))); if (r?.ok) return again(); msg(say(r)); };
  const q = await api.libQueue();
  if (q?.ok) { mod = true; $("#cl-libmod").innerHTML = packBox(); wirePack($("#cl-libmod"), api, msg, again); }
  if (q?.ok && q.items.length) {
    $("#cl-libmod").insertAdjacentHTML("beforeend", `<h4>For review (${q.items.length})</h4><ul class="cl-list">${q.items.map((x) => `<li class="panel glass"><b>${esc(x.title)}</b> <span class="sub">${esc(x.subject || "")} · ${esc(x.year || "")} · ${esc(x.mode)} · ${x.cards.length} cards</span><p class="sub">${esc(x.description || "")}</p>
      ${(() => { const pr = checkCards(x.cards); return pr.length ? `<ul class="sub" role="alert">${pr.map((p) => `<li>${p.level === "block" ? "Fix: " : "Check: "}${esc(p.text)}</li>`).join("")}</ul>` : ""; })()}<details><summary>Look at the cards</summary><ol>${x.cards.slice(0, 40).map((k) => `<li>${esc(k.front || "")} → ${esc(k.back || "")}</li>`).join("")}</ol></details>${x.reports.length ? `<p class="sub" role="alert">Reported: ${x.reports.map(esc).join("; ")}</p>` : ""}
      <p>${btn("Approve", `data-appr="${esc(x.id)}"`, true)} ${btn("Reject", `data-rej="${esc(x.id)}"`)}</p></li>`).join("")}</ul>`);
    $("#cl-libmod").onclick = async (e) => {
      const a = e.target.closest("[data-appr]"), r = e.target.closest("[data-rej]"); if (!a && !r) return;
      const note = r ? await askText("Reject", "Say what to fix (the teacher sees this).") : ""; if (r && !note) return;
      const res = await api.libReview((a || r).dataset.appr || (a || r).dataset.rej, !!a, note); if (res?.ok) again(); else msg(say(res));
    };
  }
}

/** moderators: import a pack of sets (JSON) that is checked here first, then again by the database */
function packBox() {
  return `<details class="panel glass"><summary><b>Import a pack of sets</b> <span class="sub">moderators only</span></summary><form id="cl-pack">
    <label class="field"><span>Pack (JSON list of sets: title, subject, year, topic, board, description, licence, credit, cards)</span><textarea name="json" rows="6" maxlength="200000" spellcheck="false"></textarea></label>
    <p class="sub">Only your own work, public domain or Creative Commons sets with a credit line. Never exam board wording or past-paper questions. Imported sets are shown straight away but are not marked as checked until you mark them.</p>
    <p>${btn("Check", 'data-pk="check"')} ${btn("Import", 'type="submit"', true)}</p><ul id="cl-packlist" class="sub" role="status"></ul></form></details>`;
}
function wirePack(box, api, msg, again) {
  const f = box.querySelector("#cl-pack"), list = box.querySelector("#cl-packlist");
  const read = () => { try { const v = JSON.parse(f.json.value); return Array.isArray(v) ? v : [v]; } catch { return null; } };
  const show = (ps) => { list.innerHTML = ps.length ? ps.map((p) => `<li>${p.item ? `Set ${p.item}: ` : ""}${p.level === "block" ? "Fix: " : "Check: "}${esc(p.text)}</li>`).join("") : `<li>No problems found.</li>`; };
  f.addEventListener("click", (e) => { if (!e.target.closest('[data-pk="check"]')) return; e.preventDefault(); const it = read(); show(it ? checkPack(it) : [{ item: 0, level: "block", text: "That isn't valid JSON." }]); });
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); const it = read(); if (!it) { show([{ item: 0, level: "block", text: "That isn't valid JSON." }]); return; }
    const ps = checkPack(it); show(ps); if (blocking(ps).length) return;
    const r = await api.libSeed(it); if (r?.ok) { msg(`Added ${r.added} set${r.added === 1 ? "" : "s"}${r.rejected?.length ? `; the database refused set ${r.rejected.join(", ")}` : ""}.`); f.json.value = ""; } else msg(say(r));
  });
}

const SCHED_MODES = [["cards", "Flip the cards"], ["quiz", "Quiz"], ["game", "Game"]];
export async function scheduleBox(c, api, id, again, canEdit, root = document) {
  const $ = (q) => root.querySelector(q);
  const f = $("#cl-schedf"), msg = $("#cl-schedmsg"); if (!f) return;
  const g = await api.schedule(id);
  if (!g?.ok) { msg.textContent = say(g); return; }
  const num = (n, lo, hi, cur) => `<select name="${n}">${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((v) => `<option${v === cur ? " selected" : ""}>${v}</option>`).join("")}</select>`;
  f.innerHTML = `<label class="field"><span><input type="checkbox" name="on"${g.enabled ? " checked" : ""}> Make practice tasks automatically</span></label>
    <label class="field"><span>New task every (days)</span>${num("every", 2, 30, g.every)}</label>
    <label class="field"><span>Cards in each task</span>${num("size", 5, 20, g.size)}</label>
    <label class="field"><span>Style</span><select name="m">${SCHED_MODES.map(([v, t]) => `<option value="${v}"${v === g.mode ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <label class="field"><span>Days to do it</span>${num("dd", 1, 14, g.dueDays)}</label>
    <p class="sub">Cards come back after 2, 5, 10, 21 then 42 days. Ones most of the class missed start again, and the most-missed come first. A task appears the first time you or a student opens the class once it is due.</p>
    <p class="sub">${g.enabled ? `Next task: ${g.next ? esc(g.next) : "soon"}. ` : ""}Cards so far: ${g.levels.new} starting again or new, ${g.levels.learning} being learned, ${g.levels.secure} secure.</p>
    <p>${btn("Save", 'type="submit"', true)} ${g.enabled ? btn("Make one now", 'data-act="schednow"') : ""}</p>`;
  msg.textContent = "";
  f.onsubmit = async (e) => { e.preventDefault(); const r = await api.scheduleSet(id, f.on.checked, +f.every.value, +f.size.value, f.m.value, +f.dd.value); if (r?.ok) { again(); } else f.insertAdjacentHTML("beforeend", `<span class="sub" role="alert">${esc(say(r))}</span>`); };
  f.onclick = async (e) => { if (!e.target.closest('[data-act="schednow"]')) return; e.preventDefault(); const r = await api.scheduleNow(id); if (r?.ran) again(); else f.insertAdjacentHTML("beforeend", `<span class="sub" role="alert">${r?.reason === "few" ? "Not enough cards are due yet: set a few tasks first." : esc(say(r))}</span>`); };
}

export async function renderClass(view, c, api, id) {
  const d = await api.dashboard(id);
  if (!d?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Class", "#/classes")}<p>${esc(say(d, "Couldn't open that class."))}</p></section>`; return; }
  if (d.offline) d.role = "assistant";   // the copy on this device can be read, not changed
  const asked = await api.questions(id), posts = await api.posts(id), tpls = await api.templates(), mate = d.role === "assistant" ? { staff: [], log: [] } : { staff: await api.staff(id), log: [] }, own = d.role === "owner", docs = (await c.store.listDocuments().catch(() => [])).filter((x) => x.title), by = new Map((d.results || []).map((r) => [`${r.task}|${r.student}`, r])), st = taskStats(d);
  view.innerHTML = `${CSS}<section class="sup classes${d.role === "assistant" ? " cl-ro" : ""}">${head(d.name, "#/classes")}${d.offline ? `<p class="panel glass" role="status">${esc(offlineNote(d).replace("your list", "this class").replace(/ \d+ finished.*$/, ""))} You can read it, but changes need a connection.</p>` : ""}${d.role === "co-teacher" ? `<p class="panel glass" role="note">You're a co-teacher in this class: you can set and edit work, mark and manage students like the owner. Only the owner can manage staff, see the activity log or finish the class. ${btn("Leave this class", 'data-act="leavestaff"')}</p>` : ""}${d.role === "assistant" ? `<p class="panel glass" role="note">You're an assistant in this class: you can see results and write comments, but not set or remove work. ${btn("Leave this class", 'data-act="leavestaff"')}</p>` : ""}
    <div class="panel glass cl-join"><div><p class="sub">Students go to <b>${esc(joinLink(d.code).replace(/^https?:\/\//, ""))}</b> or choose Classes in Gradify and enter</p><p class="lg-code" style="font:800 44px ui-monospace,monospace;letter-spacing:.12em">${esc(d.code)}</p>${btn("Copy the link", 'data-act="copy"')}</div><div class="lg-qr" style="line-height:0">${qrSvg(joinLink(d.code), { label: `QR code to join ${d.name}`, size: 150 })}</div></div>
    ${(() => { const att = needsAttention(d); return att.length ? `<div class="panel glass cl-attn"><h3>Worth a word</h3><ul>${att.map((a) => `<li><b>${esc(a.nick)}</b> <span class="sub">${esc(a.why)}</span></li>`).join("")}</ul></div>` : ""; })()}
    <details class="panel glass cl-set"><summary><b>Add your register</b> <span class="sub">paste names, print a login slip for each student</span></summary>
      <form id="cl-roster"><label class="field"><span>Names, one per line (or paste a spreadsheet column)</span><textarea name="names" rows="6" placeholder="Ada Lovelace&#10;Bo Smith"></textarea></label>
      <label class="field"><span>Group for all of them (optional)</span><input name="group" maxlength="20" placeholder="e.g. Set 2"></label>
      <p>${btn("Add these students", 'type="submit"', true)} ${btn("Print login slips", 'data-act="slips"')}</p><p id="cl-rostmsg" class="sub" aria-live="polite">Each student gets their own link and QR code, so nobody has to pick or remember a nickname. Use first names or initials, not full names, if you can.</p></form></details>
    <details class="panel glass cl-set"><summary><b>Set a practice exam</b> <span class="sub">multiple choice, made from your material by Gradify AI</span></summary>
      <form id="cl-exam"><label class="field"><span>Title</span><input name="title" maxlength="80" required placeholder="Forces: end of topic test"></label>
      <label class="field"><span>Material to make it from (paste your notes, or choose a set)</span><textarea name="text" rows="5" maxlength="12000" placeholder="Paste the notes or mark scheme this should test"></textarea></label>
      <label class="field"><span>Or use a flashcard set</span><select name="set"><option value="">None</option>${docs.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("")}</select></label>
      <label class="field"><span>Questions</span><select name="count">${[5, 10, 15, 20].map((n) => `<option value="${n}">${n}</option>`).join("")}</select></label>
      <label class="field"><span>Due (optional)</span><input name="due" type="date"></label>
      <p>${btn("Make the exam", 'type="submit"', true)}</p><p id="cl-emsg" class="sub" aria-live="polite">Uses one Gradify AI study-tool use. You can read every question before students see it.</p><div id="cl-eprev"></div></form></details>
    <details class="panel glass cl-set"><summary><b>Set from a template</b> <span class="sub">${tpls.length} saved</span></summary>
      <form id="cl-tpl"><label class="field"><span>Template</span><select name="t">${tpls.map((x) => `<option value="${esc(x.id)}">${esc(x.title)} (${esc(x.mode)})</option>`).join("") || `<option value="">None saved yet: use "Save as template" under Edit tasks</option>`}</select></label><label class="field"><span>Due (optional)</span><input name="due" type="date"></label>
      <p>${btn("Set it in this class", 'type="submit"', true)} ${btn("Delete this template", 'data-act="rmtpl"')}</p><p id="cl-tmsg" class="sub" aria-live="polite"></p></form></details>
    <details class="panel glass cl-set"><summary><b>Revise what we missed</b> <span class="sub">a new task from the cards most of the class got wrong</span></summary>
      <form id="cl-rev"><label class="field"><span>Style</span><select name="m"><option value="game">Game (points: choice, true or false, type-in)</option><option value="quiz">Quiz</option><option value="cards">Flip the cards</option></select></label><label class="field"><span>Due (optional)</span><input name="due" type="date"></label>
      <p>${btn("Make the revision task", 'type="submit"', true)}</p><p id="cl-revmsg" class="sub" aria-live="polite">Mixes the most-missed cards from every task so far, up to 20.</p></form></details>
    ${d.role === "assistant" ? "" : `<details class="panel glass cl-set" id="cl-lib"><summary><b>Teacher library</b> <span class="sub">find tasks other teachers shared, or share yours</span></summary><div id="cl-libbox"><p class="sub">Loading…</p></div></details>`}
    ${d.role === "assistant" ? "" : `<details class="panel glass cl-set" id="cl-sched"><summary><b>Practice that comes back</b> <span class="sub">old cards return automatically on a widening schedule</span></summary>
      <form id="cl-schedf"><p class="sub" id="cl-schedmsg" aria-live="polite">Loading…</p></form></details>`}
    <details class="panel glass cl-set"><summary><b>Set a written question</b> <span class="sub">students type an answer; Gradify AI can suggest marks, you decide</span></summary>
      <form id="cl-written"><label class="field"><span>Title</span><input name="title" maxlength="80" required placeholder="Osmosis: 6 marker"></label><label class="field"><span>Question</span><textarea name="question" rows="3" maxlength="1500" required></textarea></label>
      <label class="field"><span>Mark scheme (students never see it)</span><textarea name="scheme" rows="4" maxlength="3000" required placeholder="1 mark: water moves from high to low water potential&#10;1 mark: through a partially permeable membrane"></textarea></label>
      <label class="field"><span>Marks</span><input name="marks" type="number" min="1" max="50" value="6" required></label><label class="field"><span>Due (optional)</span><input name="due" type="date"></label>
      <p>${btn("Set the question", 'type="submit"', true)}</p><p id="cl-wmsg" class="sub" aria-live="polite">Students' typed answers are kept in the class until you remove the task. Don't ask for personal details.</p></form></details>
    <details class="panel glass cl-set"><summary><b>Set a link</b> <span class="sub">a lesson, past paper or video on the web</span></summary>
      <form id="cl-link"><label class="field"><span>Title</span><input name="title" maxlength="80" required placeholder="AQA Paper 1, June 2023"></label><label class="field"><span>Link (https)</span><input name="url" type="url" required placeholder="https://"></label><label class="field"><span>Note</span><input name="note" maxlength="500" placeholder="Do questions 1 to 3"></label><label class="field"><span>Due (optional)</span><input name="due" type="date"></label>
      <p>${btn("Set the link", 'type="submit"', true)}</p><p id="cl-lmsg" class="sub" aria-live="polite"></p></form></details>
    <details class="panel glass cl-set"><summary><b>Class settings</b> <span class="sub">name, message to the class, lock, new code</span></summary>
      <form id="cl-upd"><label class="field"><span>Class name</span><input id="cl-uname" maxlength="60" value="${esc(d.name)}" required></label>
      <label class="field"><span>Message to the class (students see it at the top)</span><textarea id="cl-ann" maxlength="500" rows="2" placeholder="e.g. Quiz on Friday. Do the cells set twice.">${esc(d.announcement || "")}</textarea></label>
      <label class="field" style="flex-direction:row;gap:8px;align-items:center"><input id="cl-lock" type="checkbox"${d.locked ? " checked" : ""}> <span>Lock the class: nobody new can join</span></label>
      <p>${btn("Save", 'type="submit"', true)} ${btn("Get a new join code", 'data-act="newcode"')} ${btn("Copy this class for next term", 'data-act="dup"')}</p><p id="cl-umsg" class="sub" aria-live="polite"></p></form>${posts.length > 1 ? `<details><summary>Earlier messages (${posts.length})</summary><ul class="cl-list">${posts.map((x) => `<li><span class="sub">${esc(String(x.at).slice(0, 10))}</span> ${esc(x.body)}</li>`).join("")}</ul></details>` : ""}</details>
    ${`<details class="panel glass cl-set" id="cl-presbox"><summary><b>Present a lesson</b> <span class="sub">whiteboard slides, timer, pick a student, groups</span></summary>
      <form id="cl-pres"><label class="field"><span>Your slides (optional). Separate slides with a line of ---. The first line of each is its title.</span><textarea id="cl-prtext" rows="5" maxlength="6000" placeholder="Starter: what is osmosis?&#10;Write what you remember.&#10;---&#10;Today's aim&#10;Explain osmosis using the word water potential."></textarea></label>
      <label class="field"><span>Then add cards from one of your sets (answers show on tap)</span><select id="cl-prset"><option value="">No cards</option>${docs.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("")}</select></label>
      <p>${btn("Start presenting", 'type="submit"', true)}</p><p id="cl-prmsg" class="sub" aria-live="polite">Student nicknames are used only on your screen for picking and groups. Keys: arrows, space, R reveal, B blank, T timer, P pick, G groups, Esc leave.</p></form></details>
    `}
    ${d.role === "assistant" ? "" : `<details class="panel glass cl-set" id="cl-seatbox"><summary><b>Seating plans</b> <span class="sub">drag students onto desks, pairs, tables, random, print</span></summary><div id="cl-seat"></div></details>
    <details class="panel glass cl-set"><summary><b>Staff</b> <span class="sub">${mate.staff.length} besides the owner</span></summary>
      <ul class="cl-list">${mate.staff.map((a) => `<li>${esc(a.who)} <span class="cl-chip">${a.role === "co-teacher" ? "Co-teacher" : "Assistant"}</span> <span class="sub">since ${esc(String(a.since).slice(0, 10))}</span>${own ? ` ${btn(a.role === "co-teacher" ? "Make assistant" : "Make co-teacher", `data-setrole="${esc(a.user)}" data-to="${a.role === "co-teacher" ? "assistant" : "co-teacher"}"`)}${a.role === "co-teacher" ? ` ${btn("Hand the class over", `data-handover="${esc(a.user)}"`)}` : ""} ${btn("Remove", `data-rmstaff="${esc(a.user)}"`)}` : ""}</li>`).join("") || `<li class="sub">None yet.</li>`}</ul>
      ${own ? `<p>${btn("Invite a co-teacher", 'data-act="invite" data-role="co-teacher"')} ${btn("Invite an assistant", 'data-act="invite" data-role="assistant"')}</p><p id="cl-invmsg" class="sub" aria-live="polite">They sign in to Gradify, choose Classes, and enter the code you get here. It works once, for a week. A co-teacher can set work, mark and manage students; an assistant can see results and comment. Handing the class over keeps you on as a co-teacher.</p>` : ""}</details>
    ${own ? `<details class="panel glass cl-set" id="cl-audit"><summary><b>Activity log</b> <span class="sub">who changed what, searchable</span></summary>
      <form id="cl-auditf" class="cl-inline"><label class="field"><span>Search</span><input name="q" maxlength="60"></label><label class="field"><span>From</span><input name="from" type="date"></label><label class="field"><span>To</span><input name="to" type="date"></label>
        <label class="field"><span>Who</span><select name="who"><option value="">Anyone</option><option value="me">Me</option><option value="staff">Other staff</option><option value="student">Students</option></select></label>${btn("Search", 'type="submit"', true)} ${btn("Download (CSV)", 'data-act="auditcsv"')}</form>
      <div id="cl-auditres" aria-live="polite"></div><p class="sub">Entries are kept for 365 days, or for the time your school sets.</p></details>` : ""}`}
    ${asked.length ? `<div class="panel glass"><h3>Questions from students <span class="cl-chip">${asked.filter((q) => !q.reply).length} waiting</span></h3><ul class="cl-list">${asked.map((q) => `<li><b>${esc(q.nick)}</b> on <i>${esc(q.task)}</i>: ${esc(q.body)}${q.reply ? `<span class="cl-comment"><b>You:</b> ${esc(q.reply)}</span>` : `<form data-reply="${esc(q.id)}" class="cl-inline"><label class="field"><span>Your answer</span><input name="r" maxlength="500" required></label>${btn("Reply", 'type="submit"')}</form>`}</li>`).join("")}</ul></div>` : ""}
    ${(() => { const ts = tagStats(d); return ts.length ? `<div class="panel glass"><h3>By topic</h3><p class="sub">Average score across the tasks with each tag. Weakest first.</p><ul class="cl-tags">${ts.map((x) => `<li><b>${esc(x.tag)}</b> <span class="cl-meter" role="img" aria-label="${x.avg ?? 0} percent"><i style="width:${x.avg ?? 0}%"></i></span> <span class="sub">${x.avg != null ? `${x.avg}%` : "no results yet"} · ${x.tasks} task${x.tasks === 1 ? "" : "s"}</span></li>`).join("")}</ul></div>` : ""; })()}
    <div id="cl-speccov"></div>
    <form id="cl-task" class="panel glass"><h3>Set a task</h3><label class="field"><span>Flashcard set</span><select id="cl-set">${docs.length ? docs.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("") : `<option value="">You have no sets yet</option>`}</select></label>
      <label class="field"><span>Style</span><select id="cl-mode"><option value="cards">Flip the cards (students mark themselves)</option><option value="quiz">Quiz (multiple choice, marked for them)</option><option value="game">Game (points and streaks: choice, true or false, type-in, put in order)</option></select></label>
      <label class="field"><span>For</span><input id="cl-grp" list="cl-grps" maxlength="20" placeholder="Everyone (or type a group, e.g. Set 2)"><datalist id="cl-grps">${[...new Set(d.students.map((s) => s.group).filter(Boolean))].map((g) => `<option value="${esc(g)}">`).join("")}</datalist></label>
      <label class="field"><span>Tags (topic or spec point, comma separated)</span><input id="cl-tags" maxlength="120" placeholder="e.g. 8461 4.1.1.1, Cells"></label>
      <div id="cl-specbox" hidden><label class="field"><span>Specification (to tag the task with a point)</span><select id="cl-specsel"></select></label><label class="field"><span>Point</span><select id="cl-specpick"><option value="">Choose a specification first</option></select></label><p class="sub">Point names are Gradify's own short summaries, not the exam board's wording. Check the board's specification for the exact requirement.</p></div>
      <label class="field"><span>Or just one student</span><select id="cl-only"><option value="">No, everyone (or the group above)</option>${d.students.map((s) => `<option value="${esc(s.id)}">${esc(s.nick)}</option>`).join("")}</select></label>
      <label class="field"><span>Due (optional)</span><input id="cl-due" type="date"></label><p>${btn("Set the task", 'type="submit"', true)}</p><p id="cl-msg" class="sub" aria-live="polite"></p>${docs.length ? "" : `<p><a href="#/new">Make a set from your notes</a> first.</p>`}</form>
    <div class="panel glass"><h3>Results</h3>${!d.tasks.length ? `<p class="sub">No tasks yet.</p>` : `<div class="cl-grid" style="overflow:auto"><table><thead><tr><th>Student</th>${d.tasks.map((t, i) => `<th><span>${esc(t.title)}</span>${t.mode === "written" ? ` <button type="button" class="cl-link" data-mark="${esc(t.id)}">Mark answers</button>` : ""}<br><small>${st[i].done}/${st[i].of} done${st[i].avg != null ? ` · ${st[i].avg}% avg` : ""}</small> <button type="button" class="src-x" data-rmtask="${esc(t.id)}" aria-label="Remove task ${esc(t.title)}">${icon("x")}</button></th>`).join("")}</tr></thead>
      <tbody>${d.students.map((s) => `<tr><th scope="row"><button type="button" class="cl-link" data-rep="${esc(s.id)}">${esc(s.nick)}</button>${s.group ? ` <span class="cl-chip">${esc(s.group)}</span>` : ""} <button type="button" class="src-x" data-rmstu="${esc(s.id)}" aria-label="Remove ${esc(s.nick)}">${icon("x")}</button></th>${d.tasks.map((t) => { const r = by.get(`${t.id}|${s.id}`); return `<td>${!sees(s, t) ? `<span class="sub" title="Not set for this group">n/a</span>` : r ? `${r.score}/${r.total}` : `<span class="sub">–</span>`}</td>`; }).join("")}</tr>`).join("") || `<tr><td colspan="${d.tasks.length + 1}" class="sub">Nobody has joined yet.</td></tr>`}</tbody></table></div>`}
      ${d.tasks.some((t) => t.hard?.length) ? `<h3>Cards the class finds hardest</h3>${d.tasks.filter((t) => t.hard?.length).map((t) => `<details open><summary>${esc(t.title)}</summary><ol>${t.hard.map((h) => `<li><b>${esc(h.front)}</b> → ${esc(h.back)} <span class="sub">(${h.missed} missed it)</span></li>`).join("")}</ol></details>`).join("")}` : ""}
      ${d.tasks.length ? `<h3 class="cl-owner">Edit tasks</h3><ul class="cl-list">${d.tasks.map((t) => `<li class="panel glass"><form data-edit="${esc(t.id)}"><label class="field"><span>Title</span><input name="title" maxlength="80" value="${esc(t.title)}" required></label><label class="field"><span>Note for students</span><input name="note" maxlength="500" value="${esc(t.note || "")}" placeholder="What to focus on, how many times to do it"></label><label class="field"><span>Due</span><input name="due" type="date" value="${esc(t.due || "")}"></label><label class="field"><span>Opens for students on (blank = now)</span><input name="opens" type="date" value="${esc(t.opens || "")}"></label><p>${btn("Save task", 'type="submit"')} ${btn("Save as template", `data-tplsave="${esc(t.id)}"`)}</p></form></li>`).join("")}</ul>` : ""}
      <p>${btn("Print the join poster", 'data-act="poster"')} ${btn("Download results (CSV)", 'data-act="csv"')} ${own ? btn("Finish this class", 'data-act="archive"') : ""}</p></div></section>`;
  const $ = (s) => view.querySelector(s);
  if (d.role !== "assistant") { const sd = view.querySelector("#cl-seatbox"); sd?.addEventListener("toggle", () => { if (sd.open && !sd.dataset.loaded) { sd.dataset.loaded = "1"; seatingEditor(view.querySelector("#cl-seat"), api, id, ok); } }); }
  $("#cl-task")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const msg = $("#cl-msg"), set = $("#cl-set").value; if (!set) return;
    const cards = (await c.store.listCards({ documentId: set })).filter((k) => k.front && k.back), title = docs.find((x) => x.id === set)?.title || "Task";
    if (cards.length < 3) { msg.textContent = REASONS["too few"]; return; }
    const r = await api.assign(id, title, cards.slice(0, 60), $("#cl-due").value);
    if (r?.ok && ($("#cl-mode").value !== "cards" || $("#cl-grp").value.trim())) await api.taskOptions(r.id, $("#cl-grp").value.trim(), $("#cl-mode").value);
    if (r?.ok && $("#cl-only").value) await api.only(r.id, $("#cl-only").value);
    if (r?.ok && $("#cl-tags").value.trim()) await api.tags(r.id, $("#cl-tags").value.split(","));
    if (r?.ok) renderClass(view, c, api, id); else msg.textContent = say(r);
  });
  import("../specs/index.js").then(({ SPECS, pointsOf }) => {
    const box = $("#cl-specbox"), ss = $("#cl-specsel"), sel = $("#cl-specpick"); if (!box || !SPECS.length) return;
    box.hidden = false;
    ss.innerHTML = `<option value="">Choose a specification…</option>${specChoices(SPECS).map((g) => `<optgroup label="${esc(g.board)}">${g.specs.map((x) => `<option value="${esc(x.id)}">${esc(x.label)}</option>`).join("")}</optgroup>`).join("")}`;
    ss.onchange = () => { const sp = SPECS.find((x) => x.id === ss.value); sel.innerHTML = sp ? `<option value="">Choose a point to tag the task with…</option>${pointsOf(sp).map((p) => `<option value="${esc(specTag(sp, p.id))}">${esc(p.id)} ${esc(p.title)}</option>`).join("")}` : `<option value="">Choose a specification first</option>`; };
    sel.onchange = () => { if (!sel.value) return; const t = $("#cl-tags"), cur = t.value.split(",").map((x) => x.trim()).filter(Boolean); if (!cur.includes(sel.value) && cur.length < 5) t.value = [...cur, sel.value].join(", "); sel.value = ""; };
  }).catch(() => {});
  const cov = $("#cl-speccov");
  if (cov) import("../specs/index.js").then(async ({ SPECS }) => { const { specsInUse, specCoverage } = await import("../data/exam-boards.js"); const used = specsInUse(d, SPECS); if (!used.length) return;
    cov.innerHTML = used.map((sp) => `<div class="panel glass"><h3>${esc(sp.title)} coverage</h3><p class="sub">Which parts of the specification your tagged tasks reach, and how the class did. Based on Gradify's own summary of the points.</p><ul class="cl-tags">${specCoverage(d, sp).map((t) => `<li><b>${esc(t.id)} ${esc(t.title)}</b> <span class="cl-meter" role="img" aria-label="${t.avg ?? 0} percent"><i style="width:${t.avg ?? 0}%"></i></span> <span class="sub">${t.tagged} of ${t.points} points tagged${t.avg != null ? ` · ${t.avg}% average` : ""}</span>${t.untagged.length && t.tagged ? `<details><summary class="sub">${t.untagged.length} not tagged yet</summary><ul>${t.untagged.map((u) => `<li class="sub">${esc(u.id)} ${esc(u.title)}</li>`).join("")}</ul></details>` : ""}</li>`).join("")}</ul></div>`).join(""); }).catch(() => {});
  $("#cl-pres")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const set = $("#cl-prset").value, text = $("#cl-prtext").value;
    try { localStorage.setItem(`gradify.present.${id}`, text); } catch {}
    const cards = set ? (await c.store.listCards({ documentId: set })).filter((k) => k.front && k.back) : [];
    const { buildSlides } = await import("../data/presenter.js"), slides = buildSlides({ text, cards });
    if (!slides.length) { $("#cl-prmsg").textContent = "Add some slides or pick a set first."; return; }
    const { present } = await import("./present-view.js"); present({ title: d.name || "Lesson", slides, names: d.students.map((s) => s.nick) });
  });
  { const pt = $("#cl-prtext"); if (pt) try { pt.value = localStorage.getItem(`gradify.present.${id}`) || ""; } catch {} }
  $("#cl-roster").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, names = parseRoster(f.names.value), msg = $("#cl-rostmsg");
    if (!names.length) { msg.textContent = "Type or paste some names first."; return; }
    const r = await api.rosterAdd(id, names, f.group.value.trim());
    if (!r?.ok) { msg.textContent = say(r); return; }
    msg.textContent = `${r.added.length} student${r.added.length === 1 ? "" : "s"} added.${r.skipped.length ? ` Not added (unsuitable name or the class is full): ${r.skipped.join(", ")}.` : ""}`;
    f.names.value = ""; setTimeout(() => renderClass(view, c, api, id), 1200);
  });
  $("#cl-exam").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, msg = $("#cl-emsg"), prev = $("#cl-eprev"); prev.innerHTML = "";
    let text = f.text.value.trim();
    if (!text && f.set.value) text = (await c.store.listCards({ documentId: f.set.value })).map((k) => `${k.front}: ${k.back}`).join("\n");
    if (text.length < 200) { msg.textContent = "Add at least a paragraph of material, or choose a set with some cards."; return; }
    msg.textContent = "Making the exam… this can take a minute.";
    try {
      const out = await makeExam(c.store, { text, style: "mcq", count: Number(f.count.value) }), exam = out.result;
      msg.textContent = `${exam.questions.length} questions made. Read them, then set it.`;
      prev.innerHTML = `<ol class="cl-prev">${exam.questions.map((q) => `<li><b>${esc(q.question)}</b><br><small>${q.options.map((o) => `${o === q.answer ? "✓ " : ""}${esc(o)}`).join(" · ")}</small></li>`).join("")}</ol><p>${btn("Set this exam", 'data-setexam', true)}</p>`;
      prev.querySelector("[data-setexam]").onclick = async () => { const r = await api.assignExam(id, f.title.value, exam, f.due.value); if (r?.ok) renderClass(view, c, api, id); else msg.textContent = say(r); };
    } catch (err) { msg.textContent = err.message || "Couldn't make the exam."; }
  });
  $("#cl-tpl").addEventListener("submit", async (e) => { e.preventDefault(); if (!e.target.t.value) return; const r = await api.useTemplate(e.target.t.value, id, e.target.due.value); if (r?.ok) renderClass(view, c, api, id); else $("#cl-tmsg").textContent = say(r); });
  $("#cl-lib")?.addEventListener("toggle", (ev) => { if (ev.target.open && !ev.target.dataset.on) { ev.target.dataset.on = "1"; libraryBox(api, id, tpls, () => renderClass(view, c, api, id), view); } });
  { const ad = $("#cl-audit"); if (ad) {
    let off = 0, last = null; const run = async (more) => { const f = Object.fromEntries(new FormData($("#cl-auditf"))); off = more ? off + 50 : 0; last = await api.auditSearch(id, f, off, 50);
      const box = $("#cl-auditres"); if (!last?.ok) { box.textContent = say(last); return; }
      const rows = last.items.map((l) => `<li><span class="sub">${esc(String(l.at).slice(0, 16).replace("T", " "))} · ${esc(l.by)}</span> ${esc(l.what)}</li>`).join("");
      if (more) box.querySelector("ul").insertAdjacentHTML("beforeend", rows); else box.innerHTML = `<p class="sub">${last.total} entr${last.total === 1 ? "y" : "ies"}</p><ul class="cl-list">${rows || `<li class="sub">Nothing found.</li>`}</ul>`;
      box.querySelector("[data-more]")?.remove(); if (off + 50 < last.total) box.insertAdjacentHTML("beforeend", `<p>${btn("Show more", "data-more")}</p>`); };
    ad.addEventListener("toggle", () => { if (ad.open && !ad.dataset.on) { ad.dataset.on = "1"; run(false); } });
    $("#cl-auditf").onsubmit = (e) => { e.preventDefault(); run(false); };
    ad.addEventListener("click", async (e) => { if (e.target.closest("[data-more]")) run(true); else if (e.target.closest("[data-act=auditcsv]")) { const f = Object.fromEntries(new FormData($("#cl-auditf"))); const r = await api.auditSearch(id, f, 0, 2000); if (r?.ok) import("../ui/quick-actions.js").then(({ download }) => download("gradify-activity-log.csv", ["When,Who,What", ...r.items.map((l) => [String(l.at).slice(0, 19).replace("T", " "), l.by, l.what].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(","))].join("\n"), "text/csv")); } });
  } }
  $("#cl-sched")?.addEventListener("toggle", (ev) => { if (ev.target.open && !ev.target.dataset.on) { ev.target.dataset.on = "1"; scheduleBox(c, api, id, () => renderClass(view, c, api, id), d.role !== "assistant", view); } });
  $("#cl-rev").addEventListener("submit", async (e) => { e.preventDefault(); const r = await api.revision(id, "", e.target.m.value, e.target.due.value); if (r?.ok) renderClass(view, c, api, id); else $("#cl-revmsg").textContent = say(r); });
  $("#cl-written").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, r = await api.assignWritten(id, f.title.value, f.question.value, f.scheme.value, f.marks.value, f.due.value);
    if (r?.ok) renderClass(view, c, api, id); else $("#cl-wmsg").textContent = say(r);
  });
  $("#cl-link").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, r = await api.assignLink(id, f.title.value, f.url.value, f.due.value, f.note.value);
    if (r?.ok) renderClass(view, c, api, id); else $("#cl-lmsg").textContent = r?.reason === "url" ? "That needs to be a full https:// link." : say(r);
  });
  $("#cl-upd").addEventListener("submit", async (e) => {
    e.preventDefault(); const r = await api.update(id, $("#cl-uname").value, $("#cl-ann").value, $("#cl-lock").checked);
    if (r?.ok) { $("#cl-umsg").textContent = "Saved."; renderClass(view, c, api, id); } else $("#cl-umsg").textContent = say(r);
  });
  view.addEventListener("submit", async (e) => {
    const q = e.target.closest("[data-reply]"); if (q) { e.preventDefault(); const x = await api.reply(q.dataset.reply, q.r.value); if (x?.ok) renderClass(view, c, api, id); return; }
    const f = e.target.closest("[data-edit]"); if (!f) return; e.preventDefault();
    let r = await api.editTask(f.dataset.edit, f.title.value, f.note.value, f.due.value); if (r?.ok) r = await api.opens(f.dataset.edit, f.opens.value); if (r?.ok) renderClass(view, c, api, id); else $("#cl-umsg").textContent = say(r);
  });
  view.onclick = async (e) => {
    const rp = e.target.closest("[data-rep]"); if (rp) return renderReport(view, c, api, id, rp.dataset.rep);
    const ts = e.target.closest("[data-tplsave]"); if (ts) { const r = await api.saveTemplate(ts.dataset.tplsave); $("#cl-umsg").textContent = r?.ok ? "Saved as a template. Find it under Set from a template." : say(r); return; }
    if (e.target.closest("[data-act=rmtpl]")) { const v = $("#cl-tpl").t.value; if (v && await ok("Delete this template?", "Tasks already set from it stay.", "Delete")) { await api.removeTemplate(v); renderClass(view, c, api, id); } return; }
    const mk = e.target.closest("[data-mark]"); if (mk) return renderMarking(view, c, api, id, mk.dataset.mark);
    const rt = e.target.closest("[data-rmtask]"), rs = e.target.closest("[data-rmstu]"), act = e.target.closest("[data-act]")?.dataset.act;
    if (rt && await ok("Remove this task?", "Its results go too.", "Remove the task")) { await api.removeTask(rt.dataset.rmtask); renderClass(view, c, api, id); }
    else if (rs && await ok("Remove this student?", "Their results go too.", "Remove")) { await api.removeStudent(rs.dataset.rmstu); renderClass(view, c, api, id); }
    else if (act === "newcode" && await ok("Get a new join code?", "The old code stops working. Students already in the class stay in it.", "New code")) { const r = await api.newCode(id); if (r?.ok) renderClass(view, c, api, id); }
    else if (act === "dup" && await ok("Copy this class?", "You get a new class with the same tasks and a new join code. Students, results and dates stay behind.", "Copy it")) { const r = await api.duplicate(id, ""); if (r?.ok) location.hash = `#/classes/${r.id}`; else $("#cl-umsg").textContent = say(r); }
    else if (act === "invite") { const r = await api.invite(id, e.target.closest("[data-act=invite]").dataset.role); $("#cl-invmsg").innerHTML = r?.ok ? `Give them this code: <b class="lg-code" style="font-size:28px">${esc(r.code)}</b>` : esc(r?.reason === "limit" ? "That's the limit for now (3 open invites, 5 staff)." : say(r)); }
    else if (act === "leavestaff" && await ok("Leave this class?", "You'll stop seeing it. The teacher can invite you again.", "Leave")) { await api.removeStaff(id, d.me); location.hash = "#/classes"; }
    else if (e.target.closest("[data-setrole]")) { const b = e.target.closest("[data-setrole]"); await api.staffRole(id, b.dataset.setrole, b.dataset.to); renderClass(view, c, api, id); }
    else if (e.target.closest("[data-handover]") && await ok("Hand this class over?", "They become the owner. You stay on as a co-teacher, and they can remove you.", "Hand it over")) { const r = await api.transfer(id, e.target.closest("[data-handover]").dataset.handover); if (r?.ok) renderClass(view, c, api, id); }
    else if (e.target.closest("[data-rmstaff]") && await ok("Remove this assistant?", "They stop seeing this class straight away.", "Remove")) { await api.removeStaff(id, e.target.closest("[data-rmstaff]").dataset.rmstaff); renderClass(view, c, api, id); }
    else if (act === "slips") { const s = await api.slips(id); if (!s?.ok || !s.slips.length) { $("#cl-rostmsg").textContent = "Add some students first."; return; }
      const w = window.open("", "_blank"); if (w) { const base = joinLink("").replace(/#.*$/, "");
        w.document.write(`<!doctype html><title>Login slips: ${esc(d.name)}</title><body style="font:15px system-ui;margin:16px"><style>.s{display:inline-block;width:46%;margin:1%;padding:12px;border:1px dashed #999;border-radius:8px;text-align:center;page-break-inside:avoid}.s svg{width:130px;height:130px}</style>${s.slips.map((x) => `<div class="s"><b>${esc(d.name)}</b><br>${esc(x.nick)}${x.group ? ` (${esc(x.group)})` : ""}<div>${qrSvg(`${base}#/class/me/${x.token}`, { label: `Login for ${x.nick}`, size: 130 })}</div><small>Scan to open your tasks. Keep this private.</small></div>`).join("")}`); w.document.close(); w.print(); } }
    else if (act === "copy") navigator.clipboard?.writeText(joinLink(d.code));
    else if (act === "poster") { const w = window.open("", "_blank"); if (w) { w.document.write(`<!doctype html><title>Join ${esc(d.name)}</title><body style="font:24px system-ui;text-align:center;padding:48px"><h1 style="font-size:54px;margin:0">${esc(d.name)}</h1><p>Scan the code, or go to<br><b>${esc(joinLink(d.code).replace(/^https?:\/\//, ""))}</b></p><div style="width:360px;margin:24px auto">${qrSvg(joinLink(d.code), { label: "QR code to join", size: 360 })}</div><p style="font:800 64px ui-monospace,monospace;letter-spacing:.12em">${esc(d.code)}</p><p style="color:#666">Pick a nickname. No account needed.</p>`); w.document.close(); w.print(); } }
    else if (act === "csv") import("../ui/quick-actions.js").then(({ download }) => download(`gradify-class-${d.code}.csv`, `\ufeff${dashboardCsv(d)}`, "text/csv"));
    else if (act === "archive" && await ok("Finish this class?", "Students will no longer be able to open it.", "Finish the class")) { await api.archive(id); location.hash = "#/classes"; }
  };
}

// ---------- a student ----------
export async function renderClassStudent(view, arg, more = []) {
  let api;
  try { api = student(await anonClient()); } catch (err) { view.innerHTML = `${CSS}<section class="sup classes">${head("Class")}<p>${esc(err.message)}</p></section>`; return; }
  if (arg === "join") return joinForm(view, api, String(more[0] || "").toUpperCase());
  if (arg === "me" && /^[0-9a-f]{32}$/.test(String(more[0] || ""))) { await api.tick(more[0]); const m0 = await api.mine(more[0]); if (m0?.ok) { saveToken(more[0]); return drawTasks(view, api, more[0], m0); } }
  const token = savedToken();
  if (!token) return joinForm(view, api, "");
  await api.tick(token);
  const m = await api.mine(token);
  if (!m?.ok && m?.reason !== "missing") { view.innerHTML = `${CSS}<section class="sup classes">${head("Class")}<p class="panel glass" role="alert">Can't reach your class right now, and this device has no saved copy yet. Your login is safe: open this page again when you're online.</p></section>`; return; }
  if (!m?.ok) { saveToken(""); return joinForm(view, api, ""); }   // only when the class is really gone
  drawTasks(view, api, token, m);
}

function joinForm(view, api, code) {
  view.innerHTML = `${CSS}<section class="sup classes">${head("Join your class")}<form id="cl-join" class="panel glass"><label class="field"><span>Class code</span><input id="cl-code" value="${esc(code)}" maxlength="6" autocapitalize="characters" autocomplete="off" style="font:700 22px ui-monospace,monospace;letter-spacing:.1em" required></label>
    <label class="field"><span>Your nickname</span><input id="cl-nick" maxlength="20" autocomplete="nickname" placeholder="What should your teacher call you?" required></label><p>${btn("Join", 'type="submit"', true)}</p>
    <p class="sub">Use a nickname, not your full name. Your teacher sees your nickname and how you did on tasks. Nothing else is collected: no email, no account.</p><p id="cl-msg" class="sub" aria-live="polite"></p></form></section>`;
  view.querySelector("#cl-join").addEventListener("submit", async (e) => {
    e.preventDefault(); const nick = view.querySelector("#cl-nick").value;
    const r = nameProblem(nick) ? { ok: false, reason: "rude_name" } : await api.join(view.querySelector("#cl-code").value, nick);
    if (!r?.ok) { view.querySelector("#cl-msg").textContent = say(r); return; }
    saveToken(r.token); drawTasks(view, api, r.token, await api.mine(r.token));
  });
}

export function drawTasks(view, api, token, m) {
  view.innerHTML = `${CSS}<section class="sup classes">${head(m.class)}${m.offline ? `<p class="panel glass" role="status">${esc(offlineNote(m))}</p>` : ""}${m.announcement ? `<div class="panel glass cl-ann" role="note"><b>From your teacher</b><p>${esc(m.announcement)}</p></div>` : ""}${(m.posts || []).length > 1 ? `<details class="cl-ann"><summary>Earlier messages</summary><ul>${m.posts.slice(1).map((x) => `<li><span class="sub">${esc(String(x.at).slice(0, 10))}</span> ${esc(x.body)}</li>`).join("")}</ul></details>` : ""}${(() => { const n = activeDays(m.days || []); return n > 0 ? `<p class="sub">You did set work on ${n} of the last 7 days.</p>` : ""; })()}<p class="sub">Hi ${esc(m.nick)}. ${m.tasks.length ? `${m.tasks.filter((t) => t.result).length} of ${m.tasks.length} done.` : "Nothing set yet. Check back soon."}</p>
    <ul class="cl-list">${m.tasks.map((t) => `<li class="panel glass cl-task" data-state="${taskState(t)}"><b>${esc(t.title)}</b> ${chip(taskState(t))}${t.note ? `<span class="cl-note">${esc(t.note)}</span>` : ""}${t.comment || t.mark ? `<span class="cl-comment"><b>Teacher:</b> ${t.mark ? `<b class="cl-mark">${esc(t.mark)}</b> ` : ""}${esc(t.comment || "")}</span>` : ""}${t.mode === "quiz" ? `<span class="cl-chip">Quiz</span> ` : t.mode === "game" ? `<span class="cl-chip">Game</span> ` : ""}<span class="sub">${t.mode === "written" ? `${t.written.marks} marks` : `${t.cards.length} cards`}${t.due ? ` · due ${esc(t.due)}` : ""}${t.result ? ` · best ${t.result.score}/${t.result.total}` : ""}</span>${t.result ? `<span class="cl-meter" role="img" aria-label="Best score ${t.result.score} of ${t.result.total}"><i style="width:${Math.round((t.result.score / t.result.total) * 100)}%"></i></span>` : ""}${(t.asks || []).map((a) => `<span class="cl-comment"><b>You asked:</b> ${esc(a.body)}${a.reply ? ` <b>Teacher:</b> ${esc(a.reply)}` : ` <i>(waiting for an answer)</i>`}</span>`).join("")}<details class="cl-ask"><summary>Ask your teacher</summary><form data-ask="${esc(t.id)}" class="cl-inline"><label class="field"><span>Your question</span><input name="q" maxlength="300" required></label>${btn("Send", 'type="submit"')}</form></details>${t.mode === "written" && !t.excused ? `<span class="cl-note"><b>${esc(t.written.question)}</b></span>${t.answer?.marked ? `<span class="sub">Your answer: ${esc(t.answer.text)}</span>` : `<form data-written="${esc(t.id)}"><label class="field"><span>${t.answer ? "Your answer (you can change it until it's marked)" : "Your answer"}</span><textarea name="a" rows="5" maxlength="1500" required>${esc(t.answer?.text || "")}</textarea></label><p>${btn(t.answer ? "Save changes" : "Send to your teacher", 'type="submit"', !t.answer)}</p></form>`}` : ""}<p>${t.excused ? `<span class="cl-chip">Excused</span>` : t.mode === "written" ? "" : t.mode === "link" ? `<a class="btn btn-ghost pp-btn" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open the link</a> ${btn(t.result ? "Done" : "I've done it", `data-done="${esc(t.id)}"`, !t.result)}` : btn(t.result ? "Do it again" : "Start", `data-task="${esc(t.id)}"`, !t.result)}</p></li>`).join("")}</ul>
    <p>${m.tasks.some((t) => t.due && !t.result) ? `${btn("Add due dates to my calendar", 'data-ics')} ` : ""}${btn("Leave this class", 'data-leave')}</p></section>`;
  // back online: send what was saved and show the real list
  if (m.offline || m.pending) { window.removeEventListener("online", drawTasks.onl || (() => {})); drawTasks.onl = async () => { if (!view.isConnected) return; await api.flush(token); const m2 = await api.mine(token); if (m2?.ok && !m2.offline) drawTasks(view, api, token, m2); }; window.addEventListener("online", drawTasks.onl, { once: true }); }
  view.onsubmit = async (e) => {
    const w = e.target.closest("[data-written]");
    if (w) { e.preventDefault(); const r = await api.submitWritten(token, w.dataset.written, w.a.value); if (r?.ok) { const m2 = await api.mine(token); return drawTasks(view, api, token, m2?.ok ? m2 : m); } w.insertAdjacentHTML("beforeend", `<span class="sub" role="alert">${esc(say(r))}</span>`); return; }
    const f = e.target.closest("[data-ask]"); if (!f) return; e.preventDefault();
    const r = await api.ask(token, f.dataset.ask, f.q.value); if (r?.ok) { const m2 = await api.mine(token); return drawTasks(view, api, token, m2?.ok ? m2 : m); }
    f.insertAdjacentHTML("beforeend", `<span class="sub" role="alert">${esc(say(r))}</span>`);
  };
  view.onclick = async (e) => {
    const dn = e.target.closest("[data-done]"); if (dn && !dn.disabled) { dn.disabled = true; const r = await api.submit(token, dn.dataset.done, 1, 1, []); haptic("good"); if (r?.ok) { const m2 = await api.mine(token); return drawTasks(view, api, token, m2?.ok ? m2 : m); } dn.disabled = false; return; }
    if (e.target.closest("[data-ics]")) { import("../ui/quick-actions.js").then(({ download }) => download("class-work.ics", tasksIcs(m.tasks, { name: m.class }), "text/calendar")); return; }
    const go = e.target.closest("[data-task]"); if (go) return runTask(view, api, token, m, m.tasks.find((t) => t.id === go.dataset.task));
    if (e.target.closest("[data-leave]") && await ok("Leave this class?", "Your results are removed.", "Leave")) { await api.leave(token); saveToken(""); location.hash = "#/live"; }
  };
}

// one student, for the teacher: their results, the cards they missed, a comment per task, and which group they are in
async function renderReport(view, c, api, classId, studentId) {
  const r = await api.report(studentId);
  if (!r?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Student", `#/classes/${classId}`)}<p>${esc(say(r, "Couldn't open that student."))}</p></section>`; return; }
  const done = r.tasks.filter((t) => t.result), avg = done.length ? Math.round((done.reduce((a, t) => a + t.result.score / t.result.total, 0) / done.length) * 100) : null;
  view.innerHTML = `${CSS}<section class="sup classes">${head(r.nick, `#/classes/${classId}`)}
    ${(() => { const tr = trend(r.tasks); if (!tr.attempts) return ""; const W = 220, H = 48, pts = tr.pcts.map((p, i) => `${tr.pcts.length < 2 ? W / 2 : Math.round((i / (tr.pcts.length - 1)) * W)},${Math.round(H - (p / 100) * H)}`).join(" ");
      return `<div class="panel glass"><b>Trend</b> <span class="cl-chip ${tr.dir === "up" ? "ok" : tr.dir === "down" ? "bad" : ""}">${tr.dir === "up" ? "Improving" : tr.dir === "down" ? "Slipping" : "Steady"}</span><svg viewBox="0 0 ${W} ${H}" class="cl-spark" role="img" aria-label="Scores over ${tr.attempts} attempts: ${tr.pcts.join(", ")} percent"><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></svg><p class="sub">${tr.attempts} attempt${tr.attempts === 1 ? "" : "s"}${tr.timed ? ` · about ${tr.minutes} minute${tr.minutes === 1 ? "" : "s"} spent` : ""}</p></div>`; })()}
    <p>${btn("Print a summary for parents", 'data-act="summary"')}</p>
    <div class="panel glass"><p class="sub">${esc(r.class)} · ${done.length} of ${r.tasks.length} tasks done${avg != null ? ` · ${avg}% average` : ""}</p>
      <form id="cl-grpform" class="cl-inline"><label class="field"><span>Group</span><input id="cl-g" maxlength="20" value="${esc(r.group || "")}" placeholder="e.g. Set 2"></label>${btn("Save group", 'type="submit"')}</form></div>
    <ul class="cl-list">${r.tasks.map((t) => `<li class="panel glass" data-state="${taskState({ ...t, result: t.result })}"><b>${esc(t.title)}</b> ${chip(taskState(t))}<span class="sub">${t.due ? `due ${esc(t.due)} · ` : ""}${t.result ? `${t.result.score}/${t.result.total}` : "not done"}</span>${(t.attempts || []).some((a) => fastFinish(t, a)) ? ` <span class="cl-chip bad" title="Finished faster than the questions can be read. Worth a conversation, not proof of anything.">Very fast finish</span>` : ""}
      ${t.result ? `<span class="cl-meter" role="img" aria-label="Score ${t.result.score} of ${t.result.total}"><i style="width:${Math.round((t.result.score / t.result.total) * 100)}%"></i></span>` : ""}
      ${t.missed.length ? `<details><summary>${t.missed.length} card${t.missed.length === 1 ? "" : "s"} missed</summary><ul>${t.missed.map((x) => `<li><b>${esc(x.front)}</b> → ${esc(x.back)}</li>`).join("")}</ul></details>` : ""}
      <form data-fb="${esc(t.id)}" class="cl-inline"><label class="field"><span>Comment for ${esc(r.nick)}</span><input name="c" maxlength="500" value="${esc(t.comment || "")}" placeholder="Well done / try the second half again"></label><label class="field" style="flex:0 1 110px"><span>Mark</span><input name="mk" maxlength="12" value="${esc(t.mark || "")}" placeholder="7/10 or B"></label>${btn("Save", 'type="submit"')}</form>
      <form data-ext="${esc(t.id)}" class="cl-inline"><label class="field" style="flex:0 1 190px"><span>${t.extended ? "Extended to" : "Give more time"}</span><input name="d" type="date" value="${esc(t.extended ? t.due : "")}"></label>${btn("Set date", 'type="submit"')}${t.extended ? btn("Remove extension", `data-unext="${esc(t.id)}"`) : ""}</form>${t.tags?.length ? `<span class="sub">${t.tags.map(esc).join(" · ")}</span>` : ""}<p>${btn(t.excused ? "Remove excused" : "Excuse this task", `data-exc="${esc(t.id)}" data-on="${t.excused ? "" : "1"}"`)}</p>${t.mode === "link" ? `<p class="sub"><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">The link you set</a></p>` : ""}</li>`).join("") || `<li class="sub">Nothing set for this student yet.</li>`}</ul><p id="cl-rmsg" class="sub" aria-live="polite"></p></section>`;
  view.querySelector("#cl-grpform").addEventListener("submit", async (e) => { e.preventDefault(); const x = await api.setGroup(studentId, view.querySelector("#cl-g").value.trim()); view.querySelector("#cl-rmsg").textContent = x?.ok ? "Group saved." : say(x); });
  view.onclick = (e) => { if (e.target.closest("[data-act=summary]")) { const w = window.open("", "_blank"); if (w) { w.document.write(`<!doctype html><title>${esc(r.nick)}</title><body style="font:15px/1.5 system-ui;max-width:760px;margin:24px auto"><style>table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:6px;text-align:left;vertical-align:top}</style>${summaryHtml(r)}`); w.document.close(); w.print(); } } };
  view.addEventListener("submit", async (e) => { const g = e.target.closest("[data-ext]"); if (!g) return; e.preventDefault(); const x = await api.extend(g.dataset.ext, studentId, g.d.value); if (x?.ok) renderReport(view, c, api, classId, studentId); else view.querySelector("#cl-rmsg").textContent = say(x); });
  view.addEventListener("click", async (e) => { const x2 = e.target.closest("[data-exc]"); if (!x2) return; const x = await api.excuse(x2.dataset.exc, studentId, !!x2.dataset.on); if (x?.ok) renderReport(view, c, api, classId, studentId); });
  view.addEventListener("click", async (e) => { const u = e.target.closest("[data-unext]"); if (!u) return; const x = await api.extend(u.dataset.unext, studentId, ""); if (x?.ok) renderReport(view, c, api, classId, studentId); });
  view.addEventListener("submit", async (e) => { const f = e.target.closest("[data-fb]"); if (!f) return; e.preventDefault(); const x = await api.feedback(f.dataset.fb, studentId, f.c.value.trim(), f.mk.value.trim()); view.querySelector("#cl-rmsg").textContent = x?.ok ? "Comment saved. The student sees it next time they open their tasks." : say(x); });
}

// a practice exam: every question on one page, marked here out of its marks, with the answers and explanations after
function runExam(view, api, token, m, task) {
  const qs = task.exam.questions, total = task.exam.totalMarks, t0 = Date.now();
  view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<form id="cl-ex" class="panel glass"><p class="sub">${qs.length} questions · ${total} marks. Answer them all, then check.</p>
    <ol class="cl-prev">${qs.map((q, i) => `<li><fieldset><legend><b>${esc(q.question)}</b> <small>[${q.marks}]</small></legend>${q.options.map((o) => `<label class="cl-ropt"><input type="radio" name="q${i}" value="${esc(o)}"> ${esc(o)}</label>`).join("")}</fieldset></li>`).join("")}</ol>
    <p>${btn("Check my answers", 'type="submit"', true)} ${btn("Back", "data-back")}</p></form></section>`;
  view.querySelector("#cl-ex").addEventListener("submit", async (e) => {
    e.preventDefault(); let got = 0; const missed = [];
    const rows = qs.map((q, i) => { const a = view.querySelector(`input[name=q${i}]:checked`)?.value ?? "", ok2 = a === q.answer; if (ok2) got += q.marks; else missed.push(i); return { q, a, ok: ok2 }; });
    const r = await api.submit(token, task.id, got, total, missed, Math.round((Date.now() - t0) / 1000));
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><div class="lg-spec"></div><p class="lg-big">${got} of ${total}</p><p>${r?.ok ? "Sent to your teacher." : "Couldn't send that. Try again later."}</p></div>
      <ol class="cl-prev">${rows.map((x) => `<li class="${x.ok ? "cl-right" : "cl-wrongq"}"><b>${esc(x.q.question)}</b><br>${x.ok ? "✓ " : `✗ You said: ${esc(x.a || "no answer")}. `}Answer: ${esc(x.q.answer)}${x.q.explanation ? `<br><small>${esc(x.q.explanation)}</small>` : ""}</li>`).join("")}</ol><p>${btn("Back to my tasks", "data-back", true)}</p></section>`;
    if (got / total >= 0.6) { cue("correct"); haptic("win"); confetti({ count: 100, y: 0.4 }); }
  });
  view.onclick = async (e) => { if (e.target.closest("[data-back]")) { const m2 = await api.mine(token); drawTasks(view, api, token, m2?.ok ? m2 : m); } };
}

// a quiz-style task: multiple choice made from the cards, marked here, sent as a score and the cards that were missed
function runQuiz(view, api, token, m, task) {
  const cards = task.cards.map((c, n) => ({ ...c, id: n })), built = buildQuestions(cards, { count: 10, style: "mixed" });
  if (!built.questions.length) return runTask(view, api, token, m, { ...task, mode: "cards", cards: shuffle(task.cards).slice(0, 50) });
  const qs = built.questions; let i = 0, score = 0, picked = null; const missed = [], t0 = Date.now();
  const draw = () => {
    if (i >= qs.length) return finish();
    const q = qs[i];
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><p class="sub">Question ${i + 1} of ${qs.length}</p><p class="lg-big">${esc(q.prompt)}</p>
      <div class="cl-opts">${q.options.map((o, k) => `<button type="button" class="btn btn-ghost pp-btn cl-opt${picked != null ? (k === q.answer ? " right" : k === picked ? " wrong" : "") : ""}" data-o="${k}"${picked != null ? " disabled" : ""}>${esc(o)}</button>`).join("")}</div>
      ${picked != null ? `<p class="lg-answer" role="status">${picked === q.answer ? "Correct." : `Not quite. ${q.kind === "truefalse" ? esc(q.right) : esc(q.options[q.answer])}`}</p><p>${btn(i + 1 === qs.length ? "Finish" : "Next", "data-next", true)}</p>` : ""}</div></section>`;
  };
  const finish = async () => {
    const r = await api.submit(token, task.id, score, qs.length, missed, Math.round((Date.now() - t0) / 1000)), good = score / qs.length >= 0.6;
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><div class="lg-spec"></div><p class="lg-big">${score} of ${qs.length}</p><p>${r?.ok ? "Sent to your teacher." : "Couldn't send that. Try again later."}</p><p>${btn("Back to my tasks", "data-back", true)}</p></div></section>`;
    if (good) { cue("correct"); haptic("win"); confetti({ count: 100, y: 0.4 }); }
  };
  view.onclick = async (e) => {
    const o = e.target.closest("[data-o]");
    if (o && picked == null) { picked = Number(o.dataset.o); const q = qs[i], ok2 = picked === q.answer; if (ok2) score++; else missed.push(q.cardId); haptic(ok2 ? "good" : "tap"); draw(); }
    else if (e.target.closest("[data-next]")) { i++; picked = null; draw(); }
    else if (e.target.closest("[data-back]")) { const m2 = await api.mine(token); drawTasks(view, api, token, m2?.ok ? m2 : m); }
  };
  draw();
}

// a self-paced game: the live quiz's question types (choice, true or false, type-in, put in order), points and streaks,
// on the student's own time. What goes to the teacher is how many were right, like a quiz.
function runGame(view, api, token, m, task, retry = null) {
  const cards = task.cards.map((c, n) => ({ ...c, id: n })), built = retry ? { questions: retry } : buildQuestions(cards, { count: 10, style: "variety" });
  if (!built.questions.length) return runQuiz(view, api, token, m, { ...task, mode: "quiz" });
  const qs = built.questions, wrongQs = [], LIMIT = 20000; let i = 0, score = 0, pts = 0, streak = 0, shown = null, ord = []; const missed = [], t0 = Date.now(); let qStart = Date.now();
  const answerText = (q) => (q.kind === "type" ? q.right : q.kind === "order" ? q.right : q.options[q.answer]);
  const draw = () => {
    if (i >= qs.length) return finish();
    const q = qs[i], done = shown != null;
    const body = done ? `<p class="lg-answer" role="status">${shown.right ? `Correct! +${shown.gain}` : `Not quite. ${esc(answerText(q))}`}</p>${streak > 1 && shown.right ? `<p class="sub">${streak} in a row</p>` : ""}<p>${btn(i + 1 === qs.length ? "Finish" : "Next", "data-next", true)}</p>`
      : q.kind === "type" ? `<form data-type><label class="field"><span>Type your answer</span><input name="a" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" required></label><p>${btn("Check", 'type="submit"', true)}</p></form>`
      : q.kind === "order" ? `<p class="sub">Tap them in the right order, first to last.</p><ol class="lg-board">${ord.map((k) => `<li><span>${esc(q.options[k])}</span></li>`).join("")}</ol><div class="cl-opts">${q.options.map((o, k) => ord.includes(k) ? "" : `<button type="button" class="btn btn-ghost pp-btn cl-opt" data-ord="${k}">${esc(o)}</button>`).join("")}</div>${ord.length ? `<p>${btn("Start again", "data-ordclear")}</p>` : ""}`
      : `<div class="cl-opts">${q.options.map((o, k) => `<button type="button" class="btn btn-ghost pp-btn cl-opt" data-o="${k}">${esc(o)}</button>`).join("")}</div>`;
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><p class="sub">Question ${i + 1} of ${qs.length} · ${pts} points</p><p class="lg-big">${esc(q.prompt)}</p>${body}</div></section>`;
  };
  const judge = (choice) => {
    if (shown != null) return; const q = qs[i], right = isRight(q, choice), gain = right ? points(Date.now() - qStart, LIMIT, streak) : 0;
    streak = right ? streak + 1 : 0; pts += gain; if (right) score++; else { missed.push(q.cardId); wrongQs.push(q); } shown = { right, gain }; haptic(right ? "good" : "tap"); draw();
  };
  const finish = async () => {
    const r = retry ? null : await api.submit(token, task.id, score, qs.length, missed, Math.round((Date.now() - t0) / 1000)), good = score / qs.length >= 0.6;
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><div class="lg-spec"></div><p class="lg-big">${pts} points</p><p>${score} of ${qs.length} right. ${retry ? "This practice round isn't sent to your teacher." : r?.ok ? "Sent to your teacher." : "Couldn't send that. Try again later."}</p>${wrongQs.length ? `<p>${btn(retry ? "Try the missed ones again" : "Try the ones you missed", "data-retry")}</p>` : ""}<p>${btn("Back to my tasks", "data-back", !wrongQs.length)}</p></div></section>`;
    if (good) { cue("correct"); haptic("win"); confetti({ count: 100, y: 0.4 }); }
  };
  view.onsubmit = (e) => { const f = e.target.closest("[data-type]"); if (!f) return; e.preventDefault(); if (f.a.value.trim()) judge(f.a.value); };
  view.onclick = async (e) => {
    const o = e.target.closest("[data-o]"), od = e.target.closest("[data-ord]");
    if (o) judge(Number(o.dataset.o));
    else if (od) { ord = [...ord, Number(od.dataset.ord)]; if (ord.length === qs[i].options.length) { const picked = ord; ord = []; judge(picked); } else draw(); }
    else if (e.target.closest("[data-ordclear]")) { ord = []; draw(); }
    else if (e.target.closest("[data-retry]")) { view.onsubmit = null; runGame(view, api, token, m, task, wrongQs); }
    else if (e.target.closest("[data-next]")) { i++; shown = null; ord = []; qStart = Date.now(); draw(); }
    else if (e.target.closest("[data-back]")) { view.onsubmit = null; const m2 = await api.mine(token); drawTasks(view, api, token, m2?.ok ? m2 : m); }
  };
  draw();
}

export function runTask(view, api, token, m, task) {
  if (task.mode === "quiz") return runQuiz(view, api, token, m, task);
  if (task.mode === "game") return runGame(view, api, token, m, task);
  if (task.mode === "exam") return runExam(view, api, token, m, task);
  const t0 = Date.now();
  const deck = shuffle(task.cards.map((c, n) => ({ ...c, n }))); let i = 0, knew = 0, shown = false; const missed = [];
  const draw = () => {
    if (i >= deck.length) return finish();
    const card = deck[i];
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><p class="sub">Card ${i + 1} of ${deck.length}</p><p class="lg-big">${esc(card.front)}</p>${shown ? `<p class="lg-answer">${esc(card.back)}</p><p>${btn("I knew it", 'data-r="1"', true)} ${btn("Not yet", 'data-r="0"')}</p>` : `<p>${btn("Show the answer", "data-show", true)}</p>`}</div></section>`;
  };
  const finish = async () => {
    const r = await api.submit(token, task.id, knew, deck.length, missed, Math.round((Date.now() - t0) / 1000)), good = knew / deck.length >= 0.6;
    view.innerHTML = `${CSS}<section class="sup classes">${head(task.title)}<div class="panel glass" style="text-align:center"><div class="lg-spec"></div><p class="lg-big">${knew} of ${deck.length}</p><p>${r?.ok ? "Sent to your teacher." : "Couldn't send that. Check your connection and try again."}</p><p>${btn("Back to my tasks", "data-back", true)}</p></div></section>`;
    if (good) { cue("correct"); haptic("win"); confetti({ count: 100, y: 0.4 }); }
  };
  view.onclick = async (e) => {
    if (e.target.closest("[data-show]")) { shown = true; draw(); }
    else if (e.target.closest("[data-r]")) { haptic(e.target.closest("[data-r]").dataset.r === "1" ? "good" : "tap"); const got = Number(e.target.closest("[data-r]").dataset.r); knew += got; if (!got) missed.push(deck[i].n); i++; shown = false; draw(); }
    else if (e.target.closest("[data-back]")) { const m2 = await api.mine(token); drawTasks(view, api, token, m2?.ok ? m2 : m); }
  };
  draw();
}


// marking a written task: every answer with criterion-by-criterion AI suggestions, a mark box and feedback; the teacher approves each mark (or all the suggestions at once)
export async function renderMarking(view, c, api, classId, taskId, note = "") {
  const w = await api.writtenList(taskId);
  if (!w?.ok) { view.innerHTML = `${CSS}<section class="sup classes">${head("Mark answers", `#/classes/${classId}`)}<p>${esc(say(w, "Couldn't open that task."))}</p></section>`; return; }
  const open = w.answers.filter((a) => a.mark == null), sum = markingSummary(w), sugg = open.filter((a) => a.ai_mark != null), fresh = open.filter((a) => a.ai_mark == null);
  const roster = (await api.dashboard(classId))?.students || [];
  view.innerHTML = `${CSS}<section class="sup classes">${head("Mark answers", `#/classes/${classId}`)}
    <div class="panel glass"><p><b>${esc(w.question)}</b></p><details><summary>Mark scheme (${w.marks} marks)</summary><p style="white-space:pre-wrap">${esc(w.scheme)}</p></details>
      ${w.model_answer ? `<details><summary>Model answer (made by Gradify AI, check it)</summary><p style="white-space:pre-wrap">${esc(w.model_answer)}</p></details>` : ""}
      <p class="sub">${w.answers.length} answer${w.answers.length === 1 ? "" : "s"} in${w.waiting ? `, ${w.waiting} still to come` : ""}. ${open.length} to mark.</p>
      <p>${btn(`Suggest marks for ${fresh.length} unmarked answer${fresh.length === 1 ? "" : "s"}`, `data-suggest${fresh.length ? "" : " disabled"}`, true)} ${btn(`Approve ${sugg.length} suggested mark${sugg.length === 1 ? "" : "s"}`, `data-approve${sugg.length ? "" : " disabled"}`)} ${btn("Download marks (CSV)", "data-csv")}</p>
      <p id="cl-mkmsg" class="sub" aria-live="polite">${esc(note) || "Gradify AI only suggests: nothing reaches a student until you approve a mark. It works through the whole class in batches of 15, and each batch uses one of your AI study-tool uses."}</p></div>
    ${sum.marked || sum.criteria.length ? `<div class="panel glass"><h3>Class summary</h3>${sum.marked ? `<p>${sum.marked} of ${sum.answered} marked · average <b>${sum.avg}%</b></p><div class="lg-count" aria-label="Marks in quarters">${sum.bands.map((n, i) => `<span><i style="height:${Math.round((n / Math.max(1, ...sum.bands)) * 60)}px;background:#4641ff"></i>${n}<br><small>${["0–25%", "26–50%", "51–75%", "76–100%"][i]}</small></span>`).join("")}</div>` : ""}
      ${sum.criteria.length ? `<h4>Criteria, weakest first <small class="sub">(from the AI's suggestions)</small></h4><ul class="cl-tags">${sum.criteria.map((x) => `<li><b>${esc(x.criterion)}</b> <span class="cl-meter" role="img" aria-label="${x.pct} percent"><i style="width:${x.pct ?? 0}%"></i></span> <span class="sub">${x.pct}% earned</span></li>`).join("")}</ul>` : ""}</div>` : ""}
    <details class="panel glass cl-set"><summary><b>Add answers from paper</b> <span class="sub">paste "Name: answer", a blank line between students</span></summary><form id="cl-paste"><label class="field"><span>Answers</span><textarea name="t" rows="6" placeholder="Ada: Water moves from high to low…&#10;&#10;Bo: It goes through the membrane…"></textarea></label><p>${btn("Add them", 'type="submit"')}</p></form></details>
    <ul class="cl-list">${w.answers.map((a) => `<li class="panel glass"><b>${esc(a.nick)}</b> ${a.mark != null ? `<span class="cl-chip ok">Marked ${a.mark}/${w.marks}</span>` : a.ai_mark != null ? `<span class="cl-chip">AI suggests ${a.ai_mark}/${w.marks}</span>` : ""}
      <p style="white-space:pre-wrap">${esc(a.text)}</p>
      ${(a.ai_criteria || []).length ? `<details${a.mark == null ? " open" : ""}><summary>Criterion by criterion (AI suggestion)</summary><table><thead><tr><th>Criterion</th><th>Marks</th><th>Why</th></tr></thead><tbody>${a.ai_criteria.map((x) => `<tr><td>${esc(x.criterion)}</td><td>${x.marks_earned}/${x.marks_available}</td><td>${esc(x.comment)}</td></tr>`).join("")}</tbody></table>${a.ai_improve ? `<p><b>To improve:</b> ${esc(a.ai_improve)}</p>` : ""}</details>` : ""}
      <form data-mk="${esc(a.student)}" class="cl-inline"><label class="field" style="flex:0 1 90px"><span>Mark /${w.marks}</span><input name="m" type="number" min="0" max="${w.marks}" value="${esc(a.mark ?? a.ai_mark ?? "")}" required></label><label class="field"><span>Feedback for ${esc(a.nick)}</span><input name="f" maxlength="500" value="${esc(a.feedback ?? a.ai_feedback ?? "")}"></label>${btn(a.mark != null ? "Update" : "Approve mark", 'type="submit"', a.mark == null)}</form>
      ${(a.history || []).length > 1 || (a.history || []).some((h) => h.by === "assistant") ? `<p class="sub">History: ${a.history.map((h) => `${h.mark}/${w.marks} by ${esc(h.by)} on ${esc(String(h.at).slice(0, 10))}`).join(" · ")}</p>` : ""}</li>`).join("") || `<li class="sub">No answers yet.</li>`}</ul></section>`;
  const msg = (t) => { const m = view.querySelector("#cl-mkmsg"); if (m) m.textContent = t; };
  view.onclick = async (e) => {
    if (e.target.closest("[data-csv]")) { const q = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
      import("../ui/quick-actions.js").then(({ download }) => download("gradify-marks.csv", `\ufeff${[["Student", "Mark", "Out of", "Feedback"], ...w.answers.map((a) => [a.nick, a.mark ?? "", w.marks, a.feedback ?? ""])].map((r) => r.map(q).join(",")).join("\r\n")}`, "text/csv")); return; }
    if (e.target.closest("[data-approve]")) { if (!(await ok(`Approve ${sugg.length} suggested marks?`, "Each student gets the suggested mark and feedback. You can still change any mark afterwards.", "Approve all"))) return;
      let done = 0; for (const a of sugg) { const r = await api.writtenMark(taskId, a.student, a.ai_mark, a.ai_feedback || ""); if (r?.ok) done++; msg(`Approved ${done} of ${sugg.length}…`); } return renderMarking(view, c, api, classId, taskId, `Approved ${done} mark${done === 1 ? "" : "s"}.`); }
    if (!e.target.closest("[data-suggest]")) return;
    const lines = w.scheme.split(/\n+/).map((x) => x.trim()).filter(Boolean).slice(0, 12); let done = 0, model = w.model_answer || "";
    try {
      for (let i = 0; i < fresh.length; i += 15) {
        msg(`Asking Gradify AI… ${done} of ${fresh.length} done`);
        const out = await markWork(c.store, { question: w.question, scheme: w.scheme, criteria: lines.length > 1 ? lines : undefined, maxMarks: w.marks, answers: fresh.slice(i, i + 15).map((a) => ({ id: a.student, text: a.text })) });
        const r = await api.writtenSuggest(taskId, (out.result?.marks || []).map((m) => ({ student: m.id, mark: m.mark, feedback: m.feedback, improve: m.improve, criteria: m.criteria })), i === 0 && !model ? out.result?.model_answer : null);
        if (!r?.ok) { msg(say(r)); return; } done += Math.min(15, fresh.length - i);
      }
      renderMarking(view, c, api, classId, taskId, `Suggestions ready for ${done} answer${done === 1 ? "" : "s"}. Read them, then approve.`);
    } catch (err) { msg(`${err.message || "Gradify AI isn't available right now."} ${done ? `${done} were done before that.` : "You can still mark by hand."}`); }
  };
  view.onsubmit = async (e) => {
    const p = e.target.closest("#cl-paste");
    if (p) { e.preventDefault(); const { matched, unmatched } = parseAnswers(p.t.value, roster); let n = 0; for (const x of matched) if ((await api.writtenAdd(taskId, x.student, x.text))?.ok) n++;
      return renderMarking(view, c, api, classId, taskId, `Added ${n} answer${n === 1 ? "" : "s"}.${unmatched.length ? ` No student called ${unmatched.slice(0, 4).join(", ")}.` : ""}`); }
    const f = e.target.closest("[data-mk]"); if (!f) return; e.preventDefault();
    const r = await api.writtenMark(taskId, f.dataset.mk, f.m.value, f.f.value.trim());
    if (r?.ok) renderMarking(view, c, api, classId, taskId); else msg(r?.reason === "mark" ? `Marks go from 0 to ${w.marks}.` : say(r));
  };
}
