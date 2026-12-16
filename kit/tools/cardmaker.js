// The flashcard creator (Tools): a learner types notes and cards together, RemNote-style (syntax in
// kit/tools/cards.js), adds images, and Gradify does the rest: it suggests cards for the plain notes, and schedules
// every card with FSRS spaced repetition (kit/learning/srs.js, the same scheduler as the rest of Gradify).
// Two ways to review: Card (a rectangular card that flips) or Inline (the notes themselves, with the answers hidden
// where they are, to reveal in place).
import { useTool, backLink, takePicked, lessonPicker, factKey, esc, isTouch } from "./tools.js";
import { parseDeck, cardHtml, suggestCards, clozeAt, imagesIn, lintDeck, importCards, cardIssues, autoCloze, checkAnswer, hintFor, isLeech, deckStats, smartOrder } from "./cards.js";
import { deck as loadDeck, saveDeck, deleteDeck, schedules, saveSchedule, clearSchedule, addImage, imageUrls, uid } from "./store.js";
import { schedule, preview, isDue, fmtInterval, recallNow, RATINGS } from "../learning/srs.js";
import { takeContext, fromBanner } from "../ui/create.js";
import { flowSignal } from "../ui/workflow.js";
import { confirmDestructive } from "../ui/overlay.js";
import { ankiCsv } from "./convert.js";

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "deck";
const download = (name, text, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
const shuffled = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const SHUF = "gradify.tools.shuffle", ORDER = "gradify.tools.order", TYPED = "gradify.tools.typed";

const STARTER = `# My flashcards
Type a card on each line. Notes without a card are fine too: Gradify can suggest cards for them.

Mitochondria >> Where aerobic respiration releases energy as ATP
Osmosis :: The net movement of water across a partially permeable membrane
The {{nucleus}} holds the cell's {{DNA}}.
What are the stages of mitosis? >>>
  Prophase, metaphase, anaphase, telophase
`;
const HELP = [[">>", "Front >> Back"], ["::", "Term :: Definition (both ways)"], ["<>", "Front <> Back (both ways)"], ["{{ }}", "A {{cloze}} gap"], [">>>", "Question >>> then indented answer lines"]];
const fmt = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const summaryOf = (cards, sch) => `${fmt(cards.length, "card", "cards")} · ${cards.filter((c) => !sch[c.id] || isDue(sch[c.id])).length} to review`;

export async function renderCardMaker(view, ctx, [id = "new", mode]) {
  let d = id === "new" ? null : loadDeck(id);
  if (id !== "new" && !d) { view.innerHTML = `<div class="tl">${backLink()}<article class="panel glass"><h3>That deck isn't in this browser</h3><p class="sub">Decks you make are kept in the browser you made them in.</p></article></div>`; return; }
  if (!d) {
    const newId = uid("d");
    if (!(await useTool("cards", newId, ctx, view))) return;
    const picked = takePicked(), from = takeContext("cards");
    // opened from a lesson's Create: the deck is named for it, starts with its facts, and remembers where it came from
    d = saveDeck({ id: newId, title: picked.length ? `${picked[0].lesson}` : from?.lessonTitle || "My flashcards", text: picked.length ? `# ${picked[0].lesson}\n${picked.map(lineOf).join("\n")}\n` : STARTER, style: "card", ...(from ? { from } : {}) });
    if (from) flowSignal({ k: "cards", coursePath: from.coursePath, lesson: from.lesson });
    history.replaceState(null, "", `#/tools/cards/${d.id}`);
    // the lesson's facts were all prose (no terms, formulas or bold leads): they're notes, so the deck would have no
    // cards. Gradify suggests cards from them straight away, rather than opening an empty deck.
    if (picked.length && !parseDeck(d.text).length) {
      const s = await suggestCards(d.text);
      const note = s.length ? "# Cards suggested from the lesson's key points: edit or delete any of them." : "# The lesson's points are notes here. Example cards below: turn the notes into cards like these.";
      d = saveDeck({ ...d, text: `${d.text.replace(/\s*$/, "")}\n\n${note}\n${s.length ? s.join("\n") : STARTER}\n` });
    }
  }
  if (mode === "review") return review(view, ctx, d);
  return editor(view, ctx, d);
}

// a lesson fact as a line: terms both ways, formulas and points with a bold lead front to back, the rest as notes
// for Gradify to suggest cards from
function lineOf(f) {
  if (f.kind === "term" && f.detail) return `${f.title} :: ${f.detail}`;
  if (f.kind === "formula") return `${f.text.includes(":") ? `Formula: ${f.text.split(":").slice(1).join(":").trim()}` : "Formula"} >> ${f.title}`;
  if (f.title && f.title !== f.text && f.text.startsWith(f.title)) return `${f.title} >> ${f.text.slice(f.title.length).replace(/^\s*[:–—-]\s*/, "")}`;
  if (f.kind === "example" && f.steps?.length) return `${f.title} >>>\n${f.steps.map((s) => `  ${s}`).join("\n")}`;
  return f.text;
}

async function editor(view, ctx, d) {
  view.innerHTML = `<div class="tl tl-wide tl-cc">${backLink()}${fromBanner(d.from)}
    <div class="tl-mhead"><input class="tl-title" value="${esc(d.title)}" aria-label="Deck title">
      <div class="tl-bar"><span class="tl-seg" role="radiogroup" aria-label="How to review">${["card", "inline"].map((s) => `<button type="button" role="radio" aria-checked="${d.style === s}" data-style="${s}">${s === "card" ? "Card" : "Inline"}</button>`).join("")}</span>
        <a class="btn btn-primary lg btn-sm" href="#/tools/cards/${esc(d.id)}/review"><span>Review</span></a>
        <button type="button" class="btn btn-ghost lg btn-sm" data-act="delete"><span>Delete</span></button></div></div>
    <div class="tl-mtab" role="tablist" aria-label="Write or check your cards"><button type="button" role="tab" aria-selected="true" data-pane-tab="write">Write</button><button type="button" role="tab" aria-selected="false" data-pane-tab="cards">Cards <span class="tl-mtab-n">0</span></button></div>
    <div class="tl-split tl-cards" data-show="write">
      <div class="tl-edit panel glass">
        <div class="tl-tools2">
          <div class="tl-tg"><span class="tl-tgl">Write</span><button type="button" class="tl-mini" data-act="cloze" title="Make the selected words a cloze gap (Ctrl+Shift+C)">{{ }} Cloze</button>
            <button type="button" class="tl-mini" data-act="autocloze" title="Hide the key terms in the selected lines, or the line you're on (Ctrl+Shift+A)">Auto-cloze</button>
            <label class="tl-mini">Add image<input type="file" accept="image/*" hidden data-img></label></div>
          <div class="tl-tg"><span class="tl-tgl">Add cards</span><button type="button" class="tl-mini" data-act="suggest">Suggest cards</button>
            <button type="button" class="tl-mini" data-act="lessons">From lessons</button>
            <button type="button" class="tl-mini" data-act="import" title="Bring cards in from Quizlet, Anki or a spreadsheet">Import</button>
            <label class="tl-mini tl-pro" title="Gradify AI, part of Gradify Ultra">Photo of notes <span class="tl-pro-tag">Ultra</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/*" multiple hidden data-photo></label></div>
          <div class="tl-tg"><span class="tl-tgl">Take out</span><button type="button" class="tl-mini" data-act="copy" title="Copy the deck's text">Copy</button>
            <button type="button" class="tl-mini" data-act="anki" title="Download the cards as a CSV that Anki imports">Anki (.csv)</button></div></div>
        <div class="tl-photo" hidden></div>
        <form class="tl-quick" aria-label="Add one card">
          <div class="tl-quick-row"><input type="text" name="front" placeholder="Front: a question or term" aria-label="Front of the card" autocomplete="off" enterkeyhint="next"><input type="text" name="back" placeholder="Back: the answer" aria-label="Back of the card" autocomplete="off" enterkeyhint="done"></div>
          <div class="tl-quick-row"><label class="tl-both"><input type="checkbox" name="both"> Both ways</label><button type="submit" class="btn btn-primary lg btn-sm"><span>Add card</span></button></div>
          <div class="tl-keysrow" role="group" aria-label="Insert a symbol into your notes"><span class="tl-tgl">Insert</span>${[[" >> ", ">>"], [" :: ", "::"], [" <> ", "<>"], ["{{}}", "{{ }}"], [" >>>\n  ", ">>>"]].map(([v, l]) => `<button type="button" class="tl-key" data-ins="${esc(v)}">${esc(l)}</button>`).join("")}</div>
        </form>
        <textarea class="tl-text" spellcheck="true" aria-label="Your notes and cards">${esc(d.text)}</textarea>
        <p class="tl-syntax">${HELP.map(([k, v]) => `<span><code>${esc(k)}</code> ${esc(v)}</span>`).join("")}</p>
        <div class="tl-sugg" hidden></div><div class="tl-lessons" hidden></div>
        <div class="tl-import" hidden><b>Import cards</b><p class="sub">Paste an export from Quizlet or Anki (a tab between the sides), a CSV, or lines like <code>term - definition</code>. Or choose a file.</p>
          <textarea class="tl-text tl-import-text" aria-label="Cards to import" placeholder="mitosis&#9;cell division&#10;osmosis&#9;movement of water"></textarea>
          <div class="tl-sh"><label class="tl-mini">Choose a file<input type="file" accept=".csv,.tsv,.txt,text/plain,text/csv" hidden data-ifile></label><button type="button" class="btn btn-primary lg btn-sm" data-act="do-import" disabled><span>Add cards</span></button><span class="tl-imp-n sub" aria-live="polite"></span></div></div>
      </div>
      <div class="tl-preview"><div class="tl-health" aria-live="polite"></div><h3 class="tl-count"></h3><div class="tl-lint" hidden></div><ol class="tl-list"></ol></div>
    </div></div>`;
  const ta = view.querySelector(".tl-text"), list = view.querySelector(".tl-list"), count = view.querySelector(".tl-count"), lint = view.querySelector(".tl-lint"), health = view.querySelector(".tl-health");
  const gotoLine = (e) => {
    const g = e.target.closest("[data-goto]"); if (!g || (e.type === "keydown" && e.key !== "Enter")) return;
    const ls = ta.value.split("\n"), n = +g.dataset.goto - 1, a = ls.slice(0, n).join("\n").length + (n ? 1 : 0);
    ta.focus(); ta.setSelectionRange(a, a + ls[n].length);
    ta.scrollTop = Math.max(0, (n - 3) * parseFloat(getComputedStyle(ta).lineHeight || 22));
  };
  lint.addEventListener("click", gotoLine); list.addEventListener("click", gotoLine); list.addEventListener("keydown", gotoLine);
  let timer = 0;
  const paint = async () => {
    const cards = parseDeck(ta.value), src = await imageUrls(imagesIn(ta.value)), sch = schedules(d.id);
    count.textContent = `${fmt(cards.length, "card", "cards")}${cards.length ? ` · ${cards.filter((c) => !sch[c.id] || isDue(sch[c.id])).length} to review` : ""}`;
    const issues = lintDeck(ta.value);
    lint.hidden = !issues.length;
    lint.innerHTML = issues.length ? `<b>${fmt(issues.length, "line needs", "lines need")} a look</b><ul>${issues.map((x) => `<li><button type="button" class="tl-mini" data-goto="${x.line}">Line ${x.line}</button><span>${esc(x.msg)}</span></li>`).join("")}</ul>` : "";
    const now = Date.now(), st = deckStats(cards, sch, now, recallNow), TYPE = { basic: "Card", reverse: "Reverse", concept: "Concept", cloze: "Cloze", multi: "Multi-line" };
    view.querySelector(".tl-mtab-n").textContent = cards.length;
    health.hidden = !cards.length;
    health.innerHTML = cards.length ? [["New", st.fresh, "new"], ["Learning", st.learning, "learning"], ["Mature", st.mature, "mature"], ["Due now", st.due, "due"], ["Needs work", st.leeches, "leech"]].map(([l, n, k]) => `<span class="tl-hs tl-hs-${k}${n ? "" : " zero"}"><b>${n}</b>${l}</span>`).join("") + (st.retention != null ? `<span class="tl-hs tl-hs-ret" title="The average chance you'd recall the cards you've already learned, right now"><b>${st.retention}%</b>Remembered</span>` : "") : "";
    list.innerHTML = cards.map((c) => {
      const s1 = sch[c.id], issues = cardIssues(c), status = !s1?.reps ? ["New", "new"] : isLeech(s1) ? ["Keeps slipping", "leech"] : isDue(s1) ? ["Due", "due"] : (s1.interval_days || 0) >= 21 ? ["Mature", "mature"] : ["Learning", "learning"];
      return `<li class="tl-pv tl-${c.type}${issues.length || isLeech(s1) ? " tl-flagged" : ""}" data-goto="${c.line + 1}" tabindex="0" title="Show this card in your notes"><div class="tl-pvh"><span class="tl-type">${TYPE[c.type]}</span><span class="tl-st tl-st-${status[1]}">${status[0]}</span>${issues.map((x) => `<span class="tl-warn" title="${esc(x.msg)}">${esc({ leak: "Gives it away", list: "A list", long: "Long answer", thin: "Vague front", gap: "Weak gap" }[x.kind])}</span>`).join("")}</div><div class="tl-pvb"><div class="tl-f">${cardHtml(c.front, src)}</div><div class="tl-b">${cardHtml(c.back, src)}</div></div>${issues.length ? `<p class="tl-why">${esc(issues[0].msg)}</p>` : isLeech(s1) ? `<p class="tl-why">You've forgotten this ${s1.lapses} times. Try rewriting it as a clearer question, or splitting it in two.</p>` : ""}</li>`;
    }).join("") || '<li class="sub">No cards yet. Write <code>Front &gt;&gt; Back</code> on a line.</li>';
  };
  const save = () => { clearTimeout(timer); timer = setTimeout(() => { const cards = parseDeck(ta.value); d = saveDeck({ ...d, title: view.querySelector(".tl-title").value.trim() || "My flashcards", text: ta.value, summary: summaryOf(cards, schedules(d.id)) }); paint(); }, 250); };
  ta.addEventListener("input", save);
  view.querySelector(".tl-title").addEventListener("input", save);
  const insert = (s) => { const a = ta.selectionStart, b = ta.selectionEnd; ta.value = ta.value.slice(0, a) + s + ta.value.slice(b); ta.selectionStart = ta.selectionEnd = a + s.length; ta.focus(); save(); };
  const cloze = () => { const a = ta.selectionStart, b = ta.selectionEnd; if (a === b) { ctx.toast?.("Select the words to hide first."); return; } ta.value = clozeAt(ta.value, a, b); ta.selectionStart = ta.selectionEnd = b + 4; ta.focus(); save(); };
  // hide the key terms in the selected lines (or the line the caret is on): plain sentences only, cards and gaps already there stay as they are
  const autoGap = () => {
    const v = ta.value, a = v.lastIndexOf("\n", Math.max(0, ta.selectionStart - 1)) + 1, e0 = v.indexOf("\n", ta.selectionEnd), b = e0 < 0 ? v.length : e0;
    const lines = v.slice(a, b).split("\n"); let n = 0;
    const out = lines.map((l) => { if (!l.trim() || /^\s*#/.test(l) || /^\s/.test(l)) return l; const g = autoCloze(l.replace(/^[-•*]\s+/, "")); if (g === l.replace(/^[-•*]\s+/, "")) return l; n++; return g; });
    if (!n) { ctx.toast?.("Nothing to hide there: put the caret on a plain sentence, such as \"Osmosis is the movement of water\"."); return; }
    ta.value = v.slice(0, a) + out.join("\n") + v.slice(b); ta.selectionStart = ta.selectionEnd = a + out.join("\n").length; ta.focus(); save();
    ctx.toast?.(`${fmt(n, "line", "lines")} turned into cloze cards. Not the words you'd hide? Edit the {{ }} and the card follows.`);
  };
  ta.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.shiftKey) { const k = e.key.toLowerCase(); if (k === "c") { e.preventDefault(); cloze(); } else if (k === "a") { e.preventDefault(); autoGap(); } } });
  // images: from the button, or pasted or dropped straight into the notes
  const addImages = async (files) => { for (const f of files) { try { const id = await addImage(f); insert(`![${(f.name || "image").replace(/\.[a-z0-9]+$/i, "").replace(/[\]\[]/g, "")}](img:${id}) `); } catch (err) { ctx.toast?.(esc(err.message)); } } };
  view.querySelector("[data-img]").addEventListener("change", (e) => addImages([...e.target.files]));
  ta.addEventListener("paste", (e) => { const imgs = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith("image/")); if (imgs.length) { e.preventDefault(); addImages(imgs); } });
  ta.addEventListener("drop", (e) => { const imgs = [...(e.dataTransfer?.files || [])].filter((f) => f.type.startsWith("image/")); if (imgs.length) { e.preventDefault(); addImages(imgs); } });
  // Gradify Ultra: photos of notes (handwritten too) become cards, written by Gradify AI (supabase/functions/study-pack)
  const photo = view.querySelector(".tl-photo");
  view.querySelector("[data-photo]").addEventListener("change", async (e) => {
    const files = [...e.target.files].slice(0, 5); e.target.value = "";
    if (!files.length) return;
    photo.hidden = false;
    const { PRO_ON_SALE } = await import("../data/billing.js");
    if (!PRO_ON_SALE) {
      photo.innerHTML = `<b>Photo to cards is coming with Gradify Ultra.</b><p class="sub">Gradify AI will read photos of your notes, handwriting included, and write the cards for you. Until then, type or paste your notes here and press Suggest cards.</p>`;
      return;
    }
    if (ctx.store?.mode !== "cloud") { photo.innerHTML = `<b>Sign in to use Gradify AI.</b><p class="sub"><a href="#/account">Sign in</a>, then try the photo again.</p>`; return; }
    photo.innerHTML = `<p class="sub">Reading ${files.length === 1 ? "your photo" : `${files.length} photos`}…</p>`;
    try {
      const images = await Promise.all(files.map(photoForAi));
      const { callFunction } = await import("../data/functions.js");
      const body = await callFunction(ctx.store, "study-pack", { mode: "pack", text: "", images, title: view.querySelector(".tl-title").value || "My notes", site: ctx.site || "Gradify", level: "undergraduate" }, { fallback: "Gradify AI couldn't read those photos. Try a clearer, closer photo." });
      const { deckOf } = await import("./convert.js");
      const lines = deckOf({ ...body.pack, title: body.pack?.title || "From your photo", topics: body.pack?.topics || [], equations: body.pack?.equations || [] });
      const n = parseDeck(lines).length;
      if (!n) throw new Error("Gradify AI couldn't find anything to make cards from in those photos.");
      ta.value = `${ta.value.replace(/\s*$/, "")}\n\n${lines}\n`; save();
      photo.innerHTML = `<b>${fmt(n, "card", "cards")} from your ${files.length === 1 ? "photo" : "photos"}.</b><p class="sub">Check each one against your notes: handwriting can be misread. Edit or delete any line in the box above.</p>`;
    } catch (err) {
      photo.innerHTML = `<b>That didn't work.</b><p class="sub">${esc(err.message || "Please try again.")}</p>`;
    }
  });
  view.querySelectorAll("[data-style]").forEach((b) => b.addEventListener("click", () => { d = saveDeck({ ...d, style: b.dataset.style }); view.querySelectorAll("[data-style]").forEach((x) => x.setAttribute("aria-checked", String(x === b))); }));
  const sugg = view.querySelector(".tl-sugg"), lessons = view.querySelector(".tl-lessons");
  const imp = view.querySelector(".tl-import"), impText = view.querySelector(".tl-import-text"), impGo = view.querySelector('[data-act="do-import"]'), impN = view.querySelector(".tl-imp-n");
  const impCount = () => { const r = importCards(impText.value); impGo.disabled = !r.lines.length; impN.textContent = impText.value.trim() ? `${fmt(r.lines.length, "card", "cards")} found${r.skipped ? `, ${r.skipped} skipped` : ""}` : ""; };
  impText.addEventListener("input", impCount);
  view.querySelector("[data-ifile]").addEventListener("change", async (e) => { const f = e.target.files[0]; if (!f) return; impText.value = await f.text(); impCount(); e.target.value = ""; });
  view.querySelector(".tl-edit").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act], [data-add], [data-addall]"); if (!b) return;
    if (b.dataset.act === "cloze") cloze();
    else if (b.dataset.act === "autocloze") autoGap();
    else if (b.dataset.act === "copy") { try { await navigator.clipboard.writeText(ta.value); ctx.toast?.("Deck copied."); } catch { ctx.toast?.("Couldn't copy: select the text and copy it."); } }
    else if (b.dataset.act === "anki") { const n = parseDeck(ta.value); if (!n.length) ctx.toast?.("No cards to export yet."); else download(`${slug(d.title)}-anki.csv`, ankiCsv(ta.value, parseDeck), "text/csv"); }
    else if (b.dataset.act === "import") { imp.hidden = !imp.hidden; if (!imp.hidden) impText.focus(); }
    else if (b.dataset.act === "do-import") { const r = importCards(impText.value); if (!r.lines.length) return; ta.value = `${ta.value.replace(/\s*$/, "")}\n\n# Imported\n${r.lines.join("\n")}\n`; impText.value = ""; imp.hidden = true; impGo.disabled = true; save(); ctx.toast?.(`${fmt(r.lines.length, "card", "cards")} imported${r.skipped ? `, ${r.skipped} skipped` : ""}.`); }
    else if (b.dataset.act === "suggest") {
      const s = await suggestCards(ta.value);
      sugg.hidden = false;
      sugg.innerHTML = s.length ? `<div class="tl-sh"><b>${fmt(s.length, "suggested card", "suggested cards")}</b> from your notes <button type="button" class="tl-mini" data-addall>Add all</button></div><ul>${s.map((x, i) => `<li><code>${esc(x)}</code><button type="button" class="tl-mini" data-add="${i}">Add</button></li>`).join("")}</ul>`
        : "<p class=\"sub\">No suggestions: write notes as \"Term: what it means\" or full sentences, and Gradify finds the cards in them.</p>";
      sugg._s = s;
    } else if (b.dataset.add != null) { ta.value = `${ta.value.replace(/\s*$/, "")}\n${sugg._s[+b.dataset.add]}\n`; b.closest("li").remove(); save(); }
    else if (b.dataset.addall != null) { ta.value = `${ta.value.replace(/\s*$/, "")}\n${sugg._s.join("\n")}\n`; sugg.hidden = true; save(); }
    else if (b.dataset.act === "lessons") {
      lessons.hidden = !lessons.hidden;
      if (!lessons.hidden && !lessons.childElementCount) {
        const on = new Set();
        lessonPicker(lessons, { isOn: (k) => on.has(k), onToggle: (h, g, f, yes) => { const k = factKey(h, f); if (!yes || on.has(k)) return; on.add(k); ta.value = `${ta.value.replace(/\s*$/, "")}\n${lineOf(f)}\n`; save(); } });
      }
    }
  });
  view.querySelector('[data-act="delete"]').addEventListener("click", async () => { if (await confirmDestructive({ title: `Delete "${d.title}"?`, body: "The deck and its review history go for good.", confirm: "Delete the deck" })) { deleteDeck(d.id); location.hash = "#/tools"; } });
  // one card at a time without typing the symbols (they are awkward on a phone keyboard), and symbol keys for the notes box
  const quick = view.querySelector(".tl-quick");
  quick.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = quick.front.value.trim(), b = quick.back.value.trim();
    if (!f || !b) { ctx.toast?.("Fill in both the front and the back."); (f ? quick.back : quick.front).focus(); return; }
    ta.value = `${ta.value.replace(/\s*$/, "")}\n${f} ${quick.both.checked ? "<>" : ">>"} ${b}\n`; save();
    quick.front.value = quick.back.value = ""; quick.front.focus(); ctx.toast?.("Card added.");
  });
  quick.addEventListener("click", (e) => {
    const k = e.target.closest("[data-ins]"); if (!k) return;
    const v = k.dataset.ins, a = ta.selectionStart; insert(v); if (v === "{{}}") ta.selectionStart = ta.selectionEnd = a + 2;
  });
  const split = view.querySelector(".tl-cards");
  view.querySelector(".tl-mtab").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pane-tab]"); if (!b) return;
    split.dataset.show = b.dataset.paneTab; view.querySelectorAll("[data-pane-tab]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  });
  paint();
}

// a photo ready for Gradify AI: at most 1568 px on its long side (larger is scaled down by the model anyway) as a JPEG
async function photoForAi(file) {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1568 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const url = c.toDataURL("image/jpeg", 0.85);
  return { type: "image/jpeg", data: url.slice(url.indexOf(",") + 1) };
}

async function review(view, ctx, d) {
  const all = parseDeck(d.text), sch = schedules(d.id);
  const src = await imageUrls(imagesIn(d.text));
  let queue = all.filter((c) => !sch[c.id] || isDue(sch[c.id]));
  const practice = !queue.length;
  if (practice) queue = [...all];
  if (!all.length) { view.innerHTML = `<div class="tl">${backLink(`#/tools/cards/${esc(d.id)}`, d.title)}<article class="panel glass"><h3>No cards yet</h3><p class="sub">Write a card on a line, such as <code>Front &gt;&gt; Back</code>.</p></article></div>`; return; }
  // the order: "smart" (what you're likeliest to have forgotten first, new cards spread through), mixed up, or as written
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* fine */ } };
  let order = lsGet(ORDER) || (lsGet(SHUF) === "0" ? "written" : lsGet(SHUF) === "1" ? "shuffle" : "smart");
  let typing = lsGet(TYPED) === "1";
  const pos = new Map(all.map((c, i) => [c.id, i]));
  const arrange = (cap = 20) => { queue = order === "shuffle" ? shuffled(queue) : order === "written" ? [...queue].sort((a, b) => pos.get(a.id) - pos.get(b.id)) : smartOrder(queue, sch, Date.now(), { recall: recallNow, newCap: practice ? Infinity : cap }); };
  if (d.style !== "inline") arrange();
  const total = queue.length; let done = 0, cur = null;
  const tally = { again: 0, hard: 0, good: 0, easy: 0 }, hist = [];
  const rate = (c, r) => {
    hist.push({ c, prev: sch[c.id], r }); tally[r]++;
    const st = schedule({ ...(sch[c.id] || {}), due_at: sch[c.id]?.due_at || new Date().toISOString() }, r);
    sch[c.id] = st; saveSchedule(d.id, c.id, st); done++;
    // a forgotten card comes back later in this session
    if (r === "again") queue.push(c);
  };
  // take back the last answer: the card's schedule goes back as it was, and the card is next
  const undo = () => {
    const h = hist.pop(); if (!h) return false;
    if (h.prev) { sch[h.c.id] = h.prev; saveSchedule(d.id, h.c.id, h.prev); } else { delete sch[h.c.id]; clearSchedule(d.id, h.c.id); }
    tally[h.r]--; done--;
    if (h.r === "again") { const i = queue.lastIndexOf(h.c); if (i >= 0) queue.splice(i, 1); }
    if (cur) queue.unshift(cur);
    queue.unshift(h.c); cur = null;
    return true;
  };
  const buttons = (c) => { const p = preview({ ...(sch[c.id] || {}), due_at: sch[c.id]?.due_at || new Date().toISOString() }); return `<div class="tl-rate">${RATINGS.map((r) => `<button type="button" class="tl-r tl-r-${r}" data-rate="${r}"><b>${r[0].toUpperCase()}${r.slice(1)}</b><span>${fmtInterval(p[r])}</span><kbd aria-hidden="true">${RATINGS.indexOf(r) + 1}</kbd></button>`).join("")}</div>`; };
  const ORDERS = { smart: "Smart order", shuffle: "Shuffled", written: "As written" };
  const top = (ended) => `<div class="sess-top"><a href="#/tools/cards/${esc(d.id)}" class="back">✕ End</a><span class="goal-bar"><i style="width:${Math.min(100, (done / Math.max(total, 1)) * 100)}%"></i></span><span class="sub">${Math.min(done + 1, total)} / ${total}${practice ? " · practice" : ""}</span>${d.style === "inline" ? "" : `<button type="button" class="tl-mini" data-undo ${hist.length ? "" : "disabled"} title="Take back your last answer (U)">↶ Undo</button>${ended ? "" : `<button type="button" class="tl-mini" data-order title="Smart puts the cards you're likeliest to have forgotten first. Click to change.">${ORDERS[order]}</button><button type="button" class="tl-mini" data-typed aria-pressed="${typing}" title="Type each answer and Gradify checks it (T)">Type answers</button>`}`}</div>`;
  const nextDue = () => { const t = Object.values(schedules(d.id)).map((x) => +new Date(x.due_at)).filter(Boolean).sort((x, y) => x - y)[0]; if (!t) return ""; const h = (t - Date.now()) / 36e5; return h <= 1 ? "in the next hour" : h < 24 ? `in ${Math.round(h)} hours` : h < 48 ? "tomorrow" : `in ${Math.round(h / 24)} days`; };
  const finish = () => {
    view.onkeydown = null;
    saveDeck({ ...d, summary: summaryOf(all, schedules(d.id)) });
    const parts = RATINGS.map((r) => [r, tally[r]]);
    view.innerHTML = `<div class="tl">${top(true)}<article class="panel glass tl-done"><span class="tl-k">Session complete</span><h2>${fmt(done, "answer", "answers")}</h2>
      <div class="tl-tally">${parts.map(([r, n]) => `<span class="tl-t tl-t-${r}"><b>${n}</b>${r[0].toUpperCase()}${r.slice(1)}</span>`).join("")}</div>
      <p class="sub">${nextDue() ? `Gradify scheduled each card for when you're about to forget it. Next review ${nextDue()}.` : "Gradify scheduled each card for when you're about to forget it."}</p>
      <div class="row-actions">${tally.again ? `<button type="button" class="btn btn-light lg" data-redo><span>Go again</span></button>` : ""}<a class="btn btn-primary lg" href="#/tools/cards/${esc(d.id)}"><span>Back to the deck</span></a><a class="btn btn-ghost lg" href="#/tools"><span>Tools</span></a></div></article></div>`;
    view.querySelector("[data-redo]")?.addEventListener("click", () => review(view, ctx, d));
    view.querySelector("[data-undo]")?.addEventListener("click", () => { if (undo()) next(); });
  };

  if (d.style === "inline") {
    // Inline: the cards in the order they're written, each answer hidden where it is
    const paint = () => {
      const left = queue.slice(0, 40);
      if (!left.length) return finish();
      view.innerHTML = `<div class="tl">${top()}<article class="panel glass tl-inline"><h3>${esc(d.title)}</h3><p class="sub">Tap a hidden answer to reveal it, then say how well you knew it.</p>
        <ol>${left.map((c, i) => `<li data-i="${i}"><div class="tl-q">${cardHtml(c.front, src)}</div><button type="button" class="tl-hide" data-show="${i}" aria-label="Reveal the answer">Reveal</button><div class="tl-a" hidden>${cardHtml(c.back, src)}${buttons(c)}</div></li>`).join("")}</ol></article></div>`;
      view.querySelector(".tl-inline").addEventListener("click", (e) => {
        const show = e.target.closest("[data-show]");
        if (show) { show.hidden = true; show.nextElementSibling.hidden = false; return; }
        const r = e.target.closest("[data-rate]"); if (!r) return;
        const li = r.closest("li"), c = left[+li.dataset.i];
        rate(c, r.dataset.rate); queue.splice(queue.indexOf(c), 1);   // answered (a forgotten one was added again at the end)
        li.classList.add("rated"); li.querySelector(".tl-rate").outerHTML = `<p class="tl-rated">${r.dataset.rate === "again" ? "Again: it'll come back" : "Scheduled"}</p>`;
        if (!view.querySelector(".tl-inline li:not(.rated)")) setTimeout(paint, 500);
      });
    };
    return paint();
  }
  // Card: one rectangular card at a time, flipped to see the answer
  const TYPE = { basic: "Card", reverse: "Reverse", concept: "Concept", cloze: "Cloze", multi: "Multi-line" };
  const next = () => {
    const c = queue.shift(); cur = c || null; if (!c) return finish();
    const slip = isLeech(sch[c.id]), canType = typing && c.type !== "cloze";
    view.innerHTML = `<div class="tl tl-review tl-cc">${top()}
      <div class="tl-card" role="button" tabindex="0" aria-live="polite" aria-label="Card: activate to reveal the answer"><div class="tl-c2h"><span class="tl-type">${TYPE[c.type]}</span><span class="tl-c2d">${esc(d.title)}</span></div>
        <span class="tl-face tl-front">${cardHtml(c.front, src)}<small>${canType ? "Type your answer below" : isTouch() ? "Tap the card to reveal the answer" : "Tap or press Space to reveal · H for a hint · 1–4 to rate"}</small></span>
        <p class="tl-hintline" hidden></p>
        <span class="tl-face tl-back" hidden><i class="tl-c2l">Answer</i>${cardHtml(c.back, src)}</span></div>
      ${slip ? `<p class="tl-slip">You've forgotten this one ${sch[c.id].lapses} times. After this, try rewriting it as a clearer question or splitting it: <a href="#/tools/cards/${esc(d.id)}">edit the deck</a>.</p>` : ""}
      ${canType ? `<form class="tl-typed"><input type="text" autocomplete="off" spellcheck="true" placeholder="Your answer" aria-label="Type your answer"><button type="submit" class="btn btn-primary lg btn-sm"><span>Check</span></button><button type="button" class="tl-mini" data-hint>Hint</button></form>` : `<div class="tl-hintrow"><button type="button" class="tl-mini" data-hint>Hint (H)</button></div>`}
      <p class="tl-verdict" hidden role="status"></p>
      <div class="tl-after" hidden>${buttons(c)}</div></div>`;
    const card = view.querySelector(".tl-card"), after = view.querySelector(".tl-after"), verdict = view.querySelector(".tl-verdict"), form = view.querySelector(".tl-typed"), hintEl = view.querySelector(".tl-hintline");
    let revealed = false;
    const flip = (suggest) => {
      if (revealed) return; revealed = true;
      card.classList.add("flipped"); card.querySelector(".tl-back").hidden = false; card.querySelector(".tl-front small").hidden = true; after.hidden = false; view.querySelector(".tl-hintrow")?.remove(); form?.remove();
      if (suggest) after.querySelector(`[data-rate=${suggest}]`).classList.add("suggested");
      after.querySelector(`[data-rate=${suggest || "good"}]`).focus({ preventScroll: true });
      if (isTouch()) setTimeout(() => after.scrollIntoView({ block: "end", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 30);   // the answer and the ratings together, without the keyboard
    };
    const hint = () => { if (revealed) return; hintEl.hidden = false; hintEl.textContent = hintFor(c.type === "cloze" ? (c.back.match(/\*\*([^*]+)\*\*/)?.[1] || c.back) : c.back); };
    card.addEventListener("click", () => { if (!canType) flip(); else form.querySelector("input").focus(); });
    view.querySelector("[data-hint]")?.addEventListener("click", hint);
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = checkAnswer(form.querySelector("input").value, c.back);
      verdict.hidden = false; verdict.className = `tl-verdict tl-v-${r.verdict}`;
      verdict.textContent = r.verdict === "right" ? "That's it." : r.verdict === "close" ? `Close. Missing: ${r.missing.slice(0, 5).join(", ")}.` : form.querySelector("input").value.trim() ? `Not quite. Look for: ${r.missing.slice(0, 5).join(", ")}.` : "Nothing typed: here is the answer.";
      flip(r.rating);
    });
    after.addEventListener("click", (e) => { const r = e.target.closest("[data-rate]"); if (r) { rate(c, r.dataset.rate); next(); } });
    view.querySelector("[data-undo]")?.addEventListener("click", () => { if (undo()) next(); });
    view.querySelector("[data-order]")?.addEventListener("click", () => { order = order === "smart" ? "shuffle" : order === "shuffle" ? "written" : "smart"; lsSet(ORDER, order); queue.unshift(cur); arrange(Infinity); next(); });
    view.querySelector("[data-typed]")?.addEventListener("click", () => { typing = !typing; lsSet(TYPED, typing ? "1" : "0"); queue.unshift(cur); next(); });
    view.onkeydown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const inInput = e.target.matches?.("input");
      if (!inInput && /^u$/i.test(e.key)) { if (undo()) next(); }
      else if (!inInput && /^h$/i.test(e.key)) hint();
      else if (!inInput && /^t$/i.test(e.key)) view.querySelector("[data-typed]")?.click();
      else if (!inInput && (e.key === " " || e.key === "Enter") && !revealed && !canType) { e.preventDefault(); flip(); }
      else if (revealed && /^[1-4]$/.test(e.key)) { rate(c, RATINGS[+e.key - 1]); next(); }
    };
    if (canType) form.querySelector("input").focus(); else card.focus();
  };
  next();
}
