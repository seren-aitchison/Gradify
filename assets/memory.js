// What a visitor's own browser remembers about their study on Gradify's free pages, with no account: the pages they
// used recently, tools they pinned, their study streak, and their confidence in each topic with the next review date.
// Nothing here leaves the browser. Every read and write survives blocked storage (private windows, previews).
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
const DAY = 864e5;
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// ---------- recently used pages ----------
export function remember(path, title, max = 8) {
  const list = get("gradify.recent", []).filter((x) => x.path !== path);
  list.unshift({ path, title: String(title).replace(/ · Gradify$/, "").slice(0, 90), at: Date.now() });
  set("gradify.recent", list.slice(0, max));
}
export const recent = () => get("gradify.recent", []);

// ---------- pinned tools ----------
export const pins = () => get("gradify.pins", []);
export function togglePin(path, title) {
  const list = pins(), has = list.some((x) => x.path === path);
  set("gradify.pins", has ? list.filter((x) => x.path !== path) : [{ path, title }, ...list].slice(0, 12));
  return !has;
}

// ---------- study streak: days on which the visitor did something (a quiz, a tool, a review) ----------
/** pure: the current streak from a list of day keys, counting today or, if today is empty, up to yesterday */
export function streakOf(days, today = new Date()) {
  const s = new Set(days); let n = 0, d = new Date(today);
  if (!s.has(dayKey(d))) d = new Date(d.getTime() - DAY);
  while (s.has(dayKey(d))) { n++; d = new Date(d.getTime() - DAY); }
  return n;
}
export function studied() { const days = get("gradify.days", []); const k = dayKey(); if (!days.includes(k)) set("gradify.days", [...days, k].slice(-400)); }
export const streak = () => streakOf(get("gradify.days", []));

// ---------- topic confidence and reviews ----------
// low → review tomorrow, medium → in 3 days, strong → in 7 days (a simple spaced schedule; the app itself uses FSRS)
export const GAP = { low: 1, medium: 3, strong: 7 };
export function rate(path, title, level, now = new Date()) {
  const all = get("gradify.topics", {});
  all[path] = { title, level, at: dayKey(now), due: dayKey(new Date(now.getTime() + GAP[level] * DAY)), reviewed: all[path]?.reviewed || false };
  set("gradify.topics", all);
}
export function markReviewed(path, title, on = true) {
  const all = get("gradify.topics", {});
  all[path] = { ...(all[path] || { title, level: null, at: dayKey(), due: null }), reviewed: on };
  set("gradify.topics", all); return on;
}
export const topics = () => get("gradify.topics", {});
/** pure: topics whose review is due on or before today, lowest confidence first */
export function dueList(all, today = dayKey()) {
  const rank = { low: 0, medium: 1, strong: 2 };
  return Object.entries(all).filter(([, t]) => t.due && t.due <= today).map(([path, t]) => ({ path, ...t })).sort((a, b) => (rank[a.level] ?? 3) - (rank[b.level] ?? 3));
}
export const due = () => dueList(topics());

/** "(2 due) Title" in the browser tab when reviews are due, so an open tab pulls the visitor back */
export function badgeTitle(doc = document) {
  const n = due().length, base = doc.title.replace(/^\(\d+ due\) /, "");
  doc.title = n ? `(${n} due) ${base}` : base;
}

/** the "pick up where you left off" strip: reviews due, low-confidence topics, recent pages and pinned tools */
export function resumeHtml(esc, here = "") {
  const d = due().slice(0, 3), r = recent().filter((x) => x.path !== here).slice(0, 4), p = pins().slice(0, 4), s = streak();
  if (!d.length && !r.length && !p.length) return "";
  const a = (x) => `<a href="${esc(x.path)}">${esc(x.title)}</a>`;
  return `<div class="resume">
    ${s > 1 ? `<p class="resume-streak">${s}-day study streak. Keep it going today.</p>` : ""}
    ${d.length ? `<p><b>Due for review:</b> ${d.map((x) => `${a(x)}${x.level === "low" ? " (you marked it low confidence: try the 3-question quiz first)" : ""}`).join(" · ")}</p>` : ""}
    ${p.length ? `<p><b>Pinned:</b> ${p.map(a).join(" · ")}</p>` : ""}
    ${r.length ? `<p><b>Pick up where you left off:</b> ${r.map(a).join(" · ")}</p>` : ""}
  </div>`;
}

// ---------- missed questions as 10-second cards, and the rescue stack ----------
// A missed quiz question becomes a card in one tap: the question, the right answer, why, the trap tag and a link back
// to the lesson. Boxes step 1 → 3 → 7 → 16 → 35 days; a miss in the rescue drops the card back to box 0 (tomorrow).
export const BOXES = [1, 3, 7, 16, 35];
const addDays = (d, n) => dayKey(new Date(d.getTime() + n * DAY));
/** pure: the card id for a question on a page, so saving twice keeps one card */
export const cardId = (path, q) => `${path}#${String(q).replace(/<[^>]+>/g, "").toLowerCase().replace(/\W+/g, " ").trim().slice(0, 80)}`;
export const missCards = () => get("gradify.misscards", {});
export function saveMissCard(c, now = new Date()) {
  const all = missCards(), id = cardId(c.path, c.q);
  all[id] = { ...c, box: 0, at: dayKey(now), due: addDays(now, BOXES[0]), tag: c.tag || all[id]?.tag || null };
  set("gradify.misscards", all); return id;
}
export const hasMissCard = (path, q) => !!missCards()[cardId(path, q)];
export function tagMissCard(path, q, tag) { const all = missCards(), id = cardId(path, q); if (all[id]) { all[id].tag = tag; set("gradify.misscards", all); } }
/** pure: a card's next state after a rescue answer */
export function nextBox(card, got, now = new Date()) {
  const box = got ? Math.min(BOXES.length - 1, (card.box ?? 0) + 1) : 0;
  return { ...card, box, due: addDays(now, BOXES[box]), seen: dayKey(now) };
}
export function reviewMissCard(id, got, now = new Date()) { const all = missCards(); if (!all[id]) return; all[id] = nextBox(all[id], got, now); set("gradify.misscards", all); }
export function dropMissCard(id) { const all = missCards(); delete all[id]; set("gradify.misscards", all); }
/** pure: the rescue stack, cards due on or before today, longest overdue (biggest likely retention drop) first */
export function rescueList(all, today = dayKey(), max = 12) {
  return Object.entries(all).filter(([, c]) => c.due && c.due <= today).map(([id, c]) => ({ id, ...c }))
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : (a.box ?? 0) - (b.box ?? 0))).slice(0, max);
}
export const rescue = (max) => rescueList(missCards(), dayKey(), max);

// ---------- "why it tricked me": one-tap tags that feed the mistake log (/tools/mistake-log/) ----------
export const TRICKS = { misread: "Misread prompt", forgot: "Formula/rule slip", trap: "Trap option", detail: "Forgot detail" };
const LOG_REASON = { misread: "misread", forgot: "forgot", trap: "trap", detail: "forgot" };
export function logTrick(topic, tag, rule, now = Date.now()) {
  const list = get("gradify.tool.mistakes", []);
  list.push({ topic: String(topic).replace(/<[^>]+>/g, "").slice(0, 80), reason: LOG_REASON[tag] || "forgot", rule: String(rule).replace(/<[^>]+>/g, "").slice(0, 240), trick: tag, at: now });
  set("gradify.tool.mistakes", list.slice(-500));
}
/** pure: the most common trick among tagged entries, or null when there are fewer than three */
export function topTrick(entries) {
  const by = {}; for (const e of entries) if (e.trick) by[e.trick] = (by[e.trick] || 0) + 1;
  const [k, n] = Object.entries(by).sort((a, b) => b[1] - a[1])[0] || [];
  const total = Object.values(by).reduce((s, x) => s + x, 0);
  return total >= 3 ? { tag: k, label: TRICKS[k], share: Math.round((n / total) * 100), total } : null;
}
export const trickPattern = () => topTrick(get("gradify.tool.mistakes", []));
