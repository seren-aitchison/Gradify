  const when = new Date().toLocaleDateString(undefined, { month: "long", year: "numeric" });
  el.innerHTML = `<div class="cele-hero">${icon(cel.icon || "star")}${reduced() ? "" : `<span class="cele-dots" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span>`}</div><h2>${esc(cel.title || "Well done")}</h2><div class="cele-card"><p>${esc(cel.line)}</p><small>Unlocked ${esc(when)}</small></div>${btn("Got it", "data-cele-skip")}`;
// The small rituals on screen (docs/STRATEGY-BUILD-PLAN.md "the Studio and delight"; strategy minutes §25, §26): #/rituals,
// plus three things that show up elsewhere: the First Minute (Today, once a day, skippable), the One-Thing note on the
// primary card, and a short celebration. The logic is in kit/delight/rituals.js; everything private stays in learner.rituals
// (the account), except doodles, which stay on this device. Silent capture: nothing here says "saved!".
// Reduced motion and Soft mode: no animation anywhere here, only the words. Buttons are .pp-btn.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { key, firstMinute, mirrorSave, mirrorToday, MIRROR_PROMPT, setIntention, intentionNow, oneWin, wildcard, dailyPuzzle, remixPuzzle, weeklyStory, forestFrom, dumpLines, celebration } from "../delight/rituals.js";
import { weekReview } from "../wallet/evidence.js";
import { inferTask, newTask, addTasks } from "../cards/life_admin/index.js";
import { board } from "../cards/habits/starter.js";
import { saveJot } from "../notes/jot.js";
import { normalise } from "../studio/studio.js";
import { playCue } from "../studio/apply.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const reduced = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.getAttribute("data-a-motion") === "reduce" || document.documentElement.getAttribute("data-a-soft") === "on"; } catch { return true; } };
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* this visit only */ } };
const FIRST_KEY = "gradify.firstminute", DOODLE_KEY = "gradify.doodles", DAY_KEY = "gradify.day";

// ---------- First Minute: a doorway, not a streak ----------
let shownThisLoad = false;
/** Once a day, on Today, for someone who has chosen to have it. Skippable; goes by itself after two seconds. Returns true if shown. */
export function maybeFirstMinute(learner, { now = Date.now() } = {}) {
  if (shownThisLoad || !normalise(learner?.studio).ritual) return false;
  const day = read(DAY_KEY); if (day?.day === key(now) && day.mode) return false;   // a quiet or rest day opens quietly
  const fm = firstMinute({ now, seen: read(FIRST_KEY) }); if (!fm) return false;
  shownThisLoad = true; write(FIRST_KEY, fm.day);
  const el = document.createElement("div"); el.className = "fm"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Hello"); el.dataset.still = String(reduced());
  el.innerHTML = `<span class="fm-ring" aria-hidden="true"></span><p class="fm-line">${esc(fm.line)}</p>${btn("Skip", "data-fm-skip")}`;
  document.body.append(el);
  const done = () => { clearTimeout(t); el.remove(); };
  const t = setTimeout(done, fm.ms);
  el.addEventListener("click", done);
  el.querySelector("[data-fm-skip]").focus({ preventScroll: true });
  document.addEventListener("keydown", function esc_(e) { if (e.key === "Escape") { done(); document.removeEventListener("keydown", esc_); } });
  ev_("first_minute", {});
  return true;
}

// ---------- the One-Thing note, for the primary card ----------
export const intentionHtml = (learner, now = Date.now()) => {
  const t = intentionNow(learner?.rituals?.intention, now);
  return t ? `<p class="one-thing" data-one-thing><span class="one-thing-k">Today</span><span>${esc(t)}</span></p>` : "";
};

// ---------- a short celebration: 2 to 3 seconds, skippable, once per milestone ----------
/** Returns true if one was shown. In Soft mode or with reduced motion it is only the line, with no confetti. */
export async function celebrate(c, kind, ref) {
  const seen = c.x.learner.rituals?.celebrated || [], cel = celebration(kind, ref, seen); if (!cel) return false;
  await c.saveLearner({ rituals: { ...(c.x.learner.rituals || {}), celebrated: [...seen, cel.mark].slice(-60) } });
  const soft = document.documentElement.getAttribute("data-a-soft") === "on";
  const el = document.createElement("div"); el.className = "cele"; el.setAttribute("role", "status"); el.dataset.still = String(reduced());
  el.innerHTML = `<p>${esc(cel.line)}</p>${reduced() ? "" : `<span class="cele-dots" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span>`}${btn("Skip", "data-cele-skip")}`;
  document.body.append(el);
  const done = () => { clearTimeout(t); el.remove(); }, t = setTimeout(done, Math.max(cel.ms, 9000));
  el.querySelector("[data-cele-skip]").addEventListener("click", done);
  if (!soft) { haptic("milestone"); playCue(normalise(c.x.learner.studio).sound); }
  ev_("celebration", { kind });
  return true;
}

// ---------- #/rituals ----------
const factsToday = (x, now) => {
  const today = key(now), acts = (x.s.acts || []).filter((a) => key(Date.parse(a.at || a.created_at)) === today), day = read(DAY_KEY);
  const habits = board(x.learner.habits || {}, { day: today }).filter((h) => h.done).length;
  const days = Object.keys(x.s.byDay || {}).filter((d) => d < today).sort(), last = days.at(-1);
  const gap = last ? Math.round((Date.parse(`${today}T12:00`) - Date.parse(`${last}T12:00`)) / 864e5) : 0;
  return { returned: gap >= 3, packs: (x.ev || []).filter((e) => e.type === "pack_completed" && key(e.at) === today).length, sessions: acts.filter((a) => a.kind === "session").length,
    heavy: Boolean(x.load?.longDay), rested: day?.day === today && Boolean(day.mode), habits };
};

function forestSvg(f) {
  const cols = 24, cell = 22, rows = Math.max(1, Math.ceil(f.trees.length / cols)), w = cols * cell, h = rows * cell + 20, greens = ["#2f7d4f", "#3a8f5c", "#4aa36b"];
  const trees = f.trees.map((t, i) => { const cx = (i % cols) * cell + cell / 2, base = Math.floor(i / cols) * cell + cell + 6, s = 5 + t.size * 2.5;
    return `<g><rect x="${cx - 1}" y="${base - 4}" width="2" height="5" fill="#7a5a3a"/><circle cx="${cx}" cy="${base - 6 - s / 2}" r="${s}" fill="${greens[t.hue]}"/></g>`; }).join("");
  return `<svg class="forest" viewBox="0 0 ${w} ${h}" role="img" aria-label="${f.total} ${f.total === 1 ? "tree" : "trees"}, one for each session you finished">${trees}</svg>`;
}

export async function renderRituals(view, c) {
  const { x } = c, now = Date.now(), today = key(now), R = () => c.x.learner.rituals || {};
  const save = async (patch) => { c.x.learner = { ...c.x.learner, rituals: { ...R(), ...patch } }; await c.saveLearner({ rituals: c.x.learner.rituals }); };
  const facts = factsToday(x, now), win = oneWin(facts), keptWin = (R().wins || []).find((w) => w.day === today);
  const load = x.load || {}, wc = wildcard({ now, load, due: x.s.due?.length || 0, state: R().wildcard || null });
  const admin = c.x.learner.admin || {}, hab = c.x.learner.habits || {};
  const puz = dailyPuzzle({ cards: x.s.cards || [], tasks: admin.tasks || [], now }), puzDone = R().puzzle?.id === puz?.id ? R().puzzle : null;
  const habitRows = board(hab, {}).filter((h) => h.on);
  const rp = remixPuzzle({ habits: habitRows, done: hab.done || {}, cards: x.states.filter((s) => s.status === "active").map((s) => ({ id: s.id, name: s.name })), lastUsed: x.lastUsed || {}, now });
  const rpDone = R().remixPuzzle?.id === rp?.id ? R().remixPuzzle : null;
  const review = weekReview({ ev: x.ev || [], reviews: c.reviews || [], now }), story = weeklyStory({ review, weather: c.x.learner.wellbeing?.weather || [], now });
  const forest = forestFrom(x.s.acts || []), mirror = R().mirror || [], intention = R().intention || null;
  const opts = (q, done) => `<div class="rt-opts" role="group" aria-label="${esc(q.question)}">${q.options.map((o) => `<button type="button" class="btn btn-ghost pp-btn" data-pick="${esc(o.id)}" ${done ? "disabled" : ""} aria-pressed="${done?.pick === o.id}">${esc(o.label)}</button>`).join("")}</div>`;
  const reveal = (q, done) => (done ? `<p class="rt-reveal" role="status">${done.pick === q.answer ? "Yes. " : "Not that one. "}${esc(q.insight)}</p>` : `<p class="rt-reveal" role="status" aria-live="polite"></p>`);
  const doodles = read(DOODLE_KEY) || [];

  view.innerHTML = `<section class="sup rt" aria-labelledby="rt-h">
    <header class="sup-head"><a class="sup-back" href="#/today" aria-label="Back to Today">${icon("x")}</a><span class="kicker">${icon("sparkles")}Small rituals</span>
      <p class="sup-sub">Little things, all optional, all private. Nothing here is scored, and skipping any of it costs nothing.</p></header>
    <h1 id="rt-h" class="sup-title">A few small things.</h1>

    <article class="panel glass sup-card" aria-labelledby="rt-one"><h2 id="rt-one">One thing today</h2>
      <form class="sup-row" data-intention><label class="sr-only" for="rt-in">Today's one-sentence intention</label>
        <input id="rt-in" class="input" maxlength="140" autocomplete="off" placeholder="Today I want to be patient" value="${esc(intentionNow(intention, now) || "")}">
        <label class="st-check"><input type="checkbox" name="pin" ${intention?.pinned ? "checked" : ""}><span>Keep it tomorrow too</span></label>${btn("Set", 'type="submit"')}${intentionNow(intention, now) ? btn("Clear", "data-intention-clear") : ""}</form>
      <p class="small muted">It sits on your main card as a sticky note. An intention, not a task. It clears tonight unless you keep it.</p></article>

    <article class="panel glass sup-card" aria-labelledby="rt-mirror"><h2 id="rt-mirror">Mirror</h2>
      <form class="sup-row" data-mirror><label for="rt-mi">${esc(MIRROR_PROMPT)}</label><input id="rt-mi" class="input" maxlength="280" autocomplete="off" value="${esc(mirrorToday(mirror, now))}">${btn("Keep", 'type="submit"')}</form>
      ${mirror.length ? `<details class="sup-more"><summary>Earlier lines</summary><ul class="rt-list">${mirror.slice(-14).reverse().map((m) => `<li><time datetime="${esc(m.day)}">${esc(new Date(`${m.day}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }))}</time> ${esc(m.text)}</li>`).join("")}</ul></details>` : ""}</article>

    <article class="panel glass sup-card" aria-labelledby="rt-win"><h2 id="rt-win">One win</h2>
      ${win ? `<p>${esc(win.line)}</p><div class="sup-row">${keptWin ? `<span class="small muted">Kept in your wallet's story.</span>` : btn("Keep it", "data-win-keep")}</div>` : `<p class="muted">Nothing to pick out yet today. That's fine; the day isn't over.</p>`}</article>

    <article class="panel glass sup-card" aria-labelledby="rt-wild"><h2 id="rt-wild">This week's wildcard</h2>
      <p>${esc(wc.line)}</p><p class="small muted">Optional, picked from how your week has gone.</p>
      <div class="sup-row">${wc.href ? `<a class="btn btn-primary pp-btn" href="${esc(wc.href)}" data-wild-go>${esc(wc.cta)}</a>` : btn(esc(wc.cta), "data-wild-go", true)}${wc.done ? "" : btn("Not this week", "data-wild-skip")}</div></article>

    ${puz ? `<article class="panel glass sup-card" id="puzzle" aria-labelledby="rt-puz"><h2 id="rt-puz">Daily puzzle</h2><p>${esc(puz.question)}</p>${opts(puz, puzDone)}${reveal(puz, puzDone)}<p class="small muted">Unscored. Just for the fun of it.</p></article>` : ""}
    ${rp ? `<article class="panel glass sup-card" aria-labelledby="rt-rp"><h2 id="rt-rp">This week's puzzle</h2><p>${esc(rp.question)}</p>${opts(rp, rpDone)}${reveal(rp, rpDone)}</article>` : ""}

    <article class="panel glass sup-card" aria-labelledby="rt-story"><h2 id="rt-story">Your week</h2>${story.map((l) => `<p>${esc(l)}</p>`).join("")}</article>

    <article class="panel glass sup-card" aria-labelledby="rt-forest"><h2 id="rt-forest">Your forest</h2>
      ${forest.total ? forestSvg(forest) + `<p class="small muted">One tree for every session you've finished. Nothing in it ever goes away.</p>` : `<p class="muted">Finish a study session and the first tree goes in.</p>`}</article>

    <article class="panel glass sup-card" aria-labelledby="rt-dump"><h2 id="rt-dump">Brain dump</h2>
      <label class="sr-only" for="rt-dump-t">Everything on your mind</label><textarea id="rt-dump-t" class="input" rows="5" maxlength="4000" placeholder="Everything on your mind, in any order." autocomplete="off"></textarea>
      <div class="sup-row">${btn("Turn lines into tasks", "data-dump-tasks", true)}${btn("Save as a note", "data-dump-note")}${btn("Delete it", "data-dump-clear")}</div>
      <p class="small muted" data-dump-say role="status" aria-live="polite"></p></article>

    <article class="panel glass sup-card" aria-labelledby="rt-doodle"><h2 id="rt-doodle">Doodle</h2>
      <canvas class="rt-canvas" width="640" height="360" aria-label="A drawing area. Draw with a mouse, finger or pen."></canvas>
      <div class="sup-row">${btn("Pen", "data-pen aria-pressed=\"true\"")}${btn("Eraser", "data-eraser aria-pressed=\"false\"")}${btn("Clear", "data-doodle-clear")}${btn("Keep on this device", "data-doodle-keep", true)}</div>
      <p class="small muted">Doodles stay on this device (${doodles.length} kept, up to 6). Nobody else sees them.</p>
      ${doodles.length ? `<div class="rt-doodles">${doodles.map((d, i) => `<figure><img src="${esc(d.png)}" alt="Doodle from ${esc(d.day)}" width="160" height="90"><button type="button" class="btn btn-ghost pp-btn" data-doodle-del="${i}" aria-label="Delete the doodle from ${esc(d.day)}">Delete</button></figure>`).join("")}</div>` : ""}</article>
  </section>`;

  const root = view.querySelector(".rt");
  root.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target;
    if (f.matches("[data-intention]")) { await save({ intention: setIntention(f.querySelector("input[type=text], input:not([type])").value, { now, pinned: f.querySelector("[name=pin]").checked }) }); ev_("intention_set", {}); haptic("swipe"); }
    else if (f.matches("[data-mirror]")) { await save({ mirror: mirrorSave(mirror, f.querySelector("input").value, now) }); ev_("mirror_kept", {}); }
  });
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button, a"); if (!t || !root.contains(t) || t.disabled) return; const d = t.dataset;
    if ("intentionClear" in d) { await save({ intention: null }); c.rerender(); }
    else if ("winKeep" in d) { await save({ wins: [...(R().wins || []).filter((w) => w.day !== today), { day: today, id: win.id, line: win.line }].slice(-120) }); haptic("saved"); ev_("one_win_kept", { id: win.id }); c.rerender(); }
    else if ("wildGo" in d) { await save({ wildcard: { week: wc.week, id: wc.id, done: true } }); ev_("wildcard", { id: wc.id, did: true }); if (!wc.href) c.rerender(); }
    else if ("wildSkip" in d) { await save({ wildcard: { week: wc.week, id: wc.id, done: false, skipped: true } }); c.rerender(); }
    else if (d.pick != null) {
      const box = t.closest("article"), q = box.id === "puzzle" ? puz : rp, field = box.id === "puzzle" ? "puzzle" : "remixPuzzle";
      const rec = { id: q.id, pick: d.pick }; await save({ [field]: rec }); haptic("pop"); ev_("puzzle_answered", { kind: field });
      box.querySelectorAll("[data-pick]").forEach((b) => { b.disabled = true; b.setAttribute("aria-pressed", String(b === t)); });
      box.querySelector(".rt-reveal").textContent = `${d.pick === q.answer ? "Yes. " : "Not that one. "}${q.insight}`;
    }
    else if ("dumpTasks" in d || "dumpNote" in d || "dumpClear" in d) {
      const ta = view.querySelector("#rt-dump-t"), say = view.querySelector("[data-dump-say]"), lines = dumpLines(ta.value);
      if ("dumpClear" in d) { ta.value = ""; say.textContent = "Gone."; return; }
      if (!lines.length) { say.textContent = "Nothing to use yet."; return; }
      if ("dumpTasks" in d) {
        const tasks = lines.map((l) => inferTask(l, { now })).filter(Boolean).map((i) => newTask(i, { now }));
        await c.saveLearner({ admin: addTasks(c.x.learner.admin || {}, tasks) }); c.x.learner = { ...c.x.learner, admin: addTasks(c.x.learner.admin || {}, tasks) };
        ta.value = ""; say.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} added to Life Admin. They show once they have a date in the next 90 days.`; ev_("brain_dump", { to: "tasks", n: tasks.length });
      } else { say.textContent = saveJot(ta.value) ? "Saved to your notes." : "This device couldn't store it."; if (say.textContent.startsWith("Saved")) ta.value = ""; ev_("brain_dump", { to: "note" }); }
    }
    else if ("pen" in d || "eraser" in d) { t.parentElement.querySelectorAll("[data-pen],[data-eraser]").forEach((b) => b.setAttribute("aria-pressed", String(b === t))); }
    else if ("doodleClear" in d) { const cv = view.querySelector(".rt-canvas"); cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); }
    else if ("doodleKeep" in d) { const cv = view.querySelector(".rt-canvas"), out = document.createElement("canvas"); out.width = 320; out.height = 180; const g = out.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 320, 180); g.drawImage(cv, 0, 0, 320, 180);
      write(DOODLE_KEY, [...doodles, { day: today, png: out.toDataURL("image/png") }].slice(-6)); c.rerender(); }
    else if (d.doodleDel != null) { write(DOODLE_KEY, doodles.filter((_, i) => i !== Number(d.doodleDel))); c.rerender(); }
  });
  // doodling: a pen or finger, pointer events, nothing sent anywhere
  const cv = root.querySelector(".rt-canvas"), g = cv.getContext("2d"); let down = false, last = null;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)]; };
  cv.style.touchAction = "none";
  cv.addEventListener("pointerdown", (e) => { down = true; last = pos(e); cv.setPointerCapture?.(e.pointerId); });
  cv.addEventListener("pointermove", (e) => {
    if (!down) return; const p = pos(e), erase = root.querySelector("[data-eraser]").getAttribute("aria-pressed") === "true";
    g.globalCompositeOperation = erase ? "destination-out" : "source-over"; g.lineWidth = erase ? 18 : 3; g.lineCap = "round"; g.strokeStyle = "#1d1d1f";
    g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke(); last = p;
  });
  const up = () => { down = false; }; cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  ev_("rituals_open", {});
}
