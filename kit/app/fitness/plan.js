// Fitness › Plan: your goal date, daily calories and macros, and your first week. Every number is worked out from what
// the learner has entered (weight, goal weight, profile, workouts a week) and labelled as calculated or estimated.
import { esc } from "../../core/text.js";
import { programme } from "../../sport/coach.js";
import { targets, DIET_GOALS } from "../../sport/nutrition.js";
import { weightTrend } from "../../sport/stats.js";
import { goalDate, firstWeek, RATES, maxRate } from "../../sport/plan.js";
import { tag, kg1, bar } from "./ui.js";

const DAY = new Intl.DateTimeFormat(undefined, { weekday: "short" }), LONG = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long", year: "numeric" });

export async function drawPlan(root, ctx) {
  const draw = () => {
    const w = ctx.fit.weight || {}, trend = weightTrend(w.log), kg = trend.points.at(-1)?.kg ?? (Number(ctx.fit.profile?.kg) || null), goal = Number(w.goal) || null;
    const rate = Number(ctx.fit.rate) || 0.5, perWeek = ctx.fit.target || 3, kit = ctx.fit.kit || "gym";
    const g = goalDate({ kg, goal, rate }), T = ctx.fit.profile && kg ? targets(ctx.fit.profile, kg) : null;
    const prog = programme({ goal: ctx.fit.goal || "muscle", days: perWeek, kit, minutes: ctx.fit.minutes || 45 }), week = firstWeek({ perWeek });
    let n = 0;
    const goalCard = g
      ? `<section class="fp-card fp-plangoal" data-dd="scale"><span class="fp-kicker">Your goal date ${tag("calculated")}</span><h2>${esc(LONG.format(g.date))}</h2>
          <p class="fp-sub">About when you reach ${kg1(goal)} kg, ${g.losing ? "losing" : "gaining"} ${kg1(g.rate)} kg a week from ${kg1(kg)} kg: ${g.kgToGo} kg is ${g.weeks} weeks at that pace.</p>
          <fieldset class="fp-pace"><legend>Pace, kg a week</legend>${RATES.filter((r) => r <= maxRate(kg, g.losing)).map((r) => `<label><input type="radio" name="rate" value="${r}" ${r === g.rate ? "checked" : ""}><span>${r}</span></label>`).join("")}</fieldset>
          <p class="fp-note">Weight moves unevenly from day to day, so treat the date as a guide and check it against your trend, not a promise.</p></section>`
      : `<section class="fp-card fp-empty" data-dd="scale"><h2>Set a goal weight</h2><p>Add today's weight and a goal weight and Gradify works out about when you'd get there, at a pace you choose.</p><button type="button" class="btn btn-primary pp-btn" data-weight>Add weight and goal</button></section>`;
    const foodCard = T
      ? `<section class="fp-card fp-planfood" data-dd="protein"><span class="fp-kicker">Food, every day ${tag("estimated")}</span><div class="fp-nbig"><b>${T.kcal.toLocaleString()}</b><span>kcal</span></div>
          <div class="fp-macros">${[["Protein", T.protein, "p"], ["Carbs", T.carbs, "c"], ["Fat", T.fat, "f"]].map(([nm, v, k]) => `<div class="m-${k}"><small>${nm}</small><b>${v}<u> g</u></b>${bar(1)}</div>`).join("")}</div>
          <p class="fp-note">${esc(T.note)} ${esc((DIET_GOALS[ctx.fit.profile.diet] || DIET_GOALS.maintain).name)}. A starting estimate; adjust it against how your weight actually moves. Not for under-18s, pregnancy or a history of disordered eating.</p>
          <a class="fp-link" href="#/fitness/nutrition">Change the details in Food →</a></section>`
      : `<section class="fp-card fp-empty" data-dd="protein"><h2>Your daily calories</h2><p>Answer a few questions in Food (sex, height, birth year, activity) and Gradify estimates your calories and macros.</p><a class="btn btn-primary pp-btn" href="#/fitness/nutrition">Set up in Food</a></section>`;
    root.innerHTML = `${goalCard}${foodCard}
      <section class="fp-card fp-planweek" data-dd="clipboard"><span class="fp-kicker">Your first week · ${week.filter((d) => d.workout).length} workouts</span>
        <ol class="fp-week">${week.map((d) => `<li class="${d.workout ? "on" : ""}"><small>${d.i === 0 ? "Today" : DAY.format(d.date)}</small><b>${d.workout ? prog.days[n++ % prog.days.length].name : "Rest"}</b></li>`).join("")}</ol>
        <label class="fp-sel">Workouts a week<select data-days>${[1, 2, 3, 4, 5, 6].map((v) => `<option ${v === perWeek ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <p class="fp-row2"><a class="btn btn-primary pp-btn" href="#/fitness/training">Start training</a></p>
        <p class="fp-note">A ${esc(prog.goalName.toLowerCase())} split for ${perWeek} days a week. ${esc(prog.note)}</p></section>`;
    root.querySelectorAll("[name=rate]").forEach((r) => r.addEventListener("change", async () => { await ctx.saveFit({ rate: Number(r.value) }); draw(); }));
    root.querySelector("[data-weight]")?.addEventListener("click", async () => { const m = await import("./progress.js"); m.weightSheet(ctx, draw); });
    root.querySelector("[data-days]")?.addEventListener("change", async (e) => { await ctx.saveFit({ target: Number(e.target.value) }); draw(); });
  };
  draw();
}
