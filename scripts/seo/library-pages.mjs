// The public resource library's pages (docs/LIBRARY.md). The index and the rules are built with the other search
// pages (scripts/build-seo.mjs); at deploy, scripts/build-library.mjs rebuilds the index with every approved pack and
// writes one page per pack (/library/<slug>/). Only packs a moderator approved exist here; each page re-checks on
// load that it's still published, and says so and stops being indexable if it was taken down since the last build.
import { esc, SUBJECT_FIRST, flashcardQuiz, fitDesc } from "./shell.mjs";
import { readFileSync, existsSync } from "node:fs";

const catalogue = JSON.parse(readFileSync(new URL("../../kit/api/v1/catalogue.json", import.meta.url), "utf8")).courses;
const LEVEL = { gcse: "GCSE", "a-level": "A level", university: "University", other: "General" };
const subjectName = (s) => catalogue.find((c) => c.slug === s)?.name || s.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
const U = "2026-12-02";
// a pack's preview image: its subject's card when there is one
export const ogFor = (subject) => (existsSync(new URL(`../../assets/og/subjects/${subject}.jpg`, import.meta.url)) ? `assets/og/subjects/${subject}.jpg` : null);

export function libraryIndex(resources = [], { built = null } = {}) {
  const bySubject = new Map();
  for (const r of resources) { if (!bySubject.has(r.subject)) bySubject.set(r.subject, []); bySubject.get(r.subject).push(r); }
  return {
    path: "library/index.html", title: "Free Flashcard Sets Made by Students: Gradify Library", ogType: "website", updated: built || U,
    description: "Free flashcard sets made by students and checked by Gradify before they're published. Study any set in your browser, then save it to your own Gradify.",
    crumbs: [["Library", "library/"]],
    body: `<h1>The Gradify library</h1><p class="answer">Flashcard sets made by students, each checked by a person at Gradify before it's published. Study any set here, free and without an account, then save it to your own Gradify to keep revising it.</p>
    ${SUBJECT_FIRST}
    ${resources.length ? [...bySubject].sort((a, b) => b[1].length - a[1].length).map(([s, list]) => `<h2>${esc(subjectName(s))}</h2><ul class="cards">${list.map((r) => `<li><a href="/library/${esc(r.slug)}/">${esc(r.title)}</a><span>${esc(LEVEL[r.level] || "")} · ${r.cards.length} cards</span></li>`).join("")}</ul>`).join("\n")
      : `<p>The first sets are being reviewed now. In the meantime, <a href="/revision/">revise a topic</a> or <a href="/app.html#/new" data-cta="library-own">make flashcards from your own notes</a>.</p>`}
    <h2>Share your own</h2><p>Made a good set in Gradify? Open it in the app and choose “Submit to the library”. It's checked before anyone else can see it, and you can withdraw it whenever you like. Read the <a href="/library/rules/">library rules</a> first.</p>`,
  };
}

export function libraryRules() {
  return {
    path: "library/rules/index.html", title: "Gradify Library Rules, Reporting and Copyright Takedown", ogType: "article", updated: U,
    description: "What can be shared in the Gradify library, how every set is checked before it's public, how to report one, and how copyright owners ask for removal.",
    crumbs: [["Library", "library/"], ["Rules", "library/rules/"]],
    body: `<h1>Library rules, reporting and takedown</h1><p class="answer">The Gradify library is for study material students wrote themselves. Nothing is public until a person at Gradify has checked it, and anything reported for copyright, personal information or inappropriate content is taken down straight away while it's reviewed.</p>
    <h2>What you can share</h2><ul><li>Flashcards and notes you wrote yourself, in your own words.</li><li>Accurate, useful material for a subject and level you name.</li></ul>
    <h2>What you can't share</h2><ul><li>Anything copied from textbooks, paid revision guides or commercial revision packs.</li><li>Past papers, specimen papers, mark schemes or other exam-board material.</li><li>Anyone's personal details: names with contact details, email addresses, phone numbers, social media handles, or information about other students.</li><li>Anything offensive, misleading or unrelated to studying, and spam.</li></ul>
    <h2>How sets are checked</h2><p>Every submission is private and waits in a review queue. A Gradify moderator reads every card before approving it; sets that repeat an existing one, are too thin to help, or break these rules aren't published. Only approved sets get a public page, and only those can appear in search engines. Authors can withdraw their set at any time.</p>
    <h2>Reporting a set</h2><p>Every published set has a “Report this set” button. Reports of copyright infringement, personal information or inappropriate content take the set down immediately until a moderator has reviewed it; other reports (for example a wrong answer) go to the review queue.</p>
    <h2>Copyright owners: asking for removal</h2><p>If you believe a set reproduces material you own, use “Report this set” on its page and choose “Copyright”: it is taken down at once. To follow up, email <a href="mailto:hello@getgradify.com?subject=Library%20copyright%20notice">hello@getgradify.com</a> with the set's address, the work you own, and how to contact you. We'll confirm the outcome, and repeated infringers lose access to the library.</p>
    <p class="hub-back"><a href="/library/">← Back to the library</a></p>`,
  };
}

/** One approved pack's page: study it here, save it, report it. */
export function libraryPage(r, { supabaseUrl, anonKey }) {
  const subject = subjectName(r.subject), level = LEVEL[r.level] || "", cards = r.cards.slice(0, 60);
  const desc = `${cards.length} free ${level ? `${level} ` : ""}${subject} flashcards${r.description ? `: ${r.description}` : ", made by a student and checked by Gradify"}`; const descFit = fitDesc(desc);
  const data = JSON.stringify({ id: r.id, title: r.title, cards: cards.map(([f, b, t]) => ({ front: f, back: b, topic: t || "Cards" })) }).replace(/</g, "\\u003c");
  return {
    path: `library/${r.slug}/index.html`, title: `${r.title}: ${level ? `${level} ` : ""}${subject} Flashcards`.slice(0, 70), description: descFit, updated: String(r.published_at || U).slice(0, 10), ogType: "article",
    crumbs: [["Library", "library/"], [r.title, `library/${r.slug}/`]],
    schema: [{ "@type": "LearningResource", name: r.title, description: desc, url: `https://getgradify.com/library/${r.slug}/`, learningResourceType: "Flashcards", educationalLevel: level || undefined, about: subject, isAccessibleForFree: true, inLanguage: "en-GB", publisher: { "@id": "https://getgradify.com/#org" } }, flashcardQuiz(`${r.title} flashcards`, subject, cards.map(([f, b]) => [f, b]), level || undefined)].filter(Boolean),
    body: `<h1>${esc(r.title)}</h1><p class="answer">${esc(r.description || `${cards.length} flashcards on ${subject}${level ? ` at ${level} level` : ""}, made by a student and checked by Gradify before publishing.`)}</p>
    <p class="sub">${esc(subject)}${level ? ` · ${esc(level)}` : ""} · ${cards.length} cards · made by a Gradify student, checked by Gradify. Check anything that matters against your own course.</p>
    <section class="lib-study" aria-label="Study the cards"><p class="lib-pos" id="lib-pos"></p><p class="lib-front" id="lib-front"></p><p class="lib-back" id="lib-back" hidden></p>
      <p><button type="button" class="btn btn-primary" id="lib-flip">Show answer</button> <button type="button" class="btn btn-light" id="lib-next" hidden>Next card</button></p></section>
    <p><button type="button" class="btn btn-primary" id="lib-save" data-cta="library-save">Save to my Gradify, free</button> <a class="btn btn-ghost" href="/app.html#/new" data-cta="library-own">Make a set from my notes</a></p>
    <h2>All ${cards.length} cards</h2><ol class="lib-all">${cards.map(([f, b]) => `<li><b>${esc(f)}</b><span>${esc(b)}</span></li>`).join("")}</ol>
    <details class="lib-report"><summary>Report this set</summary><form id="lib-report-form"><label>What's wrong?<select name="reason"><option value="wrong">An answer is wrong</option><option value="copyright">It copies material I own or a paid resource (copyright)</option><option value="personal_info">It contains someone's personal information</option><option value="inappropriate">It's inappropriate</option><option value="spam">It's spam</option><option value="other">Something else</option></select></label><label>Details <em>(optional; don't include your own contact details)</em><textarea name="details" maxlength="1000" rows="3"></textarea></label><button class="btn btn-light btn-sm" type="submit">Send report</button><p class="lib-report-out" role="status"></p></form><p class="sub">See the <a href="/library/rules/">library rules and takedown process</a>.</p></details>
    <script type="application/json" id="lib-data">${data}</script>
    <script type="module">
      const D = JSON.parse(document.getElementById("lib-data").textContent), URL_ = ${JSON.stringify(supabaseUrl)}, KEY = ${JSON.stringify(anonKey)};
      const H = { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, ga = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, { resource: D.id, ...p }); } catch {} };
      const $ = (id) => document.getElementById(id);
      // still published? if it was taken down since this page was built, say so and stop it being indexed
      fetch(URL_ + "/rest/v1/library_published?select=id&id=eq." + D.id, { headers: H }).then((r) => r.ok ? r.json() : null).then((rows) => {
        if (!rows || rows.length) return;
        const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex"; document.head.append(m);
        document.querySelector("main").innerHTML = '<h1>This set has been removed</h1><p>It was taken down from the Gradify library. <a href="/library/">Browse the library</a>.</p>';
      }).catch(() => {});
      let i = 0; const show = () => { const c = D.cards[i]; $("lib-pos").textContent = "Card " + (i + 1) + " of " + D.cards.length; $("lib-front").textContent = c.front; $("lib-back").textContent = c.back; $("lib-back").hidden = true; $("lib-flip").hidden = false; $("lib-next").hidden = true; };
      $("lib-flip").addEventListener("click", () => { $("lib-back").hidden = false; $("lib-flip").hidden = true; $("lib-next").hidden = false; if (i === 0) ga("library_study_start"); });
      $("lib-next").addEventListener("click", () => { i = (i + 1) % D.cards.length; if (i === 0) ga("library_study_done"); show(); });
      $("lib-save").addEventListener("click", () => { const j = JSON.stringify({ title: D.title, cards: D.cards }); try { sessionStorage.setItem("gradify.shared.pack", j); localStorage.setItem("gradify.shared.pack", j); } catch {} ga("library_save"); location.href = "/app.html#/shared"; });
      $("lib-report-form").addEventListener("submit", async (e) => {
        e.preventDefault(); const f = new FormData(e.target), out = e.target.querySelector(".lib-report-out");
        try { const r = await fetch(URL_ + "/rest/v1/rpc/report_library_resource", { method: "POST", headers: H, body: JSON.stringify({ p_id: D.id, p_reason: f.get("reason"), p_details: String(f.get("details") || "").slice(0, 1000) || null }) }); const t = r.ok ? await r.json() : null;
          out.textContent = t === "taken down" ? "Thank you. The set has been taken down while a moderator reviews it." : t ? "Thank you. A moderator will review it." : "Couldn't send the report. Please try again."; if (t) ga("library_report", { reason: f.get("reason") });
        } catch { out.textContent = "Couldn't send the report. Please try again."; }
      });
      show(); ga("library_view");
    </script>`,
  };
}
