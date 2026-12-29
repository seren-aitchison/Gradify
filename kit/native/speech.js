// Speech to text in the phone apps. A phone's web view has no SpeechRecognition (the browser feature that recording a lecture,
// speaking a flashcard answer, dictating into a note and the voice tools all use), so in the app this puts a stand-in with the
// same shape on window.SpeechRecognition, backed by the phone's own recogniser (@capacitor-community/speech-recognition:
// Apple's Speech framework, Android's SpeechRecognizer). The site's code is unchanged: it asks for the same thing and gets text.
// A no-op on the website, and in the app until the plugin is installed. Installed when this module loads (imported by the bridge
// and by the two modules that read window.SpeechRecognition as they load).
const cap = () => globalThis.Capacitor ?? null;
const plugin = () => cap()?.Plugins?.SpeechRecognition ?? null;

export class NativeSpeechRecognition {
  constructor() { this.lang = "en-GB"; this.continuous = false; this.interimResults = false; this.maxAlternatives = 1; this._on = false; this._said = ""; this._handles = []; }
  _emit(name, e = {}) { try { this[`on${name}`]?.(e); } catch { /* a handler's error is the page's */ } }
  _result(text, isFinal) {
    const alt = Object.assign([{ transcript: text, confidence: 0.9 }], { isFinal });
    this._emit("result", { resultIndex: 0, results: Object.assign([alt], { item: (i) => [alt][i] }) });
  }
  async start() {
    const P = plugin(); if (!P || this._on) return;
    this._on = true; this._said = "";
    try {
      if ((await P.requestPermissions?.())?.speechRecognition === "denied") throw Object.assign(new Error("denied"), { code: "not-allowed" });
      this._handles = [
        await P.addListener("partialResults", ({ matches }) => { const t = String(matches?.[0] ?? ""); if (!t) return; this._said = t; if (this.interimResults) this._result(t, false); }),
        await P.addListener("listeningState", ({ status }) => { if (status === "stopped") this._finish(); }),
      ];
      this._emit("start");
      await P.start({ language: this.lang, partialResults: true, popup: false, maxResults: 1 });
      this._emit("audiostart");
    } catch (e) { this._fail(e?.code === "not-allowed" || /denied|permission|not.?allowed/i.test(String(e?.message)) ? "not-allowed" : "audio-capture"); }
  }
  _drop() { for (const h of this._handles) { try { h?.remove?.(); } catch { /* gone */ } } this._handles = []; }
  _finish() {   // what was heard becomes the final result, then the session ends (a continuous page starts the next one on onend)
    if (!this._on) return; this._on = false; this._drop();
    if (this._said) this._result(this._said, true); else this._emit("error", { error: "no-speech" });
    this._emit("end");
  }
  _fail(error) { if (!this._on) return; this._on = false; this._drop(); this._emit("error", { error }); this._emit("end"); }
  stop() { const P = plugin(); if (!this._on) return; Promise.resolve(P?.stop?.()).catch(() => {}); setTimeout(() => this._finish(), 300); }   // the plugin's own "stopped" usually comes first
  abort() { const P = plugin(); if (!this._on) return; this._on = false; this._drop(); Promise.resolve(P?.stop?.()).catch(() => {}); this._emit("error", { error: "aborted" }); this._emit("end"); }
}

/** put the stand-in on window, only where the phone has no recogniser of its own and the plugin is there */
export function install(w = globalThis) {
  if (!cap()?.isNativePlatform?.() || !plugin() || w.SpeechRecognition || w.webkitSpeechRecognition) return false;
  w.SpeechRecognition = NativeSpeechRecognition; w.webkitSpeechRecognition = NativeSpeechRecognition;
  return true;
}
install();
