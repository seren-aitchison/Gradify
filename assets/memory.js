// What a visitor's own browser remembers about their study on Gradify's free pages, with no account: the pages they
// used recently, tools they pinned, their study streak, and their confidence in each topic with the next review date.
// Nothing here leaves the browser. Every read and write survives blocked storage (private windows, previews).
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
const DAY = 864e5;
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// ---------- recently used pages ----------
// The free pages keep their own list ("gradify.pages"). They once shared "gradify.recent" with the courses' "Continue
// learning" cards (kit/course/course.js), and cutting that list to 8 entries deleted the course cards: any free-page entry
// still there ({ path }) is moved across, and the course entries are left as they were.
const PAGES = "gradify.pages";
function migrate() {
  const old = get("gradify.recent", []);
  if (!Array.isArray(old) || !old.some((x) => x && x.path && !x.href)) return;
  const moved = old.filter((x) => x && x.path && !x.href), mine = get(PAGES, []);
  set(PAGES, [...mine, ...moved.filter((x) => !mine.some((m) => m.path === x.path))].sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 12));
  set("gradify.recent", old.filter((x) => !(x && x.path && !x.href)));
}
export function remember(path, title, max = 12) {
  migrate();
  const list = get(PAGES, []).filter((x) => x.path !== path);
  list.unshift({ path, title: String(title).replace(/ · Gradify$/, "").slice(0, 90), at: Date.now() });
  set(PAGES, list.slice(0, max));
}
export const recent = () => get(PAGES, []);

/** pure: one "pick up where you left off" list from the free pages read, the places opened in the app ("gradify.visited",
 *  kit/ui/places.js) and the courses in progress ("gradify.recent"), newest first, without the page open now */
export function mergeRecent({ pages = [], visited = [], courses = [] } = {}, here = "", limit = 4) {
  const local = (h) => typeof h === "string" && h.startsWith("/") && !h.startsWith("//");
  const course = courses.filter((c) => c && local(c.href) && c.title).map((c) => ({ path: c.next?.href && local(c.next.href) ? c.next.href : c.href, title: c.course ? `${c.course}: ${c.title}` : c.title, at: c.t || 0, course: true }));
  const all = [...course, ...visited.filter((v) => v && local(v.href) && v.title).map((v) => ({ path: v.href, title: v.title, at: v.t || 0 })), ...pages.filter((p) => p && local(p.path)).map((p) => ({ path: p.path, title: p.title, at: p.at || 0 }))];
  const seen = new Set([here]), out = [];
  for (const x of all.sort((a, b) => b.at - a.at)) { const k = x.path.split("#")[0]; if (seen.has(k) || seen.has(x.path)) continue; seen.add(k); out.push(x); if (out.length >= limit) break; }
  return out;
}
const everywhere = (here) => mergeRecent({ pages: recent(), visited: get("gradify.visited", []), courses: get("gradify.recent", []) }, here);

// ---------- pinned tools ----------
export const pins = () => get("gradify.pins", []);
export function togglePin(path, title) {
  const list = pins(), has = list.some((x) => x.path === path);
  set("gradify.pins", has ? list.filter((x) => x.path !== path) : [{ path, title }, ...list].slice(0, 12));
  return !has;
}

// ---------- study days: days on which the visitor did something (a quiz, a tool, a review) ----------
// Shown as Momentum ("5 of the last 14 days"), never as a streak to keep (strategy minutes §17, §19).
/** pure: the current streak from a list of day keys, counting today or, if today is empty, up to yesterday */
export function streakOf(days, today = new Date()) {
  const s = new Set(days); let n = 0, d = new Date(today);
  if (!s.has(dayKey(d))) d = new Date(d.getTime() - DAY);
  while (s.has(dayKey(d))) { n++; d = new Date(d.getTime() - DAY); }
  return n;
}
export function studied() { const days = get("gradify.days", []); const k = dayKey(); if (!days.includes(k)) set("gradify.days", [...days, k].slice(-400)); }
export const streak = () => streakOf(get("gradify.days", []));
export const recentDays = (days = get("gradify.days", []), today = new Date()) => { const s = new Set(days); let n = 0; for (let i = 0; i < 14; i++) if (s.has(dayKey(new Date(today.getTime() - i * DAY)))) n++; return n; };

// ---------- topic confidence and reviews ----------
// low → review tomorrow, medium → in 3 days, strong → in 7 days (a simple spaced schedule; the app itself uses FSRS)
export const GAP = { low: 1, medium: 3, strong: 7 };
export function rate(path, title, level, now = new Date()) {
  const all = get("gradify.topics", {});
  all[path] = { title, level, at: dayKey(now), due: dayKey(new Date(now.getTime() + GAP[level] * DAY)), reviewed: all[path]?.reviewed || false };
  set("gradify.topics", all);
}
export function markReviewed(path, title, on = true) {
  const all = get("gradify.topics", {});
  all[path] = { ...(all[path] || { title, level: null, at: dayKey(), due: null }), reviewed: on };
  set("gradify.topics", all); return on;
}
export const topics = () => get("gradify.topics", {});
/** pure: topics whose review is due on or before today, lowest confidence first */
export function dueList(all, today = dayKey()) {
  const rank = { low: 0, medium: 1, strong: 2 };
  return Object.entries(all).filter(([, t]) => t.due && t.due <= today).map(([path, t]) => ({ path, ...t })).sort((a, b) => (rank[a.level] ?? 3) - (rank[b.level] ?? 3));
}
export const due = () => dueList(topics());

/** "(2 due) Title" in the browser tab when reviews are due, so an open tab pulls the visitor back */
export function badgeTitle(doc = document) {
  const n = due().length, base = doc.title.replace(/^\(\d+ due\) /, "");
  doc.title = n ? `(${n} due) ${base}` : base;
}

/** the "pick up where you left off" strip: reviews due, the course in progress, recent pages and pinned tools */
export function resumeHtml(esc, here = "") {
  const d = due().slice(0, 3), r = everywhere(here), p = pins().slice(0, 4), s = recentDays();
  if (!d.length && !r.length && !p.length) return "";
  const a = (x) => `<a href="${esc(x.path)}" data-resume-link>${esc(x.title)}</a>`;
  return `<div class="resume">
    ${s > 1 ? `<p class="resume-streak">You've studied on ${s} of the last 14 days. Welcome back.</p>` : ""}
    ${d.length ? `<p><b>Due for review:</b> ${d.map((x) => `${a(x)}${x.level === "low" ? " (you marked it low confidence: try the 3-question quiz first)" : ""}`).join(" · ")}</p>` : ""}
    ${p.length ? `<p><b>Pinned:</b> ${p.map(a).join(" · ")}</p>` : ""}
    ${r.length ? `<p><b>Pick up where you left off:</b> ${r.map(a).join(" · ")}</p>` : ""}
  </div>`;
}

/** the same, small, for any free page: only for someone coming back (something due, or a different page they used
 *  earlier), so a first visit looks exactly as before */
export function backHtml(esc, here = "") {
  const d = due().filter((x) => x.path !== here).slice(0, 2), r = everywhere(here).slice(0, 3);
  if (!d.length && !r.length) return "";
  const a = (x) => `<a href="${esc(x.path)}" data-resume-link>${esc(x.title)}</a>`;
  return `<aside class="resume resume-back" aria-label="Pick up where you left off">
    ${d.length ? `<p><b>Due for review:</b> ${d.map(a).join(" · ")}</p>` : ""}
    ${r.length ? `<p><b>Pick up where you left off:</b> ${r.map(a).join(" · ")}</p>` : ""}
  </aside>`;
}
