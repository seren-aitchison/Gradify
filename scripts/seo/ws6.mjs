// Workstream 6: formula, equation and data sheets, written by Gradify with a worked example for each line and a link to
// the calculator where Gradify has one. Sources:
//   GCSE physics: DfE GCSE subject content, Appendix 1 "Equations in physics" (single science and combined science,
//     updated May 2019), including which equations are higher tier only (underlined in the original).
//   GCSE chemistry: the quantitative chemistry statements of the same documents.
//   A level maths: DfE AS and A level mathematics subject content, Appendix B (formulae students must recall),
//     Crown copyright, reused under the Open Government Licence v3.0.
//   A level physics constants: exact values from the 2019 SI definitions; measured values from CODATA 2018.
// Exam boards add their own data sheets and booklets on top of these minimums: each page says so.
import { faq, esc, ORG, flashcardQuiz } from "./shell.mjs";

const U = "2026-12-07";
const DFE_SINGLE = ["https://www.gov.uk/government/publications/gcse-single-science", "DfE: GCSE single science subject content (updated May 2019), Appendix 1"];
const OFQUAL_SHEETS = ["https://www.gov.uk/government/consultations/proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses-in-2025-2026-and-2027", "Ofqual: formulae and equation sheets for GCSE maths, physics and combined science in 2025, 2026 and 2027 (decision, November 2024)"];
const OFQUAL_SHEETS_LATER = ["https://www.gov.uk/government/consultations/proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses", "Ofqual: the sheets continue for the lifetime of the current GCSE specifications (decision, May 2026)"];
const DFE_COMBINED = ["https://www.gov.uk/government/publications/gcse-combined-science", "DfE: GCSE combined science subject content (updated May 2019), Appendix 1"];
const DFE_MATHS = ["https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics", "DfE: GCE AS and A level subject content for mathematics, Appendix B (Open Government Licence v3.0)"];
const NIST = ["https://physics.nist.gov/cuu/Constants/", "NIST: CODATA recommended values of the fundamental physical constants"];
const BIPM = ["https://www.bipm.org/en/measurement-units", "BIPM: the SI, with the seven defining constants fixed exactly in 2019"];
const sources = (list) => `<h2>Sources</h2><ul class="small">${list.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
const article = (headline, description) => ({ "@type": "Article", headline, dateModified: U, author: ORG, publisher: ORG, description });
const wrap = (label, inner) => `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(label)}">${inner}</div>`;
const strip = (h) => h.replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<sub>(.*?)<\/sub>/g, "$1").replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, (e) => ({ "&times;": "×", "&divide;": "÷", "&lambda;": "λ", "&rho;": "ρ", "&theta;": "θ", "&Delta;": "Δ", "&mu;": "μ", "&pi;": "π", "&radic;": "√", "&plusmn;": "±", "&minus;": "−", "&sum;": "Σ", "&sigma;": "σ", "&int;": "∫", "&ne;": "≠", "&le;": "≤", "&equiv;": "≡", "&hArr;": "⇔", "&frac12;": "½", "&epsilon;": "ε", "&amp;": "&" }[e] || e));

// ---------- GCSE physics ----------
// [words, symbols (HTML), units, worked example, higher tier only, in combined science, recall (true) or select (false), calculator]
const PHY = [
  ["force = mass × acceleration", "F = m a", "F in newtons (N), m in kilograms (kg), a in m/s²", "A 1,200 kg car accelerates at 2.5 m/s². F = 1,200 × 2.5 = <b>3,000 N</b>.", 0, 1, 1],
  ["kinetic energy = 0.5 × mass × (speed)²", "E<sub>k</sub> = &frac12; m v<sup>2</sup>", "E<sub>k</sub> in joules (J), m in kg, v in m/s", "A 0.5 kg ball moves at 4 m/s. E<sub>k</sub> = 0.5 × 0.5 × 4² = <b>4 J</b>.", 0, 1, 1],
  ["momentum = mass × velocity", "p = m v", "p in kg m/s, m in kg, v in m/s", "A 60 kg runner moves at 5 m/s. p = 60 × 5 = <b>300 kg m/s</b>.", 1, 1, 1],
  ["work done = force × distance (along the line of action of the force)", "W = F s", "W in J, F in N, s in metres (m)", "A 50 N push moves a box 3 m. W = 50 × 3 = <b>150 J</b>.", 0, 1, 1],
  ["power = work done ÷ time", "P = W &divide; t", "P in watts (W), W in J, t in seconds (s)", "A motor does 600 J of work in 4 s. P = 600 ÷ 4 = <b>150 W</b>.", 0, 1, 1],
  ["efficiency = useful output energy transfer ÷ total input energy transfer", "efficiency = useful output &divide; total input", "no unit: a decimal, or × 100 for a percentage", "A bulb takes in 800 J and gives out 200 J of light. Efficiency = 200 ÷ 800 = <b>0.25, or 25%</b>.", 0, 1, 1],
  ["weight = mass × gravitational field strength (g)", "W = m g", "W in N, m in kg, g in N/kg", "A 5 kg bag, with g = 9.8 N/kg: W = 5 × 9.8 = <b>49 N</b>.", 0, 1, 1],
  ["gravitational potential energy = mass × height × g", "E<sub>p</sub> = m g h", "E<sub>p</sub> in J, m in kg, g in N/kg, h in m", "A 2 kg box is lifted 1.5 m, g = 9.8 N/kg. E<sub>p</sub> = 2 × 9.8 × 1.5 = <b>29.4 J</b>.", 0, 1, 1],
  ["force exerted by a spring = extension × spring constant", "F = k e", "F in N, k in N/m, e in m", "A spring with k = 40 N/m stretches 0.05 m. F = 40 × 0.05 = <b>2 N</b>.", 0, 1, 1],
  ["moment of a force = force × distance (normal to the direction of the force)", "M = F d", "M in newton-metres (N m), F in N, d in m", "A 20 N force acts 0.3 m from a pivot. M = 20 × 0.3 = <b>6 N m</b>.", 0, 0, 1],
  ["distance travelled = speed × time", "s = v t", "s in m, v in m/s, t in s", "A cyclist rides at 12 m/s for 25 s. s = 12 × 25 = <b>300 m</b>.", 0, 1, 1, "speed-distance-time-calculator"],
  ["acceleration = change in velocity ÷ time", "a = &Delta;v &divide; t", "a in m/s², &Delta;v in m/s, t in s", "A car goes from 0 to 20 m/s in 8 s. a = 20 ÷ 8 = <b>2.5 m/s²</b>.", 0, 1, 1],
  ["wave speed = frequency × wavelength", "v = f &lambda;", "v in m/s, f in hertz (Hz), &lambda; in m", "A 500 Hz sound has a wavelength of 0.68 m. v = 500 × 0.68 = <b>340 m/s</b>.", 0, 1, 1],
  ["charge flow = current × time", "Q = I t", "Q in coulombs (C), I in amps (A), t in s", "A current of 2 A flows for 30 s. Q = 2 × 30 = <b>60 C</b>.", 0, 1, 1],
  ["potential difference = current × resistance", "V = I R", "V in volts (V), I in A, R in ohms (&Omega;)", "0.5 A flows through a 12 &Omega; resistor. V = 0.5 × 12 = <b>6 V</b>.", 0, 1, 1, "ohms-law-calculator"],
  ["power = potential difference × current = (current)² × resistance", "P = V I = I<sup>2</sup> R", "P in W, V in V, I in A, R in &Omega;", "A heater on 230 V draws 2 A: P = 230 × 2 = <b>460 W</b>. 3 A through 4 &Omega;: P = 3² × 4 = <b>36 W</b>.", 0, 1, 1],
  ["energy transferred = power × time = charge flow × potential difference", "E = P t = Q V", "E in J, P in W, t in s, Q in C, V in V", "A 2,000 W kettle runs for 90 s. E = 2,000 × 90 = <b>180,000 J</b>.", 0, 1, 1],
  ["density = mass ÷ volume", "&rho; = m &divide; V", "&rho; in kg/m³, m in kg, V in m³", "A 0.54 kg block has a volume of 0.0002 m³. &rho; = 0.54 ÷ 0.0002 = <b>2,700 kg/m³</b>.", 0, 1, 1],
  ["pressure = force normal to a surface ÷ area of that surface", "p = F &divide; A", "p in pascals (Pa), F in N, A in m²", "A 600 N person stands on 0.04 m². p = 600 ÷ 0.04 = <b>15,000 Pa</b>.", 0, 0, 1],
  ["(final velocity)² − (initial velocity)² = 2 × acceleration × distance", "v<sup>2</sup> &minus; u<sup>2</sup> = 2 a s", "v and u in m/s, a in m/s², s in m", "From rest (u = 0), a = 2 m/s² over 16 m: v² = 2 × 2 × 16 = 64, so <b>v = 8 m/s</b>.", 0, 1, 0],
  ["change in thermal energy = mass × specific heat capacity × change in temperature", "&Delta;E = m c &Delta;&theta;", "&Delta;E in J, m in kg, c in J/kg °C, &Delta;&theta; in °C", "Heating 2 kg of water (c = 4,200 J/kg °C) by 10 °C: &Delta;E = 2 × 4,200 × 10 = <b>84,000 J</b>.", 0, 1, 0, "specific-heat-capacity-calculator"],
  ["thermal energy for a change of state = mass × specific latent heat", "E = m L", "E in J, m in kg, L in J/kg", "Melting 0.5 kg of ice (L = 334,000 J/kg): E = 0.5 × 334,000 = <b>167,000 J</b>.", 0, 1, 0],
  ["energy transferred in stretching = 0.5 × spring constant × (extension)²", "E<sub>e</sub> = &frac12; k e<sup>2</sup>", "E<sub>e</sub> in J, k in N/m, e in m", "A spring with k = 40 N/m stretched 0.1 m: E = 0.5 × 40 × 0.1² = <b>0.2 J</b>.", 0, 1, 0],
  ["force on a conductor at right angles to a magnetic field = magnetic flux density × current × length", "F = B I l", "F in N, B in teslas (T), I in A, l in m", "0.5 m of wire carrying 3 A in a 0.2 T field: F = 0.2 × 3 × 0.5 = <b>0.3 N</b>.", 1, 1, 0],
  ["p.d. across primary × current in primary = p.d. across secondary × current in secondary", "V<sub>p</sub> I<sub>p</sub> = V<sub>s</sub> I<sub>s</sub>", "V in V, I in A (for a 100% efficient transformer)", "230 V and 0.5 A in, 12 V out: I<sub>s</sub> = (230 × 0.5) ÷ 12 = <b>9.6 A</b> (to 2 s.f.).", 0, 1, 0],
  ["p.d. across primary ÷ p.d. across secondary = turns on primary ÷ turns on secondary", "V<sub>p</sub> &divide; V<sub>s</sub> = n<sub>p</sub> &divide; n<sub>s</sub>", "V in V; n is a number of turns", "230 V across 1,000 primary turns, 50 secondary turns: V<sub>s</sub> = 230 × 50 ÷ 1,000 = <b>11.5 V</b>.", 1, 0, 0],
  ["for a gas: pressure × volume = constant (fixed mass, constant temperature)", "p V = constant", "p in Pa, V in m³", "A gas at 100 kPa in 2 m³ is squeezed to 0.5 m³: p = 100 × 2 ÷ 0.5 = <b>400 kPa</b>.", 0, 0, 0],
  ["pressure due to a column of liquid = height of column × density of liquid × g", "p = h &rho; g", "p in Pa, h in m, &rho; in kg/m³, g in N/kg", "10 m under water (&rho; = 1,000 kg/m³, g = 9.8 N/kg): p = 10 × 1,000 × 9.8 = <b>98,000 Pa</b> (plus the air above).", 1, 0, 0],
];
function gcsePhysics() {
  const card = ([w, sym, units, ex, ht, comb, , calc]) => `<li class="eq-card"><p class="eq-sym">${sym}</p><p class="eq-words">${esc(w)}</p><p class="eq-tags"><span>${ht ? "Higher tier only" : "Both tiers"}</span>${comb ? "" : "<span>Not in combined science</span>"}</p><p class="small">${units}</p><p><b>Example:</b> ${ex}${calc ? ` <a href="/tools/${calc}/">Open the calculator</a>` : ""}</p></li>`;
  const table = (rows) => `<ol class="eq-list">${rows.map(card).join("")}</ol>`;
  const recall = PHY.filter((e) => e[6]), select = PHY.filter((e) => !e[6]);
  const qs = [
    ["Which GCSE physics equations do I need to learn for 2027?", `In a normal year, the ${recall.length} in the first table, which the DfE expects you to recall. But for exams in 2025, 2026 and 2027, Ofqual requires exam boards to give you a revised equation sheet that sets out the equations you'd normally have to memorise as well, and in May 2026 it decided the sheets continue for the rest of the current specifications. So in 2027 the skill is choosing the right equation and using it quickly. Knowing them well still saves time.`],
    ["Is there an equation sheet in the GCSE physics exam?", "Yes. In 2027 you're given a revised equation sheet with your exam paper, listing the equations you'd normally have to memorise as well as the usual ones. Your board publishes it in advance so you can practise with it: use your own board's sheet when you do past papers."],
    ["Are the equations the same for AQA, Edexcel and OCR?", "These are the Department for Education's equations, which every board in England must include. Boards can add more, so check your own specification's list too."],
    ["What's different for combined science?", "Combined science leaves out five: moment of a force, pressure, gas pressure × volume, the transformer turns equation, and pressure in a liquid column. Everything else is the same."],
    ["How do I learn the physics equations quickly?", `Learn them as words and as symbols, then test yourself from both directions: say the equation from its name, and name what each letter means with its unit. Five a day with <a href="/how-to-take-notes/">active recall</a> covers the list in under a week. <a href="/pdf-to-flashcards/">Turn this page into flashcards</a>.`],
  ];
  const f = faq(qs);
  const cards = PHY.map(([w, sym]) => [`GCSE physics equation: ${w.split(" = ")[0]}`, strip(sym)]);
  return {
    path: "gcse/physics/equations/index.html", title: "GCSE Physics Equations: Full List With Examples", updated: U,
    description: "Every GCSE physics equation from the DfE list with units, worked examples and tiers, and what the 2027 equation sheet gives you.",
    crumbs: [["GCSE", "gcse/"], ["Physics", "gcse/physics/"], ["Equations", "gcse/physics/equations/"]],
    body: `<h1>GCSE physics equations</h1>
    <p class="answer">GCSE physics has ${PHY.length} equations, set by the Department for Education for every exam board in England. In a normal year you'd <b>learn ${recall.length}</b> of them and be given the other <b>${select.length}</b>. <b>For 2027 exams you're given a revised equation sheet that includes the ones you'd normally learn</b> (an Ofqual decision that runs for the rest of the current specifications), so practise picking the right one and using it. ${PHY.filter((e) => e[4]).length} are higher tier only, and combined science leaves out ${PHY.filter((e) => !e[5]).length}. Each one below has its symbols, units and a worked example.</p>
    <h2 id="learn">The ${recall.length} equations you'd normally learn</h2>
    <p>For 2027 exams these are on the revised equation sheet too. Knowing them still saves time in the exam.</p>
    ${table(recall)}
    <h2 id="sheet">The ${select.length} equations always on the equation sheet</h2>
    <p>These are always given in the exam, but you have to pick the right one and use it.</p>
    ${table(select)}
    <h2 id="tips">Getting the marks</h2>
    <ul><li><b>Convert units first.</b> Grams to kilograms, centimetres to metres, kilojoules to joules, minutes to seconds.</li><li><b>Write the equation, substitute, then calculate.</b> Each step can earn a mark even if the final answer is wrong.</li><li><b>Give the unit</b> with your answer, and round to the significant figures the question uses. <a href="/tools/significant-figures-calculator/">Significant figures calculator</a>.</li><li><b>Rearranging:</b> for x = y × z, y = x ÷ z and z = x ÷ y.</li></ul>
    ${f.html}
    <p>Also: <a href="/gcse/physics/">GCSE Physics: specifications, past papers and 2027 exam dates</a> · <a href="/gcse/chemistry/equations/">GCSE chemistry equations</a> · <a href="/a-level/physics/constants-and-equations/">A level physics constants and equations</a></p>
    ${sources([DFE_SINGLE, DFE_COMBINED, OFQUAL_SHEETS, OFQUAL_SHEETS_LATER])}`,
    schema: [article("GCSE physics equations", "Every GCSE physics equation with units and worked examples."), f.schema, flashcardQuiz("GCSE physics equations", "GCSE physics", cards, "GCSE")],
  };
}

// ---------- GCSE chemistry ----------
const CHEM = [
  ["Relative formula mass", "M<sub>r</sub> = sum of the relative atomic masses (A<sub>r</sub>) of every atom in the formula", "CO<sub>2</sub>: 12 + (2 × 16) = <b>44</b>.", "relative-formula-mass-calculator"],
  ["Moles from mass", "amount (mol) = mass (g) &divide; M<sub>r</sub>", "22 g of CO<sub>2</sub>: 22 ÷ 44 = <b>0.5 mol</b>.", "moles-calculator"],
  ["Number of particles", "particles = amount (mol) × Avogadro constant (6.02 × 10<sup>23</sup> per mol)", "0.5 mol: 0.5 × 6.02 × 10<sup>23</sup> = <b>3.01 × 10<sup>23</sup></b> particles."],
  ["Concentration in g/dm³", "concentration (g/dm³) = mass of solute (g) &divide; volume of solution (dm³)", "10 g dissolved to make 250 cm³ (0.25 dm³): 10 ÷ 0.25 = <b>40 g/dm³</b>."],
  ["Concentration in mol/dm³", "concentration (mol/dm³) = amount of solute (mol) &divide; volume (dm³)", "0.1 mol in 500 cm³ (0.5 dm³): 0.1 ÷ 0.5 = <b>0.2 mol/dm³</b>.", "molarity-calculator"],
  ["Volume of a gas", "volume (dm³) = amount (mol) × 24 dm³, at room temperature and pressure", "0.25 mol of any gas at RTP: 0.25 × 24 = <b>6 dm³</b>."],
  ["Percentage yield", "% yield = (actual mass of product &divide; theoretical maximum mass) × 100", "8 g made when 10 g was possible: (8 ÷ 10) × 100 = <b>80%</b>.", "percentage-yield-calculator"],
  ["Atom economy", "atom economy = (M<sub>r</sub> of the desired product &divide; total M<sub>r</sub> of all reactants) × 100", "CaCO<sub>3</sub> &rarr; CaO + CO<sub>2</sub>, wanting CaO: (56 ÷ 100) × 100 = <b>56%</b>.", "atom-economy-calculator"],
  ["R<sub>f</sub> value (chromatography)", "R<sub>f</sub> = distance moved by the substance &divide; distance moved by the solvent", "Spot 3.0 cm, solvent front 7.5 cm: 3.0 ÷ 7.5 = <b>0.40</b> (no unit)."],
  ["Mean rate of reaction", "mean rate = quantity of reactant used, or product formed &divide; time taken", "60 cm³ of gas in 30 s: 60 ÷ 30 = <b>2 cm³/s</b>."],
];
function gcseChemistry() {
  const qs = [
    ["Is there an equation sheet for GCSE chemistry?", "No. Unlike physics, chemistry has no equation sheet: you need to know how to do each of these calculations. You're given a periodic table with relative atomic masses."],
    ["Are percentage yield and atom economy in combined science?", "The DfE's combined science content doesn't include them; they're in GCSE Chemistry. Some boards' combined science specifications differ in detail, so check yours."],
    ["What is the molar volume of a gas at GCSE?", "24 dm³ (24,000 cm³) per mole at room temperature and pressure, as stated in the DfE subject content for GCSE Chemistry."],
    ["How many significant figures should I give?", "The same as the least precise value in the question, usually 2 or 3. Keep full values on your calculator until the end, then round once."],
  ];
  const f = faq(qs);
  const cards = CHEM.map(([n, eq]) => [`GCSE chemistry: how do you calculate ${strip(n).toLowerCase()}?`, strip(eq)]);
  return {
    path: "gcse/chemistry/equations/index.html", title: "GCSE Chemistry Equations and Calculations: Full List", updated: U,
    description: "Every GCSE chemistry calculation: moles, Mr, concentration, gas volume, percentage yield, atom economy, Rf and rate, each with a worked example.",
    crumbs: [["GCSE", "gcse/"], ["Chemistry", "gcse/chemistry/"], ["Equations", "gcse/chemistry/equations/"]],
    body: `<h1>GCSE chemistry equations and calculations</h1>
    <p class="answer">GCSE chemistry has ${CHEM.length} calculations to know, from relative formula mass and moles to percentage yield and atom economy. There's no equation sheet, so learn each one; you're given a periodic table with relative atomic masses. Each has a worked example below.</p>
    ${wrap("GCSE chemistry calculations", `<table><thead><tr><th scope="col">Calculation</th><th scope="col">Equation</th><th scope="col">Worked example</th></tr></thead><tbody>${CHEM.map(([n, eq, ex, calc]) => `<tr><th scope="row">${n}</th><td>${eq}</td><td>${ex}${calc ? ` <a href="/tools/${calc}/">Calculator</a>` : ""}</td></tr>`).join("")}</tbody></table>`)}
    <h2 id="tips">Getting the marks</h2>
    <ul><li><b>cm³ to dm³:</b> divide by 1,000.</li><li><b>Use the balanced equation's ratio</b> to go from moles of one substance to moles of another.</li><li><b>Show each step:</b> moles, ratio, then mass or volume. Method marks come even if the final number slips.</li></ul>
    ${f.html}
    <p>Also: <a href="/gcse/chemistry/">GCSE Chemistry: specifications, past papers and 2027 exam dates</a> · <a href="/gcse/physics/equations/">GCSE physics equations</a> · <a href="/tools/chemical-equation-balancer/">Balance an equation</a></p>
    ${sources([DFE_SINGLE, DFE_COMBINED])}`,
    schema: [article("GCSE chemistry equations and calculations", "Every GCSE chemistry calculation with a worked example."), f.schema, flashcardQuiz("GCSE chemistry calculations", "GCSE chemistry", cards, "GCSE")],
  };
}

// ---------- A level maths: DfE Appendix B, formulae to recall ----------
const MATHS = [
  ["Quadratic equations", [["Roots of ax<sup>2</sup> + bx + c = 0", "x = (&minus;b &plusmn; &radic;(b<sup>2</sup> &minus; 4ac)) &divide; 2a"]]],
  ["Laws of indices", [["Multiplying", "a<sup>x</sup> a<sup>y</sup> &equiv; a<sup>x+y</sup>"], ["Dividing", "a<sup>x</sup> &divide; a<sup>y</sup> &equiv; a<sup>x&minus;y</sup>"], ["Power of a power", "(a<sup>x</sup>)<sup>y</sup> &equiv; a<sup>xy</sup>"]]],
  ["Laws of logarithms", [["Definition", "x = a<sup>n</sup> &hArr; n = log<sub>a</sub> x, for a &gt; 0 and x &gt; 0"], ["Adding", "log<sub>a</sub> x + log<sub>a</sub> y &equiv; log<sub>a</sub>(xy)"], ["Subtracting", "log<sub>a</sub> x &minus; log<sub>a</sub> y &equiv; log<sub>a</sub>(x &divide; y)"], ["Powers", "k log<sub>a</sub> x &equiv; log<sub>a</sub>(x<sup>k</sup>)"]]],
  ["Coordinate geometry", [["Line through (x<sub>1</sub>, y<sub>1</sub>) with gradient m", "y &minus; y<sub>1</sub> = m(x &minus; x<sub>1</sub>)"], ["Perpendicular lines", "m<sub>1</sub> m<sub>2</sub> = &minus;1"]]],
  ["Sequences", [["nth term of an arithmetic progression", "u<sub>n</sub> = a + (n &minus; 1)d"], ["nth term of a geometric progression", "u<sub>n</sub> = ar<sup>n&minus;1</sup>"]]],
  ["Trigonometry", [["Sine rule", "a &divide; sin A = b &divide; sin B = c &divide; sin C"], ["Cosine rule", "a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> &minus; 2bc cos A"], ["Area of a triangle", "&frac12; ab sin C"], ["Pythagorean identity", "cos<sup>2</sup> A + sin<sup>2</sup> A &equiv; 1"], ["Secant identity", "sec<sup>2</sup> A &equiv; 1 + tan<sup>2</sup> A"], ["Cosecant identity", "cosec<sup>2</sup> A &equiv; 1 + cot<sup>2</sup> A"], ["Double angle: sine", "sin 2A &equiv; 2 sin A cos A"], ["Double angle: cosine", "cos 2A &equiv; cos<sup>2</sup> A &minus; sin<sup>2</sup> A"], ["Double angle: tangent", "tan 2A &equiv; 2 tan A &divide; (1 &minus; tan<sup>2</sup> A)"]]],
  ["Mensuration", [["Circumference of a circle", "C = 2&pi;r = &pi;d"], ["Area of a circle", "A = &pi;r<sup>2</sup>"], ["Pythagoras' theorem", "c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>"], ["Area of a trapezium", "&frac12;(a + b)h"], ["Volume of a prism", "area of cross-section × length"], ["Arc length (&theta; in radians)", "s = r&theta;"], ["Sector area (&theta; in radians)", "A = &frac12;r<sup>2</sup>&theta;"]]],
  ["Differentiation", [["x<sup>n</sup>", "nx<sup>n&minus;1</sup>"], ["sin kx", "k cos kx"], ["cos kx", "&minus;k sin kx"], ["e<sup>kx</sup>", "ke<sup>kx</sup>"], ["ln x", "1 &divide; x"], ["Sum: f(x) + g(x)", "f&prime;(x) + g&prime;(x)"], ["Product: f(x)g(x)", "f&prime;(x)g(x) + f(x)g&prime;(x)"], ["Chain: f(g(x))", "f&prime;(g(x)) g&prime;(x)"]]],
  ["Integration", [["x<sup>n</sup>", "x<sup>n+1</sup> &divide; (n + 1) + c, n &ne; &minus;1"], ["cos kx", "(1 &divide; k) sin kx + c"], ["sin kx", "&minus;(1 &divide; k) cos kx + c"], ["e<sup>kx</sup>", "(1 &divide; k) e<sup>kx</sup> + c"], ["1 &divide; x", "ln |x| + c, x &ne; 0"], ["f&prime;(x) + g&prime;(x)", "f(x) + g(x) + c"], ["f&prime;(g(x)) g&prime;(x)", "f(g(x)) + c"], ["Area under a curve (y &ge; 0)", "&int;<sub>a</sub><sup>b</sup> y dx"]]],
  ["Vectors", [["Magnitude", "|xi + yj + zk| = &radic;(x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup>)"]]],
  ["Mechanics", [["Weight", "weight = mass × g"], ["Friction", "F &le; &mu;R"], ["Newton's second law", "F = ma"], ["Variable acceleration", "v = dr/dt, a = dv/dt = d<sup>2</sup>r/dt<sup>2</sup>, r = &int;v dt, v = &int;a dt"]]],
  ["Statistics", [["Mean", "x&#772; = &sum;x &divide; n = &sum;fx &divide; &sum;f"], ["Standard normal variable", "Z = (X &minus; &mu;) &divide; &sigma;, where X ~ N(&mu;, &sigma;<sup>2</sup>)"]]],
];
function alevelMaths() {
  const n = MATHS.reduce((s, [, r]) => s + r.length, 0);
  const qs = [
    ["Which A level maths formulae are not in the formula booklet?", `The ones on this page. The Department for Education lists ${n} formulae and identities that every A level Mathematics student must recall, and exam boards may not print them in the booklet, except where one is the starting point of a proof or the result to be proved.`],
    ["Is the A level maths formula booklet the same for every board?", "No. AQA, Edexcel and OCR each publish their own formulae booklet with the formulae you're given. What's common to all boards is the list of formulae you must learn, shown here."],
    ["Do I need to learn the constant acceleration (suvat) equations?", "The DfE content asks students to understand, use and derive the formulae for constant acceleration; whether they're printed in the booklet depends on your board, so check yours. Being able to derive them from v = u + at is the safe option."],
    ["How should I learn these?", `In small groups, a few minutes a day, by writing each one from memory and checking it: <a href="/how-to-take-notes/">active recall</a> beats rereading. Practise using them in questions, not just reciting them.`],
  ];
  const f = faq(qs);
  const cards = MATHS.flatMap(([g, rows]) => rows.map(([what, fm]) => [`A level maths, ${g.toLowerCase()}: ${strip(what)}`, strip(fm)]));
  return {
    path: "a-level/maths/formulae/index.html", title: "A Level Maths Formulae to Learn (Not in the Booklet)", updated: U,
    description: `The ${n} A level maths formulae you must memorise, from the official DfE list: indices, logs, trig identities, calculus, mechanics and statistics.`,
    crumbs: [["A level", "a-level/"], ["Maths", "a-level/maths/"], ["Formulae", "a-level/maths/formulae/"]],
    body: `<h1>A level maths formulae you need to learn</h1>
    <p class="answer">Every A level Mathematics student must know these ${n} formulae and identities without being given them: the Department for Education's list, the same for every exam board. Your board's formulae booklet gives the rest. They cover the quadratic formula, indices and logs, sequences, trigonometric identities, circles and radians, differentiation and integration, vectors, mechanics and statistics.</p>
    ${MATHS.map(([g, rows]) => `<h2>${esc(g)}</h2>${wrap(`${g} formulae`, `<table><thead><tr><th scope="col">What</th><th scope="col">Formula</th></tr></thead><tbody>${rows.map(([w, fm]) => `<tr><th scope="row">${w}</th><td><b>${fm}</b></td></tr>`).join("")}</tbody></table>`)}`).join("")}
    <h2 id="example">A worked example</h2>
    <p>Differentiate y = x<sup>2</sup> sin 3x. Product rule with f = x<sup>2</sup> (f&prime; = 2x) and g = sin 3x (g&prime; = 3 cos 3x): <b>dy/dx = 2x sin 3x + 3x<sup>2</sup> cos 3x</b>.</p>
    ${f.html}
    <p>Also: <a href="/a-level/maths/">A level Maths: specifications, past papers and 2027 exam dates</a> · <a href="/tools/quadratic-equation-solver/">Quadratic equation solver</a> · <a href="/tools/standard-deviation-calculator/">Standard deviation calculator</a></p>
    ${sources([DFE_MATHS])}
    <p class="small">The formula list is adapted from the DfE's subject content, Crown copyright 2014, under the Open Government Licence v3.0.</p>`,
    schema: [article("A level maths formulae to learn", "The DfE list of formulae A level maths students must recall."), f.schema, flashcardQuiz("A level maths formulae", "A level mathematics", cards, "A level")],
  };
}

// ---------- A level physics: constants and core equations ----------
// [quantity, symbol, exact or CODATA 2018 value, value boards typically print, exact?]
const CONST = [
  ["Speed of light in a vacuum", "c", "299 792 458 m s<sup>&minus;1</sup>", "3.00 × 10<sup>8</sup> m s<sup>&minus;1</sup>", 1],
  ["Planck constant", "h", "6.626 070 15 × 10<sup>&minus;34</sup> J s", "6.63 × 10<sup>&minus;34</sup> J s", 1],
  ["Elementary charge", "e", "1.602 176 634 × 10<sup>&minus;19</sup> C", "1.60 × 10<sup>&minus;19</sup> C", 1],
  ["Boltzmann constant", "k", "1.380 649 × 10<sup>&minus;23</sup> J K<sup>&minus;1</sup>", "1.38 × 10<sup>&minus;23</sup> J K<sup>&minus;1</sup>", 1],
  ["Avogadro constant", "N<sub>A</sub>", "6.022 140 76 × 10<sup>23</sup> mol<sup>&minus;1</sup>", "6.02 × 10<sup>23</sup> mol<sup>&minus;1</sup>", 1],
  ["Molar gas constant", "R", "8.314 462 618… J mol<sup>&minus;1</sup> K<sup>&minus;1</sup> (= N<sub>A</sub>k)", "8.31 J mol<sup>&minus;1</sup> K<sup>&minus;1</sup>", 1],
  ["Gravitational constant", "G", "6.674 30 × 10<sup>&minus;11</sup> N m<sup>2</sup> kg<sup>&minus;2</sup>", "6.67 × 10<sup>&minus;11</sup> N m<sup>2</sup> kg<sup>&minus;2</sup>", 0],
  ["Permittivity of free space", "&epsilon;<sub>0</sub>", "8.854 187 8128 × 10<sup>&minus;12</sup> F m<sup>&minus;1</sup>", "8.85 × 10<sup>&minus;12</sup> F m<sup>&minus;1</sup>", 0],
  ["Permeability of free space", "&mu;<sub>0</sub>", "1.256 637 062 12 × 10<sup>&minus;6</sup> N A<sup>&minus;2</sup> (very close to 4&pi; × 10<sup>&minus;7</sup>)", "4&pi; × 10<sup>&minus;7</sup> H m<sup>&minus;1</sup>", 0],
  ["Electron rest mass", "m<sub>e</sub>", "9.109 383 7015 × 10<sup>&minus;31</sup> kg", "9.11 × 10<sup>&minus;31</sup> kg", 0],
  ["Proton rest mass", "m<sub>p</sub>", "1.672 621 923 69 × 10<sup>&minus;27</sup> kg", "1.67 × 10<sup>&minus;27</sup> kg", 0],
  ["Standard acceleration of free fall", "g", "9.806 65 m s<sup>&minus;2</sup> (a defined standard value)", "9.81 m s<sup>&minus;2</sup>", 1],
];
const PEQ = [
  ["Mechanics", [["Constant acceleration", "v = u + at; s = ut + &frac12;at<sup>2</sup>; v<sup>2</sup> = u<sup>2</sup> + 2as; s = &frac12;(u + v)t"], ["Force and momentum", "F = ma = &Delta;(mv) &divide; &Delta;t"], ["Work and power", "W = Fs cos &theta;; P = Fv"], ["Projectiles", "horizontal and vertical motion treated separately; only the vertical accelerates (g)"]]],
  ["Materials", [["Hooke's law", "F = k&Delta;L"], ["Stress and strain", "stress = F &divide; A; strain = &Delta;L &divide; L; Young modulus = stress &divide; strain"], ["Elastic energy", "E = &frac12;F&Delta;L"]]],
  ["Electricity", [["Resistivity", "R = &rho;L &divide; A"], ["e.m.f. and internal resistance", "&epsilon; = I(R + r)"], ["Resistors in series and parallel", "R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + …; 1/R<sub>T</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + …"], ["Capacitance", "C = Q &divide; V; E = &frac12;QV; Q = Q<sub>0</sub>e<sup>&minus;t/RC</sup>"]]],
  ["Waves and quantum", [["Wave speed", "v = f&lambda;"], ["Double slit", "&lambda; = ws &divide; D"], ["Diffraction grating", "d sin &theta; = n&lambda;"], ["Refractive index", "n = c &divide; c<sub>s</sub>; n<sub>1</sub> sin &theta;<sub>1</sub> = n<sub>2</sub> sin &theta;<sub>2</sub>"], ["Photon energy", "E = hf = hc &divide; &lambda;"], ["Photoelectric effect", "hf = &phi; + E<sub>k(max)</sub>"], ["de Broglie wavelength", "&lambda; = h &divide; mv"]]],
  ["Circular motion and oscillations", [["Angular speed", "&omega; = v &divide; r = 2&pi;f"], ["Centripetal acceleration", "a = v<sup>2</sup> &divide; r = &omega;<sup>2</sup>r"], ["Simple harmonic motion", "a = &minus;&omega;<sup>2</sup>x; x = A cos &omega;t"], ["Mass-spring and pendulum periods", "T = 2&pi;&radic;(m &divide; k); T = 2&pi;&radic;(l &divide; g)"]]],
  ["Thermal and gases", [["Specific heat and latent heat", "Q = mc&Delta;&theta;; Q = mL"], ["Ideal gas", "pV = nRT = NkT"], ["Kinetic theory", "pV = &frac13;Nm(c<sub>rms</sub>)<sup>2</sup>"]]],
  ["Fields", [["Gravitational force and field", "F = Gm<sub>1</sub>m<sub>2</sub> &divide; r<sup>2</sup>; g = GM &divide; r<sup>2</sup>"], ["Electric force and field", "F = Q<sub>1</sub>Q<sub>2</sub> &divide; 4&pi;&epsilon;<sub>0</sub>r<sup>2</sup>; E = V &divide; d (uniform field)"], ["Magnetic force", "F = BIl; F = BQv"], ["Induction", "&epsilon; = &minus;N &Delta;&Phi; &divide; &Delta;t"]]],
  ["Nuclear", [["Radioactive decay", "A = &lambda;N; N = N<sub>0</sub>e<sup>&minus;&lambda;t</sup>; t<sub>&frac12;</sub> = ln 2 &divide; &lambda;"], ["Mass-energy", "E = mc<sup>2</sup>"]]],
];
function alevelPhysics() {
  const qs = [
    ["Which constants are exact?", "Since the SI was redefined in 2019, the speed of light, the Planck constant, the elementary charge, the Boltzmann constant and the Avogadro constant are exact by definition. The others are measured, so their values carry an uncertainty and are updated by CODATA."],
    ["Which value should I use in the exam?", "The one printed in your board's data booklet, usually to three significant figures as in the right-hand column. Using a more precise value won't lose marks, but matching the booklet makes your answer match the mark scheme."],
    ["Is g 9.81 or 9.8?", "Most A level physics data booklets give g = 9.81 m s⁻² (or N kg⁻¹). GCSE often uses 9.8 N/kg. Use the value the question or your booklet gives."],
    ["Are the equations on this page given in the exam?", "Most A level physics equations are given in each board's data and formulae booklet, but the booklets differ and some relationships aren't printed. Use this page to understand them; use your board's booklet in practice papers so you know exactly what you'll have."],
  ];
  const f = faq(qs);
  const cards = CONST.map(([q, s, , typ]) => [`Value of the ${q.toLowerCase()} (${strip(s)})`, strip(typ)]);
  return {
    path: "a-level/physics/constants-and-equations/index.html", title: "A Level Physics Constants and Equations Sheet", updated: U,
    description: "A level physics constants with exact and exam-booklet values (c, h, e, G, k, NA, ε0, me), and the core equations from mechanics to nuclear, in one place.",
    crumbs: [["A level", "a-level/"], ["Physics", "a-level/physics/"], ["Constants and equations", "a-level/physics/constants-and-equations/"]],
    body: `<h1>A level physics constants and equations</h1>
    <p class="answer">The physical constants used in A level physics, each with its exact or best measured value and the rounded value exam boards print, followed by the core equations topic by topic. Your board's data and formulae booklet is what you'll have in the exam; this page explains what's in it.</p>
    <h2 id="constants">Physical constants</h2>
    ${wrap("Physical constants", `<table><thead><tr><th scope="col">Constant</th><th scope="col">Symbol</th><th scope="col">Value</th><th scope="col">Value used in exams</th></tr></thead><tbody>${CONST.map(([q, s, v, t, ex]) => `<tr><th scope="row">${esc(q)}</th><td>${s}</td><td>${v}${ex ? " <span class=\"small\">(exact)</span>" : ""}</td><td>${t}</td></tr>`).join("")}</tbody></table>`)}
    <p class="small">Exact values: the 2019 SI definitions (g<sub>n</sub> is a defined standard). Measured values: CODATA 2018.</p>
    <h2 id="equations">Core equations by topic</h2>
    ${PEQ.map(([g, rows]) => `<h3>${esc(g)}</h3>${wrap(`${g} equations`, `<table><thead><tr><th scope="col">Relationship</th><th scope="col">Equations</th></tr></thead><tbody>${rows.map(([w, e]) => `<tr><th scope="row">${esc(w)}</th><td>${e}</td></tr>`).join("")}</tbody></table>`)}`).join("")}
    <h2 id="example">A worked example</h2>
    <p>Find the energy of a photon of wavelength 500 nm. E = hc &divide; &lambda; = (6.63 × 10<sup>&minus;34</sup> × 3.00 × 10<sup>8</sup>) &divide; (500 × 10<sup>&minus;9</sup>) = <b>3.98 × 10<sup>&minus;19</sup> J</b>, or 2.49 eV (dividing by 1.60 × 10<sup>&minus;19</sup>).</p>
    ${f.html}
    <p>Also: <a href="/a-level/physics/">A level Physics: specifications, past papers and 2027 exam dates</a> · <a href="/gcse/physics/equations/">GCSE physics equations</a> · <a href="/tools/unit-converter/">Unit converter</a></p>
    ${sources([BIPM, NIST])}`,
    schema: [article("A level physics constants and equations", "Physical constants and core A level physics equations."), f.schema, flashcardQuiz("A level physics constants", "A level physics", cards, "A level")],
  };
}

/** the sheets each subject hub links to: hub path → [[href, label]] */
export const SHEETS = {
  "gcse/physics": [["/gcse/physics/equations/", "GCSE physics equations: the full list with examples"]],
  "gcse/chemistry": [["/gcse/chemistry/equations/", "GCSE chemistry equations and calculations"]],
  "a-level/maths": [["/a-level/maths/formulae/", "A level maths formulae you must learn"]],
  "a-level/physics": [["/a-level/physics/constants-and-equations/", "A level physics constants and equations"]],
};
/** the next step on every formula sheet: learn the list with flashcards (pdf-to-flashcards takes pasted text) */
export const learnCta = (what, practise = "practise") => ({ title: `Learn these ${what} with flashcards`, why: `Paste the ${what} you need to learn, or your own notes, and get flashcards checked against what you pasted, then ${practise} them a little every day. Free, and no account needed to try it.`,
  actions: [{ label: "Make flashcards", icon: "upload", href: "/pdf-to-flashcards/" }, { label: "Plan your revision", icon: "calendar", href: "/tools/revision-timetable-generator/", soft: true }] });
const WHAT = { "gcse/physics/equations/index.html": "equations", "gcse/chemistry/equations/index.html": "equations", "a-level/maths/formulae/index.html": "formulae", "a-level/physics/constants-and-equations/index.html": "equations" };
export const ws6Pages = () => [gcsePhysics(), gcseChemistry(), alevelMaths(), alevelPhysics()].map((p) => ({ ...p, cta: learnCta(WHAT[p.path]) }));
export const WS6 = { PHY, CHEM, MATHS, CONST };
