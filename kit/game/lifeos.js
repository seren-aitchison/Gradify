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
export function cleanCue(c = {}) { return { after: clean(c.after, 50), where: clean(c.where, 40), identity: clean(c.identity, 50) }; }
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
