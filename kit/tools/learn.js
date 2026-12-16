// Learn tools (app.html#/tools/...): ways to take in a lesson, a unit, your own flashcards or notes.
//   explain     an explainer video: each section a scene, narrated by the device's voice; downloads as a video
//   podcast     chant podcasts: every unit of a course as an episode of chants, played back to back, hands-free
//   audio       audio questions: a question read aloud, a pause to answer (out loud, if the browser can listen), the answer
//   poster      story posters: the topic as a picture story, with a "hide the key words" cloze mode; PNG or SVG
//   dictionary  a subject dictionary of every key term on Gradify, and a thesaurus for writing
//   sheets      key-terms sheets to print, and every lesson's resources to download
import { mountPicker } from "./pick.js";
import { catalogue, unitMaterial, loadUnit, fromLesson, shuffle, termQuestions, plain } from "./material.js";
import { speak, wait, stop, canSpeak, voicePicker } from "./voice.js";
import { backLink, esc, useTool, toolIcon, isTouch } from "./tools.js";
import { loadIndex } from "./search.js";
import { toast } from "../ui/feedback.js";

const head = (kicker, title, line) => `${backLink()}<div class="deck-head tl-headrow">${toolIcon(title, 72)}<div><span class="kicker lo-kicker">${esc(kicker)}</span><h1>${esc(title)}</h1><p class="sub">${line}</p></div></div>`;
const words = (s, n) => { const w = plain(s).split(" "); return w.length <= n ? w.join(" ") : `${w.slice(0, n).join(" ")}…`; };
const download = (name, blob) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
/** Add question/answer pairs to a saved deck of that name (no repeats), as flashcards. Returns how many were new. */
async function keepCards(title, pairs) {
  const { decks, saveDeck, uid } = await import("./store.js"), { feedSaveLine } = await import("./practise.js");
  const d = decks().find((x) => x.title === title), have = new Set((d?.text || "").split("\n").map((l) => l.trim()));
  const two = (q, a) => `${feedSaveLine(q, a).split(" >> ")[0]} :: ${feedSaveLine(q, a).split(" >> ").slice(1).join(" >> ")}`;
  const lines = pairs.map(([q, a, how]) => (how === "::" ? two(q, a) : feedSaveLine(q, a))).filter((l) => !have.has(l));
  if (lines.length) saveDeck(d ? { ...d, text: `${d.text.replace(/\s*$/, "")}\n${lines.join("\n")}\n` } : { id: uid("d"), title, text: `# ${title}\n${lines.join("\n")}\n`, style: "card" });
  return lines.length;
}
const slug = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "gradify";
const TAIL = new Set("a an the and or but that which who of to in on at by for with from into is are was were be as than so if when while because also its their this these those".split(" "));
// text as plain words: markdown emphasis and links off
const bare = (x) => plain(x).replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1$2").replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,;:!?]|$)/g, "$1$2").replace(/\s+/g, " ").trim();
/**
 * A point cut to about `n` words at a place that still makes sense: the end of a sentence, else of a clause, else the
 * last whole phrase, never on a dangling "and that" and never with an ellipsis (it is read aloud and shown on screen). Pure.
 */
export function gist(text, n = 22) {
  const s = bare(text), w = s.split(" ");
  if (w.length <= n) return s;
  const cut = w.slice(0, n).join(" ");
  const sentence = [...cut.matchAll(/[.!?](?=\s|$)/g)].pop();
  if (sentence && cut.slice(0, sentence.index).split(" ").length >= 6) return cut.slice(0, sentence.index + 1);
  const clause = [...cut.matchAll(/[;:,](?=\s)/g)].pop();
  if (clause && cut.slice(0, clause.index).split(" ").length >= 7) return `${cut.slice(0, clause.index)}.`;
  const t = cut.split(" "); while (t.length > 4 && (TAIL.has(t[t.length - 1].toLowerCase().replace(/[^a-z]/g, "")) || /[,;:]$/.test(t[t.length - 1]))) t.pop();
  return `${t.join(" ").replace(/[,;:]+$/, "")}.`;
}
/** A line as it should be said: symbols and units spelled out, so "image size / actual size" is not read as "slash". Pure. */
export function speakable(text) {
  const eq = /=/.test(text);
  return bare(text)
    .replace(/\s\/\s/g, eq ? " divided by " : " or ").replace(/×/g, " times ").replace(/÷/g, " divided by ").replace(/\s=\s|=/g, " equals ")
    .replace(/→|->/g, " gives ").replace(/±/g, " plus or minus ").replace(/≈/g, " approximately ").replace(/\^2\b/g, " squared").replace(/\^3\b/g, " cubed")
    .replace(/(\d)\s?µm\b/g, "$1 micrometres").replace(/(\d)\s?nm\b/g, "$1 nanometres").replace(/(\d)\s?°C\b/g, "$1 degrees Celsius").replace(/(\d)\s?%/g, "$1 percent")
    .replace(/\bµm\b/g, "micrometres").replace(/\s+/g, " ").trim();
}
/** Seconds to say some lines at `rate`, with a short breath between them. Pure. */
export const durationOf = (lines, rate = 1) => lines.reduce((t, l) => t + Math.max(1.2, (String(l).split(/\s+/).length * 0.38) / rate) + 0.35, 0);
const stamp = (t) => { const ms = Math.round(t * 1000), p = (n, w = 2) => String(n).padStart(w, "0"); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
/** The explainer's captions as an SRT file, timed as it plays. Pure. */
export function srtOf(scenes, rate = 1) {
  let t = 0, n = 0; const out = [];
  for (const sc of scenes) {
    for (const line of sc.say) { const d = Math.max(1.2, (line.split(/\s+/).length * 0.38) / rate); out.push(`${++n}\n${stamp(t)} --> ${stamp(t + d)}\n${line}\n`); t += d + 0.35; }
    t += 0.5;
  }
  return out.join("\n");
}
/** The explainer's script as plain text, scene by scene, to read or paste into notes. Pure. */
export const scriptOf = (scenes) => scenes.map((sc, i) => `${i + 1}. ${sc.h}\n${sc.say.map((l) => `   ${l}`).join("\n")}`).join("\n\n");

// stop any voice when the learner leaves the screen
if (typeof addEventListener === "function") addEventListener("hashchange", () => stop());

// ======================= Explainer videos =======================
/** Scenes for an explainer: a title, a scene per section (up to 4 short points), the key terms, a recap. Pure. */
export function scenesOf(m) {
  const scenes = [{ kind: "title", h: m.title, points: [m.from || "A Gradify explainer"], say: [`${m.title}.`, m.from ? `An explainer from ${m.from}.` : ""] }];
  for (const s of m.sections.slice(0, 8)) {
    const pts = s.facts.filter((f) => f.length > 12).slice(0, 4).map((f) => gist(f, 22));
    if (pts.length) scenes.push({ kind: "section", h: s.h === "Overview" ? m.title : s.h, points: pts, say: [s.h === "Overview" ? "" : `${speakable(s.h)}.`, ...pts.map(speakable)] });
  }
  if (m.terms.length) { const t = m.terms.slice(0, 5), line = ([a, b]) => `${bare(a)}: ${gist(b, 14)}`; scenes.push({ kind: "terms", h: "Key terms", points: t.map(line), say: ["The key terms.", ...t.map((x) => speakable(line(x)))] }); }
  const recap = m.cards.slice(0, 3).map(([q]) => gist(q, 24));
  if (recap.length) scenes.push({ kind: "recap", h: "Can you answer these?", points: recap, say: ["Before you go, can you answer these?", ...recap.map(speakable)] });
  return scenes.map((s) => ({ ...s, say: s.say.filter(Boolean) }));
}
const GRADS = [["#4641ff", "#8b3dff"], ["#f055dd", "#ff6aa8"], ["#ff5a4d", "#ff8a00"], ["#1fae8c", "#3c78d8"], ["#8b3dff", "#f055dd"]];
function wrapText(ctx, text, maxW) { const out = []; let line = ""; for (const w of String(text).split(" ")) { const t = line ? `${line} ${w}` : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
/** Draw one frame of a scene: `shown` points revealed, `t` 0..1 through the scene (the progress bar). */
function drawScene(ctx, sc, i, n, shown, t) {
  const W = ctx.canvas.width, H = ctx.canvas.height, [a, b] = GRADS[i % GRADS.length];
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0b0b10"); g.addColorStop(1, "#16121f"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.1, 10, W * 0.85, H * 0.1, W * 0.6); glow.addColorStop(0, a + "88"); glow.addColorStop(1, "transparent"); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(W * 0.1, H, 10, W * 0.1, H, W * 0.5); glow2.addColorStop(0, b + "66"); glow2.addColorStop(1, "transparent"); ctx.fillStyle = glow2; ctx.fillRect(0, 0, W, H);
  const P = W * 0.07;
  ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = `600 ${W * 0.016}px Inter, system-ui, sans-serif`; ctx.fillText(`GRADIFY · ${i + 1} / ${n}`, P, P * 0.9);
  if (sc.kind === "title") {
    ctx.fillStyle = "#fff"; ctx.font = `800 ${W * 0.06}px Inter, system-ui, sans-serif`;
    wrapText(ctx, sc.h, W - 2 * P).slice(0, 3).forEach((l, k) => ctx.fillText(l, P, H * 0.42 + k * W * 0.068));
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = `500 ${W * 0.024}px Inter, system-ui, sans-serif`; ctx.fillText(sc.points[0], P, H * 0.8);
  } else {
    ctx.fillStyle = "#fff"; ctx.font = `800 ${W * 0.042}px Inter, system-ui, sans-serif`;
    const hl = wrapText(ctx, sc.h, W - 2 * P).slice(0, 2); hl.forEach((l, k) => ctx.fillText(l, P, P * 1.9 + k * W * 0.048));
    let y = P * 1.9 + hl.length * W * 0.048 + W * 0.02;
    ctx.font = `500 ${W * 0.024}px Inter, system-ui, sans-serif`;
    sc.points.forEach((p, k) => {
      if (k >= shown) return;
      const lines = wrapText(ctx, p, W - 2 * P - W * 0.04).slice(0, 3);
      const bg = ctx.createLinearGradient(P, 0, P + W * 0.012, 0); bg.addColorStop(0, a); bg.addColorStop(1, b);
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(P + W * 0.008, y - W * 0.008, W * 0.007, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.92)"; lines.forEach((l, j) => ctx.fillText(l, P + W * 0.03, y + j * W * 0.032));
      y += lines.length * W * 0.032 + W * 0.018;
    });
  }
  ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(0, H - 6, W, 6);
  const bar = ctx.createLinearGradient(0, 0, W, 0); bar.addColorStop(0, "#4641ff"); bar.addColorStop(0.5, "#f055dd"); bar.addColorStop(1, "#ffc002");
  ctx.fillStyle = bar; ctx.fillRect(0, H - 6, W * ((i + t) / n), 6);
}
async function explain(view, ctx) {
  view.innerHTML = `<div class="tl">${head("Learn", "Explainer videos", "Pick a lesson, a unit, your flashcards or your notes. Gradify makes a short narrated explainer: one scene per part of the topic, the key terms, then three questions to check yourself. Download it as a video to watch anywhere.")}<div class="tl-pickbox"></div><div class="tl-out"></div></div>`;
  await mountPicker(view.querySelector(".tl-pickbox"), { label: "Make the explainer", onPick: async (m) => {
    if (!(await useTool("explain", m.title, ctx))) return;
    const scenes = scenesOf(m), out = view.querySelector(".tl-out");
    out.innerHTML = `<div class="ex panel glass"><canvas class="ex-stage" width="1280" height="720" aria-label="Explainer: ${esc(m.title)}"></canvas>
      <p class="ex-cap" aria-live="polite"></p>
      <ol class="ex-scenes" aria-label="Scenes">${scenes.map((sc, i) => `<li><button type="button" data-scene="${i}" ${i ? "" : 'aria-current="true"'}><span class="ex-n">${i + 1}</span>${esc(sc.h.length > 28 ? `${sc.h.slice(0, 26)}…` : sc.h)}</button></li>`).join("")}</ol>
      <p class="ex-meta sub"><span data-len></span> · ${isTouch() ? "Tap a scene to jump to it" : "Space plays and pauses, ← → change scene"}</p>
      <div class="tl-bar"><button type="button" class="btn btn-primary lg btn-sm" data-play><span>Play</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-prev aria-label="Previous scene">‹</button><button type="button" class="btn btn-ghost lg btn-sm" data-next aria-label="Next scene">›</button>
      <button type="button" class="btn btn-light lg btn-sm" data-rec title="A silent video with the captions on screen: a browser can't record its own voice"><span>Download video</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-srt title="Captions to add to any video editor or player"><span>Captions (.srt)</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-txt title="The words of the explainer, scene by scene"><span>Script (.txt)</span></button>
      <details class="tl-adv"><summary>Voice and speed</summary><div><label class="tl-sel">Speed <select data-rate><option value=".85">Slower</option><option value="1" selected>Normal</option><option value="1.2">Faster</option></select></label><label class="tl-sel">Voice <select data-voice></select></label></div></details></div>
      <p class="sub ex-note">${canSpeak() ? "The video you download is silent, with the captions on screen: a browser can't record its own voice. Play it here to hear it narrated." : "This browser can't read aloud, so the captions carry the explainer."}</p></div>`;
    const cv = out.querySelector("canvas"), c2 = cv.getContext("2d"), cap = out.querySelector(".ex-cap"), btn = out.querySelector("[data-play]");
    voicePicker(out.querySelector("[data-voice]"));
    let at = 0, playing = false, recorder = null, run = 0;
    const rate = () => +out.querySelector("[data-rate]").value;
    const lenEl = out.querySelector("[data-len]");
    const lenText = () => { const t = Math.round(scenes.reduce((a, sc) => a + durationOf(sc.say, rate()) + 0.5, 0)); return `${scenes.length} scenes · about ${t >= 60 ? `${Math.floor(t / 60)} min ${t % 60} s` : `${t} s`}`; };
    lenEl.textContent = lenText(); out.querySelector("[data-rate]").addEventListener("change", () => { lenEl.textContent = lenText(); });
    const show = (i, shown, t = 0) => drawScene(c2, scenes[i], i, scenes.length, shown, t);
    const mark = () => out.querySelectorAll("[data-scene]").forEach((b) => b.toggleAttribute("aria-current", +b.dataset.scene === at));
    // one place that stops whatever is playing: every loop checks its own run number, so a stopped loop never moves the scene on
    const halt = () => { run++; playing = false; stop(); btn.querySelector("span").textContent = "Play"; };
    const jump = (i, andPlay = false) => { halt(); at = Math.max(0, Math.min(scenes.length - 1, i)); show(at, 9); cap.textContent = ""; mark(); if (andPlay) play(); };
    show(0, 9);
    const play = async (silent = false) => {
      const my = ++run; playing = true; btn.querySelector("span").textContent = "Pause";
      while (at < scenes.length && run === my) {
        const sc = scenes[at]; mark();
        for (let k = 0; k < sc.say.length && run === my; k++) {
          // the scene's heading is said first, then each point appears as it's said
          const shown = sc.kind === "title" ? 9 : Math.max(0, k - (sc.say.length - sc.points.length) + 1);
          show(at, shown, k / sc.say.length); cap.textContent = sc.say[k];
          if (silent) await wait(Math.max(1500, sc.say[k].split(" ").length * 330)); else await speak(sc.say[k], { rate: rate() });
        }
        if (run !== my) return;   // paused or moved on: stay on this scene
        show(at, 9, 1); await wait(500);
        if (run !== my) return;
        at++;
      }
      if (run !== my) return;
      at = 0; playing = false; mark(); cap.textContent = "The end. Play again, or download it."; btn.querySelector("span").textContent = "Play";
    };
    btn.addEventListener("click", () => { if (playing) halt(); else play(); });
    out.querySelector("[data-prev]").addEventListener("click", () => jump(at - 1, playing));
    out.querySelector("[data-next]").addEventListener("click", () => jump(at + 1, playing));
    out.querySelector(".ex-scenes").addEventListener("click", (e) => { const b = e.target.closest("[data-scene]"); if (b) jump(+b.dataset.scene, playing); });
    view.onkeydown = (e) => {
      const tag = e.target.tagName;
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.key === " " && /^(BUTTON|SUMMARY|A)$/.test(tag))) return;
      if (e.key === " ") { e.preventDefault(); btn.click(); } else if (e.key === "ArrowRight") jump(at + 1, playing); else if (e.key === "ArrowLeft") jump(at - 1, playing);
    };
    out.querySelector("[data-srt]").addEventListener("click", () => download(`${slug(m.title)}-captions.srt`, new Blob([srtOf(scenes, rate())], { type: "text/plain" })));
    out.querySelector("[data-txt]").addEventListener("click", () => download(`${slug(m.title)}-script.txt`, new Blob([`${m.title}\n\n${scriptOf(scenes)}\n`], { type: "text/plain" })));
    out.querySelector("[data-rec]").addEventListener("click", async (e) => {
      if (!cv.captureStream || !window.MediaRecorder) { ctx.toast("This browser can't make video files. Try Chrome, Edge or Firefox."); return; }
      if (recorder) return;
      const b = e.currentTarget; b.disabled = true; b.querySelector("span").textContent = "Recording… (plays through once)";
      halt(); at = 0;
      const type = ["video/mp4", "video/webm;codecs=vp9", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t)) || "";
      const chunks = []; recorder = new MediaRecorder(cv.captureStream(30), type ? { mimeType: type } : {});
      recorder.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
      const done = new Promise((ok) => { recorder.onstop = ok; });
      // the canvas only sends frames when it changes: a gentle redraw keeps the video moving
      const tick = setInterval(() => { c2.fillStyle = "rgba(0,0,0,0.002)"; c2.fillRect(0, 0, 1, 1); }, 1000 / 15);
      recorder.start(); await play(true); recorder.stop(); await done; clearInterval(tick);
      const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" }); recorder = null;
      download(`${slug(m.title)}-explainer.${/mp4/.test(blob.type) ? "mp4" : "webm"}`, blob);
      b.disabled = false; b.querySelector("span").textContent = "Download video";
    });
  } });
}

// ======================= Chant podcasts =======================
/** A chant episode: for each section a line per point, key terms said twice, and a recap chorus. Pure. */
export function episodeOf(m) {
  const lines = [{ text: `${m.title}.`, part: "Intro" }];
  for (const s of m.sections.slice(0, 10)) {
    const pts = s.facts.filter((f) => f.length > 12).slice(0, 3);
    if (!pts.length) continue;
    if (s.h !== "Overview") lines.push({ text: `${speakable(s.h)}.`, part: s.h });
    pts.forEach((p) => lines.push({ text: speakable(gist(p, 16)), part: s.h }));
  }
  const terms = m.terms.slice(0, 8);
  terms.forEach(([t, d]) => { lines.push({ text: `${t}: ${speakable(gist(d, 10)).replace(/\.$/, "")}`, part: "Key terms" }); lines.push({ text: `${t}! ${t}!`, part: "Key terms" }); });
  if (terms.length > 1) {
    const hook = terms.slice(0, 5).map(([t]) => t[0].toUpperCase()).join("-");
    lines.push({ text: `Remember: ${hook}. ${terms.slice(0, 5).map(([t]) => t).join(", ")}.`, part: "Chorus" });
  }
  lines.push({ text: `That's ${m.title}. Say it again!`, part: "Chorus" });
  return lines;
}
async function podcast(view, ctx) {
  const cat = await catalogue();
  const last = (() => { try { return localStorage.getItem("gradify.podcast.course") || ""; } catch { return ""; } })();
  view.innerHTML = `<div class="tl">${head("Learn", "Chant podcasts", "Every unit of a course as an episode: the key points chanted on a beat, each key term said twice, then a chorus to remember them by. Episodes play back to back, so it works on a walk or a commute. Lock your screen and it keeps going on most phones.")}
    <div class="panel glass tp"><div class="tp-row"><label><span class="sub">Show</span><select data-c>${cat.map((c) => `<option value="${esc(c.slug)}" ${c.slug === last ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
      <details class="tl-adv"><summary>Voice, speed and beat</summary><div><label class="tl-sel">Voice <select data-voice></select></label><label class="tl-sel">Speed <select data-rate><option value=".9">Steady</option><option value="1.05" selected>Normal</option><option value="1.2">Quick</option></select></label>
      <label class="tl-sel"><input type="checkbox" data-beat checked> Beat</label></div></details></div></div>
    <div class="pod panel glass"><div class="pod-now"><span class="pod-art" aria-hidden="true"></span><div><span class="tl-k">Now playing</span><b class="pod-t">Choose an episode</b><span class="sub pod-l" aria-live="polite"></span></div>
      <div class="tl-bar"><button type="button" class="btn btn-ghost lg btn-sm" data-back aria-label="Previous episode" title="Previous episode">⏮</button><button type="button" class="btn btn-ghost lg btn-sm" data-skipb aria-label="Back a section" title="Back a section (←)">‹ Section</button><button type="button" class="btn btn-primary lg btn-sm" data-play><span>Play</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-skipf aria-label="Forward a section" title="Forward a section (→)">Section ›</button><button type="button" class="btn btn-ghost lg btn-sm" data-fwd aria-label="Next episode" title="Next episode">⏭</button></div></div>
      <div class="pod-prog"><div class="pod-bar" aria-hidden="true"><i></i></div><span class="pod-n sub"></span><label class="tl-sel">Sleep timer <select data-sleep><option value="0">Off</option><option value="15">15 min</option><option value="30">30 min</option><option value="60">60 min</option></select></label></div>
      <ol class="pod-list"></ol></div></div>`;
  voicePicker(view.querySelector("[data-voice]"));
  const sel = view.querySelector("[data-c]"), list = view.querySelector(".pod-list"), btn = view.querySelector("[data-play]");
  let eps = [], cur = -1, playing = false, ac = null, run = 0, loaded = null, at = 0, sleepAt = 0;
  const click = () => { if (!view.querySelector("[data-beat]").checked) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime + 0.02; for (let b = 0; b < 4; b++) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = b ? 880 : 1320; g.gain.setValueAtTime(b ? 0.06 : 0.12, t + b * 0.32); g.gain.exponentialRampToValueAtTime(0.0001, t + b * 0.32 + 0.06); o.connect(g).connect(ac.destination); o.start(t + b * 0.32); o.stop(t + b * 0.32 + 0.07); } } catch { /* no audio */ } };
  const paintList = () => { list.innerHTML = eps.map((e, i) => `<li><button type="button" class="pod-ep ${i === cur ? "now" : ""}" data-i="${i}"><span class="tl-k">Episode ${i + 1}</span><b>${esc(e.title)}</b><span class="sub">${e.lessons} lessons</span></button></li>`).join(""); };
  const load = () => { const c = cat.find((x) => x.slug === sel.value); eps = c.units.map((u) => ({ slug: c.slug, unit: u.id, title: u.title, lessons: u.lessons.length })); cur = -1; paintList(); try { localStorage.setItem("gradify.podcast.course", c.slug); } catch { /* fine */ } };
  const label = (t) => { btn.querySelector("span").textContent = t; };
  // one place that stops the episode: its loop checks its own run number and leaves `at` where it was, so Play carries on from that line
  const halt = () => { run++; playing = false; stop(); label("Play"); };
  sel.addEventListener("change", () => { halt(); loaded = null; at = 0; load(); bar(0, 1); view.querySelector(".pod-l").textContent = ""; });
  load();
  const bar = (i, n) => { view.querySelector(".pod-bar i").style.width = `${n ? (i / n) * 100 : 0}%`; view.querySelector(".pod-n").textContent = n ? `Line ${Math.min(i + 1, n)} of ${n}` : ""; };
  const playFrom = async (i, from = 0) => {
    if (!(await useTool("podcast", `${eps[i].slug}/${eps[i].unit}`, ctx))) return;
    halt(); const my = ++run; playing = true; cur = i; paintList(); label("Pause");
    const e = eps[i]; view.querySelector(".pod-t").textContent = e.title;
    if ("mediaSession" in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: e.title, artist: "Gradify chant podcast", album: sel.selectedOptions[0].textContent }); navigator.mediaSession.setActionHandler("nexttrack", () => i + 1 < eps.length && playFrom(i + 1)); navigator.mediaSession.setActionHandler("previoustrack", () => playFrom(Math.max(0, i - 1))); navigator.mediaSession.setActionHandler("pause", () => halt()); navigator.mediaSession.setActionHandler("play", () => playFrom(i, at)); } catch { /* fine */ } }
    if (loaded?.key !== `${e.slug}/${e.unit}`) {
      view.querySelector(".pod-l").textContent = "Loading the episode…";
      try { loaded = { key: `${e.slug}/${e.unit}`, lines: episodeOf(await unitMaterial(e.slug, e.unit)) }; }
      catch (err) { if (run !== my) return; view.querySelector(".pod-l").textContent = err.message; if (i + 1 < eps.length) return playFrom(i + 1); return; }
      if (run !== my) return;
    }
    const lines = loaded.lines, rate = () => +view.querySelector("[data-rate]").value;
    for (at = Math.min(from, lines.length - 1); at < lines.length; at++) {
      if (run !== my) return;
      const l = lines[at];
      view.querySelector(".pod-l").textContent = `${l.part}: ${l.text}`; bar(at, lines.length);
      click();
      if (!(await speak(l.text, { rate: rate(), pitch: l.part === "Chorus" ? 1.25 : [1, 1.15, 1.05, 0.95][at % 4] })) || run !== my) return;
      if (!(await wait(250)) || run !== my) return;
      if (sleepAt && Date.now() > sleepAt) { sleepAt = 0; view.querySelector("[data-sleep]").value = "0"; halt(); at++; view.querySelector(".pod-l").textContent = "Sleep timer finished. Goodnight."; return; }
    }
    at = 0; bar(0, 1);
    if (run === my && i + 1 < eps.length) playFrom(i + 1); else if (run === my) { playing = false; label("Play"); }
  };
  // skip by section: the next place the episode changes part (a new section, the key terms, the chorus)
  const skip = (dir) => {
    const lines = loaded?.lines; if (!lines || cur < 0) return;
    let j = at; if (dir > 0) { while (j < lines.length - 1 && lines[j].part === lines[at].part) j++; } else { j = Math.max(0, at - 1); while (j > 0 && lines[j - 1].part === lines[j].part) j--; if (j === at) j = 0; }
    if (playing) playFrom(cur, j); else { at = j; bar(at, lines.length); view.querySelector(".pod-l").textContent = `${lines[at].part}: ${lines[at].text}`; }
  };
  list.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) { at = 0; loaded = loaded?.key === `${eps[+b.dataset.i].slug}/${eps[+b.dataset.i].unit}` ? loaded : null; playFrom(+b.dataset.i); } });
  btn.addEventListener("click", () => { if (playing) halt(); else playFrom(Math.max(0, cur), cur >= 0 ? at : 0); });
  view.querySelector("[data-fwd]").addEventListener("click", () => { at = 0; loaded = null; playFrom(Math.min(eps.length - 1, cur + 1)); });
  view.querySelector("[data-back]").addEventListener("click", () => { at = 0; loaded = null; playFrom(Math.max(0, cur - 1)); });
  view.querySelector("[data-skipf]").addEventListener("click", () => skip(1));
  view.querySelector("[data-skipb]").addEventListener("click", () => skip(-1));
  view.querySelector("[data-sleep]").addEventListener("change", (e) => { sleepAt = +e.target.value ? Date.now() + +e.target.value * 60000 : 0; });
  view.onkeydown = (e) => { const tag = e.target.tagName; if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.key === " " && /^(BUTTON|SUMMARY|A)$/.test(tag))) return; if (e.key === " ") { e.preventDefault(); btn.click(); } else if (e.key === "ArrowRight") skip(1); else if (e.key === "ArrowLeft") skip(-1); };
}

// ======================= Audio questions =======================
/** The questions to ask aloud: the material's flashcards, then multiple-choice questions said as questions. Pure. */
export function audioQuestions(m, rand = Math.random) {
  const qs = [...m.cards.map(([q, a]) => ({ q, a })), ...m.mcq.map((x) => ({ q: x.q, a: x.right })), ...(m.cards.length + m.mcq.length < 4 ? termQuestions(m.terms, rand).map((x) => ({ q: `What is ${x.term}?`, a: x.right })) : [])];
  return shuffle(qs.filter((x) => x.q && x.a), rand).slice(0, 20);
}
const close = (said, ans) => { const w = (s) => new Set(plain(s).toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((x) => x.length > 3)); const A = w(ans), S = w(said); if (!A.size) return false; let hit = 0; for (const x of A) if (S.has(x)) hit++; return hit / A.size >= 0.5; };
async function audio(view, ctx) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  view.innerHTML = `<div class="tl">${head("Learn", "Audio questions", `Hands-free revision: each question is read aloud, then there's a pause for you to answer, then the answer. ${SR ? "Answer out loud and Gradify listens and tells you if you got it." : "Say your answer in the pause."} Pick what to be asked about.`)}<div class="tl-pickbox"></div><div class="tl-out"></div></div>`;
  await mountPicker(view.querySelector(".tl-pickbox"), { label: "Start", auto: false, onPick: async (m) => {
    if (!(await useTool("audio", m.title, ctx))) return;
    const qs = audioQuestions(m), out = view.querySelector(".tl-out");
    if (!qs.length) { out.innerHTML = `<p class="sub">There are no questions in that yet. Try another lesson.</p>`; return; }
    out.innerHTML = `<div class="aq panel glass"><span class="tl-k aq-n"></span><h2 class="aq-q"></h2><p class="aq-a" hidden></p><p class="sub aq-heard" aria-live="polite"></p>
      <div class="aq-ring" aria-hidden="true"><i></i></div>
      <div class="tl-bar"><button type="button" class="btn btn-primary lg btn-sm" data-go><span>Start</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-skip hidden title="Skip to the next question">Skip ›</button>
      <details class="tl-adv"><summary>Timing and voice</summary><div><label class="tl-sel">Pause to answer <select data-gap><option value="4000">4 s</option><option value="6000" selected>6 s</option><option value="10000">10 s</option></select></label>
      ${SR ? `<label class="tl-sel"><input type="checkbox" data-listen checked> Listen to my answer</label>` : ""}<label class="tl-sel">Voice <select data-voice></select></label></div></details></div>
      <p class="aq-score sub"></p><div class="aq-summary" hidden></div></div>`;
    voicePicker(out.querySelector("[data-voice]"));
    let running = false, right = 0, asked = 0, rec = null, skipped = false;
    const missed = [];
    const $ = (s) => out.querySelector(s), btn = $("[data-go]");
    const listen = (ms) => new Promise((ok) => {
      if (!SR || !$("[data-listen]")?.checked) { wait(ms).then(() => ok(null)); return; }
      const r = rec = new SR(); r.lang = "en-GB"; r.interimResults = true; let said = "";
      r.onresult = (e) => { said = [...e.results].map((x) => x[0].transcript).join(" "); $(".aq-heard").textContent = `You said: ${said}`; };
      const end = () => { try { r.stop(); } catch { /* fine */ } ok(said); };
      r.onerror = () => end(); const t = setTimeout(end, ms); r.onend = () => { clearTimeout(t); ok(said); };
      try { r.start(); } catch { clearTimeout(t); wait(ms).then(() => ok(null)); }
    });
    const run = async () => {
      running = true; btn.querySelector("span").textContent = "Stop"; $("[data-skip]").hidden = false; $(".aq-summary").hidden = true; missed.length = 0;
      for (const [i, x] of qs.entries()) {
        if (!running) break;
        skipped = false;
        $(".aq-n").textContent = `Question ${i + 1} of ${qs.length}`; $(".aq-q").textContent = x.q; $(".aq-a").hidden = true; $(".aq-heard").textContent = "";
        await speak(x.q); if (!running) break; if (skipped) continue;
        $(".aq-ring").classList.add("on"); $(".aq-ring i").style.animationDuration = `${$("[data-gap]").value}ms`;
        const said = await listen(+$("[data-gap]").value); $(".aq-ring").classList.remove("on");
        if (!running) break; if (skipped) continue;
        $(".aq-a").hidden = false; $(".aq-a").textContent = x.a; asked++;
        let verdict = "";
        if (said) { const ok = close(said, x.a); if (ok) right++; else missed.push(x); verdict = ok ? "That's right. " : "Not quite. "; $(".aq-heard").textContent = `${verdict}You said: ${said}`; }
        await speak(`${verdict}The answer: ${x.a}`); if (!running) break;
        $(".aq-score").textContent = said !== null && SR ? `${right} of ${asked} right so far` : `${asked} asked`;
        await wait(700);
      }
      if (running && asked) { await ctx.store.logActivity?.({ kind: "audio-questions", xp: Math.min(60, asked * 2), detail: { title: m.title, asked, right } }).catch(() => {}); speak(`Done. ${asked} questions.`); }
      running = false; btn.querySelector("span").textContent = "Start again"; $("[data-skip]").hidden = true;
      if (asked) summary();
    };
    // what was asked, and the questions you missed, to keep as flashcards
    const summary = () => {
      const el = $(".aq-summary"); el.hidden = false;
      el.innerHTML = `<h3>${SR && $("[data-listen]")?.checked ? `${right} of ${asked} right` : `${asked} asked`}</h3>${missed.length ? `<p class="sub">Worth another look:</p><ul class="aq-missed">${missed.map((x) => `<li><b>${esc(x.q)}</b><span>${esc(x.a)}</span></li>`).join("")}</ul><button type="button" class="btn btn-light lg btn-sm" data-keep><span>Save these ${missed.length} as flashcards</span></button>` : `<p class="sub">${SR ? "None missed." : "Say the answers out loud next time and Gradify will listen and keep the ones you miss."}</p>`}`;
      el.querySelector("[data-keep]")?.addEventListener("click", async (e) => {
        const keep = e.currentTarget, title = "Missed in audio questions";
        await keepCards(title, missed.map((x) => [x.q, x.a]));
        keep.disabled = true; keep.querySelector("span").textContent = `✓ Saved to "${title}"`;
      });
    };
    $("[data-skip]").addEventListener("click", () => { skipped = true; stop(); try { rec?.stop(); } catch { /* fine */ } });
    btn.addEventListener("click", () => { if (running) { running = false; stop(); try { rec?.stop(); } catch { /* fine */ } btn.querySelector("span").textContent = "Start again"; $("[data-skip]").hidden = true; if (asked) summary(); } else { right = asked = 0; run(); } });
  } });
}

// ======================= Story posters =======================
/** A poster: the topic told as a story in panels ("Meet…", "What happens", "Watch out", "Remember"). Pure. */
export function posterOf(m) {
  const secs = m.sections.filter((s) => s.facts.length);
  const panels = [];
  const intro = secs[0]?.facts[0]; if (intro) panels.push({ cap: "The story begins", text: words(intro, 30) });
  for (const s of secs.slice(intro ? 0 : 0, 6)) { const f = s.facts.find((x) => x !== intro && x.length > 15); if (f) panels.push({ cap: s.h === "Overview" ? "Then" : s.h, text: words(f, 28) }); if (panels.length >= 6) break; }
  const terms = m.terms.slice(0, 8);
  return { title: m.title, from: m.from, panels: panels.slice(0, 6), terms, moral: m.cards[0] ? `${m.cards[0][0]} ${m.cards[0][1]}` : "" };
}
// the key words of a panel, hidden in cloze mode: the terms that appear in it
const hideTerms = (text, terms) => { let t = esc(text); for (const [w] of [...terms].sort((a, b) => b[0].length - a[0].length)) { if (w.length < 3) continue; t = t.replace(new RegExp(`\\b(${esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "gi"), '<button type="button" class="ps-gap" data-w="$1">$1</button>'); } return t; };
/** The key words of a text swapped for blanks, for the printed "hide the key words" poster. Pure. */
export const blankTerms = (text, terms) => { let t = String(text); for (const [w] of [...terms].sort((a, b) => b[0].length - a[0].length)) { if (w.length < 3) continue; t = t.replace(new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), "_____"); } return t; };
/** Text broken into lines of at most `n` characters, at most `max` lines (the last one ends in … if cut). Pure. */
export function wrapLines(s, n, max = 99) {
  const out = []; let l = "";
  for (const w of String(s).split(/\s+/).filter(Boolean)) { if (l && (l + " " + w).length > n) { out.push(l); l = w; } else l = l ? `${l} ${w}` : w; }
  if (l) out.push(l);
  if (out.length > max) { const kept = out.slice(0, max); kept[max - 1] = `${kept[max - 1].replace(/[.,;:]$/, "").slice(0, n - 1)}…`; return kept; }
  return out;
}
const SYMBOLS = ["M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z", "M12 3a9 9 0 1 0 9 9M12 7v5l3 3", "M4 19l5-6 4 4 7-9", "M12 2a7 7 0 0 1 4 12.7V18H8v-3.3A7 7 0 0 1 12 2zM9 21h6", "M3 12h4l3-8 4 16 3-8h4", "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"];
/** The poster as an SVG picture. `light` is the print-friendly paper version; `hide` swaps the key words for blanks. Pure. */
export function posterSvg(p, { light = false, hide = false } = {}) {
  const W = 1200, cols = 3, pw = 360, gap = 30, x0 = 30, y0 = 220, rows = Math.ceil(p.panels.length / cols), kRows = Math.ceil(p.terms.length / 2), kh = 66;
  const ph = Math.max(210, 130 + 26 * Math.max(1, ...p.panels.map((pn) => wrapLines(hide ? blankTerms(pn.text, p.terms) : pn.text, 31, 8).length)));
  const H = y0 + rows * (ph + gap) + 70 + kRows * kh + 70;
  const C = light ? { bg: "#fbfaff", ink: "#1b1a33", sub: "#55557a", term: "#7a4b00", foot: "#66668a", fill: 0.1, line: 0.6 } : { bg: "#0c0b12", ink: "#f4f4f8", sub: "#b4b4c8", term: "#ffc002", foot: "#8a8aa0", fill: 0.18, line: 0.5 };
  const e = (x) => esc(x).replace(/'/g, "&#39;");
  const cap = (g, i) => (light ? ["#3a35d6", "#b42a9f", "#c23a2e", "#12755f", "#6a2bcc"][i % 5] : g[1]);
  const panel = (pn, i) => { const x = x0 + (i % cols) * (pw + gap), y = y0 + Math.floor(i / cols) * (ph + gap), [a, b] = GRADS[i % GRADS.length], txt = hide ? blankTerms(pn.text, p.terms) : pn.text;
    return `<g transform="translate(${x} ${y})"><rect width="${pw}" height="${ph}" rx="26" fill="url(#pg${i % GRADS.length})" opacity="${C.fill}"/><rect width="${pw}" height="${ph}" rx="26" fill="none" stroke="${a}" stroke-opacity="${C.line}" stroke-width="2"/>
      <circle cx="46" cy="50" r="26" fill="${a}"/><text x="46" y="58" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${i + 1}</text>
      <g transform="translate(${pw - 76} 22) scale(2)" fill="none" stroke="${cap(GRADS[i % GRADS.length], i)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${SYMBOLS[i % SYMBOLS.length]}"/></g>
      <text x="86" y="58" font-size="19" font-weight="700" fill="${cap(GRADS[i % GRADS.length], i)}">${e(pn.cap.slice(0, 24))}</text>
      ${wrapLines(txt, 31, 8).map((l, k) => `<text x="26" y="${112 + k * 26}" font-size="19" fill="${C.ink}">${e(l)}</text>`).join("")}</g>`; };
  const ty = y0 + rows * (ph + gap) + 10;
  const kw = (t, i) => { const d = words(t[1], 16), x = 30 + (i % 2) * 580, y = ty + 74 + Math.floor(i / 2) * kh, head = hide ? "_____" : t[0].slice(0, 30);
    return `<text x="${x}" y="${y}" font-size="17" fill="${C.ink}"><tspan font-weight="800" fill="${C.term}">${e(head)}</tspan>${wrapLines(d, 58, 2).map((l, k) => `<tspan x="${x}" dy="${k ? 22 : 24}" fill="${C.sub}">${e(l)}</tspan>`).join("")}</text>`; };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Geist, system-ui, sans-serif"><defs>${GRADS.map(([a, b], i) => `<linearGradient id="pg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("")}<linearGradient id="pgt" x1="0" x2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="${light ? "#8b3dff" : "#f055dd"}"/><stop offset=".7" stop-color="${light ? "#c02eb0" : "#ff5600"}"/><stop offset="1" stop-color="${light ? "#d6336c" : "#ffc002"}"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="${C.bg}"/>${light ? "" : `<circle cx="${W - 120}" cy="80" r="260" fill="#4641ff" opacity=".18"/><circle cx="80" cy="${H - 60}" r="240" fill="#f055dd" opacity=".14"/>`}
    <text x="30" y="70" font-size="18" font-weight="600" fill="${C.sub}" letter-spacing="2">${e((p.from || "GRADIFY STORY POSTER").toUpperCase().slice(0, 60))}</text>
    ${wrapLines(p.title, 38, 2).map((l, k) => `<text x="30" y="${130 + k * 52}" font-size="48" font-weight="800" fill="url(#pgt)">${e(l)}</text>`).join("")}
    ${p.panels.map(panel).join("")}
    ${p.terms.length ? `<text x="30" y="${ty + 30}" font-size="22" font-weight="800" fill="${C.ink}">${hide ? "Key words: what are they?" : "Key words"}</text>${p.terms.map(kw).join("")}` : ""}
    <text x="${W - 30}" y="${H - 24}" text-anchor="end" font-size="14" fill="${C.foot}">getgradify.com</text></svg>`;
}
async function poster(view, ctx) {
  view.innerHTML = `<div class="tl">${head("Learn", "Story posters", "Your topic told as a picture story, panel by panel, with its key words. Switch on <b>Hide the key words</b> to test yourself: tap a gap to reveal it. Download it as a picture to print or set as a wallpaper.")}<div class="tl-pickbox"></div><div class="tl-out"></div></div>`;
  await mountPicker(view.querySelector(".tl-pickbox"), { label: "Make the poster", onPick: async (m) => {
    if (!(await useTool("poster", m.title, ctx))) return;
    const p = posterOf(m), out = view.querySelector(".tl-out");
    out.innerHTML = `<div class="tl-bar"><label class="tl-sel"><input type="checkbox" data-cloze> Hide the key words</label><button type="button" class="btn btn-ghost lg btn-sm" data-reveal hidden><span>Reveal all</span></button><label class="tl-sel"><input type="checkbox" data-light> Paper-friendly colours</label><button type="button" class="btn btn-light lg btn-sm" data-png><span>Download picture</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-svg><span>Download SVG</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-print><span>Print</span></button></div>
      <article class="ps panel glass"><span class="tl-k">${esc(p.from || "")}</span><h2 class="ps-title">${esc(p.title)}</h2><div class="ps-grid">${p.panels.map((pn, i) => `<section class="ps-panel" style="--a:${GRADS[i % GRADS.length][0]};--b:${GRADS[i % GRADS.length][1]}"><span class="ps-n">${i + 1}</span><svg viewBox="0 0 24 24" class="ps-sym" aria-hidden="true"><path d="${SYMBOLS[i % SYMBOLS.length]}"/></svg><h3>${esc(pn.cap)}</h3><p data-text="${esc(pn.text)}">${esc(pn.text)}</p></section>`).join("")}</div>
      ${p.terms.length ? `<div class="ps-terms"><h3>Key words</h3><dl>${p.terms.map(([t, d]) => `<div><dt data-t="${esc(t)}">${esc(t)}</dt><dd>${esc(words(d, 14))}</dd></div>`).join("")}</dl></div>` : ""}</article>`;
    const reveal = out.querySelector("[data-reveal]"), opts = () => ({ hide: out.querySelector("[data-cloze]").checked, light: out.querySelector("[data-light]").checked });
    const tally = () => { const all = out.querySelectorAll(".ps-gap"), n = out.querySelectorAll(".ps-gap.shown").length; reveal.hidden = !all.length; reveal.querySelector("span").textContent = n === all.length ? "Hide them again" : `Reveal all (${all.length - n} hidden)`; };
    out.querySelector("[data-cloze]").addEventListener("change", (e) => {
      out.querySelectorAll(".ps-panel p").forEach((el) => { el.innerHTML = e.target.checked ? hideTerms(el.dataset.text, p.terms) : esc(el.dataset.text); });
      out.querySelectorAll(".ps-terms dt").forEach((el) => { el.innerHTML = e.target.checked ? `<button type="button" class="ps-gap" data-w="${esc(el.dataset.t)}">${esc(el.dataset.t)}</button>` : esc(el.dataset.t); });
      out.querySelector(".ps").classList.toggle("cloze", e.target.checked);
      e.target.checked ? tally() : (reveal.hidden = true);
    });
    out.addEventListener("click", (e) => { const g = e.target.closest(".ps-gap"); if (g) { g.classList.toggle("shown"); tally(); } });
    reveal.addEventListener("click", () => { const all = [...out.querySelectorAll(".ps-gap")], on = !all.every((g) => g.classList.contains("shown")); all.forEach((g) => g.classList.toggle("shown", on)); tally(); });
    const svg = () => posterSvg(p, opts());
    out.querySelector("[data-svg]").addEventListener("click", () => download(`${slug(p.title)}-poster${opts().hide ? "-test" : ""}.svg`, new Blob([svg()], { type: "image/svg+xml" })));
    out.querySelector("[data-png]").addEventListener("click", async () => {
      const s = svg(), img = new Image(), [, w, h] = s.match(/viewBox="0 0 (\d+) (\d+)"/);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`; await img.decode();
      const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((b) => download(`${slug(p.title)}-poster${opts().hide ? "-test" : ""}.png`, b), "image/png");
    });
    out.querySelector("[data-print]").addEventListener("click", () => printHtml(p.title, `<div class="pr-poster">${posterSvg(p, { ...opts(), light: true })}</div>`));
  } });
}

// ======================= Dictionary and thesaurus =======================
let dict = null;
/** Every key term on Gradify, from every lesson's notes: [{ term, def, course, slug, page, lesson, title }] */
async function loadDictionary(slugs, onProgress) {
  const cat = await catalogue();
  dict ||= new Map();
  for (const c of cat.filter((x) => slugs.includes(x.slug))) {
    if (dict.has(c.slug)) continue;
    const rows = [];
    for (const u of c.units) {
      const ls = await loadUnit(c.slug, u.id).catch(() => []);
      for (const L of ls) for (const [t, d] of L.terms || []) {
        const l = u.lessons.find((x) => x.title === L.title);
        rows.push({ term: plain(t), def: plain(d), course: c.name, slug: c.slug, href: c.page && l ? `${c.page}#/lesson/${l.id}` : "", lesson: L.title });
      }
      onProgress?.(c.name, u.title);
    }
    dict.set(c.slug, rows);
  }
  return slugs.flatMap((s) => dict.get(s) || []);
}
/** Dictionary entries matching a query: exact term first, then terms starting with it, then definitions containing it. Pure. */
const fold = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
const stem = (w) => fold(w).replace(/ies$/, "y").replace(/([sxz]|[cs]h)es$/, "$1").replace(/([^s])s$/, "$1");
export function lookup(rows, q, limit = 60) {
  const k = fold(q.trim()).replace(/\s+/g, " "); if (!k) return [];
  const toks = k.split(" ").filter((x) => x.length > 1), sk = stem(k);
  const score = (r) => {
    const t = fold(r.term), d = fold(r.def);
    if (t === k) return 0;
    if (t.startsWith(k) || stem(t) === sk) return 1;
    if (t.includes(k) || (toks.length > 1 && toks.every((x) => t.includes(x)))) return 2;
    if (d.includes(k)) return 3;
    return toks.length > 1 && toks.every((x) => t.includes(x) || d.includes(x)) ? 4 : 9;
  };
  return rows.map((r) => [score(r), r]).filter(([n]) => n < 9).sort((a, b) => a[0] - b[0] || a[1].term.length - b[1].term.length).slice(0, limit).map(([, r]) => r);
}
const editDistance = (a, b) => { if (Math.abs(a.length - b.length) > 3) return 9; const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
/** Terms close to a misspelt query ("mitocondria" → "mitochondria"), nearest first. Pure. */
export function didYouMean(rows, q, n = 3) {
  const k = fold(q.trim()); if (k.length < 4) return [];
  const max = k.length > 8 ? 3 : 2, seen = new Map();
  for (const r of rows) { const t = fold(r.term); if (seen.has(t)) continue; const d = Math.min(editDistance(k, t), ...t.split(/\s+/).filter((w) => w.length > 3).map((w) => editDistance(k, w))); if (d <= max) seen.set(t, [d, r.term]); }
  return [...seen.values()].sort((a, b) => a[0] - b[0] || a[1].length - b[1].length).slice(0, n).map((x) => x[1]);
}
async function dictionary(view) {
  const cat = await catalogue();
  view.innerHTML = `<div class="tl">${head("Learn", "Dictionaries and thesaurus", "Every key term defined in Gradify's lessons, as a dictionary for each subject, with a link to the lesson it comes from. The thesaurus finds other words for the word you're writing, from the free Datamuse word database.")}
    <div class="seg-chips" role="tablist"><button type="button" class="chip" data-tab="dict" aria-pressed="true">Dictionary</button><button type="button" class="chip" data-tab="thes" aria-pressed="false">Thesaurus</button></div>
    <section data-p="dict" class="panel glass tp"><div class="tl-search"><input type="search" placeholder="Look up a term: osmosis, consideration, mitosis…" aria-label="Look up a term"><select aria-label="Subject"><option value="">Every subject</option>${cat.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join("")}</select></div>
      <p class="sub dc-msg" aria-live="polite"></p><dl class="dc-list"></dl><div class="dc-az"></div></section>
    <section data-p="thes" class="panel glass tp" hidden><div class="tl-search"><input type="search" placeholder="A word you're writing: important, show, increase…" aria-label="Word" data-tw><button type="button" class="btn btn-primary lg btn-sm" data-tgo><span>Find words</span></button></div><div class="th-out" aria-live="polite"></div></section></div>`;
  view.querySelector(".seg-chips").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (!b) return; view.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); view.querySelectorAll("[data-p]").forEach((p) => { p.hidden = p.dataset.p !== b.dataset.tab; }); });
  const input = view.querySelector('[data-p="dict"] input'), sel = view.querySelector('[data-p="dict"] select'), msg = view.querySelector(".dc-msg"), list = view.querySelector(".dc-list"), az = view.querySelector(".dc-az");
  let rows = [], timer = 0;
  let shown = [];
  const mark = (t, q) => { const x = esc(t), k = esc(q.trim()); if (!k) return x; const at = x.toLowerCase().indexOf(k.toLowerCase()); return at < 0 ? x : `${x.slice(0, at)}<mark>${x.slice(at, at + k.length)}</mark>${x.slice(at + k.length)}`; };
  const entry = (r, i, q = "") => `<div class="dc-e"><dt>${mark(r.term, q)}</dt><dd>${esc(r.def)}<small>${esc(r.course)} · ${r.href ? `<a href="${esc(r.href)}">${esc(r.lesson)}</a>` : esc(r.lesson)}</small><button type="button" class="tl-mini dc-keep" data-keep="${i}" aria-label="Save ${esc(r.term)} as a flashcard">+ Flashcard</button></dd></div>`;
  const paint = (hits, q = "") => { shown = hits; list.innerHTML = hits.map((r, i) => entry(r, i, q)).join(""); };
  const show = () => {
    const q = input.value.trim();
    if (!q) {
      // a subject chosen and nothing typed: browse it A to Z
      if (sel.value && rows.length) { const letters = [...new Set(rows.map((r) => r.term[0]?.toUpperCase()).filter((x) => /[A-Z]/.test(x)))].sort(); az.innerHTML = letters.map((l) => `<button type="button" class="tl-mini" data-l="${l}">${l}</button>`).join(""); shown = []; list.innerHTML = ""; msg.textContent = `${rows.length.toLocaleString("en-GB")} terms in ${sel.selectedOptions[0].textContent}. Pick a letter or type a term.`; }
      else { list.innerHTML = ""; az.innerHTML = ""; msg.textContent = "Type a term to look it up, or choose a subject to browse it A to Z."; }
      return;
    }
    az.innerHTML = "";
    const hits = lookup(rows, q);
    paint(hits, q);
    if (hits.length) msg.textContent = `${hits.length === 60 ? "The first 60" : hits.length} ${hits.length === 1 ? "entry" : "entries"}`;
    else { const alt = didYouMean(rows, q); msg.innerHTML = `No term matches "${esc(q)}" yet.${alt.length ? ` Did you mean ${alt.map((a) => `<button type="button" class="tl-mini" data-try="${esc(a)}">${esc(a)}</button>`).join(" ")}?` : ""}`; }
  };
  msg.addEventListener("click", (e) => { const b = e.target.closest("[data-try]"); if (b) { input.value = b.dataset.try; show(); } });
  list.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-keep]"); if (!b) return; const r = shown[+b.dataset.keep]; if (!r) return;
    await keepCards("Saved from the dictionary", [[r.term, r.def, "::"]]); b.disabled = true; b.textContent = "✓ Saved"; toast("Saved to your flashcards: Saved from the dictionary.");
  });
  az.addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (!b) return; const hits = rows.filter((r) => r.term[0]?.toUpperCase() === b.dataset.l).sort((a, c) => a.term.localeCompare(c.term)); paint(hits); });
  const load = async () => {
    const slugs = sel.value ? [sel.value] : cat.map((c) => c.slug);
    msg.textContent = "Gathering the terms…";
    rows = await loadDictionary(slugs, (c) => { msg.textContent = `Gathering the terms… ${c}`; });
    // the same term in the same subject, said twice, is one entry
    const seen = new Set(); rows = rows.filter((r) => { const k = `${r.slug}|${r.term.toLowerCase()}`; if (seen.has(k)) return false; seen.add(k); return true; });
    msg.textContent = `${rows.length.toLocaleString("en-GB")} terms.`; show();
  };
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(show, 150); });
  sel.addEventListener("change", load);
  sel.value = (() => { try { return localStorage.getItem("gradify.dict.course") || ""; } catch { return ""; } })() || cat[1]?.slug || "";
  sel.addEventListener("change", () => { try { localStorage.setItem("gradify.dict.course", sel.value); } catch { /* fine */ } });
  load();
  // the thesaurus
  const tw = view.querySelector("[data-tw]"), tout = view.querySelector(".th-out");
  const thes = async () => {
    const w = tw.value.trim().toLowerCase(); if (!w) return;
    tout.innerHTML = `<p class="sub">Looking…</p>`;
    try {
      const get = (q) => fetch(`https://api.datamuse.com/words?${q}&max=24`).then((r) => r.json());
      const [syn, like, opp] = await Promise.all([get(`rel_syn=${encodeURIComponent(w)}`), get(`ml=${encodeURIComponent(w)}`), get(`rel_ant=${encodeURIComponent(w)}`)]);
      const chips = (a) => a.map((x) => `<button type="button" class="tl-mini" data-w="${esc(x.word)}">${esc(x.word)}</button>`).join(" ");
      const likeOnly = like.filter((x) => !syn.some((s) => s.word === x.word)).slice(0, 18);
      tout.innerHTML = syn.length || likeOnly.length ? `${syn.length ? `<h3>Synonyms</h3><p>${chips(syn)}</p>` : ""}${likeOnly.length ? `<h3>Words with a similar meaning</h3><p>${chips(likeOnly)}</p>` : ""}${opp.length ? `<h3>Opposites</h3><p>${chips(opp)}</p>` : ""}<p><button type="button" class="btn btn-light lg btn-sm" data-define="${esc(w)}"><span>Look up “${esc(w)}” in the dictionary</span></button></p><p class="sub">Tap a word to find words like it. Words from <a href="https://www.datamuse.com/api/" rel="noopener">Datamuse</a>.</p>` : `<p class="sub">No other words found for "${esc(w)}". Check the spelling.</p>`;
    } catch { tout.innerHTML = `<p class="sub">The thesaurus needs an internet connection. Try again when you're online.</p>`; }
  };
  view.querySelector("[data-tgo]").addEventListener("click", thes);
  tw.addEventListener("keydown", (e) => { if (e.key === "Enter") thes(); });
  tout.addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]"); if (b) { tw.value = b.dataset.w; thes(); return; }
    const d = e.target.closest("[data-define]"); if (d) { view.querySelector('[data-tab="dict"]').click(); input.value = d.dataset.define; sel.value = ""; load(); }
  });
}

// ======================= Key-terms sheets and downloads =======================
function printHtml(title, body) {
  const w = window.open("", "_blank");
  if (!w) { toast("Allow pop-ups for Gradify to print, then try again.", { tone: "warn" }); return; }
  w.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
    body{font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#111;margin:28px;} h1{font-size:24px;margin:0 0 2px} .from{color:#666;margin:0 0 16px;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
    table{width:100%;border-collapse:collapse} th,td{border:1px solid #ccc;padding:7px 9px;text-align:left;vertical-align:top} th{background:#f3f3f7} td:first-child{font-weight:700;width:30%}
    .blank td:last-child{height:38px} h2{font-size:16px;margin:18px 0 6px} ol li{margin:4px 0} .pr-poster svg{width:100%;height:auto} footer{margin-top:18px;color:#888;font-size:11px}
    thead{display:table-header-group} tr{break-inside:avoid} .tick td.tk,.tick th:last-child{width:9%;text-align:center} .tick td.tk::after{content:'';display:inline-block;width:16px;height:16px;border:1.5px solid #555;border-radius:3px;vertical-align:middle} .reverse td:first-child{width:34%}
    @media print{body{margin:12mm}}</style></head><body>${body}<footer>getgradify.com</footer><script>setTimeout(()=>print(),300)<\/script></body></html>`);
  w.document.close();
}
/** A key-terms sheet as printable HTML: every term and definition, or with the definitions left blank to fill in. Pure. */
export function sheetHtml(m, { blank = false, reverse = false, tick = false, sort = false } = {}) {
  let terms = m.terms.length ? m.terms : m.cards.slice(0, 30);
  if (sort) terms = [...terms].sort((a, b) => String(a[0]).localeCompare(String(b[0]), "en", { sensitivity: "base" }));
  const head = reverse ? ["Write the term", "Definition"] : ["Term", blank ? "Write the definition" : "Definition"];
  const cls = [blank || reverse ? "blank" : "", tick ? "tick" : ""].filter(Boolean).join(" ");
  const cell = (t, d) => reverse ? [`<td></td>`, `<td>${esc(d)}</td>`] : [`<td>${esc(t)}</td>`, `<td>${blank ? "" : esc(d)}</td>`];
  return `<h1>${esc(m.title)}: key terms</h1><p class="from">${esc(m.from || "")}</p><table class="${cls}"><thead><tr><th>${head[0]}</th><th>${head[1]}</th>${tick ? "<th>Got it</th>" : ""}</tr></thead><tbody>${terms.map(([t, d]) => `<tr>${cell(t, d).join("")}${tick ? '<td class="tk"></td>' : ""}</tr>`).join("")}</tbody></table>`;
}
function notesHtml(m) { return `<h1>${esc(m.title)}</h1><p class="from">${esc(m.from || "")}</p>${m.sections.map((s) => `<h2>${esc(s.h)}</h2><ul>${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`).join("")}${m.terms.length ? sheetHtml(m).replace(/<h1>.*?<\/p>/, "<h2>Key terms</h2>") : ""}`; }
function quizHtml(m) { const qs = [...m.mcq.map((x) => ({ q: x.q, a: x.right, opts: shuffle([x.right, ...x.wrong]) })), ...m.cards.map(([q, a]) => ({ q, a }))].slice(0, 25); return `<h1>${esc(m.title)}: practice questions</h1><p class="from">${esc(m.from || "")}</p><ol>${qs.map((x) => `<li>${esc(x.q)}${x.opts ? `<br>${x.opts.map((o, i) => `${"ABCD"[i]}. ${esc(o)}`).join(" &nbsp; ")}` : "<br><br>"}</li>`).join("")}</ol><h2>Answers</h2><ol>${qs.map((x) => `<li>${esc(x.a)}</li>`).join("")}</ol>`; }
const csv = (rows) => rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
async function sheets(view, ctx) {
  const which = location.hash.includes("downloads") ? "downloads" : "sheets";
  view.innerHTML = `<div class="tl">${head("Learn", which === "sheets" ? "Key-terms sheets" : "Downloadable resources", which === "sheets" ? "A key-terms sheet for any lesson, unit, deck or notes, ready to print: with the definitions, or with them left blank to test yourself." : "Everything for a lesson or unit, to download and print: the notes, a key-terms sheet, a blank sheet to fill in, practice questions with answers, a story poster and the flashcards for Anki or a spreadsheet.")}<div class="tl-pickbox"></div><div class="tl-out"></div></div>`;
  await mountPicker(view.querySelector(".tl-pickbox"), { label: "Get the resources", onPick: async (m) => {
    if (!(await useTool("sheets", m.title, ctx))) return;
    const out = view.querySelector(".tl-out"), n = m.terms.length || Math.min(30, m.cards.length);
    out.innerHTML = `<div class="dl-grid">
      ${[["sheet", "Key-terms sheet", `${n} terms with definitions`, "Print"], ["blank", "Blank key-terms sheet", "Definitions left blank, to test yourself", "Print"], ["reverse", "Name-the-term sheet", "Definitions given, you write the term", "Print"], ...(which === "downloads" ? [["notes", "Revision notes", `${m.sections.length} sections, tidy and printable`, "Print"], ["quiz", "Practice questions", `${Math.min(25, m.mcq.length + m.cards.length)} questions, answers at the back`, "Print"], ["poster", "Story poster", "The topic as a picture story", "Download"], ["anki", "Flashcards for Anki", `${m.cards.length + m.terms.length} cards, tab-separated`, "Download"], ["csv", "Key terms as a spreadsheet", "CSV for Excel, Numbers or Sheets", "Download"]] : [])]
        .map(([k, t, d, a]) => `<article class="panel glass dl-item"><b>${t}</b><span class="sub">${d}</span><button type="button" class="btn btn-light lg btn-sm" data-dl="${k}"><span>${a}</span></button></article>`).join("")}</div>
      <div class="tl-bar"><label class="tl-sel"><input type="checkbox" data-sort> A to Z order</label><label class="tl-sel"><input type="checkbox" data-tick> Add a "Got it" tick column</label></div>
      ${which === "sheets" ? `<div class="panel glass ks-preview">${sheetHtml(m)}</div>` : ""}`;
    const o = () => ({ sort: out.querySelector("[data-sort]").checked, tick: out.querySelector("[data-tick]").checked });
    const prev = () => { const el = out.querySelector(".ks-preview"); if (el) el.innerHTML = sheetHtml(m, o()); };
    out.querySelectorAll(".tl-bar input").forEach((x) => x.addEventListener("change", prev));
    out.addEventListener("click", (e) => {
      const k = e.target.closest("[data-dl]")?.dataset.dl; if (!k) return;
      if (k === "sheet") printHtml(`${m.title}: key terms`, sheetHtml(m, o()));
      if (k === "blank") printHtml(`${m.title}: key terms`, sheetHtml(m, { ...o(), blank: true }));
      if (k === "reverse") printHtml(`${m.title}: key terms`, sheetHtml(m, { ...o(), reverse: true }));
      if (k === "notes") printHtml(m.title, notesHtml(m));
      if (k === "quiz") printHtml(`${m.title}: questions`, quizHtml(m));
      if (k === "poster") download(`${slug(m.title)}-poster.svg`, new Blob([posterSvg(posterOf(m))], { type: "image/svg+xml" }));
      if (k === "anki") download(`${slug(m.title)}-anki.txt`, new Blob([[...m.cards, ...m.terms].map(([q, a]) => `${q.replace(/\t/g, " ")}\t${a.replace(/\t/g, " ")}`).join("\n")], { type: "text/plain" }));
      if (k === "csv") download(`${slug(m.title)}-key-terms.csv`, new Blob([csv([["Term", "Definition"], ...(m.terms.length ? m.terms : m.cards)])], { type: "text/csv" }));
    });
  } });
}

export const LEARN_TOOLS = { explain, podcast, audio, poster, dictionary, sheets, downloads: sheets };
export { loadIndex };
