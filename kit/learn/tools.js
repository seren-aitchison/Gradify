// The classroom toolkit, made for a whiteboard: timer and stopwatch, random picker, group maker, noise meter,
// directions, think pair share, today, music and big ideas. Everything runs on this device; the microphone is only
// measured for volume (nothing is recorded or sent). Each tool returns a function that stops it.
import { esc } from "../core/text.js";
import { fmtClock, makeGroups, parseAvoid } from "./rules.js";
import { avatarSvg } from "./avatar.js";

export const TOOLS = [["timer", "Timer", "⏲️"], ["random", "Random", "🎲"], ["groups", "Group maker", "👥"], ["noise", "Noise meter", "📣"], ["directions", "Directions", "🪜"], ["share", "Think Pair Share", "💬"], ["today", "Today", "☀️"], ["music", "Music", "🎵"], ["ideas", "Big Ideas", "💡"]];

export const PROMPTS = ["What's one thing you learned today that surprised you?", "How would you explain today's lesson to someone younger?", "When did you find something hard and keep going?", "What's a question you still have?", "If you could change one rule in a game, what and why?", "What could you do to help someone who is stuck?", "What do you think will happen next, and why?", "Which way of solving it would you choose? Why?"];

/** Big Ideas: short animated stories about how we learn and treat each other, with questions to talk about. */
export const IDEAS = [
  { id: "growth", name: "Growth mindset", scenes: ["Pip tried to juggle three balls. All three hit the floor.", "“I can't do it,” said Pip. “Yet,” said Mo.", "Pip practised with one ball. Then two.", "A week later, three balls were in the air. Sometimes.", "Your brain gets better at what you practise."], ask: ["What can't you do yet?", "What helped you get better at something before?"] },
  { id: "empathy", name: "Empathy", scenes: ["Mo was very quiet at lunch.", "Pip nearly asked, “Why are you so grumpy?”", "Instead Pip looked: droopy ears, untouched sandwich.", "“Do you want company?” Pip asked. Mo nodded.", "Noticing how someone feels is a way of looking after them."], ask: ["How can you tell how a friend is feeling?", "What helps you when you're upset?"] },
  { id: "perseverance", name: "Perseverance", scenes: ["The tower fell for the fourth time.", "Pip wanted to kick it.", "Mo said, “Let's find out why it falls.”", "They made the bottom wider.", "Trying again works best when you try something different."], ask: ["When did a second try go better?", "Who can you ask when you're stuck?"] },
  { id: "gratitude", name: "Gratitude", scenes: ["It rained all day. Playtime was indoors.", "Pip made a list of everything that was wrong.", "Mo made a list of three things that were good.", "Pip read it: a dry coat, a new pen, Mo.", "Looking for good things helps us notice them."], ask: ["Name three good things from this week.", "Who could you thank today?"] },
  { id: "mindfulness", name: "Mindfulness", scenes: ["Pip's thoughts were zooming like bees.", "“Breathe with me,” said Mo.", "In for four… hold… out for four.", "The bees slowed down.", "A few slow breaths can help you start again."], ask: ["When do your thoughts buzz?", "Try three slow breaths. What changed?"] },
];

const big = (s) => `<div class="ln-big">${s}</div>`;
const btns = (list) => `<div class="ln-row ln-center">${list.map(([a, l, p]) => `<button type="button" class="btn ${p ? "btn-primary" : "btn-ghost"}" data-t="${a}">${l}</button>`).join("")}</div>`;

let ctx_ = null;
const audio = () => (ctx_ ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)());
function tone(freq, at, len, gain = 0.08, type = "sine") {
  const a = audio(), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(gain, at + Math.min(0.4, len / 4)); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g).connect(a.destination); o.start(at); o.stop(at + len + 0.05);
}

/** @param o { names, students, theme, settings, save(patch) } */
export function mountTool(el, id, o = {}) {
  const names = o.names || [], settings = o.settings || {};
  const timers = new Set(); let stop = () => {};
  const every = (ms, f) => { const t = setInterval(f, ms); timers.add(t); return t; };
  const clear = () => { timers.forEach(clearInterval); timers.clear(); };
  const on = (map) => { el.onclick = (e) => { const b = e.target.closest("[data-t]"); if (b) map[b.dataset.t]?.(b); }; };
  const $ = (s) => el.querySelector(s);

  if (id === "timer") {
    let left = 300, watch = false, run = false, start = 0, base = 0;
    const value = () => (watch ? base + (run ? (Date.now() - start) / 1000 : 0) : Math.max(0, base - (run ? (Date.now() - start) / 1000 : 0)));
    base = left;
    const paint = () => { const v = value(); $("[data-clock]").textContent = fmtClock(watch ? v : Math.ceil(v)); if (!watch && run && v <= 0) { run = false; base = 0; clear(); try { [0, 0.3, 0.6].forEach((d) => tone(880, audio().currentTime + d, 0.25, 0.2)); } catch { /* no sound */ } $("[data-say]").textContent = "Time's up."; } };
    const reset = () => { clear(); run = false; base = watch ? 0 : left; $("[data-say]").textContent = ""; paint(); };
    el.innerHTML = `${big('<span data-clock role="timer"></span>')}<p class="ln-center" role="status" data-say></p>
      ${btns([["go", "Start / pause", 1], ["reset", "Reset"], ["mode", "Timer / stopwatch"]])}${btns([["m1", "1 min"], ["m2", "2 min"], ["m5", "5 min"], ["m10", "10 min"], ["m15", "15 min"], ["m30", "30 min"]])}`;
    const map = { go: () => { if (run) { base = value(); run = false; clear(); } else if (watch || base > 0) { start = Date.now(); run = true; every(200, paint); } paint(); }, reset, mode: () => { watch = !watch; reset(); } };
    for (const m of [1, 2, 5, 10, 15, 30]) map[`m${m}`] = () => { watch = false; left = m * 60; reset(); };
    on(map); paint();
  } else if (id === "random") {
    el.innerHTML = `${big('<span data-av></span><span data-name>Ready?</span>')}${btns([["pick", "Pick someone", 1]])}`;
    let last = "";
    on({ pick: () => {
      if (!names.length) { $("[data-name]").textContent = "Add students first"; return; }
      clear(); let n = 0;
      const t = every(90, () => {
        const pool = names.length > 1 ? names.filter((x) => x !== last) : names, pick = pool[Math.floor(Math.random() * pool.length)];
        const s = o.students?.find((x) => x.nick === pick);
        $("[data-name]").textContent = pick; $("[data-av]").innerHTML = s ? avatarSvg(s.avatar, s.id, o.theme, 120) : "";
        if (++n > 16) { last = pick; clearInterval(t); }
      });
    } });
  } else if (id === "groups") {
    el.innerHTML = `<div class="ln-row ln-center"><label>Group size <input type="number" data-size min="2" max="12" value="2"></label></div>
      <label class="ln-field">Don't pair together (one set per line, e.g. Sam + Alex)<textarea data-avoid rows="2">${esc(settings.avoid || "")}</textarea></label>
      ${btns([["make", "Make groups", 1]])}<p class="ln-center" role="status" data-say></p><div class="ln-grid" data-out></div>`;
    on({ make: () => {
      const avoid = $("[data-avoid]").value; o.save?.({ avoid });
      const r = makeGroups(names, Number($("[data-size]").value), parseAvoid(avoid));
      $("[data-say]").textContent = !names.length ? "Add students first." : r.ok ? "" : "Those rules can't all be kept with this group size.";
      $("[data-out]").innerHTML = r.groups.map((g, i) => `<div class="ln-card"><h3>Group ${i + 1}</h3><p>${g.map(esc).join("<br>")}</p></div>`).join("");
    } });
  } else if (id === "noise") {
    el.innerHTML = `<div class="ln-noise" data-faces>${[0, 1, 2, 3, 4].map((i) => `<span>${avatarSvg({}, `noise${i}`, o.theme, 90)}</span>`).join("")}</div>
      <meter data-level min="0" max="100" low="35" high="65" optimum="10" value="0" aria-label="Noise level"></meter><p class="ln-center" role="status" data-say>The microphone is measured, never recorded.</p>
      <div class="ln-row ln-center"><label>Sensitivity <input type="range" data-sens min="1" max="8" value="3"></label></div>${btns([["start", "Start listening", 1], ["end", "Stop"]])}`;
    let stream = null, raf = 0, dead = false;
    const end = () => { globalThis.cancelAnimationFrame?.(raf); stream?.getTracks().forEach((t) => t.stop()); stream = null; };
    on({ end, start: async () => {
      if (stream) return;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { $("[data-say]").textContent = "The microphone isn't available. Allow it in the browser to use the meter."; return; }
      if (dead) return end();
      const a = audio(), an = a.createAnalyser(), data = new Uint8Array(an.fftSize); a.createMediaStreamSource(stream).connect(an); await a.resume();
      let smooth = 0;
      const loop = () => {
        an.getByteTimeDomainData(data);
        const rms = Math.sqrt(data.reduce((s, v) => s + ((v - 128) / 128) ** 2, 0) / data.length);
        smooth = smooth * 0.85 + Math.min(100, rms * 100 * Number($("[data-sens]").value)) * 0.15;
        $("[data-level]").value = smooth; $("[data-faces]").style.setProperty("--n", (smooth / 100).toFixed(2));
        $("[data-say]").textContent = smooth > 65 ? "Too loud" : smooth > 35 ? "Getting louder" : "Lovely and calm";
        raf = requestAnimationFrame(loop);
      };
      loop();
    } });
    stop = () => { dead = true; end(); };
  } else if (id === "directions") {
    let steps = String(o.local?.directions || "Get your book out\nWrite today's date\nStart question 1"), i = 0;
    const edit = () => { el.innerHTML = `<label class="ln-field">One step per line<textarea data-steps rows="6">${esc(steps)}</textarea></label>${btns([["show", "Show", 1]])}`; };
    const show = () => {
      const list = steps.split("\n").map((s) => s.trim()).filter(Boolean);
      el.innerHTML = `<ol class="ln-steps">${list.map((s, n) => `<li ${n === i ? 'aria-current="step"' : ""}>${esc(s)}</li>`).join("")}</ol>${btns([["back", "Back"], ["next", "Next step", 1], ["edit", "Edit"]])}`;
    };
    on({ show: () => { steps = $("[data-steps]").value; i = 0; show(); }, next: () => { i++; show(); }, back: () => { i = Math.max(0, i - 1); show(); }, edit }); edit();
  } else if (id === "share") {
    let p = 0;
    el.innerHTML = `${big('<span data-q></span>')}<label class="ln-field">Or write your own<input data-own maxlength="200"></label><p class="ln-center" role="status" data-say></p>${btns([["next", "Another prompt"], ["own", "Use mine"], ["go", "Start: think, pair, share", 1]])}`;
    const q = (t) => { $("[data-q]").textContent = t; };
    q(PROMPTS[0]);
    on({ next: () => q(PROMPTS[++p % PROMPTS.length]), own: () => { if ($("[data-own]").value.trim()) q($("[data-own]").value.trim()); }, go: () => {
      clear(); const phases = [["Think", 60], ["Pair", 120], ["Share", 120]]; let n = 0, left = phases[0][1];
      const paint = () => { $("[data-say]").textContent = n < phases.length ? `${phases[n][0]}: ${fmtClock(left)}` : "All done."; };
      every(1000, () => { if (--left <= 0) { n++; if (n >= phases.length) clear(); else left = phases[n][1]; } paint(); }); paint();
    } });
  } else if (id === "today") {
    const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    const view = () => { el.innerHTML = `${big(esc(date))}<div class="ln-grid"><div class="ln-card"><h3>Announcements</h3><p class="ln-pre">${esc(settings.today || "Nothing yet.")}</p></div><div class="ln-card"><h3>This morning</h3><p class="ln-pre">${esc(settings.agenda || "Nothing yet.")}</p></div></div>${btns([["edit", "Edit"]])}`; };
    on({ edit: () => { el.innerHTML = `<label class="ln-field">Announcements<textarea data-a rows="4" maxlength="600">${esc(settings.today || "")}</textarea></label><label class="ln-field">Agenda<textarea data-g rows="4" maxlength="600">${esc(settings.agenda || "")}</textarea></label>${btns([["save", "Save", 1]])}`; },
      save: () => { Object.assign(settings, { today: $("[data-a]").value, agenda: $("[data-g]").value }); o.save?.({ today: settings.today, agenda: settings.agenda }); view(); } });
    view();
  } else if (id === "music") {
    el.innerHTML = `${big('<span data-now>Music</span>')}<p class="ln-center">Made on this device as it plays, so there are no adverts and nothing to download.</p>${btns([["focus", "Focus", 1], ["active", "Active"], ["off", "Stop"]])}`;
    let playing = 0;
    const off = () => { clear(); playing = 0; ctx_?.close(); ctx_ = null; };
    const play = async (kind) => {
      off(); const a = audio(); await a.resume(); playing = 1; let bar = 0, next = a.currentTime;
      const chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]], len = kind === "focus" ? 4 : 2;
      const fill = () => { while (playing && next < a.currentTime + 1.5) {
        const c = chords[bar % 4];
        if (kind === "focus") c.forEach((f) => tone(f, next, len + 0.5, 0.045));
        else for (let i = 0; i < 8; i++) { tone(c[[0, 1, 2, 1][i % 4]] * 2, next + i * 0.25, 0.22, 0.05, "triangle"); if (i % 2 === 0) tone(c[0] / 2, next + i * 0.25, 0.2, 0.1); }
        next += len; bar++;
      } };
      fill(); every(500, fill); $("[data-now]").textContent = kind === "focus" ? "Focus" : "Active";
    };
    on({ focus: () => play("focus"), active: () => play("active"), off: () => { off(); $("[data-now]").textContent = "Music"; } });
    stop = off;
  } else if (id === "ideas") {
    const list = () => { el.innerHTML = `<div class="ln-grid">${IDEAS.map((x) => `<button type="button" class="ln-card ln-pick" data-t="play" data-id="${x.id}">${avatarSvg({}, x.id, o.theme, 72)}<b>${esc(x.name)}</b></button>`).join("")}</div>`; };
    let idea = null, n = 0;
    const scene = () => {
      const end = n >= idea.scenes.length;
      el.innerHTML = end ? `<h3 class="ln-center">${esc(idea.name)}: talk about it</h3><ul class="ln-steps">${idea.ask.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>${btns([["list", "All ideas", 1]])}`
        : `<div class="ln-scene" data-n="${n}"><span class="ln-a">${avatarSvg({ colour: 0, body: 2 }, "pip", o.theme, 130)}</span><span class="ln-b">${avatarSvg({ colour: 2, body: 0 }, "mo", o.theme, 130)}</span></div>${big(esc(idea.scenes[n]))}${btns([["list", "All ideas"], ["next", "Next", 1]])}`;
    };
    on({ play: (b) => { idea = IDEAS.find((x) => x.id === b.dataset.id); n = 0; scene(); }, next: () => { n++; scene(); }, list }); list();
  }
  return () => { clear(); stop(); el.onclick = null; };
}
