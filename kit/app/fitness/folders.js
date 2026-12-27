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

export function drawSaved(host, ctx, { begin, again }) {
  const draw = () => {
    const fs = foldersOf(ctx), n = fs.reduce((a, f) => a + f.items.length, 0);
    host.innerHTML = `<section class="fp-card"><div class="fp-split"><div><span class="fp-kicker">Saved workouts</span><p class="fp-note">${n ? `${n} workout${n === 1 ? "" : "s"} in ${fs.length} folder${fs.length === 1 ? "" : "s"}` : "Keep the sessions you repeat, in folders."}</p></div><button type="button" class="btn btn-ghost pp-btn" data-newf>New folder</button></div>
      ${fs.length ? `<div class="fp-accs">${fs.map((f) => `<details class="gx-acc fp-acc" data-acc="folder-${esc(f.id)}"><summary><span>${esc(f.name)}</span><small>${f.items.length}</small></summary><div class="fp-acc-body">
        ${f.items.length ? `<ul class="fp-saved">${f.items.map((it) => `<li><div><b>${esc(it.name)}</b><small>${it.exercises.length} exercises · ${it.exercises.reduce((a, e) => a + e.sets, 0)} sets</small><small class="fp-names">${esc(it.exercises.map((e) => EXERCISES[e.id]?.name).filter(Boolean).join(" · "))}</small></div>
          <span class="fp-saved-act"><button type="button" class="fp-mini go" data-start="${esc(f.id)}:${esc(it.id)}">Start</button><button type="button" class="fp-mini" data-mv="${esc(f.id)}:${esc(it.id)}" aria-label="Move ${esc(it.name)} to another folder">Move</button><button type="button" class="fp-mini" data-rmi="${esc(f.id)}:${esc(it.id)}" aria-label="Delete ${esc(it.name)}">Delete</button></span></li>`).join("")}</ul>` : `<p class="fp-note">Empty. Save today's workout or a finished session here.</p>`}
        <p class="fp-row2"><button type="button" class="fp-mini" data-ren="${esc(f.id)}">Rename folder</button><button type="button" class="fp-mini" data-rmf="${esc(f.id)}">Delete folder</button></p></div></details>`).join("")}</div>`
      : `<div class="gx-empty compact"><b>No folders yet</b><span>Make one, then save a workout into it from Today or History.</span></div>`}</section>`;
    wireAccordion(host, { scope: "fitness", key: "folders" });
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
  draw();
}
