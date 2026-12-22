// Food log (#/food): a calorie ring, macros and meal cards in the style of a photo-first food tracker, kept kind (kit/sport/food.js).
// A photo is shrunk on this device and kept here; nothing is uploaded, and no calories are read from it. A daily goal is
// optional and yours: the ring fills towards it and stops, with no "over", no red and no streaks. Numbers are what you type.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic } from "../native/bridge.js";
import { estimateMeal } from "../ai/meal.js";
import { MEALS, mealAt, entryFrom, addEntry, removeEntry, entriesOn, dayTotals, daysLogged, cleanGoal, ringShare } from "../sport/food.js";

const KEY = "gradify.food", GOAL = "gradify.food.goal", DAY = 864e5;
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>
.fd .fd-days{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px}.fd .fd-day{flex:0 0 auto;min-width:48px;padding:8px 6px;border-radius:14px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:600 12px var(--sans);text-align:center;cursor:pointer}.fd .fd-day b{display:block;font-size:17px}.fd .fd-day[aria-pressed=true]{background:var(--fg);color:var(--bg)}.fd .fd-day i{display:block;height:5px;width:5px;border-radius:9px;margin:4px auto 0;background:currentColor;opacity:0}.fd .fd-day i.on{opacity:.6}
.fd .fd-hero{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center}.fd .fd-ring{position:relative;width:140px;height:140px}.fd .fd-ring svg{transform:rotate(-90deg)}.fd .fd-ring .bg{stroke:var(--line-strong)}.fd .fd-ring .fg{stroke:var(--fg);transition:stroke-dashoffset .5s}.fd .fd-ring div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}.fd .fd-ring b{font:800 30px var(--sans);letter-spacing:-.02em}.fd .fd-ring small{color:var(--mute)}
.fd .fd-macros{display:grid;gap:8px}.fd .fd-mac{display:grid;grid-template-columns:62px 1fr auto;gap:8px;align-items:center;font-size:13px}.fd .fd-mac span.t{height:6px;border-radius:9px;background:var(--line-strong);overflow:hidden}.fd .fd-mac span.t i{display:block;height:100%;border-radius:9px}
.fd .fd-meal{display:flex;gap:12px;align-items:center;padding:12px;margin-top:10px;border:1px solid var(--line);border-radius:18px}.fd .fd-meal img,.fd .fd-meal .ph{width:68px;height:68px;border-radius:14px;object-fit:cover;flex:0 0 auto;background:var(--inset,rgba(127,127,127,.12));display:grid;place-content:center;color:var(--mute)}.fd .fd-meal div.m{flex:1;min-width:0}.fd .fd-meal small{color:var(--mute)}
.fd .fd-add{position:sticky;bottom:92px;display:flex;justify-content:center;margin:14px 0;z-index:2}.fd .fd-add .btn{min-height:54px;padding:0 26px;border-radius:30px;box-shadow:0 8px 24px rgba(0,0,0,.22);font-size:16px}
.fd dialog{border:0;border-radius:24px 24px 0 0;padding:20px;width:min(520px,100%);max-width:100%;margin:auto auto 0;background:var(--bg);color:var(--fg)}.fd dialog::backdrop{background:rgba(0,0,0,.45)}
.fd .field{display:grid;gap:6px;margin:10px 0}.fd input,.fd select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px var(--sans);width:100%;box-sizing:border-box}.fd .fd-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.fd #fd-prev{width:100%;max-height:200px;object-fit:cover;border-radius:16px;margin:6px 0}.fd .fd-cam{display:flex;gap:8px}.fd .fd-cam label{flex:1}
</style>`;

function shrink(file, max = 360) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k); cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); resolve(cv.toDataURL("image/jpeg", 0.6)); };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); }; img.src = url;
  });
}
const ring = (share) => { const r = 60, c = 2 * Math.PI * r; return `<svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true"><circle class="bg" cx="70" cy="70" r="${r}" fill="none" stroke-width="12"/><circle class="fg" cx="70" cy="70" r="${r}" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - share)}"/></svg>`; };
const mac = (name, v, color) => `<div class="fd-mac"><span>${name}</span><span class="t"><i style="width:${v == null ? 0 : Math.min(100, v / 2)}%;background:${color}"></i></span><b>${v == null ? "–" : `${v} g`}</b></div>`;

export async function renderFood(view, _c, day = Date.now()) {
  const log = readJson(KEY, []) || [], goal = cleanGoal(readJson(GOAL, 0)), today = entriesOn(log, day), t = dayTotals(log, day), week = daysLogged(log);
  const strip = Array.from({ length: 7 }, (_, i) => { const d = Date.now() - (6 - i) * DAY; return d; });
  const same = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  view.innerHTML = `${STYLE}<section class="sup fd" aria-labelledby="fd-h"><header class="sup-head"><a class="sup-back" href="#/fitness" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("heart")}Food log</span><h1 id="fd-h">What you ate</h1></header>
    <div class="fd-days" role="group" aria-label="Day">${strip.map((d) => `<button type="button" class="fd-day" data-day="${d}" aria-pressed="${same(d, day)}"><small>${new Date(d).toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${new Date(d).getDate()}</b><i class="${entriesOn(log, d).length ? "on" : ""}"></i></button>`).join("")}</div>
    <div class="panel glass fd-hero"><div class="fd-ring">${ring(ringShare(t.kcal, goal))}<div><b>${t.kcal ?? 0}</b><small>${goal ? `of ${goal} kcal` : "kcal"}</small></div></div>
      <div class="fd-macros">${mac("Protein", t.protein, "#e5484d")}${mac("Carbs", t.carbs, "#e8a317")}${mac("Fat", t.fat, "#3b82f6")}</div></div>
    <p class="sub" style="margin:8px 4px">Counts only the numbers you typed. ${goal ? `Your goal is ${goal} kcal. ${btn("Change", 'id="fd-goal"')}` : `${btn("Set a daily goal (optional)", 'id="fd-goal"')}`} No targets are set for you, and nothing turns red.</p>
    <h3 style="margin:16px 4px 0">${same(day, Date.now()) ? "Today" : new Date(day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" })}</h3>
    ${today.length ? today.map((e) => `<div class="fd-meal">${e.photo ? `<img src="${e.photo}" alt="">` : `<span class="ph">${icon("heart")}</span>`}<div class="m"><b>${esc(e.name)}</b><br><small>${esc(MEALS.find(([k]) => k === e.meal)?.[1] || "")}${e.kcal != null ? ` · ${e.kcal} kcal` : ""}</small>${e.protein != null || e.carbs != null || e.fat != null ? `<br><small>P ${e.protein ?? "–"} · C ${e.carbs ?? "–"} · F ${e.fat ?? "–"} g</small>` : ""}</div>${btn("Remove", `data-del="${esc(e.id)}" aria-label="Remove ${esc(e.name)}"`)}</div>`).join("") : `<p class="sub" style="margin:10px 4px">Nothing logged. That's fine: rest and skipped days are part of it.</p>`}
    <p class="sub" style="margin:14px 4px">${week} of the last 7 days have something logged. The photo stays on this phone and is never uploaded. Kept on this device only.</p>
    <div class="fd-add">${btn(`+ Log a meal`, 'id="fd-open"', true)}</div>
    <dialog id="fd-dlg" aria-labelledby="fd-dh"><form id="fd-form"><h2 id="fd-dh" style="margin:0 0 6px">Log a meal</h2>
      <div class="fd-cam"><label class="btn btn-ghost pp-btn" style="text-align:center">Take a photo<input id="fd-shot" type="file" accept="image/*" capture="environment" hidden></label><label class="btn btn-ghost pp-btn" style="text-align:center">Choose one<input id="fd-pick" type="file" accept="image/*" hidden></label></div><img id="fd-prev" alt="" hidden>
      <div id="fd-ai" hidden><p>${btn("Estimate with AI", 'id="fd-est"')}</p><p class="sub" style="margin:0">Sends this photo to Gradify AI for this one estimate. It isn't stored, and it's only sent when you tap. It's a rough guess: check and change the numbers.</p></div><p id="fd-estmsg" class="sub" aria-live="polite"></p>
      <label class="field"><span>What was it?</span><input id="fd-name" maxlength="80" autocomplete="off" placeholder="e.g. chicken wrap"></label>
      <label class="field"><span>Meal</span><select id="fd-meal">${MEALS.map(([k, l]) => `<option value="${k}"${k === mealAt(new Date().getHours()) ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label class="field"><span>Calories (optional)</span><input id="fd-kcal" type="number" min="0" max="5000" inputmode="numeric"></label>
      <div class="fd-row"><label class="field"><span>Protein g</span><input id="fd-pro" type="number" min="0" max="300" inputmode="numeric"></label><label class="field"><span>Carbs g</span><input id="fd-carb" type="number" min="0" max="800" inputmode="numeric"></label><label class="field"><span>Fat g</span><input id="fd-fat" type="number" min="0" max="400" inputmode="numeric"></label></div>
      <p style="display:flex;gap:10px">${btn("Cancel", 'id="fd-cancel"')}${btn("Add meal", 'type="submit"', true)}</p></form></dialog>
    <dialog id="fd-gdlg" aria-labelledby="fd-gh"><form id="fd-gform"><h2 id="fd-gh" style="margin:0 0 6px">Your daily goal</h2><p class="sub">Optional, and only yours. The ring fills towards it and stops. Nothing is flagged if you go past it or fall short.</p><label class="field"><span>Calories a day</span><input id="fd-gin" type="number" min="800" max="6000" inputmode="numeric"></label><p style="display:flex;gap:10px">${btn("No goal", 'id="fd-gclear"')}${btn("Save", 'type="submit"', true)}</p></form></dialog></section>`;
  const $ = (q) => view.querySelector(q), dlg = $("#fd-dlg"); let photo = null, photoBig = null;
  $("#fd-open").addEventListener("click", () => { photo = photoBig = null; $("#fd-ai").hidden = true; $("#fd-estmsg").textContent = ""; $("#fd-prev").hidden = true; $("#fd-form").reset(); dlg.showModal?.(); });
  $("#fd-cancel").addEventListener("click", () => dlg.close());
  for (const id of ["#fd-shot", "#fd-pick"]) $(id).addEventListener("change", async (e) => { const f = e.target.files?.[0]; photo = f ? await shrink(f) : null; photoBig = f ? await shrink(f, 720) : null; const p = $("#fd-prev"); p.hidden = !photo; if (photo) p.src = photo; $("#fd-ai").hidden = !photo; $("#fd-estmsg").textContent = ""; });
  $("#fd-est").addEventListener("click", async () => {
    const b = $("#fd-est"), msg = $("#fd-estmsg"); b.disabled = true; msg.textContent = "Estimating…";
    try {
      const { result: r } = await estimateMeal(_c?.store, photoBig);
      if (!r.is_food) { msg.textContent = "That doesn't look like food. Try another photo, or type the numbers."; return; }
      $("#fd-name").value ||= r.name; $("#fd-kcal").value = r.kcal; $("#fd-pro").value = r.protein; $("#fd-carb").value = r.carbs; $("#fd-fat").value = r.fat;
      msg.textContent = `AI estimate (${r.confidence} confidence): a rough guess, so check and change the numbers.${r.note ? ` ${r.note}` : ""}`;
    } catch (e) { msg.textContent = e?.signin ? "Sign in to a Gradify account to use AI estimates. You can still type the numbers." : (e?.message || "Couldn't estimate that. You can type the numbers instead."); } finally { b.disabled = false; }
  });
  $("#fd-goal").addEventListener("click", () => { $("#fd-gin").value = goal || ""; $("#fd-gdlg").showModal?.(); });
  $("#fd-gform").addEventListener("submit", (e) => { e.preventDefault(); writeJson(GOAL, cleanGoal($("#fd-gin").value)); renderFood(view, _c, day); });
  $("#fd-gclear").addEventListener("click", () => { writeJson(GOAL, 0); renderFood(view, _c, day); });
  view.querySelectorAll("[data-day]").forEach((b) => b.addEventListener("click", () => renderFood(view, _c, Number(b.dataset.day))));
  $("#fd-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const en = entryFrom({ meal: $("#fd-meal").value, name: $("#fd-name").value, kcal: $("#fd-kcal").value, protein: $("#fd-pro").value, carbs: $("#fd-carb").value, fat: $("#fd-fat").value, photo, at: same(day, Date.now()) ? Date.now() : day + 12 * 36e5 });
    if (!en) { $("#fd-name").setCustomValidity("Add a name or a photo."); $("#fd-name").reportValidity(); $("#fd-name").addEventListener("input", () => $("#fd-name").setCustomValidity(""), { once: true }); return; }
    writeJson(KEY, addEntry(readJson(KEY, []) || [], en)); haptic("success"); renderFood(view, _c, day);
  });
  view.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => { writeJson(KEY, removeEntry(readJson(KEY, []) || [], b.dataset.del)); renderFood(view, _c, day); }));
}
