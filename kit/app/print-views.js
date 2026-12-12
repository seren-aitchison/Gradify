// Printable planner and binder inserts (strategy minutes §30: the planner and binder ship first among physical
// products; docs/strategy/PHYSICAL.md). #/print shows a topic sheet or the Momentum tracker as paper pages (kit/game/inserts.js) in a colour of their choosing, and prints them through the browser (print CSS in
// kit/app/app.css: only the sheets print, one to a page, at A5 for ring planners and binders, or A4).
// Week, month, exam-date and divider pages are the Plan screen's "Print my planner pages" panel (kit/physical/), so
// there's one place for each kind of page; this screen links there and the panel links here.
// Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated and never carry the plan or topics.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { CATS } from "../data/features.js";
import { PAPER, INSERTS, paperTheme, topicSheetSvg, momentumSvg } from "../game/inserts.js";

const KEY = "gradify.inserts";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* fine */ } };
const ev_ = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const PAGES = Object.entries(INSERTS).filter(([k]) => k !== "week");   // the week page is the Plan's print panel
const COLOURS = Object.values(CATS).map((c) => [c.name, c.c]);

export async function renderPrint(view, c) {
  const st = { insert: "topic", paper: "a5", colour: COLOURS[0][1], topic: 0, ...read() };
  if (!PAGES.some(([k]) => k === st.insert)) st.insert = "topic";
  const s = c.x.s || {}, topics = (s.topics || []).filter((t) => t.cards > 0), docs = s.docs || [];
  view.innerHTML = `<section class="sup" aria-labelledby="pr-h">
    <header class="sup-head"><a class="sup-back" href="#/plan" aria-label="Back to the plan">${icon("x")}</a><span class="kicker">${icon("calendar")}Print</span><p class="sup-sub">Planner and binder pages made from your own plan, topics and days. Print them, or save them as a PDF from the print window.</p></header>
    <h1 id="pr-h" class="sup-title">Your plan, on paper.</h1>
    <form class="panel glass sup-card ins-form" data-ins>
      <div class="adm-preview">
        <label>Page<select class="input" name="insert">${PAGES.map(([k, v]) => `<option value="${k}" ${k === st.insert ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>
        <label data-for="topic">Topic<select class="input" name="topic">${topics.length ? topics.slice(0, 80).map((t, i) => `<option value="${i}" ${i === +st.topic ? "selected" : ""}>${esc(t.topic)}${docs.find((d) => d.id === t.documentId) ? ` (${esc(docs.find((d) => d.id === t.documentId).title)})` : ""}</option>`).join("") : `<option value="">Add notes to get topic sheets</option>`}</select></label>
        <label>Paper<select class="input" name="paper">${Object.entries(PAPER).map(([k, p]) => `<option value="${k}" ${k === st.paper ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>
        <fieldset class="sup-choice"><legend>Colour</legend>${COLOURS.map(([n, h]) => `<label class="sup-check"><input type="radio" name="colour" value="${h}" ${h === st.colour ? "checked" : ""}><span class="ins-swatch" style="background:#${h}" aria-hidden="true"></span>${esc(n)}</label>`).join("")}
          <label class="sup-check">Your own<input type="color" name="own" value="#${COLOURS.some(([, h]) => h === st.colour) ? "4641ff" : esc(st.colour)}"></label></fieldset>
      </div>
      <div class="sup-row"><button type="button" class="btn btn-primary pp-btn" data-print>${icon("print")}Print or save as PDF</button></div>
    </form>
    <p class="sup-sub">Week, month, exam-date and subject-divider pages: <a href="#/plan">Print my planner pages on the Plan</a>.</p>
    <div class="ins-sheets" aria-label="Preview"></div>
  </section>`;
  const root = view.firstElementChild, form = root.querySelector("[data-ins]"), out = root.querySelector(".ins-sheets");
  const draw = async () => {
    form.querySelectorAll("[data-for]").forEach((l) => { l.hidden = l.dataset.for !== st.insert; });
    const theme = paperTheme(st.colour), paper = st.paper;
    if (st.insert === "topic") {
      const t = topics[+st.topic] || topics[0];
      if (!t) { out.innerHTML = `<p class="sup-note">Topic sheets come from your notes. <a href="#/new">Add notes</a> and each topic gets its own sheet.</p>`; return; }
      const cards = (s.cards || []).filter((x) => x.document_id === t.documentId && (x.topic || "Cards") === t.topic && !x.suspended);
      out.innerHTML = topicSheetSvg({ topic: t.topic, source: docs.find((d) => d.id === t.documentId)?.title || "", cards, mastery: t.mastery ?? null, paper, theme });
    } else out.innerHTML = momentumSvg({ active: Object.keys(s.byDay || {}), paper, theme });
  };
  form.addEventListener("change", (e) => {
    const f = new FormData(form);
    Object.assign(st, { insert: f.get("insert"), paper: f.get("paper"), topic: f.get("topic") || 0 });
    st.colour = e.target.name === "own" ? e.target.value.replace("#", "") : String(f.get("colour") || st.colour);
    if (e.target.name === "own") form.querySelectorAll("[name=colour]").forEach((r) => { r.checked = false; });
    save(st); draw();
  });
  root.querySelector("[data-print]").addEventListener("click", () => {
    const P = PAPER[st.paper] || PAPER.a5, html = document.documentElement;
    const page = document.createElement("style"); page.id = "ins-page"; page.textContent = `@page { size: ${P.w}mm ${P.h}mm; margin: 0 }`;
    document.getElementById("ins-page")?.remove(); document.head.append(page);
    html.classList.add("ins-printing"); html.style.setProperty("--ins-w", `${P.w}mm`); html.style.setProperty("--ins-h", `${P.h}mm`);
    const done = () => { html.classList.remove("ins-printing"); page.remove(); removeEventListener("afterprint", done); };
    addEventListener("afterprint", done);
    ev_("planner_printed", { insert: st.insert, paper: st.paper });
    print();
  });
  await draw();
}
