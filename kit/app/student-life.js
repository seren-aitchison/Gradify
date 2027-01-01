// Your Gradify: the parts of life a GCSE or A level student juggles, each with its own page. Revision, Exams, Homework,
// Timetable, Sleep and Next steps. What the learner types is kept on this device (localStorage), nothing is sent anywhere.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { loadPicks } from "../data/examq-store.js";
import { nextPaper, examTimeline } from "./study-widgets.js";
import { illustration, page as sheet } from "./illustrations.js";
import { toolArt } from "./tool-art.js";

export const AREAS = [
  { id: "subjects", name: "Revision", line: "Subjects and practice", icon: "book", colour: "#4f46e5" },
  { id: "exams", name: "Exams", line: "Dates and exam day", icon: "calendar", colour: "#db2777" },
  { id: "homework", name: "Homework", line: "What's due, and when", icon: "checklist", colour: "#c2410c" },
  { id: "timetable", name: "Timetable", line: "Your week", icon: "grid", colour: "#0f766e" },
  { id: "sleep", name: "Sleep", line: "Rest and how you are", icon: "moon", colour: "#1d4ed8" },
  { id: "next-steps", name: "Next steps", line: "Sixth form, uni, work", icon: "route", colour: "#9333ea" },
];
const ART = { subjects: "folders", exams: "exam", homework: "checklist", timetable: "calendar", sleep: "moon", "next-steps": "route" };
const GRAD = '<svg class="sl-art" viewBox="0 0 240 190" aria-hidden="true" focusable="false"><rect x="36" y="150" width="168" height="24" rx="5" fill="#3b2fd0"/><rect x="182" y="154" width="20" height="16" rx="2" fill="#f7f3e8"/><path d="M185 159h14M185 165h14" stroke="#d8d0bd" stroke-width="1.5"/><rect x="50" y="150" width="7" height="24" fill="#ffc002"/><rect x="62" y="150" width="3" height="24" fill="#ffc002"/><rect x="48" y="126" width="148" height="24" rx="5" fill="#db2777"/><rect x="174" y="130" width="20" height="16" rx="2" fill="#f7f3e8"/><path d="M177 135h14M177 141h14" stroke="#d8d0bd" stroke-width="1.5"/><rect x="62" y="126" width="7" height="24" fill="#ffd9ec"/><rect x="74" y="126" width="3" height="24" fill="#ffd9ec"/><rect x="42" y="102" width="152" height="24" rx="5" fill="#0f766e"/><rect x="172" y="106" width="20" height="16" rx="2" fill="#f7f3e8"/><path d="M175 111h14M175 117h14" stroke="#d8d0bd" stroke-width="1.5"/><rect x="56" y="102" width="7" height="24" fill="#8ff0d8"/><rect x="68" y="102" width="3" height="24" fill="#8ff0d8"/><path d="M82 62v30c0 7 17 12 38 12s38-5 38-12V62Z" fill="#14162e"/><path d="M120 18 214 55 120 92 26 55Z" fill="#242852"/><path d="M120 92 26 55v7l94 37 94-37v-7Z" fill="#0d0f22"/><path d="M120 55 184 70v30" fill="none" stroke="#ffb800" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="55" r="7" fill="#ffb800"/><path d="M178 98h12l5 26h-22Z" fill="#ffb800"/><path d="M180 108v14M186 108v14" stroke="#c98a00" stroke-width="2"/></svg>';

export const tilesHtml = () => `<div class="sl-grid">${AREAS.map((a) => `<a class="sl-tile" href="#/${a.id}" style="--c:${a.colour}"><i class="sl-pic" aria-hidden="true">${toolArt(ART[a.id])}</i><span>${icon(a.icon)}<b>${a.name}</b><small>${a.line}</small></span></a>`).join("")}</div>`;

// ---------- what's kept ----------
const KEY = "gradify.student.v1";
export const load = () => { try { return { homework: [], week: [], nights: [], checks: {}, choices: [], ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { homework: [], week: [], nights: [], checks: {}, choices: [] }; } };
const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage blocked: this visit only */ } };
const uid = () => Math.random().toString(36).slice(2, 10);
export const dayKey = (t = Date.now()) => new Date(t).toLocaleDateString("en-CA");
const nice = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
export const daysTo = (d, now = Date.now()) => Math.round((Date.parse(`${d}T12:00:00`) - Date.parse(`${dayKey(now)}T12:00:00`)) / 864e5);

/** homework in the order it needs doing: overdue, this week, later, then done */
export function groupHomework(list, now = Date.now()) {
  const open = list.filter((h) => !h.done).sort((a, b) => a.due.localeCompare(b.due));
  return [["Overdue", open.filter((h) => daysTo(h.due, now) < 0)], ["This week", open.filter((h) => daysTo(h.due, now) >= 0 && daysTo(h.due, now) <= 7)],
    ["Later", open.filter((h) => daysTo(h.due, now) > 7)], ["Done", list.filter((h) => h.done).slice(-5)]].filter(([, l]) => l.length);
}
/** hours between going to bed and getting up, across midnight */
export function hoursSlept(bed, up) {
  const m = (t) => { const [h, min] = String(t).split(":").map(Number); return h * 60 + min; };
  const d = (m(up) - m(bed) + 1440) % 1440;
  return Math.round((d / 60) * 10) / 10;
}

const head = (id, sub) => { const a = AREAS.find((x) => x.id === id); return `<header class="sl-head" style="--c:${a.colour}"><a href="#/cards">‹ Your Gradify</a><i aria-hidden="true">${icon(a.icon)}</i><h1>${a.name}</h1><p>${sub}</p></header>`; };
const page = (view, id, sub, body) => { view.innerHTML = `<section class="sl" style="--c:${AREAS.find((x) => x.id === id).colour}">${head(id, sub)}${illustration(id)}${body}</section>`; };
const del = (kind, id, what) => `<button type="button" class="sl-del" data-del="${kind}" data-id="${id}" aria-label="Remove ${esc(what)}">×</button>`;
/** one click and one submit listener per drawn page; each redraw replaces the page, so they never stack */
function wire(view, redraw, { add, tick } = {}) {
  const root = view.querySelector(".sl");
  root.addEventListener("submit", (e) => { e.preventDefault(); const d = load(); add?.(d, Object.fromEntries(new FormData(e.target)), e.target); save(d); redraw(); });
  root.addEventListener("click", (e) => {
    const x = e.target.closest("[data-del]"), t = e.target.closest("[data-tick]");
    if (!x && !t) return;
    const d = load();
    if (x) d[x.dataset.del] = d[x.dataset.del].filter((r) => r.id !== x.dataset.id);
    else tick?.(d, t.dataset.tick);
    save(d); redraw();
  });
}

// ---------- the pages ----------
const EXAM_DAY = [["kit", "Black pens, pencil, ruler and calculator packed"], ["id", "Candidate number written down"], ["time", "Start time and room checked"], ["route", "Know how you're getting there"], ["food", "Breakfast and a clear water bottle"], ["phone", "Phone and watch switched off or left behind"]];
async function exams(view, store) {
  const picks = await loadPicks(store), mine = SUBJECTS.filter((s) => picks.includes(s.bank));
  const shown = mine.length ? mine : SUBJECTS.filter((s) => ["Biology", "Mathematics", "English Literature"].includes(s.name) && s.level === "GCSE");
  const d = load(), css = ["subjects.css", "profile-hero.css"].map((f) => `<link rel="stylesheet" href="${new URL(f, import.meta.url).pathname}">`).join("");
  page(view, "exams", "Your next papers, and what to take on the day.", `${css}<div class="sj">${nextPaper(shown)}</div>${mine.length ? "" : `<p class="sl-note">Showing example subjects. <a href="#/subjects">Choose yours</a>.</p>`}${examTimeline(shown)}
    <h2>Exam day checklist</h2><ul class="sl-list">${EXAM_DAY.map(([k, t]) => `<li class="${d.checks[k] ? "done" : ""}"><button type="button" class="sl-check" data-tick="${k}" aria-pressed="${Boolean(d.checks[k])}">${d.checks[k] ? "✓" : ""}</button><span>${t}</span></li>`).join("")}</ul>
    <p class="sl-note">Check dates against your school's timetable: it has the final word.</p>`);
  wire(view, () => exams(view, store), { tick: (x, k) => { x.checks[k] = !x.checks[k]; } });
}

function homework(view) {
  const d = load(), groups = groupHomework(d.homework);
  page(view, "homework", "Add it when it's set, tick it when it's in.", `
    <form class="sl-form"><label>What is it?<input name="title" required maxlength="80" placeholder="Essay on Macbeth"></label><label>Subject<input name="subject" maxlength="40" placeholder="English"></label><label>Due<input type="date" name="due" required value="${dayKey(Date.now() + 864e5)}"></label><button class="sl-go">Add homework</button></form>
    ${groups.length ? groups.map(([name, list]) => `<h2>${name}</h2><ul class="sl-list">${list.map((h) => `<li class="${h.done ? "done" : ""}"><button type="button" class="sl-check" data-tick="${h.id}" aria-pressed="${Boolean(h.done)}" aria-label="Mark ${esc(h.title)} done">${h.done ? "✓" : ""}</button><span><b>${esc(h.title)}</b><small>${h.subject ? `${esc(h.subject)} · ` : ""}${nice(h.due)}</small></span>${del("homework", h.id, h.title)}</li>`).join("")}</ul>`).join("") : `${sheet()}<p class="sl-empty">Nothing due. Enjoy it.</p>`}`);
  wire(view, () => homework(view), {
    add: (x, f) => x.homework.push({ id: uid(), title: f.title.trim(), subject: f.subject.trim(), due: f.due, done: false }),
    tick: (x, id) => { const h = x.homework.find((r) => r.id === id); if (h) h.done = !h.done; },
  });
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const KINDS = ["Lesson", "Revision", "Club or sport", "Job", "Time off"];
function timetable(view, day = (new Date().getDay() + 6) % 7) {
  const d = load(), list = d.week.filter((r) => r.day === day).sort((a, b) => a.time.localeCompare(b.time));
  page(view, "timetable", "School, revision, clubs and time off, in one week.", `
    <div class="sl-days" role="group" aria-label="Day">${DAYS.map((n, i) => `<button type="button" data-day="${i}" aria-pressed="${i === day}">${n}<small>${d.week.filter((r) => r.day === i).length || ""}</small></button>`).join("")}</div>
    ${list.length ? `<ul class="sl-list">${list.map((r) => `<li><b class="sl-time">${esc(r.time)}</b><span><b>${esc(r.title)}</b><small>${esc(r.kind)}</small></span>${del("week", r.id, r.title)}</li>`).join("")}</ul>` : `${sheet()}<p class="sl-empty">Nothing on ${DAYS[day]} yet.</p>`}
    <form class="sl-form"><label>What?<input name="title" required maxlength="60" placeholder="Chemistry revision"></label><label>Time<input type="time" name="time" required value="17:00"></label><label>Type<select name="kind">${KINDS.map((k) => `<option${k === "Revision" ? " selected" : ""}>${k}</option>`).join("")}</select></label><button class="sl-go">Add to ${DAYS[day]}</button></form>`);
  view.querySelector(".sl-days").addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (b) timetable(view, Number(b.dataset.day)); });
  wire(view, () => timetable(view, day), { add: (x, f) => x.week.push({ id: uid(), day, time: f.time, title: f.title.trim(), kind: f.kind }) });
}

const MOODS = ["Good", "OK", "Tired", "Stressed"];
function sleep(view) {
  const d = load(), week = Array.from({ length: 7 }, (_, i) => dayKey(Date.now() - (6 - i) * 864e5));
  const by = Object.fromEntries(d.nights.map((n) => [n.date, n])), logged = week.map((k) => by[k]?.hours).filter(Boolean), today = by[dayKey()];
  const avg = logged.length ? Math.round((logged.reduce((a, b) => a + b, 0) / logged.length) * 10) / 10 : null;
  page(view, "sleep", "Teenagers need about 8 to 10 hours. Memory is stored while you sleep.", `
    <div class="sl-card"><small>Average, last 7 days</small><strong>${avg === null ? "No nights yet" : `${avg} hours`}</strong><div class="sl-bars" role="img" aria-label="${week.map((k) => `${nice(k)}: ${by[k]?.hours ?? "not logged"}`).join(", ")}">${week.map((k) => `<span><i style="height:${Math.min(100, ((by[k]?.hours || 0) / 11) * 100)}%"></i><em>${new Date(`${k}T12:00:00`).toLocaleDateString("en-GB", { weekday: "narrow" })}</em></span>`).join("")}</div></div>
    <form class="sl-form"><label>Went to bed<input type="time" name="bed" required value="${today?.bed || "22:30"}"></label><label>Got up<input type="time" name="up" required value="${today?.up || "07:00"}"></label><label>How are you?<select name="mood">${MOODS.map((m) => `<option${today?.mood === m ? " selected" : ""}>${m}</option>`).join("")}</select></label><button class="sl-go">Save last night</button></form>
    ${today?.mood === "Stressed" || today?.mood === "Tired" ? `<p class="sl-note">Take a short break before you revise, and tell someone you trust if it keeps up.</p>` : ""}
    <h2>Talk to someone</h2><ul class="sl-list"><li><span><b>Childline</b><small>Free, under 19s, any time</small></span><a class="sl-call" href="tel:08001111">0800 1111</a></li><li><span><b>Samaritans</b><small>Free, any age, any time</small></span><a class="sl-call" href="tel:116123">116 123</a></li></ul>`);
  wire(view, () => sleep(view), { add: (x, f) => { x.nights = [...x.nights.filter((n) => n.date !== dayKey()), { id: uid(), date: dayKey(), bed: f.bed, up: f.up, hours: hoursSlept(f.bed, f.up), mood: f.mood }].slice(-60); } });
}

// UCAS's own dates for 2027 entry (ucas.com), 18:00 UK time
export const UCAS = [["2026-10-15", "Oxford, Cambridge, medicine, dentistry and vet courses"], ["2027-01-13", "Most other university courses"]];
const STATES = ["Thinking about it", "Applied", "Offer"];
function nextSteps(view) {
  const d = load();
  page(view, "next-steps", "Where you're heading after your exams.", `
    <h2>UCAS dates for 2027 entry</h2><ul class="sl-list">${UCAS.map(([date, t]) => { const n = daysTo(date); return `<li class="${n < 0 ? "done" : ""}"><b class="sl-time">${new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</b><span><b>${t}</b><small>${n < 0 ? "Passed" : n === 0 ? "Today, 6pm" : `${n} days left, 6pm`}</small></span></li>`; }).join("")}</ul>
    <p class="sl-note">After GCSEs? Sixth form, college and apprenticeship closing dates are set by each one: add them below.</p>
    <h2>Your options</h2>${d.choices.length ? `<ul class="sl-list">${d.choices.map((c) => `<li><span><b>${esc(c.title)}</b><small>${c.date ? `Closes ${nice(c.date)}` : "No closing date"}</small></span><button type="button" class="sl-state" data-tick="${c.id}">${STATES[c.state]}</button>${del("choices", c.id, c.title)}</li>`).join("")}</ul>` : `${sheet()}<p class="sl-empty">Add a sixth form, course or apprenticeship you're considering.</p>`}
    <form class="sl-form"><label>Option<input name="title" required maxlength="80" placeholder="Biology at Leeds"></label><label>Closing date<input type="date" name="date"></label><button class="sl-go">Add option</button></form>`);
  wire(view, () => nextSteps(view), {
    add: (x, f) => x.choices.push({ id: uid(), title: f.title.trim(), date: f.date, state: 0 }),
    tick: (x, id) => { const c = x.choices.find((r) => r.id === id); if (c) c.state = (c.state + 1) % STATES.length; },
  });
}

const PAGES = { exams, homework, timetable, sleep, "next-steps": nextSteps };
export async function renderStudentLife(view, id, store) {
  if (!PAGES[id]) { view.innerHTML = `<section class="sl sl-hub"><header class="sl-hero"><div><h1>Your Gradify</h1><p>School, all in one place.</p></div>${GRAD}</header>${tilesHtml()}</section>`; return; }
  await (PAGES[id] === exams ? exams(view, store) : PAGES[id](view));
}
