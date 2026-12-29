// One hub per adult audience (workstream 3): the specialist site homes for university, postgraduate, law, nursing,
// medicine and pharmacy students get a crawlable block of their guides and free tools, and a plain statement of what
// Gradify Pro adds for someone paying for themselves. The block sits between the course card and #sub-more and is
// rewritten whole on every build (marked by the two comments), so the hand-built page around it is untouched.
// Pro is described only with what pricing.html lists today (no AI: Gradify AI is in Ultra and not launched), with the
// price from kit/data/billing.js, and it says plainly that Pro is a monthly subscription.
import { PLAN_PRICES } from "../../kit/data/billing.js";

const pounds = (p) => `£${(p / 100).toFixed(p % 100 ? 2 : 0)}`;
export const PRO_PRICE = pounds(PLAN_PRICES.plus.month);

const TOOL = {
  degree: ["/tools/degree-classification-calculator/", "Degree classification calculator", "Your class from module marks and year weightings"],
  module: ["/tools/module-grade-calculator/", "Module grade calculator", "What you need in the exam for the module mark you want"],
  cite: ["/tools/citation-helper/", "Citation generator", "Harvard, APA, MLA, Chicago, Vancouver and IEEE"],
  harvard: ["/harvard-referencing/", "Harvard referencing examples", "Every source type, and a reference-list checker"],
  finals: ["/tools/uni-finals-countdown/", "Finals countdown", "Days left and a pace for what's left to revise"],
  deadlines: ["/tools/deadline-planner/", "Deadline planner", "Coursework deadlines worked back into weekly steps"],
  timetable: ["/tools/exam-timetable-planner/", "Exam timetable planner", "Your exams in order, with revision slotted between"],
  wordcount: ["/tools/dissertation-word-count/", "Dissertation word count planner", "Words per chapter from your total"],
  rq: ["/tools/research-question-helper/", "Research question helper", "Narrow a topic into a question you can answer"],
  litrev: ["/tools/lit-review-helper/", "Literature review helper", "Group sources into themes and gaps"],
  viva: ["/tools/viva-prep-helper/", "Viva prep helper", "The questions examiners ask, to practise aloud"],
  seminar: ["/tools/seminar-prep-helper/", "Seminar prep helper", "Turn a reading into points to bring"],
  news2: ["/tools/news2-score-calculator/", "NEWS2 score calculator", "Score observations on the chart, with the escalation response"],
  drugs: ["/tools/drug-calculation-practice/", "Drug calculation practice", "Tablets, liquids, infusions and drip rates, with working"],
  pdf: ["/pdf-to-flashcards/", "PDF to flashcards", "Lecture slides or notes into a set, free, no sign-up"],
  ppt: ["/powerpoint-to-flashcards/", "PowerPoint to flashcards", "Read in your browser; nothing uploaded"],
  guide: ["/study-guide-maker/", "Study guide maker", "A one-page guide from your notes"],
};
const GUIDE = {
  dissertation: ["/postgradify/dissertation/", "How to write a dissertation", "Structure, chapter by chapter, and a timeline"],
  litreview: ["/postgradify/literature-review/", "How to write a literature review", "Searching, synthesising and an example paragraph"],
  sqe: ["/lawgradify/sqe/", "The SQE explained", "SQE1 and SQE2, costs, dates and pass rates from the SRA"],
  careplan: ["/nursegradify/care-plan/", "How to write a nursing care plan", "The five parts, a template and a worked example"],
  abcde: ["/nursegradify/abcde-assessment/", "The ABCDE assessment, step by step", "What to check at each letter, and how to escalate"],
  nmc: ["/nursegradify/nmc-code/", "The NMC Code explained", "The four themes, with scenarios, and revalidation"],
  freshers: ["/guides/freshers-study-system/", "How to study at university", "A first-year study system"],
  resits: ["/guides/resits-and-compensation/", "Resits, capped marks and compensation", "What happens if you fail a module"],
  openbook: ["/guides/open-book-exams/", "Open-book exam tips", "Preparing for take-home exams"],
  tools: ["/guides/best-study-tools-for-university-students/", "Best study tools for university students", "Compared, free options first"],
  medchem: ["/guides/medicinal-chemistry-labs-survival/", "Medicinal chemistry labs", "A first-year survival guide"],
};
const TOPIC = (slug, label) => [`/topics/${slug}/`, label, "Revision notes and flashcards by topic"];

// For each site: who it's for, its guides, its tools, and the Pro features that matter most to that reader
// (each one a line from pricing.html's Pro list).
export const AUDIENCE = {
  undergradify: { who: "university students", guides: [GUIDE.freshers, GUIDE.resits, GUIDE.openbook, GUIDE.tools, TOPIC("university", "University study skills topics")],
    tools: [TOOL.degree, TOOL.module, TOOL.cite, TOOL.harvard, TOOL.finals, TOOL.deadlines, TOOL.pdf, TOOL.ppt],
    pro: [["Readiness forecasts", "how ready you are for each module's exam, from your own revision"], ["Smart Plan autopilot", "your week planned around deadlines and exams, and re-planned when you fall behind"], ["Calendar import", "your university timetable and exam dates in, your revision plan out to Google, Apple or Outlook"], ["Timed exams and the full question bank", "for every course you take on Gradify"]] },
  postgradify: { who: "master's and PhD students", guides: [GUIDE.dissertation, GUIDE.litreview, TOPIC("research", "Research and dissertation topics")],
    tools: [TOOL.rq, TOOL.litrev, TOOL.wordcount, TOOL.cite, TOOL.harvard, TOOL.viva, TOOL.deadlines, TOOL.pdf],
    pro: [["Smart Plan autopilot", "chapter deadlines turned into a weekly plan that adjusts when a week slips"], ["Calendar import", "supervision meetings and deadlines in, writing blocks out"], ["Reminders, even when Gradify is closed", "so reading and writing sessions happen"], ["Every device", "notes, reading flashcards and progress up to date on laptop and phone"]] },
  lawgradify: { who: "law students and SQE candidates", guides: [GUIDE.sqe, GUIDE.resits, TOPIC("law", "Law topics")],
    tools: [TOOL.degree, TOOL.module, TOOL.cite, TOOL.finals, TOOL.timetable, TOOL.seminar, TOOL.pdf],
    pro: [["Timed exams", "over each area of law and the whole course, with weak areas identified"], ["The complete question bank", "every single-best-answer question in the law course"], ["Readiness forecasts", "where you stand before you book an assessment"], ["Smart Plan autopilot", "a study plan paced to your exam date, alongside work"]] },
  nursegradify: { who: "nursing students and nurses", guides: [GUIDE.nmc, GUIDE.careplan, GUIDE.abcde, TOPIC("nursing", "Nursing topics")],
    tools: [TOOL.drugs, TOOL.news2, TOOL.degree, TOOL.cite, TOOL.harvard, TOOL.deadlines, TOOL.pdf],
    pro: [["Timed exams", "over each part of the nursing course and the whole course, with weak areas identified"], ["Smart Plan autopilot", "study planned around placement shifts"], ["Reminders, even when Gradify is closed", "short sessions that fit a shift pattern"], ["Every device", "revise on your phone on placement, on a laptop at home"]] },
  medgradify: { who: "medical students", guides: [GUIDE.resits, GUIDE.openbook, TOPIC("medicine", "Medicine topics")],
    tools: [TOOL.drugs, TOOL.news2, TOOL.degree, TOOL.cite, TOOL.finals, TOOL.timetable, TOOL.pdf, TOOL.ppt],
    pro: [["The complete question bank", "every question in the medicine course, with feedback"], ["Timed exams", "over each system and the whole course, with weak areas identified"], ["Cards ordered by Gradify", "what matters most and is fading comes first"], ["Smart Plan autopilot", "revision planned around placements and exams"]] },
  pharmagradify: { who: "pharmacy students and trainee pharmacists", guides: [GUIDE.medchem, GUIDE.resits, TOPIC("pharmacy", "Pharmacy topics")],
    tools: [TOOL.drugs, TOOL.degree, TOOL.module, TOOL.cite, TOOL.timetable, TOOL.pdf],
    pro: [["Timed exams", "over each part of the pharmacy course and the whole course, with weak areas identified"], ["The complete question bank", "every question in the pharmacy course"], ["Readiness forecasts", "where you stand before an assessment"], ["Smart Plan autopilot", "a plan paced to your exam date"]] },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const links = (rows) => `<ul class="aud-links">${rows.map(([href, name, line]) => `<li><a href="${esc(href)}">${esc(name)}</a><span>${esc(line)}</span></li>`).join("")}</ul>`;

/** the hub block for one site (no wrapper comments) */
export function audienceBlock(slug) {
  const a = AUDIENCE[slug]; if (!a) return "";
  const id = `aud-${slug}`;
  return `<section class="aud" aria-labelledby="${id}-h">
        <h2 id="${id}-h">Guides and free tools for ${esc(a.who)}</h2>
        <div class="aud-cols">
          <div><h3>Guides</h3>${links(a.guides)}</div>
          <div><h3>Free tools, no account needed</h3>${links(a.tools)}</div>
        </div>
        <div class="aud-pro" aria-labelledby="${id}-pro">
          <h3 id="${id}-pro">If you're paying for your own study: what Gradify Pro adds</h3>
          <p>The guides and tools above are free, and so is starting any course. Gradify Pro is a subscription of ${PRO_PRICE} a month that you pay for yourself, and you can cancel at any time. It organises your study for you:</p>
          <ul>${a.pro.map(([f, why]) => `<li><b>${esc(f)}:</b> ${esc(why)}</li>`).join("")}</ul>
          <p class="aud-small">Pro also removes the free limits on lessons per course, flashcard sets and tools, and keeps your study up to date on every device. Subscribing needs a free account first, and starts a monthly payment through Stripe; cancel within 14 days for a refund. <a href="/pricing.html">Compare Free and Pro</a></p>
        </div>
      </section>`;
}

const START = "<!-- audience hub: scripts/seo/audience.mjs -->", END = "<!-- /audience hub -->";
/** a site home with its hub block written (or rewritten) just before #sub-more; running it twice changes nothing */
export function applyAudience(html, slug) {
  if (!AUDIENCE[slug]) return html;
  html = html.replace(new RegExp(`\\n?[ \\t]*${START}[\\s\\S]*?${END}`), "");
  return html.replace(/(\n?)([ \t]*)<div id="sub-more"><\/div>/, `$1$2${START}\n$2${audienceBlock(slug)}\n$2${END}\n$2<div id="sub-more"></div>`);
}
