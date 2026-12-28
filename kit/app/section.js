// A layer is a whole section of the app: its own top toolbar, a left toolbar of pages, and the pages themselves.
// Which section and page you're on comes from the address alone, so a screen that redraws itself stays put.
// Most pages are parts of the screen that was already there (marked data-pg in the view) or a screen of its own
// (#/tempo, #/food, #/bring, #/pass, #/chapter); the rest are drawn here from the learner's own record.
import { icon } from "../core/icons.js";
import { esc } from "../core/text.js";
import { board } from "../cards/habits/starter.js";

const page = (id, label, ic, href) => ({ id, label, icon: ic, href });
export const SECTIONS = {
  habits: { name: "Habits", icon: "check", pages: [page("main", "Today", "check", "#/habits"), page("week", "Week", "calendar", "#/habits/week"), page("progress", "Progress", "chart", "#/habits/progress"), page("list", "My list", "checklist", "#/habits/list")] },
  qualifications: { name: "Qualifications", icon: "badge", pages: [page("main", "Record", "badge", "#/qualifications"), page("add", "Add", "plus", "#/qualifications/add"), page("dates", "Dates", "calendar", "#/qualifications/dates"), page("bring", "Bring in", "upload", "#/bring")] },
  fitness: { name: "Fitness", icon: "dumbbell", pages: [page("main", "Today", "dumbbell", "#/fitness"), page("timer", "Timer", "clock", "#/tempo"), page("food", "Food", "heart", "#/food"), page("history", "History", "chart", "#/fitness/history")] },
  wellbeing: { name: "Wellbeing", icon: "sun", pages: [page("main", "Check in", "sun", "#/wellbeing"), page("sounds", "Sounds", "sound", "#/wellbeing/sounds"), page("alter", "Alter ego", "sparkles", "#/wellbeing/alter"), page("history", "History", "chart", "#/wellbeing/history")] },
  life_admin: { name: "Life Admin", icon: "checklist", pages: [page("main", "Tasks", "checklist", "#/admin"), page("calendar", "Calendar", "calendar", "#/admin/calendar"), page("events", "Big things", "home", "#/admin/events"), page("household", "Household", "share", "#/admin/household"), page("cleared", "Cleared", "check", "#/admin/cleared")] },
  wallet: { name: "Wallet", icon: "wallet", pages: [page("main", "Profile", "wallet", "#/wallet"), page("evidence", "Evidence", "award", "#/wallet/evidence"), page("seasons", "Seasons", "calendar", "#/wallet/seasons"), page("sharing", "Sharing", "share", "#/wallet/sharing"), page("pass", "Offline pass", "lock", "#/pass"), page("chapter", "Chapter", "book", "#/chapter")] },
};
const ROUTE = { habits: "habits", qualifications: "qualifications", bring: "qualifications", fitness: "fitness", tempo: "fitness", food: "fitness", wellbeing: "wellbeing", admin: "life_admin", wallet: "wallet", pass: "wallet", chapter: "wallet" };

/** { id, section, page } for an address, or null when it isn't a section's. An unknown page is the first one. */
export function sectionAt(hash) {
  const [, route = "", arg = ""] = String(hash).split("?")[0].split("/");
  const id = ROUTE[route]; if (!id) return null;
  const section = SECTIONS[id], at = `#/${route}${arg ? `/${arg}` : ""}`;
  return { id, section, page: section.pages.find((p) => p.href === at) || section.pages.find((p) => p.href === `#/${route}`) || section.pages[0] };
}

/** Put the toolbars up, move them on, or take them away. */
export function syncSection(doc = document) {
  const at = sectionAt(location.hash), body = doc.body;
  let shell = doc.getElementById("sec");
  body.classList.toggle("has-sec", Boolean(at));
  if (!at) return shell?.remove();
  if (!shell) {
    shell = doc.createElement("div");
    shell.id = "sec";
    // after the skip link, which stays the first thing a keyboard reaches
    const skips = body.querySelectorAll(":scope > .skip-link");
    if (skips.length) skips[skips.length - 1].after(shell); else body.prepend(shell);
    const style = doc.getElementById("sec-pages") || doc.head.appendChild(Object.assign(doc.createElement("style"), { id: "sec-pages" }));
    // a view's parts say which pages they belong to; on any other page they're put away
    style.textContent = [...new Set(Object.values(SECTIONS).flatMap((s) => s.pages.map((p) => p.id)))].map((p) => `[data-page="${p}"] [data-pg]:not([data-pg~="${p}"]){display:none!important}`).join("");
    shell.addEventListener("click", (e) => { if (e.target.closest("[data-sec-cards]")) doc.querySelector("body > .gl-btn")?.click(); });
  }
  const { section, page: on } = at;
  shell.dataset.tone = at.id;
  shell.innerHTML = `<header class="sec-bar"><a class="sec-btn" href="#/today" aria-label="Back to Today">${icon("left")}</a>
      <p class="sec-title"><span aria-hidden="true">${icon(section.icon)}</span><b>${esc(section.name)}</b><small>${esc(on.label)}</small></p>
      <button type="button" class="sec-btn" data-sec-cards aria-label="All your cards">${icon("grid")}</button></header>
    <nav class="sec-rail" aria-label="${esc(section.name)}">${section.pages.map((p) => `<a href="${p.href}"${p === on ? ' aria-current="page"' : ""}>${icon(p.icon)}<span>${esc(p.label)}</span></a>`).join("")}</nav>`;
  // on a narrow screen the rail can be longer than it is tall: keep the open page in sight
  shell.querySelector('[aria-current="page"]')?.scrollIntoView?.({ block: "nearest" });
}

const DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const fmt = (day, o = { weekday: "short", day: "numeric", month: "short" }) => new Date(`${day}T12:00`).toLocaleDateString("en-GB", o);
const lastDays = (n, now) => Array.from({ length: n }, (_, i) => key(now - (n - 1 - i) * DAY));
const card = (title, body) => `<div class="panel glass sup-card"><h2 class="sup-h">${title}</h2>${body}</div>`;
const none = (text) => `<p class="sup-sub">${text}</p>`;
const bars = (rows) => { const top = Math.max(1, ...rows.map((r) => r.value)); return `<ul class="sec-bars">${rows.map((r) => `<li><span>${esc(r.label)}</span><i style="--w:${Math.round((r.value / top) * 100)}%"></i><b>${esc(String(r.text ?? r.value))}</b></li>`).join("")}</ul>`; };

// the pages drawn from the record: (learner, { now, byDay }) → [heading, html]
export const DRAWN = {
  habits: {
    week(L, { now }) {
      const st = L.habits || {}, days = lastDays(7, now), on = board(st, {}).filter((h) => h.on);
      return ["Your week", on.length ? `<div class="sec-scroll" tabindex="0" role="region" aria-label="The last seven days"><table class="sec-week"><thead><tr><th scope="col"><span class="sr-only">Habit</span></th>${days.map((d) => `<th scope="col">${fmt(d, { weekday: "narrow" })}</th>`).join("")}</tr></thead>
        <tbody>${on.map((h) => `<tr><th scope="row">${esc(h.label)}</th>${days.map((d) => { const done = (st.done?.[d] || []).includes(h.id); return `<td class="${done ? "on" : ""}"><span class="sr-only">${fmt(d)}: ${done ? "done" : "not done"}</span></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>` : none("Nothing is switched on. Turn some on in My list.")];
    },
    progress(L, { now }) {
      const st = L.habits || {}, days = lastDays(30, now), rows = board(st, {}).map((h) => ({ label: h.label, value: days.filter((d) => (st.done?.[d] || []).includes(h.id)).length })).filter((r) => r.value).sort((a, b) => b.value - a.value);
      const total = rows.reduce((t, r) => t + r.value, 0);
      return ["The last 30 days", total ? card(`${total} small ${total === 1 ? "thing" : "things"} done`, bars(rows.map((r) => ({ ...r, text: `${r.value} ${r.value === 1 ? "day" : "days"}` })))) : none("Tick something off on Today and it shows here.")];
    },
  },
  qualifications: {
    dates(L) {
      const rows = (L.quals || []).flatMap((q) => [q.awarded && { day: q.awarded, what: `${q.subject} awarded` }, q.expires && { day: q.expires, what: `${q.subject} expires` }]).filter(Boolean).sort((a, b) => b.day.localeCompare(a.day));
      return ["Your dates", rows.length ? `<ul class="adm-list">${rows.map((r) => `<li class="q-item"><div class="q-main"><strong>${esc(r.what)}</strong><span class="adm-meta">${fmt(r.day, { day: "numeric", month: "long", year: "numeric" })}</span></div></li>`).join("")}</ul>` : none("Award and expiry dates you add to your record show here.")];
    },
  },
  fitness: {
    history(L, { now, byDay }) {
      const rows = lastDays(14, now).map((d) => ({ label: fmt(d), value: byDay[d] || 0 })), done = L.fitness?.done || [];
      return ["The last two weeks", card("Answers a day", rows.some((r) => r.value) ? bars(rows) : none("No study in the last two weeks."))
        + card("Recovery you've done", done.length ? `<ul class="adm-list">${[...done].reverse().slice(0, 14).map((d) => `<li class="q-item"><div class="q-main"><strong>${esc({ walk: "A walk", stop: "A break", sleep: "An early night" }[d.slice(11)] || "A reset")}</strong><span class="adm-meta">${fmt(d.slice(0, 10))}</span></div></li>`).join("")}</ul>` : none("Nothing yet."))];
    },
  },
  wellbeing: {
    history(L) {
      const rows = [...(L.wellbeing?.weather || [])].sort((a, b) => b.day.localeCompare(a.day)).slice(0, 30);
      return ["Your weather", rows.length ? `<ul class="adm-list">${rows.map((r) => `<li class="q-item"><div class="q-main"><strong>${esc(r.word)}</strong><span class="adm-meta">${fmt(r.day)}</span></div></li>`).join("")}</ul>` : none("The word you pick on Check in is kept here, and only you see it.")];
    },
  },
  life_admin: {
    calendar(L) {
      const days = new Map();
      for (const t of [...(L.admin?.tasks || [])].filter((t) => t.due).sort((a, b) => a.due.localeCompare(b.due))) days.set(t.due, [...(days.get(t.due) || []), t]);
      return ["Calendar", days.size ? [...days].map(([d, tasks]) => card(fmt(d, { weekday: "long", day: "numeric", month: "long" }), `<ul class="adm-list">${tasks.map((t) => `<li class="q-item"><div class="q-main"><strong>${esc(t.title)}</strong><span class="adm-meta">${t.mins} min</span></div></li>`).join("")}</ul>`)).join("") : none("Tasks with a date show here.")];
    },
    cleared(L) {
      const rows = L.admin?.cleared || [], days = new Map();
      for (const r of rows) days.set(r.day, (days.get(r.day) || 0) + 1);
      return ["Cleared", rows.length ? card(`${rows.length} ${rows.length === 1 ? "thing" : "things"} off your plate`, bars([...days].slice(0, 14).map(([d, v]) => ({ label: fmt(d), value: v })))) : none("Finished tasks disappear. How many you cleared shows here.")];
    },
  },
};

/** Draw the page at this address if it's one drawn here; false when the section's own screen should draw it. */
export function drawPage(view, c, now = Date.now()) {
  const at = sectionAt(location.hash), draw = at && DRAWN[at.id]?.[at.page.id];
  if (!draw) return false;
  const [title, html] = draw(c.x.learner || {}, { now, byDay: c.x.s.byDay || {} });
  view.innerHTML = `<section class="sup" aria-labelledby="sec-h"><h1 id="sec-h" class="sup-title">${esc(title)}</h1>${html}</section>`;
  return true;
}
