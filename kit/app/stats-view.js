// Your numbers (#/stats/reviews, /mastery, /days): the three boxes at the top of Today, opened up into charts.
// Everything is counted from the learner's own cards and reviews; it writes nothing.
import { esc } from "../core/text.js";
import { topicProfiles } from "../learning/mastery.js";

const DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/** The last n days, oldest first, with how many answers each had. Pure. */
export function perDay(reviews, now = Date.now(), n = 14) {
  const count = new Map();
  for (const r of reviews) { const k = key(r.reviewed_at); count.set(k, (count.get(k) || 0) + 1); }
  return Array.from({ length: n }, (_, i) => { const t = now - (n - 1 - i) * DAY, d = new Date(t); return { n: count.get(key(t)) || 0, day: d.toLocaleDateString("en-GB", { weekday: "narrow" }), date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) }; });
}

// a doughnut: parts in a fixed colour order, a 2px gap between them, the total in the middle, every value in the legend
export function donut(title, parts, unit) {
  const total = parts.reduce((a, p) => a + p.n, 0), R = 52, C = 2 * Math.PI * R;
  let at = 0;
  const arcs = total ? parts.map((p, i) => {
    if (!p.n) return "";
    const len = (p.n / total) * C, gap = p.n === total ? 0 : 2, arc = `<circle class="st-s${i + 1}" r="${R}" cx="70" cy="70" stroke-dasharray="${Math.max(1, len - gap)} ${C}" stroke-dashoffset="${-at}"><title>${esc(p.name)}: ${p.n}</title></circle>`;
    at += len; return arc;
  }).join("") : "";
  return `<div class="panel st-card"><h2>${esc(title)}</h2><div class="st-pie">
    <svg viewBox="0 0 140 140" role="img" aria-label="${esc(`${title}: ${parts.map((p) => `${p.name} ${p.n}`).join(", ")}`)}"><circle class="st-track" r="${R}" cx="70" cy="70"/><g transform="rotate(-90 70 70)">${arcs}</g><text x="70" y="70" class="st-n">${total}</text><text x="70" y="88" class="st-u">${esc(unit)}</text></svg>
    <ul>${parts.map((p, i) => `<li><i class="st-k${i + 1}"></i><span>${esc(p.name)}</span><b>${p.n}</b><em>${total ? Math.round((p.n / total) * 100) : 0}%</em></li>`).join("")}</ul></div></div>`;
}

// the same days added up: one line with a glow, its own axis starting at nothing
export function area(title, days) {
  let sum = 0;
  const run = days.map((d) => (sum += d.n)), top = Math.max(1, sum), W = 300, H = 120;
  const pts = run.map((v, i) => [(i / Math.max(1, run.length - 1)) * W, H - (v / top) * (H - 6)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  return `<div class="panel st-card st-area"><h2>${esc(title)}</h2><p class="st-read">${sum} ${sum === 1 ? "answer" : "answers"} in ${days.length} days</p>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(`${title}: ${sum} answers over ${days.length} days`)}"><defs><linearGradient id="st-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)" stop-opacity=".38"/><stop offset="1" stop-color="var(--s1)" stop-opacity="0"/></linearGradient></defs>
    ${[0.5, 1].map((f) => `<line class="st-grid-line" x1="0" x2="${W}" y1="${H - f * (H - 6)}" y2="${H - f * (H - 6)}"/>`).join("")}<path d="${line}L${W} ${H}L0 ${H}Z" fill="url(#st-fill)"/><path class="st-line" d="${line}"/></svg>
    <p><span>${esc(days[0]?.date || "")}</span><span>${esc(days[days.length - 1]?.date || "")}</span></p></div>`;
}

export function bars(title, days) {
  const max = Math.max(1, ...days.map((d) => d.n)), total = days.reduce((a, d) => a + d.n, 0);
  return `<div class="panel st-card"><h2>${esc(title)}</h2><p class="st-read" aria-live="polite">${total} answers in ${days.length} days · tap a bar</p>
    <div class="st-bars" style="--n:${days.length}">${days.map((d) => `<button type="button" data-v="${esc(`${d.date}: ${d.n} ${d.n === 1 ? "answer" : "answers"}`)}" aria-label="${esc(`${d.date}: ${d.n} answers`)}"><i style="height:${d.n ? Math.max(4, (d.n / max) * 100) : 0}%"></i><span>${esc(d.day)}</span></button>`).join("")}</div></div>`;
}

const meters = (title, rows) => `<div class="panel st-card"><h2>${esc(title)}</h2>${rows.length ? `<ul class="st-meters">${rows.map((t) => `<li><a href="#/topic/${encodeURIComponent(t.key)}"><span>${esc(t.topic)}</span><b>${Math.round((t.mastery || 0) * 100)}%</b><i><i style="width:${Math.round((t.mastery || 0) * 100)}%"></i></i></a></li>`).join("")}</ul>` : `<p class="st-read">Answer a few cards and your topics appear here.</p>`}</div>`;

const TABS = [["reviews", "Reviews"], ["mastery", "Mastery"], ["days", "Study days"]];

export function statsHtml(kind, { cards, reviews, profiles, now = Date.now() }) {
  const which = TABS.some(([k]) => k === kind) ? kind : "reviews";
  const month = reviews.filter((r) => Date.parse(r.reviewed_at) >= now - 30 * DAY), days = perDay(reviews, now, 14);
  let body;
  if (which === "reviews") {
    body = area("Your momentum", days) + bars("Answers each day", days)
      + donut("How they went, last 30 days", [["Good", "good"], ["Hard", "hard"], ["Easy", "easy"], ["Again", "again"]].map(([name, r]) => ({ name, n: month.filter((x) => x.rating === r).length })), "answers")
      + donut("Your cards", [{ name: "Seen", n: cards.filter((c) => c.reps).length }, { name: "Not seen yet", n: cards.filter((c) => !c.reps).length }], "cards");
  } else if (which === "mastery") {
    const is = (...l) => profiles.filter((p) => l.includes(p.level)).length;
    body = donut("Where your topics are", [{ name: "Mastered", n: is("mastered") }, { name: "Strong", n: is("strong") }, { name: "In progress", n: is("learning", "fading", "shaky") }, { name: "Not started", n: is("new") }], "topics")
      + meters("Your best topics", profiles.filter((p) => p.mastery > 0).sort((a, b) => b.mastery - a.mastery).slice(0, 5))
      + meters("Worth doing next", profiles.filter((p) => p.level !== "mastered").slice(0, 5));
  } else {
    const on = days.filter((d) => d.n).length;
    body = donut("Days you studied, last 14", [{ name: "Studied", n: on }, { name: "Rest", n: days.length - on }], "days") + bars("Answers each day", days);
  }
  return `<section class="sup st" aria-labelledby="st-h"><h1 id="st-h" class="ph-title">Your stats</h1>
    <nav class="st-tabs" aria-label="Choose a chart"><span class="st-pill" aria-hidden="true"></span>${TABS.map(([k, n]) => `<a href="#/stats/${k}"${k === which ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>${body}</section>`;
}

// the pill behind the chosen tab slides from the one before (the sliding tabs of transitions.dev, MIT)
let lastTab = null;
function slidePill(view) {
  const nav = view.querySelector(".st-tabs"), pill = nav?.querySelector(".st-pill"), tabs = [...(nav?.querySelectorAll("a") || [])];
  const at = tabs.findIndex((a) => a.getAttribute("aria-current") === "page");
  if (!pill || at < 0) return;
  const put = (a) => { pill.style.width = `${a.offsetWidth}px`; pill.style.transform = `translateX(${a.offsetLeft}px)`; };
  if (tabs[lastTab] && lastTab !== at) { pill.style.transition = "none"; put(tabs[lastTab]); void pill.offsetWidth; pill.style.transition = ""; }
  put(tabs[at]); lastTab = at;
}

export async function renderStats(view, kind, store) {
  const [cards, reviews] = await Promise.all([store.listCards(), store.listReviews(400)]);
  view.innerHTML = statsHtml(kind, { cards, reviews, profiles: topicProfiles(cards, reviews) });
  view.querySelectorAll(".st-bars button").forEach((b) => b.addEventListener("click", () => { b.closest(".st-card").querySelector(".st-read").textContent = b.dataset.v; }));
  slidePill(view);
  (await import("./motion.js")).play(view);
  const topics = topicProfiles(cards, reviews).slice(0, 14);
  if (view.querySelector('[aria-current="page"]')?.getAttribute("href") === "#/stats/mastery" && topics.length > 2) {
    view.querySelector(".st-tabs")?.insertAdjacentHTML("afterend", `<div class="panel st-card st-globe"><h2>Your topics</h2><p class="st-read">Spin it. Tap a name to open the topic.</p></div>`);
    const host = view.querySelector(".st-globe");
    (await import("./fx.js")).topicGlobe(host, topics);
  }
}
