// The exam plan (kit/exam-bank/plan.js): on the Plan screen, choose your subjects, see the days to each paper and a
// week of 25-minute practice worked out from your marks, and put it in your calendar. On Today, just today's session.
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { examPlan, nextPaper } from "../exam-bank/plan.js";
import { loadMarks, loadPicks, savePicks } from "../data/examq-store.js";
import { todaySubjectsHtml } from "./subjects-views.js";
import { esc } from "../core/text.js";

const css = () => `<link rel="stylesheet" href="${new URL("examq.css", import.meta.url).pathname}">`;
const localDay = () => new Date().toLocaleDateString("en-CA");
const nice = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const chip = (b, on) => `<button type="button" class="chip" data-bank="${b.id}" aria-pressed="${on}">${esc(b.level)} ${esc(b.subject)}</button>`;
const START = 17 * 60;   // 5pm: after school; the learner moves it in the calendar

async function build(store, picks, days) {
  const banks = await Promise.all(BANKS.filter((b) => picks.includes(b.id)).map(async (b) => ({ ...b, topics: parseBank((await b.load()).default) })));
  const marks = Object.fromEntries(await Promise.all(banks.map(async (b) => [b.id, await loadMarks(store, b.id)])));
  return { banks, plan: examPlan({ banks, marks, today: localDay(), days }) };
}
const session = (s) => `<a href="#/examq/${s.bankId}/${esc(s.ref)}"><b>${esc(s.title)}</b><span>${esc(s.subject)} · ${s.minutes} min · ${esc(s.why)}</span></a>`;

export async function mountExamPlan(box, store) {
  let picks = await loadPicks(store);
  const paint = async () => {
    const { banks, plan } = picks.length ? await build(store, picks, 7) : { banks: [], plan: [] };
    const papers = banks.map((b) => [b, nextPaper(b, localDay())]);
    box.innerHTML = `${css()}<article class="panel glass xp"><div class="panel-head"><h3>Your exam plan</h3></div>
      <div class="xp-picks" role="group" aria-label="Subjects you're sitting">${BANKS.filter((b) => picks.includes(b.id)).map((b) => chip(b, true)).join("")}</div>
      <details class="xp-more"${picks.length ? "" : " open"}><summary>${picks.length ? "Add a subject" : "All subjects"}</summary>${["GCSE", "A-level"].map((l) => `<div class="xp-picks" role="group" aria-label="${l} subjects">${BANKS.filter((b) => b.level === l && !picks.includes(b.id)).map((b) => chip(b, false)).join("")}</div>`).join("")}</details>
      ${!picks.length ? `<p class="sub">Choose what you're sitting and Gradify plans 25 minutes of exam practice a day, starting with where you have most marks to win.</p>` : `
      <ul class="xp-papers">${papers.map(([b, p]) => `<li><b>${p ? p.days : "–"}</b><span>${p ? `days to ${esc(b.level)} ${esc(b.subject)} ${esc(p.name)}` : `No paper dates held for ${esc(b.level)} ${esc(b.subject)}`}</span></li>`).join("")}</ul>
      <ol class="xp-week">${plan.map((s, i) => `<li><time>${i === 0 ? "Today" : esc(nice(s.date))}</time>${session(s)}</li>`).join("")}</ol>
      <button type="button" class="btn btn-ghost btn-sm" data-add><span>Add this week to my calendar</span></button><p class="sub" role="status" data-said></p>`}
    </article>`;
    box.querySelector("[data-add]")?.addEventListener("click", async (e) => {
      e.currentTarget.disabled = true;
      const have = new Set((await store.listBlocks(plan[0].date, plan.at(-1).date)).map((b) => `${b.day}|${b.title}`));
      let added = 0;
      for (const s of plan) {
        const title = `${s.subject}: ${s.title}`.slice(0, 120);
        if (have.has(`${s.date}|${title}`)) continue;
        await store.saveBlock({ day: s.date, start_min: START, end_min: START + s.minutes, title, cal: "study" }); added++;
      }
      box.querySelector("[data-said]").textContent = added ? `Added ${added} session${added === 1 ? "" : "s"} at 5pm. Move them in your calendar below.` : "They're already in your calendar.";
    });
  };
  box.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-bank]"); if (!b) return;
    picks = picks.includes(b.dataset.bank) ? picks.filter((x) => x !== b.dataset.bank) : [...picks, b.dataset.bank];
    await savePicks(store, picks); await paint();
    box.querySelector(`[data-bank="${b.dataset.bank}"]`)?.focus();
  });
  await paint();
}

/** Today: the one exam session for today, once subjects are chosen. */
export async function mountExamToday(box, store) {
  const picks = await loadPicks(store);
  const { plan } = picks.length ? await build(store, picks, 1) : { plan: [] };
  box.innerHTML = `${css()}${plan[0] ? `<article class="panel glass xp xp-today"><span class="kicker">Today's exam practice</span>${session(plan[0])}</article>` : ""}${await todaySubjectsHtml(picks, store)}`;
}
