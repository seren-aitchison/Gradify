/* The screens added from the second set of videos (week, vision, wellbeing, reflect), colour themes,
   and Seren's own starting year. Loaded after screens.js and before app.js. */
"use strict";

const AFFIRMATIONS = [
  "Small steps still move me forward.", "Done is better than perfect.", "I can begin again at any hour.",
  "What I am building is allowed to take time.", "Rest is part of the work.", "I keep the promises I make to myself."
];
const WEEK_AHEAD = 12;   /* how many weeks a repeating event is written out for */

/* ---------- data these screens need, added to any saved year that lacks it ---------- */
function fillData(d) {
  const defaults = {
    vision: [], word: "", affirmation: 0, sleep: {}, pages: {}, mood: {}, pills: [], free: [],
    review: { good: [], keep: [], improve: [], best: "", hardest: "", lesson: "" },
    mandala: { center: "My " + new Date().getFullYear(), areas: ["Mind", "Body", "Money", "Love", "Work", "Home", "Rest", "Fun"].map(t => ({ t, cells: Array.from({ length: 8 }, () => ({ t: "", done: false })) })) }
  };
  for (const k in defaults) if (d[k] === undefined) d[k] = defaults[k];
  return fillLife(d);
}

/* the first time: her name and her two projects. Public repository, so the second is described, not named. */
function seedMine(state) {
  fillData(state.data.example); fillData(state.data.mine);
  sampleLife(state.data.example);
  if (currency() !== "$") state.data.mine.habits.forEach(h => { if (h.t === "Put $5 away") h.t = h.short = `Put ${currency()}5 away`; });
  if (state.seeded) return state;
  const d = state.data.mine, now = iso(new Date());
  if (!d.name) d.name = "Seren";
  if (!d.big.length) {
    const task = t => ({ id: uid(), t, n: 0 });
    d.big.push(
      { id: "gradify", t: "Launch Gradify", unit: "steps", cur: 2, target: 5, color: "#b52f68", pace: .25, verb: "Live by",
        steps: [{ t: "Website live", done: now }, { t: "First TestFlight", done: now }, { t: "Try it with students" }, { t: "App Store listing" }, { t: "On the App Store" }],
        tasks: [task("Test it on my own phone"), task("Ask three students to try it"), task("Write the App Store listing")] },
      { id: "astro", t: "Launch my astrology app", unit: "steps", cur: 0, target: 5, color: "#6c93dc", pace: .25, verb: "Live by",
        steps: [{ t: "On my phone" }, { t: "TestFlight" }, { t: "Privacy and terms" }, { t: "Paid plan" }, { t: "Launch" }],
        tasks: [task("Run the first build on my phone"), task("Write the privacy policy"), task("Choose a bundle ID")] }
    );
    d.dreams.push({ id: "d-gradify", t: "Gradify", big: "gradify", art: "books", color: "#b52f68" }, { id: "d-astro", t: "My astrology app", big: "astro", art: "stars", color: "#6c93dc" });
    d.todos.push({ id: uid(), t: "Test Gradify on my phone", c: 4, done: null }, { id: uid(), t: "One hour on my astrology app", c: 4, done: null });
    d.mandala.areas[4].t = "Gradify";
    d.mandala.areas[7].t = "Astrology app";
    ["Website live", "First TestFlight", "Try it with students", "App Store listing"].forEach((t, i) => d.mandala.areas[4].cells[i] = { t, done: i < 2 });
  }
  state.mode = "mine";
  state.seeded = 1;
  return state;
}

ARTS.stars = function () {
  const r = rng(13);
  let s = R(0, 0, 300, 260, "#262a5c") + C(214, 76, 40, "#f6e7c1") + C(232, 66, 36, "#262a5c");
  for (let i = 0; i < 70; i++) s += C(r() * 300, r() * 220, .6 + r() * 1.8, "#fff", .4 + r() * .6);
  s += '<path d="M46 176L92 128l40 22 44-56 38 40" fill="none" stroke="#f0d9a8" stroke-width="1.5" opacity=".8"/>';
  for (const [x, y] of [[46, 176], [92, 128], [132, 150], [176, 94], [214, 134]]) s += C(x, y, 5, "#fff3d0");
  return s + P("M0 230Q80 196 160 222T300 208V260H0Z", "#3b3b78");
};

/* ---------- typing an event: "dentist Tue 4pm", "pilates every mon wed 8am", "mum's birthday 20 dec" ---------- */
const DAY_WORDS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
function parseEvent(text, base) {
  let rest = " " + text + " ", date = null, start = null, repeat = null;
  const take = re => { const m = rest.match(re); if (m) rest = rest.replace(m[0], " "); return m; };
  let m = take(/\s(?:at\s+)?([01]?\d|2[0-3])(?::([0-5]\d))?\s*(am|pm)(?=\s)/i);
  if (m) start = ((+m[1] % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0)) * 60 + +(m[2] || 0);
  else if ((m = take(/\s(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)(?=\s)/))) start = +m[1] * 60 + +m[2];
  const dayRe = "(?:mon|tues?|wed(?:nes)?|thu(?:rs?)?|fri|satu?r?|sun)(?:day)?s?";
  if (take(/\s(every ?day|daily)(?=\s)/i)) repeat = [0, 1, 2, 3, 4, 5, 6];
  else if ((m = take(new RegExp(`\\severy\\s+(${dayRe}(?:(?:\\s*(?:,|and|&)\\s*|\\s+)${dayRe})*)(?=\\s)`, "i"))))
    repeat = [...new Set(m[1].toLowerCase().split(/[\s,&]+/).filter(w => w !== "and").map(w => DAY_WORDS.indexOf(w.slice(0, 3))).filter(i => i >= 0))];
  if (!repeat) {
    const months = MONTHS.map(x => x.slice(0, 3).toLowerCase()).join("|");
    if (take(/\stoday(?=\s)/i)) date = base;
    else if (take(/\stomorrow(?=\s)/i)) date = addDays(base, 1);
    else if ((m = take(new RegExp(`\\s(?:on\\s+)?(?:(${months})[a-z]*\\s+(\\d{1,2})|(\\d{1,2})(?:st|nd|rd|th)?\\s+(${months})[a-z]*)(?=\\s)`, "i")))) {
      const mo = MONTHS.findIndex(x => x.slice(0, 3).toLowerCase() === (m[1] || m[4]).toLowerCase()), day = +(m[2] || m[3]), y = parse(base).getFullYear();
      date = iso(new Date(y, mo, day, 12));
      if (date < base) date = iso(new Date(y + 1, mo, day, 12));
    } else if ((m = take(new RegExp(`\\s(?:on\\s+|next\\s+)?(${dayRe})(?=\\s)`, "i")))) {
      const want = DAY_WORDS.indexOf(m[1].toLowerCase().slice(0, 3)), have = (parse(base).getDay() + 6) % 7;
      date = addDays(base, (want - have + 7) % 7);
    }
  }
  const title = rest.replace(/\s+/g, " ").trim() || text.trim();
  return { title: title[0].toUpperCase() + title.slice(1), date: date || base, dated: !!date, start, repeat };
}
function addEvent(text, base) {
  const e = parseEvent(text, base), series = e.repeat ? uid() : null;
  const dates = [];
  if (e.repeat) for (let i = 0; i < WEEK_AHEAD * 7; i++) { const day = addDays(base, i); if (e.repeat.includes((parse(day).getDay() + 6) % 7)) dates.push(day); }
  else dates.push(e.date);
  dates.forEach(day => (D().schedule[day] = D().schedule[day] || []).push({ id: uid(), t: e.title, c: guessCat(e.title), start: e.start ?? 540, dur: 60, series }));
  return { ...e, first: dates[0] };
}

/* ---------- Week ---------- */
function weekScreen() {
  const from = addDays(monday(today()), 7 * (UI.week || 0)), days = Array.from({ length: 7 }, (_, i) => addDays(from, i));
  const cols = days.map((day, i) => {
    const list = (D().schedule[day] || []).slice().sort((a, b) => a.start - b.start);
    return `<section class="card wday ${day === today() ? "today" : ""}"><button class="wday-h" data-a="new-on" data-id="${day}" aria-label="Add to ${shortDate(day)}"><small>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small><b>${parse(day).getDate()}</b></button>
      <div class="wday-list">${list.map(b => `<button class="ev" style="--c:${CATS[b.c].c};--s:${CATS[b.c].soft}" data-a="edit-event" data-day="${day}" data-id="${b.id}"><b>${esc(b.t)}</b><small>${timeLabel(b.start)} ${b.start < 720 ? "am" : "pm"}</small></button>`).join("") || '<span class="free">Free</span>'}</div></section>`;
  }).join("");
  return head("Type it the way you'd say it", "My", "week", `<div class="chips"><button class="chip" data-a="week" data-id="-1" aria-label="Previous week">‹</button><button class="chip" data-a="week" data-id="0">${shortDate(from)} – ${shortDate(days[6])}</button><button class="chip" data-a="week" data-id="1" aria-label="Next week">›</button></div>`) +
    `<form class="card quick" data-f="event"><input name="t" placeholder="dentist Tue 4pm" aria-label="Add an event" autocomplete="off"><button class="pill pink">Add</button></form>
    <div class="week-grid">${cols}</div>`;
}

/* ---------- Vision ---------- */
function visionScreen() {
  const d = D(), m = d.mandala, at = UI.area;
  const cell = (label, cls, attr) => `<button class="m-cell ${cls}" ${attr}><span>${label}</span></button>`;
  let grid;
  if (at === null) {
    const order = [0, 1, 2, 3, null, 4, 5, 6, 7];
    grid = order.map(i => i === null ? cell(esc(m.center), "centre", 'data-a="m-center"')
      : cell(`${esc(m.areas[i].t)}<small>${m.areas[i].cells.filter(c => c.done).length}/${m.areas[i].cells.filter(c => c.t).length}</small>`, "area-cell", `data-a="m-open" data-id="${i}" style="--c:${CATS[i % 6].c};--s:${CATS[i % 6].soft}"`)).join("");
  } else {
    const a = m.areas[at], order = [0, 1, 2, 3, null, 4, 5, 6, 7];
    grid = order.map(i => i === null ? cell(esc(a.t), "centre", 'data-a="m-rename"')
      : cell(a.cells[i].t ? esc(a.cells[i].t) : "+", `${a.cells[i].done ? "done" : ""} ${a.cells[i].t ? "" : "blank"}`, `data-a="m-cell" data-id="${i}"`)).join("");
  }
  const board = d.vision.map((v, i) => v.type === "photo"
    ? `<button class="pin photo" style="--r:${(i * 37) % 7 - 3}deg" data-a="unpin" data-id="${v.id}" aria-label="Photo. Tap to remove"><img src="${v.src}" alt=""></button>`
    : `<button class="pin note-pin" style="--r:${(i * 53) % 7 - 3}deg;--s:${CATS[i % 6].soft}" data-a="unpin" data-id="${v.id}">${esc(v.text)}</button>`).join("");
  return head("See it before it happens", "My", "vision", `<div class="chips"><button class="chip" data-a="pin-photo">+ Photo</button><button class="chip" data-a="pin-quote">+ Words</button></div>`) +
    `<div class="g-vision">
      <div class="vision-side">
        ${card("word", "Word of the year", `<button class="link" data-a="set-word">Change</button>`, `<p class="fancy">${esc(d.word || "Choose one")}</p><p class="affirm">“${AFFIRMATIONS[d.affirmation % AFFIRMATIONS.length]}”</p><button class="pill" data-a="affirm">Another</button>`)}
        ${card("mandala", at === null ? "My goal grid" : esc(m.areas[at].t), at === null ? "Tap a square" : `<button class="link" data-a="m-back">‹ All</button>`, `<div class="m-grid">${grid}</div>`)}
      </div>
      ${card("board-card", "Vision board", d.vision.length ? "Tap one to remove it" : "", d.vision.length ? `<div class="board">${board}</div>` : empty("Pin photos and words for the year you want.", "pin-photo", "Add a photo"))}
    </div>`;
}

/* ---------- Wellbeing ---------- */
const hm = m => `${Math.floor(m / 60)}h ${pad(m % 60)}m`;
const clock12 = m => `${Math.floor(m / 60) % 12 || 12}:${pad(m % 60)} ${m < 720 ? "am" : "pm"}`;
function sleepDial(bed, wake) {
  const at = m => { const a = m / 1440 * 2 * Math.PI - Math.PI / 2; return [100 + 78 * Math.cos(a), 100 + 78 * Math.sin(a)]; };
  const len = (wake - bed + 1440) % 1440, [x1, y1] = at(bed), [x2, y2] = at(wake);
  let ticks = ""; for (let h = 0; h < 24; h++) { const a = h / 24 * 2 * Math.PI - Math.PI / 2; ticks += `<line x1="${100 + 62 * Math.cos(a)}" y1="${100 + 62 * Math.sin(a)}" x2="${100 + (h % 6 ? 65 : 68) * Math.cos(a)}" y2="${100 + (h % 6 ? 65 : 68) * Math.sin(a)}" class="gl"/>`; }
  return `<svg viewBox="0 0 200 200" class="chart dial-svg" role="img" aria-label="Asleep ${hm(len)}">
    <circle cx="100" cy="100" r="78" fill="none" stroke="var(--track)" stroke-width="18"/>${ticks}
    <path d="M${x1},${y1} A78,78 0 ${len > 720 ? 1 : 0} 1 ${x2},${y2}" fill="none" stroke="#9b86d6" stroke-width="18" stroke-linecap="round"/>
    <g class="knob" data-knob="bed"><circle cx="${x1}" cy="${y1}" r="13" fill="#fff" stroke="#6c93dc" stroke-width="3"/><text x="${x1}" y="${y1 + 4}" text-anchor="middle">☾</text></g>
    <g class="knob" data-knob="wake"><circle cx="${x2}" cy="${y2}" r="13" fill="#fff" stroke="#e0709a" stroke-width="3"/><text x="${x2}" y="${y2 + 4}" text-anchor="middle">☀</text></g>
    <text x="100" y="104" text-anchor="middle" class="dial-n">${hm(len)}</text><text x="100" y="124" text-anchor="middle">${len >= 420 && len <= 540 ? "good" : len >= 360 ? "fair" : "short"}</text></svg>`;
}
const sleepOf = () => D().sleep[today()] || { bed: 1380, wake: 420 };
const MOODS = ["😔", "😕", "😐", "🙂", "🥰"];
function moodMonth() {
  return `<div class="mood-grid">${Array.from({ length: 28 }, (_, i) => { const day = addDays(today(), i - 27), v = D().mood[day]; return `<i title="${shortDate(day)}">${v === undefined ? "" : MOODS[v]}</i>`; }).join("")}</div>`;
}
function cycleCard() {
  const c = D().cycle;
  if (!c.last) return card("", "Cycle", "optional", `<div class="empty"><p>Add a start date to see the next one coming. It stays on this device.</p><button class="pill" data-a="cycle-edit">Add</button></div>`);
  const since = daysBetween(c.last, today()), day = (since % c.length + c.length) % c.length + 1, left = c.length - day + 1;
  return card("", "Cycle", addBtn("cycle-edit", "", "Edit"), `<p class="giant">${day}</p><p>day of ${c.length}, next in ${left} day${left === 1 ? "" : "s"}</p>${bar(pct(day, c.length), "#e0709a", "#9b86d6")}`);
}
function wellbeingScreen() {
  const d = D(), t = today(), s = sleepOf(), pages = d.pages[t] || 0, water = d.water[t] || 0;
  const moods = MOODS, names = ["Low", "Meh", "Okay", "Good", "Lovely"];
  return head("Look after the person doing it all", "How I'm", "doing") +
    `<div class="grid g-well">
      ${card("sleep-card", "Sleep", D().sleep[t] ? "logged" : "drag the moon and sun", `<div id="dial">${sleepDial(s.bed, s.wake)}</div><div class="ends"><span>Bed <b id="bed-t">${clock12(s.bed)}</b></span><span>Up <b id="wake-t">${clock12(s.wake)}</b></span></div><button class="link" data-a="sleep-exact">Set exact times</button>`)}
      ${card("water", "Water", `${water} of 8`, `<div class="glasses">${Array.from({ length: 8 }, (_, i) => `<button class="glass ${i < water ? "full" : ""}" data-a="water" data-id="${i}" aria-label="Glass ${i + 1}"></button>`).join("")}</div>`)}
      ${card("pages-card", "Reading", "goal 20 pages", `<div class="step-row"><button class="round" data-a="pages-today" data-id="-1" aria-label="One page fewer">−</button><p class="giant">${pages}</p><button class="round" data-a="pages-today" data-id="1" aria-label="One page more">+</button></div><p class="foot">pages today</p>${bar(pct(pages, 20), "#e0709a", "#9b86d6")}`)}
      ${card("mood-card", "How are you today?", d.mood[t] === undefined ? "" : names[d.mood[t]], `<div class="moods">${moods.map((x, i) => `<button class="${d.mood[t] === i ? "on" : ""}" data-a="mood" data-id="${i}" aria-label="${names[i]}" aria-pressed="${d.mood[t] === i}">${x}</button>`).join("")}</div>`)}
      ${card("pills-card", "Supplements and meds", `<button class="link" data-a="new-pill">+ Add</button>`, d.pills.length ? `<ul class="todo-list">${d.pills.map(p => `<li class="todo ${p.taken[t] ? "done" : ""}"><button class="tick" style="--c:#9b86d6" data-a="pill-take" data-id="${p.id}" aria-pressed="${!!p.taken[t]}" aria-label="${esc(p.t)}">${p.taken[t] ? icon("check") : ""}</button><button class="label" data-a="edit-pill" data-id="${p.id}">${esc(p.t)}</button></li>`).join("")}</ul>` : `<div class="empty"><p>Add what you take, then tick it off.</p></div>`)}
      ${card("", "Movement", "goal 30 minutes", `<div class="step-row"><button class="round" data-a="move-today" data-id="-5" aria-label="Five minutes fewer">−</button><p class="giant">${d.move[t] || 0}</p><button class="round" data-a="move-today" data-id="5" aria-label="Five minutes more">+</button></div><p class="foot">minutes today</p>${bar(pct(d.move[t] || 0, 30), "#9b86d6", "#76c3cb")}`)}
      ${card("", "Mood, four weeks", "", moodMonth())}
      ${cycleCard()}
      ${card("free-card", "Days without", `<button class="link" data-a="new-free">+ Add</button>`, d.free.length ? d.free.map(f => { const n = Math.max(0, Math.round((parse(t) - parse(f.since)) / 864e5)); const next = [1, 3, 7, 14, 30, 60, 100, 365].find(x => x > n) || n + 100; return `<div class="free-row"><button data-a="edit-free" data-id="${f.id}"><b>${n}</b><span>days ${esc(f.t)}</span><small>next medal at ${next}</small></button>${bar(pct(n, next), "#76c3cb", "#9b86d6")}</div>`; }).join("") : `<div class="empty"><p>Sugar, scrolling, late nights. Count the days.</p></div>`)}
    </div>`;
}

/* ---------- Reflect ---------- */
function weekLetter() {
  const from = monday(today()), log = D().log.filter(e => e.d >= from && e.d <= today());
  if (!log.length) return "This week is still blank, and that's fine. One little thing is enough to start it.";
  const days = new Set(log.map(e => e.d)).size, n = [0, 0, 0, 0, 0, 0]; log.forEach(e => n[e.c]++);
  const most = CATS[n.indexOf(Math.max(...n))].n, least = CATS[n.indexOf(Math.min(...n))].n;
  return `This week you ticked ${log.length} little goal${log.length === 1 ? "" : "s"} on ${days} day${days === 1 ? "" : "s"}. Most of them went to ${most}. If there's room, give ${least} a little something next.`;
}
function lineList() {
  const xs = Object.keys(D().lines).sort().reverse().slice(0, 7);
  return xs.length ? `<ul class="plan-list">${xs.map(k => `<li><small class="day-tag">${shortDate(k)}</small>${esc(D().lines[k])}</li>`).join("")}</ul>` : `<div class="empty"><p>One sentence about today. Read them back in December.</p></div>`;
}
function yearNumbers() {
  const log = yearLog(), by = Array(12).fill(0), moods = [0, 0, 0, 0, 0];
  log.forEach(e => by[parse(e.d).getMonth()]++);
  for (const k in D().mood) if (k.startsWith(String(yearOf()))) moods[D().mood[k]]++;
  const rows = [["Little goals done", log.length], ["Good days", new Set(log.map(e => e.d)).size], ["Best month", log.length ? MONTHS[by.indexOf(Math.max(...by))] : "—"], ["Longest run", `${runs().best} days`], ["Most felt", Math.max(...moods) ? MOODS[moods.indexOf(Math.max(...moods))] : "—"], ["Books finished", D().books.filter(b => b.done).length]];
  return `<ul class="plan-list">${rows.map(([a, b]) => `<li><span class="sub">${a}</span><b class="push">${b}</b></li>`).join("")}</ul>`;
}
function reflectScreen() {
  const r = D().review, y = yearOf(), first = monday(`${y}-01-04`), now = monday(today()), log = D().log;
  const squares = Array.from({ length: 52 }, (_, i) => {
    const from = addDays(first, i * 7), to = addDays(from, 7), n = log.filter(e => e.d >= from && e.d < to).length;
    return `<i class="${from === now ? "now" : ""}" style="${n ? `background:rgba(224,112,154,${Math.min(1, .25 + n / 9)})` : ""}" title="Week of ${shortDate(from)}: ${n}"></i>`;
  }).join("");
  const list = (key, title) => card("", title, "", `<ul class="lines">${r[key].map((x, i) => `<li><button data-a="unline" data-k="${key}" data-id="${i}" title="Tap to remove">${esc(x)}</button></li>`).join("")}</ul><form data-f="line-${key}" class="inline"><input name="t" placeholder="Add one…" aria-label="${title}" autocomplete="off"></form>`);
  const thought = (key, title) => card("thought", title, "", `<button class="thought-b" data-a="thought" data-k="${key}">${esc(r[key]) || "Tap to write"}</button>`);
  return head("Look back softly, plan boldly", "What the year is", "teaching me") +
    `<div class="g-reflect">
      ${card("weeks52", "My 52 weeks", "brighter means more done", `<div class="squares">${squares}</div>`)}
      ${card("letter", "This week", "", `<p class="affirm">${weekLetter()}</p>`)}
      <div class="two">${card("", "One line a day", addBtn("day-line", "", D().lines[today()] ? "Edit today" : "+ Today"), lineList())}${card("", "The year in numbers", String(y), yearNumbers())}</div>
      <div class="three">${list("good", "The good things")}${list("keep", "To keep")}${list("improve", "To improve")}</div>
      <div class="three">${thought("best", "Best moment")}${thought("hardest", "Hardest moment")}${thought("lesson", "Lesson I take with me")}</div>
    </div>`;
}

Object.assign(SCREENS, { week: weekScreen, vision: visionScreen, wellbeing: wellbeingScreen, reflect: reflectScreen });

/* ---------- colour themes ---------- */
const THEMES = [
  ["sky", "Cloud", false, ["#b9d6fa", "#d3dcf6", "#efd3e8"]],
  ["rose", "Rose", false, ["#f6bccd", "#f8d3dd", "#fbe7dc"]],
  ["sage", "Sage", false, ["#c6dccd", "#dde8d8", "#f3ead9"]],
  ["butter", "Butter", false, ["#f8e3a6", "#fbedc6", "#fdf3e2"]],
  ["lavender", "Lavender", false, ["#cdc2f3", "#ddd6f7", "#f3e4f4"]],
  ["bloom", "Plum night", true, ["#2a1a3d", "#48285a", "#7a4677"]],
  ["ocean", "Deep blue", true, ["#0c2a66", "#12479c", "#2474c9"]],
  ["cocoa", "Cocoa night", true, ["#231716", "#46292a", "#7c4a46"]]
];
const themeOf = () => THEMES.find(t => t[0] === S.theme) || THEMES[0];
