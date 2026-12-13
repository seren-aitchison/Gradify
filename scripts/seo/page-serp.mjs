// Hand-written search titles and descriptions for any built page that isn't a key term (those are in
// scripts/seo/term-serp.mjs). scripts/build-seo.mjs applies these last, over whatever the page's generator wrote, so a
// page can be fixed here without changing a template shared by hundreds of others. Use it where a generated snippet
// can't be made to read well (a description with no clean place to cut) or where Search Console shows a page needs
// wording of its own; log each change in data/growth/serp-changes.json.
// Rules (tests/page-serp.test.mjs): the page is built, title ≤ 60 if given, description 70–155, no < > &, and the
// description says only what the page already has.
export const PAGE_SERP = {
  "compare/quizlet-alternatives/index.html": { desc: "Free alternatives to Quizlet for 2026: Anki, Gradify, RemNote, Knowt and Brainscape, compared on making cards from notes and spaced repetition." },
  "compare/gradify-vs-quizlet/index.html": { desc: "An honest Gradify vs Quizlet comparison: making flashcards from your notes, checking them, spaced repetition, shared sets, price, and who each suits." },
  "vs/mitosis-vs-meiosis/index.html": { desc: "Mitosis makes two identical diploid cells for growth and repair; meiosis makes four genetically different haploid gametes. The differences side by side." },
  "vs/aerobic-vs-anaerobic-respiration/index.html": { desc: "Aerobic respiration uses oxygen and releases much more energy per glucose; anaerobic respiration doesn't use oxygen and releases far less. Compared." },
  "glossary/interleaving/index.html": { desc: "Interleaving is mixing different topics or problem types in one study session (A, B, C, A, C, B) instead of practising one type at a time." },
  "glossary/desirable-difficulties/index.html": { desc: "Desirable difficulties make learning feel harder in the moment but improve long-term memory: testing, spacing and interleaving, explained." },
  "guides/exam-technique/index.html": { desc: "Exam technique that adds marks without more content: time per mark, the order to answer in, multi-part questions and what to check at the end." },
  "tools/chi-squared-calculator/index.html": { desc: "Free chi-squared calculator: enter observed and expected counts to get χ², degrees of freedom, the critical value at p = 0.05 and your conclusion." },
  "tools/essay-outline-helper/index.html": { desc: "Enter your essay question, word count and argument. Get a paragraph-by-paragraph plan, from introduction to conclusion, with word counts." },
  "glossary/spacing-effect/index.html": { desc: "The spacing effect: we remember more when study is spread over several sessions than when the same time is spent in one block. How to use it." },
  "glossary/fsrs/index.html": { desc: "FSRS is an open-source spaced repetition algorithm that predicts how likely you are to remember each card and schedules reviews to match. How to use it." },
  "compare/turbolearn-studyfetch-alternatives/index.html": { desc: "StudyFetch and TurboLearn turn lectures and PDFs into notes, flashcards and quizzes, with free plans that limit uploads or AI use. The alternatives." },
  "guides/index.html": { desc: "Free, research-backed study guides: active recall, spaced repetition, making flashcards, revision schedules before finals and the best study tools." },
  "guides/variables-and-controls/index.html": { desc: "Independent vs dependent vs control variables, with naming vs controlling examples: the difference between losing and getting the mark in practicals." },
  "tools/final-grade-calculator/index.html": { desc: "What do you need on your final to keep an A, get a B or pass? Enter your current grade and the final's weight to see the score you need for each grade." },
  "tools/exam-countdown/index.html": { title: "Exam Countdown: Days Until Your Exam and Revision Hours Left" },
  "tools/titration-calculator/index.html": { desc: "Free titration calculator: enter your titres, the titrant's concentration and the mole ratio to get the concordant mean titre and the concentration." },
};

const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
/** a built page's title and description (and their Open Graph / Twitter copies) replaced; running it twice changes nothing */
export function applyPageSerp(html, { title, desc }) {
  const swap = (re, v) => (re.test(html) ? (html = html.replace(re, (m, a, b) => `${a}${attr(v)}${b}`)) : html);
  if (title) { swap(/(<title>)[^<]*(<\/title>)/, title); swap(/(<meta property="og:title" content=")[^"]*(">)/, title); swap(/(<meta name="twitter:title" content=")[^"]*(">)/, title); }
  if (desc) { swap(/(<meta name="description" content=")[^"]*(">)/, desc); swap(/(<meta property="og:description" content=")[^"]*(">)/, desc); swap(/(<meta name="twitter:description" content=")[^"]*(">)/, desc); }
  return html;
}
