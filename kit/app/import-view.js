// Import flashcards (#/import): from a CSV or spreadsheet, an Anki or Quizlet export, JSON, or plain lines.
//   1. Choose a file or paste.            What kind of file it is is worked out (kit/data/importer.js sniff).
//   2. See exactly what will come in.     The first cards as they'll look, the columns matched to question, answer and
//                                         topic (change any of them), lines left out and why, and duplicates: in the
//                                         file twice, or already in your sets. The same file imported before is noticed.
//   3. Import, with real progress.        In batches of 100 cards; the job is kept on this device as it goes, so a
//                                         failure (offline, a closed tab) can carry on from where it stopped.
//   4. What happened.                     How many came in, how many were skipped and why, and where they are.
import { esc } from "../core/text.js";
import { notify } from "../ui/inbox.js";
import { icon } from "../core/icons.js";
import { sniff, parseRows, guessMapping, toCards, duplicates, batches, fingerprint } from "../data/importer.js";
import { quizRows } from "../data/quizexport.js";
import { combobox, autosave } from "../ui/forms.js";
import { segmentedHtml, wireSegmented } from "../ui/disclosure.js";

const JOB = "gradify.importJob", LOG = "gradify.imports";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const drop = (k) => { try { localStorage.removeItem(k); } catch { /* storage unavailable: nothing to clean up */ } };
const ROLES = [["front", "Question"], ["back", "Answer"], ["topic", "Topic"], ["", "Leave out"]];
const plural = (n, one, many = `${one}s`) => `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;

export async function renderImport(view, opts) {
  const { store, toast, site = "Gradify", subject = "" } = opts;
  const docs = await store.listDocuments().catch(() => []);
  let text = "", name = "", f = null, rows = [], m = null, job = read(JOB, null);
  view.innerHTML = `<section class="imp">
    <span class="kicker lo-kicker">${icon("upload")}Library</span>
    <div class="deck-head"><div><h1>Import flashcards</h1><p class="sub">From a spreadsheet (CSV or Excel), Anki, Quizlet, a Kahoot, Quizizz or Blooket quiz, or a list of “question - answer” lines. You'll see exactly what comes in before anything is added.</p></div></div>
    <ol class="imp-steps" aria-label="Import steps"><li class="here" data-s="1"><i>1</i>Choose</li><li data-s="2"><i>2</i>Check</li><li data-s="3"><i>3</i>Import</li></ol>
    <div id="imp-resume"></div>
    <div class="panel glass imp-src" id="imp-src" hidden></div>
    <form class="panel glass imp-in" id="imp-in">
      <label class="dropzone" id="imp-drop"><input type="file" id="imp-file" accept=".csv,.tsv,.txt,.json,.xlsx,text/csv,text/plain,application/json,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" data-no-draft><span class="dz-ico">${icon("upload")}</span><span><b><span class="dz-mouse">Drop a file here or choose one</span><span class="dz-touch">Choose a file</span></b><em>CSV, TSV, Anki or Quizlet .txt export, JSON</em></span></label>
      <label class="sr-only" for="imp-text">Or paste</label>
      <textarea id="imp-text" name="text" rows="6" placeholder="…or paste: one card per line, e.g.\nmitosis - cell division making two identical cells"></textarea>
      <div class="yt-add"><label class="sr-only" for="imp-link">Google Sheet link</label><input id="imp-link" type="url" inputmode="url" placeholder="…or a Google Sheet link (shared as “Anyone with the link”)" autocomplete="off"><button type="button" class="btn btn-ghost" id="imp-link-go"><span>Get the sheet</span></button></div><p class="sub" id="imp-link-msg" aria-live="polite"></p>
    </form>
    <div id="imp-preview" aria-live="polite"></div>
  </section>`;
  const $ = (s) => view.querySelector(s), preview = $("#imp-preview");
  const draft = autosave($("#imp-in"), "import");
  const stepTo = (n) => view.querySelectorAll(".imp-steps li").forEach((li) => { const k = Number(li.dataset.s); li.className = k < n ? "done" : k === n ? "here" : ""; li.toggleAttribute("aria-current", k === n); });
  // once a file is chosen, the drop zone folds into one line saying what it is, with a way to choose another
  function showSource() {
    const src = $("#imp-src"), fromFile = name && name !== "Pasted cards";
    src.hidden = !fromFile; $("#imp-in").hidden = Boolean(fromFile);
    if (fromFile) src.innerHTML = `<span class="imp-src-ic">${icon("layers")}</span><span><b>${esc(name)}</b><em>${esc(f?.label || "")}${rows.length ? ` · ${plural(rows.length, "line")}` : ""}</em></span><button type="button" class="btn btn-ghost lg btn-sm" data-other><span>Choose another</span></button>`;
  }
  $("#imp-src").addEventListener("click", (e) => { if (!e.target.closest("[data-other]")) return; name = ""; text = ""; $("#imp-text").value = ""; $("#imp-file").value = ""; preview.innerHTML = ""; showSource(); stepTo(1); $("#imp-file").click(); });

  // an import that stopped part-way, from this device
  function paintResume() {
    job = read(JOB, null);
    if (job && !Array.isArray(job.cards)) { drop(JOB); job = null; }   // not a job this screen can carry on (e.g. an older probe)
    $("#imp-resume").innerHTML = job && job.done < job.cards.length ? `<aside class="panel glass imp-resume" role="status"><p><b>An import stopped part-way:</b> ${plural(job.done, "card")} of ${plural(job.cards.length, "card")} from ${esc(job.name || "your file")} went into <a href="#/deck/${esc(job.setId)}">${esc(job.setTitle)}</a>${job.error ? ` (${esc(job.error)})` : ""}.</p><p class="row-actions"><button type="button" class="btn btn-primary lg btn-sm" data-resume><span>Carry on</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-forget><span>Leave it as it is</span></button></p></aside>` : "";
  }
  paintResume();
  $("#imp-resume").addEventListener("click", (e) => {
    if (e.target.closest("[data-resume]")) run(job);
    else if (e.target.closest("[data-forget]")) { drop(JOB); paintResume(); }
  });

  async function take(file) {
    if (!file) return;
    if (file.size > 10e6) { preview.innerHTML = `<p class="gx-fmsg">That file is over 10 MB. Split it into smaller files and import them one at a time.</p>`; return; }
    name = file.name;
    // an Excel workbook (Kahoot's export, a teacher's sheet): read in the browser and handed on as tab-separated text, like any other file
    if (/\.xlsx$/i.test(name)) {
      try { const { xlsxRows, rowsToTsv } = await import("../data/xlsx.js"); text = rowsToTsv(await xlsxRows(new Uint8Array(await file.arrayBuffer()))); }
      catch (e) { preview.innerHTML = `<p class="gx-fmsg">${esc(e.message)}</p>`; return; }
    } else text = await file.text();
    $("#imp-text").value = text; analyse();
  }
  $("#imp-file").addEventListener("change", (e) => take(e.target.files[0]));
  // a Google Sheet shared with "anyone with the link": read by the drive-import function and handled like any pasted lines
  $("#imp-link-go").addEventListener("click", async () => {
    const url = $("#imp-link").value.trim(), msg = $("#imp-link-msg"); if (!url) return;
    msg.textContent = "Reading the sheet…";
    try {
      const { callFunction } = await import("../data/functions.js"), d = await callFunction(store, "drive-import", { url }, { fallback: "Couldn't read that Google file." });
      name = `${d.title}.csv`; text = d.text; $("#imp-text").value = text; msg.textContent = ""; analyse();
    } catch (err) { msg.textContent = err.message || "Couldn't read that sheet."; }
  });
  const zone = $("#imp-drop");
  zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("over"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("over"));
  zone.addEventListener("drop", (e) => { e.preventDefault(); zone.classList.remove("over"); take(e.dataTransfer.files[0]); });
  let t = 0;
  $("#imp-text").addEventListener("input", (e) => { text = e.target.value; if (!name) name = "Pasted cards"; clearTimeout(t); t = setTimeout(analyse, 250); });

  function analyse() {
    if (!text.trim()) { preview.innerHTML = ""; stepTo(1); return; }
    f = sniff(text, name); rows = parseRows(text, f);
    // a quiz game's export (Kahoot, Quizizz, Blooket): the question and its correct answer become a card
    const quiz = quizRows(rows);
    if (quiz) { rows = quiz.rows; f = { ...f, format: "quiz", label: quiz.label }; }
    m = guessMapping(rows);
    if (quiz) m.notes = [`Each question and its correct answer become a card; the wrong options are left out.`, ...quiz.skipped.slice(0, 5)];
    showSource(); stepTo(2); paint();
  }
  // where the cards go, kept outside the preview so correcting a column doesn't reset it
  let dest = "new", destId = "", setName = "", running = false;
  function paint() {
    const { cards, skipped } = toCards(rows, m);
    const fp = fingerprint(text), before = read(LOG, {})[fp];
    const roleOf = (i) => (m.front === i ? "front" : m.back === i ? "back" : m.topic === i ? "topic" : "");
    const body = rows.slice(m.header ? 1 : 0, (m.header ? 1 : 0) + 5), missing = m.front == null ? "question" : m.back == null ? "answer" : "";
    // the file as it is, each column headed by what it becomes: mapping and preview are one table
    const head = m.columns.map((c, i) => `<th class="r-${roleOf(i) || "none"}"><label><span class="sr-only">${esc(c || `Column ${i + 1}`)} becomes</span><select data-col="${i}">${ROLES.map(([v, t]) => `<option value="${v}" ${roleOf(i) === v ? "selected" : ""}>${t}</option>`).join("")}</select></label><small>${esc(c || `Column ${i + 1}`)}</small></th>`).join("");
    const cell = (r, i) => `<td class="r-${roleOf(i) || "none"}">${esc(String(r[i] ?? "").slice(0, 160))}</td>`;
    const look = cards.slice(0, 3).map((c) => `<article class="imp-card"><p class="imp-card-q">${esc(c.front)}</p><p class="imp-card-a">${esc(c.back)}</p>${c.topic || subject ? `<span class="imp-card-t">${esc(c.topic || subject)}</span>` : ""}</article>`).join("");
    preview.innerHTML = `<section class="panel glass imp-p" aria-labelledby="imp-ph">
      <div class="imp-p-head"><h2 id="imp-ph">Check what comes in</h2><p class="imp-sum"><b>${plural(cards.length, "card")}</b>${skipped.length ? `<span>${plural(skipped.length, "line")} left out</span>` : ""}</p></div>
      ${before ? `<p class="gx-fmsg warn">You imported this same file on ${esc(new Date(before.at).toLocaleDateString("en-GB", { day: "numeric", month: "long" }))}, into <a href="#/deck/${esc(before.setId)}">${esc(before.setTitle)}</a>. Importing it again adds the cards again, unless duplicates are skipped below.</p>` : ""}
      ${m.notes?.length ? m.notes.map((n) => `<p class="sub">${esc(n)}</p>`).join("") : ""}
      <p class="imp-hint">Each column's heading says what it becomes. Change any of them.</p>
      <div class="imp-table" role="region" aria-label="Your file, and what each column becomes" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${body.map((r) => `<tr>${m.columns.map((_, i) => cell(r, i)).join("")}</tr>`).join("")}</tbody></table></div>
      <label class="imp-chk"><input type="checkbox" data-header ${m.header ? "checked" : ""}> The first line is column names</label>
      ${missing ? `<p class="gx-fmsg">Choose which column is the ${missing}.</p>` : `<h3 class="imp-h3">How they'll look</h3><div class="imp-cards">${look}${cards.length > 3 ? `<p class="imp-more">and ${plural(cards.length - 3, "more")}</p>` : ""}</div>`}
      ${skipped.length ? `<details class="imp-skip"><summary>Why ${plural(skipped.length, "line")} ${skipped.length === 1 ? "is" : "are"} left out</summary><ul>${skipped.slice(0, 30).map((x) => `<li>Line ${x.line}: ${esc(x.why)}${x.front ? ` (“${esc(x.front.slice(0, 60))}”)` : ""}</li>`).join("")}</ul></details>` : ""}
      <div id="imp-dups"></div>
      <div class="imp-dest">
        <div class="imp-dest-k">Put them in</div>
        ${docs.length ? segmentedHtml("dest", [["new", "A new set"], ["existing", "A set I have"]], dest, "Where to put them") : ""}
        <label id="imp-newname" ${dest === "new" ? "" : "hidden"}><span class="sr-only">Name of the new set</span><input id="imp-title" maxlength="120" value="${esc(setName || (name && name !== "Pasted cards" ? name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ") : "Imported cards"))}"></label>
        <label id="imp-pick" ${dest === "new" ? "hidden" : ""}><span class="sr-only">Which set</span><select id="imp-to"><option value="new" hidden>A new set</option>${docs.map((d) => `<option value="${esc(d.id)}">${esc(d.title)}</option>`).join("")}</select></label>
        ${subject ? `<p class="imp-hint">Cards without a topic go under <b>${esc(subject)}</b>, what you're studying.</p>` : ""}
      </div>
      <p class="row-actions"><button type="button" class="btn btn-primary lg" id="imp-go" disabled><span>Import ${plural(cards.length, "card")}</span></button></p>
    </section>`;
    preview.querySelectorAll("[data-col]").forEach((sel) => sel.addEventListener("change", () => {
      const i = Number(sel.dataset.col), role = sel.value;
      for (const k of ["front", "back", "topic"]) if (m[k] === i) m[k] = null;   // a column has one role
      if (role) m[role] = i;                                                   // and a role one column
      paint();
    }));
    const to = $("#imp-to"); to.value = dest === "new" ? "new" : (docs.some((d) => d.id === destId) ? destId : docs[0]?.id || "new");
    $("#imp-title").addEventListener("input", (e) => { setName = e.target.value; });
    if (docs.length > 6) combobox(to, { placeholder: "Type a set's name" });
    to.addEventListener("change", () => { if (to.value !== "new") destId = to.value; dupPaint(); });
    wireSegmented(preview, (v) => { dest = v; $("#imp-newname").hidden = v !== "new"; $("#imp-pick").hidden = v === "new"; to.value = v === "new" ? "new" : (docs.some((d) => d.id === destId) ? destId : docs[0]?.id || "new"); to.dispatchEvent(new Event("change")); if (v === "new") $("#imp-title").focus(); });
    preview.querySelector("[data-header]").addEventListener("change", (e) => { m = { ...guessMapping(e.target.checked ? rows : [rows[0].map((_, i) => `Column ${i + 1}`), ...rows]), front: m.front, back: m.back, topic: m.topic, header: e.target.checked }; if (!e.target.checked) m.columns = rows[0].map((_, i) => `Column ${i + 1}`); paint(); });
    // duplicates: against every card the learner has (or the chosen set), worked out once the cards are listed
    let dup = null, seq = 0;
    async function dupPaint() {
      const mine = ++seq, target = to.value; dup = null; $("#imp-go").disabled = true;   // Import waits for the check
      const all = await store.listCards(target === "new" ? {} : { documentId: target }).catch(() => []);
      if (mine !== seq || !preview.contains(to)) return;   // a newer choice, or a repainted preview, has taken over
      dup = duplicates(cards, all.map((c) => c.front));
      $("#imp-dups").innerHTML = dup.inFile.length || dup.already.length ? `<fieldset class="imp-dupf"><legend>Possible duplicates</legend>
        ${dup.inFile.length ? `<p>${plural(dup.inFile.length, "card")} ${dup.inFile.length === 1 ? "is" : "are"} in the file twice (e.g. line ${dup.inFile[0].line}, same as line ${dup.inFile[0].first}): only the first is imported.</p>` : ""}
        ${dup.already.length ? `<label class="imp-chk"><input type="checkbox" id="imp-skipdup" checked> Skip ${plural(dup.already.length, "card")} already in ${target === "new" ? "your sets" : "this set"} (same question)</label>` : ""}</fieldset>` : "";
      const n = dup.keep(Boolean($("#imp-skipdup")?.checked ?? true)).length;
      $("#imp-go span").textContent = `Import ${plural(n, "card")}`; $("#imp-go").disabled = !n || Boolean(missing);
      $("#imp-skipdup")?.addEventListener("change", () => { const k = dup.keep($("#imp-skipdup").checked).length; $("#imp-go span").textContent = `Import ${plural(k, "card")}`; $("#imp-go").disabled = !k; });
    }
    dupPaint();
    $("#imp-go").addEventListener("click", async () => {
      if (!dup || running || missing) return;
      const keep = dup.keep(Boolean($("#imp-skipdup")?.checked ?? true));
      const target = to.value;
      let setId = target, setTitle = docs.find((d) => d.id === target)?.title, made = null;
      const refused = () => toast("This browser isn't letting Gradify save the import's progress (storage is full or blocked), so nothing was imported. Free some space, or try a smaller file.", { tone: "warn" });
      if (target === "new") { setTitle = $("#imp-title").value.trim() || "Imported cards"; made = await store.addDocument({ title: setTitle, site, file_name: name || null, pages: null, text: "" }); setId = made.id; }
      const j = { name, fp: fingerprint(text), setId, setTitle, cards: keep.map((c) => ({ front: c.front, back: c.back, topic: c.topic || subject || null })), done: 0, skipped: skipped.length + (cards.length - keep.length), at: Date.now() };
      // the job is kept on this device first, so it can carry on if it stops; without that, nothing is added
      // (a refused write leaves any earlier unfinished import's checkpoint as it was)
      if (!write(JOB, j)) {
        if (made) await store.deleteDocument(made.id).catch(() => {});   // only the set made just now, never one chosen
        refused(); return;
      }
      run(j);
    });
  }

  async function run(j) {
    if (running) return;
    running = true;
    const parts = batches(j.cards, 100), total = j.cards.length, resumed = j.done > 0 || Boolean(j.error);
    stepTo(3); $("#imp-src").hidden = true; $("#imp-in").hidden = true;
    preview.innerHTML = `<section class="panel glass imp-run" aria-labelledby="imp-rh"><h2 id="imp-rh">Importing into ${esc(j.setTitle)}</h2>
      <div class="imp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${j.done}" aria-label="Cards imported"><i style="width:${(100 * j.done) / total}%"></i></div>
      <p class="sub" id="imp-count" aria-live="polite">${plural(j.done, "card")} of ${plural(total, "card")}</p></section>`;
    $("#imp-resume").innerHTML = "";
    const bar = preview.querySelector(".imp-bar"), count = $("#imp-count");
    try {
      for (let i = Math.floor(j.done / 100); i < parts.length; i++) {
        let part = parts[i];
        // carrying on: the batch that stopped may have been saved before the connection dropped, so leave out what's there
        if (resumed && i === Math.floor(j.done / 100)) {
          const have = new Set((await store.listCards({ documentId: j.setId })).map((c) => `${c.front}\u0000${c.back}`));
          part = part.filter((c) => !have.has(`${c.front}\u0000${c.back}`));
        }
        if (part.length) await store.addCards(part.map((c) => ({ document_id: j.setId, front: c.front, back: c.back, topic: c.topic, edited: true })));
        j.done = Math.min(total, (i + 1) * 100);
        if (!write(JOB, j)) throw Object.assign(new Error("this browser stopped saving the import's progress"), { checkpoint: true });
        bar.setAttribute("aria-valuenow", String(j.done)); bar.querySelector("i").style.width = `${(100 * j.done) / total}%`;
        count.textContent = `${plural(j.done, "card")} of ${plural(total, "card")}`;
      }
    } catch (err) {
      running = false;
      j.error = err.message || "the connection dropped";
      const kept = write(JOB, j);
      preview.innerHTML = "";
      // kept in the notification centre too, so it's there to come back to from anywhere
      notify({ kind: "import", key: `import:${j.fp}`, cat: "important", title: `Import stopped after ${plural(j.done, "card")}`, body: `Of ${plural(total, "card")}, into ${j.setTitle}. Carry on from where it stopped: nothing is lost.`, href: "app.html#/import", actions: ["open"] }, { pop: false });
      if (kept) { paintResume(); toast(`The import stopped after ${plural(j.done, "card")}. Carry on when you're ready: nothing is lost.`, { tone: "warn" }); }
      else {
        // the progress couldn't be kept on this device: say plainly where things stand, and offer the same job from here
        job = j;
        $("#imp-resume").innerHTML = `<aside class="panel glass imp-resume" role="alert"><p><b>The import stopped after ${plural(j.done, "card")}</b> of ${plural(total, "card")}, into <a href="#/deck/${esc(j.setId)}">${esc(j.setTitle)}</a>. This browser isn't saving its progress, so carry on now, before leaving this page.</p><p class="row-actions"><button type="button" class="btn btn-primary lg btn-sm" data-resume><span>Carry on</span></button></p></aside>`;
      }
      $("#imp-in").hidden = false; stepTo(2);
      return;
    }
    running = false;
    drop(JOB); draft.clear();
    const log = read(LOG, {}); log[j.fp] = { setId: j.setId, setTitle: j.setTitle, at: new Date().toISOString(), n: total }; write(LOG, log);
    // the outcome stays in the notification centre (the screen here already shows it, so no pop-up)
    notify({ kind: "import", key: `import:${j.fp}`, title: `Imported ${plural(total, "card")}`, body: `Into ${j.setTitle}.${j.skipped ? ` ${plural(j.skipped, "line")} left out.` : ""}`, href: `app.html#/study/${encodeURIComponent(j.setId)}` }, { pop: false });
    preview.innerHTML = `<section class="panel glass imp-done" role="status" aria-labelledby="imp-dh"><h2 id="imp-dh">${icon("check")} Imported ${plural(total, "card")}</h2>
      <p>Into <a href="#/deck/${esc(j.setId)}">${esc(j.setTitle)}</a>.${j.skipped ? ` ${plural(j.skipped, "line")} ${j.skipped === 1 ? "was" : "were"} left out (no question or answer, or a duplicate).` : ""}</p>
      <p class="row-actions"><a class="btn btn-primary lg" href="#/study/${esc(j.setId)}"><span>Study them now</span></a><a class="btn btn-ghost lg" href="#/deck/${esc(j.setId)}"><span>See and edit the set</span></a><button type="button" class="btn btn-ghost lg" data-again><span>Import another file</span></button></p></section>`;
    // a fresh start on the same screen: the chooser back, and a new draft
    preview.querySelector("[data-again]").addEventListener("click", () => { renderImport(view, opts); });
  }
  // a draft of pasted text from before: restored by autosave's bar; analyse it straight away
  if ($("#imp-text").value) { text = $("#imp-text").value; name ||= "Pasted cards"; analyse(); }
  // cards pasted into Add notes and sent here (kit/app/main.js: "Import it as flashcards instead")
  import("../data/handoff.js").then(async ({ takeHandoff }) => { const h = await takeHandoff(); if (h?.from === "cards" && h.text) { text = h.text; name = h.title || "Pasted cards"; $("#imp-text").value = text; analyse(); } }).catch(() => {});
  $("#imp-in").addEventListener("change", () => { if ($("#imp-text").value !== text) { text = $("#imp-text").value; analyse(); } });
}
