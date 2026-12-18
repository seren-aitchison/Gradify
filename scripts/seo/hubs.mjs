// Landing pages and hubs: YouTube to flashcards, notes to a study chant, the exam boards and qualifications hub (only
// the claims kit/curriculum/coverage.js can back), the changelog, the "Send to Gradify" bookmarklet and the page it
// opens (send.html), CreateGradify design briefs, InvestorGradify's compound-interest tool, the RSS feed and
// .well-known/security.txt.
import { faq, related, esc, ORIGIN, longDate, SUBJECT_FIRST, ORG } from "./shell.mjs";
import { actionCard } from "../../kit/core/action-card.js";
import { LANDINGS } from "./tools.mjs";
import { QUALIFICATIONS, COURSES, STATUS, SYSTEMS } from "../../kit/curriculum/coverage.js";
import { readFileSync } from "node:fs";
import { BOARDS as WB_BOARDS, QUALS as WB_QUALS, SPEC_ROWS } from "../../kit/curriculum/catalogue.js";
import { LEVELS } from "../../kit/curriculum/levels.js";
import { WS5_SUBJECTS } from "./ws5.mjs";

const U = "2026-11-23";
const stats = JSON.parse(readFileSync(new URL("../../kit/api/v1/stats.json", import.meta.url), "utf8"));
const catalogue = JSON.parse(readFileSync(new URL("../../kit/api/v1/catalogue.json", import.meta.url), "utf8")).courses;

// ---------- two more "notes → study material" landing pages ----------
LANDINGS.push(
  { slug: "youtube-to-flashcards", name: "YouTube to flashcards", line: "A lecture video or transcript into flashcards and notes.",
    title: "YouTube Video to Flashcards and Notes (Free) · Gradify", description: "Turn a YouTube lecture or Panopto recording into notes in chapters, flashcards and a mind map. Paste the link or the transcript; free to try.",
    h1: "Turn a YouTube lecture into flashcards", cta: ["/app.html#/tools/youtube", "Open YouTube to notes"],
    answer: "Paste a YouTube link into Gradify's YouTube to notes tool and get notes in chapters, flashcards and a mind map of the video. If a link can't be read, paste the transcript instead (YouTube: ⋯ → Show transcript; Panopto and most lecture-capture tools have a transcript or captions download), and the same pack is made from that.",
    steps: [["Copy the link or transcript", "From YouTube, Panopto or your university's lecture-capture system. On YouTube: ⋯ under the video → Show transcript, then copy it."], ["Paste it into Gradify", "In YouTube to notes, or as text in Notes Studio."], ["Get notes, flashcards and a mind map", "In chapters that follow the video, each card from what was said."], ["Revise with spaced repetition", "Rate each card and Gradify schedules the next review."]],
    why: "Recorded lectures are easy to 'watch' and hard to remember. Turning a recording into questions you answer from memory is <a href=\"/glossary/active-recall/\">active recall</a>, which beats rewatching.",
    faq: [["Can I make flashcards from a YouTube video?", "Yes: paste the link into Gradify's YouTube to notes tool, or paste the video's transcript as text. Reading captions directly from links uses Gradify's AI service, which comes with an account; pasting a transcript works without one."], ["Does it work with Panopto lecture recordings?", "Yes, through the transcript: download or copy the captions from Panopto and paste them in."]] },
  { slug: "notes-to-study-chant", name: "Notes to study chant", line: "Your notes as a chant with a beat, to memorise.",
    title: "Turn Notes into a Song or Chant to Memorise (Free) · Gradify", description: "Turn your revision notes into a study chant with a beat: each key fact on the beat, plus flashcards, a cheat-sheet poster and a narrated video. Free, in your browser.",
    h1: "Turn your notes into a study chant", cta: ["/undergradify/lifeos.html", "Open Notes Studio"],
    answer: "Paste your notes into Notes Studio (in Gradify's LifeOS: choose Notes Studio in the sidebar) and one of the outputs is a chant: your key facts set to a 96 BPM beat with drums, bass and a hook, each line on the beat, plus the lyrics to download. The same notes also become flashcards, a spider map, a cheat-sheet poster and a narrated video.",
    steps: [["Open Notes Studio", "In LifeOS, choose Notes Studio in the sidebar."], ["Paste or upload your notes", "A PDF or text works."], ["Play the chant", "Each key fact lands on the beat; download the lyrics to practise."], ["Test yourself", "Use the flashcards from the same notes to check you can recall each line without the music."]],
    why: "Rhythm and repetition make lists easier to hold in memory, which is why mnemonic songs work for sequences and lists. They help you remember the words; check you understand them with flashcards and questions.",
    faq: [["Do songs help you memorise for exams?", "For lists and sequences, rhythm and repetition can help recall. Combine them with self-testing so you understand, not just remember, the words."]] },
);

// ---------- exam boards and qualifications: only what coverage.js can back ----------
function examBoards() {
  const live = new Set(catalogue.filter((c) => ["live", "beta"].includes(c.status)).map((c) => c.slug));
  const byQ = {};
  for (const [slug, c] of Object.entries(COURSES)) for (const s of c.serves) if (s.q && live.has(slug)) (byQ[s.q] ||= []).push({ slug, ...s });
  const name = (slug) => catalogue.find((c) => c.slug === slug)?.name || slug;
  return {
    path: "exam-boards/index.html", title: "Exam Boards and Qualifications Gradify Covers · Gradify", ogType: "website", updated: U,
    description: "GCSE, A level, degree, SQE, NMC, GPhC and MLA: which qualifications Gradify's free courses are written for, how closely, and the exam boards to check.",
    crumbs: [["Exam boards", "exam-boards/"]],
    body: `<h1>Exam boards and qualifications</h1><p class="answer">Gradify's courses say honestly how closely they match each qualification: <b>verified</b> (checked outcome by outcome against the official specification), <b>mapped</b>, <b>aligned</b> (written with it in mind) or Gradify's own curriculum. None is yet verified against an exam board's specification, so always check your own board's spec, for example with the <a href="/tools/syllabus-checker/">syllabus coverage checker</a>.</p>
    <div data-study-picker><p><a href="/explore.html#/pathways">Find your exact specification by level, subject and exam board</a></p></div>
    ${SUBJECT_FIRST}
    <h2>GCSE and A level by subject and exam board</h2><p>Each subject page lists every board's specification and past papers, with the date and length of every 2027 paper.</p>
    ${[["gcse", "GCSE"], ["a-level", "A level"]].map(([dir, n]) => `<h3><a href="/${dir}/">${n} subjects</a></h3><ul class="link-list">${Object.entries(WS5_SUBJECTS).map(([slug, s]) => `<li><a href="/${dir}/${slug}/">${n} ${esc(s.name)}</a></li>`).join("")}</ul>`).join("")}
    <p>Also: <a href="/gcse/grade-boundaries/">grade boundaries</a> · <a href="/guides/command-words/">exam command words</a></p>
    <h2>Degree and professional exams</h2><ul class="link-list"><li><a href="/lawgradify/sqe/">The SQE explained</a><span>SQE1 and SQE2 fees, dates and pass rates from the SRA</span></li><li><a href="/tools/degree-classification-calculator/">Uni grade calculator</a><span>Work out your UK degree classification</span></li><li><a href="/what-is-a-good-gpa/">What is a good GPA?</a></li></ul>
    <h2>US exams</h2><ul class="link-list"><li><a href="/ap/">AP exams</a><span>Each subject, its formulas and an AP score calculator</span></li><li><a href="/test-prep/">SAT, ACT, MCAT, NCLEX and TEAS</a><span>What each test covers and how to prepare</span></li></ul>
    <h2>Turn your own notes into flashcards</h2><p>Whatever your board, the cards come only from your own notes, so they follow your specification: <a href="/pdf-to-flashcards/">PDF to flashcards</a> · <a href="/notes-to-flashcards/">notes to flashcards</a> · <a href="/study-guide-maker/">study guide maker</a>.</p>
    ${(() => {
      // every body in the specification index, by kind, each with what it publishes and a link to its live page
      const KIND = [["exam-board", "Exam boards"], ["government", "National curricula and subject content"], ["higher-education", "University subject benchmarks"], ["regulator", "Professional regulators"]];
      const qualsOf = (b) => [...new Set(SPEC_ROWS.filter((r) => r[1] === b.key).map((r) => WB_QUALS.find((q) => q.key === r[2])?.name).filter(Boolean))];
      return `<h2>Every exam board and awarding body</h2><p>${SPEC_ROWS.length.toLocaleString("en-GB")} specifications from ${WB_BOARDS.length} bodies, each with its official page. Open one to see its qualifications and subjects.</p>
        ${KIND.map(([k, h]) => { const list = WB_BOARDS.filter((b) => b.kind === k); return list.length ? `<h3>${esc(h)}</h3><ul class="cards">${list.map((b) => `<li><a href="/explore.html#/body/${esc(b.key)}"><b>${esc(b.name)}</b></a> <span class="small">${b.specs} specification${b.specs === 1 ? "" : "s"} · ${esc(qualsOf(b).slice(0, 6).join(", "))}${qualsOf(b).length > 6 ? "…" : ""}</span></li>`).join("")}</ul>` : ""; }).join("")}
        <h2>By level</h2><ul class="cards">${LEVELS.map((l) => `<li><b>${esc(l.name)}</b> <span class="small">${esc(l.sub)} · ${SPEC_ROWS.filter((r) => WB_QUALS.find((q) => q.key === r[2])?.level === l.key).length} specifications</span></li>`).join("")}</ul>`;
    })()}
    <h2>The exam boards and regulators, by nation</h2><div class="scroll"><table><thead><tr><th>Where</th><th>Boards and regulators</th></tr></thead><tbody>${SYSTEMS.map((s) => `<tr><th scope="row">${esc(s.system)}</th><td>${esc(s.bodies.join(", "))}</td></tr>`).join("")}</tbody></table></div>
    ${Object.entries(byQ).map(([q, list]) => `<h2>${esc(QUALIFICATIONS[q]?.name || q)}</h2><p class="small">${esc(QUALIFICATIONS[q]?.level || "")}${QUALIFICATIONS[q]?.body ? ` · ${esc(QUALIFICATIONS[q].body)}` : ""}</p><ul class="fit-list">${list.map((x) => `<li><a href="/topics/${x.slug}/">${esc(name(x.slug))}</a> <span class="fit fit-${x.status}">${esc(STATUS[x.status].name)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ""}</li>`).join("")}</ul>`).join("")}
    <h2>What do the levels mean?</h2><ul>${Object.values(STATUS).map((s) => `<li><b>${esc(s.name)}</b>: ${esc(s.line)}</li>`).join("")}</ul>
    <p>More on how lessons are checked: <a href="/quality.html">quality and coverage</a>.</p>
    ${related("Revise by qualification", [["study-plan/", "Study plans by level", "GCSE, A level, university, professional"], ["questions/", "Practice questions", ""], ["guides/command-words/", "Exam command words", ""]])}`,
  };
}

// ---------- changelog (newest first) ----------
export const CHANGES = [
  ["2026-11-23", "Faster and easier to cite", ["Pages load their font from Gradify itself, with no third-party request", "Cite this page on guides, comparisons, key terms and research (HTML, APA and Harvard)", "Smaller link-preview images"]],
  ["2026-11-23", "Every page leads somewhere useful", ["Guides and comparisons show the tools for each step, common pitfalls and a rule of thumb", "Tools explain how to read the result, which tool to use when, and the traps to watch", "Series (exam season, coursework, science practicals) with previous and next", "Tools, guides and checklists grouped by where you are: weeks to go, exam next week, coursework due, results"]],
  ["2026-11-23", "Key terms, research and better links", ["Key terms A to Z: plain-English definitions and how meanings change between subjects", "Research: common-mistake warnings counted across every subject", "Topic pages link to the same ideas in other subjects, and answer the questions students ask", "Study-technique words link to their glossary entries wherever they appear"]],
  ["2026-11-23", "Free tools, checklists and topic quizzes", ["30 free tools, including a cram planner, deadline planner, study timer, shared focus room, citation helper and mark-scheme checker", "Every topic page now has a quick quiz, a 60-second recall drill, Listen, printable cheat sheets, blurting sheets and index cards, and a full Anki/Quizlet CSV export", "Nine printable checklists, from lab reports to exam day", "Practice questions and exam traps for every subject", "25 new study guides and 10 concept comparisons"]],
  ["2026-11-20", "Free study pages", ["Free degree, GPA and final-grade calculators", "Topic pages for every unit of every live course, and week-by-week study plans", "Study guides, comparisons, a glossary and printable templates"]],
  ["2026-11-01", "Five sections in the app", ["The app's navigation went from 15 destinations to five sections"]],
];
function changelog() {
  return {
    path: "changelog/index.html", title: "What's New on Gradify: Changelog · Gradify", description: "What's changed on Gradify, newest first: new free tools, course content, study pages and app features, with dates.", crumbs: [["What's new", "changelog/"]], ogType: "website", updated: CHANGES[0][0],
    body: `<h1>What's new</h1><p class="answer">Gradify is updated every week. Here's what changed, newest first. Follow along with the <a href="/feed.xml">RSS feed</a>.</p>${CHANGES.map(([d, h, items]) => `<h2><time datetime="${d}">${longDate(d)}</time>: ${esc(h)}</h2><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}`,
  };
}

// ---------- the "Send to Gradify" bookmarklet and the page it opens ----------
const BOOKMARKLET = `javascript:(()=>{const t=String(getSelection()).trim()||document.title;window.open('${ORIGIN}/send.html#'+encodeURIComponent(JSON.stringify({text:t.slice(0,6000),title:document.title.slice(0,80),from:location.href})),'_blank')})()`;
function bookmarklet() {
  return {
    path: "tools/bookmarklet/index.html", title: "Send to Gradify Bookmarklet: Any Webpage to Flashcards · Gradify", updated: U,
    description: "Drag the Send to Gradify button to your bookmarks bar. Highlight text on any page (Wikipedia, PubMed, BBC Bitesize) and turn it into checked flashcards.",
    crumbs: [["Free study tools", "tools/"], ["Send to Gradify bookmarklet", "tools/bookmarklet/"]],
    schema: [{ "@type": "WebApplication", name: "Send to Gradify bookmarklet", applicationCategory: "EducationalApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" } }],
    body: `<h1>The Send to Gradify bookmarklet</h1><p class="answer">Drag the button below to your browser's bookmarks bar. On any page, highlight some text and click it: Gradify opens with that text ready to turn into flashcards checked against it. No extension to install.</p>
    <p class="bookmarklet"><a class="btn btn-primary lg" href="${esc(BOOKMARKLET)}" onclick="event.preventDefault();alert('Drag this button to your bookmarks bar, then click it on any page.')"><span>Send to Gradify</span></a> <small>← drag me to your bookmarks bar</small></p>
    <h2>How do I install it?</h2><ol><li>Show your bookmarks bar (Ctrl+Shift+B on Windows, ⌘+Shift+B on a Mac).</li><li>Drag the button onto it.</li><li>On any page, highlight text and click <b>Send to Gradify</b>.</li></ol>
    <h2>Does it work on phones?</h2><p>Bookmarklets are fiddly on mobile. On a phone, copy the text and paste it into <a href="/app.html#/new">Notes Studio</a>.</p>
    <h2>What does it send?</h2><p>Only the text you highlighted (or the page title if nothing is selected) and the page address, straight to the Gradify tab it opens in your browser. Nothing is sent to a server until you choose to make a pack.</p>
    ${related("Related", [["pdf-to-flashcards/", "PDF to flashcards", ""], ["youtube-to-flashcards/", "YouTube to flashcards", ""]])}`,
  };
}
const SEND = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Sending to Gradify…</title><link rel="canonical" href="${ORIGIN}/tools/bookmarklet/">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#0b0b0b;color:#fff}a{color:#fff}</style></head>
<body><p>Opening Gradify with your text… <a href="/app.html#/new">Continue</a></p>
<script>(function(){try{var d=JSON.parse(decodeURIComponent(location.hash.slice(1)));var text=String(d.text||"").slice(0,6000);if(d.from)text+="\\n\\nSource: "+String(d.from).slice(0,300);sessionStorage.setItem("gradify.jot.pack",JSON.stringify({text:text,title:String(d.title||"From the web").slice(0,80)}));}catch(e){}location.replace("/app.html#/new");})();</script></body></html>
`;

// ---------- CreateGradify: free design briefs ----------
const BRIEFS = [
  ["A bus stop for a rainy town", "Redesign a bus stop for a town where it rains 200 days a year. Who waits there, for how long, and what do they need?", "Empathy interviews, rapid sketching"],
  ["A medicine reminder for a grandparent", "Design a reminder for someone who takes five medicines a day and doesn't own a smartphone.", "User research, low-tech prototyping"],
  ["The first five minutes of a library visit", "Map the journey of a first-year student entering the library for the first time. Fix the worst moment.", "Journey mapping"],
  ["A packaging-free lunch", "Design a way for a school canteen to serve lunch with no single-use packaging.", "Systems thinking, constraints"],
  ["A sign nobody ignores", "A sign asks people not to cycle on a busy path; everyone ignores it. Design a better intervention.", "Behaviour design"],
  ["An app for a busy carer", "A young carer has 10 minutes a day for homework. Design something that helps.", "Problem framing, How Might We"],
  ["A kitchen tool for one hand", "Design a kitchen tool for someone who can only use one hand.", "Inclusive design, prototyping"],
  ["A calmer exam waiting room", "Students wait 20 minutes outside the exam hall. Make that time calmer.", "Environment design"],
  ["A repair café flyer that works", "Design the flyer (or something better) that gets people to bring broken things to a repair café.", "Communication design"],
  ["A playground for all ages", "Design a small public space that a toddler, a teenager and a grandparent all want to use.", "Co-design, ideation"],
];
function briefs() {
  return {
    path: "creategradify/briefs/index.html", title: "10 Free Design Thinking Briefs to Practise On · Gradify", updated: U,
    description: "Ten free design briefs for design and technology, product design and UX students: real problems to practise empathy, ideation and prototyping on. No sign-up.",
    crumbs: [["CreateGradify", "creategradify/"], ["Design briefs", "creategradify/briefs/"]],
    body: `<h1>Ten free design briefs to practise on</h1><p class="answer">Real, small problems to practise the design process on: understand who it's for, define the problem, generate ideas, prototype and test. Pick one, give yourself a weekend, and use CreateGradify's free lessons on design thinking and prototyping as you go.</p>
    <ol class="briefs">${BRIEFS.map(([t, b, s]) => `<li><h2>${esc(t)}</h2><p>${esc(b)}</p><p class="small"><b>Practises:</b> ${esc(s)}</p></li>`).join("")}</ol>
    <h2>How to work through a brief</h2><ol><li><b>Empathise:</b> talk to two people the brief affects.</li><li><b>Define:</b> write one "How might we…?" question.</li><li><b>Ideate:</b> sketch ten ideas in ten minutes.</li><li><b>Prototype:</b> make the roughest version you can test.</li><li><b>Test:</b> watch someone use it; note what confuses them.</li></ol>
    ${related("Learn the method", [["creategradify/", "CreateGradify free lessons", "design thinking, prototyping, ideation"], ["topics/design/", "Design topics and flashcards", ""], ["tools/presentation-prep-helper/", "Present your design", ""]])}`,
  };
}

// ---------- InvestorGradify: compound interest and fund fees ----------
function investorTools() {
  return {
    path: "investorgradify/tools/index.html", title: "Compound Interest and Fund Fee Calculator · Free · Gradify", updated: U,
    description: "See how monthly investing grows with compound interest, and how much a 0.5% or 1% yearly fund fee costs over 10, 20 or 30 years. Free, educational, no sign-up.",
    crumbs: [["InvestorGradify", "investorgradify/"], ["Compound interest calculator", "investorgradify/tools/"]],
    schema: [{ "@type": "WebApplication", name: "Compound interest and fund fee calculator", applicationCategory: "FinanceApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" } }],
    body: `<h1>Compound interest and fund fee calculator</h1><p class="answer">Enter a starting amount, a monthly amount, the years and an assumed yearly return. You'll see what it could grow to, how much you paid in, and how much a yearly fund fee takes over that time. Fees compound too, so a 1% fee can cost far more than 1% of the total. This is for learning, not financial advice: real returns vary and can be negative.</p>
    <div class="tool" data-tool="growth" data-mod="tools-plan" data-example='{"f":{"start":"1000","monthly":"100","years":"25","rate":"5","fee":"1"}}'>
      <div class="grid"><div><label for="start">Starting amount (£)</label><input id="start" name="start" type="number" min="0" value="1000"></div><div><label for="monthly">Each month (£)</label><input id="monthly" name="monthly" type="number" min="0" value="100"></div><div><label for="years">Years</label><input id="years" name="years" type="number" min="1" max="60" value="20"></div><div><label for="rate">Yearly return %</label><input id="rate" name="rate" type="number" step="0.1" value="5"></div><div><label for="fee">Yearly fee %</label><input id="fee" name="fee" type="number" step="0.05" min="0" value="0.5"></div></div>
      <div class="result" role="status" aria-live="polite"></div>
    </div>
    <h2>Worked example</h2><p>£1,000 to start and £100 a month for 20 years at an assumed 5% a year grows to about £43,800 from £25,000 paid in. A 1% yearly fee cuts that to about £38,900: nearly £4,900 gone, because the fee is taken every year from a growing pot.</p>
    <h2>Learn what's behind the numbers</h2><p>InvestorGradify's free lessons cover diversification, funds and ETFs, fees and valuation basics: <a href="/investorgradify/">start learning</a>, or see the <a href="/topics/investing/">investing topics and flashcards</a>.</p>
    ${faq([["What is compound interest?", "Earning returns on your previous returns as well as on what you put in, so growth speeds up over time."], ["How much do fund fees cost?", "More than they look: a yearly percentage fee is taken from a growing pot every year, so over decades a 1% fee can cost a large share of the gains. Compare the ongoing charge (OCF) when choosing funds."]]).html}`,
  };
}

// ---------- RSS feed and security.txt ----------
const rssEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function feedXml(items) {
  const date = (d) => new Date(`${d}T09:00:00Z`).toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Gradify: new study guides and tools</title>
  <link>${ORIGIN}/</link>
  <description>New free study guides, tools, checklists and features from Gradify.</description>
  <language>en-gb</language>
  <atom:link href="${ORIGIN}/feed.xml" rel="self" type="application/rss+xml"/>
  <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub"/>
  <lastBuildDate>${date(items[0]?.date || U)}</lastBuildDate>
${items.map((x) => `  <item><title>${rssEsc(x.title)}</title><link>${ORIGIN}/${x.path}</link><guid isPermaLink="true">${ORIGIN}/${x.path}</guid><pubDate>${date(x.date)}</pubDate><description>${rssEsc(x.description)}</description></item>`).join("\n")}
</channel>
</rss>
`;
}
const SECURITY = `Contact: mailto:hello@getgradify.com
Expires: 2027-11-23T00:00:00.000Z
Preferred-Languages: en
Canonical: ${ORIGIN}/.well-known/security.txt
Policy: ${ORIGIN}/privacy.html
`;

// exam preparation: one place that gathers the planners, guides, checklists and practice already on the site, by how
// long is left (search intent "exam preparation", "how to prepare for exams")
const PREP = [
  ["Months to go: make a plan", "Work out the time you have, then spend it on the topics that matter most.", [
    ["tools/study-hours-calculator/", "Study hours calculator", "how long to revise for each exam"],
    ["tools/exam-timetable-planner/", "Exam timetable planner", "revise for back-to-back exams"],
    ["tools/topic-prioritiser/", "Topic prioritiser", "what to revise first"],
    ["tools/syllabus-checker/", "Syllabus coverage checker", "have you revised everything?"],
    ["tools/exam-countdown/", "Exam countdown", "days and revision hours left"],
    ["guides/active-recall-schedule-before-finals/", "6-week active recall schedule", "a plan before finals"],
    ["guides/winter-revision-plan/", "Winter break revision plan", "for January exams and resits"]]],
  ["Weeks to go: revise the way that works", "Test yourself and space it out, rather than rereading.", [
    ["guides/how-to-revise-in-two-weeks/", "How to revise in two weeks", "a day-by-day plan"],
    ["guides/active-recall/", "Active recall", "the complete guide"],
    ["guides/study-methods/", "Study methods compared", "active recall, blurting, Pomodoro"],
    ["guides/study-myths/", "7 study myths", "what wastes revision time"],
    ["glossary/", "Study methods A to Z", "spaced repetition, interleaving and more"]]],
  ["The last 48 hours", "Make the final stretch count and arrive calm.", [
    ["tools/cram-planner/", "Cram planner", "revise for an exam in 48 hours"],
    ["checklists/final-48-hours/", "Final 48 hours checklist", "what to do and skip"],
    ["checklists/exam-day/", "Exam day checklist", "what to bring and do"],
    ["tools/calm-reset/", "60-second stress reset", "breathe, then one task"]]],
  ["In the exam: technique that earns marks", "Read the question for what it wants, then answer that.", [
    ["guides/exam-technique/", "Exam technique", "timing, planning and checking"],
    ["guides/command-words/", "Command words", "state, explain, evaluate"],
    ["guides/long-answer-questions/", "6-mark and 8-mark questions", "how to structure them"],
    ["guides/mcq-traps/", "Multiple-choice traps", "how distractors are built"],
    ["guides/definitions-vs-explanations/", "Definitions vs explanations", "matching the mark scheme"],
    ["guides/graph-reading/", "Reading graphs", "a 4-check method"],
    ["guides/unit-conversion/", "Unit conversion mistakes", "and the fix"],
    ["guides/open-book-exams/", "Open-book exams", "how to prepare"],
    ["tools/question-deconstructor/", "Exam question breakdown", "command words and marks"],
    ["tools/mark-scheme-checker/", "Mark scheme checker", "compare your answer"]]],
  ["Practise by subject", "Free questions with answers, and the mistakes examiners see most.", [
    ["questions/", "Practice questions", "with answers, by subject"],
    ["exam-traps/", "Common exam mistakes", "by subject"],
    ["revision/", "Topic revision hubs", "calculators, formulae, mistakes and practice questions"],
    ["topics/", "Revision topics", "flashcards and quizzes for every topic"],
    ["study-plan/", "Study plans", "week by week, by course"]]],
  ["After the exam", "Learn from the result and plan what's next.", [
    ["tools/mistake-log/", "Mistake log", "track why you lose marks"],
    ["tools/final-grade-calculator/", "Final grade calculator", "what you need on your final"],
    ["tools/grade-boundaries/", "Grade boundary checker", "for past papers"],
    ["guides/exam-resit-recovery/", "Resit recovery plan", "after a failed exam"],
    ["guides/resits-and-compensation/", "University resits and compensation", "capped marks explained"]]],
];
function examPrep() {
  return {
    path: "exam-prep/index.html", title: "Exam Preparation: Free Revision Planners, Guides and Tips", ogType: "website", updated: "2026-12-01",
    description: "Prepare for exams step by step: revision planners and countdowns, study methods, a 48-hour cram plan, exam technique and practice questions. All free.",
    crumbs: [["Exam preparation", "exam-prep/"]],
    body: `<h1>Exam preparation</h1><p class="answer">Everything Gradify has for getting ready for an exam, in the order you'll need it: plan the time you have, revise by testing yourself, use the last 48 hours well, then answer what the question asks. Every tool and guide here is free, with no sign-up.</p>
    ${actionCard({ kicker: "Start with your notes", title: "Turn your notes into a revision pack", why: "Upload or paste your notes: Gradify makes flashcards and practice questions and schedules your reviews before the exam.", art: false, cls: "compact", actions: [{ label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", attrs: 'data-cta="exam-prep-notes"' }, { label: "Try sample notes", icon: "sparkles", href: "/app.html#/new/sample", soft: true, attrs: 'data-cta="exam-prep-sample"' }] })}
    ${PREP.map(([h, line, items]) => `<h2>${esc(h)}</h2><p>${esc(line)}</p><ul class="cards">${items.map(([u, n, d]) => `<li><a href="/${u}">${esc(n)}</a><span>${esc(d)}</span></li>`).join("")}</ul>`).join("\n    ")}`,
  };
}

// "what is a good GPA": the US finals search (workstream 2), answered with sourced numbers only, next to the calculator
const GPA_SOURCES = [
  ["https://www.nagb.gov/content/dam/nagb/en/documents/newsroom/press-releases/2022/20220311_NAGB_HSTSpressrelease_vF.pdf", "National Assessment Governing Board: 2019 NAEP High School Transcript Study results (March 2022)"],
  ["https://nces.ed.gov/nationsreportcard/hsts/", "NCES: the High School Transcript Study"],
  ["https://www.aamc.org/news/us-medical-schools-enroll-record-number-students-2025", "AAMC: U.S. medical schools enroll record number of students in 2025"],
  ["https://report.lsac.org/View.aspx?Format=PDF&Report=AdmissionTrendsApplicantsAdmitApps", "LSAC: admission trends, applicants and admitted applicants to ABA-approved law schools"],
  ["https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-668/subpart-C/section-668.34", "34 CFR 668.34: satisfactory academic progress for federal student aid"],
];
function goodGpa() {
  const qs = [
    ["What is a good GPA in high school?", "Above the national average of 3.11 (the 2019 graduates in the federal High School Transcript Study) is above typical. A 3.5 or higher is a strong unweighted GPA for most colleges; very selective colleges look for close to 4.0 with hard classes. Your school's own average matters too, so ask your counselor."],
    ["What is a good GPA in college?", "A 3.0 (a B average) keeps most doors open: many graduate programs and employers that ask for a GPA list 3.0 as a minimum. A 3.5 or higher is strong. Below 2.0 usually means academic probation, and can put federal financial aid at risk."],
    ["Is a 3.0 GPA good?", "It's a solid B average, close to the 3.11 national high school average in 2019. In college it meets the minimum many graduate programs set. For selective colleges or competitive programs, aim higher."],
    ["What GPA do you need for medical school?", "Most students who start medical school have very high GPAs: the mean for 2025 matriculants at US MD-granting schools was 3.81, and 3.67 for all applicants (AAMC). Schools weigh your science GPA and MCAT score too, and a few points below the mean isn't automatically a no."],
    ["What GPA do you need for law school?", "Among applicants admitted to ABA-approved law schools in 2025, the median GPA was 3.68, and the middle half fell between 3.36 and 3.89 (LSAC). Each school publishes its own medians in its class profile, and the LSAT counts heavily alongside GPA."],
    ["Is a weighted GPA of 4.0 the same as an unweighted 4.0?", "No. A weighted GPA adds points for honors, AP or IB classes, so a 4.0 weighted could be a B+ average in hard classes. Colleges usually see both, and many recalculate GPA their own way."],
  ];
  const f = faq(qs);
  return {
    path: "what-is-a-good-gpa/index.html", lang: "en-US", title: "What Is a Good GPA? High School and College · Gradify", updated: "2026-12-06",
    description: "What's a good GPA in high school, college, and for medical or law school: the national average (3.11), what 3.0 and 3.5 open up, and the 2.0 aid line.",
    crumbs: [["What is a good GPA?", "what-is-a-good-gpa/"]],
    body: `<h1>What is a good GPA?</h1>
    <p class="answer">It depends on what it's for. The average high school graduate in 2019 had a 3.11 GPA, so anything above that is above typical. In college, 3.0 (a B average) is the minimum many graduate programs ask for, 3.5 and up is strong, and you need about a 2.0 (a C average) by the end of your second year to keep federal financial aid.</p>
    <p><a class="btn" href="/tools/gpa-calculator/">Work out your GPA</a></p>
    <h2>GPA in high school</h2>
    <div class="scroll"><table><thead><tr><th>Unweighted GPA</th><th>What it usually means</th></tr></thead><tbody>
      <tr><td>3.7 to 4.0</td><td>Mostly A's. Competitive for selective colleges, especially with hard classes.</td></tr>
      <tr><td>3.5 to 3.6</td><td>A mix of A's and B's. Strong for most four-year colleges.</td></tr>
      <tr><td>3.0 to 3.4</td><td>Mostly B's, around the national average of 3.11 (2019).</td></tr>
      <tr><td>2.0 to 2.9</td><td>C's and B's. Many colleges admit students here, and most community colleges are open admission.</td></tr>
      <tr><td>Below 2.0</td><td>Below a C average: talk to your counselor about a plan.</td></tr>
    </tbody></table></div>
    <p>The 3.11 comes from the federal High School Transcript Study, which looked at the transcripts of about 47,000 graduates from 2019. Average GPAs have risen: 2.68 in 1990 and 3.00 in 2009. A "good" GPA is partly relative, so colleges read it next to your school's grading and the classes you took.</p>
    <h2>GPA in college</h2>
    <ul>
      <li><b>2.0 (C average):</b> federal rules for student aid expect at least a C average, or the standing your college needs to graduate, by the end of your second academic year. Many colleges use 2.0 as the line for good standing; below it usually means probation.</li>
      <li><b>3.0 (B average):</b> a common minimum for graduate programs, scholarships and employers that screen on GPA. Each sets its own rule, so check the ones you want.</li>
      <li><b>3.5 and above:</b> strong. Many colleges set their dean's list and Latin honors cut-offs in this range, each with its own numbers.</li>
    </ul>
    <h2>GPA for medical school and law school</h2>
    <div class="scroll"><table><thead><tr><th>Program</th><th>Typical GPA</th><th>Source</th></tr></thead><tbody>
      <tr><td>US MD medical school, students who started in 2025</td><td>Mean 3.81 (applicants: 3.67)</td><td>AAMC</td></tr>
      <tr><td>ABA-approved law school, applicants admitted in 2025</td><td>Median 3.68; middle half 3.36 to 3.89</td><td>LSAC</td></tr>
    </tbody></table></div>
    <p>These are averages, not cut-offs. Medical schools also look closely at your science GPA and MCAT; law schools at your LSAT. Every school publishes its own class profile, and that's the number to compare yourself with.</p>
    <h2>Weighted or unweighted?</h2>
    <p>A weighted GPA adds points for honors, AP, IB or dual-enrollment classes (often +0.5 and +1.0), so it can go above 4.0. Compare like with like: a 4.2 weighted and a 3.8 unweighted can be the same record. The <a href="/tools/gpa-calculator/">GPA calculator</a> shows both.</p>
    <h2>Raising your GPA</h2>
    <p>Every new credit is diluted by the ones before it, so GPA moves fastest early. To see what this semester can do, add your current GPA and credits to the <a href="/tools/gpa-calculator/">calculator</a>. For a single class, the <a href="/tools/final-grade-calculator/">final grade calculator</a> shows what you need on the final. The <a href="/guides/active-recall/">active recall guide</a> covers one of the best-supported ways to study.</p>
    ${f.html}
    <h2>Sources</h2><ul class="small">${GPA_SOURCES.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
    ${related("Grades and finals", [["tools/gpa-calculator/", "GPA calculator", "weighted, unweighted and cumulative"], ["tools/final-grade-calculator/", "Final grade calculator", "what you need on your final"], ["tools/weighted-grade-calculator/", "Weighted grade calculator", "where you stand in a class"]])}`,
    schema: [{ "@type": "Article", headline: "What is a good GPA?", dateModified: "2026-12-06", author: ORG, publisher: ORG, description: "What counts as a good GPA in high school and college, with sources." }, f.schema],
  };
}

// "how to take notes": workstream 2 (US college searches). Method first, the research stated with its limits, then
// the step that makes notes useful (testing yourself on them)
const NOTE_SOURCES = [
  ["https://doi.org/10.1177/0956797614524581", "Mueller, P. A. and Oppenheimer, D. M. (2014) 'The pen is mightier than the keyboard', Psychological Science, 25(6)"],
  ["https://doi.org/10.1007/s10648-019-09468-2", "Morehead, K., Dunlosky, J. and Rawson, K. A. (2019) 'How much mightier is the pen than the keyboard for note-taking?', Educational Psychology Review, 31"],
  ["https://doi.org/10.1111/j.1467-9280.2006.01693.x", "Roediger, H. L. and Karpicke, J. D. (2006) 'Test-enhanced learning', Psychological Science, 17(3)"],
];
function takeNotes() {
  const qs = [
    ["What is the best way to take notes in college?", "Write the structure, the examples and anything the professor stresses, in your own words, rather than everything that's said. Leave room to add to them, and within a day turn the main points into questions you answer from memory. The method (Cornell, outline, map) matters less than reviewing them that way."],
    ["Is it better to take notes by hand or on a laptop?", "A 2014 study found students who wrote by hand did better on conceptual questions, but a 2019 replication found little or no difference. What helps is summarizing in your own words rather than copying verbatim, whichever you use, and not having other tabs open."],
    ["How do I take notes from a textbook?", "Skim the headings first, then read one section at a time. Close the book and write what you remember, then check and fill the gaps in another color. Those gaps are what to review."],
    ["What is the Cornell method?", "Divide the page into a narrow left column, a wide right column and a strip at the bottom. Take notes on the right, write questions or cue words on the left after class, and summarize the page at the bottom. To review, cover the right column and answer the questions."],
  ];
  const f = faq(qs);
  return {
    path: "how-to-take-notes/index.html", lang: "en-US", title: "How to Take Notes in College: Methods That Work · Gradify", updated: "2026-12-06",
    description: "How to take notes in lectures and from textbooks: what to write down, the Cornell, outline and mapping methods, laptop or handwriting, and how to review.",
    crumbs: [["How to take notes", "how-to-take-notes/"]],
    body: `<h1>How to take notes</h1>
    <p class="answer">Don't try to write everything down. Note the structure, the examples and whatever the professor stresses, in your own words, and leave space to fill in later. Then, within a day, turn the main points into questions and answer them from memory: notes help most when you test yourself on them, not when you reread them.</p>
    <h2>In a lecture or class</h2>
    <ul>
      <li><b>Before:</b> skim the slides or reading so the main headings are familiar. You'll write less and follow more.</li>
      <li><b>During:</b> write headings, key terms, examples and anything the professor repeats, writes on the board or says will be on the exam. Use abbreviations, and mark what you missed with a "?" to check later.</li>
      <li><b>After, within a day:</b> fill the gaps from the slides or a classmate, then write a question for each main point. Answering those questions later is your review.</li>
    </ul>
    <h2>Which method to use</h2>
    <div class="scroll"><table><thead><tr><th>Method</th><th>How it works</th><th>Best for</th></tr></thead><tbody>
      <tr><td><a href="/glossary/cornell-notes/">Cornell</a></td><td>Notes on the right, questions or cue words on the left after class, a summary at the bottom</td><td>Lectures you'll be tested on: the questions column is built-in self-testing</td></tr>
      <tr><td>Outline</td><td>Headings and indented points</td><td>Well-organized lectures and textbook chapters</td></tr>
      <tr><td>Mapping</td><td>The main idea in the middle, branches for subtopics</td><td>Topics where the links matter, like causes and effects</td></tr>
      <tr><td>Charting</td><td>A table with one row per item and one column per feature</td><td>Comparing things: theories, cases, drugs, organisms</td></tr>
    </tbody></table></div>
    <h2>From a textbook or reading</h2>
    <ol>
      <li>Skim the headings, summary and questions at the end first.</li>
      <li>Read one section, then close the book.</li>
      <li>Write what you remember, in your own words.</li>
      <li>Open the book, check, and add what you missed in a different color. Those additions are what to review.</li>
    </ol>
    <p>Copying sentences out of the book feels productive but isn't: writing from memory is what shows you what you know.</p>
    <h2>Laptop or handwriting?</h2>
    <p>A well-known 2014 study found that students who took notes by hand did better on conceptual questions than those who typed, apparently because typists copied lectures word for word. A replication in 2019 found little or no difference between the two. The practical rule from both: summarize in your own words rather than transcribe, whatever you write with, and close other tabs.</p>
    <h2>Make your notes do the work</h2>
    <p>Rereading notes feels like studying but does little for memory. Testing yourself on them does more: in a classic study, students who practiced recalling a text remembered more of it a week later than students who reread it. Turn each main point into a question, answer it without looking, and come back to the ones you miss over the following days.</p>
    <p><a class="btn" href="/notes-to-flashcards/">Turn your notes into flashcards</a> <span class="small">Free, in your browser, no sign-up.</span></p>
    ${f.html}
    <h2>Sources</h2><ul class="small">${NOTE_SOURCES.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
    ${related("Study smarter", [["guides/active-recall/", "Active recall", "the complete guide"], ["glossary/cornell-notes/", "Cornell notes", "the method in detail"], ["exam-prep/", "Exam preparation", "planners, guides and checklists"]])}`,
    schema: [{ "@type": "Article", headline: "How to take notes", dateModified: "2026-12-06", author: ORG, publisher: ORG, description: "How to take notes in lectures and from textbooks, with the research on what works." }, f.schema],
  };
}
export function hubPages() {
  return [takeNotes(), goodGpa(), examBoards(), examPrep(), changelog(), bookmarklet(), briefs(), investorTools(),
    { raw: true, path: "send.html", html: SEND },
    { raw: true, path: ".well-known/security.txt", html: SECURITY }];
}
export { stats };
