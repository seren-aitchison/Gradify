// Fitness › Nutrition: calorie and macro targets worked out from a short profile, a food and water log, and what's left.
// Foods are typed in (there's no food database or barcode lookup yet), the most recent ones come back as one-tap
// quick-adds, and meal ideas only ever come from foods already in the learner's own log. Targets are estimates.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { openModal, confirmDestructive } from "../../ui/overlay.js";
import { toast } from "../../ui/feedback.js";
import { wireAccordion } from "../../ui/disclosure.js";
import { weightTrend } from "../../sport/stats.js";
import { ACTIVITY, DIET_GOALS, targets, dayTotals, remaining, recentFoods, suggestFromHistory, waterTotal, waterTarget, ageOf } from "../../sport/nutrition.js";
import { foodBody, canAsk, mealOf, totalOf, toEntries, unavailable } from "../../sport/food-ai.js";
import { today, tag, acc, bar, columns, kg1 } from "./ui.js";

const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];
const shift = (d, n) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`);

export async function drawNutrition(root, ctx) {
  let day = today();
  const weightKg = () => { const t = weightTrend(ctx.fit.weight?.log); return t.points.at(-1)?.kg ?? (Number(ctx.fit.profile?.kg) || null); };

  function profileSheet(after) {
    const p = ctx.fit.profile || {};
    const m = openModal({ title: "Your details", size: "sm", body: `<form class="fp-form" data-pf>
      <label>Sex (for the calorie equation)<select name="sex"><option value="">Choose…</option><option value="female" ${p.sex === "female" ? "selected" : ""}>Female</option><option value="male" ${p.sex === "male" ? "selected" : ""}>Male</option></select></label>
      <div class="fp-two"><label>Height (cm)<input name="cm" type="number" inputmode="numeric" min="120" max="230" value="${p.cm ?? ""}"></label><label>Birth year<input name="birth" type="number" inputmode="numeric" min="1920" max="${new Date().getFullYear() - 16}" value="${p.birth ?? ""}"></label></div>
      <label>Weight (kg)<input name="kg" type="number" inputmode="decimal" step="0.1" min="30" max="300" value="${weightKg() ?? ""}"></label>
      <label>Activity<select name="activity">${Object.entries(ACTIVITY).map(([k, v]) => `<option value="${k}" ${k === (p.activity || "moderate") ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
      <label>Goal<select name="diet">${Object.entries(DIET_GOALS).map(([k, v]) => `<option value="${k}" ${k === (p.diet || "maintain") ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
      <p class="fp-note">Estimates only: a starting point to adjust against how your weight actually changes. Not for under-18s, pregnancy, or anyone with a history of disordered eating, and not a substitute for a dietitian or doctor.</p></form>`,
    actions: [{ label: "Cancel" }, { label: "Save", primary: true, run: () => { m.box.querySelector("[data-pf]").requestSubmit(); return false; } }] });
    m.box.querySelector("[data-pf]").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)), kg = Number(f.kg);
      if (!f.sex) return toast("Choose the option that fits the equation: it only affects the calorie estimate.");
      if (ageOf(Number(f.birth)) < 16) return toast("Gradify's nutrition targets are for people aged 16 and over.");
      const patch = { profile: { sex: f.sex, cm: Number(f.cm), birth: Number(f.birth), activity: f.activity, diet: f.diet, kg } };
      if (kg > 0 && !ctx.fit.weight?.log?.length) patch.weight = { log: [{ d: today(), kg }], start: kg };
      await ctx.saveFit(patch); m.close(); after();
    });
  }

  function draw() {
    const kg = weightKg(), T = ctx.fit.profile ? targets(ctx.fit.profile, kg) : null, eaten = dayTotals(ctx.food.log, day), left = remaining(T, eaten);
    const recent = recentFoods(ctx.food.log), sug = suggestFromHistory(recent, left), water = waterTotal(ctx.food.water, day), wt = waterTarget(kg);
    const isToday = day === today(), label = isToday ? "Today" : new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
    const week = Array.from({ length: 7 }, (_, i) => shift(day, i - 6)), wk = week.map((d) => dayTotals(ctx.food.log, d));
    root.innerHTML = `<div class="fp-daynav"><button type="button" class="fp-mini" data-day="-1" aria-label="Previous day">‹</button><b>${esc(label)}</b><button type="button" class="fp-mini" data-day="1" aria-label="Next day" ${isToday ? "disabled" : ""}>›</button></div>
      ${T ? `<section class="fp-card fp-nsum" data-dd="egg" data-tone="gold"><div class="fp-nbig"><b>${Math.max(0, left.kcal)}</b><span>kcal left of ${T.kcal}</span></div>${bar(T.kcal ? Math.min(1, eaten.kcal / T.kcal) : 0, eaten.kcal > T.kcal ? "over" : "")}
        <div class="fp-macros">${[["Protein", eaten.p, T.protein, "p"], ["Carbs", eaten.c, T.carbs, "c"], ["Fat", eaten.f, T.fat, "f"]].map(([n, v, t, k]) => `<div class="m-${k}"><small>${n}</small><b>${v}<u> / ${t} g</u></b>${bar(t ? Math.min(1, v / t) : 0)}</div>`).join("")}</div>
        <p class="fp-note">${tag("estimated")} ${esc(T.note)} <button type="button" class="fp-linkbtn" data-profile>Change my details</button></p></section>`
        : `<section class="fp-card fp-empty" data-dd="scale" data-tone="gold"><h2>Set your targets</h2><p>Tell Gradify your height, age, activity and goal and it works out calories and protein for you. Takes a minute.</p><button type="button" class="btn btn-primary pp-btn" data-profile>Add my details</button></section>`}
      <section class="fp-card fp-aifood" data-dd="headphones" data-tone="violet"><span class="fp-kicker">Describe a meal ${tag("estimated")}</span>
        <form class="fp-form" data-ai><label class="sr-only" for="ai-t">What did you eat?</label><textarea id="ai-t" name="text" rows="2" maxlength="600" placeholder="e.g. Salmon, a cup of rice and some broccoli"></textarea>
          <div class="fp-photo"><label class="btn btn-ghost pp-btn fp-photobtn">Take or choose a photo<input type="file" accept="image/*" capture="environment" data-ai-photo hidden></label><span data-ai-thumb></span></div>
          <button class="btn btn-primary pp-btn" type="submit">Estimate with Gradify AI</button></form>
        <div data-aiout aria-live="polite"></div>
        <p class="fp-note">Only what you type and the photo you choose (redrawn smaller, with its location and camera details removed, and never saved) are sent to Gradify AI. It's an estimate: check it, change anything that's off, then add it. Needs Gradify Pro or Ultra.</p></section>
      <section class="fp-card" data-dd="protein"><span class="fp-kicker">Add food</span><form class="fp-form" data-food>
        <div class="fp-two"><label>Meal<select name="meal">${MEALS.map((m, i) => `<option ${m === (new Date().getHours() < 11 ? "Breakfast" : new Date().getHours() < 15 ? "Lunch" : new Date().getHours() < 21 ? "Dinner" : "Snack") ? "selected" : ""}>${m}</option>`).join("")}</select></label><label>Name<input name="name" required maxlength="80" placeholder="e.g. Chicken and rice"></label></div>
        <div class="fp-four"><label>kcal<input name="kcal" type="number" inputmode="numeric" min="0" max="5000" required></label><label>Protein g<input name="p" type="number" inputmode="decimal" min="0" max="500"></label><label>Carbs g<input name="c" type="number" inputmode="decimal" min="0" max="800"></label><label>Fat g<input name="f" type="number" inputmode="decimal" min="0" max="500"></label></div>
        <button class="btn btn-primary pp-btn" type="submit">Add</button></form>
        ${recent.length ? `<p class="fp-note">Your recent foods: tap to add again</p><p class="fp-chips">${recent.map((f, i) => `<button type="button" class="gx-chip" data-again="${i}">${esc(f.name)} · ${f.kcal}</button>`).join("")}</p>` : `<p class="fp-note">Type foods in once and they come back here as one-tap adds. Gradify doesn't have a food database or barcode scanner yet.</p>`}
        ${sug.length ? `<p class="fp-note">To reach your protein, from foods you've logged:</p><p class="fp-chips">${sug.map((f) => `<button type="button" class="gx-chip" data-sug="${esc(f.name)}">${esc(f.name)} · ${f.p} g protein</button>`).join("")}</p>` : ""}</section>
      <section class="fp-card" data-dd="bottle" data-tone="sky"><span class="fp-kicker">Water</span><div class="fp-water"><b>${(water / 1000).toFixed(2)}<u> / ${(wt / 1000).toFixed(1)} L</u></b>${bar(Math.min(1, water / wt))}<p class="fp-row2"><button type="button" class="btn btn-ghost pp-btn" data-water="250">+ Glass (250 ml)</button><button type="button" class="btn btn-ghost pp-btn" data-water="500">+ Bottle (500 ml)</button></p></div></section>
      ${eaten.n ? `<section class="fp-card"><span class="fp-kicker">${esc(label)}'s food</span>${MEALS.map((m) => { const es = ctx.food.log.filter((e) => e.date === day && e.meal === m); return es.length ? `<h4>${m}</h4><ul class="fp-rl">${es.map((e) => `<li><span>${esc(e.name)}</span><b>${Math.round(e.kcal)} kcal</b><small>${Math.round(e.p || 0)}P · ${Math.round(e.c || 0)}C · ${Math.round(e.f || 0)}F <button type="button" class="fp-linkbtn" data-rm="${e.id}">Remove</button></small></li>`).join("")}</ul>` : ""; }).join("")}</section>` : ""}
      <div class="fp-accs">${acc("how", "How your targets are worked out", T ? `<ul class="fp-rl"><li><span>Resting energy (Mifflin–St Jeor)</span><b>${T.bmr} kcal</b></li><li><span>With your activity</span><b>${T.tdee} kcal</b></li><li><span>For your goal</span><b>${T.kcal} kcal</b></li><li><span>Protein</span><b>${T.protein} g</b><small>${DIET_GOALS[ctx.fit.profile.diet || "maintain"].protein} g per kg of body weight</small></li><li><span>Fat</span><b>${T.fat} g</b><small>At least 0.8 g per kg, about a quarter of calories</small></li><li><span>Carbohydrate</span><b>${T.carbs} g</b><small>The rest</small></li></ul><p class="fp-note">Check it against your weight trend after two or three weeks and nudge calories up or down by about 100–200.</p>` : `<p class="fp-note">Add your details to see the working.</p>`)}
        ${acc("week", "Last 7 days", `${columns(wk.map((x) => x.kcal), { labels: week.map((d) => d.slice(8)), unit: " kcal" })}<p class="fp-note">Average ${Math.round(wk.reduce((a, x) => a + x.kcal, 0) / 7)} kcal and ${Math.round(wk.reduce((a, x) => a + x.p, 0) / 7)} g protein a day. Days with nothing logged count as zero.</p>`)}
        ${acc("priv", "Where this is kept", `<p class="fp-note">Your food and water log stays on this device. Your details, targets and weigh-ins sync with your Gradify account when you're signed in.</p>`)}</div>`;
    wireAccordion(root, { scope: "fitness", key: "nutrition" });
  }
  draw();
  // Gradify AI: a sentence in, an estimated meal out, nothing added until the learner says so
  let ai = null, photo = null;
  const paintThumb = () => { const t = root.querySelector("[data-ai-thumb]"); if (t) t.innerHTML = photo ? `<img class="fp-thumb" src="${photo}" alt="Your meal photo"><button type="button" class="btn btn-ghost" data-ai-unphoto>Remove</button>` : ""; };
  const paintAi = () => {
    const out = root.querySelector("[data-aiout]"); if (!out) return;
    if (!ai) { out.innerHTML = ""; return; }
    if (ai.error) { out.innerHTML = `<p class="fp-note" role="alert">${esc(ai.error)}</p>`; return; }
    if (!ai.items.length) { out.innerHTML = `<p class="fp-note">${esc(ai.note || "Gradify AI couldn't find any food in that.")}</p>`; return; }
    const keep = ai.items.filter((x) => x.on), T = totalOf(keep);
    out.innerHTML = `<ul class="fp-rl fp-aiitems">${ai.items.map((x, i) => `<li><label><input type="checkbox" data-ai-on="${i}" ${x.on ? "checked" : ""}><span>${esc(x.name)}${x.grams ? ` <small>${Math.round(x.grams)} g</small>` : ""}${x.guess ? ` <i class="fp-tag" title="Gradify AI guessed this portion or how it was cooked">guessed</i>` : ""}</span></label>
        <b><input class="fp-aikcal" data-ai-kcal="${i}" type="number" inputmode="numeric" min="0" max="5000" value="${x.kcal}" aria-label="Calories for ${esc(x.name)}"> kcal</b><small>P ${x.p} · C ${x.c} · F ${x.f} g</small></li>`).join("")}</ul>
      <p class="fp-aitotal"><b>${T.kcal} kcal</b> · P ${T.p} · C ${T.c} · F ${T.f} g ${tag("estimated")}</p>${ai.note ? `<p class="fp-note">${esc(ai.note)}</p>` : ""}
      <div class="fp-two"><label>Meal<select data-ai-meal>${MEALS.map((m) => `<option ${m === ai.meal ? "selected" : ""}>${m}</option>`).join("")}</select></label><button type="button" class="btn btn-primary pp-btn" data-ai-add ${keep.length ? "" : "disabled"}>Add to ${day === today() ? "today" : "this day"}</button></div>`;
  };
  root.addEventListener("submit", async (e) => {
    if (!e.target.matches("[data-ai]")) return; e.preventDefault();
    const text = new FormData(e.target).get("text"), btn = e.target.querySelector("button[type=submit]"); if (!canAsk(text, photo)) return toast("Say what you ate, or add a photo.");
    btn.disabled = true; btn.textContent = "Estimating…"; ai = { items: [], error: null };
    try {
      const { callFunction } = await import("../../data/functions.js");
      const r = await callFunction(ctx.c.store, "course-tutor", foodBody(text, photo), { fallback: "Gradify AI couldn't estimate that just now." });
      ai = { items: (r.items || []).map((x) => ({ ...x, guess: x.guess || Boolean(photo), on: true })), note: r.note || "", meal: mealOf(r), error: null };
    } catch (err) { ai = { items: [], error: unavailable(err) }; }
    btn.disabled = false; btn.textContent = "Estimate with Gradify AI"; paintAi();
  });
  root.addEventListener("change", async (e) => {
    if (e.target.matches("[data-ai-photo]")) {
      const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
      try { const { photoData } = await import("../social-views.js"); photo = await photoData(f, { max: 1024, limit: 380000 }); if (!photo) toast("That photo is too big to send. Try another one."); } catch { photo = null; toast("That photo couldn't be read. Try another one."); }
      paintThumb(); return;
    }
    if (!ai) return; const t = e.target;
    if (t.matches("[data-ai-on]")) { ai.items[Number(t.dataset.aiOn)].on = t.checked; paintAi(); }
    else if (t.matches("[data-ai-kcal]")) { const x = ai.items[Number(t.dataset.aiKcal)]; x.kcal = Math.max(0, Math.min(5000, Number(t.value) || 0)); x.guess = true; paintAi(); }
    else if (t.matches("[data-ai-meal]")) ai.meal = t.value;
  });
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-ai-unphoto]")) { photo = null; paintThumb(); return; }
    if (!e.target.closest("[data-ai-add]") || !ai) return;
    const rows = toEntries(ai.items.filter((x) => x.on), { date: day, meal: ai.meal, uid }); if (!rows.length) return;
    ctx.food.log.push(...rows); ctx.saveFood(); haptic("saved"); toast(`Added ${rows.length} ${rows.length === 1 ? "food" : "foods"}.`); ai = null; photo = null; draw();
  });
  const add = (e) => { ctx.food.log.push({ id: uid(), date: day, meal: "Snack", ...e }); ctx.saveFood(); haptic("tap"); draw(); };
  root.addEventListener("click", async (e) => {
    const t = e.target;
    if (t.closest("[data-profile]")) return profileSheet(draw);
    const d = t.closest("[data-day]"); if (d) { day = shift(day, Number(d.dataset.day)); if (day > today()) day = today(); return draw(); }
    const w = t.closest("[data-water]"); if (w) { ctx.food.water.push({ date: day, ml: Number(w.dataset.water) }); ctx.saveFood(); haptic("tap"); return draw(); }
    const a = t.closest("[data-again]"); if (a) { const f = recentFoods(ctx.food.log)[Number(a.dataset.again)]; return add({ ...f, meal: new Date().getHours() < 11 ? "Breakfast" : new Date().getHours() < 15 ? "Lunch" : new Date().getHours() < 21 ? "Dinner" : "Snack" }); }
    const s = t.closest("[data-sug]"); if (s) { const f = recentFoods(ctx.food.log, 100).find((x) => x.name === s.dataset.sug); return add({ ...f, meal: "Snack" }); }
    const r = t.closest("[data-rm]"); if (r && await confirmDestructive({ title: "Remove this food?", body: "It comes out of today's totals.", confirm: "Remove it" })) { ctx.food.log = ctx.food.log.filter((x) => x.id !== r.dataset.rm); ctx.saveFood(); draw(); }
  });
  root.addEventListener("submit", (e) => {
    if (!e.target.matches("[data-food]")) return; e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target)); add({ meal: f.meal, name: f.name.trim(), kcal: Number(f.kcal) || 0, p: Number(f.p) || 0, c: Number(f.c) || 0, f: Number(f.f) || 0 });
  });
}
