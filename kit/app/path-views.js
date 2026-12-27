// Study path (#/path, #/path/<deck id>): the decks as tracks, and a deck's topics as a winding trail with a Continue callout.
// Quick tools (#/quick): the four ways in as glass tiles, then the rest. Built from the learner's own cards (kit/learning/pathmap.js).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicProfiles } from "../learning/mastery.js";
import { nodesOf, tracksOf, swing } from "../learning/pathmap.js";

const STYLE = `<style>
.pm .pm-card{display:grid;gap:10px;text-decoration:none;color:inherit;margin-bottom:12px;padding:18px;border-radius:24px}.pm .pm-card[data-on]{outline:2px solid #8b3dff;outline-offset:2px}
.pm .pm-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.pm .pm-row b{font-size:18px;letter-spacing:-.02em}.pm .pm-mono{font:600 11px/1 var(--mono,ui-monospace,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
.pm .pm-bar{height:8px;border-radius:6px;background:rgba(var(--ink-rgb),.12);overflow:hidden}.pm .pm-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#4641ff,#f055dd)}
.pm .pm-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-radius:999px;margin:6px 0 4px}.pm .pm-banner h3{margin:0;font-size:20px;letter-spacing:-.02em}
.pm .pm-ring{--p:0;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:700 13px/1 var(--mono,ui-monospace,monospace);background:conic-gradient(#8b3dff calc(var(--p)*1%),rgba(var(--ink-rgb),.12) 0)}.pm .pm-ring span{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--bg)}
.pm .trail{position:relative;margin:10px 0 8px}.pm .trail>svg{z-index:0;position:absolute;inset:0;width:100%;height:100%;overflow:visible}.pm .trail path{fill:none;stroke-width:10;stroke-linecap:round;vector-effect:non-scaling-stroke}
.pm .node{z-index:2;position:absolute;display:flex;align-items:center;justify-content:center;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:24px;text-decoration:none;color:#fff;border:0;background:linear-gradient(160deg,#a78bfa,#6a4bff);box-shadow:0 8px 0 #4a31c9,0 18px 28px -10px rgba(70,65,255,.6)}.pm .node svg{width:30px;height:30px}
.pm .node.next{background:rgba(var(--ink-rgb),.16);color:var(--mute);box-shadow:0 6px 0 rgba(var(--ink-rgb),.18)}.pm .node.current{background:linear-gradient(160deg,#4641ff,#f055dd);box-shadow:0 8px 0 #7a2bd0,0 0 0 6px rgba(139,61,255,.22),0 18px 30px -8px rgba(240,85,221,.7)}
.pm .node .nn{font:700 24px/1 var(--mono,ui-monospace,monospace)}.pm .node small{position:absolute;top:calc(100% + 10px);left:50%;translate:-50% 0;width:120px;text-align:center;font:600 12px/1.25 var(--sans);color:var(--fg);pointer-events:none}
.pm .call{position:absolute;padding:8px 14px;border-radius:999px;font:700 12px/1 var(--mono,ui-monospace,monospace);letter-spacing:.1em;text-transform:uppercase;color:#fff;background:#4641ff;box-shadow:0 8px 18px -8px rgba(70,65,255,.9);translate:-50% 0;white-space:nowrap;pointer-events:none}
.pm .qt-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0 18px}.pm .qt-tile{justify-items:start;display:grid;gap:10px;align-content:start;padding:16px;border-radius:24px;text-decoration:none;color:inherit}.pm .qt-tile .ti{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#fff}.pm .qt-tile .ti svg{width:22px;height:22px}.pm .qt-tile b{display:block;font-size:17px;letter-spacing:-.02em}.pm .qt-tile small{color:var(--mute);font-size:14px}
.pm .more a{padding-right:48px !important;display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:14px 0;border-top:1px solid var(--line);text-decoration:none;color:inherit}.pm .more a:first-of-type{border-top:0}.pm .more .ti{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:rgba(70,65,255,.14);color:#4641ff}.pm .more small{display:block;color:var(--mute)}</style>`;
const head = (kicker, title, back, ic) => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(kicker)}</span><h2>${esc(title)}</h2></header>`;

export async function renderPath(view, ctx, arg) {
  const { store } = ctx;
  const [cards, reviews, docs, profile] = await Promise.all([store.listCards(), store.listReviews(400).catch(() => []), store.listDocuments(), store.getProfile?.().catch(() => null)]);
  const profiles = topicProfiles(cards.filter((c) => !c.suspended), reviews, { examDate: profile?.exam_date || null });
  const id = arg && docs.some((d) => d.id === arg) ? arg : null, tracks = tracksOf(profiles, cards, docs);
  if (!id) {
    view.innerHTML = `${STYLE}<section class="sup pm lg-page" aria-labelledby="pm-h">${head("Study path", "Pick a track", "#/study", "book")}
      ${tracks.length ? tracks.map((t) => `<a class="panel glass pm-card" href="#/path/${esc(t.id)}"><div class="pm-row"><b>${esc(t.title)}</b><span class="pm-mono">${t.pct}%</span></div><div class="pm-bar" role="img" aria-label="${t.pct} percent"><i style="width:${t.pct}%"></i></div><div class="pm-row"><span class="pm-mono">Section</span><span class="pm-mono">${t.done}/${t.total}</span></div></a>`).join("") : `<article class="panel glass"><p>No tracks yet. Add notes and each deck becomes a track here.</p><p><a class="btn btn-primary pp-btn" href="#/new">Add notes</a></p></article>`}</section>`;
    return;
  }
  const doc = docs.find((d) => d.id === id), n = nodesOf(profiles, cards, id), H = 96, total = Math.max(1, n.nodes.length), share = n.total ? Math.round((n.done / n.total) * 100) : 0;
  const pts = n.nodes.map((_, i) => [swing(i) * 100, i * H + H / 2]);
  const seg = (a, b, done) => `<path d="M${a[0]} ${a[1]} C${a[0]} ${a[1] + H * 0.55}, ${b[0]} ${b[1] - H * 0.55}, ${b[0]} ${b[1]}" stroke="${done ? "#8b3dff" : "rgba(127,127,160,.28)"}"/>`;
  const trail = n.nodes.map((nd, i) => `<a class="node ${nd.state}" href="#/topic/${encodeURIComponent(nd.key)}" style="left:${pts[i][0]}%;top:${pts[i][1]}px" aria-label="${esc(nd.topic)}, ${nd.state === "done" ? "done" : nd.state === "current" ? "continue here" : "next"}">${nd.state === "next" ? `<b class="nn">${i + 1}</b>` : icon(nd.state === "done" ? "check" : "play")}<small>${esc(nd.topic)}</small></a>`).join("");
  const cur = n.current >= 0 ? pts[n.current] : null;
  view.innerHTML = `${STYLE}<section class="sup pm lg-page" aria-labelledby="pm-h">${head("Study path", doc.title, "#/path", "book")}
    <div class="pm-banner lg-glass"><div><span class="pm-mono">${n.current >= 0 ? `Stage ${n.current + 1} of ${n.total}` : "All stages done"}</span><h3>${esc(n.current >= 0 ? n.nodes[n.current].topic : doc.title)}</h3></div><div class="pm-ring" style="--p:${share}"><span>${share}%</span></div></div>
    ${n.total ? `<div class="trail" style="height:${total * H + 80}px"><svg viewBox="0 0 100 ${total * H + 80}" preserveAspectRatio="none" aria-hidden="true">${pts.slice(1).map((b, i) => seg(pts[i], b, n.nodes[i].done)).join("")}</svg>${trail}${cur ? `<span class="call" style="left:${cur[0]}%;top:${cur[1] - 72}px">${n.nodes[n.current].done ? "" : "Continue"}</span>` : ""}</div>` : `<article class="panel glass"><p>This deck has no cards yet.</p></article>`}
    <p class="sub">Every stage opens whenever you like. Nothing is locked.</p></section>`;
}

const TILES = [["#/study", "Flashcards", "Review what's due", "layers", "linear-gradient(135deg,#4641ff,#8b3dff)"], ["#/sheet", "Study sheet", "Read it, hide it, listen", "book", "linear-gradient(135deg,#1fae8c,#3c78d8)"], ["#/papers", "Past papers", "Sit one, log marks", "checklist", "linear-gradient(135deg,#ff8a00,#ff5a4d)"], ["#/ask", "Ask", "Type or speak", "sparkles", "linear-gradient(135deg,#f055dd,#8b3dff)"]];
const MORE = [["#/path", "Study path", "Your topics as a trail", "book"], ["#/grades", "Grade tracker", "Current against goal", "star"], ["#/day", "Day timeline", "Today by the hour", "clock"], ["#/insights", "Insights", "XP and plan blocks over time", "trend"], ["#/prefs", "Study preferences", "How much, and which days", "clock"], ["#/new", "Add notes", "Photo, PDF, text or Anki", "upload"]];
export function renderTools(view) {
  view.innerHTML = `${STYLE}<section class="sup pm lg-page" aria-labelledby="qt-h">${head("Quick tools", "What do you need?", "#/study", "sparkles")}
    <div class="qt-grid">${TILES.map(([h, t, s, ic, bg]) => `<a class="qt-tile lg-glass" href="${h}"><span class="ti" style="background:${bg}">${icon(ic)}</span><div><b>${t}</b><small>${s}</small></div></a>`).join("")}</div>
    <article class="panel glass"><span class="pm-mono">More tools</span><div class="more">${MORE.map(([h, t, s, ic]) => `<a href="${h}"><span class="ti">${icon(ic)}</span><span><b>${t}</b><small>${s}</small></span><span aria-hidden="true">›</span></a>`).join("")}</div></article></section>`;
}
