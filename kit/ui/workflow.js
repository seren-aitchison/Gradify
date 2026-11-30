// Pathways on the page (docs/WORKFLOWS.md): the logic is kit/learning/workflow.js.
//
//   flowSignal(ev)                    any tool says what was just done; the matching step of a live pathway completes
//   pathwayDialog(ctx, o)             choose a pathway for this lesson, reorder or change its steps, start or schedule it
//   mountPathwayBar(o)                the live pathway, one line, on every course page and in the app: where you are,
//                                     Go to the step (or Done when you're on it), and a menu (steps, skip, edit,
//                                     schedule, pause, leave). Nothing else is ever in the way.
//   pathwaysPanel(el, o)              Today: pathways to carry on, how finished ones went (before → after), do again,
//                                     and one-tap starts for what you're studying
//
// Pathways are kept on this device (gradify.flows), like study sessions, and follow every tab of it.
import { esc, ensureStyles } from "./store.js";
import { uiIcon as ic } from "./icons.js";
import { openModal } from "./overlay.js";
import { toast } from "./feedback.js";
import { STEPS, TEMPLATES, templateOf, startFlow, current, progress, hrefOf, signal, markDone, skip, move, removeStep, addStep, pause, resume, leave, duplicate, outcome, schedulePlan, listFlows, trimFlows, withIds, stepOf } from "../learning/workflow.js";

const KEY = "gradify.flows", EVT = "gradify:flows";
// a copy in memory for when storage is off or full: the pathway then lasts as long as the page
let memory = null;
export function flows() { if (memory) return memory.map(withIds); try { return JSON.parse(localStorage.getItem(KEY) || "[]").map(withIds); } catch { return []; } }
function saveFlows(list) {
  const kept = trimFlows(list);
  try { localStorage.setItem(KEY, JSON.stringify(kept)); memory = null; } catch { memory = kept; }
  dispatchEvent(new CustomEvent(EVT));
}
const update = (id, fn) => { const all = flows(), i = all.findIndex((f) => f.id === id); if (i < 0) return null; all[i] = fn(all[i]); saveFlows(all); return all[i]; };
/**
 * Pathways belong to whoever made them on this device: when a different account (or no account, after one) is
 * here, the last one's pathways and hand-off go, even if they never pressed Sign out (an expired session, say).
 */
export function bindPathways(userId) {
  const OWNER = "gradify.flows.owner";
  let was = null; try { was = localStorage.getItem(OWNER); } catch { /* storage off */ }
  const changed = Boolean(was && was !== (userId || ""));
  if (changed) clearPathways();
  try { if (userId) localStorage.setItem(OWNER, userId); else localStorage.removeItem(OWNER); } catch { /* storage off */ }
  return changed;
}
/** on sign-out: this device's pathways and any lesson hand-off go, so the next person on a shared browser sees none */
export function clearPathways() {
  memory = null;
  for (const k of [KEY, "gradify.createCtx"]) { try { localStorage.removeItem(k); } catch { /* storage off */ } }
  try { sessionStorage.removeItem("gradify.tools.pick"); } catch { /* storage off */ }
  dispatchEvent(new CustomEvent(EVT));
}
export const onFlows = (f) => {
  const h = () => f(), st = (e) => { if (e.key === KEY) h(); };
  addEventListener(EVT, h); addEventListener("storage", st);
  return () => { removeEventListener(EVT, h); removeEventListener("storage", st); };
};
/** the pathway on show: the live one changed most recently */
export const activeFlow = () => listFlows(flows()).live.find((f) => f.status === "active") || null;
const pct = (x) => `${Math.round(x * 100)}%`;
const stepName = (k) => STEPS[k]?.label || k;

/** something was done: every live pathway it belongs to moves on, and the learner is told what's next (once) */
export function flowSignal(ev) {
  const all = flows(); let moved = null; const done = [];
  const next = all.map((f) => {
    if (f.status !== "active" && f.status !== "paused") return f;
    const g = signal(f, ev); if (g !== f) { moved = g; if (g.status === "done") done.push(g); } return g;
  });
  if (!moved) return;
  saveFlows(next);
  const i = current(moved);
  if (moved.status === "done") {
    const o = outcome(moved);
    toast({ html: `${ic("check")} <b>${esc(moved.title)}</b> complete${o.change != null ? `: ${pct(o.before)} → ${pct(o.after)}` : ""}.` }, { tone: "ok", key: "flow" });
  } else if (i >= 0) {
    const k = moved.steps[i].k;
    toast({ html: `${ic("check")} ${esc(stepName(ev.k))} done. Next: <b>${esc(stepName(k))}</b>` }, { key: "flow", action: { label: "Go", run: () => go(hrefOf(k, moved.ctx)) } });
  }
  // one event can finish more than one pathway: each one finished goes in the notification centre
  for (const d of done) {
    const o = outcome(d);
    import("./inbox.js").then((m) => m.notify({ kind: "pathway", key: `pathway:${d.id}`, title: `Pathway complete: ${d.title}`, body: o.change != null ? `${pct(o.before)} → ${pct(o.after)}.` : "Every step done.", href: `${d.ctx.app || "/app.html"}#/today` }, { pop: false })).catch(() => {});
  }
}
const go = (href) => { const u = new URL(href, location.href); if (u.pathname === location.pathname) location.hash = u.hash; else location.href = u.href; };

/** start a pathway and go to its first step */
export function startPathway(tid, ctx, { steps = null, open = true } = {}) {
  const f = startFlow(tid, ctx, { steps });
  // another pathway already live for this lesson is paused, not deleted: its steps and scores wait on Today
  const same = (x) => x.status === "active" && x.ctx.lesson && x.ctx.lesson === ctx.lesson && x.ctx.coursePath === ctx.coursePath;
  saveFlows([f, ...flows().map((x) => (same(x) ? pause(x) : x))]);
  if (open) go(hrefOf(f.steps[0].k, f.ctx));
  return f;
}

// ---------- choosing a pathway ----------
const stepRows = (steps, { edit = false, flow = null } = {}) => `<ol class="wf-steps">${steps.map((s, i) => {
  const k = s.k || s, st = STEPS[k], on = flow && current(flow) === i;
  return `<li class="wf-step${s.done ? " done" : ""}${s.skipped ? " skipped" : ""}${on ? " on" : ""}"><span class="wf-ic">${ic(s.done ? "check" : st.icon)}</span><span class="wf-st"><b>${esc(st.label)}</b><small>${esc(s.skipped ? "Skipped" : s.done && typeof s.score === "number" ? `Done · ${pct(s.score)}` : s.done ? "Done" : st.verb)}</small></span>
    ${edit ? `<span class="wf-ed"><button type="button" class="wf-mini" data-up="${i}" aria-label="Move ${esc(st.label)} earlier" ${i ? "" : "disabled"}>${ic("up")}</button><button type="button" class="wf-mini wf-down" data-down="${i}" aria-label="Move ${esc(st.label)} later" ${i < steps.length - 1 ? "" : "disabled"}>${ic("up")}</button><button type="button" class="wf-mini" data-rm="${i}" aria-label="Remove ${esc(st.label)}" ${steps.length > 1 ? "" : "disabled"}>${ic("close")}</button></span>` : ""}</li>`;
}).join("")}</ol>`;
const addRow = () => `<label class="wf-add"><span>Add a step</span><select data-add><option value="">Choose…</option>${Object.entries(STEPS).map(([k, s]) => `<option value="${k}">${esc(s.label)}</option>`).join("")}</select></label>`;

/**
 * Choose a pathway for this lesson (ctx), see its steps, change their order, then start it now or put it in the plan.
 * o: { store: () => Promise<store> (to schedule), edit: an existing pathway's id (Edit steps) }
 */
export function pathwayDialog(ctx, o = {}) {
  ensureStyles();
  const existing = o.edit ? flows().find((f) => f.id === o.edit) : null;
  // each step keeps its id through the dialog, so saving keeps progress made elsewhere while it was open
  let tid = existing?.tid || o.tid || "master", steps = existing ? existing.steps.map((s) => ({ ...s })) : templateOf(tid).steps.map((k) => ({ k }));
  const m = openModal({ title: existing ? "Edit the steps" : `A pathway for ${ctx.lessonTitle || ctx.topic || "this lesson"}`, body: `<div class="wf-dlg">
      ${existing ? "" : `<p class="sub">Gradify suggests the next step as you go, and ticks steps off when you do them, in any tool. Change the order, skip a step or leave whenever you like: nothing is lost.</p>
      <div class="wf-tpls" role="radiogroup" aria-label="Pathways">${TEMPLATES.map((t) => `<label class="wf-tpl"><input type="radio" name="tpl" value="${t.id}" ${t.id === tid ? "checked" : ""}><span><b>${esc(t.name)}</b><small>${esc(t.line)}</small></span></label>`).join("")}</div>`}
      <div class="wf-box"></div>${addRow()}</div>`,
    actions: existing ? [{ label: "Cancel" }, { label: "Save the steps", primary: true, run: () => { update(existing.id, (f) => savedSteps(f, steps)); toast("Steps saved.", { key: "flow" }); } }]
      : [{ label: "Cancel" }, ...(o.store ? [{ label: "Schedule it", run: () => { const f = startPathway(tid, ctx, { steps: steps.map((s) => s.k), open: false }); schedulePathway(f, o.store); } }] : []), { label: "Start now", primary: true, run: () => { startPathway(tid, ctx, { steps: steps.map((s) => s.k) }); } }] });
  const box = m.box.querySelector(".wf-box"), paint = () => { box.innerHTML = stepRows(steps, { edit: true }); };
  paint();
  m.box.addEventListener("change", (e) => {
    if (e.target.name === "tpl") { tid = e.target.value; steps = templateOf(tid).steps.map((k) => ({ k })); paint(); }
    if (e.target.matches("[data-add]") && e.target.value) { steps.push({ k: e.target.value }); e.target.value = ""; paint(); }
  });
  m.box.addEventListener("click", (e) => {
    const up = e.target.closest("[data-up]"), dn = e.target.closest("[data-down]"), rm = e.target.closest("[data-rm]");
    const f = { steps };
    if (up) steps = move(f, +up.dataset.up, -1).steps; else if (dn) steps = move(f, +dn.dataset.down, 1).steps; else if (rm) steps = removeStep(f, +rm.dataset.rm).steps; else return;
    paint();
  });
  return m;
}

/**
 * The edited steps on the stored pathway: a step's progress is the stored one (a step done in another tab while the
 * dialog was open stays done), and the pathway finishes, or opens again, by what's left.
 */
function savedSteps(f, edited, now = Date.now()) {
  // matched by id, never by position: a step reordered in another tab keeps its own progress
  const stored = new Map(f.steps.map((s) => [s.id, s]));
  const steps = edited.map((s) => {
    const st = s.id && stored.get(s.id);
    return st ? { ...st, skipped: s.skipped || st.skipped } : { ...stepOf(s.k), done: Boolean(s.done), skipped: Boolean(s.skipped) };
  });
  // plan bookings are step ids too, so they follow their steps; a step that's gone takes its booking with it
  const kept = new Set(steps.map((s) => s.id)), booked = (f.booked || []).filter((id) => kept.has(id));
  const p = progress({ steps }), next = { ...f, steps, booked, t: now };
  if (p.finished && f.status !== "left") { next.status = "done"; next.doneAt = f.doneAt || now; }
  else if (!p.finished && f.status === "done") { next.status = "active"; delete next.doneAt; }
  return next;
}

/** the steps left, in the plan on spaced days (6pm, one after another), linked back to the pathway */
const scheduling = new Set();
export async function schedulePathway(flow, store) {
  // one at a time for each pathway: a second tap while the first is saving adds nothing twice
  if (scheduling.has(flow.id)) return;
  scheduling.add(flow.id);
  try {
    const s = await store(), today = new Date(), day0 = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const at = {};
    // each step's block is recorded on the pathway once it's saved, so trying again after a failure adds no copies
    // (by step id, so an edit made meanwhile can't move a booking onto another step)
    flow = withIds(flow);
    const left = flow.steps.filter((st) => !st.done && !st.skipped).map((st) => st.id);
    const plan = schedulePlan(flow, day0);
    for (let n = 0; n < plan.length; n++) {
      const b = plan[n], i = left[n];
      const start = 18 * 60 + (at[b.day] || 0); at[b.day] = (at[b.day] || 0) + b.minutes + 5;
      // the step is reserved in shared storage before its block is saved, so another tab sees it taken; the
      // reservation is released if the save fails (one held over ten minutes, by a tab that closed, is abandoned)
      let mine = false;
      update(flow.id, (f) => {
        const held = f.holding?.[i], live = held && Date.now() - held < 600e3;
        if (!f.steps.some((st) => st.id === i) || (f.booked || []).includes(i) || live) return f;
        mine = true; return { ...f, holding: { ...(f.holding || {}), [i]: Date.now() } };
      });
      if (!mine) continue;
      const release = (booked) => update(flow.id, (f) => { const h = { ...(f.holding || {}) }; delete h[i]; return { ...f, holding: h, ...(booked ? { booked: [...new Set([...(f.booked || []), i])] } : {}) }; });
      // and the write is idempotent: if the plan already has this step's block (a save whose answer was lost, or
      // another tab that got there first), it's recorded as booked instead of being added again
      const title = `${stepName(b.k)}: ${flow.ctx.lessonTitle || flow.title}`;
      try {
        const there = (await s.listBlocks(b.day, b.day)).some((x) => x.title === title && !x.done);
        if (!there) await s.saveBlock({ day: b.day, start_min: start, end_min: start + b.minutes, title, cal: "study" });
      } catch (e) { release(false); throw e; }
      release(true);
    }
    update(flow.id, (f) => ({ ...f, scheduled: Date.now() }));
    toast({ html: `${ic("calendar")} <b>${esc(flow.title)}</b> is in your plan, spaced over the next few days.` }, { tone: "ok", key: "flow", action: { label: "See the plan", run: () => go(`${flow.ctx.app || "/app.html"}#/plan`) } });
  } catch { toast("Couldn't add it to your plan just now. Try again in a moment.", { tone: "warn", key: "flow" }); }
  finally { scheduling.delete(flow.id); }
}

// ---------- the bar ----------
/**
 * The live pathway, on one line at the bottom of every page: its name, the step it's on, Go (or Done, on the step's
 * own page), and a menu. o: { store } (for Schedule). Returns { stop }.
 */
export function mountPathwayBar(o = {}) {
  ensureStyles();
  const bar = document.createElement("div"); bar.className = "wf-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Your pathway"); bar.hidden = true;
  document.body.append(bar);
  let open = false;
  // on the step's own page: the same path and route (a making step's ?create= must match too, or Go would never open the tool)
  const here = (href) => {
    const u = new URL(href, location.href), [want, q] = u.hash.split("?"), [is, iq] = (location.hash || "#/").split("?");
    return u.pathname === location.pathname && is.startsWith(want) && (!q || new URLSearchParams(q).get("create") == null || new URLSearchParams(iq || "").get("create") === new URLSearchParams(q).get("create"));
  };
  const paint = () => {
    const f = activeFlow(); bar.hidden = !f; document.documentElement.classList.toggle("has-wf", Boolean(f));
    if (!f) return;
    const i = current(f), p = progress(f), k = f.steps[i]?.k, href = k ? hrefOf(k, f.ctx) : "";
    bar.innerHTML = `<button type="button" class="wf-main" data-wf-toggle aria-expanded="${open}"><span class="wf-ring" style="--p:${p.pct}" aria-hidden="true"></span><span class="wf-t"><small>${esc(f.title)}</small><b>${p.done + 1 > p.total ? "All done" : `${i + 1} of ${p.total} · ${esc(stepName(k))}`}</b></span></button>
      ${k ? (here(href) ? `<button type="button" class="wf-go" data-wf-done>${ic("check")}<span>Done</span></button>` : `<a class="wf-go" href="${esc(href)}">${ic("right")}<span>Go</span></a>`) : ""}
      <button type="button" class="wf-x" data-wf-pause aria-label="Pause the pathway (nothing is lost)" title="Pause: pick it up later from Today">${ic("close")}</button>
      <div class="wf-panel" ${open ? "" : "hidden"}>${stepRows(f.steps, { flow: f })}
        <p class="wf-acts"><button type="button" class="gx-link" data-wf-skip ${k ? "" : "disabled"}>Skip this step</button><button type="button" class="gx-link" data-wf-edit>Edit the steps</button>${o.store ? `<button type="button" class="gx-link" data-wf-sched>Schedule the rest</button>` : ""}<button type="button" class="gx-link" data-wf-leave>Leave the pathway</button></p></div>`;
  };
  bar.addEventListener("click", (e) => {
    const f = activeFlow(); if (!f) return;
    if (e.target.closest("[data-wf-toggle]")) { open = !open; paint(); return; }
    if (e.target.closest("[data-wf-done]")) { update(f.id, (x) => markDone(x, current(x))); return; }
    if (e.target.closest("[data-wf-skip]")) { update(f.id, (x) => skip(x)); return; }
    if (e.target.closest("[data-wf-edit]")) { pathwayDialog(f.ctx, { edit: f.id }); return; }
    if (e.target.closest("[data-wf-sched]")) { schedulePathway(f, o.store); return; }
    if (e.target.closest("[data-wf-pause]")) { update(f.id, pause); toast({ html: `Paused <b>${esc(f.title)}</b>. Pick it up from Today, where you left off.` }, { key: "flow", undo: () => update(f.id, resume) }); return; }
    if (e.target.closest("[data-wf-leave]")) { update(f.id, leave); toast({ html: `Left <b>${esc(f.title)}</b>. What you did is kept.` }, { key: "flow", undo: () => update(f.id, resume) }); }
  });
  const stop1 = onFlows(paint);
  addEventListener("hashchange", paint);
  paint();
  return { stop() { stop1(); removeEventListener("hashchange", paint); bar.remove(); document.documentElement.classList.remove("has-wf"); }, paint };
}

// ---------- Today ----------
/**
 * Pathways on Today: those to carry on, the last few finished with their outcome and "Do again", and one-tap starts
 * for the lesson the learner was last in. o: { here: ctx for the last lesson, or null; store }
 */
export function pathwaysPanel(el, o = {}) {
  ensureStyles();
  const paint = () => {
    const { live, finished } = listFlows(flows());
    if (!live.length && !finished.length && !o.here) { el.innerHTML = ""; return; }
    const liveRow = (f) => { const p = progress(f), i = current(f), k = f.steps[i]?.k; return `<li class="wf-row"><span class="wf-ring" style="--p:${p.pct}" aria-hidden="true"></span><span class="wf-t"><b>${esc(f.title)}</b><small>${f.status === "paused" ? "Paused · " : ""}${p.done} of ${p.total} done${k ? ` · next: ${esc(stepName(k))}` : ""}</small></span>${k ? `<a class="btn btn-primary lg btn-sm" href="${esc(hrefOf(k, f.ctx))}" data-resume="${esc(f.id)}"><span>${f.status === "paused" ? "Carry on" : "Go"}</span></a>` : ""}</li>`; };
    const doneRow = (f) => { const o2 = outcome(f); return `<li class="wf-row"><span class="wf-ic wf-ok">${ic("check")}</span><span class="wf-t"><b>${esc(f.title)}</b><small>${o2.change != null ? `${pct(o2.before)} → ${pct(o2.after)} ${o2.change > 0 ? "· improved" : o2.change < 0 ? "· worth another go" : "· held steady"}` : "Finished"}</small></span><button type="button" class="btn btn-ghost lg btn-sm" data-again="${esc(f.id)}"><span>Do again</span></button></li>`; };
    el.innerHTML = `<article class="panel glass wf-today" aria-labelledby="wf-h"><div class="panel-head"><div><h3 id="wf-h">Pathways</h3><p class="sub">One learning goal, step by step across Gradify. Optional: skip, reorder or pause whenever you like.</p></div></div>
      ${live.length ? `<ul class="wf-list">${live.map(liveRow).join("")}</ul>` : ""}
      ${o.here ? `<div class="wf-quick"><span class="sub">For <b>${esc(o.here.lessonTitle)}</b>:</span>${TEMPLATES.map((t) => `<button type="button" class="chip" data-quick="${t.id}">${esc(t.name)}</button>`).join("")}</div>` : ""}
      ${finished.length ? `<h4 class="wf-h4">Finished</h4><ul class="wf-list">${finished.map(doneRow).join("")}</ul>` : ""}</article>`;
  };
  el.addEventListener("click", (e) => {
    const r = e.target.closest("[data-resume]"); if (r) { update(r.dataset.resume, resume); return; }
    const a = e.target.closest("[data-again]");
    if (a) { const f = flows().find((x) => x.id === a.dataset.again); if (f) { const g = duplicate(f); saveFlows([g, ...flows()]); go(hrefOf(g.steps[0].k, g.ctx)); } return; }
    const q = e.target.closest("[data-quick]"); if (q && o.here) pathwayDialog(o.here, { tid: q.dataset.quick, store: o.store });
  });
  const stop = onFlows(paint); paint();
  return { stop };
}
