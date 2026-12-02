// Topic clusters (/revision/<topic>/): one page per topic that students search for from many angles (learn it,
// calculate it, practise it, remember it), connecting Gradify's free calculators, the course lessons that teach it,
// the key ideas and formulae, a worked example, the common mistakes and practice questions with answers. The
// questions turn into flashcards in one tap. Written for GCSE and A level in general: no exam board is claimed
// (kit/curriculum/coverage.js), so each page says to check the student's own specification.
import { esc } from "./shell.mjs";
import { actionCard } from "../../kit/core/action-card.js";
import { readFileSync } from "node:fs";

const catalogue = JSON.parse(readFileSync(new URL("../../kit/api/v1/catalogue.json", import.meta.url), "utf8")).courses;
const syllabus = (slug) => JSON.parse(readFileSync(new URL(`../../kit/api/v1/courses/${slug}.json`, import.meta.url), "utf8"));
const U = "2026-12-02";

export const CLUSTERS = [
  {
    slug: "quantitative-chemistry", course: "chemistry", subject: "Chemistry",
    title: "Quantitative Chemistry Revision: Moles, Yield and Questions", h1: "Quantitative chemistry revision",
    description: "Quantitative chemistry made clear: moles, Mr, concentration, reacting masses, yield and atom economy, with free calculators, worked examples and practice questions.",
    answer: "Quantitative chemistry is the maths of chemistry: working out how much of a substance you have (moles), how much reacts and forms (reacting masses), how concentrated a solution is, and how efficient a reaction is (percentage yield and atom economy). Almost every calculation goes through moles: moles = mass ÷ Mr.",
    tools: [["relative-formula-mass-calculator", "Relative formula mass (Mr)"], ["moles-calculator", "Moles and gas volumes"], ["chemical-equation-balancer", "Balance an equation"], ["molarity-calculator", "Concentration"], ["titration-calculator", "Titration"], ["dilution-calculator", "Dilution"], ["percentage-yield-calculator", "Percentage yield"], ["atom-economy-calculator", "Atom economy"], ["empirical-formula-calculator", "Empirical formula"]],
    lessons: ["u01-11", "u01-12", "u01-13", "u01-14", "u01-15", "u01-16", "u01-17", "u01-18", "u01-19", "u01-20", "u01-21", "u09-14"],
    ideas: [["Relative formula mass (Mr)", "Add up the relative atomic masses (Ar) of every atom in the formula. Mr of H₂O = 2 × 1 + 16 = 18."],
      ["The mole", "6.02 × 10²³ particles (the Avogadro constant). One mole of a substance has a mass in grams equal to its Mr."],
      ["Moles from mass", "moles = mass (g) ÷ Mr, so mass = moles × Mr."],
      ["Concentration", "mol/dm³ = moles ÷ volume in dm³; g/dm³ = mass ÷ volume in dm³. Divide cm³ by 1,000 to get dm³."],
      ["Reacting masses", "Convert to moles, use the ratio from the balanced equation, then convert back to grams."],
      ["Limiting reactant", "The reactant that runs out first; it decides how much product forms. The other is in excess."],
      ["Percentage yield", "actual yield ÷ theoretical yield × 100."],
      ["Atom economy", "Mr of the desired product ÷ total Mr of all reactants × 100, using the balanced equation."],
      ["Gas volume (higher tier and A level)", "At room temperature and pressure one mole of any gas occupies 24 dm³."]],
    worked: ["Reacting masses: what mass of magnesium oxide forms from 4.8 g of magnesium? 2Mg + O₂ → 2MgO.", "Moles of Mg = 4.8 ÷ 24 = 0.20 mol. The ratio Mg : MgO is 2 : 2, so 0.20 mol of MgO forms. Mass = 0.20 × 40 = 8.0 g."],
    mistakes: ["Leaving volumes in cm³: concentration needs dm³ (÷ 1,000).", "Using the mass ratio instead of the mole ratio from the equation.", "Forgetting to multiply out brackets: Ca(OH)₂ has two oxygen and two hydrogen atoms.", "In atom economy, forgetting to multiply each Mr by its number in the balanced equation.", "Rounding halfway through: keep full values until the final answer, then round to the data's significant figures."],
    questions: [["What is the Mr of sulfuric acid, H₂SO₄? (H = 1, S = 32, O = 16)", "98 (2 + 32 + 64)"],
      ["How many moles are in 4.4 g of carbon dioxide, CO₂? (Mr = 44)", "0.10 mol (4.4 ÷ 44)"],
      ["What is the mass of 0.25 mol of sodium hydroxide, NaOH? (Mr = 40)", "10 g (0.25 × 40)"],
      ["0.50 mol of a solute is dissolved to make 250 cm³ of solution. What is its concentration?", "2.0 mol/dm³ (0.50 ÷ 0.250)"],
      ["A reaction could make 12.0 g of product, but 9.0 g is collected. What is the percentage yield?", "75% (9.0 ÷ 12.0 × 100)"],
      ["What is the atom economy for making hydrogen by CH₄ + H₂O → CO + 3H₂? (Mr: CH₄ 16, H₂O 18, H₂ 2)", "17.6% (3 × 2 = 6, ÷ (16 + 18) = 34, × 100)"],
      ["What volume does 0.50 mol of a gas take up at room temperature and pressure?", "12 dm³ (0.50 × 24)"],
      ["What mass of magnesium oxide forms from 4.8 g of magnesium? 2Mg + O₂ → 2MgO (Mg = 24, MgO = 40)", "8.0 g (0.20 mol Mg → 0.20 mol MgO × 40)"]],
    checklist: ["Calculate Mr from a formula, including brackets", "Convert between mass, moles and number of particles", "Balance an equation and use its mole ratio", "Find the limiting reactant", "Calculate concentration in mol/dm³ and g/dm³", "Calculate percentage yield and atom economy, and explain why yields fall short"],
  },
  {
    slug: "genetic-crosses", course: "biology", subject: "Biology",
    title: "Genetic Crosses and Inheritance: Punnett Squares Explained", h1: "Genetic crosses and inheritance",
    description: "Genetic crosses explained: alleles, genotypes, Punnett squares, 3 : 1 and 9 : 3 : 3 : 1 ratios, codominance and sex linkage, with free calculators and practice questions.",
    answer: "A genetic cross predicts the offspring of two parents. Write each parent's gametes, combine them in a Punnett square, then count the genotypes and phenotypes. Two heterozygous parents (Aa × Aa) give a 3 : 1 ratio of dominant to recessive phenotypes; a dihybrid cross of two double heterozygotes (AaBb × AaBb) gives 9 : 3 : 3 : 1.",
    tools: [["punnett-square-calculator", "Punnett squares"], ["chi-squared-calculator", "Chi-squared test"], ["hardy-weinberg-calculator", "Hardy–Weinberg"]],
    lessons: ["u04-06", "u04-20", "u04-21", "u04-22", "u04-23", "u04-24", "u04-25", "u04-26", "u04-27", "u04-30"],
    ideas: [["Allele", "A version of a gene. Each body cell carries two alleles of each gene (one from each parent); each gamete carries one."],
      ["Dominant and recessive", "A dominant allele (capital letter) shows its effect with one copy; a recessive allele (lower case) only with two copies."],
      ["Homozygous and heterozygous", "Two identical alleles (AA or aa) or two different alleles (Aa)."],
      ["Genotype and phenotype", "The alleles an organism has, and the characteristic that results."],
      ["Monohybrid ratio", "Aa × Aa gives genotypes 1 AA : 2 Aa : 1 aa and phenotypes 3 dominant : 1 recessive."],
      ["Dihybrid ratio", "AaBb × AaBb gives 9 : 3 : 3 : 1, when the genes are not linked."],
      ["Codominance", "Both alleles are expressed in the heterozygote, as in blood group AB."],
      ["Sex linkage", "A gene on the X chromosome. Males have one X, so a recessive X-linked allele shows in males with just one copy."],
      ["Chi-squared test", "Tests whether the difference between observed and expected ratios is small enough to be due to chance."]],
    worked: ["Cystic fibrosis is caused by a recessive allele (f). Two carriers (Ff × Ff) have a child. What is the chance the child has cystic fibrosis?", "Gametes: F or f from each parent. Square: FF, Ff, Ff, ff. One in four is ff, so the chance is 1 in 4 (25%); two in four (50%) are carriers like their parents."],
    mistakes: ["Mixing up genotype (the letters) and phenotype (the characteristic).", "Writing a gamete with two alleles of the same gene: each gamete has one.", "Treating a ratio as an exact count: 3 : 1 is a probability for each child, not a guarantee in a family of four.", "In sex linkage, giving the Y chromosome an allele: write XᵇY, not bbY.", "In Hardy–Weinberg, using q² for carriers: carriers are 2pq."],
    questions: [["T (tall) is dominant to t. What proportion of offspring from Tt × tt will be tall?", "50% (Tt and tt in equal numbers)"],
      ["Two carriers of cystic fibrosis (Ff × Ff) have a child. What is the chance the child is a carrier?", "50% (2 of the 4 outcomes are Ff)"],
      ["What phenotype ratio does a dihybrid cross AaBb × AaBb give, with unlinked genes?", "9 : 3 : 3 : 1"],
      ["What phenotype ratio does AaBb × aabb give?", "1 : 1 : 1 : 1"],
      ["Red-green colour blindness is X-linked recessive. A carrier mother (XᴮXᵇ) and a father with normal vision (XᴮY) have a son. What is the chance he is colour blind?", "50% (the son gets Xᵇ from his mother half the time)"],
      ["Parents with blood groups A (IᴬIᴼ) and B (IᴮIᴼ) have a child. Which blood groups are possible?", "A, B, AB and O, each with a 25% chance"],
      ["In a population, 4% have a recessive condition (q² = 0.04). What proportion are carriers?", "32% (q = 0.2, p = 0.8, 2pq = 0.32)"]],
    checklist: ["Define gene, allele, genotype and phenotype", "Draw a Punnett square for a monohybrid cross", "Give ratios as probabilities and percentages", "Explain codominance with blood groups", "Work out an X-linked cross", "Use a chi-squared test to compare observed and expected results"],
  },
  {
    slug: "ecology-sampling", course: "ecology", subject: "Ecology",
    title: "Ecology Sampling and Biodiversity: Methods and Calculations", h1: "Ecology sampling and biodiversity calculations",
    description: "Ecology fieldwork made simple: quadrats, transects, mark-release-recapture and Simpson's diversity index, with free calculators, worked examples and practice questions.",
    answer: "Ecologists can't count every organism, so they sample: quadrats placed at random coordinates to estimate how many plants live in an area, transects to see how a distribution changes along a gradient, and mark-release-recapture to estimate the size of a population of animals. Diversity indices such as Simpson's combine how many species there are with how evenly individuals are spread between them.",
    tools: [["lincoln-index-calculator", "Mark-release-recapture"], ["simpsons-diversity-index-calculator", "Simpson's diversity index"], ["standard-deviation-calculator", "Standard deviation"], ["chi-squared-calculator", "Chi-squared test"]],
    lessons: ["u02-02", "u02-04", "u06-01", "u06-02", "u06-13", "u09-06", "u09-07", "u09-08", "u09-09", "u09-10"],
    ideas: [["Random sampling", "Use random coordinates (for example from a random number generator on a grid) so quadrat positions aren't chosen by eye, which would bias the results."],
      ["Quadrat estimate", "Population ≈ mean number per quadrat × (total area ÷ area of one quadrat)."],
      ["Transect", "A line across a habitat, sampled at regular intervals, to show how a species' distribution changes with a factor such as light or distance from the sea."],
      ["Abundance", "How many of a species there are: counted, or estimated as percentage cover or frequency."],
      ["Mark-release-recapture", "Population ≈ (first sample × second sample) ÷ marked individuals in the second sample (the Lincoln index)."],
      ["Species richness and evenness", "Richness is the number of species; evenness is how equal their numbers are. Diversity combines both."],
      ["Simpson's diversity index", "D = 1 − Σn(n − 1) ÷ N(N − 1); closer to 1 means more diverse. Some courses use the reciprocal form."]],
    worked: ["12 quadrats, each 0.25 m², are placed at random in a 1,200 m² field. They contain 36 daisies in total. Estimate the number of daisies in the field.", "Mean per quadrat = 36 ÷ 12 = 3 daisies per 0.25 m², which is 12 per m². Estimate = 12 × 1,200 = 14,400 daisies."],
    mistakes: ["Forgetting to scale up by the quadrat's area: 3 per 0.25 m² is 12 per m², not 3.", "Choosing quadrat positions by eye instead of random coordinates.", "Recapturing too soon, before marked animals have mixed back in, or so late that births and deaths matter.", "Confusing species richness with diversity: two habitats with the same species can differ greatly in evenness.", "Using too few quadrats: more samples give a more reliable mean."],
    questions: [["12 quadrats of 0.25 m² contain 36 daisies in total. Estimate the population in a 1,200 m² field.", "14,400 (3 per quadrat = 12 per m², × 1,200)"],
      ["50 snails are marked and released. Later 40 are caught and 10 are marked. Estimate the population.", "200 (50 × 40 ÷ 10)"],
      ["Two species have 5 individuals each. What is Simpson's index of diversity, D?", "0.556 (1 − 40 ÷ 90)"],
      ["Why are quadrats placed at random coordinates?", "To avoid bias, so the sample represents the whole area"],
      ["When would you use a transect instead of random quadrats?", "To see how a species' distribution changes along a gradient, such as from shade into light"],
      ["Give two assumptions of mark-release-recapture.", "Any two of: no births, deaths or migration between samples; marks don't wear off or affect survival; marked animals mix back in fully"]],
    checklist: ["Describe random sampling with quadrats", "Estimate a population from quadrat counts", "Choose between quadrats and a transect", "Estimate population size by mark-release-recapture and state its assumptions", "Calculate Simpson's diversity index and explain what it shows"],
  },
  {
    slug: "physics-calculations", course: "physics", subject: "Physics",
    title: "Physics Calculations: Speed, Ohm's Law and Power Practice", h1: "Physics calculations: motion and electricity",
    description: "Physics equations made simple: speed, acceleration, V = IR, charge, power and energy, series and parallel resistance, with free calculators and practice questions.",
    answer: "Most motion and electricity questions use a handful of equations: speed = distance ÷ time, acceleration = change in velocity ÷ time, V = IR, Q = It, P = VI and E = Pt. The marks are usually lost on units, not the physics: convert km to m, minutes to seconds and mA to A before you substitute.",
    tools: [["speed-distance-time-calculator", "Speed, distance and time"], ["ohms-law-calculator", "Ohm's law and power"], ["specific-heat-capacity-calculator", "Specific heat capacity"], ["unit-converter", "Unit converter"], ["significant-figures-calculator", "Significant figures"]],
    lessons: ["u04-01", "u04-02", "u04-03", "u04-21", "u15-09", "u16-01", "u16-02", "u16-03", "u16-05", "u16-09"],
    ideas: [["Speed", "speed (m/s) = distance (m) ÷ time (s). Velocity is speed in a given direction."],
      ["Acceleration", "acceleration (m/s²) = change in velocity (m/s) ÷ time taken (s)."],
      ["Ohm's law", "potential difference V (volts) = current I (amps) × resistance R (ohms)."],
      ["Charge", "charge Q (coulombs) = current I (amps) × time t (seconds)."],
      ["Power", "P = VI = I²R; power is measured in watts (joules per second)."],
      ["Energy transferred", "E (joules) = power (watts) × time (seconds)."],
      ["Series circuits", "The same current everywhere; total resistance R = R₁ + R₂; the potential differences add up to the supply."],
      ["Parallel circuits", "The same potential difference across each branch; the total resistance is less than the smallest branch (1/R = 1/R₁ + 1/R₂)."]],
    worked: ["A 230 V kettle draws a current of 10 A for 2 minutes. How much energy does it transfer?", "Power = V × I = 230 × 10 = 2,300 W. Time = 2 × 60 = 120 s. Energy = 2,300 × 120 = 276,000 J (276 kJ)."],
    mistakes: ["Leaving time in minutes or hours when the equation needs seconds.", "Using km/h where m/s is needed: divide km/h by 3.6.", "Forgetting to convert milliamps: 250 mA = 0.25 A.", "Adding resistances in parallel as if they were in series.", "Giving an answer without units, or to more significant figures than the data."],
    questions: [["A car travels 150 km in 2.5 hours. What is its average speed in km/h and in m/s?", "60 km/h, which is 16.7 m/s (60 ÷ 3.6)"],
      ["A runner speeds up from 2 m/s to 8 m/s in 3 s. What is the acceleration?", "2 m/s² ((8 − 2) ÷ 3)"],
      ["What current flows through a 12 Ω resistor with 6 V across it?", "0.5 A (6 ÷ 12)"],
      ["A current of 2 A flows for 30 s. How much charge flows?", "60 C (2 × 30)"],
      ["A 230 V kettle draws 10 A. What is its power, and how much energy does it transfer in 2 minutes?", "2,300 W; 276,000 J (2,300 × 120)"],
      ["What is the total resistance of 4 Ω and 6 Ω in series, and in parallel?", "10 Ω in series; 2.4 Ω in parallel (1/R = 1/4 + 1/6)"]],
    checklist: ["Recall and rearrange speed, acceleration, V = IR, Q = It, P = VI and E = Pt", "Convert units before substituting", "Work out total resistance in series and parallel", "Explain why parallel resistance is less than either branch", "Give answers with units and sensible significant figures"],
  },
];

// the text a question set becomes in the app: "Q: … A: …" lines make clean flashcards
const asNotes = (c) => c.questions.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n\n");

function clusterPage(c) {
  const course = catalogue.find((x) => x.slug === c.course), syl = syllabus(c.course);
  const lessons = c.lessons.map((id) => { for (const u of syl.units) { const l = u.lessons.find((x) => x.id === id); if (l) return { ...l, unit: u }; } return null; }).filter(Boolean);
  const unitPages = [...new Set(lessons.map((l) => l.unit.id))];
  const notesHref = `/app.html#/new?title=${encodeURIComponent(`${c.h1}: practice questions`)}&text=${encodeURIComponent(asNotes(c))}`;
  return {
    path: `revision/${c.slug}/index.html`, title: c.title, description: c.description, updated: U, ogType: "article",
    crumbs: [["Revision topics", "revision/"], [c.h1, `revision/${c.slug}/`]],
    schema: [{ "@type": "LearningResource", name: c.h1, description: c.description, url: `https://getgradify.com/revision/${c.slug}/`, learningResourceType: ["Practice problems", "Calculator", "Revision notes"], educationalLevel: ["GCSE", "A level"], about: c.subject, isAccessibleForFree: true, inLanguage: "en-GB", publisher: { "@id": "https://getgradify.com/#org" } }],
    body: `<h1>${esc(c.h1)}</h1><p class="answer">${esc(c.answer)}</p>
    <p class="sub">Written for GCSE and A level ${esc(c.subject.toLowerCase())}. Exam boards differ in what they include, so check your own specification.</p>
    <h2>Work it out: free calculators</h2><ul class="cards">${c.tools.map(([t, n]) => `<li><a href="/tools/${t}/" data-cta="cluster-tool">${esc(n)}</a><span>with every step of the working</span></li>`).join("")}</ul>
    <h2>Key ideas and formulae</h2><dl class="cluster-ideas">${c.ideas.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>
    <h2>Worked example</h2><p><b>${esc(c.worked[0])}</b></p><p>${esc(c.worked[1])}</p>
    <h2>Common mistakes</h2><ul>${c.mistakes.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
    <h2>Practice questions</h2><p>Try each one, then open the answer.</p>
    <ol class="cluster-qs">${c.questions.map(([q, a]) => `<li><p>${esc(q)}</p><details><summary>Show the answer</summary><p>${esc(a)}</p></details></li>`).join("")}</ol>
    ${actionCard({ kicker: "Remember them", title: `Turn these ${c.questions.length} questions into flashcards`, why: "Gradify makes them into a study pack and brings each one back just before you'd forget it. Free, no account needed.", art: false, cls: "compact", actions: [{ label: "Make my flashcards", icon: "upload", href: notesHref, attrs: 'data-cta="cluster-cards"' }, { label: "Plan my revision", icon: "calendar", href: "/tools/revision-timetable-generator/", soft: true, attrs: 'data-cta="cluster-plan"' }] })}
    <h2>Learn it properly: free ${esc(course.name)} lessons</h2><ul class="cards">${lessons.map((l) => `<li><a href="${course.page}#/lesson/${l.id}" data-cta="cluster-lesson">${esc(l.title)}</a><span>${esc(l.unit.title)}</span></li>`).join("")}</ul>
    <p>Flashcards and a quiz for each unit: ${unitPages.map((u) => { const unit = syl.units.find((x) => x.id === u); return `<a href="/topics/${c.course}/${u}/">${esc(unit.title)}</a>`; }).join(", ")}.</p>
    <h2>Revision checklist</h2><p>Can you…</p><ul class="cluster-check">${c.checklist.map((x) => `<li>${esc(x)}?</li>`).join("")}</ul>
    <h2>More revision topics</h2><ul class="cards">${CLUSTERS.filter((x) => x !== c).map((x) => `<li><a href="/revision/${x.slug}/">${esc(x.h1)}</a></li>`).join("")}</ul>`,
  };
}

function clusterIndex() {
  return {
    path: "revision/index.html", title: "Revision Topics: Calculators, Questions and Lessons", description: "Free revision topics for GCSE and A level: each brings together calculators, key formulae, worked examples, common mistakes and practice questions with answers.", updated: U, ogType: "website",
    crumbs: [["Revision topics", "revision/"]],
    body: `<h1>Revision topics</h1><p class="answer">Each topic brings everything together in one place: free calculators that show the working, the key ideas and formulae, a worked example, the mistakes that cost marks, practice questions with answers, and the lessons that teach it. Turn any question set into flashcards in one tap.</p>
    <ul class="cards">${CLUSTERS.map((c) => `<li><a href="/revision/${c.slug}/">${esc(c.h1)}</a><span>${esc(c.subject)} · ${c.tools.length} calculators · ${c.questions.length} practice questions</span></li>`).join("")}</ul>
    <p>Looking for something else? Browse <a href="/subjects/">every subject</a>, the <a href="/tools/">free study tools</a> or <a href="/exam-prep/">exam preparation</a>.</p>`,
  };
}

export const clusterOfTool = (slug) => CLUSTERS.find((c) => c.tools.some(([t]) => t === slug)) || null;
export function clusterPages() { return [clusterIndex(), ...CLUSTERS.map(clusterPage)]; }
