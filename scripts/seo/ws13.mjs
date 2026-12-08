// Workstream 13: results season and admissions.
//   a-level/results-day/    Thursday 12 August 2027: what happens, Confirmation, Clearing, reviews of marking
//   gcse/results-day/       Thursday 19 August 2027: what happens, grades 9 to 1, resits, reviews of marking
//   gcse/grade-boundaries/  how boundaries are set and each board's official page (GCSE and A level)
//   a-level/clearing/       UCAS Clearing 2027: who can use it, dates, how to add a Clearing choice
// The UCAS points calculator (tools/ucas-points-calculator/) is refreshed in assets/tools-plan.js and scripts/seo/tools2.mjs.
// Facts checked 8 December 2026 against JCQ, AQA, the other boards' grade boundary pages and UCAS.
import { faq, esc, ORG, related } from "./shell.mjs";

const UPDATED = "2026-12-08";
const CHECKED = "Checked 8 December 2026.";
const article = (headline, description) => ({ "@type": "Article", headline, description, author: ORG, publisher: ORG, dateModified: UPDATED, inLanguage: "en-GB" });
const src = (list) => `<h2 id="sources">Sources</h2><p>${list.map(([href, label]) => `<a href="${href}" rel="noopener">${esc(label)}</a>`).join(" · ")}. ${CHECKED} Gradify isn't affiliated with JCQ, UCAS or any exam board.</p>`;

export const SRC = {
  jcq: ["https://www.jcq.org.uk/wp-content/uploads/sites/2/2026/05/Key_Dates_June2027_FINAL.pdf", "JCQ: key dates, June 2027 series"],
  aqaDays: ["https://www.aqa.org.uk/exams-administration/results-days", "AQA: results days"],
  aqaStudents: ["https://www.aqa.org.uk/student-and-parent-support/results-day", "AQA: results day for students"],
  aqaPost: ["https://www.aqa.org.uk/exams-administration/after-results/post-results", "AQA: post-results services and deadlines"],
  aqaGB: ["https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries", "AQA: grade boundaries"],
  ocrGB: ["https://www.ocr.org.uk/administration/grade-boundaries/", "OCR: grade boundaries"],
  pearsonGB: ["https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html", "Pearson Edexcel: grade boundaries"],
  eduqasGB: ["https://www.eduqas.co.uk/home/administration/results-grade-boundaries-and-prs/", "WJEC Eduqas: results, grade boundaries and PRS"],
  wjecGB: ["https://www.wjec.co.uk/home/administration/results-grade-boundaries-and-prs/", "WJEC: results, grade boundaries and PRS"],
  dfePass: ["https://www.gov.uk/government/publications/gcse-new-grading-scale-factsheets", "DfE: GCSE grading scale factsheets"],
  grades91: ["https://www.gov.uk/government/news/new-gcse-9-to-1-grades-coming-soon", "GOV.UK: GCSE 9 to 1 grades"],
  dfeCof: ["https://www.gov.uk/government/publications/16-to-19-funding-maths-and-english-condition-of-funding", "DfE: maths and English condition of funding"],
  ucasDates: ["https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications", "UCAS: dates and deadlines"],
  ucasClearingOpens: ["https://www.ucas.com/events/2027-entry-clearing-opens-477551", "UCAS: 2027 entry Clearing opens"],
  ucasClearing: ["https://www.ucas.com/applying/after-you-apply/clearing-and-results-day/what-is-clearing", "UCAS: what is Clearing?"],
  ucasResults: ["https://www.ucas.com/applying/after-you-apply/clearing-and-results-day/results-day", "UCAS: results day"],
  ucasProcess: ["https://www.ucas.com/advisers/help-and-training/guides-resources-and-training/application-overview/the-results-process", "UCAS: the results process"],
};

// Post-results request deadlines for the June 2027 series (AQA). Other boards publish their own: check with your exams officer.
export const POST_RESULTS = [
  ["Priority review of marking, AS and A level (for example, a university place depends on it)", "2027-08-19"],
  ["Priority copy of your marked paper, AS and A level", "2027-08-26"],
  ["Priority copy of your marked paper, GCSE", "2027-09-02"],
  ["Clerical re-check, review of marking or moderation review (all qualifications)", "2027-09-24"],
];
export const DAYS = { aLevel: "2027-08-12", gcse: "2027-08-19", clearingOpens: "2027-07-02", lastClearingChoice: "2027-10-18" };
const long = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const postTable = (filter) => `<table><caption>AQA deadlines for asking your school to request a service, June 2027 series</caption><thead><tr><th scope="col">Service</th><th scope="col">Request deadline</th></tr></thead><tbody>${POST_RESULTS.filter(([s]) => filter(s)).map(([s, d]) => `<tr><td>${esc(s)}</td><td>${esc(long(d))}</td></tr>`).join("")}</tbody></table>
    <p>These are AQA's deadlines for schools and colleges. Your school's own deadline will be earlier, so ask your exams officer. Other boards publish their own dates.</p>`;
const boardsList = `<ul class="link-list"><li><a href="${SRC.aqaGB[0]}" rel="noopener">AQA grade boundaries</a><span>Published at 8.00am on results day</span></li><li><a href="${SRC.pearsonGB[0]}" rel="noopener">Pearson Edexcel grade boundaries</a></li><li><a href="${SRC.ocrGB[0]}" rel="noopener">OCR grade boundaries</a></li><li><a href="${SRC.eduqasGB[0]}" rel="noopener">WJEC Eduqas grade boundaries</a><span>England</span></li><li><a href="${SRC.wjecGB[0]}" rel="noopener">WJEC grade boundaries</a><span>Wales</span></li></ul>`;

function aLevelResults() {
  const f = faq([
    ["When is A level results day 2027?", "Thursday 12 August 2027, for AS and A level results from the June 2027 exams, with every board in England, Wales and Northern Ireland."],
    ["What time can I see my results?", "Your school or college tells you when and how to collect them. In 2026 UCAS opened applications from 8am on results day, with Confirmation decisions shown there; check UCAS for the 2027 times nearer the day."],
    ["I missed my offer. What now?", "Don't decline anything yet. Your firm or insurance choice may still accept you, so check your UCAS application first, then call the university. If you aren't placed, you can find a course in Clearing."],
    ["Can I get my paper re-marked?", "Yes, through your school or college, which asks the board for a review of marking. If a university place depends on it, ask for a priority review: AQA's request deadline is 19 August 2027. Your grade can go up, stay the same or go down."],
  ]);
  return { cta: { title: "If your plans change on the day", why: "Clearing opens on 2 July 2027 and lists the courses with places. Know the dates and your UCAS points before results day.", actions: [{ label: "Clearing 2027 explained", icon: "route", href: "/a-level/clearing/" }, { label: "UCAS points calculator", icon: "sigma", href: "/tools/ucas-points-calculator/", soft: true }] }, path: "a-level/results-day/index.html", updated: UPDATED, crumbs: [["A level", "a-level/"], ["Results day 2027", "a-level/results-day/"]],
    title: "A Level Results Day 2027: Thursday 12 August", description: "A level results day 2027 is Thursday 12 August. What happens on the day, Confirmation and Clearing on UCAS, grade boundaries and re-mark deadlines.",
    body: `<h1>A level results day 2027</h1>
    <p class="answer">A level and AS results day 2027 is <strong>Thursday 12 August</strong>. You collect your results from your school or college, your UCAS application shows whether your university place is confirmed, and Clearing is open for anyone without a place.</p>
    <h2>What happens on the day</h2>
    <ol><li><strong>Collect your results</strong> from your school or college. Ask them before the summer how they release results; private candidates ask the centre where they sat the exams.</li>
    <li><strong>Check your UCAS application.</strong> Results for most qualifications go to UCAS and your universities automatically, so your firm or insurance choice may already have decided.</li>
    <li><strong>Plan for each outcome:</strong> place confirmed, placed at your insurance choice, a decision still pending, or not placed (Clearing).</li></ol>
    <p>Grade boundaries for each paper are published on the boards' websites on results day; AQA's go up at 8.00am. Use them with our <a href="/tools/grade-boundaries/">grade boundary checker</a> once your school gives you your raw marks.</p>
    <h2>If you didn't get the grades</h2>
    <ul><li>Wait for your UCAS status before you do anything. A university may still accept you with lower grades.</li><li>Call the university's admissions team, with your UCAS Personal ID ready.</li><li>Look at <a href="/a-level/clearing/">Clearing</a>: UCAS search is the official list of courses with places, and you can add a Clearing choice until ${esc(long(DAYS.lastClearingChoice))}.</li><li>If you think a paper was marked wrongly, ask your school about a review of marking straight away.</li></ul>
    <h2>Reviews of marking and copies of papers</h2>
    ${postTable((s) => !s.includes("GCSE"))}
    <h2>Before results day</h2><ul><li>Have your UCAS sign-in, Personal ID and your offers' conditions written down.</li><li>Work out your total with the <a href="/tools/ucas-points-calculator/">UCAS points calculator</a> if your offers are in points.</li><li>Save your school's and your universities' phone numbers.</li></ul>
    ${f.html}
    ${related("Results season", [["gcse/results-day/", "GCSE results day 2027", "Thursday 19 August"], ["gcse/grade-boundaries/", "Grade boundaries explained", "And where each board publishes them"], ["a-level/clearing/", "Clearing 2027", "Dates and how it works"]])}
    ${src([SRC.jcq, SRC.aqaDays, SRC.aqaStudents, SRC.aqaPost, SRC.ucasResults, SRC.ucasProcess, SRC.ucasDates])}`,
    schema: [article("A level results day 2027", "When A level results day 2027 is and what to do on the day."), f.schema] };
}

function gcseResults() {
  const f = faq([
    ["When is GCSE results day 2027?", "Thursday 19 August 2027, for GCSE results from the June 2027 exams, with every board in England, Wales and Northern Ireland."],
    ["What is a pass at GCSE?", "In England, the Department for Education calls grade 4 a standard pass and grade 5 a strong pass. Grade 9 is the highest grade."],
    ["What if I don't get a 4 in English or maths?", "If you're 16 to 19 and studying in England, you keep studying the subject. With a grade 3 you work towards the GCSE again; with grade 2 or below, towards the GCSE or Functional Skills level 2. Your school or college will tell you when the resits are."],
    ["Can I get a GCSE re-marked?", "Yes. Your school or college asks the board for a review of marking. AQA's deadline for requests is 24 September 2027, but your school's own deadline is earlier. Your grade can go up, stay the same or go down."],
  ]);
  return { cta: { title: "Choosing your A levels?", why: "Each A level subject page has the exam boards' specifications, past papers and 2027 exam dates, so you can see what you're signing up for.", actions: [{ label: "A level subjects", icon: "book", href: "/a-level/" }, { label: "Plan resits with a timetable", icon: "calendar", href: "/tools/revision-timetable-generator/", soft: true }] }, path: "gcse/results-day/index.html", updated: UPDATED, crumbs: [["GCSE", "gcse/"], ["Results day 2027", "gcse/results-day/"]],
    title: "GCSE Results Day 2027: Thursday 19 August", description: "GCSE results day 2027 is Thursday 19 August. What happens on the day, what grades 9 to 1 mean, grade boundaries, resits and review of marking deadlines.",
    body: `<h1>GCSE results day 2027</h1>
    <p class="answer">GCSE results day 2027 is <strong>Thursday 19 August</strong>, a week after A level results. You collect your results from your school, and the exam boards publish grade boundaries the same morning.</p>
    <h2>What happens on the day</h2>
    <ul><li><strong>Collect your results slip</strong> from school. Ask before the summer how they'll give results out. The slip shows provisional results until your certificates arrive.</li>
    <li><strong>Check your sixth form or college place.</strong> Most have entry requirements in GCSE grades, so contact them if you missed one.</li>
    <li><strong>Look up the grade boundaries</strong> for your papers. AQA publishes at 8.00am on results day; see <a href="/gcse/grade-boundaries/">how grade boundaries work</a>.</li></ul>
    <h2>Grades 9 to 1</h2>
    <p>In England, GCSEs are graded 9 to 1, with 9 the highest. The Department for Education calls grade 4 a standard pass and grade 5 a strong pass. Grade 4 and above broadly matches the old grade C and above. U means ungraded. Wales and Northern Ireland didn't adopt the 9 to 1 scale for their own GCSEs, so check your results slip.</p>
    <h2>Reviews of marking and copies of papers</h2>
    ${postTable((s) => !s.includes("AS and A level"))}
    <h2>What next</h2><ul><li>Choosing A levels? Each <a href="/a-level/">A level subject page</a> has the specifications and exam format.</li><li>Resitting? Start with a <a href="/tools/revision-timetable-generator/">revision timetable</a> built around your exam dates.</li></ul>
    ${f.html}
    ${related("Results season", [["a-level/results-day/", "A level results day 2027", "Thursday 12 August"], ["gcse/grade-boundaries/", "Grade boundaries explained", "And where each board publishes them"], ["tools/grade-boundaries/", "Grade boundary checker", "Your mark against the boundaries"]])}
    ${src([SRC.jcq, SRC.aqaDays, SRC.aqaStudents, SRC.aqaPost, SRC.dfePass, SRC.grades91, SRC.dfeCof])}`,
    schema: [article("GCSE results day 2027", "When GCSE results day 2027 is and what to do on the day."), f.schema] };
}

function gradeBoundaries() {
  const f = faq([
    ["When are 2027 grade boundaries published?", "On results day: Thursday 12 August 2027 for AS and A level, Thursday 19 August 2027 for GCSE. AQA publishes at 8.00am."],
    ["Why do grade boundaries change every year?", "Boundaries are set after marking, once examiners can see how hard students found each paper. A harder paper gets lower boundaries, so a student working at the same level gets the same grade whichever year they sit it."],
    ["Can I use last year's boundaries for a past paper?", "Yes, use the boundaries published for that exact paper and year. They show roughly where you are; the next exam's boundaries will be different."],
    ["Are there grade boundaries for each paper?", "In GCSE and A level your grade comes from your total mark for the subject. Boards also publish notional boundaries for each paper, for illustration only."],
  ]);
  return { cta: { title: "Check a past paper against the boundaries", why: "Paste the official boundaries for the paper you sat, enter your mark, and see your grade and how many marks you are from the next one. Free, and nothing you type leaves your browser.", actions: [{ label: "Grade boundary checker", icon: "check", href: "/tools/grade-boundaries/" }, { label: "GCSE results day 2027", icon: "calendar", href: "/gcse/results-day/", soft: true }] }, path: "gcse/grade-boundaries/index.html", updated: UPDATED, crumbs: [["GCSE", "gcse/"], ["Grade boundaries", "gcse/grade-boundaries/"]],
    title: "GCSE Grade Boundaries: How They Work and Where to Find Them", description: "How GCSE and A level grade boundaries are set, when the 2027 boundaries come out, and links to every board's official grade boundaries page.",
    body: `<h1>GCSE grade boundaries</h1>
    <p class="answer">Grade boundaries are the minimum marks for each grade. Exam boards set them after marking and publish them on results day: the 2027 GCSE boundaries come out on Thursday 19 August 2027, and A level boundaries on Thursday 12 August. We don't copy them here; use your board's official page.</p>
    <h2>Each board's official grade boundaries</h2>
    ${boardsList}
    <p>Make sure you use the right board, qualification, tier (foundation or higher), series and year. Your school can tell you which specification you sat.</p>
    <h2>How grade boundaries are set</h2>
    <p>Senior examiners set the boundaries once all the papers are marked, when they can see how hard students found each paper. A harder paper gets lower boundaries. This keeps standards the same from year to year: a student working at a given level should get the same grade whichever year they sit the exam.</p>
    <p>For GCSE and A level, your grade comes from your total mark across all the papers in the subject, set against the subject boundaries. Boards also give notional boundaries for single papers, which are for illustration only.</p>
    <h2>Using boundaries with past papers</h2>
    <ol><li>Mark your past paper with the official mark scheme.</li><li>Find the boundaries for that exact paper and year on the board's page.</li><li>Put your mark and the boundaries into the <a href="/tools/grade-boundaries/">grade boundary checker</a> to see your grade and how many marks you are from the next one.</li></ol>
    <p>The boundaries for your own exam will be different, so treat this as a guide, not a prediction.</p>
    ${f.html}
    ${related("Results season", [["gcse/results-day/", "GCSE results day 2027", "Thursday 19 August"], ["a-level/results-day/", "A level results day 2027", "Thursday 12 August"], ["gcse/", "GCSE subjects", "Specifications and past papers"]])}
    ${src([SRC.aqaGB, SRC.aqaStudents, SRC.pearsonGB, SRC.ocrGB, SRC.eduqasGB, SRC.wjecGB, SRC.jcq])}`,
    schema: [article("GCSE grade boundaries", "How grade boundaries are set and where to find each board's."), f.schema] };
}

function clearing() {
  const f = faq([
    ["When does Clearing 2027 open?", "Clearing opens on Friday 2 July 2027. The last date to add a Clearing choice is Monday 18 October 2027."],
    ["Who can use Clearing?", "You can if you apply after 30 June, have no offers (or none you want), didn't meet your offers' conditions, or have declined your firm place."],
    ["How do I add a Clearing choice?", "Call the university first. If it offers you a place, add it as your Clearing choice in your UCAS application. You add one at a time, and the university then confirms it."],
    ["Can I use Clearing if I did better than expected?", "Yes, if you want a different course. You'd need to release yourself into Clearing with 'decline my place', which can't be undone, so talk to the new university first."],
  ]);
  return { cta: { title: "Work out your UCAS points", why: "Some Clearing courses ask for points rather than grades. Add up your A levels, T Level, BTEC, EPQ or Highers with the 2027 Tariff values.", actions: [{ label: "UCAS points calculator", icon: "sigma", href: "/tools/ucas-points-calculator/" }, { label: "A level results day", icon: "calendar", href: "/a-level/results-day/", soft: true }] }, path: "a-level/clearing/index.html", updated: UPDATED, crumbs: [["A level", "a-level/"], ["Clearing 2027", "a-level/clearing/"]],
    title: "UCAS Clearing 2027: Dates and How It Works", description: "UCAS Clearing 2027 opens on 2 July. Who can use it, the key dates, how to find a course and call universities, and how to add your Clearing choice.",
    body: `<h1>UCAS Clearing 2027</h1>
    <p class="answer">Clearing is how universities fill the places left on their courses. For 2027 entry it opens on <strong>Friday 2 July 2027</strong>, and A level results day is Thursday 12 August. The last date to add a Clearing choice is Monday 18 October 2027.</p>
    <h2>Key dates</h2>
    <table><caption>UCAS dates for 2027 entry</caption><thead><tr><th scope="col">Date</th><th scope="col">What happens</th></tr></thead><tbody>
    <tr><td>${esc(long("2027-06-30"))}</td><td>Applications received after 18:00 go straight into Clearing</td></tr>
    <tr><td>${esc(long(DAYS.clearingOpens))}</td><td>Clearing opens, and vacancies show in UCAS search</td></tr>
    <tr><td>${esc(long(DAYS.aLevel))}</td><td>A level results day: Confirmation decisions in UCAS</td></tr>
    <tr><td>${esc(long("2027-09-23"))}</td><td>Final date for 2027 entry applications (18:00)</td></tr>
    <tr><td>${esc(long(DAYS.lastClearingChoice))}</td><td>Last date to add a Clearing choice</td></tr></tbody></table>
    <h2>Who can use Clearing</h2>
    <ul><li>You're applying after 30 June.</li><li>You have no offers, or none you want to accept.</li><li>You didn't meet the conditions of your offers.</li><li>You've declined your firm place with the 'decline my place' button.</li></ul>
    <h2>How to find a place</h2>
    <ol><li><strong>Talk to an adviser</strong> at school or college, or a careers adviser.</li>
    <li><strong>Search UCAS for Clearing vacancies.</strong> It's the official list. Look at related subjects and joint honours too.</li>
    <li><strong>Call the universities yourself</strong>, with your UCAS Personal ID, grades and a few lines on why you want the course.</li>
    <li><strong>Add your Clearing choice</strong> in your UCAS application once a university offers you a place. In 2026, choices could be added from 1pm on A level results day; check UCAS for the 2027 time.</li></ol>
    <p>UCAS also suggests courses that match your application. You can tell universities you're interested, and they may contact you.</p>
    ${f.html}
    ${related("Results season", [["a-level/results-day/", "A level results day 2027", "Thursday 12 August"], ["tools/ucas-points-calculator/", "UCAS points calculator", "2027 Tariff points"], ["gcse/grade-boundaries/", "Grade boundaries explained", "And each board's official page"]])}
    ${src([SRC.ucasClearingOpens, SRC.ucasClearing, SRC.ucasDates, SRC.ucasProcess, SRC.jcq])}`,
    schema: [article("UCAS Clearing 2027", "Clearing 2027 dates and how it works."), f.schema] };
}

export const ws13Pages = () => [aLevelResults(), gcseResults(), gradeBoundaries(), clearing()];
