// #/subjects: every GCSE and A level subject. #/subject/<id>[/practice|/papers]: its home, with a colour banner, the
// papers as date cards, the week's activity and each topic's marks; practice by topic; the written papers.
import { icon } from "../core/icons.js";
import { lined, diagram } from "./subject-motifs.js";
import { distance } from "./distance.js";
import { examCalendar } from "./exam-calendar.js";
import { todayTasks, resumeBar, readiness, nextPaper, todayCard, quickActions } from "./study-widgets.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { topicScore } from "../exam-bank/plan.js";
import { loadMarks, loadLog } from "../data/examq-store.js";
import { esc } from "../core/text.js";
import { milestonePanel, glassSquare, glassCss } from "../game/glass-badges.js";

const css = () => `<link rel="stylesheet" href="${new URL("subjects.css", import.meta.url).pathname}">`;
// each subject's Gradify site colour (kit/core/sites.js), shown as a pastel; tests/subjects.test.mjs checks they match
export const SITE_COLOUR = { art: "f055dd", biology: "6aa84f", chemistry: "6aa84f", physics: "6aa84f", ecology: "6aa84f", maths: "69bbff", law: "9f2f17", business: "674ea6", finance: "783f04",
  engineering: "ff5600", literature: "8c27ca", health: "0e98e5", history: "b0703a", music: "a4834a", sport: "0c26b8", psychology: "bbabbe", sociology: "a44a99", computing: "666666", design: "e52153", spanish: "dd7d6b",
  french: "dd7d6b", german: "dd7d6b", geography: "3a7ca5", economics: "2f7f6f" };
// a subject keeps its site's colour; the pinks and pale ones are shown in a deeper, more neutral shade of it
const SHADE = { f055dd: "6d28d9", e52153: "9f1239", a44a99: "5b21b6", bbabbe: "475569", dd7d6b: "9a3412" };
export const tint = (s) => { const c = SITE_COLOUR[s.course] || "4641ff"; return `--site:#${SHADE[c] || c}`; };
// Gradify's own mark for a subject: three arches in the spectrum's light colours
export const art = (s) => `<svg viewBox="0 0 200 90" aria-hidden="true" preserveAspectRatio="xMaxYMax slice">${["#fbbf24", "#60a5fa", "#2dd4bf"].map((c, i) => `<circle cx="${150 - i * 34}" cy="${92 + (s.name.length % 3) * 6}" r="${58 - i * 12}" fill="none" stroke="${c}" stroke-width="11"/>`).join("")}</svg>`;
const local = (d) => new Date(`${d}T12:00:00`);
const dayKey = (t) => new Date(t).toLocaleDateString("en-CA");

/** The last seven days, oldest first: what was answered each day, and the run of days ending today or yesterday. */
export function activity(times, now = Date.now()) {
  const n = {};
  for (const t of times) n[dayKey(t)] = (n[dayKey(t)] || 0) + 1;
  const at = (back) => now - back * 86_400_000;
  const week = [6, 5, 4, 3, 2, 1, 0].map((b) => ({ letter: new Date(at(b)).toLocaleDateString("en-GB", { weekday: "narrow" }), n: n[dayKey(at(b))] || 0 }));
  let streak = 0;
  for (let b = n[dayKey(now)] ? 0 : 1; n[dayKey(at(b))]; b++) streak++;
  return { week, streak };
}

/** This week's practice in one subject, newest first: each topic once, with its marks so far. */
function thisWeek(bank, topics, marks, log, now = Date.now()) {
  const seen = new Map();
  for (const x of [...log].reverse()) { const t = topics.find((y) => y.questions.some((q) => q.id === x.q)); if (t && now - x.t < 7 * 86_400_000 && !seen.has(t.ref)) seen.set(t.ref, [t, x.t]); }
  if (!seen.size) return "";
  const ago = (at) => { const m = Math.round((now - at) / 60_000); return m < 60 ? `${Math.max(1, m)}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`; };
  return `<h2>This week</h2><ul class="sj-week">${[...seen.values()].map(([t, at]) => { const x = topicScore(t, marks), pct = Math.round((x.have / x.of) * 100); return `<li><a href="#/examq/${bank.id}/${esc(t.ref)}"><time>${new Date(at).toLocaleDateString("en-GB", { weekday: "short" })}<b>${new Date(at).getDate()}</b></time><span><b>${esc(t.title)}</b>${pct >= 80 && x.tried === t.questions.length ? "Mastered" : "Practised"} · ${ago(at)}</span><em class="${pct >= 75 ? "good" : "mid"}">${pct}%</em></a></li>`; }).join("")}</ul>`;
}

// a folder on a glass shelf, like the lesson folders: a coloured back with a tab, paper inside, a frosted front
export const subjectTile = (s) => `<a class="sj-tile" style="${tint(s)}" href="#/subject/${s.id}"><i class="sj-back" aria-hidden="true"></i><i class="sj-sheet one" aria-hidden="true">${lined()}</i><i class="sj-sheet two" aria-hidden="true">${diagram(s.course)}</i><span class="sj-front"><span class="sj-name"><em>${esc(s.level)}</em><b>${esc(s.name)}</b></span><span class="sj-meta"><small>${s.done == null ? "Open" : `${s.done} of ${s.of} done`}</small><i aria-hidden="true">›</i></span></span></a>`;
/** Each subject with how many of its topics have been tried. */
export async function withProgress(subjects, store) {
  return Promise.all(subjects.map(async (s) => {
    const bank = BANKS.find((b) => b.id === s.bank);
    const topics = parseBank((await bank.load()).default), marks = await loadMarks(store, bank.id);
    return { ...s, of: topics.length, done: topics.filter((t) => topicScore(t, marks).tried).length };
  }));
}

/** The milestones for the work done in one subject. */
export function milestones(answered, days) {
  return [["First answer", answered, 1], ["10 answered", answered, 10], ["50 answered", answered, 50], ["100 answered", answered, 100], ["3 days in a row", days, 3, true], ["7 days in a row", days, 7, true]]
    .map(([name, have, of, run]) => ({ name, of, n: Math.min(have, of), done: have >= of, run: !!run }));
}

export async function renderSubjects(view, id, tab, store) {
  const s = SUBJECTS.find((x) => x.id === id);
  if (!s) {
    const all = await withProgress(SUBJECTS, store);
    view.innerHTML = `${css()}<section class="sj"><header class="sj-title dist-host">${distance("folders")}<div><h1>Subjects</h1><p>Your progress in every subject.</p></div></header><div class="sf" role="search"><span class="sf-box"><input type="search" aria-label="Find a subject" placeholder="Find a subject"><button type="button" class="sf-go" aria-label="Search">${icon("search")}</button></span><div>${["All", "GCSE", "A level"].map((l, i) => `<button type="button" data-level="${l}" aria-pressed="${!i}">${l}</button>`).join("")}</div></div>${["GCSE", "A level"].map((l) => `<h2>${l}</h2><div class="sj-grid">${all.filter((x) => x.level === l).map(subjectTile).join("")}</div>`).join("")}${await resumeBar(store)}</section>`;
    subjectFilter(view);
    view.querySelector(".sf-go").addEventListener("click", () => view.querySelector(".sf input").focus());
    return;
  }
  tab = ["practice", "papers"].includes(tab) ? tab : "home";
  const bank = BANKS.find((b) => b.id === s.bank);
  const topics = parseBank((await bank.load()).default), marks = await loadMarks(store, bank.id);
  const rows = topics.map((t) => { const x = topicScore(t, marks), pct = x.of ? Math.round((x.have / x.of) * 100) : 0; return `<li><a href="#/examq/${bank.id}/${esc(t.ref)}"><b>${esc(t.title)}</b><span>${x.tried ? `${x.tried} of ${t.questions.length} tried` : `${t.questions.length} questions`}</span><em class="${!x.tried ? "" : pct >= 75 ? "good" : "mid"}">${x.tried ? `${pct}%` : "Start"}</em></a></li>`; }).join("");
  const today = dayKey(Date.now());
  const papers = s.papers.length
    ? `<ul class="sj-papers">${s.papers.map(([name, date]) => `<li><time datetime="${date}"><small>${local(date).toLocaleDateString("en-GB", { month: "short" })}</small>${local(date).getDate()}</time><span><b>${esc(s.name)} ${esc(name)}</b>${date >= today ? `${Math.round((local(date) - local(today)) / 86_400_000)} days away` : "Sat"}</span></li>`).join("")}</ul>`
    : `<p class="sj-none">No timetabled written paper: this subject is marked on your portfolio and an externally set assignment.</p>`;
  let chart = "";
  if (tab === "home") {
    const reviews = await store.listReviews(400).catch(() => []);
    const log = await loadLog(store), here = log.filter((x) => x.bank === bank.id);
    const { week, streak } = activity([...reviews.map((r) => r.reviewed_at || r.created_at || r.at).filter(Boolean), ...log.map((x) => x.t)]);
    const top = Math.max(5, ...week.map((d) => d.n));
    chart = `${quickActions(s)}${readiness(topics, marks)}<h2>Activity</h2><div class="sj-card"><p class="sj-streak"><b>${streak}</b><span>${streak === 1 ? "day" : "days"} in a row</span></p><ol class="sj-bars">${week.map((d) => `<li aria-label="${d.n} answered"><i style="height:${Math.round((d.n / top) * 100)}%"></i><span>${d.letter}</span></li>`).join("")}</ol><p class="sj-none">Answers in the last 7 days.</p></div>${thisWeek(bank, topics, marks, here)}${milestonePanel(milestones(here.length, streak))}`;
  }
  const tabs = `<nav class="sj-tabs" aria-label="${esc(s.name)}">${[["home", "Home"], ["practice", "Practice", topics.length], ["papers", "Papers", s.papers.length]].map(([k, t, n]) => `<a href="#/subject/${s.id}${k === "home" ? "" : `/${k}`}"${k === tab ? ` aria-current="page"` : ""}>${t}${n ? ` <small>${n}</small>` : ""}</a>`).join("")}</nav>`;
  const list = `<ul class="sj-topics">${rows}</ul>${s.lessons ? `<p class="sj-none"><a href="${s.lessons}">Open the ${esc(s.name)} lessons</a></p>` : ""}`;
  view.innerHTML = `${css()}<section class="sj" style="${tint(s)}"><header class="sj-head">${art(s)}<a href="#/subjects">All subjects</a></header>
    <h1>AQA ${esc(s.level)} ${esc(s.name)}</h1>${tabs}
    ${tab === "papers" ? `${s.papers.length ? examCalendar(s.papers) : ""}${papers}<h2>Practice papers</h2><ul class="sj-mocks">${["a", "b", "c"].map((x) => `<li><a href="#/papers/${bank.id}/${x}">Paper ${x.toUpperCase()}<span>Timed, with mark scheme</span></a></li>`).join("")}</ul>` : tab === "practice" ? list : `${papers}${chart}<h2>Topics</h2>${list}`}${await resumeBar(store)}</section>`;
}

// shows only the subjects whose level and name match
function subjectFilter(view) {
  const box = view.querySelector(".sf");
  if (!box) return;
  let level = "All";
  const show = () => {
    const q = box.querySelector("input").value.trim().toLowerCase();
    view.querySelectorAll(".sj-grid").forEach((grid) => {
      const wrong = level !== "All" && grid.previousElementSibling.textContent !== level;
      let any = false;
      grid.querySelectorAll(".sj-tile").forEach((t) => { t.hidden = wrong || !t.querySelector(".sj-name b").textContent.toLowerCase().includes(q); any ||= !t.hidden; });
      grid.hidden = grid.previousElementSibling.hidden = !any;
    });
  };
  box.addEventListener("input", show);
  import("./motion.js").then((m) => m.slide(box.querySelector("[data-level]")?.parentElement)).catch(() => {});
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-level]"); if (!b) return; level = b.dataset.level; box.querySelectorAll("[data-level]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); show(); });
}

/** Today: a row of the subjects the learner is sitting (their exam plan's), or a way to all of them. */
export async function todaySubjectsHtml(picks, store) {
  const mine = SUBJECTS.filter((s) => picks.includes(s.bank));
  const shown = await withProgress(mine.length ? mine : SUBJECTS.filter((s) => s.name === "Mathematics" || s.name === "Biology"), store);
  return `${css()}<section class="sj sj-today dist-host">${distance("arches")}${await widgetsHtml(shown, store)}${await todayCard(shown, store)}${await todayTasks(shown, store)}<div class="sj-row-head"><h2>Your subjects</h2><a href="#/subjects">All subjects</a></div><div class="sj-grid">${shown.map(subjectTile).join("")}</div></section>`;
}
// Today's widgets: where you were, four round shortcuts, and the next paper as a date card
async function widgetsHtml(shown, store) {
  const log = await loadLog(store), last = log.at(-1);
  const bank = BANKS.find((b) => b.id === (last?.bank || shown[0].bank)), s = SUBJECTS.find((x) => x.bank === bank.id);
  const topics = parseBank((await bank.load()).default), marks = await loadMarks(store, bank.id);
  const topic = topics.find((t) => t.questions.some((q) => q.id === last?.q)) || topics[0], x = topicScore(topic, marks), pct = Math.round((x.tried / topic.questions.length) * 100);
  const tiles = [["#/papers", "Exam papers", "blue", "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"], ["#/cards", "Flashcards", "violet", "M4 8h12v12H4zM8 4h12v12"], ["#/subjects", "Subjects", "teal", "M4 6h6l2 2h8v11H4z"], ["#/progress", "Milestones", "amber", "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"]];
  return `<a class="wg wg-continue" style="${tint(s)}" href="#/examq/${bank.id}/${esc(topic.ref)}"><i class="wg-thumb" aria-hidden="true"><i></i></i><span><b>${last ? "Continue practising" : "Start practising"}</b><small>${esc(s.name)} · ${esc(topic.title)}</small><span class="wg-bar"><i><i style="width:${pct}%"></i></i>${pct}% done</span></span><em aria-hidden="true">›</em></a>
    ${glassCss()}<nav class="wg-tiles" aria-label="Shortcuts">${tiles.map(([href, label, tone, d]) => `<a href="${href}">${glassSquare(1, tone, "count", "", d)}<span>${label}</span></a>`).join("")}</nav>
    ${nextPaper(shown)}`;
}
