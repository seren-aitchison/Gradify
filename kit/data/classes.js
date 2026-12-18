// Teacher classes' calls (supabase/migrations/20261231130000_classes.sql). Every call goes through a security-definer
// function; no table is read directly. Teachers use their account; students use no account at all, only a secret token
// kept on their device (localStorage "gradify.class") that reads that one student's own tasks and results.
import { rpc } from "./social.js";
import { offlineStore } from "./classes-offline.js";
import { esc } from "../core/text.js";
import { boardName } from "./exam-boards.js";

const list = (r) => (Array.isArray(r) ? r : []);
export const teacher = (store, teacherOff = offlineStore()) => ({
  mine: async () => list(await rpc(store, "my_classes")),
  create: (name) => rpc(store, "class_create", { p_name: name }),
  assign: (id, title, cards, due) => rpc(store, "class_assign", { p_class: id, p_title: title, p_cards: cards.map((c) => ({ front: c.front, back: c.back })), p_due: due || null }),
  dashboard: async (id) => {
    const r = await rpc(store, "class_dashboard", { p_class: id });
    if (r?.ok) { teacherOff.save(`t:${id}`, r); return r; }
    if (netFail(r)) { const c = teacherOff.load(`t:${id}`); if (c) return c; }
    return r;
  },
  removeStudent: (id) => rpc(store, "class_remove_student", { p_student: id }),
  removeTask: (id) => rpc(store, "class_remove_task", { p_task: id }),
  archive: (id) => rpc(store, "class_archive", { p_class: id }),
  update: (id, name, announcement, locked) => rpc(store, "class_update", { p_class: id, p_name: name, p_announcement: announcement || "", p_locked: !!locked }),
  setGroup: (student, group) => rpc(store, "class_set_group", { p_student: student, p_group: group || "" }),
  taskOptions: (task, group, mode) => rpc(store, "class_task_options", { p_task: task, p_group: group || "", p_mode: mode === "quiz" || mode === "game" ? mode : "cards" }),
  feedback: (task, student, text, mark) => rpc(store, "class_feedback_v2", { p_task: task, p_student: student, p_comment: text || "", p_mark: mark || "" }),
  assignLink: (id, title, url, due, note) => rpc(store, "class_assign_link", { p_class: id, p_title: title, p_url: url, p_due: due || null, p_note: note || "" }),
  assignExam: (id, title, exam, due) => rpc(store, "class_assign_exam", { p_class: id, p_title: title, p_exam: exam, p_due: due || null }),
  tags: (task, tags) => rpc(store, "class_task_tags", { p_task: task, p_tags: tags }),
  excuse: (task, student, on) => rpc(store, "class_excuse", { p_task: task, p_student: student, p_on: !!on }),
  only: (task, student) => rpc(store, "class_task_only", { p_task: task, p_student: student || null }),
  extend: (task, student, due) => rpc(store, "class_extend", { p_task: task, p_student: student, p_due: due || null }),
  report: (student) => rpc(store, "class_student_report", { p_student: student }),
  rosterAdd: (id, names, group) => rpc(store, "class_roster_add", { p_class: id, p_names: names, p_group: group || "" }),
  slips: (id) => rpc(store, "class_roster_slips", { p_class: id }),
  newCode: (id) => rpc(store, "class_new_code", { p_class: id }),
  duplicate: (id, name) => rpc(store, "class_duplicate", { p_class: id, p_name: name || "" }),
  opens: (task, date) => rpc(store, "class_task_opens", { p_task: task, p_opens: date || null }),
  questions: async (id) => list(await rpc(store, "class_questions_list", { p_class: id })),
  reply: (q, text) => rpc(store, "class_reply", { p_question: q, p_reply: text }),
  posts: async (id) => list(await rpc(store, "class_posts_list", { p_class: id })),
  invite: (id, role) => rpc(store, "class_invite_staff", { p_class: id, p_role: role === "co-teacher" ? "co-teacher" : "assistant" }),
  staffRole: (id, user, role) => rpc(store, "class_staff_role", { p_class: id, p_user: user, p_role: role }),
  transfer: (id, user) => rpc(store, "class_transfer", { p_class: id, p_user: user }),
  joinStaff: (code) => rpc(store, "class_join_staff", { p_code: code }),
  staff: async (id) => list(await rpc(store, "class_staff_list", { p_class: id })),
  removeStaff: (id, user) => rpc(store, "class_staff_remove", { p_class: id, p_user: user }),
  seats: (id, seats) => rpc(store, "class_set_seats", { p_class: id, p_seats: seats }),
  audit: async (id) => list(await rpc(store, "class_audit_list", { p_class: id })),
  exportAll: () => rpc(store, "class_export"),
  assignWritten: (id, title, question, scheme, marks, due) => rpc(store, "class_assign_written", { p_class: id, p_title: title, p_question: question, p_scheme: scheme, p_marks: Number(marks), p_due: due || null }),
  writtenList: (task) => rpc(store, "class_written_list", { p_task: task }),
  writtenSuggest: (task, suggestions, model) => rpc(store, "class_written_suggest", { p_task: task, p_suggestions: suggestions, p_model: model || null }),
  writtenAdd: (task, student, text) => rpc(store, "class_written_add", { p_task: task, p_student: student, p_text: text }),
  writtenMark: (task, student, mark, feedback) => rpc(store, "class_written_mark", { p_task: task, p_student: student, p_mark: Number(mark), p_feedback: feedback || "" }),
  saveTemplate: (task) => rpc(store, "class_template_save", { p_task: task }),
  templates: async () => list(await rpc(store, "class_templates_list")),
  useTemplate: (tpl, id, due) => rpc(store, "class_template_use", { p_template: tpl, p_class: id, p_due: due || null }),
  removeTemplate: (tpl) => rpc(store, "class_template_remove", { p_template: tpl }),
  revision: (id, title, mode, due) => rpc(store, "class_revision", { p_class: id, p_title: title || "", p_mode: mode, p_due: due || null }),
  templateMeta: (tpl, m) => rpc(store, "class_template_meta", { p_template: tpl, p_subject: m.subject || "", p_year: m.year || "", p_topic: m.topic || "", p_board: boardName(m.board), p_description: m.description || "", p_author: m.author || "" }),
  templateShare: (tpl, on) => rpc(store, "class_template_share", { p_template: tpl, p_share: !!on }),
  libSearch: async (f, offset) => list(await rpc(store, "library_teacher_search", { p_q: f.q || "", p_subject: f.subject || "", p_year: f.year || "", p_board: boardName(f.board), p_mode: f.mode || "", p_offset: offset || 0 })),
  libUse: (tpl, id, due) => rpc(store, "library_teacher_use", { p_template: tpl, p_class: id, p_due: due || null }),
  libSave: (tpl) => rpc(store, "library_teacher_save", { p_template: tpl }),
  libReport: (tpl, reason) => rpc(store, "library_teacher_report", { p_template: tpl, p_reason: reason }),
  libQueue: () => rpc(store, "library_teacher_queue"),
  libVerify: (tpl, on) => rpc(store, "library_verify", { p_template: tpl, p_on: !!on }),
  libSeed: (items) => rpc(store, "library_seed", { p_items: items }),
  libReview: (tpl, approve, note) => rpc(store, "library_teacher_review", { p_template: tpl, p_approve: !!approve, p_note: note || "" }),
  // a school sign-in adds the teacher to their school the first time they open Classes (nothing happens for any other sign-in)
  schools: async () => { await rpc(store, "school_sso_join").catch(() => null); return list(await rpc(store, "my_schools")); },
  ssoStatus: (sid) => rpc(store, "school_sso_status", { p_school: sid }),
  billingSchools: () => rpc(store, "billing_schools"),
  setSso: (sid, domain) => rpc(store, "school_set_sso", { p_school: sid, p_domain: domain || "" }),
  schoolCreate: (name) => rpc(store, "school_create", { p_name: name }),
  schoolInvite: (sid, role) => rpc(store, "school_invite", { p_school: sid, p_role: role }),
  schoolJoin: (code) => rpc(store, "school_join", { p_code: code }),
  schoolDash: (sid) => rpc(store, "school_dashboard", { p_school: sid }),
  schoolSetClass: (cls, sid) => rpc(store, "school_set_class", { p_class: cls, p_school: sid || null }),
  schoolRole: (sid, user, role) => rpc(store, "school_set_role", { p_school: sid, p_user: user, p_role: role }),
  schoolLeave: (sid, user) => rpc(store, "school_leave", { p_school: sid, p_user: user }),
  schoolReassign: (cls, user) => rpc(store, "school_reassign", { p_class: cls, p_user: user }),
  templateSchool: (tpl, sid) => rpc(store, "class_template_school", { p_template: tpl, p_school: sid || null }),
  schoolTemplates: async (sid) => list(await rpc(store, "school_templates", { p_school: sid })),
  schoolUse: (tpl, cls, due) => rpc(store, "school_template_use", { p_template: tpl, p_class: cls, p_due: due || null }),
  classMeta: (id, m) => rpc(store, "class_set_meta", { p_class: id, p_subject: m.subject || "", p_year: m.year || "", p_dept: m.dept || "", p_names: !!m.names }),
  schoolAnalytics: (sid) => rpc(store, "school_analytics", { p_school: sid }),
  schoolAttention: (sid) => rpc(store, "school_my_attention", { p_school: sid }),
  loginRecord: (device) => rpc(store, "staff_login_record", { p_device: device }),
  myLogins: async () => list(await rpc(store, "my_login_activity")),
  auditSearch: (id, f, offset, limit) => rpc(store, "class_audit_search", { p_class: id, p_q: f.q || "", p_from: f.from || null, p_to: f.to || null, p_who: f.who || "", p_offset: offset || 0, p_limit: limit || 50 }),
  schoolLogins: (sid) => rpc(store, "school_login_activity", { p_school: sid }),
  schoolRetention: (sid, days) => rpc(store, "school_set_retention", { p_school: sid, p_days: days }),
  schoolAudit: (sid, f, offset) => rpc(store, "school_audit", { p_school: sid, p_q: f.q || "", p_from: f.from || null, p_to: f.to || null, p_offset: offset || 0 }),
  licence: (sid) => rpc(store, "school_licence", { p_school: sid }),
  orderRequest: (sid, o) => rpc(store, "school_order_request", { p_school: sid, p_seats: o.seats, p_months: o.months, p_po: o.po || "", p_name: o.name, p_address: o.address, p_email: o.email }),
  orders: (sid) => rpc(store, "school_orders_list", { p_school: sid }),
  orderCancel: (id) => rpc(store, "school_order_cancel", { p_order: id }),
  billingIs: async () => (await rpc(store, "billing_is_admin")) === true,
  billingOrders: (status) => rpc(store, "billing_orders", { p_status: status || "" }),
  billingIssue: (id, pence, pay, days) => rpc(store, "billing_issue", { p_order: id, p_amount_pence: pence, p_pay_text: pay, p_due_days: days }),
  billingPaid: (id, date) => rpc(store, "billing_mark_paid", { p_order: id, p_paid: date || null }),
  billingCancel: (id) => rpc(store, "billing_cancel", { p_order: id }),
  helpOpen: (category, subject, body, school) => rpc(store, "support_open", { p_category: category, p_subject: subject, p_body: body, p_school: school || null }),
  helpMine: async () => list(await rpc(store, "support_mine")),
  helpThread: (id) => rpc(store, "support_thread", { p_ticket: id }),
  helpReply: (id, body) => rpc(store, "support_reply", { p_ticket: id, p_body: body }),
  helpSolve: (id) => rpc(store, "support_solve", { p_ticket: id }),
  helpTargets: async () => (await rpc(store, "support_targets")) || {},
  helpIsAgent: async () => (await rpc(store, "support_is_agent")) === true,
  deskQueue: (status) => rpc(store, "support_queue", { p_status: status || "" }),
  deskSet: (id, status, priority) => rpc(store, "support_set", { p_ticket: id, p_status: status, p_priority: priority }),
  deskSla: (priority, hours) => rpc(store, "support_sla_set", { p_priority: priority, p_hours: hours }),
  status: () => rpc(store, "status_public"),
  statusPost: (title, severity, body) => rpc(store, "status_post", { p_title: title, p_severity: severity, p_body: body }),
  statusUpdate: (id, state, body) => rpc(store, "status_update", { p_incident: id, p_state: state, p_body: body }),
  reminders: async () => list(await rpc(store, "class_reminders")),
  schedule: (id) => rpc(store, "class_schedule_get", { p_class: id }),
  scheduleSet: (id, on, every, size, mode, dueDays) => rpc(store, "class_schedule_set", { p_class: id, p_enabled: !!on, p_every: every, p_size: size, p_mode: mode, p_due_days: dueDays }),
  scheduleNow: (id) => rpc(store, "class_schedule_now", { p_class: id }),
  seatingList: (id) => rpc(store, "class_seating_list", { p_class: id }),
  seatingSave: (id, plan, name, cols, rows, layout, tableSize, blocked, seats) => rpc(store, "class_seating_save", { p_class: id, p_plan: plan, p_name: name, p_cols: cols, p_rows: rows, p_layout: layout, p_table_size: tableSize, p_blocked: blocked, p_seats: seats }),
  seatingDelete: (plan) => rpc(store, "class_seating_delete", { p_plan: plan }),
  seatNote: (student, note) => rpc(store, "class_seat_note", { p_student: student, p_note: note || "" }),
  editTask: (id, title, note, due) => rpc(store, "class_task_edit", { p_task: id, p_title: title, p_note: note || "", p_due: due || null }),
});
/** Did this call fail because there is no connection (as opposed to the server saying no)? */
export const netFail = (r) => r?.reason === "error" && (globalThis.navigator?.onLine === false || /fetch|network|load failed|timed out|offline|aborted/i.test(String(r.error || "")));
/** a student's calls; `client` is a Supabase client with no sign-in. Offline, tasks come from this device and finished work is queued. */
export const student = (client, off = offlineStore()) => { const s = { mode: "cloud", db: client };
  const send = (it) => (it.kind === "written" ? rpc(s, "class_submit_written", { p_token: it.token, p_task: it.task, p_text: it.text }) : rpc(s, "class_submit_v3", { p_token: it.token, p_task: it.task, p_score: it.score, p_total: it.total, p_missed: it.missed, p_seconds: it.seconds }));
  return {
  preview: (code) => rpc(s, "class_preview", { p_code: code }),
  join: (code, nick) => rpc(s, "class_join", { p_code: code, p_nick: nick }),
  tick: (token) => rpc(s, "class_tick", { p_token: token }),
  mine: async (token) => {
    await off.flush(token, send);
    const r = await rpc(s, "class_mine", { p_token: token });
    if (r?.ok) { off.save(token, r); return r; }
    if (netFail(r)) { const c = off.load(token); if (c) return { ...c, pending: off.pending(token) }; }
    if (r?.reason === "missing") off.forget(token);
    return r;
  },
  flush: (token) => off.flush(token, send),
  submit: async (token, task, score, total, missed = [], seconds = null) => {
    const r = await send({ kind: "submit", token, task, score, total, missed, seconds });
    return netFail(r) && off.queue({ kind: "submit", token, task, score, total, missed, seconds }) ? { ok: true, queued: true } : r;
  },
  submitWritten: async (token, task, text) => {
    const r = await send({ kind: "written", token, task, text });
    return netFail(r) && off.queue({ kind: "written", token, task, text }) ? { ok: true, queued: true } : r;
  },
  ask: (token, task, body) => rpc(s, "class_ask", { p_token: token, p_task: task, p_body: body }),
  leave: (token) => rpc(s, "class_leave", { p_token: token }),
}; };

export const TOKEN_KEY = "gradify.class";
export const savedToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; } };
export const saveToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* not kept */ } };

/** the class as a CSV for the teacher: a row per student, a column per task ("3/5"), blank when not done */
export function dashboardCsv(d) {
  const q = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const by = new Map((d.results || []).map((r) => [`${r.task}|${r.student}`, r]));
  const rows = (d.students || []).map((s) => [s.nick, s.group || "", ...(d.tasks || []).map((t) => { const r = by.get(`${t.id}|${s.id}`); return !sees(s, t) ? "n/a" : r ? `${r.score}/${r.total}` : ""; })]);
  return [["Student", "Group", ...(d.tasks || []).map((t) => t.title)], ...rows].map((r) => r.map(q).join(",")).join("\r\n");
}
/** has the teacher excused this student from this task? */
export const isExcused = (d, t, s) => (d.excused || []).some((x) => x.task === t.id && x.student === s.id);
/** does this student get this task? (a task for one group is only for that group) */
export const sees = (s, t) => (t.only ? t.only === s.id : !t.group || t.group === s.group);
/** how many of a class have done each task, and the average score of those who have */
export function taskStats(d) {
  return (d.tasks || []).map((t) => { const rs = (d.results || []).filter((r) => r.task === t.id); return { id: t.id, done: rs.length, of: (d.students || []).filter((s) => sees(s, t) && !isExcused(d, t, s)).length, avg: rs.length ? Math.round((rs.reduce((a, r) => a + r.score / r.total, 0) / rs.length) * 100) : null }; });
}
/** where a task stands today: "done" (a result), "overdue" (past its date, not done), "soon" (due in 3 days or fewer), "open" */
export function taskState(t, today = new Date().toISOString().slice(0, 10)) {
  if (t.result) return "done";
  if (!t.due) return "open";
  if (t.due < today) return "overdue";
  return (Date.parse(t.due) - Date.parse(today)) / 864e5 <= 3 ? "soon" : "open";
}
/** students to look at first: nobody has done anything yet, or they've not done a task past its date, or averaged under half */
export function needsAttention(d, today = new Date().toISOString().slice(0, 10)) {
  const by = new Map((d.results || []).map((r) => [`${r.task}|${r.student}`, r])), ext = new Map((d.extensions || []).map((e) => [`${e.task}|${e.student}`, e.due]));
  return (d.students || []).map((s) => {
    const mine = (d.tasks || []).filter((t) => sees(s, t) && !isExcused(d, t, s)).map((t) => ({ t, r: by.get(`${t.id}|${s.id}`) })), done = mine.filter((x) => x.r), late = mine.filter((x) => { const due = ext.get(`${x.t.id}|${s.id}`) || x.t.due; return !x.r && due && due < today; });
    const avg = done.length ? done.reduce((a, x) => a + x.r.score / x.r.total, 0) / done.length : null;
    const why = late.length ? `${late.length} task${late.length === 1 ? "" : "s"} overdue` : avg != null && avg < 0.5 ? `averaging ${Math.round(avg * 100)}%` : "";
    return why ? { id: s.id, nick: s.nick, why } : null;
  }).filter(Boolean);
}
/** a student's cards in a fresh random order */
export function shuffle(cards, rand = Math.random) { const a = [...cards]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/** average score by tag across the tasks that carry it: [{ tag, tasks, done, avg }], weakest first (tags are topics or exam-board spec points) */
export function tagStats(d) {
  const by = new Map();
  for (const t of d.tasks || []) for (const tag of t.tags || []) {
    const rs = (d.results || []).filter((r) => r.task === t.id), e = by.get(tag) || { tag, tasks: 0, done: 0, sum: 0 };
    e.tasks++; e.done += rs.length; e.sum += rs.reduce((a, r) => a + r.score / r.total, 0); by.set(tag, e);
  }
  return [...by.values()].map((e) => ({ tag: e.tag, tasks: e.tasks, done: e.done, avg: e.done ? Math.round((e.sum / e.done) * 100) : null })).sort((a, b) => (a.avg ?? 101) - (b.avg ?? 101) || a.tag.localeCompare(b.tag));
}
/** a student's attempts over time as percentages (oldest first), with how things are going: "up", "down" or "steady", and total minutes taken */
export function trend(tasks = []) {
  const all = tasks.flatMap((t) => (t.attempts || []).map((a) => ({ ...a, pct: Math.round((a.score / a.total) * 100) }))).sort((a, b) => String(a.at).localeCompare(String(b.at)));
  const pcts = all.map((a) => a.pct), half = Math.floor(pcts.length / 2), avg = (xs) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
  const dir = pcts.length < 4 ? "steady" : avg(pcts.slice(half)) - avg(pcts.slice(0, half)) >= 5 ? "up" : avg(pcts.slice(0, half)) - avg(pcts.slice(half)) >= 5 ? "down" : "steady";
  const secs = all.reduce((a, x) => a + (x.seconds || 0), 0), timed = all.filter((x) => x.seconds != null).length;
  return { pcts, dir, minutes: Math.round(secs / 60), timed, attempts: all.length };
}

/** A register pasted or typed: one student per line, or a spreadsheet column. Takes the first column of CSV/TSV, drops a header row
 *  ("Name", "Student", "Forename"...), quotes, blanks and repeats (ignoring case); at most 80. */
export function parseRoster(text) {
  const seen = new Set(), out = [];
  const lines = String(text ?? "").split(/\r?\n/);
  lines.forEach((line, i) => {
    let first = line.includes("\t") ? line.split("\t")[0] : /^\s*"/.test(line) ? (line.match(/^\s*"((?:[^"]|"")*)"/)?.[1] ?? line).replace(/""/g, '"') : line.split(",")[0];
    first = first.replace(/^["'\s]+|["'\s]+$/g, "").replace(/\s+/g, " ");
    if (!first || (i === 0 && /^(names?|students?|pupils?|forenames?|first ?names?|full ?names?)$/i.test(first))) return;
    const k = first.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push(first);
  });
  return out.slice(0, 80);
}

/** The page a teacher can print for a student's parent or carer: nickname, how each task went, comments, the trend. Everything is escaped. */
export function summaryHtml(r, { today = new Date().toISOString().slice(0, 10) } = {}) {
  const e = (v) => esc(String(v ?? ""));
  const done = (r.tasks || []).filter((t) => t.result && !t.excused), tr = trend(r.tasks || []);
  const avg = done.length ? Math.round((done.reduce((a, t) => a + t.result.score / t.result.total, 0) / done.length) * 100) : null;
  const rows = (r.tasks || []).map((t) => `<tr><td>${e(t.title)}${t.tags?.length ? `<br><small>${t.tags.map(e).join(" · ")}</small>` : ""}</td><td>${t.excused ? "Excused" : t.due ? e(t.due) : ""}</td><td>${t.excused ? "" : t.result ? `${t.result.score}/${t.result.total}${t.mark ? ` (${e(t.mark)})` : ""}` : t.due && t.due < today ? "Not done (late)" : "Not done yet"}</td><td>${e(t.comment || "")}</td></tr>`).join("");
  const missed = (r.tasks || []).flatMap((t) => (t.missed || []).map((m) => m.front)).slice(0, 8);
  return `<h1>${e(r.nick)}: progress summary</h1><p>${e(r.class)} · ${e(today)}</p>
<p><b>${done.length}</b> of ${(r.tasks || []).filter((t) => !t.excused).length} tasks done${avg != null ? `, average <b>${avg}%</b>` : ""}.${tr.attempts >= 4 ? ` Recent trend: <b>${tr.dir === "up" ? "improving" : tr.dir === "down" ? "slipping" : "steady"}</b>.` : ""}${tr.timed ? ` About ${tr.minutes} minutes of practice.` : ""}</p>
<table><thead><tr><th>Task</th><th>Due</th><th>Result</th><th>Teacher comment</th></tr></thead><tbody>${rows || `<tr><td colspan="4">No tasks set yet.</td></tr>`}</tbody></table>
${missed.length ? `<h2>Worth revising</h2><ul>${missed.map((m) => `<li>${e(m)}</li>`).join("")}</ul>` : ""}
<p><small>Made by Gradify. Only a nickname and scores are held; no email or account.</small></p>`;
}

/** a finish too quick to have read the questions (under 2 seconds a card, or 15 seconds an exam question); a prompt to look, never proof */
export function fastFinish(task, attempt) {
  const n = task.mode === "exam" ? task.questions || task.cards : task.cards;
  if (!attempt || attempt.seconds == null || !n || task.mode === "link") return false;
  return attempt.seconds < n * (task.mode === "exam" ? 15 : 2);
}

/** How many of the last `span` days (counting today) had set work done. `days` are "YYYY-MM-DD" (UTC). A plain count: no chain to break. */
export function activeDays(days = [], today = new Date().toISOString().slice(0, 10), span = 7) {
  const have = new Set(days); let n = 0;
  for (let k = 0; k < span; k++) if (have.has(new Date(Date.parse(today) - k * 86400000).toISOString().slice(0, 10))) n++;
  return n;
}

/** Pasted answers ("Name: their answer", blocks separated by a blank line) matched to the class's nicknames: { matched: [{ student, text }], unmatched: [name] } */
export function parseAnswers(text, students = []) {
  const byNick = new Map(students.map((s) => [String(s.nick).trim().toLowerCase(), s.id])), matched = [], unmatched = [];
  for (const block of String(text || "").split(/\n\s*\n/)) {
    const m = block.trim().match(/^([^:\n]{1,40}):\s*([\s\S]+)$/); if (!m) continue;
    const id = byNick.get(m[1].trim().toLowerCase()); if (id) matched.push({ student: id, text: m[2].trim() }); else unmatched.push(m[1].trim());
  }
  return { matched, unmatched };
}
/** The class's results on a written task: how many are marked, the average, the spread, and how often each criterion was earned (from the AI's criterion-by-criterion suggestions, so it says "suggested"). */
export function markingSummary(w) {
  const marked = w.answers.filter((a) => a.mark != null), n = marked.length, max = w.marks;
  const avg = n ? Math.round((marked.reduce((t, a) => t + a.mark, 0) / n / max) * 100) : null;
  const bands = [0, 0, 0, 0]; for (const a of marked) bands[Math.max(0, Math.min(3, Math.ceil((a.mark / max) * 4) - 1))]++;
  const crit = new Map(); for (const a of w.answers) for (const c of a.ai_criteria || []) { const k = c.criterion; const r = crit.get(k) || { criterion: k, earned: 0, available: 0 }; r.earned += c.marks_earned; r.available += c.marks_available; crit.set(k, r); }
  return { answered: w.answers.length, marked: n, avg, bands, criteria: [...crit.values()].map((c) => ({ ...c, pct: c.available ? Math.round((c.earned / c.available) * 100) : null })).sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101)) };
}

// ---------- Reminders ----------
/** Plain sentences for the reminders the database found. Pure. */
export function reminderLines(items) {
  const n = (c, one, many) => `${c} ${c === 1 ? one : many}`;
  return (items || []).map((r) => {
    if (r.kind === "marking") return { href: `#/classes/${r.classId}`, text: `${n(r.count, "written answer", "written answers")} to mark in ${r.class}: ${r.task}` };
    if (r.kind === "questions") return { href: `#/classes/${r.classId}`, text: `${n(r.count, "question", "questions")} from students in ${r.class}` };
    return { href: `#/classes/${r.classId}`, text: `${r.task} (${r.class}) is due ${dueWord(r.due)}: ${r.done} of ${r.of} have done it` };
  });
}
const dueWord = (d, today = new Date()) => { const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()), x = Date.parse(`${String(d).slice(0, 10)}T00:00:00Z`), days = Math.round((x - t) / 86400000); return days <= 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`; };
/** Whether a reminder may pop up on this device now: weekdays, 7am to 7pm, local time. Pure. */
export const reminderHour = (now = new Date()) => { const day = now.getDay(), h = now.getHours(); return day !== 0 && day !== 6 && h >= 7 && h < 19; };

/** A calendar file (.ics) with one all-day event per task that has a due date, and a reminder at 9am the day before. Pure. */
export function tasksIcs(tasks, { name = "Class work", now = new Date() } = {}) {
  const esc2 = (t) => String(t ?? "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const fold = (l) => (l.length <= 74 ? l : l.match(/.{1,74}/g).join("\r\n "));
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = (tasks || []).filter((t) => /^\d{4}-\d{2}-\d{2}/.test(String(t.due || "")) && !t.result).map((t) => {
    const d = String(t.due).slice(0, 10).replace(/-/g, ""), next = new Date(Date.parse(`${String(t.due).slice(0, 10)}T00:00:00Z`) + 86400000).toISOString().slice(0, 10).replace(/-/g, "");
    return ["BEGIN:VEVENT", `UID:task-${String(t.id).replace(/\W/g, "")}@getgradify.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`, `SUMMARY:${esc2(`Due: ${t.title}`)}`, `DESCRIPTION:${esc2(`Set by your teacher in ${name}.`)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc2(`${t.title} is due tomorrow`)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT"].map(fold).join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Class work//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${esc2(name)}`, ...ev, "END:VCALENDAR"].join("\r\n");
}
