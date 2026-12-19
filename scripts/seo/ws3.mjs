// Workstream 3 (UK university and professional): Harvard referencing, the dissertation and literature review guides
// (PostGradify), the SQE explained (LawGradify) and the NMC Code and revalidation (NurseGradify). Every number is taken
// from the source listed on its page, and checked on the date in `updated`. The Harvard examples are made by the same
// formatter as the citation tool (assets/tools-write.js), so the guide and the tool can't disagree.
import { faq, related, esc, ORG } from "./shell.mjs";
import { cite } from "../../assets/tools-write.js";

const U = "2026-12-06";
const md = (s) => esc(s).replace(/\*([^*]+)\*/g, "<i>$1</i>");
const sources = (list) => `<h2>Sources</h2><ul class="small">${list.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
const article = (headline, description, extra = {}) => ({ "@type": "Article", headline, dateModified: U, author: ORG, publisher: ORG, description, ...extra });

// ---------- Harvard referencing ----------
const EX = {
  journal: { authors: "Roediger, Henry L; Karpicke, Jeffrey D", year: "2006", title: "Test-enhanced learning: taking memory tests improves long-term retention", source: "Psychological Science", volume: "17", issue: "3", pages: "249-255", doi: "10.1111/j.1467-9280.2006.01693.x" },
  many: { authors: "Dunlosky, John; Rawson, Katherine A; Marsh, Elizabeth J; Nathan, Mitchell J; Willingham, Daniel T", year: "2013", title: "Improving students’ learning with effective learning techniques: promising directions from cognitive and educational psychology", source: "Psychological Science in the Public Interest", volume: "14", issue: "1", pages: "4-58", doi: "10.1177/1529100612453266" },
  book: { authors: "Kahneman, Daniel", year: "2011", title: "Thinking, fast and slow", place: "London", publisher: "Allen Lane" },
  web: { authors: "Nursing and Midwifery Council", year: "2018", title: "The Code: professional standards of practice and behaviour for nurses, midwives and nursing associates", url: "https://www.nmc.org.uk/standards/code/", accessed: "6 December 2026" },
};
function harvard() {
  const c = Object.fromEntries(Object.entries(EX).map(([k, f]) => [k, cite("harvard", k === "many" ? "journal" : k, f)]));
  const row = (what, x) => `<tr><th scope="row">${esc(what)}</th><td>${md(x.ref)}</td><td>${esc(x.intext)}</td></tr>`;
  const qs = [
    ["How do you Harvard reference a website?", `Author or organisation (year) <i>Title of page</i>. Available at: URL (Accessed: date). For example: ${md(c.web.ref)} In the text: ${esc(c.web.intext)}.`],
    ["How do you reference a book in Harvard?", `Author surname, initials (year) <i>Title</i>. Edition if not the first. Place of publication: Publisher. For example: ${md(c.book.ref)}`],
    ["How do you Harvard reference a journal article?", `Author surname, initials (year) 'Title of article', <i>Journal</i>, volume(issue), pages. Add the DOI if it has one. For example: ${md(c.journal.ref)}`],
    ["What if there's no date?", "Write n.d. (for 'no date') in place of the year, both in the text and in the reference list: (Author, n.d.). Check first: the date is often at the bottom of a web page."],
    ["How do you cite more than three authors in Harvard?", `Name the first author followed by et al. in the text, as in ${esc(c.many.intext)}. Whether the reference list then names every author or uses et al. too varies between university guides, so check yours.`],
    ["How do you reference a direct quote in Harvard?", "Put the words in quotation marks and add the page number after the year: (Kahneman, 2011, p. 20). For a longer quote (usually more than a few lines), indent it as its own paragraph without quotation marks; your guide sets the exact length."],
    ["What is the difference between Harvard and APA?", "Both are author-date styles. APA puts the year in brackets followed by a full stop, uses '&' between authors and italicises the volume number; Harvard (Cite Them Right) uses 'and', puts article titles in single quotation marks and writes 'Available at:' before links."],
  ];
  const f = faq(qs);
  return {
    path: "harvard-referencing/index.html", title: "Harvard Referencing Examples: Books, Websites, Journals", updated: U,
    description: "Harvard referencing with examples: books, journal articles, websites, no date, multiple authors, direct quotes, in-text citations and the reference list. Plus a free generator.",
    crumbs: [["Harvard referencing", "harvard-referencing/"]],
    body: `<h1>Harvard referencing: a guide with examples</h1>
    <p class="answer">Harvard is an author-date style. In your writing you give the author's surname and the year in brackets, such as ${esc(c.journal.intext)}. At the end, a reference list gives the full details of every source, in alphabetical order of surname. The examples here follow Cite Them Right, the version most UK universities use; your own university's guide comes first if it differs.</p>
    <p><a class="btn" href="/tools/citation-helper/">Make a Harvard reference</a> <span class="small">Free, no sign-up, nothing stored.</span></p>
    <h2>Examples</h2>
    <div class="scroll" tabindex="0" role="region" aria-label="Harvard reference examples, scrolls sideways"><table><thead><tr><th>Source</th><th>Reference list</th><th>In the text</th></tr></thead><tbody>
      ${row("Book", c.book)}
      ${row("Journal article", c.journal)}
      ${row("Journal article, 4 or more authors", c.many)}
      ${row("Web page by an organisation", c.web)}
    </tbody></table></div>
    <h2>In-text citations</h2>
    <ul>
      <li><b>One author:</b> (Kahneman, 2011), or "Kahneman (2011) argues…" when the name is part of your sentence.</li>
      <li><b>Two or three authors:</b> ${esc(c.journal.intext)}; (Smith, Jones and Patel, 2020).</li>
      <li><b>Four or more:</b> the first author and et al.: ${esc(c.many.intext)}.</li>
      <li><b>A direct quote:</b> add the page: (Kahneman, 2011, p. 20). Use p. for one page and pp. for a range.</li>
      <li><b>No date:</b> n.d. in place of the year: (Author, n.d.).</li>
      <li><b>Two works by one author in the same year:</b> add a, b: (Smith, 2020a; Smith, 2020b), and the same letters in the reference list.</li>
      <li><b>A source you read about in another source:</b> (Piaget, 1952, cited in Smith, 2020). Only Smith goes in your reference list, because that's what you read.</li>
    </ul>
    <h2>The reference list</h2>
    <ul>
      <li>One list at the end, headed References, with every source you cited and nothing you didn't.</li>
      <li>In alphabetical order of the first author's surname (or organisation name). Several works by one author go in date order, oldest first.</li>
      <li>Italicise the title of the book, journal or web page; an article's title goes in single quotation marks.</li>
      <li>A bibliography is different: it also lists sources you read but didn't cite. Use one only if your course asks for it.</li>
    </ul>
    <h2>Check your reference list</h2>
    <p>Paste your reference list, one reference per line. It checks the order, the years, links and access dates, and duplicates. Nothing is uploaded.</p>
    <div class="tool" data-tool="refcheck" data-mod="tools-write"><div class="grid"><div class="full"><label for="list">Your reference list</label><textarea id="list" name="list" rows="8" placeholder="Kahneman, D. (2011) Thinking, fast and slow. London: Allen Lane."></textarea></div></div><div class="result" role="status" aria-live="polite"></div></div>
    <h2>Harvard isn't one fixed style</h2>
    <p>Unlike APA or MLA, there's no single official Harvard manual, so punctuation varies between universities: some put the year without brackets, or "Available from" instead of "Available at". Follow your department's guide where it differs from the examples here, and be consistent.</p>
    ${f.html}
    ${related("Writing and references", [["tools/citation-helper/", "Citation generator", "Harvard, APA, MLA, Chicago, Vancouver, IEEE"], ["postgradify/literature-review/", "How to write a literature review", "with a template"], ["checklists/proofreading/", "Proofreading checklist", "before you submit"]])}`,
    schema: [article("Harvard referencing: a guide with examples", "Harvard referencing examples for books, journal articles and websites, with in-text citations."), f.schema],
  };
}

// ---------- dissertation ----------
const SPLIT = [["Abstract", 3, "The question, method, main findings and conclusion, in 200 to 350 words. Write it last."], ["Introduction", 10, "The topic, why it matters, your research question or aims, and how the dissertation is laid out."], ["Literature review", 25, "What's already known, grouped by theme, ending with the gap your question fills."], ["Methodology", 15, "What you did and why: design, participants or sources, how you collected and analysed data, ethics and limitations."], ["Results or findings", 20, "What you found, without interpreting it yet: tables, figures and the key numbers or themes."], ["Discussion", 20, "What the results mean, how they compare with the literature, and their limits."], ["Conclusion", 7, "The answer to your question, what it adds, and what should be studied next. Nothing new."]];
function dissertation() {
  const qs = [
    ["How do you structure a dissertation?", "Most empirical dissertations follow: title page, abstract, acknowledgements, contents, introduction, literature review, methodology, results, discussion, conclusion, references and appendices. Humanities dissertations often use themed chapters in place of methods and results. Your module handbook sets the required parts."],
    ["What is the difference between a dissertation and a thesis?", "In the UK, a dissertation is usually the long project at the end of a bachelor's or master's degree, and a thesis is what you write for a PhD. In the US it's mostly the other way round: a master's thesis and a doctoral dissertation. Both are extended pieces of independent research."],
    ["What goes in a dissertation proposal?", "A working title, the research question or aims, a short background with key sources, the methods you'll use and why, ethical issues, a timeline and a preliminary reference list. Most are 1,000 to 2,000 words, but check your course's template."],
    ["What should a methodology chapter include?", "Your research design and why it suits the question, who or what you studied and how you chose them, how you collected data, how you analysed it, ethical approval and consent, and the limitations of your approach. Explain your choices, not just what you did."],
    ["What do you write in dissertation acknowledgements?", "A short thank-you, usually under a page: your supervisor first, then participants or organisations that helped, then friends and family. It's the one informal part of a dissertation and isn't marked."],
  ];
  const f = faq(qs);
  return {
    path: "postgradify/dissertation/index.html", title: "How to Write a Dissertation: Structure, Chapters and Word Counts", updated: U,
    description: "How to write a dissertation: the structure chapter by chapter with word counts, the proposal, methodology and acknowledgements, and a plan to submission.",
    crumbs: [["PostGradify", "postgradify/"], ["How to write a dissertation", "postgradify/dissertation/"]],
    body: `<h1>How to write a dissertation</h1>
    <p class="answer">Start with a focused question, then plan the chapters around it: introduction, literature review, methodology, results, discussion and conclusion, each with its own word budget. Write the methodology and results while the work is fresh, the introduction and abstract last, and leave at least a week to edit.</p>
    <p><a class="btn" href="/tools/dissertation-word-count/">Get a word count for each chapter</a></p>
    <h2>Dissertation structure and word counts</h2>
    <p>A typical empirical dissertation, with the share of the word count each part usually takes (from the <a href="/tools/dissertation-word-count/">word count splitter</a>):</p>
    <div class="scroll"><table><thead><tr><th>Chapter</th><th>Share</th><th>10,000 words</th><th>What it does</th></tr></thead><tbody>
      ${SPLIT.map(([n, p, d]) => `<tr><th scope="row">${n}</th><td>${p}%</td><td>${(p * 100).toLocaleString("en-GB")}</td><td>${esc(d)}</td></tr>`).join("")}
    </tbody></table></div>
    <p>Around these go the title page, acknowledgements, contents and lists of tables, then the references and appendices, which usually don't count towards the word limit. Check your handbook: some courses count the abstract, some set their own split.</p>
    <h2>From idea to submission</h2>
    <ol>
      <li><b>Choose a question you can answer.</b> Narrow enough to answer with the time, data and word count you have. "Does retrieval practice improve recall in first-year nursing students' pharmacology revision?" works; "How do people learn?" doesn't. The <a href="/tools/research-question-helper/">research question helper</a> tests yours.</li>
      <li><b>Write the proposal.</b> Question, background, methods, ethics, timeline. Agree it with your supervisor before you collect any data.</li>
      <li><b>Read and group the literature.</b> Organise sources by theme, not one by one. See <a href="/postgradify/literature-review/">how to write a literature review</a>.</li>
      <li><b>Get ethical approval, then collect data.</b> Anything with human participants usually needs approval first.</li>
      <li><b>Write as you go.</b> Draft the methodology during data collection and the results straight after analysis.</li>
      <li><b>Discuss, conclude, then write the introduction and abstract.</b> They're easier once you know what you found.</li>
      <li><b>Edit.</b> Check that every chapter serves the question, every source is referenced, and the word count is within the limit.</li>
    </ol>
    <h2>Dissertation outline template</h2>
    <ol class="small">
      <li>Introduction: context; problem; research question and aims; outline of chapters</li>
      <li>Literature review: theme 1; theme 2; theme 3; the gap</li>
      <li>Methodology: design; participants or sources; data collection; analysis; ethics; limitations</li>
      <li>Results: findings for aim 1; aim 2; aim 3</li>
      <li>Discussion: what the findings mean; comparison with the literature; limitations; implications</li>
      <li>Conclusion: the answer; contribution; recommendations and further research</li>
    </ol>
    ${f.html}
    ${related("Dissertation tools", [["tools/dissertation-word-count/", "Word count splitter", "chapter targets and words a day"], ["tools/research-question-helper/", "Research question helper", "test your question"], ["harvard-referencing/", "Harvard referencing", "examples"]])}`,
    schema: [article("How to write a dissertation", "Dissertation structure, word counts per chapter, the proposal and methodology."), f.schema],
  };
}

// ---------- literature review ----------
function litReview() {
  const qs = [
    ["What is a literature review?", "A summary and evaluation of the research on your topic, organised to show what is known, where studies agree or conflict, and what is still missing. In a dissertation, it ends by showing the gap your research question fills."],
    ["How long should a literature review be?", "In an empirical dissertation it's usually 20 to 30% of the word count: about 2,000 to 3,000 words of a 10,000-word dissertation. A standalone literature review assignment uses the whole word count."],
    ["How many sources should a literature review have?", "There's no fixed number: it depends on your level, topic and word count. Your handbook or supervisor may give a guide. Cover the key studies on each theme, and prefer recent peer-reviewed research unless an older study is central."],
    ["What is the difference between a literature review and an essay?", "An essay argues a position. A literature review maps the research: it groups and compares studies, judges how strong the evidence is, and points to a gap. It still has an argument, about what the research shows."],
  ];
  const f = faq(qs);
  return {
    path: "postgradify/literature-review/index.html", title: "How to Write a Literature Review: Format, Template and Example", updated: U,
    description: "How to write a literature review: search, read and group sources by theme, then synthesise. A format to follow, a template and a worked example paragraph with real studies.",
    crumbs: [["PostGradify", "postgradify/"], ["How to write a literature review", "postgradify/literature-review/"]],
    body: `<h1>How to write a literature review</h1>
    <p class="answer">Search for the key research on your question, read it with a table of what each study found, and group the studies by theme. Then write about each theme, comparing studies rather than summarising them one at a time, and finish with the gap your own research fills.</p>
    <p><a class="btn" href="/tools/lit-review-helper/">Group your sources with the literature review helper</a></p>
    <h2>Step by step</h2>
    <ol>
      <li><b>Search.</b> Use your library's databases and Google Scholar with your question's key terms and their synonyms. Keep a note of the searches you ran.</li>
      <li><b>Select.</b> Read titles and abstracts, and keep the studies that bear on your question. Favour peer-reviewed and recent research, plus the older studies everyone cites.</li>
      <li><b>Read with a table.</b> One row per source: who, when, what they did, what they found, how strong it is, and which theme it belongs to.</li>
      <li><b>Group by theme.</b> Themes are the questions the studies answer, not the studies themselves.</li>
      <li><b>Synthesise.</b> For each theme, say what the studies show together, where they disagree and why that might be (different methods, samples or measures).</li>
      <li><b>Find the gap.</b> What hasn't been studied, or not in your setting? That's where your question comes in.</li>
    </ol>
    <h2>Literature review format</h2>
    <ul>
      <li><b>Introduction:</b> the topic, the scope of the review (which years, which kinds of study) and how it's organised.</li>
      <li><b>Body:</b> one section per theme, each ending with a judgement about the evidence.</li>
      <li><b>Conclusion:</b> what the research shows overall, its limitations and the gap.</li>
    </ul>
    <h2>An example paragraph</h2>
    <p>Describing studies one by one reads like a list. Synthesis compares them. Here's a short example on note-taking and revision, using real studies:</p>
    <blockquote>Self-testing is among the best-supported revision strategies. In a controlled study, students who practised recalling a passage remembered more of it a week later than students who reread it (Roediger and Karpicke, 2006), and a review of ten common techniques rated practice testing as one of only two with high utility (Dunlosky et al., 2013). The evidence on how notes are taken is less settled. Mueller and Oppenheimer (2014) found that students who took notes by hand answered conceptual questions better than those who typed, but a replication found little or no difference (Morehead, Dunlosky and Rawson, 2019). Taken together, these studies suggest that how students use their notes may matter more than how they take them, although none tested this directly in university lectures.</blockquote>
    <p>Notice the moves: a claim, two studies that support it, a contrast, a judgement, and a gap at the end.</p>
    <h2>Literature review template</h2>
    <ol class="small">
      <li>Introduction: topic and why it matters; scope; structure</li>
      <li>Theme 1: what studies agree on; where they differ and why; judgement</li>
      <li>Theme 2: as above</li>
      <li>Theme 3: as above</li>
      <li>Conclusion: overall picture; limitations of the research; the gap and your question</li>
    </ol>
    ${f.html}
    ${sources([["https://doi.org/10.1111/j.1467-9280.2006.01693.x", "Roediger and Karpicke (2006), Psychological Science, 17(3)"], ["https://doi.org/10.1177/1529100612453266", "Dunlosky et al. (2013), Psychological Science in the Public Interest, 14(1)"], ["https://doi.org/10.1177/0956797614524581", "Mueller and Oppenheimer (2014), Psychological Science, 25(6)"], ["https://doi.org/10.1007/s10648-019-09468-2", "Morehead, Dunlosky and Rawson (2019), Educational Psychology Review, 31"]])}
    ${related("Dissertation help", [["postgradify/dissertation/", "How to write a dissertation", "structure and word counts"], ["tools/lit-review-helper/", "Literature review helper", "agreement, tension and gap"], ["harvard-referencing/", "Harvard referencing", "examples"]])}`,
    schema: [article("How to write a literature review", "How to search, group and synthesise sources, with a format, a template and an example paragraph."), f.schema],
  };
}

// ---------- the SQE (fees, dates and pass rates from the SRA, checked 6 Dec 2026) ----------
const SQE_SOURCES = [
  ["https://sqe.sra.org.uk/about/cost", "SRA: How much does the SQE cost"],
  ["https://www.sra.org.uk/news/news/releases//sqe-2026", "SRA: SQE fees for 2026/27"],
  ["https://sqe.sra.org.uk/booking/assessment-dates-locations/booking-windows", "SRA: Assessment dates and booking windows"],
  ["https://sqe.sra.org.uk/news-item/2026/09/29/july-2026-sqe1-statistical-report-published", "SRA: July 2026 SQE1 statistical report"],
  ["https://sqe.sra.org.uk/news-item/2026/03/31/january-2026-sqe1-statistical-report-published", "SRA: January 2026 SQE1 statistical report"],
  ["https://sqe.sra.org.uk/about/sqe-assessment-topics", "SRA: SQE assessment topics"],
  ["https://www.sra.org.uk/become-solicitor/legal-practice-course-route/transitional-arrangements/", "SRA: LPC route transitional arrangements"],
];
function sqe() {
  const qs = [
    ["How much does the SQE cost?", "For bookings from October 2026 (the 2026/27 fees), SQE1 costs £2,006 and SQE2 costs £3,086, so £5,092 for both. In 2025/26 they were £1,934 and £2,974. Preparation courses are extra and vary widely."],
    ["What is the SQE1 pass rate?", "In July 2026, 47% of first-time candidates passed SQE1 and 42% of all candidates, including resitters. In January 2026 the figures were 58% and 53%. The SRA publishes a report after every sitting."],
    ["When are the SQE dates in 2027?", "SQE1: FLK1 11 to 15 January and FLK2 18 to 22 January 2027, then FLK1 12 to 16 July and FLK2 19 to 23 July 2027. SQE2 has sittings in January, April, July and October 2027. Check the SRA's booking page for booking windows and results dates."],
    ["What is the difference between the SQE and the LPC?", "The SQE is now the route to qualify as a solicitor in England and Wales: a degree or equivalent, SQE1, SQE2, two years' qualifying work experience, and character and suitability. The LPC route stays open only to people who had started on it by 1 September 2021, until 31 December 2032."],
  ];
  const f = faq(qs);
  return {
    path: "lawgradify/sqe/index.html", title: "SQE Explained: SQE1 and SQE2 Costs, Dates and Pass Rates", updated: U,
    description: "The Solicitors Qualifying Examination explained: what SQE1 and SQE2 test, 2026/27 fees, 2027 dates, the latest pass rates, and SQE vs the LPC. Sourced from the SRA.",
    crumbs: [["LawGradify", "lawgradify/"], ["The SQE explained", "lawgradify/sqe/"]],
    body: `<h1>The SQE explained</h1>
    <p class="answer">The Solicitors Qualifying Examination (SQE) is the assessment you pass to qualify as a solicitor in England and Wales. It has two parts. SQE1 tests legal knowledge with multiple-choice questions; SQE2 tests practical legal skills. You also need a degree or equivalent, two years' qualifying work experience, and to meet the SRA's character and suitability requirements.</p>
    <h2>SQE1 and SQE2</h2>
    <div class="scroll"><table><thead><tr><th></th><th>SQE1</th><th>SQE2</th></tr></thead><tbody>
      <tr><th scope="row">Tests</th><td>Functioning legal knowledge</td><td>Practical legal skills, applying the law</td></tr>
      <tr><th scope="row">Format</th><td>Two exams, FLK1 and FLK2, of single-best-answer questions (five options, one best answer)</td><td>16 stations: 12 written and 4 oral</td></tr>
      <tr><th scope="row">Skills or areas</th><td>FLK1 and FLK2 each cover a set of practice areas and core law (the SRA lists them in its assessment specification)</td><td>Advocacy, case and matter analysis, interview and attendance note, legal drafting, legal research and legal writing</td></tr>
      <tr><th scope="row">Fee for 2026/27 bookings</th><td>£2,006</td><td>£3,086</td></tr>
    </tbody></table></div>
    <h2>Costs</h2>
    <p>The SRA's fees for bookings from October 2026 are £2,006 for SQE1 and £3,086 for SQE2, up from £1,934 and £2,974 in 2025/26. A resit of one SQE1 exam costs £1,003. The fees are paid per part when you book and are VAT exempt. Preparation courses are separate, and their prices aren't set by the SRA.</p>
    <h2>2027 dates</h2>
    <div class="scroll"><table><thead><tr><th>Sitting</th><th>Dates</th></tr></thead><tbody>
      <tr><td>SQE1, January 2027</td><td>FLK1 11 to 15 January, FLK2 18 to 22 January; results 9 March 2027</td></tr>
      <tr><td>SQE2, January 2027</td><td>Oral 26 to 29 January, written 2 to 4 February; results 20 May 2027</td></tr>
      <tr><td>SQE2, April 2027</td><td>Written 20 April to 6 May, oral 26 April to 14 May</td></tr>
      <tr><td>SQE1, July 2027</td><td>FLK1 12 to 16 July, FLK2 19 to 23 July</td></tr>
      <tr><td>SQE2, July 2027</td><td>Oral 27 to 30 July, written 3 to 5 August</td></tr>
      <tr><td>SQE2, October 2027</td><td>Oral 28 October to 12 November, written 2 to 4 November</td></tr>
    </tbody></table></div>
    <p class="small">As published by the SRA on 6 December 2026. Some results dates and booking windows weren't yet published: check the SRA's booking page before you book.</p>
    <h2>Pass rates</h2>
    <div class="scroll"><table><thead><tr><th>SQE1 sitting</th><th>First attempt</th><th>All candidates</th></tr></thead><tbody>
      <tr><td>July 2026</td><td>47%</td><td>42%</td></tr>
      <tr><td>January 2026</td><td>58%</td><td>53%</td></tr>
      <tr><td>July 2025</td><td>46%</td><td>41%</td></tr>
    </tbody></table></div>
    <p>Around half of first-time candidates pass SQE1. In July 2026 about a quarter of candidates were resitting one or both exams.</p>
    <h2>SQE vs LPC</h2>
    <p>The SQE replaced the Legal Practice Course (LPC) route on 1 September 2021. If by then you had completed, started, accepted an offer for or paid a non-refundable deposit for a qualifying law degree, GDL, LPC or training contract, you can still qualify through the LPC route until 31 December 2032. Most providers are phasing out LPC courses, though. Everyone else qualifies through the SQE.</p>
    <h2>Revising for SQE1</h2>
    <p>SQE1's single-best-answer questions reward knowing the rules well enough to apply them to a scenario quickly. Test yourself on short scenarios rather than rereading, and space your review over months. <a href="/lawgradify/">LawGradify</a> has free notes, flashcards and single-best-answer practice mapped to the structure of SQE1 and SQE2; it hasn't yet been checked against the SRA's published specification, so use the SRA's assessment specification to confirm what's tested.</p>
    ${f.html}
    ${sources(SQE_SOURCES)}
    ${related("Law revision", [["lawgradify/", "LawGradify", "free law notes and practice"], ["questions/law/", "Law practice questions", "with answers"], ["harvard-referencing/", "Harvard referencing", "for law essays, check if your school uses OSCOLA"], ["notes-to-flashcards/", "Notes to flashcards", "turn your own SQE notes into cards checked against them"], ["pdf-to-flashcards/", "PDF to flashcards", "from a prep-course PDF with selectable text"], ["exam-boards/", "Exam boards and qualifications", "every qualification Gradify covers"]])}`,
    schema: [article("The SQE explained", "SQE1 and SQE2: format, fees, dates, pass rates and the LPC transition, sourced from the SRA."), f.schema],
  };
}

// ---------- the NMC Code and revalidation ----------
const NMC_SOURCES = [
  ["https://www.nmc.org.uk/standards/code/", "NMC: The Code: professional standards of practice and behaviour for nurses, midwives and nursing associates"],
  ["https://www.nmc.org.uk/standards/code/read-the-code-online/", "NMC: Read the Code online"],
  ["https://www.nmc.org.uk/globalassets/sitedocuments/revalidation/how-to-revalidate-booklet.pdf", "NMC: How to revalidate with the NMC"],
];
function nmcCode() {
  const qs = [
    ["What are the four themes of the NMC Code?", "Prioritise people, practise effectively, preserve safety, and promote professionalism and trust. Each theme has a set of standards with specific things registrants must do."],
    ["Who does the NMC Code apply to?", "Every nurse, midwife and nursing associate on the NMC register in the UK. Students aren't registered yet, but pre-registration courses teach the Code from the start, because it's the standard they'll be held to once they join the register."],
    ["What do you need for NMC revalidation?", "Every three years: 450 practice hours (900 if you're registered as both a nurse and a midwife), 35 hours of CPD with at least 20 participatory, five pieces of practice-related feedback, five written reflective accounts, a reflective discussion with another NMC registrant, a health and character declaration, a professional indemnity arrangement, and confirmation."],
    ["How do reflective accounts link to the Code?", "Each of the five written reflective accounts describes a piece of CPD, feedback or an experience from practice, what you learned, how it changed your practice, and how it relates to the Code."],
  ];
  const f = faq(qs);
  const THEMES = [
    ["Prioritise people", "Put the interests of people using or needing services first: treat people with kindness, respect and compassion, listen, act in their best interests, respect privacy and confidentiality."],
    ["Practise effectively", "Assess needs and deliver or advise on care without delay, on the best available evidence; communicate clearly, work with colleagues, keep clear and accurate records, and share skills and knowledge."],
    ["Preserve safety", "Work within the limits of your competence, be open and candid when things go wrong (the duty of candour), raise concerns immediately, and advise on or administer medicines only within the limits of your training and competence."],
    ["Promote professionalism and trust", "Uphold the reputation of your profession at all times: act with honesty and integrity, keep to the law, and act as a role model of professional behaviour for students and newer colleagues."],
  ];
  return {
    path: "nursegradify/nmc-code/index.html", title: "The NMC Code: Four Themes Explained, and Revalidation", updated: U,
    description: "The NMC Code for nurses, midwives and nursing associates: the four themes explained, using the Code in practice and on placement, and NMC revalidation.",
    crumbs: [["NurseGradify", "nursegradify/"], ["The NMC Code", "nursegradify/nmc-code/"]],
    body: `<h1>The NMC Code explained</h1>
    <p class="answer">The Code is the Nursing and Midwifery Council's professional standards for every nurse, midwife and nursing associate on the UK register. It's built on four themes: prioritise people, practise effectively, preserve safety, and promote professionalism and trust. Registrants must keep to it, show how they do when they revalidate every three years, and can be investigated if they don't.</p>
    <h2>The four themes</h2>
    ${THEMES.map(([h, d]) => `<h3>${h}</h3><p>${esc(d)}</p>`).join("")}
    <p class="small">These are summaries. The NMC's own text, with every numbered standard, is on its website: quote that, not a summary, in assignments.</p>
    <h2>Using the Code as a student</h2>
    <ul>
      <li><b>On placement:</b> professional behaviour is part of what you're assessed on, and the Code describes it, so know the standards on confidentiality, consent, records and raising concerns.</li>
      <li><b>In assignments:</b> reflective essays usually link an experience to a specific standard. Reference the Code as Nursing and Midwifery Council (2018) in Harvard, with the standard number when you quote it.</li>
      <li><b>Raising concerns:</b> the Code expects you to act on concerns about safety without delay, and your university will have its own process for students.</li>
    </ul>
    <h2>NMC revalidation</h2>
    <p>To stay on the register, nurses, midwives and nursing associates revalidate every three years. Over those three years you need:</p>
    <div class="scroll"><table><thead><tr><th>Requirement</th><th>What it involves</th></tr></thead><tbody>
      <tr><td>Practice hours</td><td>450 hours (900 if you're registered as both a nurse and a midwife)</td></tr>
      <tr><td>Continuing professional development</td><td>35 hours, of which at least 20 must be participatory learning; general mandatory training such as fire safety doesn't count</td></tr>
      <tr><td>Practice-related feedback</td><td>Five pieces</td></tr>
      <tr><td>Written reflective accounts</td><td>Five, on the NMC's form, each linked to the Code</td></tr>
      <tr><td>Reflective discussion</td><td>With another NMC registrant, about your five accounts</td></tr>
      <tr><td>Health and character</td><td>A declaration</td></tr>
      <tr><td>Professional indemnity</td><td>An appropriate arrangement in place</td></tr>
      <tr><td>Confirmation</td><td>An appropriate person confirms you've met the requirements</td></tr>
    </tbody></table></div>
    ${f.html}
    ${sources(NMC_SOURCES)}
    ${related("Nursing revision", [["nursegradify/", "NurseGradify", "free nursing notes and practice"], ["tools/drug-calculation-practice/", "Drug calculation practice", "tablets, liquids, IV and drip rates"], ["harvard-referencing/", "Harvard referencing", "including the NMC Code"], ["nursegradify/care-plan/", "Nursing care plans", "with a template and an example"]])}`,
    schema: [article("The NMC Code explained", "The four themes of the NMC Code and the requirements for NMC revalidation."), f.schema],
  };
}

const CARE_PLAN_SOURCES = [
  ["https://www.nmc.org.uk/standards/standards-for-nurses/standards-of-proficiency-for-registered-nurses/", "NMC: Future nurse: standards of proficiency for registered nurses (platforms 3 and 4: assessing needs and planning care; providing and evaluating care)"],
  ["https://www.nmc.org.uk/standards/code/", "NMC: The Code, standard 10 on keeping clear and accurate records"],
];
function nursingCarePlan() {
  const qs = [
    ["What are the five parts of a nursing care plan?", "Assessment (the information you gather), the nursing diagnosis or problem, the goal, the nursing interventions with a rationale for each, and the evaluation. In the UK the process is often taught as APIE (assess, plan, implement, evaluate); ADPIE adds diagnosis as its own step."],
    ["How do you write a nursing care plan goal?", "Make it SMART and about the patient: specific, measurable, achievable, realistic and timed. 'Mr Khan will maintain SpO₂ of 94% or above on air within 48 hours' is a goal; 'improve breathing' isn't, because nobody can tell when it's met."],
    ["What is the difference between a nursing diagnosis and a medical diagnosis?", "A medical diagnosis names the disease, such as pneumonia. A nursing diagnosis names the person's response to it that nursing can act on, such as impaired gas exchange or risk of falls. One medical diagnosis usually produces several nursing problems."],
    ["What is the Roper-Logan-Tierney model?", "A UK nursing model that assesses a person across 12 activities of living, from breathing and eating and drinking to sleeping and dying, and how dependent or independent they are in each. Care is planned for the activities where they need help."],
    ["Do nursing students write care plans on placement?", "Yes, under supervision: the NMC's proficiency standards expect nurses to assess needs, plan, deliver and evaluate person-centred care, and placements assess it. Follow the care plan format your trust uses, and involve the patient in setting the goals."],
  ];
  const f = faq(qs);
  const AL = ["Maintaining a safe environment", "Communicating", "Breathing", "Eating and drinking", "Eliminating", "Personal cleansing and dressing", "Controlling body temperature", "Mobilising", "Working and playing", "Expressing sexuality", "Sleeping", "Dying"];
  return {
    path: "nursegradify/care-plan/index.html", title: "Nursing Care Plan: Template, Example and How to Write One", updated: "2026-12-18",
    description: "How to write a nursing care plan: the five parts, SMART goals, interventions with rationales and evaluation, with a template and a worked example.",
    crumbs: [["NurseGradify", "nursegradify/"], ["Nursing care plans", "nursegradify/care-plan/"]],
    body: `<h1>How to write a nursing care plan</h1>
    <p class="answer">A nursing care plan records what a person needs and how nursing will meet it. It has five parts: the assessment, the nursing problem (or nursing diagnosis), a goal, the interventions with a rationale for each, and the evaluation. Write the goal so it can be measured, give every intervention a reason, and plan it with the patient, not for them.</p>
    <h2>The five parts of a care plan</h2>
    <div class="scroll"><table><thead><tr><th scope="col">Part</th><th scope="col">What goes in it</th><th scope="col">Common mistake</th></tr></thead><tbody>
      <tr><td>Assessment</td><td>What the patient tells you and what you observe or measure: history, observations, NEWS2, pain score, a nursing model such as the activities of living.</td><td>Copying the medical notes instead of assessing the person.</td></tr>
      <tr><td>Nursing problem or diagnosis</td><td>The need nursing can act on, with its cause and the evidence: "Impaired gas exchange related to pneumonia, shown by SpO₂ 91% and breathlessness."</td><td>Writing the medical diagnosis ("pneumonia") as the problem.</td></tr>
      <tr><td>Goal</td><td>A SMART outcome in the patient's terms, agreed with them where possible, with a date to review it.</td><td>Vague goals ("improve mobility") that can't be evaluated.</td></tr>
      <tr><td>Interventions and rationale</td><td>What will be done, how often and by whom, each with a reason from evidence or guidance.</td><td>Interventions with no rationale, or ones that don't address the problem.</td></tr>
      <tr><td>Evaluation</td><td>Whether the goal was met by the review date, the evidence, and what changes next.</td><td>Writing "ongoing" without saying what was measured.</td></tr>
    </tbody></table></div>
    <h2>A worked example</h2>
    <p>Mr Khan, 72, is admitted with community-acquired pneumonia. He is breathless when he walks to the bathroom.</p>
    <div class="scroll"><table><tbody>
      <tr><th scope="row">Assessment</th><td>Respiration rate 22, SpO₂ 91% on air, temperature 38.4 °C, pulse 104, blood pressure 128/76, alert: a NEWS2 score of 7. Productive cough. He says he's frightened of getting out of breath.</td></tr>
      <tr><th scope="row">Problem</th><td>Impaired gas exchange related to pneumonia, shown by low oxygen saturation and breathlessness on exertion.</td></tr>
      <tr><th scope="row">Goal</th><td>Mr Khan will keep SpO₂ within his prescribed target range and be able to walk to the bathroom without stopping to rest, within 72 hours.</td></tr>
      <tr><th scope="row">Interventions</th><td>Give oxygen as prescribed to the target saturation, because both too little and too much oxygen can harm. Record observations and NEWS2 at the frequency the score requires and escalate a rising score, because deterioration shows in the observations first. Sit him upright, because it helps the lungs expand. Encourage fluids and record a fluid balance chart, because fever and fast breathing increase fluid loss. Give antibiotics as prescribed and on time.</td></tr>
      <tr><th scope="row">Evaluation (72 hours)</th><td>SpO₂ 95% on air, NEWS2 1, walks to the bathroom without resting. Goal met: oxygen stopped as prescribed; continue observations at the frequency NEWS2 sets.</td></tr>
    </tbody></table></div>
    <p class="small">A teaching example, not clinical guidance: follow the patient's prescription and your trust's policies.</p>
    <h2>A care plan template</h2>
    <p>Copy this layout for a placement or assignment care plan; your trust's own documentation comes first in practice.</p>
    <div class="scroll"><table><thead><tr><th scope="col">Date</th><th scope="col">Problem (and evidence)</th><th scope="col">Goal (SMART, with a review date)</th><th scope="col">Interventions</th><th scope="col">Rationale</th><th scope="col">Evaluation</th><th scope="col">Signature</th></tr></thead><tbody>
      <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    </tbody></table></div>
    <h2>The nursing process: APIE and ADPIE</h2>
    <p>Care plans follow the nursing process, a cycle rather than a list. UK courses often teach <b>APIE</b>: assess, plan, implement, evaluate. US courses usually teach <b>ADPIE</b>, which adds diagnosis as a separate step and uses standard nursing diagnosis labels. The evaluation feeds straight back into a new assessment.</p>
    <h2>Assessing with the activities of living</h2>
    <p>The Roper–Logan–Tierney model, widely taught in the UK, assesses a person across 12 activities of living and how independent they are in each:</p>
    <ol>${AL.map((x) => `<li>${x}</li>`).join("")}</ol>
    <p>Each activity where the person needs help can become a problem in the care plan. The ABCDE approach and NEWS2 suit acutely unwell patients, where breathing and circulation come first.</p>
    ${f.html}
    ${sources(CARE_PLAN_SOURCES)}
    ${related("Nursing revision", [["tools/news2-score-calculator/", "NEWS2 score calculator", "score observations, with the escalation response"], ["terms/sbar/", "SBAR", "handing over and escalating"], ["nursegradify/abcde-assessment/", "The ABCDE assessment", "step by step, for placement and OSCEs"], ["terms/person-centred-care/", "Person-centred care", "planning care with the patient"], ["nursegradify/nmc-code/", "The NMC Code", "the four themes"], ["nursegradify/", "NurseGradify", "free nursing notes and practice"]])}`,
    schema: [article("How to write a nursing care plan", "The five parts of a nursing care plan, with a worked example, a template, the nursing process and the activities of living.", { dateModified: "2026-12-18" }), f.schema],
  };
}

const ABCDE_SOURCES = [
  ["https://www.resus.org.uk/library/abcde-approach", "Resuscitation Council UK: The ABCDE approach"],
  ["https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/", "Royal College of Physicians: National Early Warning Score (NEWS) 2"],
];
function abcdeAssessment() {
  const qs = [
    ["What does ABCDE stand for?", "Airway, Breathing, Circulation, Disability and Exposure. Disability means neurological function: conscious level, pupils and blood glucose."],
    ["Why is the ABCDE assessment done in that order?", "Problems that kill fastest come first: a blocked airway kills in minutes, then breathing problems, then circulatory failure. Treat each problem you find before moving to the next letter."],
    ["How often should you reassess with ABCDE?", "Start again from A after every intervention, whenever the patient changes, and until they're stable or help has taken over. A patient who doesn't improve needs escalating."],
    ["What is the difference between ABCDE and NEWS2?", "ABCDE is the method for assessing and treating an acutely unwell patient. NEWS2 scores one set of observations to show how unwell they are and how urgently to escalate. Use both: the observations you take in B, C and D feed the NEWS2 score."],
    ["How do you pass an ABCDE OSCE station?", "Introduce yourself, call for help early, say what you're looking, listening and feeling for at each letter, treat what you find before moving on, reassess out loud, and finish with an SBAR handover."],
  ];
  const f = faq(qs);
  const STEPS = [
    ["A: Airway", "Is the airway open? A patient who talks in full sentences has a patent airway.", "Signs of obstruction: noisy breathing (stridor, gurgling, snoring), see-saw chest and abdominal movement, use of accessory muscles. Silence with breathing effort can mean complete obstruction.", "Call for help immediately. Open the airway with a head tilt and chin lift or a jaw thrust, suction secretions, and use airway adjuncts if trained. Give oxygen as your local policy sets out for a critically ill patient."],
    ["B: Breathing", "Is the patient breathing well enough to oxygenate?", "Respiration rate, SpO₂, depth and pattern of breathing, symmetry of chest movement, accessory muscle use, cyanosis, the ability to speak in sentences; listen to the chest for wheeze or crackles if trained.", "Sit the patient up, give oxygen to the target saturation (94–98% for most patients, 88–92% if at risk of hypercapnic respiratory failure), and give prescribed treatment such as nebulisers. Escalate a rising respiratory rate early."],
    ["C: Circulation", "Is blood reaching the organs?", "Pulse rate and rhythm, blood pressure, capillary refill time (normally 2 seconds or less), skin colour and temperature, urine output, and signs of bleeding or fluid loss.", "Lie the patient flat with legs raised if hypotensive and there's no contraindication, help with IV access and bloods, give a fluid challenge as prescribed or by protocol, stop bleeding with pressure, and record a fluid balance chart."],
    ["D: Disability", "Is the brain getting what it needs?", "Conscious level with ACVPU (or the Glasgow Coma Scale), pupil size and reaction, blood glucose, pain, and medicines that could cause drowsiness, such as opioids or sedatives.", "Treat a blood glucose below 4 mmol/L following your hypoglycaemia policy, protect the airway of a patient who is not alert, and report new confusion: it scores 3 on NEWS2 on its own."],
    ["E: Exposure", "What haven't you seen yet?", "Expose the patient fully, with dignity and keeping them warm: temperature, rashes, bleeding, swelling, wounds, drains, catheters, pressure areas, and calf swelling or tenderness.", "Treat what you find, keep the patient warm, and check charts and notes for anything that explains the picture, such as missed medicines or a fluid balance that doesn't add up."],
  ];
  return {
    path: "nursegradify/abcde-assessment/index.html", title: "ABCDE Assessment: Step-by-Step Guide for Nurses and OSCEs", updated: "2026-12-19",
    description: "The ABCDE assessment step by step: what to look, listen and feel for at each letter, what to do about it, when to reassess and how to escalate.",
    crumbs: [["NurseGradify", "nursegradify/"], ["The ABCDE assessment", "nursegradify/abcde-assessment/"]],
    body: `<h1>The ABCDE assessment, step by step</h1>
    <p class="answer">The ABCDE assessment is a systematic way to assess and treat an acutely unwell patient: Airway, Breathing, Circulation, Disability and Exposure. Work through the letters in order, treat each problem as you find it before moving on, call for help early, and reassess from A after every intervention.</p>
    <h2>Before you start</h2>
    <ul>
      <li>Check the area is safe, and use the personal protective equipment the situation needs.</li>
      <li>Speak to the patient: "Hello, can you tell me how you're feeling?" A normal reply means the airway is open and the brain is perfused for now.</li>
      <li>Call for help early: don't wait until the end of the assessment if the patient looks unwell.</li>
    </ul>
    ${STEPS.map(([h, q, look, act]) => `<h2>${h}</h2><p><b>The question:</b> ${esc(q)}</p><p><b>Look, listen and feel for:</b> ${esc(look)}</p><p><b>What to do:</b> ${esc(act)}</p>`).join("\n    ")}
    <h2>After E: reassess, score and escalate</h2>
    <ul>
      <li><b>Reassess</b> from A after every intervention, and whenever the patient changes.</li>
      <li><b>Score the observations</b> with <a href="/tools/news2-score-calculator/">NEWS2</a>: the total sets how often to monitor and how urgently to escalate.</li>
      <li><b>Escalate with SBAR</b>: situation, background, assessment, recommendation. Say what you found at each letter and what you've done.</li>
      <li><b>Document</b> what you found, what you did, the response and who you told.</li>
    </ul>
    <p class="small">For learning and practice. In clinical practice, follow your organisation's policies and act within your competence; Resuscitation Council UK publishes the full ABCDE approach.</p>
    ${f.html}
    ${sources(ABCDE_SOURCES)}
    ${related("Nursing revision", [["tools/news2-score-calculator/", "NEWS2 score calculator", "score observations, with the escalation response"], ["terms/sbar/", "SBAR", "handing over and escalating"], ["terms/acvpu/", "ACVPU", "assessing conscious level"], ["nursegradify/care-plan/", "Nursing care plans", "with a template and an example"], ["terms/abcde/", "ABCDE: the definition", "with flashcards"], ["nursegradify/", "NurseGradify", "free nursing notes and practice"]])}`,
    schema: [article("The ABCDE assessment, step by step", "How to assess an acutely unwell patient with the ABCDE approach: what to check at each letter, what to do, and how to reassess and escalate.", { dateModified: "2026-12-19" }), f.schema],
  };
}

export function ws3Pages() { return [harvard(), dissertation(), litReview(), sqe(), nmcCode(), nursingCarePlan(), abcdeAssessment()]; }
