// School 1: Foundations of Chemistry. Written to standard 2 (docs/CURRICULUM_CONTENT_STANDARD.md): objectives,
// key terms, summaries, typed and dated sources, and questions at three levels in every lesson. Explanations are
// original; sources are those used for checking and are pending verification (qa.js records the review stages).
// Values: IUPAC 2021 standard atomic weights (abridged) and the 2019 SI. Level: secondary to first-year undergraduate.
export default `
## What is chemistry?
S: Chemistry is the study of matter: what substances are made of, how their particles are arranged and bonded, and how substances change into new ones in chemical reactions. It is often called the central science because it links physics with biology, medicine, materials and the environment.
O: Describe what chemistry studies and its main branches
O: Explain how chemistry connects the particle level with properties we can observe
O: Give examples of chemistry in medicine, materials and the environment
H: The subject
P: Chemists explain the properties of substances (why salt dissolves in water but wax doesn't) in terms of the particles they're made of and the forces between them, and they make new substances (medicines, polymers, fertilisers) by controlling reactions.
- **Physical chemistry**: energy, rates and equilibrium, the quantitative laws of change.
- **Inorganic chemistry**: the elements and their compounds, especially metals and minerals.
- **Organic chemistry**: carbon compounds, from fuels to pharmaceuticals and the molecules of life.
- **Analytical chemistry**: finding out what is in a sample and how much.
H: Three levels of description
P: Chemistry works at three levels at once: the **macroscopic** (what we see and measure, such as a colour change), the **particulate** (atoms, ions and molecules) and the **symbolic** (formulae and equations). Moving between them is a core chemical skill: a fizzing tablet (macroscopic) is carbonate ions reacting with acid to release CO₂ molecules (particulate), written as CO₃²⁻ + 2H⁺ → H₂O + CO₂ (symbolic).
H: Chemistry in the world
P: The Haber process makes ammonia for fertilisers that help feed roughly half of the world's population. Medicinal chemists design drugs to fit protein targets. Atmospheric chemistry explained the ozone hole and led to the Montreal Protocol (1987), which phased out CFCs.
K: Chemistry explains the properties and changes of matter in terms of particles, and describes them with symbols.
!: Thinking "chemicals" are only artificial substances. Everything, including water and the food we eat, is made of chemicals.
T: Matter | Anything that has mass and takes up space
T: Chemical reaction | A process in which substances are changed into different substances by rearranging atoms
T: Macroscopic | The scale of things we can see and measure directly
SUM: Chemistry studies the composition, structure, properties and reactions of matter.
SUM: It connects the macroscopic, particulate and symbolic levels.
SRC: OpenStax, Chemistry 2e, section 1.1 "Chemistry in Context" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/1-1-chemistry-in-context
SRC: Royal Society of Chemistry, "What is chemistry?" (education resources) | secondary | 2024 | https://edu.rsc.org/
Q: Why is chemistry called the central science? | It connects physics (the behaviour of particles and energy) with biology, medicine, materials and earth science, which all depend on chemical substances and reactions.
Q: Name the three levels at which chemists describe matter. | Macroscopic, particulate (atoms, ions, molecules) and symbolic (formulae and equations).
M1#chemistry-u01-01-q1: Which branch of chemistry mainly studies carbon compounds? | Organic chemistry | Inorganic chemistry | Analytical chemistry | Physical chemistry | Organic chemistry is the chemistry of carbon compounds, including most molecules in living things and medicines.
M2#chemistry-u01-01-q2: A chemist measures how quickly a medicine breaks down at different temperatures. Which branch is this mostly? | Physical chemistry (kinetics) | Biochemistry (drug metabolism) :: Metabolism happens in the body; this is breakdown on standing at set temperatures, a rate study. | Inorganic chemistry (salts) :: Inorganic chemistry studies non-carbon compounds; how fast a change happens is kinetics. | Organic chemistry (synthesis) :: The medicine may be organic, but measuring how quickly it breaks down is a rate study, not making it. | Rates of reaction and their temperature dependence belong to physical chemistry.
M3#chemistry-u01-01-q3: Which statement links all three levels of description correctly? | Limewater turns cloudy (macroscopic) because Ca²⁺ and CO₃²⁻ ions form insoluble calcium carbonate (particulate), Ca(OH)₂ + CO₂ → CaCO₃ + H₂O (symbolic) | Limewater turns cloudy (particulate) because CO₂ molecules dissolve in the water (macroscopic), shown by the formula CaCO₃ alone (symbolic) :: The levels are swapped: cloudiness is what you see (macroscopic), and a lone formula isn't an equation. | Limewater turns cloudy (symbolic) because calcium carbonate is a white solid (macroscopic), and Ca(OH)₂ + CO₂ → CaCO₃ + H₂O shows the ions (particulate) :: An equation is the symbolic level, and what you observe is macroscopic: the labels are misplaced. | Limewater turns cloudy (macroscopic) because the carbon dioxide gas condenses into tiny droplets (particulate), CO₂(g) → CO₂(l) (symbolic) :: Treats a chemical change as condensation; the cloudiness is a new insoluble solid, calcium carbonate. | Only this answer connects what is observed to the particles and to the equation.
TF1#chemistry-u01-01-q4: Water is a chemical. | true | Water is a chemical compound, H₂O; "chemical" doesn't mean artificial or harmful.
EXAM2#chemistry-u01-01-e1@1: Describe what each of the four main branches of chemistry studies. | 4 | Physical chemistry studies energy, rates and equilibrium, the quantitative laws of change. Inorganic chemistry studies the elements and their compounds, especially metals and minerals. Organic chemistry studies carbon compounds, from fuels to pharmaceuticals. Analytical chemistry finds out what is in a sample and how much. | Physical chemistry studies energy, rates and equilibrium ; Inorganic chemistry studies the elements and their compounds, especially metals and minerals ; Organic chemistry studies carbon compounds ; Analytical chemistry finds out what is in a sample and how much | Saying organic chemistry is only the chemistry of living things: it covers all carbon compounds, from fuels to pharmaceuticals ; Naming the branches without saying what each one studies
EXAM2#chemistry-u01-01-e2@3: Give one example of how chemistry helps in each of these areas: feeding people, medicine and the environment. | 3 | The Haber process makes ammonia for fertilisers that help feed about half of the world's population. Medicinal chemists design drugs to fit protein targets. Atmospheric chemistry explained the ozone hole and led to the Montreal Protocol, which phased out CFCs. | The Haber process makes ammonia for fertilisers ; Medicinal chemists design drugs to fit protein targets ; Atmospheric chemistry explained the ozone hole and led to the Montreal Protocol, which phased out CFCs | Giving vague answers such as "chemistry makes medicines" without saying what chemists do ; Giving two examples from the same area
EXAM3#chemistry-u01-01-e3@2: Explain how a chemist describes a tablet containing carbonate ions fizzing in acid at each of the three levels of chemistry. | 3 | At the macroscopic level we see the fizzing, a change we can see and measure. At the particulate level, carbonate ions react with acid to release CO₂ molecules. At the symbolic level the change is written as the equation CO₃²⁻ + 2H⁺ → H₂O + CO₂. | Macroscopic level: the fizzing we can see and measure ; Particulate level: carbonate ions react with acid to release CO₂ molecules ; Symbolic level: written as the equation CO₃²⁻ + 2H⁺ → H₂O + CO₂ | Describing only what is seen and not the particles involved ; Mixing up the levels, for example calling the equation the particulate level

## Matter and its classification
S: All matter can be classified as a pure substance (an element or a compound) or a mixture. This lesson builds the classification scheme and the particle pictures that go with it.
O: Classify matter as elements, compounds or mixtures
O: Distinguish homogeneous from heterogeneous mixtures
O: Draw particle diagrams for each category
PRE: What is chemistry?
H: Pure substances and mixtures
- **Pure substance**: has a fixed composition and fixed properties, such as a sharp melting point.
- **Element**: contains only one type of atom (iron, oxygen gas O₂).
- **Compound**: two or more elements chemically combined in a fixed ratio (water H₂O, sodium chloride NaCl).
- **Mixture**: two or more substances not chemically combined; the composition can vary and the parts keep their own properties (air, sea water).
D: chem-classify-matter
H: Kinds of mixture
P: A **homogeneous** mixture has the same composition throughout (a solution such as salt water, or an alloy such as brass). A **heterogeneous** mixture has visibly different parts (sand in water, granite).
H: Particle diagrams
P: In diagrams, each circle is an atom. An element is drawn as identical circles (single atoms, or identical molecules such as O₂ pairs). A compound shows identical groups containing different atoms joined together. A mixture shows two or more different kinds of particle not joined to each other.
X: Classify: (a) bronze, (b) carbon dioxide, (c) nitrogen gas, (d) orange juice.
> (a) Bronze: a homogeneous mixture (alloy) of copper and tin.
> (b) Carbon dioxide: a compound, CO₂, carbon and oxygen chemically combined.
> (c) Nitrogen gas: an element made of N₂ molecules.
> (d) Orange juice: a heterogeneous mixture (it contains pulp and settles).
K: Pure substances (elements and compounds) have fixed compositions; mixtures don't, and their parts aren't chemically joined.
!: Calling O₂ a compound because it contains two atoms. Both atoms are oxygen, so it is an element made of molecules.
T: Pure substance | A single element or compound with a fixed composition and properties
T: Homogeneous mixture | A mixture with uniform composition throughout, such as a solution
T: Heterogeneous mixture | A mixture whose composition varies, with visibly different parts
SUM: Matter is pure (elements, compounds) or a mixture (homogeneous or heterogeneous).
SUM: Molecules can be elements (O₂) or compounds (H₂O).
SRC: OpenStax, Chemistry 2e, section 1.2 "Phases and Classification of Matter" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter
SRC: IUPAC, Compendium of Chemical Terminology (Gold Book), "pure substance" and "mixture" | standard | 2019 | https://goldbook.iupac.org/
Q: What is the difference between an element and a compound? | An element contains only one type of atom; a compound contains two or more elements chemically combined in a fixed ratio.
Q: Give one test that shows a substance is pure. | It melts (or boils) sharply at a fixed temperature; mixtures melt over a range.
MATCH1#chemistry-u01-02-q1: Match each substance to its classification. | Copper = element ; Glucose = compound ; Air = homogeneous mixture ; Sand and water = heterogeneous mixture | Copper has one kind of atom, glucose is C₆H₁₂O₆, air is a uniform gas mixture and sand settles out of water.
M1#chemistry-u01-02-q2: Which is a compound? | Sodium chloride | Chlorine gas, Cl₂ :: Cl₂ is a molecule, but both atoms are the same element, so it is an element, not a compound. | Brass (an alloy) :: An alloy is a mixture of metals, not elements chemically bonded in fixed proportions. | Salty sea water :: Sea water contains compounds, but it is a mixture whose composition can vary. | NaCl contains two elements chemically combined; O₂ is an element, and brass and sea water are mixtures.
M2#chemistry-u01-02-q3: A white solid melts between 120 and 128 °C. What does this suggest? | It is impure: a mixture melts over a range | It is pure: a compound melts over a range :: Reversed: a pure substance melts sharply at one temperature; a range points to an impurity. | It is a pure element with two melting points :: A pure substance has one melting point; melting across 8 °C shows a mixture. | It is pure, and the range is just measuring error :: An 8 °C range is far wider than measuring error; it is the classic sign of an impure sample. | Pure substances melt at a sharp, fixed temperature; a melting range indicates impurities.
M3#chemistry-u01-02-q4: Which particle diagram describes a mixture of an element and a compound? | Some pairs of identical atoms and some groups of two different atoms joined together, not linked to each other | Only groups of two different atoms joined together, every group the same, with no separate pairs of identical atoms :: Identical groups of different atoms show a pure compound, not a mixture. | Some single identical atoms and some single atoms of another element, mixed together but none joined to another :: That is a mixture of two elements; no particle is a compound with different atoms joined. | Some pairs of identical atoms and some single atoms of a different element, all mixed but none chemically joined :: Both kinds of particle are elements here, so this is a mixture of two elements, not element and compound. | Pairs of identical atoms are an element's molecules, groups of different joined atoms are a compound, and the two kinds being separate makes a mixture.
EXAM2#chemistry-u01-02-e1@1: Explain why oxygen gas, O₂, is classified as an element and not as a compound. | 3 | An element contains only one type of atom. A compound is two or more elements chemically combined in a fixed ratio. Both atoms in O₂ are oxygen, so O₂ is an element made of molecules, not a compound. | An element contains only one type of atom ; A compound is two or more elements chemically combined in a fixed ratio ; → Both atoms in O₂ are oxygen, so it is an element made of molecules | Calling O₂ a compound because it contains two atoms ; Defining element and compound without linking the definitions to the atoms in O₂
EXAM2#chemistry-u01-02-e2@2: Compare homogeneous and heterogeneous mixtures, giving an example of each. | 4 | A homogeneous mixture has the same composition throughout, for example a solution such as salt water or an alloy such as brass. A heterogeneous mixture has visibly different parts, for example sand in water or granite. | A homogeneous mixture has the same composition throughout ; Example of a homogeneous mixture: a solution such as salt water, or an alloy such as brass ; A heterogeneous mixture has visibly different parts ; Example of a heterogeneous mixture: sand in water, or granite | Describing only one kind of mixture, so there is no comparison ; Calling a solution heterogeneous because it contains two substances
EXAM3#chemistry-u01-02-e3@3: Describe how particle diagrams of an element, a compound and a mixture differ from each other. | 3 | In a particle diagram each circle is an atom. An element is drawn as identical circles, either single atoms or identical molecules such as O₂ pairs. A compound shows identical groups containing different atoms joined together. A mixture shows two or more different kinds of particle not joined to each other. | Element: identical circles, single atoms or identical molecules ; Compound: identical groups containing different atoms joined together ; Mixture: two or more different kinds of particle not joined to each other | Drawing the different atoms of a compound as separate, unjoined particles ; Drawing O₂ molecules as a compound because each has two atoms

## Elements and compounds
S: There are 118 known elements, but millions of compounds. When elements combine, the compound has properties quite unlike those of its elements. This lesson looks at how compounds form and why their composition is fixed.
O: Explain why a compound's properties differ from its elements'
O: State the law of definite proportions
O: Describe how compounds can be broken down
PRE: Matter and its classification
H: Elements
P: An element is a substance made of atoms with the same number of protons (the same atomic number). Elements can't be broken down into simpler substances by chemical means. About 90 occur naturally; the rest have been made in laboratories.
D: chem-elements-compounds
H: Compounds
P: In a compound, atoms of different elements are held together by chemical bonds in a fixed ratio. Sodium is a reactive metal that fizzes in water and chlorine is a toxic green gas, but sodium chloride is a stable white solid that we eat. New bonds give new properties.
H: Fixed composition
P: The **law of definite proportions** (Proust, 1797) states that a compound always contains the same elements in the same proportions by mass, however it is made. Water is always 11.2% hydrogen and 88.8% oxygen by mass. This is evidence that compounds are made of atoms combined in fixed whole-number ratios.
X: Calculate the percentage by mass of oxygen in water, H₂O (H = 1.008, O = 15.999).
> Mass of one mole of water = 2 × 1.008 + 15.999 = 18.015 g.
> % oxygen = 15.999 ÷ 18.015 × 100 = 88.8%.
H: Breaking compounds down
P: Compounds can be decomposed by chemical reactions, for example by heating (thermal decomposition of calcium carbonate to calcium oxide and carbon dioxide) or by electrolysis (water to hydrogen and oxygen).
K: A compound has a fixed composition and new properties because its elements are chemically bonded.
!: Thinking a compound keeps the properties of its elements, like a mixture does. Sodium chloride isn't reactive or toxic like its elements.
T: Element | A substance consisting of atoms that all have the same atomic number
T: Compound | A substance of two or more elements chemically bonded in a fixed ratio
T: Law of definite proportions | A compound always contains its elements in the same proportions by mass
SUM: Elements can't be split chemically; compounds can.
SUM: Compounds have fixed compositions and new properties.
SRC: OpenStax, Chemistry 2e, section 2.1 "Early Ideas in Atomic Theory" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory
SRC: IUPAC, Standard atomic weights of the elements 2021 (Pure and Applied Chemistry 94:573) | standard | 2022 | https://doi.org/10.1515/pac-2019-0603
Q: State the law of definite proportions. | A given compound always contains the same elements in the same proportions by mass, whatever its source or method of preparation.
Q: Name two ways compounds can be broken down. | Thermal decomposition (heating) and electrolysis.
NUM2#chemistry-u01-03-q1: Calculate the percentage by mass of carbon in carbon dioxide, CO₂ (C = 12.011, O = 15.999), to one decimal place. | 27.3 | 0.1 |  % | Mr = 12.011 + 2 × 15.999 = 44.009; 12.011 ÷ 44.009 × 100 = 27.3%.
M1#chemistry-u01-03-q2: Which can't be broken down into simpler substances by chemical reactions? | An element | A compound | A mixture | A solution | Elements are the simplest substances chemically; compounds can be decomposed into elements.
M2#chemistry-u01-03-q3: Two samples of copper(II) oxide, made in different ways, both contain 79.9% copper by mass. This supports… | the law of definite proportions | the idea that compounds are mixtures | the existence of isotopes | the law of conservation of energy | A fixed mass composition regardless of preparation is exactly what the law predicts.
M3#chemistry-u01-03-q4: Why is sodium chloride safe to eat when sodium and chlorine are both dangerous? | In the compound, sodium and chloride are ions held in a lattice and no longer have the reactivity of the free elements | Sodium and chlorine stay as free atoms in the crystal, but in such small amounts that they are too dilute to be dangerous :: In the compound there are no free sodium or chlorine atoms: they are ions with different properties. | Cooking and dissolving in water turn the sodium and chlorine into harmless forms before the salt is eaten by anyone :: Salt is already safe in the packet; its properties come from forming the compound, not from cooking. | Sodium chloride is a mixture of the two elements, and mixing the two dangerous elements cancels out their reactivity :: It is a compound, not a mixture; a mixture would keep the elements' dangerous properties. | Chemical bonding creates a new substance with new properties; Na⁺ and Cl⁻ ions don't behave like sodium metal or chlorine gas.
EXAM2#chemistry-u01-03-e1@2: State the law of definite proportions and give an example. | 3 | The law of definite proportions states that a compound always contains the same elements in the same proportions by mass, however it is made. For example, water is always 11.2% hydrogen and 88.8% oxygen by mass. | A compound always contains the same elements in the same proportions by mass ; However the compound is made ; Example: water is always 11.2% hydrogen and 88.8% oxygen by mass | Saying the elements are in the same proportions without saying the proportions are by mass ; Confusing a compound with a mixture, whose composition can vary
EXAM2#chemistry-u01-03-e2@3: Describe two ways in which compounds can be broken down, giving an example of each. | 4 | Compounds can be decomposed by heating, called thermal decomposition. For example, calcium carbonate decomposes to calcium oxide and carbon dioxide. Compounds can also be decomposed by electrolysis, for example water to hydrogen and oxygen. | By heating, called thermal decomposition ; Calcium carbonate decomposes to calcium oxide and carbon dioxide ; By electrolysis ; Water decomposes by electrolysis to hydrogen and oxygen | Describing physical separation methods such as filtration, which separate mixtures, not compounds ; Naming the method without an example of what it decomposes
EXAM3#chemistry-u01-03-e3@1: Explain why sodium chloride is safe to eat, although sodium and chlorine are both dangerous. | 3 | Sodium is a reactive metal that fizzes in water and chlorine is a toxic green gas. In sodium chloride the atoms are held together by chemical bonds in a fixed ratio. New bonds give new properties, so sodium chloride is a stable white solid that we eat. | Sodium is a reactive metal that fizzes in water and chlorine is a toxic green gas ; In sodium chloride the atoms are held together by chemical bonds ; → New bonds give new properties, so sodium chloride is a stable white solid | Thinking a compound keeps the properties of its elements, as a mixture does ; Describing the elements and the compound without linking the bonding to the new properties

## Mixtures
S: Mixtures can be separated by physical methods that exploit differences in the properties of their parts: particle size, solubility, boiling point or how strongly they stick to a surface. This lesson matches separation methods to mixtures.
O: Choose a suitable method to separate a given mixture
O: Explain filtration, crystallisation, distillation and chromatography in terms of properties
O: Calculate and interpret Rf values
PRE: Matter and its classification
H: Separation methods
- **Filtration**: separates an insoluble solid from a liquid (sand from water).
- **Evaporation and crystallisation**: obtains a soluble solid from its solution (salt from salt water); crystallisation gives purer crystals by slow cooling.
- **Simple distillation**: separates a liquid from a solution by boiling and condensing (pure water from sea water).
- **Fractional distillation**: separates miscible liquids with different boiling points (ethanol from water; crude oil into fractions).
- **Chromatography**: separates dissolved substances that move at different rates through a stationary phase (dyes in ink).
- **Separating funnel**: separates immiscible liquids (oil and water).
D: chem-mixtures
H: Chromatography
P: A mobile phase (solvent) moves through a stationary phase (paper or silica). Substances more attracted to the mobile phase travel further. The **Rf value** is fixed for a substance in given conditions, so it can help identify it.
E: Rf = distance moved by spot / distance moved by solvent front
X: A dye spot moves 3.6 cm while the solvent front moves 8.0 cm. Calculate Rf.
> Rf = 3.6 ÷ 8.0 = 0.45.
> Rf has no units and is always between 0 and 1.
K: Separation methods work because components differ in a physical property: size, solubility, boiling point or affinity for a phase.
!: Calling dissolving a chemical change. Dissolving salt is a physical process: evaporating the water gets the salt back.
T: Mobile phase | The solvent that moves through a chromatography system
T: Stationary phase | The material that doesn't move in chromatography, such as paper or silica
T: Rf value | The ratio of the distance moved by a substance to the distance moved by the solvent front
SUM: Filtration, crystallisation, distillation and chromatography each exploit a different property.
SUM: Rf = spot distance ÷ solvent distance, between 0 and 1.
SRC: OpenStax, Chemistry 2e, section 1.2 "Phases and Classification of Matter" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter
SRC: Royal Society of Chemistry, "Chromatography" practical guide | guidance | 2020 | https://edu.rsc.org/
Q: Which method separates ethanol (boiling point 78 °C) from water? | Fractional distillation.
Q: What does an Rf value of 0.9 tell you about a substance in that system? | It is much more attracted to the mobile phase than the stationary phase, so it moves almost as far as the solvent.
NUM1#chemistry-u01-04-q1: A spot moves 2.4 cm and the solvent front 6.0 cm. Calculate Rf. | 0.4 | 0.01 |  | Rf = 2.4 ÷ 6.0 = 0.40.
MATCH2#chemistry-u01-04-q2: Match each mixture to the best separation method. | Chalk and water = filtration ; Copper sulfate crystals from solution = crystallisation ; Oil and water = separating funnel ; Pigments in a leaf extract = chromatography | Each method exploits a different property: insolubility, solubility, immiscibility and differing affinities.
M1#chemistry-u01-04-q3: Which method separates an insoluble solid from a liquid? | Filtration | Distillation | Chromatography | Crystallisation | Filter paper traps the undissolved solid particles while the liquid passes through.
M2#chemistry-u01-04-q4: Why can fractional distillation separate the hydrocarbons in crude oil? | They have different boiling points, so they condense at different heights in the column | They have different densities, so the heavier ones sink to the bottom of the column first :: Fractions separate by boiling point as vapours rise and condense, not by sinking. | They have different solubilities, so each one dissolves out at a different height in the column :: Nothing dissolves out in the column; the hydrocarbons condense where the temperature is below their boiling point. | They react with the hot column at different rates, so each forms a new product at its own height :: Distillation is a physical separation; the hydrocarbons are not changed into new products. | Larger molecules have stronger intermolecular forces and higher boiling points, so they condense lower in the column.
M3#chemistry-u01-04-q5: In paper chromatography an unknown gives one spot with Rf 0.62 in solvent A, matching a known dye. In solvent B it gives two spots. What should you conclude? | The unknown is a mixture of two substances that happen to have the same Rf in solvent A | The unknown is the known dye, and solvent B has broken it down into two new substances :: Chromatography doesn't break substances down; two spots mean two substances were there all along. | The unknown is pure, since one spot in any single solvent proves a substance has only one component :: One spot in one solvent can hide two substances with the same Rf; solvent B separated them. | The unknown is the known dye, because an Rf match in one solvent is enough to identify a substance :: A match in one solvent is not proof; the second solvent shows the unknown is a mixture. | Different substances can share an Rf in one solvent; separation in a second solvent reveals two components.
EXAM2#chemistry-u01-04-e1@1: Name a suitable method to separate each of these mixtures: (a) sand from water, (b) ethanol from water, (c) oil and water. | 3 | (a) Filtration separates sand from water. (b) Fractional distillation separates ethanol from water. (c) A separating funnel separates oil and water. | Filtration for sand from water ; Fractional distillation for ethanol from water ; Separating funnel for oil and water | Giving simple distillation for ethanol and water, which are miscible liquids with different boiling points ; Giving filtration for oil and water, which are immiscible liquids
EXAM2#chemistry-u01-04-e2@3: Calculate the Rf value of a dye whose spot moves 2.8 cm while the solvent front moves 7.0 cm, and explain how it can help identify the dye. | 3 | Rf = distance moved by spot ÷ distance moved by solvent front = 2.8 ÷ 7.0 = 0.40. The Rf value is 0.40, between 0 and 1 with no units. The Rf value is fixed for a substance in given conditions, so it can help identify the dye by comparing it with known substances. | Uses Rf = distance moved by spot ÷ distance moved by solvent front ; Rf value calculated as 0.40, between 0 and 1 with no units ; → The Rf value is fixed for a substance in given conditions, so it can help identify it | Dividing the solvent distance by the spot distance, giving a value above 1 ; Giving the Rf value without linking it to identifying the dye
EXAM3#chemistry-u01-04-e3@2: Explain how chromatography separates the different dyes in an ink. | 3 | A mobile phase, the solvent, moves through a stationary phase such as paper. Substances more attracted to the mobile phase travel further. So the dyes move at different rates through the stationary phase and separate. | A mobile phase (solvent) moves through a stationary phase (paper) ; Substances more attracted to the mobile phase travel further ; → So the dyes move at different rates and separate | Saying the dyes separate because they have different colours ; Not linking attraction to the mobile phase with how far each dye travels

## Physical and chemical changes
S: In a physical change the same substance remains, perhaps in a different state or shape; in a chemical change new substances form. This lesson sets out the evidence for each and why the distinction matters.
O: Distinguish physical and chemical changes and give examples
O: List evidence that a chemical reaction has taken place
O: Explain both kinds of change at the particle level
PRE: Matter and its classification
H: Physical changes
P: Changes of state (melting, boiling, condensing), dissolving and changes of shape are physical changes. The particles are the same before and after; only their arrangement, spacing or movement changes. Physical changes are usually easy to reverse.
D: chem-physical-chemical-change
H: Chemical changes
P: In a chemical change, bonds are broken and new bonds are made, so atoms are rearranged into new substances. Burning, rusting, cooking and digestion are chemical changes. They are often hard to reverse.
H: Evidence of a reaction
- A **gas** is given off (bubbles not caused by boiling).
- A **colour change** that isn't just mixing or dilution.
- A **precipitate** (an insoluble solid) forms from solutions.
- An **energy change**: heat released or absorbed, light or sound.
P: None of these is proof on its own: boiling releases bubbles and dissolving some salts makes the solution colder, both physical changes. The best evidence is that a new substance with different properties has formed.
X: Classify (a) ice melting, (b) magnesium burning, (c) sugar dissolving in tea, (d) iron rusting.
> (a) Physical: H₂O remains H₂O.
> (b) Chemical: magnesium oxide, a new white solid, forms with a bright flame.
> (c) Physical: sugar molecules spread among water molecules; evaporating the water recovers the sugar.
> (d) Chemical: iron reacts with oxygen and water to form hydrated iron(III) oxide.
K: A chemical change makes new substances by breaking and forming bonds; a physical change doesn't.
!: Calling boiling water a chemical change because bubbles form. The bubbles are water vapour, the same substance.
T: Physical change | A change in which no new substance is formed
T: Chemical change | A change in which one or more new substances are formed
T: Precipitate | An insoluble solid formed when solutions react
SUM: Physical changes keep the same substances; chemical changes form new ones.
SUM: Gas, colour change, precipitate and energy change are evidence of a reaction, not proof.
SRC: OpenStax, Chemistry 2e, section 1.3 "Physical and Chemical Properties" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/1-3-physical-and-chemical-properties
Q: Give four observations that suggest a chemical reaction has happened. | Gas produced, colour change, precipitate formed, temperature change (or light given out).
Q: Why is dissolving salt in water a physical change? | No new substance forms: evaporating the water gives back the salt.
MS2#chemistry-u01-05-q1: Which of these are chemical changes? | Toasting bread ; Fireworks exploding ; Milk going sour | Butter melting ; Salt dissolving ; Water freezing | New substances form in toasting, explosions and souring; melting, dissolving and freezing change only state or mixing.
M1#chemistry-u01-05-q2: Which is a chemical change? | Wood burning | Ice melting | Glass breaking | Alcohol evaporating | Burning makes new substances (CO₂, water, ash); the others change only shape or state.
M2#chemistry-u01-05-q3: Mixing two colourless solutions forms a yellow solid. What has most likely happened? | A chemical reaction producing an insoluble precipitate | A physical change in which one of the solutions froze solid :: Nothing cools here, and a frozen colourless solution would not turn yellow. | A physical change: the solid was already dissolved before :: Both solutions were colourless; a new yellow solid means a new substance formed. | Water evaporated, leaving behind the yellow solute as a solid :: Evaporation takes time and heat; an instant yellow solid on mixing is a precipitate from a reaction. | A new solid substance appearing from two solutions is a precipitation reaction.
M3#chemistry-u01-05-q4: When ammonium nitrate dissolves in water the temperature falls sharply. Is this evidence of a chemical reaction? | Not by itself: dissolving is usually classed as physical, and an energy change alone doesn't prove a new substance has formed | Yes: a sharp temperature fall can only come from bonds forming in a reaction, so a new substance must have been made :: Dissolving also involves energy changes; temperature change alone doesn't prove a new substance. | Yes: ammonium nitrate is a compound, so whenever it is mixed with water a chemical reaction must take place :: Compounds can dissolve without reacting; being a compound says nothing about whether a reaction occurs. | No: reactions always give out heat, so a fall in temperature proves that only a physical change has happened :: Endothermic reactions take in heat, so a fall in temperature doesn't rule a reaction out. | Energy changes accompany both physical and chemical processes; evidence of a new substance is needed.
EXAM2#chemistry-u01-05-e1@2: Give three observations that are evidence a chemical reaction has taken place. | 3 | A gas is given off, seen as bubbles not caused by boiling. There is a colour change that isn't just mixing or dilution. A precipitate, an insoluble solid, forms from solutions. An energy change happens, such as heat released or absorbed. | A gas is given off (bubbles not caused by boiling) ; A colour change that isn't just mixing or dilution ; A precipitate (an insoluble solid) forms from solutions ; An energy change: heat released or absorbed, light or sound | Giving bubbles from boiling as evidence of a reaction ; Treating any one observation as proof: the best evidence is a new substance with different properties
EXAM2#chemistry-u01-05-e2@1: Identify which two of these are chemical changes, giving a reason for each: ice melting, magnesium burning, sugar dissolving in tea, iron rusting. | 4 | Magnesium burning is a chemical change because magnesium oxide, a new white solid, forms with a bright flame. Iron rusting is a chemical change because iron reacts with oxygen and water to form hydrated iron(III) oxide. | Magnesium burning is a chemical change ; Magnesium oxide, a new white solid, forms ; Iron rusting is a chemical change ; Iron reacts with oxygen and water to form hydrated iron(III) oxide | Calling sugar dissolving a chemical change: evaporating the water recovers the sugar ; Naming the chemical changes without saying what new substance forms
EXAM3#chemistry-u01-05-e3@3: Explain why boiling water is a physical change, even though bubbles form. | 3 | The bubbles are water vapour, the same substance as the liquid water. In a physical change the particles are the same before and after, and only their arrangement, spacing or movement changes. No new substance is formed, so boiling is a physical change. | The bubbles are water vapour, the same substance ; The particles are the same before and after, only their arrangement, spacing or movement changes ; → No new substance is formed, so it is a physical change | Saying bubbles always show a chemical change ; Describing the bubbles without linking them to no new substance forming

## States of matter
S: Substances exist as solids, liquids or gases depending on the balance between the energy of their particles and the forces between them. The particle model explains each state's properties and the energy changes when state changes.
O: Describe the particle arrangement and motion in solids, liquids and gases
O: Explain changes of state in terms of energy and intermolecular forces
O: Interpret a heating curve
PRE: Matter and its classification
H: The particle model
- **Solid**: particles closely packed in a regular arrangement, vibrating about fixed positions; fixed shape and volume.
- **Liquid**: particles close together but randomly arranged and moving past each other; fixed volume, takes the shape of its container.
- **Gas**: particles far apart, moving fast and randomly in all directions; fills its container and is easily compressed.
D: chem-states-of-matter
H: Changing state
P: Melting, boiling and sublimation need energy to overcome the forces between particles. Freezing and condensing release energy as forces form. During a change of state the temperature stays constant: the energy goes into separating (or is released by bringing together) particles, not into making them move faster.
H: Heating curves
P: A heating curve (temperature against time with steady heating) rises in each state and has flat sections at the melting and boiling points. The boiling plateau is longer than the melting one for water, because boiling separates the particles completely and needs more energy (enthalpy of vaporisation 40.7 kJ/mol versus enthalpy of fusion 6.01 kJ/mol).
X: Explain why sweating cools you.
> Water molecules with the most kinetic energy escape from the liquid on your skin (evaporation).
> The remaining molecules have a lower average kinetic energy, so the temperature of the sweat falls.
> Heat then flows from your skin to the cooler sweat.
K: State depends on particle energy versus the strength of forces between particles; temperature is constant during a change of state.
IX: imf
!: Thinking particles in a solid don't move. They vibrate constantly about fixed positions.
T: Sublimation | A change directly from solid to gas without melting
T: Enthalpy of vaporisation | The energy needed to turn one mole of a liquid into gas at its boiling point
T: Kinetic energy | Energy of motion; the average kinetic energy of particles rises with temperature
SUM: Solids vibrate in place, liquids slide past each other, gases move freely.
SUM: Energy is absorbed in melting and boiling and released in freezing and condensing, at constant temperature.
SRC: OpenStax, Chemistry 2e, chapter 10 "Liquids and Solids" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/10-introduction
SRC: NIST Chemistry WebBook, SRD 69, "Water" (phase-change data) | primary | 2023 | https://webbook.nist.gov/chemistry/
Q: Why does temperature stay constant while ice melts? | The energy supplied is used to overcome the forces holding particles in the solid, not to increase their kinetic energy.
Q: Why can gases be compressed but liquids hardly at all? | Gas particles are far apart with empty space between them; liquid particles are already touching.
SEQ1#chemistry-u01-06-q1: Put these in order of increasing particle spacing for the same substance. | Solid ; Liquid ; Gas | Particles are closest in solids, slightly further in liquids and far apart in gases (water and ice are an exception between solid and liquid).
M1#chemistry-u01-06-q2: In which state do particles move fastest at the same temperature? | They have the same average kinetic energy | Solid | Liquid | Gas | Temperature measures average kinetic energy; at the same temperature it is the same, though gas particles move freely over larger distances.
M2#chemistry-u01-06-q3: Why is the boiling plateau on water's heating curve longer than the melting plateau? | Boiling separates the particles completely, needing much more energy than melting, which only loosens the arrangement | Water boils at a higher temperature | Steam is heavier than ice | The thermometer is slower at high temperature | The enthalpy of vaporisation (40.7 kJ/mol) is much larger than the enthalpy of fusion (6.01 kJ/mol).
M3#chemistry-u01-06-q4: Iodine crystals turn straight into a purple vapour when warmed. What does this suggest about the forces between iodine molecules? | They are weak enough to be overcome at low temperature | They are very strong covalent bonds | Iodine is an ionic compound | Iodine molecules split into atoms | Sublimation of a molecular solid shows weak intermolecular forces; the covalent I–I bonds stay intact.
EXAM2#chemistry-u01-06-e1@1: Describe the arrangement and motion of the particles in a solid and in a gas. | 4 | In a solid the particles are closely packed in a regular arrangement and vibrate about fixed positions. In a gas the particles are far apart and move fast and randomly in all directions. | Solid: particles closely packed in a regular arrangement ; Solid: particles vibrate about fixed positions ; Gas: particles far apart ; Gas: particles move fast and randomly in all directions | Saying the particles in a solid don't move: they vibrate about fixed positions ; Describing only the arrangement and not the motion
EXAM2#chemistry-u01-06-e2@2: Explain why the temperature of ice stays constant while it melts, even though it is being heated. | 3 | Melting needs energy to overcome the forces between particles. During the change of state the energy goes into separating the particles, not into making them move faster. So the temperature stays constant until all the ice has melted. | Melting needs energy to overcome the forces between particles ; The energy goes into separating particles, not making them move faster ; → So the temperature stays constant during the change of state | Saying the heat energy is lost to the surroundings ; Stating that the temperature stays constant without linking it to where the energy goes
EXAM3#chemistry-u01-06-e3@3: Explain why, on a heating curve for water, the boiling plateau is longer than the melting plateau. | 3 | Boiling separates the particles completely, while melting only lets them move past each other. So boiling needs more energy than melting: the enthalpy of vaporisation is 40.7 kJ/mol but the enthalpy of fusion is only 6.01 kJ/mol. With steady heating, supplying more energy takes longer. | Boiling separates the particles completely ; → So boiling needs more energy than melting ; Enthalpy of vaporisation 40.7 kJ/mol versus enthalpy of fusion 6.01 kJ/mol | Saying the plateau is longer because boiling happens at a higher temperature ; Quoting the two enthalpies without linking them to the length of the plateau

## Atomic theory
S: Everything is made of atoms. The modern atomic model grew over two centuries from Dalton's indivisible spheres to a tiny nucleus surrounded by electrons in energy levels. This lesson traces the evidence that changed the model.
O: Describe Dalton's atomic theory and which parts still hold
O: Explain how Thomson, Rutherford and Bohr changed the model, and the evidence for each
O: Describe the modern nuclear atom
PRE: Elements and compounds
H: Dalton (1808)
P: John Dalton proposed that elements are made of tiny indivisible atoms, that atoms of one element are identical, and that compounds form when atoms combine in whole-number ratios. This explained the laws of definite and multiple proportions. We now know atoms are divisible and that isotopes of an element differ in mass, but the idea of atoms combining in fixed ratios remains central.
H: Inside the atom
- **Thomson (1897)** discovered the electron from cathode rays and proposed the "plum pudding" model: electrons in a sphere of positive charge.
- **Rutherford (1911)**, from the gold-foil experiment of Geiger and Marsden: most alpha particles passed straight through, but a few bounced back. The atom must be mostly empty space with a tiny, dense, positive nucleus.
- **Bohr (1913)**: electrons occupy fixed energy levels (shells); atoms emit light of specific wavelengths when electrons drop between levels.
- **Chadwick (1932)** discovered the neutron, explaining why atoms are heavier than their protons alone.
H: The modern atom
P: The nucleus, about 10⁻¹⁵ m across, contains protons and neutrons and almost all the mass; the atom is about 10⁻¹⁰ m across. Electrons are described by quantum mechanics as occupying orbitals, regions of probability, within energy levels.
P: The history shows how science works: each model explained the evidence of its time, and was replaced when new experiments (cathode rays, alpha scattering, line spectra) produced results it couldn't explain. Models are judged by how well they explain and predict, not by whether they are final.
K: The model of the atom changed as new evidence appeared: indivisible atoms, then electrons, then the nucleus, then energy levels and orbitals.
IX: atom-builder
!: Picturing electrons orbiting like planets. Bohr's orbits were a step; electrons are described by orbitals (probability clouds), not fixed paths.
T: Nucleus | The tiny, dense, positively charged centre of an atom, containing protons and neutrons
T: Energy level | A fixed energy that electrons in an atom can have; also called a shell
SUM: Dalton → Thomson (electrons) → Rutherford (nucleus) → Bohr (energy levels) → Chadwick (neutron) → quantum orbitals.
SUM: The nucleus is about 100,000 times smaller than the atom.
SRC: OpenStax, Chemistry 2e, section 2.2 "Evolution of Atomic Theory" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/2-2-evolution-of-atomic-theory
SRC: Rutherford E., "The scattering of α and β particles by matter and the structure of the atom", Philosophical Magazine 21:669–688 | primary | 1911
Q: What did the gold-foil experiment show? | Most of the atom is empty space and the positive charge and mass are concentrated in a tiny nucleus.
Q: Which part of Dalton's theory is no longer accepted, and why? | That atoms are indivisible (they contain electrons, protons and neutrons) and that all atoms of an element are identical (isotopes differ in mass).
SEQ1#chemistry-u01-07-q1: Put these discoveries in the order they were made. | Dalton's atomic theory ; Electron discovered by Thomson ; Nucleus proposed by Rutherford ; Bohr's energy levels ; Neutron discovered by Chadwick | 1808, 1897, 1911, 1913 and 1932.
M1#chemistry-u01-07-q2: Which particle did Thomson discover? | The electron | The proton | The neutron | The nucleus | Thomson identified electrons as negatively charged particles in cathode rays in 1897.
M2#chemistry-u01-07-q3: In the gold-foil experiment, why did a few alpha particles bounce back? | They hit or came very close to a small, dense, positively charged nucleus and were repelled | They hit electrons | The foil was too thick | Alpha particles are negative | Only a concentrated positive charge could deflect fast, positive alpha particles through large angles.
M3#chemistry-u01-07-q4: Why couldn't the plum-pudding model explain the gold-foil results? | Its positive charge was spread out, which would deflect alpha particles only slightly, never back towards the source | It had no electrons | It predicted that all particles would bounce back | It said atoms were indivisible | Spread-out charge produces weak fields; large-angle scattering needs the charge concentrated in a tiny nucleus.
EXAM2#chemistry-u01-07-e1@1: Describe Dalton's atomic theory and state which part of it still holds. | 4 | Dalton proposed that elements are made of tiny indivisible atoms, that atoms of one element are identical, and that compounds form when atoms combine in whole-number ratios. We now know atoms are divisible, but the idea of atoms combining in fixed ratios remains central. | Elements are made of tiny indivisible atoms ; Atoms of one element are identical ; Compounds form when atoms combine in whole-number ratios ; The idea of atoms combining in fixed ratios remains central | Saying all of Dalton's theory still holds: atoms are divisible and isotopes differ in mass ; Saying Dalton's atoms had a nucleus or electrons
EXAM2#chemistry-u01-07-e2@3: Describe the structure of the modern nuclear atom. | 4 | The nucleus contains protons and neutrons and almost all the mass. The nucleus is about 10⁻¹⁵ m across, while the atom is about 10⁻¹⁰ m across, so the nucleus is about 100,000 times smaller than the atom. Electrons occupy orbitals, regions of probability, within energy levels. | The nucleus contains protons and neutrons ; The nucleus contains almost all the mass ; The nucleus is about 100,000 times smaller than the atom ; Electrons occupy orbitals, regions of probability, within energy levels | Describing electrons orbiting the nucleus like planets on fixed paths ; Putting electrons inside the nucleus
EXAM3#chemistry-u01-07-e3@2: Explain how the results of the gold-foil experiment changed the model of the atom. | 4 | Before the experiment, Thomson's plum pudding model pictured electrons in a sphere of positive charge. Most alpha particles passed straight through the gold foil, so the atom must be mostly empty space. A few alpha particles bounced back, so there must be a tiny, dense, positive nucleus. | Thomson's plum pudding model: electrons in a sphere of positive charge ; Most alpha particles passed straight through ; → So the atom must be mostly empty space ; A few alpha particles bounced back ; → So there must be a tiny, dense, positive nucleus | Saying the alpha particles bounced off electrons ; Describing the results without linking each one to a conclusion about the atom

## Chemical symbols
S: Each element has a one- or two-letter symbol, agreed internationally by IUPAC. Symbols are the alphabet of chemistry, used in formulae and equations everywhere in the world.
O: Write element symbols with correct capitalisation
O: Recall the symbols of common elements, including those from Latin names
O: Read the information in a periodic table entry
PRE: Elements and compounds
H: Writing symbols
P: A symbol is one capital letter, or a capital followed by a lower-case letter: C (carbon), Ca (calcium), Cl (chlorine), Co (cobalt). Capitalisation matters: Co is cobalt, but CO is carbon monoxide, a compound of carbon and oxygen.
H: Symbols from other languages
- Na sodium (natrium), K potassium (kalium), Fe iron (ferrum), Cu copper (cuprum), Ag silver (argentum), Au gold (aurum), Pb lead (plumbum), Sn tin (stannum), Hg mercury (hydrargyrum), W tungsten (wolfram).
H: A periodic table entry
P: Each box gives the atomic (proton) number, the symbol, the name and the relative atomic mass. New elements receive temporary names until IUPAC approves permanent names; the four most recent (nihonium, moscovium, tennessine and oganesson) were named in 2016.
X: Decode the formula CuSO₄ and explain why CO and Co are different.
> CuSO₄ contains copper (Cu), sulfur (S) and four oxygen (O) atoms.
> CO is one carbon atom and one oxygen atom: a compound.
> Co is a single symbol, the element cobalt.
H: Reading the information in an entry
- Take **chlorine**: the **atomic number** 17 is the number of protons (and of electrons in the atom), **Cl** is the symbol, and the **relative atomic mass** 35.5 is the average mass of its atoms, weighted by how common each isotope is, on a scale where carbon-12 is exactly 12.
- Where the entry sits adds more information: the **period** (row) is the number of occupied electron shells, and the **group** (column) gives the outer-shell electrons: the group number for groups 1 and 2, and the group number minus 10 for groups 13 to 18 (except helium, which is in group 18 but has only 2 outer-shell electrons).
- Some periodic tables also show electronegativity or electron configuration in each entry, so check the key before reading a value.
K: Symbols start with a capital letter and any second letter is lower case; some come from Latin names.
IX: periodic-table
!: Writing a two-letter symbol with two capitals, such as CL for chlorine. It must be Cl.
T: Chemical symbol | The internationally agreed one- or two-letter abbreviation for an element
T: Atomic number | The number of protons in the nucleus of an atom of an element
SUM: One capital, then lower case: Co is cobalt; CO is carbon monoxide.
SUM: Na, K, Fe, Cu, Ag, Au, Pb, Sn and Hg come from older names.
SRC: IUPAC, Nomenclature of Inorganic Chemistry: IUPAC Recommendations 2005 (the Red Book) | standard | 2005 | https://iupac.org/what-we-do/books/redbook/
SRC: IUPAC, "IUPAC is naming the four new elements nihonium, moscovium, tennessine, and oganesson" | primary | 2016 | https://iupac.org/iupac-is-naming-the-four-new-elements-nihonium-moscovium-tennessine-and-oganesson/
Q: What are the symbols for sodium, potassium, iron and lead? | Na, K, Fe and Pb.
Q: What does a periodic table entry usually show? | The atomic number, the symbol, the name and the relative atomic mass.
MATCH1#chemistry-u01-08-q1: Match each symbol to its element. | Ag = silver ; Au = gold ; Hg = mercury ; Sn = tin | These symbols come from the Latin argentum, aurum, hydrargyrum and stannum.
M1#chemistry-u01-08-q2: What is the symbol for potassium? | K | P | Po | Pt | K comes from kalium; P is phosphorus, Po polonium and Pt platinum.
M2#chemistry-u01-08-q3: How many different elements are in Ca(NO₃)₂? | Three | Two | Five | Nine | Calcium, nitrogen and oxygen: each capital letter starts a new element symbol.
M3#chemistry-u01-08-q4: A student writes "NACL" for sodium chloride. Why is this ambiguous? | Without correct case it could be read as N, A, C and L, or as other combinations; NaCl unambiguously means sodium and chlorine | Sodium chloride has no formula | Capitals are always used | NaCl is a mixture | Case shows where each symbol starts; NaCl means Na and Cl.
EXAM2#chemistry-u01-08-e1@1: Explain why Co and CO stand for different substances. | 3 | A symbol is one capital letter, or a capital followed by a lower-case letter. Co is a single symbol, the element cobalt. CO has two capital letters, so it is two symbols, carbon and oxygen: the compound carbon monoxide. | A symbol is one capital letter, or a capital followed by a lower-case letter ; Co is a single symbol, the element cobalt ; → CO has two capitals, so it is carbon and oxygen, the compound carbon monoxide | Saying both are cobalt, or both are carbon monoxide ; Stating what each stands for without linking it to the capitalisation rule
EXAM2#chemistry-u01-08-e2@2: Give the symbols for sodium, iron and lead, and the older names they come from. | 3 | Sodium is Na, from natrium. Iron is Fe, from ferrum. Lead is Pb, from plumbum. | Sodium Na, from natrium ; Iron Fe, from ferrum ; Lead Pb, from plumbum | Writing a two-letter symbol with two capitals, such as NA ; Giving symbols based on the English names, such as S for sodium or I for iron
EXAM3#chemistry-u01-08-e3@3: Describe what each of these numbers tells you about chlorine: atomic number 17 and relative atomic mass 35.5 in its periodic table entry, and its position in period 3 and group 17. | 4 | The atomic number 17 is the number of protons, and of electrons in the atom. The relative atomic mass 35.5 is the average mass of its atoms, weighted by how common each isotope is. Period 3 means chlorine has three occupied electron shells. Group 17 means it has 17 − 10 = 7 outer-shell electrons. | Atomic number 17 is the number of protons (and of electrons in the atom) ; Relative atomic mass 35.5 is the average mass of its atoms, weighted by how common each isotope is ; Period 3: three occupied electron shells ; Group 17: the group number minus 10 gives 7 outer-shell electrons | Saying 17 outer-shell electrons from the group number ; Taking 35.5 as the mass of a single chlorine atom rather than a weighted average

## Chemical formulae
S: A chemical formula shows which elements are in a substance and in what ratio. This lesson covers molecular and empirical formulae and how to write formulae for ionic compounds from the charges of their ions.
O: Interpret molecular and empirical formulae
O: Write formulae of ionic compounds from ion charges
O: Use brackets for polyatomic ions
PRE: Chemical symbols
H: Reading a formula
P: Subscripts give the number of atoms of the element just before them: H₂O has two hydrogen atoms and one oxygen atom. Brackets multiply everything inside: Ca(OH)₂ has one Ca, two O and two H.
H: Molecular and empirical formulae
P: The **molecular formula** gives the actual number of each atom in one molecule (glucose C₆H₁₂O₆). The **empirical formula** gives the simplest whole-number ratio (CH₂O for glucose). Ionic compounds are written as empirical formulae, because they are lattices, not molecules.
H: Ionic compounds
P: The total positive charge must equal the total negative charge. Common ions: Na⁺, K⁺, Mg²⁺, Ca²⁺, Al³⁺, Cl⁻, O²⁻, and polyatomic ions OH⁻ (hydroxide), NO₃⁻ (nitrate), SO₄²⁻ (sulfate), CO₃²⁻ (carbonate), NH₄⁺ (ammonium), PO₄³⁻ (phosphate).
X: Write the formulae of aluminium oxide and calcium nitrate.
> Al³⁺ and O²⁻: the lowest common multiple of 3 and 2 is 6, so 2 Al³⁺ (+6) and 3 O²⁻ (−6): Al₂O₃.
> Ca²⁺ and NO₃⁻: two nitrate ions balance one calcium ion: Ca(NO₃)₂.
K: Formulae show atom ratios; in ionic compounds the charges must balance.
!: Writing CaNO₃₂ instead of Ca(NO₃)₂. Brackets show that the 2 multiplies the whole nitrate ion.
T: Molecular formula | The actual number of atoms of each element in one molecule
T: Empirical formula | The simplest whole-number ratio of atoms of each element in a compound
T: Polyatomic ion | An ion made of several atoms bonded together, such as SO₄²⁻
SUM: Subscripts count atoms; brackets multiply a group.
SUM: Ionic formulae balance positive and negative charges.
SRC: OpenStax, Chemistry 2e, section 2.4 "Chemical Formulas" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas
SRC: IUPAC, Nomenclature of Inorganic Chemistry: IUPAC Recommendations 2005 (the Red Book) | standard | 2005 | https://iupac.org/what-we-do/books/redbook/
Q: What is the empirical formula of ethane, C₂H₆? | CH₃.
Q: What is the formula of magnesium hydroxide? | Mg(OH)₂.
NUM1#chemistry-u01-09-q1: How many atoms in total are in one formula unit of Al₂(SO₄)₃? | 17 | 0 | atoms | 2 Al + 3 S + 12 O = 17 atoms.
M1#chemistry-u01-09-q2: What is the formula of sodium sulfate? | Na₂SO₄ | NaSO₄ | Na(SO₄)₂ | Na₂S | Two Na⁺ ions balance the 2− charge of one sulfate ion.
M2#chemistry-u01-09-q3: A compound has the molecular formula C₄H₈O₂. What is its empirical formula? | C₂H₄O | CH₂O | C₄H₈O₂ | CHO | Dividing 4 : 8 : 2 by the common factor 2 gives 2 : 4 : 1.
M3#chemistry-u01-09-q4: Iron forms Fe²⁺ and Fe³⁺ ions. A sample of an iron oxide contains iron and oxygen atoms in the ratio 2 : 3. What is its name? | Iron(III) oxide | Iron(II) oxide | Iron oxide(II) | Ferrous oxide | Fe₂O₃: three O²⁻ (−6) are balanced by two iron ions totalling +6, so each is Fe³⁺: iron(III) oxide.
EXAM2#chemistry-u01-09-e1@1: Define empirical formula and give the empirical formula of glucose, C₆H₁₂O₆. | 2 | The empirical formula is the simplest whole-number ratio of atoms of each element in a compound. For glucose, C₆H₁₂O₆, the empirical formula is CH₂O. | The simplest whole-number ratio of atoms of each element in a compound ; Glucose empirical formula CH₂O | Confusing the empirical formula with the molecular formula, the actual number of each atom ; Dividing by a number that doesn't give whole numbers for every element
EXAM2#chemistry-u01-09-e2@2: Explain how the formula of aluminium oxide, Al₂O₃, is worked out from the charges of its ions. | 3 | Aluminium ions are Al³⁺ and oxide ions are O²⁻. The total positive charge must equal the total negative charge. The lowest common multiple of 3 and 2 is 6, so 2 Al³⁺ (+6) balance 3 O²⁻ (−6), giving Al₂O₃. | Aluminium ions are Al³⁺ and oxide ions are O²⁻ ; The total positive charge must equal the total negative charge ; → The lowest common multiple of 3 and 2 is 6, so 2 Al³⁺ (+6) and 3 O²⁻ (−6) give Al₂O₃ | Writing AlO by ignoring the charges ; Stating the charges without linking them to the numbers of each ion
EXAM3#chemistry-u01-09-e3@3: Explain why the formula of calcium nitrate is written Ca(NO₃)₂ and not CaNO₃₂. | 3 | Calcium ions are Ca²⁺ and nitrate ions are NO₃⁻. Two nitrate ions balance one calcium ion. Brackets show that the 2 multiplies the whole nitrate ion, so Ca(NO₃)₂ has one Ca, two N and six O. | Calcium ions are Ca²⁺ and nitrate ions are NO₃⁻ ; Two nitrate ions balance one calcium ion ; → Brackets show that the 2 multiplies the whole nitrate ion | Saying the brackets are optional ; Saying two nitrate ions are needed without linking this to the brackets

## Chemical equations
S: A chemical equation summarises a reaction: reactants on the left, products on the right, with formulae, state symbols and the numbers of each particle. This lesson covers word equations, symbol equations and ionic equations.
O: Write word and symbol equations with state symbols
O: Explain what the coefficients in an equation mean
O: Write ionic equations by removing spectator ions
PRE: Chemical formulae
H: Word and symbol equations
P: Word equation: magnesium + oxygen → magnesium oxide. Symbol equation: 2Mg(s) + O₂(g) → 2MgO(s). The arrow means "react to form". State symbols: (s) solid, (l) liquid, (g) gas, (aq) aqueous, dissolved in water.
D: chem-equation-particles
H: Coefficients
P: The large numbers in front of formulae are coefficients. They count particles (or moles) and must make the numbers of each atom equal on both sides, because atoms are neither created nor destroyed. Changing a subscript would change the substance; only coefficients can be changed.
H: Ionic equations
P: In reactions between ionic solutions, some ions don't take part: they are **spectator ions**. An ionic equation shows only the particles that change.
X: Write the ionic equation for the reaction of silver nitrate solution with sodium chloride solution.
> Full equation: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).
> Ions present: Ag⁺, NO₃⁻, Na⁺, Cl⁻; Na⁺ and NO₃⁻ stay dissolved and are spectators.
> Ionic equation: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).
K: Equations conserve atoms; coefficients count particles; ionic equations show only the species that change.
!: Balancing an equation by changing a formula (writing H₂O₂ to "fix" oxygen). That changes the substance; only coefficients may change.
T: Coefficient | A number in front of a formula in an equation, giving the number of particles or moles
T: State symbol | A label showing the physical state of a substance: (s), (l), (g) or (aq)
T: Spectator ion | An ion present in a reaction mixture that doesn't change during the reaction
SUM: Reactants → products, with state symbols.
SUM: Coefficients balance atoms; ionic equations omit spectator ions.
SRC: OpenStax, Chemistry 2e, section 4.1 "Writing and Balancing Chemical Equations" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations
Q: What does (aq) mean in an equation? | The substance is dissolved in water (aqueous solution).
Q: What is the ionic equation for neutralisation of a strong acid by a strong alkali? | H⁺(aq) + OH⁻(aq) → H₂O(l).
M1#chemistry-u01-10-q1: In 2H₂ + O₂ → 2H₂O, what does the 2 in front of H₂O mean? | Two molecules of water are formed | Each water molecule has two oxygen atoms | Water is formed twice as fast | There are two products | A coefficient gives the number of particles (or moles) of that substance.
M2#chemistry-u01-10-q2: What are the spectator ions when barium chloride solution reacts with sodium sulfate solution to form barium sulfate precipitate? | Na⁺ and Cl⁻ | Ba²⁺ and SO₄²⁻ | Na⁺ and SO₄²⁻ | Ba²⁺ and Cl⁻ | Ba²⁺ and SO₄²⁻ form the precipitate; Na⁺ and Cl⁻ stay in solution unchanged.
M3#chemistry-u01-10-q3: Which ionic equation describes zinc metal reacting with copper(II) sulfate solution? | Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) | Zn²⁺ + SO₄²⁻ → ZnSO₄ | Cu + Zn²⁺ → Cu²⁺ + Zn | Zn + CuSO₄ → ZnSO₄ + Cu (with all ions) | Sulfate is a spectator; zinc atoms lose electrons to copper ions, a redox displacement.
TF2#chemistry-u01-10-q4: In a balanced equation, the total number of molecules must be the same on both sides. | false | Atoms of each element must balance, but the number of molecules can change: 2H₂ + O₂ → 2H₂O has three molecules on the left and two on the right.
EXAM2#chemistry-u01-10-e1@1: Give the balanced symbol equation, with state symbols, for magnesium burning in oxygen to form magnesium oxide. | 2 | The formulae and coefficients are 2Mg(s) + O₂(g) → 2MgO(s). The state symbols are (s) for magnesium and magnesium oxide and (g) for oxygen. | Formulae and coefficients: 2Mg + O₂ → 2MgO ; State symbols (s) for magnesium and magnesium oxide, (g) for oxygen | Writing oxygen as O instead of O₂ ; Leaving out state symbols, which the question asks for
EXAM2#chemistry-u01-10-e2@2: Explain why only the coefficients, and not the subscripts, may be changed when balancing an equation. | 3 | The coefficients count particles, or moles, and must make the numbers of each atom equal on both sides, because atoms are neither created nor destroyed. Changing a subscript would change the substance, so only coefficients can be changed. | Coefficients count particles (or moles) ; Atoms are neither created nor destroyed, so the numbers of each atom must be equal on both sides ; → Changing a subscript would change the substance | Balancing by changing a formula, such as writing H₂O₂ to fix the oxygen ; Not linking a changed subscript to a different substance
EXAM3#chemistry-u01-10-e3@3: Explain how to write the ionic equation for the reaction of silver nitrate solution with sodium chloride solution, which forms a precipitate of silver chloride, and give the ionic equation. | 3 | The ions present are Ag⁺, NO₃⁻, Na⁺ and Cl⁻. Na⁺ and NO₃⁻ stay dissolved and don't change, so they are spectator ions and are left out. The ionic equation is Ag⁺(aq) + Cl⁻(aq) → AgCl(s). | Ions present: Ag⁺, NO₃⁻, Na⁺ and Cl⁻ ; → Na⁺ and NO₃⁻ stay dissolved, so they are spectator ions ; Ionic equation: Ag⁺(aq) + Cl⁻(aq) → AgCl(s) | Including the spectator ions in the ionic equation ; Leaving out the state symbols, or giving AgCl as (aq) when it is a precipitate

## Balancing equations
S: Balancing makes the number of atoms of each element the same on both sides of an equation, reflecting the conservation of mass. This lesson gives a systematic method and practice with harder cases.
O: Balance symbol equations by inspection
O: Explain balancing in terms of conservation of mass
O: Balance equations with polyatomic ions and odd numbers of atoms
PRE: Chemical equations
H: Conservation of mass
P: In a chemical reaction atoms are rearranged, not created or destroyed, so the total mass of the products equals the total mass of the reactants (Lavoisier, 1789). In an open container, mass can seem to change when a gas escapes or is absorbed.
D: chem-balancing
H: A method
- Write the correct formulae; never change them while balancing.
- Count the atoms of each element on each side.
- Balance elements that appear in only one substance on each side first; leave hydrogen and oxygen, and elements that appear as free elements, until last.
- Treat a polyatomic ion that appears unchanged on both sides as a single unit.
- Check every element at the end, and use the smallest whole-number coefficients.
X: Balance the combustion of propane: C₃H₈ + O₂ → CO₂ + H₂O.
> Carbon: 3 on the left, so 3CO₂.
> Hydrogen: 8 on the left, so 4H₂O.
> Oxygen: right side has 3 × 2 + 4 × 1 = 10 atoms, so 5O₂.
> Balanced: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.
X: Balance Al + O₂ → Al₂O₃.
> Oxygen is 2 on the left and 3 on the right; the lowest common multiple is 6: 3O₂ and 2Al₂O₃.
> Then aluminium: 4 on the right, so 4Al.
> Balanced: 4Al + 3O₂ → 2Al₂O₃.
K: Balance by adjusting coefficients only, leaving free elements to last and using the smallest whole numbers.
!: Stopping before checking every element. Changing one coefficient often unbalances another element.
T: Conservation of mass | In a chemical reaction the total mass of products equals the total mass of reactants
T: Balanced equation | An equation with the same number of atoms of each element on both sides
SUM: Atoms are conserved, so equations must balance.
SUM: Balance elements in single compounds first, free elements last, and check everything.
SRC: OpenStax, Chemistry 2e, section 4.1 "Balancing Equations" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations
Q: Why must chemical equations be balanced? | Atoms are neither created nor destroyed in reactions, so each element must have the same number of atoms on both sides.
Q: Balance: Na + H₂O → NaOH + H₂. | 2Na + 2H₂O → 2NaOH + H₂.
NUM2#chemistry-u01-11-q1: When C₂H₆ + O₂ → CO₂ + H₂O is balanced with the smallest whole numbers, what is the coefficient of O₂? | 7 | 0 |  | 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O: the right side has 8 + 6 = 14 oxygen atoms, so 7O₂.
M1#chemistry-u01-11-q2: Which equation is balanced? | 2H₂ + O₂ → 2H₂O | H₂ + O₂ → H₂O | H₂ + O₂ → 2H₂O | 2H₂ + 2O₂ → 2H₂O | This one has 4 H and 2 O atoms on each side, so it is balanced.
M2#chemistry-u01-11-q3: Balance Fe₂O₃ + CO → Fe + CO₂. What are the coefficients? | 1, 3, 2, 3 | 1, 1, 2, 1 | 2, 3, 4, 3 | 1, 2, 2, 2 | Fe₂O₃ gives 2 Fe; its 3 O atoms go to 3 CO₂, needing 3 CO: Fe₂O₃ + 3CO → 2Fe + 3CO₂.
M3#chemistry-u01-11-q4: Magnesium ribbon is heated in an open crucible and its mass increases. Why doesn't this break the law of conservation of mass? | Oxygen from the air combines with the magnesium; including its mass, total mass is conserved | Mass is created when metals are heated | The crucible gained mass | Magnesium expands when heated | The product MgO includes oxygen atoms that came from the air; the system wasn't closed.
EXAM2#chemistry-u01-11-e1@2: Explain why the mass of a reaction mixture in an open container can seem to change, even though mass is conserved in every chemical reaction. | 3 | In a chemical reaction atoms are rearranged, not created or destroyed. So the total mass of the products equals the total mass of the reactants, which is conservation of mass. In an open container a gas can escape or be absorbed, so the mass seems to change. | Atoms are rearranged, not created or destroyed ; The total mass of the products equals the total mass of the reactants ; → In an open container a gas can escape or be absorbed, so the mass seems to change | Saying mass is created or destroyed in the reaction ; Mentioning a gas without linking it to the open container
EXAM2#chemistry-u01-11-e2@1: Give the balanced equation for the combustion of propane, C₃H₈ + O₂ → CO₂ + H₂O, showing how each element is balanced. | 3 | Carbon: 3 on the left, so 3CO₂. Hydrogen: 8 on the left, so 4H₂O. Oxygen: the right side has 3 × 2 + 4 × 1 = 10 atoms, so 5O₂. Balanced: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. | Carbon: 3 on the left, so 3CO₂ ; Hydrogen: 8 on the left, so 4H₂O ; Oxygen: 10 atoms on the right side, so 5O₂ | Balancing oxygen first, before carbon and hydrogen ; Changing a formula instead of a coefficient
EXAM3#chemistry-u01-11-e3@3: Explain how to balance the equation Al + O₂ → Al₂O₃. | 3 | Oxygen is 2 on the left and 3 on the right, and the lowest common multiple is 6, so use 3O₂ and 2Al₂O₃. Then there are 4 aluminium atoms on the right, so use 4Al. The balanced equation is 4Al + 3O₂ → 2Al₂O₃. | Oxygen is 2 on the left and 3 on the right, and the lowest common multiple is 6: 3O₂ and 2Al₂O₃ ; → Then aluminium is 4 on the right, so 4Al ; Balanced: 4Al + 3O₂ → 2Al₂O₃ | Using a fraction or changing the formula to AlO₂ ; Stopping before checking every element: changing one coefficient often unbalances another

## Relative atomic mass
S: Atoms are far too small to weigh individually in grams, so chemists compare their masses with carbon-12. The relative atomic mass of an element is the weighted average of its isotopes' masses on that scale.
O: Define relative isotopic mass and relative atomic mass
O: Calculate relative atomic mass from isotopic abundances
O: Explain why most relative atomic masses aren't whole numbers
PRE: Atomic theory
H: The carbon-12 scale
P: The **relative isotopic mass** of an isotope is its mass compared with one-twelfth of the mass of a carbon-12 atom, which is defined as exactly 12. The **relative atomic mass, Ar,** of an element is the weighted mean of the relative isotopic masses of its naturally occurring isotopes, weighted by their abundances.
E: Ar = Σ (isotopic mass × abundance) / Σ abundances
X: Chlorine is 75.78% ³⁵Cl (mass 34.969) and 24.22% ³⁷Cl (mass 36.966). Calculate Ar.
> Ar = (34.969 × 75.78 + 36.966 × 24.22) ÷ 100.
> = (2,650.0 + 895.3) ÷ 100 = 35.45.
D: chem-ar-chlorine
H: Why not whole numbers?
P: Ar values are averages of several isotopes, so they are rarely whole numbers (chlorine 35.45). Even single isotopes don't have exactly whole-number masses (except carbon-12 by definition), because of the binding energy of the nucleus and the slightly different masses of protons and neutrons. IUPAC gives some atomic weights as ranges, because isotope abundances vary between natural sources.
P: **Investigate with the lab.** Build the two common isotopes of chlorine, chlorine-35 and chlorine-37, and think about why the relative atomic mass isn't a whole number.
IX: atom-builder
K: Ar is the abundance-weighted mean isotopic mass on the scale where carbon-12 = 12 exactly.
IX: mass-spec
!: Taking the mass number of the most common isotope as Ar. Ar is a weighted mean of all the isotopes.
T: Relative atomic mass (Ar) | The weighted mean mass of an atom of an element relative to one-twelfth of the mass of a carbon-12 atom
T: Isotope | Atoms of the same element with different numbers of neutrons
T: Relative isotopic mass | The mass of an atom of an isotope relative to one-twelfth of the mass of a carbon-12 atom
SUM: Carbon-12 = 12 exactly defines the scale.
SUM: Ar is a weighted mean of isotopic masses, so it is rarely a whole number.
SRC: IUPAC, Standard atomic weights of the elements 2021 (Pure and Applied Chemistry 94:573) | standard | 2022 | https://doi.org/10.1515/pac-2019-0603
SRC: OpenStax, Chemistry 2e, section 2.3 "Atomic Structure and Symbolism" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism
Q: What standard is relative atomic mass measured against? | One-twelfth of the mass of a carbon-12 atom.
Q: Why is the Ar of chlorine 35.45 and not 35 or 37? | It is a weighted average of ³⁵Cl (about 76%) and ³⁷Cl (about 24%).
NUM2#chemistry-u01-12-q1: Boron is 19.9% ¹⁰B (mass 10.013) and 80.1% ¹¹B (mass 11.009). Calculate the Ar of boron to two decimal places. | 10.81 | 0.01 |  | (10.013 × 19.9 + 11.009 × 80.1) ÷ 100 = (199.3 + 881.8) ÷ 100 = 10.81.
M1#chemistry-u01-12-q2: Which atom is used as the standard for relative atomic masses? | Carbon-12 | Hydrogen-1 | Oxygen-16 | Carbon-14 | Since 1961 one-twelfth of the mass of a carbon-12 atom has been the standard.
M2#chemistry-u01-12-q3: Copper has two isotopes, ⁶³Cu and ⁶⁵Cu, and Ar = 63.55. Which is more abundant? | ⁶³Cu | ⁶⁵Cu | They are equally abundant | It can't be told | The weighted mean is much closer to 63 than to 65, so ⁶³Cu must be more common (about 69%).
M3#chemistry-u01-12-q4: Why does IUPAC now give the atomic weight of some elements, such as hydrogen, as an interval? | Isotope abundances vary measurably between natural sources, so no single value fits all samples | The isotopes haven't been measured | Hydrogen has no isotopes | Atomic weights change over time | Natural variation in isotopic composition (for example of H, C, O) means the atomic weight depends on the sample's origin.
M2#chemistry-u01-12-q5: Why is the relative atomic mass of chlorine about 35.5? | It is a weighted mean of its isotopes' masses | Chlorine atoms have half a neutron each | It is rounded from the proton number | Electrons add half a mass unit | About three-quarters of chlorine is chlorine-35 and a quarter chlorine-37.
EXAM2#chemistry-u01-12-e1@1: Define relative atomic mass, Ar. | 3 | Relative atomic mass is the weighted mean mass of an atom of an element relative to one-twelfth of the mass of a carbon-12 atom. It is weighted by the abundances of the naturally occurring isotopes. | Weighted mean mass of an atom of an element ; Relative to one-twelfth of the mass of a carbon-12 atom ; Weighted by the abundances of its naturally occurring isotopes | Comparing with the whole mass of a carbon-12 atom rather than one-twelfth of it ; Giving the mass number of the most common isotope
EXAM2#chemistry-u01-12-e2@2: Calculate the relative atomic mass of a sample of chlorine that is 75% chlorine-35 (relative isotopic mass 35) and 25% chlorine-37 (relative isotopic mass 37). | 3 | Ar = (35 × 75 + 37 × 25) ÷ 100. Each isotopic mass is multiplied by its abundance: 2,625 + 925 = 3,550. This is divided by the sum of the abundances, 100, so the weighted mean is found: Ar = 35.5, a weighted mean. | Multiplies each isotopic mass by its abundance ; Weighted mean found from the sum of the abundances, 100 ; Ar = 35.5, a weighted mean | Taking a simple average of 35 and 37, giving 36 ; Forgetting to divide by the total abundance
EXAM3#chemistry-u01-12-e3@3: Explain why the relative atomic mass of chlorine is 35.45 and not a whole number. | 3 | Ar is the weighted mean of the relative isotopic masses of an element's isotopes. Chlorine has two common isotopes, chlorine-35 and chlorine-37, so the weighted mean lies between them and is not a whole number. Even single isotopes don't have exactly whole-number masses, because of the binding energy of the nucleus. | Ar is the weighted mean of the relative isotopic masses of the isotopes ; Chlorine has two isotopes, chlorine-35 and chlorine-37 ; → So the weighted mean lies between them and is not a whole number ; Single isotopes don't have exactly whole-number masses, because of the binding energy of the nucleus | Taking the mass number of the most common isotope as Ar ; Naming the isotopes without linking them to the weighted mean

## Relative molecular mass
S: The relative molecular (or formula) mass of a substance is the sum of the relative atomic masses of all the atoms in its formula. It is the starting point for almost every quantitative calculation in chemistry.
O: Calculate relative molecular mass and relative formula mass
O: Calculate percentage composition by mass
O: Find an empirical formula from percentage composition
PRE: Relative atomic mass
H: Mr
P: **Relative molecular mass (Mr)** is the sum of the Ar values of all the atoms in a molecule. For ionic compounds, which don't form molecules, the same sum is called the **relative formula mass**. Mr has no units.
X: Calculate Mr for calcium carbonate, CaCO₃ (Ca 40.08, C 12.01, O 16.00).
> Mr = 40.08 + 12.01 + 3 × 16.00 = 100.09.
H: Percentage composition
E: % of element = (Ar × number of atoms) / Mr × 100
H: Empirical formula from composition
- Divide the mass (or percentage) of each element by its Ar to get mole ratios.
- Divide by the smallest value.
- Multiply to get whole numbers if needed (a ratio of 1 : 1.5 becomes 2 : 3).
X: A compound is 40.0% C, 6.7% H and 53.3% O. Find its empirical formula.
> C: 40.0 ÷ 12.01 = 3.33; H: 6.7 ÷ 1.008 = 6.65; O: 53.3 ÷ 16.00 = 3.33.
> Divide by 3.33: C 1, H 2.0, O 1.
> Empirical formula: CH₂O.
K: Mr is the sum of Ar values; dividing masses by Ar gives the mole ratios in an empirical formula.
!: Using atomic numbers instead of relative atomic masses when calculating Mr.
T: Relative molecular mass (Mr) | The sum of the relative atomic masses of the atoms in a molecule
T: Relative formula mass | The sum of the relative atomic masses of the atoms in the formula of an ionic compound
SUM: Add the Ar of every atom to get Mr.
SUM: Percentage composition and empirical formulae both come from Ar and Mr.
SRC: OpenStax, Chemistry 2e, section 3.2 "Determining Empirical and Molecular Formulas" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/3-2-determining-empirical-and-molecular-formulas
SRC: IUPAC, Standard atomic weights of the elements 2021 | standard | 2022 | https://doi.org/10.1515/pac-2019-0603
Q: Calculate Mr of water (H 1.008, O 16.00). | 2 × 1.008 + 16.00 = 18.02.
Q: What are the steps to find an empirical formula from percentages? | Divide each percentage by Ar, divide by the smallest result, and multiply to whole numbers if needed.
NUM1#chemistry-u01-13-q1: Calculate Mr of sulfuric acid, H₂SO₄ (H 1.008, S 32.06, O 16.00), to one decimal place. | 98.1 | 0.1 |  | 2 × 1.008 + 32.06 + 4 × 16.00 = 98.08.
M1#chemistry-u01-13-q2: What is the Mr of carbon dioxide (C 12.01, O 16.00)? | 44.01 | 28.01 | 22.01 | 40.01 | Add the Ar of every atom: one carbon and two oxygens, 12.01 + 2 × 16.00 = 44.01.
M2#chemistry-u01-13-q3: Which compound contains the highest percentage of nitrogen by mass? | NH₃ (Mr 17.03) | NH₄NO₃ (Mr 80.04) | (NH₂)₂CO (Mr 60.06) | (NH₄)₂SO₄ (Mr 132.1) | Ammonia is 14.01 ÷ 17.03 = 82%; ammonium nitrate 35%, urea 47%, ammonium sulfate 21%.
M3#chemistry-u01-13-q4: A hydrocarbon has empirical formula CH₂ and Mr 70.1. What is its molecular formula? | C₅H₁₀ | C₂H₄ | C₅H₁₂ | C₁₀H₂₀ | CH₂ has Mr 14.03; 70.1 ÷ 14.03 = 5, so the molecular formula is (CH₂)₅ = C₅H₁₀.
EXAM2#chemistry-u01-13-e1@1: Calculate the relative formula mass of calcium hydroxide, Ca(OH)₂ (Ar: Ca 40.08, O 16.00, H 1.008), and explain why it is called a relative formula mass. | 3 | Add the Ar of every atom: 40.08 + 2 × 16.00 + 2 × 1.008 = 74.10. The sum of the relative atomic masses is called the relative formula mass because calcium hydroxide is an ionic compound, which doesn't form molecules. | Adds the Ar of every atom in the formula ; Sum of the relative atomic masses is 74.10 ; Calcium hydroxide is an ionic compound, which doesn't form molecules | Counting only one oxygen and one hydrogen, ignoring the bracket ; Using atomic numbers instead of relative atomic masses
EXAM2#chemistry-u01-13-e2@2: Calculate the percentage by mass of calcium in calcium carbonate, CaCO₃ (Ca 40.08, Mr of CaCO₃ = 100.09). | 2 | Percentage of element = (Ar × number of atoms) ÷ Mr × 100 = 40.08 × 1 ÷ 100.09 × 100. The percentage of calcium is 40.0%. | Uses percentage of element = (Ar × number of atoms) ÷ Mr × 100 ; Percentage of calcium = 40.0% | Dividing the Mr by the Ar, giving a value over 100% ; Using the atomic number of calcium instead of its Ar
EXAM3#chemistry-u01-13-e3@3: Calculate the empirical formula of a hydrocarbon that is 88.8% carbon and 11.2% hydrogen by mass (C 12.01, H 1.008). | 4 | Divide each percentage by its Ar to get mole ratios: carbon 88.8 ÷ 12.01 = 7.39 and hydrogen 11.2 ÷ 1.008 = 11.1. Divide by the smallest value, giving a ratio of 1 : 1.5. Multiply to get whole numbers, 2 : 3. The empirical formula is C₂H₃. | Divide each percentage by its Ar to get mole ratios ; Divide by the smallest value, giving 1 : 1.5 ; Multiply to get whole numbers, 2 : 3 ; Empirical formula C₂H₃ | Rounding 1.5 to 2 instead of multiplying to get whole numbers ; Dividing by atomic numbers instead of relative atomic masses

## The mole
S: The mole is the chemist's counting unit. One mole of any substance contains the same number of particles, 6.022 × 10²³, and has a mass in grams equal to its relative formula mass. It links the masses we weigh to the numbers of particles that react.
O: Define the mole using the Avogadro constant
O: Convert between mass, amount in moles and number of particles
O: Explain why moles, not masses, are used to compare amounts in reactions
PRE: Relative molecular mass
H: Definition
P: Since the 2019 redefinition of the SI, **one mole** contains exactly 6.022 140 76 × 10²³ elementary entities (atoms, molecules, ions or electrons). The symbol is mol and the quantity is **amount of substance, n**. Before 2019 the mole was defined as the number of atoms in 12 g of carbon-12; the two definitions agree to within measurement precision.
H: Mass, moles and particles
E: n = m / M :: amount (mol) = mass (g) ÷ molar mass (g/mol)
E: N = n × N_{A} :: number of particles = amount × Avogadro constant
X: How many moles and molecules are in 9.0 g of water (M = 18.0 g/mol)?
> n = 9.0 ÷ 18.0 = 0.50 mol.
> N = 0.50 × 6.022 × 10²³ = 3.0 × 10²³ molecules.
H: Why count in moles?
P: Equations show reacting particles. In 2H₂ + O₂ → 2H₂O, hydrogen and oxygen react in a 2 : 1 ratio by number of molecules, so also 2 : 1 by moles, but not 2 : 1 by mass (4 g of hydrogen reacts with 32 g of oxygen). Moles let us use the ratios in equations directly.
K: One mole is 6.022 × 10²³ particles; its mass in grams equals the relative formula mass.
!: Forgetting to say which particles are counted. One mole of O₂ molecules contains two moles of O atoms.
T: Mole | The SI unit of amount of substance, containing exactly 6.02214076 × 10²³ entities
T: Amount of substance (n) | A quantity proportional to the number of particles, measured in moles
SUM: n = m/M and N = n × Nₐ.
SUM: Equations give mole ratios, not mass ratios.
SRC: BIPM, The International System of Units (SI Brochure), 9th edition, section 2.3.1 | standard | 2019 | https://www.bipm.org/en/publications/si-brochure
SRC: OpenStax, Chemistry 2e, section 3.1 "Formula Mass and the Mole Concept" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept
Q: What is the Avogadro constant? | 6.022 × 10²³ mol⁻¹: the number of particles in one mole.
Q: How many moles of oxygen atoms are in 1 mol of CO₂? | Two.
NUM1#chemistry-u01-14-q1: How many moles are in 22.0 g of carbon dioxide (M = 44.0 g/mol)? | 0.5 | 0.005 | mol | n = m ÷ M = 22.0 ÷ 44.0 = 0.500 mol.
NUM2#chemistry-u01-14-q2: What mass of sodium chloride (M = 58.44 g/mol) contains 0.250 mol? | 14.61 | 1% | g | m = n × M = 0.250 × 58.44 = 14.6 g.
M1#chemistry-u01-14-q3: What is the mass of 1 mol of carbon-12 atoms? | 12 g | 12 kg | 6 g | 1 g | The molar mass in grams per mole equals the relative mass, so 1 mol of carbon-12 has a mass of 12 g.
M2#chemistry-u01-14-q4: Which contains the most molecules? | 2 g of hydrogen, H₂ (M = 2 g/mol) | 16 g of oxygen, O₂ (M = 32 g/mol) | 14 g of nitrogen, N₂ (M = 28 g/mol) | 22 g of CO₂ (M = 44 g/mol) | 2 g of H₂ is 1 mol; each of the others is 0.5 mol, so H₂ has twice as many molecules.
M3#chemistry-u01-14-q5: How many ions are in 1.0 mol of calcium chloride, CaCl₂? | 1.8 × 10²⁴ | 6.0 × 10²³ | 1.2 × 10²⁴ | 3.0 × 10²³ | Each formula unit has one Ca²⁺ and two Cl⁻: 3 mol of ions × 6.022 × 10²³ = 1.8 × 10²⁴.
EXAM2#chemistry-u01-14-e1@1: Define one mole of a substance. | 2 | One mole is the amount of substance that contains exactly 6.022 140 76 × 10²³ elementary entities. The entities can be atoms, molecules, ions or electrons. | Contains exactly 6.022 140 76 × 10²³ elementary entities ; The entities can be atoms, molecules, ions or electrons | Defining the mole as a mass rather than an amount of substance ; Not saying which particles are counted
EXAM2#chemistry-u01-14-e2@2: Calculate the amount in moles and the number of molecules in 4.4 g of carbon dioxide (M = 44.0 g/mol, Avogadro constant = 6.022 × 10²³ mol⁻¹). | 3 | Using n = m/M, the amount = mass ÷ molar mass = 4.4 ÷ 44.0 = 0.10 mol. The number of molecules N = n × Nₐ = 0.10 × 6.022 × 10²³, which is 6.0 × 10²² molecules. | Uses n = m/M ; Amount = mass ÷ molar mass gives 0.10 mol ; Number of molecules N = n × Nₐ, 6.0 × 10²² molecules | Multiplying the mass by the molar mass instead of dividing ; Using the Avogadro constant to convert grams to moles
EXAM3#chemistry-u01-14-e3@3: Explain why chemists compare amounts in moles, not masses, using as an example the reaction 2H₂ + O₂ → 2H₂O, in which 4 g of hydrogen reacts with 32 g of oxygen. | 4 | Equations show reacting particles. Hydrogen and oxygen react in a 2 : 1 ratio by number of molecules, so also 2 : 1 by moles. They do not react 2 : 1 by mass, because 4 g of hydrogen reacts with 32 g of oxygen. So moles let us use the ratios in equations directly. | Equations show reacting particles ; Hydrogen and oxygen react 2 : 1 by number of molecules, so also 2 : 1 by moles ; Not 2 : 1 by mass: 4 g of hydrogen reacts with 32 g of oxygen ; → So moles let us use the ratios in equations directly | Using the mass ratio as if it were the mole ratio ; Stating the ratios without linking them to why moles are used

## Avogadro's constant
S: The Avogadro constant, 6.022 140 76 × 10²³ mol⁻¹, connects the atomic scale with the laboratory scale. This lesson looks at how big it is, how it was measured, and how it became a fixed defining constant of the SI.
O: State the value and units of the Avogadro constant
O: Use it to find the mass of single atoms and numbers of particles
O: Describe how the constant was determined and why it is now fixed
PRE: The mole
H: Value and units
P: N_{A} = 6.022 140 76 × 10²³ mol⁻¹, exactly, by definition since 20 May 2019. It is a number per mole. The related Avogadro number is the same value without units.
H: How big?
P: A mole of sand grains would cover the UK to a depth of many kilometres. A mole of water is only 18 g, about a tablespoonful, which shows how small molecules are.
X: Find the mass of one carbon-12 atom.
> Molar mass = 12 g/mol, so one atom has a mass of 12 ÷ (6.022 × 10²³) = 1.993 × 10⁻²³ g.
H: Measuring it
P: Early estimates came from the kinetic theory of gases (Loschmidt, 1865) and from Perrin's studies of Brownian motion (1908), which helped convince sceptics that atoms were real. The modern value came from counting the atoms in an almost perfect sphere of silicon-28: measuring its volume and the spacing of atoms in the crystal by X-ray diffraction. That work allowed the 2019 SI to fix N_{A} exactly.
K: Nₐ = 6.022 140 76 × 10²³ mol⁻¹, a fixed defining constant of the SI.
!: Using Nₐ to convert grams to moles. Mass converts to moles with molar mass; Nₐ converts moles to numbers of particles.
T: Avogadro constant | The number of entities per mole, exactly 6.02214076 × 10²³ mol⁻¹
T: Defining constant | A physical constant given an exact value to define SI units
SUM: Nₐ links moles to numbers of particles.
SUM: Its exact value has defined the mole since 2019.
SRC: BIPM, The International System of Units (SI Brochure), 9th edition | standard | 2019 | https://www.bipm.org/en/publications/si-brochure
SRC: Bettin H. et al., "Counting atoms in a 28Si crystal for a new kilogram definition", Metrologia 56:034002 | primary | 2019 | https://doi.org/10.1088/1681-7575/ab1050
Q: What are the units of the Avogadro constant? | mol⁻¹ (per mole).
Q: Why was the Avogadro constant given an exact value in 2019? | To define the mole independently of the kilogram and a physical artefact, so that the SI rests on fixed constants of nature.
NUM2#chemistry-u01-15-q1: How many atoms are in 0.25 mol of iron? Give the coefficient A in A × 10²³. | 1.51 | 1% |  | 0.25 × 6.022 × 10²³ = 1.51 × 10²³ atoms.
M1#chemistry-u01-15-q2: What is the value of the Avogadro constant? | 6.022 × 10²³ mol⁻¹ | 6.022 × 10⁻²³ mol⁻¹ | 3.00 × 10⁸ mol⁻¹ | 1.66 × 10⁻²⁴ mol⁻¹ | Nₐ is about 6.022 × 10²³ particles per mole.
M2#chemistry-u01-15-q3: What is the approximate mass of one water molecule (M = 18.0 g/mol)? | 3.0 × 10⁻²³ g | 18 g | 1.1 × 10²⁵ g | 6.0 × 10²³ g | Divide the molar mass by Nₐ: 18.0 ÷ (6.022 × 10²³) = 2.99 × 10⁻²³ g.
M3#chemistry-u01-15-q4: The silicon sphere method counted atoms by measuring the sphere's volume and the volume per atom. Why was isotopically pure silicon-28 used? | So that the molar mass was known very precisely, avoiding uncertainty from a mixture of isotopes | Because silicon-28 is radioactive | Because it doesn't form crystals | Because it is the cheapest element | Natural silicon contains three isotopes; enriching ²⁸Si reduces the uncertainty in the average atomic mass.
EXAM2#chemistry-u01-15-e1@1: State the value and the units of the Avogadro constant. | 2 | The value of the Avogadro constant is exactly 6.022 140 76 × 10²³ mol⁻¹. Its units are mol⁻¹ because it is a number per mole. | Value 6.022 140 76 × 10²³ ; Units mol⁻¹, a number per mole | Giving the value without units, which is the Avogadro number ; Writing the power as 10⁻²³
EXAM2#chemistry-u01-15-e2@2: Calculate the mass of one water molecule, given that a mole of water has a mass of 18 g and Nₐ = 6.022 × 10²³ mol⁻¹. | 3 | The molar mass of water is 18 g/mol. Divide the molar mass by the Avogadro constant: 18 ÷ (6.022 × 10²³). The mass of one molecule is 3.0 × 10⁻²³ g. | Molar mass of water is 18 g/mol ; Divides the molar mass by the Avogadro constant ; Mass of one molecule is 3.0 × 10⁻²³ g | Multiplying by the Avogadro constant instead of dividing ; Giving the answer without a unit
EXAM3#chemistry-u01-15-e3@3: Describe how the modern value of the Avogadro constant was determined, and explain why it is now a fixed value. | 4 | Scientists counted the atoms in an almost perfect sphere of silicon-28. They measured its volume, and measured the spacing of atoms in the crystal by X-ray diffraction. That work allowed the 2019 SI to fix Nₐ exactly as a defining constant, so its value is now exact by definition. | Counting the atoms in an almost perfect sphere of silicon-28 ; Measuring its volume ; Measuring the spacing of atoms in the crystal by X-ray diffraction ; → That work allowed the 2019 SI to fix it exactly as a defining constant | Describing Perrin's Brownian motion work as the modern method ; Describing the sphere without linking the measurement to the 2019 definition

## Molar mass
S: Molar mass, M, is the mass of one mole of a substance, in g/mol. It is numerically equal to the relative formula mass and is the conversion factor between mass and amount in moles.
O: Calculate molar masses from relative atomic masses
O: Rearrange n = m/M to find mass, amount or molar mass
O: Identify an unknown substance from its molar mass
PRE: The mole
H: Molar mass
P: The molar mass in g/mol has the same number as Mr: Mr(H₂O) = 18.02, so M(H₂O) = 18.02 g/mol. Unlike Mr, molar mass has units.
E: n = m / M; m = n × M; M = m / n
X: 0.125 mol of a metal carbonate has a mass of 12.5 g. Identify the metal, given that it forms a 2+ ion.
> M = m ÷ n = 12.5 ÷ 0.125 = 100 g/mol.
> MCO₃: CO₃ contributes 12.01 + 3 × 16.00 = 60.01, so the metal is 100 − 60 = 40.
> Ar = 40: calcium. The compound is CaCO₃.
H: Hydrated salts
P: Water of crystallisation counts in the molar mass: copper(II) sulfate pentahydrate, CuSO₄·5H₂O, has M = 159.6 + 5 × 18.02 = 249.7 g/mol. Heating removes the water, and the mass lost lets you find how many waters there were.
X: 2.50 g of hydrated magnesium sulfate, MgSO₄·xH₂O, gives 1.22 g of anhydrous MgSO₄ (M = 120.4 g/mol) on heating. Find x.
> Mass of water = 2.50 − 1.22 = 1.28 g, so n(H₂O) = 1.28 ÷ 18.02 = 0.0710 mol.
> n(MgSO₄) = 1.22 ÷ 120.4 = 0.0101 mol.
> Ratio = 0.0710 ÷ 0.0101 = 7.0, so x = 7: MgSO₄·7H₂O.
K: M (g/mol) equals Mr in value; use n = m/M in whichever arrangement you need.
!: Leaving out the water of crystallisation when calculating the molar mass of a hydrated salt.
T: Molar mass (M) | The mass of one mole of a substance, in g/mol
T: Water of crystallisation | Water molecules that are part of the crystal structure of a hydrated salt
SUM: M = m/n, with units g/mol.
SUM: Include water of crystallisation in hydrates.
SRC: OpenStax, Chemistry 2e, section 3.1 "Formula Mass and the Mole Concept" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept
SRC: IUPAC, Quantities, Units and Symbols in Physical Chemistry (the Green Book), 3rd edition | standard | 2007 | https://iupac.org/what-we-do/books/greenbook/
Q: What is the difference between Mr and molar mass? | They have the same number, but Mr has no units and molar mass is in g/mol.
Q: What is the molar mass of CuSO₄·5H₂O, given M(CuSO₄) = 159.6 g/mol and M(H₂O) = 18.02 g/mol? | 249.7 g/mol.
NUM2#chemistry-u01-16-q1: 0.200 mol of a gas has a mass of 8.80 g. What is its molar mass? | 44 | 0.5% | g/mol | M = m ÷ n = 8.80 ÷ 0.200 = 44.0 g/mol (it could be CO₂).
M1#chemistry-u01-16-q2: What is the molar mass of sodium hydroxide, NaOH (Na 22.99, O 16.00, H 1.008)? | 40.00 g/mol | 39.00 g/mol | 40.00 g | 23.00 g/mol | Add the molar masses of the atoms in the formula: 22.99 + 16.00 + 1.008 = 40.00 g/mol, with units of g/mol.
M2#chemistry-u01-16-q3: What mass of glucose, C₆H₁₂O₆ (M = 180.2 g/mol), is needed for 0.050 mol? | 9.01 g | 3.60 g | 180 g | 0.000 28 g | Rearrange n = m/M to m = n × M: 0.050 mol × 180.2 g/mol = 9.01 g.
M3#chemistry-u01-16-q4: A hydrated salt loses 36% of its mass on heating to constant mass. What does "constant mass" ensure? | That all the water of crystallisation has been driven off, so the calculated ratio is correct | That the salt hasn't melted | That the balance is calibrated | That the salt has decomposed | Heating until the mass stops changing shows the dehydration is complete; stopping early underestimates the water.
EXAM2#chemistry-u01-16-e1@1: Calculate the molar mass of hydrated magnesium sulfate, MgSO₄·7H₂O (M: MgSO₄ 120.4 g/mol, H₂O 18.02 g/mol). | 3 | The water of crystallisation must be included in the molar mass. Molar mass = 120.4 + 7 × 18.02. The molar mass is 246.5 g/mol, with units. | Includes the water of crystallisation in the molar mass ; Molar mass = 120.4 + 7 × 18.02 ; Molar mass is 246.5 g/mol, with units | Leaving out the water of crystallisation, giving 120.4 g/mol ; Giving no units, as for Mr
EXAM2#chemistry-u01-16-e2@2: Calculate the mass of 0.200 mol of copper(II) sulfate pentahydrate, CuSO₄·5H₂O (M = 249.7 g/mol). | 2 | Rearrange n = m/M, so mass = amount × molar mass. Mass of the pentahydrate = 0.200 × 249.7 = 49.9 g. | Uses mass = amount × molar mass ; Mass of the pentahydrate = 49.9 g | Dividing the molar mass by the amount ; Leaving out the unit g
EXAM3#chemistry-u01-16-e3@3: Identify the metal in a metal carbonate, MCO₃, given that 0.0500 mol of it has a mass of 4.22 g (Ar: C 12.01, O 16.00, Mg 24.3, Ca 40.1, Ba 137.3). | 3 | Molar mass = mass ÷ amount = 4.22 ÷ 0.0500 = 84.4 g/mol. CO₃ contributes 12.01 + 3 × 16.00 = 60.01. Subtracting gives 84.4 − 60.0 = 24.4 for the metal, so it is magnesium, MgCO₃. | Molar mass = mass ÷ amount = 84.4 g/mol ; CO₃ contributes 12.01 + 3 × 16.00 = 60.01 ; Subtracting gives 24.4 for the metal, so it is magnesium | Multiplying the mass by the amount ; Forgetting to subtract the mass of the carbonate group

## Stoichiometry
S: Stoichiometry is the calculation of the amounts of substances that react and form, using the mole ratios in a balanced equation. It answers questions such as "how much product can I make from this much reactant?"
O: Use mole ratios from a balanced equation to calculate reacting masses
O: Follow the three-step method: mass → moles → ratio → mass
O: Calculate gas volumes from moles at room temperature and pressure
PRE: Molar mass ; Balancing equations
H: The method
- Write the balanced equation.
- Convert the known mass to moles: n = m ÷ M.
- Use the mole ratio from the equation to find moles of the other substance.
- Convert back to mass (m = n × M), or to volume or concentration as needed.
X: What mass of calcium oxide forms when 25.0 g of calcium carbonate is heated? CaCO₃ → CaO + CO₂ (M: CaCO₃ 100.1, CaO 56.08 g/mol).
> n(CaCO₃) = 25.0 ÷ 100.1 = 0.250 mol.
> Ratio 1 : 1, so n(CaO) = 0.250 mol.
> m(CaO) = 0.250 × 56.08 = 14.0 g.
H: Gases
P: One mole of any gas occupies about 24.0 dm³ at room temperature and pressure (20 °C, 1 atm), the molar gas volume. More precisely, use the ideal gas equation pV = nRT.
X: What volume of CO₂ is released in the example above, at room temperature and pressure?
> n(CO₂) = 0.250 mol; V = 0.250 × 24.0 = 6.00 dm³.
K: Masses don't react in simple ratios; moles do. Always go through moles.
!: Using the mass ratio as if it were the mole ratio. Convert to moles first.
T: Stoichiometry | The calculation of quantities of reactants and products using balanced equations
T: Mole ratio | The ratio of the amounts of substances in a balanced equation, given by the coefficients
T: Molar gas volume | The volume of one mole of gas: about 24.0 dm³ at room temperature and pressure
SUM: Mass → moles → mole ratio → moles → mass.
SUM: 1 mol of gas ≈ 24 dm³ at room temperature and pressure.
SRC: OpenStax, Chemistry 2e, section 4.3 "Reaction Stoichiometry" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry
Q: What are the steps in a reacting-mass calculation? | Balanced equation; mass to moles; use the mole ratio; moles to mass.
Q: What volume does 0.5 mol of any gas occupy at room temperature and pressure? | About 12 dm³ (0.5 × 24.0).
NUM2#chemistry-u01-17-q1: What mass of water forms when 4.0 g of hydrogen burns completely? 2H₂ + O₂ → 2H₂O (M: H₂ 2.016, H₂O 18.02 g/mol) | 35.75 | 1% | g | n(H₂) = 4.0 ÷ 2.016 = 1.98 mol; the ratio is 1 : 1, so 1.98 × 18.02 = 35.8 g.
M1#chemistry-u01-17-q2: In N₂ + 3H₂ → 2NH₃, how many moles of H₂ react with 2 mol of N₂? | 6 | 2 | 3 | 4 | The mole ratio N₂ : H₂ is 1 : 3, so 2 mol of N₂ needs 6 mol of H₂.
M2#chemistry-u01-17-q3: What mass of magnesium oxide forms from 6.0 g of magnesium? 2Mg + O₂ → 2MgO (M: Mg 24.3, MgO 40.3 g/mol) | 10.0 g | 6.0 g | 20.0 g | 5.0 g | n(Mg) = 6.0 ÷ 24.3 = 0.247 mol = n(MgO); 0.247 × 40.3 = 9.95 g ≈ 10.0 g.
M3#chemistry-u01-17-q4: Iron is extracted by Fe₂O₃ + 3CO → 2Fe + 3CO₂. What mass of iron can be made from 1.00 tonne of Fe₂O₃ (M = 159.7 g/mol; Fe 55.85)? | 0.700 tonnes | 0.350 tonnes | 1.00 tonne | 0.233 tonnes | 1.00 × 10⁶ g ÷ 159.7 = 6,262 mol of Fe₂O₃, giving 12,524 mol of Fe × 55.85 g = 6.99 × 10⁵ g = 0.700 t.
EXAM2#chemistry-u01-17-e1@2: Outline the steps used to calculate the mass of product formed from a known mass of reactant. | 4 | Write the balanced equation. Convert the known mass to moles using n = m ÷ M. Use the mole ratio from the equation to find the moles of the other substance. Convert back to mass using m = n × M. | Write the balanced equation ; Convert the known mass to moles, n = m ÷ M ; Use the mole ratio from the equation to find moles of the other substance ; Convert back to mass, m = n × M | Using the mass ratio as if it were the mole ratio ; Missing out the conversion to moles
EXAM2#chemistry-u01-17-e2@1: Calculate the mass of calcium oxide formed when 50.0 g of calcium carbonate is heated. CaCO₃ → CaO + CO₂ (M: CaCO₃ 100.1, CaO 56.08 g/mol). | 3 | Moles of calcium carbonate = 50.0 ÷ 100.1 = 0.500 mol. The ratio is 1 : 1, so 0.500 mol of calcium oxide forms. Mass of calcium oxide = 0.500 × 56.08 = 28.0 g. | Moles of calcium carbonate = 50.0 ÷ 100.1 = 0.500 mol ; Ratio 1 : 1, so 0.500 mol of calcium oxide ; Mass of calcium oxide = 0.500 × 56.08 = 28.0 g | Using the mass ratio as if it were the mole ratio ; Using the molar mass of calcium carbonate for the product
EXAM3#chemistry-u01-17-e3@3: Calculate the volume of carbon dioxide, at room temperature and pressure, released when 10.0 g of calcium carbonate is heated. CaCO₃ → CaO + CO₂ (M of CaCO₃ = 100.1 g/mol, molar gas volume = 24.0 dm³). | 3 | Moles of calcium carbonate = 10.0 ÷ 100.1 = 0.0999 mol. The mole ratio from the equation is 1 : 1, so 0.0999 mol of CO₂ is released. Volume = moles × molar gas volume = 0.0999 × 24.0 = 2.40 dm³. | Moles of calcium carbonate = 10.0 ÷ 100.1 = 0.0999 mol ; Mole ratio from the equation is 1 : 1, so 0.0999 mol ; Volume = moles × molar gas volume = 2.40 dm³ | Dividing the moles by 24.0 instead of multiplying ; Using 24.0 dm³ per gram rather than per mole

## Limiting reagents
S: In most reactions one reactant runs out first: the limiting reagent. It decides how much product can form; the others are in excess. This lesson shows how to find the limiting reagent and the amount of product.
O: Identify the limiting reagent from masses of reactants
O: Calculate the maximum mass of product
O: Calculate the amount of excess reagent left over
PRE: Stoichiometry
H: The idea
P: To make cheese sandwiches you need two slices of bread per slice of cheese. With 10 slices of bread and 3 of cheese, you can make only 3 sandwiches: cheese is limiting and 4 slices of bread are left over. Reactions work the same way, but by moles.
D: chem-limiting-reagent
H: Method
- Convert each reactant to moles.
- Divide each by its coefficient in the balanced equation.
- The smallest result shows the limiting reagent.
- Use the limiting reagent's amount to calculate the product.
X: 5.0 g of hydrogen reacts with 32.0 g of oxygen: 2H₂ + O₂ → 2H₂O. Which is limiting, and what mass of water forms?
> n(H₂) = 5.0 ÷ 2.016 = 2.48 mol; ÷ 2 = 1.24.
> n(O₂) = 32.0 ÷ 32.00 = 1.00 mol; ÷ 1 = 1.00.
> Oxygen gives the smaller number, so it is limiting.
> n(H₂O) = 2 × 1.00 = 2.00 mol; mass = 2.00 × 18.02 = 36.0 g.
> H₂ used = 2.00 mol; left over = 2.48 − 2.00 = 0.48 mol (0.97 g).
H: Why use an excess?
P: Industry often uses an excess of a cheap reactant to make sure an expensive one is fully used, as in using excess air in combustion.
K: The limiting reagent is the reactant that gives the least product; it sets the maximum yield.
IX: equilibrium
!: Choosing the limiting reagent as the one with the smaller mass. Compare moles divided by coefficients, not masses.
T: Limiting reagent | The reactant that is completely used up first, so it limits the amount of product
T: Excess reagent | A reactant present in more than the amount needed to react with the limiting reagent
SUM: Compare moles ÷ coefficient; the smallest is limiting.
SUM: Calculate products from the limiting reagent only.
SRC: OpenStax, Chemistry 2e, section 4.4 "Reaction Yields" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields
Q: How do you identify the limiting reagent? | Convert each reactant to moles, divide by its coefficient, and the smallest value is the limiting reagent.
Q: Why might a manufacturer use an excess of one reactant? | To ensure a more expensive reactant is completely used up.
NUM3#chemistry-u01-18-q1: 10.0 g of aluminium (Ar 26.98) reacts with 10.0 g of chlorine (M 70.90): 2Al + 3Cl₂ → 2AlCl₃ (M 133.3). What mass of AlCl₃ forms? | 12.53 | 1% | g | n(Al) = 0.371 mol, ÷ 2 = 0.185; n(Cl₂) = 0.141 mol, ÷ 3 = 0.0470, so Cl₂ is limiting; n(AlCl₃) = 0.141 × 2/3 = 0.0940 mol × 133.3 = 12.5 g.
M1#chemistry-u01-18-q2: 2 mol of H₂ and 2 mol of O₂ react: 2H₂ + O₂ → 2H₂O. Which is limiting? | H₂ | O₂ | Neither | Both | H₂: 2 ÷ 2 = 1; O₂: 2 ÷ 1 = 2. H₂ has the smaller value, so it runs out first and 1 mol of O₂ is left.
M2#chemistry-u01-18-q3: 4.0 g of methane (M 16.0) burns in 8.0 g of oxygen (M 32.0): CH₄ + 2O₂ → CO₂ + 2H₂O. Which is limiting? | Oxygen | Methane | Neither: they're in the exact ratio | Water | n(CH₄) = 0.25 mol; n(O₂) = 0.25 mol, but 0.25 mol of methane needs 0.50 mol of O₂, so oxygen is limiting.
M3#chemistry-u01-18-q4: In the example above, what happens chemically when oxygen is limiting in a real flame? | Incomplete combustion produces carbon monoxide and soot as well as CO₂ | The methane doesn't burn at all | Extra oxygen is made | The reaction gives only hydrogen | With insufficient oxygen, hydrocarbons burn incompletely, forming CO and C, which is why gas appliances need ventilation.
EXAM2#chemistry-u01-18-e1@1: Explain why the reactant with the smaller mass is not always the limiting reagent. | 2 | The limiting reagent is the reactant that is completely used up first. You must compare moles divided by coefficients, not masses, so the reactant with the smallest moles ÷ coefficient is limiting, whatever its mass. | The limiting reagent is the reactant completely used up first ; → Compare moles divided by coefficients, not masses, so the smallest moles ÷ coefficient is limiting | Choosing the limiting reagent as the one with the smaller mass ; Comparing moles without dividing by the coefficients
EXAM2#chemistry-u01-18-e2@1,2: Identify the limiting reagent when 10.0 g of hydrogen reacts with 64.0 g of oxygen, 2H₂ + O₂ → 2H₂O, and calculate the maximum mass of water that forms (M: H₂ 2.016, O₂ 32.00, H₂O 18.02 g/mol). | 4 | n(H₂) = 10.0 ÷ 2.016 = 4.96 mol, and divided by its coefficient of 2 gives 2.48. n(O₂) = 64.0 ÷ 32.00 = 2.00 mol, and divided by its coefficient of 1 gives 2.00. Oxygen gives the smaller number, so oxygen is limiting. n(H₂O) = 2 × 2.00 = 4.00 mol, so the mass of water = 2 × 2.00 × 18.02 = 72.1 g. | Hydrogen: 4.96 mol, divided by its coefficient 2 gives 2.48 ; Oxygen: 2.00 mol, divided by its coefficient 1 gives 2.00 ; Oxygen gives the smaller number, so oxygen is limiting ; Mass of water = 2 × 2.00 × 18.02 = 72.1 g | Choosing hydrogen as limiting because it has the smaller mass ; Calculating the water from hydrogen, the reagent in excess
EXAM3#chemistry-u01-18-e3@3: Calculate the mass of hydrogen left over when 10.0 g of hydrogen reacts with 64.0 g of oxygen, the limiting reagent: 2H₂ + O₂ → 2H₂O (M: H₂ 2.016, O₂ 32.00 g/mol). | 3 | n(O₂) = 64.0 ÷ 32.00 = 2.00 mol, so the hydrogen used = 2 × 2.00 = 4.00 mol. n(H₂) at the start = 10.0 ÷ 2.016 = 4.96 mol, so the hydrogen left over = 4.96 − 4.00 = 0.96 mol. The mass left over = 0.96 × 2.016 = 1.94 g. | Hydrogen used = 2 × 2.00 = 4.00 mol ; Hydrogen left over = 0.96 mol ; Mass left over = 1.94 g | Using a 1 : 1 ratio instead of the 2 : 1 ratio from the equation ; Giving the left-over amount in moles when the question asks for a mass

## Percentage yield
S: The actual amount of product is almost always less than the theoretical maximum. Percentage yield compares the two and shows how efficient a preparation is.
O: Calculate theoretical yield and percentage yield
O: Explain why actual yields are below 100%
O: Distinguish yield from purity
PRE: Limiting reagents
H: Definitions
E: percentage yield = actual yield / theoretical yield × 100
P: The **theoretical yield** is the maximum mass of product calculated from the limiting reagent. The **actual yield** is the mass obtained and weighed.
H: Why yields fall short
- The reaction may be reversible and reach equilibrium before completion.
- Side reactions make other products.
- Product is lost in transfers, filtration, crystallisation and purification.
- The reaction may be incomplete in the time allowed.
X: 8.0 g of copper(II) oxide (M 79.55) reacts with excess sulfuric acid, and 14.2 g of copper(II) sulfate pentahydrate (M 249.7) crystals are obtained. Calculate the percentage yield.
> n(CuO) = 8.0 ÷ 79.55 = 0.101 mol, giving 0.101 mol of CuSO₄·5H₂O at most.
> Theoretical yield = 0.101 × 249.7 = 25.1 g.
> Percentage yield = 14.2 ÷ 25.1 × 100 = 56.6%.
H: Yield isn't purity
P: A yield above 100% usually means the product is impure or wet. Purity is assessed separately, for example by melting point or chromatography.
K: Percentage yield = actual ÷ theoretical × 100, and losses, side reactions and equilibria keep it below 100%.
!: Calculating the theoretical yield from a reactant in excess. Always use the limiting reagent.
T: Theoretical yield | The maximum mass of product that could form from the limiting reagent
T: Percentage yield | The actual yield as a percentage of the theoretical yield
SUM: % yield = actual ÷ theoretical × 100.
SUM: Over 100% means the product is impure or wet.
SRC: OpenStax, Chemistry 2e, section 4.4 "Reaction Yields" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields
Q: Give three reasons why the actual yield is less than the theoretical yield. | The reaction is reversible or incomplete, side reactions occur, and product is lost during separation and purification.
Q: What does a percentage yield of 108% suggest? | The product is impure or still wet.
NUM2#chemistry-u01-19-q1: The theoretical yield is 12.0 g and the actual yield 9.6 g. What is the percentage yield? | 80 | 0.5 | % | 9.6 ÷ 12.0 × 100 = 80%.
M1#chemistry-u01-19-q2: Which is calculated from the limiting reagent? | The theoretical yield | The actual yield | The percentage purity | The excess reagent | The theoretical yield is the maximum product the limiting reagent can give.
M2#chemistry-u01-19-q3: A multi-step synthesis has three steps, each with 80% yield. What is the overall yield? | 51% | 80% | 240% | 27% | Overall yield = 0.80 × 0.80 × 0.80 = 0.512, or 51%: losses multiply.
M3#chemistry-u01-19-q4: A chemist recrystallises a product twice. How is this likely to affect yield and purity? | Purity rises but yield falls, because some product stays dissolved in the solvent each time | Both rise | Both fall | Yield rises but purity falls | Recrystallisation removes impurities but always loses some product in the mother liquor.
EXAM2#chemistry-u01-19-e1@2: Explain three reasons why the actual yield of a preparation is less than the theoretical yield. | 3 | The reaction may be reversible and reach equilibrium before completion. Side reactions make other products. Product is lost in transfers, filtration, crystallisation and purification. | The reaction may be reversible and reach equilibrium before completion ; Side reactions make other products ; Product is lost in transfers, filtration, crystallisation and purification ; The reaction may be incomplete in the time allowed | Saying atoms or mass are destroyed in the reaction ; Giving "human error" without saying how product is lost
EXAM3#chemistry-u01-19-e2@1: Calculate the percentage yield when 7.955 g of copper(II) oxide (M 79.55) reacts with excess sulfuric acid and 20.0 g of copper(II) sulfate pentahydrate (M 249.7) crystals are obtained. | 3 | Moles of copper(II) oxide = 7.955 ÷ 79.55 = 0.1000 mol, giving 0.1000 mol of copper(II) sulfate pentahydrate at most. Theoretical yield = 0.1000 × 249.7 = 24.97 g. Percentage yield = actual ÷ theoretical × 100 = 20.0 ÷ 24.97 × 100 = 80.1%. | Moles of copper(II) oxide = 0.1000 mol ; Theoretical yield = 0.1000 × 249.7 = 24.97 g ; Percentage yield = actual ÷ theoretical × 100 = 80.1% | Calculating the theoretical yield from the sulfuric acid, which is in excess ; Dividing the theoretical yield by the actual yield, giving over 100%
EXAM2#chemistry-u01-19-e3@3: Explain what a percentage yield of 108% suggests about a product, and how its purity could be checked. | 3 | A yield above 100% usually means the product is impure or wet. A yield shows only the mass obtained, so it doesn't show how pure the product is. Purity is assessed separately, for example by melting point or chromatography. | A yield above 100% usually means the product is impure or wet ; → So the yield doesn't show how pure the product is ; Purity is assessed separately, by melting point or chromatography | Saying the reaction made extra product from nothing ; Treating yield and purity as the same thing

## Atom economy
S: Atom economy measures how much of the mass of the reactants ends up in the desired product. A reaction with high atom economy wastes fewer atoms, which matters for cost and the environment.
O: Calculate atom economy from a balanced equation
O: Compare reactions by atom economy
O: Distinguish atom economy from percentage yield
PRE: Percentage yield
H: Definition
E: atom economy = M of desired product / total M of all reactants × 100 :: using the coefficients in the balanced equation
P: Addition reactions, in which everything ends up in one product, have 100% atom economy. Substitution and elimination reactions produce by-products and have lower atom economy.
X: Calculate the atom economy for making ethanol by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (M: glucose 180.2, ethanol 46.07).
> Mass of desired product = 2 × 46.07 = 92.14.
> Total mass of reactants = 180.2.
> Atom economy = 92.14 ÷ 180.2 × 100 = 51.1%.
> By contrast, hydration of ethene, C₂H₄ + H₂O → C₂H₅OH, has 100% atom economy.
D: chem-atom-economy-routes
H: Atom economy and green chemistry
P: Atom economy, introduced by Barry Trost in 1991, is one of the principles of green chemistry. Unlike percentage yield, it is fixed by the equation, not the practical work: a reaction can have a 100% yield but a low atom economy if it makes a lot of by-product. Useful by-products (CO₂ can be captured, a by-product can be sold) make a low atom economy less wasteful.
K: Atom economy is set by the balanced equation; addition reactions reach 100%.
!: Confusing atom economy with percentage yield. Yield depends on how well the reaction was carried out; atom economy depends only on the equation.
T: Atom economy | The percentage of the total mass of reactants that ends up in the desired product
T: By-product | A substance produced in a reaction alongside the desired product
SUM: Atom economy = M(desired product) ÷ M(all reactants) × 100.
SUM: Addition reactions have 100% atom economy.
SRC: Trost B.M., "The atom economy: a search for synthetic efficiency", Science 254:1471–1477 | primary | 1991 | https://doi.org/10.1126/science.1962206
SRC: Anastas P.T. and Warner J.C., Green Chemistry: Theory and Practice | secondary | 1998
Q: Why do addition reactions have 100% atom economy? | All the atoms of the reactants end up in the single product; there are no by-products.
Q: How is atom economy different from percentage yield? | Atom economy depends only on the balanced equation; percentage yield depends on how much product is actually obtained.
NUM2#chemistry-u01-20-q1: Calculate the atom economy for making iron: Fe₂O₃ + 3CO → 2Fe + 3CO₂ (M: Fe₂O₃ 159.7, CO 28.01, Fe 55.85). | 46.3 | 1% | % | Desired: 2 × 55.85 = 111.7; reactants: 159.7 + 3 × 28.01 = 243.7; 111.7 ÷ 243.7 × 100 = 45.8%, about 46%.
M1#chemistry-u01-20-q2: Which type of reaction always has 100% atom economy? | Addition with a single product | Substitution | Elimination | Combustion | When reactants combine into one product, no atoms are wasted.
M2#chemistry-u01-20-q3: Two routes to a drug have yields of 90% and 60%, and atom economies of 35% and 85%. Which statement is fairest? | Route 2 wastes fewer atoms by design, but route 1 converts more of its reactants in practice; both measures matter | Route 1 is better in every way | Route 2 is better in every way | Yield is the only measure that matters | Atom economy measures waste built into the equation; yield measures practical efficiency.
M3#chemistry-u01-20-q4: Why might a reaction with low atom economy still be chosen industrially? | Its by-product is valuable or easily recycled, or it uses cheap, safe reagents and gives a high yield | Low atom economy is always preferred | Atom economy can't be calculated for industrial reactions | Because it produces more waste | Sustainability depends on the whole process, including the value of by-products, energy use and safety.
EXAM2#chemistry-u01-20-e1@1: Calculate the atom economy for making calcium oxide by heating calcium carbonate: CaCO₃ → CaO + CO₂ (M: CaCO₃ 100.1, CaO 56.08). | 3 | Atom economy = M of desired product ÷ total M of all reactants × 100. The mass of the desired product is 56.08 and the total mass of reactants is 100.1. Atom economy = 56.08 ÷ 100.1 × 100 = 56.0%. | Uses atom economy = M of desired product ÷ total M of all reactants × 100 ; Mass of desired product 56.08, total mass of reactants 100.1 ; Atom economy = 56.0% | Using the mass of the by-product, CO₂, as the desired product ; Dividing by the total mass of products instead of reactants
EXAM2#chemistry-u01-20-e2@2: Compare the atom economy of making ethanol by fermentation, C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, and by hydration of ethene, C₂H₄ + H₂O → C₂H₅OH. | 3 | Fermentation has an atom economy of 51.1% because it makes CO₂ as a by-product. Hydration of ethene is an addition reaction, so everything ends up in one product and it has 100% atom economy. So hydration of ethene wastes fewer atoms. | Fermentation has an atom economy of 51.1% ; Fermentation makes CO₂ as a by-product ; Hydration of ethene is an addition reaction with 100% atom economy ; → So hydration of ethene wastes fewer atoms | Describing only one reaction, so there is no comparison ; Comparing the yields of the reactions instead of the atom economy
EXAM3#chemistry-u01-20-e3@3: Explain why a reaction can have a 100% yield but a low atom economy. | 3 | Yield depends on how well the reaction was carried out, but atom economy depends only on the equation. A reaction can have a 100% yield but still make a lot of by-product, so its atom economy is low. | Yield depends on how well the reaction was carried out ; Atom economy depends only on the equation ; → A reaction can have a 100% yield but make a lot of by-product, so a low atom economy | Confusing atom economy with percentage yield ; Defining both terms without linking them to the by-product

## Concentration
S: The concentration of a solution tells you how much solute is dissolved in a given volume. Chemists usually express it in mol/dm³ (mol dm⁻³), which links solution volumes to the moles that react.
O: Calculate concentrations in mol/dm³ and g/dm³
O: Use n = c × V to find amounts of solute
O: Convert volumes between cm³ and dm³ in calculations
PRE: The mole
H: Units of concentration
E: c = n / V :: concentration (mol/dm³) = amount (mol) ÷ volume (dm³)
E: mass concentration (g/dm³) = c (mol/dm³) × M (g/mol)
P: Volumes measured in cm³ must be divided by 1,000 to give dm³. In SI units the cubic metre is the base unit, but mol dm⁻³ (= mol/L, written M in older books) is standard in chemistry.
X: 4.00 g of sodium hydroxide (M 40.0) is dissolved to make 250 cm³ of solution. What is its concentration?
> n = 4.00 ÷ 40.0 = 0.100 mol.
> V = 250 ÷ 1,000 = 0.250 dm³.
> c = 0.100 ÷ 0.250 = 0.400 mol/dm³ (16.0 g/dm³).
D: chem-concentration
H: Making a standard solution
P: A standard solution has an accurately known concentration. Weigh the solid accurately, dissolve it in a beaker, transfer it with washings to a volumetric flask, make up to the mark with the bottom of the meniscus on the line, then invert to mix.
K: c = n/V with V in dm³; always convert cm³ ÷ 1,000.
IX: titration
!: Using cm³ in c = n/V. A 25 cm³ sample is 0.025 dm³; forgetting this gives answers 1,000 times too big or small.
T: Concentration | The amount of solute per unit volume of solution
T: Standard solution | A solution whose concentration is known accurately
T: Volumetric flask | A flask calibrated to contain one precise volume, used to make standard solutions
SUM: c = n ÷ V (dm³).
SUM: Mass concentration = c × M.
SRC: OpenStax, Chemistry 2e, section 3.3 "Molarity" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/3-3-molarity
SRC: IUPAC, Quantities, Units and Symbols in Physical Chemistry (the Green Book), 3rd edition | standard | 2007 | https://iupac.org/what-we-do/books/greenbook/
Q: How many moles are in 25.0 cm³ of 0.200 mol/dm³ hydrochloric acid? | n = 0.200 × 0.0250 = 0.00500 mol.
Q: How do you convert cm³ to dm³? | Divide by 1,000.
NUM2#chemistry-u01-21-q1: What mass of copper(II) sulfate (M 159.6) is needed to make 500 cm³ of a 0.100 mol/dm³ solution? | 7.98 | 1% | g | n = 0.100 × 0.500 = 0.0500 mol; m = 0.0500 × 159.6 = 7.98 g.
M1#chemistry-u01-21-q2: What is the concentration of 0.50 mol of solute in 2.0 dm³ of solution? | 0.25 mol/dm³ | 1.0 mol/dm³ | 4.0 mol/dm³ | 2.5 mol/dm³ | Concentration is amount divided by volume: c = 0.50 mol ÷ 2.0 dm³ = 0.25 mol/dm³.
M2#chemistry-u01-21-q3: A solution contains 7.3 g/dm³ of HCl (M 36.5). What is its concentration in mol/dm³? | 0.20 | 7.3 | 266 | 5.0 | Divide the mass concentration by the molar mass: 7.3 g/dm³ ÷ 36.5 g/mol = 0.20 mol/dm³.
M3#chemistry-u01-21-q4: Why is a volumetric flask used, rather than a beaker, to make a standard solution? | It is calibrated to contain one exact volume, so the concentration is known accurately | It dissolves the solid faster | It is easier to clean | It keeps the solution warm | Beaker graduations are approximate (often ±5%); a class A volumetric flask is accurate to about ±0.1%.
EXAM2#chemistry-u01-21-e1@1: Describe how to make a standard solution from a solid. | 4 | Weigh the solid accurately and dissolve it in a beaker. Transfer it with washings to a volumetric flask. Make up to the mark with the bottom of the meniscus on the line, then invert to mix. | Weigh the solid accurately ; Dissolve it in a beaker ; Transfer it with washings to a volumetric flask ; Make up to the mark with the bottom of the meniscus on the line ; Invert to mix | Using a beaker or measuring cylinder to make up the final volume ; Not transferring the washings, so some solid is lost
EXAM2#chemistry-u01-21-e2@2: Calculate the amount of sodium hydroxide in 25.0 cm³ of a 0.100 mol/dm³ solution. | 2 | Using n = c × V, with the volume converted to dm³: 25.0 cm³ = 0.0250 dm³. Amount of sodium hydroxide = 0.100 × 0.0250 = 0.00250 mol. | Uses n = c × V with the volume converted to 0.0250 dm³ ; Amount of sodium hydroxide = 0.00250 mol | Using cm³ in the calculation, giving an answer 1,000 times too big ; Dividing the concentration by the volume
EXAM3#chemistry-u01-21-e3@1,3: Calculate the concentration, in mol/dm³ and in g/dm³, of a solution made by dissolving 2.00 g of sodium hydroxide (M 40.0) to make 200 cm³ of solution. | 4 | Amount of sodium hydroxide = 2.00 ÷ 40.0 = 0.0500 mol. The volume is divided by 1,000 to give dm³: 200 cm³ = 0.200 dm³. Concentration = amount ÷ volume = 0.0500 ÷ 0.200 = 0.250 mol/dm³. Mass concentration = c × M = 0.250 × 40.0 = 10.0 g/dm³. | Amount of sodium hydroxide = 2.00 ÷ 40.0 = 0.0500 mol ; Volume divided by 1,000 to give 0.200 dm³ ; Concentration = amount ÷ volume = 0.250 mol/dm³ ; Mass concentration = c × M = 10.0 g/dm³ | Using cm³ in c = n/V, giving an answer 1,000 times too small ; Giving the mass concentration in mol/dm³

## Dilutions
S: Diluting a solution adds solvent but doesn't change the amount of solute. This lesson covers the dilution formula, serial dilutions and how to carry out a dilution accurately.
O: Use c₁V₁ = c₂V₂ to calculate dilutions
O: Plan a serial dilution
O: Choose suitable glassware for accurate dilutions
PRE: Concentration
H: The dilution equation
P: The amount of solute stays the same, so n = c₁V₁ = c₂V₂. Any volume unit can be used as long as it's the same on both sides.
E: c_{1}V_{1} = c_{2}V_{2}
X: What volume of 2.00 mol/dm³ sulfuric acid is needed to make 250 cm³ of 0.100 mol/dm³ acid?
> V₁ = c₂V₂ ÷ c₁ = 0.100 × 250 ÷ 2.00 = 12.5 cm³.
> Measure 12.5 cm³ with a burette or pipette, add to a 250 cm³ volumetric flask (adding acid to water, never water to concentrated acid) and make up to the mark.
D: chem-dilution
H: Serial dilution
P: A serial dilution repeats the same dilution several times, giving concentrations that fall by a constant factor. Diluting 1 cm³ into 9 cm³ of water (a 1 in 10 dilution) five times gives concentrations of 10⁻¹ to 10⁻⁵ of the original. Serial dilutions are used to make calibration standards and to count bacteria.
H: Dilution factor
P: Dilution factor = final volume ÷ initial volume (or c₁ ÷ c₂). A 1 in 10 dilution has a dilution factor of 10.
K: Diluting doesn't change the moles of solute: c₁V₁ = c₂V₂.
!: Adding 10 cm³ of solution to 10 cm³ of water and calling it a 1 in 10 dilution. That's a 1 in 2 dilution; 1 in 10 is 1 part in a total of 10.
T: Dilution | Reducing the concentration of a solution by adding solvent
T: Serial dilution | A series of stepwise dilutions by the same factor
T: Dilution factor | The ratio of the final volume to the initial volume (or of the initial to final concentration)
SUM: c₁V₁ = c₂V₂.
SUM: A 1 in 10 dilution means 1 part sample in 10 parts total.
SRC: OpenStax, Chemistry 2e, section 3.3 "Dilution of Solutions" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/3-3-molarity
SRC: Royal Society of Chemistry, "Making a standard solution and dilutions" (practical guidance) | guidance | 2020 | https://edu.rsc.org/
Q: Why does diluting a solution not change the number of moles of solute? | Only solvent is added; the solute particles already present are unchanged.
Q: What concentration results from three successive 1 in 10 dilutions of a 0.5 mol/dm³ solution? | 0.5 × 10⁻³ = 5 × 10⁻⁴ mol/dm³.
NUM1#chemistry-u01-22-q1: 20.0 cm³ of 1.50 mol/dm³ NaCl is diluted to 100 cm³. What is the new concentration? | 0.3 | 0.005 | mol/dm³ | c₂ = c₁V₁ ÷ V₂ = 1.50 × 20.0 ÷ 100 = 0.300 mol/dm³.
SEQ2#chemistry-u01-22-q2: Put the steps of an accurate dilution in order. | Calculate the volume of stock solution needed ; Measure it with a pipette or burette ; Transfer it to a volumetric flask ; Add water to just below the mark ; Add water dropwise until the meniscus sits on the mark ; Stopper and invert to mix | Measuring and transferring accurately, then filling exactly to the mark, keeps the final concentration precise.
M1#chemistry-u01-22-q3: 10 cm³ of solution is made up to 100 cm³. What is the dilution factor? | 10 | 0.1 | 90 | 100 | Dilution factor = final ÷ initial volume = 100 ÷ 10 = 10.
M2#chemistry-u01-22-q4: Which is the most accurate way to make 250 cm³ of a 1 in 50 dilution? | Pipette 5.00 cm³ into a 250 cm³ volumetric flask and make up to the mark | Add 5 cm³ to 250 cm³ of water in a beaker | Pour 50 cm³ into a measuring cylinder and add water to 250 cm³ | Add 245 cm³ of water to 5 cm³ in a beaker | A pipette and volumetric flask give the most accurate volumes; adding to 250 cm³ of water gives 255 cm³ in total.
M3#chemistry-u01-22-q5: When diluting concentrated sulfuric acid, why must the acid be added slowly to water rather than water to the acid? | Mixing releases a lot of heat; adding water to acid can boil the water locally and spray acid | Acid is denser than water so mixing fails | Water reacts to form hydrogen | It makes the dilution more accurate | The large enthalpy of dilution is safely absorbed by a large volume of water; small amounts of water added to acid can boil explosively.
EXAM2#chemistry-u01-22-e1@2: Explain why adding 10 cm³ of solution to 10 cm³ of water is not a 1 in 10 dilution. | 3 | A 1 in 10 dilution is 1 part sample in a total of 10 parts. Here the dilution factor = final volume ÷ initial volume = 20 ÷ 10 = 2. So this is a 1 in 2 dilution, not 1 in 10. | A 1 in 10 dilution is 1 part sample in a total of 10 parts ; Dilution factor = final volume ÷ initial volume = 2 ; → So it is a 1 in 2 dilution | Saying 10 cm³ of water gives a factor of 10 ; Working out the factor without linking it to the 1 in 2 dilution
EXAM2#chemistry-u01-22-e2@2: Describe how to carry out a serial dilution that gives solutions of 10⁻¹, 10⁻² and 10⁻³ of the original concentration. | 3 | Dilute 1 cm³ of the solution into 9 cm³ of water, a 1 in 10 dilution. Repeat the same dilution on the new solution, and again on the next. The concentrations fall by a constant factor of 10 each time, giving 10⁻¹, 10⁻² and 10⁻³ of the original. | Dilute 1 cm³ of solution into 9 cm³ of water, a 1 in 10 dilution ; Repeat the same dilution on each new solution ; The concentrations fall by a constant factor of 10 each time | Adding 1 cm³ to 10 cm³ of water, which isn't a 1 in 10 dilution ; Diluting the original solution each time instead of the previous one
EXAM3#chemistry-u01-22-e3@1,3: Calculate the volume of 1.00 mol/dm³ acid needed to make 100 cm³ of 0.200 mol/dm³ acid, and describe how to make the dilution accurately. | 4 | Because the amount of solute stays the same, the student uses c₁V₁ = c₂V₂, so V₁ = c₂V₂ ÷ c₁ = 0.200 × 100 ÷ 1.00, so the volume needed is 20.0 cm³. Measure 20.0 cm³ with a burette or pipette. Add it to a 100 cm³ volumetric flask, adding acid to water, never water to concentrated acid, and make up to the mark. | Uses c₁V₁ = c₂V₂ because the amount of solute stays the same ; Volume needed 20.0 cm³ ; Measure with a burette or pipette ; Add to a volumetric flask and make up to the mark | Measuring the volumes with a beaker or measuring cylinder ; Mixing up c₁ and c₂, giving 500 cm³

## Significant figures
S: The number of significant figures in a result shows how precisely it is known. This lesson covers counting significant figures, rounding, and how to carry precision through calculations.
O: Count the significant figures in a measured value
O: Round answers to an appropriate number of significant figures
O: Apply the rules for multiplication, division, addition and subtraction
PRE: Concentration
H: Counting
- All non-zero digits are significant (3.42 has 3).
- Zeros between non-zero digits are significant (2.05 has 3).
- Leading zeros are not significant (0.0052 has 2).
- Trailing zeros after a decimal point are significant (25.0 has 3; 0.200 has 3).
- Trailing zeros in a whole number are ambiguous (1,500 could be 2, 3 or 4); standard form removes the doubt (1.50 × 10³ has 3).
H: Calculations
- **Multiplying and dividing**: give the answer to the same number of significant figures as the least precise value used.
- **Adding and subtracting**: give the answer to the same number of decimal places as the value with the fewest decimal places.
- Keep extra figures in intermediate steps and round only at the end, to avoid rounding errors.
- Exact numbers (coefficients, counted items, the defined Avogadro constant) don't limit precision.
X: Calculate the concentration when 0.53 g of NaCl (M 58.44) is dissolved in 250.0 cm³.
> n = 0.53 ÷ 58.44 = 0.009 069 mol (keep extra figures).
> c = 0.009 069 ÷ 0.2500 = 0.036 28 mol/dm³.
> The mass has 2 significant figures, so c = 0.036 mol/dm³.
X: Give the mean of the titres 24.15, 24.20 and 24.10 cm³ to an appropriate precision.
> Sum = 72.45 cm³; mean = 24.15 cm³.
> Each titre has two decimal places, read to ±0.05 cm³, so the mean is given to two decimal places: 24.15 cm³.
K: Round the final answer to match the least precise measurement (multiplication and division) or the fewest decimal places (addition and subtraction).
!: Copying every digit from the calculator. An answer of 0.036 275 mol/dm³ claims a precision the data don't have.
T: Significant figures | The digits in a value that are known reliably, plus one estimated digit
T: Rounding error | An error introduced by rounding intermediate values too early
SUM: Leading zeros don't count; trailing zeros after a decimal point do.
SUM: Round only at the end, to the precision of the data.
SRC: BIPM, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM), JCGM 100 | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
SRC: OpenStax, Chemistry 2e, section 1.5 "Measurement Uncertainty, Accuracy, and Precision" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision
Q: How many significant figures are in 0.04050? | Four (4, 0, 5 and the final 0).
Q: Why should you round only at the end of a calculation? | Rounding at each step introduces and accumulates rounding errors.
NUM1#chemistry-u01-23-q1: Round 0.0047368 to 3 significant figures. | 0.00474 | 0.000001 |  | Leading zeros don't count: the first three significant figures are 4, 7 and 3, and the next digit (6) rounds the 3 up to 4.
M1#chemistry-u01-23-q2: How many significant figures does 2.0060 have? | 5 | 3 | 4 | 2 | All digits count: zeros between non-zero digits and trailing zeros after the decimal point are significant.
M2#chemistry-u01-23-q3: 12.5 cm³ is added to 3.25 cm³. How should the total be given? | 15.8 cm³ | 15.75 cm³ | 16 cm³ | 15.750 cm³ | For addition, use the fewest decimal places (one, from 12.5): 15.75 rounds to 15.8.
M3#chemistry-u01-23-q4: A titre of 23.45 cm³ of 0.1000 mol/dm³ acid reacts with 25.0 cm³ of alkali. To how many significant figures should the alkali's concentration be quoted? | 3, limited by the 25.0 cm³ pipette volume | 4, from the acid concentration | 5 | 2 | For multiplication and division the least precise value (25.0, three significant figures) limits the answer.
EXAM2#chemistry-u01-23-e1@1: State the number of significant figures in each of these values: 0.0052, 25.0, 2.05 and 1.50 × 10³. | 4 | 0.0052 has 2 significant figures, because leading zeros are not significant. 25.0 has 3, because trailing zeros after a decimal point are significant. 2.05 has 3, because zeros between non-zero digits are significant. 1.50 × 10³ has 3 significant figures. | 0.0052 has 2: leading zeros are not significant ; 25.0 has 3: trailing zeros after a decimal point are significant ; 2.05 has 3: zeros between non-zero digits are significant ; 1.50 × 10³ has 3 | Counting leading zeros as significant ; Ignoring the trailing zero in 25.0
EXAM3#chemistry-u01-23-e2@2,3: Calculate the concentration when 0.73 g of NaCl (M 58.44) is dissolved in 250.0 cm³ of solution. Give your answer to an appropriate number of significant figures. | 3 | n = 0.73 ÷ 58.44 = 0.012 49 mol, keeping extra figures in the intermediate step. It divides by the volume, 0.2500 dm³, for the concentration: 0.049 97 mol/dm³. The mass has 2 significant figures, so the answer is rounded at the end to 0.050 mol/dm³. | Keeps extra figures in intermediate steps and rounds only at the end ; Divides by the volume, 0.2500 dm³, for the concentration ; The mass has 2 significant figures, so c = 0.050 mol/dm³ | Copying every digit from the calculator ; Rounding the amount in moles too early, which introduces a rounding error
EXAM2#chemistry-u01-23-e3@3: Explain how many decimal places the mean of the titres 22.35, 22.40 and 22.30 cm³ should be given to, and calculate the mean. | 3 | When adding and subtracting, give the answer to the same number of decimal places as the value with the fewest decimal places. Each titre has two decimal places, so the mean is given to two decimal places. The sum is 67.05 cm³, so the mean of the titres is 22.35 cm³. | Adding and subtracting: same number of decimal places as the value with the fewest decimal places ; → Each titre has two decimal places, so the mean has two decimal places ; Mean of the titres = 22.35 cm³ | Copying every calculator digit ; Using the significant-figures rule for multiplying and dividing instead of the decimal places rule

## Scientific notation
S: Chemistry spans numbers from 10²³ particles in a mole to 10⁻¹⁰ m across an atom. Standard form writes these compactly and makes calculations reliable. This lesson covers standard form, calculator use and prefixes.
O: Write numbers in standard form
O: Multiply and divide in standard form, with and without a calculator
O: Convert between standard form and SI prefixes
PRE: Significant figures
H: Standard form
P: A number in standard form is A × 10ⁿ, with 1 ≤ A < 10. The Avogadro constant is 6.022 × 10²³; the radius of a hydrogen atom is about 5.3 × 10⁻¹¹ m. The number of significant figures is shown by A: 6.00 × 10² has three.
H: Calculating
- Multiply A values and add the powers; divide A values and subtract the powers.
- On a calculator, enter standard form with the ×10ˣ or EXP key, not by typing "× 10 ^", which can cause errors in order of operations.
- Check the answer's size by estimation: (6 × 10²³) × (2 × 10⁻³) ≈ 1 × 10²¹.
H: Standard form and prefixes
P: Prefixes are a shorthand for powers of ten: 3.4 × 10⁻⁹ m = 3.4 nm; 5.0 × 10⁻³ dm³ = 5.0 cm³ (because 1 cm³ = 10⁻³ dm³).
X: How many molecules are in 2.5 × 10⁻³ mol of carbon dioxide?
> N = 2.5 × 10⁻³ × 6.022 × 10²³.
> = (2.5 × 6.022) × 10⁻³⁺²³ = 15.06 × 10²⁰.
> = 1.5 × 10²¹ molecules (2 significant figures).
K: Write A × 10ⁿ with 1 ≤ A < 10, enter powers with the EXP key, and check sizes by estimation.
!: Typing 6.022 × 10 ^ 23 on a calculator inside a longer calculation. Using EXP avoids order-of-operations mistakes.
T: Standard form | Writing a number as A × 10ⁿ, where 1 ≤ A < 10 and n is an integer
T: Order of magnitude | The power of ten nearest to a value, used for estimates
SUM: Standard form handles huge and tiny chemical quantities.
SUM: A shows the significant figures; n shows the size.
SRC: BIPM, The International System of Units (SI Brochure), 9th edition | standard | 2019 | https://www.bipm.org/en/publications/si-brochure
SRC: OpenStax, Chemistry 2e, Appendix B "Essential Mathematics" | secondary | 2019 | https://openstax.org/books/chemistry-2e/pages/b-essential-mathematics
Q: Write 0.000 507 in standard form. | 5.07 × 10⁻⁴.
Q: What is 4.2 × 10⁻⁹ m using an SI prefix? | 4.2 nm.
NUM2#chemistry-u01-24-q1: Calculate (3.0 × 10⁴) ÷ (6.0 × 10⁻²) and give the coefficient A of the answer A × 10⁵. | 5 | 0.01 |  | 3.0 ÷ 6.0 = 0.5 and 10⁴ ÷ 10⁻² = 10⁶, giving 0.5 × 10⁶ = 5.0 × 10⁵.
M1#chemistry-u01-24-q2: Which is 45,000 in standard form? | 4.5 × 10⁴ | 45 × 10³ | 4.5 × 10³ | 0.45 × 10⁵ | In standard form A must be at least 1 and less than 10, so 45,000 = 4.5 × 10⁴.
M2#chemistry-u01-24-q3: What is the mass of 1.0 × 10²⁰ molecules of water (M = 18.0 g/mol)? | 3.0 × 10⁻³ g | 1.8 × 10²¹ g | 3.0 × 10³ g | 6.0 × 10⁻⁴ g | n = 1.0 × 10²⁰ ÷ 6.02 × 10²³ = 1.66 × 10⁻⁴ mol; × 18.0 = 2.99 × 10⁻³ g.
M3#chemistry-u01-24-q4: An atom has a radius of about 1 × 10⁻¹⁰ m and its nucleus about 1 × 10⁻¹⁵ m. How many times larger is the atom? | 10⁵ | 10⁻⁵ | 10²⁵ | 5 | Dividing, 10⁻¹⁰ ÷ 10⁻¹⁵ = 10⁵: the atom is about 100,000 times wider than its nucleus.
EXAM2#chemistry-u01-24-e1@1: Give the radius of a hydrogen atom, about 0.000 000 000 053 m, in standard form and state how many significant figures it has. | 2 | In standard form the radius is 5.3 × 10⁻¹¹ m, with A = 5.3, so 1 ≤ A < 10. A shows the significant figures, so it has 2 significant figures. | Radius of a hydrogen atom 5.3 × 10⁻¹¹ m in standard form ; 2 significant figures, shown by A | Writing 53 × 10⁻¹², where A is not between 1 and 10 ; Getting the sign of the power wrong
EXAM2#chemistry-u01-24-e2@2: Calculate the number of molecules in 4.0 × 10⁻³ mol of water (Avogadro constant 6.022 × 10²³ mol⁻¹). Give your answer in standard form. | 3 | N = 4.0 × 10⁻³ × 6.022 × 10²³. Multiply A values and add the powers: (4.0 × 6.022) × 10⁻³⁺²³ = 24.09 × 10²⁰. The student writes 24.09 × 10²⁰ in standard form with 1 ≤ A < 10: 2.4 × 10²¹ molecules, to 2 significant figures. | Multiply A values and add the powers ; Writes 24.09 × 10²⁰ in standard form with 1 ≤ A < 10 ; 2.4 × 10²¹ molecules (2 significant figures) | Multiplying the powers instead of adding them ; Leaving the answer as 24.09 × 10²⁰, which is not in standard form
EXAM3#chemistry-u01-24-e3@3: Explain why 5.0 × 10⁻³ dm³ can be written as 5.0 cm³, and write 3.4 × 10⁻⁹ m using a prefix. | 3 | Prefixes are a shorthand for powers of ten. Because 1 cm³ = 10⁻³ dm³, 5.0 × 10⁻³ dm³ = 5.0 cm³. As prefixes are a shorthand, 3.4 × 10⁻⁹ m = 3.4 nm. | Prefixes are a shorthand for powers of ten ; → Because 1 cm³ = 10⁻³ dm³, 5.0 × 10⁻³ dm³ = 5.0 cm³ ; Prefixes are a shorthand: 3.4 × 10⁻⁹ m = 3.4 nm | Thinking 1 cm³ is 10⁻² dm³, as for length ; Writing 3.4 mm or 3.4 µm for 3.4 × 10⁻⁹ m

## Units and measurements
S: Every measurement in chemistry needs a number, a unit and an uncertainty. This lesson covers the SI units used in chemistry, common non-SI units, choosing apparatus and estimating measurement uncertainty.
O: Use SI and common chemistry units for mass, volume, amount, temperature, pressure and energy
O: Choose apparatus for the precision required
O: Estimate the uncertainty of a measurement and combine percentage uncertainties
PRE: Significant figures
H: Units in chemistry
- Mass: kg (SI), usually g. Volume: m³ (SI), usually dm³ and cm³ (1 dm³ = 1 L = 1,000 cm³).
- Amount: mol. Concentration: mol dm⁻³.
- Temperature: kelvin, K = °C + 273.15. Gas laws need kelvin.
- Pressure: Pa (N m⁻²); 1 atm = 101,325 Pa; 1 bar = 10⁵ Pa (used for standard conditions).
- Energy: J, usually kJ mol⁻¹ for enthalpy changes.
H: Choosing apparatus
P: Burettes (±0.05 cm³ per reading) and pipettes (±0.06 cm³ for 25 cm³) are far more precise than measuring cylinders (±0.5 cm³ for 50 cm³), and a two-decimal-place balance reads to ±0.005 g. Choose apparatus so the percentage uncertainty is small compared with the effect you are measuring.
H: Uncertainty
E: percentage uncertainty = uncertainty / measured value × 100
P: For a burette titre, two readings are taken, so the uncertainty is 2 × 0.05 = ±0.10 cm³. When values are multiplied or divided, their percentage uncertainties add.
X: A titre is 24.50 cm³ (burette uncertainty ±0.05 cm³ per reading). Find its percentage uncertainty.
> Absolute uncertainty = 2 × 0.05 = 0.10 cm³.
> Percentage uncertainty = 0.10 ÷ 24.50 × 100 = 0.41%.
K: Report a value with its unit and uncertainty, convert to kelvin for gas laws, and choose apparatus to keep percentage uncertainty small.
!: Using °C in gas-law calculations. Temperatures must be in kelvin.
T: Kelvin | The SI unit of thermodynamic temperature; 0 K is absolute zero and T/K = θ/°C + 273.15
T: Absolute uncertainty | The uncertainty of a measurement in the same units as the measurement
T: Percentage uncertainty | The absolute uncertainty as a percentage of the measured value
SUM: Kelvin for temperature in calculations; dm³ and cm³ for volume; mol for amount.
SUM: Percentage uncertainties add when values are multiplied or divided.
SRC: BIPM, The International System of Units (SI Brochure), 9th edition | standard | 2019 | https://www.bipm.org/en/publications/si-brochure
SRC: IUPAC, Quantities, Units and Symbols in Physical Chemistry (the Green Book), 3rd edition | standard | 2007 | https://iupac.org/what-we-do/books/greenbook/
Q: Convert 25 °C to kelvin. | 298 K (298.15 K).
Q: Why is the uncertainty of a burette titre twice the reading uncertainty? | The titre is the difference between two readings, each with its own uncertainty.
NUM2#chemistry-u01-25-q1: 0.250 g is weighed on a balance with an uncertainty of ±0.005 g. What is the percentage uncertainty? | 2 | 0.05 | % | 0.005 ÷ 0.250 × 100 = 2.0%.
M1#chemistry-u01-25-q2: What is 1 dm³ in cm³? | 1,000 cm³ | 100 cm³ | 10 cm³ | 1,000,000 cm³ | 1 dm = 10 cm, so 1 dm³ = 10³ cm³ = 1,000 cm³.
M2#chemistry-u01-25-q3: Which apparatus gives the most precise measurement of 25.0 cm³ of solution? | A 25 cm³ volumetric pipette | A 50 cm³ measuring cylinder | A 100 cm³ beaker | A 25 cm³ conical flask | A class A pipette is accurate to about ±0.06 cm³; the others are much less precise.
M3#chemistry-u01-25-q4: A concentration is calculated from a mass (±1.0%) and a volume (±0.2%). What is the approximate percentage uncertainty of the concentration? | 1.2% | 0.8% | 0.2% | 1.0% | When quantities are divided, percentage uncertainties add: 1.0 + 0.2 = 1.2%.
EXAM2#chemistry-u01-25-e1@1: Calculate 25 °C in kelvin and state why kelvin must be used in gas-law calculations. | 2 | Kelvin = °C + 273.15, so 25 °C = 298.15 K. Gas laws need kelvin, because 0 K is absolute zero. | Kelvin = °C + 273.15 = 298.15 K ; Gas laws need kelvin, as 0 K is absolute zero | Using °C in a gas-law calculation ; Subtracting 273.15 instead of adding
EXAM2#chemistry-u01-25-e2@2: Justify using a pipette rather than a measuring cylinder to measure 25.0 cm³ of solution for a titration. | 3 | A pipette is accurate to ±0.06 cm³ for 25 cm³, while a measuring cylinder is only ±0.5 cm³ for 50 cm³. So the pipette is far more precise, and its percentage uncertainty is much smaller. | Pipette ±0.06 cm³ for 25 cm³ ; Measuring cylinder ±0.5 cm³ for 50 cm³ ; → So the pipette is far more precise, and the percentage uncertainty is smaller | Saying the pipette is "more accurate" without giving the uncertainties ; Quoting the uncertainties without linking them to the percentage uncertainty
EXAM3#chemistry-u01-25-e3@3: Calculate the percentage uncertainty of a titre of 20.00 cm³, read from a burette with an uncertainty of ±0.05 cm³ per reading, and of a concentration calculated from this titre and a mass with a percentage uncertainty of 0.80%. | 3 | Two readings are taken, so the uncertainty of the titre is 2 × 0.05 = ±0.10 cm³. Percentage uncertainty = uncertainty ÷ measured value × 100 = 0.10 ÷ 20.00 × 100 = 0.50%. When values are multiplied or divided, their percentage uncertainties add, so 0.50 + 0.80 = 1.3%. | Two readings, so uncertainty 2 × 0.05 = ±0.10 cm³ ; Percentage uncertainty = uncertainty ÷ measured value × 100 = 0.50% ; Percentage uncertainties add when values are multiplied or divided: 1.3% | Using ±0.05 cm³ for a titre, forgetting there are two readings ; Multiplying the percentage uncertainties instead of adding them
`;
