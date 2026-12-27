// Fitness › Training › Saved: workouts you keep, organised in folders (Push, Legs, Travel …). A saved workout is a
// list of exercises with sets, reps and a starting weight; Start opens the live logger with it filled in. Folders and
// workouts sync with the account in learner.fitness.folders, like the rest of the Fitness settings.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { toast } from "../../ui/feedback.js";
import { openModal, askText, confirmDestructive } from "../../ui/overlay.js";
import { wireAccordion } from "../../ui/disclosure.js";
import { EXERCISES } from "../../sport/exercises.js";

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`);
export const foldersOf = (ctx) => (Array.isArray(ctx.fit.folders) ? ctx.fit.folders : []);
const clean = (exs) => (exs || []).filter((e) => EXERCISES[e.id]).map((e) => ({ id: e.id, sets: Math.max(1, Math.min(10, Number(e.sets) || 3)), reps: typeof e.reps === "number" ? e.reps : parseInt(e.reps, 10) || 8, kg: Number(e.kg) > 0 ? Number(e.kg) : null }));

/** Exercises for a saved workout from a day of logged sets: one entry per exercise, in the order done. */
export function fromLogged(w) {
  const by = new Map();
  for (const s of w.sets || []) { if (!EXERCISES[s.exercise]) continue; const e = by.get(s.exercise) || { id: s.exercise, sets: 0, reps: Number(s.reps) || 8, kg: Number(s.load_kg) || null }; e.sets++; by.set(s.exercise, e); }
  return [...by.values()];
}

/** Ask which folder (or a new one) and what to call it, then save. after() runs once saved. */
export function saveWorkoutSheet(ctx, { name = "", exercises = [] }, after = () => {}) {
  const exs = clean(exercises); if (!exs.length) return toast("There's nothing in that workout to save.");
  const fs = foldersOf(ctx);
  const m = openModal({ title: "Save workout", size: "sm", body: `<form class="fp-form" data-sv>
    <label>Name<input name="name" required maxlength="60" value="${esc(name)}" placeholder="e.g. Push day A"></label>
    <label>Folder<select name="folder">${fs.map((f) => `<option value="${esc(f.id)}">${esc(f.name)}</option>`).join("")}<option value="">New folder…</option></select></label>
    <label data-nf ${fs.length ? "hidden" : ""}>New folder name<input name="newf" maxlength="40" placeholder="e.g. Push, Pull, Legs"></label>
    <p class="fp-note">${exs.length} exercise${exs.length === 1 ? "" : "s"}: ${esc(exs.slice(0, 3).map((e) => EXERCISES[e.id].name).join(", "))}${exs.length > 3 ? "…" : ""}</p></form>`,
  actions: [{ label: "Cancel" }, { label: "Save", primary: true, run: () => { m.box.querySelector("[data-sv]").requestSubmit(); return false; } }] });
  const form = m.box.querySelector("[data-sv]"), nf = form.querySelector("[data-nf]");
  form.folder.addEventListener("change", () => { nf.hidden = form.folder.value !== ""; });
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(form)), list = foldersOf(ctx).map((x) => ({ ...x, items: [...x.items] }));
    let folder = list.find((x) => x.id === f.folder);
    if (!folder) { const n = (f.newf || "").trim(); if (!n) return toast("Give the new folder a name."); folder = { id: uid(), name: n, items: [] }; list.push(folder); }
    folder.items.push({ id: uid(), name: f.name.trim(), exercises: exs });
    await ctx.saveFit({ folders: list }); haptic("tap"); m.close(); toast(`Saved to ${folder.name}.`); after();
  });
}

const DOODLES = ["dumbbell", "kettlebell", "barbell", "plate", "bottle", "sneaker", "stopwatch", "towel", "bicep", "chalk"];
const OPEN = "fp-fopen";
const openSet = () => { try { return new Set(JSON.parse(sessionStorage.getItem(OPEN) || "[]")); } catch { return new Set(); } };
const stats = (f) => ({ n: f.items.length, sets: f.items.reduce((a, it) => a + it.exercises.reduce((b, e) => b + e.sets, 0), 0) });

/** The folders as they stand on a glass shelf, two to a row (the same look as the course syllabus). Each folder opens
 *  a panel under its shelf listing the saved workouts. manage: show rename/delete (the Saved tab); otherwise just Start. */
export function shelfHtml(fs, { manage = false } = {}) {
  const open = openSet(), per = 2, shelves = [];
  const cells = fs.map((f, i) => {
    const st = stats(f), isOpen = open.has(f.id), pid = `fx-${f.id}`;
    const folder = `<div class="fx-folder fx-c${[0, 1, 4, 2, 5, 3][i % 6]}${isOpen ? " open" : ""}" data-folder="${esc(f.id)}"><button type="button" class="fx-fsum" aria-expanded="${isOpen}" aria-controls="${pid}" data-fopen="${esc(f.id)}"><span class="fx-fback" aria-hidden="true"></span><span class="fx-fpaper" aria-hidden="true"></span>
      <span class="fx-ffront"><i class="fx-dd" style="--m:var(--dd-${DOODLES[i % DOODLES.length]})" aria-hidden="true"></i><span class="fx-fhead"><b>${esc(f.name)}</b></span>
      <span class="fx-fmeta"><small>${st.n} workout${st.n === 1 ? "" : "s"}${st.sets ? ` · ${st.sets} sets` : ""}</small><span class="fx-fbtn" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></span></span></span></button></div>`;
    const panel = `<section class="fx-panel fx-c${[0, 1, 4, 2, 5, 3][i % 6]}" id="${pid}" data-panel="${esc(f.id)}" aria-label="${esc(f.name)}"${isOpen ? "" : " hidden"}><header><b>${esc(f.name)}</b><small>${st.n}</small><button type="button" class="fx-close" data-fopen="${esc(f.id)}" aria-label="Close ${esc(f.name)}">&times;</button></header>
      ${f.items.length ? `<ul class="fx-sheets">${f.items.map((it, k) => `<li class="fx-sheet" style="--tilt:${k % 2 ? .5 : -.5}deg"><span class="fx-clip" aria-hidden="true"></span><div class="fx-sh-head"><b>${esc(it.name)}</b><small>${it.exercises.length} exercises · ${it.exercises.reduce((a, e) => a + e.sets, 0)} sets</small></div>
        <ol class="fx-lines">${it.exercises.slice(0, 5).map((e) => `<li><span>${esc(EXERCISES[e.id]?.name || e.id)}</span><em>${e.sets} × ${e.reps}${e.kg ? ` · ${e.kg} kg` : ""}</em></li>`).join("")}${it.exercises.length > 5 ? `<li class="more"><span>+ ${it.exercises.length - 5} more</span></li>` : ""}</ol>
        <span class="fp-saved-act"><button type="button" class="fp-mini fx-go" data-start="${esc(f.id)}:${esc(it.id)}">Start</button>${manage ? `<button type="button" class="fp-mini" data-mv="${esc(f.id)}:${esc(it.id)}" aria-label="Move ${esc(it.name)} to another folder">Move</button><button type="button" class="fp-mini" data-rmi="${esc(f.id)}:${esc(it.id)}" aria-label="Delete ${esc(it.name)}">Delete</button>` : ""}</span></li>`).join("")}</ul>` : `<p class="fp-note">Empty. Save today's workout or a finished session here.</p>`}
      ${manage ? `<p class="fp-row2"><button type="button" class="fp-mini" data-ren="${esc(f.id)}">Rename folder</button><button type="button" class="fp-mini" data-rmf="${esc(f.id)}">Delete folder</button></p>` : ""}</section>`;
    return { folder, panel };
  });
  for (let i = 0; i < cells.length; i += per) { const m = cells.slice(i, i + per); shelves.push(`<div class="fx-shelf"><div class="fx-shelfrow">${m.map((x) => x.folder).join("")}</div><div class="fx-plank" aria-hidden="true"></div>${m.map((x) => x.panel).join("")}</div>`); }
  return `<div class="fx-shelves">${shelves.join("")}</div>`;
}
/** Folders open and close without redrawing; which are open is remembered for the visit. */
export function wireShelf(host) {
  host.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fopen]"); if (!b) return;
    const id = b.dataset.fopen, set = openSet(), folder = host.querySelector(`.fx-folder[data-folder="${CSS.escape(id)}"]`), panel = host.querySelector(`[data-panel="${CSS.escape(id)}"]`);
    if (!folder || !panel) return;
    const now = !set.has(id); now ? set.add(id) : set.delete(id);
    sessionStorage.setItem(OPEN, JSON.stringify([...set])); folder.classList.toggle("open", now); panel.hidden = !now; folder.querySelector(".fx-fsum").setAttribute("aria-expanded", now);
    haptic("tap");
  });
}

export function drawSaved(host, ctx, { begin, again }) {
  const draw = () => {
    const fs = foldersOf(ctx), n = fs.reduce((a, f) => a + f.items.length, 0);
    host.innerHTML = `<section class="fp-card" data-dd="clipboard" data-tone="sky"><div class="fp-split"><div><span class="fp-kicker">Saved workouts</span><p class="fp-note">${n ? `${n} workout${n === 1 ? "" : "s"} in ${fs.length} folder${fs.length === 1 ? "" : "s"}` : "Keep the sessions you repeat, in folders."}</p></div><button type="button" class="btn btn-ghost pp-btn" data-newf>New folder</button></div></section>
      ${fs.length ? shelfHtml(fs, { manage: true }) : `<section class="fp-card fx-empty" data-dd="chalk"><b>No folders yet</b><p class="fp-note">Make one, then save a workout into it from Today or History: Push, Pull, Legs, Travel, Home.</p></section>`}`;
  };
  const save = (list) => ctx.saveFit({ folders: list }).then(draw);
  const find = (s) => { const [fid, iid] = s.split(":"), f = foldersOf(ctx).find((x) => x.id === fid); return { f, it: f?.items.find((x) => x.id === iid) }; };
  host.addEventListener("click", async (e) => {
    const t = e.target, b = (a) => t.closest(`[${a}]`)?.getAttribute(a), list = () => foldersOf(ctx).map((x) => ({ ...x, items: [...x.items] }));
    if (t.closest("[data-newf]")) { const name = await askText({ title: "New folder", label: "Folder name", placeholder: "e.g. Push, Pull, Legs" }); if (name) { await save([...list(), { id: uid(), name: name.slice(0, 40), items: [] }]); haptic("tap"); } return; }
    if (b("data-start")) { const { it } = find(b("data-start")); if (it) begin({ title: it.name, exercises: it.exercises }); return; }
    if (b("data-ren")) { const f = foldersOf(ctx).find((x) => x.id === b("data-ren")), name = await askText({ title: "Rename folder", label: "Folder name", value: f.name }); if (name) await save(list().map((x) => (x.id === f.id ? { ...x, name: name.slice(0, 40) } : x))); return; }
    if (b("data-rmf")) { const f = foldersOf(ctx).find((x) => x.id === b("data-rmf")); if (await confirmDestructive({ title: `Delete “${f.name}”?`, body: f.items.length ? `The ${f.items.length} saved workout${f.items.length === 1 ? "" : "s"} in it go too. Your logged workouts are not affected.` : "It's empty.", confirm: "Delete folder" })) await save(list().filter((x) => x.id !== f.id)); return; }
    if (b("data-rmi")) { const { f, it } = find(b("data-rmi")); if (it && await confirmDestructive({ title: `Delete “${it.name}”?`, body: "Your logged workouts are not affected.", confirm: "Delete" })) await save(list().map((x) => (x.id === f.id ? { ...x, items: x.items.filter((i) => i.id !== it.id) } : x))); return; }
    if (b("data-mv")) {
      const { f, it } = find(b("data-mv")), others = foldersOf(ctx).filter((x) => x.id !== f.id); if (!others.length) return toast("Make another folder first.");
      const m = openModal({ title: `Move “${it.name}”`, size: "sm", body: `<ul class="fp-lib">${others.map((o) => `<li><button type="button" data-to="${esc(o.id)}"><b>${esc(o.name)}</b></button></li>`).join("")}</ul>` });
      m.box.addEventListener("click", async (ev) => { const to = ev.target.closest("[data-to]")?.dataset.to; if (!to) return; m.close(); await save(list().map((x) => (x.id === f.id ? { ...x, items: x.items.filter((i) => i.id !== it.id) } : x.id === to ? { ...x, items: [...x.items, it] } : x))); });
    }
  });
  wireShelf(host);
  draw();
}
