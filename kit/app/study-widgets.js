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
