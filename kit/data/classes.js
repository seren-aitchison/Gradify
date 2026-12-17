// Teacher classes' calls (supabase/migrations/20261231130000_classes.sql). Every call goes through a security-definer
// function; no table is read directly. Teachers use their account; students use no account at all, only a secret token
// kept on their device (localStorage "gradify.class") that reads that one student's own tasks and results.
import { rpc } from "./social.js";

const list = (r) => (Array.isArray(r) ? r : []);
export const teacher = (store) => ({
  mine: async () => list(await rpc(store, "my_classes")),
  create: (name) => rpc(store, "class_create", { p_name: name }),
  assign: (id, title, cards, due) => rpc(store, "class_assign", { p_class: id, p_title: title, p_cards: cards.map((c) => ({ front: c.front, back: c.back })), p_due: due || null }),
  dashboard: (id) => rpc(store, "class_dashboard", { p_class: id }),
  removeStudent: (id) => rpc(store, "class_remove_student", { p_student: id }),
  removeTask: (id) => rpc(store, "class_remove_task", { p_task: id }),
  archive: (id) => rpc(store, "class_archive", { p_class: id }),
  update: (id, name, announcement, locked) => rpc(store, "class_update", { p_class: id, p_name: name, p_announcement: announcement || "", p_locked: !!locked }),
  newCode: (id) => rpc(store, "class_new_code", { p_class: id }),
  editTask: (id, title, note, due) => rpc(store, "class_task_edit", { p_task: id, p_title: title, p_note: note || "", p_due: due || null }),
});
/** a student's calls; `client` is a Supabase client with no sign-in */
export const student = (client) => { const s = { mode: "cloud", db: client }; return {
  preview: (code) => rpc(s, "class_preview", { p_code: code }),
  join: (code, nick) => rpc(s, "class_join", { p_code: code, p_nick: nick }),
  mine: (token) => rpc(s, "class_mine", { p_token: token }),
  submit: (token, task, score, total, missed = []) => rpc(s, "class_submit_v2", { p_token: token, p_task: task, p_score: score, p_total: total, p_missed: missed }),
  leave: (token) => rpc(s, "class_leave", { p_token: token }),
}; };

export const TOKEN_KEY = "gradify.class";
export const savedToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; } };
export const saveToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* not kept */ } };

/** the class as a CSV for the teacher: a row per student, a column per task ("3/5"), blank when not done */
export function dashboardCsv(d) {
  const q = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const by = new Map((d.results || []).map((r) => [`${r.task}|${r.student}`, r]));
  const rows = (d.students || []).map((s) => [s.nick, ...(d.tasks || []).map((t) => { const r = by.get(`${t.id}|${s.id}`); return r ? `${r.score}/${r.total}` : ""; })]);
  return [["Student", ...(d.tasks || []).map((t) => t.title)], ...rows].map((r) => r.map(q).join(",")).join("\r\n");
}
/** how many of a class have done each task, and the average score of those who have */
export function taskStats(d) {
  return (d.tasks || []).map((t) => { const rs = (d.results || []).filter((r) => r.task === t.id); return { id: t.id, done: rs.length, of: (d.students || []).length, avg: rs.length ? Math.round((rs.reduce((a, r) => a + r.score / r.total, 0) / rs.length) * 100) : null }; });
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
  const by = new Map((d.results || []).map((r) => [`${r.task}|${r.student}`, r]));
  return (d.students || []).map((s) => {
    const mine = (d.tasks || []).map((t) => ({ t, r: by.get(`${t.id}|${s.id}`) })), done = mine.filter((x) => x.r), late = mine.filter((x) => !x.r && x.t.due && x.t.due < today);
    const avg = done.length ? done.reduce((a, x) => a + x.r.score / x.r.total, 0) / done.length : null;
    const why = late.length ? `${late.length} task${late.length === 1 ? "" : "s"} overdue` : avg != null && avg < 0.5 ? `averaging ${Math.round(avg * 100)}%` : "";
    return why ? { id: s.id, nick: s.nick, why } : null;
  }).filter(Boolean);
}
/** a student's cards in a fresh random order */
export function shuffle(cards, rand = Math.random) { const a = [...cards]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
