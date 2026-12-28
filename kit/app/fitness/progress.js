// Fitness › Progress: the 3D body is the screen. Under it, small tiles and Gradify's own expanders hold the rest:
// weight and goal, strength, training stats, muscle balance, badges, progress photos, measurements, the goal.
//
// The body paints one of four things, each labelled with what it is: muscle RANK (the app's own tiers), weekly VOLUME
// (hard sets a week), RECOVERY (estimated fatigue) or BALANCE (left against right). All are calculated from logged
// workouts. Photos stay on this device. Nothing here is a medical measurement.
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { openModal } from "../../ui/overlay.js";
import { toast } from "../../ui/feedback.js";
import { segmentedHtml, wireSegmented, wireAccordion } from "../../ui/disclosure.js";
import { mountBody } from "../../sport/body-view.js";
import { heatColour, hex, recovery } from "../../sport/body-intel.js";
import { MUSCLES } from "../../sport/exercises.js";
import { ranks, rankColours, growth, newRanks, snapshot, strength30, workoutsThisWeek, weightGoal, TIERS } from "../../sport/ranks.js";
import { totals, athleteRank, xpOf, levelOf, streakWeeks, records, weeklyVolume, neglected, imbalances, weightTrend, badges, muscleWeekly } from "../../sport/stats.js";
import { GOALS, goalCheck } from "../../sport/coach.js";
import { today, kg1, pct, tag, acc, bar, stat, spark, columns, dayLabel } from "./ui.js";

// ---------- progress photos: this device only ----------
const PHOTOS = "gradify.fitness.photos.v1";
export const photos = () => { try { return JSON.parse(localStorage.getItem(PHOTOS) || "[]"); } catch { return []; } };
const savePhotos = (p) => { try { localStorage.setItem(PHOTOS, JSON.stringify(p.slice(-24))); return true; } catch { return false; } };
function shrink(file, max = 640) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const f = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * f); c.height = Math.round(img.height * f); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.82)); };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("That file isn't an image")); };
    img.src = url;
  });
}
export function pickPhoto(after) {
  const f = Object.assign(document.createElement("input"), { type: "file", accept: "image/*" });
  f.addEventListener("change", async () => {
    const file = f.files?.[0]; if (!file) return;
    try { const url = await shrink(file); if (!savePhotos(photos().concat({ d: today(), url }))) return toast("This device has no room to keep the photo."); toast("Photo saved on this device only."); haptic("complete"); after?.(); }
    catch (e) { toast(e.message || "Couldn't read that photo."); }
  });
  f.click();
}

// ---------- sheets ----------
export function weightSheet(ctx, after) {
  const g = weightGoal(ctx.fit.weight), t = ctx.fit.target || 3;
  const m = openModal({ title: "Body weight", size: "sm", body: `<form class="fp-form" data-wf>
    <label>Today's weight (kg)<input name="kg" type="number" inputmode="decimal" step="0.1" min="20" max="400" value="${g.kg ?? ""}" placeholder="e.g. 64"></label>
    <label>Goal weight (kg)<input name="goal" type="number" inputmode="decimal" step="0.1" min="20" max="400" value="${g.goal ?? ""}" placeholder="optional"></label>
    <label>Workouts a week<input name="target" type="number" inputmode="numeric" step="1" min="1" max="14" value="${t}"></label>
    <p class="fp-note">Saved to your Gradify account when you're signed in, otherwise this browser. Gradify shows the smoothed trend as well as each weigh-in, because weight moves a kilo or two a day.</p></form>`,
  actions: [{ label: "Cancel" }, { label: "Save", primary: true, run: () => { m.box.querySelector("[data-wf]").requestSubmit(); return false; } }] });
  m.box.querySelector("[data-wf]").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), kg = Number(f.get("kg")), goal = Number(f.get("goal")), target = Math.round(Number(f.get("target")) || 3);
    const wt = { ...(ctx.fit.weight || {}), log: [...(ctx.fit.weight?.log || [])] };
    if (goal > 0) wt.goal = goal; else delete wt.goal;
    if (kg > 0) { wt.log = wt.log.filter((r) => r.d !== today()).concat({ d: today(), kg }).slice(-500); if (!wt.start) wt.start = wt.log[0].kg; }
    await ctx.saveFit({ weight: wt, target: Math.min(14, Math.max(1, target)) });
    m.close(); toast("Saved."); after?.();
  });
}
function compareSheet() {
  const ph = photos();
  if (ph.length < 2) return toast("Add two photos, taken on different days, to compare them.");
  const nearest = (daysAgo) => { const t = Date.now() - daysAgo * 864e5; return ph.reduce((b, p, i) => (Math.abs(Date.parse(p.d) - t) < Math.abs(Date.parse(ph[b].d) - t) ? i : b), 0); };
  const opt = (sel) => ph.map((p, i) => `<option value="${i}" ${i === sel ? "selected" : ""}>${esc(p.d)}</option>`).join("");
  const m = openModal({ title: "Before and after", size: "md", body: `<div class="fp-cmp" data-cmp>
    <div class="fp-cmp-stage"><img data-after alt="After" src="${esc(ph.at(-1).url)}"><div class="fp-cmp-before"><img data-before alt="Before" src="${esc(ph[0].url)}"></div></div>
    <input type="range" min="0" max="100" value="50" aria-label="Slide between before and after" data-slide>
    <div class="fp-two"><label>Before<select data-sb>${opt(0)}</select></label><label>After<select data-sa>${opt(ph.length - 1)}</select></label></div>
    <p class="fp-chips">${[["30 days", 30], ["90 days", 90], ["6 months", 182], ["1 year", 365]].map(([l, d]) => `<button type="button" class="gx-chip" data-ago="${d}">${l} ago</button>`).join("")}</p>
    <p class="fp-note">Photos aren't aligned for you: stand in the same place, with the same light and pose, for the fairest comparison. They stay on this device.</p></div>`,
  actions: [{ label: "Done", primary: true }] });
  const b = m.box, set = () => { b.querySelector("[data-before]").src = ph[b.querySelector("[data-sb]").value].url; b.querySelector("[data-after]").src = ph[b.querySelector("[data-sa]").value].url; };
  b.querySelector("[data-slide]").addEventListener("input", (e) => b.querySelector(".fp-cmp-before").style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`);
  b.querySelector(".fp-cmp-before").style.clipPath = "inset(0 50% 0 0)";
  b.addEventListener("change", (e) => { if (e.target.matches("select")) set(); });
  b.addEventListener("click", (e) => { const a = e.target.closest("[data-ago]"); if (!a) return; b.querySelector("[data-sb]").value = nearest(Number(a.dataset.ago)); b.querySelector("[data-sa]").value = ph.length - 1; set(); });
}
const MEASURES = [["waist", "Waist"], ["hips", "Hips"], ["chest", "Chest"], ["arm", "Upper arm"], ["thigh", "Thigh"]];
function measureSheet(ctx, after) {
  const last = ctx.fit.measures?.at(-1) || {};
  const m = openModal({ title: "Add measurements (cm)", size: "sm", body: `<form class="fp-form" data-mf>${MEASURES.map(([k, l]) => `<label>${l}<input name="${k}" type="number" inputmode="decimal" step="0.1" min="10" max="250" value="${last[k] ?? ""}"></label>`).join("")}<p class="fp-note">Measure at the same place and time of day. Tape measures vary by a centimetre or so, so look at the trend.</p></form>`,
  actions: [{ label: "Cancel" }, { label: "Save", primary: true, run: () => { m.box.querySelector("[data-mf]").requestSubmit(); return false; } }] });
  m.box.querySelector("[data-mf]").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target), row = { d: today() };
    for (const [k] of MEASURES) { const v = Number(f.get(k)); if (v > 0) row[k] = v; }
    if (Object.keys(row).length < 2) return;
    await ctx.saveFit({ measures: [...(ctx.fit.measures || []).filter((r) => r.d !== row.d), row].slice(-200) }); m.close(); toast("Saved."); after?.();
  });
}

// ---------- the screen ----------
const MODES = {
  rank: { label: "Rank", about: "Each muscle's rank from the hard sets you log: grey until trained.", legend: () => `<span class="fp-keys">${TIERS.slice(1).map((t) => `<span class="fp-tier" style="--t:${t.hex}">${t.name}</span>`).join("")}<span class="fp-tier" style="--t:${TIERS[0].hex}">Unranked</span></span>` },
  volume: { label: "Volume", about: "Hard sets a week for each muscle (top of the scale is 20).", ramp: ["0", "10", "20+ sets"] },
  recovery: { label: "Recovery", about: "Estimated fatigue from your last week of sets and soreness. Not a medical assessment.", ramp: ["Fresh", "", "Fatigued"] },
  balance: { label: "Balance", about: "Left against right, from one-sided exercises. Red side gets more work.", legend: () => `<span class="fp-keys"><span class="fp-tier" style="--t:#e5383b">More work</span><span class="fp-tier" style="--t:#3d8bfd">Less work</span></span>` },
};
const ramp = (m) => `<span class="fp-ramp" style="background:linear-gradient(90deg,${[0, 0.25, 0.5, 0.75, 1].map((t) => hex(heatColour(t))).join(",")})"></span><span class="fp-ramp-l">${m.ramp.map((l) => `<span>${esc(l)}</span>`).join("")}</span>`;

export async function drawProgress(root, ctx, { go }) {
  const st = { sex: ctx.fit.model || "male", mode: ctx.fit.mode || "rank", view: "back" };
  let body = null, gone = false;
  const R = () => ranks(ctx.workouts), fresh = () => newRanks(R(), ctx.fit.ranksSeen || {});

  root.innerHTML = `<div class="fp-hero">
    <div class="fp-herotop">${segmentedHtml("sex", [["male", "Male"], ["female", "Female"]], st.sex, "Body model")}<button type="button" class="fp-ranks" data-ranks hidden><i></i><b></b><em>View</em></button></div>
    <div class="fp-stage" role="group" aria-label="Your body in 3D, coloured by ${esc(MODES[st.mode].label.toLowerCase())}. Drag to turn it.">
      <p class="fp-loading">Loading your body…</p>
      <button type="button" class="fp-chip fp-weightchip" data-weight aria-label="Body weight and goal"></button>
      <button type="button" class="fp-round fp-photobtn" data-photos aria-label="Progress photos"><span data-ph></span></button>
      <div class="fp-pick" hidden></div>
    </div>
    <div class="fp-controls">${segmentedHtml("view", [["front", "Front"], ["back", "Back"], ["right", "Side"]], st.view, "View")}${segmentedHtml("mode", Object.entries(MODES).map(([k, m]) => [k, m.label]), st.mode, "Show")}</div>
    <div class="fp-legend" aria-live="polite"></div>
  </div>
  <div class="fp-tiles"></div>
  <div class="fp-accs"></div>
  <p class="fp-credit">Your muscles grow on the model as you log more sets. That is a picture of your training volume, not a measurement of muscle size. 3D anatomy: BodyParts3D © DBCLS (CC BY 4.0) via open-anatomy-3d; muscles and HD skull by Z-Anatomy (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>); male head scan by Lee Perry-Smith (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>). Modified by Gradify.</p>`;
  const $ = (s) => root.querySelector(s);

  // ----- body -----
  function colours() {
    const w = ctx.workouts;
    if (st.mode === "rank") return rankColours(R());
    const out = {};
    if (st.mode === "volume") { for (const x of Object.values(muscleWeekly(w))) if (x.weekly > 0.05) for (const k of MUSCLES[x.muscle].sided === false ? [x.muscle] : [`${x.muscle}_l`, `${x.muscle}_r`]) out[k] = { rgb: heatColour(Math.min(1, (k.endsWith("_r") ? x.r : x.l) / 20)) }; return out; }
    if (st.mode === "recovery") { for (const [k, v] of Object.entries(recovery(w, ctx.checkins))) if (v.fatigue > 0.2) out[k] = { rgb: heatColour(v.t) }; return out; }
    for (const x of imbalances(w)) { out[`${x.muscle}_l`] = { rgb: heatColour(x.l > x.r ? 1 : 0) }; out[`${x.muscle}_r`] = { rgb: heatColour(x.l > x.r ? 0 : 1) }; }
    return out;
  }
  function paint() {
    body?.paint(colours(), {}, {});
    const m = MODES[st.mode];
    $(".fp-legend").innerHTML = `<span class="fp-about">${esc(m.about)} ${tag("calculated")}</span>${m.legend ? m.legend() : ramp(m)}`;
    $(".fp-stage").setAttribute("aria-label", `Your body in 3D, coloured by ${m.label.toLowerCase()}. Drag to turn it.`);
  }
  async function mount() {
    body?.dispose(); body = null; $(".fp-stage .fp-loading")?.remove();
    $(".fp-stage").insertAdjacentHTML("afterbegin", `<p class="fp-loading">Loading your body…</p>`);
    try {
      const v = await mountBody($(".fp-stage"), {
        look: "app", frame: 1.0, sex: st.sex,
        onSelect: (mu) => {
          const pick = $(".fp-pick"); if (!mu || !MUSCLES[mu]) { pick.hidden = true; return; }
          const r = R()[mu], x = muscleWeekly(ctx.workouts)[mu], next = TIERS[r.tier.id + 1];
          pick.hidden = false;
          pick.innerHTML = `<b>${esc(r.name)}</b><span class="fp-tier" style="--t:${r.tier.hex}">${esc(r.tier.name)}</span><span>${x.weekly > 0.05 ? `${x.weekly.toFixed(1)} sets a week · ${x.sessions28} session${x.sessions28 === 1 ? "" : "s"} in 4 weeks` : "Not trained recently"}${next ? ` · ${esc(next.name)} at ${next.min}` : ""}</span>`;
        },
      });
      if (gone) { v.dispose(); return; }
      body = v; $(".fp-loading")?.remove(); v.view(st.view); v.spin(true);
      paint(); v.grow(growth(ctx.workouts));
    } catch (e) { const l = $(".fp-loading"); if (l) l.textContent = "The 3D body needs WebGL, which this device has switched off. Everything below still works."; console.error(e); }
  }

  // ----- tiles and expanders -----
  function paintAll() {
    const ph = photos(), g = weightGoal(ctx.fit.weight), wt = weightTrend(ctx.fit.weight?.log), s30 = strength30(ctx.workouts), wk = workoutsThisWeek(ctx.workouts, ctx.fit.target);
    $("[data-weight]").innerHTML = g.kg != null ? `<small>WEIGHT</small><b>${kg1(g.kg)}<u> kg</u></b>${g.progress != null ? `<span>${Math.round(g.progress * 100)}% to ${kg1(g.goal)} kg</span>` : "<span>Set a goal</span>"}` : `<small>WEIGHT</small><b class="dim">Add</b><span>Log or set a goal</span>`;
    $("[data-ph]").innerHTML = ph.length ? `<img alt="" src="${esc(ph.at(-1).url)}">` : `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.6"/></svg>`;
    const n = fresh(), pill = $("[data-ranks]"); pill.hidden = !n.length; if (n.length) pill.querySelector("b").textContent = `${n.length} new rank${n.length === 1 ? "" : "s"}`;
    const tot = totals(ctx.workouts), ar = athleteRank(tot.workouts), lv = levelOf(xpOf(ctx.workouts));
    $(".fp-tiles").innerHTML = `<button type="button" class="fp-tile" data-open="strength"><small>STRENGTH · 30 DAYS</small>${s30.change != null ? `<b class="${s30.change < 0 ? "down" : "up"}">${pct(s30.change)}</b>` : `<b class="dim">–</b>`}</button>
      <button type="button" class="fp-tile" data-open="stats"><small>THIS WEEK</small><b>${wk.done}<u> / ${wk.target}</u></b><span class="fp-dots" aria-hidden="true">${Array.from({ length: wk.target }, (_, i) => `<i class="${i < wk.done ? "on" : ""}"></i>`).join("")}</span></button>
      <button type="button" class="fp-tile" data-open="stats"><small>LEVEL ${lv.level}</small><b>${esc(ar.rank)}</b>${bar(lv.progress)}</button>`;

    // weight & goal
    const pts = wt.points.map((p, i, a) => ({ x: a.length > 1 ? i / (a.length - 1) : 0, y: p.kg })), tr = wt.points.map((p, i, a) => ({ x: a.length > 1 ? i / (a.length - 1) : 0, y: p.trend }));
    const weightBody = `${spark(pts, { line2: tr })}<div class="fp-stats">${stat(g.kg != null ? `${kg1(g.kg)} kg` : "–", "Latest")}${stat(wt.trend != null ? `${wt.trend.toFixed(1)} kg` : "–", "Trend")}${stat(wt.perWeek != null ? `${wt.perWeek > 0 ? "+" : ""}${wt.perWeek.toFixed(2)} kg` : "–", "Per week")}${stat(g.goal != null ? `${kg1(g.goal)} kg` : "–", "Goal")}</div>${g.progress != null ? bar(g.progress) : ""}<p class="fp-note">The thick line is the smoothed trend. Weight is not body fat or muscle: Gradify doesn't estimate body composition from a scale.</p><button type="button" class="btn btn-ghost pp-btn" data-weight>Log weight or set a goal</button>`;
    // strength
    const rec = records(ctx.workouts, Date.now(), 30).recent;
    const strengthBody = `${s30.exercises.length ? `<ul class="fp-rl">${s30.exercises.map((e) => `<li><span>${esc(e.name)}</span><b class="${e.change < 0 ? "down" : "up"}">${pct(e.change)}</b><small>${Math.round(e.before)} → ${Math.round(e.now)} kg estimated 1RM</small></li>`).join("")}</ul>` : `<p class="fp-note">${s30.logged ? "You need the same lift logged in both the last 30 days and the 30 before." : "No lifts with weights logged yet."}</p>`}
      ${rec.length ? `<h4>Personal records, last 30 days</h4><ul class="fp-rl">${rec.map((r) => `<li><span>${esc(r.name)}</span><b class="up">${Math.round(r.value)}${r.metric === "reps" ? " reps" : " kg"}</b><small>${esc(r.date)} · was ${Math.round(r.prev)}</small></li>`).join("")}</ul>` : ""}<p class="fp-note">${tag("estimated")} Epley one-rep max, sets of 1–12 reps. Not muscle size.</p>`;
    // stats
    const wv = weeklyVolume(ctx.workouts, Date.now(), 8), weeksRun = streakWeeks(ctx.workouts, 1);
    const statsBody = `<div class="fp-stats">${stat(tot.workouts, "Workouts")}${stat(tot.sets.toLocaleString(), "Sets")}${stat(tot.volumeKg >= 1000 ? `${(tot.volumeKg / 1000).toFixed(1)} t` : `${tot.volumeKg} kg`, "Lifted")}${stat(tot.minutes != null ? `${(tot.minutes / 60).toFixed(1)} h` : "–", "Training time")}${stat(weeksRun, "Weeks in a row")}${stat(Object.keys(records(ctx.workouts).best).length, "Lifts tracked")}</div>
      <h4>${esc(ar.rank)}${ar.next ? ` → ${esc(ar.next)} in ${ar.toNext} workout${ar.toNext === 1 ? "" : "s"}` : ""}</h4>${bar(ar.progress)}
      <h4>Level ${lv.level} · ${lv.into} / ${lv.span} XP</h4>${bar(lv.progress)}
      <h4>Sets a week, last 8 weeks</h4>${columns(wv.map((w) => w.sets), { labels: wv.map((w) => dayLabel(w.start)) })}<p class="fp-note">Time is only counted for workouts logged with the live workout timer.</p>`;
    // balance
    const nl = neglected(ctx.workouts), im = imbalances(ctx.workouts);
    const balBody = `${nl.length ? `<h4>Undertrained</h4><ul class="fp-rl">${nl.slice(0, 5).map((x) => `<li><span>${esc(x.name)}</span><b>${x.weekly.toFixed(1)} sets/wk</b><small>Commonly advised for growth: about 10–20</small></li>`).join("")}</ul>` : `<p class="fp-note">${new Set(ctx.workouts.map((w) => w.date)).size < 3 ? "Log three workouts and Gradify can spot gaps." : "Every major muscle group is getting at least 6 hard sets a week."}</p>`}
      ${im.length ? `<h4>Left and right</h4><ul class="fp-rl">${im.map((x) => `<li><span>${esc(x.name)}</span><b>${Math.round(x.gap * 100)}% gap</b><small>Your ${x.stronger} side gets more work</small></li>`).join("")}</ul>` : ""}`;
    // badges
    const bd = badges(ctx.workouts), bdBody = `<div class="fp-badges">${bd.map((b) => `<span class="${b.earned ? "on" : ""}" title="${esc(b.hint)}"><i>${b.earned ? "✓" : ""}</i>${esc(b.name)}</span>`).join("")}</div><p class="fp-note">Badges reward showing up and getting better, not only lifting heavy.</p>`;
    // photos
    const phBody = `${ph.length ? `<div class="fp-grid">${ph.slice(-6).map((p) => `<figure><img alt="Progress photo, ${esc(p.d)}" src="${esc(p.url)}"><figcaption>${esc(p.d)}</figcaption></figure>`).join("")}</div>` : `<p class="fp-note">Add a photo to start your transformation timeline.</p>`}<p class="fp-row2"><button type="button" class="btn btn-ghost pp-btn" data-addphoto>Add a photo</button>${ph.length > 1 ? `<button type="button" class="btn btn-ghost pp-btn" data-compare>Before and after</button>` : ""}</p><p class="fp-note">Kept on this device only. They are never uploaded.</p>`;
    // measurements
    const ms = ctx.fit.measures || [], first = ms[0], lastm = ms.at(-1);
    const meBody = `${ms.length ? `<ul class="fp-rl">${MEASURES.filter(([k]) => lastm[k]).map(([k, l]) => { const ch = first[k] && ms.length > 1 ? lastm[k] - first[k] : null; return `<li><span>${l}</span><b>${lastm[k]} cm</b>${ch != null ? `<small>${ch > 0 ? "+" : ""}${ch.toFixed(1)} cm since ${esc(first.d)}</small>` : ""}</li>`; }).join("")}</ul>` : `<p class="fp-note">No measurements yet.</p>`}<button type="button" class="btn btn-ghost pp-btn" data-measure>Add measurements</button>`;
    // goal
    const goal = ctx.fit.goal || "", checks = goal ? goalCheck(goal, ctx.workouts, { weight: wt }) : [];
    const goalBody = `<label class="fp-sel">I want to<select data-goal><option value="">Choose a goal…</option>${Object.entries(GOALS).map(([k, v]) => `<option value="${k}" ${k === goal ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>${goal ? `<p class="fp-note">${esc(GOALS[goal].note)}</p><ul class="fp-checks">${checks.map((c) => `<li class="${c.ok ? "ok" : ""}"><span>${esc(c.label)}</span><b>${esc(String(c.value))}</b><small>aim: ${esc(String(c.target))}</small></li>`).join("")}</ul>${tag("calculated")}` : `<p class="fp-note">Pick a goal and Gradify checks whether your training actually matches it.</p>`}`;
    const open = $(".fp-accs").dataset.built;
    const html = [acc("weight", "Weight & goal", weightBody, { meta: g.kg != null ? `${kg1(g.kg)} kg` : "" }), acc("strength", "Strength & records", strengthBody, { meta: s30.change != null ? pct(s30.change) : "" }), acc("stats", "Training stats", statsBody, { meta: `${tot.workouts} workouts` }), acc("balance", "Muscle balance", balBody, { meta: nl.length ? `${nl.length} low` : "" }), acc("goal", "My goal", goalBody, { meta: goal ? GOALS[goal].name : "" }), acc("badges", "Badges", bdBody, { meta: `${bd.filter((b) => b.earned).length}/${bd.length}` }), acc("photos", "Progress photos", phBody, { meta: ph.length ? `${ph.length}` : "" }), acc("measures", "Measurements", meBody)].join("");
    const keep = [...root.querySelectorAll(".fp-accs details")].map((d) => [d.dataset.acc, d.open]);
    $(".fp-accs").innerHTML = html; $(".fp-accs").dataset.built = "1";
    for (const [id, o] of keep) { const d = root.querySelector(`details[data-acc="${id}"]`); if (d) d.open = o; }
    if (!open) wireAccordion($(".fp-accs"), { scope: "fitness", key: "progress" });
  }
  paintAll();

  // ----- events -----
  const after = () => { paintAll(); paint(); };
  wireSegmented(root, (v, name) => {
    if (name === "sex") { st.sex = v; ctx.saveFit({ model: v }); mount(); }
    else if (name === "view") { st.view = v; body?.spin(false); body?.view(v); }
    else if (name === "mode") { st.mode = v; ctx.saveFit({ mode: v }); paint(); haptic("tap"); }
  });
  root.addEventListener("click", async (e) => {
    const t = e.target;
    if (t.closest("[data-weight]")) return weightSheet(ctx, after);
    if (t.closest("[data-photos]")) return photos().length ? (root.querySelector('details[data-acc="photos"]').open = true, root.querySelector('details[data-acc="photos"]').scrollIntoView({ behavior: "smooth", block: "center" })) : pickPhoto(after);
    if (t.closest("[data-addphoto]")) return pickPhoto(after);
    if (t.closest("[data-compare]")) return compareSheet();
    if (t.closest("[data-measure]")) return measureSheet(ctx, after);
    const o = t.closest("[data-open]"); if (o) { const d = root.querySelector(`details[data-acc="${o.dataset.open}"]`); d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.closest("[data-ranks]")) {
      const n = fresh(), r = R(); haptic("tap");
      openModal({ title: n.length ? `${n.length} new rank${n.length === 1 ? "" : "s"}` : "Your ranks", size: "sm",
        body: `<p class="fp-note">Calculated from the sets you've logged: hard sets a week for each muscle, with recent weeks counting most. Not a measure of muscle size.</p>
          <ul class="fp-rl">${(n.length ? n : Object.values(r).filter((x) => x.tier.id).sort((a, b) => b.tier.id - a.tier.id)).map((x) => `<li><span>${esc(x.name)}</span><span class="fp-tier" style="--t:${x.tier.hex}">${esc(x.tier.name)}</span></li>`).join("") || "<li>Log a workout and your muscles start to rank.</li>"}</ul>
          <p class="fp-keys">${TIERS.slice(1).map((x) => `<span class="fp-tier" style="--t:${x.hex}">${esc(x.name)} · ${x.min}+ sets</span>`).join("")}</p>`,
        actions: [{ label: "Done", primary: true }] });
      await ctx.saveFit({ ranksSeen: snapshot(r) }); paintAll();
    }
  });
  root.addEventListener("change", async (e) => { if (e.target.matches("[data-goal]")) { await ctx.saveFit({ goal: e.target.value }); paintAll(); } });

  await mount();
  return () => { gone = true; body?.dispose(); };
}
