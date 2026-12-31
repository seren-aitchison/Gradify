// The phone shell's three new screens (docs/PHONE-SHELL.md): Path (#/path), Studio (#/make) and Me (#/me). Today is the
// existing Today. They only read what the app already has (topics, tools, progress); they write nothing.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { roadDefs, car } from "../course/road.js";
import { TOOLS } from "../ai/tools.js";
import { UNDERSTANDING, understandingStats } from "../learning/achievements.js";
import { phStyle } from "./phone-style.js";
import { toolArt, TOOL_HUES } from "./tool-art.js";
import { glassCss, glassSquare } from "../game/glass-badges.js";

const wrap = (s, n = 20) => { const out = []; let line = ""; for (const w of String(s).split(/\s+/)) { if ((line + " " + w).trim().length > n && line) { out.push(line); line = w; } else line = `${line} ${w}`.trim(); } if (line) out.push(line); return out.slice(0, 3); };

/** The topics as stops on the road: done ones first, the car at the first one that isn't. */
export function stops(topics = []) {
  const list = topics.filter((t) => t && t.topic).slice(0, 12);
  const at = list.findIndex((t) => t.level !== "mastered");
  return list.map((t, i) => ({ topic: t.topic, level: t.level, state: t.level === "mastered" ? "done" : i === at ? "here" : i < at ? "done" : "next", pct: Math.round((t.mastery || 0) * 100), cards: t.cards || 0 }));
}

/** A topic's title cut to what fits its box: at most two short lines, without "and more". Pure. */
export function short(topic) {
  const t = String(topic).replace(/\s+and more$/i, "").replace(/[\s,;:]+$/, "");
  const lines = wrap(t, 17), full = lines.join(" ").length >= t.length;
  const out = lines.slice(0, 2);
  if (!full || lines.length > 2) out[out.length - 1] = `${out.at(-1).replace(/[\s,;:]+(and|or|of|the|a|an|in|to)?$/i, "").slice(0, 16)}…`;
  return out;
}

export function roadHtml(list) {
  const H = 112, W = 340, xs = (i) => (i % 2 ? 268 : 72), y = (i) => 96 + i * H;
  let d = `M ${xs(0)} ${y(0) - 80} L ${xs(0)} ${y(0)}`;
  for (let i = 1; i < list.length; i++) d += ` C ${xs(i - 1)} ${y(i - 1) + H * 0.62}, ${xs(i)} ${y(i) - H * 0.62}, ${xs(i)} ${y(i)}`;
  const nodes = list.map((s, i) => {
    const x = xs(i), yy = y(i), left = i % 2 === 0, bx = left ? x + 36 : x - 36 - 178, hue = TOOL_HUES[i % TOOL_HUES.length];
    const lines = short(s.topic), h = 34 + lines.length * 16, top = yy - h / 2;
    const note = `${s.state === "done" ? "Done" : s.state === "here" ? "You are here" : "Next"}${s.cards ? ` · ${s.cards} ${s.cards === 1 ? "card" : "cards"}` : ""}`;
    return `<g><rect x="${bx}" y="${top}" width="178" height="${h}" rx="12" fill="var(--bg)" stroke="${hue}" stroke-width="${s.state === "here" ? 3 : 2}"/>${lines.map((l, k) => `<text x="${bx + 12}" y="${top + 19 + k * 16}">${esc(l)}</text>`).join("")}<text class="ph-sub" x="${bx + 12}" y="${top + h - 10}">${esc(note)}</text>
      <circle cx="${x}" cy="${yy}" r="23" fill="${s.state === "next" ? "var(--bg)" : hue}" stroke="${hue}" stroke-width="4"/><text x="${x}" y="${yy + 6}" text-anchor="middle" style="fill:${s.state === "next" ? "var(--fg)" : "#fff"};font-size:17px">${s.state === "done" ? "✓" : i + 1}</text></g>`;
  }).join("");
  const here = list.findIndex((s) => s.state === "here");
  // the site's road: dark tarmac, a broken centre line in the spectrum, and the car driving down it to the current stop
  return `<svg class="ph-road" viewBox="0 0 ${W} ${y(list.length - 1) + 60}" role="img" aria-label="Your path: ${list.filter((s) => s.state === "done").length} of ${list.length} topics done"><path d="${d}" fill="none" stroke="#3a3d52" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#15172a" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#cr-roadgv)" stroke-width="3.5" stroke-dasharray="10 11" stroke-linecap="round"/>${nodes}${here >= 0 ? car(xs(here), y(here) - 54, 90, 0.85) : ""}</svg>`;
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

// [name, what it does, where it goes, icon, drawing (kit/app/tool-art.js)]
const AI_ART = { summarise: "summary", predict: "predict", exam: "exam", podcast: "podcast", rewrite: "assistant", gaps: "gaps" };
const GROUPS = [
  ["Capture", [["Add notes", "Paste, upload or photograph", "#/new", "upload", "upload"], ["Handwriting to text", "Photograph your notes", "#/new", "feather", "handwriting"], ["YouTube to notes", "From a video's transcript", "#/new", "play", "video"]]],
  ["Practise", [["Flashcards", "Spaced review of your cards", "#/study", "layers", "cards"], ["Exam papers", "Timed, with mark schemes", "#/papers", "book", "papers"], ["Revision Centre", "What to revise next", "#/revise", "checklist", "checklist"], ["Voice quiz", "Cards read to you", "#/ai/voice", "mic", "voice"], ["Live quiz", "Play with a class", "#/live", "people", "live"], ["Study tools", "Quizzes, mind maps and more", "#/tools", "forge", "bulb"]]],
  ["Gradify AI", TOOLS.map((t) => [t.name.replace(/ and .*$/, ""), t.blurb.split(/[.,]/)[0], `#/ai/${t.mode}`, "sparkles", AI_ART[t.mode]])],
  ["Learn", [["Subjects", "Every GCSE and A level", "#/subjects", "book", "folders"], ["Courses", "Lessons in order", "#/learning", "cap", "cap"], ["My curriculum", "Your specification", "#/curriculum", "book", "notes"], ["My Knowledge", "What connects to what", "#/knowledge", "brain", "brain"], ["Earth", "Explore the world", "#/earth", "globe", "globe"], ["Gradify Learn", "For classes", "#/classroom", "people", "people"]]],
  ["Plan", [["Smart Plan", "Your week, built for you", "#/plan", "calendar", "calendar"], ["Homework", "What's due, and when", "#/homework", "checklist", "checklist"], ["Timetable", "Your week", "#/timetable", "calendar", "calendar"], ["Exams", "Dates and exam day", "#/exams", "calendar", "exam"], ["Path", "Topic by topic", "#/goals", "route", "route"], ["Next steps", "After your exams", "#/next-steps", "route", "route"], ["Sleep", "Rest and how you are", "#/sleep", "sun", "moon"]]],
  ["Organise", [["Notes", "Everything you've written", "#/notes", "feather", "notes"], ["Your library", "Decks and packs", "#/library", "book", "library"], ["Collections", "Grouped your way", "#/collections", "board", "folders"], ["Community", "Shared study packs", "#/community", "people", "people"]]],
  ["Progress", [["Progress", "Mastery by topic", "#/progress", "trend", "progress"], ["Intelligence", "Forecasts and priorities", "#/intel", "sparkles", "predict"], ["History", "What you've done", "#/history", "clock", "clock"], ["Share with a parent", "Show how it's going", "#/share-progress", "people", "share"]]],
];
const QUICK = [["Photo notes", "#/new", "upload", "#2c3454", "#2c3454"], ["Paste notes", "#/new", "checklist", "#2e4841", "#2e4841"], ["Flashcards", "#/study", "layers", "#5c4033", "#5c4033"], ["Voice quiz", "#/ai/voice", "mic", "#47364f", "#47364f"]];

export function renderMake(view) {
  phStyle();
  let k = 0;
  const tool = ([n, d, h, ic, art]) => `<a class="ph-tool" href="${h}" style="--c:${TOOL_HUES[k++ % TOOL_HUES.length]}" data-name="${esc(`${n} ${d}`.toLowerCase())}"><i class="ph-sheetlet" aria-hidden="true">${toolArt(art)}</i><span>${icon(ic)}<b>${esc(n)}</b><small>${esc(d)}</small></span></a>`;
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
    ${glassCss()}<div class="gb ph-gb"><header><div><h3>Milestones</h3><p>${earned.length} of ${UNDERSTANDING.length} earned</p></div></header><ul>${UNDERSTANDING.map((m, i) => { const on = earned.includes(m); return `<li class="${on ? "got" : "off"}">${glassSquare([1, 5, 10, 50, 100, 500][i % 6], on ? ["amber", "teal", "blue", "violet", "green", "pink"][i % 6] : "off", "count", String(i + 1))}<b>${esc(m.name)}</b><span>${on ? "Earned" : "Locked"}</span></li>`; }).join("")}</ul></div>
    <div class="ph-sec ph-links">${LINKS.map(([l, h]) => `<a href="${h}">${esc(l)}<span aria-hidden="true">›</span></a>`).join("")}</div></section>`;
}
