// The top of the Account page: your open box of subjects, your name, three glass tiles, your subjects as covers and
// the latest topic.
import { diagram } from "./subject-motifs.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { topicScore } from "../exam-bank/plan.js";
import { loadLog, loadMarks, loadPicks } from "../data/examq-store.js";
import { SITE_COLOUR, activity, art, withProgress, milestones } from "./subjects-views.js";
import { glassSquare, glassCss } from "../game/glass-badges.js";
import { distance } from "./distance.js";
import { examTimeline } from "./study-widgets.js";
import { esc } from "../core/text.js";

const css = () => `<link rel="stylesheet" href="${new URL("profile-hero.css", import.meta.url).pathname}">`;
const tint = (s) => `--site:#${SITE_COLOUR[s.course] || "4641ff"}`;

export async function profileHero(store, name) {
  const picks = await loadPicks(store), log = await loadLog(store);
  const chosen = SUBJECTS.filter((s) => picks.includes(s.bank));
  const favs = await withProgress(chosen.length ? chosen : SUBJECTS.filter((s) => ["Biology", "Mathematics", "History", "English Literature"].includes(s.name) && s.level === "GCSE"), store);
  const last = log.at(-1), bank = last && BANKS.find((b) => b.id === last.bank);
  let recent = "";
  if (bank) {
    const topics = parseBank((await bank.load()).default), topic = topics.find((t) => t.questions.some((q) => q.id === last.q));
    if (topic) {
      const x = topicScore(topic, await loadMarks(store, bank.id)), s = SUBJECTS.find((y) => y.bank === bank.id), pct = Math.round((x.have / x.of) * 100);
      recent = `<div class="ph-head"><h2>Recent activity</h2><a href="#/progress">See all</a></div><a class="ph-recent" style="${tint(s)}" href="#/examq/${bank.id}/${esc(topic.ref)}"><i aria-hidden="true"></i><span><small>Latest practice · ${esc(s.name)}</small><b>${esc(topic.title)}</b><span class="ph-track" role="img" aria-label="${pct}% of the marks"><i style="left:${pct}%">${pct}%</i></span></span></a>`;
    }
  }
  const { streak } = activity(log.map((x) => x.t));
  const stat = (n, label, tone) => `<li>${glassSquare(1, n ? tone : "off", "count", String(n), "")}<span>${label}</span></li>`;
  const all = milestones(log.length, streak), next = all.find((m) => !m.done), got = all.filter((m) => m.done).length;
  const level = next ? `<a class="ph-level" href="#/progress"><span><b>Next: ${next.name}</b><small>${got} of ${all.length} earned</small></span><i role="img" aria-label="${next.n} of ${next.of}"><i style="width:${Math.round((next.n / next.of) * 100)}%"></i></i><span class="ph-tiles">${all.slice(0, 4).map((m) => glassSquare(m.of, m.done ? "blue" : "off", m.run ? "run" : "count")).join("")}<em aria-hidden="true">›</em></span></a>` : "";
  return `${css()}${glassCss()}<div class="ph">
    <div class="ph-hero dist-host">${distance("folders", 24)}
      <p class="ph-kicker">Gradify · your space</p>
      <div class="ph-box" style="${tint(favs[0])}" aria-hidden="true">${favs.slice(0, 3).map((s, i) => `<i style="${tint(s)};--r:${[-14, 0, 14][i]}deg;--x:${[-46, 0, 46][i]}px">${art(s)}${diagram(s.course)}<b>${esc(s.name)}</b></i>`).join("")}<span></span><em>${esc((name || "G").slice(0, 1).toUpperCase())}</em></div>
      <p class="ph-name">${esc(name || "Your profile")}</p><p class="ph-line">${chosen.length ? esc(chosen.map((s) => s.name).join(" · ")) : "Pick your subjects to fill your box"}</p>
      <ul class="ph-stats3">${stat(log.length, log.length === 1 ? "Answer" : "Answers", "blue")}${stat(streak, streak === 1 ? "Day in a row" : "Days in a row", "amber")}${stat(chosen.length, chosen.length === 1 ? "Subject" : "Subjects", "teal")}</ul>
      <p class="ph-acts"><a class="ph-main" href="#/progress">★ Milestones</a><a href="#/subjects">${chosen.length ? "Subjects" : "Fill your box"}</a></p></div>
    ${level}
    <div class="ph-head"><h2>★ ${chosen.length ? "Your subjects" : "Suggested subjects"}</h2><a href="#/subjects">Edit</a></div>
    <ul class="ph-shelf">${favs.map((s) => `<li><a class="cv" href="#/subject/${s.id}" style="${tint(s)}"><small>${esc(s.level)}</small><b>${esc(s.name)}</b>${art(s)}${diagram(s.course)}<span><i><i style="width:${Math.round((s.done / s.of) * 100)}%"></i></i>${s.done} of ${s.of} topics</span></a></li>`).join("")}</ul>
    ${examTimeline(favs)}${recent}</div>`;
}
