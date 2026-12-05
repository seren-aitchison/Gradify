// Year in Dots on the Journey page (journey.html, and Progress in the app): the learner's year as a dot a day, built to
// be screenshotted. Five views, each with a one-tap share card (kit/game/share-card.js):
//   Dot Story   one tracker, months across and days down, the legend at the side ("317 dots this year")
//   My year     several trackers stacked, months down and days across ("Your 2026 in Gradify")
//   Receipt     the week as a paper receipt (the Lock-In Receipt)
//   Topics      every lesson of a course as a tile: done, started, not yet
//   Grade       the mark needed on the final
// Learning trackers fill themselves in; logged ones (study hours, rate my day, did I cry today…) are tapped in on the
// grid. The learner's own habits from the habits board show up as trackers too. The numbers are in kit/game/dots.js.
// Kept on this device ("gradify.dots"); own habits are read from the habits board's "gradify.habits".
//
//   mountDots(el, { events, courses, now })
import { TRACKERS, THEMES, MONTHS, MONTH_NAMES, DEFAULT_STACK, DEFAULT_FOCUS, dayValues, levelOf, yearGrid, yearStats, yearsWith, colourOf, legend, setLog, weekReceipt, gradeNeeded, topicTiles } from "./dots.js";
import { esc } from "../core/text.js";

const KEY = "gradify.dots";
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode: lasts this visit */ } };
const TABS = [["story", "Dot Story"], ["year", "My year"], ["receipt", "Receipt"], ["topics", "Topics"], ["grade", "Grade needed"]];
const longDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

export function mountDots(el, { events = [], courses = [], now = () => Date.now() } = {}) {
  if (!el) return;
  let D = { theme: "berry", tab: "story", focus: DEFAULT_FOCUS, stack: DEFAULT_STACK, logs: {}, grade: { current: 62, weight: 40, target: 70, subject: "" }, week: 0, ...read(KEY) };
  let year = new Date(now()).getFullYear(), course = 0, busy = false;
  const save = () => write(D);
  const evs = events.filter((e) => e.k !== "game");

  // every tracker: the built-in ones, then the learner's own habits (read only here: they're checked in on the board)
  function trackers() {
    const own = (read("gradify.habits").own || []).map((h) => ({ id: h.id, name: h.name, emoji: "", kind: "habit", levels: [{ min: 1, label: "Done" }], checks: h.checks || {} }));
    return [...Object.values(TRACKERS), ...own];
  }
  const byId = (id) => trackers().find((t) => t.id === id) || TRACKERS[DEFAULT_FOCUS];
  const logsFor = (t) => (t.kind === "habit" ? { [t.id]: t.checks } : D.logs);
  const values = (t) => dayValues(t, evs, logsFor(t));
  const theme = () => THEMES[D.theme] || THEMES.berry;
  const stack = () => D.stack.map((id) => trackers().find((t) => t.id === id)).filter(Boolean);
  const cellBg = (t, c, th) => (c.lvl ? colourOf(t, c.lvl, th) : c.future ? th.future : th.empty);
  const title = (t, c) => `${longDate(c.d)}: ${c.future ? "still to come" : c.v ? (t.options?.find(([v]) => v === c.v)?.[1] || `${c.v}${t.unit ? ` ${t.unit}${c.v === 1 ? "" : "s"}` : ""}`) : "nothing"}`;

  // ---------- the views ----------
  function storyHtml() {
    const t = byId(D.focus), th = theme(), grid = yearGrid(values(t), t, { year, now: now() }), s = yearStats(grid), tap = t.kind === "logged";
    const cols = grid.map((month, m) => `<span class="dt-col">${Array.from({ length: 31 }, (_, i) => {
      const c = month[i]; if (!c) return `<i class="dt-dot none" aria-hidden="true"></i>`;
      const lab = esc(title(t, c)), st = `style="background:${cellBg(t, c, th)}"`, cls = `dt-dot${c.today ? " today" : ""}`;
      return tap && !c.future ? `<button type="button" class="${cls}" ${st} data-log="${c.d}" title="${lab}" aria-label="${lab}"></button>` : `<i class="${cls}" ${st} title="${lab}"></i>`;
    }).join("")}</span>`).join("");
    return `<div class="dt-pick" role="tablist" aria-label="Tracker">${trackers().map((x) => `<button type="button" role="tab" aria-selected="${x.id === t.id}" data-focus="${esc(x.id)}">${x.emoji ? `${x.emoji} ` : ""}${esc(x.name)}</button>`).join("")}</div>
      <article class="dt-card dt-story">
        <header><span class="dt-emoji" aria-hidden="true">${t.emoji || "●"}</span><div><h3>${esc(t.name)}</h3><p>${s.dots} dot${s.dots === 1 ? "" : "s"} ${year === new Date(now()).getFullYear() ? "this year" : `in ${year}`}${s.current > 1 ? ` · ${s.current}-day run` : ""}${t.unit === "hour" && s.total ? ` · ${s.total}h logged` : ""}</p></div></header>
        <div class="dt-body">
          <div class="dt-yeargrid" role="img" aria-label="${esc(`${t.name} in ${year}: ${s.dots} days filled in of ${s.days} so far`)}">
            <div class="dt-months" aria-hidden="true">${MONTHS.map((m) => `<span>${m}</span>`).join("")}</div>
            <div class="dt-cols">${cols}</div></div>
          <ul class="dt-legend">${legend(t, th).map((l) => `<li><i style="background:${l.colour}"></i><span>${esc(l.label)}</span></li>`).join("")}</ul>
        </div>
        <p class="dt-note">${tap ? "Tap a day to log it." : t.kind === "habit" ? "One of your habits: check it in on the habits board." : "Fills itself in from what you do in Gradify."}</p>
      </article>`;
  }
  function yearHtml() {
    const th = theme(), list = stack();
    return `<div class="dt-card dt-stack"><h3>Your ${year} in Gradify</h3>${list.map((t) => {
      const grid = yearGrid(values(t), t, { year, now: now() }), s = yearStats(grid);
      return `<section class="dt-row"><header><b>${esc(t.name)} ${t.emoji || ""}</b><button type="button" class="dt-mini" data-focus-go="${esc(t.id)}">${s.dots} dots</button></header>
        <div class="dt-strip" role="img" aria-label="${esc(`${t.name}: ${s.dots} days in ${year}`)}">${grid.map((month, m) => `<span class="dt-mrow" title="${MONTH_NAMES[m]}">${Array.from({ length: 31 }, (_, i) => { const c = month[i]; return c ? `<i style="background:${cellBg(t, c, th)}" title="${esc(title(t, c))}"></i>` : `<i class="none"></i>`; }).join("")}</span>`).join("")}</div></section>`;
    }).join("") || `<p class="dt-note">Pick some trackers below.</p>`}</div>
      <fieldset class="dt-choose"><legend>On my year (the share card shows the first four)</legend>${trackers().map((t) => `<label><input type="checkbox" data-stack="${esc(t.id)}" ${D.stack.includes(t.id) ? "checked" : ""}> ${t.emoji ? `${t.emoji} ` : ""}${esc(t.name)}</label>`).join("")}</fieldset>`;
  }
  const receipt = () => weekReceipt(evs, D.logs, { now: now(), weekOffset: D.week || 0, courseNames: Object.fromEntries(courses.map((c) => [c.slug, c.name || c.slug])) });
  function receiptHtml() {
    const r = receipt(), f = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    return `<div class="dt-weeks"><button type="button" aria-pressed="${!D.week}" data-week="0">This week</button><button type="button" aria-pressed="${D.week === -1}" data-week="-1">Last week</button></div>
      <article class="dt-receipt" aria-label="Lock-in receipt"><h3>GRADIFY</h3><p class="dt-rsub">LOCK-IN RECEIPT</p><p class="dt-rsub">WEEK ${f(r.start).toUpperCase()} – ${f(r.end - 1).toUpperCase()}</p><hr>
        <dl>${r.lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><hr>
        <dl>${r.top ? `<div><dt>Top subject</dt><dd>${esc(r.top)}</dd></div>` : ""}${r.bestDay ? `<div><dt>Best day</dt><dd>${longDate(r.bestDay.d).split(" ")[0]} · ${r.bestDay.xp} XP</dd></div>` : ""}</dl>
        <p class="dt-total"><span>TOTAL</span><span>${r.xp} XP</span></p>
        <p class="dt-rsub">${r.days >= 5 ? "*** LOCKED IN ***" : r.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *"}</p></article>
      <p class="dt-note">Log study hours, rate your day and past papers on the Dot Story grid and they show up here too.</p>`;
  }
  function topicsHtml() {
    const list = topicTiles(courses), th = theme();
    if (!list.length) return `<p class="dt-note">Start a course and every lesson in it shows up here as a tile, filling in as you go. <a href="/explore.html">Explore courses</a></p>`;
    course = Math.min(course, list.length - 1); const c = list[course];
    return `${list.length > 1 ? `<div class="dt-pick">${list.map((x, i) => `<button type="button" aria-selected="${i === course}" data-course="${i}">${esc(x.name)}</button>`).join("")}</div>` : ""}
      <article class="dt-card"><header><div><h3>${esc(c.name)}</h3><p>${Math.round(c.pct * 100)}% done · ${c.done} of ${c.tiles.length} lessons${c.started ? ` · ${c.started} started` : ""}</p></div></header>
        <ul class="dt-key"><li><i style="background:${th.ramp[3]}"></i>Done</li><li><i style="background:${th.ramp[1]}"></i>Started</li><li><i style="background:${th.empty}"></i>Not yet</li></ul>
        <div class="dt-tiles" role="img" aria-label="${esc(`${c.name}: ${c.done} of ${c.tiles.length} lessons done`)}">${c.tiles.map((x) => `<i style="background:${x.s === 2 ? th.ramp[3] : x.s === 1 ? th.ramp[1] : th.empty}" title="${esc(`${x.unit ? `${x.unit}: ` : ""}${x.title} · ${["not yet", "started", "done"][x.s]}`)}"></i>`).join("")}</div></article>`;
  }
  function needHtml() {
    const G = D.grade, r = gradeNeeded(G);
    return !r ? `<p class="dt-note">Fill in the three numbers (0–100).</p>` : r.already ? `<h3>You've already got it</h3><p>Even 0% on the final keeps you on ${esc(G.target)}%.</p>` : r.possible ? `<p>You need</p><b>${r.needed}%</b><p>on the final to finish on ${esc(G.target)}%.</p>` : `<h3>Out of reach this time</h3><p>Even 100% on the final gets you ${r.best}%. Worth checking the resit rules.</p>`;
  }
  function gradeHtml() {
    const G = D.grade;
    return `<form class="dt-grade" data-grade-form>
        <label><span>Subject (optional)</span><input name="subject" maxlength="40" value="${esc(G.subject || "")}" placeholder="e.g. A-level Biology"></label>
        <label><span>Your mark so far</span><input name="current" type="number" min="0" max="100" step="0.1" value="${esc(G.current)}" inputmode="decimal"><em>%</em></label>
        <label><span>The final is worth</span><input name="weight" type="number" min="1" max="100" step="1" value="${esc(G.weight)}" inputmode="numeric"><em>% of the grade</em></label>
        <label><span>You want to finish on</span><input name="target" type="number" min="0" max="100" step="0.1" value="${esc(G.target)}" inputmode="decimal"><em>%</em></label></form>
      <article class="dt-card dt-need" aria-live="polite">${needHtml()}</article>`;
  }

  function paint() {
    const th = theme(), years = yearsWith(trackers().map(values), now()), yi = years.indexOf(year);
    const showYear = D.tab === "story" || D.tab === "year";
    el.style.cssText = `--dt-bg:${th.bg};--dt-card:${th.card};--dt-ink:${th.ink};--dt-mute:${th.mute};--dt-empty:${th.empty};--dt-accent:${th.ramp[3]}`;
    el.dataset.theme = D.theme;
    el.innerHTML = `<header class="dt-top"><div><span class="gj-kicker">Year in Dots</span><h2>Your year, a dot a day</h2><p>Made to screenshot. Every view has a share card with a small getgradify.com mark.</p></div>
        <div class="dt-themes" role="radiogroup" aria-label="Colours">${Object.entries(THEMES).map(([k, x]) => `<button type="button" role="radio" aria-checked="${k === D.theme}" data-theme-pick="${k}" title="${x.name}" aria-label="${x.name}" style="--a:${x.ramp[1]};--b:${x.ramp[3]};--c:${x.bg}"></button>`).join("")}</div></header>
      <nav class="dt-tabs" role="tablist" aria-label="Year in Dots views">${TABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === D.tab}" data-tab="${k}">${l}</button>`).join("")}</nav>
      ${showYear && years.length > 1 ? `<div class="dt-year"><button type="button" data-year="${years[yi + 1] ?? ""}" ${years[yi + 1] ? "" : "disabled"} aria-label="Earlier year">‹</button><b>${year}</b><button type="button" data-year="${years[yi - 1] ?? ""}" ${yi > 0 ? "" : "disabled"} aria-label="Later year">›</button></div>` : ""}
      <div class="dt-view">${{ story: storyHtml, year: yearHtml, receipt: receiptHtml, topics: topicsHtml, grade: gradeHtml }[D.tab]?.() || storyHtml()}</div>
      <div class="dt-acts"><button type="button" class="dt-share" data-share>Share card</button><button type="button" class="dt-ghost" data-preview>Screenshot mode</button></div>`;
  }

  // ---------- logging a day ----------
  function logSheet(d, anchor) {
    const t = byId(D.focus); if (t.kind !== "logged") return;
    const cur = D.logs[t.id]?.[d];
    const pop = sheet(`<header class="dt-sh"><b>${t.emoji || ""} ${esc(t.name)}</b><span>${longDate(d)}</span><button type="button" class="dt-x" data-close aria-label="Close">×</button></header>
      <div class="dt-opts">${t.options.map(([v, l]) => `<button type="button" data-val="${v}" aria-pressed="${cur === v}" style="--c:${colourOf(t, levelOf(t, v), theme())}">${esc(l)}</button>`).join("")}</div>
      ${cur ? `<button type="button" class="dt-ghost" data-val="0">Clear</button>` : ""}`, (box, close) => {
      box.querySelectorAll("[data-val]").forEach((b) => b.addEventListener("click", () => {
        D.logs = setLog(D.logs, t.id, d, Number(b.dataset.val)); save(); close(); paint();
        el.querySelector(`[data-log="${d}"]`)?.focus();
      }));
    }, anchor);
    return pop;
  }
  function sheet(html, wire, back = document.activeElement) {
    const d = document.createElement("div");
    d.className = "dt-sheetbg"; d.innerHTML = `<div class="dt-sheet" role="dialog" aria-modal="true" style="${el.style.cssText}">${html}</div>`;
    const close = () => { d.remove(); removeEventListener("keydown", key); back?.focus?.({ preventScroll: true }); };
    const key = (e) => { if (e.key === "Escape") close(); };
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) close(); });
    addEventListener("keydown", key); document.body.append(d);
    wire?.(d.querySelector(".dt-sheet"), close);
    (d.querySelector("[aria-pressed=true]") || d.querySelector("[data-val]") || d.querySelector("[data-close]"))?.focus();
    return d;
  }

  // ---------- share cards ----------
  async function card() {
    const S = await import("./share-card.js"), th = theme();
    await document.fonts?.ready?.catch?.(() => {});
    const of = (t) => { const grid = yearGrid(values(t), t, { year, now: now() }); return { tracker: t, grid, stats: yearStats(grid) }; };
    if (D.tab === "year") return [S.drawStack({ rows: stack().map(of), theme: th, year }), `my-${year}-in-gradify.png`, `My ${year} in Gradify`];
    if (D.tab === "receipt") return [S.drawReceipt({ receipt: receipt(), theme: th }), "gradify-lock-in-receipt.png", "My lock-in receipt"];
    if (D.tab === "topics") { const c = topicTiles(courses)[course]; if (!c) return null; return [S.drawTopics({ course: c, theme: th }), "gradify-topics.png", c.name]; }
    if (D.tab === "grade") { const r = gradeNeeded(D.grade); if (!r) return null; return [S.drawGrade({ result: r, input: D.grade, theme: th, subject: D.grade.subject }), "gradify-grade-needed.png", "Grade needed"]; }
    const o = of(byId(D.focus)); return [S.drawDotStory({ ...o, theme: th, year }), `gradify-${o.tracker.id}-${year}.png`, `${o.tracker.name} ${year}`];
  }
  async function share(preview) {
    if (busy) return; busy = true;
    try {
      const made = await card(); if (!made) return;
      const [c, file, ttl] = made, S = await import("./share-card.js");
      if (!preview) { await S.shareCanvas(c, { file, title: ttl }); return; }
      // screenshot mode: the card alone, filling the screen, nothing else on it
      sheet(`<img class="dt-shot" src="${c.toDataURL("image/png")}" alt="${esc(ttl)}"><div class="dt-shotacts"><button type="button" class="dt-share" data-go-share>Share</button><button type="button" class="dt-ghost" data-go-save>Save image</button><button type="button" class="dt-ghost" data-close>Close</button></div>`, (box) => {
        box.classList.add("dt-shotbox");
        box.querySelector("[data-go-share]").addEventListener("click", () => S.shareCanvas(c, { file, title: ttl }));
        box.querySelector("[data-go-save]").addEventListener("click", () => S.saveCanvas(c, file));
      });
    } catch (e) { console.warn("Share card", e); } finally { busy = false; }
  }

  el.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || !el.contains(b)) return;
    const ds = b.dataset;
    if (ds.tab) { D.tab = ds.tab; save(); paint(); el.querySelector(`[data-tab="${ds.tab}"]`)?.focus(); }
    else if (ds.themePick) { D.theme = ds.themePick; save(); paint(); el.querySelector(`[data-theme-pick="${ds.themePick}"]`)?.focus(); }
    else if (ds.focus) { D.focus = ds.focus; save(); paint(); el.querySelector(`[data-focus="${CSS.escape(ds.focus)}"]`)?.focus(); }
    else if (ds.focusGo) { D.focus = ds.focusGo; D.tab = "story"; save(); paint(); }
    else if (ds.year) { year = Number(ds.year); paint(); }
    else if (ds.week != null) { D.week = Number(ds.week); save(); paint(); }
    else if (ds.course != null) { course = Number(ds.course); paint(); }
    else if (ds.log) logSheet(ds.log, b);
    else if ("share" in ds) share(false);
    else if ("preview" in ds) share(true);
  });
  el.addEventListener("change", (e) => {
    const s = e.target.closest("[data-stack]");
    if (s) { const id = s.dataset.stack; D.stack = s.checked ? [...D.stack.filter((x) => x !== id), id] : D.stack.filter((x) => x !== id); save(); paint(); el.querySelector(`[data-stack="${CSS.escape(id)}"]`)?.focus(); }
  });
  el.addEventListener("input", (e) => {
    const f = e.target.closest("[data-grade-form]"); if (!f) return;
    const fd = new FormData(f); D.grade = { subject: String(fd.get("subject") || "").slice(0, 40), current: fd.get("current"), weight: fd.get("weight"), target: fd.get("target") }; save();
    const out = el.querySelector(".dt-need");
    if (out) out.innerHTML = needHtml();
  });
  paint();
  return { paint };
}
