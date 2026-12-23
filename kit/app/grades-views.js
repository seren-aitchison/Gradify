// Grade tracker (#/grades): each subject with where you are, where you are aiming, a short history and one kind next step
// (kit/learning/grades.js). Kept on this device; nothing is sent anywhere.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic } from "../native/bridge.js";
import { SCALES, cleanSubject, addSubject, removeSubject, logGrade, current, share, trend, suggestion } from "../learning/grades.js";

const KEY = "gradify.grades";
const STYLE = `<style>
.gt .gt-card{display:grid;gap:10px;padding:16px;margin-top:12px;border-radius:20px}.gt .gt-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.gt .gt-top h3{margin:0;font-size:18px}
.gt .gt-bar{height:14px;border-radius:9px;background:var(--line-strong);overflow:hidden}.gt .gt-bar i{display:block;height:100%;border-radius:9px;background:var(--g-accent,#4f6bff);transition:width .5s ease}
.gt .gt-nums{display:flex;justify-content:space-between;font-size:15px}.gt .gt-nums b{font-size:22px}.gt .gt-goal{color:var(--g-accent,#4f6bff)}
.gt .gt-tip{margin:0;padding:12px 14px;border-radius:14px;background:var(--inset,rgba(127,127,127,.1));font-size:14px;line-height:1.45}
.gt .gt-chips{display:flex;gap:6px;flex-wrap:wrap}.gt .gt-chip{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:inherit;font-size:16px;font-weight:600}
.gt .gt-hist{display:flex;gap:8px;overflow-x:auto;padding:2px 0}.gt .gt-hist span{flex:0 0 auto;padding:6px 10px;border-radius:12px;border:1px solid var(--line);font-size:13px}
.gt dialog{border:0;border-radius:24px 24px 0 0;padding:20px;width:min(520px,100%);max-width:100%;margin:auto auto 0;background:var(--bg);color:var(--fg)}.gt dialog::backdrop{background:rgba(0,0,0,.45)}
.gt .field{display:grid;gap:6px;margin:10px 0}.gt input,.gt select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:inherit;font-size:16px}
</style>`;
const ARROW = { up: "Up from last time", down: "Down from last time. One result is one result", same: "Same as last time" };

export function renderGrades(view) {
  let list = (readJson(KEY, []) || []).map((s) => cleanSubject(s)).filter(Boolean);
  const save = () => writeJson(KEY, list);
  const chips = (s, attr) => SCALES[s.scale].grades.map((g) => `<button type="button" class="gt-chip" ${attr}="${esc(g)}">${esc(g)}</button>`).join("");
  const draw = () => {
    view.innerHTML = `${STYLE}<section class="sup lg-page gt" aria-labelledby="gt-h"><header class="sup-head"><a class="sup-back" href="#/progress" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("trend")}Grade tracker</span><h2 id="gt-h">Where you are, where you're aiming</h2><p class="sub">Log a mock, a past paper or teacher feedback. Kept on this device.</p></header>
      ${list.length ? list.map((s) => { const c = current(s), sh = share(s), tr = trend(s); return `<article class="panel glass gt-card" data-id="${esc(s.id)}">
        <div class="gt-top"><h3>${esc(s.name)}</h3><button type="button" class="icon-btn" data-del aria-label="Remove ${esc(s.name)}">${icon("x")}</button></div>
        <div class="gt-bar" role="img" aria-label="${sh == null ? "No grade logged yet" : `${Math.round(sh * 100)} percent of the way to your goal`}"><i style="width:${Math.round((sh ?? 0) * 100)}%"></i></div>
        <div class="gt-nums"><span>Current <b>${c ?? "–"}</b></span><span class="gt-goal">Goal <b>${s.goal ?? "–"}</b></span></div>
        ${tr ? `<p class="sub">${ARROW[tr]}</p>` : ""}
        <p class="gt-tip">${esc(suggestion(s))}</p>
        <span class="sub">Log a grade</span><div class="gt-chips" role="group" aria-label="Log a grade for ${esc(s.name)}">${chips(s, "data-log")}</div>
        ${s.history.length ? `<div class="gt-hist" aria-label="History">${[...s.history].reverse().map((h) => `<span>${esc(h.grade)} · ${new Date(h.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>`).join("")}</div>` : ""}</article>`; }).join("")
        : `<article class="panel glass gt-card"><p>No subjects yet. Add one, pick the grade you are aiming for, and log your first result.</p></article>`}
      <p style="text-align:center;margin:16px 0"><button type="button" class="btn btn-primary pp-btn" id="gt-add">Add a subject</button></p>
      <dialog id="gt-dlg"><form method="dialog" id="gt-form"><h3>Add a subject</h3>
        <label class="field"><span>Subject</span><input name="name" required maxlength="60" placeholder="e.g. Business Studies" autocomplete="off"></label>
        <label class="field"><span>Scale</span><select name="scale">${Object.entries(SCALES).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join("")}</select></label>
        <label class="field"><span>Goal grade</span><select name="goal"></select></label>
        <label class="field"><span>Exam date (optional)</span><input name="exam" type="date"></label>
        <p style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px"><button type="button" class="btn btn-ghost pp-btn" data-close>Cancel</button><button class="btn btn-primary pp-btn" value="ok">Add</button></p></form></dialog></section>`;
    const dlg = view.querySelector("#gt-dlg"), form = view.querySelector("#gt-form"), scaleEl = form.elements.scale, goalEl = form.elements.goal;
    const fillGoals = () => { goalEl.innerHTML = `<option value="">No goal yet</option>${SCALES[scaleEl.value].grades.map((g) => `<option>${esc(g)}</option>`).join("")}`; };
    fillGoals(); scaleEl.addEventListener("change", fillGoals);
    view.querySelector("#gt-add").onclick = () => dlg.showModal();
    view.querySelector("[data-close]").onclick = () => dlg.close();
    form.addEventListener("submit", () => { const d = Object.fromEntries(new FormData(form)); list = addSubject(list, d); save(); haptic("tap"); draw(); });
    view.querySelectorAll(".gt-card[data-id]").forEach((card) => {
      const id = card.dataset.id;
      card.querySelectorAll("[data-log]").forEach((b) => (b.onclick = () => { list = logGrade(list, id, b.dataset.log); save(); haptic("correct"); draw(); }));
      card.querySelector("[data-del]").onclick = () => { list = removeSubject(list, id); save(); draw(); };
    });
  };
  draw();
}
