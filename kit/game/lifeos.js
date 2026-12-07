// Life OS on the dots board (kit/game/dots-view.js): goals, tasks, day pages, tags, cues, private context, blueprints,
// projects, reviews, the vault and the command bar. All pure and all on the device: nothing here talks to a server.
// Everything works from the dots already being logged, so there's nothing to maintain: no databases, no formulas.
//   North Stars    quarter or year goals that habits (and tasks) roll up into, with a velocity forecast
//   Top three      up to three one-off tasks a day beside the habits; time-of-day buckets that fold up when done
//   Day pages      bullets, a win, tomorrow's first step; #tags and @habits link every page that mentions them
//   Cue cards      "After [cue], I will [habit] in [place]" and an identity each dot votes for
//   Context        private tags on a day (poor sleep, travel, period…) and what they lead to the next day
//   Blueprints     one tap sets up 4–5 habits, a 90-day goal, a weekly quest and a matching theme
//   Projects       milestones and a dot strip of the days the work moved
//   Reviews        a week or a month, written up and kept on the timeline; unfinished tasks carried to Monday
//   Vault          Markdown and JSON exports, and an .ics calendar file both ways
//   Command bar    ⌘K / Ctrl+K: fuzzy-match anything, act in two seconds
import { TRACKERS } from "./dots.js";

const DAY = 864e5;
export const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const at = (d) => new Date(`${d}T12:00:00`).getTime();
const between = (a, b) => Math.round((at(b) - at(a)) / DAY);
const uid = (p) => `${p}:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const clean = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const isSensitive = (id) => !!TRACKERS[id]?.sensitive;

// ---------- North Star goals ----------
/** a goal: { id, name, horizon ("quarter" | "year" | "custom"), start, due, metric ("days" | "sum" | "tasks"), target,
 *  habits: [tracker ids], unit } */
export function newGoal({ name, horizon = "quarter", due, metric = "days", target, habits = [], unit = "", now = Date.now() } = {}) {
  const n = clean(name, 60); if (!n) throw new Error("Name the goal first.");
  const today = dayKey(now), end = due || dayKey(horizon === "year" ? new Date(new Date(now).getFullYear(), 11, 31).getTime() : now + 90 * DAY);
  if (end <= today) throw new Error("Pick a day after today.");
  const tg = Math.max(1, Math.round(Number(target) || (metric === "days" ? Math.round(between(today, end) * 0.6) : 10)));
  return { id: uid("g"), name: n, horizon, start: today, due: end, metric, target: tg, habits: habits.filter((h) => !isSensitive(h)).slice(0, 6), unit: clean(unit, 16) };
}
/** how far along: valuesOf(id) → Map(day → value); tasks: [{ goal, done, doneDay }] */
export function goalProgress(g, valuesOf, tasks = [], { now = Date.now() } = {}) {
  const today = dayKey(now), inWindow = (d) => d >= g.start && d <= g.due && d <= today;
  let done = 0; const days = new Set();
  if (g.metric === "tasks") done = tasks.filter((t) => t.goal === g.id && t.done && inWindow(t.doneDay || today)).length;
  else for (const id of g.habits) for (const [d, v] of valuesOf(id) || []) if (v > 0 && inWindow(d)) { days.add(d); if (g.metric === "sum") done += v; }
  if (g.metric === "days") done = days.size;
  return { done: Math.round(done * 10) / 10, share: Math.min(1, done / g.target), days };
}
/** the forecast: pace over the last four weeks (or since the start), and when the target lands against the due day.
 *  → { perWeek, eta (day | null), early (days before due; negative is late), need (per week to land on time), line } */
export function goalVelocity(g, done, recent, { now = Date.now() } = {}) {
  const today = dayKey(now), span = Math.max(1, Math.min(28, between(g.start, today) + 1)), perWeek = (recent / span) * 7;
  const rest = Math.max(0, g.target - done), left = Math.max(0, between(today, g.due)), need = left ? (rest / left) * 7 : rest;
  if (!rest) return { perWeek, eta: today, early: left, need: 0, line: `Done: ${g.name} is reached${left ? `, ${left} day${left === 1 ? "" : "s"} early` : ""}.` };
  if (perWeek <= 0) return { perWeek: 0, eta: null, early: null, need, line: `${fmtN(need)} ${unitOf(g)} a week from now gets there by ${dateName(g.due)}.` };
  const eta = dayKey(at(today) + Math.ceil((rest / perWeek) * 7) * DAY), early = between(eta, g.due);
  const pace = `At ${fmtN(perWeek)} ${unitOf(g)} a week`;
  return { perWeek, eta, early, need, line: early >= 0 ? `${pace}, you'll hit ${fmtN(g.target)} ${unitOf(g)} ${early ? `${early} day${early === 1 ? "" : "s"} before ${dateName(g.due)}` : `on ${dateName(g.due)}`}.` : `${pace}, it lands ${-early} day${early === -1 ? "" : "s"} late. ${fmtN(need)} a week gets there.` };
}
const fmtN = (n) => (Math.round(n * 10) / 10).toString();
const unitOf = (g) => g.unit || (g.metric === "days" ? "dots" : g.metric === "tasks" ? "tasks" : "units");
export const dateName = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
/** the ring: an SVG arc of the share, in the goal's colour */
export function goalRing(share, { size = 64, stroke = 7 } = {}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, share));
  return `<svg class="dt-gring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--dt-track)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--gc, var(--dt-accent))" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(c * p).toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}

// ---------- tasks: the top three ----------
export const MAX_TASKS = 3;
/** a one-off task for a day: { id, text, day, done, doneDay, goal, project } */
export function newTask(text, day, { goal = null, project = null } = {}) {
  const t = clean(text, 80); if (!t) throw new Error("Write the task first.");
  return { id: uid("k"), text: t, day, done: false, doneDay: null, goal, project };
}
export const tasksOn = (tasks = [], day) => tasks.filter((t) => t.day === day);
export const canAddTask = (tasks, day) => tasksOn(tasks, day).length < MAX_TASKS;
export const toggleTask = (tasks, id, now = Date.now()) => tasks.map((t) => (t.id === id ? { ...t, done: !t.done, doneDay: t.done ? null : dayKey(now) } : t));
/** carry every unfinished task from before `to` onto `to`, up to three that day; the rest stay where they were */
export function carryTasks(tasks = [], to, { before = to } = {}) {
  const cut = before < to ? before : to;
  let room = MAX_TASKS - tasksOn(tasks, to).length, moved = 0;
  const out = tasks.map((t) => { if (!t.done && t.day < cut && room > 0) { room--; moved++; return { ...t, day: to }; } return t; });
  return { tasks: out, moved, left: out.filter((t) => !t.done && t.day < cut).length };
}
/** keep the last ~120 days of tasks */
export const pruneTasks = (tasks = [], now = Date.now()) => tasks.filter((t) => t.day >= dayKey(now - 120 * DAY));

// ---------- time-of-day buckets ----------
export const BUCKETS = [["morning", "Morning", "sun"], ["afternoon", "Afternoon", "clock"], ["evening", "Evening", "moon"], ["anytime", "Anytime", "check"]];
export const bucketNow = (now = Date.now()) => { const h = new Date(now).getHours(); return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening"; };
/** group rows ({ id, done }) by bucket; a bucket that's all done folds up (unless it's the only one) */
export function bucketed(rows, bucketOf) {
  const out = BUCKETS.map(([k, name, ic]) => ({ k, name, icon: ic, rows: rows.filter((r) => (bucketOf(r.id) || "anytime") === k) })).filter((b) => b.rows.length);
  for (const b of out) b.folded = out.length > 1 && b.rows.every((r) => r.done);
  return out;
}

// ---------- day pages, #tags and @habits ----------
/** a day's page: { bullets: [string], win, first (tomorrow's first step) } */
export const PAGE_LIMITS = { bullets: 12, bullet: 140, win: 100, first: 100 };
export function cleanPage(p = {}) {
  const bullets = (p.bullets || []).map((b) => clean(b, PAGE_LIMITS.bullet)).filter(Boolean).slice(0, PAGE_LIMITS.bullets);
  return { bullets, win: clean(p.win, PAGE_LIMITS.win), first: clean(p.first, PAGE_LIMITS.first) };
}
export const pageEmpty = (p) => !p || (!p.bullets?.length && !p.win && !p.first);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
/** the #tags and @mentions in some text: { tags: ["organic-chem"], mentions: ["reading"] } */
export function refsOf(text = "") {
  const tags = new Set(), mentions = new Set();
  for (const m of String(text).matchAll(/(^|[\s(])#([\p{L}\p{N}][\p{L}\p{N}_-]{0,31})/gu)) tags.add(slug(m[2]));
  for (const m of String(text).matchAll(/(^|[\s(])@([\p{L}\p{N}][\p{L}\p{N}_-]{0,31})/gu)) mentions.add(slug(m[2]));
  tags.delete(""); mentions.delete("");
  return { tags: [...tags], mentions: [...mentions] };
}
/** every line that mentions each #tag or @habit, newest first: Map("#organic-chem" → [{ day, text, where }]) */
export function refIndex({ pages = {}, notes = {}, pins = {} } = {}) {
  const idx = new Map(), add = (key, e) => { if (!idx.has(key)) idx.set(key, []); idx.get(key).push(e); };
  const scan = (day, text, where) => { const r = refsOf(text); for (const t of r.tags) add(`#${t}`, { day, text, where }); for (const m of r.mentions) add(`@${m}`, { day, text, where }); };
  for (const [day, p] of Object.entries(pages)) { for (const b of p.bullets || []) scan(day, b, "note"); if (p.win) scan(day, p.win, "win"); if (p.first) scan(day, p.first, "first step"); }
  for (const [day, n] of Object.entries(notes)) scan(day, n, "line");
  for (const [k, n] of Object.entries(pins)) scan(k.slice(-10), n, "pin");
  for (const v of idx.values()) v.sort((a, b) => (a.day < b.day ? 1 : -1));
  return idx;
}
/** turn #tags and @mentions in already-escaped text into buttons */
export const linkRefs = (escaped) => escaped.replace(/(^|[\s(])([#@])([\p{L}\p{N}][\p{L}\p{N}_-]{0,31})/gu, (_, pre, s, w) => `${pre}<button type="button" class="dt-ref" data-ref="${s}${slug(w)}">${s}${w}</button>`);
/** does a habit answer to this @mention? Its name, slugged, or the start of it */
export const mentionMatches = (name, m) => { const s = slug(name); return s === m || s.startsWith(`${m}-`) || s.replace(/-/g, "") === m.replace(/-/g, ""); };

// ---------- cue cards (implementation intentions and identity votes) ----------
export function cleanCue(c = {}) { return { after: clean(c.after, 50), where: clean(c.where, 40), identity: clean(c.identity, 50), fallback: clean(c.fallback, 80) }; }
/** the pre-decided fallback, written before willpower runs low */
export const skipLine = (c) => (c?.fallback ? `If I'm tempted to skip, I'll ${c.fallback.replace(/^(i'?ll|i will)\s+/i, "").replace(/\.$/, "")}.` : "");
export function cueLine(c, habit) {
  if (!c || (!c.after && !c.where)) return "";
  return `After ${c.after || "…"}, I will ${habit.toLowerCase()}${c.where ? ` in ${c.where}` : ""}.`;
}
export const voteLine = (c, n) => (c?.identity ? `${n} vote${n === 1 ? "" : "s"} for becoming ${c.identity.replace(/^(a|an)\s+/i, (m) => m.toLowerCase())}` : "");
export const IDENTITY_IDEAS = ["a disciplined builder", "someone who finishes things", "a reader", "a strong, healthy person", "a calm, rested person", "a first-class student"];

// ---------- private context and what it leads to ----------
export const CONTEXT_TAGS = [["caffeine", "High caffeine", "cup"], ["poorsleep", "Poor sleep", "moon"], ["period", "Period", "drop"], ["travel", "Travel", "route"], ["social", "Social night", "people"], ["deepfocus", "Deep focus", "bulb"], ["sick", "Ill", "pill"], ["exercise", "Moved a lot", "dumbbell"], ["outdoors", "Outside", "leaf"], ["screens", "Late screens", "lock"]];
/** For each context tag (and each habit as a lead), how the next day's habit completion compares with every other
 *  day. ctx: { day: [tags] }; habits: [{ id, name, values: Map }]. Leads also include "slept 8h+" from the sleep
 *  tracker. Only says something with at least `min` days on each side and a clear gap. → [{ lead, habit, with, without, n, line }] */
export function leadInsights(ctx = {}, habits = [], { now = Date.now(), days = 120, min = 5, gap = 0.2, sleep = null } = {}) {
  const span = Array.from({ length: days }, (_, i) => dayKey(now - (days - i) * DAY));   // up to yesterday, so "next day" exists
  const leads = new Map();
  for (const [k, name] of CONTEXT_TAGS) leads.set(k, { name: name.toLowerCase(), on: (d) => (ctx[d] || []).includes(k) });
  if (sleep) leads.set("sleep8", { name: "8h+ sleep", on: (d) => (sleep.get(d) || 0) >= 8, sameDay: true });
  const out = [];
  for (const [lk, L] of leads) for (const h of habits) {
    let a = 0, an = 0, b = 0, bn = 0;
    for (const d of span) {
      const next = L.sameDay ? d : dayKey(at(d) + DAY);   // sleep is logged on the morning after the night: same day
      if (next > dayKey(now)) continue;
      const done = (h.values.get(next) || 0) > 0;
      if (L.on(d)) { an++; a += done; } else { bn++; b += done; }
    }
    if (an < min || bn < min) continue;
    const w = a / an, wo = b / bn;
    if (Math.abs(w - wo) < gap) continue;
    out.push({ lead: lk, habit: h.id, with: w, without: wo, n: an, line: `Days after ${L.name}, your ${h.name} completion ${w > wo ? "jumps" : "drops"} from ${Math.round(wo * 100)}% to ${Math.round(w * 100)}%.` });
  }
  return out.sort((x, y) => Math.abs(y.with - y.without) - Math.abs(x.with - x.without)).slice(0, 4);
}

// ---------- blueprints ----------
/** each: habits (built-in ids, or custom { name, icon, hue }), a 90-day goal, a weekly quest, a board theme */
export const BLUEPRINTS = [
  { id: "exam-term", name: "University exam term", icon: "cap", colours: ["#4641ff", "#3c78d8"], blurb: "Revision hours, past papers, sleep and a walk, pointed at results day.",
    habits: ["hours", "mock", "sleep", { name: "Walk outside", icon: "leaf", hue: "emerald" }], goal: { name: "100 revision hours", metric: "sum", target: 100, habits: ["hours"], unit: "hours" }, quest: "Three past papers this week", theme: "clean" },
  { id: "winter-arc", name: "90-day winter arc", icon: "flame", colours: ["#ff8a00", "#ffc002"], blurb: "Training, early nights, no phone at study and a daily read. Ninety days, no excuses, kindly.",
    habits: ["workout", "sleep", "phonefree", { name: "Read 10 pages", icon: "book", hue: "amber" }, "water"], goal: { name: "75 workout days", metric: "days", target: 75, habits: ["workout"], unit: "days" }, quest: "Five workouts this week", theme: "midnight" },
  { id: "creator", name: "Creator & builder stack", icon: "bulb", colours: ["#8b3dff", "#f055dd"], blurb: "Ship a little every day: build time, a post, learning and rest.",
    habits: [{ name: "Build session", icon: "forge", hue: "plum" }, { name: "Publish something", icon: "upload", hue: "rose" }, "learning", "sleep"], goal: { name: "60 build days", metric: "days", target: 60, habits: [], unit: "days" }, quest: "Ship one thing this week", theme: "lavender" },
  { id: "wellness", name: "Balanced wellness reset", icon: "heartbeat", colours: ["#1fae8c", "#40d4b1"], blurb: "Water, sleep, movement and a calm minute: the basics, gently.",
    habits: ["water", "sleep", "workout", { name: "Two calm minutes", icon: "leaf", hue: "teal" }], goal: { name: "60 balanced days", metric: "days", target: 60, habits: ["water"], unit: "days" }, quest: "Eight glasses on four days", theme: "forest" },
];
/** apply a blueprint to the board's state: pins its habits (adding the custom ones), adds the goal (linked to what it
 *  added) and the quest, and sets the theme. Nothing is removed. → { D, added: [names] } */
export function applyBlueprint(D, bp, { now = Date.now() } = {}) {
  const pinned = [...(D.pinned || [])], custom = [...(D.custom || [])], added = [], ids = [];
  for (const h of bp.habits) {
    if (typeof h === "string") { if (!TRACKERS[h]) continue; ids.push(h); if (!pinned.includes(h)) { pinned.push(h); added.push(TRACKERS[h].name); } continue; }
    const have = custom.find((c) => c.name.toLowerCase() === h.name.toLowerCase());
    const id = have?.id || `c:${(now + ids.length).toString(36)}`;
    if (!have) { custom.push({ id, name: h.name, icon: h.icon, hue: h.hue, mode: "yesno" }); added.push(h.name); }
    if (!pinned.includes(id)) pinned.push(id);
    ids.push(id);
  }
  const gh = bp.goal.habits.length ? bp.goal.habits : ids.filter((x) => x.startsWith("c:")).slice(0, 1);
  const goal = newGoal({ ...bp.goal, habits: gh, horizon: "custom", due: dayKey(now + 90 * DAY), now });
  const goals = (D.goals || []).some((g) => g.name === goal.name && g.due >= dayKey(now)) ? D.goals : [...(D.goals || []), goal];
  return { D: { ...D, pinned, custom, goals, quest: { text: bp.quest, week: weekStart(now) }, surface: bp.theme || D.surface, blueprint: bp.id }, added, goal };
}
export const weekStart = (now = Date.now()) => { const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d.getTime()); };

// ---------- projects ----------
/** { id, name, hue, icon, created, milestones: [{ id, text, done, doneDay }], days: { day: 1 }, archived } */
export function newProject(name, { hue = "indigo", icon = "forge", now = Date.now() } = {}) {
  const n = clean(name, 40); if (!n) throw new Error("Name the project first.");
  return { id: uid("p"), name: n, hue, icon, created: dayKey(now), milestones: [], days: {} };
}
export const addMilestone = (p, text) => { const t = clean(text, 80); return t ? { ...p, milestones: [...p.milestones, { id: uid("m"), text: t, done: false }].slice(0, 20) } : p; };
export const toggleMilestone = (p, id, now = Date.now()) => ({ ...p, milestones: p.milestones.map((m) => (m.id === id ? { ...m, done: !m.done, doneDay: m.done ? null : dayKey(now) } : m)), days: m2days(p, id, now) });
const m2days = (p, id, now) => { const m = p.milestones.find((x) => x.id === id); return m && !m.done ? { ...p.days, [dayKey(now)]: 1 } : p.days; };
export const markMoved = (p, day, on = true) => { const days = { ...p.days }; if (on) days[day] = 1; else delete days[day]; return { ...p, days }; };
/** the project's last `n` days as dots, and how many it moved on */
export function projectStrip(p, { now = Date.now(), n = 28 } = {}) {
  const days = Array.from({ length: n }, (_, i) => { const d = dayKey(now - (n - 1 - i) * DAY); return { d, on: !!p.days?.[d] }; });
  const done = p.milestones.filter((m) => m.done).length;
  return { days, moved: days.filter((x) => x.on).length, done, total: p.milestones.length, share: p.milestones.length ? done / p.milestones.length : 0 };
}

// ---------- reviews ----------
/** a week (from its Monday) or a month ("YYYY-MM") written up from the board: habits: [{ id, name, values }] (no private
 *  ones), pages, tasks. → the artefact kept on the timeline */
export function reviewOf(kind, key, { habits = [], pages = {}, tasks = [], notes = {}, now = Date.now() } = {}) {
  const days = kind === "week" ? Array.from({ length: 7 }, (_, i) => dayKey(at(key) + i * DAY)) : monthDays(key);
  const past = days.filter((d) => d <= dayKey(now));
  const perDay = past.map((d) => ({ d, n: habits.filter((h) => (h.values.get(d) || 0) > 0).length }));
  const total = habits.length * past.length, done = perDay.reduce((a, x) => a + x.n, 0);
  const low = habits.length && perDay.length ? perDay.reduce((a, x) => (x.n < a.n ? x : a), perDay[0]) : null;
  const rows = habits.map((h) => { const n = past.filter((d) => (h.values.get(d) || 0) > 0).length; let run = 0, best = 0; for (const d of past) { run = (h.values.get(d) || 0) > 0 ? run + 1 : 0; best = Math.max(best, run); } return { id: h.id, name: h.name, n, best }; });
  const top = rows.slice().sort((a, b) => b.best - a.best || b.n - a.n)[0] || null;
  const wins = past.map((d) => pages[d]?.win && { d, text: pages[d].win }).filter(Boolean);
  const kept = past.flatMap((d) => [...(pages[d]?.bullets || []).map((text) => ({ d, text })), ...(notes[d] ? [{ d, text: notes[d] }] : [])]).slice(0, 12);
  const inRange = (t) => days.includes(t.day);
  const open = tasks.filter((t) => inRange(t) && !t.done).length, closed = tasks.filter((t) => inRange(t) && t.done).length;
  return { kind, key, made: dayKey(now), days: past.length, share: total ? done / total : 0, done, total,
    bottleneck: low && low.n < habits.length ? { day: low.d, n: low.n } : null, top: top && top.best ? { name: top.name, best: top.best } : null,
    rows, wins, notes: kept, tasks: { open, closed } };
}
const monthDays = (key) => { const [y, m] = key.split("-").map(Number), n = new Date(y, m, 0).getDate(); return Array.from({ length: n }, (_, i) => `${key}-${String(i + 1).padStart(2, "0")}`); };
export const reviewTitle = (r) => (r.kind === "week" ? `Week of ${dateName(r.key)}` : new Date(`${r.key}-15T12:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" }));
/** which reviews are due: last week's (from Sunday) and last month's (from its last day), if not written */
export function reviewsDue(reviews = [], now = Date.now()) {
  const have = new Set(reviews.map((r) => `${r.kind}:${r.key}`)), d = new Date(now), out = [];
  const wk = d.getDay() === 0 ? weekStart(now) : weekStart(now - 7 * DAY);
  if (!have.has(`week:${wk}`)) out.push({ kind: "week", key: wk });
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() === d.getDate();
  const mk = last ? dayKey(now).slice(0, 7) : dayKey(new Date(d.getFullYear(), d.getMonth(), 0).getTime()).slice(0, 7);
  if (!have.has(`month:${mk}`)) out.push({ kind: "month", key: mk });
  return out;
}

// ---------- the vault: Markdown, JSON and calendar files ----------
/** the whole board as Markdown, one section per day with something in it (private trackers only if asked) */
export function vaultMarkdown({ trackers = [], pages = {}, notes = {}, tasks = [], goals = [], projects = [], reviews = [], ctx = {}, year, includePrivate = false } = {}) {
  const ts = trackers.filter((t) => includePrivate || !t.sensitive), lines = [`# Gradify vault, ${year}`, "", `Exported ${new Date().toISOString().slice(0, 10)}. Yours: open it in Obsidian, Notion or any text editor.`, ""];
  if (goals.length) { lines.push("## Goals", ""); for (const g of goals) lines.push(`- **${g.name}**: ${g.target} ${g.unit || g.metric} by ${g.due}`); lines.push(""); }
  if (projects.length) { lines.push("## Projects", ""); for (const p of projects) { lines.push(`### ${p.name}`); for (const m of p.milestones) lines.push(`- [${m.done ? "x" : " "}] ${m.text}`); lines.push(""); } }
  const days = new Set([...Object.keys(pages), ...Object.keys(notes), ...tasks.map((t) => t.day)]);
  for (const t of ts) for (const [d, v] of t.values) if (v > 0) days.add(d);
  lines.push("## Days", "");
  for (const d of [...days].filter((x) => x.startsWith(String(year))).sort()) {
    lines.push(`### ${d}`);
    const done = ts.filter((t) => (t.values.get(d) || 0) > 0).map((t) => t.label ? `${t.name} (${t.label(t.values.get(d))})` : t.name);
    if (done.length) lines.push(`Habits: ${done.join(", ")}`);
    if (includePrivate && ctx[d]?.length) lines.push(`Context: ${ctx[d].join(", ")}`);
    for (const k of tasks.filter((t) => t.day === d)) lines.push(`- [${k.done ? "x" : " "}] ${k.text}`);
    const p = pages[d]; if (p) { for (const b of p.bullets || []) lines.push(`- ${b}`); if (p.win) lines.push(`Win: ${p.win}`); if (p.first) lines.push(`Tomorrow's first step: ${p.first}`); }
    if (notes[d]) lines.push(`> ${notes[d]}`);
    lines.push("");
  }
  if (reviews.length) { lines.push("## Reviews", ""); for (const r of reviews) lines.push(`- ${reviewTitle(r)}: ${Math.round(r.share * 100)}% of habits${r.top ? `, best run ${r.top.name} (${r.top.best} days)` : ""}`); }
  return lines.join("\n");
}
const icsEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsDay = (d) => d.replace(/-/g, "");
const icsTime = (d, min) => `${icsDay(d)}T${String(Math.floor(min / 60)).padStart(2, "0")}${String(min % 60).padStart(2, "0")}00`;
/** an .ics file: blocks [{ day, start (minutes), end, title }], tasks as all-day items, the deadline as an all-day event */
export function icsOf({ blocks = [], tasks = [], deadline = null, stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z" } = {}) {
  const ev = [];
  const add = (uidv, body) => ev.push(["BEGIN:VEVENT", `UID:${uidv}@gradify`, `DTSTAMP:${stamp}`, ...body, "END:VEVENT"].join("\r\n"));
  for (const b of blocks) add(`b-${b.day}-${b.start}`, [`DTSTART:${icsTime(b.day, b.start)}`, `DTEND:${icsTime(b.day, b.end)}`, `SUMMARY:${icsEsc(b.title)}`]);
  for (const t of tasks) add(`t-${t.id.replace(/[^a-z0-9]/gi, "")}`, [`DTSTART;VALUE=DATE:${icsDay(t.day)}`, `SUMMARY:${icsEsc(`${t.done ? "✓ " : ""}${t.text}`)}`]);
  if (deadline?.day) add(`d-${icsDay(deadline.day)}`, [`DTSTART;VALUE=DATE:${icsDay(deadline.day)}`, `SUMMARY:${icsEsc(deadline.name)}`]);
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Dots//EN", "CALSCALE:GREGORIAN", ...ev, "END:VCALENDAR", ""].join("\r\n");
}
/** read timed events from an .ics file for the days asked: [{ day, start, end, title }] (all-day ones and repeats skipped) */
export function icsBlocks(text = "", { from, to } = {}) {
  const out = [], unfolded = String(text).replace(/\r?\n[ \t]/g, "");
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const get = (k) => block.match(new RegExp(`^${k}(?:;[^:\\r\\n]*)?:(.*)$`, "m"))?.[1]?.trim();
    const s = get("DTSTART"), e = get("DTEND"), title = (get("SUMMARY") || "Busy").replace(/\\([,;\\])/g, "$1").replace(/\\n/gi, " ").slice(0, 60);
    const m = s?.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/); if (!m) continue;
    let dt = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    if (/Z$/.test(s)) dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
    const me = e?.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/);
    let end = me ? (/Z$/.test(e) ? new Date(Date.UTC(+me[1], +me[2] - 1, +me[3], +me[4], +me[5])) : new Date(+me[1], +me[2] - 1, +me[3], +me[4], +me[5])) : new Date(dt.getTime() + 36e5);
    const day = dayKey(dt.getTime()); if ((from && day < from) || (to && day > to)) continue;
    const start = dt.getHours() * 60 + dt.getMinutes(), fin = dayKey(end.getTime()) === day ? end.getHours() * 60 + end.getMinutes() : 24 * 60 - 1;
    out.push({ day, start, end: Math.max(start + 5, fin), title });
  }
  return out.sort((a, b) => (a.day + String(a.start).padStart(4, "0") < b.day + String(b.start).padStart(4, "0") ? -1 : 1)).slice(0, 200);
}
export const clockOf = (min) => { const h = Math.floor(min / 60), m = min % 60; return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`; };

// ---------- the command bar ----------
/** score a query against a label: every query letter in order (start-of-word and runs count more); 0 = no match */
export function fuzzy(q, label) {
  q = q.toLowerCase().trim(); const s = label.toLowerCase(); if (!q) return 1;
  if (s.includes(q)) return 100 - s.indexOf(q) + (s.startsWith(q) ? 50 : 0);
  let i = 0, score = 0, run = 0;
  for (let j = 0; j < s.length && i < q.length; j++) {
    if (s[j] === q[i]) { run++; score += 1 + run + (j === 0 || s[j - 1] === " " ? 4 : 0); i++; } else run = 0;
  }
  return i === q.length ? score : 0;
}
/** "jump to a date": today, yesterday, a weekday, "3 dec", "2026-12-03", "12/3" → a day key or null */
export function parseDay(q, now = Date.now()) {
  const s = String(q).trim().toLowerCase(), today = new Date(now);
  if (!s) return null;
  if (s === "today") return dayKey(now);
  if (s === "yesterday") return dayKey(now - DAY);
  const wd = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].findIndex((w) => w.startsWith(s) && s.length >= 3);
  if (wd >= 0) { const back = (today.getDay() - wd + 7) % 7 || 7; return dayKey(now - back * DAY); }
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if (m) return valid(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})\s*([a-z]{3,})\.?(?:\s+(\d{4}))?$/); if (m) { const mi = MONTHS.findIndex((x) => m[2].startsWith(x)); if (mi >= 0) return valid(+m[3] || today.getFullYear(), mi + 1, +m[1]); }
  m = s.match(/^([a-z]{3,})\s*(\d{1,2})(?:\s+(\d{4}))?$/); if (m) { const mi = MONTHS.findIndex((x) => m[1].startsWith(x)); if (mi >= 0) return valid(+m[3] || today.getFullYear(), mi + 1, +m[2]); }
  m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/); if (m) return valid(+m[3] || today.getFullYear(), +m[2], +m[1]);   // day/month, the UK way
  return null;
}
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const valid = (y, m, d) => { const t = new Date(y, m - 1, d, 12); return t.getMonth() === m - 1 && t.getDate() === d ? dayKey(t.getTime()) : null; };

// =====================================================================================================================
// The next round: next actions, bottleneck rescue, topic hubs, blueprint remix and share, heavy days, skip plans,
// flashbacks and quick syntax for the command bar. Still pure, still on the device.
// =====================================================================================================================

// ---------- projects: one next physical action, and a line on what moved ----------
const VERBS = /^(draft|write|read|email|call|book|open|outline|list|sketch|record|code|fix|send|print|review|edit|plan|test|ship|post|make|build|find|ask|finish|start|run|practise|practice|revise|submit|check|tidy|clean|buy|draw|film|mix|design|set up|sort|go|meet|text|message|reply|annotate|summarise|summarize|learn|prepare|upload|download|update|add|cut|move)\b/i;
/** a project's next action, kept short; and a nudge when it's vague ("Methods chapter") rather than physical */
export const cleanNext = (s) => clean(s, 100);
export function nextActionHint(text = "") {
  const t = clean(text, 100); if (!t) return "What's the very next thing your hands do? A verb and a size.";
  const words = t.split(" ").length;
  if (!VERBS.test(t)) return `Make it physical: start with a verb, like "Draft 250 words on ${t.toLowerCase().replace(/^(the|a|an)\s+/, "")}".`;
  if (words < 3) return "Give it a size or a place: 250 words, 20 minutes, page 4.";
  return "";
}
export const setNext = (p, text) => ({ ...p, next: cleanNext(text) });
/** "I moved it today", with a line on what moved: days[day] is 1 or that line */
export const markMovedNote = (p, day, note = "") => { const n = clean(note, 100); return { ...p, days: { ...p.days, [day]: n || 1 } }; };
export const movedNote = (p, day) => (typeof p.days?.[day] === "string" ? p.days[day] : "");
/** the newest line on what moved before `day`, so the thread is never lost between sessions */
export function lastMoved(p, before) {
  const days = Object.keys(p.days || {}).filter((d) => d < before && typeof p.days[d] === "string").sort();
  const d = days[days.length - 1]; return d ? { day: d, text: p.days[d] } : null;
}

// ---------- the bottleneck weekday, and a plan to rescue it ----------
export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** the weekday habits slip most on over the last `weeks` weeks (habits: [{ id, name, values }], no private ones).
 *  → null, or { dow, name, share, avg, gap, worst: { id, name, share } } when it's clearly behind the rest */
export function weakDay(habits = [], { now = Date.now(), weeks = 8, gap = 0.15 } = {}) {
  if (!habits.length) return null;
  const by = Array.from({ length: 7 }, () => ({ n: 0, done: 0, per: new Map() }));
  for (let i = 1; i <= weeks * 7; i++) {
    const t = now - i * DAY, d = dayKey(t), w = by[new Date(t).getDay()];
    for (const h of habits) { const on = (h.values.get(d) || 0) > 0; w.n++; if (on) w.done++; const p = w.per.get(h.id) || [0, 0]; p[0]++; if (on) p[1]++; w.per.set(h.id, p); }
  }
  const all = by.reduce((a, w) => a + w.done, 0) / Math.max(1, by.reduce((a, w) => a + w.n, 0));
  if (all === 0) return null;
  const shares = by.map((w) => (w.n ? w.done / w.n : 0)), dow = shares.indexOf(Math.min(...shares));
  const rest = by.filter((_, i) => i !== dow), avg = rest.reduce((a, w) => a + w.done, 0) / Math.max(1, rest.reduce((a, w) => a + w.n, 0));
  if (avg - shares[dow] < gap) return null;
  const worst = habits.map((h) => { const [n, k] = by[dow].per.get(h.id) || [1, 0]; return { id: h.id, name: h.name, share: k / n }; }).sort((a, b) => a.share - b.share)[0];
  return { dow, name: WEEKDAYS[dow], share: shares[dow], avg, gap: avg - shares[dow], worst };
}
/** three one-tap plans for the weak day: a 15-minute minimum, a lighter day, and setting it up the night before */
export function rescuePlans(weak, habits = []) {
  if (!weak) return [];
  const best = habits.filter((h) => h.id !== weak.worst?.id).slice(0, 2).map((h) => h.name), w = weak.worst?.name || "your hardest habit";
  return [
    { kind: "minimum", dow: weak.dow, habit: weak.worst?.id || null, title: `A 15-minute ${weak.name}`, line: `On ${weak.name}s, 15 minutes of ${w} is a full dot. The minimum viable day.` },
    { kind: "lighter", dow: weak.dow, keep: habits.filter((h) => h.id !== weak.worst?.id).slice(0, 2).map((h) => h.id), title: `A lighter ${weak.name}`, line: `${best.length ? best.join(" and ") : "Two habits"} are the whole job on ${weak.name}s. Anything else is a bonus.` },
    { kind: "prep", dow: weak.dow, title: `Set ${weak.name} up the night before`, line: `On ${WEEKDAYS[(weak.dow + 6) % 7]} evenings, a nudge to write ${weak.name}'s first step.` },
  ];
}
/** what the saved plan says today, if anything: → null or { kind, line } */
export function rescueToday(plan, { now = Date.now(), names = {} } = {}) {
  if (!plan) return null;
  const d = new Date(now), dow = d.getDay(), day = WEEKDAYS[plan.dow];
  if (plan.kind === "prep") return (dow + 1) % 7 === plan.dow && d.getHours() >= 17 ? { kind: "prep", line: `Tomorrow's ${day}, your hard day. Write its first step now and it starts itself.` } : null;
  if (dow !== plan.dow) return null;
  if (plan.kind === "minimum") return { kind: "minimum", line: `15 minutes of ${names[plan.habit] || "your hardest habit"} is a full dot today. That's the whole bar.` };
  return { kind: "lighter", line: `${(plan.keep || []).map((id) => names[id]).filter(Boolean).join(" and ") || "Two habits"} and you're done today. The rest is a bonus.` };
}

// ---------- topic hubs: everything a #tag or @habit touched ----------
/** entries from refIndex for this key, plus tasks and milestones that mention it, and a 12-week strip of the days
 *  it came up (or, for an @habit, the days the habit was done). → { days: [{ d, on }], touched, entries, tasks, milestones } */
export function topicHub(key, { entries = [], tasks = [], projects = [], values = null, now = Date.now(), n = 84 } = {}) {
  const has = (text) => { const r = refsOf(text); return key.startsWith("#") ? r.tags.includes(key.slice(1)) : r.mentions.includes(key.slice(1)); };
  const ts = tasks.filter((t) => has(t.text)).sort((a, b) => (a.day < b.day ? 1 : -1)).slice(0, 12);
  const ms = projects.flatMap((p) => p.milestones.filter((m) => has(m.text)).map((m) => ({ ...m, project: p.name, pid: p.id })))
    .concat(projects.filter((p) => has(p.next || "")).map((p) => ({ id: `next:${p.id}`, text: p.next, project: p.name, pid: p.id, next: true }))).slice(0, 12);
  const projs = projects.filter((p) => has(p.name) || ms.some((m) => m.pid === p.id));
  const mention = new Set([...entries.map((e) => e.day), ...ts.map((t) => t.day)]);
  const days = Array.from({ length: n }, (_, i) => { const d = dayKey(now - (n - 1 - i) * DAY); return { d, on: values ? (values.get(d) || 0) > 0 : mention.has(d), m: mention.has(d) }; });
  return { days, touched: days.filter((x) => x.on).length, entries, tasks: ts, milestones: ms, projects: projs };
}

// ---------- blueprints of your own, and shared ones ----------
const BP_KEYS = ["name", "blurb", "habits", "goal", "quest", "theme"];
/** your current setup as a blueprint: public habits only (custom ones by name), the first goal, this week's quest */
export function blueprintFrom(D, name, { now = Date.now() } = {}) {
  const n = clean(name, 40); if (!n) throw new Error("Name your blueprint first.");
  const custom = new Map((D.custom || []).map((c) => [c.id, c]));
  const habits = (D.pinned || []).filter((id) => !isSensitive(id) && !custom.get(id)?.sensitive).map((id) => {
    if (TRACKERS[id]) return TRACKERS[id].kind === "auto" ? null : id;
    const c = custom.get(id); return c ? { name: clean(c.name, 30), icon: c.icon || "check", hue: c.hue || "indigo" } : null;
  }).filter(Boolean).slice(0, 8);
  if (!habits.length) throw new Error("Pin a habit or two first: a blueprint is the habits it sets up.");
  const g = (D.goals || []).find((x) => !x.archived);
  const nameOf = (id) => (TRACKERS[id] ? id : custom.get(id)?.name || null);
  const goal = g && g.metric !== "tasks" ? { name: clean(g.name, 60), metric: g.metric, target: g.target, unit: clean(g.unit, 16), habits: g.habits.filter((id) => !isSensitive(id)).map(nameOf).filter(Boolean) } : null;
  const q = D.quest?.week === weekStart(now) ? clean(D.quest.text, 80) : "";
  return { id: `my:${uid("b").slice(2)}`, name: n, blurb: `${habits.length} habit${habits.length === 1 ? "" : "s"}${goal ? `, aiming at ${goal.name}` : ""}.`, icon: "sparkles", colours: ["#4641ff", "#f055dd"], habits, goal, quest: q, theme: D.surface || "clean", mine: true };
}
/** a blueprint as a link-safe string, and back: strictly checked, private trackers dropped, nothing else carried */
export function encodeBlueprint(bp) {
  const o = {}; for (const k of BP_KEYS) if (bp[k] != null && bp[k] !== "") o[k] = bp[k];
  const s = JSON.stringify(o);
  return (typeof btoa === "function" ? btoa(unescape(encodeURIComponent(s))) : Buffer.from(s, "utf8").toString("base64")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeBlueprint(code = "") {
  try {
    const b = String(code).replace(/-/g, "+").replace(/_/g, "/"); if (b.length > 4000) return null;
    const s = typeof atob === "function" ? decodeURIComponent(escape(atob(b))) : Buffer.from(b, "base64").toString("utf8");
    const o = JSON.parse(s); if (!o || typeof o !== "object") return null;
    const name = clean(o.name, 40); if (!name) return null;
    const habits = (Array.isArray(o.habits) ? o.habits : []).map((h) => {
      if (typeof h === "string") return TRACKERS[h] && !TRACKERS[h].sensitive && TRACKERS[h].kind !== "auto" ? h : null;
      if (h && typeof h === "object" && clean(h.name, 30)) return { name: clean(h.name, 30), icon: /^[a-z-]{2,20}$/.test(h.icon || "") ? h.icon : "check", hue: /^[a-z]{2,12}$/.test(h.hue || "") ? h.hue : "indigo" };
      return null;
    }).filter(Boolean).slice(0, 8);
    if (!habits.length) return null;
    const g = o.goal && typeof o.goal === "object" && ["days", "sum"].includes(o.goal.metric) && clean(o.goal.name, 60) && Number(o.goal.target) > 0
      ? { name: clean(o.goal.name, 60), metric: o.goal.metric, target: Math.min(10000, Math.round(Number(o.goal.target))), unit: clean(o.goal.unit, 16), habits: (Array.isArray(o.goal.habits) ? o.goal.habits : []).map((x) => clean(x, 30)).filter((x) => x && !isSensitive(x)).slice(0, 6) } : null;
    const theme = /^[a-z-]{2,20}$/.test(o.theme || "") ? o.theme : "clean";
    return { id: "shared", name, blurb: clean(o.blurb, 120), icon: "sparkles", colours: ["#3c78d8", "#40d4b1"], habits, goal: g, quest: clean(o.quest, 80), theme, shared: true };
  } catch { return null; }
}
/** apply a blueprint of your own or a shared one: goal habits are given as tracker ids or custom habit names */
export function applyAnyBlueprint(D, bp, { now = Date.now() } = {}) {
  const pinned = [...(D.pinned || [])], custom = [...(D.custom || [])], added = [];
  bp.habits.forEach((h, i) => {
    if (typeof h === "string") { if (!TRACKERS[h] || isSensitive(h)) return; if (!pinned.includes(h)) { pinned.push(h); added.push(TRACKERS[h].name); } return; }
    const have = custom.find((c) => c.name.toLowerCase() === h.name.toLowerCase()), id = have?.id || `c:${(now + i).toString(36)}`;
    if (!have) { custom.push({ id, name: h.name, icon: h.icon, hue: h.hue, mode: "yesno" }); added.push(h.name); }
    if (!pinned.includes(id)) pinned.push(id);
  });
  let goals = D.goals || [], goal = null;
  if (bp.goal) {
    const ids = bp.goal.habits.map((h) => (TRACKERS[h] ? h : custom.find((c) => c.name.toLowerCase() === String(h).toLowerCase())?.id)).filter((x) => x && !isSensitive(x));
    goal = newGoal({ ...bp.goal, habits: ids, horizon: "custom", due: dayKey(now + 90 * DAY), now });
    if (!goals.some((g) => g.name === goal.name && g.due >= dayKey(now))) goals = [...goals, goal];
  }
  return { D: { ...D, pinned, custom, goals, quest: bp.quest ? { text: bp.quest, week: weekStart(now) } : D.quest, surface: bp.theme || D.surface, blueprint: bp.id }, added, goal };
}

// ---------- heavy days: calendar load, and the gaps habits still fit in ----------
/** events: [{ start, end }] minutes in the day. → { busy, heavy, gaps: [{ start, end, bucket }] } */
export function dayLoad(events = [], habits = 0, { from = 8 * 60, to = 22 * 60, min = 30, heavyMins = 240, heavyHabits = 5 } = {}) {
  const ev = events.filter((e) => e.end > e.start).map((e) => [Math.max(from, e.start), Math.min(to, e.end)]).filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
  const merged = []; for (const [a, b] of ev) { const l = merged[merged.length - 1]; if (l && a <= l[1]) l[1] = Math.max(l[1], b); else merged.push([a, b]); }
  const busy = merged.reduce((s, [a, b]) => s + b - a, 0), gaps = []; let cur = from;
  for (const [a, b] of merged) { if (a - cur >= min) gaps.push([cur, a]); cur = Math.max(cur, b); }
  if (to - cur >= min) gaps.push([cur, to]);
  const bucketOf = (m) => (m < 12 * 60 ? "morning" : m < 17 * 60 ? "afternoon" : "evening");
  return { busy, heavy: busy >= heavyMins && habits >= heavyHabits, gaps: gaps.map(([start, end]) => ({ start, end, bucket: bucketOf(start) })) };
}

// ---------- flashback: this day last year ----------
/** → null until there's a year of history, else { day, done: [names], win, note } (no private habits) */
export function flashback(d, { habits = [], pages = {}, notes = {}, first = null } = {}) {
  const t = new Date(`${d}T12:00:00`); t.setFullYear(t.getFullYear() - 1);
  const ago = dayKey(t.getTime()); if (!first || first > ago) return null;
  const done = habits.filter((h) => (h.values.get(ago) || 0) > 0).map((h) => h.name);
  const win = pages[ago]?.win || "", note = notes[ago] || pages[ago]?.bullets?.[0] || "";
  if (!done.length && !win && !note) return null;
  return { day: ago, done, win, note };
}

// ---------- quick syntax for the command bar ----------
/** "+2h study; win: finished draft; ctx: poor sleep" → actions. habits: [{ id, name, unit, options }]; tags: CONTEXT_TAGS */
export function quickParse(q = "", { habits = [], tags = CONTEXT_TAGS } = {}) {
  const out = [];
  for (const raw of String(q).split(/\s*;\s*|\s*\n\s*/)) {
    const s = raw.trim(); if (!s) continue;
    let m = s.match(/^(win|first|next|note|task|todo)\s*:\s*(.+)$/i);
    if (m) { const k = m[1].toLowerCase(); out.push({ kind: k === "next" ? "first" : k === "todo" ? "task" : k, text: clean(m[2], 140) }); continue; }
    m = s.match(/^(ctx|context|tag)\s*:\s*(.+)$/i);
    if (m) { for (const part of m[2].split(/\s*,\s*/)) { const p = part.toLowerCase().trim(); const t = tags.find(([k, l]) => k === p.replace(/\s+/g, "") || l.toLowerCase() === p || l.toLowerCase().startsWith(p)); if (t && p.length >= 3) out.push({ kind: "ctx", tag: t[0], label: t[1] }); } continue; }
    m = s.match(/^\+\s*(\d+(?:\.\d+)?)?\s*(h|hr|hrs|hours?|m|min|mins|minutes?|x)?\s+(.+)$/i) || s.match(/^\+\s*([a-z].*)$/i);
    if (m) {
      const [amt, unit, name] = m.length === 4 ? [m[1], m[2], m[3]] : [null, null, m[1]];
      const h = habits.map((x) => ({ x, s: fuzzy(name, x.name) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s)[0]?.x;
      if (!h) continue;
      let v = amt == null ? 1 : Number(amt); if (/^m/i.test(unit || "")) v = v / 60;
      out.push({ kind: "log", id: h.id, name: h.name, amount: v });
    }
  }
  return out;
}
/** snap an amount onto a habit's scale: the largest option at or under it, else the smallest */
export function snapValue(options = [[1, "Yes"]], v) {
  const vals = options.map(([x]) => x).sort((a, b) => a - b); let best = vals[0];
  for (const x of vals) if (x <= v + 1e-9) best = x;
  return best;
}

// =====================================================================================================================
// Craft: proof-of-work dots, energy-matched days, a note for next time, bookmarks on the year
// =====================================================================================================================
const STUDYISH = /study|revis|read|learn|paper|homework|essay|code|practi|write|draft|lesson|flashcard/i;
/** a dot with evidence behind it: a focus block on that habit, a Gradify lesson or review that day (study habits), or a
 *  pinned line. → null or { kind: "focus" | "lesson" | "line", line }. Plain dots stay plain: this only adds. */
export function proofOf({ id, name = "", day, sessions = [], events = [], pin = "" } = {}) {
  const mins = sessions.filter((s) => s.h === id && dayKey(s.t) === day).reduce((a, s) => a + (s.m || 0), 0);
  if (mins >= 5) return { kind: "focus", line: `${mins} min focus` };
  if (id === "hours" || id === "mock" || STUDYISH.test(name)) {
    const n = events.filter((e) => e.t && dayKey(e.t) === day && e.k !== "game").length;
    if (n) return { kind: "lesson", line: `${n} lesson${n === 1 ? "" : "s"} in Gradify` };
  }
  if (clean(pin, 80)) return { kind: "line", line: "a line on it" };
  return null;
}
export const PROOF_XP = 5;

// ---------- energy-matched days ----------
export const ENERGY = [["low", "Low battery", "moon"], ["steady", "Steady", "sun"], ["high", "High battery", "flame"]];
/** today's energy, if set today: "low" | "steady" | "high" | "" */
export const energyToday = (e, day) => (e && e.day === day && ENERGY.some(([k]) => k === e.mode) ? e.mode : "");
/** low battery puts habits with a floor first (the minimum viable dot is the plan); otherwise the order is kept */
export function energyOrder(rows, mode, hasFloor) {
  if (mode !== "low") return rows;
  const done = (r) => !!r.done;
  return rows.slice().sort((a, b) => (done(a) - done(b)) || ((hasFloor(b) ? 1 : 0) - (hasFloor(a) ? 1 : 0)));
}

// ---------- a note for next time ----------
/** { text, made (ms), from } → shown once you're back: a later day, or two hours on */
export const cleanHandoff = (text, from = "", t = Date.now()) => { const x = clean(text, 120); return x ? { text: x, from: clean(from, 60), made: t } : null; };
export const handoffDue = (h, t = Date.now()) => !!h && (dayKey(h.made) !== dayKey(t) || t - h.made >= 2 * 3600e3);

// ---------- bookmarks: single days that mattered ----------
export const MARKS = [["start", "Term starts", "flag"], ["exam", "Exam", "pencil"], ["trip", "Trip", "route"], ["break", "Breakthrough", "sparkles"], ["other", "Something else", "star"]];
export function cleanMark(kind, label = "") {
  const k = MARKS.find(([x]) => x === kind); if (!k) return null;
  const l = clean(label, 30) || (kind === "other" ? "" : k[1]); return l ? { kind, label: l } : null;
}

// ---------- flow: energy suggestions, stale tasks and their off-ramps, closing the day, proof capsules ----------
/** a nudge toward a low-battery day: poor sleep or illness tagged today, or five hours or more booked; null otherwise */
export function suggestEnergy({ tags = [], busy = 0 } = {}) {
  const t = new Set(tags);
  if (t.has("sick")) return { mode: "low", why: "you tagged today as ill" };
  if (t.has("poorsleep")) return { mode: "low", why: "you slept badly" };
  if (busy >= 300) return { mode: "low", why: `${Math.floor(busy / 60)}h${busy % 60 ? ` ${busy % 60}m` : ""} is booked` };
  return null;
}
/** unfinished tasks from before today (the last fortnight), oldest first, with how many days they've waited */
export function staleTasks(tasks = [], today, { within = 14 } = {}) {
  const cut = dayKey(new Date(`${today}T12:00`).getTime() - within * DAY), at = (d) => new Date(`${d}T12:00`).getTime();
  return tasks.filter((t) => !t.done && t.day < today && t.day >= cut)
    .map((t) => ({ ...t, age: Math.round((at(today) - at(t.from || t.day)) / DAY) }))
    .sort((a, b) => b.age - a.age);
}
/** bring an old task onto today, optionally as a smaller first step; remembers the day it was first meant for */
export function bringTask(tasks = [], id, today, text = "") {
  const s = clean(text, 80);
  return tasks.map((t) => (t.id === id ? { ...t, day: today, from: t.from || t.day, ...(s ? { text: s } : {}) } : t));
}
/** a task that's really a stage of a project becomes one of its milestones */
export function taskToMilestone(projects = [], tasks = [], id, pid) {
  const t = tasks.find((x) => x.id === id), p = projects.find((x) => x.id === pid);
  if (!t || !p) return null;
  return { projects: projects.map((x) => (x.id === pid ? addMilestone(x, t.text) : x)), tasks: tasks.filter((x) => x.id !== id) };
}
/** a day is ready to close once everything's in, or on a low-battery day once one dot (any minimum) is down */
export const closingTime = ({ perfect = false, done = 0, energy = "" } = {}) => perfect || (energy === "low" && done > 0);
/** what moved a project on a day: the note, tasks linked to it, focus blocks on its habits, proofs on its goal's habits */
export function capsuleOf({ project = null, day, tasks = [], sessions = [], proofs = [] } = {}) {
  const note = project && typeof project.days?.[day] === "string" ? project.days[day] : "";
  const ms = (project?.milestones || []).filter((m) => m.doneDay === day).map((m) => m.text);
  const ts = tasks.filter((t) => t.done && t.doneDay === day && (!project || t.project === project.id)).map((t) => t.text);
  const mins = sessions.filter((s) => dayKey(s.t) === day).reduce((a, s) => a + (s.m || 0), 0);
  const items = [...(note ? [["pencil", note]] : []), ...ms.map((m) => ["flag", `Milestone: ${m}`]), ...ts.map((t) => ["checklist", t]), ...(mins ? [["clock", `${Math.round(mins)} min of focus`]] : []), ...proofs.map((p) => ["check", p])];
  return { day, items, empty: !items.length };
}
/** the days of a chapter (or a fortnight around a bookmark), for a postcard: a level and flags per day */
export function postcardDays(from, to, levelOn, { perfect = () => false, mark = null } = {}) {
  const out = []; let t = new Date(`${from}T12:00`).getTime();
  const end = new Date(`${to}T12:00`).getTime();
  while (t <= end && out.length < 120) { const d = dayKey(t); out.push({ d, lvl: levelOn(d) || 0, pf: !!perfect(d), mark: d === mark }); t += DAY; }
  return out;
}

// ---------- overview: focus volume, insight days, the day's pulse, the stack ----------
/** minutes of focus a day over the last `days`, the total, the period before and the change between them */
export function focusSeries(sessions = [], { days = 7, now = Date.now() } = {}) {
  const per = new Map(); for (const s of sessions) { const d = dayKey(s.t); per.set(d, (per.get(d) || 0) + (s.m || 0)); }
  const pts = Array.from({ length: days }, (_, i) => { const d = dayKey(now - (days - 1 - i) * DAY); return { d, m: Math.round(per.get(d) || 0) }; });
  const total = pts.reduce((a, p) => a + p.m, 0);
  let prev = 0; for (let i = days; i < days * 2; i++) prev += per.get(dayKey(now - i * DAY)) || 0;
  return { pts, total, prev: Math.round(prev), delta: prev > 0 ? Math.round(((total - prev) / prev) * 100) : null };
}
/** a smooth area under a series, as SVG paths (line and fill) in a w×h box */
export function areaPath(values = [], w = 300, h = 80, pad = 4) {
  if (!values.length) return { line: "", fill: "" };
  const max = Math.max(1, ...values), n = values.length, x = (i) => (n === 1 ? w / 2 : (i / (n - 1)) * w), y = (v) => h - pad - (v / max) * (h - pad * 2);
  const p = values.map((v, i) => [x(i), y(v)]);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [x0, y0] = p[Math.max(0, i - 1)], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[Math.min(p.length - 1, i + 2)];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6], c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += ` C${c1[0].toFixed(1)},${Math.min(h, c1[1]).toFixed(1)} ${c2[0].toFixed(1)},${Math.min(h, c2[1]).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
  }
  return { line: d, fill: `${d} L${w},${h} L0,${h} Z` };
}
/** the days an insight is about: every next day after the lead, and the ones where the habit got done */
export function insightDays({ lead, ctx = {}, sleep = null, values = new Map(), now = Date.now(), days = 120 } = {}) {
  const on = lead === "sleep8" ? (d) => (sleep?.get(d) || 0) >= 8 : (d) => (ctx[d] || []).includes(lead), same = lead === "sleep8";
  const after = new Set(), hit = new Set(), today = dayKey(now);
  for (let i = days; i >= 1; i--) { const d = dayKey(now - i * DAY); if (!on(d)) continue; const nx = same ? d : dayKey(at(d) + DAY); if (nx > today) continue; after.add(nx); if ((values.get(nx) || 0) > 0) hit.add(nx); }
  return { after, hit };
}
/** a one-line pulse for the Today header, by time of day and how far along the day is */
export function dayPulse({ hour = 12, done = 0, total = 0, perfect = false, left = [], streak = 0, todayIn = false } = {}) {
  if (!total) return "";
  if (perfect) return `All ${total} in. Leave one line for tomorrow?`;
  const n = total - done, first = left[0] ? left[0].toLowerCase() : "";
  if (hour < 12) return streak && !todayIn ? `Morning: one dot keeps your ${streak}-day streak${first ? `. Start with ${first}` : ""}.` : `Morning: ${n} to go${first ? `, start with ${first}` : ""}.`;
  if (hour < 17) return `${n} to go this afternoon${first ? `: ${left.slice(0, 2).map((x) => x.toLowerCase()).join(", ")}` : ""}.`;
  return streak && !todayIn ? `Evening: one dot, even a floor, keeps your ${streak}-day streak.` : `Evening: ${n} left. The floors count in full.`;
}

// ---------- ease round ----------
// consistency over a rolling window: the share of habits checked in on each day, averaged over the days before
// today (today is still going), against the window before it. dayShare(d) gives 0..1, or null for a day with nothing
// to do (paused, before the first habit), which is left out rather than counted as a miss.
export function rollingConsistency(dayShare, { now = Date.now(), days = 30 } = {}) {
  const avg = (from) => { let s = 0, n = 0; for (let i = from; i < from + days; i++) { const v = dayShare(dayKey(now - i * DAY)); if (v == null) continue; s += Math.max(0, Math.min(1, v)); n++; } return n >= Math.min(7, days) ? s / n : null; };
  const cur = avg(1), prev = avg(1 + days);
  if (cur == null) return null;
  const pct = Math.round(cur * 100);
  return { pct, prev: prev == null ? null : Math.round(prev * 100), delta: prev == null ? null : pct - Math.round(prev * 100) };
}

// calendar events that look like a habit: "Gym" finds Workout, "Revision: maths" finds Study hours. Returns one
// find a habit at most, with the value to log (hours habits get the booked time, capped by their options)
const SYN = { workout: ["gym", "workout", "run", "running", "swim", "yoga", "pilates", "training", "football", "netball", "climb", "cycle", "spin"], hours: ["study", "revision", "revise", "lecture", "seminar", "tutorial", "lesson", "homework", "library", "lab"], read: ["read", "reading", "book club"], meditate: ["meditate", "meditation", "mindful"], walk: ["walk", "hike"] };
const words = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
export function calendarFinds(habits = [], events = [], { now = Date.now() } = {}) {
  const out = [];
  for (const h of habits) {
    if (h.sensitive || h.done || !h.options?.length) continue;
    const own = words(h.name).filter((w) => w.length >= 4), keys = [...own, ...(SYN[h.id] || [])];
    const hits = events.filter((e) => e.end <= now && keys.some((k) => (` ${words(e.title).join(" ")} `).includes(` ${k} `)));
    if (!hits.length) continue;
    const mins = hits.reduce((a, e) => a + Math.max(0, (e.end - e.start) / 60000), 0);
    const opts = h.options.map(([v]) => v).sort((a, b) => a - b);
    let value = opts[0];
    if (h.unit === "hour") { const hrs = mins / 60; value = opts.filter((v) => v <= hrs + 0.01).pop() ?? opts[0]; if (hrs < opts[0] * 0.5) continue; }
    out.push({ id: h.id, name: h.name, value, mins: Math.round(mins), titles: hits.map((e) => e.title).slice(0, 2), key: hits.map((e) => `${e.start}`).join(",") });
  }
  return out;
}

// where focus breaks down: of the sessions that set a length, how often each length was finished, over the last weeks
export function focusFriction(sessions = [], { now = Date.now(), days = 56, min = 3 } = {}) {
  const from = now - days * DAY, by = new Map();
  for (const s of sessions) { if (!s.pl || s.t < from) continue; const b = by.get(s.pl) || { pl: s.pl, n: 0, full: 0 }; b.n++; if (s.ok || s.m >= s.pl * 0.95) b.full++; by.set(s.pl, b); }
  const rows = [...by.values()].filter((b) => b.n >= min).map((b) => ({ ...b, rate: Math.round((100 * b.full) / b.n) })).sort((a, b) => a.pl - b.pl);
  if (!rows.length) return null;
  const best = rows.slice().sort((a, b) => b.rate - a.rate || b.pl - a.pl)[0], worst = rows.slice().sort((a, b) => a.rate - b.rate)[0];
  const line = rows.length > 1 && best.rate - worst.rate >= 20 ? `You finish ${best.rate}% of ${best.pl}-minute blocks and ${worst.rate}% of ${worst.pl}-minute ones. ${best.pl < worst.pl ? `Try two ${best.pl}s instead of one ${worst.pl}.` : `The longer block suits you.`}` : `You finish ${best.rate}% of the ${best.pl}-minute blocks you start.`;
  return { rows, best, worst, line };
}
