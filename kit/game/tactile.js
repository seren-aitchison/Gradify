// The tactile side of the dots board (kit/game/dots-view.js): the study train's shared clock, the chime a dot makes,
// the focus curtain's ambient sound, and swipes on Today's rows. The clock and the scale are pure; the rest is the
// browser's own audio and pointer events, nothing loaded, nothing sent.

// ---------- study trains: one rhythm on the wall clock, so everyone on a train hits the bell together ----------
export const TRAINS = { "50/10": { focus: 50, rest: 10, name: "50/10 train" }, "25/5": { focus: 25, rest: 5, name: "25/5 train" } };
/** where a train is at a moment: { phase: "focus" | "break", left (ms to the next bell), bell (its time), cycle (ms),
 *  focus (minutes) }. Cycles start on the hour (and the half hour for 25/5) in local time, so every device agrees. */
export function trainState(key = "50/10", now = Date.now()) {
  const T = TRAINS[key] || TRAINS["50/10"], cycle = (T.focus + T.rest) * 60000;
  const d = new Date(now), hour = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()).getTime();
  const into = (now - hour) % cycle, start = now - into, focusEnd = start + T.focus * 60000;
  return now < focusEnd ? { phase: "focus", left: focusEnd - now, bell: focusEnd, cycle, focus: T.focus } : { phase: "break", left: start + cycle - now, bell: start + cycle, cycle, focus: T.focus };
}
export const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
/** study minutes as a Study hours value: the largest step at or under them (half an hour at least once there's any) */
export function hoursFor(minutes = 0, options = [[0.5], [1], [2], [3], [4], [5], [6], [7], [8]]) {
  if (minutes <= 0) return 0;
  const h = minutes / 60, steps = options.map(([v]) => v).sort((a, b) => a - b);
  return steps.filter((v) => v <= h + 1e-9).at(-1) ?? steps[0];
}

// ---------- the chime: a pentatonic note per dot, climbing while you log in one sitting ----------
export const PENTA = [0, 2, 4, 7, 9];   // C D E G A
/** the pitch of the nth dot in a run (0 on): up the scale, an octave at a time, from C5; capped two octaves up */
export const chimeHz = (n = 0) => { const k = Math.min(n, 10), semis = PENTA[k % 5] + 12 * Math.floor(k / 5); return 523.25 * 2 ** (semis / 12); };
let ctx = null;
const audio = () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; } catch { return null; } };
/** a soft bell (two sines, a quick attack, a long fall) and a tiny tap of haptics where the device has them */
export function chime(n = 0, { volume = 0.08 } = {}) {
  try { navigator.vibrate?.(n >= 4 ? [8, 40, 8] : 8); } catch { /* fine */ }
  const a = audio(); if (!a) return;
  const t = a.currentTime, hz = chimeHz(n), g = a.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
  g.connect(a.destination);
  for (const [mult, lvl] of [[1, 1], [2.01, 0.25]]) { const o = a.createOscillator(), og = a.createGain(); o.type = "sine"; o.frequency.value = hz * mult; og.gain.value = lvl; o.connect(og).connect(g); o.start(t); o.stop(t + 1.2); }
}

// ---------- ambient sound for the focus curtain: brown noise, or rain ----------
export const SOUNDS = { off: "Silence", brown: "Brown noise", rain: "Rain" };
export function ambient(kind = "brown", { volume = 0.18 } = {}) {
  const a = audio(); if (!a || kind === "off") return { stop() {} };
  const len = a.sampleRate * 4, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = kind === "brown" ? last * 3.2 : w * 0.5; }
  const src = a.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = a.createBiquadFilter(); f.type = kind === "rain" ? "bandpass" : "lowpass"; f.frequency.value = kind === "rain" ? 1400 : 600; f.Q.value = kind === "rain" ? 0.6 : 0.7;
  const g = a.createGain(); g.gain.setValueAtTime(0, a.currentTime); g.gain.linearRampToValueAtTime(volume, a.currentTime + 1.5);
  src.connect(f).connect(g).connect(a.destination); src.start();
  return { stop() { try { g.gain.linearRampToValueAtTime(0, a.currentTime + 0.6); src.stop(a.currentTime + 0.7); } catch { /* gone */ } } };
}

// ---------- swipes on Today's rows ----------
/** what a horizontal drag of dx on a row w wide means: "full" past 45% right, "floor" from 18%, "later" past 22% left */
export function swipeIntent(dx = 0, w = 300) {
  const f = dx / Math.max(1, w);
  return f >= 0.45 ? "full" : f >= 0.18 ? "floor" : f <= -0.22 ? "later" : null;
}
/** follow a pointer across rows in root that match sel; onSwipe(row, intent). Vertical scrolling is left alone. */
export function bindSwipes(root, sel, onSwipe) {
  let row = null, x0 = 0, y0 = 0, dx = 0, on = false, id = null;
  const reset = () => { if (row) { row.style.removeProperty("--sx"); row.classList.remove("swiping"); delete row.dataset.intent; } row = null; on = false; dx = 0; id = null; };
  root.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const r = e.target.closest(sel); if (!r || e.target.closest("button, a, input, select, textarea")) return;
    row = r; x0 = e.clientX; y0 = e.clientY; id = e.pointerId; on = false;
  });
  root.addEventListener("pointermove", (e) => {
    if (!row || e.pointerId !== id) return;
    const mx = e.clientX - x0, my = e.clientY - y0;
    if (!on) { if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) return reset(); if (Math.abs(mx) < 10) return; on = true; row.classList.add("swiping"); try { row.setPointerCapture(id); } catch { /* fine */ } }
    dx = mx; row.style.setProperty("--sx", `${dx}px`);
    const it = swipeIntent(dx, row.offsetWidth); if (it) row.dataset.intent = it; else delete row.dataset.intent;
  });
  const end = (e) => { if (!row || e.pointerId !== id) return; const r = row, it = on ? swipeIntent(dx, r.offsetWidth) : null; if (on) e.preventDefault(); reset(); if (it) onSwipe(r, it); };
  root.addEventListener("pointerup", end); root.addEventListener("pointercancel", reset);
  // a swipe shouldn't also count as a click on the row
  root.addEventListener("click", (e) => { if (e.target.closest(sel)?.dataset.swiped) { e.stopPropagation(); e.preventDefault(); delete e.target.closest(sel).dataset.swiped; } }, true);
}

// ---------- the dot loupe: press and hold on a dense grid, then slide; a bubble magnifies the dots under your finger ----------
/** root: the element to listen on; sel: the grid (".dt-sgrid"); cells carry data-dayview. label(day, cell) → text. While
 *  the loupe is up the page doesn't scroll, each new day gives a tiny haptic tick, and letting go opens nothing. */
export function bindLoupe(root, sel, { label = (d) => d, hold = 320, span = 4 } = {}) {
  let timer = null, on = false, bubble = null, cur = null, x0 = 0, y0 = 0, id = null, swallow = false;
  const cellAt = (x, y) => { const e = document.elementFromPoint(x, y)?.closest?.("[data-dayview]"); return e && e.closest(sel) ? e : null; };
  const draw = (x, y) => {
    const c = cellAt(x, y);
    if (bubble) { bubble.style.left = `${x}px`; bubble.style.top = `${y}px`; }
    if (!c || c === cur) return;
    cur = c; try { navigator.vibrate?.(3); } catch { /* fine */ }
    const rail = [...c.parentElement.children], k = rail.indexOf(c), from = Math.max(0, k - span), near = rail.slice(from, k + span + 1);
    bubble.querySelector(".dt-lrow").innerHTML = near.map((n) => { const m = n.cloneNode(false); m.removeAttribute("data-dayview"); m.removeAttribute("title"); m.style.removeProperty("--i"); if (n === c) m.classList.add("lhere"); return m.outerHTML; }).join("");
    bubble.querySelector(".dt-ltext").textContent = label(c.dataset.dayview, c);
  };
  const stop = () => { clearTimeout(timer); timer = null; if (on) { on = false; bubble?.remove(); bubble = null; cur = null; document.documentElement.classList.remove("dt-louping"); } id = null; };
  root.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || !e.target.closest(`${sel} [data-dayview]`)) return;
    x0 = e.clientX; y0 = e.clientY; id = e.pointerId; swallow = false;
    timer = setTimeout(() => {
      on = true; swallow = true; document.documentElement.classList.add("dt-louping");
      bubble = document.createElement("div"); bubble.className = "dt-loupe"; bubble.setAttribute("aria-hidden", "true");
      bubble.innerHTML = `<div class="dt-lrow"></div><b class="dt-ltext"></b>`;
      const host = root.closest(".dt-board") || root; bubble.style.cssText = host.style.cssText; bubble.dataset.dark = host.dataset.dark || "";
      document.body.append(bubble); draw(x0, y0);
    }, hold);
  });
  root.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    if (!on) { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) stop(); return; }
    draw(e.clientX, e.clientY);
  });
  // while the loupe is up, the finger drags it, not the page
  root.addEventListener("touchmove", (e) => { if (on) e.preventDefault(); }, { passive: false });
  root.addEventListener("pointerup", stop); root.addEventListener("pointercancel", stop);
  root.addEventListener("contextmenu", (e) => { if (on || timer) e.preventDefault(); });
  root.addEventListener("click", (e) => { if (swallow && e.target.closest(sel)) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
}
