// Import flashcards (#/import): from a CSV or spreadsheet, an Anki or Quizlet export, JSON, or plain lines.
//   1. Choose a file or paste.            What kind of file it is is worked out (kit/data/importer.js sniff).
//   2. See exactly what will come in.     The first cards as they'll look, the columns matched to question, answer and
//                                         topic (change any of them), lines left out and why, and duplicates: in the
//                                         file twice, or already in your sets. The same file imported before is noticed.
//   3. Import, with real progress.        In batches of 100 cards; the job is kept on this device as it goes, so a
//                                         failure (offline, a closed tab) can carry on from where it stopped.
//   4. What happened.                     How many came in, how many were skipped and why, and where they are.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { sniff, parseRows, guessMapping, toCards, duplicates, batches, fingerprint } from "../data/importer.js";
import { combobox, autosave } from "../ui/forms.js";

const JOB = "gradify.importJob", LOG = "gradify.imports";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const plural = (n, one, many = `${one}s`) => `${n.toLocaleString("en-GB")} ${n === 1 ? one : many}`;

export async function renderImport(view, { store, toast, site = "Gradify", subject = "" }) {
  const docs = await store.listDocuments().catch(() => []);
  let text = "", name = "", f = null, rows = [], m = null, job = read(JOB, null);
  view.innerHTML = `<section class="imp">
    <span class="kicker lo-kicker">${icon("upload")}Library</span>
    <div class="deck-head"><div><h1>Import flashcards</h1><p class="sub">From a spreadsheet (CSV), Anki or Quizlet, or a list of “question - answer” lines. You'll see exactly what comes in before anything is added.</p></div></div>
    <div id="imp-resume"></div>
    <form class="panel glass imp-in" id="imp-in">
      <label class="dropzone" id="imp-drop"><input type="file" id="imp-file" accept=".csv,.tsv,.txt,.json,text/csv,text/plain,application/json" data-no-draft><span class="dz-ico">${icon("upload")}</span><span><b>Drop a file here or choose one</b><em>CSV, TSV, Anki or Quizlet .txt export, JSON</em></span></label>
      <label class="sr-only" for="imp-text">Or paste</label>
      <textarea id="imp-text" name="text" rows="6" placeholder="…or paste: one card per line, e.g.\nmitosis - cell division making two identical cells"></textarea>
    </form>
    <div id="imp-preview" aria-live="polite"></div>
  </section>`;
  const $ = (s) => view.querySelector(s), preview = $("#imp-preview");
  const draft = autosave($("#imp-in"), "import");

  // an import that stopped part-way, from this device
  function paintResume() {
    job = read(JOB, null);
    $("#imp-resume").innerHTML = job && job.done < job.cards.length ? `<aside class="panel glass imp-resume" role="status"><p><b>An import stopped part-way:</b> ${plural(job.done, "card")} of ${plural(job.cards.length, "card")} from ${esc(job.name || "your file")} went into <a href="#/deck/${esc(job.setId)}">${esc(job.setTitle)}</a>${job.error ? ` (${esc(job.error)})` : ""}.</p><p class="row-actions"><button type="button" class="btn btn-primary lg btn-sm" data-resume><span>Carry on</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-forget><span>Leave it as it is</span></button></p></aside>` : "";
  }
  paintResume();
  $("#imp-resume").addEventListener("click", (e) => {
    if (e.target.closest("[data-resume]")) run(job);
    else if (e.target.closest("[data-forget]")) { localStorage.removeItem(JOB); paintResume(); }
  });

  async function take(file) {
    if (!file) return;
    if (file.size > 10e6) { preview.innerHTML = `<p class="gx-fmsg">That file is over 10 MB. Split it into smaller files and import them one at a time.</p>`; return; }
    name = file.name; text = await file.text(); $("#imp-text").value = text; analyse();
  }
  $("#imp-file").addEventListener("change", (e) => take(e.target.files[0]));
  const drop = $("#imp-drop");
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); take(e.dataTransfer.files[0]); });
  let t = 0;
  $("#imp-text").addEventListener("input", (e) => { text = e.target.value; if (!name) name = "Pasted cards"; clearTimeout(t); t = setTimeout(analyse, 250); });

  function analyse() {
    if (!text.trim()) { preview.innerHTML = ""; return; }
    f = sniff(text, name); rows = parseRows(text, f); m = guessMapping(rows);
    paint();
  }
  function paint() {
    const { cards, skipped } = toCards(rows, m);
    const fp = fingerprint(text), before = read(LOG, {})[fp];
    const colSel = (key, label, allowNone) => `<label><span>${label}</span><select data-map="${key}">${allowNone ? `<option value="">None</option>` : ""}${m.columns.map((c, i) => `<option value="${i}" ${m[key] === i ? "selected" : ""}>${esc(c || `Column ${i + 1}`)}</option>`).join("")}</select></label>`;
    preview.innerHTML = `<section class="panel glass imp-p" aria-labelledby="imp-ph">
      <h2 id="imp-ph">What will come in</h2>
      <p class="sub">${esc(f.label)} · ${plural(rows.length - (m.header ? 1 : 0), "line")} · <b>${plural(cards.length, "card")}</b>${skipped.length ? ` · ${plural(skipped.length, "line")} left out` : ""}</p>
      ${before ? `<p class="gx-fmsg warn">You imported this same file on ${esc(new Date(before.at).toLocaleDateString("en-GB", { day: "numeric", month: "long" }))}, into <a href="#/deck/${esc(before.setId)}">${esc(before.setTitle)}</a>. Importing it again adds the cards again, unless duplicates are skipped below.</p>` : ""}
      ${m.notes?.length ? m.notes.map((n) => `<p class="sub">${esc(n)}</p>`).join("") : ""}
      <div class="imp-map">${colSel("front", "Question", false)}${colSel("back", "Answer", false)}${colSel("topic", "Topic", true)}
        <label class="imp-chk"><input type="checkbox" data-header ${m.header ? "checked" : ""}> The first line is column names</label></div>
      <div class="imp-table" role="region" aria-label="The first cards" tabindex="0"><table><thead><tr><th>Question</th><th>Answer</th><th>Topic</th></tr></thead><tbody>${cards.slice(0, 8).map((c) => `<tr><td>${esc(c.front)}</td><td>${esc(c.back)}</td><td>${esc(c.topic || subject || "")}</td></tr>`).join("")}</tbody></table>${cards.length > 8 ? `<p class="sub">…and ${plural(cards.length - 8, "more card")}.</p>` : ""}</div>
      ${skipped.length ? `<details class="imp-skip"><summary>${plural(skipped.length, "line")} left out</summary><ul>${skipped.slice(0, 30).map((x) => `<li>Line ${x.line}: ${esc(x.why)}${x.front ? ` (“${esc(x.front.slice(0, 60))}”)` : ""}</li>`).join("")}</ul></details>` : ""}
      <div id="imp-dups"></div>
      <div class="imp-dest">
        <label><span>Put them in</span><select id="imp-to"><option value="new">A new set</option>${docs.map((d) => `<option value="${esc(d.id)}">${esc(d.title)}</option>`).join("")}</select></label>
        <label id="imp-newname"><span>Name of the new set</span><input id="imp-title" maxlength="120" value="${esc(name ? name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ") : "Imported cards")}"></label>
        <p class="sub">Topic for cards without one: <b>${esc(subject || "none")}</b> (from what you're studying).</p>
      </div>
      <p class="row-actions"><button type="button" class="btn btn-primary lg" id="imp-go" ${cards.length ? "" : "disabled"}><span>Import ${plural(cards.length, "card")}</span></button></p>
    </section>`;
    const to = $("#imp-to"); if (docs.length > 6) combobox(to, { placeholder: "Type a set's name" });
    to.addEventListener("change", () => { $("#imp-newname").hidden = to.value !== "new"; dupPaint(); });
    preview.querySelectorAll("[data-map]").forEach((s) => s.addEventListener("change", () => { m[s.dataset.map] = s.value === "" ? null : Number(s.value); paint(); }));
    preview.querySelector("[data-header]").addEventListener("change", (e) => { m = { ...guessMapping(e.target.checked ? rows : [rows[0].map((_, i) => `Column ${i + 1}`), ...rows]), front: m.front, back: m.back, topic: m.topic, header: e.target.checked }; if (!e.target.checked) m.columns = rows[0].map((_, i) => `Column ${i + 1}`); paint(); });
    // duplicates: against every card the learner has (or the chosen set), worked out once the cards are listed
    let dup = null;
    async function dupPaint() {
      const target = to.value, all = await store.listCards(target === "new" ? {} : { documentId: target }).catch(() => []);
      dup = duplicates(cards, all.map((c) => c.front));
      $("#imp-dups").innerHTML = dup.inFile.length || dup.already.length ? `<fieldset class="imp-dupf"><legend>Possible duplicates</legend>
        ${dup.inFile.length ? `<p>${plural(dup.inFile.length, "card")} ${dup.inFile.length === 1 ? "is" : "are"} in the file twice (e.g. line ${dup.inFile[0].line}, same as line ${dup.inFile[0].first}): only the first is imported.</p>` : ""}
        ${dup.already.length ? `<label class="imp-chk"><input type="checkbox" id="imp-skipdup" checked> Skip ${plural(dup.already.length, "card")} already in ${target === "new" ? "your sets" : "this set"} (same question)</label>` : ""}</fieldset>` : "";
      const n = dup.keep(Boolean($("#imp-skipdup")?.checked ?? true)).length;
      $("#imp-go span").textContent = `Import ${plural(n, "card")}`; $("#imp-go").disabled = !n;
      $("#imp-skipdup")?.addEventListener("change", () => { const k = dup.keep($("#imp-skipdup").checked).length; $("#imp-go span").textContent = `Import ${plural(k, "card")}`; $("#imp-go").disabled = !k; });
    }
    dupPaint();
    $("#imp-go").addEventListener("click", async () => {
      const keep = dup ? dup.keep(Boolean($("#imp-skipdup")?.checked ?? true)) : cards;
      const target = to.value;
      let setId = target, setTitle = docs.find((d) => d.id === target)?.title;
      if (target === "new") { setTitle = $("#imp-title").value.trim() || "Imported cards"; const doc = await store.addDocument({ title: setTitle, site, file_name: name || null, pages: null, text: "" }); setId = doc.id; }
      const j = { name, fp: fingerprint(text), setId, setTitle, cards: keep.map((c) => ({ front: c.front, back: c.back, topic: c.topic || subject || null })), done: 0, skipped: skipped.length + (cards.length - keep.length), at: Date.now() };
      write(JOB, j); run(j);
    });
  }

  async function run(j) {
    const parts = batches(j.cards, 100), total = j.cards.length;
    preview.innerHTML = `<section class="panel glass imp-run" aria-labelledby="imp-rh"><h2 id="imp-rh">Importing into ${esc(j.setTitle)}</h2>
      <div class="imp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${j.done}" aria-label="Cards imported"><i style="width:${(100 * j.done) / total}%"></i></div>
      <p class="sub" id="imp-count" aria-live="polite">${plural(j.done, "card")} of ${plural(total, "card")}</p></section>`;
    $("#imp-resume").innerHTML = "";
    const bar = preview.querySelector(".imp-bar"), count = $("#imp-count");
    try {
      for (let i = Math.floor(j.done / 100); i < parts.length; i++) {
        await store.addCards(parts[i].map((c) => ({ document_id: j.setId, front: c.front, back: c.back, topic: c.topic, edited: true })));
        j.done = Math.min(total, (i + 1) * 100); write(JOB, j);
        bar.setAttribute("aria-valuenow", String(j.done)); bar.querySelector("i").style.width = `${(100 * j.done) / total}%`;
        count.textContent = `${plural(j.done, "card")} of ${plural(total, "card")}`;
      }
    } catch (err) {
      j.error = err.message || "the connection dropped"; write(JOB, j);
      preview.innerHTML = ""; paintResume();
      toast(`The import stopped after ${plural(j.done, "card")}. Carry on when you're ready: nothing is lost.`, { tone: "warn" });
      return;
    }
    localStorage.removeItem(JOB); draft.clear();
    const log = read(LOG, {}); log[j.fp] = { setId: j.setId, setTitle: j.setTitle, at: new Date().toISOString(), n: total }; write(LOG, log);
    preview.innerHTML = `<section class="panel glass imp-done" role="status" aria-labelledby="imp-dh"><h2 id="imp-dh">${icon("check")} Imported ${plural(total, "card")}</h2>
      <p>Into <a href="#/deck/${esc(j.setId)}">${esc(j.setTitle)}</a>.${j.skipped ? ` ${plural(j.skipped, "line")} ${j.skipped === 1 ? "was" : "were"} left out (no question or answer, or a duplicate).` : ""}</p>
      <p class="row-actions"><a class="btn btn-primary lg" href="#/study/${esc(j.setId)}"><span>Study them now</span></a><a class="btn btn-ghost lg" href="#/deck/${esc(j.setId)}"><span>See and edit the set</span></a><a class="btn btn-ghost lg" href="#/import"><span>Import another file</span></a></p></section>`;
  }
  // a draft of pasted text from before: restored by autosave's bar; analyse it straight away
  if ($("#imp-text").value) { text = $("#imp-text").value; name ||= "Pasted cards"; analyse(); }
  $("#imp-in").addEventListener("change", () => { if ($("#imp-text").value !== text) { text = $("#imp-text").value; analyse(); } });
}
