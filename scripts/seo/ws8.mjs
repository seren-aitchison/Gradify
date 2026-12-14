// Workstream 8: reference tools. Four pages under /reference/ that work as plain HTML (tables a student can print) and get
// a little interactivity from assets/reference.js ([data-ref]):
//   reference/periodic-table/       118 elements, CIAAW 2024 abridged atomic weights (data/reference/elements.json)
//   reference/unit-circle/          exact sin, cos and tan for the 17 standard angles, with an angle explorer
//   reference/z-table/              the standard normal table, computed here (Simpson's rule), with a z ↔ p calculator
//   reference/multiplication-chart/ 12 × 12, with the multiplication tables check facts from GOV.UK
// Each has a "test yourself" set (visible, and as Quiz schema) and links to the calculators that use it.
import { readFileSync } from "node:fs";
import { faq, esc, ORG, flashcardQuiz, related } from "./shell.mjs";
import { actionCard } from "../../kit/core/action-card.js";

const UPDATED = "2026-12-07";
const DATA = JSON.parse(readFileSync(new URL("../../data/reference/elements.json", import.meta.url), "utf8"));
export const ELEMENTS = DATA.elements;
const article = (headline, description) => ({ "@type": "Article", headline, description, author: ORG, publisher: ORG, dateModified: UPDATED, inLanguage: "en-GB" });
// the lesson that teaches each table (checked against the course data in tests/seo-tools.test.mjs), shown after the
// self-test, and the closing box that sends a reader on to exam-style questions in the same course
export const REF_LESSONS = {
  "periodic-table": { course: "Chemistry", slug: "chemistry", page: "/scigradify/chemistry/", unit: ["u03", "Periodic Table and Periodicity"], lesson: ["u03-01", "Development of the periodic table"] },
  "unit-circle": { course: "Mathematics", slug: "maths", page: "/mathgradify/course/", unit: ["u06", "Trigonometry"], lesson: ["u06-07", "Unit Circle"] },
  "z-table": { course: "Mathematics", slug: "maths", page: "/mathgradify/course/", unit: ["u12", "Probability"], lesson: ["u12-31", "Standard Normal Distribution"] },
};
const refLesson = (k) => { const L = REF_LESSONS[k]; return actionCard({ kicker: "Learn it properly", title: `${L.lesson[1]}: a free ${L.course.toLowerCase()} lesson`, why: "Step by step, with practice questions and flashcards as you go. No account needed.", art: false, cls: "compact",
  actions: [{ label: "Start the lesson", icon: "book", href: `${L.page}#/lesson/${L.lesson[0]}`, attrs: 'data-cta="ref-lesson"' }, { label: `Revise ${L.unit[1]}`, icon: "layers", href: `/topics/${L.slug}/${L.unit[0]}/`, soft: true, attrs: 'data-cta="ref-topic"' }] }); };
const refNext = (k) => { const L = REF_LESSONS[k]; return { title: `Exam-style ${L.course.toLowerCase()} questions, with answers`, why: "Use the table the way the exam asks you to, then check your working against the answer. Free.",
  actions: [{ label: `${L.course} practice questions`, icon: "target", href: `/questions/${L.slug}/`, attrs: 'data-cta="ref-questions"' }, { label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", soft: true }] }; };
export const selfTest = (cards) => `<h2 id="test">Test yourself</h2><p>Say the answer out loud, then open the card to check.</p>
    <div class="selftest">${cards.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
    <p>Want these spaced out over the next few weeks? <a href="/pdf-to-flashcards/">Turn this page into flashcards</a>, free.</p>`;

// ---------- periodic table ----------
export const CATS = { "Alkali metal": "alk", "Alkaline earth metal": "ale", "Transition metal": "tra", "Post-transition metal": "pos", Metalloid: "met", Nonmetal: "non", Halogen: "hal", "Noble gas": "nob", Lanthanide: "lan", Actinide: "act" };
// grid position: main table rows 1–7; lanthanides (Ce–Lu) and actinides (Th–Lr) in rows 9–10 under groups 4–17
const pos = (e) => (e.group ? [e.period, e.group] : [e.period + 3, e.z - (e.period === 6 ? 57 : 89) + 3]);
const fmtAr = (e) => e.ar || "—";
function periodicTable() {
  const cell = (e) => { const [r, c] = pos(e); return `<a class="pt-el c-${CATS[e.block]}" href="#el-${e.z}" style="grid-row:${r};grid-column:${c}" data-z="${e.z}" aria-label="${esc(`${e.name}, ${e.sym}, atomic number ${e.z}`)}"><span class="pt-z">${e.z}</span><b>${e.sym}</b><span class="pt-ar">${e.ar ? e.ar : ""}</span></a>`; };
  const legend = Object.entries(CATS).map(([n, k]) => `<button type="button" class="pt-key c-${k}" data-cat="${k}" aria-pressed="false">${esc(n)}</button>`).join("");
  const rows = ELEMENTS.map((e) => `<tr id="el-${e.z}"><td>${e.z}</td><th scope="row">${esc(e.name)}</th><td>${e.sym}</td><td>${fmtAr(e)}</td><td>${e.group ?? "f-block"}</td><td>${e.period}</td><td>${esc(e.block)}</td><td>${esc(e.state || "Unknown")}</td><td>${esc(e.config)}</td></tr>`).join("");
  const cards = [["What is the symbol for sodium?", "Na (from its Latin name, natrium)."], ["What is the symbol for potassium?", "K (from kalium)."], ["What is the symbol for iron?", "Fe (from ferrum)."], ["What is the symbol for copper?", "Cu (from cuprum)."], ["What is the symbol for silver?", "Ag (from argentum)."], ["What is the symbol for gold?", "Au (from aurum)."], ["What is the symbol for lead?", "Pb (from plumbum)."], ["What is the symbol for tin?", "Sn (from stannum)."], ["What is the symbol for mercury?", "Hg (from hydrargyrum)."], ["What is the symbol for tungsten?", "W (from wolfram)."],
    ["Which group are the alkali metals in?", "Group 1 (lithium, sodium, potassium, rubidium, caesium, francium). Hydrogen sits above them but isn't one."], ["Which group are the halogens in?", "Group 17, called group 7 in GCSE chemistry: fluorine, chlorine, bromine, iodine, astatine."], ["Which group are the noble gases in?", "Group 18, called group 0 at GCSE: helium, neon, argon, krypton, xenon, radon."], ["What does the period number tell you?", "The number of occupied electron shells."], ["What is the relative atomic mass of carbon?", "12.011 (12 on GCSE data sheets)."], ["What is the relative atomic mass of chlorine?", "35.45 (35.5 on GCSE and A level data sheets)."]];
  const f = faq([
    ["How many elements are there?", "118. The last four (nihonium, moscovium, tennessine and oganesson) were named in 2016, completing period 7."],
    ["What is relative atomic mass?", "The average mass of an element's atoms, weighted by how common each isotope is, compared with one twelfth of the mass of a carbon-12 atom. It has no units. The values here are the IUPAC abridged standard atomic weights (CIAAW, 2024)."],
    ["Why does my exam periodic table say 35.5 for chlorine?", "Exam boards round atomic weights, usually to the nearest whole number with chlorine (35.5) and copper (63.5) as exceptions. In an exam, use the values on the periodic table you're given; this page gives the full values."],
    ["Why do some elements have no relative atomic mass?", "Elements with no stable isotopes, such as technetium, promethium and everything from polonium onwards, have no standard atomic weight: the mix of isotopes depends on where the sample came from. Many tables show the mass number of the longest-lived isotope in brackets instead."],
    ["What are groups 7 and 0 at GCSE?", "GCSE chemistry numbers the main groups 1 to 7 and 0, leaving out the transition metals. Group 7 is IUPAC group 17 (the halogens) and group 0 is group 18 (the noble gases)."],
    ["Who made the periodic table?", "Dmitri Mendeleev published his table in 1869. He ordered elements by atomic mass, grouped them by properties, and left gaps for elements not yet discovered, predicting their properties. Today's table is ordered by atomic number."],
  ]);
  const body = `<h1>Periodic table of elements</h1>
    <p class="answer">All 118 elements with atomic numbers and relative atomic masses (IUPAC's 2024 abridged standard atomic weights). Tap an element for its name, group, period, state and electron configuration, or a category to highlight it. Every element is also listed in the table below, and the page prints on one landscape sheet.</p>
    <div class="ref" data-ref="pt">
      <div class="pt-keys no-print" role="group" aria-label="Highlight a category">${legend}</div>
      <div class="pt-scroll" role="region" aria-label="Periodic table" tabindex="0"><div class="pt">${ELEMENTS.map(cell).join("")}</div></div>
      <p class="pt-note">La and Ac sit in group 3; the lanthanides (Ce–Lu) and actinides (Th–Lr) are the two rows underneath. The number under each symbol is the relative atomic mass; elements with no stable isotopes have none.</p>
      <div class="pt-detail" role="status" aria-live="polite"><p>Tap or select an element to see its details here.</p></div>
    </div>${refLesson("periodic-table")}
    <h2>Every element</h2>
    <div class="table-wrap" role="region" aria-label="All 118 elements" tabindex="0"><table class="data-table pt-list"><caption>The 118 elements in order of atomic number</caption><thead><tr><th scope="col">Z</th><th scope="col">Element</th><th scope="col">Symbol</th><th scope="col">Relative atomic mass</th><th scope="col">Group</th><th scope="col">Period</th><th scope="col">Category</th><th scope="col">State at 20 °C</th><th scope="col">Electron configuration</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${selfTest(cards)}
    <h2>Use it in a calculation</h2>
    <p>The <a href="/tools/relative-formula-mass-calculator/">relative formula mass calculator</a> adds up atomic masses for any formula, and the <a href="/tools/moles-calculator/">moles calculator</a> turns masses into moles. Both use the rounded values printed on GCSE and A level data sheets. For the methods, see <a href="/gcse/chemistry/equations/">GCSE chemistry equations and calculations</a>.</p>
    ${f.html}
    <h2>Sources</h2>
    <p>Atomic weights and names: <a href="https://ciaaw.org/abridged-atomic-weights.htm" rel="noopener">CIAAW, Abridged Standard Atomic Weights 2024</a>. Categories, states and electron configurations: <a href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/" rel="noopener">PubChem Periodic Table</a>. Properties of the heaviest elements are predicted, not measured. Checked 7 December 2026.</p>
    ${related("More reference pages", [["reference/unit-circle/", "Unit circle", "Exact sin, cos and tan values"], ["reference/z-table/", "Z table", "Standard normal probabilities"], ["gcse/chemistry/", "GCSE chemistry", "Specifications and 2027 exam dates"], ["a-level/chemistry/", "A level chemistry", "Specifications and 2027 exam dates"]])}`;
  return { cta: refNext("periodic-table"), path: "reference/periodic-table/index.html", title: "Periodic Table With Atomic Masses (Interactive, Printable)", description: "Interactive periodic table of all 118 elements with relative atomic masses (IUPAC 2024), groups, states and electron configurations. Free and printable.",
    crumbs: [["Reference", "reference/"], ["Periodic table", "reference/periodic-table/"]], updated: UPDATED, body,
    schema: [article("Periodic table of elements", "All 118 elements with relative atomic masses."), f.schema, flashcardQuiz("Element symbols and groups", "Periodic table", cards, "GCSE")] };
}

// ---------- unit circle ----------
// [degrees, radians, cos, sin, tan] as exact strings; tan "undefined" at 90° and 270°
const R3 = "√3", R2 = "√2";
export const ANGLES = [
  [0, "0", "1", "0", "0"], [30, "π/6", `${R3}/2`, "1/2", `1/${R3}`], [45, "π/4", `${R2}/2`, `${R2}/2`, "1"], [60, "π/3", "1/2", `${R3}/2`, R3],
  [90, "π/2", "0", "1", "undefined"], [120, "2π/3", "−1/2", `${R3}/2`, `−${R3}`], [135, "3π/4", `−${R2}/2`, `${R2}/2`, "−1"], [150, "5π/6", `−${R3}/2`, "1/2", `−1/${R3}`],
  [180, "π", "−1", "0", "0"], [210, "7π/6", `−${R3}/2`, "−1/2", `1/${R3}`], [225, "5π/4", `−${R2}/2`, `−${R2}/2`, "1"], [240, "4π/3", "−1/2", `−${R3}/2`, R3],
  [270, "3π/2", "0", "−1", "undefined"], [300, "5π/3", "1/2", `−${R3}/2`, `−${R3}`], [315, "7π/4", `${R2}/2`, `−${R2}/2`, "−1"], [330, "11π/6", `${R3}/2`, "−1/2", `−1/${R3}`], [360, "2π", "1", "0", "0"]];
function unitCircleSvg() {
  const C = 160, R = 120, pts = ANGLES.filter((a) => a[0] < 360).map(([d, rad]) => {
    const t = (d * Math.PI) / 180, x = C + R * Math.cos(t), y = C - R * Math.sin(t), lx = C + (R + 24) * Math.cos(t), ly = C - (R + 24) * Math.sin(t);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" class="uc-dot"/><text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle">${d}°</text>`;
  }).join("");
  return `<svg class="uc-svg" viewBox="0 0 320 320" role="img" aria-labelledby="uc-t"><title id="uc-t">Unit circle with the standard angles from 0° to 330° marked every 30° and 45°</title>
    <line x1="10" y1="${C}" x2="310" y2="${C}" class="uc-axis"/><line x1="${C}" y1="10" x2="${C}" y2="310" class="uc-axis"/><circle cx="${C}" cy="${C}" r="${R}" class="uc-ring"/>${pts}
    <line class="uc-cos" x1="${C}" y1="${C}" x2="${C + R}" y2="${C}"/><line class="uc-sin" x1="${C + R}" y1="${C}" x2="${C + R}" y2="${C}"/><line class="uc-r" x1="${C}" y1="${C}" x2="${C + R}" y2="${C}"/><circle class="uc-p" cx="${C + R}" cy="${C}" r="6"/></svg>`;
}
function unitCircle() {
  const rows = ANGLES.map(([d, r, c, s, t]) => `<tr><th scope="row">${d}°</th><td>${r}</td><td>${c}</td><td>${s}</td><td>${t}</td></tr>`).join("");
  const cards = [["sin 30°", "1/2"], ["cos 30°", "√3/2"], ["tan 30°", "1/√3, which is √3/3"], ["sin 45°", "√2/2, which is 1/√2"], ["tan 45°", "1"], ["sin 60°", "√3/2"], ["cos 60°", "1/2"], ["tan 60°", "√3"], ["cos 90°", "0"], ["tan 90°", "Undefined (cos 90° = 0)"], ["π/3 radians in degrees", "60°"], ["135° in radians", "3π/4"], ["Which quadrant has sin positive and cos negative?", "The second (90° to 180°)."], ["sin 210°", "−1/2: the same size as sin 30°, negative in the third quadrant."]];
  const f = faq([
    ["What is the unit circle?", "A circle of radius 1 centred on the origin. A point at angle θ, measured anticlockwise from the positive x-axis, has coordinates (cos θ, sin θ), and tan θ = sin θ ÷ cos θ."],
    ["Which unit circle values do I need to know for GCSE?", "GCSE maths expects exact values of sin and cos for 0°, 30°, 45°, 60° and 90°, and tan for 0°, 30°, 45° and 60°. A level adds radians and the other quadrants."],
    ["How do I remember which values are positive?", "CAST, going anticlockwise from the bottom right: in the fourth quadrant only Cos is positive, in the first All are, in the second Sin, in the third Tan. Some people remember it as All Students Take Calculus, starting in the first quadrant."],
    ["Why is tan 90° undefined?", "tan θ = sin θ ÷ cos θ, and cos 90° = 0. You can't divide by zero; on a graph, tan has a vertical asymptote at 90°."],
    ["How do I convert degrees to radians?", "Multiply by π/180. So 60° = 60π/180 = π/3. To go back, multiply by 180/π."],
  ]);
  const body = `<h1>Unit circle: exact sin, cos and tan values</h1>
    <p class="answer">On the unit circle, the point at angle θ is (cos θ, sin θ). These are the exact values for every 30° and 45° angle from 0° to 360°, with radians. Drag the slider to see any angle.</p>
    <div class="ref uc" data-ref="uc">${unitCircleSvg()}
      <div class="uc-ctl no-print"><label for="uc-a">Angle in degrees</label><input id="uc-a" type="range" min="0" max="360" step="1" value="30"><output class="uc-out" for="uc-a" aria-live="polite"></output></div>
    </div>
    <div class="table-wrap" role="region" aria-label="Unit circle values" tabindex="0"><table class="data-table uc-table"><caption>Exact values at the standard angles</caption><thead><tr><th scope="col">Degrees</th><th scope="col">Radians</th><th scope="col">cos θ</th><th scope="col">sin θ</th><th scope="col">tan θ</th></tr></thead><tbody>${rows}</tbody></table></div>
    <h2>The patterns that make it easy</h2>
    <ul><li>For 0°, 30°, 45°, 60°, 90°, sin is √0/2, √1/2, √2/2, √3/2, √4/2: that's 0, 1/2, √2/2, √3/2, 1. Cos is the same list backwards.</li>
    <li>Every other angle is a reflection of one of these. Find the reference angle (the acute angle to the x-axis), take its value, and give it the sign for that quadrant.</li>
    <li>1/√3 and √3/3 are the same number; your exam board may accept either.</li></ul>
    ${selfTest(cards)}${refLesson("unit-circle")}
    <p>Related: <a href="/a-level/maths/formulae/">A level maths formulae to learn</a> · <a href="/tools/unit-converter/">unit converter</a></p>
    ${f.html}
    ${related("More reference pages", [["reference/z-table/", "Z table", "Standard normal probabilities"], ["reference/multiplication-chart/", "Multiplication chart", "12 × 12, printable"], ["a-level/maths/", "A level maths", "Specifications and 2027 exam dates"], ["gcse/maths/", "GCSE maths", "Specifications and 2027 exam dates"]])}`;
  return { cta: refNext("unit-circle"), path: "reference/unit-circle/index.html", title: "Unit Circle: Exact Values of Sin, Cos and Tan (With Radians)", description: "The unit circle with exact sin, cos and tan values for every standard angle in degrees and radians, an interactive angle explorer and quick self-test.",
    crumbs: [["Reference", "reference/"], ["Unit circle", "reference/unit-circle/"]], updated: UPDATED, body,
    schema: [article("Unit circle exact values", "Exact sin, cos and tan for standard angles."), f.schema, flashcardQuiz("Unit circle exact values", "Trigonometry", cards, "GCSE")] };
}

// ---------- z table ----------
const phiDensity = (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
/** Φ(z), the standard normal cumulative probability, by Simpson's rule (error far below the 4 d.p. printed) */
export function Phi(z) {
  const n = 2000, h = Math.abs(z) / n; let s = phiDensity(0) + phiDensity(Math.abs(z));
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * phiDensity(i * h);
  const area = (h / 3) * s; return z >= 0 ? 0.5 + area : 0.5 - area;
}
function zTable(sign) {
  const rows = []; for (let r = 0; r <= 34; r++) rows.push(r / 10);
  const head = `<tr><th scope="col">z</th>${[...Array(10).keys()].map((c) => `<th scope="col">${(c / 100).toFixed(2).slice(1)}</th>`).join("")}</tr>`;
  const body = (sign > 0 ? rows : [...rows].reverse()).map((r) => `<tr><th scope="row">${sign < 0 ? "−" : ""}${r.toFixed(1)}</th>${[...Array(10).keys()].map((c) => `<td>${Phi(sign * (r + c / 100)).toFixed(4)}</td>`).join("")}</tr>`).join("");
  return `<table class="data-table z-table"><caption>${sign > 0 ? "Positive" : "Negative"} z: P(Z &lt; z). Row gives z to one decimal place, column adds the second.</caption><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
function zPage() {
  const cards = [["P(Z < 1.96)", "0.9750"], ["P(Z < 1)", "0.8413"], ["P(Z < 0)", "0.5"], ["P(Z > 1.645)", "0.05"], ["P(−1.96 < Z < 1.96)", "0.95"], ["z for 99% confidence (two-tailed)", "2.576"], ["P(Z < −z) in terms of Φ(z)", "1 − Φ(z)"], ["About what share of data lies within one standard deviation of the mean?", "About 68% (0.6827)."]];
  const f = faq([
    ["How do you read a z table?", "Split z into its first decimal place and its second. Find the row for the first part (1.9 for z = 1.96) and the column for the second (.06). The cell, 0.9750, is the probability that a standard normal variable is less than z."],
    ["How do I find P(Z > z)?", "Subtract the table value from 1. P(Z > 1.96) = 1 − 0.9750 = 0.0250."],
    ["How do I find a probability between two z values?", "Subtract the smaller cumulative probability from the larger. P(−1 < Z < 1) = 0.8413 − 0.1587 = 0.6827."],
    ["How do I get z from a normal variable?", "z = (x − μ) ÷ σ: subtract the mean and divide by the standard deviation. A score of 130 when μ = 100 and σ = 15 is z = 2."],
    ["What are the common critical values?", "For a two-tailed test: 1.645 at 10% significance (90% confidence), 1.960 at 5% (95%) and 2.576 at 1% (99%). For a one-tailed test at 5%, use 1.645."],
    ["How were these values worked out?", "Each value is the area under the standard normal curve, computed by numerical integration and rounded to four decimal places. They match published tables."],
  ]);
  const body = `<h1>Z table: standard normal distribution</h1>
    <p class="answer">The z table gives P(Z &lt; z), the probability that a standard normal variable is below z. Find the row for z to one decimal place and the column for the second decimal: for z = 1.96, row 1.9 and column .06 give 0.9750. Or type a value into the calculator.</p>
    <div class="ref tool-lite" data-ref="z">
      <div class="grid"><label>z value <input type="number" step="0.01" value="1.96" data-z inputmode="decimal"></label><label>or a probability P(Z &lt; z) <input type="number" step="0.0001" min="0.0001" max="0.9999" placeholder="0.975" data-p inputmode="decimal"></label></div>
      <div class="result" role="status" aria-live="polite" data-zout></div>
    </div>
    <h2>Common critical values</h2>
    <div class="table-wrap" role="region" aria-label="Critical values" tabindex="0"><table class="data-table"><thead><tr><th scope="col">Confidence</th><th scope="col">Two-tailed significance</th><th scope="col">z</th></tr></thead><tbody><tr><th scope="row">90%</th><td>10%</td><td>1.645</td></tr><tr><th scope="row">95%</th><td>5%</td><td>1.960</td></tr><tr><th scope="row">98%</th><td>2%</td><td>2.326</td></tr><tr><th scope="row">99%</th><td>1%</td><td>2.576</td></tr></tbody></table></div>
    <h2>Positive z table</h2><div class="table-wrap" role="region" aria-label="Positive z table" tabindex="0">${zTable(1)}</div>
    <h2>Negative z table</h2><div class="table-wrap" role="region" aria-label="Negative z table" tabindex="0">${zTable(-1)}</div>
    ${selfTest(cards)}${refLesson("z-table")}
    <p>Related: <a href="/tools/standard-deviation-calculator/">standard deviation calculator</a> · <a href="/tools/chi-squared-calculator/">chi-squared calculator</a> · <a href="/a-level/maths/formulae/">A level maths formulae</a></p>
    ${f.html}
    ${related("More reference pages", [["reference/unit-circle/", "Unit circle", "Exact sin, cos and tan values"], ["reference/periodic-table/", "Periodic table", "118 elements with atomic masses"], ["a-level/maths/", "A level maths", "Specifications and 2027 exam dates"], ["a-level/psychology/", "A level psychology", "Specifications and 2027 exam dates"]])}`;
  return { cta: refNext("z-table"), path: "reference/z-table/index.html", title: "Z Table (Standard Normal Table): Positive and Negative", description: "Free z table of standard normal probabilities P(Z < z) for z from −3.49 to 3.49, with critical values, a z and probability calculator and worked examples.",
    crumbs: [["Reference", "reference/"], ["Z table", "reference/z-table/"]], updated: UPDATED, body,
    schema: [article("Z table", "Standard normal cumulative probabilities."), f.schema, flashcardQuiz("Z table values", "Normal distribution", cards, "A level")] };
}

// ---------- multiplication chart ----------
function multChart() {
  const n = 12, idx = [...Array(n).keys()].map((i) => i + 1);
  const table = `<table class="data-table mt-table"><caption>Multiplication chart from 1 × 1 to 12 × 12</caption><thead><tr><th scope="col"><span class="sr-only">times</span>×</th>${idx.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${idx.map((r) => `<tr><th scope="row">${r}</th>${idx.map((c) => `<td data-r="${r}" data-c="${c}"${r === c ? ' class="mt-sq"' : ""}>${r * c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const cards = [["6 × 7", "42"], ["7 × 8", "56"], ["8 × 9", "72"], ["6 × 8", "48"], ["7 × 7", "49"], ["9 × 7", "63"], ["12 × 8", "96"], ["11 × 12", "132"], ["12 × 12", "144"], ["6 × 9", "54"], ["8 × 8", "64"], ["7 × 12", "84"]];
  const f = faq([
    ["How do you read a multiplication chart?", "Find one number along the top and the other down the side. The answer is where that column and row meet: 7 across and 8 down meet at 56."],
    ["Which times tables are the hardest?", "Most children find the 6, 7, 8 and 12 times tables hardest, especially 6 × 7, 7 × 8, 6 × 8 and 8 × 9. Learn those as separate facts once the easier tables are secure."],
    ["What is the multiplication tables check?", "In England, children in year 4 take an on-screen check in June: 25 questions on times tables up to 12 × 12, with 6 seconds for each. There's no pass mark; schools use it to see who needs more support."],
    ["Why is the chart symmetrical?", "Because multiplication works in either order: 3 × 8 and 8 × 3 are both 24. Once you know one, you know the other, so there are 78 facts to learn on a 12 × 12 chart, not 144."],
    ["What are the shaded numbers on the diagonal?", "The square numbers: 1, 4, 9, 16, 25 and so on up to 144, where a number is multiplied by itself."],
  ]);
  const body = `<h1>Multiplication chart 1 to 12</h1>
    <p class="answer">Find one number along the top and the other down the side; the answer is where they meet. The square numbers are shaded on the diagonal. Tap any answer to highlight its row and column, or pick two numbers below. Print it for a desk or a wall.</p>
    <div class="ref" data-ref="mt">
      <div class="mt-pick no-print"><label>First number <input type="number" min="0" max="12" value="7" data-a inputmode="numeric"></label> <span aria-hidden="true">×</span> <label>Second number <input type="number" min="0" max="12" value="8" data-b inputmode="numeric"></label> <output data-mtout aria-live="polite"></output></div>
      <div class="table-wrap" role="region" aria-label="Multiplication chart" tabindex="0">${table}</div>
    </div>
    <h2>Tips for learning the times tables</h2>
    <ul><li>Learn each fact once: 3 × 8 is the same as 8 × 3, so the 78 facts on the chart above the diagonal are all you need.</li>
    <li>Start with 10, 2, 5 and 11, then 3, 4 and 9; leave 6, 7, 8 and 12 until last.</li>
    <li>For the 9 times table up to 10 × 9, the digits of each answer add up to 9 (36, 45, 54).</li>
    <li>A few minutes every day works better than a long session once a week. Test yourself, don't just read the chart.</li></ul>
    ${selfTest(cards)}
    ${f.html}
    <h2>Sources</h2><p>Multiplication tables check: <a href="https://www.gov.uk/government/publications/multiplication-tables-check-information-for-parents" rel="noopener">Standards and Testing Agency, information for parents</a>, checked 7 December 2026.</p>
    ${related("More reference pages", [["reference/unit-circle/", "Unit circle", "Exact sin, cos and tan values"], ["reference/periodic-table/", "Periodic table", "118 elements with atomic masses"], ["gcse/maths/", "GCSE maths", "Specifications and 2027 exam dates"]])}`;
  return { cta: { title: "Practise the tables", why: "Pick the times tables to work on and answer 20 questions, or try the 6-second check. Free, with nothing to sign up for.",
      actions: [{ label: "Play the times tables game", icon: "grid", href: "/times-tables/" }, { label: "Try the 6-second check", icon: "clock", href: "/times-tables/multiplication-tables-check/", soft: true }] },
    path: "reference/multiplication-chart/index.html", title: "Multiplication Chart 1 to 12 (Printable Times Tables Chart)", description: "A free printable multiplication chart from 1 × 1 to 12 × 12, with square numbers marked, a quick quiz, and tips for the year 4 multiplication tables check.",
    crumbs: [["Reference", "reference/"], ["Multiplication chart", "reference/multiplication-chart/"]], updated: UPDATED, body,
    schema: [article("Multiplication chart 1 to 12", "A 12 × 12 times tables chart."), f.schema, flashcardQuiz("Times tables", "Multiplication", cards, "Primary")] };
}

function index() {
  return { path: "reference/index.html", title: "Reference Tables for Maths and Science: Free and Printable", description: "Free printable reference tables: an interactive periodic table, the unit circle with exact values, a z table and a 12 × 12 multiplication chart.",
    crumbs: [["Reference", "reference/"]], updated: UPDATED,
    body: `<h1>Reference tables</h1><p class="answer">The tables you look things up in, checked against official sources, printable and with a quick self-test on each.</p>
    <ul class="link-list"><li><a href="/reference/periodic-table/">Periodic table</a><span>All 118 elements with IUPAC 2024 atomic masses</span></li><li><a href="/reference/unit-circle/">Unit circle</a><span>Exact sin, cos and tan in degrees and radians</span></li><li><a href="/reference/z-table/">Z table</a><span>Standard normal probabilities, positive and negative</span></li><li><a href="/reference/multiplication-chart/">Multiplication chart</a><span>1 × 1 to 12 × 12, printable</span></li></ul>
    <p>Also: <a href="/gcse/physics/equations/">GCSE physics equations</a> · <a href="/a-level/maths/formulae/">A level maths formulae</a> · <a href="/a-level/physics/constants-and-equations/">A level physics constants</a> · <a href="/tools/">free study tools</a></p>`,
    schema: [{ "@type": "CollectionPage", name: "Reference tables", isPartOf: { "@id": "https://getgradify.com/#website" } }] };
}

export const WS8 = { ELEMENTS, ANGLES, Phi };
export const ws8Pages = () => [index(), periodicTable(), unitCircle(), zPage(), multChart()];
