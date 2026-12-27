// Past papers (#/papers): the boards' own pages, a timed sitting, and the marks you got (kit/learning/papers.js). Kept on this device.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic, keepAwake } from "../native/bridge.js";
import { BOARDS, LENGTHS, addResult, summary, clock } from "../learning/papers.js";

const KEY = "gradify.papers", BOARD = "gradify.papers.board";
const STYLE = `<style>
.pp2 .pp-chips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.pp2 .pp-chip{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:inherit}.pp2 .pp-chip[aria-pressed=true]{background:var(--g-accent,#4f6bff);border-color:transparent;color:#fff}
.pp2 .field{display:grid;gap:6px;margin:10px 0}.pp2 input{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:inherit;font-size:16px}
.pp2 .pp-clock{font-size:64px;font-weight:800;text-align:center;font-variant-numeric:tabular-nums;margin:18px 0}.pp2 .pp-row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
.pp2 .pp-bar{height:8px;border-radius:6px;background:var(--line-strong);overflow:hidden}.pp2 .pp-bar i{display:block;height:100%;background:var(--g-accent,#4f6bff)}
</style>`;
let tick = 0;

export function renderPapers(view) {
  clearInterval(tick);
  let board = readJson(BOARD, "aqa"), results = readJson(KEY, []) || [], len = 60;
  const save = () => writeJson(KEY, results);
  const home = () => {
    const sum = summary(results), b = BOARDS.find((x) => x.id === board) || BOARDS[0];
    view.innerHTML = `${STYLE}<section class="sup pp2 lg-page" aria-labelledby="pp-h"><header class="sup-head"><a class="sup-back" href="#/study" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("checklist")}Past papers</span><h2 id="pp-h">Sit one, see it move</h2><p class="sub">Download from your exam board, sit it here against the clock, then log your marks. Kept on this device.</p></header>
      <div class="panel glass"><h3>1. Get a paper</h3><div class="pp-chips" role="group" aria-label="Exam board">${BOARDS.map((x) => `<button type="button" class="pp-chip" data-board="${x.id}" aria-pressed="${x.id === b.id}">${esc(x.name)}</button>`).join("")}</div>
        <p><a class="btn btn-ghost pp-btn" href="${esc(b.url)}" target="_blank" rel="noopener">Open ${esc(b.name)} past papers</a></p></div>
      <form class="panel glass" id="pp-start"><h3>2. Sit it against the clock</h3>
        <label class="field"><span>Subject</span><input name="subject" required maxlength="60" placeholder="e.g. Business Studies" autocomplete="off" value="${esc(sum[0]?.subject ?? "")}"></label>
        <label class="field"><span>Paper (optional)</span><input name="name" maxlength="80" placeholder="e.g. Paper 1, June 2024" autocomplete="off"></label>
        <span class="sub">Time allowed</span><div class="pp-chips" role="group" aria-label="Time allowed">${LENGTHS.map((m) => `<button type="button" class="pp-chip" data-len="${m}" aria-pressed="${m === len}">${m} min</button>`).join("")}</div>
        <p style="text-align:center"><button class="btn btn-primary pp-btn">Start the clock</button></p></form>
      <div class="panel glass"><h3>Your results</h3>${sum.length ? sum.map((s) => `<div class="pp-row"><div style="flex:1"><b>${esc(s.subject)}</b><div class="pp-bar" role="img" aria-label="Latest ${s.last} percent"><i style="width:${s.last}%"></i></div><small class="sub">${s.count} paper${s.count === 1 ? "" : "s"} · best ${s.best}% · average ${s.avg}%${s.trend ? ` · ${s.trend === "up" ? "up on last time" : s.trend === "down" ? "down on last time, one paper is one paper" : "same as last time"}` : ""}</small></div><b>${s.last}%</b></div>`).join("") : `<p class="sub">Nothing yet. Your first paper will show here.</p>`}</div></section>`;
    view.querySelectorAll("[data-board]").forEach((x) => (x.onclick = () => { board = x.dataset.board; writeJson(BOARD, board); home(); }));
    view.querySelectorAll("[data-len]").forEach((x) => (x.onclick = () => { len = Number(x.dataset.len); view.querySelectorAll("[data-len]").forEach((y) => y.setAttribute("aria-pressed", String(y === x))); }));
    view.querySelector("#pp-start").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); sit(String(f.get("subject")), String(f.get("name")), len); });
  };
  const sit = (subject, name, mins) => {
    let end = Date.now() + mins * 60000, left = mins * 60, paused = false;
    view.innerHTML = `${STYLE}<section class="sup pp2 lg-page"><header class="sup-head"><span class="kicker">${icon("clock")}${esc(subject)}</span><h2>${esc(name || "Past paper")}</h2></header>
      <div class="panel glass"><div class="pp-clock" id="pp-c" role="timer">${clock(left)}</div><p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn btn-ghost pp-btn" id="pp-pause">Pause</button><button type="button" class="btn btn-primary pp-btn" id="pp-done">I'm done</button></p><p class="sub" style="text-align:center">The clock never stops you. Finish when you're ready.</p></div></section>`;
    keepAwake?.(true);
    const c = view.querySelector("#pp-c");
    const stop = () => { clearInterval(tick); keepAwake?.(false); };
    tick = setInterval(() => { if (paused) return; left = Math.max(0, Math.round((end - Date.now()) / 1000)); c.textContent = clock(left); if (!left) { clearInterval(tick); haptic("complete"); c.textContent = "Time"; } }, 500);
    view.querySelector("#pp-pause").onclick = (e) => { paused = !paused; if (paused) left = Math.max(0, Math.round((end - Date.now()) / 1000)); else end = Date.now() + left * 1000; e.currentTarget.textContent = paused ? "Resume" : "Pause"; };
    view.querySelector("#pp-done").onclick = () => { stop(); const spent = Math.round((mins * 60 - Math.max(0, Math.round((end - Date.now()) / 1000))) / 60); marks(subject, name, paused ? mins - Math.ceil(left / 60) : spent); };
    addEventListener("hashchange", stop, { once: true });
  };
  const marks = (subject, name, minutes) => {
    view.innerHTML = `${STYLE}<section class="sup pp2 lg-page"><header class="sup-head"><span class="kicker">${icon("checklist")}${esc(subject)}</span><h2>How many marks?</h2><p class="sub">Mark it with the board's mark scheme, then enter your total.</p></header>
      <form class="panel glass" id="pp-m"><label class="field"><span>Marks you got</span><input name="got" type="number" inputmode="numeric" min="0" step="1" required></label><label class="field"><span>Marks available</span><input name="total" type="number" inputmode="numeric" min="1" step="1" required></label>
      <p class="sub" id="pp-err" role="alert" hidden>Your marks can't be more than the marks available.</p><p style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn btn-ghost pp-btn" id="pp-skip">Skip</button><button class="btn btn-primary pp-btn">Save</button></p></form></section>`;
    view.querySelector("#pp-skip").onclick = home;
    view.querySelector("#pp-m").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const next = addResult(results, { subject, name, got: f.get("got"), total: f.get("total"), minutes }); if (next === results) { view.querySelector("#pp-err").hidden = false; return; } results = next; save(); haptic("correct"); home(); });
  };
  home();
}
