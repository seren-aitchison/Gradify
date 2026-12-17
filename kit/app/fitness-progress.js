// #/fitness: the Fitness layer's Progress screen. A full-height 3D body coloured by muscle rank, with the
// learner's body weight and goal, a progress photo, Health, 30-day strength, workouts this week, an Ask bar
// and the Fitness tab bar (Nutrition · Training · Gradify · Progress · Profile).
//
// Data: workouts come from the Body Intelligence store (kit/sport/body-store.js: this browser, or the learner's
// account when signed in). Weight, goal, weekly target and the ranks last seen live in learner.fitness, which
// the app already syncs. Progress photos stay on this device only (localStorage, downscaled). Ranks and strength
// are calculated from logged sets (kit/sport/ranks.js) and labelled that way: never "muscle size".
//
//   await renderFitnessProgress(view, ctx)    // ctx: { x, store, saveLearner } as the support screens get it
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { openModal } from "../ui/overlay.js";
import { toast } from "../ui/feedback.js";
import { openBodyStore } from "../sport/body-store.js";
import { mountBody } from "../sport/body-view.js";
import { MUSCLES } from "../sport/exercises.js";
import { ranks, rankColours, newRanks, snapshot, strength30, workoutsThisWeek, weightGoal, TIERS } from "../sport/ranks.js";

const PHOTOS = "gradify.fitness.photos.v1";
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const kgText = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const pct = (f) => `${f > 0 ? "+" : ""}${(f * 100).toFixed(Math.abs(f) < 0.1 ? 1 : 0)}%`;

// a few icons the shared set doesn't have
const I = {
  camera: '<path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2 1-1.2 1-2.4M12 7c0-1.2 1-1.2 1-2.4M16 7c0-1.2 1-1.2 1-2.4"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
};
const svg = (n, cls = "") => `<svg class="fp-i ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const heartApp = `<span class="fp-hk" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.4 16.9 3.5 13.6 3.5 9.6 3.5 7 5.4 5.2 7.7 5.2c1.7 0 3.1.9 4.3 2.5 1.2-1.6 2.6-2.5 4.3-2.5 2.3 0 4.2 1.8 4.2 4.4 0 4-3.9 7.3-7.7 10.6-.2.2-.5.3-.8.3Z" fill="#ff2d55"/></svg></span>`;

// ---------- progress photos: this device only ----------
const photos = () => { try { return JSON.parse(localStorage.getItem(PHOTOS) || "[]"); } catch { return []; } };
const savePhotos = (p) => { try { localStorage.setItem(PHOTOS, JSON.stringify(p.slice(-24))); return true; } catch { return false; } };
function shrink(file, max = 480) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const f = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * f); c.height = Math.round(img.height * f); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.8)); };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("That file isn't an image")); };
    img.src = url;
  });
}

export async function renderFitnessProgress(view, c) {
  const { x } = c;
  let fit = { ...(x.learner.fitness || {}) };
  const saveFit = async (patch) => { fit = { ...fit, ...patch }; try { await c.saveLearner({ fitness: fit }); } catch (e) { console.warn("Couldn't save fitness settings", e); } };

  const nav = (on) => `<nav class="fp-tabs" aria-label="Fitness">
    <span class="fp-tab is-soon" title="Nutrition is coming soon" aria-disabled="true">${svg("bowl")}<span>Nutrition</span></span>
    <a class="fp-tab" href="/sportgradify/body.html">${svg("dumbbell")}<span>Training</span></a>
    <a class="fp-gl" href="#/today" aria-label="Back to Gradify Today"><span>GL</span></a>
    <a class="fp-tab ${on === "progress" ? "on" : ""}" href="#/fitness" ${on === "progress" ? 'aria-current="page"' : ""}>${svg("trend")}<span>Progress</span></a>
    <a class="fp-tab" href="#/account">${svg("user")}<span>Profile</span></a>
  </nav>`;

  view.innerHTML = `<section class="fp" aria-labelledby="fp-h">
    <header class="fp-top">
      <h1 id="fp-h">Progress</h1>
      <a class="fp-brand" href="#/today" aria-label="Gradify"><b>GL</b> Gradify</a>
    </header>
    <button type="button" class="fp-ranks" data-ranks hidden><i></i><b></b><em>View</em>${svg("chev")}</button>
    <div class="fp-stage" role="group" aria-label="Your body, coloured by muscle rank. Drag to turn it.">
      <p class="fp-loading">Loading your body…</p>
      <div class="fp-pick" hidden></div>
    </div>
    <button type="button" class="fp-bubble fp-photo" data-photo aria-label="Progress photos"><span class="fp-ring"><span class="fp-ph">${svg("camera")}</span><span class="fp-plus">${svg("plus")}</span></span><span class="fp-cap">First photo</span></button>
    <button type="button" class="fp-card fp-weight" data-weight aria-label="Body weight and goal"></button>
    <button type="button" class="fp-bubble fp-health" data-health aria-label="Connect Health"><span class="fp-ring red">${heartApp}<span class="fp-plus red">${svg("plus")}</span></span><span class="fp-cap">Connect Health</span></button>
    <button type="button" class="fp-card fp-strength" data-strength aria-label="Strength over 30 days"></button>
    <div class="fp-week" aria-live="polite"></div>
    <form class="fp-ask" data-ask role="search"><button type="button" class="fp-ic" data-cam aria-label="Add a progress photo">${svg("camera")}</button><input name="q" type="text" placeholder="Ask Gradify AI …" aria-label="Ask Gradify AI" autocomplete="off" maxlength="400"><button type="button" class="fp-ic" data-mic aria-label="Speak your question" hidden>${icon("mic")}</button></form>
    ${nav("progress")}
    <input type="file" accept="image/*" hidden data-file>
  </section>`;
  const root = view.firstElementChild, $ = (s) => root.querySelector(s);
  document.documentElement.classList.add("fit-route");
  addEventListener("hashchange", () => document.documentElement.classList.remove("fit-route"), { once: true });

  // ---------- data ----------
  let workouts = [];
  const { store } = await openBodyStore();
  try { workouts = await store.listWorkouts(); } catch (e) { console.warn("Couldn't read workouts", e); }
  const R = ranks(workouts), fresh = () => newRanks(R, fit.ranksSeen || {});

  // ---------- cards ----------
  function paintCards() {
    const g = weightGoal(fit.weight);
    $(".fp-weight").innerHTML = `<span class="fp-k">BODY WEIGHT</span>${g.kg != null ? `<span class="fp-big">${kgText(g.kg)}<small> kg</small></span>` : `<span class="fp-big dim">Add</span>`}
      <span class="fp-row"><span>${g.goal != null ? `Goal ${kgText(g.goal)} kg` : "Set a goal"}</span><b>${g.progress != null ? `${Math.round(g.progress * 100)} %` : ""}</b></span>
      <span class="fp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${g.progress != null ? Math.round(g.progress * 100) : 0}"><i style="width:${g.progress != null ? Math.round(g.progress * 100) : 0}%"></i></span>`;
    const s = strength30(workouts);
    $(".fp-strength").innerHTML = `<span class="fp-k">STRENGTH · 30 DAYS</span>${s.change != null ? `<span class="fp-big ${s.change < 0 ? "down" : "up"}">${pct(s.change)}</span>` : `<span class="fp-dash" aria-label="No strength change yet">–</span>`}<span class="fp-link">View exercises</span>`;
    const w = workoutsThisWeek(workouts, fit.target);
    $(".fp-week").innerHTML = `<span class="fp-dots" aria-hidden="true">${Array.from({ length: w.target }, (_, i) => `<i class="${i < w.done ? "on" : ""}"></i>`).join("")}</span><span><b>${w.done} / ${w.target}</b> workouts this week</span>`;
    const n = fresh();
    const pill = $("[data-ranks]"); pill.hidden = !n.length;
    if (n.length) { pill.querySelector("b").textContent = `${n.length} new rank${n.length === 1 ? "" : "s"}`; }
    const ph = photos();
    $(".fp-photo .fp-ph").innerHTML = ph.length ? `<img alt="" src="${esc(ph.at(-1).url)}">` : svg("camera");
    $(".fp-photo .fp-cap").textContent = ph.length ? "Latest photo" : "First photo";
  }
  paintCards();

  // ---------- the body ----------
  let body = null;
  const pick = $(".fp-pick");
  try {
    body = await mountBody($(".fp-stage"), {
      look: "app", frame: 1.16,
      onSelect: (m) => {
        if (!m || !R[m]) { pick.hidden = true; return; }
        const r = R[m], next = TIERS[r.tier.id + 1];
        pick.hidden = false;
        pick.innerHTML = `<b>${esc(r.name)}</b><span class="fp-tier" style="--t:${r.tier.hex}">${esc(r.tier.name)}</span><span>${r.weekly > 0.05 ? `${r.weekly.toFixed(1)} hard sets a week` : "Not trained recently"}${next ? ` · ${esc(next.name)} at ${next.min}` : ""}</span>`;
      },
    });
    $(".fp-loading")?.remove();
    body.paint(rankColours(R), {}, {});
    body.view("back");
    body.spin(true);
  } catch (e) { const l = $(".fp-loading"); if (l) l.textContent = "The 3D body needs WebGL, which this device doesn't have on. Your ranks and numbers still work."; console.error(e); }

  // ---------- new ranks ----------
  $("[data-ranks]").addEventListener("click", () => {
    const n = fresh(); haptic("tap");
    const m = openModal({ title: n.length ? `${n.length} new rank${n.length === 1 ? "" : "s"}` : "Your ranks", size: "sm",
      body: `<p class="fp-note">Calculated from the sets you've logged: hard sets a week for each muscle, with the last week counting most. Not a measure of muscle size.</p>
        <ul class="fp-rl">${(n.length ? n : Object.values(R).filter((r) => r.tier.id).sort((a, b) => b.tier.id - a.tier.id)).map((r) => `<li><span>${esc(r.name)}</span><span class="fp-tier" style="--t:${r.tier.hex}">${esc(r.tier.name)}</span></li>`).join("") || "<li>Log a workout and your muscles start to rank.</li>"}</ul>
        <p class="fp-key">${TIERS.slice(1).map((t) => `<span class="fp-tier" style="--t:${t.hex}">${esc(t.name)}</span>`).join("")}<span class="fp-tier" style="--t:${TIERS[0].hex}">Unranked</span></p>
        <p><a href="/sportgradify/body.html">Log a workout</a></p>`,
      actions: [{ label: "Done", primary: true }] });
    saveFit({ ranksSeen: snapshot(R) }).then(paintCards);
    return m;
  });

  // ---------- body weight and goal ----------
  function weightSheet() {
    const g = weightGoal(fit.weight), t = fit.target || 3;
    const m = openModal({ title: "Body weight", size: "sm", body: `<form class="fp-form" data-wf>
      <label>Today's weight (kg)<input name="kg" type="number" inputmode="decimal" step="0.1" min="20" max="400" value="${g.kg ?? ""}" placeholder="e.g. 64"></label>
      <label>Goal weight (kg)<input name="goal" type="number" inputmode="decimal" step="0.1" min="20" max="400" value="${g.goal ?? ""}" placeholder="e.g. 60"></label>
      <label>Workouts a week<input name="target" type="number" inputmode="numeric" step="1" min="1" max="14" value="${t}"></label>
      <p class="fp-note">Saved to your Gradify account when you're signed in, otherwise to this browser. Progress runs from your first weigh-in to your goal.</p></form>`,
      actions: [{ label: "Cancel" }, { label: "Save", primary: true, run: () => { m.box.querySelector("[data-wf]").requestSubmit(); return false; } }] });
    m.box.querySelector("[data-wf]").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(e.target), kg = Number(f.get("kg")), goal = Number(f.get("goal")), target = Math.round(Number(f.get("target")) || 3);
      const wt = { ...(fit.weight || {}), log: [...(fit.weight?.log || [])] };
      if (goal > 0) wt.goal = goal; else delete wt.goal;
      if (kg > 0) { wt.log = wt.log.filter((r) => r.d !== today()).concat({ d: today(), kg }).slice(-400); if (!wt.start) wt.start = wt.log[0].kg; }
      await saveFit({ weight: wt, target: Math.min(14, Math.max(1, target)) });
      paintCards(); m.close(); toast("Saved.");
    });
  }
  $("[data-weight]").addEventListener("click", weightSheet);

  // ---------- Health ----------
  $("[data-health]").addEventListener("click", () => {
    const m = openModal({ title: "Connect Health", size: "sm", body: `<p>Apple Health and Google Health Connect can only be read by an app installed on your phone, so Gradify can't connect to them from the web yet.</p>
      <p class="fp-note">Until the phone app can, log your weight here and Gradify uses it for your goal.</p>`,
      actions: [{ label: "Not now" }, { label: "Log my weight", primary: true, run: () => { setTimeout(weightSheet, 0); } }] });
    return m;
  });

  // ---------- strength ----------
  $("[data-strength]").addEventListener("click", () => {
    const s = strength30(workouts);
    openModal({ title: "Strength · 30 days", size: "sm", body: `<p class="fp-note">The change in your estimated one-rep max (Epley, sets of 1–12 reps) in the last 30 days against the 30 before. Estimated from what you logged: it isn't muscle size.</p>
      ${s.exercises.length ? `<ul class="fp-rl">${s.exercises.map((e) => `<li><span>${esc(e.name)}</span><b class="${e.change < 0 ? "down" : "up"}">${pct(e.change)}</b><small>${Math.round(e.before)} → ${Math.round(e.now)} kg</small></li>`).join("")}</ul>`
        : `<p>${s.logged ? "Nothing to compare yet: you need the same lift logged in both periods." : "No lifts with weights logged yet."} <a href="/sportgradify/body.html">Log a workout</a></p>`}`,
      actions: [{ label: "Done", primary: true }] });
  });

  // ---------- photos (this device only) ----------
  const file = $("[data-file]");
  const addPhoto = () => file.click();
  file.addEventListener("change", async () => {
    const f = file.files?.[0]; file.value = ""; if (!f) return;
    try {
      const url = await shrink(f), list = photos().concat({ d: today(), url });
      if (!savePhotos(list)) { toast("This device has no room to keep the photo."); return; }
      paintCards(); toast("Photo saved on this device only."); haptic("complete");
    } catch (e) { toast(e.message || "Couldn't read that photo."); }
  });
  function gallery() {
    const ph = photos();
    if (!ph.length) { addPhoto(); return; }
    const m = openModal({ title: "Progress photos", size: "md", body: `<p class="fp-note">Kept on this device only. They are never uploaded.</p>
      <div class="fp-grid">${ph.map((p, i) => `<figure><img alt="Progress photo, ${esc(p.d)}" src="${esc(p.url)}"><figcaption>${esc(p.d)} <button type="button" data-del="${i}" aria-label="Delete the photo from ${esc(p.d)}">Delete</button></figcaption></figure>`).join("")}</div>`,
      actions: [{ label: "Close" }, { label: "Add a photo", primary: true, run: () => { addPhoto(); } }] });
    m.box.addEventListener("click", (e) => { const b = e.target.closest("[data-del]"); if (!b) return; const l = photos(); l.splice(Number(b.dataset.del), 1); savePhotos(l); b.closest("figure").remove(); paintCards(); });
  }
  $("[data-photo]").addEventListener("click", gallery);
  $("[data-cam]").addEventListener("click", addPhoto);

  // ---------- ask ----------
  $("[data-ask]").addEventListener("submit", (e) => { e.preventDefault(); const q = new FormData(e.target).get("q").toString().trim(); location.hash = q ? `#/ai/${encodeURIComponent(q)}` : "#/ai"; });
  const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  if (SR) {
    const mic = $("[data-mic]"), input = $("input[name=q]"); mic.hidden = false;
    mic.addEventListener("click", () => {
      const r = new SR(); r.lang = document.documentElement.lang || "en-GB"; r.interimResults = false; mic.classList.add("on");
      r.onresult = (ev) => { input.value = ev.results[0][0].transcript; input.focus(); };
      r.onend = r.onerror = () => mic.classList.remove("on");
      try { r.start(); } catch { mic.classList.remove("on"); }
    });
  }
}
