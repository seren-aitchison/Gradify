/* State, dates and the numbers every screen is built from. */
"use strict";

const CATS = [
  { n: "Mind",  c: "#e0709a", soft: "#f6d5e2" },
  { n: "Money", c: "#6c93dc", soft: "#d7e2f8" },
  { n: "Love",  c: "#eea58f", soft: "#fbe0d6" },
  { n: "Body",  c: "#9b86d6", soft: "#e4ddf6" },
  { n: "Work",  c: "#b52f68", soft: "#efcadb" },
  { n: "Home",  c: "#76c3cb", soft: "#d5eef0" }
];
const AXES = ["Mind", "Money", "Love", "Body", "Work", "Home", "Rest", "Fun"];
const AXIS_COLORS = ["#e0709a", "#6c93dc", "#eea58f", "#9b86d6", "#b52f68", "#76c3cb", "#7da4e4", "#e78aa8"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const YEAR_GOAL = 365;

/* ---------- dates (all local, as YYYY-MM-DD) ---------- */
const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const dayOfYear = s => Math.round((parse(s) - new Date(parse(s).getFullYear(), 0, 1, 12)) / 864e5) + 1;
const daysInYear = y => new Date(y, 1, 29).getMonth() === 1 ? 366 : 365;
const monday = s => addDays(s, -((parse(s).getDay() + 6) % 7));
const shortDate = s => `${MONTHS[parse(s).getMonth()].slice(0, 3)} ${parse(s).getDate()}`;

const uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* pounds, euros or dollars: hers is chosen in Settings, the example year stays as it was filmed */
const CURRENCIES = { "£": "pounds", "€": "euros", "$": "dollars" };
const guessCurrency = (lang = navigator.language || "") => /-GB$/i.test(lang) ? "£" : /^(de|fr|es|it|nl|pt-PT)|-IE$/i.test(lang) ? "€" : "$";
const currency = () => S.mode === "example" ? "$" : S.currency || guessCurrency();
const money = n => (n < 0 ? "−" : "") + currency() + Math.abs(+n || 0).toLocaleString("en-US", { minimumFractionDigits: Math.abs(n % 1) > .001 ? 2 : 0, maximumFractionDigits: 2 });
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const pct = (a, b) => b ? Math.floor(clamp(a / b, 0, 1) * 100) : 0;
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- the example year: the one in the video ---------- */
const EXAMPLE_TODAY = "2027-06-08";

function exampleData() {
  const r = rng(11);
  const pick = () => { const x = r() * 365, w = [72, 58, 54, 73, 64, 44]; let a = 0; for (let i = 0; i < 6; i++) { a += w[i]; if (x < a) return i; } return 5; };
  const gaps = new Set([22, 44, 66, 87, 108, 124, 145]);
  const doubles = new Set([9, 37, 58, 96, 132, 152]);
  const log = [];
  for (let n = 1; n <= 158; n++) {
    if (gaps.has(n)) continue;
    const d = addDays("2027-01-01", n - 1);
    log.push({ id: uid(), d, c: pick(), t: "A little goal" });
    if (doubles.has(n)) log.push({ id: uid(), d, c: pick(), t: "One more little goal" });
  }
  const T = EXAMPLE_TODAY;
  const todo = (t, c, extra) => Object.assign({ id: uid(), t, c, done: null }, extra);
  const habit = (t, short, icon, c, streak, rate, seed, doneToday) => {
    const q = rng(seed), days = {};
    for (let i = 158; i >= 1; i--) if (i <= 1 ? true : q() < rate) days[addDays(T, -i)] = 1;
    if (doneToday) days[T] = 1;
    return { id: uid(), t, short, icon, c, days, best: streak };
  };
  return {
    name: "you",
    log,
    bestRun: 21,
    todos: [
      todo("Finish chapter 6", 0, { book: "b1" }),
      todo("Move $20 to savings", 1, { big: "portugal", amt: 20 }),
      todo("Walk before lunch", 3),
      todo("Call mom", 2),
      todo("Clear one drawer", 5),
      todo("Email two shops", 4)
    ],
    big: [
      { id: "candle", t: "Open my candle shop", unit: "hours", cur: 42, target: 96, color: "#b52f68", pace: 2, verb: "I open in",
        steps: [{ t: "Pick 3 scents", done: "2027-01-30" }, { t: "Make 10 candles", done: "2027-03-20" }, { t: "Ask 5 friends" }, { t: "Take the photos" }, { t: "Open the shop", due: "2027-08-31" }],
        tasks: [{ id: uid(), t: "Test the vanilla one", n: 2, done: true }, { id: uid(), t: "Order candle jars", n: 1, done: true }, { id: uid(), t: "Design the label", n: 3 }, { id: uid(), t: "Ask Ana to try one", n: 1 }, { id: uid(), t: "Photo by the window", n: 2 }] },
      { id: "portugal", t: "A week in Portugal", unit: "dollars", cur: 640, target: 1200, color: "#6c93dc", pace: 30, verb: "I fly in",
        steps: [{ t: "Open a trip pot", done: "2027-01-08" }, { t: "First $300", done: "2027-03-01" }, { t: "Halfway there", done: "2027-05-28" }, { t: "Book the flights" }, { t: "Pack the bag", due: "2027-08-31" }],
        tasks: [{ id: uid(), t: "Move $20 to savings", n: 20 }, { id: uid(), t: "Make lunch at home", n: 10 }, { id: uid(), t: "Sell the old jacket", n: 35 }] },
      { id: "run", t: "Run 5 kilometers", unit: "steps", cur: 3, target: 5, color: "#9b86d6", pace: 0.25, verb: "I run it in",
        steps: [{ t: "Walk 2 km", done: "2027-02-02" }, { t: "Run 1 km", done: "2027-03-15" }, { t: "Run 3 km", done: "2027-05-18" }, { t: "Run 4 km" }, { t: "Run 5 km", due: "2027-09-30" }],
        tasks: [{ id: uid(), t: "Stretch for five", n: 0 }, { id: uid(), t: "One easy run", n: 0 }] },
      { id: "books", t: "Read 24 books", unit: "books", cur: 10, target: 24, color: "#e0709a", pace: 0.5, verb: "I finish in",
        steps: [{ t: "6 books", done: "2027-03-02" }, { t: "10 books", done: "2027-05-30" }, { t: "12 books" }, { t: "18 books" }, { t: "24 books", due: "2027-12-31" }],
        tasks: [{ id: uid(), t: "Read 10 pages", n: 0 }, { id: uid(), t: "Pick the next one", n: 0 }] }
    ],
    habits: [
      habit("Read 10 pages", "Read 10 pages", "book", 0, 20, .96, 3),
      habit("Put $5 away", "Put $5 away", "card", 1, 12, .75, 4),
      habit("Move for 20 minutes", "Move 20 min", "move", 3, 9, .6, 5),
      habit("Text someone I love", "Text someone", "heart", 2, 16, .82, 6),
      habit("Water plants, open windows", "Water plants", "home", 5, 7, .62, 7),
      habit("One hour for my shop", "Shop hour", "star", 4, 11, .82, 8),
      habit("Phone away at 10", "Phone away", "moon", 3, 8, .66, 9)
    ],
    balance: [
      [42, 28, 55, 30, 62, 45, 25, 39], [47, 33, 56, 38, 64, 46, 29, 43], [52, 40, 58, 44, 66, 48, 34, 49],
      [57, 45, 60, 49, 67, 49, 39, 55], [63, 50, 61, 55, 69, 50, 44, 61], [68, 55, 63, 60, 71, 52, 48, 66]
    ],
    loveDone: {},
    dreams: [
      { id: "d1", t: "A week in Portugal", big: "portugal", art: "town", color: "#6c93dc" },
      { id: "d2", t: "My candle shop", big: "candle", art: "candles", color: "#b52f68" },
      { id: "d3", t: "Run 5 kilometers", big: "run", art: "shoes", color: "#9b86d6" },
      { id: "d4", t: "A home I love", cur: 7, target: 12, unit: "corners", art: "sofa", color: "#76c3cb" },
      { id: "d5", t: "24 books", big: "books", art: "books", color: "#e0709a" },
      { id: "d6", t: "Pottery class", cur: 96, target: 120, unit: "dollars", art: "mugs", color: "#eea58f" }
    ],
    schedule: { [T]: [
      { id: uid(), t: "Morning pages", c: 0, start: 480, dur: 60 },
      { id: uid(), t: "Candle shop: labels", c: 4, start: 545, dur: 90 },
      { id: uid(), t: "Walk with Ana", c: 3, start: 660, dur: 45 },
      { id: uid(), t: "Client call", c: 4, start: 780, dur: 60 },
      { id: uid(), t: "Coffee at mom’s", c: 2, start: 930, dur: 75 }
    ] },
    head: [
      { id: uid(), t: "Order candle jars", c: 4 }, { id: uid(), t: "Book the dentist", c: 2 }, { id: uid(), t: "Ask Ana about Sunday", c: 2 },
      { id: uid(), t: "Return the parcel", c: 5 }, { id: uid(), t: "Pay the phone bill", c: 1 }
    ],
    water: { [T]: 5 }, energy: { [T]: 72 },
    books: [
      { id: "b1", t: "The Quiet Garden", page: 128, pages: 304 },
      ...["Small Steps", "A Room of Light", "The Salt Path Home", "Letters in June", "Soft Mornings", "The Candle Maker", "North of Ordinary", "Paper Boats", "Slow Sundays", "The Long Table"].map((t, i) => ({ id: uid(), t, done: addDays("2027-01-14", i * 14) }))
    ],
    notes: [
      { id: uid(), text: "Vanilla + fig is the one. Order the amber jars, not the clear ones.", c: 4, d: "2027-06-07" },
      { id: uid(), text: "Little by little still counts on the slow days.", c: 0, d: "2027-06-02" },
      { id: uid(), text: "Portugal: Lisbon two nights, then the coast.", c: 1, d: "2027-05-29" }
    ]
  };
}

/* ---------- your own year starts empty, with the same shapes ---------- */
function myData() {
  const h = (t, icon, c) => ({ id: uid(), t, short: t, icon, c, days: {}, best: 0 });
  return {
    name: "", log: [], bestRun: 0, todos: [], big: [],
    habits: [h("Read 10 pages", "book", 0), h("Put $5 away", "card", 1), h("Move for 20 minutes", "move", 3), h("Text someone I love", "heart", 2), h("Phone away at 10", "moon", 3)],
    balance: [], loveDone: {}, dreams: [], schedule: {}, head: [], water: {}, energy: {}, books: [], notes: []
  };
}

/* ---------- saving ---------- */
const KEY = "littlebylittle.v1";
const native = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.lbl;

function loadState() {
  let s = window.__SAVED__ || null;
  if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); } catch { s = null; }
  if (!s || !s.data) s = { mode: "example", night: false, data: { example: exampleData(), mine: myData() } };
  return s;
}
const S = loadState();
const D = () => S.data[S.mode];
const today = () => S.mode === "example" ? EXAMPLE_TODAY : iso(new Date());

/* the same app runs in a browser, in the Mac wrapper (`native`) and in the Capacitor iPhone app (`cap`) */
const cap = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? window.Capacitor.Plugins : null;
const quiet = p => p && p.catch && p.catch(() => {});

function notifyLater(seconds, title, body) {
  if (native) native.postMessage({ type: "notify", seconds, title, body });
  if (cap) quiet(cap.LocalNotifications.requestPermissions().then(() => cap.LocalNotifications.schedule({ notifications: [{ id: 1, title, body, schedule: { at: new Date(Date.now() + seconds * 1000).toISOString() } }] })));
}
function cancelNotify() {
  if (native) native.postMessage({ type: "cancelNotify" });
  if (cap) quiet(cap.LocalNotifications.cancel({ notifications: [{ id: 1 }] }));
}
function exportBackup(json) {
  const name = `little-by-little-${iso(new Date())}.json`;
  if (native) return native.postMessage({ type: "export", json });
  if (cap) return quiet(cap.Filesystem.writeFile({ path: name, data: json, directory: "CACHE", encoding: "utf8" }).then(f => cap.Share.share({ files: [f.uri] })));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([json], { type: "application/json" })); a.download = name; a.click();
}

function save() {
  const json = JSON.stringify(S);
  try { localStorage.setItem(KEY, json); } catch (e) { if (e.name === "QuotaExceededError" && !native) toast("Storage is full. Remove a photo to keep saving."); }
  if (native) native.postMessage({ type: "save", json });
  if (cap) quiet(cap.Preferences.set({ key: KEY, value: json }));
}
const buzz = (kind = "light") => {
  if (native) native.postMessage({ type: "haptic", kind });
  if (cap) quiet(kind === "success" ? cap.Haptics.notification({ type: "SUCCESS" }) : cap.Haptics.impact({ style: kind === "medium" ? "MEDIUM" : "LIGHT" }));
};

/* ---------- derived numbers ---------- */
const yearOf = () => parse(today()).getFullYear();
const yearLog = () => D().log.filter(e => e.d.startsWith(String(yearOf())));
const doneCount = () => yearLog().length;
const catCounts = () => { const a = [0, 0, 0, 0, 0, 0]; yearLog().forEach(e => a[e.c]++); return a; };

function runs() {
  const days = new Set(D().log.map(e => e.d));
  let d = today(), now = 0;
  if (!days.has(d)) d = addDays(d, -1);
  while (days.has(d)) { now++; d = addDays(d, -1); }
  let best = 0, run = 0, prev = null;
  [...days].sort().forEach(x => { run = prev && addDays(prev, 1) === x ? run + 1 : 1; best = Math.max(best, run); prev = x; });
  return { now, best: Math.max(best, D().bestRun || 0) };
}
function habitRun(h) {
  let d = today(), n = 0, best = 0, run = 0, prev = null;
  if (!h.days[d]) d = addDays(d, -1);
  while (h.days[d]) { n++; d = addDays(d, -1); }
  Object.keys(h.days).sort().forEach(x => { run = prev && addDays(prev, 1) === x ? run + 1 : 1; best = Math.max(best, run); prev = x; });
  return { now: n, best: S.mode === "example" ? h.best : best };
}
const bigById = id => D().big.find(b => b.id === id);
function dreamNumbers(d) {
  const b = d.big && bigById(d.big);
  const cur = b ? b.cur : d.cur, target = b ? b.target : d.target, unit = b ? b.unit : d.unit;
  const label = unit === "dollars" ? `${money(cur)} of ${money(target)}` : unit === "books" ? `${cur} books read` : `${cur} of ${target} ${unit || ""}`;
  return { cur, target, unit, label, p: pct(cur, target) };
}
function balanceNow() {
  const d = D(), m = parse(today()).getMonth();
  for (let i = d.balance.length; i <= m; i++) d.balance[i] = null;
  if (!d.balance[m]) d.balance[m] = (d.balance.slice(0, m).reverse().find(Boolean) || [50, 50, 50, 50, 50, 50, 50, 50]).slice();
  return m;
}

/* ---------- the things you can do ---------- */
function logGoal(t, c, ref) { D().log.push({ id: uid(), d: today(), c, t, ref }); }
function unlog(ref) { const i = D().log.map(e => e.ref).lastIndexOf(ref); if (i >= 0) D().log.splice(i, 1); }
function bumpBig(id, by) { const b = bigById(id); if (b) b.cur = Math.max(0, +(b.cur + by).toFixed(2)); }

function toggleTodo(id) {
  const t = D().todos.find(x => x.id === id); if (!t) return;
  const on = !t.done;
  t.done = on ? today() : null;
  on ? logGoal(t.t, t.c, t.id) : unlog(t.id);
  if (t.big) bumpBig(t.big, on ? t.amt : -t.amt);
  buzz(on ? "success" : "light");
}
function addTodo(text, c) {
  D().todos.push({ id: uid(), t: text, c, done: null });
}
function toggleHabit(id, day) {
  const h = D().habits.find(x => x.id === id); if (!h) return;
  if (h.days[day]) delete h.days[day]; else { h.days[day] = 1; buzz("success"); }
}
function toggleBigTask(bigId, taskId) {
  const b = bigById(bigId), t = b && b.tasks.find(x => x.id === taskId); if (!t) return;
  t.done = !t.done;
  bumpBig(bigId, t.done ? t.n : -t.n);
  const c = { "#6c93dc": 1, "#9b86d6": 3, "#e0709a": 0 }[b.color];
  t.done ? logGoal(t.t, c === undefined ? 4 : c, t.id) : unlog(t.id);
  buzz(t.done ? "success" : "light");
}
