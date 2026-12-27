// Fitness › Home: today's brief. Everything on it comes from the learner's own logs and check-ins; with no data it says
// so and shows how to start, rather than a made-up example.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { toast } from "../../ui/feedback.js";
import { wireAccordion } from "../../ui/disclosure.js";
import { workoutsThisWeek, strength30 } from "../../sport/ranks.js";
import { streakWeeks, athleteRank, totals, records } from "../../sport/stats.js";
import { readiness, todaysPlan, insights, KIT_NAMES } from "../../sport/coach.js";
import { today, tag, acc, pct, bar, kg1 } from "./ui.js";
import { weightGoal } from "../../sport/ranks.js";
import { muscleWeekly } from "../../sport/stats.js";
import { targets, dayTotals, remaining } from "../../sport/nutrition.js";
import { weightTrend } from "../../sport/stats.js";
import { figure, FIGURE_MUSCLES } from "./figure.js";
import { MUSCLES } from "../../sport/exercises.js";

const ring = (score) => `<span class="fp-ring2" style="--p:${score}" role="img" aria-label="Readiness ${score} out of 100"><b>${score}</b><small>Readiness</small></span>`;

const greeting = () => { const h = new Date().getHours(); return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; };
const dial = (f, inner, big = false) => `<span class="fh-dial${big ? " big" : ""}" style="--p:${Math.round(Math.max(0, Math.min(1, f)) * 100)}">${inner}</span>`;
const ASKS = ["What should I eat tonight?", "What should I train next?", "Why did my lifts stall?"];

export async function drawHome(root, ctx, { go }) {
  const draw = () => {
    const w = ctx.workouts, d = ctx.fit.daily?.[today()] || {}, n = new Set(w.map((x) => x.date)).size;
    const r = readiness(w, ctx.checkins, d), wk = workoutsThisWeek(w, ctx.fit.target), minutes = ctx.fit.minutes || 45, kit = ctx.fit.kit || "gym";
    const plan = todaysPlan(w, { checkins: ctx.checkins, minutes, kit, focus: ctx.fit.goal ? ({ glutes: "gluteal", shoulders: "deltoid" })[ctx.fit.goal] : null });
    const ins = insights(w, ctx.checkins).slice(0, 3), s30 = strength30(w), weeksRun = streakWeeks(w, 1), tot = totals(w);
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    const wg = weightGoal(ctx.fit.weight), kgNow = weightTrend(ctx.fit.weight?.log).points.at(-1)?.kg ?? (Number(ctx.fit.profile?.kg) || null);
    const T = ctx.fit.profile && kgNow ? targets(ctx.fit.profile, kgNow) : null, eaten = dayTotals(ctx.food.log, today()), left = remaining(T, eaten);
    const mw = muscleWeekly(w), sets = Object.fromEntries(FIGURE_MUSCLES.map((k) => [k, Math.round((mw[k]?.weekly || 0) * 10) / 10]));
    const mlist = FIGURE_MUSCLES.filter((k) => sets[k] > 0).sort((a, b) => sets[b] - sets[a]);
    const goalFrac = wg.progress != null ? wg.progress : wk.target ? Math.min(1, wk.done / wk.target) : 0;
    root.innerHTML = `<div class="fh">
      <p class="fh-date">${esc(date.toUpperCase())}</p><h2 class="fh-hi">${greeting()}</h2>
      <form class="fh-ask" data-hask><span aria-hidden="true">✦</span><input name="q" type="text" placeholder="Ask your coach anything…" aria-label="Ask your coach" autocomplete="off" maxlength="400"></form>
      <p class="fh-chips">${ASKS.map((q) => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join("")}</p>
      <section class="fh-card inv fh-goal">${dial(goalFrac, `<b>${Math.round(goalFrac * 100)}%</b><small>${wg.progress != null ? "to your goal" : "of this week"}</small>`, true)}
        <div><h3>${wg.progress != null ? (wg.progress >= 1 ? "Goal reached" : `${kg1(Math.abs(wg.kg - wg.goal))} kg to go`) : `${wk.done} of ${wk.target} workouts`}</h3>
        <p>${wg.progress != null ? `You're at ${kg1(wg.kg)} kg, aiming for ${kg1(wg.goal)} kg.` : "Set a weight goal in Progress and this ring tracks it. Until then it counts this week's workouts."}</p>
        <p class="fh-sm">${weeksRun} week${weeksRun === 1 ? "" : "s"} in a row · ${esc(r.label)} ${tag("estimated")}</p></div>
        <details class="fh-more"><summary>See more info</summary><ul>${r.basis.map((b) => `<li>${esc(b)}</li>`).join("")}</ul><p>A starting estimate from your recent training load and your check-in. Not a medical measure.</p></details></section>
      <section class="fh-card inv fh-work"><span class="fh-k">TODAY'S WORKOUT ${tag("calculated")}</span>
        ${!plan ? `<h3>No session to suggest</h3><p class="fh-sm">Try a different equipment setting in Training.</p>` : plan.rest ? `<h3>${esc(plan.title)}</h3><p class="fh-sm">${esc(plan.why[0])}</p>` : `<h3>${esc(plan.title)}</h3><p class="fh-sm">${plan.exercises.length} exercises · ~${plan.minutes} min · ${esc(KIT_NAMES[kit])}</p>
        <ol>${plan.exercises.slice(0, 4).map((e) => `<li><span>${esc(e.name)}</span><small>${e.sets} × ${e.reps}${e.kg ? ` · ${e.kg} kg` : ""}</small></li>`).join("")}</ol>
        <button type="button" class="fh-go" data-start><span>Start workout</span><span aria-hidden="true">→</span></button>`}</section>
      <section class="fh-card fh-cal"><span class="fh-k">CALORIES LEFT ${tag("estimated")}</span>${T ? `<div class="fh-calrow"><div><b>${Math.max(0, left.kcal).toLocaleString()}</b><small>of ${T.kcal.toLocaleString()} today</small>
        <span class="fh-k">PROTEIN LEFT</span><b class="s">${Math.max(0, left.p)} g</b><small>of ${T.protein} g</small></div>${dial(T.kcal ? Math.min(1, eaten.kcal / T.kcal) : 0, "", true)}</div>
        <div class="fh-mac"><span>Carbs · ${Math.max(0, left.c)} g left${bar(T.carbs ? Math.min(1, eaten.c / T.carbs) : 0)}</span><span>Fat · ${Math.max(0, left.f)} g left${bar(T.fat ? Math.min(1, eaten.f / T.fat) : 0)}</span></div>
        <a class="fp-link" href="#/fitness/nutrition">Log food →</a>` : `<p class="fh-sm">Add your height, age and goal and Gradify works out your calories and protein.</p><a class="fp-link" href="#/fitness/nutrition">Set my targets →</a>`}</section>
      <section class="fh-card fh-met"><div class="fh-tabs"><button type="button" class="on" data-fv="front">Front</button><button type="button" data-fv="back">Back</button></div>
        <span class="fh-k">HARD SETS THIS WEEK ${tag("calculated")}</span>
        <div class="fh-body"><div data-fig>${figure("front", sets)}</div>
        ${mlist.length ? `<ul class="fh-sets">${mlist.map((k) => `<li><span>${esc(MUSCLES[k].name)}</span><b>${sets[k]}</b></li>`).join("")}</ul>` : `<p class="fh-sm">Log a workout and the muscles you train light up here.</p>`}</div>
        <p class="fh-sm">Every set counts for its main muscle; helper muscles count as half a set. Shading is a picture of logged training, not a measure of muscle size.</p>
        <a class="fp-link" href="#/fitness/progress">Open the 3D body →</a></section>
      </div>
      ${n === 0 ? `<section class="fp-card fp-empty"><h2>Log your first workout</h2><p>Your readiness, ranks and recommendations are all worked out from what you log. It takes a minute.</p><a class="btn btn-primary pp-btn" href="#/fitness/training">Start a workout</a></section>` : ""}
      ${ins.length ? `<section class="fp-card"><span class="fp-kicker">What your logs say</span><ul class="fp-ins">${ins.map((i) => `<li class="k-${i.kind}"><span>${esc(i.text)}</span>${tag(i.basis)}</li>`).join("")}</ul><a class="fp-link" href="#/fitness/coach">Ask the coach about this →</a></section>` : n >= 1 && n < 3 ? `<section class="fp-card"><p class="fp-note">Log ${3 - n} more workout${3 - n === 1 ? "" : "s"} and the coach can start spotting patterns.</p></section>` : ""}
      <div class="fp-accs">${acc("checkin", "How are you today?", `<form class="fp-form" data-checkin>
          <p class="fp-note">Optional. Gradify has no wearable to read yet, so what you enter here is what readiness uses.</p>
          <fieldset class="fp-rate"><legend>Fatigue</legend>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="fatigue" value="${v}" ${Number(d.fatigue) === v ? "checked" : ""}><span>${v}</span></label>`).join("")}<small>1 fresh · 5 wiped out</small></fieldset>
          <label>Sleep last night (hours)<input name="sleep_h" type="number" inputmode="decimal" step="0.1" min="0" max="16" value="${d.sleep_h ?? ""}"></label>
          <button class="btn btn-ghost pp-btn" type="submit">Save</button></form>`, { meta: d.fatigue || d.sleep_h ? "saved" : "" })}
        ${acc("readiness", "How readiness is worked out", `<ul class="fp-why">${r.basis.map((b) => `<li>${esc(b)}</li>`).join("")}</ul><p class="fp-note">A starting estimate from your recent training load, plus anything you enter above. It isn't a medical measure, and it isn't WHOOP: no heart-rate or sleep data is read.</p>`)}
        ${acc("month", "Your numbers", `<ul class="fp-rl"><li><span>Workouts, all time</span><b>${tot.workouts}</b></li><li><span>Rank</span><b>${esc(athleteRank(tot.workouts).rank)}</b></li><li><span>Strength, 30 days</span><b>${s30.change != null ? pct(s30.change) : "–"}</b></li><li><span>New records, 30 days</span><b>${records(w, Date.now(), 30).recent.length}</b></li></ul>`)}</div>`;
    wireAccordion(root, { scope: "fitness", key: "home" });
    const askGo = (q) => { if (q) sessionStorage.setItem("fp-q", q); go("coach"); };
    root.querySelector("[data-hask]")?.addEventListener("submit", (e) => { e.preventDefault(); askGo(new FormData(e.target).get("q").toString().trim()); });
    root.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => askGo(b.dataset.q)));
    root.querySelectorAll("[data-fv]").forEach((b) => b.addEventListener("click", () => { root.querySelectorAll("[data-fv]").forEach((x) => x.classList.toggle("on", x === b)); root.querySelector("[data-fig]").innerHTML = figure(b.dataset.fv, sets); }));
    root.querySelector("[data-start]")?.addEventListener("click", () => { sessionStorage.setItem("fp-start", JSON.stringify(plan)); haptic("start"); go("training"); });
    root.querySelector("[data-checkin]")?.addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), row = {};
      if (f.get("fatigue")) row.fatigue = Number(f.get("fatigue")); if (Number(f.get("sleep_h")) > 0) row.sleep_h = Number(f.get("sleep_h"));
      await ctx.saveFit({ daily: { ...(ctx.fit.daily || {}), [today()]: row } }); toast("Saved."); draw();
    });
  };
  draw();
}
