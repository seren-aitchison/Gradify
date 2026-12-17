// Topic clusters (/revision/<topic>/): one page per topic that students search for from many angles (learn it,
// calculate it, practise it, remember it), connecting Gradify's free calculators, the course lessons that teach it,
// the key ideas and formulae, a worked example, the common mistakes and practice questions with answers. The
// questions turn into flashcards in one tap. Written for GCSE and A level in general: no exam board is claimed
// (kit/curriculum/coverage.js), so each page says to check the student's own specification.
import { esc, SUBJECT_FIRST } from "./shell.mjs";
import { actionCard } from "../../kit/core/action-card.js";
import { readFileSync, existsSync } from "node:fs";

const catalogue = JSON.parse(readFileSync(new URL("../../kit/api/v1/catalogue.json", import.meta.url), "utf8")).courses;
const syllabus = (slug) => JSON.parse(readFileSync(new URL(`../../kit/api/v1/courses/${slug}.json`, import.meta.url), "utf8"));
const U = "2026-12-02";

export const CLUSTERS = [
  {
    slug: "quantitative-chemistry", terms: ["concentration", "conservation-law", "electrolysis", "oxidation-state"], course: "chemistry", subject: "Chemistry",
    title: "Quantitative Chemistry Revision: Moles, Yield and Questions", h1: "Quantitative chemistry revision",
    description: "Moles, Mr, concentration, reacting masses, yield and atom economy: free calculators, a worked example, common mistakes and practice questions.",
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
    slug: "genetic-crosses", terms: [], course: "biology", subject: "Biology",
    title: "Genetic Crosses and Inheritance: Punnett Squares Explained", h1: "Genetic crosses and inheritance",
    description: "Alleles, Punnett squares, 3 : 1 and 9 : 3 : 3 : 1 ratios, codominance and sex linkage: free calculators, worked examples and practice questions.",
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
    slug: "ecology-sampling", terms: ["biodiversity", "population", "random-sampling", "stratified-sampling", "species-richness"], course: "ecology", subject: "Ecology",
    title: "Ecology Sampling and Biodiversity: Methods and Calculations", h1: "Ecology sampling and biodiversity calculations",
    description: "Quadrats, transects, mark-release-recapture and Simpson's diversity index: free calculators, a worked example and practice questions.",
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
    slug: "physics-calculations", terms: ["velocity", "acceleration", "kinetic-energy", "power", "internal-energy", "angular-velocity", "weight", "frequency", "centre-of-mass"], course: "physics", subject: "Physics",
    title: "Physics Calculations: Speed, Ohm's Law and Power Practice", h1: "Physics calculations: motion and electricity",
    description: "Speed, acceleration, V = IR, charge, power, energy and resistance in circuits: free calculators, worked examples and practice questions.",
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
  {
    slug: "chemical-bonding", terms: ["covalent-bond", "electronegativity", "giant-covalent-structure", "hydrogen-bond", "polarisation", "unit-cell"], course: "chemistry", subject: "Chemistry",
    title: "Chemical Bonding: Ionic, Covalent and Metallic Explained", h1: "Chemical bonding: ionic, covalent and metallic",
    description: "Ionic, covalent and metallic bonding, giant and simple structures, and why their properties differ: key ideas, common mistakes and practice questions.",
    answer: "Atoms bond to reach more stable arrangements of electrons. In ionic bonding a metal transfers electrons to a non-metal, making oppositely charged ions held together by strong electrostatic forces in a giant lattice. In covalent bonding non-metal atoms share pairs of electrons. In metallic bonding positive metal ions sit in a sea of delocalised electrons. The type of bonding and structure explains melting points, conductivity and hardness.",
    tools: [["relative-formula-mass-calculator", "Mr of a compound"], ["chemical-equation-balancer", "Balance an equation"]],
    lessons: ["u04-01", "u04-02", "u04-03", "u04-04", "u04-05", "u04-11", "u04-13", "u04-14", "u04-17", "u04-26"],
    ideas: [["Ionic bonding", "Electrons transfer from metal atoms to non-metal atoms, giving ions with full outer shells. The ions attract strongly in all directions, forming a giant ionic lattice."],
      ["Properties of ionic compounds", "High melting and boiling points; they conduct electricity when molten or dissolved, because the ions can move, but not as solids."],
      ["Covalent bond", "A shared pair of electrons between two non-metal atoms."],
      ["Simple molecular substances", "Strong covalent bonds inside each molecule but weak intermolecular forces between molecules, so low melting and boiling points; they don't conduct electricity."],
      ["Giant covalent structures", "Diamond (each carbon bonded to four others: very hard, very high melting point, doesn't conduct), graphite (each carbon bonded to three, in layers, with delocalised electrons that conduct) and silicon dioxide."],
      ["Metallic bonding", "Positive metal ions in a sea of delocalised electrons. Metals conduct, and are malleable because layers of ions can slide over each other."],
      ["Electronegativity and polar bonds", "An atom's attraction for the shared electrons in a bond. Unequal sharing makes a polar bond."],
      ["Hydrogen bonding", "A strong intermolecular force between molecules where hydrogen is bonded to nitrogen, oxygen or fluorine."]],
    worked: ["Why does sodium chloride have a high melting point, but conduct electricity only when molten or dissolved?", "It's a giant ionic lattice: lots of energy is needed to overcome the strong electrostatic forces between the oppositely charged ions. In the solid the ions are fixed in place; when it's molten or dissolved they're free to move and carry the charge."],
    mistakes: ["Saying covalent bonds break when a simple molecular substance melts: it's the weak forces between molecules that are overcome.", "Saying electrons carry the current in molten ionic compounds: it's the ions.", "Calling an ionic lattice a molecule.", "Forgetting why graphite conducts: each carbon forms three bonds, leaving one delocalised electron.", "Not balancing the charges in an ionic formula: magnesium chloride is MgCl₂, not MgCl."],
    questions: [["What type of bonding is in magnesium oxide, and how does it form?", "Ionic: magnesium transfers two electrons to oxygen, forming Mg²⁺ and O²⁻ ions"],
      ["What is the formula of the compound of aluminium ions (Al³⁺) and oxide ions (O²⁻)?", "Al₂O₃ (2 × +3 = +6 balances 3 × −2 = −6)"],
      ["Why does methane have a low boiling point?", "It's made of simple molecules with weak intermolecular forces, so little energy is needed to separate them; no covalent bonds break"],
      ["Why does graphite conduct electricity but diamond doesn't?", "In graphite each carbon forms three bonds, leaving delocalised electrons free to move; in diamond all four outer electrons are in bonds"],
      ["Why are metals malleable?", "Layers of positive ions can slide over each other, while the delocalised electrons keep holding them together"],
      ["How many covalent bonds does a carbon atom normally form?", "Four"],
      ["Which can form hydrogen bonds between its molecules: CH₄, NH₃ or HCl?", "NH₃, because hydrogen is bonded to nitrogen"]],
    checklist: ["Describe ionic, covalent and metallic bonding", "Work out ionic formulae from the charges on the ions", "Explain the properties of giant ionic, simple molecular, giant covalent and metallic substances", "Compare diamond and graphite", "Explain polar bonds and hydrogen bonding (A level)"],
  },
  {
    slug: "cell-biology", terms: ["tissue", "diffusion", "osmosis", "active-transport", "magnification", "plasmid", "stem-cell", "nucleus", "turgor-pressure"], course: "biology", subject: "Biology",
    title: "Cell Biology: Structure, Transport and Revision Questions", h1: "Cell biology: structure and transport",
    description: "Animal, plant and bacterial cells, organelles, microscopy and magnification, diffusion, osmosis and active transport: key ideas and practice questions.",
    answer: "All living things are made of cells. Animal and plant cells are eukaryotic, with their DNA inside a nucleus; bacteria are prokaryotic, with no nucleus and their DNA loose in the cytoplasm. Cells exchange substances by diffusion, osmosis and active transport, and microscopes with the magnification formula let you work out how big they really are.",
    tools: [["magnification-calculator", "Magnification"], ["percentage-change-calculator", "Percentage change (osmosis practical)"], ["standard-deviation-calculator", "Standard deviation"]],
    lessons: ["u02-02", "u02-03", "u02-04", "u02-05", "u02-07", "u02-08", "u02-10", "u02-12", "u02-17", "u02-20", "u02-21", "u02-23", "u02-25", "u02-26"],
    ideas: [["Eukaryotic and prokaryotic cells", "Eukaryotic cells (animals, plants, fungi) have a nucleus; prokaryotic cells (bacteria) don't, and are much smaller."],
      ["Animal cell structures", "Nucleus (genetic material), cytoplasm (where most reactions happen), cell membrane (controls what goes in and out), mitochondria (aerobic respiration) and ribosomes (protein synthesis)."],
      ["Plant cells also have", "A cellulose cell wall (strengthens the cell), chloroplasts (photosynthesis) and a permanent vacuole filled with cell sap."],
      ["Bacterial cells", "Cell wall, cell membrane, cytoplasm and ribosomes, with a single loop of DNA and often small rings of DNA called plasmids."],
      ["Magnification", "Magnification = image size ÷ actual size. Convert to the same units first: 1 mm = 1,000 µm."],
      ["Diffusion", "The net movement of particles from an area of higher concentration to an area of lower concentration. It needs no energy from the cell."],
      ["Osmosis", "The movement of water from a dilute solution to a more concentrated one through a partially permeable membrane."],
      ["Active transport", "Moving substances against a concentration gradient, using energy from respiration, as root hair cells do with mineral ions."],
      ["Specialised and stem cells", "Cells differentiate to do particular jobs. Stem cells are undifferentiated and can become many kinds of cell."]],
    worked: ["A cell is 50 mm long in a drawing at ×2,000. How long is it really, in micrometres?", "Convert first: 50 mm = 50,000 µm. Actual size = image size ÷ magnification = 50,000 ÷ 2,000 = 25 µm."],
    mistakes: ["Saying plant cells have chloroplasts instead of mitochondria: they have both.", "Saying ribosomes make energy: they make proteins; mitochondria release energy.", "Describing osmosis as the movement of salt or sugar: osmosis is the movement of water.", "Forgetting that active transport needs energy from respiration.", "Dividing sizes in different units: convert mm to µm before using the magnification formula."],
    questions: [["Name three structures found in plant cells but not animal cells.", "Cell wall, chloroplasts and a permanent vacuole"],
      ["Where is the DNA in a bacterial cell?", "In a single loop in the cytoplasm, plus small rings called plasmids; there's no nucleus"],
      ["An image is 40 mm long at a magnification of ×800. What is the actual size in µm?", "50 µm (40,000 µm ÷ 800)"],
      ["What is the function of mitochondria?", "They're where aerobic respiration happens, releasing energy for the cell"],
      ["A potato piece goes from 2.50 g to 2.20 g in a salt solution. What is the percentage change, and why did it happen?", "−12%: water left the potato by osmosis, because the solution was more concentrated than the potato cells"],
      ["How is active transport different from diffusion?", "It moves substances against a concentration gradient and needs energy from respiration"],
      ["What is a stem cell?", "An undifferentiated cell that can divide and become many types of specialised cell"]],
    checklist: ["Label animal, plant and bacterial cells and give each part's function", "Compare eukaryotic and prokaryotic cells", "Use magnification = image ÷ actual, converting units", "Define diffusion, osmosis and active transport and give an example of each", "Explain the osmosis practical and calculate percentage change in mass"],
  },
  {
    slug: "algebra", terms: ["expression", "identity", "coefficient", "percentage-change"], course: "maths", subject: "Maths",
    title: "Algebra Revision: Equations, Expressions and Worked Examples", h1: "Algebra revision: expressions and equations",
    description: "Expanding, factorising, linear, simultaneous and quadratic equations, rearranging formulae and inequalities: worked examples and practice questions.",
    answer: "Algebra uses letters for numbers so you can describe patterns and solve problems. Most questions come down to a few skills: expanding and factorising expressions, solving equations (linear, simultaneous and quadratic) by doing the same to both sides, rearranging formulae, and solving inequalities. Check every answer by substituting it back in.",
    tools: [["quadratic-equation-solver", "Quadratic equations"], ["percentage-change-calculator", "Percentage change"], ["significant-figures-calculator", "Rounding and standard form"]],
    lessons: ["u03-03", "u03-04", "u03-05", "u03-06", "u03-07", "u03-08", "u03-09", "u03-10", "u03-11", "u03-13", "u03-16", "u01-25"],
    ideas: [["Expression, equation, formula", "An expression has no equals sign (3x + 2); an equation can be solved (3x + 2 = 11); a formula links quantities (A = πr²)."],
      ["Expanding brackets", "Multiply every term inside by the term outside: 3(x + 4) = 3x + 12. For two brackets, multiply every term by every term."],
      ["Factorising", "The reverse: take out common factors, use the difference of two squares (x² − 9 = (x + 3)(x − 3)), or find two numbers for a quadratic."],
      ["Solving linear equations", "Do the same to both sides until the letter is on its own."],
      ["Rearranging formulae", "Make a different letter the subject with the same inverse operations."],
      ["Simultaneous equations", "Two equations, two unknowns: eliminate one letter by adding or subtracting, or substitute one equation into the other."],
      ["Quadratic equations", "Rearrange to = 0, then factorise, use the quadratic formula or complete the square. Most have two solutions."],
      ["Inequalities", "Solve like equations, but flip the sign when you multiply or divide by a negative number."],
      ["Linear sequences", "The nth term is (common difference) × n + (first term − difference)."]],
    worked: ["Solve simultaneously: 2x + y = 11 and x − y = 1.", "Add the equations to eliminate y: 3x = 12, so x = 4. Substitute into x − y = 1: 4 − y = 1, so y = 3. Check in the first: 2 × 4 + 3 = 11. ✓"],
    mistakes: ["Sign errors when expanding a negative bracket: −2(x − 1) = −2x + 2, not −2x − 2.", "Dividing only one term: (6x + 4) ÷ 2 is 3x + 2, not 3x + 4.", "Forgetting to flip an inequality when multiplying or dividing by a negative.", "Writing (a + b)² as a² + b²: it's a² + 2ab + b².", "Stopping a quadratic at one solution, or forgetting the negative square root."],
    questions: [["Expand and simplify 3(x + 4) − 2(x − 1).", "x + 14"],
      ["Factorise x² + 5x + 6.", "(x + 2)(x + 3)"],
      ["Solve 5x − 7 = 2x + 8.", "x = 5"],
      ["Solve simultaneously: 2x + y = 11 and x − y = 1.", "x = 4, y = 3"],
      ["Make r the subject of A = πr².", "r = √(A ÷ π)"],
      ["Solve x² − 9 = 0.", "x = 3 or x = −3"],
      ["Solve −2x > 6.", "x < −3 (the sign flips when you divide by −2)"],
      ["Find the nth term of 5, 8, 11, 14, …", "3n + 2"]],
    checklist: ["Expand single and double brackets", "Factorise, including quadratics and the difference of two squares", "Solve linear and quadratic equations", "Solve simultaneous equations by elimination and substitution", "Rearrange formulae", "Solve linear inequalities", "Find the nth term of a linear sequence"],
  },
  {
    slug: "organic-chemistry", terms: ["cracking", "substitution", "elimination", "dehydration"], course: "chemistry", subject: "Chemistry",
    title: "Organic Chemistry Revision: Functional Groups and Reactions", h1: "Organic chemistry: functional groups and reactions",
    description: "Alkanes, alkenes, alcohols, carboxylic acids and esters, naming, isomers and the key reactions and mechanisms, with common mistakes and practice questions.",
    answer: "Organic chemistry is the chemistry of carbon compounds. They're grouped into homologous series by their functional group, the group of atoms that decides how they react: alkanes (single C–C bonds, saturated), alkenes (a C=C double bond, unsaturated), alcohols (–OH), carboxylic acids (–COOH) and esters. Know the functional groups and their typical reactions, and most questions follow.",
    tools: [["chemical-equation-balancer", "Balance combustion equations"], ["atom-economy-calculator", "Atom economy"], ["percentage-yield-calculator", "Percentage yield"]],
    lessons: ["u12-01", "u12-04", "u12-05", "u12-09", "u12-10", "u12-11", "u13-08", "u13-11", "u13-14", "u14-01", "u14-06", "u14-09", "u14-14", "u17-04"],
    ideas: [["Homologous series", "A family with the same functional group and general formula, similar chemical properties, and a trend in physical properties; each member differs by CH₂."],
      ["Naming", "The stem gives the number of carbons: meth (1), eth (2), prop (3), but (4), pent (5); the ending gives the series: -ane, -ene, -ol, -oic acid."],
      ["Alkanes", "CₙH₂ₙ₊₂: saturated, fairly unreactive, used as fuels. Complete combustion gives carbon dioxide and water."],
      ["Alkenes", "CₙH₂ₙ, with a C=C double bond: unsaturated, so they take part in addition reactions. They turn bromine water from orange to colourless."],
      ["Alcohols", "Contain –OH. Ethanol is made by fermenting sugars or by adding steam to ethene."],
      ["Carboxylic acids and esters", "Carboxylic acids (–COOH) are weak acids. An alcohol and a carboxylic acid make an ester and water, with an acid catalyst."],
      ["Isomers", "Compounds with the same molecular formula but a different structural formula."],
      ["Addition polymers", "Alkene monomers join as their double bonds open, as ethene makes poly(ethene)."],
      ["Reaction types (A level)", "Substitution, addition and elimination, driven by nucleophiles (electron-pair donors) and electrophiles (electron-pair acceptors)."]],
    worked: ["How can you tell hexane from hex-1-ene?", "Shake each with bromine water. Hex-1-ene, an alkene, decolourises it from orange to colourless, because bromine adds across the C=C double bond. Hexane, an alkane, has no double bond, so the bromine water stays orange."],
    mistakes: ["Saying bromine water goes \"clear\": clear can be coloured; the answer is colourless.", "Mixing up the general formulae: alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ.", "Naming esters the wrong way round: ethanol and ethanoic acid make ethyl ethanoate, with the alcohol part first.", "Miscounting carbons in a name, especially in branched chains.", "Calling two compounds isomers when their molecular formulae differ."],
    questions: [["What is the general formula of the alkanes?", "CₙH₂ₙ₊₂"],
      ["What is the molecular formula of butane?", "C₄H₁₀"],
      ["What is the test for a C=C double bond, and the result?", "Bromine water turns from orange to colourless"],
      ["Name the ester made from ethanol and ethanoic acid.", "Ethyl ethanoate"],
      ["Write the balanced equation for the complete combustion of methane.", "CH₄ + 2O₂ → CO₂ + 2H₂O"],
      ["What type of reaction makes ethanol from ethene and steam?", "Addition (hydration)"],
      ["How many structural isomers does C₄H₁₀ have?", "Two: butane and methylpropane"],
      ["What is a homologous series?", "A family of compounds with the same functional group and general formula, similar chemical properties, each member differing by CH₂"]],
    checklist: ["Name and draw the first five alkanes and alkenes", "Recognise alkanes, alkenes, alcohols, carboxylic acids and esters from their functional groups", "Write combustion equations", "Describe the bromine water test", "Explain addition polymerisation", "Identify structural isomers", "Classify reactions as substitution, addition or elimination (A level)"],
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
    crumbs: [["Subjects", "subjects/"], [c.subject, `topics/${c.course}/`], [c.h1.replace(/:.*$/, ""), `revision/${c.slug}/`]],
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
    ${(() => { const t = (c.terms || []).filter(indexedTerm); return t.length ? `<h2>Key terms explained</h2><ul class="cards">${t.map((k) => `<li><a href="/terms/${k}/" data-cta="cluster-term">${esc(termName(k))}</a><span>meaning, examples and common mistakes</span></li>`).join("")}</ul>` : ""; })()}
    <h2>Revision checklist</h2><p>Can you…</p><ul class="cluster-check">${c.checklist.map((x) => `<li>${esc(x)}?</li>`).join("")}</ul>
    <h2>More topic revision hubs</h2><ul class="cards">${PUBLISHED().filter((x) => x !== c && x.subject === c.subject).concat(PUBLISHED().filter((x) => x !== c && x.subject !== c.subject)).slice(0, 6).map((x) => `<li><a href="/revision/${x.slug}/">${esc(x.h1)}</a></li>`).join("")}</ul>`,
  };
}

function clusterIndex() {
  return {
    path: "revision/index.html", title: "GCSE and A Level Topic Revision: Practice and Calculators", description: "Topic revision hubs for GCSE and A level: calculators, key formulae, worked examples, common mistakes and practice questions with answers, topic by topic.", updated: U, ogType: "website",
    crumbs: [["Subjects", "subjects/"], ["Revision hubs", "revision/"]],
    body: `<h1>Topic revision hubs</h1><p class="answer">Each hub brings everything together in one place: free calculators that show the working, the key ideas and formulae, a worked example, the mistakes that cost marks, practice questions with answers, and the lessons that teach it. Turn any question set into flashcards in one tap.</p>
    ${SUBJECT_FIRST}
    <ul class="cards">${PUBLISHED().map((c) => `<li><a href="/revision/${c.slug}/">${esc(c.h1)}</a><span>${esc(c.subject)} · ${c.tools.length} calculators · ${c.questions.length} practice questions</span></li>`).join("")}</ul>
    ${(() => {
      // the other ways in to revision, each a section of its own (only those that are built)
      const more = [["how-to-revise/", "How to revise each GCSE subject", "methods and a six-week plan"], ["how-to-memorise/", "How to memorise lists", "cranial nerves, amino acids, the periodic table"], ["how-to-take-notes/", "How to take notes", "in lectures and from textbooks"], ["set-texts/", "GCSE English set texts", "key quotes by theme"], ["poems/", "GCSE poetry", "anthology poems explained"], ["reference/", "Reference charts", "periodic table, unit circle, z-table"], ["times-tables/", "Times tables", "and the Year 4 check"], ["ks2/", "KS2 SATs", "arithmetic practice and past papers"], ["worksheets/", "Printable worksheets", "maths and spelling"], ["ap/", "AP exams", "subjects, formulas and the score calculator"], ["test-prep/", "SAT, ACT, MCAT, NCLEX and TEAS", "what each test covers"]]
        .filter(([h]) => existsSync(new URL(`../../${h}index.html`, import.meta.url)));
      return more.length ? `<h2>More ways to revise</h2><ul class="cards">${more.map(([h, l, d]) => `<li><a href="/${h}">${esc(l)}</a><span>${esc(d)}</span></li>`).join("")}</ul>` : "";
    })()}
    <p>Looking for something else? Browse <a href="/subjects/">every subject</a>, the <a href="/tools/">free study tools</a> or <a href="/exam-prep/">exam preparation</a>.</p>`,
  };
}

// a key term page links in only when it's built and indexable (its depth lives in scripts/seo/term-extras.mjs)
function indexedTerm(slug) {
  const f = new URL(`../../terms/${slug}/index.html`, import.meta.url);
  return existsSync(f) && !/<meta name="robots" content="noindex/.test(readFileSync(f, "utf8"));
}
const termName = (slug) => slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
/** the revision hubs a key term belongs to (for the link back from the term's page) */
export const clustersOfTerm = (slug) => PUBLISHED().filter((c) => (c.terms || []).includes(slug));
export const clusterOfTool = (slug) => PUBLISHED().find((c) => c.tools.some(([t]) => t === slug)) || null;
// registry fields each cluster carries (defaults): status "published" (only these are built and linked), level, reviewed
for (const c of CLUSTERS) { c.status ||= "published"; c.level ||= "GCSE and A level"; c.reviewed ||= U; }
export const PUBLISHED = () => CLUSTERS.filter((c) => c.status === "published");
export function clusterPages() { return [clusterIndex(), ...PUBLISHED().map(clusterPage)]; }
