// The phone shell's three new screens (docs/PHONE-SHELL.md): Path (#/path), Studio (#/make) and Me (#/me). Today is the
// existing Today. They only read what the app already has (topics, tools, progress); they write nothing.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { roadDefs, car } from "../course/road.js";
import { TOOLS } from "../ai/tools.js";
import { UNDERSTANDING, understandingStats } from "../learning/achievements.js";
import { phStyle } from "./phone-style.js";

const wrap = (s, n = 20) => { const out = []; let line = ""; for (const w of String(s).split(/\s+/)) { if ((line + " " + w).trim().length > n && line) { out.push(line); line = w; } else line = `${line} ${w}`.trim(); } if (line) out.push(line); return out.slice(0, 3); };

/** The topics as stops on the road: done ones first, the car at the first one that isn't. */
export function stops(topics = []) {
  const list = topics.filter((t) => t && t.topic).slice(0, 12);
  const at = list.findIndex((t) => t.level !== "mastered");
  return list.map((t, i) => ({ topic: t.topic, level: t.level, state: t.level === "mastered" ? "done" : i === at ? "here" : i < at ? "done" : "next", pct: Math.round((t.mastery || 0) * 100), cards: t.cards || 0 }));
}

export function roadHtml(list) {
  const H = 118, W = 340, xs = (i) => (i % 2 ? 236 : 104), y = (i) => 70 + i * H;
  let d = `M ${xs(0)} ${y(0)}`;
  for (let i = 1; i < list.length; i++) d += ` C ${xs(i - 1)} ${y(i - 1) + H * 0.6}, ${xs(i)} ${y(i) - H * 0.6}, ${xs(i)} ${y(i)}`;
  const nodes = list.map((s, i) => {
    const x = xs(i), yy = y(i), left = i % 2 === 0, lx = left ? x + 40 : x - 40, anchor = left ? "start" : "end";
    const fill = s.state === "done" ? "var(--g-btn)" : s.state === "here" ? "#e0409f" : "var(--g-tile)", stroke = s.state === "next" ? "var(--g-edge)" : "none";
    const lines = wrap(s.topic).map((l, k) => `<text x="${lx}" y="${yy - 4 + k * 17}" text-anchor="${anchor}">${esc(l)}</text>`).join("");
    return `<g><circle cx="${x}" cy="${yy}" r="${s.state === "here" ? 32 : 26}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x}" y="${yy + 6}" text-anchor="middle" style="fill:${s.state === "next" ? "var(--g-sub)" : "#fff"};font-size:18px">${s.state === "done" ? "✓" : i + 1}</text>${lines}<text class="ph-sub" x="${lx}" y="${yy - 4 + wrap(s.topic).length * 17}" text-anchor="${anchor}">${s.state === "next" ? "Next" : s.state === "here" ? "You are here" : "Done"}${s.cards ? ` · ${s.cards} cards` : ""}</text></g>`;
  }).join("");
  const here = list.findIndex((s) => s.state === "here");
  return `<svg class="ph-road" viewBox="0 0 ${W} ${70 + list.length * H}" role="img" aria-label="Your path: ${list.filter((s) => s.state === "done").length} of ${list.length} topics done"><path d="${d}" fill="none" stroke="var(--g-edge)" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#cr-roadgv)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>${nodes}${here >= 0 ? car(xs(here) + (here % 2 ? -50 : 50), y(here) - 38, 0, 0.45) : ""}</svg>`;
}

export function renderPath(view, c) {
  phStyle(); roadDefs();
  const s = c.x?.s, list = stops(s?.topics), done = list.filter((t) => t.state === "done").length;
  const title = c.x?.learner?.welcome?.focus || "Your path";
  view.innerHTML = `<section class="sup ph-path" aria-labelledby="ph-h">
    <div class="ph-head"><h1 id="ph-h" class="ph-title">${esc(title)}</h1>${list.length ? `<span class="ph-ring" style="--p:${Math.round((done / list.length) * 100)}" role="img" aria-label="${done} of ${list.length} done"><b>${done}/${list.length}</b></span>` : ""}</div>
    <div class="ph-pills"><a class="ph-pill" href="#/learning">${icon("cap")} Courses</a><a class="ph-pill" href="#/goals">${icon("checklist")} List</a></div>
    ${list.length ? roadHtml(list) : `<div class="ph-empty"><p>Your path appears once you've added notes or started a course.</p><a class="btn btn-primary" href="#/new">Add notes</a> <a class="btn btn-ghost" href="#/learning">Browse courses</a></div>`}
  </section>`;
}

const GROUPS = [
  ["Capture", [["Add notes", "Paste, upload or photograph", "#/new", "upload"], ["Handwriting to text", "Photograph your notes", "#/new", "feather"], ["YouTube to notes", "From a video's transcript", "#/new", "play"]]],
  ["Synthesize", TOOLS.map((t) => [t.name.replace(/ and .*$/, ""), t.blurb.split(/[.,]/)[0], `#/ai/${t.mode}`, "sparkles"])],
  ["Simulate", [["Voice quiz", "Cards read to you", "#/ai/voice", "mic"], ["Live quiz", "Play with a class", "#/live", "people"], ["Revision Centre", "What to revise next", "#/revise", "checklist"]]],
];
const QUICK = [["Photo notes", "#/new", "upload", "#4641ff", "#9b3cf0"], ["Paste notes", "#/new", "checklist", "#f055dd", "#e0409f"], ["Flashcards", "#/study", "layers", "#ff5600", "#ffc002"], ["Voice quiz", "#/ai/voice", "mic", "#00b894", "#00cec9"]];

export function renderMake(view) {
  phStyle();
  const tool = ([n, d, h, ic]) => `<a class="ph-tool" href="${h}" data-name="${esc(`${n} ${d}`.toLowerCase())}">${icon(ic)}${esc(n)}<small>${esc(d)}</small></a>`;
  view.innerHTML = `<section class="sup ph-make" aria-labelledby="ph-h"><div class="ph-head"><h1 id="ph-h" class="ph-title">Studio</h1></div>
    <input class="ph-search" id="ph-find" type="search" placeholder="Find a tool" aria-label="Find a tool" autocomplete="off">
    <div class="ph-quick">${QUICK.map(([n, h, ic, a, b]) => `<a href="${h}"><span class="ph-ico" style="--a:${a};--b:${b}">${icon(ic)}</span>${esc(n)}</a>`).join("")}</div>
    <div class="ph-pills" role="group" aria-label="Filter"><button type="button" class="ph-pill on" data-g="">All</button>${GROUPS.map(([g]) => `<button type="button" class="ph-pill" data-g="${g}">${g}</button>`).join("")}</div>
    ${GROUPS.map(([g, items]) => `<div class="ph-sec" data-group="${g}"><div class="ph-sec-h"><span>${g}</span><small>${items.length} tools</small></div><div class="ph-tools">${items.map(tool).join("")}</div></div>`).join("")}
    <p class="fx-note" id="ph-none" hidden>No tool matches that.</p></section>`;
  const apply = () => {
    const q = view.querySelector("#ph-find").value.trim().toLowerCase(), g = view.querySelector(".ph-pill.on")?.dataset.g || "";
    let any = false;
    view.querySelectorAll(".ph-sec").forEach((sec) => {
      let n = 0; sec.querySelectorAll(".ph-tool").forEach((t) => { const ok = !q || t.dataset.name.includes(q); t.hidden = !ok; if (ok) n++; });
      const show = (!g || sec.dataset.group === g) && n > 0; sec.hidden = !show; any ||= show;
    });
    view.querySelector("#ph-none").hidden = any;
  };
  view.querySelector("#ph-find").addEventListener("input", apply);
  view.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => { view.querySelectorAll("[data-g]").forEach((x) => x.classList.toggle("on", x === b)); apply(); }));
}

export function renderMe(view, c) {
  phStyle();
  const s = c.x?.s || {}, topics = s.topics || [], mastered = topics.filter((t) => t.level === "mastered").length;
  const pct = Math.round((s.readiness || 0) * 100), st = understandingStats(c.attempts || []);
  const earned = UNDERSTANDING.filter((m) => m.ok(st));
  const LINKS = [["Account and plan", "#/account"], ["Appearance (colours, app icon)", "#/studio"], ["Wallet", "#/wallet"], ["History", "#/history"], ["Intelligence", "#/intel"], ["Progress in full", "#/progress"]];
  view.innerHTML = `<section class="sup ph-me" aria-labelledby="ph-h"><div class="ph-head"><h1 id="ph-h" class="ph-title">Your progress</h1></div>
    <div class="ph-stats"><div class="ph-stat"><small>Mastery</small><b>${pct}%</b><span>${(s.cards || []).length} cards</span></div><div class="ph-stat"><small>Topics</small><b>${mastered} / ${topics.length}</b><span>mastered</span></div><div class="ph-stat"><small>Answers</small><b>${s.reviews30 || 0}</b><span>last 30 days</span></div></div>
    <div class="ph-sec"><div class="ph-sec-h"><span>Milestones</span><small>${earned.length} of ${UNDERSTANDING.length} earned</small></div><div class="ph-miles">${UNDERSTANDING.map((m) => { const on = earned.includes(m); return `<div class="ph-mile${on ? "" : " off"}"><span class="ph-ico">${icon(on ? "check" : "shield")}</span>${esc(m.name)}<small>${on ? "Earned" : "Locked"}</small></div>`; }).join("")}</div></div>
    <div class="ph-sec ph-links">${LINKS.map(([l, h]) => `<a href="${h}">${esc(l)}<span aria-hidden="true">›</span></a>`).join("")}</div></section>`;
}
