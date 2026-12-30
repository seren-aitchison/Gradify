// #/subjects: every GCSE and A level subject. #/subject/<id>[/practice|/papers]: its home, with a colour banner, the
// papers as date cards, the week's activity and each topic's marks; practice by topic; the written papers.
import { SUBJECTS } from "../exam-bank/subjects.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { topicScore } from "../exam-bank/plan.js";
import { loadMarks, loadLog } from "../data/examq-store.js";
import { esc } from "../core/text.js";

const css = () => `<link rel="stylesheet" href="${new URL("subjects.css", import.meta.url).pathname}">`;
// each subject's Gradify site colour (kit/core/sites.js), shown as a pastel; tests/subjects.test.mjs checks they match
export const SITE_COLOUR = { art: "f055dd", biology: "6aa84f", chemistry: "6aa84f", physics: "6aa84f", ecology: "6aa84f", maths: "69bbff", law: "9f2f17", business: "674ea6", finance: "783f04",
  engineering: "ff5600", literature: "8c27ca", health: "0e98e5", history: "b0703a", music: "a4834a", sport: "0c26b8", psychology: "bbabbe", sociology: "a44a99", computing: "666666", design: "e52153", spanish: "dd7d6b" };
const tint = (s) => `--site:#${SITE_COLOUR[s.course] || "4641ff"}`;
// Gradify's own mark for a subject: three arches in the spectrum's light colours
const art = (s) => `<svg viewBox="0 0 200 90" aria-hidden="true" preserveAspectRatio="xMaxYMax slice">${["#ffc002", "#f055dd", "#40d4b1"].map((c, i) => `<circle cx="${150 - i * 34}" cy="${92 + (s.name.length % 3) * 6}" r="${58 - i * 12}" fill="none" stroke="${c}" stroke-width="11"/>`).join("")}</svg>`;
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

export const subjectTile = (s) => `<a class="sj-tile" style="${tint(s)}" href="#/subject/${s.id}">${art(s)}<span>${esc(s.level)}</span><b>${esc(s.name)}</b></a>`;

export async function renderSubjects(view, id, tab, store) {
  const s = SUBJECTS.find((x) => x.id === id);
  if (!s) {
    view.innerHTML = `${css()}<section class="sj"><h1>Subjects</h1>${["GCSE", "A level"].map((l) => `<h2>${l}</h2><div class="sj-grid">${SUBJECTS.filter((x) => x.level === l).map(subjectTile).join("")}</div>`).join("")}</section>`;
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
    chart = `<h2>Activity</h2><div class="sj-card"><p class="sj-streak"><b>${streak}</b><span>${streak === 1 ? "day" : "days"} in a row</span></p><ol class="sj-bars">${week.map((d) => `<li aria-label="${d.n} answered"><i style="height:${Math.round((d.n / top) * 100)}%"></i><span>${d.letter}</span></li>`).join("")}</ol><p class="sj-none">Questions and flashcards answered in the last 7 days.</p></div>${thisWeek(bank, topics, marks, here)}`;
  }
  const tabs = `<nav class="sj-tabs" aria-label="${esc(s.name)}">${[["home", "Home"], ["practice", "Practice"], ["papers", "Papers"]].map(([k, t]) => `<a href="#/subject/${s.id}${k === "home" ? "" : `/${k}`}"${k === tab ? ` aria-current="page"` : ""}>${t}</a>`).join("")}</nav>`;
  const list = `<ul class="sj-topics">${rows}</ul>${s.lessons ? `<p class="sj-none"><a href="${s.lessons}">Open the ${esc(s.name)} lessons</a></p>` : ""}`;
  view.innerHTML = `${css()}<section class="sj"><header class="sj-head" style="${tint(s)}">${art(s)}<a href="#/subjects">All subjects</a></header>
    <h1>AQA ${esc(s.level)} ${esc(s.name)}</h1>${tabs}
    ${tab === "papers" ? `${papers}<h2>Practice papers</h2><ul class="sj-mocks">${["a", "b", "c"].map((x) => `<li><a href="#/papers/${bank.id}/${x}">Paper ${x.toUpperCase()}<span>Timed, with mark scheme</span></a></li>`).join("")}</ul>` : tab === "practice" ? list : `${papers}${chart}<h2>Topics</h2>${list}`}</section>`;
}

/** Today: a row of the subjects the learner is sitting (their exam plan's), or a way to all of them. */
export function todaySubjectsHtml(picks) {
  const mine = SUBJECTS.filter((s) => picks.includes(s.bank));
  return `${css()}<section class="sj sj-today"><div class="sj-row-head"><h2>Your subjects</h2><a href="#/subjects">All subjects</a></div><div class="sj-grid">${(mine.length ? mine : SUBJECTS.filter((s) => s.name === "Mathematics" || s.name === "Biology")).map(subjectTile).join("")}</div></section>`;
}
