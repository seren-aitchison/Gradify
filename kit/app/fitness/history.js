// Fitness › History: every logged workout, newest first, and the recovery resets. Open a workout in Training to edit it.
import { esc } from "../../core/text.js";
import { EXERCISES } from "../../sport/exercises.js";
import { totals } from "../../sport/stats.js";
import { dayLabel, kg1 } from "./ui.js";

export async function drawHistory(root, ctx) {
  const ws = [...ctx.workouts].sort((a, b) => b.date.localeCompare(a.date)), tot = totals(ctx.workouts);
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10), resets = (ctx.fit.done || []).filter((d) => d.slice(0, 10) >= weekAgo).length;
  root.innerHTML = `<section class="fp-card" data-dd="trophy" data-tone="gold"><span class="fp-kicker">History</span>
      <div class="fp-split"><div class="fp-stat"><b>${ws.length}</b><span>Workouts</span></div><div class="fp-stat"><b>${tot?.sets ?? 0}</b><span>Sets</span></div><div class="fp-stat"><b>${resets}</b><span>Resets this week</span></div></div></section>
    ${ws.length ? `<ul class="fp-hist">${ws.slice(0, 80).map((w) => {
      const vol = (w.sets || []).reduce((a, s) => a + (Number(s.reps) || 0) * (Number(s.load_kg) || 0), 0), names = [...new Set((w.sets || []).map((s) => EXERCISES[s.exercise]?.name).filter(Boolean))];
      return `<li><div><b>${esc(w.name || names.slice(0, 2).join(", ") || "Workout")}</b><small>${esc(dayLabel(Date.parse(w.date)))} · ${(w.sets || []).length} sets${vol ? ` · ${kg1(Math.round(vol))} kg lifted` : ""}</small></div></li>`;
    }).join("")}</ul><a class="btn btn-ghost" href="#/fitness/training">Edit or save workouts in Training</a>`
      : `<section class="fp-card"><h2>Nothing logged yet</h2><p class="fp-note">Workouts you log in Training appear here.</p><a class="btn btn-primary" href="#/fitness/training">Log a workout</a></section>`}`;
}
