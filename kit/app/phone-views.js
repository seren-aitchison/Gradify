// The phone shell's three new screens (docs/PHONE-SHELL.md): Path (#/path), Studio (#/make) and Me (#/me). Today is the
// existing Today. They only read what the app already has (topics, tools, progress); they write nothing.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicArt, topicArtMatches } from "../ui/topic-art.js";
import { diagram } from "./subject-motifs.js";
import { TOOLS } from "../ai/tools.js";
import { UNDERSTANDING, understandingStats } from "../learning/achievements.js";
import { phStyle } from "./phone-style.js";
import { toolArt, TOOL_HUES } from "./tool-art.js";
import { glassCss, glassSquare } from "../game/glass-badges.js";

const wrap = (s, n = 20) => { const out = []; let line = ""; for (const w of String(s).split(/\s+/)) { if ((line + " " + w).trim().length > n && line) { out.push(line); line = w; } else line = `${line} ${w}`.trim(); } if (line) out.push(line); return out.slice(0, 3); };

/** The topics as stops on the path, one per title: done ones first, "here" at the first one that isn't. */
export function stops(topics = []) {
  const by = new Map();
  for (const t of topics) {
    if (!t?.topic) continue;
    const id = t.topic.toLowerCase(), was = by.get(id), cards = t.cards || 0;
    if (!was) { by.set(id, { key: t.key, topic: t.topic, level: t.level, mastery: t.mastery || 0, cards }); continue; }
    // the same title from two sets of notes is one stop: it counts as mastered only when both are
    if (was.level === "mastered" && t.level !== "mastered") { was.level = t.level; was.key = t.key; }
    was.mastery = (was.mastery * was.cards + (t.mastery || 0) * cards) / (was.cards + cards || 1);
    was.cards += cards;
  }
  const list = [...by.values()].slice(0, 12);
  const at = list.findIndex((t) => t.level !== "mastered");
  return list.map((t, i) => ({ key: t.key, topic: t.topic, level: t.level, state: t.level === "mastered" ? "done" : i === at ? "here" : i < at ? "done" : "next", pct: Math.round(t.mastery * 100), cards: t.cards }));
}

// words notes use that the lesson pictures don't list
const HINTS = [[/pka|\bph\b|acid|buffer/i, "flask"], [/\brates?\b|half-life|clearance|kinetic|calculation/i, "stopwatch"], [/structure|fold|sequence/i, "molecule"], [/isomer|chiral|configuration|cleavage/i, "organic"]];
/** A small picture for each stop: a lesson picture that matches its title or cards, otherwise a subject figure. Pure. */
export function previews(list, cards = []) {
  const used = new Set(), spare = ["chemistry", "biology", "maths", "physics", "psychology", "economics"];
  return list.map((s, i) => {
    const text = cards.filter((c) => `${c.document_id}|${c.topic || "Cards"}` === s.key).slice(0, 8).map((c) => `${c.front} ${c.back}`);
    const found = [...HINTS.filter(([re]) => re.test(s.topic)).map(([, k]) => k), ...["chemistry", "biology", "physics"].flatMap((sj) => topicArtMatches(s.topic, sj, text))];
    const key = found.find((k) => !used.has(k));
    if (key) { used.add(key); return topicArt(key); }
    return diagram(spare[i % spare.length]);
  });
}

export function roadHtml(list, art = []) {
  return `<ol class="rd" aria-label="Your path: ${list.filter((s) => s.state === "done").length} of ${list.length} topics done">${list.map((s, i) => `<li class="rd-stop rd-${s.state}"><span class="rd-node" aria-hidden="true">${s.state === "done" ? "✓" : i + 1}</span>
    <a class="rd-card" href="#/topic/${encodeURIComponent(s.key || "")}"><span class="rd-thumb" aria-hidden="true">${art[i] || ""}</span><span class="rd-text"><b>${esc(s.topic)}</b><small>${s.state === "done" ? "Done" : s.state === "here" ? "You are here" : "Next"}${s.cards ? ` · ${s.cards} ${s.cards === 1 ? "card" : "cards"}` : ""}</small><i class="rd-bar"><i style="width:${s.pct}%"></i></i></span></a></li>`).join("")}</ol>`;
}

export function renderPath(view, c) {
  phStyle();
  const s = c.x?.s, list = stops(s?.topics), done = list.filter((t) => t.state === "done").length;
  const title = c.x?.learner?.welcome?.focus || "Your path";
  view.innerHTML = `<section class="sup ph-path" aria-labelledby="ph-h">
    <div class="ph-head"><h1 id="ph-h" class="ph-title">${esc(title)}</h1>${list.length ? `<span class="ph-ring" style="--p:${Math.round((done / list.length) * 100)}" role="img" aria-label="${done} of ${list.length} done"><b>${done}/${list.length}</b></span>` : ""}</div>
    <div class="ph-pills"><a class="ph-pill" href="#/learning">${icon("cap")} Courses</a><a class="ph-pill" href="#/goals">${icon("checklist")} List</a></div>
    ${list.length ? roadHtml(list, previews(list, s?.cards)) : `<div class="ph-empty"><p>Your path appears once you've added notes or started a course.</p><a class="btn btn-primary" href="#/new">Add notes</a> <a class="btn btn-ghost" href="#/learning">Browse courses</a></div>`}
  </section>`;
}

// [name, what it does, where it goes, icon, drawing (kit/app/tool-art.js)]
const AI_ART = { summarise: "summary", predict: "predict", exam: "exam", podcast: "podcast", rewrite: "assistant", gaps: "gaps" };
const GROUPS = [
  ["Capture", [["Add notes", "Paste, upload or photograph", "#/new", "upload", "upload"], ["Handwriting to text", "Photograph your notes", "#/new", "feather", "handwriting"], ["YouTube to notes", "From a video's transcript", "#/new", "play", "video"]]],
  ["Practise", [["Flashcards", "Spaced review of your cards", "#/study", "layers", "cards"], ["Exam papers", "Timed, with mark schemes", "#/papers", "book", "papers"], ["Revision Centre", "What to revise next", "#/revise", "checklist", "checklist"], ["Voice quiz", "Cards read to you", "#/ai/voice", "mic", "voice"], ["Live quiz", "Play with a class", "#/live", "people", "live"], ["Study tools", "Quizzes, mind maps and more", "#/tools", "forge", "bulb"]]],
  ["Gradify AI", TOOLS.map((t) => [t.name.replace(/ and .*$/, ""), t.blurb.split(/[.,]/)[0], `#/ai/${t.mode}`, "sparkles", AI_ART[t.mode]])],
  ["Courses", [["Subjects", "Every GCSE and A level", "#/subjects", "book", "folders"], ["Courses", "Lessons in order", "#/learning", "cap", "cap"], ["My curriculum", "Your specification", "#/curriculum", "book", "notes"], ["My Knowledge", "What connects to what", "#/knowledge", "brain", "brain"], ["Earth", "Explore the world", "#/earth", "globe", "globe"], ["Gradify Learn", "For classes", "#/classroom", "people", "people"]]],
  ["Plan", [["Smart Plan", "Your week, built for you", "#/plan", "calendar", "calendar"], ["Homework", "What's due, and when", "#/homework", "checklist", "checklist"], ["Timetable", "Your week", "#/timetable", "calendar", "calendar"], ["Exams", "Dates and exam day", "#/exams", "calendar", "exam"], ["Path", "Topic by topic", "#/goals", "route", "route"], ["Next steps", "After your exams", "#/next-steps", "route", "route"], ["Sleep", "Rest and how you are", "#/sleep", "sun", "moon"]]],
  ["Organise", [["Notes", "Everything you've written", "#/notes", "feather", "notes"], ["Your library", "Decks and packs", "#/library", "book", "library"], ["Collections", "Grouped your way", "#/collections", "board", "folders"], ["Community", "Shared study packs", "#/community", "people", "people"]]],
  ["Progress", [["Progress", "Mastery by topic", "#/progress", "trend", "progress"], ["Intelligence", "Forecasts and priorities", "#/intel", "sparkles", "predict"], ["History", "What you've done", "#/history", "clock", "clock"], ["Share with a parent", "Show how it's going", "#/share-progress", "people", "share"]]],
];
const QUICK = [["Photo notes", "#/new", "upload", "#4f46e5", "#4f46e5"], ["Paste notes", "#/new", "checklist", "#0f766e", "#0f766e"], ["Flashcards", "#/study", "layers", "#c2410c", "#c2410c"], ["Voice quiz", "#/ai/voice", "mic", "#9333ea", "#9333ea"]];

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
    <div class="me-hero"><div class="me-ring" role="img" aria-label="${pct}% mastery" style="--p:${pct}"><b>${pct}%</b><span>mastery</span></div>
      <div><h2>${mastered ? `${mastered} ${mastered === 1 ? "topic" : "topics"} mastered` : (s.reviews30 ? "You're building it" : "Start your first topic")}</h2><p>${mastered ? "Keep them fresh, then take the next one." : "Every answer moves the ring. A short set today is enough."}</p><a class="btn btn-primary" href="#/lesson-today"><span>Study a topic</span></a></div></div>
    <div class="ph-stats"><div class="ph-stat"><i class="me-art" aria-hidden="true">${toolArt("cards")}</i><small>Mastery</small><b>${pct}%</b><span>${(s.cards || []).length} cards</span></div><div class="ph-stat"><i class="me-art" aria-hidden="true">${diagram("biology")}</i><small>Topics</small><b>${mastered} / ${topics.length}</b><span>mastered</span></div><div class="ph-stat"><i class="me-art" aria-hidden="true">${diagram("maths")}</i><small>Answers</small><b>${s.reviews30 || 0}</b><span>last 30 days</span></div></div>
    ${glassCss()}<div class="gb ph-gb"><header><div><h3>Milestones</h3><p>${earned.length} of ${UNDERSTANDING.length} earned</p></div></header><ul>${UNDERSTANDING.map((m, i) => { const on = earned.includes(m); return `<li class="${on ? "got" : "off"}">${glassSquare([1, 5, 10, 50, 100, 500][i % 6], on ? ["amber", "teal", "blue", "violet", "green", "pink"][i % 6] : "off", "count", String(i + 1))}<b>${esc(m.name)}</b><span>${on ? "Earned" : "Locked"}</span></li>`; }).join("")}</ul></div>
    <div class="ph-sec ph-links">${LINKS.map(([l, h]) => `<a href="${h}">${esc(l)}<span aria-hidden="true">›</span></a>`).join("")}</div></section>`;
}
