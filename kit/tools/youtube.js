// YouTube to notes (app.html#/tools/youtube): paste a YouTube link and get notes in chapters, flashcards, a mind map
// and a chat about the video. The captions come through Gradify's youtube-notes function
// (supabase/functions/youtube-notes), because browsers can't read them from YouTube directly; or paste the transcript.
// Notes, cards and the map are made in the browser by Gradify's extractor (kit/tools/convert.js), and the chat answers
// only from what's said in the video, with the moment it's said, so it never makes anything up.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { packOf, deckOf, mapOf } from "./convert.js";
import { saveDeck, saveMap } from "./store.js";
import { backLink, esc, useTool, toolIcon } from "./tools.js";

const STOP = new Set("a an the and or but of to in on at by for with from into is are was were be been it its this that these those i you he she we they what which who how why does do did so as if then than there here about just like um uh yeah okay really very can will would could should".split(" "));
const wordsOf = (s) => (String(s).toLowerCase().match(/[a-z0-9']+/g) || []).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ies)$/, "y").replace(/(s|ing|ed)$/, ""));
export const clock = (t) => { t = Math.max(0, Math.floor(t)); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60; return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(s).padStart(2, "0")}`; };
export { videoIdOf };
function videoIdOf(url) {
  const s = String(url ?? "").trim(); if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live|v)\/)([\w-]{11})/); return m ? m[1] : null;
}

/** Chapters: the captions joined into passages of about `secs` seconds, each starting a sentence where it can. Pure. */
export function chaptersOf(segments, secs = 75) {
  const out = []; let cur = null;
  for (const s of segments) {
    if (!cur || (s.t - cur.t >= secs && /[.!?]$/.test(cur.text)) || s.t - cur.t >= secs * 1.25) { cur = { t: s.t, text: "" }; out.push(cur); }
    cur.text = `${cur.text} ${s.text}`.trim();
  }
  return out.map((c) => { const text = cleanSpeech(c.text); return { ...c, text, title: chapterTitle(text) }; }).filter((c) => c.text);
}
/** Spoken captions tidied for reading: sound tags, speaker marks, "um" and "uh", stuttered repeats, and a capital to start. Pure. */
export function cleanSpeech(text) {
  let t = String(text ?? "").replace(/\[[^\]]{1,30}\]|\([^)]{1,30}\)/g, (m) => (/music|applause|laughter|laughs|inaudible|silence|cheering|noise/i.test(m) ? "" : m)).replace(/[♪♫]+/g, "").replace(/^\s*>>\s*/gm, "").replace(/\s>>\s/g, " ");
  t = t.replace(/\b(?:um+|uh+|erm|er|ah|hmm+)\b[,.]?\s*/gi, "").replace(/\b(you know|i mean),?\s+(?=\w)/gi, "");
  for (let i = 0; i < 2; i++) t = t.replace(/\b(\w{2,})(\s+\1\b)+/gi, "$1");
  t = t.replace(/\s+([,.;:!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : "";
}
/** A short heading for a chapter: its first sentence or clause, up to `n` words, with no dangling "and" or "the". Pure. */
export function chapterTitle(text, n = 8) {
  const lead = /^(?:(?:so|okay|ok|right|now|alright|well|and|then|anyway|hi|hello)\b[,.]?\s+)+|^(?:welcome (?:back )?to [^,.]{1,40}[,.]?\s+)?(?:today|in this (?:video|lesson|section))\b[^,.]{0,20}?(?:going to|will|want to|gonna)\s+(?:be\s+)?(?:look(?:ing)? at|talk(?:ing)? about|learn(?:ing)? about|cover(?:ing)?|see(?:ing)?|discuss(?:ing)?)\s+/i;
  const first = String(text ?? "").trim().replace(lead, "").replace(lead, "").split(/(?<=[.!?])\s/)[0].replace(/[.!?]+$/, ""), w = first.split(/\s+/).filter(Boolean);
  let out = w.slice(0, n);
  if (w.length > n) { const cut = out.join(" ").search(/[,;:]\s[^,;:]*$/); if (cut > 12) out = out.join(" ").slice(0, cut).split(/\s+/); }
  while (out.length > 2 && /^(and|or|but|the|a|an|of|to|in|on|at|for|with|that|which|is|are|so|because|if)$/i.test(out[out.length - 1])) out.pop();
  const t = out.join(" ").replace(/[,;:]$/, "");
  return t ? t[0].toUpperCase() + t.slice(1) + (w.length > out.length ? "…" : "") : "";
}
/** Chapters in Markdown, each timestamp a link to that moment. Pure. */
export function notesMarkdown(title, id, chapters) {
  const at = (t) => (id ? `https://youtu.be/${id}?t=${Math.floor(t)}` : "");
  return [`# ${title || "YouTube video"}`, id ? `Source: https://youtu.be/${id}` : "", ...chapters.map((c) => `## ${at(c.t) ? `[${clock(c.t)}](${at(c.t)})` : clock(c.t)} ${c.title || chapterTitle(c.text)}\n\n${c.text}`)].filter((x) => x !== "").join("\n\n");
}
/** Notes that contain every word typed, with the words marked. Pure. */
export function findInNotes(chapters, q) {
  const ws = String(q).toLowerCase().split(/\s+/).filter((w) => w.length > 1); if (!ws.length) return chapters;
  return chapters.filter((c) => { const t = `${c.title || ""} ${c.text}`.toLowerCase(); return ws.every((w) => t.includes(w)); });
}
/** Questions worth asking about the video, from its key terms and chapters. Pure. */
export function askIdeas(pack, chapters, n = 4) {
  const out = []; for (const t of pack?.topics || []) for (const f of t.facts) if (f.term && f.term.split(/\s+/).length <= 4 && !/^(so|and|now|okay|today|then|but)\b/i.test(f.term) && out.length < n) out.push(`What is ${f.term}?`);
  for (const c of chapters) if (out.length < n && c.title && c.title.length > 12 && c.title.split(/\s+/).length <= 6 && !c.title.endsWith("…")) out.push(`What does it say about ${c.title.replace(/…$/, "").toLowerCase()}?`);
  return out.slice(0, n);
}
/** Transcript text pasted from YouTube ("0:12 words…" lines) as segments. Pure. */
export function parseTranscript(text) {
  const segs = []; let t = 0;
  for (const line of String(text).split("\n").map((l) => l.trim()).filter(Boolean)) {
    const m = line.match(/^(\d{1,2}:)?\d{1,2}:\d{2}\s*(.*)$/);
    if (m) { const parts = line.match(/^[\d:]+/)[0].split(":").map(Number); t = parts.reduce((a, x) => a * 60 + x, 0); if (m[2]) segs.push({ t, text: m[2] }); }
    else segs.push({ t, text: line });
  }
  return segs;
}
/** The passages that best answer a question, by shared words (rarer words count more). Pure. */
export function answerFrom(chapters, q, n = 2) {
  const qw = [...new Set(wordsOf(q))]; if (!qw.length) return [];
  const docs = chapters.map((c) => new Set(wordsOf(c.text)));
  const idf = (w) => Math.log((1 + docs.length) / (1 + docs.filter((d) => d.has(w)).length)) + 0.2;
  return chapters.map((c, i) => ({ c, score: qw.reduce((a, w) => a + (docs[i].has(w) ? idf(w) : 0), 0) })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, n).map((x) => x.c);
}
// the sentence of a passage that shares most words with the question
/** The part of a passage that best answers a question: the best sentence, or when captions have no full stops, the best run of ~28 words. Pure. */
export function bestSentence(text, q, span = 28) {
  const qw = new Set(wordsOf(q)), best = (text.match(/[^.!?]+[.!?]?/g) || [text]).map((s) => [wordsOf(s).filter((w) => qw.has(w)).length, s.trim()]).sort((a, b) => b[0] - a[0])[0][1];
  const ws = best.split(/\s+/); if (ws.length <= span + 12) return best;
  let at = 0, top = -1;
  for (let i = 0; i + span <= ws.length + span - 1; i += 2) { const n = wordsOf(ws.slice(i, i + span).join(" ")).filter((w) => qw.has(w)).length; if (n > top) { top = n; at = i; } }
  const start = Math.max(0, Math.min(at, ws.length - span));
  return `${start ? "… " : ""}${ws.slice(start, start + span).join(" ")}${start + span < ws.length ? " …" : ""}`;
}

async function fetchCaptions(url) {
  if (!SUPABASE_URL) throw new Error("Reading YouTube needs Gradify's server, which isn't set up on this copy. Paste the transcript instead.");
  const r = await fetch(`${SUPABASE_URL}/functions/v1/youtube-notes`, { method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY }, body: JSON.stringify({ url }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || "Couldn't read that video."), { data: d });
  return d;
}

export async function renderYouTube(view, ctx) {
  view.innerHTML = `<div class="tl">${backLink()}<div class="deck-head tl-headrow">${toolIcon("youtube", 72)}<div><span class="kicker lo-kicker">Notes and creation</span><h1>YouTube to notes</h1><p class="sub">Paste a YouTube link (or the video's transcript) and Gradify makes notes in chapters, flashcards and a mind map, and you can ask questions about it: every answer comes from what's said in the video, with the moment it's said. YouTube doesn't always let Gradify read a video; when it doesn't, paste the transcript below.</p></div></div>
    <form class="tl-search panel glass yt-form"><input type="url" placeholder="https://www.youtube.com/watch?v=…" aria-label="YouTube link" required><button class="btn btn-primary lg btn-sm"><span>Make notes</span></button></form>
    <details class="panel glass yt-paste"><summary>Paste the transcript instead</summary><p class="sub">On YouTube, open the video's description, press <b>Show transcript</b>, select it all and paste it here.</p><textarea rows="6" aria-label="Transcript"></textarea><button type="button" class="btn btn-light lg btn-sm" data-paste><span>Use this transcript</span></button></details>
    <p class="sub yt-msg" aria-live="polite"></p><div class="yt-out"></div></div>`;
  const msg = view.querySelector(".yt-msg"), out = view.querySelector(".yt-out"), input = view.querySelector(".yt-form input");
  let lastId = null, lastTitle = "";
  view.querySelector(".yt-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = videoIdOf(input.value); if (!id) { msg.textContent = "That doesn't look like a YouTube link."; return; }
    if (!(await useTool("youtube", id, ctx))) return;
    msg.textContent = "Reading the video…"; out.innerHTML = ""; lastId = id;
    try { const d = await fetchCaptions(input.value); lastTitle = d.title; msg.textContent = `${d.auto ? "From YouTube's automatic captions, so a few words may be wrong." : "From the video's captions."}`; show(d.id, d.title, d.channel, d.segments); }
    catch (err) { lastTitle = err.data?.title || ""; msg.textContent = err.message; view.querySelector(".yt-paste").open = true; }
  });
  view.querySelector("[data-paste]").addEventListener("click", async () => {
    const segs = parseTranscript(view.querySelector(".yt-paste textarea").value);
    if (segs.length < 3) { msg.textContent = "Paste a few lines of the transcript first."; return; }
    if (!(await useTool("youtube", lastId || `paste-${segs.length}`, ctx))) return;
    msg.textContent = ""; show(lastId || videoIdOf(input.value), lastTitle || "YouTube video", "", segs);
  });

  function show(id, title, channel, segs) {
    const chapters = chaptersOf(segs), text = chapters.map((c) => c.text).join("\n"), pack = packOf(text, title || "YouTube video");
    out.innerHTML = `<div class="yt">
      ${id ? `<div class="yt-player panel glass"><iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : ""}
      <div class="yt-head"><h2>${esc(title || "Your video")}</h2>${channel ? `<span class="sub">${esc(channel)}</span>` : ""}
        <div class="tl-bar"><button type="button" class="btn btn-light lg btn-sm" data-cards><span>Save as flashcards</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-map><span>Make a mind map</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-copy><span>Copy the notes</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-md><span>Download .md</span></button></div></div>
      <div class="seg-chips" role="tablist"><button type="button" class="chip" data-t="notes" aria-pressed="true">Notes</button><button type="button" class="chip" data-t="key" aria-pressed="false">Key points</button><button type="button" class="chip" data-t="chat" aria-pressed="false">Chat about the video</button></div>
      <section data-p="notes" class="panel glass yt-notes"><div class="yt-find"><input type="search" placeholder="Search the notes" aria-label="Search the notes"><span class="sub yt-n">${chapters.length} sections${chapters.length ? ` · ${clock(chapters[chapters.length - 1].t)} in` : ""}</span></div><ol class="yt-chs"></ol></section>
      <section data-p="key" class="panel glass" hidden>${pack.topics.length ? pack.topics.map((t) => `<h3>${esc(t.name)}</h3><ul>${t.facts.map((f) => `<li>${f.term ? `<b>${esc(f.term)}</b>: ` : ""}${esc(f.term ? f.statement.replace(new RegExp(`^${f.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[:–-]?\\s*`, "i"), "") : f.statement)}</li>`).join("")}</ul>`).join("") : `<p class="sub">Gradify couldn't pick out definitions from this video. The notes tab has everything that was said.</p>`}</section>
      <section data-p="chat" class="panel glass yt-chat" hidden><ol class="yt-msgs"><li class="yt-bot">Ask anything about the video. I answer only from what's said in it, and show you where.</li></ol>${askIdeas(pack, chapters).length ? `<div class="yt-ideas">${askIdeas(pack, chapters).map((q) => `<button type="button" class="tl-mini" data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div>` : ""}<form class="tl-search"><input placeholder="What does it say about…?" aria-label="Ask about the video"><button class="btn btn-primary lg btn-sm"><span>Ask</span></button></form></section><div class="tl-save"></div></div>`;
    // signed out: the save prompt, under the video's title (kit/app/main.js mountSavePrompt; counted as "youtube")
    ctx.savePrompt?.(out.querySelector(".tl-save"), "youtube", "Save this video's notes to your free account", "Keep the notes, flashcards and mind map on every device, and let Gradify plan your revision around your exam.");
    const paintCh = (q = "") => { const hits = findInNotes(chapters, q), mk = (x) => { const t = esc(x); const w = q.trim().split(/\s+/).filter((k) => k.length > 1).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); return w.length ? t.replace(new RegExp(`(${w.join("|")})`, "gi"), "<mark>$1</mark>") : t; };
      out.querySelector(".yt-chs").innerHTML = hits.length ? hits.map((c) => `<li><button type="button" class="yt-t" data-at="${c.t}" aria-label="Play from ${clock(c.t)}">${clock(c.t)}</button><div><h4>${mk(c.title || "")}</h4><p>${mk(c.text)}</p></div></li>`).join("") : `<li class="sub">Nothing in the notes mentions "${esc(q)}".</li>`;
      out.querySelector(".yt-n").textContent = q.trim() ? `${hits.length} of ${chapters.length} sections` : `${chapters.length} sections${chapters.length ? ` · ${clock(chapters[chapters.length - 1].t)} in` : ""}`; };
    paintCh(); out.querySelector(".yt-find input").addEventListener("input", (e) => paintCh(e.target.value));
    const download = (name, text) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/markdown" })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); };
    out.querySelector("[data-md]").addEventListener("click", () => download(`${(title || "video").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "video"}-notes.md`, notesMarkdown(title, id, chapters)));
    const seek = (t) => { const f = out.querySelector("iframe"); if (f) { f.src = `https://www.youtube-nocookie.com/embed/${id}?start=${Math.floor(t)}&autoplay=1`; f.scrollIntoView({ behavior: "smooth", block: "center" }); } };
    out.addEventListener("click", (e) => { const t = e.target.closest("[data-at]"); if (t) seek(+t.dataset.at); const tab = e.target.closest("[data-t]"); if (tab) { out.querySelectorAll("[data-t]").forEach((x) => x.setAttribute("aria-pressed", String(x === tab))); out.querySelectorAll("[data-p]").forEach((p) => { p.hidden = p.dataset.p !== tab.dataset.t; }); } });
    out.querySelector("[data-cards]").addEventListener("click", () => { const d = saveDeck({ title: title || "YouTube video", text: `${deckOf(pack)}\n\n# Source\nhttps://youtu.be/${id || ""}` }); ctx.toast("Saved. Check the cards, then review them."); location.hash = `#/tools/cards/${d.id}`; });
    out.querySelector("[data-map]").addEventListener("click", () => { const m = saveMap({ title: title || "YouTube video", data: { nodeData: mapOf(pack) } }); location.hash = `#/tools/map/${m.id}`; });
    out.querySelector("[data-copy]").addEventListener("click", () => navigator.clipboard?.writeText(`${title}\n\n${chapters.map((c) => `[${clock(c.t)}] ${c.text}`).join("\n\n")}`).then(() => ctx.toast("Copied.")));
    const ask = (q) => {
      if (!q) return;
      const list = out.querySelector(".yt-msgs"), hits = answerFrom(chapters, q);
      list.insertAdjacentHTML("beforeend", `<li class="yt-me">${esc(q)}</li><li class="yt-bot">${hits.length ? hits.map((c) => `<p>“${esc(bestSentence(c.text, q))}” <button type="button" class="yt-t" data-at="${c.t}">${clock(c.t)}</button></p>`).join("") : "The video doesn't seem to talk about that. Try other words for it."}</li>`);
      list.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
    out.querySelector(".yt-chat form").addEventListener("submit", (e) => { e.preventDefault(); const inp = e.target.querySelector("input"), q = inp.value.trim(); inp.value = ""; ask(q); });
    out.addEventListener("click", (e) => { const b = e.target.closest("[data-ask]"); if (b) ask(b.dataset.ask); });
  }
}
