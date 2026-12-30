// Workstream 5: a hub for each GCSE and A level subject Gradify teaches, answering what students search alongside the
// subject (autocomplete, 5 Dec 2026): the specification, past papers, exam dates, grade boundaries, topics.
// Facts come from the exam boards' own pages, checked on CHECKED: every specification link resolved to the named
// qualification, and every exam date is from the board's final June 2027 timetable (data/subjects/exams-2027.json).
// Gradify's courses are its own curriculum (kit/curriculum/coverage.js): the hubs say so, and never claim a board.
import { lined, diagram } from "../../kit/app/subject-motifs.js";
import { examCalendar } from "../../kit/app/exam-calendar.js";
import { SUBJECTS as APP_SUBJECTS } from "../../kit/exam-bank/subjects.js";
import { readFileSync, existsSync } from "node:fs";
import { faq, esc, ORG, longDate } from "./shell.mjs";
import { SHEETS } from "./ws6.mjs";
import { actionCard } from "../../kit/core/action-card.js";
import { BANKS } from "../../kit/exam-bank/index.js";
import { SUBJECTS as EXAM_SUBJECTS } from "../../kit/exam-bank/subjects.js";
import { parseBank } from "../../kit/exam-bank/parse.js";
import { figureHtml } from "../../kit/exam-bank/figures.js";

const CHECKED = "2026-12-07";
// the Gradify course a hub's topics come from (its most-used course), from the live catalogue: the hub offers it as the
// way to revise, said plainly to be Gradify's own curriculum rather than any board's
const CATALOGUE = JSON.parse(readFileSync(new URL("../../kit/api/v1/catalogue.json", import.meta.url), "utf8")).courses;
function hubCourse(units) {
  const n = {}; for (const [t] of units) if (t !== "gcse") n[t] = (n[t] || 0) + 1;
  const slug = Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0], c = CATALOGUE.find((x) => x.slug === slug && ["live", "beta"].includes(x.status) && x.page?.startsWith("/"));
  return c ? { slug, name: c.name, page: c.page } : null;
}
const { meta: EXAM_META, exams: EXAMS } = JSON.parse(readFileSync(new URL("../../data/subjects/exams-2027.json", import.meta.url), "utf8"));

const PAST = {
  AQA: "https://www.aqa.org.uk/past-papers-and-mark-schemes-finder",
  "Pearson Edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
  OCR: "https://www.ocr.org.uk/qualifications/past-paper-finder/",
};
const A = (s) => `https://www.aqa.org.uk/subjects/${s}`, P = (s) => `https://qualifications.pearson.com/en/qualifications/${s}.html`, O = (s) => `https://www.ocr.org.uk/qualifications/${s}/`;
// [board, specification name, code (as in the timetable), url, note]
const b = (board, name, code, href, note = "") => ({ board, name, code, href, note });

// Gradify's free calculators and tools that belong with each subject
const T = {
  biology: [["magnification-calculator", "Magnification calculator"], ["punnett-square-calculator", "Punnett square calculator"], ["hardy-weinberg-calculator", "Hardy-Weinberg calculator"], ["chi-squared-calculator", "Chi-squared calculator"], ["simpsons-diversity-index-calculator", "Simpson's diversity index"]],
  chemistry: [["moles-calculator", "Moles calculator"], ["relative-formula-mass-calculator", "Relative formula mass"], ["chemical-equation-balancer", "Equation balancer"], ["percentage-yield-calculator", "Percentage yield"], ["atom-economy-calculator", "Atom economy"], ["titration-calculator", "Titration calculator"]],
  physics: [["speed-distance-time-calculator", "Speed, distance and time"], ["ohms-law-calculator", "Ohm's law calculator"], ["specific-heat-capacity-calculator", "Specific heat capacity"], ["significant-figures-calculator", "Significant figures"], ["unit-converter", "Unit converter"]],
  maths: [["quadratic-equation-solver", "Quadratic equation solver"], ["percentage-change-calculator", "Percentage change"], ["standard-deviation-calculator", "Standard deviation"], ["significant-figures-calculator", "Significant figures"]],
  computing: [], literature: [["essay-outline-helper", "Essay outline helper"], ["question-deconstructor", "Exam question deconstructor"]],
  history: [["essay-outline-helper", "Essay outline helper"], ["question-deconstructor", "Exam question deconstructor"]],
  psychology: [["standard-deviation-calculator", "Standard deviation"], ["chi-squared-calculator", "Chi-squared calculator"], ["essay-outline-helper", "Essay outline helper"]],
  sociology: [["essay-outline-helper", "Essay outline helper"], ["question-deconstructor", "Exam question deconstructor"]],
  business: [["percentage-change-calculator", "Percentage change"], ["essay-outline-helper", "Essay outline helper"]],
};

// subject → { name, topic slug (topics/<slug>/), gcse: { units, boards }, alevel: { units, boards } }
const SUBJECTS = {
  biology: { name: "Biology", topic: "biology",
    gcse: { units: [["biology", "u15"], ["biology", "u02"], ["biology", "u04"], ["biology", "u06"], ["biology", "u07"], ["biology", "u10"], ["biology", "u11"], ["gcse", "u04"]],
      boards: [b("AQA", "GCSE Biology", "8461", A("biology/gcse/biology-8461")), b("Pearson Edexcel", "GCSE Biology", "1BI0", P("edexcel-gcses/sciences-2016"), "Edexcel lists its GCSE sciences on one page."), b("OCR", "Gateway Science Biology A", "J247", O("gcse/gateway-science-suite-biology-a-j247-from-2016"))] },
    alevel: { units: [["biology", "u02"], ["biology", "u03"], ["biology", "u04"], ["biology", "u05"], ["biology", "u06"], ["biology", "u07"], ["biology", "u08"], ["biology", "u10"], ["biology", "u11"], ["biology", "u12"], ["biology", "u14"]],
      boards: [b("AQA", "A-level Biology", "7402", A("biology/a-level/biology-7402")), b("Pearson Edexcel", "A level Biology A (Salters-Nuffield)", "9BN0", P("edexcel-a-levels/biology-a-2015")), b("Pearson Edexcel", "A level Biology B", "9BI0", P("edexcel-a-levels/biology-b-2015")), b("OCR", "A Level Biology A", "H420", O("as-and-a-level/biology-a-h020-h420-from-2015"))] } },
  chemistry: { name: "Chemistry", topic: "chemistry",
    gcse: { units: [["chemistry", "u01"], ["chemistry", "u02"], ["chemistry", "u03"], ["chemistry", "u04"], ["chemistry", "u09"], ["chemistry", "u12"], ["chemistry", "u17"], ["gcse", "u05"]],
      boards: [b("AQA", "GCSE Chemistry", "8462", A("chemistry/gcse/chemistry-8462")), b("Pearson Edexcel", "GCSE Chemistry", "1CH0", P("edexcel-gcses/sciences-2016"), "Edexcel lists its GCSE sciences on one page."), b("OCR", "Gateway Science Chemistry A", "J248", O("gcse/gateway-science-suite-chemistry-a-j248-from-2016"))] },
    alevel: { units: [["chemistry", "u02"], ["chemistry", "u03"], ["chemistry", "u04"], ["chemistry", "u06"], ["chemistry", "u07"], ["chemistry", "u08"], ["chemistry", "u09"], ["chemistry", "u10"], ["chemistry", "u11"], ["chemistry", "u13"], ["chemistry", "u14"], ["chemistry", "u15"]],
      boards: [b("AQA", "A-level Chemistry", "7405", A("chemistry/a-level/chemistry-7405")), b("Pearson Edexcel", "A level Chemistry", "9CH0", P("edexcel-a-levels/chemistry-2015")), b("OCR", "A Level Chemistry A", "H432", O("as-and-a-level/chemistry-a-h032-h432-from-2015"))] } },
  physics: { name: "Physics", topic: "physics",
    gcse: { units: [["physics", "u01"], ["physics", "u04"], ["physics", "u10"], ["physics", "u15"], ["physics", "u16"], ["physics", "u17"], ["physics", "u23"], ["gcse", "u06"]],
      boards: [b("AQA", "GCSE Physics", "8463", A("physics/gcse/physics-8463")), b("Pearson Edexcel", "GCSE Physics", "1PH0", P("edexcel-gcses/sciences-2016"), "Edexcel lists its GCSE sciences on one page."), b("OCR", "Gateway Science Physics A", "J249", O("gcse/gateway-science-suite-physics-a-j249-from-2016"))] },
    alevel: { units: [["physics", "u03"], ["physics", "u04"], ["physics", "u06"], ["physics", "u07"], ["physics", "u10"], ["physics", "u12"], ["physics", "u15"], ["physics", "u16"], ["physics", "u17"], ["physics", "u21"], ["physics", "u23"], ["physics", "u24"], ["physics", "u30"]],
      boards: [b("AQA", "A-level Physics", "7408", A("physics/a-level/physics-7408")), b("Pearson Edexcel", "A level Physics", "9PH0", P("edexcel-a-levels/physics-2015")), b("OCR", "A Level Physics A", "H556", O("as-and-a-level/physics-a-h156-h556-from-2015"))] } },
  maths: { name: "Maths", topic: "maths",
    gcse: { units: [["maths", "u28"], ["maths", "u01"], ["maths", "u03"], ["maths", "u05"], ["maths", "u06"], ["maths", "u12"], ["maths", "u13"], ["maths", "u29"]],
      boards: [b("AQA", "GCSE Mathematics", "8300", A("mathematics/gcse/mathematics-8300")), b("Pearson Edexcel", "GCSE Mathematics", "1MA1", P("edexcel-gcses/mathematics-2015")), b("OCR", "GCSE Mathematics", "J560", O("gcse/mathematics-j560-from-2015"))] },
    alevel: { units: [["maths", "u03"], ["maths", "u06"], ["maths", "u07"], ["maths", "u10"], ["maths", "u12"], ["maths", "u13"], ["maths", "u28"]],
      boards: [b("AQA", "A-level Mathematics", "7357", A("mathematics/a-level/mathematics-7357")), b("Pearson Edexcel", "A level Mathematics", "9MA0", P("edexcel-a-levels/mathematics-2017")), b("OCR", "A Level Mathematics A", "H240", O("as-and-a-level/mathematics-a-h230-h240-from-2017"))] } },
  "computer-science": { name: "Computer Science", topic: "computing", tools: "computing",
    gcse: { units: [["computing", "u01"], ["computing", "u02"], ["computing", "u04"], ["computing", "u05"], ["computing", "u06"]],
      boards: [b("AQA", "GCSE Computer Science", "8525", A("computer-science/gcse/computer-science-8525")), b("Pearson Edexcel", "GCSE Computer Science", "1CP2", P("edexcel-gcses/computer-science-2020")), b("OCR", "GCSE Computer Science", "J277", O("gcse/computer-science-j277-from-2020"))] },
    alevel: { units: [["computing", "u01"], ["computing", "u02"], ["computing", "u03"], ["computing", "u04"], ["computing", "u05"], ["computing", "u06"]],
      boards: [b("AQA", "A-level Computer Science", "7517", A("computer-science/a-level/computer-science-7517")), b("OCR", "A Level Computer Science", "H446", O("as-and-a-level/computer-science-h046-h446-from-2015"))], noEdexcel: "Pearson Edexcel no longer offers A level Computer Science." } },
  "english-literature": { name: "English Literature", topic: "literature", tools: "literature",
    gcse: { units: [["literature", "u01"], ["literature", "u02"], ["literature", "u03"], ["literature", "u08"], ["literature", "u09"], ["literature", "u10"], ["gcse", "u02"], ["gcse", "u03"]],
      boards: [b("AQA", "GCSE English Literature", "8702", A("english/gcse/english-8702")), b("Pearson Edexcel", "GCSE English Literature", "1ET0", P("edexcel-gcses/english-literature-2015")), b("OCR", "GCSE English Literature", "J352", O("gcse/english-literature-j352-from-2015"))] },
    alevel: { units: [["literature", "u02"], ["literature", "u03"], ["literature", "u04"], ["literature", "u05"], ["literature", "u06"], ["literature", "u07"], ["literature", "u10"]],
      boards: [b("AQA", "A-level English Literature A", "7712", A("english/a-level/english-7712")), b("AQA", "A-level English Literature B", "7717", A("english/a-level/english-7717")), b("Pearson Edexcel", "A level English Literature", "9ET0", P("edexcel-a-levels/english-literature-2015")), b("OCR", "A Level English Literature", "H472", O("as-and-a-level/english-literature-h072-h472-from-2015"))] } },
  history: { name: "History", topic: "history",
    gcse: { units: [["history", "u01"], ["history", "u02"], ["history", "u03"], ["history", "u07"], ["history", "u08"], ["history", "u09"], ["history", "u10"], ["history", "u11"], ["history", "u13"], ["history", "u18"]],
      boards: [b("AQA", "GCSE History", "8145", A("history/gcse/history-8145")), b("Pearson Edexcel", "GCSE History", "1HI0", P("edexcel-gcses/history-2016")), b("OCR", "GCSE History A (Explaining the Modern World)", "J410", O("gcse/history-a-explaining-the-modern-world-j410-from-2016")), b("OCR", "GCSE History B (Schools History Project)", "J411", O("gcse/history-b-schools-history-project-j411-from-2016"))] },
    alevel: { units: [["history", "u01"], ["history", "u03"], ["history", "u04"], ["history", "u05"], ["history", "u06"], ["history", "u08"], ["history", "u09"], ["history", "u11"], ["history", "u12"], ["history", "u13"], ["history", "u17"]],
      boards: [b("AQA", "A-level History", "7042", A("history/a-level/history-7042")), b("Pearson Edexcel", "A level History", "9HI0", P("edexcel-a-levels/history-2015")), b("OCR", "A Level History A", "H505", O("as-and-a-level/history-a-h105-h505-from-2015"))] } },
  psychology: { name: "Psychology", topic: "psychology",
    gcse: { units: [["psychology", "u01"], ["psychology", "u02"], ["psychology", "u03"], ["psychology", "u05"], ["psychology", "u06"], ["psychology", "u08"], ["psychology", "u10"]],
      boards: [b("AQA", "GCSE Psychology", "8182", A("psychology/gcse/psychology-8182")), b("Pearson Edexcel", "GCSE Psychology", "1PS0", P("edexcel-gcses/psychology-2017")), b("OCR", "GCSE Psychology", "J203", O("gcse/psychology-j203-from-2017"))] },
    alevel: { units: [["psychology", "u01"], ["psychology", "u02"], ["psychology", "u03"], ["psychology", "u05"], ["psychology", "u06"], ["psychology", "u08"], ["psychology", "u10"], ["psychology", "u11"], ["psychology", "u14"]],
      boards: [b("AQA", "A-level Psychology", "7182", A("psychology/a-level/psychology-7182")), b("Pearson Edexcel", "A level Psychology", "9PS0", P("edexcel-a-levels/psychology-2015")), b("OCR", "A Level Psychology", "H567", O("as-and-a-level/psychology-h167-h567-from-2015"), "OCR has a new A Level Psychology (H569) for first teaching from 2027; H567 is the one examined in 2027.")] } },
  sociology: { name: "Sociology", topic: "sociology",
    gcse: { units: [["sociology", "u01"], ["sociology", "u05"], ["sociology", "u08"], ["sociology", "u09"], ["sociology", "u10"], ["sociology", "u17"]],
      boards: [b("AQA", "GCSE Sociology", "8192", A("sociology/gcse/sociology-8192"))], noEdexcel: "AQA is the board most schools use for GCSE Sociology; Pearson Edexcel and OCR don't offer it." },
    alevel: { units: [["sociology", "u02"], ["sociology", "u03"], ["sociology", "u04"], ["sociology", "u05"], ["sociology", "u09"], ["sociology", "u10"], ["sociology", "u12"], ["sociology", "u14"], ["sociology", "u17"]],
      boards: [b("AQA", "A-level Sociology", "7192", A("sociology/a-level/sociology-7192")), b("OCR", "A Level Sociology", "H580", O("as-and-a-level/sociology-h180-h580-from-2015"), "OCR has a new A Level Sociology (H583) for first teaching from 2027; H580 is the one examined in 2027.")], noEdexcel: "Pearson Edexcel doesn't offer A level Sociology." } },
  business: { name: "Business", topic: "business",
    gcse: { units: [["business", "u01"], ["business", "u04"], ["business", "u05"], ["business", "u06"], ["business", "u07"], ["business", "u09"]],
      boards: [b("AQA", "GCSE Business", "8132", A("business/gcse/business-8132")), b("Pearson Edexcel", "GCSE Business", "1BS0", P("edexcel-gcses/business-2017")), b("OCR", "GCSE Business", "J204", O("gcse/business-j204-from-2017"))] },
    alevel: { units: [["business", "u01"], ["business", "u02"], ["business", "u03"], ["business", "u04"], ["business", "u05"], ["business", "u06"], ["business", "u07"], ["business", "u08"]],
      boards: [b("AQA", "A-level Business", "7132", A("business/a-level/business-7132"), "2027 is the last exam for AQA 7132. Students who started in September 2026 take the new AQA A-level Business (7138), first examined in 2028."),
        b("Pearson Edexcel", "A level Business", "9BS0", P("edexcel-a-levels/business-2015")), b("OCR", "A Level Business", "H431", O("as-and-a-level/business-h031-h431-from-2015"), "OCR has a new A Level Business (H436) for first teaching from 2026; H431 is the one examined in 2027.")] } },
};
const NEW_SPEC = { "AQA 7132": ["AQA A-level Business 7138 (first exams 2028)", A("business/a-level/business-7138")], "OCR H431": ["OCR A Level Business H436 (teaching from 2026)", O("as-and-a-level/business-h436-from-2026")], "OCR H567": ["OCR A Level Psychology H569 (teaching from 2027)", O("as-and-a-level/psychology-h569-from-2027")], "OCR H580": ["OCR A Level Sociology H583 (teaching from 2027)", O("as-and-a-level/sociology-h183-h583-from-2027")] };

const LEVEL = { gcse: { name: "GCSE", dir: "gcse", grades: "9 to 1", key: "gcse", countdown: "gcse-exam-countdown" }, "a-level": { name: "A level", dir: "a-level", grades: "A* to E", key: "alevel", countdown: "a-level-exam-countdown" } };
const day = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const unitTitle = (slug, u) => { try { return readFileSync(new URL(`../../topics/${slug}/${u}/index.html`, import.meta.url), "utf8").match(/<h1[^>]*>([^<]*)/)[1].replace(/: revision notes$/, ""); } catch { return null; } };
const examsOf = (bd) => EXAMS[bd.board]?.[bd.code] || [];
const article = (headline, description) => ({ "@type": "Article", headline, dateModified: CHECKED, author: ORG, publisher: ORG, description });

// Gradify's own exam questions for a subject page: one sample with its diagram or table, and the three practice papers.
const PAPERS = new Map(await Promise.all(BANKS.map(async (bk) => [bk.id, parseBank((await bk.load()).default)])));
function papersSection(slug, lv, name) {
  const id = `${lv}-${slug === "mathematics" ? "maths" : slug}`, topics = PAPERS.get(id);
  if (!topics) return "";
  const topic = topics.find((t) => t.questions.some((q) => q.figure)), q = topic.questions.find((x) => x.figure);
  const also = EXAM_SUBJECTS.find((x) => x.bank === id)?.also;
  const boards = also ? `\n    <p>The GCSE maths content is set nationally: ${also.map((x) => `${x.board} ${x.code}`).join(" and ")} list the same content references as AQA 8300, so these questions practise the same maths. The papers are not laid out like any board's own, and they are not split into Foundation and Higher tiers.</p>` : "";
  return `<h2 id="practice">${esc(name)} practice papers with mark schemes</h2>
    <p>Three timed practice papers, written by Gradify in the style of an exam and marked against a mark scheme. They are AI-checked, not yet reviewed by a teacher, and are not an exam board's papers.</p>${boards}
    <div class="sample-q"><p class="small">Sample question: ${esc(topic.title)}, ${q.marks} ${q.marks === 1 ? "mark" : "marks"}</p><p><b>${esc(q.q)}</b></p>${figureHtml(q.figure)}<details><summary>Show the mark scheme</summary><ul>${q.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p>Model answer: ${esc(q.model)}</p></details></div>
    <p>${["a", "b", "c"].map((x) => `<a class="btn${x === "a" ? "" : " btn-ghost"}" href="/app.html#/papers/${id}/${x}">Paper ${x.toUpperCase()}</a>`).join(" ")}</p>`;
}

function hub(slug, s, lv) {
  const L = LEVEL[lv], d = s[L.key], name = `${L.name} ${s.name}`, path = `${L.dir}/${slug}/index.html`;
  const all = d.boards.flatMap((bd) => examsOf(bd).map((r) => r[1])).sort();
  const first = all[0], last = all[all.length - 1];
  const units = d.units.map(([t, u]) => [t, u, unitTitle(t, u)]).filter((x) => x[2]);
  const boardRows = d.boards.map((bd) => {
    const ex = examsOf(bd), total = ex.length;
    return `<tr><th scope="row">${esc(bd.board)}</th><td><a href="${esc(bd.href)}" rel="noopener">${esc(bd.name)}</a> <span class="small">(${esc(bd.code)})</span>${bd.note ? `<br><span class="small">${esc(bd.note)}</span>` : ""}</td><td>${total} written ${total === 1 ? "paper" : "papers"}</td><td><a href="${PAST[bd.board]}" rel="noopener">${esc(bd.board)} past papers</a></td></tr>`;
  }).join("");
  const examRows = d.boards.flatMap((bd) => examsOf(bd).map(([paper, date, sess, len]) => `<tr><td>${esc(bd.board)} ${esc(bd.code)}</td><td>${esc(paper)}</td><td>${esc(day(date))} ${sess}</td><td>${esc(len)}</td></tr>`)).join("");
  const tools = T[s.tools || s.topic] || [];
  const course = hubCourse(d.units);
  const other = lv === "gcse" ? `/a-level/${slug}/` : `/gcse/${slug}/`, otherName = `${lv === "gcse" ? "A level" : "GCSE"} ${s.name}`;
  const newSpecs = d.boards.map((bd) => NEW_SPEC[`${bd.board} ${bd.code}`]).filter(Boolean);
  const boardsList = [...new Set(d.boards.map((x) => x.board))];
  const qs = [
    [`When are the ${name} exams in 2027?`, `From ${longDate(first)} to ${longDate(last)}, depending on your board. ${d.boards.map((bd) => `${bd.board} ${bd.code}: ${examsOf(bd).map((r) => day(r[1])).join(", ")}`).join("; ")}. These are from each board's final June 2027 timetable; your school's exam timetable is the one to follow.`],
    [`Where can I find ${name} past papers?`, `On your exam board's website, free: ${boardsList.map((x) => `<a href="${PAST[x]}" rel="noopener">${esc(x)}</a>`).join(", ")}. Choose ${esc(L.name)}, ${esc(s.name)} and your specification code. The newest papers are often only available to teachers for a while after the exam.`],
    [`Which exam board am I on for ${name}?`, "Ask your teacher, or look at the front of a past paper or mock your school gave you: the board's name and the specification code are printed there. Exam boards differ in content and papers, so revise from your own board's specification."],
    [`How are ${name} grades worked out?`, `${L.name}s are graded ${L.grades}. Grade boundaries, the marks needed for each grade, are set after each exam series by the board, so they change every year. <a href="/tools/grade-boundaries/">See how grade boundaries work</a>.`],
  ];
  const f = faq(qs);
  // title and h1 say the same thing: what students search with the subject (past papers, mark schemes, exam dates)
  const title = [`${name} Past Papers, Mark Schemes and 2027 Exam Dates`, `${name} Past Papers, Mark Schemes and Exam Dates`, `${name} Past Papers and Mark Schemes`].find((t) => t.length <= 60);
  const h1 = title.replace(/ (Past Papers|Mark Schemes|Exam Dates)/g, (m) => m.toLowerCase());
  const codes = d.boards.map((bd) => `${bd.board.replace("Pearson ", "")} ${bd.code}`);
  const codeList = codes.length > 1 ? `${codes.slice(0, -1).join(", ")} and ${codes[codes.length - 1]}` : codes[0];
  return {
    path, title, updated: CHECKED,
    ...(course ? { cta: { title: `Start revising ${name} today`, why: `Gradify's free ${course.name} course teaches each topic one step at a time, with flashcards and exam-style questions, and plans your revision around your exam date.`,
      actions: [{ label: "Start the course", icon: "book", href: course.page, attrs: 'data-cta="hub-course"' }, { label: "Make a revision timetable", icon: "calendar", href: "/tools/revision-timetable-generator/", soft: true }] } } : {}),
    description: [`${name} past papers and mark schemes for ${codeList}: the specifications, every 2027 exam date and paper length, and free revision.`, `${name} past papers and mark schemes for ${codeList}, with every 2027 exam date.`, `${name} past papers, mark schemes and 2027 exam dates for ${codeList}.`].find((t) => t.length <= 155) || `${name} past papers, mark schemes and 2027 exam dates by exam board.`,
    crumbs: [[L.name, `${L.dir}/`], [s.name, `${L.dir}/${slug}/`]],
    body: `<h1>${esc(h1)}</h1>
    <p class="answer">${esc(name)} is set by ${boardsList.length > 1 ? `${boardsList.length} exam boards in England (${esc(boardsList.join(", "))})` : esc(boardsList[0])}, each with its own specification. In 2027 the written exams run from <b>${esc(longDate(first))}</b> to <b>${esc(longDate(last))}</b>. Below: each board's specification and past papers, every 2027 paper with its date and length, and free ${esc(s.name.toLowerCase())} revision on Gradify.</p>
    <nav class="jump" aria-label="On this page"><a href="#boards">Past papers</a><a href="#dates">Exam dates</a><a href="#revise">Revise</a>${tools.length ? `<a href="#tools">Tools</a>` : ""}</nav>
    <h2 id="boards">Where are the ${esc(name)} past papers and mark schemes?</h2>
    <p>Free on each exam board's website: choose your specification code (${esc(codeList)}) in the board's past paper finder, which lists each paper with its mark scheme. Your specification code is printed on the front of any past paper or mock your school gave you.</p>
    <div class="table-wrap" tabindex="0" role="region" aria-label="${esc(name)} specifications by exam board"><table><thead><tr><th scope="col">Board</th><th scope="col">Specification</th><th scope="col">Exams</th><th scope="col">Past papers</th></tr></thead><tbody>${boardRows}</tbody></table></div>
    ${d.noEdexcel ? `<p class="small">${esc(d.noEdexcel)}</p>` : ""}
    ${newSpecs.length ? `<p class="small">New specifications: ${newSpecs.map(([t, u]) => `<a href="${u}" rel="noopener">${esc(t)}</a>`).join("; ")}.</p>` : ""}
    <h2 id="dates">When are the ${esc(name)} exams in 2027?</h2>
    <p>From each board's final June 2027 timetable. Foundation and Higher tier papers, and optional papers, are sat at the same time, so each appears once. am papers start at 9:00, pm at 1:30, unless your school says otherwise.</p>
    ${examCalendar(d.boards.flatMap((bd) => examsOf(bd).map((r) => [`${bd.board.replace("Pearson ", "")} ${r[0]}`, r[1]])))}
    <div class="table-wrap" tabindex="0" role="region" aria-label="${esc(name)} 2027 exam dates"><table><thead><tr><th scope="col">Board</th><th scope="col">Paper</th><th scope="col">Date</th><th scope="col">Length</th></tr></thead><tbody>${examRows}</tbody></table></div>
    <p><a class="btn" href="/tools/${L.countdown}/">Count down to your exams</a> <a class="btn btn-ghost" href="/tools/revision-timetable-generator/">Make a revision timetable</a></p>
    ${papersSection(slug, lv, name)}
    <h2 id="revise">How do I revise ${esc(name)}?</h2>
    <p>Test yourself rather than re-reading: answer past paper questions and mark them with the mark scheme, and learn key terms with flashcards spaced over weeks.${lv === "gcse" && existsSync(new URL(`../../how-to-revise/gcse-${slug}/index.html`, import.meta.url)) ? ` A six-week plan: <a href="/how-to-revise/gcse-${slug}/">how to revise for ${esc(name)}</a>.` : ""}</p>
    <p>Free notes, key terms and flashcards for each topic. Gradify's ${esc(s.name.toLowerCase())} course is its own curriculum, not written to any one board's specification, so use your specification to check what you need and skip what you don't.</p>
    <ul class="link-list">${units.map(([t, u, ti]) => `<li><a href="/topics/${t}/${u}/">${esc(ti)}</a></li>`).join("")}</ul>
    ${course ? actionCard({ kicker: "Revise it with Gradify", title: `The free ${course.name} course: notes, flashcards and exam-style questions`, why: "Learn each topic one step at a time and check yourself as you go. It's Gradify's own curriculum, so match it to your specification. No account needed.", art: false, cls: "compact",
      actions: [{ label: "Start the course", icon: "book", href: course.page, attrs: 'data-cta="hub-course"' }, { label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", soft: true, attrs: 'data-cta="hub-notes"' }] }) : ""}
    ${(SHEETS[`${L.dir}/${slug}`] || []).map(([h, t]) => `<p><b><a href="${h}">${esc(t)}</a></b></p>`).join("")}
    <p>Or turn your own notes into flashcards: <a href="/pdf-to-flashcards/">from a PDF</a>, <a href="/notes-to-flashcards/">from typed notes</a>, or a <a href="/study-guide-maker/">one-page study guide</a>. Free to try, no sign-up.</p>
    ${tools.length ? `<h2 id="tools">Free ${esc(s.name.toLowerCase())} tools</h2><ul class="link-list">${tools.map(([t, n]) => `<li><a href="/tools/${t}/">${esc(n)}</a></li>`).join("")}</ul>` : ""}
    ${f.html}
    ${slug === "english-literature" ? `<p>Set texts and poems: <a href="/set-texts/">key quotes from each set text</a> · <a href="/poems/">anthology poems explained</a></p>` : ""}
    <p>Also: <a href="${other}">${esc(otherName)}</a> · <a href="/${L.dir}/">every ${esc(L.name)} subject</a> · <a href="/tools/grade-boundaries/">grade boundaries</a></p>
    ${APP_SUBJECTS.some((x) => x.id === appId(lv, slug)) ? `<p class="practise"><a href="/app.html#/subject/${appId(lv, slug)}">Practise ${esc(name)}</a></p>` : ""}
    <h2>Sources</h2><ul class="small">${boardsList.map((x) => `<li><a href="${EXAM_META.sources[x][0]}" rel="noopener">${esc(x)}: ${esc(EXAM_META.sources[x][1])}</a></li>`).join("")}<li>Specification pages linked above, each checked on ${esc(longDate(CHECKED))}.</li></ul>`,
    schema: [article(title, `${name} specifications, past papers and 2027 exam dates by board.`), f.schema],
  };
}

const appId = (lv, slug) => `${lv}-${slug === "maths" ? "mathematics" : slug}`;

// each subject's clip art and its site's colour, for the folders on the two index pages
const FOLDER = { biology: ["biology", "6aa84f"], chemistry: ["chemistry", "6aa84f"], physics: ["physics", "6aa84f"], maths: ["maths", "69bbff"], "english-literature": ["literature", "8c27ca"],
  history: ["history", "b0703a"], business: ["business", "674ea6"], "computer-science": ["computing", "666666"], psychology: ["psychology", "bbabbe"], sociology: ["sociology", "a44a99"] };

function index(lv) {
  const L = LEVEL[lv];
  const rows = Object.entries(SUBJECTS).map(([slug, s]) => {
    const d = s[L.key], dates = d.boards.flatMap((bd) => examsOf(bd).map((r) => r[1])).sort();
    const [course, colour] = FOLDER[slug] || ["literature", "4641ff"];
    return `<li style="--site:#${colour}"><a href="/${L.dir}/${slug}/"><i class="fd-back"></i><i class="fd-sheet one">${lined()}</i><i class="fd-sheet two">${diagram(course)}</i><span class="fd-front"><b>${esc(L.name)} ${esc(s.name)}</b><small>${esc(d.boards.map((x) => `${x.board.replace("Pearson ", "")} ${x.code}`).join(", "))} · exams ${esc(day(dates[0]))} to ${esc(day(dates[dates.length - 1]))}</small></span></a></li>`;
  }).join("");
  const title = `${L.name} Subjects: Specs, Past Papers and 2027 Exam Dates`;
  return {
    path: `${L.dir}/index.html`, title, updated: CHECKED,
    description: `Every ${L.name} subject Gradify covers, with each exam board's specification, past papers and final 2027 exam dates, plus free revision notes and flashcards.`,
    crumbs: [[L.name, `${L.dir}/`]],
    body: `<h1>${esc(L.name)} subjects</h1>
    <p class="answer">Pick your subject for its specifications and past papers by exam board, the date and length of every 2027 paper, and free revision. Dates are from the boards' final June 2027 timetables, checked ${esc(longDate(CHECKED))}.</p>
    <ul class="folders">${rows}</ul>
    <p>Also: <a href="/${lv === "gcse" ? "a-level" : "gcse"}/">${lv === "gcse" ? "A level" : "GCSE"} subjects</a> · <a href="/exam-boards/">exam boards explained</a> · <a href="/gcse/grade-boundaries/">grade boundaries</a> · <a href="/${lv}/results-day/">${lv === "gcse" ? "GCSE" : "A level"} results day 2027</a>${lv === "a-level" ? ` · <a href="/a-level/clearing/">Clearing 2027</a>` : ""}</p>
    <p>Turn your own class notes into flashcards: <a href="/pdf-to-flashcards/">PDF to flashcards</a> · <a href="/notes-to-flashcards/">notes to flashcards</a> · <a href="/study-guide-maker/">study guide maker</a></p>`,
    schema: [{ "@type": "CollectionPage", name: title, dateModified: CHECKED, publisher: ORG }],
  };
}

export const WS5_SUBJECTS = SUBJECTS;
export function ws5Pages() {
  const out = [];
  for (const lv of ["gcse", "a-level"]) { out.push(index(lv)); for (const [slug, s] of Object.entries(SUBJECTS)) out.push(hub(slug, s, lv)); }
  return out;
}
