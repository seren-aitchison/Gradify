// Your year in Gradify, on the Journey page (journey.html) and the first tab of Progress in the app. Four views under
// one segmented control, and one Share action that makes a phone-shaped card of whichever is open
// (kit/game/share-card.js), with the card's style picked in the share sheet:
//   Year    one tracker: the headline number, three stats, and the year as a ribbon (a month a row, a capsule a day,
//           taller the more was done); the other trackers that have something in them listed under it
//   Week    the Lock-In Receipt
//   Topics  each unit of a course as a row of segments, one per lesson: done, started, not yet
//   Grade   the mark needed on the final
// Learning trackers fill themselves in; logged ones (study hours, rate my day, sleep…) are added with Log. The
// learner's own habits from the habits board show up as trackers too. The numbers are in kit/game/dots.js.
// Kept on this device ("gradify.dots"); own habits are read from the habits board's "gradify.habits".
//
//   mountDots(el, { events, courses, now })
import { TRACKERS, THEMES, DEFAULT_THEME, MONTH_NAMES, DEFAULT_STACK, DEFAULT_FOCUS, dayValues, levelOf, yearGrid, yearStats, monthStats, yearsWith, barColour, setLog, weekReceipt, gradeNeeded, topicTiles, topCourse } from "./dots.js";
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";

const KEY = "gradify.dots";
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode: lasts this visit */ } };
const TABS = [["year", "Year"], ["week", "Week"], ["topics", "Topics"], ["grade", "Grade"]];
const fmt = (n) => Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1 });
const longDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const DAY = 864e5;
const keyOf = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export function mountDots(el, { events = [], courses = [], now = () => Date.now() } = {}) {
  if (!el) return;
  const saved = read(KEY);
  let D = { theme: DEFAULT_THEME, tab: "year", focus: DEFAULT_FOCUS, logs: {}, grade: { current: 62, weight: 40, target: 70, subject: "" }, week: 0, ...saved };
  if (!THEMES[D.theme]) D.theme = DEFAULT_THEME;
  if (!TABS.some(([k]) => k === D.tab)) D.tab = "year";
  let year = new Date(now()).getFullYear(), course = 0, busy = false;
  const save = () => write(D);
  const evs = events.filter((e) => e.k !== "game");
  const names = Object.fromEntries(courses.map((c) => [c.slug, c.name || c.slug]));

  // every tracker: the built-in ones, then the learner's own habits (read only here: they're checked in on the board)
  function trackers() {
    const own = (read("gradify.habits").own || []).map((h) => ({ id: h.id, name: h.name, icon: "check", kind: "habit", levels: [{ min: 1, label: "Done" }], checks: h.checks || {} }));
    return [...Object.values(TRACKERS), ...own];
  }
  const byId = (id) => trackers().find((t) => t.id === id) || TRACKERS[DEFAULT_FOCUS];
  const values = (t) => dayValues(t, evs, t.kind === "habit" ? { [t.id]: t.checks } : D.logs);
  const theme = () => THEMES[D.theme];
  const full = (t) => { const grid = yearGrid(values(t), t, { year, now: now() }); return { tracker: t, grid, stats: yearStats(grid), months: monthStats(grid) }; };
  const yearSpan = () => ({ from: new Date(year, 0, 1).getTime(), to: new Date(year + 1, 0, 1).getTime() });
  const valueLabel = (t, v) => t.options?.find(([x]) => x === v)?.[1] || `${fmt(v)}${t.unit ? ` ${t.unit}${v === 1 ? "" : "s"}` : ""}`;

  // ---------- Year ----------
  function ribbonHtml({ tracker: t, grid, months }) {
    const th = theme(), n = t.levels.length;
    return grid.map((month, m) => `<div class="dt-rrow"><span class="dt-m">${MONTH_NAMES[m]}</span><span class="dt-rail">${Array.from({ length: 31 }, (_, i) => {
      const c = month[i]; if (!c) return `<i class="x"></i>`;
      const tip = esc(`${longDate(c.d)}: ${c.future ? "still to come" : c.v ? valueLabel(t, c.v) : "nothing"}`);
      return c.lvl && !c.future ? `<i title="${tip}" style="--h:${Math.round(34 + 66 * (c.lvl / n))}%;--c:${barColour(t, m, c.lvl, th)}"></i>` : `<i class="${c.today ? "now" : ""}" title="${tip}"></i>`;
    }).join("")}</span><span class="dt-n">${months[m].dots || "–"}</span></div>`).join("");
  }
  function yearHtml() {
    const f = full(byId(D.focus)), { tracker: t, stats: s } = f, top = topCourse(evs, { ...yearSpan(), names });
    const third = t.unit === "hour" ? ["Logged", fmt(s.total), "h"] : t.id === "learning" && top ? ["Top subject", top.name, ""] : t.scale === "mood" ? ["Average", s.dots ? (s.total / s.dots).toFixed(1) : "–", "/ 5"] : ["Total", fmt(s.total), ""];
    const others = trackers().filter((x) => x.id !== t.id).map(full).filter((o) => o.stats.dots);
    const years = yearsWith(trackers().map(values), now()), yi = years.indexOf(year);
    return `<div class="dt-bar">
        <label class="dt-select">${icon(t.icon || "check")}<span class="sr">Tracker</span><select data-focus>${trackers().map((x) => `<option value="${esc(x.id)}" ${x.id === t.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
        ${years.length > 1 ? `<span class="dt-step"><button type="button" data-year="${years[yi + 1] ?? ""}" ${years[yi + 1] ? "" : "disabled"} aria-label="Earlier year">‹</button><b>${year}</b><button type="button" data-year="${years[yi - 1] ?? ""}" ${yi > 0 ? "" : "disabled"} aria-label="Later year">›</button></span>` : ""}
        ${t.kind === "logged" && s.dots ? `<button type="button" class="dt-btn soft" data-log>${icon("pencil")}Log</button>` : ""}</div>
      <div class="dt-bento">
        ${s.dots ? `<article class="dt-tile dt-hero"><b>${fmt(s.dots)}</b><span><em>active day${s.dots === 1 ? "" : "s"}</em> of ${s.days} so far · ${Math.round(s.share * 100)}%</span></article>
        <article class="dt-tile"><small>Current run</small><b>${s.current}<i>days</i></b></article>
        <article class="dt-tile"><small>Best run</small><b>${s.best}<i>days</i></b></article>
        <article class="dt-tile"><small>${third[0]}</small><b class="${String(third[1]).length > 6 ? "sm" : ""}">${esc(third[1])}${third[2] ? `<i>${third[2]}</i>` : ""}</b></article>`
        : `<article class="dt-tile dt-hero dt-start"><div><small>${esc(t.name)}</small><h3>Start your ${year}</h3><p>${t.kind === "logged" ? "Log today and it becomes the first bar on your year. A minute a day, and by the end of term you'll have something worth sharing." : t.kind === "habit" ? "Check this habit in on the habits board and it fills in here." : "Finish a lesson, review some cards or answer a few questions and today fills itself in."}</p></div>
          ${t.kind === "logged" ? `<button type="button" class="dt-btn" data-log>${icon("pencil")}Log today</button>` : t.kind === "auto" ? `<a class="dt-btn" href="/explore.html">${icon("book")}Find a course</a>` : ""}</article>`}
        <article class="dt-tile dt-ribbon" role="img" aria-label="${esc(`${t.name} in ${year}, month by month: ${f.months.map((m) => `${MONTH_NAMES[m.m]} ${m.dots}`).join(", ")}`)}">${ribbonHtml(f)}</article>
        ${others.length ? `<article class="dt-tile dt-others"><small>Also this year</small><ul>${others.map((o) => { const max = Math.max(1, ...o.months.map((m) => m.dots)); return `<li><button type="button" data-go="${esc(o.tracker.id)}">${icon(o.tracker.icon || "check")}<span>${esc(o.tracker.name)}</span>
            <span class="dt-spark" aria-hidden="true">${o.months.map((m, i) => `<i style="--h:${Math.round(12 + 88 * (m.dots / max))}%;${m.dots ? `--c:${barColour({ ...o.tracker, scale: null }, i, 1, theme())}` : ""}"></i>`).join("")}</span><b>${fmt(o.stats.dots)}</b></button></li>`; }).join("")}</ul></article>` : ""}
      </div>
      <p class="dt-note">${t.kind === "logged" ? `Add a day with Log. ` : t.kind === "habit" ? "One of your habits: check it in on the habits board. " : "Fills itself in from what you do in Gradify. "}Kept on this device.</p>`;
  }

  // ---------- Week, Topics, Grade ----------
  const receipt = () => weekReceipt(evs, D.logs, { now: now(), weekOffset: D.week || 0, courseNames: names });
  function weekHtml() {
    const r = receipt(), f = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    return `<div class="dt-bar"><div class="dt-seg sm" role="radiogroup" aria-label="Week"><button type="button" role="radio" aria-checked="${!D.week}" data-week="0">This week</button><button type="button" role="radio" aria-checked="${D.week === -1}" data-week="-1">Last week</button></div></div>
      <article class="dt-receipt" aria-label="Lock-in receipt"><h3>GRADIFY</h3><p class="dt-rsub">LOCK-IN RECEIPT</p><p class="dt-rsub">${f(r.start).toUpperCase()} – ${f(r.end - 1).toUpperCase()}</p><hr>
        <dl>${r.lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><hr>
        ${r.top || r.bestDay ? `<dl>${r.top ? `<div><dt>Top subject</dt><dd>${esc(r.top)}</dd></div>` : ""}${r.bestDay ? `<div><dt>Best day</dt><dd>${longDate(r.bestDay.d).split(" ")[0]} · ${r.bestDay.xp} XP</dd></div>` : ""}</dl><hr>` : ""}
        <p class="dt-total"><span>TOTAL</span><span>${r.xp} XP</span></p>
        <p class="dt-rsub">${r.days >= 5 ? "*** LOCKED IN ***" : r.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *"}</p></article>`;
  }
  function topicsHtml() {
    const list = topicTiles(courses);
    if (!list.length) return `<article class="dt-tile dt-empty">${icon("book")}<p>Start a course and each unit shows up here, a segment per lesson, filling in as you go.</p><a class="dt-btn soft" href="/explore.html">Explore courses</a></article>`;
    course = Math.min(course, list.length - 1); const c = list[course], units = [];
    for (const t of c.tiles) { const u = units.at(-1); if (u && u.title === t.unit) u.tiles.push(t); else units.push({ title: t.unit || "", tiles: [t] }); }
    return `${list.length > 1 ? `<div class="dt-bar"><label class="dt-select">${icon("book")}<span class="sr">Course</span><select data-course>${list.map((x, i) => `<option value="${i}" ${i === course ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label></div>` : ""}
      <div class="dt-bento"><article class="dt-tile dt-hero"><b>${Math.round(c.pct * 100)}%</b><span><em>${esc(c.name)}</em> · ${c.done} of ${c.tiles.length} lessons done${c.started ? `, ${c.started} started` : ""}</span></article>
      <article class="dt-tile dt-units"><ul class="dt-key"><li><i class="d"></i>Done</li><li><i class="s"></i>Started</li><li><i></i>Not yet</li></ul>${units.map((u) => `<div class="dt-unit"><span>${esc(u.title)}</span><em>${u.tiles.filter((t) => t.s === 2).length}/${u.tiles.length}</em>
        <div class="dt-segs" role="img" aria-label="${esc(`${u.title}: ${u.tiles.filter((t) => t.s === 2).length} of ${u.tiles.length} done`)}">${u.tiles.map((t) => `<i class="${t.s === 2 ? "d" : t.s === 1 ? "s" : ""}" title="${esc(`${t.title} · ${["not yet", "started", "done"][t.s]}`)}"></i>`).join("")}</div></div>`).join("")}</article></div>`;
  }
  function needHtml() {
    const G = D.grade, r = gradeNeeded(G);
    return !r ? `<p class="dt-note">Fill in the three numbers (0–100).</p>` : r.already ? `<small>You've already got it</small><b>0%</b><p>on the final still finishes on ${esc(G.target)}%.</p>` : r.possible ? `<small>You need</small><b>${fmt(r.needed)}%</b><p>on the final to finish on ${esc(G.target)}%.</p>` : `<small>Out of reach this time</small><b>${fmt(r.best)}%</b><p>is the most you can finish on. Worth checking the resit rules.</p>`;
  }
  function gradeHtml() {
    const G = D.grade, row = (name, label, unit, attrs) => `<label><span>${label}</span><span class="dt-in"><input name="${name}" type="number" ${attrs} value="${esc(G[name])}" inputmode="decimal"><em>${unit}</em></span></label>`;
    return `<div class="dt-bento"><article class="dt-tile dt-hero dt-need" aria-live="polite">${needHtml()}</article>
      <form class="dt-tile dt-grade" data-grade-form>
        <label><span>Subject</span><span class="dt-in"><input name="subject" maxlength="40" value="${esc(G.subject || "")}" placeholder="Optional"></span></label>
        ${row("current", "Your mark so far", "%", 'min="0" max="100" step="0.1"')}${row("weight", "The final is worth", "%", 'min="1" max="100" step="1"')}${row("target", "You want to finish on", "%", 'min="0" max="100" step="0.1"')}</form></div>`;
  }

  function paint() {
    const th = theme();
    el.style.cssText = `--dt-bg:${th.bg};--dt-card:${th.card};--dt-ink:${th.ink};--dt-mute:${th.mute};--dt-line:${th.line};--dt-track:${th.track};--dt-accent:${th.spectrum ? "#f055dd" : th.accent};--dt-accent2:${th.spectrum ? "#4641ff" : th.ramp[1]}`;
    el.dataset.dark = th.dark ? "1" : "";
    el.innerHTML = `<header class="dt-top"><div><span class="dt-kick">Your year</span><h2>${year} in Gradify</h2></div>
        <button type="button" class="dt-btn" data-share>${icon("share")}Share</button></header>
      <div class="dt-seg" role="tablist" aria-label="Views">${TABS.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === D.tab}" data-tab="${k}">${l}</button>`).join("")}</div>
      <div class="dt-view" role="tabpanel">${{ year: yearHtml, week: weekHtml, topics: topicsHtml, grade: gradeHtml }[D.tab]()}</div>`;
  }

  // ---------- sheets ----------
  function sheet(html, wire, { cls = "" } = {}) {
    const back = document.activeElement, d = document.createElement("div");
    d.className = "dt-sheetbg"; d.innerHTML = `<div class="dt-sheet ${cls}" role="dialog" aria-modal="true" style="${el.style.cssText}" data-dark="${el.dataset.dark}">${html}</div>`;
    const close = () => { d.remove(); removeEventListener("keydown", key); back?.focus?.({ preventScroll: true }); };
    const key = (e) => { if (e.key === "Escape") close(); };
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) close(); });
    addEventListener("keydown", key); document.body.append(d);
    wire?.(d.querySelector(".dt-sheet"), close);
    (d.querySelector("[aria-checked=true]") || d.querySelector("[data-close]"))?.focus();
    return d;
  }
  // Log: pick a day from the last week, then a value
  function openLog() {
    const t = byId(D.focus); if (t.kind !== "logged") return;
    let day = keyOf(now());
    const days = Array.from({ length: 7 }, (_, i) => keyOf(now() - i * DAY));
    const draw = (box, close) => {
      const cur = D.logs[t.id]?.[day];
      box.innerHTML = `<header class="dt-sh">${icon(t.icon)}<b>${esc(t.name)}</b><button type="button" class="dt-x" data-close aria-label="Close">${icon("x")}</button></header>
        <div class="dt-days" role="radiogroup" aria-label="Day">${days.map((d, i) => `<button type="button" role="radio" aria-checked="${d === day}" data-day="${d}"><small>${i === 0 ? "Today" : i === 1 ? "Yest." : new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${Number(d.slice(8))}</b>${D.logs[t.id]?.[d] ? "<i></i>" : ""}</button>`).join("")}</div>
        <div class="dt-opts" role="group" aria-label="${esc(t.name)} on ${longDate(day)}">${t.options.map(([v, l]) => `<button type="button" data-val="${v}" aria-pressed="${cur === v}" style="--c:${barColour(t, new Date(`${day}T12:00`).getMonth(), levelOf(t, v), theme())}">${esc(l)}</button>`).join("")}</div>
        ${cur ? `<button type="button" class="dt-btn soft" data-val="0">Clear ${longDate(day)}</button>` : ""}`;
      box.querySelectorAll("[data-day]").forEach((b) => b.addEventListener("click", () => { day = b.dataset.day; draw(box, close); box.querySelector(`[data-day="${day}"]`)?.focus(); }));
      box.querySelectorAll("[data-val]").forEach((b) => b.addEventListener("click", () => { D.logs = setLog(D.logs, t.id, day, Number(b.dataset.val)); save(); paint(); close(); }));
    };
    sheet("", draw);
  }
  // Share: the card itself, its style, and one Share button
  async function card() {
    const S = await import("./share-card.js"), th = theme();
    await document.fonts?.ready?.catch?.(() => {});
    if (D.tab === "week") return [S.drawReceipt({ receipt: receipt(), theme: th }), "gradify-lock-in-receipt.png", "My lock-in receipt"];
    if (D.tab === "topics") { const c = topicTiles(courses)[course]; return c ? [S.drawTopics({ course: c, theme: th }), "gradify-topics.png", c.name] : null; }
    if (D.tab === "grade") { const r = gradeNeeded(D.grade); return r ? [S.drawGrade({ result: r, input: D.grade, theme: th, subject: D.grade.subject }), "gradify-grade-needed.png", "Grade needed"] : null; }
    const t = byId(D.focus), main = full(t), others = trackers().filter((x) => x.id !== t.id).map(full);
    return [S.drawYear({ main, others, theme: th, year, top: t.id === "learning" ? topCourse(evs, { ...yearSpan(), names }) : null }), `gradify-${t.id}-${year}.png`, `${t.name} · ${year}`];
  }
  async function openShare() {
    if (busy) return; busy = true;
    try {
      const S = await import("./share-card.js");
      let made = await card();
      if (!made) { el.querySelector("[data-grade-form] input")?.focus(); return; }
      sheet("", (box, close) => {
        box.classList.add("dt-shotbox");
        const draw = () => {
          const [c, , ttl] = made;
          box.innerHTML = `<img class="dt-shot" src="${c.toDataURL("image/png")}" alt="${esc(ttl)}">
            <div class="dt-seg sm" role="radiogroup" aria-label="Card style">${Object.entries(THEMES).map(([k, x]) => `<button type="button" role="radio" aria-checked="${k === D.theme}" data-style="${k}">${x.name}</button>`).join("")}</div>
            <div class="dt-shotacts"><button type="button" class="dt-btn" data-go-share>${icon("share")}Share</button><button type="button" class="dt-btn soft" data-go-save>${icon("upload")}Save image</button><button type="button" class="dt-x" data-close aria-label="Close">${icon("x")}</button></div>`;
          box.querySelectorAll("[data-style]").forEach((b) => b.addEventListener("click", async () => {
            D.theme = b.dataset.style; save(); paint(); made = await card(); draw();
            box.setAttribute("style", el.style.cssText); box.dataset.dark = el.dataset.dark; box.querySelector(`[data-style="${D.theme}"]`)?.focus();
          }));
          box.querySelector("[data-go-share]").addEventListener("click", () => S.shareCanvas(made[0], { file: made[1], title: made[2] }));
          box.querySelector("[data-go-save]").addEventListener("click", () => S.saveCanvas(made[0], made[1]));
        };
        draw();
      });
    } catch (e) { console.warn("Share card", e); } finally { busy = false; }
  }

  el.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || !el.contains(b)) return;
    const ds = b.dataset;
    if (ds.tab) { D.tab = ds.tab; save(); paint(); el.querySelector(`[data-tab="${ds.tab}"]`)?.focus(); }
    else if (ds.go) { D.focus = ds.go; save(); paint(); el.querySelector("[data-focus]")?.focus(); }
    else if (ds.year) { year = Number(ds.year); paint(); }
    else if (ds.week != null) { D.week = Number(ds.week); save(); paint(); el.querySelector(`[data-week="${ds.week}"]`)?.focus(); }
    else if ("log" in ds) openLog();
    else if ("share" in ds) openShare();
  });
  el.addEventListener("change", (e) => {
    if (e.target.matches("[data-focus]")) { D.focus = e.target.value; save(); paint(); el.querySelector("[data-focus]")?.focus(); }
    else if (e.target.matches("[data-course]")) { course = Number(e.target.value); paint(); el.querySelector("[data-course]")?.focus(); }
  });
  el.addEventListener("input", (e) => {
    const f = e.target.closest("[data-grade-form]"); if (!f) return;
    const fd = new FormData(f); D.grade = { subject: String(fd.get("subject") || "").slice(0, 40), current: fd.get("current"), weight: fd.get("weight"), target: fd.get("target") }; save();
    const out = el.querySelector(".dt-need"); if (out) out.innerHTML = needHtml();
  });
  paint();
  return { paint };
}
