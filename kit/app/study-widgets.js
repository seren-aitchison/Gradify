// Small cards that say what to do next: today's tasks, the bar that takes you back to the last topic, and how much of a
// subject's marks have been secured. All from the learner's own marks and log.
import { diagram } from "./subject-motifs.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { topicScore } from "../exam-bank/plan.js";
import { loadMarks, loadLog } from "../data/examq-store.js";
import { esc } from "../core/text.js";

const PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5v11l9-5.5z" fill="currentColor"/></svg>`;
const topicsOf = async (bank) => parseBank((await bank.load()).default);

/** A row for each subject (up to three): its first topic not yet tried, or the one with the most marks still to win. */
export async function todayTasks(subjects, store) {
  const rows = [];
  for (const s of subjects.slice(0, 3)) {
    const bank = BANKS.find((b) => b.id === s.bank), topics = await topicsOf(bank), marks = await loadMarks(store, bank.id);
    const scored = topics.map((t) => ({ t, ...topicScore(t, marks) }));
    const next = scored.find((x) => !x.tried) || scored.sort((a, b) => a.have / a.of - b.have / b.of)[0];
    rows.push(`<li><a href="#/examq/${bank.id}/${esc(next.t.ref)}"><i aria-hidden="true">${diagram(s.course)}</i><span><b>${esc(next.t.title)}</b><small>${esc(s.level)} ${esc(s.name)} · ${next.tried ? `${Math.round((next.have / next.of) * 100)}% so far` : `${next.t.questions.length} questions`}</small></span><em>${PLAY}</em></a></li>`);
  }
  return `<div class="tk"><h2>Today's tasks</h2><ul>${rows.join("")}</ul></div>`;
}

/** The last topic practised, as a player-style bar; nothing before the first answer. */
export async function resumeBar(store) {
  const last = (await loadLog(store)).at(-1), bank = last && BANKS.find((b) => b.id === last.bank);
  if (!bank) return "";
  const topic = (await topicsOf(bank)).find((t) => t.questions.some((q) => q.id === last.q));
  if (!topic) return "";
  const x = topicScore(topic, await loadMarks(store, bank.id));
  return `<a class="rb" href="#/examq/${bank.id}/${esc(topic.ref)}"><span><b>${esc(topic.title)}</b><small>${x.tried} of ${topic.questions.length} tried</small><i role="img" aria-label="${x.tried} of ${topic.questions.length} questions tried"><i style="width:${Math.round((x.tried / topic.questions.length) * 100)}%"></i></i></span><em>${PLAY}</em></a>`;
}

/** The share of a subject's practice marks secured, with the strongest and weakest topics tried. */
export function readiness(topics, marks) {
  const scored = topics.map((t) => ({ t, ...topicScore(t, marks) }));
  const of = scored.reduce((a, x) => a + x.of, 0), have = scored.reduce((a, x) => a + x.have, 0), pct = of ? Math.round((have / of) * 100) : 0;
  const tried = scored.filter((x) => x.tried).sort((a, b) => b.have / b.of - a.have / a.of);
  const chips = tried.length ? [["Strongest", tried[0]], ...(tried.length > 1 ? [["Work on", tried.at(-1)]] : [])].map(([k, x]) => `<span>${k}: ${esc(x.t.title)}</span>`).join("") : "";
  return `<div class="rd"><p><small>Practice marks secured</small><b>${pct}%</b></p><div>${chips}</div><p class="rd-say">${tried.length ? `${have} of ${of} marks, across ${tried.length} of ${topics.length} topics.` : "Mark your first answers and this fills in."}</p></div>`;
}

const at = (d) => new Date(`${d}T12:00:00`);
const dayOf = (t) => new Date(t).toLocaleDateString("en-CA");
const away = (date, now) => Math.round((at(date) - at(dayOf(now))) / 86_400_000);
const upcoming = (subjects, now) => subjects.flatMap((s) => s.papers.map(([paper, date]) => ({ s, name: `${s.name} ${paper}`, date }))).filter((p) => p.date >= dayOf(now)).sort((a, b) => a.date.localeCompare(b.date));

/** The next paper as a headline card, counting down in weeks and days. */
export function nextPaper(subjects, now = Date.now()) {
  const p = upcoming(subjects, now)[0];
  if (!p) return "";
  const days = away(p.date, now), tile = (n, word) => `<span><b>${String(n).padStart(2, "0")}</b>${word}</span>`;
  return `<a class="np" href="#/subject/${p.s.id}/papers"><small>Next paper · ${at(p.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" })}</small><strong>${esc(p.name)}</strong><span class="np-count" role="img" aria-label="${days} days away">${tile(Math.floor(days / 7), "weeks")}${tile(days % 7, "days")}</span><em>Revise for it</em></a>`;
}

/** Seven days, ticked where something was answered, and three rings for today. */
export async function todayCard(subjects, store, now = Date.now()) {
  const log = await loadLog(store), days = new Set(log.map((x) => dayOf(x.t))), today = log.filter((x) => dayOf(x.t) === dayOf(now)).length;
  const week = [6, 5, 4, 3, 2, 1, 0].map((back) => { const t = now - back * 86_400_000, on = days.has(dayOf(t)); return `<li class="${on ? "on" : ""}${back ? "" : " now"}" aria-label="${new Date(t).toLocaleDateString("en-GB", { weekday: "long" })}: ${on ? "practised" : "nothing yet"}"><span aria-hidden="true">${new Date(t).toLocaleDateString("en-GB", { weekday: "narrow" })}</span><i aria-hidden="true">${on ? "✓" : ""}</i></li>`; }).join("");
  const inWeek = [0, 1, 2, 3, 4, 5, 6].filter((back) => days.has(dayOf(now - back * 86_400_000))).length;
  const done = subjects.reduce((a, s) => a + s.done, 0), of = subjects.reduce((a, s) => a + s.of, 0);
  const ring = (value, share, word) => `<li><i style="--p:${Math.min(100, Math.round(share * 100))}" aria-hidden="true"></i><b>${value}</b><small>${word}</small></li>`;
  return `<div class="td"><ol class="td-week">${week}</ol><ul class="td-rings">${ring(today > 10 ? today : `${today}/10`, today / 10, "answered today")}${ring(`${inWeek}/7`, inWeek / 7, "days this week")}${ring(`${done}/${of}`, of ? done / of : 0, "topics tried")}</ul></div>`;
}

/** Your papers in order, the soonest first. */
export function examTimeline(subjects, now = Date.now()) {
  const list = upcoming(subjects, now).slice(0, 6);
  return list.length ? `<div class="ph-head"><h2>Your exam timeline</h2></div><div class="xt"><ol>${list.map((p) => `<li><a href="#/subject/${p.s.id}/papers"><b>${esc(p.name)}</b><small>${at(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long" })} · ${away(p.date, now)} days away</small></a></li>`).join("")}</ol></div>` : "";
}

const ARROW = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** What can be done with one subject, as a grid of cards. */
export function quickActions(s) {
  const cards = [[`#/subject/${s.id}/practice`, "Practise", "Questions by topic"], [`#/subject/${s.id}/papers`, "Sit a paper", "Timed, with mark scheme"], ["#/cards", "Flashcards", "Review what's due"], s.lessons ? [s.lessons, "Lessons", "Learn a topic"] : ["#/progress", "Milestones", "What you've earned"]];
  return `<ul class="qa">${cards.map(([href, name, what]) => `<li><a href="${esc(href)}"><i>${ARROW}</i><b>${name}</b><small>${what}</small></a></li>`).join("")}</ul>`;
}
