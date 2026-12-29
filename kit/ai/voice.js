// Voice for Gradify, using the browser's own speech tools (Web Speech API): nothing is sent to Gradify or to Claude,
// so it's free and needs no allowance. Where a browser has no speech recognition (Firefox), the listening tools say so
// and the page falls back to typing.
//   speak(text, { voice, rate })            read text aloud; resolves when finished
//   Podcast(turns)                          play a two-voice script (kit/ai/tools.js podcast()) with play / pause / skip
//   LectureRecorder                         live captions of a lecture into a transcript, for the summariser
//   VoiceQuiz                               ask flashcards aloud, hear the learner's answer, and mark it by key words
const W = () => globalThis.window ?? globalThis;
export const canSpeak = () => Boolean(W().speechSynthesis);
export const canListen = () => Boolean(W().SpeechRecognition || W().webkitSpeechRecognition);

/** Two English voices for a podcast, A then B, preferring en-GB, and two different ones when the device has them. */
export function pickVoices(voices) {
  const en = (voices ?? []).filter((v) => /^en/i.test(v.lang));
  const gb = en.filter((v) => /^en[-_]GB/i.test(v.lang));
  const pool = gb.length >= 2 ? gb : en.length >= 2 ? en : voices ?? [];
  return [pool[0] ?? null, pool[1] ?? pool[0] ?? null];
}

export function speak(text, { voice = null, rate = 1, lang = "en-GB" } = {}) {
  return new Promise((resolve, reject) => {
    if (!canSpeak()) return reject(new Error("This browser can't read aloud."));
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = voice?.lang ?? lang; u.rate = rate; if (voice) u.voice = voice;
    u.onend = () => resolve(); u.onerror = (e) => (e.error === "canceled" || e.error === "interrupted" ? resolve() : reject(new Error("Reading aloud stopped.")));
    W().speechSynthesis.speak(u);
  });
}
export const stopSpeaking = () => { try { W().speechSynthesis?.cancel(); } catch { /* nothing playing */ } };

/** Play turns [{ speaker: "A" | "B", text }] one after another. */
export class Podcast {
  constructor(turns, { rate = 1, onTurn = () => {}, onEnd = () => {} } = {}) { this.turns = turns; this.i = 0; this.rate = rate; this.onTurn = onTurn; this.onEnd = onEnd; this.playing = false; this.token = 0; }
  get voices() { return pickVoices(W().speechSynthesis?.getVoices?.() ?? []); }
  async play() {
    if (this.playing) return; this.playing = true; const mine = ++this.token;
    while (this.playing && mine === this.token && this.i < this.turns.length) {
      const t = this.turns[this.i]; this.onTurn(this.i, t);
      await speak(t.text, { voice: this.voices[t.speaker === "B" ? 1 : 0], rate: this.rate }).catch(() => { this.playing = false; });
      if (this.playing && mine === this.token) this.i++;
    }
    if (mine === this.token && this.i >= this.turns.length) { this.playing = false; this.onEnd(); }
  }
  pause() { this.playing = false; this.token++; stopSpeaking(); }
  skip(by = 1) { const was = this.playing; this.pause(); this.i = Math.max(0, Math.min(this.turns.length, this.i + by)); if (was) this.play(); }
  setRate(r) { this.rate = r; }
}

function recogniser(lang = "en-GB") {
  const R = W().SpeechRecognition || W().webkitSpeechRecognition;
  if (!R) throw new Error("This browser can't listen. Try Chrome, Edge or Safari, or type instead.");
  const r = new R(); r.lang = lang; r.interimResults = true; return r;
}

/** Live lecture captions. start() begins; the transcript so far is in .text; stop() returns it. Browsers end a
 *  recognition after a pause, so it restarts itself until stop() is called. */
export class LectureRecorder {
  constructor({ onText = () => {}, onError = () => {}, lang = "en-GB" } = {}) { this.final = ""; this.interim = ""; this.onText = onText; this.onError = onError; this.lang = lang; this.on = false; }
  get text() { return `${this.final}${this.interim}`.replace(/\s+/g, " ").trim(); }
  start() {
    this.r = recogniser(this.lang); this.r.continuous = true; this.on = true;
    this.r.onresult = (e) => { this.interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) this.final += `${t} `; else this.interim += t; } this.onText(this.text); };
    this.r.onerror = (e) => { if (e.error !== "no-speech" && e.error !== "aborted") { this.on = false; this.onError(e.error === "not-allowed" ? "Allow the microphone to record a lecture." : "Recording stopped."); } };
    this.r.onend = () => { if (this.on) { try { this.r.start(); } catch { this.on = false; } } };
    this.r.start();
  }
  stop() { this.on = false; try { this.r?.stop(); } catch { /* already stopped */ } return this.text; }
}

const STOP = new Set("a an the of in on at to is are was were be been it its this that and or for with as by from which what who how why when does do did can".split(" "));
export const keywords = (s) => [...new Set(String(s ?? "").toLowerCase().replace(/[^a-z0-9\s'-]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)))];
/** Mark a spoken or typed answer against a card's back by its key words: "right" (most), "partly" (some), "wrong". */
export function gradeSpoken(answer, back) {
  const want = keywords(back), said = new Set(keywords(answer));
  if (!want.length || !said.size) return { verdict: "wrong", share: 0 };
  const stem = (w) => w.replace(/(ing|ed|es|s)$/, "");
  const sayStems = new Set([...said].map(stem));
  const hit = want.filter((w) => said.has(w) || sayStems.has(stem(w))).length, share = hit / want.length;
  return { verdict: share >= 0.6 ? "right" : share >= 0.3 ? "partly" : "wrong", share: Math.round(share * 100) / 100 };
}

/** Ask cards aloud one at a time. cards: [{ front, back }]. ask() reads the front and listens for an answer. */
export class VoiceQuiz {
  constructor(cards, { onResult = () => {}, lang = "en-GB" } = {}) { this.cards = cards; this.i = 0; this.results = []; this.onResult = onResult; this.lang = lang; }
  get done() { return this.i >= this.cards.length; }
  get current() { return this.cards[this.i] ?? null; }
  async ask() {
    const c = this.current; if (!c) return null;
    await speak(c.front, { lang: this.lang });
    return this.listen();
  }
  listen() {
    return new Promise((resolve) => {
      let r; try { r = recogniser(this.lang); } catch (e) { return resolve({ error: e.message }); }
      let said = ""; r.interimResults = false;
      r.onresult = (e) => { said = [...e.results].map((x) => x[0].transcript).join(" "); };
      r.onerror = (e) => resolve({ error: e.error === "not-allowed" ? "Allow the microphone to answer aloud." : "Didn't catch that." });
      r.onend = () => resolve({ said });
      r.start();
    });
  }
  /** Mark the learner's answer to the current card and move on; reads the right answer aloud when it wasn't right. */
  async answer(said) {
    const c = this.current, g = gradeSpoken(said, c.back), res = { ...g, front: c.front, back: c.back, said };
    this.results.push(res); this.onResult(res);
    if (g.verdict !== "right") await speak(`The answer is: ${c.back}`, { lang: this.lang }).catch(() => {});
    this.i++; return res;
  }
  summary() { const n = this.results.length, right = this.results.filter((r) => r.verdict === "right").length; return { asked: n, right, partly: this.results.filter((r) => r.verdict === "partly").length, percent: n ? Math.round((right / n) * 100) : 0 }; }
}
