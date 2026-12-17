// Fitness › Home: today's brief. Everything on it comes from the learner's own logs and check-ins; with no data it says
// so and shows how to start, rather than a made-up example.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { toast } from "../../ui/feedback.js";
import { wireAccordion } from "../../ui/disclosure.js";
import { workoutsThisWeek, strength30 } from "../../sport/ranks.js";
import { streakWeeks, athleteRank, totals, records } from "../../sport/stats.js";
import { readiness, todaysPlan, insights, KIT_NAMES } from "../../sport/coach.js";
import { today, tag, acc, pct } from "./ui.js";

const ring = (score) => `<span class="fp-ring2" style="--p:${score}" role="img" aria-label="Readiness ${score} out of 100"><b>${score}</b><small>Readiness</small></span>`;

export async function drawHome(root, ctx, { go }) {
  const draw = () => {
    const w = ctx.workouts, d = ctx.fit.daily?.[today()] || {}, n = new Set(w.map((x) => x.date)).size;
    const r = readiness(w, ctx.checkins, d), wk = workoutsThisWeek(w, ctx.fit.target), minutes = ctx.fit.minutes || 45, kit = ctx.fit.kit || "gym";
    const plan = todaysPlan(w, { checkins: ctx.checkins, minutes, kit, focus: ctx.fit.goal ? ({ glutes: "gluteal", shoulders: "deltoid" })[ctx.fit.goal] : null });
    const ins = insights(w, ctx.checkins).slice(0, 3), s30 = strength30(w), weeksRun = streakWeeks(w, 1), tot = totals(w);
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    root.innerHTML = `<p class="fp-date">${esc(date)}</p>
      <section class="fp-card fp-brief">${ring(r.score)}<div class="fp-briefgrid">
        <div class="fp-stat wide"><b>${esc(r.label)}</b><span>${tag("estimated")}</span></div>
        <div class="fp-stat"><b>${d.sleep_h ? `${d.sleep_h} h` : "–"}</b><span>Sleep</span></div>
        <div class="fp-stat"><b>${wk.done}/${wk.target}</b><span>Workouts</span></div>
        <div class="fp-stat"><b>${weeksRun}</b><span>Weeks in a row</span></div></div></section>
      ${n === 0 ? `<section class="fp-card fp-empty"><h2>Log your first workout</h2><p>Your readiness, ranks and recommendations are all worked out from what you log. It takes a minute.</p><a class="btn btn-primary pp-btn" href="#/fitness/training">Start a workout</a></section>` : ""}
      <section class="fp-card fp-today"><span class="fp-kicker">Today's recommendation ${tag("calculated")}</span>
        ${!plan ? `<h2>No session to suggest</h2><p class="fp-note">Try a different equipment setting in Training.</p>` : plan.rest ? `<h2>${esc(plan.title)}</h2><p>${esc(plan.why[0])}</p>` : `<h2>${esc(plan.title)}</h2>
        <p class="fp-sub">${plan.minutes} minutes · ${plan.exercises.length} exercises · ${esc(KIT_NAMES[kit])}</p>
        <ol class="fp-ex">${plan.exercises.slice(0, 5).map((e) => `<li><span>${esc(e.name)}</span><b>${e.sets}×${e.reps}${e.kg ? ` · ${e.kg} kg` : ""}</b></li>`).join("")}</ol>
        <ul class="fp-why">${plan.why.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="fp-row2"><button type="button" class="btn btn-primary pp-btn" data-start>Start workout</button><a class="btn btn-ghost pp-btn" href="#/fitness/training">Change it</a></p>`}</section>
      ${ins.length ? `<section class="fp-card"><span class="fp-kicker">What your logs say</span><ul class="fp-ins">${ins.map((i) => `<li class="k-${i.kind}"><span>${esc(i.text)}</span>${tag(i.basis)}</li>`).join("")}</ul><a class="fp-link" href="#/fitness/coach">Ask the coach about this →</a></section>` : n >= 1 && n < 3 ? `<section class="fp-card"><p class="fp-note">Log ${3 - n} more workout${3 - n === 1 ? "" : "s"} and the coach can start spotting patterns.</p></section>` : ""}
      <div class="fp-accs">${acc("checkin", "How are you today?", `<form class="fp-form" data-checkin>
          <p class="fp-note">Optional. Gradify has no wearable to read yet, so what you enter here is what readiness uses.</p>
          <fieldset class="fp-rate"><legend>Fatigue</legend>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="fatigue" value="${v}" ${Number(d.fatigue) === v ? "checked" : ""}><span>${v}</span></label>`).join("")}<small>1 fresh · 5 wiped out</small></fieldset>
          <label>Sleep last night (hours)<input name="sleep_h" type="number" inputmode="decimal" step="0.1" min="0" max="16" value="${d.sleep_h ?? ""}"></label>
          <button class="btn btn-ghost pp-btn" type="submit">Save</button></form>`, { meta: d.fatigue || d.sleep_h ? "saved" : "" })}
        ${acc("readiness", "How readiness is worked out", `<ul class="fp-why">${r.basis.map((b) => `<li>${esc(b)}</li>`).join("")}</ul><p class="fp-note">A starting estimate from your recent training load, plus anything you enter above. It isn't a medical measure, and it isn't WHOOP: no heart-rate or sleep data is read.</p>`)}
        ${acc("month", "Your numbers", `<ul class="fp-rl"><li><span>Workouts, all time</span><b>${tot.workouts}</b></li><li><span>Rank</span><b>${esc(athleteRank(tot.workouts).rank)}</b></li><li><span>Strength, 30 days</span><b>${s30.change != null ? pct(s30.change) : "–"}</b></li><li><span>New records, 30 days</span><b>${records(w, Date.now(), 30).recent.length}</b></li></ul>`)}</div>`;
    wireAccordion(root, { scope: "fitness", key: "home" });
    root.querySelector("[data-start]")?.addEventListener("click", () => { sessionStorage.setItem("fp-start", JSON.stringify(plan)); haptic("start"); go("training"); });
    root.querySelector("[data-checkin]")?.addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), row = {};
      if (f.get("fatigue")) row.fatigue = Number(f.get("fatigue")); if (Number(f.get("sleep_h")) > 0) row.sleep_h = Number(f.get("sleep_h"));
      await ctx.saveFit({ daily: { ...(ctx.fit.daily || {}), [today()]: row } }); toast("Saved."); draw();
    });
  };
  draw();
}
