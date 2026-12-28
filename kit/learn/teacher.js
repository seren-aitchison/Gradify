// Gradify Learn, teacher and institution view: the class (points and avatars), toolkit, attendance, reports and
// rewards, portfolios, messages, story, school and class settings.
import * as U from "./common.js";
import { DEFAULT_SKILLS, ICONS, ATTENDANCE, summarize, trend, donutSvg, reportRows, csv, total, isQuiet, upcoming } from "./rules.js";
import { avatarSvg, THEMES } from "./avatar.js";
import { TOOLS, mountTool } from "./tools.js";
import { askText, confirmDestructive } from "../ui/overlay.js";
import { qrSvg } from "../wallet/qr.js";

const { esc, btn, ok, empty, wire } = U;
const TABS = [["class", "Class"], ["toolkit", "Toolkit"], ["attendance", "Attendance"], ["reports", "Reports"], ["work", "Portfolios"], ["messages", "Messages"], ["story", "Story and events"], ["school", "School"], ["manage", "Families and settings"]];
const state = { cls: "", selected: new Set(), range: { from: "", to: "" }, day: "", thread: "", school: "", tool: "timer", stop: null, batch: "" };

export async function teacher(root, [tab = "class"], alive) {
  state.stop?.(); state.stop = null;
  const me = await U.account();
  if (!alive()) return;
  if (!me) {
    if (tab !== "toolkit") {
      root.innerHTML = `<section class="ln-card"><h1>Teacher and school</h1><p>Sign in with your Gradify account to run a class. The classroom toolkit works without one.</p>
        <p class="ln-row"><a class="btn btn-primary" href="/app.html#/account">Sign in</a><a class="btn btn-ghost" href="#/teacher/toolkit">Open the toolkit</a></p></section>`;
      return;
    }
    return toolkit(root, null, null);
  }
  const T = (action, p = {}) => me.rpc("learn_teacher", { p_action: action, p: { class: state.cls, ...p } });
  const S = (action, p = {}) => me.rpc("learn_school", { p_action: action, p: { school: state.school, ...p } });
  const list = await T("classes", { class: "" });
  if (!alive()) return;
  if (!list?.ok) { root.innerHTML = `<section class="ln-card"><h1>Teacher and school</h1><p>${esc(U.why(list))}</p><p><a class="btn btn-ghost" href="#/teacher/toolkit">Open the toolkit</a></p></section>`; if (tab === "toolkit") toolkit(root, null, null); return; }
  const reload = () => teacher(root, [tab], alive);
  if (!list.classes.some((c) => c.id === state.cls)) state.cls = U.stored("gradify.learn.class", "") || "";
  if (!list.classes.some((c) => c.id === state.cls)) state.cls = list.classes[0]?.id || "";

  const newClass = `<form data-form="new" class="ln-row"><input name="name" maxlength="60" required placeholder="New class name" aria-label="New class name"><button class="btn btn-primary btn-sm">Create class</button></form>
    <form data-form="staffjoin" class="ln-row"><input name="code" maxlength="8" required placeholder="Colleague code" aria-label="Colleague code"><input name="name" maxlength="60" placeholder="Your name" aria-label="Your name"><button class="btn btn-ghost btn-sm">Join a colleague's class</button></form>`;
  const common = {
    new: async (f) => { const r = await me.rpc("class_create", { p_name: f.name }); if (ok(r)) { state.cls = r.id; await T("skills_add", { skills: DEFAULT_SKILLS }); reload(); } },
    staffjoin: async (f) => { const r = await T("staff_join", { code: f.code, name: f.name }); if (ok(r, "You're in.")) { state.cls = r.class; reload(); } },
  };
  if (!state.cls && tab !== "school") {
    root.innerHTML = `<section class="ln-card"><h1>Your first class</h1><p>Make a class, add your students, then share their codes.</p>${newClass}<p><a href="#/teacher/toolkit">Classroom toolkit</a> · <a href="#/teacher/school">School</a></p></section>`;
    wire(root, { forms: common });
    if (tab !== "toolkit") return;
  }
  const c = state.cls ? await T("class") : null;
  if (!alive()) return;
  if (c && !c.ok) return void ok(c);
  U.store_("gradify.learn.class", state.cls);
  const settings = c?.settings || {}, theme = settings.theme || "monsters";
  const sel = [...state.selected].filter((id) => c?.students.some((s) => s.id === id));
  state.selected = new Set(sel);
  const quiet = isQuiet(settings.quiet_from, settings.quiet_to);
  const unread = Object.values(c?.unread || {}).reduce((a, n) => a + n, 0);
  const head = `<div class="ln-row ln-spread"><label class="ln-row">Class <select data-change="class">${list.classes.map((k) => `<option value="${k.id}" ${k.id === state.cls ? "selected" : ""}>${esc(k.name)}</option>`).join("")}</select></label>
    <span class="ln-meta">${c ? `Join code <b class="ln-code">${esc(c.code)}</b>` : ""}</span></div>${U.tabs(TABS.map(([id, l]) => [id, id === "messages" && unread && !quiet ? `${l} (${unread})` : l]), tab, "teacher")}`;
  const show = (html) => { root.innerHTML = head + html; };
  const changes = { class: (v) => { state.cls = v; state.selected.clear(); state.thread = ""; reload(); } };
  const acts = {};
  const forms = { ...common };
  const byId = (id) => c.students.find((s) => s.id === id);
  const stu = (s) => `${avatarSvg(s.avatar, s.id, theme, 36)} ${esc(s.nick)}`;
  const run = async (action, p, done) => { if (ok(await T(action, p), done)) reload(); };

  if (tab === "toolkit") { show('<div data-kit></div>'); toolkit(root.querySelector("[data-kit]"), c, T); }
  else if (tab === "class") {
    const points = new Map(); for (const p of c.points) points.set(p.student, (points.get(p.student) || 0) + p.value);
    const groups = [...new Set(c.students.map((s) => s.group).filter(Boolean))].sort();
    show(`<div class="ln-row">${btn("Whole class", "all")}${groups.map((g) => btn(esc(g), "group", `data-g="${esc(g)}"`)).join("")}${btn("Clear", "none")}<span class="ln-meta">${sel.length ? `${sel.length} selected` : "Tap students, then a skill"}</span></div>
      ${c.students.length ? `<div class="ln-students">${c.students.map((s) => `<button type="button" class="ln-student" data-act="pick" data-id="${s.id}" aria-pressed="${state.selected.has(s.id)}">${avatarSvg(s.avatar, s.id, theme, 64)}<b>${esc(s.nick)}</b><span class="ln-score" title="Points">${points.get(s.id) || 0}</span></button>`).join("")}</div>` : empty("Add your students below.")}
      <section class="ln-card"><h2>Give points</h2><div class="ln-row">${c.skills.map((k) => btn(`${esc(k.icon)} ${esc(k.label)} ${k.value > 0 ? "+" : ""}${k.value}`, "award", `data-id="${k.id}"`)).join("") || btn("Add the starter skills", "starter")}</div>
        ${state.batch ? btn("Undo last points", "undo") : ""}</section>
      <form data-form="add" class="ln-row"><input name="nick" maxlength="20" required placeholder="Student's first name or nickname" aria-label="Student's name"><button class="btn btn-primary btn-sm">Add student</button></form>`);
    const toggle = (ids) => { state.selected = new Set(ids); reload(); };
    Object.assign(acts, {
      pick: (d, b) => { state.selected.has(d.id) ? state.selected.delete(d.id) : state.selected.add(d.id); b.setAttribute("aria-pressed", String(state.selected.has(d.id))); },
      all: () => toggle(c.students.map((s) => s.id)), none: () => toggle([]), group: (d) => toggle(c.students.filter((s) => s.group === d.g).map((s) => s.id)),
      starter: () => run("skills_add", { skills: DEFAULT_SKILLS }),
      award: async (d) => { if (!state.selected.size) return U.toast("Choose who first."); const r = await T("award", { id: d.id, students: [...state.selected] }); if (ok(r, `Points given to ${r.count}.`)) { state.batch = r.batch; state.selected.clear(); reload(); } },
      undo: async () => { if (ok(await T("undo", { batch: state.batch }), "Undone.")) { state.batch = ""; reload(); } },
    });
    forms.add = (f) => run("student_add", { nick: f.nick });
  } else if (tab === "attendance") {
    state.day ||= U.today();
    const marks = new Map(c.attendance.filter((a) => a.day === state.day).map((a) => [a.student, a.status]));
    show(`<div class="ln-row"><label>Day <input type="date" data-change="day" value="${state.day}"></label>${btn("Mark everyone else present", "allpresent")}</div>
      <ul class="ln-list">${c.students.map((s) => `<li><span>${stu(s)}</span><span class="ln-row">${Object.entries(ATTENDANCE).map(([k, l]) => btn(l, "mark", `data-id="${s.id}" data-s="${k}" aria-pressed="${marks.get(s.id) === k}"`, marks.get(s.id) === k)).join("")}</span></li>`).join("")}</ul>`);
    changes.day = (v) => { state.day = v || U.today(); reload(); };
    acts.mark = (d) => run("attendance", { day: state.day, marks: { [d.id]: d.s } });
    acts.allpresent = () => run("attendance", { day: state.day, marks: Object.fromEntries(c.students.filter((s) => !marks.has(s.id)).map((s) => [s.id, "present"])) });
  } else if (tab === "reports") {
    const sum = summarize(c.points, state.range), rows = reportRows(c, state.range), weeks = trend(c.points, U.today());
    const max = Math.max(1, ...weeks.map((w) => w.positive + w.needs));
    const balance = (id) => total(c.points.filter((p) => p.student === id)) - c.redemptions.filter((r) => r.student === id).reduce((a, r) => a + r.cost, 0);
    show(`<div class="ln-row"><label>From <input type="date" data-change="from" value="${state.range.from}"></label><label>To <input type="date" data-change="to" value="${state.range.to}"></label>${btn("Download CSV", "csv")}${btn("Print", "print")}</div>
      <section class="ln-card ln-row">${donutSvg(sum.positive, sum.needs)}<div><h2>${sum.net} points</h2><p>${sum.positive} positive, ${sum.needs} needs work</p></div><ul class="ln-list ln-grow">${sum.bySkill.map((k) => `<li><span>${esc(k.icon)} ${esc(k.label)}</span><b>${k.value > 0 ? "+" : ""}${k.value}</b></li>`).join("")}</ul></section>
      <section class="ln-card"><h2>Last 8 weeks</h2><div class="ln-bars">${weeks.map((w) => `<div title="Week from ${w.from}: ${w.positive} positive, ${w.needs} needs work"><i style="height:${(w.needs / max) * 100}px;background:#f97316"></i><i style="height:${(w.positive / max) * 100}px;background:#16a34a"></i><span>${w.from.slice(5)}</span></div>`).join("")}</div></section>
      <div class="ln-scroll"><table class="ln-table"><tr>${rows[0].map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr>${rows.slice(1).map((r) => `<tr>${r.map((v, i) => (i ? `<td>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`)).join("")}</tr>`).join("")}</table></div>
      <section class="ln-card"><h2>Rewards</h2><ul class="ln-list">${c.rewards.map((r) => `<li><span>${esc(r.label)} · ${r.cost} points</span>${btn("Remove", "unreward", `data-id="${r.id}"`)}</li>`).join("")}</ul>
        <form data-form="reward" class="ln-row"><input name="label" maxlength="60" required placeholder="Reward, e.g. Choose the music" aria-label="Reward"><input name="cost" type="number" min="1" max="1000" required placeholder="Points" aria-label="Points needed"><button class="btn btn-primary btn-sm">Add reward</button></form>
        ${c.rewards.length && c.students.length ? `<form data-form="redeem" class="ln-row"><select name="student" aria-label="Student">${c.students.map((s) => `<option value="${s.id}">${esc(s.nick)} (${balance(s.id)} to spend)</option>`).join("")}</select><select name="id" aria-label="Reward">${c.rewards.map((r) => `<option value="${r.id}">${esc(r.label)} (${r.cost})</option>`).join("")}</select><button class="btn btn-ghost btn-sm">Redeem</button></form>` : ""}
        <ul class="ln-list">${c.redemptions.slice(0, 10).map((r) => `<li><span>${esc(byId(r.student)?.nick || "")}: ${esc(r.label)}</span><span class="ln-meta">${esc(U.when(r.at))}</span></li>`).join("")}</ul></section>`);
    changes.from = (v) => { state.range.from = v; reload(); }; changes.to = (v) => { state.range.to = v; reload(); };
    Object.assign(acts, { csv: () => U.saveFile("class-report.csv", csv(rows), "text/csv"), print: () => print(), unreward: (d) => run("reward_remove", { id: d.id }) });
    forms.reward = (f) => run("reward_add", { label: f.label, cost: Number(f.cost) });
    forms.redeem = (f) => run("redeem", f, "Redeemed.");
  } else if (tab === "work") {
    const wait = c.work.filter((w) => w.status === "pending");
    show(`<form data-form="activity" class="ln-card"><h2>Set an activity</h2><label class="ln-field">Title<input name="title" maxlength="80" required></label><label class="ln-field">Instructions or worksheet questions<textarea name="prompt" rows="3" maxlength="1000"></textarea></label><label>Due <input type="date" name="due"></label><button class="btn btn-primary btn-sm">Set activity</button></form>
      <ul class="ln-list">${c.activities.map((a) => `<li><span>${esc(a.title)}${a.due ? ` <span class="ln-meta">due ${esc(a.due)}</span>` : ""}</span>${btn("Remove", "unactivity", `data-id="${a.id}"`)}</li>`).join("")}</ul>
      <p class="ln-meta">Flashcard and quiz tasks are in <a href="/app.html#/classes">Classes</a>.</p>
      <h2>To check (${wait.length})</h2>${wait.length ? "" : empty("Nothing waiting.")}
      <div class="ln-grid">${c.work.map((w) => U.workCard(w, `<p><b>${esc(byId(w.student)?.nick || "")}</b> · ${w.status === "approved" ? "Approved, family can see it" : w.status === "returned" ? "Returned" : "Waiting"}</p>
        <div class="ln-row">${w.status === "approved" ? "" : btn("Approve", "approve", `data-id="${w.id}"`, true)}${btn("Comment or return", "return", `data-id="${w.id}"`)}${btn("Delete", "unwork", `data-id="${w.id}"`)}</div>`)).join("")}</div>`);
    forms.activity = (f) => run("activity_add", f, "Activity set.");
    Object.assign(acts, {
      unactivity: (d) => run("activity_remove", { id: d.id }),
      approve: async (d) => { const comment = await askText({ title: "Approve: add a comment?", confirm: "Approve", allowEmpty: true }); if (comment !== null && comment !== undefined && comment !== false) run("review", { id: d.id, status: "approved", comment }); },
      return: async (d) => { const comment = await askText({ title: "Return with a comment", confirm: "Return", multiline: true }); if (comment) run("review", { id: d.id, status: "returned", comment }); },
      unwork: async (d) => { if (await confirmDestructive({ title: "Delete this piece of work?", body: "It is removed from the portfolio and can't be brought back." })) run("work_remove", { id: d.id }); },
    });
  } else if (tab === "messages") {
    if (!c.students.some((s) => s.id === state.thread) && state.thread !== "staff") state.thread = c.students[0]?.id || "staff";
    const sid = state.thread === "staff" ? "" : state.thread;
    const r = await T("thread", { student: sid });
    if (!alive() || !ok(r)) return;
    const family = c.parents.filter((p) => p.student === sid).map((p) => p.name);
    show(`${quiet ? `<p class="ln-note">Quiet hours (${esc(settings.quiet_from)} to ${esc(settings.quiet_to)}): new message counts are hidden.</p>` : ""}
      <div class="ln-row"><label>Conversation <select data-change="thread">${c.students.map((s) => `<option value="${s.id}" ${s.id === sid ? "selected" : ""}>${esc(s.nick)}'s family${c.unread?.[s.id] && !quiet ? ` (${c.unread[s.id]} new)` : ""}</option>`).join("")}<option value="staff" ${sid ? "" : "selected"}>Staff room (co-teachers)</option></select></label>${U.langPicker(U.stored("gradify.learn.lang", "en"))}</div>
      <p class="ln-meta">${sid ? (family.length ? `${esc(family.join(", "))} and your class staff can read this.` : "No family has joined yet. Make a code under Families and settings.") : "Only you and your co-teachers can read this."}</p>
      ${U.threadHtml(r, true)}
      <form data-form="send" class="ln-card"><label class="ln-field">Message<textarea name="body" rows="2" maxlength="1500" required></textarea></label>
        <div class="ln-row"><label>Send later <input type="datetime-local" name="send_at"></label>${sid ? '<label><input type="checkbox" name="all"> Send to every family</label>' : ""}<button class="btn btn-primary btn-sm">Send</button></div></form>`);
    changes.thread = (v) => { state.thread = v; reload(); };
    changes.lang = (v) => { U.store_("gradify.learn.lang", v); U.translate(root, v); };
    forms.send = (f) => run("send", { student: sid, body: f.body, all: f.all === "on", send_at: f.send_at ? new Date(f.send_at).toISOString() : "" }, f.send_at ? "Scheduled." : "Sent.");
    acts.cancel = (d) => run("cancel", { id: d.id });
  } else if (tab === "story") {
    const r = await T("feed");
    if (!alive() || !ok(r)) return;
    const no = c.students.filter((s) => !s.media_ok).map((s) => s.nick), next = upcoming(r.posts, U.today());
    show(`${no.length ? `<p class="ln-note">No photo permission recorded for: ${esc(no.join(", "))}. Check before posting pictures or video of them.</p>` : ""}${U.composer()}
      ${next.length ? `<section class="ln-card"><h2>Calendar</h2><ul class="ln-list">${next.map((p) => `<li><span>${esc(p.data.date)} ${esc(p.data.time || "")} · ${esc(p.body.slice(0, 80))}</span><span class="ln-row">${p.counts?.rsvp || 0} replies ${btn("Add to calendar", "ics", `data-id="${p.id}"`)}</span></li>`).join("")}</ul></section>` : ""}
      ${U.feedHtml(r.posts, { staff: true, canComment: true })}`);
    forms.post = async (f, form) => { try { await run("post", await U.postFrom(f, form), "Posted."); } catch (e) { U.toast(e.message, { tone: "error" }); } };
    Object.assign(acts, {
      media: (d, b) => U.showMedia(b, (id) => T("media", { id })), ics: (d) => U.downloadEvent(r.posts, d.id),
      respond: (d) => run("respond", { id: d.id, kind: d.kind, value: d.value }),
      comment: async (d) => { const value = await askText({ title: "Comment", multiline: true, confirm: "Post" }); if (value) run("respond", { id: d.id, kind: "comment", value }); },
      uncomment: (d) => run("comment_remove", { id: d.id, who: d.who }),
      unpost: async (d) => { if (await confirmDestructive({ title: "Delete this post?", body: "Replies go with it." })) run("post_remove", { id: d.id }); },
    });
  } else if (tab === "school") {
    await schoolTab({ S, T, show, acts, forms, changes, reload, c, alive, newClass });
  } else if (tab === "manage") {
    const code = (s, kind) => btn(kind === "login" ? "Student login" : "Family code", kind, `data-id="${s.id}"`);
    show(`<section class="ln-card"><h2>Students and families</h2><p class="ln-meta">A family code works once, for one adult, within 14 days. A student login puts their class on a new device for 30 days.</p><div data-code></div>
      <ul class="ln-list">${c.students.map((s) => `<li><span>${stu(s)} <span class="ln-meta">${esc(c.parents.filter((p) => p.student === s.id).map((p) => p.name).join(", "))}</span></span>
        <span class="ln-row">${code(s, "login")}${code(s, "parent")}${btn(esc(s.group || "Set group"), "setgroup", `data-id="${s.id}"`)}<label><input type="checkbox" data-change="mediaok" data-id="${s.id}" ${s.media_ok ? "checked" : ""}> Photos OK</label>${btn("Remove", "unstudent", `data-id="${s.id}"`)}</span></li>`).join("")}</ul>
      ${c.parents.length ? `<details><summary>Family members (${c.parents.length})</summary><ul class="ln-list">${c.parents.map((p) => `<li><span>${esc(p.name)} · ${esc(byId(p.student)?.nick || "")}</span>${btn("Remove", "unparent", `data-id="${p.id}"`)}</li>`).join("")}</ul></details>` : ""}</section>
      <section class="ln-card"><h2>Points and skills</h2><ul class="ln-list">${c.skills.map((k) => `<li><span>${esc(k.icon)} ${esc(k.label)} (${k.value > 0 ? "+" : ""}${k.value})</span>${btn("Remove", "unskill", `data-id="${k.id}"`)}</li>`).join("")}</ul>
        <form data-form="skill" class="ln-row"><select name="icon" aria-label="Icon">${ICONS.map((i) => `<option>${i}</option>`).join("")}</select><input name="label" maxlength="40" required placeholder="Skill" aria-label="Skill"><input name="value" type="number" min="-10" max="10" value="1" required aria-label="Points, negative for needs work"><button class="btn btn-primary btn-sm">Add skill</button></form></section>
      <form data-form="settings" class="ln-card"><h2>Class settings</h2>
        <label>Avatar theme <select name="theme">${Object.entries(THEMES).map(([k, v]) => `<option value="${k}" ${k === theme ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <label><input type="checkbox" name="neg_student" ${settings.neg_student ? "checked" : ""}> Students see needs-work points</label>
        <label><input type="checkbox" name="neg_parent" ${settings.neg_parent ? "checked" : ""}> Families see needs-work points</label>
        <label><input type="checkbox" name="comments" ${settings.comments === false ? "" : "checked"}> Families can comment on posts</label>
        <div class="ln-row"><label>Quiet from <input type="time" name="quiet_from" value="${esc(settings.quiet_from || "")}"></label><label>until <input type="time" name="quiet_to" value="${esc(settings.quiet_to || "")}"></label></div>
        <button class="btn btn-primary btn-sm">Save settings</button></form>
      <section class="ln-card"><h2>Co-teachers and assistants</h2><ul class="ln-list">${c.staff.map((s) => `<li><span>${esc(s.name)}</span>${btn("Remove", "unstaff", `data-id="${s.id}"`)}</li>`).join("")}</ul>${c.owner ? btn("Make a colleague code", "staffcode") : ""}</section>
      <section class="ln-card"><h2>New classes</h2>${newClass}</section>`);
    const showCode = (title, value, link) => { root.querySelector("[data-code]").innerHTML = `<div class="ln-note ln-row">${qrSvg(link, { label: title, size: 140 })}<div><b>${esc(title)}</b><p class="ln-code">${esc(value)}</p><p class="ln-meta">${esc(link)}</p>${btn("Print", "print")}</div></div>`; root.querySelector("[data-code]").scrollIntoView({ block: "nearest" }); };
    const link = (path) => new URL(`/learn.html#/${path}`, location.origin).href;
    Object.assign(acts, {
      print: () => print(),
      login: async (d) => { const r = await T("login_code", { student: d.id }); if (ok(r)) showCode(`${byId(d.id).nick}: student login`, r.code, link(`student/login/${r.code}`)); },
      parent: async (d) => { const r = await T("parent_invite", { student: d.id }); if (ok(r)) showCode(`${byId(d.id).nick}: family code`, r.code, link(`parent/join/${r.code}`)); },
      setgroup: async (d) => { const group = await askText({ title: "Group or table", value: byId(d.id).group || "", allowEmpty: true }); if (typeof group === "string") run("student_update", { student: d.id, group }); },
      unstudent: async (d) => { if (await confirmDestructive({ title: `Remove ${byId(d.id).nick}?`, body: "Their points, work, attendance and messages are deleted.", confirm: "Remove" })) run("student_remove", { student: d.id }); },
      unparent: (d) => run("parent_remove", { id: d.id }, "Removed."),
      unskill: (d) => run("skill_remove", { id: d.id }), unstaff: (d) => run("staff_remove", { id: d.id }),
      staffcode: async () => { const r = await T("staff_invite"); if (ok(r)) showCode("Colleague code", r.code, link("teacher/class")); },
    });
    changes.mediaok = async (v, d, el) => ok(await T("student_update", { student: d.id, media_ok: el.checked }));
    forms.skill = (f) => run("skills_add", { skills: [{ label: f.label, icon: f.icon, value: Number(f.value) }] });
    forms.settings = (f) => run("settings", { settings: { theme: f.theme, neg_student: f.neg_student === "on", neg_parent: f.neg_parent === "on", comments: f.comments === "on", quiet_from: f.quiet_from, quiet_to: f.quiet_to } }, "Saved.");
  }
  wire(root, { acts, forms, changes });
}

async function schoolTab({ S, T, show, acts, forms, changes, reload, c, alive }) {
  const mine = await S("mine", { school: "" });
  if (!alive() || !ok(mine)) return;
  const approved = mine.schools.filter((s) => s.status === "approved");
  if (!approved.some((s) => s.id === state.school)) state.school = approved[0]?.id || "";
  const setup = `<section class="ln-card"><h2>Join or set up a school</h2>
    <form data-form="joinschool" class="ln-row"><input name="code" maxlength="8" required placeholder="School code" aria-label="School code"><input name="my_name" maxlength="60" required placeholder="Your name" aria-label="Your name"><button class="btn btn-primary btn-sm">Ask to join</button></form>
    <form data-form="newschool" class="ln-row"><input name="name" maxlength="80" required placeholder="School name" aria-label="School name"><input name="my_name" maxlength="60" required placeholder="Your name" aria-label="Your name"><button class="btn btn-ghost btn-sm">Set up (you are its leader)</button></form>
    <p class="ln-meta">Staff training cards and compliance are in <a href="/institution.html">Gradify Admin</a>.</p></section>`;
  forms.joinschool = async (f) => { if (ok(await S("join", f), "Asked. A school leader needs to approve you.")) reload(); };
  forms.newschool = async (f) => { if (ok(await S("create", f), "School created.")) reload(); };
  const waiting = mine.schools.filter((s) => s.status !== "approved").map((s) => `<p class="ln-note">Waiting for ${esc(s.name)} to approve you.</p>`).join("");
  if (!state.school) return show(waiting + setup);
  const v = await S("view");
  if (!alive() || !ok(v)) return;
  const leader = v.role === "leader", pending = v.staff.filter((s) => s.status === "pending");
  show(`${waiting}<div class="ln-row"><label>School <select data-change="school">${approved.map((s) => `<option value="${s.id}" ${s.id === state.school ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></label>${v.code ? `<span>Staff code <b class="ln-code">${esc(v.code)}</b></span>` : ""}</div>
    ${pending.length ? `<section class="ln-card"><h2>Waiting to join</h2><ul class="ln-list">${pending.map((s) => `<li><span>${esc(s.name)}</span><span class="ln-row">${btn("Approve", "approve", `data-id="${s.id}"`, true)}${btn("Refuse", "unschool", `data-id="${s.id}"`)}</span></li>`).join("")}</ul></section>` : ""}
    <section class="ln-card"><h2>Directory</h2><ul class="ln-list">${v.staff.filter((s) => s.status === "approved").map((s) => `<li><span>${esc(s.name)} <span class="ln-meta">${s.role === "leader" ? "Leader" : "Teacher"}</span></span>${leader && s.role !== "leader" ? btn("Remove", "unschool", `data-id="${s.id}"`) : ""}</li>`).join("")}</ul>
      <div class="ln-scroll"><table class="ln-table"><tr><th>Class</th><th>Teacher</th><th>Students</th><th>Family members</th></tr>${v.classes.map((k) => `<tr><th scope="row">${esc(k.name)}</th><td>${esc(k.teacher || "")}</td><td>${k.students}</td><td>${k.families}</td></tr>`).join("")}</table></div></section>
    ${c?.owner ? `<section class="ln-card"><h2>This class</h2>${c.school === state.school ? "<p>It's part of this school.</p>" : btn(`Add ${esc(c.name)} to this school`, "attach", "", true)}
      <form data-form="rollover" class="ln-row"><label>Next year: <input name="name" maxlength="60" value="${esc(c.name)}" required></label><select name="to" aria-label="Next year's teacher"><option value="">I keep the class</option>${v.staff.filter((s) => s.status === "approved").map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select><button class="btn btn-ghost btn-sm">Move students to a new class</button></form>
      <p class="ln-meta">The old class is archived. Students and families move with their portfolio and attendance history. Points start again, and messages stay with the old class.</p></section>` : ""}
    <h2>School story</h2>${leader ? U.composer(["update", "announcement", "event", "signup", "poll"]) : ""}${U.feedHtml(v.posts, { staff: leader, school: true })}${setup}`);
  changes.school = (val) => { state.school = val; reload(); };
  const run = async (action, p, done) => { if (ok(await S(action, p), done)) reload(); };
  Object.assign(acts, {
    approve: (d) => run("approve", { id: d.id }), unschool: (d) => run("remove", { id: d.id }),
    attach: async () => { if (ok(await T("school", { school: state.school }), "Added.")) reload(); },
    media: (d, b) => U.showMedia(b, (id) => S("media", { id })), ics: (d) => U.downloadEvent(v.posts, d.id),
    respond: () => U.toast("Families reply to these from their own view."),
    unpost: async (d) => { if (await confirmDestructive({ title: "Delete this post?" })) run("post_remove", { id: d.id }); },
    uncomment: (d) => run("comment_remove", { id: d.id, who: d.who }),
  });
  forms.post = async (f, form) => { try { await run("post", await U.postFrom(f, form), "Posted."); } catch (e) { U.toast(e.message, { tone: "error" }); } };
  forms.rollover = async (f) => {
    if (!(await confirmDestructive({ title: "Move this class on?", body: "Points start again at zero, and this year's messages won't be shown again.", confirm: "Move students" }))) return;
    const r = await T("rollover", f); if (ok(r, "Done.")) { state.cls = f.to ? "" : r.class; reload(); }
  };
}

/** the toolkit, with the class's students when there is one, else names typed on this device */
function toolkit(el, c, T) {
  const names = c ? c.students.map((s) => s.nick) : U.stored("gradify.learn.names", []);
  el.innerHTML = `<h1>Classroom toolkit</h1><div class="ln-row">${TOOLS.map(([id, l, i]) => `<button type="button" class="btn ${id === state.tool ? "btn-primary" : "btn-ghost"} btn-sm" data-tool="${id}" aria-pressed="${id === state.tool}">${i} ${l}</button>`).join("")}<button type="button" class="btn btn-ghost btn-sm" data-full>Full screen</button></div>
    ${c ? "" : `<label class="ln-field">Names for Random and Group maker (stay on this device)<textarea data-names rows="2">${esc(names.join("\n"))}</textarea></label>`}<div class="ln-stage" data-stage></div>`;
  const stage = el.querySelector("[data-stage]");
  const settings = c?.settings || U.stored("gradify.learn.kit", {});
  const open = () => {
    state.stop?.();
    state.stop = mountTool(stage, state.tool, { names, students: c?.students, theme: settings.theme, settings,
      save: (patch) => { Object.assign(settings, patch); c ? T("settings", { settings: patch }) : U.store_("gradify.learn.kit", settings); } });
  };
  el.querySelectorAll("[data-tool]").forEach((b) => b.addEventListener("click", () => {
    state.tool = b.dataset.tool;
    el.querySelectorAll("[data-tool]").forEach((x) => { const on = x === b; x.setAttribute("aria-pressed", String(on)); x.classList.toggle("btn-primary", on); x.classList.toggle("btn-ghost", !on); });
    open();
  }));
  el.querySelector("[data-full]").addEventListener("click", () => stage.requestFullscreen?.());
  el.querySelector("[data-names]")?.addEventListener("input", (e) => { names.splice(0, names.length, ...e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)); U.store_("gradify.learn.names", names); });
  open();
}
export const stopTools = () => { state.stop?.(); state.stop = null; };
