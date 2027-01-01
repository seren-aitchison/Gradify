/* The ten screens. Each returns HTML from the current data; app.js handles the taps. */
"use strict";

/* id, label, icon, the group it sits under in the side bar and the More sheet */
const NAV = [
  ["home", "Home", "home", "Plan"], ["today", "Today", "sun", "Plan"], ["week", "Week", "week", "Plan"], ["calendar", "Calendar", "cal", "Plan"], ["tasks", "Tasks", "list", "Plan"],
  ["progress", "Progress", "trend", "Grow"], ["goals", "Projects", "flag", "Grow"], ["habits", "Habits", "heart", "Grow"], ["year", "My year", "grid", "Grow"], ["adds", "It adds up", "trend", "Grow"], ["balance", "Balance", "balance", "Grow"], ["reflect", "Reflect", "moon", "Grow"],
  ["money", "Money", "wallet", "Life"], ["meals", "Meals", "meal", "Life"], ["upkeep", "Upkeep", "spark", "Life"], ["gifts", "Gifts", "gift", "Life"], ["trips", "Trips", "plane", "Life"], ["regimen", "Regimen", "list", "Life"], ["wellbeing", "Wellbeing", "drop", "Life"], ["routines", "Routines", "repeat", "Life"],
  ["vision", "Vision", "eye", "Keep"], ["dreams", "Dreams", "image", "Keep"], ["reading", "Reading", "book", "Keep"], ["content", "Content", "video", "Keep"], ["notes", "Notes", "note", "Keep"]
];
const UI = { month: null, filter: null, big: null, december: false, draft: {}, week: 0, area: null };

const card = (cls, title, right, body) => `<section class="card ${cls}">${title ? `<div class="card-h"><h2>${title}</h2>${right ? `<span>${right}</span>` : ""}</div>` : ""}${body}</section>`;
const head = (kicker, plain, fancy, extra = "") => `<div class="head"><div><p>${kicker}</p><h1>${plain} <em>${fancy}</em></h1></div>${extra}</div>`;
const empty = (text, action, label) => `<div class="empty"><p>${text}</p>${action ? `<button class="pill dark" data-a="${action}">${label}</button>` : ""}</div>`;
const tag = c => `<span class="tag" style="--c:${CATS[c].c};--s:${CATS[c].soft}">${CATS[c].n}</span>`;

const todoRow = t => `<li class="todo ${t.done ? "done" : ""}">
  <button class="tick" style="--c:${CATS[t.c].c}" data-a="todo" data-id="${t.id}" aria-pressed="${!!t.done}" aria-label="${esc(t.t)}">${t.done ? icon("check") : ""}</button>
  <button class="label" data-a="edit-todo" data-id="${t.id}">${esc(t.t)}</button>${tag(t.c)}</li>`;
/* a task with a date waits for its day, unless it's one of the top three */
const todaysTodos = () => D().todos.filter(t => t.done ? t.done === today() : !t.due || t.due <= today() || t.top);

/* ---------- Home ---------- */
function weekBars() {
  const end = monday(today()), log = yearLog(), cols = [];
  for (let w = 9; w >= 0; w--) {
    const from = addDays(end, -7 * w), to = addDays(from, 7);
    cols.push({ from, items: log.filter(e => e.d >= from && e.d < to), now: w === 0 });
  }
  const past = cols.slice(0, 9).filter(c => c.items.length);
  const avg = past.length ? Math.round(past.reduce((a, c) => a + c.items.length, 0) / past.length) : 0;
  const html = cols.map(c => `<div class="wk"><div class="stack">${c.items.slice(0, 12).map(e => `<i style="background:${CATS[e.c].c}"></i>`).join("")}</div><small>${c.now ? "now" : parse(c.from).getDate() <= 7 ? shortDate(c.from) : parse(c.from).getDate()}</small></div>`).join("");
  return card("weeks", "Little goals per week", avg ? `${avg} a week on average` : "", `<div class="wk-row">${html}</div>`);
}

function home() {
  const d = D(), n = doneCount(), todos = todaysTodos(), r = runs();
  const h = new Date().getHours(), greet = S.mode === "example" || h < 12 ? "Good morning," : h < 18 ? "Good afternoon," : "Good evening,";
  const t = parse(today());
  const recent = []; let acc = 0;
  for (let i = 20; i >= 0; i--) { acc += d.log.filter(e => e.d === addDays(today(), -i)).length; recent.push(acc + (acc ? .25 * Math.sin(i * 1.7) : 0)); }
  const pot = d.big.find(b => b.unit === "dollars");
  const name = S.mode === "example" ? (S.data.mine.name || "you") : (d.name || "you");

  return head(`${WEEKDAYS[t.getDay()]}, ${MONTHS[t.getMonth()]} ${t.getDate()}`, greet, esc(name), comingChips()) + glance() +
  `<div class="grid g-home">
    ${card("ring-card", "My year so far", "Every tick fills it", yearRing(yearLog(), `<strong>${pct(n, YEAR_GOAL)}%</strong><span>${n} of ${YEAR_GOAL}</span>`) + `<div class="legend">${CATS.map(c => `<span><i style="background:${c.c}"></i>${c.n}</span>`).join("")}</div>`)}
    ${card("todos", "Little goals for today", `${todos.filter(x => x.done).length} of ${todos.length}`, todos.length ? `<ul class="todo-list">${todos.map(todoRow).join("")}</ul>` : empty("Nothing here yet. Add your first little goal.", "new-todo", "Add a little goal"))}
    ${card("streak", "Good days in a row", `Best: ${r.best}`, `<div class="big-row"><p class="huge">${r.now}<small>${r.now === 1 ? "day" : "days"}</small></p>${spark(recent)}</div><div class="pearls">${Array.from({ length: 14 }, (_, i) => pearl(i < Math.min(14, r.now) ? CATS[i % 6].c : "#d9dbe8")).join("")}</div>`)}
    ${pot ? card("pot", pot.id === "portugal" ? "Trip to Portugal" : esc(pot.t), `${money(pot.target)}${pot.id === "portugal" ? " by August" : ""}`, `<div class="big-row"><p class="huge">${money(pot.cur)}</p><div class="thumb">${artSvg(pot.id === "portugal" ? "town" : "sky")}</div></div>${bar(pct(pot.cur, pot.target), "#6c93dc", "#9b86d6")}<p class="foot">every little one counts</p>`)
      : card("pot", "Something to save for", "", empty("A trip, a class, a rainy day.", "new-big", "Start a pot"))}
    ${card("bigs", "Projects", d.big.length ? `${d.big.length} going` : "", d.big.length ? `<div class="big-grid">${d.big.map(b => `<button class="mini" data-a="open-big" data-id="${b.id}"><span class="mini-h"><b>${esc(b.t)}</b><em style="color:${b.color}">${pct(b.cur, b.target)}%</em></span><small>${b.unit === "dollars" ? `${money(b.cur)} of ${money(b.target)}` : b.unit === "books" ? `${b.cur} read` : `${b.cur} of ${b.target} ${b.unit}`}</small>${bar(pct(b.cur, b.target), b.color)}</button>`).join("")}</div>` : empty("Four big ones is plenty.", "new-big", "Add a project"))}
    ${weekBars()}
  </div>`;
}

/* ---------- Today ---------- */
const DAY_START = 420, DAY_END = 1320;
const hourLabel = m => { const h = Math.floor(m / 60); return `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`; };
const timeLabel = m => `${Math.floor(m / 60) % 12 || 12}:${pad(m % 60)}`;
const energyWord = v => v < 25 ? "running low" : v < 50 ? "getting there" : v < 80 ? "good energy" : "on a roll";
const energyPlan = v => v < 35 ? ["One tiny thing", "Then a real break", "Early night"] : v < 65 ? ["Easy ones first", "A short walk", "Stop at six"] : ["Labels first", "Then the call", "Easy evening"];
const fmtClock = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
const focusLeft = () => S.focus && S.focus.end ? Math.max(0, Math.round((S.focus.end - Date.now()) / 1000)) : (S.focus ? S.focus.left : 1500);

function todayScreen() {
  const d = D(), t = today(), blocks = (d.schedule[t] || []).slice().sort((a, b) => a.start - b.start);
  const now = S.mode === "example" ? 645 : new Date().getHours() * 60 + new Date().getMinutes();
  const water = d.water[t] || 0, energy = d.energy[t] ?? 50, count = todaysTodos().length;
  const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const y = m => (m - DAY_START) / (DAY_END - DAY_START) * 100;
  let hours = ""; for (let m = DAY_START; m < DAY_END; m += 60) hours += `<span class="hour" style="top:${y(m)}%">${hourLabel(m)}</span>`;
  const plan = `<div class="day" id="day">${hours}<div class="lane">${blocks.map(b => `<button class="block" data-block="${b.id}" style="top:${y(b.start)}%;height:${b.dur / (DAY_END - DAY_START) * 100}%;--c:${CATS[b.c].c};--s:${CATS[b.c].soft}"><b>${esc(b.t)}</b><small>${CATS[b.c].n} · ${timeLabel(b.start)}</small></button>`).join("")}</div>${now >= DAY_START && now <= DAY_END ? `<div class="now" style="top:${y(now)}%"></div>` : ""}</div>`;
  const left = focusLeft(), total = (S.focus && S.focus.len) || 1500;
  return head(`${words[count] || count} little goal${count === 1 ? "" : "s"}, one day`, "Today, without", "the rush") +
  `<div class="grid g-today">
    ${card("plan", "My day", `<button class="link" data-a="new-block">+ Add</button> Drag things around`, plan)}
    ${card("head-list", "Get it out of my head", `${d.head.length} left`, `<form data-f="head"><input name="t" placeholder="Type anything…" aria-label="Something on your mind" autocomplete="off"></form><ul>${d.head.map(h => `<li style="--s:${CATS[h.c].soft}"><button class="label" data-a="del-head" data-id="${h.id}" title="Done with it">${esc(h.t)}</button><button class="chip" data-a="plan-head" data-id="${h.id}">Plan it</button></li>`).join("")}</ul>`)}
    ${card("focus", "Focus", `<button class="link" data-a="focus-set">${Math.round(total / 60)} minutes</button>`, `${ring((1 - left / total) * 100, `<strong id="focus-time">${fmtClock(left)}</strong><span>${esc((S.focus && S.focus.label) || (S.mode === "example" ? "candle labels" : "one thing"))}</span>`, "focus-ring")}<button class="pill pink" data-a="focus">${S.focus && S.focus.end ? "Pause" : left < total && left > 0 ? "Resume" : "Start"}</button>`)}
    ${card("energy", "Energy today", "Slide it", `<div class="energy-n"><strong id="energy-n">${energy}</strong><span id="energy-w">${energyWord(energy)}</span></div><input type="range" class="rainbow" min="0" max="100" value="${energy}" data-r="energy" aria-label="Energy today"><small class="sub">Good for today</small><ul class="plan-list" id="energy-plan">${energyPlan(energy).map((x, i) => `<li>${pearl(CATS[i].c)}${x}</li>`).join("")}</ul>`)}
    ${card("water", "Water", `${water} of 8`, `<div class="glasses">${Array.from({ length: 8 }, (_, i) => `<button class="glass ${i < water ? "full" : ""}" data-a="water" data-id="${i}" aria-label="Glass ${i + 1}"></button>`).join("")}</div><p class="foot">${water >= 8 ? "All eight. Lovely." : water >= 5 ? `${["", "One", "Two", "Three"][8 - water]} more before dinner` : "Sip as you go"}</p>`)}
  </div>`;
}

/* ---------- My year ---------- */
function yearScreen() {
  const y = yearOf(), log = yearLog(), counts = catCounts(), n = log.length, t = today();
  const byDay = {}; log.forEach(e => (byDay[e.d] = byDay[e.d] || []).push(e.c));
  const months = MONTHS.map((name, m) => {
    const first = (new Date(y, m, 1).getDay() + 6) % 7, len = new Date(y, m + 1, 0).getDate();
    let cells = "<span></span>".repeat(first), total = 0;
    for (let day = 1; day <= len; day++) {
      const key = `${y}-${pad(m + 1)}-${pad(day)}`, cs = byDay[key] || [];
      total += cs.length;
      const c = UI.filter !== null ? (cs.includes(UI.filter) ? UI.filter : null) : (cs.length ? cs[0] : null);
      cells += `<button class="dy ${c !== null ? "on" : ""} ${key === t ? "today" : ""}" ${c !== null ? `style="background:${CATS[c].c}"` : ""} data-a="day" data-id="${key}" ${key > t ? "disabled" : ""}>${day}</button>`;
    }
    return card("month", name, total || "", `<div class="dow">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<span>${x}</span>`).join("")}</div><div class="days">${cells}</div>`);
  }).join("");
  const left = daysInYear(y) - dayOfYear(t), max = Math.max(...counts, 1);
  const q = []; for (let i = 6; i < 12; i++) q.push(i);
  return head("One little goal a day", "My whole", "year", `<div class="chips">${CATS.map((c, i) => `<button class="chip ${UI.filter === i ? "on" : ""}" style="--c:${c.c}" data-a="filter" data-id="${i}"><i></i>${c.n} <b>${counts[i]}</b></button>`).join("")}</div>`) +
  `<div class="g-year"><div class="months">${months}</div><div class="year-side">
    ${card("done-card", "Done", `day ${dayOfYear(t)}`, `<p class="giant">${n}</p><p>of ${YEAR_GOAL} little goals</p>${bar(pct(n, YEAR_GOAL), "#e0709a", "#6c93dc")}`)}
    ${card("", "Where they went", "", CATS.map((c, i) => `<div class="went"><span>${c.n}</span>${bar(counts[i] / max * 80, c.c)}</div>`).join(""))}
    ${card("", "Still to come", "", `<p class="giant">${left}</p><p>little goals, one a day</p><div class="to-come">${q.map((m, i) => `<i style="height:${100 - i * 16}%" class="${i ? "" : "first"}"></i>`).join("")}</div>`)}
  </div></div>`;
}

/* ---------- Big goals ---------- */
function paceInfo(b) {
  const left = Math.max(0, b.target - b.cur), weeks = Math.ceil(left / (b.pace || 1));
  const end = addDays(today(), weeks * 7);
  return { weeks, end, month: MONTHS[parse(end).getMonth()] + (parse(end).getFullYear() > yearOf() ? ` ${parse(end).getFullYear()}` : "") };
}
function paceRange(b) {
  return b.unit === "hours" ? [1, 6, .5, "hours a week", "hour", "hours"] : b.unit === "dollars" ? [5, Math.max(100, Math.round(b.target / 12)), 5, `${CURRENCIES[currency()]} a week`, money(5), money(Math.max(100, Math.round(b.target / 12)))] : [.25, Math.max(2, Math.ceil(b.target / 12)), .25, `${b.unit} a week`, "slow", "fast"];
}
function paceChart(b) {
  const W = 620, H = 300, L = 40, B = 26, t = today(), y = yearOf();
  const frac = s => clamp((parse(s) - new Date(y, 0, 1, 12)) / (864e5 * daysInYear(y)), 0, 1);
  const X = f => L + f * (W - L - 12), Y = v => H - B - clamp(v / b.target, 0, 1) * (H - B - 16);
  const now = frac(t), pts = [];
  for (let i = 0; i <= 8; i++) { const f = i / 8; pts.push([X(now * f), Y(b.cur * Math.pow(f, 1.25))]); }
  const info = paceInfo(b), endF = frac(info.end > `${y}-12-31` ? `${y}-12-31` : info.end);
  const endV = info.end > `${y}-12-31` ? b.cur + (b.target - b.cur) * ((parse(`${y}-12-31`) - parse(t)) / (parse(info.end) - parse(t))) : b.target;
  const ex = X(endF), ey = Y(endV), d = smooth(pts), last = pts[pts.length - 1];
  const grid = [0, .25, .5, .75, 1].map(g => `<line x1="${L}" x2="${W}" y1="${Y(g * b.target)}" y2="${Y(g * b.target)}" class="gl"/><text x="${L - 8}" y="${Y(g * b.target) + 4}" text-anchor="end">${Math.round(g * b.target)}</text>`).join("");
  const xl = MONTHS.map((m, i) => `<text x="${X((i + .5) / 12)}" y="${H - 6}" text-anchor="middle">${m.slice(0, 3)}</text>`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${b.cur} of ${b.target} so far">${grid}${xl}
    <path d="${d} L${last[0]},${H - B} L${L},${H - B}Z" fill="#e0709a" opacity=".25"/><path d="${d}" fill="none" stroke="#d5537f" stroke-width="3"/>
    <path d="M${last[0]},${last[1]} L${ex},${ey} L${ex},${H - B} L${last[0]},${H - B}Z" fill="#6c93dc" opacity=".16"/>
    <line x1="${last[0]}" y1="${last[1]}" x2="${ex}" y2="${ey}" stroke="#6c93dc" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
    <circle cx="${ex}" cy="${ey}" r="8" fill="#fff" stroke="#6c93dc" stroke-width="3"/></svg>`;
}
function wayThere(b) {
  const n = b.steps.length;
  const ys = [62, 55, 30, 52, 45, 60, 34, 56];
  const pts = b.steps.map((s, i) => [n === 1 ? 500 : 80 + i * (840 / (n - 1)), ys[i % ys.length] * 2.6]);
  const stops = pts.map((p, i) => {
    const s = b.steps[i], next = !s.done && (i === 0 || b.steps[i - 1].done);
    return `<button class="stop ${s.done ? "done" : ""} ${next ? "next" : ""}" style="left:${p[0] / 10}%;top:${p[1] / 2.6}%" data-a="step" data-id="${i}"><i>${s.done ? icon("check") : i + 1}</i><span><b>${esc(s.t)}</b><small>${s.done ? shortDate(s.done) : next ? "next" : s.due ? shortDate(s.due) : ""}</small></span></button>`;
  }).join("");
  return `<div class="way-scroll"><div class="way"><svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wg" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#d5537f"/><stop offset="1" stop-color="#6c93dc"/></linearGradient></defs><path d="${smooth(pts)}" fill="none" stroke="url(#wg)" stroke-width="5" vector-effect="non-scaling-stroke"/></svg>${stops}</div></div>`;
}
function goals() {
  const d = D();
  if (!d.big.length) return head("Projects, cut into little ones", "Start something", "big") + card("solo", "", "", empty("Pick one thing you want this year. You can cut it into little steps next.", "new-big", "Add a big goal"));
  const b = bigById(UI.big) || d.big[0]; UI.big = b.id;
  const [min, max, stepBy, label, lo, hi] = paceRange(b), info = paceInfo(b);
  const words = ["No", "One", "Two", "Three", "Four", "Five", "Six"];
  const split = b.t.split(" "), cut = Math.max(1, split.length - (split.length > 3 ? 2 : 1));
  const doneSteps = b.steps.filter(s => s.done).length;
  return head(`${words[d.big.length] || d.big.length} big project${d.big.length === 1 ? "" : "s"}, cut into little ones`, esc(split.slice(0, cut).join(" ")), esc(split.slice(cut).join(" ")),
    `<div class="chips"><button class="chip" data-a="edit-big" data-id="${b.id}">Edit</button><button class="chip" data-a="new-big">+ Project</button></div>`) +
  `<div class="g-goals">
    <div class="goal-side">
      <div class="goal-list">${d.big.map(g => `<button class="goal-pick ${g.id === b.id ? "on" : ""}" data-a="pick-big" data-id="${g.id}">${ring(pct(g.cur, g.target), "", "tiny", g.color, g.color)}<span><b>${esc(g.t)}</b><small>${g.unit === "dollars" ? `${money(g.cur)} of ${money(g.target)}` : `${g.cur} of ${g.target} ${g.unit}`}</small></span></button>`).join("")}</div>
      ${card("little", "Little goals", "for this one", `<ul class="todo-list">${b.tasks.map(t => `<li class="todo ${t.done ? "done" : ""}"><button class="tick" style="--c:${b.color}" data-a="big-task" data-id="${t.id}" aria-pressed="${!!t.done}" aria-label="${esc(t.t)}">${t.done ? icon("check") : ""}</button><span class="label">${esc(t.t)}</span>${t.n ? `<small>${b.unit === "dollars" ? money(t.n) : t.n + (b.unit === "hours" ? " h" : "")}</small>` : ""}</li>`).join("")}</ul><form data-f="big-task" class="inline"><input name="t" placeholder="Add a little one…" aria-label="New little goal" autocomplete="off"></form>`)}
    </div>
    <div class="goal-main">
      ${card("way-card", `The way there, step ${Math.min(b.steps.length, doneSteps + 1)} of ${b.steps.length}`, "", (b.why ? `<p class="why">${esc(b.why)}</p>` : "") + wayThere(b))}
      <div class="goal-bottom">
        ${card("hours", b.unit === "hours" ? "Hours that add up" : "How it adds up", `<i class="dot" style="background:#d5537f"></i>done <i class="dot" style="background:#6c93dc"></i>if I keep going`, `<div id="pace-chart">${paceChart(b)}</div>`)}
        <div class="pace-col">
          ${card("", b.unit === "hours" ? "How much time do I give it?" : "How much do I give it?", "", `<p class="pace-n"><strong id="pace-n">${b.pace}</strong> ${label}</p><input type="range" class="pink" min="${min}" max="${max}" step="${stepBy}" value="${b.pace}" data-r="pace" aria-label="${label}"><div class="ends"><span>${lo === "hour" ? "1 hour" : lo}</span><span>${hi === "hours" ? "6 hours" : hi}</span></div>`)}
          ${card("when", b.verb || "I get there in", "", `<p class="fancy" id="pace-month">${b.cur >= b.target ? "Done!" : info.month}</p><small id="pace-weeks">${b.cur >= b.target ? "you did it" : `${info.weeks} week${info.weeks === 1 ? "" : "s"} from now`}</small>${b.by ? `<small>aiming for ${longDate(b.by)}</small>` : ""}`)}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- Habits ---------- */
function habitsScreen() {
  const d = D(), t = today(), days = Array.from({ length: 28 }, (_, i) => addDays(t, i - 27));
  const doneToday = d.habits.filter(h => h.days[t]).length, p = d.habits.length ? Math.round(doneToday / d.habits.length * 100) : 0;
  const grid = `<div class="hab-scroll" id="hab-scroll"><div class="hab"><div class="hab-row hab-head"><span></span>${days.map(x => `<span class="${x === t ? "today" : ""}">${parse(x).getDate()}</span>`).join("")}</div>
    ${d.habits.map(h => `<div class="hab-row"><button class="hab-name" data-a="edit-habit" data-id="${h.id}"><i style="--c:${CATS[h.c].c};--s:${CATS[h.c].soft}">${icon(h.icon)}</i><span>${esc(h.t)}</span></button>${days.map(x => `<button class="cell ${h.days[x] ? "on" : ""} ${x === t ? "today" : ""}" data-a="habit" data-id="${h.id}" data-day="${x}" aria-pressed="${!!h.days[x]}" aria-label="${esc(h.t)}, ${shortDate(x)}">${h.days[x] ? pearl(CATS[h.c].c) : "<s></s>"}</button>`).join("")}</div>`).join("")}</div></div>`;
  const longest = d.habits.map(h => ({ h, best: habitRun(h).best })).sort((a, b) => b.best - a.best).slice(0, 3);
  const dow = [0, 0, 0, 0, 0, 0, 0];
  d.habits.forEach(h => Object.keys(h.days).forEach(k => { if (k >= days[0]) dow[(parse(k).getDay() + 6) % 7]++; }));
  const top = Math.max(...dow, 1), best = dow.indexOf(Math.max(...dow)), m = parse(t).getMonth();
  const pearls = d.habits.reduce((a, h) => a + Object.keys(h.days).filter(k => k.slice(0, 7) === t.slice(0, 7)).length, 0);
  const string = Array.from({ length: 34 }, (_, i) => { const x = i / 33; return `<circle cx="${8 + x * 284}" cy="${14 + Math.sin(x * Math.PI) * 58}" r="4.6" fill="${i < pearls ? CATS[(i * 5) % 6].c : "#dcdcea"}"/>`; }).join("");
  return head("A pearl for every time", "Little habits,", "every day", `<div class="chips"><button class="chip" data-a="new-habit">+ Habit</button></div>`) +
  `<div class="grid g-habits">
    ${card("four", "Last four weeks", `${MONTHS[parse(days[0]).getMonth()]} ${parse(days[0]).getDate()} to ${MONTHS[m]} ${parse(t).getDate()}`, grid)}
    ${card("htoday", "Today", `${doneToday} of ${d.habits.length}`, ring(p, `<strong>${p}%</strong>`, "mid") + `<p class="foot">Every bit counts, even one.</p>`)}
    ${card("longest", "Longest rows", "", longest.map(x => `<div class="row-best"><span>${esc(x.h.short || x.h.t)}</span><b>${x.best} day${x.best === 1 ? "" : "s"}</b>${bar(x.best / (longest[0].best || 1) * 100, CATS[x.h.c].c)}</div>`).join(""))}
    ${card("easy", "Which days are easy for me", "", `<div class="dow-bars">${dow.map((v, i) => `<div><i style="height:${Math.max(4, v / top * 100)}%" class="${v && i === best ? "best" : ""}"></i><small>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small></div>`).join("")}</div>`)}
    ${card("month-pearls", "Pearls this month", "", `<div class="big-row"><div><p class="giant">${pearls}</p><p>on my string in ${MONTHS[m]}</p></div><svg viewBox="0 0 300 90" aria-hidden="true">${string}</svg></div>`)}
  </div>` + habitMonth();
}
/* the month as a spreadsheet would show it: how full each day was, each habit's share, and what it earns */
function habitMonth() {
  const d = D(), t = today(), n = parse(t).getDate(), days = Array.from({ length: n }, (_, i) => t.slice(0, 8) + pad(i + 1));
  if (!d.habits.length) return "";
  const per = days.map(x => Math.round(d.habits.filter(h => h.days[x]).length / d.habits.length * 100));
  const all = Math.round(per.reduce((a, x) => a + x, 0) / n);
  return card("hab-month", `${MONTHS[parse(t).getMonth()]} so far`, `${all}% kept`, `<div class="month-bars">${per.map((v, i) => `<i style="height:${Math.max(4, v)}%" title="${i + 1}: ${v}%"></i>`).join("")}</div>
    <div class="hab-pcts">${d.habits.map(h => { const p = Math.round(days.filter(x => h.days[x]).length / n * 100); return `<div class="row-best"><span>${esc(h.short || h.t)}</span><b>${p}%</b>${bar(p, CATS[h.c].c)}</div>`; }).join("")}</div>
    <button class="pill" data-a="reward">${d.reward ? `${all >= 80 ? "Earned" : "At 80% I get"}: ${esc(d.reward)}` : "Set a reward"}</button>`);
}

/* ---------- Balance ---------- */
function radar(a, b) {
  const cx = 250, cy = 210, R0 = 160;
  const at = (i, v) => { const ang = i / 8 * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(ang) * R0 * v / 100, cy + Math.sin(ang) * R0 * v / 100]; };
  const poly = v => v.map((x, i) => at(i, x).join(",")).join(" ");
  const web = [25, 50, 75, 100].map(k => `<polygon points="${poly(Array(8).fill(k))}" class="gl" fill="none"/>`).join("") + AXES.map((n, i) => { const [x, y] = at(i, 100), [lx, ly] = at(i, 120); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="gl"/><text x="${lx}" y="${ly + 5}" text-anchor="middle">${n}</text>`; }).join("");
  return `<svg class="chart radar" viewBox="0 0 500 420" role="img" aria-label="Life balance">${web}
    <polygon points="${poly(a)}" fill="none" stroke="#9aa0bd" stroke-dasharray="4 5"/>
    <polygon points="${poly(b)}" fill="#e0709a" fill-opacity=".45" stroke="#d5537f" stroke-width="2.5"/>
    ${b.map((v, i) => { const [x, y] = at(i, v); return `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${AXIS_COLORS[i]}" stroke-width="3.5"/>`; }).join("")}</svg>`;
}
const LOVE = { Mind: ["Ten quiet minutes", "Read before bed", "Write one page"], Money: ["Check the accounts", "Cancel one thing", "Move a little to savings"], Love: ["Call someone", "Plan a date", "Send a photo"], Body: ["A walk outside", "Stretch for ten", "Cook one good meal"], Work: ["Clear one email pile", "One deep hour", "Ask for feedback"], Home: ["Clear one drawer", "Fresh sheets", "Open the windows"], Rest: ["One slow Sunday", "Bed before eleven", "A walk, no phone"], Fun: ["Put a plan in the diary", "Dance to one song", "Try something new"] };

function balance() {
  const d = D(), m = balanceNow(), sel = UI.month === null ? m : Math.min(UI.month, m);
  const first = d.balance.findIndex(Boolean), base = d.balance[first];
  const at = i => d.balance.slice(0, i + 1).reverse().find(Boolean) || base;
  const cur = at(sel), avg = v => Math.round(v.reduce((a, x) => a + x, 0) / 8);
  const low = cur.indexOf(Math.min(...cur)), name = AXES[low];
  return head("How my life feels right now", "Is it in", "balance?", `<div class="chips"><button class="chip" data-a="rate">How does it feel today?</button></div>`) +
  `<div class="g-balance">
    ${card("radar-card", sel === first ? "How it feels" : `${MONTHS[first]} and ${sel === m ? "today" : MONTHS[sel]}`, `<i class="dot" style="background:#9aa0bd"></i>${sel === first ? "Start" : MONTHS[first]} <i class="dot" style="background:#d5537f"></i>${sel === first ? "Now" : MONTHS[sel]}`, `<div id="radar">${radar(base, cur)}</div>${m > first ? `<input type="range" class="pink" min="${first}" max="${m}" value="${sel}" data-r="month" aria-label="Month"><div class="ends">${MONTHS.slice(first, m + 1).map(x => `<span>${x.slice(0, 3)}</span>`).join("")}</div>` : ""}`)}
    <div class="bal-right">
      ${card("grew", "What grew", `since ${MONTHS[first]}`, AXES.map((n, i) => { const diff = cur[i] - base[i]; return `<div class="grow-row">${pearl(AXIS_COLORS[i])}<span>${n}</span>${bar(cur[i], AXIS_COLORS[i])}<b>${cur[i]}</b><em style="--c:${AXIS_COLORS[i]}">${diff >= 0 ? "+" : ""}${diff}</em></div>`; }).join(""))}
      <div class="bal-two">
        ${card("feels", "My year feels", "", `<p class="giant">${avg(cur)}</p><p>out of 100</p>${spark(Array.from({ length: sel - first + 1 }, (_, i) => avg(at(first + i))), "#9b86d6", 120, 40)}`)}
        ${card("love", "Give this one love", "", `<p class="fancy">${name}</p><ul class="todo-list">${LOVE[name].map(x => { const k = `${today()}|${x}`, on = d.loveDone[k]; return `<li class="todo ${on ? "done" : ""}"><button class="tick" style="--c:#d5537f" data-a="love" data-id="${esc(x)}" data-axis="${low}" aria-pressed="${!!on}" aria-label="${x}">${on ? icon("check") : ""}</button><span class="label">${x}</span></li>`; }).join("")}</ul>`)}
      </div>
    </div>
  </div>`;
}

/* ---------- Dreams ---------- */
function dreams() {
  const d = D(), list = d.dreams.map(x => Object.assign({ n: dreamNumbers(x) }, x));
  const open = list.filter(x => x.n.p < 100).sort((a, b) => b.n.p - a.n.p)[0];
  const all = list.length ? Math.round(list.reduce((a, x) => a + x.n.p, 0) / list.length) : 0;
  const cards = list.map(x => {
    const pic = x.photo ? `<img src="${x.photo}" alt="">` : artSvg(x.art);
    return `<button class="dream card" data-a="edit-dream" data-id="${x.id}"><div class="pic"><div class="grey">${pic}</div><div class="colour" style="clip-path:inset(${100 - x.n.p}% 0 0 0)">${pic}</div><i style="top:${100 - x.n.p}%"></i><span class="badge">${x.n.p}%</span></div><b>${esc(x.t)}</b><small>${x.n.label}</small>${bar(x.n.p, x.color)}</button>`;
  }).join("");
  let closest = "";
  if (open) {
    const left = open.n.target - open.n.cur, step = open.n.unit === "dollars" ? Math.min(left, 24) : 1;
    closest = card("closest", "Closest one", "", `<p class="fancy">${esc(open.t)}</p><p>${open.n.unit === "dollars" ? money(left) : `${+left.toFixed(1)} ${open.n.unit || ""}`} to go. ${open.n.p >= 70 ? "That’s one week of little goals." : "One little one at a time."}</p>${bar(open.n.p, "#d5537f", "#eea58f")}<button class="pill dark wide" data-a="add-dream" data-id="${open.id}" data-n="${step}">${open.n.unit === "dollars" ? `Add ${money(step)}` : "Add one"}</button>`);
  }
  return head("They get their color when I get closer", "My", "dreams", `<div class="chips"><button class="chip" data-a="new-dream">+ Dream</button></div>`) +
  (list.length ? `<div class="g-dreams"><div class="dream-grid">${cards}</div><div class="dream-side">${closest}
    ${card("all", "All my dreams", "", ring(all, `<strong>${all}%</strong>`, "mid") + `<ul class="dot-list">${list.slice(0, 6).map(x => `<li><i class="dot" style="background:${x.color}"></i>${esc(x.t)}</li>`).join("")}</ul>`)}</div></div>`
    : card("solo", "", "", empty("Add something you're dreaming of, with a photo if you like. It starts grey and fills with color.", "new-dream", "Add a dream")));
}

/* ---------- It adds up ---------- */
function adds() {
  const y = yearOf(), t = today(), log = yearLog(), m = parse(t).getMonth(), doy = dayOfYear(t), total = daysInYear(y);
  const dec = UI.december, upto = dec ? total : doy;
  const counts = catCounts(), n = log.length;
  const target = dec ? YEAR_GOAL : n;
  /* December is the goal of 365, shared out the way this year has gone so far */
  const scale = c => dec ? (n ? counts[c] / n : 1 / 6) * YEAR_GOAL : counts[c];
  const final = [0, 1, 2, 3, 4, 5].map(scale).map(Math.floor);
  for (let i = 0, short = target - final.reduce((a, x) => a + x, 0); short > 0; i++, short--) final[i % 6]++;
  const W = 900, H = innerWidth <= 820 ? 640 : 380, L = 44, B = 28, X = day => L + day / total * (W - L - 8), Y = v => H - B - v / Math.max(YEAR_GOAL, n) * (H - B - 20);
  const at = (c, day) => {
    const done = log.filter(e => e.c === c && dayOfYear(e.d) <= Math.min(day, doy)).length;
    return day <= doy || !dec ? done : counts[c] + (final[c] - counts[c]) * (day - doy) / (total - doy || 1);
  };
  const samples = Array.from({ length: 25 }, (_, i) => Math.round(upto * i / 24));
  let lower = samples.map(() => 0), areas = "", labels = "";
  CATS.forEach((c, k) => {
    const upper = samples.map((day, i) => lower[i] + at(k, day));
    const top = samples.map((day, i) => [X(day), Y(upper[i])]), bot = samples.map((day, i) => [X(day), Y(lower[i])]).reverse();
    areas += `<path d="M${top.join(" L")} L${bot.join(" L")}Z" fill="${c.c}" opacity=".82" stroke="#fff" stroke-width="1"/>`;
    if (dec) { const ly = clamp(Y((upper[24] + lower[24]) / 2), 12, H - B - 8); labels += `<g class="area-label"><rect x="${W - 104}" y="${ly - 12}" width="86" height="23" rx="11.500"/><text x="${W - 61}" y="${ly + 4}" text-anchor="middle">${c.n} ${final[k]}</text></g>`; }
    lower = upper;
  });
  const grid = [100, 200, 300, 365].map(v => `<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join("");
  const xl = MONTHS.map((x, i) => `<text x="${X((i + .5) / 12 * total)}" y="${H - 6}" text-anchor="middle" class="mon">${x.slice(0, 3)}</text>`).join("");
  const ex = X(upto), ey = Y(lower[24]);
  const grow = (v, goal) => dec ? goal : v;
  const d = D(), books = d.books.filter(b => b.done).length || (bigById("books") || {}).cur || 0;
  const pot = d.big.find(b => b.unit === "dollars"), run = bigById("run"), shop = bigById("candle");
  const tiles = [[CATS[4].c, target, "little goals"], [CATS[0].c, grow(books, Math.max(books, (bigById("books") || {}).target || Math.round(books / doy * total))), "books"]];
  if (pot) tiles.push([CATS[1].c, money(grow(pot.cur, pot.target)), pot.id === "portugal" ? "for Portugal" : esc(pot.t)]);
  if (run) tiles.push([CATS[3].c, `${grow(run.cur, run.target).toFixed(1).replace(".0", "")} km`, "without stopping"]);
  if (shop) tiles.push([CATS[2].c, grow(0, 1), "candle shop"]);
  if (!pot && !run && !shop) d.big.slice(0, 3).forEach((g, i) => tiles.push([g.color, `${pct(grow(g.cur, g.target), g.target)}%`, esc(g.t)]));
  return head("Little goals, stacked", "And it all", "adds up", `<button class="pill dark" data-a="december">${dec ? "Back to today" : "Show me December"}</button>`) +
  `<div class="g-adds">
    ${card("area", "", "", `<div class="area-n"><p class="giant">${target}</p><p>little goals by ${dec ? "December 31" : `${MONTHS[m]} ${parse(t).getDate()}`}</p></div><svg class="chart stacked ${dec ? "grow" : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${target} little goals">${grid}${xl}<g class="areas">${areas}</g>${labels}<line x1="${ex}" x2="${ex}" y1="${ey}" y2="${H - B}" stroke="#b52f68" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="8" fill="#fff" stroke="#b52f68" stroke-width="3.5"/></svg>`)}
    <div class="tiles">${tiles.map(x => card("tile", "", "", `${pearl(x[0])}<p class="giant">${x[1]}</p><p>${x[2]}</p>`)).join("")}</div>
  </div>`;
}

/* ---------- Reading ---------- */
function reading() {
  const d = D(), cur = d.books.find(b => !b.done), read = d.books.filter(b => b.done);
  const goal = (bigById("books") || {}).target || 24, p = pct(read.length, goal);
  return head("One page is still reading", "My little", "library", `<div class="chips"><button class="chip" data-a="new-book">+ Book</button></div>`) +
  `<div class="grid g-reading">
    ${card("now-reading", "Reading now", cur ? `${pct(cur.page, cur.pages)}%` : "", cur ? `<p class="fancy">${esc(cur.t)}</p><p>Page ${cur.page} of ${cur.pages}</p>${bar(pct(cur.page, cur.pages), "#e0709a", "#9b86d6")}<div class="chips"><button class="pill pink" data-a="pages" data-id="${cur.id}" data-n="10">+10 pages</button><button class="pill" data-a="edit-book" data-id="${cur.id}">Edit</button><button class="pill dark" data-a="finish-book" data-id="${cur.id}">Finished it</button></div>` : empty("What are you reading?", "new-book", "Add a book"))}
    ${card("book-goal", "This year", `${read.length} of ${goal}`, ring(p, `<strong>${read.length}</strong><span>books</span>`, "mid"))}
    ${card("shelf-card", "My shelf", read.length ? `${read.length} read` : "", read.length ? `<div class="shelf">${read.map((b, i) => `<button class="spine" style="--c:${CATS[i % 6].c};--h:${78 + (b.t.length * 7) % 22}%" data-a="edit-book" data-id="${b.id}"><span>${esc(b.t)}</span></button>`).join("")}</div>` : `<div class="empty"><p>Finished books line up here.</p></div>`)}
  </div>`;
}

/* ---------- Notes ---------- */
function notes() {
  const list = D().notes.slice().reverse();
  return head("Little things to remember", "Notes to", "myself") +
  `<div class="notes-grid"><form class="card note-new" data-f="note"><textarea name="t" placeholder="Write it down…" aria-label="New note" data-draft="note">${esc(UI.draft.note || "")}</textarea><button class="pill pink">Keep it</button></form>
  ${list.map(n => `<article class="card note" style="--s:${CATS[n.c].soft}"><button data-a="edit-note" data-id="${n.id}"><p>${esc(n.text)}</p><small>${shortDate(n.d)}</small></button></article>`).join("")}</div>`;
}

const SCREENS = { home, today: todayScreen, year: yearScreen, goals, habits: habitsScreen, balance, dreams, adds, reading, notes };
