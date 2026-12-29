// Fitness › Home: today's brief. Everything on it comes from the learner's own logs and check-ins; with no data it says
// so and shows how to start, rather than a made-up example. Sections: readiness, Ask (your logs, or Gradify AI), today's
// workout, saved workouts in folders, calories left, muscles this week, and accordions for the detail.
import { art } from "../../ui/art.js";
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { toast } from "../../ui/feedback.js";
import { wireAccordion } from "../../ui/disclosure.js";
import { workoutsThisWeek, strength30, tierOf } from "../../sport/ranks.js";
import { streakWeeks, athleteRank, totals, records, muscleWeekly, weightTrend } from "../../sport/stats.js";
import { readiness, todaysPlan, insights, KIT_NAMES } from "../../sport/coach.js";
import { targets, dayTotals, remaining } from "../../sport/nutrition.js";
import { MUSCLES } from "../../sport/exercises.js";
import { today, tag, acc, pct, bar } from "./ui.js";
import { svg } from "./shell.js";
import { foldersOf, saveWorkoutSheet, shelfHtml, wireShelf } from "./folders.js";

const ring = (score) => `<span class="fp-ring2" style="--p:${score}" role="img" aria-label="Readiness ${score} out of 100"><b>${score}</b><small>Readiness</small></span>`;
const ASKS = ["What should I train today?", "Am I training my back enough?", "What should I eat tonight?"];
const REGIONS = [["upper", "Upper body"], ["core", "Core"], ["lower", "Lower body"]];
const MAIN = ["chest_muscles", "back_muscles", "deltoid", "trapezius", "upper_arm_muscles", "forearm_muscles", "abdominal_muscles", "gluteal", "quadriceps", "hamstrings", "calf"];

/** A short, readable summary of the learner's training, for them to read before choosing to send it to Gradify AI. */
export function trainingSummary(w, mw, rank, weeks) {
  const top = MAIN.filter((k) => mw[k]).map((k) => `${MUSCLES[k].name.toLowerCase()} ${Math.round(mw[k].weekly)}`).join(", ");
  return `About my training (from my Gradify log): ${new Set(w.map((x) => x.date)).size} workouts logged, level ${rank}, ${weeks} week${weeks === 1 ? "" : "s"} in a row. Hard sets this week by muscle: ${top}.`;
}

export async function drawHome(root, ctx, { go }) {
  const draw = () => {
    const w = ctx.workouts, d = ctx.fit.daily?.[today()] || {}, n = new Set(w.map((x) => x.date)).size;
    const r = readiness(w, ctx.checkins, d), wk = workoutsThisWeek(w, ctx.fit.target), minutes = ctx.fit.minutes || 45, kit = ctx.fit.kit || "gym";
    const plan = todaysPlan(w, { checkins: ctx.checkins, minutes, kit, focus: ctx.fit.goal ? ({ glutes: "gluteal", shoulders: "deltoid" })[ctx.fit.goal] : null });
    const ins = insights(w, ctx.checkins).slice(0, 3), s30 = strength30(w), weeksRun = streakWeeks(w, 1), tot = totals(w), rank = athleteRank(tot.workouts).rank;
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    const kgNow = weightTrend(ctx.fit.weight?.log).points.at(-1)?.kg ?? (Number(ctx.fit.profile?.kg) || null);
    const T = ctx.fit.profile && kgNow ? targets(ctx.fit.profile, kgNow) : null, eaten = dayTotals(ctx.food.log, today()), left = remaining(T, eaten);
    const mw = muscleWeekly(w), fs = foldersOf(ctx), saved = fs.reduce((a, f) => a + f.items.length, 0), summary = trainingSummary(w, mw, rank, weeksRun);
    const region = ([id, name]) => { const ks = Object.keys(MUSCLES).filter((k) => MUSCLES[k].region === id && mw[k]?.weekly > 0).sort((a, b) => mw[b].weekly - mw[a].weekly); return ks.length ? `<h4 class="fp-h4">${name}</h4><ul class="fp-mset">${ks.map((k) => `<li><span>${esc(MUSCLES[k].name.replace(/ \(.*\)/, ""))}</span>${bar(Math.min(1, mw[k].weekly / 20))}<b style="color:${tierOf(mw[k].weekly).hex}">${Math.round(mw[k].weekly * 10) / 10}</b></li>`).join("")}</ul>` : ""; };
    const muscles = REGIONS.map(region).join("");
    root.innerHTML = `<p class="fp-date">${esc(date)}</p>
      <section class="fp-card fp-brief" data-dd="pulse">${ring(r.score)}<div class="fp-briefgrid">
        <div class="fp-stat wide"><b>${esc(r.label)}</b><span>${tag("estimated")}</span></div>
        <div class="fp-stat"><b>${d.sleep_h ? `${d.sleep_h} h` : "–"}</b><span>Sleep</span></div>
        <div class="fp-stat"><b>${wk.done}/${wk.target}</b><span>Workouts</span></div>
        <div class="fp-stat"><b>${weeksRun}</b><span>Weeks in a row</span></div></div></section>
      <nav class="fp-quick" aria-label="More in Fitness"><a href="#/fitness/plan">${art("progress")}Plan</a><a href="#/fitness/coach">${art("tutor")}Coach</a><a href="#/fitness/timer">${art("stopwatch")}Timer</a><a href="#/fitness/history">${art("history")}History</a></nav>
      <section class="fp-card fp-askbox" data-dd="headphones" data-tone="violet"><span class="fp-kicker">Ask</span>
        <form class="fp-askrow" data-ask2><input name="q" type="text" placeholder="Ask about your training …" aria-label="Your question" autocomplete="off" maxlength="400"><button type="submit" class="btn btn-primary pp-btn" data-path="logs">Ask</button></form>
        <p class="fp-chips">${ASKS.map((q) => `<button type="button" class="gx-chip" data-q="${esc(q)}">${esc(q)}</button>`).join("")}</p>
        ${acc("ai", "Use Gradify AI instead", `<p class="fp-note"><b>My logs</b> answers from your workouts on this device, instantly and privately. <b>Gradify AI</b> (Claude) can talk through anything in general terms, such as technique, food or recovery, and needs you to be signed in. It only sees your question, plus the summary below if you tick the box.</p>
          <label class="fp-share"><input type="checkbox" data-share><span>Include a short summary of my training</span></label>
          <p class="fp-sum" data-sum hidden>${esc(summary)}</p>
          <p class="fp-paths"><button type="button" class="btn btn-ghost pp-btn" data-path="ai"><span>Ask Gradify AI</span><small>General, not medical advice</small></button><button type="button" class="btn btn-ghost pp-btn" data-path="logs"><span>Ask my logs</span><small>Stays on this device</small></button></p>`)}</section>
      ${n === 0 ? `<section class="fp-card fp-empty" data-dd="arm"><h2>Log your first workout</h2><p>Your readiness, ranks and recommendations are all worked out from what you log. It takes a minute.</p><a class="btn btn-primary pp-btn" href="#/fitness/training">Start a workout</a></section>` : ""}
      <section class="fp-card fp-today fp-todaycard" data-dd="kettlebell" data-nospot><span class="fp-hero" aria-hidden="true">${art("target")}</span><span class="fp-kicker">Today's workout ${tag("calculated")}</span>
        ${!plan ? `<h2>No session to suggest</h2><p class="fp-note">Try a different equipment setting in Training.</p>` : plan.rest ? `<h2>${esc(plan.title)}</h2><p>${esc(plan.why[0])}</p>` : `<h2>${esc(plan.title)}</h2>
        <p class="fp-sub">${plan.minutes} minutes · ${plan.exercises.length} exercises · ${esc(KIT_NAMES[kit])}</p>
        <ol class="fp-ex">${plan.exercises.slice(0, 5).map((e) => `<li><span>${esc(e.name)}</span><b>${e.sets}×${e.reps}${e.kg ? ` · ${e.kg} kg` : ""}</b></li>`).join("")}</ol>
        <p class="fp-row2"><button type="button" class="btn btn-primary pp-btn" data-startplan>Start workout</button><button type="button" class="btn btn-ghost pp-btn" data-save>Save to a folder</button></p>`}</section>
      <section class="fp-card fp-together" data-dd="trophy" data-tone="gold"><span class="fp-kicker">Train together</span><h2>A circle for your workouts</h2>
        <p class="fp-note">Start a circle of 2 to 10 people with one shared bar of workouts. Nobody's own number is shown, and it dissolves when you reach the goal.</p>
        <p class="fp-row2"><a class="btn btn-primary pp-btn" href="#/circles?goal=workouts">Start a workout circle</a><a class="btn btn-ghost pp-btn" href="#/circles">Join with a code</a></p></section>
      <div class="fp-accs">
        ${acc("saved", "Saved workouts", fs.length ? `${shelfHtml(fs)}<a class="fp-link" href="#/fitness/training" data-saved-link>Manage folders in Training →</a>` : `<p class="fp-note">Keep the sessions you repeat in folders: Push, Pull, Legs, Travel. Save today's workout above, or any finished session from History.</p><a class="fp-link" href="#/fitness/training" data-saved-link>Open Saved workouts →</a>`, { meta: saved ? String(saved) : "", open: Boolean(saved) })}
        ${acc("food", "Calories and protein", T ? `<div class="fp-nsum"><div class="fp-nbig"><b>${Math.max(0, left.kcal)}</b><span>kcal left of ${T.kcal}</span></div>${bar(T.kcal ? Math.min(1, eaten.kcal / T.kcal) : 0, eaten.kcal > T.kcal ? "over" : "")}
          <div class="fp-macros">${[["Protein", eaten.p, T.protein, "p"], ["Carbs", eaten.c, T.carbs, "c"], ["Fat", eaten.f, T.fat, "f"]].map(([nm, v, t, k]) => `<div class="m-${k}"><small>${nm}</small><b>${v}<u> / ${t} g</u></b>${bar(t ? Math.min(1, v / t) : 0)}</div>`).join("")}</div></div><p class="fp-note">${tag("estimated")} Targets are estimates from your details.</p><a class="fp-link" href="#/fitness/nutrition">Log food →</a>` : `<p class="fp-note">Add your height, age, activity and goal and Gradify works out calories and protein for you.</p><a class="fp-link" href="#/fitness/nutrition">Set my targets →</a>`, { meta: T ? `${Math.max(0, left.kcal)} left` : "" })}
        ${acc("muscles", "Muscles this week", muscles ? `<p class="fp-note">Hard sets a week, from your recent training ${tag("calculated")}. The line marks about 12, the middle of the usual 10–20 a week.</p>${muscles}<a class="fp-link" href="#/fitness/progress">Open the 3D body →</a>` : `<p class="fp-note">Log a workout and each muscle you train shows up here with its sets for the week.</p>`)}
        ${ins.length ? acc("ins", "What your logs say", `<ul class="fp-ins">${ins.map((i) => `<li class="k-${i.kind}"><span>${esc(i.text)}</span>${tag(i.basis)}</li>`).join("")}</ul><a class="fp-link" href="#/fitness/coach">Ask the coach about this →</a>`, { meta: String(ins.length) }) : n >= 1 && n < 3 ? acc("ins", "What your logs say", `<p class="fp-note">Log ${3 - n} more workout${3 - n === 1 ? "" : "s"} and the coach can start spotting patterns.</p>`) : ""}
        ${acc("checkin", "How are you today?", `<form class="fp-form" data-checkin>
          <p class="fp-note">Optional. Gradify has no wearable to read yet, so what you enter here is what readiness uses.</p>
          <fieldset class="fp-rate"><legend>Fatigue</legend>${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="fatigue" value="${v}" ${Number(d.fatigue) === v ? "checked" : ""}><span>${v}</span></label>`).join("")}<small>1 fresh · 5 wiped out</small></fieldset>
          <label>Sleep last night (hours)<input name="sleep_h" type="number" inputmode="decimal" step="0.1" min="0" max="16" value="${d.sleep_h ?? ""}"></label>
          <button class="btn btn-ghost pp-btn" type="submit">Save</button></form>`, { meta: d.fatigue || d.sleep_h ? "saved" : "" })}
        ${acc("readiness", "How readiness is worked out", `<ul class="fp-why">${r.basis.map((b) => `<li>${esc(b)}</li>`).join("")}</ul><p class="fp-note">A starting estimate from your recent training load, plus anything you enter above. It isn't a medical measure, and it isn't WHOOP: no heart-rate or sleep data is read.</p>`)}
        ${acc("month", "Your numbers", `<ul class="fp-rl"><li><span>Workouts, all time</span><b>${tot.workouts}</b></li><li><span>Rank</span><b>${esc(rank)}</b></li><li><span>Strength, 30 days</span><b>${s30.change != null ? pct(s30.change) : "–"}</b></li><li><span>New records, 30 days</span><b>${records(w, Date.now(), 30).recent.length}</b></li></ul>`)}</div>`;
    wireAccordion(root, { scope: "fitness", key: "home" });
    // a small drawing on each fold-away row, picked from its title
    const ROW_ART = [[/saved/i, "bookmark"], [/calor/i, "bowl"], [/muscle/i, "dumbbell"], [/logs say/i, "bulb"], [/how are you/i, "sun"], [/readiness/i, "medicine"], [/numbers/i, "progress"]];
    root.querySelectorAll(".fp-accs > details > summary").forEach((sm) => { const hit = ROW_ART.find(([re]) => re.test(sm.textContent)); if (hit) sm.insertAdjacentHTML("afterbegin", `<span class="fp-rowart" aria-hidden="true">${art(hit[1])}</span>`); });
    const startPlan = (p) => { sessionStorage.setItem("fp-start", JSON.stringify(p)); haptic("start"); go("training"); };
    root.querySelector("[data-startplan]")?.addEventListener("click", () => startPlan(plan));
    root.querySelector("[data-save]")?.addEventListener("click", () => saveWorkoutSheet(ctx, { name: plan.title, exercises: plan.exercises }, draw));
    wireShelf(root);
    root.querySelectorAll("[data-start*=':']").forEach((b) => b.addEventListener("click", () => { const [fid, iid] = b.dataset.start.split(":"), it = fs.find((f) => f.id === fid)?.items.find((i) => i.id === iid); if (it) startPlan({ title: it.name, exercises: it.exercises }); }));
    // Ask: "logs" goes to the Coach tab (answered on this device); "ai" goes to Ask Gradify, with the summary only if ticked
    const input = root.querySelector("[data-ask2] input"), share = root.querySelector("[data-share]"), sum = root.querySelector("[data-sum]");
    share?.addEventListener("change", () => { sum.hidden = !share.checked; });
    const ask = (path, q) => {
      q = (q ?? input.value).trim();
      if (path === "ai") { if (!q) return toast("Type your question first."); location.hash = `#/ai/${encodeURIComponent(share?.checked ? `${q}\n\n${summary}` : q)}`; return; }
      if (q) sessionStorage.setItem("fp-q", q); go("coach");
    };
    root.querySelector("[data-ask2]")?.addEventListener("submit", (e) => { e.preventDefault(); ask("logs"); });
    root.querySelectorAll("[data-path]").forEach((b) => { if (b.type !== "submit") b.addEventListener("click", () => ask(b.dataset.path)); });
    root.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => ask("logs", b.dataset.q)));
    root.querySelector("[data-saved-link]")?.addEventListener("click", () => sessionStorage.setItem("fp-view", "saved"));
    root.querySelector("[data-checkin]")?.addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), row = {};
      if (f.get("fatigue")) row.fatigue = Number(f.get("fatigue")); if (Number(f.get("sleep_h")) > 0) row.sleep_h = Number(f.get("sleep_h"));
      await ctx.saveFit({ daily: { ...(ctx.fit.daily || {}), [today()]: row } }); toast("Saved."); draw();
    });
  };
  draw();
}
