// Free study calculators (getgradify.com/tools/…) and the single-purpose "notes → study material" landing pages.
// Each tool works in the browser with no account (assets/study-tools.js), and each page answers its question in the
// first two sentences, so search snippets and AI assistants can quote it.
import { faq, related, optIn, esc } from "./shell.mjs";
import { FREE } from "../../kit/data/limits.js";
import { FREE_CELL, PRO_PRICE } from "./compare-shared.mjs";
import { catNextStep, TOOLS2, CATS } from "./tools2.mjs";
import { toolExtraHtml, seriesNav, stagesBlock } from "./links.mjs";

const APP = (name) => ({ "@type": "WebApplication", name, applicationCategory: "EducationalApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" }, publisher: { "@id": "https://getgradify.com/#org" } });
const MORE_TOOLS = (except) => related("More free study tools", TOOLS.filter((t) => t.slug !== except).map((t) => [`tools/${t.slug}/`, t.name, t.line]).concat([["tools/", "All free study tools", `${TOOLS.length + TOOLS2.length} calculators, planners and timers`]]));
// for the hub (filter chips, "Best when…") and the action bar's "Try an example"
const META = {
  "degree-classification-calculator": ["grades", "Best in second and final year", { f: { w3: "60" }, r: [{ mark: "62", credits: "60", year: "2" }, { mark: "58", credits: "60", year: "2" }, { mark: "68", credits: "80", year: "3" }, { mark: "71", credits: "40", year: "3" }] }],
  "final-grade-calculator": ["grades", "Best the week before a final", { f: { current: "65", weight: "40", target: "70" } }],
  "weighted-grade-calculator": ["grades", "Best mid-module, with some marks back", { r: [{ score: "72", weight: "30" }, { score: "58", weight: "20" }] }],
  "gpa-calculator": ["grades", "Best for US-style 4.0 grades", { r: [{ grade: "A", credits: "3" }, { grade: "B+", credits: "4" }, { grade: "A-", credits: "3" }] }],
  "exam-countdown": ["plan", "Best for any single exam", { f: { label: "Organic chemistry final", exam: "+42d", hours: "3", rest: "1" } }],
  "spaced-repetition-schedule": ["plan", "Best right after you learn a topic", { f: { topic: "Krebs cycle", start: "+0d", exam: "+40d" } }],
};

export const TOOLS = [
  {
    slug: "degree-classification-calculator", name: "Uni grade calculator (UK degree)", line: "Your average, classification and what you need for a First or 2:1.",
    title: "Uni Grade Calculator: UK Degree Classification (1st, 2:1)",
    description: "Free uni grade calculator for UK degrees: add your module marks to see your average, your classification and exactly what you need for a First or 2:1.",
    body: () => `<h1>Uni grade calculator: your UK degree classification</h1>
    <p class="answer">Enter your module marks and credits, choose how your university weights year 2 against your final year, and the calculator shows your degree average so far, how much of your degree is marked, and the average you need on the rest for a First, 2:1 or 2:2. In most UK universities 70%+ is a First, 60–69% a 2:1, 50–59% a 2:2 and 40–49% a Third.</p>
    <div class="tool" data-tool="degree" data-layout="dash" data-view="overview">
      <p class="sr-only" role="status" aria-live="polite" data-live></p>
      <div class="result dash">Add your marks to see your degree so far.</div>
      <section class="tracker-page" role="tabpanel" id="panel-modules" aria-labelledby="tab-modules" data-panel="modules">
        <h2 class="dash-h">Your modules</h2>
        <div class="mod-grid" data-mod-grid></div>
        <div class="mod-editor">
          <div class="grid"><div><label for="w3">Final-year weighting</label><select id="w3" name="w3"><option value="50">50 / 50</option><option value="60" selected>40 / 60 (year 2 / final)</option><option value="66.67">1:2 (33.3 / 66.7)</option><option value="67">33 / 67</option><option value="70">30 / 70</option><option value="75">25 / 75</option><option value="80">20 / 80</option><option value="100">Final year only</option></select></div></div>
          <p class="sheet-help" id="mark-help">Leave the mark blank for work you haven't had back yet, and add its due date: Gradify ranks it by how much it moves your degree. Each module takes its subject's icon and colour from its name.</p>
          <div class="rows"></div>
          <div class="actions"><button type="button" class="ghost" data-add>+ Add a module</button></div>
        </div>
      </section>
      <section class="tracker-page" role="tabpanel" id="panel-rules" aria-label="University rules" data-panel="rules" hidden>
        <h2 class="dash-h">University rules</h2>
        <p class="dash-sub">Your university's own weighting, boundaries and borderline rule, each with a link to its regulations.</p>
        <div class="uni-pick"><label for="uni">Your university</label><select id="uni" data-uni><option value="">Not listed: use my own weighting</option></select></div>
        <div data-uni-out></div>
      </section>
      <section class="tracker-page" role="tabpanel" id="panel-import" aria-label="Import a module handbook" data-panel="import" hidden>
        <h2 class="dash-h">Import a module handbook</h2>
        <p class="dash-sub">Gradify finds each module's name, credits, year and deadlines. You check everything before it goes into your tracker.</p>
        <div class="hb-drop">
          <label class="hb-file"><input type="file" accept=".pdf,.txt,application/pdf,text/plain" data-hb-file><span class="sq grad"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg></span><b>Choose your handbook</b><small>A PDF or a text file</small></label>
          <details class="hb-paste"><summary>Or paste the module list</summary><textarea rows="6" data-hb-text aria-label="Module list from your handbook" placeholder="CHEM2001  Organic Chemistry  20 credits  Level 5&#10;Coursework 30% due 14 November 2026"></textarea><button type="button" class="ghost" data-hb-read>Read this text</button></details>
          <p class="hb-private">Your handbook is read in this browser. Nothing is uploaded.</p>
        </div>
        <p class="hb-status" role="status" aria-live="polite" data-hb-status></p>
        <div data-hb-out></div>
      </section>
      <section class="tracker-page" role="tabpanel" id="panel-connections" aria-label="Connections" data-panel="connections" hidden>
        <h2 class="dash-h">Connections</h2>
        <p class="dash-sub">Bring due dates in from your university timetable, Moodle, Canvas or Blackboard. You tick each one before it goes into your tracker.</p>
        <div class="hb-drop">
          <label class="hb-file"><input type="file" accept=".ics,text/calendar" data-cx-file><span class="sq grad"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg></span><b>Choose a calendar file</b><small>An .ics file exported from your timetable, Moodle or Canvas</small></label>
          <details class="hb-paste"><summary>Where do I find the file?</summary><ul class="cx-how">
            <li><b>Moodle</b><span>Calendar → Export calendar (or “Import or export calendars”). Choose your courses and the coming months, then Export.</span></li>
            <li><b>Canvas</b><span>Calendar → Calendar feed gives a link. Open it in your browser to download the .ics file, then choose that file here. Keep the link to yourself: it works like a password.</span></li>
            <li><b>Blackboard and Brightspace</b><span>In the calendar, look for Export, Share or Subscribe, and download the .ics file.</span></li>
            <li><b>University timetable</b><span>Look for “Download” or “Export” as .ics or iCalendar.</span></li>
          </ul></details>
          <p class="hb-private">Your file is read in this browser and isn't uploaded. Gradify keeps only the due dates you tick, in this tracker on this device. It doesn't take calendar links or sign-ins.</p>
        </div>
        <p class="hb-status" role="status" aria-live="polite" data-cx-status></p>
        <div data-cx-out></div>
        <p class="cx-later">Direct connections to Google Calendar, Outlook, Moodle and Canvas need approval from those services and your university, so they aren't here yet. A file works today and keeps your calendar private.</p>
      </section>
      <section class="tracker-page" role="tabpanel" id="panel-ask" aria-label="Ask Gradify AI about your degree" data-panel="ask" hidden>
        <h2 class="dash-h">Ask Gradify AI</h2>
        <p class="dash-sub">Questions about your degree, answered from your tracker's own numbers.</p>
        <div class="ask-box"><label class="sr-only" for="ask-q">Your question</label><textarea id="ask-q" rows="2" maxlength="600" data-ask-q placeholder="e.g. Can I still get a First?"></textarea><button type="button" class="g-act" data-ask-send>Ask</button></div>
        <div class="chips ask-suggest" data-ask-suggest><button type="button" class="chip">Can I still get a First?</button><button type="button" class="chip">What should I focus on this week?</button><button type="button" class="chip">Am I in a borderline zone?</button><button type="button" class="chip">Which module matters most?</button></div>
        <p class="ask-privacy">Gradify AI is sent your tracker's results: your averages, class, what each class needs, your modules' names and due dates, and the tracker's insights. Not your files. It explains these numbers and doesn't calculate new ones. Needs a free Gradify account; uses count towards your AI tutor allowance.</p>
        <div data-ask-out aria-live="polite"></div>
      </section>
      <nav class="sheet tracker-nav" data-sheet aria-label="Degree tracker pages">
        <div class="sheet-handle"><span class="grip" aria-hidden="true"></span>
          <div class="tabs" role="tablist" aria-label="Degree tracker"><button type="button" role="tab" class="tab" data-page="overview" id="tab-overview" aria-controls="panel-overview" aria-selected="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/></svg><span>Overview</span></button><button type="button" role="tab" class="tab" data-page="plan" id="tab-plan" aria-controls="panel-plan" aria-selected="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/></svg><span>Plan</span></button><button type="button" role="tab" class="tab" data-page="goals" id="tab-goals" aria-controls="panel-goals" aria-selected="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/></svg><span>Goals</span></button><button type="button" role="tab" class="tab" data-page="modules" id="tab-modules" aria-controls="panel-modules" aria-selected="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg><span>Modules</span></button><button type="button" class="tab sheet-toggle" aria-expanded="false" aria-controls="tracker-more" aria-label="All pages"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>More</span></button></div>
        </div>
        <div class="sheet-body" id="tracker-more"><p class="more-title">Everything in your degree tracker</p><div class="more-grid"><button type="button" class="more-card" data-page="overview"><b>Overview</b><span>Where your degree stands, and your next best action.</span></button><button type="button" class="more-card" data-page="plan"><b>Plan</b><span>Your priorities, ranked by impact and due date.</span></button><button type="button" class="more-card" data-page="goals"><b>Goals & years</b><span>What each class needs, and each year's progress.</span></button><button type="button" class="more-card" data-page="modules"><b>Modules</b><span>Add and edit your modules and marks.</span></button><button type="button" class="more-card" data-page="rules"><b>University rules</b><span>Your university's weightings and borderline rules, with sources.</span></button><button type="button" class="more-card" data-page="import"><b>Import a handbook</b><span>Choose your module handbook and Gradify finds your modules for you to check.</span></button><button type="button" class="more-card" data-page="ask"><b>Ask Gradify AI</b><span>“Can I still get a First?”, answered from your own numbers.</span></button><button type="button" class="more-card" data-page="connections"><b>Connections</b><span>Due dates from your timetable, Moodle or Canvas calendar file.</span></button></div></div>
      </nav>
      <noscript><p>This calculator needs JavaScript. The method is below if you'd rather work it out by hand.</p></noscript>
    </div>
    <h2>How is a UK degree classification calculated?</h2>
    <p>Most universities take a <b>credit-weighted average</b> of each year that counts. A 40-credit dissertation counts twice as much as a 20-credit module. The year averages are then combined with a weighting: common schemes are 40/60, 33/67, 30/70 and 25/75 between year 2 and the final year, and some universities count the final year only. First year almost never counts.</p>
    <div class="scroll"><table><thead><tr><th>Average</th><th>Classification</th></tr></thead><tbody><tr><td>70% and above</td><td>First-class honours (1st)</td></tr><tr><td>60–69%</td><td>Upper second-class (2:1)</td></tr><tr><td>50–59%</td><td>Lower second-class (2:2)</td></tr><tr><td>40–49%</td><td>Third-class honours (3rd)</td></tr></tbody></table></div>
    <h2>What is a borderline mark?</h2>
    <p>If your average lands just under a boundary (often within 1 or 2 marks, such as 68.5%), many universities look again. A common rule is <b>preponderance</b>: if more than half of your final-year credits are in the higher class, you're moved up. Others use your final-year average alone, or an exam board's discretion. The calculator flags anything within 2 marks; your own university's regulations decide.</p>
    <h2>Worked example</h2>
    <p>Year 2 average 62%, final-year average 68%, weighted 40/60: (62 × 0.4) + (68 × 0.6) = 24.8 + 40.8 = <b>65.6%, a 2:1</b>.</p>
    <h2>A university grade calculator that tells you what to do next</h2>
    <p>Most degree calculators stop at a number. This one also works out the average you need across the rest of your degree for each class, ranks the modules you haven't had back by how much they move your final mark, and turns the top one into a plan: revision sessions in your calendar, or flashcards from your notes. Your marks stay in your browser.</p>`,
    faq: [
      ["How do I calculate my uni grade?", "Work out a credit-weighted average for each year that counts (each module's mark times its credits, added up, divided by the year's credits), then combine the years using your university's weighting, often 40/60 between year 2 and the final year. The calculator above does it as you type."],
      ["What do I need to get a First?", "An overall average of 70% or more. The Goals page in the calculator shows the average you need across the rest of your degree for a First, 2:1 and 2:2, based on what's already marked."],
      ["Does first year count towards my degree?", "At most UK universities, no: first year has to be passed but its marks don't count towards your classification. Some four-year courses and a few universities are exceptions, so check your programme handbook."],
      ["What percentage is a 2:1?", "A 2:1 (upper second-class honours) is an overall average of 60% to 69%. A First starts at 70%."],
      ["Is a 69.5% a First?", "Often yes, after rounding: many universities round to the nearest whole mark, so 69.5% becomes 70%. Others don't round, but review it as a borderline case. Check your regulations."],
    ],
  },
  {
    slug: "final-grade-calculator", updated: "2026-12-06", lang: "en-US", name: "Final exam grade calculator", line: "The score you need on the final to hit your target.",
    title: "What Do I Need on My Final? Final Grade Calculator · Gradify",
    description: "What do you need on your final to keep an A, get a B or pass? Enter your current grade and the final's weight to see the score for each letter grade.",
    body: () => `<h1>What do I need on my final exam?</h1>
    <p class="answer">Enter your current grade, how much the final is worth and the grade you want. You'll see the score you need on the final, and what you need for an A, B, C or D. The formula is (target − current × (1 − weight)) ÷ weight.</p>
    <div class="tool" data-tool="needed">
      <div class="grid"><div><label for="current">Current grade %</label><input id="current" name="current" type="number" min="0" max="100" step="0.1" value="65" inputmode="decimal"></div><div><label for="weight">Final exam weight %</label><input id="weight" name="weight" type="number" min="1" max="100" step="1" value="40" inputmode="numeric"></div><div><label for="target">Target overall %</label><input id="target" name="target" type="number" min="0" max="100" step="0.1" value="70" inputmode="decimal"></div></div>
      <div class="result" role="status" aria-live="polite"></div>
    </div>
    <h2>Worked example</h2>
    <p>You have 65% going into a final worth 40%, and you want 70% overall. (70 − 65 × 0.6) ÷ 0.4 = (70 − 39) ÷ 0.4 = <b>77.5%</b>.</p>
    <h2>Where to find your numbers</h2>
    <p>Your current grade is in your school's gradebook (Canvas, Blackboard, PowerSchool or similar). The final's weight is in the syllabus, often in a grading breakdown table. If the gradebook total already includes the final as a zero, use the grade before the final instead. If your class uses points rather than percentages, divide the final's points by the course's total points for its weight.</p>
    <h2>Got a high number? Plan your studying, not the panic</h2>
    <p>The fastest way to raise an exam score is to test yourself rather than reread. Turn your lecture notes into flashcards, review them with <a href="/glossary/spaced-repetition/">spaced repetition</a>, and do past papers under timed conditions in the final week. <a href="/guides/active-recall/">Our active recall guide</a> shows how.</p>`,
    faq: [["How do I calculate what I need on my final?", "Subtract your current grade multiplied by the share of the course already done from your target, then divide by the final's weight. With 65% so far, a 40% final and a 70% target: (70 − 65 × 0.6) ÷ 0.4 = 77.5%."], ["What do I need on my final to pass?", "Put your passing grade (often 60% for a D, or 70% for a C if your program needs one) as the target. The table under the result shows A, B, C and D at once. With 65% so far and a 40% final, you need 52.5% for a D."], ["What do I need on my final to keep an A?", "Set the target to your class's A cut-off, usually 90%. With a 93% average and a 25% final, you need 81% on the final to stay at 90% overall."], ["What if I need more than 100%?", "Then the target can't be reached through the final alone. Ask whether any assignments can still be resubmitted or improved, and aim for the highest grade that is reachable."]],
  },
  {
    slug: "weighted-grade-calculator", name: "Weighted grade calculator", line: "Your module average from assessments of different weights.",
    title: "Weighted Grade Calculator: Work Out Your Module Mark",
    description: "Free weighted grade calculator: add each assessment's score and weight to see your module average so far, the marks banked and how much is left.",
    body: () => `<h1>Weighted grade calculator</h1>
    <p class="answer">Add each assessment's score and its weight. Your weighted average is the sum of score × weight, divided by the total weight you've entered.</p>
    <div class="tool" data-tool="weighted"><div class="rows"></div><div class="actions"><button type="button" class="ghost" data-add>Add an assessment</button></div><div class="result" role="status" aria-live="polite"></div></div>
    <h2>Example</h2>
    <p>An essay worth 30% scored 72%, a lab report worth 20% scored 58%: (72 × 30 + 58 × 20) ÷ 50 = <b>66.4%</b> across the half of the module done, with 33.2 of the 100 marks banked.</p>`,
    faq: [["How do weighted grades work?", "Each assessment counts in proportion to its weight. A 50% exam affects your grade five times as much as a 10% quiz, so multiply each score by its weight, add them up and divide by the total weight."]],
  },
  {
    slug: "gpa-calculator", updated: "2026-12-06", lang: "en-US", name: "GPA calculator (4.0 scale)", line: "Semester, cumulative, weighted and unweighted GPA from letter grades and credits.",
    title: "GPA Calculator: Weighted, Unweighted and Cumulative · Gradify",
    description: "Free GPA calculator on the 4.0 scale: letter grades and credit hours for semester GPA, honors and AP for weighted GPA, and your transcript for cumulative.",
    body: () => `<h1>GPA calculator: semester, cumulative, weighted and unweighted</h1>
    <p class="answer">Choose each course's letter grade, credit hours and level. Your semester GPA is the total of grade points × credits, divided by total credits, on the 4.0 scale. Mark honors or AP classes to see your weighted GPA too, and add the GPA and credits on your transcript to see your new cumulative GPA.</p>
    <div class="tool" data-tool="gpa"><div class="rows"></div><div class="actions"><button type="button" class="ghost" data-add>Add a course</button></div>
      <div class="grid"><div><label for="aplus">An A+ counts as</label><select id="aplus" name="aplus"><option value="4">4.0 (most schools)</option><option value="4.3">4.3</option></select></div><div><label for="prevGpa">GPA so far (optional)</label><input id="prevGpa" name="prevGpa" type="number" min="0" max="5" step="0.01" inputmode="decimal" placeholder="e.g. 3.42"></div><div><label for="prevCredits">Credits so far</label><input id="prevCredits" name="prevCredits" type="number" min="0" step="0.5" inputmode="decimal" placeholder="e.g. 45"></div><div><label for="prevKind">That GPA is</label><select id="prevKind" name="prevKind"><option value="unweighted">Unweighted</option><option value="weighted">Weighted</option></select></div></div>
      <div class="result" role="status" aria-live="polite"></div></div>
    <h2>What is the 4.0 GPA scale?</h2>
    <div class="scroll"><table><thead><tr><th>Grade</th><th>Points</th><th>Grade</th><th>Points</th></tr></thead><tbody><tr><td>A / A+</td><td>4.0</td><td>C+</td><td>2.3</td></tr><tr><td>A−</td><td>3.7</td><td>C</td><td>2.0</td></tr><tr><td>B+</td><td>3.3</td><td>C−</td><td>1.7</td></tr><tr><td>B</td><td>3.0</td><td>D+ / D / D−</td><td>1.3 / 1.0 / 0.7</td></tr><tr><td>B−</td><td>2.7</td><td>F</td><td>0</td></tr></tbody></table></div>
    <p>Some colleges give an A+ 4.3; choose that above if yours does, and check your registrar's scale.</p>
    <h2>What is the difference between weighted and unweighted GPA?</h2>
    <p>An unweighted GPA treats every class the same, on the 4.0 scale. A weighted GPA adds points for harder classes. The most common rule, used here, adds 0.5 for an honors class and 1.0 for AP, IB or dual-enrollment classes, so an A in an AP class counts as 5.0. Many high schools follow this, but not all: some add nothing, some cap the bonus, and most colleges recalculate GPA their own way when you apply. Your school's handbook has its own rule.</p>
    <h2>How do I work out my cumulative GPA?</h2>
    <p>Your cumulative GPA covers every graded credit so far. Multiply your current GPA by the credits it covers, add this semester's grade points, and divide by all the credits together. One semester moves a long record less than a short one: a 4.0 semester of 15 credits lifts a 3.0 GPA over 45 credits to 3.25, but a 3.0 over 15 credits to 3.5.</p>
    <p>Wondering where your number stands? See <a href="/what-is-a-good-gpa/">what counts as a good GPA</a>.</p>`,
    faq: [["How is GPA calculated?", "Multiply each course's grade points by its credit hours, add those up, and divide by your total credit hours. A (4.0) in a 3-credit course and B (3.0) in a 4-credit course gives (12 + 12) ÷ 7 = 3.43."], ["What is the difference between weighted and unweighted GPA?", "Unweighted GPA uses the 4.0 scale for every class. Weighted GPA adds points for harder classes, usually 0.5 for honors and 1.0 for AP or IB, so it can go above 4.0. Schools set their own weighting rules."], ["How do I calculate my cumulative GPA?", "Multiply your current GPA by the credits it covers, add this semester's grade points (each grade's points × its credits), and divide by the total credits. A 3.0 over 45 credits plus a 4.0 semester of 15 credits gives (135 + 60) ÷ 60 = 3.25."]],
  },
  {
    slug: "exam-countdown", name: "Exam countdown and revision hours", line: "Days to go, real study hours left, and a story card to share.",
    title: "Exam Countdown & Revision Hours Calculator · Free · Gradify",
    description: "How many days until your exam, and how many real revision hours? Free exam countdown with study-hours planning, an embeddable widget and a story card.",
    body: () => `<h1>Exam countdown and revision hours calculator</h1>
    <p class="answer">Enter your exam date and how long you can study each day. You'll see the days left, your study days after rest days, and the total revision hours you actually have.</p>
    <div class="tool" data-tool="countdown">
      <div class="grid"><div><label for="label">Exam</label><input id="label" name="label" type="text" maxlength="40" placeholder="e.g. Organic chemistry final"></div><div><label for="exam">Exam date</label><input id="exam" name="exam" type="date"></div><div><label for="hours">Hours a day</label><input id="hours" name="hours" type="number" min="0.5" max="14" step="0.5" value="3" inputmode="decimal"></div><div><label for="rest">Rest days a week</label><select id="rest" name="rest"><option>0</option><option selected>1</option><option>2</option></select></div></div>
      <div class="result" role="status" aria-live="polite"></div>
      <div class="actions"><button type="button" class="ghost" data-card>Download a story card</button></div>
      <h2 class="h3">Put this countdown on your own site, blog or Notion</h2>
      <label for="embed">Embed code</label><textarea id="embed" rows="4" readonly data-embed></textarea>
      <div class="actions"><button type="button" class="ghost" data-copy-embed>Copy embed code</button></div>
    </div>
    <h2>How to use your revision hours</h2>
    <p>Divide your hours by the number of topics, then add 20% for past papers. Spread each topic over several short sessions rather than one long one: reviewing after 1, 3 and 7 days beats a single cram (see <a href="/glossary/spacing-effect/">the spacing effect</a>). The <a href="/tools/spaced-repetition-schedule/">spaced repetition schedule generator</a> gives you the dates.</p>`,
    faq: [["How many hours a day should I revise?", "Most students sustain 3 to 6 focused hours a day. Beyond that, quality drops. Short blocks of 25 to 50 minutes with breaks work better than marathon sessions."], ["How long before an exam should I start revising?", "For a university exam, start four to six weeks before, so every topic can be reviewed at least three times with gaps in between."]],
  },
  {
    slug: "spaced-repetition-schedule", name: "Spaced repetition schedule generator", line: "Review dates for any topic, as a calendar file.",
    title: "Spaced Repetition Schedule: When to Review (Free Tool)",
    description: "Free spaced repetition schedule: enter when you learn a topic and your exam date for review dates at 1, 3, 7, 14 and 30 days, then add them to a calendar.",
    body: () => `<h1>Spaced repetition schedule generator</h1>
    <p class="answer">Pick the day you first learn a topic and your exam date. You get review dates at expanding gaps (1, 3, 7, 14, 30 and 60 days) plus the day before the exam, as a list or a calendar file.</p>
    <div class="tool" data-tool="spaced">
      <div class="grid"><div><label for="topic">Topic</label><input id="topic" name="topic" type="text" maxlength="60" placeholder="e.g. Krebs cycle"></div><div><label for="start">First learned</label><input id="start" name="start" type="date"></div><div><label for="exam">Exam date (optional)</label><input id="exam" name="exam" type="date"></div></div>
      <div class="result" role="status" aria-live="polite"></div>
      <div class="actions"><button type="button" class="ghost" data-ics>Add to my calendar (.ics)</button></div>
    </div>
    <h2>Why these intervals?</h2>
    <p>Memory fades fast at first and then more slowly (the <a href="/glossary/forgetting-curve/">forgetting curve</a>). Each successful review makes the next forgetting slower, so the gaps can grow. A fixed schedule is a good start. Gradify's own reviews go further: they use <a href="/glossary/fsrs/">FSRS</a>, which sets each card's next date from how well you actually remembered it.</p>`,
    faq: [["What are the best spaced repetition intervals?", "A simple, well-supported schedule is 1, 3, 7, 14 and 30 days after first learning. Adaptive schedulers such as FSRS do better by setting each item's interval from your own recall."]],
  },
];

for (const t of TOOLS) [t.cat, t.best, t.example] = META[t.slug];

export function toolPages() {
  const pages = TOOLS.map((t) => {
    const f = faq(t.faq);
    const ex = ` data-example='${JSON.stringify(t.example).replace(/'/g, "&#39;")}'`;
    const body = t.body().replace(/(<div class="tool" data-tool="[a-z]+")/, `<p class="tool-tools no-print"><button type="button" class="mini" data-pin>☆ Pin this tool</button> <button type="button" class="mini" data-focus>Focus mode</button> <span class="best">${esc(t.best)}</span></p>\n    $1${ex}`)
      .replace(/(<h2>Worked example<\/h2>\s*<p>[\s\S]*?<\/p>)/, '$1<p class="no-print"><button type="button" class="mini" data-load-example>Load an example into the calculator</button></p>');
    return { path: `tools/${t.slug}/index.html`, title: t.title, description: t.description, crumbs: [["Free study tools", "tools/"], [t.name, `tools/${t.slug}/`]], schema: [APP(t.name), f.schema], updated: t.updated || "2026-11-23", ...(t.lang ? { lang: t.lang } : {}), ...(catNextStep(t.cat) ? { cta: catNextStep(t.cat) } : {}),
      body: `${body}${toolExtraHtml(t.slug)}${seriesNav(`tools/${t.slug}/`)}${f.html}${optIn()}${MORE_TOOLS(t.slug)}<p class="hub-back"><a href="/tools/">← All free study tools</a></p>` };
  });
  const ALL = [...TOOLS, ...TOOLS2];
  pages.push({ path: "tools/index.html", title: "Free Study Tools, Planners and Grade Calculators · Gradify", description: `${ALL.length} free tools for students: grade and degree calculators, cram and deadline planners, a study timer, citation helper and more. No account.`, crumbs: [["Free study tools", "tools/"]], ogType: "website",
    schema: [{ "@type": "CollectionPage", name: "Free study tools", hasPart: ALL.map((t) => ({ "@type": "WebApplication", name: t.name, url: `https://getgradify.com/tools/${t.slug}/` })) }],
    body: `<h1>Free study tools</h1><p class="answer">${ALL.length} free tools for the questions students ask the night before a deadline: what mark do I need, what do I revise first, how do I fit it all in. No account, and nothing you type leaves your browser.</p>
    <div data-resume></div>
    <div data-tool-hub>
    <div class="chips no-print" role="group" aria-label="Filter tools"><button type="button" class="chip on" data-cat="">All</button>${Object.entries(CATS).map(([k, v]) => `<button type="button" class="chip" data-cat="${k}">${v}</button>`).join("")}</div>
    ${Object.entries(CATS).map(([k, v]) => `<section data-cat-sec="${k}"><h2>${v}</h2><ul class="cards">${ALL.filter((t) => t.cat === k).map((t) => `<li data-cat="${k}"><a href="/tools/${t.slug}/">${esc(t.name)}</a><span>${esc(t.line)}</span><small class="best">${esc(t.best)}</small></li>`).join("")}</ul></section>`).join("")}
    </div>
    ${stagesBlock()}
    <h2>Turn notes into study material</h2><ul class="cards">${LANDINGS.map((l) => `<li><a href="/${l.slug}/">${l.name}</a><span>${l.line}</span></li>`).join("")}</ul>
    <h2>Printable templates</h2><p>Revision timetables, Cornell notes and trackers to print or save as PDF: <a href="/templates/">see the templates</a>.</p>` });
  // the countdown widget other sites embed (not for search: the tool page is)
  pages.push({ raw: true, path: "tools/exam-countdown/embed.html", html: EMBED });
  return pages;
}

const EMBED = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Exam countdown · Gradify</title><meta name="description" content="An exam countdown widget from Gradify's free study tools.">
<link rel="canonical" href="https://getgradify.com/tools/exam-countdown/">
<style>html,body{margin:0;height:100%;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#0b0b0b;color:#fff}a{color:#fff}.w{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:radial-gradient(circle at 50% 30%,rgba(240,85,221,.35),transparent 60%)}b{font-size:56px;letter-spacing:-.03em;line-height:1}span{opacity:.85;margin-top:4px}small{margin-top:10px;opacity:.6;font-size:11px}</style></head>
<body><div class="w"><b id="d">–</b><span id="l">days to go</span><small>by <a href="https://getgradify.com/tools/exam-countdown/?utm_source=embed" target="_blank" rel="noopener">Gradify</a></small></div>
<script>(function(){var q=new URLSearchParams(location.search),d=new Date((q.get("date")||"")+"T00:00"),t=new Date();t.setHours(0,0,0,0);var n=Math.round((d-t)/864e5);document.getElementById("d").textContent=isNaN(n)?"–":Math.max(0,n);document.getElementById("l").textContent=(n===1?"day":"days")+" to "+(q.get("label")||"the exam").slice(0,40);})();</script></body></html>
`;

// ---------- "notes → study material" landing pages ----------
export const LANDINGS = [
  {
    slug: "pdf-to-flashcards", name: "PDF to flashcards", line: "Upload a lecture PDF, get checked flashcards.",
    title: "PDF to Flashcards: Free, No Sign-Up, Checked Against Notes",
    description: `Turn a PDF into flashcards, no sign-up: each card is matched to the line of your notes it came from. Free plan: ${FREE.flashcards} flashcard sets; Pro for more.`, how: "How do I turn a PDF into flashcards?",
    h1: "Turn a PDF into flashcards, checked against your notes", cta: ["/app.html#/new", "Upload a PDF"],
    answer: "Choose a PDF of your lecture notes or slides below and Gradify turns it into flashcards in about a minute, free and with no sign-up. Every card links to the exact line in your notes it came from, and any card that doesn't fully match is marked <em>to check</em>.",
    updated: "2026-12-05",
    tool: { label: "Choose a PDF or drop it here", accept: ".pdf,.pptx,.txt,.md,application/pdf,text/plain", hint: "A PDF with selectable text, .txt or .md · one lecture or topic works best", button: "Make my flashcards" },
    // real output: the app's on-device extractor (kit/notes/engine.js) run on its sample notes (kit/notes/studio.js
    // SAMPLE), 5 Dec 2026: 19 cards from 13 lines, all matched to a line. Re-run if the extractor changes.
    example: {
      notes: ["cardiac output (CO) equals stroke volume multiplied by heart rate (HR)", "S1 (first heart sound) is caused by closure of the mitral + tricuspid valves", "preload = how much the ventricles stretch before they contract"],
      cards: [
        ["What does cardiac output (CO) equal?", "Stroke volume multiplied by heart rate.", "cardiac output (CO) equals stroke volume multiplied by heart rate (HR)"],
        ["Stroke volume (SV) doubles but heart rate (HR) halves. What happens to cardiac output?", "It stays the same. Cardiac output = stroke volume × heart rate, and doubling one factor while halving the other leaves the product unchanged.", "cardiac output (CO) equals stroke volume multiplied by heart rate (HR)"],
        ["What causes the first heart sound (S1)?", "Caused by closure of the mitral and tricuspid valves.", "S1 (first heart sound) is caused by closure of the mitral and tricuspid valves"],
        ["What is preload?", "How much the ventricles stretch before they contract.", "preload = how much the ventricles stretch before they contract"],
      ],
      note: "Made on this device from Gradify's sample lecture notes on the cardiac cycle: 19 cards from 13 lines, every one matched to a line in the notes.",
    },
    steps: [["Upload your PDF", "Drop in a PDF with selectable text (most lecture slides and typed notes), a .txt or .md file, or paste your notes."], ["Get flashcards and a mind map", "Gradify picks out definitions, processes, causes and key facts, and writes question-and-answer cards, plus a mind map of the topic."], ["Check every card", "Each card shows the line it came from. Edit, regenerate or delete any card marked to check."], ["Revise at the right time", "Rate each card as you go and spaced repetition brings it back just before you'd forget, paced to your exam date."]],
    why: "Generic AI tools can invent facts that aren't in your course. Gradify's cards come only from what you uploaded, and you can see the evidence for each one, so you revise what your lecturer actually taught.",
    faq: [["Can I turn a PDF into flashcards for free, without signing up?", "Yes. Making and revising flashcards from a PDF is free and needs no account: the cards are kept on the device you made them on. If you want them on every device, Gradify asks you to create a free account, which needs no card."], ["How many flashcard sets can I make free?", `The free plan includes ${FREE.flashcards} flashcard sets, with spaced repetition. <a href="/pricing.html">Gradify Pro</a> is for more.`], ["Will the flashcards match my exam board?", "They come only from what you upload, so they follow your own notes, revision guide pages or specification. Gradify doesn't check them against an exam board's specification, so use your board's specification to check you've covered everything."], ["Is my PDF uploaded anywhere?", "Without an account, your PDF is read and turned into cards in your browser, on your device. When you're signed in to a Gradify account, your notes are sent to Gradify's servers to make the pack."], ["Does it work with scanned PDFs or handwriting?", "PDFs need selectable text. For handwriting or photos, use Handwriting to text in Gradify's tools first."], ["Can I export to Anki?", "Your cards and packs can be downloaded from your account. See the <a href=\"/compare/gradify-vs-anki/\">Gradify vs Anki</a> page for how the two fit together."]],
  },
  {
    slug: "notes-to-flashcards", name: "Notes to flashcards", line: "Paste any notes, get flashcards checked against them.", updated: "2026-12-06",
    title: "Notes to Flashcards: Free Converter, No Sign-Up",
    description: `Paste notes or upload a file and get flashcards, no sign-up: each card matched to the line it came from. Free plan: ${FREE.flashcards} flashcard sets; Pro for more.`, how: "How do I turn my notes into flashcards?",
    h1: "Turn your notes into flashcards", cta: ["/app.html#/new", "Paste my notes"],
    answer: "Paste your notes below, typed, copied from Notion, Google Docs or OneNote, or in your own shorthand, and Gradify turns them into flashcards in about a minute, free and with no sign-up. Every card shows the line of your notes it came from, so you can check it.",
    tool: { pasteFirst: true, label: "Or choose a file", accept: ".pdf,.pptx,.txt,.md,application/pdf,text/plain", hint: "PDF, PowerPoint (.pptx), .txt or .md", button: "Make my flashcards", placeholder: "Paste your notes here: full sentences, “term: definition” lines, bullet points or shorthand" },
    // real output: kit/notes/engine.js on the device, 6 Dec 2026, from these six lines: 5 cards, all matched to a line
    example: {
      head: "Six lines of typed notes",
      notes: ["Photosynthesis - lecture 2", "photosynthesis = process by which plants make glucose from carbon dioxide and water using light energy", "chlorophyll is the green pigment that absorbs light", "the light-dependent reactions happen in the thylakoid membranes", "the Calvin cycle happens in the stroma", "limiting factor = the factor in shortest supply that limits the rate of a reaction"],
      cards: [
        ["What is photosynthesis?", "Process by which plants make glucose from carbon dioxide and water using light energy.", "photosynthesis = process by which plants make glucose from carbon dioxide and water using light energy"],
        ["What is chlorophyll?", "Green pigment that absorbs light.", "chlorophyll is the green pigment that absorbs light"],
        ["The _____ cycle happens in the stroma.", "Calvin", "the Calvin cycle happens in the stroma"],
      ],
      note: "Made on this device from the six lines shown: 5 cards (3 shown), every one matched to a line. Shorthand like “=” works; a heading alone doesn't become a card.",
    },
    steps: [["Paste your notes", "Copy them from wherever they live: a document, Notion, OneNote, an email to yourself. Or choose a PDF, PowerPoint or text file."], ["Get flashcards", "Gradify picks out definitions, processes, causes and key facts, and writes question-and-answer and fill-the-gap cards."], ["Check every card", "Each card shows the line it came from. Edit or delete any card marked to check."], ["Revise at the right time", "Rate each card as you go and spaced repetition brings it back just before you'd forget, paced to your exam date."]],
    why: "Writing flashcards by hand takes longer than learning from them. Gradify does the writing, but only from your own words, so the cards follow what your teacher or lecturer actually covered, and you can see the evidence for each one. Notes in full sentences or “term: definition” lines give the best cards.",
    faq: [["What notes work best?", "Notes in full sentences, or as “term: definition” or “term = definition” lines, one topic or lecture at a time. Very short fragments and headings on their own don't make cards."], ["Can I turn handwritten notes into flashcards?", "Yes, in two steps: use <a href=\"/features/handwriting-to-text/\">Handwriting to text</a> to turn a photo or tablet writing into text on your device, then paste that text here."], ["Can I use notes from Notion, Google Docs or OneNote?", "Yes: copy and paste them, or export them as PDF, .txt or .md and choose the file."], ["Is it free without signing up?", `Yes. Making and revising flashcards needs no account, and the cards are kept on the device you made them on. To keep them on every device, Gradify asks you to create a free account (no card). The free plan includes ${FREE.flashcards} flashcard sets.`], ["Are my notes uploaded anywhere?", "Without an account, your notes are turned into cards in your browser, on your device. When you're signed in to a Gradify account, they're sent to Gradify's servers to make the pack."]],
  },
  {
    slug: "powerpoint-to-flashcards", name: "PowerPoint to flashcards", line: "Lecture slides and speaker notes into flashcards.", updated: "2026-12-06",
    title: "PowerPoint to Flashcards: Free, From Your Slides",
    description: `Turn PowerPoint (.pptx) slides and speaker notes into flashcards, read on your device, no sign-up. Free plan: ${FREE.flashcards} flashcard sets; Pro for more.`, how: "How do I turn PowerPoint slides into flashcards?",
    h1: "Turn PowerPoint slides into flashcards", cta: ["/app.html#/new", "Choose a PowerPoint"],
    answer: "Choose a PowerPoint file (.pptx) below and Gradify reads the text on every slide, and the speaker notes, in your browser, then turns it into flashcards in about a minute. It's free, there's no sign-up, and every card shows the line of the slide it came from.",
    tool: { label: "Choose a PowerPoint or drop it here", accept: ".pptx,.pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf", hint: "A .pptx file (from PowerPoint, Google Slides or Keynote) or a PDF of the slides", button: "Make my flashcards" },
    // real output: kit/notes/pptx.js then kit/notes/engine.js on the device, 6 Dec 2026, from a three-slide sample deck
    // (tests/fixtures/cell-cycle-sample.pptx): 11 cards, all matched, one of them from the speaker notes
    example: {
      head: "Three slides on the cell cycle",
      notes: ["Slide 1 · The cell cycle is the series of stages a cell goes through to divide into two daughter cells", "Slide 1 · Mitosis is the division of the nucleus into two identical nuclei", "Slide 3 · Cytokinesis is the division of the cytoplasm to form two cells", "Speaker notes, slide 3 · Cytokinesis usually overlaps with telophase."],
      cards: [
        ["What is the cell cycle?", "Series of stages a cell goes through to divide into two daughter cells.", "The cell cycle is the series of stages a cell goes through to divide into two daughter cells"],
        ["Explain the difference between mitosis and cytokinesis.", "Mitosis is the division of the nucleus into two identical nuclei, whereas cytokinesis is the division of the cytoplasm to form two cells.", "Mitosis is the division of the nucleus into two identical nuclei"],
        ["Cytokinesis usually overlaps with _____.", "telophase", "Cytokinesis usually overlaps with telophase"],
      ],
      note: "Made on this device from a three-slide sample presentation: 11 cards (3 shown), every one matched to a line on a slide or in the speaker notes.",
    },
    steps: [["Choose your slides", "A .pptx from PowerPoint, or from Google Slides (File › Download › Microsoft PowerPoint) or Keynote (File › Export To › PowerPoint). A PDF of the slides works too."], ["Gradify reads every slide", "The text on each slide, in the order you present them, and the speaker notes underneath."], ["Get flashcards", "Definitions, stages, causes and key facts become question-and-answer and fill-the-gap cards, each showing the line it came from."], ["Revise at the right time", "Spaced repetition brings each card back just before you'd forget it, paced to your exam date."]],
    why: "Lecture slides are where most of a course's key terms first appear, and they're easy to scroll past and hard to remember. Turning them into questions you answer from memory is <a href=\"/glossary/active-recall/\">active recall</a>. Slides written as single words or pictures give fewer cards: add a line of speaker notes, or paste your own notes alongside.",
    faq: [["Does it read the speaker notes?", "Yes. The text under each slide in the notes pane is read with that slide, and often makes the best cards."], ["Can I use Google Slides or Keynote?", "Yes. In Google Slides choose File › Download › Microsoft PowerPoint (.pptx); in Keynote, File › Export To › PowerPoint. Then choose that file here."], ["What about old .ppt files?", "Older .ppt files can't be read on your device. Open the file in PowerPoint and save it as .pptx or PDF first."], ["Does it read text in pictures and diagrams?", "No. Only text typed on the slides and in the speaker notes is read. Text inside images isn't."], ["Is my presentation uploaded anywhere?", "Without an account, the file is read and turned into cards in your browser, on your device. When you're signed in to a Gradify account, the text is sent to Gradify's servers to make the pack."], ["Is it free?", `Yes, with no sign-up. The free plan includes ${FREE.flashcards} flashcard sets; a free account (no card) keeps them on every device.`]],
  },
  {
    slug: "study-guide-maker", name: "Study guide maker", line: "Key terms by topic, a mind map and flashcards from your notes.", updated: "2026-12-06",
    title: "Study Guide Maker: Free Study Guide From Your Notes",
    description: `Paste notes or upload a PDF or PowerPoint for a study guide: key terms by topic, a memory hook, a mind map and flashcards. Free plan: ${FREE.tool} uses.`, how: "How do I make a study guide from my notes?",
    h1: "Make a study guide from your notes", cta: ["/app.html#/tools/convert", "Open the study guide maker"],
    answer: "Paste your notes or choose a file below and Gradify makes a study guide from them: key terms and definitions grouped by topic, with a memory hook, plus a mind map and flashcards from the same notes. Free, in your browser, with no sign-up.",
    tool: { pasteFirst: true, label: "Or choose a file", accept: ".pdf,.pptx,.txt,.md,application/pdf,text/plain", hint: "PDF, PowerPoint (.pptx), .txt or .md", button: "Make my study guide", placeholder: "Paste the notes for one topic or lecture" },
    // real output: kit/tools/convert.js (packOf, cheatsheetOf) on the device, 6 Dec 2026, from these lines
    example: {
      kind: "sheet",
      head: "Five lines of notes",
      notes: ["photosynthesis = process by which plants make glucose from carbon dioxide and water using light energy", "chlorophyll is the green pigment that absorbs light", "the light-dependent reactions happen in the thylakoid membranes", "the Calvin cycle happens in the stroma", "limiting factor = the factor in shortest supply that limits the rate of a reaction"],
      tiles: [
        { name: "Key terms", hook: "PCL", items: [["Photosynthesis", "process by which plants make glucose from carbon dioxide and water using light energy"], ["Chlorophyll", "green pigment that absorbs light"], ["Limiting factor", "the factor in shortest supply that limits the rate of a reaction"]] },
        { name: "Other points", items: [[null, "The light-dependent reactions happen in the thylakoid membranes."], [null, "The Calvin cycle happens in the stroma."]] },
      ],
      note: "The study guide sheet Gradify made on this device from the five lines shown, with a mind map and flashcards from the same notes alongside it.",
    },
    steps: [["Paste or choose your notes", "One topic or lecture at a time works best: typed notes, a PDF or a PowerPoint."], ["Get the guide", "Key terms and definitions grouped by topic, a first-letter memory hook for each topic, and the other points to know, on one printable sheet."], ["See how it connects", "A mind map of the same notes, with the title in the middle and a branch per topic."], ["Test yourself", "Flashcards from the same notes, so you revise by recalling, not re-reading."]],
    why: "A study guide is most useful when it's short, sorted by topic and in words you recognise. Gradify sorts your notes for you without adding anything, so nothing in the guide is made up, then gives you flashcards to test yourself on it. For a single condensed page, see <a href=\"/notes-to-cheat-sheet/\">Notes to cheat sheet</a>.",
    faq: [["What's in the study guide?", "A sheet of key terms and definitions grouped by topic, a first-letter memory hook per topic, the other points from your notes, a mind map, and flashcards. Everything comes from your own notes."], ["Can I print it?", "Yes. The study guide sheet has a Print button, and the mind map downloads as an image."], ["Is it free without signing up?", `Yes. The notes converter works in your browser with no account. On the free plan it can be used ${FREE.tool} times; <a href="/pricing.html">Gradify Pro</a> is for more.`], ["Are my notes uploaded?", "No. The study guide maker runs in your browser, so your notes stay on your device."]],
  },
  {
    slug: "lecture-notes-to-mind-map", name: "Lecture notes to mind map", line: "Paste your notes, get a mind map you can edit.",
    title: "Lecture Notes to Mind Map: Free Mind Map Maker",
    description: `Paste lecture notes or upload a PDF for an editable mind map of the topic, exportable as PNG or SVG. No sign-up; the free plan includes ${FREE.tool} uses.`, how: "How do I turn lecture notes into a mind map?",
    h1: "Turn lecture notes into a mind map", cta: ["/app.html#/tools/convert", "Make a mind map"],
    answer: "Paste your lecture notes or upload a PDF and Gradify draws a mind map of the topic: the big ideas in the middle, with processes, concepts and examples branching out. It's free, and you can drag, rename and add ideas, then export it as a PNG or SVG.",
    steps: [["Bring your notes", "Paste notes in any format, or upload a PDF."], ["Get the map", "Gradify groups your facts into the handful of topics a teacher would recognise, each on its own branch."], ["Make it yours", "Drag ideas, rename them (double-click), add a branch (Tab) or a sibling (Enter)."], ["Export or revise", "Download a 4K PNG or SVG, or turn the same notes into flashcards."]],
    why: "A mind map shows how ideas connect, which is what exam questions on processes and causes test. Drawing it from your own notes keeps it to your syllabus. See <a href=\"/glossary/dual-coding/\">dual coding</a> for why words plus a picture help.",
    faq: [["Is the mind map maker free?", `Yes, with no sign-up. On the free plan the notes converter can be used ${FREE.tool} times; <a href=\"/pricing.html\">Gradify Pro</a> is for more.`], ["Can I edit the mind map?", "Yes: move, rename, add and delete ideas, then export as PNG, SVG or Markdown."]],
  },
  {
    slug: "notes-to-cheat-sheet", name: "Notes to cheat sheet", line: "Condense your notes into a one-page revision sheet.",
    title: "Notes to Cheat Sheet: Free One-Page Revision Sheet",
    description: `Paste notes for a one-page revision sheet, or a key-terms sheet with blank definitions to test yourself. Printable, no sign-up; free plan: ${FREE.tool} uses.`, how: "How do I make a one-page revision sheet?",
    h1: "Turn your notes into a one-page revision sheet", cta: ["/app.html#/tools/convert", "Make a revision sheet"],
    answer: "Paste your notes and Gradify condenses them into a one-page cheat sheet of the key facts, grouped by topic. You can also print a key-terms sheet with the definitions left blank, so you can test yourself instead of re-reading.",
    steps: [["Paste your notes", "Any format: lecture notes, textbook summaries, your own shorthand."], ["Get the sheet", "The key facts are grouped under topic headings, on one page."], ["Print a test version", "A key-terms sheet with blank definitions turns the sheet into a quiz."], ["Revise from it", "Make flashcards from the same notes and let spaced repetition pace them."]],
    why: "Condensing notes forces you to decide what matters, and a blank-definitions sheet turns reading into <a href=\"/glossary/active-recall/\">active recall</a>. Use it for checking your own understanding. Follow your exam's rules on what you may bring in.",
    faq: [["How do I make a good revision sheet?", "Keep to one page per topic, group facts under headings, write definitions in your own words, and test yourself by covering the answers."]],
  },
];

// the tool itself, on the page: the file or notes go straight into the app (assets/handoff-drop.js, kit/data/handoff.js).
// The first result is never gated, and the wording says plainly when an account would be asked for.
const exEsc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function handoffForm(l) {
  const t = l.tool;
  const drop = `<label class="hd-drop${t.pasteFirst ? " hd-drop-small" : ""}"><input type="file" accept="${t.accept}"><b>${t.label}</b><em>${t.hint}</em></label>`;
  const paste = `<label class="sr-only" for="hd-text">${t.pasteFirst ? "Your notes" : "Or paste your notes"}</label><textarea id="hd-text" rows="${t.pasteFirst ? 5 : 2}" placeholder="${t.placeholder || "…or paste your notes here"}"></textarea>`;
  // the converter has no sample of its own: "Try it with sample notes" hands it this page's worked example
  const sample = l.cta[0].includes("convert") && l.example ? ` data-sample-text="${exEsc(l.example.notes.join("\n"))}"` : "";
  return `<form class="hd" data-handoff="${l.slug}" data-target="${l.cta[0]}"${sample}>
      ${t.pasteFirst ? paste + drop : drop + paste}
      <div class="hd-row"><button class="btn btn-primary lg" type="submit"><span>${t.button}</span></button><button type="button" class="btn btn-ghost lg" data-sample><span>Try it with sample notes</span></button></div>
      <p class="hd-fine">${l.cta[0].includes("convert") ? "Free, with no sign-up: it runs in your browser and your notes stay on your device." : "Free, with no sign-up to make and revise your cards: they're kept on this device. To keep them on every device, Gradify asks you to create a free account (no card). Nothing is charged unless you choose a paid plan."}</p>
      <p class="hd-status" data-status aria-live="polite"></p>
    </form>`;
}
function workedExample(ex) {
  const left = `<div><b>${exEsc(ex.head || "Three lines of lecture notes")}</b><ul class="hd-notes">${ex.notes.map((n) => `<li>${exEsc(n)}</li>`).join("")}</ul></div>`;
  const right = ex.kind === "sheet"
    ? `<div><b>The study guide Gradify made</b>${ex.tiles.map((t) => `<div class="hd-tile"><p class="hd-q">${exEsc(t.name)}${t.hook ? ` <span class="hd-hook">memory hook: ${exEsc(t.hook)}</span>` : ""}</p><ul>${t.items.map(([term, text]) => `<li>${term ? `<b>${exEsc(term)}</b>: ` : ""}${exEsc(text)}</li>`).join("")}</ul></div>`).join("")}</div>`
    : `<div><b>The flashcards Gradify made</b><ol class="hd-cards">${ex.cards.map(([q, a, src]) => `<li><p class="hd-q">${exEsc(q)}</p><p class="hd-a">${exEsc(a)}</p><p class="hd-src">From your notes: “${exEsc(src)}”</p></li>`).join("")}</ol></div>`;
  return `<h2>A worked example</h2><div class="hd-ex">${left}${right}</div><p class="hd-note">${exEsc(ex.note)}</p>`;
}

export function landingPages() {
  return LANDINGS.map((l) => {
    const f = faq(l.faq);
    return {
      path: `${l.slug}/index.html`, title: l.title, description: l.description, crumbs: [["Free study tools", "tools/"], [l.name, `${l.slug}/`]], updated: l.updated || "2026-11-23",
      schema: [{ ...APP(`Gradify ${l.name}`), url: `https://getgradify.com/${l.slug}/` }, { "@type": "HowTo", name: l.h1, step: l.steps.map(([n, t], i) => ({ "@type": "HowToStep", position: i + 1, name: n, text: t })) }, f.schema],
      body: `<h1>${l.h1}</h1><p class="answer">${l.answer}</p>
    ${l.tool ? handoffForm(l) : `<p><a class="btn btn-primary lg" href="${l.cta[0]}"><span>${l.cta[1]}</span> <span aria-hidden="true">→</span></a> <small>Free · no account needed to try it</small></p>`}
    ${l.example ? workedExample(l.example) : ""}
    <h2>${l.how || "How it works"}</h2><ol>${l.steps.map(([n, t]) => `<li><b>${n}.</b> ${t}</li>`).join("")}</ol>
    <h2>Before and after</h2><div class="before-after"><div><b>Before</b><ul><li>60 pages of lecture PDFs</li><li>AI summaries you can't check</li><li>Re-reading and highlighting</li></ul></div><div><b>After</b><ul><li>Flashcards, each linked to the line it came from</li><li>A mind map of the topic</li><li>A 60-second recall drill and reviews timed to your exam</li></ul></div></div>
    <h2>Why it's different</h2><p>${l.why}</p>
    <h2>Use it for GCSE, A level, degree or SQE notes</h2><p>Works with notes from any course: GCSE, A level, IB and university modules, from first-year biochemistry to postgraduate law. The cards come only from what you bring, so they follow your course. Gradify also has free courses in 30+ subjects if you want ready-made lessons: <a href="/explore.html">explore them</a>.</p>
    <p>Find your course: <a href="/gcse/">GCSE subjects</a> · <a href="/a-level/">A level subjects</a> · <a href="/exam-boards/">exam boards and qualifications</a> · <a href="/lawgradify/sqe/">the SQE explained</a></p>
    <h2>What's free</h2><p>${l.cta[0].includes("convert") ? `Free plan: the notes converter ${FREE.tool} times in all; Gradify Pro ${PRO_PRICE} for no limits` : FREE_CELL}. See <a href="/pricing.html">pricing</a>, or how Gradify <a href="/compare/">compares with other study apps</a>.</p>
    ${f.html}${related("Also useful", LANDINGS.filter((x) => x.slug !== l.slug).map((x) => [`${x.slug}/`, x.name, x.line]).concat([["tools/bookmarklet/", "Send to Gradify bookmarklet", "Highlight text on any web page and make flashcards from it"], ["guides/active-recall/", "The complete guide to active recall", "How to revise from the cards you make"]]))}`,
      cta: false,
    };
  });
}
