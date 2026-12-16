// The notes converter (Tools): notes in any format (typed, pasted, a .txt, .md or PDF file, or a Gradify lesson)
// into any of: a mind map, flashcards, a chant to say along to (read aloud in the device's own voice, on a beat),
// and a cheatsheet of Liquid Glass tiles. Built by kit/tools/convert.js from the learner's own words.
import { useTool, backLink, lessonPicker, factKey, esc, toolIcon } from "./tools.js";
import { packOf, mapOf, deckOf, chantOf, chantLines, cheatsheetOf, quizOf, notesMarkdown, ankiCsv } from "./convert.js";
import { parseDeck, cardHtml } from "./cards.js";
import { saveDeck, saveMap, uid } from "./store.js";
import { mindElixir, elixirTheme, scene, toPng } from "../maps/view.js";
import { glassDiagram } from "../core/glass-diagrams.js";
import { hydrate as glassIcons } from "../core/glass-icons.js";

const OUTPUTS = [["cards", "Flashcards"], ["notes", "Revision notes"], ["quiz", "Quiz"], ["map", "Mind map"], ["chant", "Chant with a voice"], ["sheet", "Cheatsheet"]];
const DEFAULT_ON = new Set(["cards", "notes", "quiz", "map"]);
const EXAMPLE = `Photosynthesis

Photosynthesis is the process by which plants make glucose using light energy. It takes place in the chloroplasts, which contain chlorophyll. The word equation is carbon dioxide + water -> glucose + oxygen. The rate of photosynthesis is limited by light intensity, carbon dioxide concentration and temperature. A limiting factor is the variable in shortest supply that slows the reaction down.

Respiration

Respiration releases energy from glucose. Aerobic respiration needs oxygen and produces carbon dioxide and water. Anaerobic respiration in muscles produces lactic acid. Anaerobic respiration in yeast produces ethanol and carbon dioxide, which is called fermentation.`;
const download = (name, text, type = "text/plain") => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "notes";
const copy = async (text, ctx) => { try { await navigator.clipboard.writeText(text); ctx.toast?.("Copied."); } catch { ctx.toast?.("Couldn't copy: select the text and copy it."); } };
const hash = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const fmt = (n, one, many) => `${n} ${n === 1 ? one : many}`;
let player = null;

export async function renderConverter(view, ctx) {
  view.innerHTML = `<div class="tl tl-wide tl-cc">${backLink()}
    <div class="deck-head tl-headrow">${toolIcon("convert", 72)}<div><span class="kicker lo-kicker">Tools</span><h1>Notes converter</h1><p class="sub">Paste notes in any format, upload a file or pick facts from a lesson, then choose what to make.</p></div></div>
    <div class="tl-split tl-conv"><div class="tl-edit panel glass">
      <input class="tl-title" placeholder="Title (optional)" aria-label="Title">
      <textarea class="tl-text" placeholder="Paste your notes: bullet points, headings, 'term: definition' lines, paragraphs or a mix." aria-label="Your notes"></textarea>
      <div class="tl-tools"><label class="tl-mini">Upload a file<input type="file" accept=".txt,.md,.markdown,.pdf,.pptx,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation" hidden data-file></label><button type="button" class="tl-mini" data-act="lessons">From lessons</button><button type="button" class="tl-mini" data-act="paste" title="Paste what you copied">Paste</button><button type="button" class="tl-mini" data-act="clear" hidden>Clear</button><span class="tl-wc sub" aria-live="polite"></span></div>
      <div class="tl-lessons" hidden></div>
      <fieldset class="tl-outs"><legend>Make</legend>${OUTPUTS.map(([k, v]) => `<label class="tl-chip"><input type="checkbox" value="${k}" ${DEFAULT_ON.has(k) ? "checked" : ""}><span>${v}</span></label>`).join("")}</fieldset>
      <button type="button" class="btn btn-primary lg" data-act="go"><span>Convert my notes</span></button>
      <p class="tl-fine">Made on your device from your own words. Nothing is uploaded.</p>
    </div><div class="tl-out"><div class="tl-empty panel glass"><span class="tl-empty-ico" data-g3d="sparkles magic" data-g3d-size="64" data-g3d-unique></span><h2>Your study material appears here</h2><p class="sub">Paste notes on the left, or start with an example to see what Gradify makes: flashcards, tidy revision notes, a quiz, a mind map and more, all from the same notes.</p><button type="button" class="btn btn-light lg" data-act="example"><span>Try an example</span></button></div></div></div></div>`;
  const ta = view.querySelector(".tl-text"), out = view.querySelector(".tl-out");
  // a count under the notes, Paste (from the clipboard: quicker than long-pressing on a phone) and Clear
  const wc = view.querySelector(".tl-wc"), clearBtn = view.querySelector('[data-act="clear"]');
  const tally = () => { const n = (ta.value.match(/\S+/g) || []).length; wc.textContent = n ? `${n.toLocaleString()} ${n === 1 ? "word" : "words"}` : ""; clearBtn.hidden = !n; };
  ta.addEventListener("input", tally); tally();
  view.querySelector(".tl-tools").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    if (b.dataset.act === "paste") {
      try { const t = await navigator.clipboard.readText(); if (!t.trim()) { ctx.toast?.("Your clipboard is empty: copy some notes first."); return; } ta.value = `${ta.value.replace(/\s*$/, "")}${ta.value.trim() ? "\n\n" : ""}${t}`; ta.dispatchEvent(new Event("input")); tally(); }
      catch { ctx.toast?.("Your browser blocked pasting: press and hold in the box, then choose Paste."); ta.focus(); }
    } else if (b.dataset.act === "clear") { ta.value = ""; ta.dispatchEvent(new Event("input")); tally(); ta.focus(); }
  });
  view.querySelector("[data-file]").addEventListener("change", async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { const { readFile } = await import("../notes/studio.js"); ta.value = await readFile(f); if (!view.querySelector(".tl-title").value) view.querySelector(".tl-title").value = f.name.replace(/\.[a-z0-9]+$/i, ""); }
    catch (err) { ctx.toast?.(esc(err.message || "That file couldn't be read.")); }
  });
  // notes chosen on a landing page (/study-guide-maker/ …, kit/data/handoff.js): ready here, with the study guide's parts ticked
  import("../data/handoff.js").then((m) => m.takeHandoff()).then(async (h) => {
    if (!h) return;
    const titleEl = view.querySelector(".tl-title");
    if (h.file) { try { const { readFile } = await import("../notes/studio.js"); ta.value = await readFile(h.file); } catch (err) { ctx.toast?.(esc(err.message || "That file couldn't be read.")); } }
    else if (h.text) ta.value = h.text;
    if (h.title && !titleEl.value) titleEl.value = h.title;
    if (h.from === "study-guide-maker") for (const box of view.querySelectorAll(".tl-outs input")) box.checked = ["sheet", "map", "cards"].includes(box.value);
    if (ta.value.trim()) view.querySelector('[data-act="go"]')?.scrollIntoView({ block: "center" });
  }).catch(() => {});
  out.addEventListener("click", (e) => {
    if (!e.target.closest('[data-act="example"]')) return;
    ta.value = EXAMPLE; const t = view.querySelector(".tl-title"); t.value = t.value || "Biology: energy";
    view.querySelector('[data-act="go"]').click();
  });
  const lessons = view.querySelector(".tl-lessons");
  view.querySelector(".tl-edit").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    if (b.dataset.act === "lessons") {
      lessons.hidden = !lessons.hidden;
      if (!lessons.hidden && !lessons.childElementCount) {
        const on = new Set(); let lastSection = null;
        lessonPicker(lessons, { isOn: (k) => on.has(k), onToggle: (h, g, f, yes) => {
          const k = factKey(h, f); if (!yes || on.has(k)) return; on.add(k);
          if (!view.querySelector(".tl-title").value) view.querySelector(".tl-title").value = h.title;
          const head = g.section !== lastSection ? `\n${g.section.toUpperCase()}\n` : ""; lastSection = g.section;
          ta.value = `${ta.value.replace(/\s*$/, "")}\n${head}${f.kind === "term" && f.detail ? `${f.title}: ${f.detail}` : f.text}`.replace(/^\n+/, "");
        } });
      }
    }
    if (b.dataset.act !== "go") return;
    const text = ta.value.trim(), wants = [...view.querySelectorAll(".tl-outs input:checked")].map((x) => x.value);
    if (text.length < 20) { ctx.toast?.("Add a few lines of notes first."); return; }
    if (!wants.length) { ctx.toast?.("Choose at least one thing to make."); return; }
    if (!(await useTool("convert", hash(text), ctx))) return;
    const p = packOf(text, view.querySelector(".tl-title").value.trim() || "My notes");
    if (!p.topics.length) { out.innerHTML = `<article class="panel glass"><h3>Nothing to convert yet</h3><p class="sub">Gradify reads notes written as full sentences or as "term: what it means" lines. Try adding a few of those.</p></article>`; return; }
    const label = Object.fromEntries(OUTPUTS);
    const counts = { cards: fmt(parseDeck(deckOf(p)).length, "card", "cards"), quiz: fmt(quizOf(p, 99).length, "question", "questions") };
    out.innerHTML = `<p class="tl-found"><b>${esc(p.title)}</b> · ${esc(p.summary)}</p>
      <div class="tl-tabs" role="tablist" aria-label="What was made">${wants.map((w, i) => `<button type="button" role="tab" id="tab-${w}" aria-controls="pane-${w}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${w}">${label[w]}${counts[w] ? ` <small>${counts[w].split(" ")[0]}</small>` : ""}</button>`).join("")}</div>
      ${wants.map((w, i) => `<section class="tl-res" role="tabpanel" id="pane-${w}" aria-labelledby="tab-${w}" data-out="${w}" ${i ? "hidden" : ""}></section>`).join("")}
      <div class="tl-save"></div>`;
    const draw = { map: showMap, cards: showCards, chant: showChant, sheet: showSheet, notes: showNotes, quiz: showQuiz }, drawn = new Set();
    const open = async (w) => {
      out.querySelectorAll("[data-tab]").forEach((t) => { const on = t.dataset.tab === w; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      out.querySelectorAll(".tl-res").forEach((r) => { r.hidden = r.dataset.out !== w; });
      if (!drawn.has(w)) { drawn.add(w); await draw[w](out.querySelector(`[data-out="${w}"]`), p, ctx); }
    };
    out.querySelector(".tl-tabs").addEventListener("click", (e) => { const t = e.target.closest("[data-tab]"); if (t) open(t.dataset.tab); });
    out.querySelector(".tl-tabs").addEventListener("keydown", (e) => {
      const tabs = [...out.querySelectorAll("[data-tab]")], i = tabs.indexOf(document.activeElement);
      if (i < 0 || !/^Arrow(Left|Right)$/.test(e.key)) return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); open(n.dataset.tab);
    });
    await open(wants[0]);
    // signed out: the save prompt, under what was made (kit/app/main.js mountSavePrompt; counted as "convert")
    const made = wants.includes("map") ? "mind map" : wants.includes("cards") ? "flashcards" : "notes";
    ctx.savePrompt?.(out.querySelector(".tl-save"), "convert", `Save this ${made} to your free account`, "Keep what you make on every device, and let Gradify plan your revision around your exam.");
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

async function showMap(el, p) {
  const data = { nodeData: mapOf(p) };
  el.innerHTML = `<div class="tl-rh"><h2>Mind map</h2><div class="tl-bar"><button type="button" class="btn btn-light lg btn-sm" data-edit><span>Edit in the mind map creator</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-png><span>4K image</span></button></div></div><div class="tl-stage tl-mini-stage"><div class="tl-map mm-canvas"></div></div>`;
  const MindElixir = await mindElixir();
  const mind = new MindElixir({ el: el.querySelector(".tl-map"), direction: MindElixir.SIDE, editable: false, contextMenu: false, toolBar: false, keypress: false, alignment: "root", theme: elixirTheme(document.documentElement.dataset.theme !== "light") });
  mind.init(data);
  const { fitTo } = await import("./mapmaker.js");
  requestAnimationFrame(() => fitTo(mind, el.querySelector(".tl-stage")));
  el.querySelector("[data-edit]").addEventListener("click", () => { const m = saveMap({ id: uid("m"), title: p.title, data }); location.hash = `#/tools/map/${m.id}`; });
  el.querySelector("[data-png]").addEventListener("click", async () => { const s = scene(mind); s.title = p.title; s.map = "Mind map"; const blob = await toPng(s); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-map-4k.png`; a.click(); });
}

function showCards(el, p, ctx) {
  const text = deckOf(p), cards = parseDeck(text);
  el.innerHTML = `<div class="tl-rh"><h2>Flashcards</h2><div class="tl-bar"><button type="button" class="btn btn-light lg btn-sm" data-copy><span>Copy</span></button><button type="button" class="btn btn-light lg btn-sm" data-anki><span>Anki (.csv)</span></button><button type="button" class="btn btn-primary lg btn-sm" data-open><span>Open in the flashcard creator</span></button></div></div>
    <p class="sub">${fmt(cards.length, "card", "cards")}, scheduled with spaced repetition once you open them. Gaps like <span class="tc-gap">…</span> are cloze cards: you fill in the hidden word.</p>
    <ol class="tl-list">${cards.slice(0, 12).map((c) => `<li class="tl-pv"><span class="tl-type">${c.type === "cloze" ? "Fill the gap" : c.type === "concept" ? "Term" : "Card"}</span><div class="tl-f">${cardHtml(c.front)}</div><div class="tl-b">${cardHtml(c.back)}</div></li>`).join("")}</ol>${cards.length > 12 ? `<p class="sub">and ${cards.length - 12} more, all of them in the flashcard creator.</p>` : ""}`;
  el.querySelector("[data-copy]").addEventListener("click", () => copy(text, ctx));
  el.querySelector("[data-anki]").addEventListener("click", () => download(`${slug(p.title)}-anki.csv`, ankiCsv(text, parseDeck), "text/csv"));
  el.querySelector("[data-open]").addEventListener("click", () => { const d = saveDeck({ id: uid("d"), title: p.title, text, style: "card" }); location.hash = `#/tools/cards/${d.id}`; });
}

// ---------- the chant: the device's own voice (Web Speech), each line on the beat ----------
function showChant(el, p) {
  const c = chantOf(p), lines = chantLines(c), synth = window.speechSynthesis;
  el.innerHTML = `<div class="tl-rh"><h2>Chant</h2><div class="tl-bar">
      <button type="button" class="btn btn-primary lg btn-sm" data-play><span>Play</span></button>
      <label class="tl-sel">Style <select data-style><option value="chant">Chant</option><option value="song">Sing-song</option><option value="calm">Calm</option></select></label>
      <label class="tl-sel">Speed <input type="range" min="70" max="130" value="96" data-bpm aria-label="Beats per minute"></label>
      <label class="tl-sel">Voice <select data-voice><option value="">Your device's voice</option></select></label></div></div>
    ${synth ? "" : '<p class="sub">This browser can\'t read aloud, but you can still say the chant yourself.</p>'}
    <ol class="tl-chant">${lines.map((l, i) => `<li data-i="${i}" class="${l.part === "Chorus" ? "chorus" : l.part === "Hook" ? "hook" : ""}">${l.part !== lines[i - 1]?.part && l.part !== "Hook" ? `<span class="tl-part">${esc(l.part)}</span>` : ""}${esc(l.text)}</li>`).join("")}</ol>`;
  const vs = el.querySelector("[data-voice]");
  const fill = () => { const voices = (synth?.getVoices() || []).filter((v) => /^en/i.test(v.lang)); vs.innerHTML = `<option value="">Your device's voice</option>${voices.map((v) => `<option value="${esc(v.name)}">${esc(v.name)}</option>`).join("")}`; };
  if (synth) { fill(); synth.onvoiceschanged = fill; }
  const btn = el.querySelector("[data-play]");
  btn.addEventListener("click", () => {
    if (player) { player.stop(); return; }
    const style = el.querySelector("[data-style]").value, bpm = +el.querySelector("[data-bpm]").value;
    const voice = synth?.getVoices().find((v) => v.name === vs.value) || null;
    player = playChant(lines, { style, bpm, voice, onLine: (i) => { el.querySelectorAll(".tl-chant li").forEach((li) => li.classList.toggle("now", +li.dataset.i === i)); el.querySelector(`.tl-chant li[data-i="${i}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); },
      onEnd: () => { player = null; btn.querySelector("span").textContent = "Play"; el.querySelectorAll(".tl-chant li").forEach((li) => li.classList.remove("now")); } });
    btn.querySelector("span").textContent = "Stop";
  });
}
/** Say each line on a beat: a soft click track (Web Audio) and the line spoken at the start of its bar. */
function playChant(lines, { style, bpm, voice, onLine, onEnd }) {
  const synth = window.speechSynthesis, AC = window.AudioContext || window.webkitAudioContext, ac = AC ? new AC() : null;
  let stopped = false, i = 0, timer = 0;
  const beat = 60 / bpm, bar = beat * 4;
  const click = (t, accent) => { if (!ac || style === "calm") return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = accent ? 1320 : 880; g.gain.setValueAtTime(accent ? 0.16 : 0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.07); };
  const say = (text, k) => {
    if (!synth) return;
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.rate = style === "calm" ? 0.9 : Math.min(1.5, 0.85 + (bpm - 70) / 150);
    // sing-song: the pitch rises and falls line by line; chant: steady and bright
    u.pitch = style === "song" ? [1.0, 1.35, 1.15, 0.85][k % 4] : style === "chant" ? 1.1 : 1;
    synth.speak(u);
  };
  const next = () => {
    if (stopped) return;
    if (i >= lines.length) { stop(); return; }
    const t0 = ac ? ac.currentTime + 0.05 : 0;
    for (let b = 0; b < 4; b++) click(t0 + b * beat, b === 0);
    onLine(i); say(lines[i].text, i);
    // long lines get two bars
    const bars = lines[i].text.split(" ").length > 9 ? 2 : 1;
    i++; timer = setTimeout(next, bar * bars * 1000);
  };
  const stop = () => { stopped = true; clearTimeout(timer); synth?.cancel(); ac?.close?.(); onEnd(); };
  ac?.resume?.(); next();
  return { stop };
}

// ---------- the cheatsheet: a Liquid Glass grid, a tile per topic ----------
async function showSheet(el, p, ctx) {
  const s = cheatsheetOf(p);
  el.innerHTML = `<div class="tl-rh"><h2>Cheatsheet</h2><div class="tl-bar"><button type="button" class="btn btn-light lg btn-sm" data-print><span>Print</span></button></div></div>
    <div class="tl-sheet"><h3 class="tl-sheet-t">${esc(s.title)}</h3><div class="tl-sgrid">${s.tiles.map((t) => `<article class="tl-stile panel glass">
      <header><span data-g3d="${esc(`${t.name} ${t.items.map((x) => x.term || "").join(" ")}`)}" data-g3d-size="44" data-g3d-unique></span><b>${esc(t.name)}</b>${t.mnemonic && t.items.filter((x) => x.term).length > 1 ? `<span class="tl-mn" title="First letters, to remember them by">${esc(t.mnemonic)}</span>` : ""}</header>
      ${t.items.length >= 3 && t.items.length <= 6 && t.items.every((x) => x.term) ? glassDiagram({ kind: "hub", title: t.name, items: t.items.map((x) => x.term) }, { size: "sm", caption: false }) : ""}
      <ul>${t.items.map((x) => `<li>${x.term ? `<b>${esc(x.term)}</b> ${esc(x.text)}` : x.mono ? `<code>${esc(x.text)}</code>` : esc(x.text)}</li>`).join("")}</ul></article>`).join("")}</div></div>`;
  glassIcons(el, ctx.site || "Gradify").catch(() => {});
  el.querySelector("[data-print]").addEventListener("click", () => { document.body.classList.add("tl-printing"); el.classList.add("tl-print-me"); window.print(); setTimeout(() => { document.body.classList.remove("tl-printing"); el.classList.remove("tl-print-me"); }, 500); });
}

// ---------- revision notes: tidy, by topic, to copy or download ----------
function showNotes(el, p, ctx) {
  const md = notesMarkdown(p);
  const fact = (f) => (f.term ? `<li><b>${esc(f.term)}</b>${f.abbreviation ? ` <span class="tl-ab">${esc(f.abbreviation)}</span>` : ""}: ${esc(tidyDef(f))}</li>` : `<li>${esc(f.statement)}</li>`);
  el.innerHTML = `<div class="tl-rh"><h2>Revision notes</h2><div class="tl-bar"><button type="button" class="btn btn-light lg btn-sm" data-copy><span>Copy</span></button><button type="button" class="btn btn-light lg btn-sm" data-dl><span>Download (.md)</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-print><span>Print</span></button></div></div>
    <article class="tl-notes panel glass"><h3 class="tl-sheet-t">${esc(p.title)}</h3>
    ${p.topics.map((t) => `<section><h4>${esc(t.name)}</h4><ul>${t.facts.map(fact).join("")}</ul></section>`).join("")}
    ${p.equations.length ? `<section><h4>Equations</h4><ul>${p.equations.map((e) => `<li><code>${esc(e.symbolic)}</code></li>`).join("")}</ul></section>` : ""}</article>`;
  el.querySelector("[data-copy]").addEventListener("click", () => copy(md, ctx));
  el.querySelector("[data-dl]").addEventListener("click", () => download(`${slug(p.title)}-notes.md`, md, "text/markdown"));
  el.querySelector("[data-print]").addEventListener("click", () => { document.body.classList.add("tl-printing"); el.classList.add("tl-print-me"); const a = el.querySelector(".tl-notes"); a.classList.add("tl-sheet"); window.print(); setTimeout(() => { document.body.classList.remove("tl-printing"); el.classList.remove("tl-print-me"); a.classList.remove("tl-sheet"); }, 500); });
}
const tidyDef = (f) => { const s = String(f.statement || "").replace(/\s+/g, " ").replace(/\.$/, ""); const i = s.toLowerCase().indexOf(f.term.toLowerCase()); const rest = i < 0 ? s : s.slice(i + f.term.length).replace(/^\s*(\([^)]*\))?\s*[:–—-]?\s*(is|are|was|were|means)?\s*/i, ""); return rest || s; };

// ---------- the quiz: multiple choice, one question at a time, with the notes' own sentence as the explanation ----------
function showQuiz(el, p) {
  const qs = quizOf(p, 10);
  if (!qs.length) { el.innerHTML = `<div class="tl-empty panel glass"><h2>Not enough to quiz you on yet</h2><p class="sub">A quiz needs at least four definitions or four sentences with a key word to hide. Add a few more notes and convert again.</p></div>`; return; }
  let i = 0, score = 0;
  const draw = () => {
    if (i >= qs.length) {
      el.innerHTML = `<div class="tl-quiz panel glass tl-done"><span class="tl-k">Quiz complete</span><h2>${score} / ${qs.length}</h2><p class="sub">${score === qs.length ? "Every one right. Now try the flashcards to lock it in." : score >= qs.length * 0.6 ? "A solid start. The ones you missed are worth another look in your notes." : "Worth another pass through the notes, then try again."}</p><button type="button" class="btn btn-primary lg" data-again><span>Try again</span></button></div>`;
      el.querySelector("[data-again]").addEventListener("click", () => { i = 0; score = 0; draw(); });
      return;
    }
    const q = qs[i];
    el.innerHTML = `<div class="tl-quiz panel glass"><div class="tl-qtop"><span class="tl-k">${esc(q.topic)}</span><span class="tl-k">Question ${i + 1} of ${qs.length}</span></div>
      <div class="tl-bar-track" aria-hidden="true"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <h3 class="tl-qq" id="qq">${esc(q.q)}</h3>
      <div class="tl-opts" role="group" aria-labelledby="qq">${q.options.map((o, k) => `<button type="button" class="tl-opt" data-k="${k}"><span class="tl-letter" aria-hidden="true">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div class="tl-fb" aria-live="polite"></div></div>`;
    el.querySelectorAll(".tl-opt").forEach((b) => b.addEventListener("click", () => {
      const k = +b.dataset.k, ok = k === q.answer; if (ok) score++;
      el.querySelectorAll(".tl-opt").forEach((x) => { x.disabled = true; x.classList.toggle("right", +x.dataset.k === q.answer); x.classList.toggle("wrong", x === b && !ok); });
      el.querySelector(".tl-fb").innerHTML = `<p><b>${ok ? "Correct." : "Not quite."}</b> ${esc(q.why)}</p><button type="button" class="btn btn-primary lg btn-sm" data-next><span>${i + 1 < qs.length ? "Next question" : "See my score"}</span></button>`;
      const nx = el.querySelector("[data-next]"); nx.focus(); nx.addEventListener("click", () => { i++; draw(); });
    }));
  };
  draw();
}
