// Food log (#/food): a photo (optional), a name, numbers only if you want them (kit/sport/food.js). The photo is shrunk on this
// device and kept here; nothing is uploaded, and no calories are read from it. No targets, no "over" or "under", no streaks.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic } from "../native/bridge.js";
import { MEALS, mealAt, entryFrom, addEntry, removeEntry, entriesOn, dayTotals, daysLogged } from "../sport/food.js";

const KEY = "gradify.food";
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>.fd .field{display:grid;gap:6px;margin:10px 0}.fd input,.fd select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px var(--sans);width:100%;box-sizing:border-box}.fd .fd-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fd .fd-item{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}.fd .fd-item img{width:64px;height:64px;object-fit:cover;border-radius:12px}.fd .fd-item div{flex:1;min-width:0}.fd #fd-prev{max-width:160px;border-radius:12px;display:block;margin:8px 0}</style>`;

// shrink a photo to a small JPEG on this device (never sent anywhere)
function shrink(file, max = 360) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k); cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); resolve(cv.toDataURL("image/jpeg", 0.6)); };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); }; img.src = url;
  });
}

export async function renderFood(view) {
  const log = readJson(KEY, []) || [], today = entriesOn(log), t = dayTotals(log), week = daysLogged(log);
  view.innerHTML = `${STYLE}<section class="sup fd" aria-labelledby="fd-h"><header class="sup-head"><a class="sup-back" href="#/fitness" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("heart")}Food log</span><h1 id="fd-h">What you ate</h1><p class="sub">A photo, a name, and numbers only if you want them. The photo stays on this phone and is never uploaded. Gradify doesn't read calories from it and sets no targets: this is a record for you, not a score.</p></header>
    <form class="panel glass" id="fd-form"><label class="field"><span>Meal</span><select id="fd-meal">${MEALS.map(([k, l]) => `<option value="${k}"${k === mealAt(new Date().getHours()) ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label class="field"><span>What was it?</span><input id="fd-name" maxlength="80" autocomplete="off" placeholder="e.g. chicken wrap"></label>
      <div class="fd-row"><label class="field"><span>Calories (optional)</span><input id="fd-kcal" type="number" min="0" max="5000" inputmode="numeric"></label><label class="field"><span>Protein g (optional)</span><input id="fd-pro" type="number" min="0" max="300" inputmode="numeric"></label></div>
      <label class="field"><span>Photo (optional)</span><input id="fd-photo" type="file" accept="image/*" capture="environment"></label><img id="fd-prev" alt="" hidden>
      <p>${btn("Add to today", 'type="submit"', true)}</p></form>
    <div class="panel glass"><h3>Today</h3>${today.length ? today.map((e) => `<div class="fd-item">${e.photo ? `<img src="${e.photo}" alt="">` : ""}<div><b>${esc(e.name)}</b><br><small>${esc(MEALS.find(([k]) => k === e.meal)?.[1] || "")}${e.kcal != null ? ` · ${e.kcal} kcal` : ""}${e.protein != null ? ` · ${e.protein} g protein` : ""}</small></div>${btn("Remove", `data-del="${esc(e.id)}"`)}</div>`).join("") : `<p class="sub">Nothing logged today. That's fine: rest and skipped days are part of it.</p>`}
      ${t.kcal != null ? `<p class="sub">From the numbers you entered: ${t.kcal} kcal${t.protein != null ? `, ${t.protein} g protein` : ""}. This only counts what you typed.</p>` : ""}
      <p class="sub">${week} of the last 7 days have something logged. Kept on this device only.</p></div></section>`;
  const $ = (q) => view.querySelector(q); let photo = null;
  $("#fd-photo").addEventListener("change", async (e) => { const f = e.target.files?.[0]; photo = f ? await shrink(f) : null; const p = $("#fd-prev"); p.hidden = !photo; if (photo) p.src = photo; });
  $("#fd-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const en = entryFrom({ meal: $("#fd-meal").value, name: $("#fd-name").value, kcal: $("#fd-kcal").value, protein: $("#fd-pro").value, photo });
    if (!en) { $("#fd-name").setCustomValidity("Add a name or a photo."); $("#fd-name").reportValidity(); $("#fd-name").addEventListener("input", () => $("#fd-name").setCustomValidity(""), { once: true }); return; }
    writeJson(KEY, addEntry(readJson(KEY, []) || [], en)); haptic("success"); renderFood(view);
  });
  view.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => { writeJson(KEY, removeEntry(readJson(KEY, []) || [], b.dataset.del)); renderFood(view); }));
}
