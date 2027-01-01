/* The shell: navigation, every tap and drag, the sheets for adding and editing, and the focus timer. */
"use strict";

const $ = s => document.querySelector(s);
const view = $("#view");
const TABS = ["home", "today", "goals", "habits"];
let screen = (location.hash.slice(1) in SCREENS) ? location.hash.slice(1) : "home";

/* ---------- drawing ---------- */
function chrome() {
  const t = parse(today()), n = doneCount();
  $("#top").innerHTML = `
    <button class="brand" data-a="settings" aria-label="Settings">little by little</button>
    <span class="chip date">${icon("cal")}${WEEKDAYS[t.getDay()]}, ${MONTHS[t.getMonth()]} ${t.getDate()}</span>
    <button class="chip focus-chip" data-a="go" data-id="today">${pearl("#e0709a")}Focus <b id="focus-pill">${fmtClock(focusLeft())}</b></button>
    <span class="chip dayn">Day ${dayOfYear(today())} of ${daysInYear(t.getFullYear())}</span>
    <form class="add" data-f="add"><input name="t" placeholder="Goal, water, 20 pages, spent 4…" aria-label="Add a goal or log something" autocomplete="off"><button>Add</button></form>
    ${S.mode === "example" ? '<button class="chip mode" data-a="mode" title="Back to your own year">Example ✕</button>' : ""}
    <button class="round" data-a="search" aria-label="Search">${icon("search")}</button>
    <button class="round" data-a="bell" aria-label="What's left today">${icon("bell")}</button>
    <button class="round" data-a="themes" aria-label="Colours">${icon(S.night ? "moon" : "sun")}</button>`;
  const mon = monday(today());
  const week = ["M", "T", "W", "T", "F", "S", "S"].map((l, i) => { const on = D().log.find(e => e.d === addDays(mon, i)); return `<span>${pearl(on ? CATS[on.c].c : "#dadcea")}<small>${l}</small></span>`; }).join("");
  const left = daysInYear(t.getFullYear()) - dayOfYear(today());
  $("#side").innerHTML = NAV.map(([id, label, ic, group], i) => (NAV[i - 1]?.[3] === group ? "" : `<small class="side-h">${group}</small>`) + `<button class="${id === screen ? "on" : ""}" data-a="go" data-id="${id}" ${id === screen ? 'aria-current="page"' : ""}>${icon(ic)}${label}</button>`).join("") +
    `<div class="side-foot"><small><b>This week</b></small><div class="week">${week}</div><small><b>My year</b></small><strong>${pct(n, YEAR_GOAL)}%</strong>${bar(pct(n, YEAR_GOAL), "#e0709a", "#6c93dc")}<small>${left} days left.<br>Plenty of time.</small></div>`;
  $("#tabs").innerHTML = NAV.filter(x => TABS.includes(x[0])).map(([id, label, ic]) => `<button class="${id === screen ? "on" : ""}" data-a="go" data-id="${id}">${icon(ic)}<span>${label}</span></button>`).join("") +
    `<button class="${TABS.includes(screen) ? "" : "on"}" data-a="more">${icon("more")}<span>More</span></button>`;
}

function render(fresh) {
  const keep = {};
  view.querySelectorAll("#hab-scroll, .way-scroll, .todo-list").forEach((x, i) => keep[i] = [x.scrollLeft, x.scrollTop]);
  const focused = document.activeElement && view.contains(document.activeElement) ? document.activeElement : null;
  const key = focused && (focused.closest("form")?.dataset.f);
  chrome();
  view.className = fresh ? "enter" : "";
  view.dataset.screen = screen;
  document.body.dataset.screen = screen;
  view.innerHTML = SCREENS[screen]();
  view.querySelectorAll("#hab-scroll, .way-scroll, .todo-list").forEach((x, i) => {
    if (!fresh && keep[i]) [x.scrollLeft, x.scrollTop] = keep[i];
    else if (x.id === "hab-scroll") x.scrollLeft = x.scrollWidth;
  });
  if (key) view.querySelector(`form[data-f="${key}"] input`)?.focus({ preventScroll: true });
}
const commit = () => { ripple(); save(); render(false); };

function go(id) {
  if (!SCREENS[id]) return;
  screen = id; UI.month = null; UI.area = null; UI.week = 0; UI.cal = null; UI.mm = null;
  closeSheet();
  try { history.replaceState(null, "", "#" + id); } catch { /* a sandboxed preview has no history */ }
  render(true);
  view.scrollTop = 0; scrollTo(0, 0);
}

let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text; el.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 2600);
}

/* ---------- sheets ---------- */
let sheetDone = null;
function openSheet(title, body) {
  const el = $("#sheet");
  el.hidden = false;
  el.innerHTML = `<div class="scrim" data-a="close"></div><div class="panel" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="card-h"><h2>${esc(title)}</h2><button class="round" data-a="close" aria-label="Close">${icon("x")}</button></div>${body}</div>`;
}
function closeSheet() { $("#sheet").hidden = true; $("#sheet").innerHTML = ""; sheetDone = null; }

/* fields: [name, label, type, value, options] */
function form(title, fields, onSave, onDelete) {
  const html = fields.map(([name, label, type, value, options]) => {
    if (type === "cat") return `<fieldset><legend>${label}</legend><div class="chips">${CATS.map((c, i) => `<label class="chip pick" style="--c:${c.c}"><input type="radio" name="${name}" value="${i}" ${i === value ? "checked" : ""}><i></i>${c.n}</label>`).join("")}</div></fieldset>`;
    if (type === "select") return `<label>${label}<select name="${name}">${options.map(([v, l]) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
    if (type === "range") return `<label>${label} <output>${value}</output><input type="range" class="pink" name="${name}" min="0" max="100" value="${value}" oninput="this.parentNode.querySelector('output').value=this.value"></label>`;
    if (type === "area") return `<label>${label}<textarea name="${name}">${esc(value)}</textarea></label>`;
    return `<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${type === "number" ? 'step="any" min="0" inputmode="decimal"' : ""} autocomplete="off"></label>`;
  }).join("");
  openSheet(title, `<form data-f="sheet">${html}<div class="actions">${onDelete ? '<button type="button" class="pill danger" data-a="delete">Delete</button>' : ""}<button class="pill dark">Save</button></div></form>`);
  sheetDone = { onSave, onDelete, sure: false };
}
const remove = (list, item) => { const i = list.indexOf(item); if (i >= 0) list.splice(i, 1); };

const editors = {
  event(day, b) {
    const isNew = !b; b = b || { t: "", c: 4, start: 540, dur: 60 };
    const times = []; for (let m = 360; m < 1440; m += 15) times.push([String(m), clock12(m)]);
    if (!times.some(x => x[0] === String(b.start))) times.unshift([String(b.start), clock12(b.start)]);
    form(isNew ? shortDate(day) : "Edit", [["t", "What is it?", "text", b.t], ["c", "Which part of life?", "cat", b.c], ["day", "Day", "date", day], ["start", "Starts", "select", String(b.start), times]],
      v => {
        if (!v.t) return;
        const to = v.day || day, d = { t: v.t, c: +v.c, start: +v.start };
        if (!isNew) remove(D().schedule[day], b);
        (D().schedule[to] = D().schedule[to] || []).push(Object.assign(isNew ? { id: uid(), dur: 60 } : b, d));
      },
      !isNew && (() => remove(D().schedule[day], b)));
  },
  pill(p) {
    const isNew = !p; p = p || { t: "" };
    form(isNew ? "Add one" : "Edit", [["t", "What do you take?", "text", p.t]], v => { if (!v.t) return; if (isNew) D().pills.push({ id: uid(), t: v.t, taken: {} }); else p.t = v.t; }, !isNew && (() => remove(D().pills, p)));
  },
  free(x) {
    const isNew = !x; x = x || { t: "", since: today() };
    form(isNew ? "Count the days" : "Edit", [["t", "Days without…", "text", x.t], ["since", "Counting from", "date", x.since]], v => { if (!v.t) return; const d = { t: v.t, since: v.since || today() }; if (isNew) D().free.push(Object.assign({ id: uid() }, d)); else Object.assign(x, d); }, !isNew && (() => remove(D().free, x)));
  },
  todo(t, day) {
    const isNew = !t; t = t || { t: "", c: 0, due: day || "", pri: 2 };
    form(isNew ? "A little goal" : "Edit little goal", [["t", "What is it?", "text", t.t], ["c", "Which part of life?", "cat", t.c], ["due", "Due (leave blank for any time)", "date", t.due || ""], ["pri", "Priority", "select", String(t.pri ?? 2), PRIORITIES.map((x, i) => [String(i), x])]],
      v => { if (!v.t) return; const d = { t: v.t, due: v.due, pri: +v.pri }; if (isNew) D().todos.push({ id: uid(), c: +v.c, done: null, ...d }); else { Object.assign(t, d); if (!t.done) t.c = +v.c; } },
      !isNew && (() => remove(D().todos, t)));
  },
  habit(h) {
    const isNew = !h; h = h || { t: "", c: 0, icon: "star" };
    form(isNew ? "A new habit" : "Edit habit", [["t", "What will you do?", "text", h.t], ["c", "Which part of life?", "cat", h.c], ["icon", "Icon", "select", h.icon, [["star", "Star"], ["book", "Book"], ["card", "Money"], ["move", "Move"], ["heart", "Heart"], ["home", "Home"], ["moon", "Moon"], ["sun", "Sun"]]]],
      v => { if (!v.t) return; const d = { t: v.t, short: v.t, c: +v.c, icon: v.icon }; if (isNew) D().habits.push(Object.assign({ id: uid(), days: {}, best: 0 }, d)); else Object.assign(h, d); },
      !isNew && (() => remove(D().habits, h)));
  },
  big(b, unit) {
    const isNew = !b; b = b || { t: "", unit: unit || "steps", cur: 0, target: 5, steps: [], verb: "I get there in" };
    form(isNew ? "A big goal" : "Edit big goal", [["t", "The big goal", "text", b.t], ["unit", "Counted in", "select", b.unit, [["steps", "Steps"], ["hours", "Hours"], ["dollars", "Money"], ["books", "Books"]]], ["cur", "So far", "number", b.cur], ["target", "Finish line", "number", b.target],
      ["steps", "The way there (one step on each line)", "area", b.steps.map(s => s.t).join("\n")], ["why", "Why this one matters", "text", b.why || ""], ["by", "By when", "date", b.by || ""]],
      v => {
        if (!v.t) return;
        const steps = v.steps.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 8).map(x => b.steps.find(s => s.t === x) || { t: x });
        if (!steps.length) steps.push({ t: v.t });
        const d = { t: v.t, unit: v.unit, cur: +v.cur || 0, target: +v.target || 1, steps, why: v.why, by: v.by };
        if (isNew) {
          const colors = ["#b52f68", "#6c93dc", "#9b86d6", "#e0709a"];
          const nb = Object.assign({ id: uid(), color: colors[D().big.length % 4], pace: v.unit === "dollars" ? 25 : v.unit === "hours" ? 2 : .5, tasks: [], verb: "I get there in" }, d);
          D().big.push(nb); UI.big = nb.id;
        } else Object.assign(b, d);
      },
      !isNew && (() => { remove(D().big, b); UI.big = null; D().dreams.forEach(x => { if (x.big === b.id) Object.assign(x, { big: null, cur: b.cur, target: b.target, unit: b.unit }); }); }));
  },
  dream(x) {
    const isNew = !x; x = x || { t: "", art: "sky", big: "", cur: 0, target: 100, unit: "dollars" };
    form(isNew ? "A dream" : "Edit dream", [["t", "What are you dreaming of?", "text", x.t], ["big", "Follows a big goal?", "select", x.big || "", [["", "No, count it here"], ...D().big.map(b => [b.id, b.t])]],
      ["cur", "So far (if counted here)", "number", x.cur ?? 0], ["target", "Finish line", "number", x.target ?? 100], ["unit", "Counted in", "text", x.unit || ""],
      ["art", "Picture", "select", x.art, [["sky", "Clouds"], ["stars", "Night sky"], ["town", "Seaside town"], ["candles", "Candles"], ["shoes", "Running shoes"], ["sofa", "Cosy room"], ["books", "Books"], ["mugs", "Pottery"]]]],
      v => {
        if (!v.t) return;
        const d = { t: v.t, big: v.big || null, cur: +v.cur || 0, target: +v.target || 1, unit: v.unit.trim(), art: v.art };
        if (isNew) D().dreams.push(Object.assign({ id: uid(), color: CATS[D().dreams.length % 6].c }, d)); else Object.assign(x, d);
      },
      !isNew && (() => remove(D().dreams, x)));
    if (!isNew) $("#sheet form").insertAdjacentHTML("afterbegin", `<button type="button" class="pill" data-a="photo" data-id="${x.id}">${x.photo ? "Change photo" : "Use my own photo"}</button>${x.photo ? `<button type="button" class="pill" data-a="unphoto" data-id="${x.id}">Back to drawing</button>` : ""}`);
  },
  book(b) {
    const isNew = !b; b = b || { t: "", page: 0, pages: 300 };
    form(isNew ? "A book" : "Edit book", [["t", "Title", "text", b.t], ["page", "Page you're on", "number", b.page ?? 0], ["pages", "Pages in the book", "number", b.pages ?? 300]],
      v => { if (!v.t) return; const d = { t: v.t, page: +v.page || 0, pages: +v.pages || 1 }; if (isNew) D().books.unshift(Object.assign({ id: uid() }, d)); else Object.assign(b, d); },
      !isNew && (() => remove(D().books, b)));
  },
  note(n) {
    form("Edit note", [["text", "Note", "area", n.text], ["c", "Colour", "cat", n.c]],
      v => { if (v.text) Object.assign(n, { text: v.text, c: +v.c }); }, () => remove(D().notes, n));
  },
  block(b) {
    const isNew = !b; b = b || { t: "", c: 4, start: 600, dur: 60 };
    const times = []; for (let m = DAY_START; m < DAY_END; m += 15) times.push([String(m), `${timeLabel(m)} ${m < 720 ? "am" : "pm"}`]);
    form(isNew ? "Add to my day" : "Edit", [["t", "What is it?", "text", b.t], ["c", "Which part of life?", "cat", b.c], ["start", "Starts", "select", String(b.start), times], ["dur", "How long", "select", String(b.dur), [["30", "30 minutes"], ["45", "45 minutes"], ["60", "1 hour"], ["75", "1¼ hours"], ["90", "1½ hours"], ["120", "2 hours"]]]],
      v => {
        if (!v.t) return;
        const t = today(), list = D().schedule[t] = D().schedule[t] || [];
        const d = { t: v.t, c: +v.c, dur: +v.dur, start: Math.min(+v.start, DAY_END - +v.dur) };
        if (isNew) list.push(Object.assign({ id: uid() }, d)); else Object.assign(b, d);
      },
      !isNew && (() => remove(D().schedule[today()], b)));
  }
};

function freeSlot(dur) {
  const list = D().schedule[today()] || [];
  for (let s = DAY_START; s + dur <= DAY_END; s += 15) if (!list.some(b => s < b.start + b.dur && s + dur > b.start)) return s;
  return DAY_END - dur;
}

function searchSheet() {
  openSheet("Search", `<input id="q" placeholder="Goals, habits, notes, books…" aria-label="Search" autocomplete="off"><ul class="results" id="results"></ul>`);
  const d = D();
  const all = [
    ...d.todos.map(x => [x.t, "Little goal", "home"]), ...d.big.map(x => [x.t, "Big goal", "goals"]), ...d.habits.map(x => [x.t, "Habit", "habits"]),
    ...d.dreams.map(x => [x.t, "Dream", "dreams"]), ...d.recipes.map(x => [x.t, "Recipe", "meals"]), ...d.gifts.map(x => [`${x.person} ${x.idea}`, "Gift", "gifts"]), ...d.trips.map(x => [x.t, "Trip", "trips"]), ...d.content.map(x => [x.t, "Content", "content"]), ...d.books.map(x => [x.t, "Book", "reading"]), ...d.notes.map(x => [x.text, "Note", "notes"]),
    ...NAV.map(x => [x[1], "Screen", x[0]])
  ];
  const q = $("#q");
  q.oninput = () => {
    const s = q.value.trim().toLowerCase();
    $("#results").innerHTML = s ? all.filter(x => x[0].toLowerCase().includes(s)).slice(0, 12).map(x => `<li><button data-a="go" data-id="${x[2]}"><b>${esc(x[0])}</b><small>${x[1]}</small></button></li>`).join("") || "<li class='none'>Nothing by that name.</li>" : "";
  };
  q.focus();
}

function settingsSheet() {
  openSheet("Settings", `<form data-f="name"><label>Your name<input name="name" value="${esc(S.data.mine.name)}" placeholder="What should I call you?" autocomplete="off"></label><label>Money in<select name="currency">${Object.entries(CURRENCIES).map(([k, n]) => `<option value="${k}" ${(S.currency || guessCurrency()) === k ? "selected" : ""}>${k} ${n}</option>`).join("")}</select></label><button class="pill dark">Save</button></form>
    <div class="menu">
      <button data-a="mode">${S.mode === "example" ? "Back to my own year" : "Look at the example year"}</button>
      <button data-a="themes">Colours</button>
      <button data-a="intro">Play the opening again</button>
      <button data-a="export">Save a backup</button>
      <button data-a="import">Restore a backup</button>
      <button data-a="reset" class="danger">${S.mode === "example" ? "Reset the example" : "Erase my year"}</button>
    </div>`);
}

/* ---------- focus timer ---------- */
function startFocus() {
  const f = S.focus;
  if (f.end) { f.left = focusLeft(); f.end = null; cancelNotify(); return; }
  if (f.left <= 0) f.left = f.len;
  f.end = Date.now() + f.left * 1000;
  notifyLater(f.left, "Focus done", "Lovely. One little one at a time.");
}
setInterval(() => {
  const left = focusLeft();
  const pill = $("#focus-pill"), big = $("#focus-time");
  if (pill) pill.textContent = fmtClock(left);
  if (big) {
    big.textContent = fmtClock(left);
    const arc = big.closest(".ring").querySelector(".arc"), C = 2 * Math.PI * 44;
    const p = 1 - left / S.focus.len; arc.style.opacity = p > 0 ? 1 : 0; arc.setAttribute("stroke-dasharray", `${C * p} ${C}`);
  }
  if (S.focus.end && left === 0) { S.focus.end = null; S.focus.left = S.focus.len; buzz("success"); toast("Focus done. Lovely."); commit(); }
}, 1000);

/* ---------- taps ---------- */
const actions = {
  go: el => go(el.dataset.id),
  close: () => closeSheet(),
  more: () => openSheet("More", `<div class="menu grid-menu">${NAV.filter(x => !TABS.includes(x[0])).map(([id, l, ic, group], i, xs) => (xs[i - 1]?.[3] === group ? "" : `<small class="side-h">${group}</small>`) + `<button data-a="go" data-id="${id}">${icon(ic)}${l}</button>`).join("")}<button data-a="settings">${icon("gear")}Settings</button></div>`),
  settings: settingsSheet,
  search: searchSheet,
  bell: () => {
    const t = today(), todos = todaysTodos().filter(x => !x.done), hab = D().habits.filter(h => !h.days[t]);
    openSheet("Still waiting, no rush", todos.length + hab.length ? `<ul class="results">${todos.map(x => `<li><button data-a="go" data-id="home"><b>${esc(x.t)}</b><small>Little goal</small></button></li>`).join("")}${hab.map(x => `<li><button data-a="go" data-id="habits"><b>${esc(x.t)}</b><small>Habit</small></button></li>`).join("")}</ul>` : "<p>All done for today. Lovely.</p>");
  },
  themes: () => openSheet("Colours", `<div class="swatches">${THEMES.map(([id, label, , c]) => `<button class="${themeOf()[0] === id ? "on" : ""}" data-a="theme" data-id="${id}" style="background:linear-gradient(135deg,${c.join(",")})"><span>${label}</span></button>`).join("")}</div>`),
  theme: el => { S.theme = el.dataset.id; applyTheme(); closeSheet(); commit(); },
  week: el => { UI.week = +el.dataset.id ? (UI.week || 0) + +el.dataset.id : 0; render(false); },
  "new-on": el => editors.event(el.dataset.id),
  "edit-event": el => editors.event(el.dataset.day, D().schedule[el.dataset.day].find(b => b.id === el.dataset.id)),
  "m-open": el => { UI.area = +el.dataset.id; render(false); },
  "m-back": () => { UI.area = null; render(false); },
  "m-center": () => form("The middle of it all", [["t", "Your one big dream", "text", D().mandala.center]], v => { if (v.t) D().mandala.center = v.t; }),
  "m-rename": () => { const a = D().mandala.areas[UI.area]; form("This area", [["t", "Name", "text", a.t]], v => { if (v.t) a.t = v.t; }); },
  "m-cell": el => {
    const c = D().mandala.areas[UI.area].cells[+el.dataset.id];
    form(c.t ? "Edit square" : "A small step", [["t", "Step", "text", c.t], ["done", "Done?", "select", c.done ? "1" : "", [["", "Not yet"], ["1", "Done"]]]], v => { c.t = v.t; c.done = !!(v.t && v.done); });
  },
  "pin-photo": () => { $("#file").dataset.id = "vision"; $("#file").click(); },
  "pin-quote": () => form("Words for the board", [["t", "Words", "area", ""]], v => { if (v.t) D().vision.push({ id: uid(), type: "quote", text: v.t }); }),
  unpin: el => {
    if (!el.dataset.sure) { el.dataset.sure = 1; el.classList.add("sure"); return toast("Tap again to remove it."); }
    remove(D().vision, D().vision.find(v => v.id === el.dataset.id)); commit();
  },
  "set-word": () => form("Word of the year", [["t", "One word", "text", D().word]], v => { D().word = v.t; }),
  affirm: () => { D().affirmation++; buzz(); commit(); },
  "sleep-exact": () => {
    const s = sleepOf(), times = []; for (let m = 0; m < 1440; m += 15) times.push([String(m), clock12(m)]);
    form("Last night", [["bed", "Went to bed", "select", String(s.bed), times], ["wake", "Woke up", "select", String(s.wake), times]], v => { D().sleep[today()] = { bed: +v.bed, wake: +v.wake }; });
  },
  "pages-today": el => { const t = today(); D().pages[t] = Math.max(0, (D().pages[t] || 0) + +el.dataset.id); buzz(); commit(); },
  mood: el => { D().mood[today()] = +el.dataset.id; buzz(); commit(); },
  "new-pill": () => editors.pill(),
  "edit-pill": el => editors.pill(D().pills.find(p => p.id === el.dataset.id)),
  "pill-take": el => { const p = D().pills.find(x => x.id === el.dataset.id), t = today(); if (p.taken[t]) delete p.taken[t]; else { p.taken[t] = 1; buzz("success"); } commit(); },
  "new-free": () => editors.free(),
  "edit-free": el => editors.free(D().free.find(x => x.id === el.dataset.id)),
  unline: el => {
    if (!el.dataset.sure) { el.dataset.sure = 1; el.classList.add("sure"); return toast("Tap again to remove it."); }
    D().review[el.dataset.k].splice(+el.dataset.id, 1); commit();
  },
  thought: el => { const k = el.dataset.k; form("In your words", [["t", "Write it", "area", D().review[k]]], v => { D().review[k] = v.t; }); },
  mode: () => {
    S.mode = S.mode === "example" ? "mine" : "example"; UI.big = null; UI.filter = null; UI.december = false; UI.month = null;
    save(); closeSheet(); render(true);
    toast(S.mode === "mine" ? "This one is yours. It saves as you go." : "The example year.");
    if (S.mode === "mine" && !D().name) settingsSheet();
  },
  intro: () => { closeSheet(); playIntro(); },
  reset: el => {
    if (el.dataset.sure) { S.data[S.mode] = fillData(S.mode === "example" ? exampleData() : myData()); seedMine(S); UI.big = null; closeSheet(); commit(); toast("Done."); }
    else { el.dataset.sure = 1; el.textContent = "Tap again to erase. This can't be undone."; }
  },
  export: () => exportBackup(JSON.stringify(S)),
  import: () => $("#backup").click(),
  todo: el => { toggleTodo(el.dataset.id); commit(); },
  "new-todo": () => editors.todo(),
  "edit-todo": el => editors.todo(D().todos.find(x => x.id === el.dataset.id)),
  "open-big": el => { UI.big = el.dataset.id; go("goals"); },
  "pick-big": el => { UI.big = el.dataset.id; render(false); },
  "new-big": () => editors.big(),
  "edit-big": el => editors.big(bigById(el.dataset.id)),
  "big-task": el => { toggleBigTask(UI.big, el.dataset.id); commit(); },
  step: el => {
    const b = bigById(UI.big), s = b.steps[+el.dataset.id];
    s.done = s.done ? null : today();
    if (b.unit === "steps") b.cur = clamp(b.cur + (s.done ? 1 : -1), 0, b.target);
    buzz(s.done ? "success" : "light"); commit();
  },
  "new-block": () => editors.block(),
  "plan-head": el => {
    const h = D().head.find(x => x.id === el.dataset.id), t = today();
    (D().schedule[t] = D().schedule[t] || []).push({ id: uid(), t: h.t, c: h.c, start: freeSlot(45), dur: 45 });
    remove(D().head, h); buzz(); commit();
  },
  "del-head": el => { remove(D().head, D().head.find(x => x.id === el.dataset.id)); buzz(); commit(); },
  focus: () => { startFocus(); commit(); },
  "focus-set": () => form("Focus", [["label", "What on?", "text", S.focus.label || ""], ["len", "For how long?", "select", String(S.focus.len / 60), [["10", "10 minutes"], ["15", "15 minutes"], ["25", "25 minutes"], ["45", "45 minutes"], ["60", "60 minutes"]]]],
    v => { const len = +v.len * 60; if (len !== S.focus.len) { S.focus = { len, left: len, end: null }; cancelNotify(); } S.focus.label = v.label; }),
  water: el => { const t = today(), i = +el.dataset.id; D().water[t] = (D().water[t] || 0) === i + 1 ? i : i + 1; buzz(); commit(); },
  filter: el => { const i = +el.dataset.id; UI.filter = UI.filter === i ? null : i; render(false); },
  day: el => {
    const day = el.dataset.id, list = D().log.filter(e => e.d === day);
    openSheet(`${MONTHS[parse(day).getMonth()]} ${parse(day).getDate()}`, `<ul class="results">${list.map(e => `<li><span><b>${esc(e.t)}</b>${tag(e.c)}</span></li>`).join("") || "<li class='none'>Nothing ticked that day.</li>"}</ul><button class="pill dark" data-a="log-day" data-id="${day}">Add one for this day</button>`);
  },
  "log-day": el => form("What did you do?", [["t", "Little goal", "text", ""], ["c", "Which part of life?", "cat", 0]],
    v => { if (v.t) D().log.push({ id: uid(), d: el.dataset.id, c: +v.c, t: v.t }); }),
  habit: el => { toggleHabit(el.dataset.id, el.dataset.day); commit(); },
  "new-habit": () => editors.habit(),
  "edit-habit": el => editors.habit(D().habits.find(x => x.id === el.dataset.id)),
  rate: () => { const m = balanceNow(), v = D().balance[m]; form("How does it feel today?", AXES.map((a, i) => ["a" + i, a, "range", v[i]]), out => { D().balance[m] = AXES.map((_, i) => +out["a" + i]); UI.month = null; }); },
  love: el => {
    const k = `${today()}|${el.dataset.id}`, axis = +el.dataset.axis, on = !D().loveDone[k];
    const v = D().balance[balanceNow()];
    v[axis] = clamp(v[axis] + (on ? 1 : -1), 0, 100);
    if (on) { D().loveDone[k] = 1; logGoal(el.dataset.id, [0, 1, 2, 3, 4, 5, 3, 2][axis], k); } else { delete D().loveDone[k]; unlog(k); }
    buzz(on ? "success" : "light"); commit();
  },
  "new-dream": () => editors.dream(),
  "edit-dream": el => editors.dream(D().dreams.find(x => x.id === el.dataset.id)),
  "add-dream": el => {
    const x = D().dreams.find(d => d.id === el.dataset.id), n = +el.dataset.n;
    if (x.big) { bumpBig(x.big, n); } else x.cur += n;
    buzz("success"); commit(); toast("Added. A little more color.");
  },
  photo: el => { $("#file").dataset.id = el.dataset.id; $("#file").click(); },
  unphoto: el => { delete D().dreams.find(d => d.id === el.dataset.id).photo; closeSheet(); commit(); },
  december: () => { UI.december = !UI.december; buzz(); render(false); },
  "new-book": () => editors.book(),
  "edit-book": el => editors.book(D().books.find(x => x.id === el.dataset.id)),
  pages: el => { const b = D().books.find(x => x.id === el.dataset.id); b.page = Math.min(b.pages, b.page + +el.dataset.n); buzz(); commit(); },
  "finish-book": el => {
    const b = D().books.find(x => x.id === el.dataset.id);
    b.done = today(); b.page = b.pages;
    const goal = D().big.find(x => x.unit === "books"); if (goal) goal.cur++;
    logGoal(`Finished ${b.t}`, 0, b.id); buzz("success"); commit(); toast("On the shelf it goes.");
  },
  "edit-note": el => editors.note(D().notes.find(x => x.id === el.dataset.id)),
  delete: el => {
    if (!sheetDone.sure) { sheetDone.sure = true; el.textContent = "Tap again to delete"; return; }
    sheetDone.onDelete(); closeSheet(); commit();
  }
};

document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]");
  if (el && actions[el.dataset.a]) actions[el.dataset.a](el);
});

document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, String(x).trim()]));
  const kind = f.dataset.f;
  if (kind === "sheet") { const done = sheetDone; closeSheet(); done.onSave(v); return commit(); }
  if (kind === "name") { S.data.mine.name = v.name; S.currency = v.currency; closeSheet(); return commit(); }
  if (!v.t) return;
  if (LIFE_FORMS[kind]) { LIFE_FORMS[kind](v); f.reset(); buzz(); return commit(); }
  if (kind === "event") { const e = addEvent(v.t, today()); UI.week = Math.round((parse(monday(e.first)) - parse(monday(today()))) / 6048e5); toast(`${e.title}: ${e.repeat ? "repeating" : shortDate(e.first)}${e.start === null ? "" : ", " + clock12(e.start)}`); }
  if (kind.startsWith("line-")) D().review[kind.slice(5)].push(v.t);
  if (kind === "add") { const said = smartAdd(v.t); f.reset(); document.activeElement.blur(); toast(said); }
  if (kind === "head") D().head.push({ id: uid(), t: v.t, c: guessCat(v.t) });
  if (kind === "big-task") { const b = bigById(UI.big); b.tasks.push({ id: uid(), t: v.t, n: b.unit === "hours" ? 1 : 0 }); }
  if (kind === "note") { D().notes.push({ id: uid(), text: v.t, c: D().notes.length % 6, d: today() }); UI.draft.note = ""; }
  f.reset(); buzz(); commit();
});

function guessCat(t) {
  const s = t.toLowerCase();
  const rules = [[1, /\$|save|pay|bank|bill|budget|money/], [2, /mom|mum|dad|call|text|friend|date|love|family/], [3, /walk|run|gym|stretch|water|sleep|doctor|yoga|move/], [4, /email|work|shop|client|meeting|order|study|revise/], [5, /clean|drawer|laundry|plant|tidy|cook|parcel|home/]];
  return (rules.find(r => r[1].test(s)) || [0])[0];
}

/* ---------- sliders ---------- */
document.addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.draft) { UI.draft[el.dataset.draft] = el.value; return; }
  const kind = el.dataset.r; if (!kind) return;
  const v = +el.value;
  if (kind === "energy") {
    D().energy[today()] = v;
    $("#energy-n").textContent = v; $("#energy-w").textContent = energyWord(v);
    $("#energy-plan").innerHTML = energyPlan(v).map((x, i) => `<li>${pearl(CATS[i].c)}${x}</li>`).join("");
  }
  if (kind === "pace") {
    const b = bigById(UI.big); b.pace = v; const info = paceInfo(b);
    $("#pace-n").textContent = v; $("#pace-chart").innerHTML = paceChart(b);
    if (b.cur < b.target) { $("#pace-month").textContent = info.month; $("#pace-weeks").textContent = `${info.weeks} week${info.weeks === 1 ? "" : "s"} from now`; }
  }
  if (kind === "month") {
    UI.month = v;
    const d = D(), first = d.balance.findIndex(Boolean);
    $("#radar").innerHTML = radar(d.balance[first], d.balance.slice(0, v + 1).reverse().find(Boolean));
  }
});
document.addEventListener("change", e => {
  const kind = e.target.dataset.r;
  if (kind) { buzz(); save(); if (kind === "month") render(false); }
});

/* ---------- drag the moon and sun round the sleep dial ---------- */
let knob = null;
document.addEventListener("pointerdown", e => { const k = e.target.closest("[data-knob]"); if (k) { knob = k.dataset.knob; e.preventDefault(); } });
document.addEventListener("pointermove", e => {
  if (!knob) return;
  const r = $("#dial svg").getBoundingClientRect();
  const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) + Math.PI / 2;
  const m = (Math.round(((a / (2 * Math.PI) + 1) % 1) * 96) % 96) * 15, s = Object.assign({}, sleepOf());
  s[knob] = m; D().sleep[today()] = s;
  $("#dial").innerHTML = sleepDial(s.bed, s.wake); $("#bed-t").textContent = clock12(s.bed); $("#wake-t").textContent = clock12(s.wake);
});
document.addEventListener("touchmove", e => { if (knob) e.preventDefault(); }, { passive: false });
for (const type of ["pointerup", "pointercancel"]) document.addEventListener(type, () => { if (knob) { knob = null; buzz(); commit(); } });

/* ---------- drag things around the day ---------- */
let drag = null;
document.addEventListener("pointerdown", e => {
  const el = e.target.closest(".block"); if (!el || e.button) return;
  const block = (D().schedule[today()] || []).find(b => b.id === el.dataset.block);
  const lane = el.parentElement.getBoundingClientRect();
  drag = { el, block, y: e.clientY, x: e.clientX, from: block.start, perPx: (DAY_END - DAY_START) / lane.height, moved: false, ready: e.pointerType === "mouse" };
  /* on a touch screen, hold for a moment to pick it up so the page can still scroll */
  if (!drag.ready) drag.hold = setTimeout(() => { if (drag) { drag.ready = true; drag.el.classList.add("lifted"); buzz("medium"); } }, 220);
});
document.addEventListener("pointermove", e => {
  if (!drag) return;
  const dy = e.clientY - drag.y;
  if (!drag.ready) { if (Math.hypot(dy, e.clientX - drag.x) > 8) { clearTimeout(drag.hold); drag = null; } return; }
  if (!drag.moved && Math.abs(dy) < 5) return;
  drag.moved = true; drag.el.classList.add("lifted");
  const start = clamp(Math.round((drag.from + dy * drag.perPx) / 15) * 15, DAY_START, DAY_END - drag.block.dur);
  drag.block.start = start;
  drag.el.style.top = (start - DAY_START) / (DAY_END - DAY_START) * 100 + "%";
});
document.addEventListener("touchmove", e => { if (drag && drag.ready) e.preventDefault(); }, { passive: false });
const drop = cancelled => {
  if (!drag) return;
  clearTimeout(drag.hold);
  const d = drag; drag = null;
  d.el.classList.remove("lifted");
  if (d.moved) commit(); else if (!cancelled) editors.block(d.block);
};
document.addEventListener("pointerup", () => drop(false));
document.addEventListener("pointercancel", () => drop(true));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeSheet();
  const block = e.target.closest && e.target.closest(".block");
  if (block && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); editors.block(D().schedule[today()].find(b => b.id === block.dataset.block)); }
  if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); searchSheet(); }
  if ((e.metaKey || e.ctrlKey) && /^[0-9]$/.test(e.key)) { e.preventDefault(); go(NAV[(+e.key + 9) % 10][0]); }
});

/* ---------- files ---------- */
$("#file").addEventListener("change", e => {
  const file = e.target.files[0], id = e.target.dataset.id; if (!file) return;
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 700 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL("image/jpeg", .82);
    if (id === "vision") D().vision.push({ id: uid(), type: "photo", src: url });
    else D().dreams.find(d => d.id === id).photo = url;
    URL.revokeObjectURL(img.src); closeSheet(); commit();
  };
  img.src = URL.createObjectURL(file);
  e.target.value = "";
});
$("#listfile").addEventListener("change", async e => {
  const file = e.target.files[0]; if (!file) return;
  addedRegimen(loadRegimen(await file.text()));
  e.target.value = ""; commit();
});
$("#backup").addEventListener("change", async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const s = JSON.parse(await file.text());
    const ok = m => s.data && s.data[m] && ["log", "todos", "big", "habits", "dreams", "notes", "books"].every(k => Array.isArray(s.data[m][k]));
    if (!ok("mine") || !ok("example")) throw new Error("shape");
    Object.assign(S, s); seedMine(S); applyTheme(); closeSheet(); commit(); toast("Restored.");
  } catch { toast("That file isn't a little by little backup."); }
  e.target.value = "";
});

/* ---------- start ---------- */
Object.assign(actions, LIFE_ACTIONS);
function applyTheme() {
  S.night = themeOf()[2];
  document.documentElement.dataset.theme = themeOf()[0];
  document.documentElement.classList.toggle("night", S.night);
  paintSky();
  if (cap) quiet(cap.StatusBar.setStyle({ style: S.night ? "DARK" : "LIGHT" }));
}
async function start() {
  /* the iPhone keeps the year in its own preferences, which survive the web view's storage being cleared */
  if (cap) {
    try { const { value } = await cap.Preferences.get({ key: KEY }); const s = value && JSON.parse(value); if (s && s.data) Object.assign(S, s); } catch { /* keep what the web view had */ }
  }
  if (!S.currency) S.currency = guessCurrency();
  if (!S.theme) S.theme = S.night ? "bloom" : "sky";
  if (!S.focus) S.focus = { len: 1500, left: 1500, end: null, label: "" };
  seedMine(S);
  paintSky.w = innerWidth; paintSky.h = innerHeight;
  applyTheme();
  ripple();
  render(true);
  save();
  await document.fonts.ready;
  if (!/[?&]nointro/.test(location.search)) playIntro();
}
let resizeT;
addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(() => { if (paintSky.w !== innerWidth || Math.abs(paintSky.h - innerHeight) > 120) { paintSky.w = innerWidth; paintSky.h = innerHeight; paintSky(); } }, 150); });
start();
