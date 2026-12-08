// Workstream 11: primary and K-8. Interactive parts live in assets/primary.js ([data-primary]).
//   times-tables/                              times tables game (choose tables, untimed)
//   times-tables/multiplication-tables-check/  practice in the check's format: 25 questions, 6 seconds each
//   ks2/arithmetic-practice/                   original KS2-style arithmetic questions with answers, printable
//   ks2/sats-papers/                           links to official past papers on GOV.UK, the 2027 dates and format
//   worksheets/math-worksheet-generator/       (en-US) printable worksheets with an answer key
//   worksheets/spelling-practice-sheet/        (en-US) a practice sheet from your own spelling list
// Facts: GOV.UK (STA), checked 8 December 2026.
import { faq, esc, ORG, related, nextStep } from "./shell.mjs";

const UPDATED = "2026-12-08";
const article = (headline, description, lang = "en-GB") => ({ "@type": "Article", headline, description, author: ORG, publisher: ORG, dateModified: UPDATED, inLanguage: lang });
const app = (name, path) => ({ "@type": "WebApplication", name, url: `https://getgradify.com/${path}`, applicationCategory: "EducationalApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" } });
const MTC_SRC = "https://www.gov.uk/government/publications/multiplication-tables-check-information-for-parents";
const DATES_SRC = "https://www.gov.uk/guidance/primary-assessments-future-dates";
const PAST_SRC = "https://www.gov.uk/government/collections/national-curriculum-assessments-past-test-materials";
const FW_SRC = "https://www.gov.uk/government/publications/key-stage-2-mathematics-test-framework";
const SCALED_SRC = "https://www.gov.uk/guidance/understanding-scaled-scores-at-key-stage-2";
const noJs = "<noscript><p>This needs JavaScript. The tips below work without it.</p></noscript>";
const game = (mode) => `<div class="tool tt-game" data-primary="tt" data-mode="${mode}">
      ${mode === "practice" ? `<fieldset class="tt-pick"><legend>Which times tables?</legend>${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `<label><input type="checkbox" data-t value="${n}"${[2, 5, 10].includes(n) ? " checked" : ""}> ${n}</label>`).join("")}</fieldset>` : "<p>25 questions from the 2 to 12 times tables. You have 6 seconds for each, like the real check.</p>"}
      <p><button type="button" class="btn btn-primary" data-start>Start</button></p>
      <div data-play hidden><form><label><span class="tt-q" data-q></span> <input type="number" inputmode="numeric" data-ans autocomplete="off" aria-label="Your answer"></label> <button type="submit" class="btn">Check</button></form></div>
      <div class="result" role="status" aria-live="polite" data-msg></div>${noJs}
    </div>`;

function timesTables() {
  const f = faq([
    ["What's the best way to learn times tables?", "A few minutes every day, saying and answering facts out loud, beats a long session once a week. Start with 10, 2 and 5, then 3, 4, 8 and 11, and leave 6, 7, 9 and 12 until last."],
    ["When should children know their times tables?", "In England, the national curriculum expects pupils to recall multiplication and division facts up to 12 × 12 by the end of year 4, which is when they take the multiplication tables check."],
    ["How do I help my child with the 7 times table?", "Learn the facts they already know from other tables first (7 × 2, 7 × 5, 7 × 10), so only 7 × 7, 7 × 8 and 7 × 12 are new. Then practise those three a lot."],
  ]);
  return { path: "times-tables/index.html", updated: UPDATED, crumbs: [["Times tables", "times-tables/"]], title: "Times Tables Game: Free Practice From 2 to 12",
    description: "A free times tables game: pick the tables to practise, answer 20 questions and see which facts to work on. No sign-up, works on phones and tablets.",
    body: `<h1>Times tables game</h1>
    <p class="answer">Pick the times tables to practise and answer 20 questions. At the end you'll see the facts you missed, so you know what to practise next. Free, no sign-up, and nothing is saved.</p>
    ${game("practice")}
    <h2>How to learn the times tables</h2><ul><li>Learn each fact once: 3 × 8 is the same as 8 × 3.</li><li>Use facts you know to work out ones you don't: 6 × 7 is 5 × 7 plus one more 7.</li><li>Practise little and often, and focus on the ones you miss.</li></ul>
    <p>Look facts up on the <a href="/reference/multiplication-chart/">multiplication chart</a>, test them with <a href="/reference/multiplication-chart/#test">quick flashcards</a>, or try the <a href="/times-tables/multiplication-tables-check/">multiplication tables check practice</a>.</p>
    ${f.html}`, schema: [app("Times tables game", "times-tables/"), f.schema] };
}
function mtc() {
  const f = faq([
    ["What is the multiplication tables check?", "An on-screen check for year 4 pupils in England, taken in June. It has 25 questions on times tables up to 12, with 6 seconds to answer each, and 3 practice questions first. It usually takes under 5 minutes."],
    ["When is the 2027 multiplication tables check?", "Schools must give it in the two weeks from Monday 7 June 2027."],
    ["Is there a pass mark?", "No. Your child's teacher will share the score with you, and schools use the results to see who needs more support."],
    ["Is this the official check?", "No. It's practice in the same format. Schools have the official ‘try it out’ area from April."],
  ]);
  return { path: "times-tables/multiplication-tables-check/index.html", updated: UPDATED, crumbs: [["Times tables", "times-tables/"], ["Multiplication tables check", "times-tables/multiplication-tables-check/"]],
    title: "Multiplication Tables Check Practice (Year 4, 2027)", description: "Free multiplication tables check practice: 25 questions, 6 seconds each, like the year 4 check in June 2027, plus what the check is and when it happens.",
    body: `<h1>Multiplication tables check practice</h1>
    <p class="answer">Year 4 pupils in England take the multiplication tables check in June: 25 on-screen questions on times tables up to 12, with 6 seconds for each. This practice uses the same format. The 2027 check is in the two weeks from Monday 7 June.</p>
    ${game("check")}
    <h2>Getting ready</h2><ul><li>Six seconds is enough to recall a fact, not to work it out, so practise until answers are instant.</li><li>Use the <a href="/times-tables/">times tables game</a> to focus on the tables your child finds hardest, then come back here.</li><li>Keep it low-key: there's no pass mark.</li></ul>
    ${f.html}
    <h2>Sources</h2><p><a href="${MTC_SRC}" rel="noopener">STA: multiplication tables check information for parents</a> · <a href="${DATES_SRC}" rel="noopener">DfE: primary assessments future dates</a>. Checked 8 December 2026. This page isn't affiliated with the Standards and Testing Agency.</p>`,
    schema: [app("Multiplication tables check practice", "times-tables/multiplication-tables-check/"), f.schema] };
}

const sheetTool = (kind, controls, key = true) => `<div class="tool ws-tool" data-primary="${kind}">
      <div class="grid no-print">${controls}</div>
      <p class="no-print"><button type="button" class="btn btn-primary" data-make>New questions</button> <button type="button" class="btn" data-print>Print</button>${key ? ' <label><input type="checkbox" data-key-toggle> Show answers</label>' : ""}</p>
      <div class="ws-sheet" data-sheet-out aria-live="polite"></div>${noJs}
    </div>`;

function arithmetic() {
  const f = faq([
    ["What is in the KS2 arithmetic paper?", "Paper 1 of the KS2 maths tests is arithmetic: 40 marks in 30 minutes. It covers the four operations with whole numbers, decimals and fractions, plus percentages, powers and order of operations. Papers 2 and 3 are reasoning, 35 marks and 40 minutes each."],
    ["When are the 2027 KS2 maths tests?", "Mathematics Papers 1 and 2 are on Wednesday 12 May 2027, and Paper 3 on Thursday 13 May 2027."],
    ["Are these real SATs questions?", "No. They're original questions written in the same style. For real past papers, see <a href=\"/ks2/sats-papers/\">KS2 SATs papers</a>."],
  ]);
  return { path: "ks2/arithmetic-practice/index.html", updated: UPDATED, crumbs: [["KS2", "ks2/"], ["Arithmetic practice", "ks2/arithmetic-practice/"]],
    title: "KS2 Arithmetic Practice: Free Questions With Answers", description: "Free KS2 arithmetic practice: 20 new SATs-style questions each time, covering the four operations, fractions, decimals and percentages, with answers.",
    body: `<h1>KS2 arithmetic practice</h1>
    <p class="answer">Twenty original arithmetic questions in the style of KS2 SATs Paper 1, new each time you press the button: long multiplication and division, fractions, decimals, percentages, powers and order of operations. Tick “Show answers” to mark them, or print a sheet.</p>
    ${sheetTool("arith", "")}
    <h2>Tips for the arithmetic paper</h2><ul><li>The real paper is 40 marks in 30 minutes, so speed matters: practise the quick questions until they're automatic.</li><li>Long multiplication and long division questions can earn a mark for the method even if the answer is wrong, so show your working.</li><li>Check fraction answers are in their simplest form.</li></ul>
    ${f.html}
    <h2>Sources</h2><p><a href="${FW_SRC}" rel="noopener">STA: key stage 2 mathematics test framework</a> · <a href="${DATES_SRC}" rel="noopener">DfE: primary assessments future dates</a>. Checked 8 December 2026.</p>`,
    schema: [app("KS2 arithmetic practice", "ks2/arithmetic-practice/"), f.schema] };
}

const YEARS = [2026, 2025, 2024];
function satsPapers() {
  const pub = (y, s) => `https://www.gov.uk/government/publications/key-stage-2-tests-${y}-${s}-test-materials`;
  const rows = YEARS.map((y) => `<tr><th scope="row">${y}</th><td><a href="${pub(y, "mathematics")}" rel="noopener">Maths</a></td><td><a href="${pub(y, "english-reading")}" rel="noopener">Reading</a></td><td><a href="${pub(y, "english-grammar-punctuation-and-spelling")}" rel="noopener">Grammar, punctuation and spelling</a></td></tr>`).join("");
  const f = faq([
    ["Where can I download KS2 SATs past papers?", "From GOV.UK. The Standards and Testing Agency publishes each year's papers with mark schemes in its past test materials collection; the links above go straight to them."],
    ["When are the 2027 KS2 SATs?", "Monday 10 May 2027: grammar, punctuation and spelling Papers 1 and 2. Tuesday 11 May: reading. Wednesday 12 May: maths Papers 1 and 2. Thursday 13 May: maths Paper 3."],
    ["How are KS2 SATs scored?", "Raw marks are converted to scaled scores. A scaled score of 100 or more means a pupil has met the expected standard. <a href=\"" + SCALED_SRC + "\" rel=\"noopener\">GOV.UK explains scaled scores</a>."],
  ]);
  return { path: "ks2/sats-papers/index.html", updated: UPDATED, crumbs: [["KS2", "ks2/"], ["SATs papers", "ks2/sats-papers/"]],
    title: "KS2 SATs Papers: Official Past Papers and 2027 Dates", description: "Links to the official KS2 SATs past papers and mark schemes on GOV.UK for 2024, 2025 and 2026, plus the 2027 test dates and what each paper covers.",
    body: `<h1>KS2 SATs papers and 2027 dates</h1>
    <p class="answer">The official KS2 SATs papers and mark schemes are free on GOV.UK. Here are direct links for the last three years, the 2027 test dates (10 to 13 May 2027), and what's in each paper.</p>
    <h2>Official past papers</h2><div class="table-wrap" role="region" aria-label="KS2 past papers" tabindex="0"><table><thead><tr><th scope="col">Year</th><th scope="col">Maths</th><th scope="col">Reading</th><th scope="col">Grammar</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p>Older papers: <a href="${PAST_SRC}" rel="noopener">national curriculum assessments: past test materials</a>.</p>
    <h2>The 2027 timetable</h2><div class="table-wrap" role="region" aria-label="2027 KS2 timetable" tabindex="0"><table><tbody><tr><th scope="row">Monday 10 May</th><td>English grammar, punctuation and spelling, Papers 1 and 2</td></tr><tr><th scope="row">Tuesday 11 May</th><td>English reading</td></tr><tr><th scope="row">Wednesday 12 May</th><td>Mathematics Papers 1 and 2</td></tr><tr><th scope="row">Thursday 13 May</th><td>Mathematics Paper 3</td></tr></tbody></table></div>
    <h2>The maths papers</h2><p>Paper 1 is arithmetic: 40 marks in 30 minutes. Papers 2 and 3 are reasoning: 35 marks and 40 minutes each. That's 110 marks in 110 minutes in total. Practise Paper 1 with our <a href="/ks2/arithmetic-practice/">KS2 arithmetic practice</a>.</p>
    ${f.html}
    <h2>Sources</h2><p><a href="${PAST_SRC}" rel="noopener">STA: past test materials</a> · <a href="${DATES_SRC}" rel="noopener">DfE: primary assessments future dates</a> · <a href="${FW_SRC}" rel="noopener">KS2 mathematics test framework</a>. Checked 8 December 2026. Papers are Crown copyright, published by the Standards and Testing Agency.</p>`,
    schema: [article("KS2 SATs papers and 2027 dates", "Official past papers and the 2027 timetable."), f.schema] };
}

function mathWorksheet() {
  const f = faq([["Can I print an answer key?", "Yes. Check “Show answers” before printing to include the answers, or print once without and once with."], ["Which grades is this for?", "One-digit addition and subtraction suit kindergarten to grade 2; two and three digits suit grades 2 to 4; multiplication and division facts to 12 are usually learned in grades 3 and 4."]]);
  return { path: "worksheets/math-worksheet-generator/index.html", lang: "en-US", updated: UPDATED, crumbs: [["Worksheets", "worksheets/"], ["Math worksheet generator", "worksheets/math-worksheet-generator/"]],
    title: "Free Math Worksheet Generator (Printable, With Answers)", description: "Make free printable math worksheets: addition, subtraction, multiplication or division, one to three digits, 20 new problems each time, with an answer key.",
    body: `<h1>Math worksheet generator</h1>
    <p class="answer">Choose an operation and the number of digits, press “New questions” for 20 new problems, and print. Tick “Show answers” for the answer key. Free, no sign-up.</p>
    ${sheetTool("ws", `<label>Operation <select data-op><option value="+">Addition</option><option value="−">Subtraction</option><option value="×">Multiplication (× 0 to 12)</option><option value="÷">Division (÷ 2 to 12)</option></select></label><label>Digits <select data-digits><option value="1">1 digit</option><option value="2" selected>2 digits</option><option value="3">3 digits</option></select></label>`)}
    ${f.html}
    ${related("More practice", [["times-tables/", "Times tables game", "Practice 2 to 12"], ["reference/multiplication-chart/", "Multiplication chart", "Printable, 1 to 12"], ["worksheets/spelling-practice-sheet/", "Spelling practice sheet", "From your own word list"]])}`,
    schema: [app("Math worksheet generator", "worksheets/math-worksheet-generator/"), f.schema] };
}
function spelling() {
  const f = faq([["What is look, say, cover, write, check?", "A way to practice spelling: look at the word, say it, cover it, write it from memory, then check. Repeat for any you get wrong."], ["Is my child's word list saved?", "No. It stays on the page in your browser and isn't sent anywhere."]]);
  return { path: "worksheets/spelling-practice-sheet/index.html", lang: "en-US", updated: UPDATED, crumbs: [["Worksheets", "worksheets/"], ["Spelling practice sheet", "worksheets/spelling-practice-sheet/"]],
    title: "Spelling Practice Sheet Maker: From Your Own Word List", description: "Paste this week's spelling words and print a practice sheet: look, say, cover, write, check columns plus an unscramble column. Free, no sign-up.",
    body: `<h1>Spelling practice sheet maker</h1>
    <p class="answer">Paste this week's spelling list, one word per line, and print a practice sheet with two tries for each word and a scrambled version to solve. Up to 30 words.</p>
    ${sheetTool("spell", `<label class="wide">Spelling words, one per line <textarea data-words rows="6">because\nfriend\nthought\nbelieve\ndifferent</textarea></label>`, false)}
    ${f.html}
    ${related("More practice", [["worksheets/math-worksheet-generator/", "Math worksheet generator", "Printable, with answers"], ["times-tables/", "Times tables game", "Practice 2 to 12"]])}`,
    schema: [app("Spelling practice sheet maker", "worksheets/spelling-practice-sheet/"), f.schema] };
}

function indexes() {
  const ks2 = { path: "ks2/index.html", updated: UPDATED, crumbs: [["KS2", "ks2/"]], title: "KS2 SATs: Past Papers, Dates and Free Practice",
    description: "KS2 SATs help for parents and pupils: official past papers, the 2027 test dates, free arithmetic practice and multiplication tables check practice.",
    body: `<h1>KS2 SATs help</h1><p class="answer">The 2027 KS2 tests run from 10 to 13 May, and the multiplication tables check is in the two weeks from 7 June.</p><ul class="link-list"><li><a href="/ks2/sats-papers/">KS2 SATs papers and 2027 dates</a><span>Official past papers on GOV.UK</span></li><li><a href="/ks2/arithmetic-practice/">KS2 arithmetic practice</a><span>Original questions with answers</span></li><li><a href="/times-tables/multiplication-tables-check/">Multiplication tables check practice</a><span>25 questions, 6 seconds each</span></li><li><a href="/times-tables/">Times tables game</a></li></ul>`,
    schema: [{ "@type": "CollectionPage", name: "KS2 SATs help", isPartOf: { "@id": "https://getgradify.com/#website" } }] };
  const ws = { path: "worksheets/index.html", lang: "en-US", updated: UPDATED, crumbs: [["Worksheets", "worksheets/"]], title: "Free Printable Worksheets: Math and Spelling",
    description: "Free printable worksheet makers for elementary school: math worksheets with answer keys and spelling practice sheets from your own word list.",
    body: `<h1>Free printable worksheets</h1><p class="answer">Make a new sheet in seconds and print it. No sign-up.</p><ul class="link-list"><li><a href="/worksheets/math-worksheet-generator/">Math worksheet generator</a><span>Addition to division, with answers</span></li><li><a href="/worksheets/spelling-practice-sheet/">Spelling practice sheet maker</a><span>From your own word list</span></li><li><a href="/times-tables/">Times tables game</a></li><li><a href="/reference/multiplication-chart/">Multiplication chart</a></li></ul>`,
    schema: [{ "@type": "CollectionPage", name: "Free printable worksheets", isPartOf: { "@id": "https://getgradify.com/#website" } }] };
  return [ks2, ws];
}

// Primary pages end with more free practice, never a sign-up or account prompt: the site-wide "turn your notes into
// flashcards" box is for older students, so it's off here (cta: false) and this step takes its place.
const MORE = {
  "times-tables/index.html": ["Practice in the check's format", "Multiplication tables check practice", "25 questions, 6 seconds each, like the real check in Year 4. Free, nothing to sign up for.", "times-tables/multiplication-tables-check/", "Try the check practice"],
  "times-tables/multiplication-tables-check/index.html": ["More free practice", "KS2 arithmetic practice", "Arithmetic questions in the style of the KS2 paper, with answers. Free, nothing to sign up for.", "ks2/arithmetic-practice/", "Try arithmetic practice"],
  "ks2/arithmetic-practice/index.html": ["More free practice", "Times tables game", "Choose the tables to practise, with no timer. Free, nothing to sign up for.", "times-tables/", "Play the times tables game"],
  "ks2/sats-papers/index.html": ["More free practice", "KS2 arithmetic practice", "Arithmetic questions in the style of the KS2 paper, with answers. Free, nothing to sign up for.", "ks2/arithmetic-practice/", "Try arithmetic practice"],
  "ks2/index.html": ["More free practice", "KS2 arithmetic practice", "Arithmetic questions in the style of the KS2 paper, with answers. Free, nothing to sign up for.", "ks2/arithmetic-practice/", "Try arithmetic practice"],
  "worksheets/math-worksheet-generator/index.html": ["More free practice", "Times tables game", "Choose the tables to practice, with no timer. Free, nothing to sign up for.", "times-tables/", "Play the times tables game"],
  "worksheets/spelling-practice-sheet/index.html": ["More free practice", "Math worksheet generator", "Printable math worksheets with an answer key. Free, nothing to sign up for.", "worksheets/math-worksheet-generator/", "Make a math worksheet"],
  "worksheets/index.html": ["More free practice", "Times tables game", "Choose the tables to practice, with no timer. Free, nothing to sign up for.", "times-tables/", "Play the times tables game"],
};
export const primaryStep = (path) => { const m = MORE[path]; return m ? nextStep({ kicker: m[0], title: m[1], why: m[2], href: `/${m[3]}`, label: m[4], icon: "play", cta: "primary-more-practice" }) : ""; };
export const PRIMARY_NEXT = MORE;
export const ws11Pages = () => [...indexes(), timesTables(), mtc(), arithmetic(), satsPapers(), mathWorksheet(), spelling()]
  .map((p) => (MORE[p.path] ? { ...p, cta: false, body: `${p.body}\n    ${primaryStep(p.path)}` } : p));
