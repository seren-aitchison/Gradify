// The Study Soundscape mixer (strategy minutes §25): rain, café hum, white noise, fire and a soft pad, layered into
// presets, made in the browser with Web Audio (no audio files, nothing streamed). It starts and fades with a session
// when the learner turns that on. Browser only: needs an AudioContext, started from a tap.
export const LAYERS = [
  { id: "rain", label: "Rain" }, { id: "cafe", label: "Café hum" }, { id: "white", label: "White noise" },
  { id: "fire", label: "Fire" }, { id: "pad", label: "Soft pad" },
];
export const PRESETS = {
  focus: { label: "Deep Focus", mix: { rain: 0.5, white: 0.15, pad: 0.15 } },
  review: { label: "Light Review", mix: { cafe: 0.45, rain: 0.2, pad: 0.2 } },
  wind: { label: "Wind Down", mix: { fire: 0.45, rain: 0.25, pad: 0.3 } },
};
let ctx = null, master = null; const nodes = {};

function noise(c, colour) {
  const len = c.sampleRate * 4, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (colour === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
  const src = c.createBufferSource(); src.buffer = buf; src.loop = true; return src;
}
function layer(c, id) {
  const g = c.createGain(); g.gain.value = 0; g.connect(master);
  if (id === "pad") {
    // a slow, quiet chord: three sine tones with a gentle tremolo
    for (const f of [220, 277.18, 329.63]) { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f; const og = c.createGain(); og.gain.value = 0.06; o.connect(og).connect(g); o.start(); }
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.08; lg.gain.value = 0.25; lfo.connect(lg).connect(g.gain); lfo.start();
    return g;
  }
  const src = noise(c, id === "white" ? "white" : "brown"), f = c.createBiquadFilter();
  if (id === "rain") { f.type = "highpass"; f.frequency.value = 900; }
  else if (id === "cafe") { f.type = "bandpass"; f.frequency.value = 400; f.Q.value = 0.7; }
  else if (id === "fire") { f.type = "lowpass"; f.frequency.value = 500; }
  else { f.type = "lowpass"; f.frequency.value = 9000; }
  src.connect(f).connect(g); src.start();
  if (id === "fire") {
    // crackles: short random clicks
    const crackle = () => { if (ctx !== c) return; const b = c.createBufferSource(), cb = c.createBuffer(1, 400, c.sampleRate), cd = cb.getChannelData(0); for (let i = 0; i < 400; i++) cd[i] = (Math.random() * 2 - 1) * (1 - i / 400); b.buffer = cb; const cg = c.createGain(); cg.gain.value = 0.25 * Math.random(); b.connect(cg).connect(g); b.start(); setTimeout(crackle, 80 + Math.random() * 600); };
    crackle();
  }
  return g;
}
const supported = () => typeof globalThis.AudioContext === "function" || typeof globalThis.webkitAudioContext === "function";
export const soundSupported = supported;
/** Set the mix (0–1 per layer), fading over `fade` seconds. Starts the audio on first use (call from a tap). */
export function mix(levels = {}, { fade = 1.5, volume = 0.6 } = {}) {
  if (!supported()) return false;
  if (!ctx) { const A = globalThis.AudioContext || globalThis.webkitAudioContext; ctx = new A(); master = ctx.createGain(); master.gain.value = volume; master.connect(ctx.destination); }
  if (ctx.state === "suspended") ctx.resume();
  const t = ctx.currentTime;
  for (const { id } of LAYERS) {
    const v = Math.max(0, Math.min(1, Number(levels[id]) || 0));
    if (!nodes[id] && v === 0) continue;
    nodes[id] ||= layer(ctx, id);
    nodes[id].gain.cancelScheduledValues(t); nodes[id].gain.setValueAtTime(nodes[id].gain.value, t); nodes[id].gain.linearRampToValueAtTime(v * (id === "white" ? 0.35 : 1), t + fade);
  }
  return true;
}
/** Fade everything out and close the audio. */
export function stop({ fade = 2 } = {}) {
  if (!ctx) return;
  const c = ctx, t = c.currentTime;
  master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + fade);
  ctx = null; master = null; for (const k of Object.keys(nodes)) delete nodes[k];
  setTimeout(() => c.close().catch(() => {}), fade * 1000 + 100);
}
export const playing = () => Boolean(ctx);
