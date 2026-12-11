// The widget library (strategy minutes §24 "widget slots"): small tiles a learner puts on a card, one to three per card on a
// 2x2, 2x3 or 3x3 grid, the same widget reusable on several cards. Every widget is drawn from what the app already holds and
// says something true or nothing: an empty one says how to fill it. None shows a streak, a count of days missed or a red badge.
// Pure: render(d) returns an HTML string from plain data. d = { learner, s, reviews, deadline, examIn, load, ev, now }.
import { esc } from "../core/text.js";
import { board } from "../cards/habits/starter.js";
import { todayWord } from "../cards/wellbeing/index.js";
import { hoursByDay } from "../cards/fitness/index.js";
import { adminView } from "../cards/life_admin/index.js";
import { growthSpark, latestArtifact } from "../wallet/evidence.js";

const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const tile = (id, label, value, sub, href = null) => `<${href ? `a href="${esc(href)}"` : "div"} class="sw" data-sw="${id}"><span class="sw-label">${esc(label)}</span><span class="sw-num">${value}</span><span class="sw-sub">${esc(sub)}</span></${href ? "a" : "div"}>`;
const spark = (vals) => {
  const pts = vals.map((v, i) => (v == null ? null : [i * (100 / Math.max(1, vals.length - 1)), 34 - v * 30])).filter(Boolean);
  return pts.length < 2 ? "" : `<svg class="sw-spark" viewBox="-2 0 104 38" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map((p) => p.map((n) => Math.round(n * 10) / 10).join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
};
const answered = (reviews = []) => reviews.map((r) => ({ at: Date.parse(r.reviewed_at || r.at || r.created_at), v: r.rating === "again" ? 0 : 1 })).filter((r) => r.at);

export const WIDGETS = {
  today_drill: { id: "today_drill", name: "Today's drill", card: "learn", what: "Cards due now.",
    render: (d) => { const n = d.s?.due?.length || 0; return tile("today_drill", "Today's drill", n || "0", n ? `${n === 1 ? "card is" : "cards are"} due. About ${Math.max(1, Math.ceil((n * 25) / 60))} min.` : "Nothing due. Nothing owed.", "#/study"); } },
  accuracy_spark: { id: "accuracy_spark", name: "Accuracy", card: "learn", what: "How many answers were right, day by day for two weeks.",
    render: (d) => { const now = d.now || Date.now(), rs = answered(d.reviews), days = Array.from({ length: 14 }, (_, i) => { const k = key(now - (13 - i) * DAY), xs = rs.filter((r) => key(r.at) === k); return xs.length ? xs.reduce((a, r) => a + r.v, 0) / xs.length : null; });
      const done = days.filter((v) => v != null); return tile("accuracy_spark", "Accuracy", done.length ? `${Math.round((done.reduce((a, v) => a + v, 0) / done.length) * 100)}%` : "–", done.length ? "right, over the last 14 days" : "Answer a few cards to see this", "#/progress"); },
    extra: (d) => { const now = d.now || Date.now(), rs = answered(d.reviews); return spark(Array.from({ length: 14 }, (_, i) => { const k = key(now - (13 - i) * DAY), xs = rs.filter((r) => key(r.at) === k); return xs.length ? xs.reduce((a, r) => a + r.v, 0) / xs.length : null; })); } },
  exam_countdown: { id: "exam_countdown", name: "Exam countdown", card: "learn", what: "Days to your exam date.",
    render: (d) => { const n = d.examIn; return tile("exam_countdown", "Exam", n != null && n >= 0 ? `${n}<small> ${n === 1 ? "day" : "days"}</small>` : "–", n != null && n >= 0 ? "to your exam" : "Add your exam date in settings", "#/plan"); } },
  next_deadline: { id: "next_deadline", name: "Next deadline", card: "qualifications", what: "Your next deadline.",
    render: (d) => { const x = d.deadline; return tile("next_deadline", "Next deadline", x ? `${x.days}<small> ${x.days === 1 ? "day" : "days"}</small>` : "–", x ? x.title : "No dates yet", "#/plan"); } },
  habit_grid: { id: "habit_grid", name: "Small habits", card: "habits", what: "Today's small habits, ticked or not.",
    render: (d) => { const rows = board(d.learner?.habits || {}, { day: key(d.now || Date.now()) }).filter((h) => h.on), done = rows.filter((h) => h.done).length;
      return tile("habit_grid", "Small habits", `${done}<small> of ${rows.length}</small>`, done ? "done today" : "Any one is enough", "#/habits"); } },
  recovery_trend: { id: "recovery_trend", name: "Study hours", card: "fitness", what: "Hours of study each day this week, so a heavy run is easy to see.",
    render: (d) => { const now = d.now || Date.now(), h = hoursByDay((d.reviews || []).map((r) => ({ at: r.reviewed_at || r.at || r.created_at })), { now, days: 7 }), vals = Array.from({ length: 7 }, (_, i) => h[key(now - (6 - i) * DAY)] || 0), max = Math.max(1, ...vals);
      return tile("recovery_trend", "Study hours", `${Math.round(vals.reduce((a, v) => a + v, 0) * 10) / 10}<small> h this week</small>`, vals.some(Boolean) ? "Longest day " + Math.round(Math.max(...vals) * 10) / 10 + " h" : "A quiet week so far", "#/fitness") .replace("</a>", `<span class="sw-bars" aria-hidden="true">${vals.map((v) => `<i style="height:${Math.max(8, (v / max) * 100)}%"></i>`).join("")}</span></a>`); } },
  weather: { id: "weather", name: "Weather", card: "wellbeing", what: "Today's one word.",
    render: (d) => { const w = todayWord(d.learner?.wellbeing || {}, d.now || Date.now()); return tile("weather", "In your head", esc(w || "–"), w ? "today's word" : "One word, whenever you like", "#/wellbeing"); } },
  tasks_due: { id: "tasks_due", name: "Tasks due this week", card: "life_admin", what: "Life Admin tasks in the next seven days.",
    render: (d) => { const v = adminView(d.learner?.admin || {}, { now: d.now || Date.now() }), n = v.tasks.filter((t) => t.days <= 7).length; return tile("tasks_due", "Due this week", n, n ? v.tasks[0].title : "Nothing due. Lovely.", "#/admin"); } },
  overload_signal: { id: "overload_signal", name: "Load", card: "life_admin", what: "Says so when this week is heavier than usual, and says nothing otherwise.",
    render: (d) => { const v = adminView(d.learner?.admin || {}, { now: d.now || Date.now() }); return tile("overload_signal", "This week", v.overload ? "Heavy" : "Fine", v.overload || "Not heavier than usual", "#/admin"); } },
  latest_artifact: { id: "latest_artifact", name: "Latest artifact", card: "learn", what: "The most recent thing in your wallet.",
    render: (d) => { const a = latestArtifact(d.ev || []); return tile("latest_artifact", "Latest in your wallet", a ? esc(a.title) : "–", a ? "from your record" : "Finish a pack and it appears here", "#/wallet"); } },
  growth_spark: { id: "growth_spark", name: "Proof of Growth", card: "learn", what: "Your accuracy week by week, for twelve weeks.",
    render: (d) => { const v = growthSpark(d.reviews || [], { now: d.now || Date.now() }), have = v.filter((x) => x != null); return tile("growth_spark", "Growth", have.length > 1 ? `${Math.round(have.at(-1) * 100)}%` : "–", have.length > 1 ? "accuracy this week" : "Needs a few weeks of answers", "#/wallet"); },
    extra: (d) => spark(growthSpark(d.reviews || [], { now: d.now || Date.now() })) },
  export_button: { id: "export_button", name: "Proof links", card: "learn", what: "A shortcut to your wallet's Proof links.",
    render: () => tile("export_button", "Proof", "Share", "Pick what's in it, and what isn't", "#/wallet") },
  next_step: { id: "next_step", name: "Career next step", card: "career", what: "A shortcut to your one next step in Career.",
    render: () => tile("next_step", "Career", "Next", "One step, from what you've already done", "#/career") },
  next_due: { id: "next_due", name: "Work training due", card: "compliance", what: "A shortcut to the training your workplace assigned you.",
    render: () => tile("next_due", "Work training", "Due", "What's assigned, and by when", "#/work") },
};
export const WIDGET_IDS = Object.keys(WIDGETS);
export const widgetInfo = (id) => WIDGETS[id] || null;

/** One widget's HTML (its extra drawing, a sparkline, is added inside the tile). */
export function renderWidget(id, d) {
  const w = WIDGETS[id]; if (!w) return "";
  let html = w.render(d);
  if (w.extra) { const x = w.extra(d); if (x) html = html.replace(/<\/(a|div)>$/, `${x}</$1>`); }
  return html;
}
/** A card's widget slots as a grid, or "" when none are chosen (the default: a card stays one card and one action). */
export function slotsHtml(studio, card, d) {
  const w = studio?.widgets?.[card]; if (!w?.slots?.length) return "";
  const cols = w.grid === "3x3" ? 3 : 2;
  return `<div class="sw-grid" data-cols="${cols}" role="group" aria-label="Your widgets">${w.slots.map((id) => renderWidget(id, d)).join("")}</div>`;
}

/** Everything the widgets need, from what the spine already loaded (kit/app/cards-view.js spineContext). */
export const widgetData = (x, reviews = []) => ({ learner: x.learner, s: x.s, reviews, deadline: x.deadline, examIn: x.load?.examIn ?? null, ev: x.ev, now: Date.now() });
