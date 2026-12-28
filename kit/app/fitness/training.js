// Fitness › Training: a live workout logger, programmes, the exercise library and history.
//
// The logger saves through the Body Intelligence store (kit/sport/body-store.js), so a workout logged here lights the 3D
// body, ranks, readiness and the coach straight away. Duration is kept in learner.fitness.durations (the store has no
// column for it). Previous performance, personal records and suggested weights all come from the learner's own log.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { openModal, confirmDestructive } from "../../ui/overlay.js";
import { toast } from "../../ui/feedback.js";
import { segmentedHtml, wireSegmented } from "../../ui/disclosure.js";
import { EXERCISES, MUSCLES } from "../../sport/exercises.js";
import { e1rm } from "../../sport/body-intel.js";
import { records, totals } from "../../sport/stats.js";
import { todaysPlan, suggestLoad, programme, equipmentOf, KIT_NAMES, GOALS } from "../../sport/coach.js";
import { today, tag, kg1, dayLabel } from "./ui.js";
import { programmeHtml } from "./coach.js";
import { drawSaved, saveWorkoutSheet, fromLogged } from "./folders.js";

const primary = (id) => Object.entries(EXERCISES[id].muscles).sort((a, b) => b[1] - a[1])[0][0];
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const lastSets = (workouts, id) => { for (const w of [...workouts].sort((a, b) => b.date.localeCompare(a.date))) { const s = (w.sets || []).filter((x) => x.exercise === id); if (s.length) return { date: w.date, sets: s }; } return null; };

// ---------- the live workout ----------
function openLogger(root, ctx, start, onDone) {
  const kit = ctx.fit.kit || "gym";
  const baseline = records(ctx.workouts).best;
  const S = { t0: Date.now(), name: start?.title || "", note: "", rest: null, restEnd: 0, prs: [], ex: [] };
  const addEx = (id, sets = 3, reps = 8, kg = null) => {
    const prev = lastSets(ctx.workouts, id), sug = EXERCISES[id].bodyweight ? null : suggestLoad(ctx.workouts, id, reps)?.kg ?? null;
    S.ex.push({ id, prev, sets: Array.from({ length: sets }, () => ({ kg: kg ?? sug ?? (prev?.sets[0]?.load_kg || ""), reps: prev?.sets[0]?.reps && !start ? prev.sets[0].reps : reps, rpe: "", done: false })) });
  };
  for (const e of start?.exercises || []) addEx(e.id, e.sets, typeof e.reps === "number" ? e.reps : parseInt(e.reps, 10) || 8, e.kg);
  const el = document.createElement("div"); el.className = "fp-logger"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Workout in progress");
  root.append(el); document.documentElement.classList.add("fp-logging");
  let tick = null;
  const close = () => { clearInterval(tick); el.remove(); document.documentElement.classList.remove("fp-logging"); };
  const exCard = (x, xi) => `<article class="fp-lex" data-xi="${xi}"><header><div><h3>${esc(EXERCISES[x.id].name)}</h3><small>${esc(equipmentOf(x.id))} · ${esc(MUSCLES[primary(x.id)].name)}</small></div><span><button type="button" class="fp-mini" data-swap="${xi}">Swap</button><button type="button" class="fp-mini" data-rm="${xi}" aria-label="Remove ${esc(EXERCISES[x.id].name)}">✕</button></span></header>
    <p class="fp-prev">${x.prev ? `Last time (${esc(dayLabel(Date.parse(x.prev.date)))}): ${x.prev.sets.map((s) => `${kg1(Number(s.load_kg) || 0)}×${s.reps}`).join(" · ")}` : "First time: no history yet"}</p>
    <div class="fp-sets">${x.sets.map((s, si) => `<div class="fp-set ${s.done ? "done" : ""}" data-si="${si}"><span class="n">${si + 1}</span>
      <label><span class="sr">kg</span><input data-f="kg" inputmode="decimal" type="number" step="0.5" min="0" max="1000" placeholder="${EXERCISES[x.id].bodyweight ? "BW" : "kg"}" value="${s.kg}"></label>
      <label><span class="sr">reps</span><input data-f="reps" inputmode="numeric" type="number" min="1" max="200" placeholder="reps" value="${s.reps}"></label>
      <label><span class="sr">RPE</span><select data-f="rpe" aria-label="RPE (effort out of 10)"><option value="">RPE</option>${[6, 7, 8, 9, 10].map((v) => `<option ${String(s.rpe) === String(v) ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <button type="button" class="fp-tick" data-done aria-pressed="${s.done}" aria-label="Mark set ${si + 1} done">✓</button></div>`).join("")}</div>
    <button type="button" class="fp-mini wide" data-addset="${xi}">+ Add set</button></article>`;
  // Focus view: one set at a time, large, for use mid-set. It drives the same list underneath (ticking a set here ticks it there),
  // so records, rest timers and saving all work as they do in the list.
  const flat = () => S.ex.flatMap((x, xi) => x.sets.map((s, si) => ({ x, xi, s, si })));
  const drawFocus = () => {
    const f = el.querySelector(".fp-focus"); if (!f || !S.focus) return;
    const all = flat(), i = all.findIndex((r) => !r.s.done), cur = all[i];
    if (!cur) { f.innerHTML = `<p class="fp-note">Every set is ticked. Add an exercise from the list, or finish the workout.</p>`; return; }
    const e = EXERCISES[cur.x.id], works = Object.entries(e.muscles).filter(([, w]) => w >= 0.5).map(([k]) => MUSCLES[k].name.toLowerCase()), next = all[i + 1];
    f.innerHTML = `<div class="fp-fprog" role="img" aria-label="${all.filter((r) => r.s.done).length} of ${all.length} sets done">${all.map((r) => `<i class="${r.s.done ? "on" : ""}${r === cur ? " cur" : ""}"></i>`).join("")}</div>
      <p class="fp-fkick">Move ${cur.xi + 1} of ${S.ex.length} · set ${cur.si + 1} of ${cur.x.sets.length}</p>
      <h2>${esc(e.name)}</h2><small>${esc(equipmentOf(cur.x.id))}</small>
      <div class="fp-fbig"><button type="button" class="fp-mini" data-fr="-1" aria-label="One fewer rep">−</button><b aria-live="polite">${Number(cur.s.reps) || 0}</b><button type="button" class="fp-mini" data-fr="1" aria-label="One more rep">+</button></div>
      <p class="fp-fsub">reps</p>
      <label class="fp-fkg"><span>${e.bodyweight ? "Added weight (kg)" : "Weight (kg)"}</span><input data-fkg type="number" inputmode="decimal" step="0.5" min="0" max="1000" value="${cur.s.kg}" placeholder="${e.bodyweight ? "BW" : "kg"}"></label>
      <p class="fp-fworks">Works ${esc(works.join(", ") || "the whole body")}.</p>
      ${next ? `<p class="fp-fnext"><b>Up next</b> ${esc(EXERCISES[next.x.id].name)} · ${Number(next.s.reps) || 0} reps</p>` : ""}
      <div class="fp-fact"><button type="button" class="btn btn-ghost pp-btn" data-fskip>Skip</button><button type="button" class="btn btn-primary pp-btn" data-flog>Log set · ${Number(cur.s.reps) || 0} reps</button></div>`;
  };
  const curSet = () => flat().find((r) => !r.s.done);
  const syncRow = (r, field) => { const inp = el.querySelector(`.fp-lex[data-xi="${r.xi}"] .fp-set[data-si="${r.si}"] [data-f="${field}"]`); if (inp) inp.value = r.s[field]; };
  const paint = () => {
    el.innerHTML = `<header class="fp-lbar"><button type="button" class="fp-mini" data-cancel>✕</button><div><b data-clock>0:00</b><small>${S.name ? esc(S.name) : "Workout"}</small></div><span class="fp-lend"><button type="button" class="fp-mini" data-focus aria-pressed="${Boolean(S.focus)}">${S.focus ? "List" : "Focus"}</button><button type="button" class="btn btn-primary pp-btn" data-finish>Finish</button></span></header>
      <div class="fp-lbody" ${S.focus ? "hidden" : ""}>${S.ex.map(exCard).join("") || `<p class="fp-note">Add your first exercise.</p>`}<button type="button" class="btn btn-ghost pp-btn wide" data-add>+ Add exercise</button>
      <label class="fp-form"><span class="fp-note">Notes</span><textarea data-note rows="2" maxlength="500" placeholder="How did it feel?">${esc(S.note)}</textarea></label></div>
      <div class="fp-focus" ${S.focus ? "" : "hidden"}></div>
      <div class="fp-rest" ${S.rest ? "" : "hidden"}><b data-rest>0:00</b><span>Rest</span><button type="button" class="fp-mini" data-rt="-15">−15s</button><button type="button" class="fp-mini" data-rt="15">+15s</button><button type="button" class="fp-mini" data-rt="0">Skip</button></div>`;
    clock(); drawFocus();
  };
  const clock = () => {
    const c = el.querySelector("[data-clock]"); if (c) c.textContent = mmss((Date.now() - S.t0) / 1000);
    const r = el.querySelector(".fp-rest"); if (!r) return;
    if (S.rest) { const left = Math.ceil((S.restEnd - Date.now()) / 1000); if (left <= 0) { S.rest = null; r.hidden = true; haptic("complete"); } else el.querySelector("[data-rest]").textContent = mmss(left); }
  };
  tick = setInterval(clock, 500);
  el.addEventListener("click", (e) => {
    const t = e.target; if (t.closest("[data-focus]")) { S.focus = !S.focus; return paint(); }
    const r = curSet(); if (!S.focus || !r) return;
    const fr = t.closest("[data-fr]"); if (fr) { r.s.reps = Math.min(200, Math.max(1, (Number(r.s.reps) || 0) + Number(fr.dataset.fr))); syncRow(r, "reps"); haptic("tap"); return drawFocus(); }
    if (t.closest("[data-fskip]")) { r.x.sets.splice(r.si, 1); if (!r.x.sets.length) S.ex.splice(r.xi, 1); return paint(); }
    if (t.closest("[data-flog]")) { el.querySelector(`.fp-lex[data-xi="${r.xi}"] .fp-set[data-si="${r.si}"] [data-done]`)?.click(); return drawFocus(); }
  });
  el.addEventListener("input", (e) => { if (!e.target.matches("[data-fkg]")) return; const r = curSet(); if (r) { r.s.kg = e.target.value; syncRow(r, "kg"); } });
  const pick = (title, after) => {
    const m = openModal({ title, size: "md", body: `<input class="fp-search" type="search" placeholder="Search exercises" aria-label="Search exercises" data-q><ul class="fp-lib" data-list></ul>`, actions: [{ label: "Close" }] });
    const list = m.box.querySelector("[data-list]"), q = m.box.querySelector("[data-q]");
    const draw = () => { const t = q.value.toLowerCase(); list.innerHTML = Object.entries(EXERCISES).filter(([id, x]) => !t || x.name.toLowerCase().includes(t) || MUSCLES[primary(id)].name.toLowerCase().includes(t)).map(([id, x]) => `<li><button type="button" data-id="${id}"><span>${esc(x.name)}</span><small>${esc(equipmentOf(id))} · ${esc(MUSCLES[primary(id)].name)}</small></button></li>`).join(""); };
    draw(); q.addEventListener("input", draw); list.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) { m.close(); after(b.dataset.id); } });
  };
  el.addEventListener("input", (e) => { const row = e.target.closest(".fp-set"), card = e.target.closest(".fp-lex"); if (row && e.target.dataset.f) S.ex[card.dataset.xi].sets[row.dataset.si][e.target.dataset.f] = e.target.value; if (e.target.matches("[data-note]")) S.note = e.target.value; });
  el.addEventListener("click", async (e) => {
    const t = e.target, card = t.closest(".fp-lex"), xi = card ? Number(card.dataset.xi) : null;
    if (t.closest("[data-done]")) {
      const row = t.closest(".fp-set"), s = S.ex[xi].sets[Number(row.dataset.si)], x = S.ex[xi];
      s.done = !s.done; row.classList.toggle("done", s.done); t.closest("[data-done]").setAttribute("aria-pressed", s.done);
      if (s.done) {
        haptic("tap"); const kg = Number(s.kg) || 0, reps = Number(s.reps) || 0, bw = EXERCISES[x.id].bodyweight && !kg, v = bw ? reps : e1rm(kg, reps), b = baseline[x.id]?.v, got = S.prs.find((p) => p.id === x.id);
        if (v && b && v > b + 1e-9 && (!got || v > got.v)) { if (got) got.v = v; else S.prs.push({ id: x.id, v, bw }); toast(`New personal record: ${EXERCISES[x.id].name}${bw ? ` ${reps} reps` : `, about ${Math.round(v)} kg estimated 1RM`}`); haptic("complete"); row.classList.add("pr"); }
        S.rest = true; S.restEnd = Date.now() + (Object.values(EXERCISES[x.id].muscles).filter((w) => w >= 0.5).length > 2 ? 120 : 75) * 1000; el.querySelector(".fp-rest").hidden = false;
      }
      return;
    }
    if (t.closest("[data-addset]")) { const x = S.ex[Number(t.closest("[data-addset]").dataset.addset)], l = x.sets.at(-1) || {}; x.sets.push({ kg: l.kg ?? "", reps: l.reps ?? 8, rpe: "", done: false }); return paint(); }
    if (t.closest("[data-rm]")) { S.ex.splice(Number(t.closest("[data-rm]").dataset.rm), 1); return paint(); }
    if (t.closest("[data-swap]")) {
      const i = Number(t.closest("[data-swap]").dataset.swap), cur = S.ex[i].id, mu = primary(cur);
      const alts = Object.keys(EXERCISES).filter((id) => id !== cur && primary(id) === mu && (ctx.fit.kit === "dumbbells" ? ["dumbbell", "bodyweight"].includes(equipmentOf(id)) : ctx.fit.kit === "bodyweight" ? equipmentOf(id) === "bodyweight" : true));
      const m = openModal({ title: `Swap ${EXERCISES[cur].name}`, size: "sm", body: alts.length ? `<p class="fp-note">Same main muscle (${esc(MUSCLES[mu].name)}):</p><ul class="fp-lib">${alts.map((id) => `<li><button type="button" data-id="${id}"><span>${esc(EXERCISES[id].name)}</span><small>${esc(equipmentOf(id))}</small></button></li>`).join("")}</ul>` : `<p class="fp-note">No other exercise for ${esc(MUSCLES[mu].name)} fits your equipment setting.</p>`, actions: [{ label: "Cancel" }] });
      m.box.addEventListener("click", (ev) => { const b = ev.target.closest("[data-id]"); if (!b) return; const n = S.ex[i].sets.length; S.ex.splice(i, 1); addEx(b.dataset.id, n); S.ex.splice(i, 0, S.ex.pop()); m.close(); paint(); });
      return;
    }
    if (t.closest("[data-add]")) return pick("Add exercise", (id) => { addEx(id); paint(); });
    const rt = t.closest("[data-rt]"); if (rt) { const d = Number(rt.dataset.rt); if (!d) { S.rest = null; el.querySelector(".fp-rest").hidden = true; } else S.restEnd += d * 1000; return; }
    if (t.closest("[data-cancel]")) { if (S.ex.some((x) => x.sets.some((s) => s.done)) && !(await confirmDestructive({ title: "Discard this workout?", body: "The sets you've ticked won't be saved.", confirm: "Discard workout" }))) return; return close(); }
    if (t.closest("[data-finish]")) {
      const sets = S.ex.flatMap((x) => x.sets.filter((s) => s.done && Number(s.reps) > 0).map((s) => ({ exercise: x.id, reps: Number(s.reps), load_kg: Number(s.kg) || 0, ...(s.rpe ? { rpe: Number(s.rpe) } : {}) })));
      if (!sets.length) return toast("Tick at least one set to save the workout.");
      const mins = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
      try {
        const row = await ctx.store.saveWorkout({ date: today(), name: S.name || null, sets, note: S.note || null });
        if (row?.id) await ctx.saveFit({ durations: { ...(ctx.fit.durations || {}), [row.id]: mins } });
        await ctx.reload();
      } catch (err) { console.error(err); return toast("Couldn't save the workout. Try again."); }
      clearInterval(tick); const vol = sets.reduce((a, s) => a + s.reps * s.load_kg, 0); haptic("complete");
      close();
      openModal({ title: "Workout saved", size: "sm", body: `<ul class="fp-rl"><li><span>Time</span><b>${mins} min</b></li><li><span>Sets</span><b>${sets.length}</b></li><li><span>Volume</span><b>${Math.round(vol).toLocaleString()} kg</b></li><li><span>Personal records</span><b>${S.prs.length}</b></li></ul>${S.prs.length ? `<ul class="fp-ins">${S.prs.map((p) => `<li class="k-progress"><span>${esc(EXERCISES[p.id].name)}: ${p.bw ? `${p.v} reps` : `about ${Math.round(p.v)} kg estimated 1RM`}</span></li>`).join("")}</ul>` : ""}<p class="fp-note">Your body, ranks and readiness have updated.</p>`, actions: [{ label: "Done", primary: true }] });
      onDone?.();
    }
  });
  paint();
}

// ---------- the tab ----------
export async function drawTraining(root, ctx, { go, root: shell }) {
  let view = sessionStorage.getItem("fp-view") || "today";
  const frame = () => {
    root.innerHTML = `<div class="fp-seg">${segmentedHtml("tv", [["today", "Today"], ["saved", "Saved"], ["programme", "Programme"], ["library", "Library"], ["history", "History"]], view, "Training")}</div><div class="fp-tv"></div>`;
    wireSegmented(root, (v) => { view = v; sessionStorage.setItem("fp-view", v); body(); });
    body();
  };
  const host = () => root.querySelector(".fp-tv");
  const begin = (plan) => openLogger(shell, ctx, plan, () => { frame(); });

  function saved_() { drawSaved(host(), ctx, { begin }); }
  function today_() {
    const minutes = ctx.fit.minutes || 45, kit = ctx.fit.kit || "gym", plan = todaysPlan(ctx.workouts, { checkins: ctx.checkins, minutes, kit, focus: ({ glutes: "gluteal", shoulders: "deltoid" })[ctx.fit.goal] || null });
    host().innerHTML = `<section class="fp-card fp-today" data-dd="barbell"><span class="fp-kicker">Today ${tag("calculated")}</span>
      <div class="fp-two"><label>Time<select data-min>${[20, 30, 45, 60, 90].map((m) => `<option value="${m}" ${m === minutes ? "selected" : ""}>${m} min</option>`).join("")}</select></label><label>Equipment<select data-kit>${Object.entries(KIT_NAMES).map(([k, n]) => `<option value="${k}" ${k === kit ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label></div>
      ${!plan ? `<p class="fp-note">No session fits that equipment.</p>` : plan.rest ? `<h2>${esc(plan.title)}</h2><p>${esc(plan.why[0])}</p>` : `<h2>${esc(plan.title)}</h2><ol class="fp-ex">${plan.exercises.map((e) => `<li><span>${esc(e.name)}<small>${esc(e.basis)}</small></span><b>${e.sets}×${e.reps}${e.kg ? ` · ${e.kg} kg` : ""}</b></li>`).join("")}</ol><ul class="fp-why">${plan.why.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`}
      <p class="fp-row2">${plan && !plan.rest ? `<button type="button" class="btn btn-primary pp-btn" data-go>Start this workout</button>` : ""}<button type="button" class="btn btn-ghost pp-btn" data-empty>Start an empty workout</button>${plan && !plan.rest ? `<button type="button" class="btn btn-ghost pp-btn" data-save>Save to a folder</button>` : ""}</p></section>`;
    host().querySelector("[data-save]")?.addEventListener("click", () => saveWorkoutSheet(ctx, { name: plan.title, exercises: plan.exercises }));
    host().querySelector("[data-go]")?.addEventListener("click", () => begin(plan));
    host().querySelector("[data-empty]").addEventListener("click", () => begin(null));
    host().addEventListener("change", async (e) => { if (e.target.matches("[data-min]")) { await ctx.saveFit({ minutes: Number(e.target.value) }); today_(); } if (e.target.matches("[data-kit]")) { await ctx.saveFit({ kit: e.target.value }); today_(); } }, { once: true });
  }
  function programme_() {
    const p = ctx.fit.programme, g = ctx.fit.pg || { goal: ctx.fit.goal || "muscle", days: 4, minutes: 60 };
    host().innerHTML = `${p ? `<section class="fp-card"><span class="fp-kicker">My programme</span>${programmeHtml(p)}<p class="fp-chips">${p.days.map((d, i) => `<button type="button" class="gx-chip" data-day="${i}">Start ${esc(d.name)}</button>`).join("")}</p></section>` : ""}
      <section class="fp-card"><span class="fp-kicker">${p ? "Make a new programme" : "Build a programme"}</span><form class="fp-form" data-pf>
        <label>Goal<select name="goal">${Object.entries(GOALS).map(([k, v]) => `<option value="${k}" ${k === g.goal ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
        <div class="fp-two"><label>Days a week<select name="days">${[2, 3, 4, 5, 6].map((d) => `<option ${d === g.days ? "selected" : ""}>${d}</option>`).join("")}</select></label><label>Session length<select name="minutes">${[30, 45, 60, 90].map((m) => `<option value="${m}" ${m === g.minutes ? "selected" : ""}>${m} min</option>`).join("")}</select></label></div>
        <label>Equipment<select name="kit">${Object.entries(KIT_NAMES).map(([k, n]) => `<option value="${k}" ${k === (ctx.fit.kit || "gym") ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
        <button class="btn btn-primary pp-btn" type="submit">Build it</button></form><div data-out></div></section>`;
    host().querySelector("[data-pf]").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), opts = { goal: f.get("goal"), days: Number(f.get("days")), minutes: Number(f.get("minutes")), kit: f.get("kit") };
      const np = programme(opts); await ctx.saveFit({ pg: { goal: opts.goal, days: opts.days, minutes: opts.minutes }, kit: opts.kit });
      const out = host().querySelector("[data-out]"); out.innerHTML = `${programmeHtml(np)}<p class="fp-row2"><button type="button" class="btn btn-ghost pp-btn" data-save>Save as my programme</button></p><p class="fp-note">Rule-based, from Gradify's exercise library. Not medical advice.</p>`;
      out.querySelector("[data-save]").onclick = async () => { await ctx.saveFit({ programme: np }); toast("Saved."); programme_(); };
    });
    host().addEventListener("click", (e) => {
      const d = e.target.closest("[data-day]"); if (!d) return; const day = p.days[Number(d.dataset.day)];
      begin({ title: day.name, exercises: day.exercises.map((x) => ({ id: x.id, sets: x.sets, reps: parseInt(x.reps, 10) || 10, kg: null })) });
    });
  }
  function library_() {
    const cats = [...new Set(Object.values(EXERCISES).map((x) => x.category))];
    host().innerHTML = `<input class="fp-search" type="search" placeholder="Search ${Object.keys(EXERCISES).length} exercises" aria-label="Search exercises" data-q><p class="fp-chips">${["All", ...cats].map((c, i) => `<button type="button" class="gx-chip" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("")}</p><ul class="fp-lib" data-list></ul>`;
    let cat = "All"; const q = host().querySelector("[data-q]"), list = host().querySelector("[data-list]");
    const draw = () => { const t = q.value.toLowerCase(); list.innerHTML = Object.entries(EXERCISES).filter(([id, x]) => (cat === "All" || x.category === cat) && (!t || x.name.toLowerCase().includes(t) || MUSCLES[primary(id)].name.toLowerCase().includes(t))).map(([id, x]) => `<li><button type="button" data-id="${id}"><span>${esc(x.name)}</span><small>${esc(equipmentOf(id))} · ${esc(MUSCLES[primary(id)].name)}</small></button></li>`).join("") || `<li class="fp-note">Nothing matches.</li>`; };
    draw(); q.addEventListener("input", draw);
    host().querySelector(".fp-chips").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (!b) return; cat = b.dataset.cat; host().querySelectorAll("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); });
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-id]"); if (!b) return; const id = b.dataset.id, x = EXERCISES[id], mus = Object.entries(x.muscles).sort((a, c) => c[1] - a[1]);
      const hist = lastSets(ctx.workouts, id), best = records(ctx.workouts).best[id], alts = Object.keys(EXERCISES).filter((o) => o !== id && primary(o) === primary(id)).slice(0, 4);
      const m = openModal({ title: x.name, size: "md", body: `<p class="fp-note">${esc(x.category)} · ${esc(equipmentOf(id))}${x.unilateral ? " · one side at a time" : ""}${x.bodyweight ? " · bodyweight" : ""}</p>
        <h4>Muscles worked</h4><ul class="fp-rl">${mus.map(([k, w]) => `<li><span>${esc(MUSCLES[k].name)}</span><b>${w >= 1 ? "Primary" : w >= 0.5 ? "Secondary" : "Stabiliser"}</b></li>`).join("")}</ul>
        <h4>Your history</h4>${best ? `<p>Best: about ${Math.round(best.v)}${best.metric === "reps" ? " reps" : " kg estimated 1RM"} (${esc(best.date)})</p>` : `<p class="fp-note">Not logged yet.</p>`}${hist ? `<p class="fp-note">Last time: ${hist.sets.map((s) => `${kg1(Number(s.load_kg) || 0)}×${s.reps}`).join(" · ")}</p>` : ""}
        ${alts.length ? `<h4>Alternatives</h4><p>${alts.map((o) => esc(EXERCISES[o].name)).join(", ")}</p>` : ""}<p class="fp-note">Which muscles an exercise loads is an educational model, not a measurement of anyone's muscle activation.</p>`,
      actions: [{ label: "Close" }, { label: "Do this now", primary: true, run: () => { setTimeout(() => begin({ title: x.name, exercises: [{ id, sets: 3, reps: 8, kg: null }] }), 0); } }] });
      return m;
    });
  }
  function history_() {
    const ws = [...ctx.workouts].sort((a, b) => b.date.localeCompare(a.date)), tot = totals(ctx.workouts);
    host().innerHTML = `${ws.length ? `<ul class="fp-hist">${ws.slice(0, 60).map((w) => { const vol = (w.sets || []).reduce((a, s) => a + (Number(s.reps) || 0) * (Number(s.load_kg) || 0), 0), names = [...new Set((w.sets || []).map((s) => EXERCISES[s.exercise]?.name).filter(Boolean))]; return `<li><div><b>${esc(w.name || names.slice(0, 2).join(", ") || "Workout")}</b><small>${esc(w.date)} · ${(w.sets || []).length} sets · ${Math.round(vol).toLocaleString()} kg${w.minutes ? ` · ${w.minutes} min` : ""}</small></div><span class="fp-saved-act"><button type="button" class="fp-mini" data-savew="${esc(w.id)}">Save</button><button type="button" class="fp-mini" data-del="${esc(w.id)}" aria-label="Delete the workout from ${esc(w.date)}">Delete</button></span></li>`; }).join("")}</ul><p class="fp-note">${tot.workouts} workouts in total.</p><button type="button" class="btn btn-ghost pp-btn" data-export>Download my workouts (JSON)</button>` : `<div class="gx-empty compact"><b>No workouts yet</b><span class="fp-note">Start one on the Today tab, or add past sessions on the <a href="/sportgradify/body.html">Body Intelligence page</a>.</span></div>`}`;
    host().addEventListener("click", async (e) => {
      const sv = e.target.closest("[data-savew]"); if (sv) { const w = ctx.workouts.find((x) => x.id === sv.dataset.savew); if (w) saveWorkoutSheet(ctx, { name: w.name || "", exercises: fromLogged(w) }); return; }
      const d = e.target.closest("[data-del]");
      if (d && await confirmDestructive({ title: "Delete this workout?", body: "It goes from your log for good, and your ranks and records update.", confirm: "Delete the workout" })) { await ctx.store.deleteWorkout(d.dataset.del); await ctx.reload(); history_(); toast("Deleted."); }
      if (e.target.closest("[data-export]")) { const blob = new Blob([JSON.stringify(await ctx.store.exportAll(), null, 2)], { type: "application/json" }), a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `gradify-workouts-${today()}.json` }); a.click(); URL.revokeObjectURL(a.href); }
    });
  }
  const body = () => { root.querySelector(".fp-tv").replaceWith(Object.assign(document.createElement("div"), { className: "fp-tv" })); return ({ today: today_, saved: saved_, programme: programme_, library: library_, history: history_ })[view](); };
  frame();
  const st = sessionStorage.getItem("fp-start");
  if (st) { sessionStorage.removeItem("fp-start"); try { begin(JSON.parse(st)); } catch { /* a stale plan: ignore it */ } }
  return () => { document.documentElement.classList.remove("fp-logging"); shell.querySelector(".fp-logger")?.remove(); };
}
