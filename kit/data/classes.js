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
});
/** a student's calls; `client` is a Supabase client with no sign-in */
export const student = (client) => { const s = { mode: "cloud", db: client }; return {
  preview: (code) => rpc(s, "class_preview", { p_code: code }),
  join: (code, nick) => rpc(s, "class_join", { p_code: code, p_nick: nick }),
  mine: (token) => rpc(s, "class_mine", { p_token: token }),
  submit: (token, task, score, total) => rpc(s, "class_submit", { p_token: token, p_task: task, p_score: score, p_total: total }),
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
/** a student's cards in a fresh random order */
export function shuffle(cards, rand = Math.random) { const a = [...cards]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
