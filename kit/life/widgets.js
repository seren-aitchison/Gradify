// Gradify Life: the dashboard's widgets, and the layouts people can make from them (docs/product/LIFEOS.md).
//
// Every widget is one entry here: what it's called, the zone it belongs to, the sizes it comes in, and whether it shows
// only in some situations (the trip widget only before a trip). A layout is an ordered list of { id, size, hidden,
// collapsed, pinned }. People can reorder, resize, collapse, pin and hide widgets, and pick a preset, but every widget
// keeps the one structure (kit/app/life-ui.js widget()), so a layout can't break the design. Hiding never deletes data.
// Pure (tests/life.test.mjs).

export const SIZES = Object.freeze(["compact", "standard", "expanded"]);
export const WIDGETS = Object.freeze({
  today: { title: "Today", zone: "briefing", sizes: SIZES, about: "Date, time, weather, how much of the day is left" },
  briefing: { title: "Daily briefing", zone: "briefing", sizes: ["standard", "expanded"], about: "What's happening, what changed, what you might not have noticed" },
  next: { title: "What should I do next?", zone: "execution", sizes: SIZES, about: "One recommendation, and your daily 3", filters: ["area"] },
  nextup: { title: "Next up", zone: "execution", sizes: SIZES, about: "Your next event, a countdown, and what to prepare", filters: ["area"] },
  plan: { title: "Today's plan", zone: "execution", sizes: SIZES, about: "Your timeline, and how much time is free" },
  radar: { title: "Radar", zone: "radar", sizes: SIZES, about: "Deadlines, bills, renewals, expiries, birthdays, low stock", filters: ["area", "days"] },
  pulse: { title: "Quick pulse", zone: "pulse", sizes: SIZES, about: "Energy, and today's habits" },
  proposals: { title: "Smart adjustments", zone: "pulse", sizes: SIZES, about: "What your automations suggest" },
  ask: { title: "Ask your LifeOS", zone: "pulse", sizes: SIZES, about: "Questions and commands, answered on this device" },
  scorecard: { title: "Life scorecard", zone: "radar", sizes: SIZES, about: "Every area's status at a glance" },
  goals: { title: "Goals", zone: "radar", sizes: SIZES, about: "Progress towards active goals", filters: ["area"] },
  money: { title: "Money", zone: "radar", sizes: SIZES, about: "Bills this week, spending this month" },
  habits: { title: "Habits", zone: "pulse", sizes: SIZES, about: "Consistency over the last two weeks" },
  inbox: { title: "Life inbox", zone: "pulse", sizes: SIZES, about: "What's captured but not yet sorted" },
  trip: { title: "Upcoming trip", zone: "radar", sizes: SIZES, about: "Countdown, packing and documents", when: "trip" },
  balance: { title: "Reality check", zone: "pulse", sizes: SIZES, about: "What matters to you against where time goes" },
  deck: { title: "Your areas", zone: "deck", sizes: ["standard"], about: "A card for every area of your life" },
});

const L = (ids, sizes = {}) => ids.map((id) => ({ id, size: sizes[id] || "standard", hidden: false, collapsed: false, pinned: false }));
export const PRESETS = Object.freeze({
  balanced: { label: "Balanced", about: "Everything important", layout: L(["today", "briefing", "next", "nextup", "radar", "pulse", "proposals", "plan", "goals", "money", "trip", "scorecard", "ask", "balance", "deck"]) },
  focus: { label: "Focus", about: "Work, tasks and time", layout: L(["today", "next", "plan", "nextup", "radar", "inbox", "deck"], { next: "expanded" }) },
  wellness: { label: "Wellness", about: "Sleep, energy, habits", layout: L(["today", "pulse", "habits", "next", "balance", "deck"], { pulse: "expanded" }) },
  financial: { label: "Financial", about: "Money, bills and goals", layout: L(["today", "money", "radar", "goals", "next", "deck"], { money: "expanded" }) },
  minimal: { label: "Minimal", about: "Only the essentials", layout: L(["next", "radar", "deck"], { next: "compact", radar: "compact" }) },
});

/** a layout from saved data: unknown widgets dropped, any new ones added (hidden), sizes checked */
export function normaliseLayout(saved, preset = "balanced") {
  const base = PRESETS[preset]?.layout || PRESETS.balanced.layout;
  const list = Array.isArray(saved) && saved.length ? saved : base;
  const seen = new Set(), out = [];
  for (const w of list) {
    if (typeof w?.id !== "string" || !Object.hasOwn(WIDGETS, w.id) || seen.has(w.id)) continue; seen.add(w.id); // own keys only ("constructor" isn't a widget)
    const f = WIDGETS[w.id].filters || [];
    out.push({ id: w.id, size: WIDGETS[w.id].sizes.includes(w.size) ? w.size : WIDGETS[w.id].sizes.includes("standard") ? "standard" : WIDGETS[w.id].sizes[0], hidden: Boolean(w.hidden), collapsed: Boolean(w.collapsed), pinned: Boolean(w.pinned),
      ...(f.includes("area") && typeof w.area === "string" && w.area ? { area: w.area.slice(0, 20) } : {}), ...(f.includes("days") && [7, 14, 30, 90].includes(Number(w.days)) ? { days: Number(w.days) } : {}) });
  }
  for (const id of Object.keys(WIDGETS)) if (!seen.has(id)) out.push({ id, size: "standard", hidden: true, collapsed: false, pinned: false });
  return out;
}
/** what to draw now: visible widgets, pinned first, situational ones only when their situation holds */
export function visibleWidgets(layout, { situations = {} } = {}) {
  const shown = layout.filter((w) => !w.hidden && (!WIDGETS[w.id].when || situations[WIDGETS[w.id].when]));
  return [...shown.filter((w) => w.pinned), ...shown.filter((w) => !w.pinned)];
}
export function moveWidget(layout, id, to) {
  const i = layout.findIndex((w) => w.id === id); if (i < 0) return layout;
  const out = [...layout], [w] = out.splice(i, 1), j = typeof to === "number" ? Math.max(0, Math.min(out.length, to)) : Math.max(0, out.findIndex((x) => x.id === to));
  out.splice(j, 0, w); return out;
}
export const nudge = (layout, id, by) => { const i = layout.findIndex((w) => w.id === id); return moveWidget(layout, id, i + by); };
export const patchWidget = (layout, id, patch) => layout.map((w) => (w.id === id ? { ...w, ...patch, size: patch.size && !WIDGETS[id].sizes.includes(patch.size) ? w.size : (patch.size ?? w.size) } : w));
/** a widget's own data source (an area) and timeframe (days ahead), where it offers them; "" clears */
export function filterWidget(layout, id, { area, days } = {}) {
  const f = WIDGETS[id]?.filters || [];
  return layout.map((w) => { if (w.id !== id) return w; const x = { ...w }; if (f.includes("area") && area !== undefined) { if (area) x.area = area; else delete x.area; } if (f.includes("days") && days !== undefined) { if ([7, 14, 30, 90].includes(Number(days))) x.days = Number(days); else delete x.days; } return x; });
}
export const cycleSize = (layout, id) => { const w = layout.find((x) => x.id === id), s = WIDGETS[id].sizes; return patchWidget(layout, id, { size: s[(s.indexOf(w.size) + 1) % s.length] }); };
