/* The rest of a life, from the third set of videos and the spreadsheet planners: calendar, tasks, money,
   meals, upkeep, gifts, trips, routines and content. Loaded after more.js and before app.js, which
   hands it every tap (LIFE_ACTIONS) and every typed line (LIFE_FORMS). */
"use strict";

const PRIORITIES = ["Urgent", "High", "Medium", "Low", "Optional"];
const PRI_COLORS = ["#c02f55", "#e9658f", "#9b86d6", "#6c93dc", "#9aa0bd"];
const MEALS = [["b", "Breakfast"], ["l", "Lunch"], ["d", "Dinner"], ["s", "Snack"]];
const GIFT_STATES = ["Idea", "Bought", "Wrapped", "Given"];
const STAGES = ["Idea", "Making", "Ready", "Posted"];
const STOCK = ["In", "Low", "Out"];
const CHORES = [["Dishes", 1], ["Make the bed", 1], ["Take the rubbish out", 3], ["Laundry", 7], ["Vacuum", 7], ["Clean the bathroom", 7], ["Change the sheets", 14], ["Clean the fridge", 30], ["Wash the windows", 91]];
const EVERY = [["0", "Just once"], ["1", "Every day"], ["3", "Every few days"], ["7", "Every week"], ["14", "Every 2 weeks"], ["30", "Every month"], ["91", "Every 3 months"], ["182", "Every 6 months"], ["365", "Every year"]];

/* ---------- small helpers ---------- */
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const longDate = s => `${shortDate(s)}${parse(s).getFullYear() === parse(today()).getFullYear() ? "" : " " + parse(s).getFullYear()}`;
function when(s) {
  const n = daysBetween(today(), s);
  return n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : n < 0 ? `${-n} days ago` : n < 60 ? `In ${n} days` : longDate(s);
}
const dueLabel = s => { const n = daysBetween(today(), s); return n < 0 ? `${-n} day${n === -1 ? "" : "s"} late` : when(s); };
/* the next time a yearly date comes round */
function nextYearly(s) {
  const [, m, d] = s.split("-").map(Number), y = parse(today()).getFullYear(), at = n => iso(new Date(n, m - 1, d, 12));
  return at(y) >= today() ? at(y) : at(y + 1);
}
const monthKey = s => s.slice(0, 7);
const shiftMonth = (k, n) => { const [y, m] = k.split("-").map(Number); return monthKey(iso(new Date(y, m - 1 + n, 1, 12))); };
const monthName = k => `${MONTHS[+k.slice(5) - 1]} ${k.slice(0, 4)}`;

const line = ({ on, act, id, label, meta = "", edit, color = "#9b86d6", extra = "", data = "" }) =>
  `<li class="todo ${on ? "done" : ""}"><button class="tick" style="--c:${color}" data-a="${act}" data-id="${id}" ${data} aria-pressed="${!!on}" aria-label="${esc(label)}">${on ? icon("check") : ""}</button><button class="label" data-a="${edit}" data-id="${id}" ${data}>${esc(label)}</button>${meta ? `<small>${meta}</small>` : ""}${extra}</li>`;
const list = (rows, none) => rows.length ? `<ul class="todo-list">${rows.join("")}</ul>` : `<div class="empty"><p>${none}</p></div>`;
const addBtn = (act, data = "", label = "+ Add") => `<button class="link" data-a="${act}" ${data}>${label}</button>`;
const quick = (kind, placeholder, button = "Add") => `<form class="card quick" data-f="${kind}"><input name="t" placeholder="${placeholder}" aria-label="${placeholder}" autocomplete="off"><button class="pill pink">${button}</button></form>`;
const mini = (kind, placeholder) => `<form data-f="${kind}" class="inline"><input name="t" placeholder="${placeholder}" aria-label="${placeholder}" autocomplete="off"></form>`;
const stat = (n, label) => card("stat", "", "", `<p class="giant">${n}</p><p>${label}</p>`);
const chipRow = (items, on, act) => `<div class="chips">${items.map(([v, l]) => `<button class="chip ${on === v ? "on" : ""}" data-a="${act}" data-id="${v}">${l}</button>`).join("")}</div>`;

/* ---------- data, added to any saved year that lacks it ---------- */
function fillLife(d) {
  const defaults = {
    money: { income: [], bills: [], budgets: ["Groceries", "Eating out", "Transport", "Fun", "Savings"].map((t, i) => ({ id: "cat" + i, t, amt: 0 })), spend: [], debts: [] },
    meals: {}, recipes: [], shopping: [], pantry: [],
    upkeep: [], gifts: [], giftBudget: { year: 0, xmas: 0 }, trips: [],
    routines: [{ id: "am", t: "Morning", steps: [] }, { id: "pm", t: "Night", steps: [] }], ticks: {}, challenge: null,
    content: [], regimen: [], lines: {}, move: {}, cycle: { last: "", length: 28 }, reward: ""
  };
  for (const k in defaults) if (d[k] === undefined) d[k] = defaults[k];
  return d;
}

/* a little of everything in the example year, so no screen there is blank */
function sampleLife(d) {
  if (d.sampled) return;
  d.sampled = 1;
  const T = EXAMPLE_TODAY, on = n => addDays(T, n), id = uid;
  const m = d.money;
  m.income.push({ id: id(), t: "Pay", amt: 2400 }, { id: id(), t: "Candle orders", amt: 260 });
  [["Rent", 950, 1], ["Phone", 20, 12], ["Electricity", 60, 15], ["Music", 11, 22]].forEach(([t, amt, day]) => m.bills.push({ id: id(), t, amt, day, paid: day < 8 ? { [monthKey(T)]: 1 } : {} }));
  [220, 100, 90, 80, 200].forEach((a, i) => m.budgets[i].amt = a);
  [["Market", 42, 0, -1], ["Coffee with Ana", 9, 1, -2], ["Bus card", 30, 2, -4], ["Big shop", 65, 0, -6]].forEach(([t, amt, c, n]) => m.spend.push({ id: id(), t, amt, cat: "cat" + c, d: on(n) }));
  m.debts.push({ id: id(), t: "Student loan", balance: 1800, pay: 90 });
  d.meals[T] = { b: "Overnight oats", l: "Tomato soup", d: "Lemon pasta" };
  d.meals[on(1)] = { b: "Eggs on toast", d: "Veg curry" };
  d.recipes.push({ id: id(), t: "Lemon pasta", mins: 15, items: "Pasta\nLemon\nParmesan\nCream" }, { id: id(), t: "Veg curry", mins: 35, items: "Chickpeas\nCoconut milk\nRice\nSpinach" });
  d.shopping.push({ id: id(), t: "Lemons" }, { id: id(), t: "Oat milk" });
  d.pantry.push({ id: id(), t: "Pasta", s: 0 }, { id: id(), t: "Rice", s: 0 }, { id: id(), t: "Parmesan", s: 1 }, { id: id(), t: "Chickpeas", s: 0 });
  [["Laundry", "chore", 7, 0], ["Change the sheets", "chore", 14, 3], ["Water the plants", "chore", 3, -1], ["Flea treatment", "pet", 30, 9], ["Buy cat food", "pet", 14, 2], ["Car insurance", "car", 365, 34], ["MOT", "car", 365, 81]].forEach(([t, group, every, n]) => d.upkeep.push({ id: id(), t, group, every, due: on(n) }));
  d.gifts.push({ id: id(), person: "Mom", occasion: "Birthday", date: on(12), idea: "Pottery voucher", from: "The studio", price: 45, status: 0 }, { id: id(), person: "Ana", occasion: "Christmas", date: "2027-12-25", idea: "A fig candle", from: "My shop", price: 12, status: 2 });
  d.giftBudget = { year: 300, xmas: 150 };
  d.trips.push({ id: id(), t: "Portugal", from: on(74), to: on(81), budget: [{ id: id(), t: "Flights", amt: 320 }, { id: id(), t: "Places to stay", amt: 540 }, { id: id(), t: "Food and fun", amt: 340 }], pack: ["Passport", "Charger", "Swimsuit", "Good shoes"].map((t, i) => ({ id: id(), t, done: i < 1 })), plan: [{ id: id(), d: on(74), t: "Land in Lisbon, walk by the water" }, { id: id(), d: on(76), t: "Train to the coast" }] });
  d.routines[0].steps = ["Water", "Wash face", "SPF", "Ten quiet minutes"].map(t => ({ id: id(), t }));
  d.routines[1].steps = ["Cleanse", "Moisturize", "Phone away", "Write one line"].map(t => ({ id: id(), t }));
  d.ticks[T] = { [d.routines[0].steps[0].id]: 1, [d.routines[0].steps[1].id]: 1 };
  d.challenge = { t: "30 days of showing up", start: on(-11), rules: ["Drink enough water", "Move for 20 minutes", "Read 10 pages"], done: Object.fromEntries(Array.from({ length: 11 }, (_, i) => [on(-11 + i), 1]).filter((_, i) => i !== 6)) };
  d.content.push({ id: id(), t: "Pour a candle with me", stage: 0, where: "TikTok", date: "" }, { id: id(), t: "Shop label reveal", stage: 1, where: "Instagram", date: on(3) }, { id: id(), t: "My little routine", stage: 2, where: "TikTok", date: on(1) });
  d.lines[on(-1)] = "Labels came out lovely.";
  d.lines[on(-2)] = "Slow day. Still counted.";
  d.reward = "A weekend by the sea";
  d.cycle = { last: on(-19), length: 28 };
  d.todos.push({ id: id(), t: "Renew passport", c: 5, done: null, due: on(9), pri: 1 }, { id: id(), t: "Send the invoice", c: 1, done: null, due: on(2), pri: 0 });
}

/* ---------- everything with a date on it, for the calendar and the countdowns ---------- */
function datedItems(from, to) {
  const d = D(), out = [], put = (day, t, kind, go, c) => { if (day && day >= from && day <= to) out.push({ d: day, t, kind, go, c }); };
  for (const day in d.schedule) d.schedule[day].forEach(e => put(day, e.t, "Event", "week", CATS[e.c].c));
  d.todos.forEach(x => { if (x.due && !x.done) put(x.due, x.t, "Task", "tasks", PRI_COLORS[x.pri ?? 2]); });
  for (let k = monthKey(from); k <= monthKey(to); k = shiftMonth(k, 1)) d.money.bills.forEach(b => {
    const [y, m] = k.split("-").map(Number);
    put(`${k}-${pad(Math.min(b.day, new Date(y, m, 0).getDate()))}`, `${b.t} ${money(b.amt)}`, "Bill", "money", "#6c93dc");
  });
  d.upkeep.forEach(u => put(u.due, u.t, u.group === "pet" ? "Pet" : u.group === "car" ? "Car" : "Chore", "upkeep", "#76c3cb"));
  d.gifts.forEach(g => { if (!g.date) return; for (let y = +from.slice(0, 4); y <= +to.slice(0, 4); y++) put(y + g.date.slice(4), `${g.person}: ${g.occasion}`, "Gift", "gifts", "#eea58f"); });
  d.trips.forEach(t => { put(t.from, `${t.t} begins`, "Trip", "trips", "#b52f68"); t.plan.forEach(p => put(p.d, p.t, "Trip", "trips", "#b52f68")); });
  d.content.forEach(x => { if (x.stage < 3) put(x.date, x.t, "Post", "content", "#9b86d6"); });
  /* two gifts for the same day and person are one date */
  const seen = new Set();
  return out.filter(x => { const k = x.d + x.t + x.kind; return seen.has(k) ? false : seen.add(k); }).sort((a, b) => a.d.localeCompare(b.d));
}
/* the few things worth counting down to */
const comingUp = (days = 45) => datedItems(today(), addDays(today(), days)).filter(x => ["Bill", "Gift", "Trip", "Task", "Car", "Pet"].includes(x.kind));
const comingChips = () => `<div class="chips coming">${comingUp().slice(0, 3).map(x => `<button class="chip" data-a="go" data-id="${x.go}"><i style="background:${x.c}"></i>${esc(x.t)} <b>${when(x.d).toLowerCase()}</b></button>`).join("")}</div>`;

/* ---------- Calendar ---------- */
function calendarScreen() {
  const k = UI.cal || monthKey(today()), year = +k.slice(0, 4), yearly = UI.calView === "year";
  const [y, m] = k.split("-").map(Number), first = iso(new Date(y, m - 1, 1, 12)), start = monday(first);
  let body;
  if (yearly) {
    const marks = {}; datedItems(`${year}-01-01`, `${year}-12-31`).forEach(x => { if (x.kind !== "Bill") marks[x.d] = marks[x.d] || x.c; });
    body = `<div class="cal-year">${MONTHS.map((name, i) => {
      const lead = (new Date(year, i, 1).getDay() + 6) % 7, n = new Date(year, i + 1, 0).getDate();
      const days = "<span></span>".repeat(lead) + Array.from({ length: n }, (_, j) => { const day = `${year}-${pad(i + 1)}-${pad(j + 1)}`; return `<button class="dy ${marks[day] ? "on" : ""} ${day === today() ? "today" : ""}" style="${marks[day] ? `background:${marks[day]}` : ""}" data-a="cal-day" data-id="${day}">${j + 1}</button>`; }).join("");
      return card("month", name, "", `<div class="dow">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<span>${x}</span>`).join("")}</div><div class="days">${days}</div>`);
    }).join("")}</div>`;
  } else {
    const end = addDays(start, 41), items = datedItems(start, end);
    const weeks = Math.ceil((((parse(first).getDay() + 6) % 7) + new Date(y, m, 0).getDate()) / 7);
    const cells = Array.from({ length: weeks * 7 }, (_, i) => {
      const day = addDays(start, i), on = items.filter(x => x.d === day);
      return `<button class="cal-cell ${monthKey(day) === k ? "" : "out"} ${day === today() ? "today" : ""}" data-a="cal-day" data-id="${day}" aria-label="${longDate(day)}, ${on.length} things"><b>${parse(day).getDate()}</b>${on.slice(0, 3).map(x => `<span style="--c:${x.c}">${esc(x.t)}</span>`).join("")}${on.length > 3 ? `<small>+${on.length - 3}</small>` : ""}</button>`;
    }).join("");
    const soon = comingUp(60).slice(0, 8);
    body = `<div class="cal-wrap">${card("cal-card", "", "", `<div class="cal-dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(x => `<span>${x}</span>`).join("")}</div><div class="cal-grid">${cells}</div>`)}
      ${card("cal-soon", "Coming up", "", list(soon.map(x => `<li class="todo"><i class="pearl" style="--c:${x.c}"></i><button class="label" data-a="go" data-id="${x.go}">${esc(x.t)}</button><small>${when(x.d)}</small></li>`), "Nothing coming. Enjoy the quiet."))}</div>`;
  }
  return head("Every date in one place", yearly ? "My" : "My", yearly ? String(year) : MONTHS[m - 1],
    `<div class="chips"><button class="chip" data-a="cal-view">${yearly ? "Month" : "Whole year"}</button><button class="chip" data-a="cal-shift" data-id="-1" aria-label="Earlier">‹</button><button class="chip" data-a="cal-shift" data-id="0">${yearly ? year : monthName(k)}</button><button class="chip" data-a="cal-shift" data-id="1" aria-label="Later">›</button></div>`) +
    quick("event", "coffee with Sam fri 10am") + body;
}
function daySheet(day) {
  const items = datedItems(day, day);
  openSheet(`${WEEKDAYS[parse(day).getDay()]}, ${longDate(day)}`, `<ul class="results">${items.map(x => `<li><button data-a="go" data-id="${x.go}"><b>${esc(x.t)}</b><small>${x.kind}</small></button></li>`).join("") || "<li class='none'>Nothing on this day.</li>"}</ul><div class="actions"><button class="pill" data-a="day-task" data-id="${day}">+ Task</button><button class="pill dark" data-a="new-on" data-id="${day}">+ Event</button></div>`);
}

/* ---------- Tasks ---------- */
const openTasks = () => D().todos.filter(x => !x.done);
const taskRow = x => line({ on: x.done, act: "todo", id: x.id, label: x.t, edit: "edit-todo", color: PRI_COLORS[x.pri ?? 2],
  meta: x.done ? shortDate(x.done) : x.due ? `<span class="${x.due < today() ? "late" : ""}">${dueLabel(x.due)}</span>` : "",
  extra: x.done ? "" : `<button class="star ${x.top ? "on" : ""}" data-a="top" data-id="${x.id}" aria-pressed="${!!x.top}" aria-label="Top three">${icon("star")}</button>` });
const taskOrder = (a, b) => (a.due || "9999").localeCompare(b.due || "9999") || (a.pri ?? 2) - (b.pri ?? 2);
function tasksScreen() {
  const d = D(), t = today(), open = openTasks().sort(taskOrder), f = UI.taskFilter || "all";
  const done = d.todos.filter(x => x.done).sort((a, b) => b.done.localeCompare(a.done));
  const late = open.filter(x => x.due && x.due < t), top = open.filter(x => x.top);
  const shown = { all: open, today: open.filter(x => !x.due || x.due <= t), next: open.filter(x => x.due > t), late, done: done.slice(0, 30) }[f];
  const week = done.filter(x => x.done >= monday(t)).length, p = week + open.length ? Math.round(week / (week + open.length) * 100) : 0;
  const batch = [["Call", /\b(call|ring|phone)\b/i], ["Message", /\b(text|message|reply|dm)\b/i], ["Email", /\be-?mail\b/i], ["Buy", /\b(buy|order|get)\b/i], ["Book", /\bbook(ing)?\b/i]]
    .map(([name, re]) => [name, open.filter(x => re.test(x.t))]).filter(x => x[1].length);
  return head("Out of your head, onto the page", "My", "tasks", chipRow([["all", "All"], ["today", "Today"], ["next", "Upcoming"], ["late", `Overdue ${late.length || ""}`], ["done", "Done"]], f, "task-filter")) +
    quick("task", "pay rent 1 feb high") +
    `<div class="g-life">
      ${card("span2", "Task list", `${shown.length}`, list(shown.map(taskRow), f === "done" ? "Nothing ticked yet." : "All clear here."))}
      <div class="stack-col">
        ${card("", "Top 3", "tap a star", list(top.slice(0, 3).map(taskRow), "Star up to three that matter most."))}
        ${card("", "This week", `${week} done`, ring(p, `<strong>${p}%</strong>`, "mid"))}
        ${batch.length ? card("", "Do in one go", "", batch.map(([name, xs]) => `<details><summary>${name} <b>${xs.length}</b></summary><ul class="todo-list">${xs.map(taskRow).join("")}</ul></details>`).join("")) : ""}
      </div>
    </div>`;
}

/* ---------- Money ---------- */
const sum = (xs, f = x => x.amt) => xs.reduce((a, x) => a + (+f(x) || 0), 0);
function moneyScreen() {
  const m = D().money, k = UI.mm || monthKey(today()), spend = m.spend.filter(x => monthKey(x.d) === k);
  const income = sum(m.income), bills = sum(m.bills), spent = sum(spend), left = income - bills - spent;
  const paid = m.bills.filter(b => b.paid[k]).length;
  const pots = D().big.filter(b => b.unit === "dollars");
  const months = Array.from({ length: 6 }, (_, i) => shiftMonth(k, i - 5));
  const out = months.map(mk => sum(m.spend.filter(x => monthKey(x.d) === mk)) + sum(m.bills.filter(b => b.paid[mk])));
  const top = Math.max(...out, 1);
  const payoff = x => { if (!x.pay) return "set a monthly payment"; const n = Math.ceil(x.balance / x.pay); return x.balance <= 0 ? "paid off" : `clear in ${monthName(shiftMonth(monthKey(today()), n))}`; };
  return head("Know where it goes", "My", "money", `<div class="chips"><button class="chip" data-a="money-month" data-id="-1" aria-label="Month before">‹</button><button class="chip" data-a="money-month" data-id="0">${monthName(k)}</button><button class="chip" data-a="money-month" data-id="1" aria-label="Month after">›</button></div>`) +
    `<form class="card quick" data-f="spend"><input name="t" placeholder="4.50 coffee" aria-label="What did you spend?" autocomplete="off"><select name="cat" aria-label="Budget">${m.budgets.map(b => `<option value="${b.id}">${esc(b.t)}</option>`).join("")}</select><button class="pill pink">Spent</button></form>
    <div class="g-life">
      ${card("", "Left this month", "", `<p class="giant ${left < 0 ? "late" : ""}">${money(left)}</p><p>${money(income)} in, ${money(bills)} bills, ${money(spent)} spent</p>${bar(pct(bills + spent, income || 1), "#e0709a", "#6c93dc")}`)}
      ${card("", "Coming in", addBtn("new-income"), list(m.income.map(x => `<li class="todo"><button class="label" data-a="edit-income" data-id="${x.id}">${esc(x.t)}</button><small>${money(x.amt)}</small></li>`), "Add what you earn each month."))}
      ${card("", "Bills", `${paid} of ${m.bills.length} paid ${addBtn("new-bill")}`, list(m.bills.slice().sort((a, b) => a.day - b.day).map(b => line({ on: b.paid[k], act: "bill-paid", id: b.id, label: b.t, edit: "edit-bill", color: "#6c93dc", meta: `${money(b.amt)} · ${b.day}${[, "st", "nd", "rd"][b.day % 100 > 10 && b.day % 100 < 14 ? 0 : b.day % 10] || "th"}` })), "Rent, phone, subscriptions."))}
      ${card("", "Budget", addBtn("new-budget"), m.budgets.map(b => { const s = sum(spend.filter(x => x.cat === b.id)); return `<button class="budget" data-a="edit-budget" data-id="${b.id}"><span><b>${esc(b.t)}</b><small class="${b.amt && s > b.amt ? "late" : ""}">${money(s)}${b.amt ? ` of ${money(b.amt)}` : ""}</small></span>${bar(pct(s, b.amt || Math.max(s, 1)), b.amt && s > b.amt ? "#c02f55" : "#9b86d6")}</button>`; }).join(""))}
      ${card("", "Spent", `${spend.length} this month`, list(spend.slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, 8).map(x => `<li class="todo"><button class="label" data-a="edit-spend" data-id="${x.id}">${esc(x.t)}</button><small>${money(x.amt)} · ${shortDate(x.d)}</small></li>`), "Type an amount above."))}
      ${card("", "Savings pots", addBtn("new-pot"), pots.length ? pots.map(b => `<button class="budget" data-a="open-big" data-id="${b.id}"><span><b>${esc(b.t)}</b><small>${money(b.cur)} of ${money(b.target)}</small></span>${bar(pct(b.cur, b.target), "#6c93dc", "#9b86d6")}</button>`).join("") : `<div class="empty"><p>A trip, a laptop, a rainy day.</p></div>`)}
      ${card("", "Debts", addBtn("new-debt"), m.debts.length ? m.debts.map(x => `<div class="budget"><button data-a="edit-debt" data-id="${x.id}"><span><b>${esc(x.t)}</b><small>${money(x.balance)}</small></span><small>${payoff(x)}</small></button>${x.balance > 0 && x.pay ? `<button class="pill" data-a="pay-debt" data-id="${x.id}">Paid ${money(x.pay)}</button>` : ""}</div>`).join("") : `<div class="empty"><p>Nothing owed. Keep it that way.</p></div>`)}
      ${card("span2", "Last six months", "bills paid and spending", `<div class="dow-bars">${out.map((v, i) => `<div><small>${v ? money(v) : ""}</small><i style="height:${Math.max(3, v / top * 70)}%" class="${months[i] === k ? "best" : ""}"></i><small>${MONTHS[+months[i].slice(5) - 1].slice(0, 3)}</small></div>`).join("")}</div>`)}
    </div>`;
}

/* ---------- Meals ---------- */
const have = name => D().pantry.some(p => p.s === 0 && p.t.toLowerCase() === name.toLowerCase());
const recipeItems = r => (r.items || "").split("\n").map(x => x.trim()).filter(Boolean);
function addShopping(name) {
  if (!D().shopping.some(x => !x.done && x.t.toLowerCase() === name.toLowerCase())) D().shopping.push({ id: uid(), t: name });
}
function mealsScreen() {
  const d = D(), from = addDays(monday(today()), 7 * (UI.week || 0)), days = Array.from({ length: 7 }, (_, i) => addDays(from, i));
  const cols = days.map((day, i) => `<section class="card wday ${day === today() ? "today" : ""}"><div class="wday-h"><small>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small><b>${parse(day).getDate()}</b></div>
    <div class="wday-list">${MEALS.map(([k, name]) => { const v = (d.meals[day] || {})[k]; return `<button class="meal ${v ? "set" : ""}" data-a="meal" data-day="${day}" data-id="${k}"><small>${name}</small><b>${v ? esc(v) : "+"}</b></button>`; }).join("")}</div></section>`).join("");
  const toBuy = d.shopping.filter(x => !x.done).length;
  return head("Decide once, not every evening", "What's for", "dinner", `<div class="chips"><button class="chip" data-a="week" data-id="-1" aria-label="Previous week">‹</button><button class="chip" data-a="week" data-id="0">${shortDate(from)} – ${shortDate(days[6])}</button><button class="chip" data-a="week" data-id="1" aria-label="Next week">›</button></div>`) +
    `<div class="week-grid meals-grid">${cols}</div>
    <div class="g-life">
      ${card("", "Shopping list", `${toBuy} to get ${d.shopping.some(x => x.done) ? addBtn("shop-clear", "", "Clear ticked") : ""}`, list(d.shopping.map(x => line({ on: x.done, act: "shop", id: x.id, label: x.t, edit: "edit-shop", color: "#76c3cb" })), "Empty basket.") + mini("shop", "Add to the list…"))}
      ${card("", "Recipes", addBtn("new-recipe"), d.recipes.length ? d.recipes.map(r => { const xs = recipeItems(r), missing = xs.filter(x => !have(x)); return `<div class="budget"><button data-a="edit-recipe" data-id="${r.id}"><span><b>${esc(r.t)}</b><small>${r.mins ? r.mins + " min" : ""}</small></span><small>${!xs.length ? "add ingredients" : missing.length ? `${missing.length} to get` : "you have it all"}</small></button>${missing.length ? `<button class="pill" data-a="to-shop" data-id="${r.id}">+ List</button>` : ""}</div>`; }).join("") : `<div class="empty"><p>Save the meals you actually make.</p></div>`)}
      ${card("", "Cupboard", addBtn("new-pantry"), d.pantry.length ? `<ul class="todo-list">${d.pantry.map(p => `<li class="todo"><button class="label" data-a="edit-pantry" data-id="${p.id}">${esc(p.t)}</button><button class="stock s${p.s}" data-a="stock" data-id="${p.id}">${STOCK[p.s]}</button></li>`).join("")}</ul>` : `<div class="empty"><p>Mark things low or out and they join the list.</p></div>`)}
    </div>`;
}

/* ---------- Upkeep ---------- */
function upkeepRow(u) {
  const t = today(), doneToday = u.last === t;
  return line({ on: doneToday || u.done, act: "upkeep", id: u.id, label: u.t, edit: "edit-upkeep", color: "#76c3cb",
    meta: `<span class="${!u.done && u.due < t ? "late" : ""}">${u.done ? "done" : dueLabel(u.due)}</span>` });
}
function upkeepScreen() {
  const d = D(), t = today(), groups = [["chore", "Cleaning and chores", "A clean slate for your home."], ["pet", "Pets", "Food, flea treatment, the vet."], ["car", "Car and admin", "MOT, tax, insurance, renewals."]];
  const due = d.upkeep.filter(u => !u.done && u.due <= t).length, did = d.upkeep.filter(u => u.last && u.last >= monday(t)).length;
  return head(due ? `${due} waiting, no rush` : "All caught up", "Keeping on", "top") +
    `<div class="g-life">${groups.map(([g, name, none]) => {
      const xs = d.upkeep.filter(u => u.group === g).sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || a.due.localeCompare(b.due));
      return card("", name, addBtn("new-upkeep", `data-id="${g}"`), list(xs.map(upkeepRow), none) + (g === "chore" && !xs.length ? `<button class="pill" data-a="usual-chores">Add the usual ones</button>` : ""));
    }).join("")}
      ${stat(did, `thing${did === 1 ? "" : "s"} looked after this week`)}</div>`;
}

/* ---------- Gifts and dates ---------- */
function giftsScreen() {
  const d = D(), t = today(), year = t.slice(0, 4);
  const xmas = d.gifts.filter(g => g.occasion.toLowerCase() === "christmas");
  const toXmas = daysBetween(t, nextYearly(`${year}-12-25`));
  const byNext = d.gifts.slice().sort((a, b) => (a.date ? nextYearly(a.date) : "9999").localeCompare(b.date ? nextYearly(b.date) : "9999"));
  const spentOn = xs => sum(xs.filter(g => g.status > 0), g => g.price);
  const budget = (label, spent, cap, key) => `<button class="budget" data-a="gift-budget" data-id="${key}"><span><b>${label}</b><small class="${cap && spent > cap ? "late" : ""}">${money(spent)}${cap ? ` of ${money(cap)}` : ""}</small></span>${bar(pct(spent, cap || Math.max(spent, 1)), "#eea58f", "#e0709a")}</button>`;
  const row = g => `<li class="todo"><button class="label" data-a="edit-gift" data-id="${g.id}"><b>${esc(g.person)}</b> · ${esc(g.idea || g.occasion)}${g.from ? ` <small>from ${esc(g.from)}</small>` : ""}</button><small>${g.date ? when(nextYearly(g.date)) : ""}</small><button class="stock g${g.status}" data-a="gift-state" data-id="${g.id}">${GIFT_STATES[g.status]}</button></li>`;
  return head("Never a last-minute present", "Gifts and", "dates", `<div class="chips"><button class="chip" data-a="new-gift">+ Gift or birthday</button></div>`) +
    `<div class="g-life">
      ${card("span2", "Everyone I'm thinking of", `${d.gifts.length}`, list(byNext.map(row), "Add a birthday or a present idea. Dates come round every year."))}
      <div class="stack-col">
        ${stat(toXmas, `day${toXmas === 1 ? "" : "s"} until Christmas`)}
        ${card("", "Christmas", `${xmas.filter(g => g.status >= 2).length} of ${xmas.length} wrapped`, budget("Spent", spentOn(xmas), d.giftBudget.xmas, "xmas"))}
        ${card("", "All year", "tap to set a budget", budget("Spent", spentOn(d.gifts), d.giftBudget.year, "year"))}
      </div>
    </div>`;
}

/* ---------- Trips ---------- */
const tripNow = () => D().trips.find(x => x.id === UI.trip) || D().trips.slice().sort((a, b) => (a.from || "9999").localeCompare(b.from || "9999")).find(x => !x.to || x.to >= today()) || D().trips[0];
function tripsScreen() {
  const d = D(), tr = tripNow();
  if (!tr) return head("Somewhere to look forward to", "My", "trips") + card("solo", "", "", empty("Plan one: what it costs, what to pack, what to do each day.", "new-trip", "Plan a trip"));
  const total = sum(tr.budget), n = tr.from ? daysBetween(today(), tr.from) : null;
  const packed = tr.pack.filter(x => x.done).length;
  const plan = tr.plan.slice().sort((a, b) => a.d.localeCompare(b.d));
  return head(tr.from ? `${longDate(tr.from)}${tr.to ? " to " + longDate(tr.to) : ""}` : "Dates to come", esc(tr.t) + ",", "all planned",
    `<div class="chips">${d.trips.map(x => `<button class="chip ${x.id === tr.id ? "on" : ""}" data-a="pick-trip" data-id="${x.id}">${esc(x.t)}</button>`).join("")}<button class="chip" data-a="edit-trip" data-id="${tr.id}">Edit</button><button class="chip" data-a="new-trip">+ Trip</button></div>`) +
    `<div class="g-life">
      ${stat(n === null ? "?" : n > 0 ? n : "Go", n === null ? "set the dates to count down" : n > 0 ? `day${n === 1 ? "" : "s"} to go` : tr.to && tr.to < today() ? "what a trip that was" : "you're on it")}
      ${card("", "What it costs", addBtn("new-cost"), `<p class="giant">${money(total)}</p>${tr.pot && bigById(tr.pot) ? `<button class="budget" data-a="open-big" data-id="${tr.pot}"><span><b>Saved so far</b><small>${money(bigById(tr.pot).cur)}</small></span>${bar(pct(bigById(tr.pot).cur, total), "#6c93dc", "#9b86d6")}</button>` : `<button class="pill" data-a="trip-pot" data-id="${tr.id}">Start saving for it</button>`}<div class="split">${tr.budget.map((x, i) => `<i style="flex:${x.amt || 0};background:${CATS[i % 6].c}"></i>`).join("")}</div>${list(tr.budget.map((x, i) => `<li class="todo"><i class="pearl" style="--c:${CATS[i % 6].c}"></i><button class="label" data-a="edit-cost" data-id="${x.id}">${esc(x.t)}</button><small>${money(x.amt)}</small></li>`), "Flights, a bed, food.")}`)}
      ${card("", "Packing", `${packed} of ${tr.pack.length}`, list(tr.pack.map(x => line({ on: x.done, act: "pack", id: x.id, label: x.t, edit: "edit-pack", color: "#b52f68" })), "Passport first.") + mini("pack", "Add something…"))}
      ${card("span3", "Day by day", addBtn("new-plan"), list(plan.map(p => `<li class="todo"><small class="day-tag">${p.d ? shortDate(p.d) : ""}</small><button class="label" data-a="edit-plan" data-id="${p.id}">${esc(p.t)}</button></li>`), "One or two things a day is plenty."))}
    </div>`;
}

/* ---------- Routines and the 30 days ---------- */
const routineDone = (r, day) => r.steps.length > 0 && r.steps.every(s => (D().ticks[day] || {})[s.id]);
function routineRun(r) {
  let day = today(), n = 0;
  if (!routineDone(r, day)) day = addDays(day, -1);
  while (routineDone(r, day)) { n++; day = addDays(day, -1); }
  return n;
}
function routinesScreen() {
  const d = D(), t = today(), ticks = d.ticks[t] || {}, c = d.challenge;
  const cards = d.routines.map(r => card("", r.t, `${routineRun(r)} day run ${addBtn("edit-routine", `data-id="${r.id}"`, "Edit")}`,
    r.steps.length ? `<ul class="todo-list">${r.steps.map(s => `<li class="todo ${ticks[s.id] ? "done" : ""}"><button class="tick" style="--c:#e0709a" data-a="step-tick" data-id="${s.id}" aria-pressed="${!!ticks[s.id]}" aria-label="${esc(s.t)}">${ticks[s.id] ? icon("check") : ""}</button><span class="label">${esc(s.t)}</span></li>`).join("")}</ul>` : empty("Your steps, in order: face, hair, whatever makes it yours.", `routine-${r.id}`, "Write the steps"))).join("");
  let challenge;
  if (!c) challenge = card("span2", "A 30-day challenge", "", empty("Pick up to five rules and show up for 30 days.", "new-challenge", "Start one"));
  else {
    const n = clamp(daysBetween(c.start, t) + 1, 1, 30), kept = Object.keys(c.done).length;
    const dots = Array.from({ length: 30 }, (_, i) => { const day = addDays(c.start, i); return `<i class="${c.done[day] ? "on" : ""} ${day === t ? "today" : ""}">${i + 1}</i>`; }).join("");
    challenge = card("span2", esc(c.t), `Day ${n} of 30, ${kept} kept ${addBtn("new-challenge", "", "Edit")}`, `<div class="thirty">${dots}</div><ul class="plan-list">${c.rules.map((x, i) => `<li>${pearl(CATS[i % 6].c)}${esc(x)}</li>`).join("")}</ul><button class="pill ${c.done[t] ? "" : "pink"}" data-a="challenge-day">${c.done[t] ? "Kept today ✓" : "I kept them all today"}</button>`);
  }
  return head("The same small things, in the same order", "My", "routines") + `<div class="g-life">${cards}${challenge}</div>`;
}

/* ---------- Content ---------- */
function contentScreen() {
  const xs = D().content;
  return head("From a spark to posted", "Things I'm", "making") +
    quick("content", "an idea for a video…") +
    `<div class="board-cols">${STAGES.map((name, s) => {
      const items = xs.filter(x => x.stage === s);
      return card("", name, String(items.length), items.map(x => `<div class="idea" style="--s:${CATS[(s + 1) % 6].soft}"><button data-a="edit-idea" data-id="${x.id}"><b>${esc(x.t)}</b><small>${[x.where, x.date && shortDate(x.date)].filter(Boolean).map(esc).join(" · ")}</small></button>${s < 3 ? `<button class="round" data-a="idea-on" data-id="${x.id}" aria-label="Move ${esc(x.t)} to ${STAGES[s + 1]}">›</button>` : ""}</div>`).join("") || '<span class="free">Nothing here</span>');
    }).join("")}</div>`;
}

Object.assign(SCREENS, { calendar: calendarScreen, tasks: tasksScreen, money: moneyScreen, meals: mealsScreen, upkeep: upkeepScreen, gifts: giftsScreen, trips: tripsScreen, routines: routinesScreen, content: contentScreen });

/* ---------- adding and editing ---------- */
const byId = (xs, el) => xs.find(x => x.id === el.dataset.id);
/* one sheet for anything that lives in a list: fields are [key, label, type, fallback, options] */
function editIn(xs, item, title, fields, extra = {}) {
  const isNew = !item, cur = item || {};
  form(isNew ? title : "Edit", fields.map(([k, label, type, fallback, options]) => [k, label, type, cur[k] ?? fallback ?? "", options]), v => {
    if (!v[fields[0][0]]) return;
    const out = {};
    fields.forEach(([k, , type, fallback]) => { out[k] = type === "number" ? +v[k] || 0 : typeof fallback === "number" ? +v[k] : v[k]; });
    if (isNew) xs.push(Object.assign({ id: uid() }, extra, out)); else Object.assign(cur, out);
  }, !isNew && (() => remove(xs, cur)));
}
const incomeFields = [["t", "From", "text"], ["amt", "Each month", "number"]];
const billFields = () => [["t", "Bill", "text"], ["amt", "Amount", "number"], ["day", "Day of the month it's due", "select", 1, Array.from({ length: 31 }, (_, i) => [String(i + 1), String(i + 1)])]];
function editBill(b) {
  const m = D().money, isNew = !b, cur = b || { t: "", amt: "", day: 1 };
  form(isNew ? "A bill" : "Edit", billFields().map(([k, l, type, f, o]) => [k, l, type, k === "day" ? String(cur.day) : cur[k], o]),
    v => { if (!v.t) return; const out = { t: v.t, amt: +v.amt || 0, day: +v.day || 1 }; if (isNew) m.bills.push({ id: uid(), paid: {}, ...out }); else Object.assign(cur, out); },
    !isNew && (() => remove(m.bills, cur)));
}
function editUpkeep(u, group) {
  const isNew = !u, cur = u || { t: "", every: 7, due: today(), group };
  form(isNew ? "Keep on top of" : "Edit", [["t", "What?", "text", cur.t], ["every", "How often", "select", String(cur.every), EVERY], ["due", "Next due", "date", cur.due]],
    v => { if (!v.t) return; const out = { t: v.t, every: +v.every, due: v.due || today(), done: false }; if (isNew) D().upkeep.push({ id: uid(), group: cur.group, ...out }); else Object.assign(cur, out); },
    !isNew && (() => remove(D().upkeep, cur)));
}
function editGift(g) {
  const isNew = !g, cur = g || { person: "", occasion: "Birthday", date: "", idea: "", from: "", price: "", status: 0 };
  const occasions = [...new Set(["Birthday", "Christmas", "Anniversary", "Just because", cur.occasion])].map(x => [x, x]);
  form(isNew ? "A gift or birthday" : "Edit", [["person", "Who for", "text", cur.person], ["occasion", "Occasion", "select", cur.occasion, occasions], ["date", "Date (Christmas can be left blank)", "date", cur.date], ["idea", "Idea", "text", cur.idea], ["from", "Where from", "text", cur.from], ["price", "Price", "number", cur.price], ["status", "Status", "select", String(cur.status), GIFT_STATES.map((x, i) => [String(i), x])]],
    v => {
      if (!v.person) return;
      const out = { person: v.person, occasion: v.occasion, date: v.date || (v.occasion === "Christmas" ? `${today().slice(0, 4)}-12-25` : ""), idea: v.idea, from: v.from, price: +v.price || 0, status: +v.status };
      if (isNew) D().gifts.push({ id: uid(), ...out }); else Object.assign(cur, out);
    }, !isNew && (() => remove(D().gifts, cur)));
}
function editTrip(t) {
  const isNew = !t, cur = t || { t: "", from: "", to: "" };
  form(isNew ? "A trip" : "Edit trip", [["t", "Where to?", "text", cur.t], ["from", "Leaving", "date", cur.from], ["to", "Home again", "date", cur.to]],
    v => { if (!v.t) return; const out = { t: v.t, from: v.from, to: v.to }; if (isNew) { const nt = { id: uid(), budget: [], pack: [], plan: [], ...out }; D().trips.push(nt); UI.trip = nt.id; } else Object.assign(cur, out); },
    !isNew && (() => { remove(D().trips, cur); UI.trip = null; }));
}
function editRoutine(r) {
  form(`${r.t} routine`, [["steps", "One step on each line", "area", r.steps.map(s => s.t).join("\n")]],
    v => { r.steps = v.steps.split("\n").map(x => x.trim()).filter(Boolean).map(x => r.steps.find(s => s.t === x) || { id: uid(), t: x }); });
}
function editChallenge() {
  const c = D().challenge;
  form("30-day challenge", [["t", "Call it", "text", c ? c.t : "30 days of showing up"], ["rules", "Rules, one on each line", "area", c ? c.rules.join("\n") : ""], ["start", "Day one", "date", c ? c.start : today()]],
    v => { const rules = v.rules.split("\n").map(x => x.trim()).filter(Boolean).slice(0, 5); if (!v.t || !rules.length) return; D().challenge = { t: v.t, rules, start: v.start || today(), done: c && c.start === v.start ? c.done : {} }; },
    c && (() => { D().challenge = null; }));
}
const cost = () => [["t", "What for", "text"], ["amt", "About how much", "number"]];
const ideaFields = [["t", "Idea", "text"], ["where", "Where it goes", "text"], ["date", "Post on", "date"], ["stage", "Stage", "select", 0, STAGES.map((x, i) => [String(i), x])]];
function editIdea(x) {
  form("Edit", ideaFields.map(([k, l, type, , o]) => [k, l, type, k === "stage" ? String(x.stage) : x[k], o]),
    v => { if (v.t) Object.assign(x, { t: v.t, where: v.where, date: v.date, stage: +v.stage }); }, () => remove(D().content, x));
}

const LIFE_ACTIONS = {
  "cal-view": () => { UI.calView = UI.calView === "year" ? "month" : "year"; render(false); },
  "cal-shift": el => { const n = +el.dataset.id; UI.cal = n ? shiftMonth(UI.cal || monthKey(today()), UI.calView === "year" ? 12 * n : n) : null; render(false); },
  "cal-day": el => daySheet(el.dataset.id),
  "day-task": el => editors.todo(null, el.dataset.id),
  "task-filter": el => { UI.taskFilter = el.dataset.id; render(false); },
  top: el => {
    const x = byId(D().todos, el);
    if (!x.top && openTasks().filter(y => y.top).length >= 3) return toast("Three is the limit. Unstar one first.");
    x.top = !x.top; buzz(); commit();
  },
  "money-month": el => { const n = +el.dataset.id; UI.mm = n ? shiftMonth(UI.mm || monthKey(today()), n) : null; render(false); },
  "new-income": () => editIn(D().money.income, null, "Money coming in", incomeFields),
  "edit-income": el => editIn(D().money.income, byId(D().money.income, el), "", incomeFields),
  "new-bill": () => editBill(),
  "edit-bill": el => editBill(byId(D().money.bills, el)),
  "bill-paid": el => { const b = byId(D().money.bills, el), k = UI.mm || monthKey(today()); if (b.paid[k]) { delete b.paid[k]; unlog(b.id + k); } else { b.paid[k] = 1; logGoal(`Paid ${b.t}`, 1, b.id + k); buzz("success"); } commit(); },
  "new-budget": () => editIn(D().money.budgets, null, "A budget", [["t", "Name", "text"], ["amt", "Limit each month", "number"]]),
  "edit-budget": el => editIn(D().money.budgets, byId(D().money.budgets, el), "", [["t", "Name", "text"], ["amt", "Limit each month", "number"]]),
  "edit-spend": el => editIn(D().money.spend, byId(D().money.spend, el), "", [["t", "What", "text"], ["amt", "Amount", "number"], ["cat", "Budget", "select", "", D().money.budgets.map(b => [b.id, b.t])], ["d", "When", "date"]]),
  "new-pot": () => editors.big(null, "dollars"),
  "new-debt": () => editIn(D().money.debts, null, "A debt", [["t", "What", "text"], ["balance", "Still owed", "number"], ["pay", "Monthly payment", "number"]]),
  "edit-debt": el => editIn(D().money.debts, byId(D().money.debts, el), "", [["t", "What", "text"], ["balance", "Still owed", "number"], ["pay", "Monthly payment", "number"]]),
  "pay-debt": el => { const x = byId(D().money.debts, el); x.balance = Math.max(0, +(x.balance - x.pay).toFixed(2)); logGoal(`Paid off some of ${x.t}`, 1); buzz("success"); commit(); },
  meal: el => {
    const { day, id } = el.dataset, cur = (D().meals[day] || {})[id] || "", name = MEALS.find(x => x[0] === id)[1];
    form(`${name}, ${shortDate(day)}`, [["t", "What's cooking?", "text", cur], ...(D().recipes.length ? [["r", "Or pick a recipe", "select", "", [["", "—"], ...D().recipes.map(r => [r.t, r.t])]]] : [])],
      v => {
        (D().meals[day] = D().meals[day] || {})[id] = v.r || v.t;
        const r = D().recipes.find(x => x.t === (v.r || v.t));
        if (r) { const xs = recipeItems(r).filter(x => !have(x)); xs.forEach(addShopping); if (xs.length) toast(`${xs.length} added to the shopping list.`); }
      });
  },
  shop: el => { const x = byId(D().shopping, el); x.done = !x.done; if (x.done) { const p = D().pantry.find(p => p.t.toLowerCase() === x.t.toLowerCase()); if (p) p.s = 0; } buzz(); commit(); },
  "edit-shop": el => editIn(D().shopping, byId(D().shopping, el), "", [["t", "Item", "text"]]),
  "shop-clear": () => { D().shopping = D().shopping.filter(x => !x.done); commit(); },
  "new-recipe": () => editIn(D().recipes, null, "A recipe", [["t", "Name", "text"], ["mins", "Minutes to make", "number"], ["items", "Ingredients, one on each line", "area"]]),
  "edit-recipe": el => editIn(D().recipes, byId(D().recipes, el), "", [["t", "Name", "text"], ["mins", "Minutes to make", "number"], ["items", "Ingredients, one on each line", "area"]]),
  "to-shop": el => { const r = byId(D().recipes, el), xs = recipeItems(r).filter(x => !have(x)); xs.forEach(addShopping); commit(); toast(`${xs.length} on the list.`); },
  "new-pantry": () => editIn(D().pantry, null, "In the cupboard", [["t", "Item", "text"]], { s: 0 }),
  "edit-pantry": el => editIn(D().pantry, byId(D().pantry, el), "", [["t", "Item", "text"]]),
  stock: el => { const p = byId(D().pantry, el); p.s = (p.s + 1) % 3; if (p.s) addShopping(p.t); buzz(); commit(); },
  "new-upkeep": el => editUpkeep(null, el.dataset.id),
  "edit-upkeep": el => editUpkeep(byId(D().upkeep, el)),
  "usual-chores": () => { CHORES.forEach(([t, every]) => D().upkeep.push({ id: uid(), t, group: "chore", every, due: today() })); commit(); },
  upkeep: el => {
    const u = byId(D().upkeep, el), t = today();
    if (u.last === t || u.done) { u.due = u.prev || u.due; u.last = u.before || null; u.done = false; unlog(u.id + t); }
    else {
      u.prev = u.due; u.before = u.last || null; u.last = t;
      if (u.every) u.due = addDays(t, u.every); else u.done = true;
      logGoal(u.t, 5, u.id + t); buzz("success");
    }
    commit();
  },
  "new-gift": () => editGift(),
  "edit-gift": el => editGift(byId(D().gifts, el)),
  "gift-state": el => { const g = byId(D().gifts, el); g.status = (g.status + 1) % 4; buzz(); commit(); },
  "gift-budget": el => { const k = el.dataset.id; form(k === "xmas" ? "Christmas budget" : "Gift budget for the year", [["n", "Budget", "number", D().giftBudget[k] || ""]], v => { D().giftBudget[k] = +v.n || 0; }); },
  "new-trip": () => editTrip(),
  "edit-trip": el => editTrip(byId(D().trips, el)),
  "pick-trip": el => { UI.trip = el.dataset.id; render(false); },
  "new-cost": () => editIn(tripNow().budget, null, "A cost", cost()),
  "edit-cost": el => editIn(tripNow().budget, byId(tripNow().budget, el), "", cost()),
  pack: el => { const x = byId(tripNow().pack, el); x.done = !x.done; buzz(); commit(); },
  "edit-pack": el => editIn(tripNow().pack, byId(tripNow().pack, el), "", [["t", "Item", "text"]]),
  "new-plan": () => editIn(tripNow().plan, null, "A plan", [["t", "What", "text"], ["d", "Which day", "date", tripNow().from]]),
  "edit-plan": el => editIn(tripNow().plan, byId(tripNow().plan, el), "", [["t", "What", "text"], ["d", "Which day", "date"]]),
  "edit-routine": el => editRoutine(byId(D().routines, el)),
  "routine-am": () => editRoutine(D().routines[0]),
  "routine-pm": () => editRoutine(D().routines[1]),
  "step-tick": el => {
    const day = D().ticks[today()] = D().ticks[today()] || {}, id = el.dataset.id;
    if (day[id]) delete day[id]; else day[id] = 1;
    const r = D().routines.find(x => x.steps.some(s => s.id === id)), ref = r.id + today();
    unlog(ref); if (routineDone(r, today())) logGoal(`${r.t} routine`, 0, ref);
    buzz(day[id] ? "success" : "light"); commit();
  },
  "new-challenge": () => editChallenge(),
  "challenge-day": () => { const c = D().challenge, t = today(); if (c.done[t]) { delete c.done[t]; unlog("challenge" + t); } else { c.done[t] = 1; logGoal(c.t, 0, "challenge" + t); buzz("success"); } commit(); },
  "edit-idea": el => editIdea(byId(D().content, el)),
  "idea-on": el => { const x = byId(D().content, el); x.stage++; if (x.stage === 3) { logGoal(`Posted ${x.t}`, 4, x.id); buzz("success"); } else buzz(); commit(); },

  "move-today": el => { const t = today(); D().move[t] = Math.max(0, (D().move[t] || 0) + +el.dataset.id); buzz(); commit(); },
  "cycle-edit": () => form("Cycle", [["last", "Last period started", "date", D().cycle.last], ["length", "Usual length in days", "number", D().cycle.length]], v => { D().cycle = { last: v.last, length: +v.length || 28 }; }),
  "day-line": () => form("One line about today", [["t", "What's worth remembering?", "text", D().lines[today()] || ""]], v => { if (v.t) D().lines[today()] = v.t; else delete D().lines[today()]; }),
  reward: () => form("A reward for a good month", [["t", "If I keep 80% of my habits, I get…", "text", D().reward]], v => { D().reward = v.t; })
};

/* ---------- the quick lines ---------- */
const LIFE_FORMS = {
  task: v => {
    const m = v.t.match(/\s(urgent|high|medium|low|optional|!+)\s*$/i);
    const pri = !m ? 2 : m[1][0] === "!" ? (m[1].length > 1 ? 0 : 1) : PRIORITIES.findIndex(x => x.toLowerCase() === m[1].toLowerCase());
    const e = parseEvent(m ? v.t.slice(0, m.index) : v.t, today());
    D().todos.push({ id: uid(), t: e.title, c: guessCat(e.title), done: null, pri, due: e.dated ? e.date : "" });
    toast(e.dated ? `Due ${when(e.date).toLowerCase()}.` : "On your list.");
  },
  spend: v => {
    const m = v.t.match(/\d+(?:[.,]\d{1,2})?/);
    if (!m) return toast("Start with an amount, like 4.50 coffee.");
    const what = v.t.replace(m[0], "").replace(/[£$€]/g, "").trim() || "Something";
    D().money.spend.push({ id: uid(), t: what[0].toUpperCase() + what.slice(1), amt: +m[0].replace(",", "."), cat: v.cat, d: today() });
    UI.mm = null;
  },
  shop: v => addShopping(v.t),
  pack: v => tripNow().pack.push({ id: uid(), t: v.t, done: false }),
  content: v => D().content.push({ id: uid(), t: v.t, stage: 0, where: "", date: "" })
};
