// Workstream 10: US AP and test prep (US English).
//   ap/                         the six AP courses Gradify maps, with 2027 dates
//   ap/<course>/                units and weightings, exam format, Gradify topics per unit, a study plan
//   ap/physics-1/equations/     the AP Physics 1 equations grouped by unit, explained (official sheet linked)
//   ap/statistics/formulas/     the AP Statistics formulas, explained (official sheet linked)
//   ap/score-calculator/        weighted composite estimate from College Board's published section weights
//   test-prep/<test>/           how to study for the SAT, ACT, MCAT, TEAS and NCLEX, from the test owners' pages
// Course and exam facts: data/subjects/ap-2027.json (College Board pages, checked 7 December 2026).
import { learnCta } from "./ws6.mjs";
import { readFileSync } from "node:fs";
import { faq, esc, ORG, related } from "./shell.mjs";

const UPDATED = "2026-12-08", LANG = "en-US";
export const AP = JSON.parse(readFileSync(new URL("../../data/subjects/ap-2027.json", import.meta.url), "utf8"));
const article = (headline, description) => ({ "@type": "Article", headline, description, author: ORG, publisher: ORG, dateModified: UPDATED, inLanguage: LANG });
const usDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
/** the exam countdown, opened with this exam's date and name (assets/study-tools.js reads ?date and ?label) */
export const countdownLink = (iso, label) => `/tools/exam-countdown/?date=${iso}&label=${encodeURIComponent(label)}`;
const wrap = (label, inner) => `<div class="table-wrap" role="region" aria-label="${esc(label)}" tabindex="0">${inner}</div>`;
const topicTitle = (s, u) => { try { return readFileSync(new URL(`../../topics/${s}/${u}/index.html`, import.meta.url), "utf8").match(/<h1[^>]*>([^<]*)/)[1].replace(/: revision notes$/, ""); } catch { return null; } };

// slug → College Board key, and Gradify topics for each unit (only clear matches; [] where nothing fits yet)
export const COURSES = {
  biology: { key: "ap-biology", map: [["biology/u03"], ["biology/u02"], ["biology/u03"], ["biology/u05"], ["biology/u04"], ["biology/u04", "biology/u12"], ["biology/u06"], ["biology/u11"]],
    tips: ["Practice the free-response question types, especially the long questions on experimental design and data analysis: half the score is free response.", "Learn to read graphs and data tables fast; many multiple-choice questions are built on a figure.", "Explain processes as cause and effect (signal → receptor → response), not as lists of terms."] },
  chemistry: { key: "ap-chemistry", map: [["chemistry/u02"], ["chemistry/u04"], ["chemistry/u05"], [], ["chemistry/u07"], ["chemistry/u06"], ["chemistry/u08"], ["chemistry/u09"], ["chemistry/u06", "chemistry/u10"]],
    tips: ["Drill calculations until they're automatic: moles, equilibrium, pH and thermodynamics come up every year.", "Unit 3 (substances and mixtures) carries the most weight; give it the most time.", "In free response, show the setup with units; justify answers with particle-level reasoning."] },
  "physics-1": { key: "ap-physics-1-algebra-based", map: [["physics/u04"], ["physics/u04"], ["physics/u04"], ["physics/u04"], ["physics/u05"], ["physics/u05"], ["physics/u06"], ["physics/u08"]],
    tips: ["Draw a free-body or energy diagram before writing any equation.", "Practice explaining in words: free-response questions ask you to justify and to compare, not just calculate.", "Know the equation sheet well enough to find any equation in seconds."], formulas: "ap/physics-1/equations/" },
  "calculus-ab": { key: "ap-calculus-ab", map: [["maths/u07"], ["maths/u07"], ["maths/u07"], ["maths/u07"], ["maths/u07"], ["maths/u07"], ["maths/u07", "maths/u10"], ["maths/u07"]],
    tips: ["Practice the non-calculator parts under time pressure: they're 35% and 33.3% of the score.", "For free response, write the setup (the integral or derivative) before computing, and justify conclusions with a named theorem or test.", "Learn derivative and integral rules cold; there is no formula sheet for AP Calculus."] },
  statistics: { key: "ap-statistics", map: [["maths/u13"], ["maths/u12"], ["maths/u13"], ["maths/u13"], ["maths/u13"]],
    tips: ["Write conclusions in context: name the parameter, the population and the significance level.", "Check and state conditions (random, 10%, large counts or normal) every time you do inference.", "Use your graphing calculator for the arithmetic and spend your time on interpretation."], formulas: "ap/statistics/formulas/" },
  psychology: { key: "ap-psychology", map: [["psychology/u02"], ["psychology/u03"], ["psychology/u05", "psychology/u04"], ["psychology/u06", "psychology/u07"], ["psychology/u08", "psychology/u13"]],
    tips: ["Practice the two free-response types, the Article Analysis Question and the Evidence-Based Question, with past prompts.", "Learn research methods well: you're asked to evaluate study designs throughout.", "Apply each concept to a new example; definitions alone won't earn the points."] },
};

function coursePage(slug) {
  const c = COURSES[slug], d = AP.courses[c.key], name = d.name, short = name.replace(/: Algebra-Based$/, "");
  const hasW = d.units.some((u) => u[2]);
  const rows = d.units.map((u, i) => {
    const links = (c.map[i] || []).map((p) => { const [s, uu] = p.split("/"), t = topicTitle(s, uu); return t ? `<a href="/topics/${p}/">${esc(t)}</a>` : ""; }).filter(Boolean);
    return `<tr><th scope="row">Unit ${u[0]}: ${esc(u[1])}</th>${hasW ? `<td>${esc(u[2] || "")}</td>` : ""}<td>${u[3].map(esc).join("; ")}</td><td>${links.join("<br>") || "Not yet covered"}</td></tr>`;
  }).join("");
  const unitTable = wrap(`${short} units`, `<table><thead><tr><th scope="col">Unit</th>${hasW ? '<th scope="col">Exam weighting</th>' : ""}<th scope="col">Topics may include</th><th scope="col">Study it on Gradify</th></tr></thead><tbody>${rows}</tbody></table>`);
  const secRows = d.sections.map(([s, q, t, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(q.toLowerCase())}</td><td>${esc(t)}</td><td>${esc(p.replace(" of Score", ""))}</td></tr>`).join("");
  const examTable = wrap(`${short} exam format`, `<table><thead><tr><th scope="col">Section</th><th scope="col">Questions</th><th scope="col">Time</th><th scope="col">Share of score</th></tr></thead><tbody>${secRows}</tbody></table>`);
  const parts = d.parts.length ? `<ul>${d.parts.map((p) => `<li>${esc(p.replace(" | ", ": "))}</li>`).join("")}</ul>` : "";
  const f = faq([
    [`When is the ${short} exam in 2027?`, `${usDate(d.date)}. AP Exams run over two weeks, May 3–7 and May 10–14, 2027; your AP coordinator confirms the time and place.`],
    [`How long is the ${short} exam?`, `${d.duration.replace("hrs", " hours").replace("hr", " hour").replace("mins", " minutes")} in total. ${d.format.replace(/^This is/, "It's")}`],
    [`What score do I need on ${short}?`, "AP scores run from 1 to 5. Many colleges give credit for a 3 or higher, but each sets its own policy, so check the colleges you're applying to. College Board doesn't publish the raw score needed for each grade, and it varies from year to year."],
  ]);
  const body = `<h1>${esc(name)}: units, exam format and study plan</h1>
    <p class="answer">The ${esc(name)} exam is on <b>${usDate(d.date)}</b>. It's ${esc(d.duration.replace("hrs", " hours").replace("hr", " hour").replace("mins", " minutes"))} long with ${d.sections.length} sections${d.sections.every((s) => s[3] === "50% of Score") ? ", each worth half the score" : ""}. Below are College Board's ${d.units.length} units${hasW ? " with their exam weightings" : ""}, the matching Gradify topics, and how to study.</p>
    <h2>The ${d.units.length} units</h2>${unitTable}
    ${hasW ? "" : `<p>College Board's course page doesn't list a weighting for each unit of this course. See the <a href="${d.url}" rel="noopener">course and exam description</a> for details.</p>`}
    <h2>The exam</h2>${examTable}${parts}<p>${esc(d.format)}</p>
    ${c.formulas ? `<p><b><a href="/${c.formulas}">${esc(short)} ${slug === "statistics" ? "formulas" : "equations"}, explained</a></b>: what's on the reference sheet and how to use it.</p>` : ""}
    <h2>How to study for ${esc(short)}</h2>
    <ol>${c.tips.map((t) => `<li>${esc(t)}</li>`).join("")}<li>Do past free-response questions from <a href="https://apcentral.collegeboard.org/" rel="noopener">AP Central</a> and score them with the scoring guidelines.</li><li>Use spaced, active recall for the content: <a href="/pdf-to-flashcards/">turn your notes into flashcards</a> and review a little every day.</li></ol>
    <h2>A study plan from March</h2>
    <ol><li><b>March:</b> list every unit and rate each red, amber or green. Fix the reds first, one unit a week, ending each session with questions.</li><li><b>April:</b> mixed multiple-choice sets across all units, plus two free-response questions a week, timed.</li><li><b>Final two weeks:</b> one full practice exam under timed conditions, then spend as long on the corrections as on the exam.</li></ol>
    <p>Estimate where you are with the <a href="/ap/score-calculator/">AP score calculator</a>.</p>
    ${f.html}
    <h2>Sources</h2><p><a href="${d.url}" rel="noopener">College Board: ${esc(name)} course page</a> · <a href="${d.exam_url}" rel="noopener">exam page</a> · <a href="https://apstudents.collegeboard.org/exam-dates" rel="noopener">2027 AP Exam schedule</a>. Checked December 7, 2026. AP is a trademark of College Board, which isn't affiliated with Gradify.</p>
    <p class="hub-back"><a href="/ap/">← All AP courses</a></p>`;
  return { path: `ap/${slug}/index.html`, lang: LANG, updated: UPDATED, body, crumbs: [["AP", "ap/"], [short, `ap/${slug}/`]],
    title: `${short}: Units, Exam Format and Study Plan (2027)`.length <= 60 ? `${short}: Units, Exam Format and Study Plan (2027)` : `${short}: Units, Exam and Study Plan (2027)`,
    description: `${name} for 2027: every unit${hasW ? " with its exam weighting" : ""}, the exam format and date (${usDate(d.date).replace(/^\w+, /, "")}), and how to study.`,
    cta: { title: `Count down to the ${short} exam`, why: `The 2027 exam is on ${usDate(d.date)}. See how many days and real study hours you have left, then share them across the units above.`,
      actions: [{ label: "Start the countdown", icon: "clock", href: countdownLink(d.date, short) }, { label: "Turn your notes into flashcards", icon: "upload", href: "/app.html#/new", soft: true }] },
    schema: [article(`${name} units and exam`, `Units, exam format and study plan for ${name}.`), f.schema] };
}

// ---------- formula pages ----------
export const PHYS1 = [
  ["Kinematics (Unit 1)", [["v<sub>x</sub> = v<sub>x0</sub> + a<sub>x</sub>t", "Velocity after time t at constant acceleration."], ["x = x<sub>0</sub> + v<sub>x0</sub>t + ½a<sub>x</sub>t²", "Position after time t at constant acceleration."], ["v<sub>x</sub>² = v<sub>x0</sub>² + 2a<sub>x</sub>(x − x<sub>0</sub>)", "Links speed and displacement when you don't know the time."]]],
  ["Forces (Unit 2)", [["x<sub>cm</sub> = Σm<sub>i</sub>x<sub>i</sub> ÷ Σm<sub>i</sub>", "Center of mass of a system."], ["a<sub>sys</sub> = ΣF ÷ m<sub>sys</sub> = F<sub>net</sub> ÷ m<sub>sys</sub>", "Newton's second law for a system."], ["|F<sub>g</sub>| = Gm<sub>1</sub>m<sub>2</sub> ÷ r²", "Gravitational force between two masses."], ["|F<sub>f</sub>| ≤ |μF<sub>N</sub>|", "Friction: equal to μF<sub>N</sub> when sliding, up to it when static."], ["F<sub>s</sub> = −kΔx", "Spring force (Hooke's law); the minus sign means it opposes the displacement."], ["a<sub>c</sub> = v² ÷ r", "Centripetal acceleration in circular motion."]]],
  ["Work, energy and power (Unit 3)", [["K = ½mv²", "Translational kinetic energy."], ["W = F<sub>∥</sub>d = Fd cos θ", "Work done by a constant force."], ["ΔK = ΣW<sub>i</sub>", "Work–energy theorem: net work changes kinetic energy."], ["U<sub>s</sub> = ½k(Δx)²", "Elastic potential energy in a spring."], ["U<sub>G</sub> = −Gm<sub>1</sub>m<sub>2</sub> ÷ r", "Gravitational potential energy of two masses."], ["ΔU<sub>g</sub> = mgΔy", "Change in gravitational potential energy near Earth's surface."], ["P<sub>avg</sub> = W ÷ Δt = ΔE ÷ Δt; P<sub>inst</sub> = F<sub>∥</sub>v = Fv cos θ", "Average and instantaneous power."]]],
  ["Momentum (Unit 4)", [["p = mv", "Linear momentum."], ["F<sub>net</sub> = Δp ÷ Δt = mΔv ÷ Δt = ma", "Newton's second law in momentum form."], ["J = F<sub>avg</sub>Δt = Δp", "Impulse equals change in momentum."], ["v<sub>cm</sub> = Σp<sub>i</sub> ÷ Σm<sub>i</sub>", "Velocity of the center of mass."]]],
  ["Rotation (Units 5 and 6)", [["ω = ω<sub>0</sub> + αt; θ = θ<sub>0</sub> + ω<sub>0</sub>t + ½αt²; ω² = ω<sub>0</sub>² + 2α(θ − θ<sub>0</sub>)", "Rotational kinematics: the same shapes as the linear equations."], ["v = rω; a<sub>T</sub> = rα", "Linking linear and angular quantities."], ["τ = r<sub>⊥</sub>F = rF sin θ", "Torque."], ["I = Σm<sub>i</sub>r<sub>i</sub>²; I′ = I<sub>cm</sub> + Md²", "Rotational inertia and the parallel axis theorem."], ["α<sub>sys</sub> = Στ ÷ I<sub>sys</sub>", "Newton's second law for rotation."], ["K = ½Iω²; W = τΔθ", "Rotational kinetic energy and work done by a torque."], ["L = Iω; L = rmv sin θ; ΔL = τΔt", "Angular momentum and angular impulse."], ["Δx<sub>cm</sub> = rΔθ", "Rolling without slipping."]]],
  ["Oscillations (Unit 7)", [["T = 1 ÷ f", "Period and frequency."], ["T<sub>s</sub> = 2π√(m ÷ k)", "Period of a mass on a spring."], ["T<sub>p</sub> = 2π√(ℓ ÷ g)", "Period of a simple pendulum (small angles)."], ["x = A cos(2πft); x = A sin(2πft)", "Position in simple harmonic motion."]]],
  ["Fluids (Unit 8)", [["ρ = m ÷ V", "Density."], ["P = F<sub>⊥</sub> ÷ A", "Pressure."], ["P = P<sub>0</sub> + ρgh; P<sub>gauge</sub> = ρgh", "Pressure at depth, absolute and gauge."], ["F<sub>b</sub> = ρVg", "Buoyant force (Archimedes' principle)."], ["A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>", "Continuity: flow rate is constant in a filled pipe."], ["P<sub>1</sub> + ρgy<sub>1</sub> + ½ρv<sub>1</sub>² = P<sub>2</sub> + ρgy<sub>2</sub> + ½ρv<sub>2</sub>²", "Bernoulli's equation."]]],
];
export const STATS = [
  ["Descriptive statistics", [["x̄ = Σx<sub>i</sub> ÷ n", "Sample mean."], ["s = √[Σ(x<sub>i</sub> − x̄)² ÷ (n − 1)]", "Sample standard deviation (divide by n − 1)."], ["ŷ = a + bx", "Least-squares regression line: a is the intercept, b the slope."]]],
  ["Probability and distributions", [["P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "Addition rule."], ["P(A | B) = P(A ∩ B) ÷ P(B)", "Conditional probability."], ["μ<sub>X</sub> = Σx<sub>i</sub>P(x<sub>i</sub>); σ<sub>X</sub> = √[Σ(x<sub>i</sub> − μ<sub>X</sub>)²P(x<sub>i</sub>)]", "Mean and standard deviation of a discrete random variable."], ["P(X = x) = C(n, x) p<sup>x</sup>(1 − p)<sup>n−x</sup>; μ = np; σ = √[np(1 − p)]", "Binomial distribution."]]],
  ["Inference", [["(statistic − parameter) ÷ standard error of the statistic", "Standardized test statistic (z or t)."], ["statistic ± (critical value)(standard error of the statistic)", "Every confidence interval has this shape."], ["χ² = Σ (observed − expected)² ÷ expected", "Chi-square statistic."]]],
  ["Sampling distributions", [["μ<sub>p̂</sub> = p; σ<sub>p̂</sub> = √[p(1 − p) ÷ n]; SE<sub>p̂</sub> = √[p̂(1 − p̂) ÷ n]", "One proportion."], ["σ<sub>p̂1−p̂2</sub> = √[p<sub>1</sub>(1 − p<sub>1</sub>)/n<sub>1</sub> + p<sub>2</sub>(1 − p<sub>2</sub>)/n<sub>2</sub>]; pooled SE uses p̂<sub>c</sub> = (n<sub>1</sub>p̂<sub>1</sub> + n<sub>2</sub>p̂<sub>2</sub>) ÷ (n<sub>1</sub> + n<sub>2</sub>)", "Difference of two proportions; pool when the null says p<sub>1</sub> = p<sub>2</sub>."], ["μ<sub>x̄</sub> = μ; σ<sub>x̄</sub> = σ ÷ √n; SE<sub>x̄</sub> = s ÷ √n", "One mean."], ["σ<sub>x̄1−x̄2</sub> = √(σ<sub>1</sub>²/n<sub>1</sub> + σ<sub>2</sub>²/n<sub>2</sub>); SE = √(s<sub>1</sub>²/n<sub>1</sub> + s<sub>2</sub>²/n<sub>2</sub>)", "Difference of two means."]]],
];
function formulaPage(kind) {
  const isP = kind === "physics-1", groups = isP ? PHYS1 : STATS;
  const official = isP ? "https://apcentral.collegeboard.org/media/pdf/ap-physics-1-equations-sheet.pdf" : "https://apcentral.collegeboard.org/media/pdf/ap-statistics-formula-tables-sheet.pdf";
  const n = groups.reduce((a, g) => a + g[1].length, 0);
  const body = `<h1>AP ${isP ? "Physics 1 equations" : "Statistics formulas"}, explained</h1>
    <p class="answer">You get College Board's ${isP ? "equation sheet (with constants, prefixes and trig values)" : "formula sheet and tables (z, t and chi-square)"} in the exam, so you don't need to memorize these. What earns points is knowing which to use and what each symbol means. Here are the ${n} lines on the sheet, grouped ${isP ? "by unit" : "by topic"}, with a plain-English note on each.</p>
    ${groups.map(([h, rows]) => `<h2>${esc(h)}</h2><ul class="eq-list">${rows.map(([eq, note]) => `<li class="eq-card"><p class="eq-sym">${eq}</p><p>${esc(note)}</p></li>`).join("")}</ul>`).join("")}
    ${isP ? `<h2>Conventions on the sheet</h2><ul><li>Frames of reference are inertial unless stated.</li><li>Air resistance is negligible unless stated.</li><li>Springs and strings are ideal unless stated.</li><li>Fluids are ideal, and pipes are completely filled, unless stated.</li></ul><p>Constants given include G = 6.67 × 10<sup>−11</sup> N·m²/kg², g = 9.8 m/s² and 1 atm = 1.0 × 10<sup>5</sup> Pa.</p>` : `<p>Tables provided: standard normal probabilities (like our <a href="/reference/z-table/">z table</a>), t-distribution critical values and χ² critical values.</p>`}
    <h2>Source</h2><p><a href="${official}" rel="noopener">College Board: AP ${isP ? "Physics 1 equation sheet" : "Statistics formulas and tables"} (PDF)</a>, from <a href="https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/subject-specific/reference-information" rel="noopener">reference information for AP Exams</a>. Practice with the official sheet itself. Checked December 7, 2026.</p>
    ${related("Keep going", [[`ap/${kind}/`, `AP ${isP ? "Physics 1" : "Statistics"}: units and exam`, "Format, date and study plan"], ["ap/score-calculator/", "AP score calculator", "Estimate your composite"], isP ? ["reference/unit-circle/", "Unit circle", "Exact trig values"] : ["reference/z-table/", "Z table", "Standard normal probabilities"]])}`;
  return { cta: learnCta(isP ? "equations" : "formulas", "practice"), path: `ap/${kind}/${isP ? "equations" : "formulas"}/index.html`, lang: LANG, updated: UPDATED, body,
    crumbs: [["AP", "ap/"], [isP ? "Physics 1" : "Statistics", `ap/${kind}/`], [isP ? "Equations" : "Formulas", `ap/${kind}/${isP ? "equations" : "formulas"}/`]],
    title: isP ? "AP Physics 1 Equation Sheet Explained (2027)" : "AP Statistics Formula Sheet Explained (2027)",
    description: isP ? "Every equation on the AP Physics 1 equation sheet, grouped by unit with a plain-English note on what each means and when to use it." : "Every formula on the AP Statistics formula sheet, grouped by topic with a plain-English note on what each means and when to use it.",
    schema: [article(`AP ${isP ? "Physics 1 equations" : "Statistics formulas"} explained`, "The reference sheet, explained.")] };
}

// ---------- score calculator ----------
export const WEIGHTS = Object.fromEntries(Object.entries(COURSES).map(([slug, c]) => { const d = AP.courses[c.key]; return [slug, { name: d.name, mcq: parseInt(d.sections[0][1], 10), w: d.sections.map((s) => parseInt(s[3], 10) / 100) }]; }));
function calcPage() {
  const opts = Object.entries(WEIGHTS).map(([k, v]) => `<option value="${k}" data-mcq="${v.mcq}" data-w="${v.w.join(",")}">${esc(v.name)}</option>`).join("");
  const f = faq([
    ["How is an AP score calculated?", "Your multiple-choice and free-response scores are combined using each exam's section weights into a composite, which College Board converts to a score from 1 to 5. The weights are published; the composite needed for each score isn't, and it changes from year to year."],
    ["Why doesn't this give me a 1 to 5 score?", "Because College Board doesn't publish the cut points, any 1 to 5 prediction would be a guess dressed up as a fact. The composite percentage is accurate to the published weights, so use it to track whether you're improving."],
    ["Is there a penalty for wrong answers on AP multiple choice?", "No. Points come from correct answers only, so answer every question."],
  ]);
  const body = `<h1>AP score calculator: estimate your composite</h1>
    <p class="answer">Enter your practice-test results and this estimates your weighted composite, the percentage College Board's section weights would give you. <b>It's an estimate:</b> College Board doesn't publish how many composite points each 1 to 5 score needs, so use it to track progress, not to predict an exact score.</p>
    <div class="ref tool-lite" data-ref="ap">
      <div class="grid"><label>Course <select data-c>${opts}</select></label>
      <label>Multiple-choice correct <input type="number" min="0" value="40" data-m inputmode="numeric"></label>
      <label>Free-response: your percentage of the points <input type="number" min="0" max="100" value="60" data-f inputmode="decimal"></label></div>
      <div class="result" role="status" aria-live="polite" data-out></div>
    </div>
    <h2>The section weights</h2>${wrap("AP section weights", `<table><thead><tr><th scope="col">Course</th><th scope="col">Multiple choice</th><th scope="col">Free response</th></tr></thead><tbody>${Object.values(WEIGHTS).map((v) => `<tr><th scope="row">${esc(v.name)}</th><td>${v.mcq} questions, ${Math.round(v.w[0] * 100)}%</td><td>${Math.round(v.w[1] * 100)}%</td></tr>`).join("")}</tbody></table>`)}
    <p>From each course's exam page on College Board's AP Students site, checked December 7, 2026. For free response, score your answers with the official scoring guidelines on AP Central, then enter the percentage of points you earned.</p>
    ${f.html}
    <p class="hub-back"><a href="/ap/">← All AP courses</a></p>`;
  return { path: "ap/score-calculator/index.html", lang: LANG, updated: UPDATED, body, crumbs: [["AP", "ap/"], ["Score calculator", "ap/score-calculator/"]],
    title: "AP Score Calculator: Estimate Your Composite (2027)", description: "Estimate your AP composite from practice-test results using College Board's published section weights for Biology, Chemistry, Calculus AB and more.",
    schema: [{ "@type": "WebApplication", name: "AP score calculator", applicationCategory: "EducationalApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }, f.schema] };
}

// ---------- test prep ----------
export const TESTS = {
  sat: { name: "SAT", owner: "College Board", src: [["https://satsuite.collegeboard.org/sat/whats-on-the-test/structure", "College Board: SAT structure"], ["https://satsuite.collegeboard.org/scores/what-scores-mean", "College Board: what SAT scores mean"]],
    facts: [["Sections", "Reading and Writing; Math"], ["Reading and Writing", "54 questions in 64 minutes (two 32-minute modules)"], ["Math", "44 questions in 70 minutes (two 35-minute modules)"], ["Total", "98 questions, 2 hours 14 minutes, plus a 10-minute break"], ["Adaptive", "Each section's second module is harder or easier depending on how you did on the first"], ["Scores", "400–1600 total; 200–800 per section"]],
    answer: "The SAT is two sections, Reading and Writing (64 minutes) and Math (70 minutes), each split into two adaptive modules. Study by taking a full official practice test, finding your weakest question types, drilling those, and retesting every couple of weeks.",
    plan: ["Take a full-length official practice test in the Bluebook app to get a baseline under real conditions.", "Sort your mistakes by question type (for example, transitions, linear equations, data interpretation) and drill the biggest group first.", "Do short timed sets most days; the first module decides how hard the second one is, so accuracy early matters.", "Retest with a new full practice test every two to three weeks and adjust."] },
  act: { name: "ACT", owner: "ACT", src: [["https://www.act.org/content/act/en/products-and-services/the-act.html", "ACT: The ACT test"]],
    facts: [["English", "50 questions in 35 minutes"], ["Math", "45 questions in 50 minutes"], ["Reading", "36 questions in 40 minutes"], ["Science", "40 questions in 40 minutes (optional)"], ["Writing", "1 prompt in 40 minutes (optional)"], ["Scores", "1–36; science and writing don't affect the Composite"]],
    answer: "The ACT has English, math and reading, with science and writing as optional add-ons that don't count toward the Composite. Check whether your colleges want the science or writing scores, then practice timed sections: pacing is the hardest part of the ACT.",
    plan: ["Check what your colleges require, including whether they want the optional science or writing scores.", "Take a timed official practice test and note which sections ran out of time.", "Practice pacing per section with a watch: English and reading move fast.", "Review every mistake and keep an error log by question type."] },
  mcat: { name: "MCAT", owner: "AAMC", src: [["https://students-residents.aamc.org/prepare-mcat-exam/whats-mcat-exam-pdf-outline", "AAMC: What's on the MCAT exam"], ["https://students-residents.aamc.org/mcatessentials", "AAMC: MCAT Essentials for testing year 2027 (PDF)"]],
    facts: [["Format", "Computer-based, four multiple-choice sections"], ["Sections", "Chemical and Physical Foundations of Biological Systems; Critical Analysis and Reasoning Skills; Biological and Biochemical Foundations of Living Systems; Psychological, Social, and Biological Foundations of Behavior"], ["Unscored items", "Each section includes some field-test questions that don't count"], ["Breaks", "Three optional scheduled breaks"], ["Timing and scores", "See the AAMC's MCAT Essentials for the current section times and score scale"]],
    answer: "The MCAT has four multiple-choice sections covering chemistry and physics, critical analysis and reasoning, biology and biochemistry, and psychology and sociology. Most students study for several months: content review first, then passages and full-length practice exams under test conditions.",
    plan: ["Start with the AAMC's content outline (What's on the MCAT exam) and rate each topic.", "Review content with active recall and spaced flashcards, not rereading: there's a lot of it.", "Practice passages daily, including CARS, which rewards steady practice more than content.", "Take full-length practice exams under real timing, with the three breaks, and review every question."] },
  teas: { name: "ATI TEAS", owner: "ATI", src: [["https://www.atitesting.com/teas/exam-details", "ATI: TEAS exam details"]],
    facts: [["Reading", "45 questions in 55 minutes"], ["Math", "38 questions in 57 minutes"], ["Science", "50 questions in 60 minutes"], ["English and Language Usage", "37 questions in 37 minutes"], ["Total", "170 questions, 209 minutes of testing time"], ["Break and calculator", "One optional 10-minute break after math; a calculator is built into the exam"]],
    answer: "The ATI TEAS has 170 questions in 209 minutes across reading, math, science, and English and language usage. Science has the most questions, so give it the most study time, and practice the English section's pace: 37 questions in 37 minutes.",
    plan: ["Take a practice assessment to find your weakest section.", "Give science the most time: it has the most questions, and anatomy and physiology make up much of it.", "Drill math without relying on shortcuts, then practice with the on-screen calculator.", "Practice the English section at one question a minute."] },
  nclex: { name: "NCLEX", owner: "NCSBN", src: [["https://www.nclex.com/exam-day.page", "NCSBN: NCLEX exam day"], ["https://www.nclex.com/computerized-adaptive-testing.page", "NCSBN: computerized adaptive testing"], ["https://www.nclex.com/faqs.page", "NCSBN: NCLEX FAQs"], ["https://www.ncsbn.org/exams/next-generation-nclex.page", "NCSBN: Next Generation NCLEX"]],
    facts: [["Time", "Five hours, including breaks"], ["Adaptive", "Each answer is used to choose the next item; you can't skip items or go back"], ["When it stops", "When the computer is 95% certain you're above or below the passing standard, at the maximum number of items, or when time runs out"], ["Number of items", "Doesn't tell you whether you passed"], ["Next Generation NCLEX", "Launched April 1, 2023, with new item types that measure clinical judgment"]],
    answer: "The NCLEX is a computerized adaptive test of up to five hours: each answer decides the next question, and it stops once it's 95% certain whether you're above or below the passing standard. Study the NCSBN test plan, practice clinical judgment case studies, and answer practice questions under exam conditions.",
    plan: ["Download the NCSBN test plan for your exam (RN or PN) and use its content areas as your checklist.", "Practice Next Generation item types, including case studies, which test clinical judgment rather than recall.", "Answer practice questions without going back, since the real exam won't let you.", "Review why each wrong answer is wrong, not just what the right one is."] },
};
function testPage(slug) {
  const t = TESTS[slug], f = faq([[`How long should I study for the ${t.name}?`, "It depends on your starting point and target. Take a full practice test first; the gap between that score and your goal tells you how long you need. Study a little most days rather than in long, rare sessions."], [`Where are official ${t.name} practice materials?`, `From ${t.owner}: ${t.src.map(([, l]) => l).join("; ")}. Official practice is closest to the real test.`]]);
  const body = `<h1>How to study for the ${esc(t.name)}</h1>
    <p class="answer">${esc(t.answer)}</p>
    <h2>The ${esc(t.name)} at a glance</h2>${wrap(`${t.name} format`, `<table><tbody>${t.facts.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`)}
    <h2>How to study</h2><ol>${t.plan.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
    <p>For content you have to remember, use spaced active recall: <a href="/pdf-to-flashcards/">turn your notes into flashcards</a> and review a little every day.</p>
    ${f.html}
    <h2>Sources</h2><ul class="small">${t.src.map(([u, l]) => `<li><a href="${u}" rel="noopener">${esc(l)}</a></li>`).join("")}</ul><p class="small">Checked December 7–8, 2026. ${esc(t.name)} is a trademark of ${esc(t.owner)}, which isn't affiliated with Gradify.</p>
    <p class="hub-back"><a href="/test-prep/">← All test prep guides</a></p>`;
  return { path: `test-prep/${slug}/index.html`, lang: LANG, updated: UPDATED, body, crumbs: [["Test prep", "test-prep/"], [t.name, `test-prep/${slug}/`]],
    title: `How to Study for the ${t.name}: Format and Study Plan`, description: `How to study for the ${t.name}: the test format from ${t.owner}'s official pages, a step-by-step study plan, and where to find official practice.`,
    cta: { title: `Count down to your ${t.name} date`, why: `Enter your test date to see the days and real study hours you have left, so you can plan practice tests and review around them.`,
      actions: [{ label: "Start the countdown", icon: "clock", href: `/tools/exam-countdown/?label=${encodeURIComponent(t.name)}` }, { label: "Turn your notes into flashcards", icon: "upload", href: "/app.html#/new", soft: true }] },
    schema: [article(`How to study for the ${t.name}`, `Format and study plan for the ${t.name}.`), f.schema] };
}

function indexes() {
  const ap = { path: "ap/index.html", lang: LANG, updated: UPDATED, crumbs: [["AP", "ap/"]], title: "AP Courses: Units, 2027 Exam Dates and Study Guides",
    description: "AP Biology, Chemistry, Physics 1, Calculus AB, Statistics and Psychology: units, exam formats, 2027 dates, formula sheets and a score calculator.",
    body: `<h1>AP courses and 2027 exams</h1><p class="answer">The 2027 AP Exams run May 3–7 and May 10–14. Each guide below has College Board's units, the exam format, matching Gradify topics and a study plan.</p>
    ${wrap("2027 AP exam dates", `<table><thead><tr><th scope="col">Course</th><th scope="col">2027 exam</th></tr></thead><tbody>${Object.entries(COURSES).sort((a, b) => AP.courses[a[1].key].date.localeCompare(AP.courses[b[1].key].date)).map(([s, c]) => `<tr><th scope="row"><a href="/ap/${s}/">${esc(AP.courses[c.key].name)}</a></th><td>${usDate(AP.courses[c.key].date)}</td></tr>`).join("")}</tbody></table>`)}
    <ul class="link-list"><li><a href="/ap/score-calculator/">AP score calculator</a><span>Estimate your composite from College Board's section weights</span></li><li><a href="/ap/physics-1/equations/">AP Physics 1 equations, explained</a></li><li><a href="/ap/statistics/formulas/">AP Statistics formulas, explained</a></li></ul>
    <p>Full schedule: <a href="https://apstudents.collegeboard.org/exam-dates" rel="noopener">College Board 2027 AP Exam dates</a>. Also: <a href="/test-prep/">SAT, ACT, MCAT, TEAS and NCLEX study guides</a>.</p>`,
    schema: [{ "@type": "CollectionPage", name: "AP courses", isPartOf: { "@id": "https://getgradify.com/#website" } }] };
  const tp = { path: "test-prep/index.html", lang: LANG, updated: UPDATED, crumbs: [["Test prep", "test-prep/"]], title: "How to Study for the SAT, ACT, MCAT, TEAS and NCLEX",
    description: "Study guides for the SAT, ACT, MCAT, ATI TEAS and NCLEX: the format of each test from the official source, and a step-by-step study plan.",
    body: `<h1>Test prep study guides</h1><p class="answer">How each test works, from the organization that runs it, and how to study for it.</p>
    <ul class="link-list">${Object.entries(TESTS).map(([k, t]) => `<li><a href="/test-prep/${k}/">How to study for the ${esc(t.name)}</a><span>${esc(t.owner)}</span></li>`).join("")}</ul><p>Taking AP Exams? <a href="/ap/">AP course guides</a>.</p>`,
    schema: [{ "@type": "CollectionPage", name: "Test prep study guides", isPartOf: { "@id": "https://getgradify.com/#website" } }] };
  return [ap, tp];
}

export const WS10 = { AP, COURSES, WEIGHTS, TESTS, PHYS1, STATS };
export const ws10Pages = () => [...indexes(), ...Object.keys(COURSES).map(coursePage), formulaPage("physics-1"), formulaPage("statistics"), calcPage(), ...Object.keys(TESTS).map(testPage)];
