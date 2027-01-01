/* One set of numbers for the whole app, the knock-on effects between screens, and the charts that show
   progress. Loaded after regimen.js and before app.js. */
"use strict";

/* ---------- knock-on effects ----------
   Worked out from the data after every change, so it doesn't matter which screen the change came from.
   What was filled in for you is remembered, so it can be taken back when the cause goes away, and an
   untick by hand is left alone. */
const DRINK = /\b(drink|litres? of water|water a day)\b|\d(\.\d)?\s?l water/i;
const sameName = s => String(s).toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/* every tickable thing for one day, from habits, routines and the regimen */
function tickables(day) {
  const d = D(), ticks = d.ticks[day] || {};
  return [
    ...d.habits.map(h => ({ key: h.id, name: h.t, on: !!h.days[day], set: v => { if (v) h.days[day] = 1; else delete h.days[day]; } })),
    ...d.routines.flatMap(r => r.steps.map(s => ({ key: s.id, name: s.t, on: !!ticks[s.id], set: v => { const t = d.ticks[day] = d.ticks[day] || {}; if (v) t[s.id] = 1; else delete t[s.id]; } }))),
    ...d.regimen.flatMap(sec => sec.items.map(x => ({ key: x.id, name: x.t, on: x.log.includes(day), set: v => { x.log = x.log.filter(k => k !== day); if (v) x.log.push(day); } })))
  ];
}

/* what the day's numbers say is done, whether or not it was ticked */
const EARNED = [
  { when: (d, t) => (d.water[t] || 0) >= 8, match: x => DRINK.test(x.name) },
  { when: (d, t) => (d.pages[t] || 0) >= 10, match: x => /\bread\b.*\bpages?\b/i.test(x.name) && +(x.name.match(/\d+/) || [0])[0] <= (D().pages[today()] || 0) },
  { when: (d, t) => (d.move[t] || 0) >= 20, match: x => /\bmove for \d+ min/i.test(x.name) && +(x.name.match(/\d+/) || [0])[0] <= (D().move[today()] || 0) }
];

function ripple() {
  const d = D(), t = today();
  d.auto = d.auto || {};
  const done = d.auto[t] = d.auto[t] || {};
  let all = tickables(t);
  EARNED.forEach(rule => {
    const met = rule.when(d, t);
    all.forEach(x => {
      if (!rule.match(x)) return;
      if (met && !done[x.key]) { done[x.key] = x.on ? "had" : "made"; if (!x.on) x.set(true); }
      else if (!met && done[x.key]) { if (done[x.key] === "made") x.set(false); delete done[x.key]; }
    });
  });
  /* the same thing on two lists is one thing: tick it once */
  all = tickables(t);
  const groups = {};
  all.forEach(x => { const k = sameName(x.name); if (k) (groups[k] = groups[k] || []).push(x); });
  d.twin = d.twin || {};
  const was = d.twin[t] || {}, now = {};
  Object.entries(groups).forEach(([name, xs]) => {
    if (xs.length < 2) return;
    const on = xs.filter(x => x.on).length;
    /* more ticked than last time means one was just ticked; fewer means one was just unticked */
    const v = was[name] === undefined ? on > 0 : on > was[name] ? true : on < was[name] ? false : on > 0;
    xs.forEach(x => { if (x.on !== v) x.set(v); });
    now[name] = v ? xs.length : 0;
  });
  d.twin[t] = now;

  /* a present that's been bought is money spent; un-buy it and the money comes back */
  d.gifts.forEach(g => {
    const ref = "gift" + g.id, i = d.money.spend.findIndex(x => x.ref === ref), bought = g.status > 0 && g.status < 4 && +g.price > 0;
    if (bought) {
      if (!d.money.budgets.some(b => b.id === "gifts")) d.money.budgets.push({ id: "gifts", t: "Gifts", amt: 0 });
      const out = { t: `Gift for ${g.person}`, amt: +g.price, cat: "gifts" };
      if (i < 0) d.money.spend.push({ id: uid(), ref, d: t, ...out }); else Object.assign(d.money.spend[i], out);
    } else if (i >= 0) d.money.spend.splice(i, 1);
  });
  for (let i = d.money.spend.length - 1; i >= 0; i--) { const r = d.money.spend[i].ref; if (r && r.startsWith("gift") && !d.gifts.some(g => "gift" + g.id === r)) d.money.spend.splice(i, 1); }

  /* a savings pot made for a trip follows the trip's costs and name */
  d.trips.forEach(tr => { const pot = tr.pot && bigById(tr.pot); if (pot) { pot.target = tr.budget.reduce((a, x) => a + (+x.amt || 0), 0) || pot.target; pot.t = tr.t; } });
}

/* ---------- the day, scored ---------- */
function areas(day = today()) {
  const d = D(), t = today(), isToday = day === t, ticks = d.ticks[day] || {};
  const out = [];
  const add = (id, name, go, done, of, color) => { if (of > 0) out.push({ id, name, go, done: Math.min(done, of), of, color, p: pct(done, of) }); };
  const todos = isToday ? todaysTodos() : [];
  add("goals", "Little goals", "home", todos.filter(x => x.done).length, todos.length, "#e0709a");
  add("habits", "Habits", "habits", d.habits.filter(h => h.days[day]).length, d.habits.length, "#9b86d6");
  const reg = d.regimen.flatMap(s => s.items).filter(x => isToday ? wanted(x) : x.every === "day");
  add("regimen", "Regimen", "regimen", reg.filter(x => x.log.includes(day)).length, reg.length, "#d5537f");
  const steps = d.routines.flatMap(r => r.steps);
  add("routines", "Routines", "routines", steps.filter(s => ticks[s.id]).length, steps.length, "#eea58f");
  add("water", "Water", "wellbeing", d.water[day] || 0, 8, "#6c93dc");
  add("move", "Movement", "wellbeing", d.move[day] || 0, 30, "#76c3cb");
  add("read", "Reading", "wellbeing", d.pages[day] || 0, 20, "#b52f68");
  return out;
}
const scoreOf = list => list.length ? Math.round(list.reduce((a, x) => a + x.p, 0) / list.length) : 0;

/* ---------- glowing charts ---------- */
/* slices: [value, color, label] */
function donut(slices, inner, cls = "") {
  const total = slices.reduce((a, x) => a + x[0], 0), R0 = 40, C = 2 * Math.PI * R0;
  let at = 0;
  const arcs = total ? slices.filter(x => x[0] > 0).map(([v, c, l]) => {
    const len = v / total * C, out = `<circle cx="50" cy="50" r="${R0}" fill="none" stroke="${c}" stroke-width="13" stroke-dasharray="${Math.max(0, len - .8)} ${C}" stroke-dashoffset="${-at}" style="--g:${c}"><title>${esc(l)}: ${v}</title></circle>`;
    at += len; return out;
  }).join("") : `<circle cx="50" cy="50" r="${R0}" fill="none" class="track" stroke-width="13"/>`;
  return `<div class="donut ${cls}"><svg viewBox="0 0 100 100" role="img" aria-label="${slices.map(x => `${esc(x[2])} ${x[0]}`).join(", ")}"><g transform="rotate(-90 50 50)">${arcs}</g></svg><div class="ring-in">${inner}</div></div>`;
}
const key = (slices, show = v => v) => `<ul class="key">${slices.map(([v, c, l]) => `<li><i style="background:${c};box-shadow:0 0 .5rem ${c}"></i><span>${esc(l)}</span><b>${show(v)}</b></li>`).join("")}</ul>`;
/* rows: [value, label, highlighted, tip] */
function glowBars(rows, max = 100, cls = "") {
  return `<div class="glow-bars ${cls}">${rows.map(([v, l, on, tip]) => `<div class="${on ? "on" : ""}" title="${esc(tip || `${l}: ${v}`)}"><span><i style="height:${v ? Math.max(5, v / (max || 1) * 100) : 2}%"></i></span><small>${l}</small></div>`).join("")}</div>`;
}
/* rings inside rings, one for each area */
function orbit(list, inner) {
  const arcs = list.slice(0, 6).map((a, i) => { const r = 47 - i * 6.2, C = 2 * Math.PI * r; return `<circle cx="50" cy="50" r="${r}" class="track" stroke-width="4.4" fill="none"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${a.color}" stroke-width="4.4" stroke-linecap="round" stroke-dasharray="${C * a.p / 100} ${C}" style="--g:${a.color};${a.p ? "" : "opacity:0"}"><title>${a.name}: ${a.p}%</title></circle>`; }).join("");
  return `<div class="donut orbit"><svg viewBox="0 0 100 100"><g transform="rotate(-90 50 50)">${arcs}</g></svg><div class="ring-in">${inner}</div></div>`;
}
const areaKey = list => `<ul class="key taps">${list.map(a => `<li><button data-a="go" data-id="${a.go}"><i style="background:${a.color};box-shadow:0 0 .5rem ${a.color}"></i><span>${a.name}</span><b>${a.done}/${a.of}</b></button></li>`).join("")}</ul>`;
function wave(values, color) {
  const w = 600, h = 140, max = Math.max(...values, 1), pts = values.map((v, i) => [i / (values.length - 1) * w, h - 8 - v / max * (h - 20)]), d = smooth(pts);
  return `<svg class="wave" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Little goals over the last ${values.length} days"><defs><linearGradient id="wv" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${w},${h} L0,${h}Z" fill="url(#wv)"/><path d="${d}" fill="none" stroke="${color}" stroke-width="3" vector-effect="non-scaling-stroke" style="--g:${color}"/></svg>`;
}

/* ---------- a game made of the year: a point a little goal, a level every fifty ---------- */
const LEVELS = ["Seed", "Sprout", "Bud", "Bloom", "Garden", "Orchard", "Meadow", "Forest"];
function level() {
  const points = D().log.length + D().habits.reduce((a, h) => a + Object.keys(h.days).length, 0);
  const n = Math.floor(points / 50);
  return { points, n: n + 1, name: LEVELS[Math.min(n, LEVELS.length - 1)], p: (points % 50) * 2, left: 50 - points % 50 };
}
/* one flower for each day of the month: the more done, the fuller it grows */
function garden() {
  const t = today(), y = +t.slice(0, 4), m = +t.slice(5, 7), len = new Date(y, m, 0).getDate(), count = {};
  D().log.forEach(e => { count[e.d] = (count[e.d] || 0) + 1; });
  return `<div class="garden">${Array.from({ length: len }, (_, i) => {
    const day = `${t.slice(0, 8)}${pad(i + 1)}`, n = count[day] || 0, c = CATS[i % 6].c;
    const petals = n ? Array.from({ length: Math.min(8, 4 + n) }, (_, k) => `<ellipse cx="12" cy="7" rx="3.4" ry="5" fill="${c}" transform="rotate(${k * 360 / Math.min(8, 4 + n)} 12 12)"/>`).join("") + '<circle cx="12" cy="12" r="3" fill="#ffe9a8"/>' : day > t ? '<circle cx="12" cy="12" r="1.6" class="seed"/>' : '<circle cx="12" cy="12" r="3" class="seed"/>';
    return `<span class="${n ? "bloom" : ""}" style="--g:${c}" title="${shortDate(day)}: ${n}"><svg viewBox="0 0 24 24">${petals}</svg></span>`;
  }).join("")}</div>`;
}

/* ---------- Progress ---------- */
function progressScreen() {
  const d = D(), t = today(), now = areas(), score = scoreOf(now), lv = level();
  const week = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const count = day => d.log.filter(e => e.d === day).length;
  const month = Array.from({ length: 30 }, (_, i) => count(addDays(t, i - 29)));
  const cats = catCounts().map((v, i) => [v, CATS[i].c, CATS[i].n]);
  const y = t.slice(0, 4), good = new Set(d.log.map(e => e.d));
  const months = MONTHS.map((name, m) => {
    const key2 = `${y}-${pad(m + 1)}`, len = new Date(+y, m + 1, 0).getDate(), upto = key2 > monthKey(t) ? 0 : key2 === monthKey(t) ? +t.slice(8) : len;
    const n = [...good].filter(k => k.startsWith(key2)).length, p = upto ? pct(n, upto) : 0;
    return `<div class="${upto ? "" : "later"}">${ring(p, `<strong>${upto ? p : ""}</strong>`, "dial", "#9b86d6", "#ee6f9c")}<small>${name.slice(0, 3)}</small></div>`;
  }).join("");
  const k = monthKey(t), m = d.money, spent = sum(m.spend.filter(x => monthKey(x.d) === k)), bills = sum(m.bills), income = sum(m.income);
  const moneySlices = [[bills, "#6c93dc", "Bills"], [spent, "#e0709a", "Spent"], [Math.max(0, +(income - bills - spent).toFixed(2)), "#76c3cb", "Left"]].map(([v, c, l]) => [Math.round(v), c, l]);
  const budgetSlices = m.budgets.map((b, i) => [Math.round(sum(m.spend.filter(x => monthKey(x.d) === k && x.cat === b.id))), CATS[i % 6].c, b.t]).filter(x => x[0]);
  const sections = d.regimen.map(s => { const xs = s.items.filter(wanted); return { s, n: xs.filter(ticked).length, of: xs.length }; }).filter(x => x.of);
  const projects = d.big.map(b => [pct(b.cur, b.target), b.color, b.t, b.id]);
  const moodRows = Array.from({ length: 14 }, (_, i) => { const day = addDays(t, i - 13), v = d.mood[day]; return [v === undefined ? 0 : v + 1, String(parse(day).getDate()), day === t, v === undefined ? "No mood" : MOODS[v]]; });
  const sleepRows = week.map(day => { const s = d.sleep[day], h = s ? ((s.wake - s.bed + 1440) % 1440) / 60 : 0; return [+h.toFixed(1), WEEKDAYS[parse(day).getDay()].slice(0, 2), day === t]; });
  return head("Everything, in one glance", "My", "progress") +
    `<div class="g-pulse">
      ${card("hero span2", "Today", `${score}% of my day`, `<div class="hero-in">${orbit(now, `<strong>${score}<small>%</small></strong>`)}${areaKey(now)}</div>`)}
      ${card("level", "Level", `${lv.points} points`, `<p class="giant glow-text">${lv.n}</p><p class="fancy">${lv.name}</p>${bar(lv.p, "#ee6f9c", "#9b86d6")}<p class="foot">${lv.left} to the next level</p>`)}
      ${card("span2", "The last seven days", "little goals a day", glowBars(week.map(day => [count(day), WEEKDAYS[parse(day).getDay()].slice(0, 3), day === t]), Math.max(...week.map(count), 1), "tall"))}
      ${card("", "Where it went", "this year", donut(cats, `<strong>${doneCount()}</strong><span>done</span>`) + key(cats))}
      ${card("span3", "Thirty days", `${month.reduce((a, x) => a + x, 0)} little goals`, wave(month, "#ee6f9c"))}
      ${card("span2", `${MONTHS[parse(t).getMonth()]}, in flowers`, "a day with a win blooms", garden())}
      ${card("", "Projects", projects.length ? `${scoreOf(projects.map(x => ({ p: x[0] })))}% overall` : "", projects.length ? projects.map(([p, c, n, id]) => `<button class="budget" data-a="open-big" data-id="${id}"><span><b>${esc(n)}</b><small>${p}%</small></span>${bar(p, c)}</button>`).join("") : `<div class="empty"><p>Add a project to watch it fill.</p></div>`)}
      ${card("span3", "Good days, month by month", y, `<div class="months12">${months}</div>`)}
      ${card("", "Money this month", addBtn("go", `data-id="money"`, "Open"), income || bills || spent ? donut(moneySlices, `<strong>${money(Math.round(income - bills - spent))}</strong><span>left</span>`) + key(moneySlices, money) : `<div class="empty"><p>Add money in, bills or spending and the pie draws itself.</p></div>`)}
      ${card("", "Spending by budget", "", budgetSlices.length ? donut(budgetSlices, `<strong>${money(Math.round(spent))}</strong><span>spent</span>`) + key(budgetSlices, money) : `<div class="empty"><p>Nothing spent yet this month.</p></div>`)}
      ${card("", "Habits this week", "", d.habits.length ? d.habits.map(h => { const n = week.filter(day => h.days[day]).length; return `<div class="row-best"><span>${esc(h.short || h.t)}</span><b>${n}/7</b>${bar(n / 7 * 100, CATS[h.c].c)}</div>`; }).join("") : `<div class="empty"><p>No habits yet.</p></div>`)}
      ${sections.length ? card("span3", "Regimen, section by section", "today", `<div class="dials">${sections.map(({ s, n, of }) => `<button data-a="reg-jump" data-id="${s.id}">${ring(pct(n, of), `<strong>${n}<small>/${of}</small></strong>`, "dial", "#9b86d6", "#ee6f9c")}<small>${esc(s.name)}</small></button>`).join("")}</div>`) : ""}
      ${card("", "Mood", "two weeks", glowBars(moodRows, 5))}
      ${card("", "Sleep", "hours, this week", glowBars(sleepRows, 10))}
      ${card("", "Water", "glasses, this week", glowBars(week.map(day => [d.water[day] || 0, WEEKDAYS[parse(day).getDay()].slice(0, 2), day === t]), 8))}
    </div>`;
}
SCREENS.progress = progressScreen;

/* the same numbers, small, at the top of Home; and one-tap logging that feeds them all */
function glance() {
  const now = areas(), score = scoreOf(now);
  return `<section class="card glance">${orbit(now, `<strong>${score}<small>%</small></strong>`)}<div class="glance-in"><div class="card-h"><h2>My day</h2><button class="link" data-a="go" data-id="progress">All my progress ›</button></div>${areaKey(now)}<div class="chips"><button class="chip" data-a="log-water">+ Water</button><button class="chip" data-a="move-today" data-id="5">+5 min move</button><button class="chip" data-a="pages-today" data-id="5">+5 pages</button><button class="chip" data-a="day-line">+ A line</button></div></div></section>`;
}

Object.assign(LIFE_ACTIONS, {
  "log-water": () => { const t = today(); D().water[t] = Math.min(8, (D().water[t] || 0) + 1); buzz(); commit(); toast(`${D().water[t]} of 8 glasses.`); },
  "reg-jump": el => { UI.regView = "today"; UI.regTier = "all"; (UI.regOpen = UI.regOpen || {})[el.dataset.id] = true; go("regimen"); },
  "trip-pot": el => {
    const tr = D().trips.find(x => x.id === el.dataset.id), total = sum(tr.budget);
    if (!total) return toast("Add what it costs first.");
    const pot = { id: uid(), t: tr.t, unit: "dollars", cur: 0, target: total, color: "#6c93dc", pace: Math.max(5, Math.round(total / 20 / 5) * 5), verb: "I go in", steps: [{ t: "Open a pot" }, { t: "Halfway there" }, { t: "All saved", due: tr.from || "" }], tasks: [] };
    D().big.push(pot); tr.pot = pot.id; buzz("success"); commit(); toast("A savings pot, on Home and Projects.");
  }
});

/* one box that understands: "water", "20 pages", "15 min", "spent 4 coffee", or a little goal */
function smartAdd(text) {
  const t = today(), d = D();
  let m;
  if (/^(a )?(glass of )?water$/i.test(text)) { d.water[t] = Math.min(8, (d.water[t] || 0) + 1); return `Water: ${d.water[t]} of 8.`; }
  if ((m = text.match(/^(?:read )?(\d+) pages?$/i))) { d.pages[t] = (d.pages[t] || 0) + +m[1]; return `${d.pages[t]} pages today.`; }
  if ((m = text.match(/^(?:moved? |walked? )?(\d+) ?min(?:ute)?s?(?: walk| move)?$/i))) { d.move[t] = (d.move[t] || 0) + +m[1]; return `${d.move[t]} minutes today.`; }
  if ((m = text.match(/^spent [£$€]?(\d+(?:[.,]\d{1,2})?)(?: on)? ?(.*)$/i))) {
    const what = m[2] || "Something";
    d.money.spend.push({ id: uid(), t: what[0].toUpperCase() + what.slice(1), amt: +m[1].replace(",", "."), cat: d.money.budgets[0]?.id, d: t });
    return `${money(+m[1].replace(",", "."))} noted in Money.`;
  }
  const e = parseEvent(text, t);
  if (e.start !== null || e.repeat) { const ev = addEvent(text, t); return `${ev.title} is on your calendar.`; }
  if (e.dated) { d.todos.push({ id: uid(), t: e.title, c: guessCat(e.title), done: null, due: e.date, pri: 2 }); return `${e.title}: due ${when(e.date).toLowerCase()}.`; }
  addTodo(text, guessCat(text));
  return "Added to today.";
}
