// "Record now" and "check the text before you add it" for the Add notes screen.
//   recordPanel(host, { onAdd })        a mic button: live captions as you talk, editable, then added as a source
//   transcriptPreview(host, { ... })    the text of a recording or video, editable, added only when you say so
// Free: uses the browser's speech recognition (kit/ai/voice.js LectureRecorder), no upload and no AI quota.
import { esc } from "../core/text.js";
import { LectureRecorder } from "../ai/voice.js";

export const words = (s) => String(s ?? "").split(/\s+/).filter(Boolean).length;
/** 83 → "1:23" */
export const clock = (secs) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
export const canRecord = () => !!(globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition);

/** Show editable text with a word count; resolves through onAdd(text) / onDiscard(). */
export function transcriptPreview(host, { title = "Check the text", text = "", note = "", onAdd, onDiscard }) {
  host.hidden = false;
  host.innerHTML = `<div class="rec-card"><b>${esc(title)}</b>${note ? `<p class="sub">${esc(note)}</p>` : ""}<label class="sr-only" for="rec-text">Transcript</label><textarea id="rec-text" rows="8">${esc(text)}</textarea>
    <p class="sub"><span id="rec-count" aria-live="polite"></span></p><p class="rec-row"><button type="button" class="btn btn-primary" data-rec="add">Add to my notes</button> <button type="button" class="btn btn-ghost" data-rec="discard">Discard</button></p></div>`;
  const ta = host.querySelector("#rec-text"), count = host.querySelector("#rec-count"), upd = () => { count.textContent = `${words(ta.value).toLocaleString("en-GB")} words`; };
  upd(); ta.addEventListener("input", upd);
  host.querySelector("[data-rec=add]").addEventListener("click", () => { const t = ta.value.trim(); host.hidden = true; host.innerHTML = ""; onAdd?.(t); });
  host.querySelector("[data-rec=discard]").addEventListener("click", () => { host.hidden = true; host.innerHTML = ""; onDiscard?.(); });
}

/** A mic button that records a lecture as live captions. */
export function recordPanel(host, { onAdd, onStatus = () => {} }) {
  if (!canRecord()) { host.hidden = true; return { stop() {} }; }
  let rec = null, timer = 0, t0 = 0;
  const idle = () => { host.innerHTML = `<button type="button" class="btn btn-ghost" data-rec="start"><span aria-hidden="true">●</span> Record a lecture</button> <span class="sub">Live captions as you talk. Free, nothing is uploaded.</span>`; };
  const stopTimer = () => { clearInterval(timer); timer = 0; };
  function live() {
    host.innerHTML = `<div class="rec-card rec-live" role="group" aria-label="Recording"><p class="rec-row"><span class="rec-dot" aria-hidden="true"></span><b id="rec-time">0:00</b> <span class="sub">Listening. Keep this tab open.</span></p>
      <div id="rec-live" class="rec-caption" aria-live="off"></div><p class="rec-row"><button type="button" class="btn btn-primary" data-rec="stop">Stop and check the text</button> <button type="button" class="btn btn-ghost" data-rec="cancel">Cancel</button></p></div>`;
    const cap = host.querySelector("#rec-live"), tm = host.querySelector("#rec-time"); t0 = Date.now();
    timer = setInterval(() => { tm.textContent = clock((Date.now() - t0) / 1000); }, 500);
    rec = new LectureRecorder({ onText: (t) => { cap.textContent = t.slice(-400); cap.scrollTop = cap.scrollHeight; }, onError: (m) => { onStatus(m); } });
    try { rec.start(); } catch { onStatus("Couldn't start the microphone."); stopTimer(); idle(); }
  }
  host.addEventListener("click", (e) => {
    const a = e.target.closest("[data-rec]")?.dataset.rec;
    if (a === "start") live();
    else if (a === "cancel") { rec?.stop(); rec = null; stopTimer(); idle(); onStatus("Recording thrown away."); }
    else if (a === "stop") {
      const secs = (Date.now() - t0) / 1000, text = rec?.stop() || ""; rec = null; stopTimer();
      if (!text) { idle(); onStatus("Nothing was heard. Check the microphone and try again."); return; }
      transcriptPreview(host, { title: "Check what was heard", note: `Recording · ${clock(secs)}. Speech recognition makes mistakes, so fix any names or terms before you add it.`, text, onAdd: (t) => { idle(); onAdd?.(t, secs); }, onDiscard: idle });
    }
  });
  idle();
  return { stop() { rec?.stop(); stopTimer(); } };
}
