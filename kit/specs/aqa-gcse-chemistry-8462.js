// AQA GCSE Chemistry (8462), mapped onto SciGradify Chemistry's lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.1). The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// Not marked here: Higher tier only points. The headings do not say which points are Higher tier, so no tier option is offered
// and no point is hidden. Add the flags when someone has checked the specification. The only classification marked is
// "Chemistry only" (not in Combined Science), which the heading of 4.10.4 states.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-gcse-chemistry.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-chemistry-8462.links.js";
const P = (id, title, text, { sep = false } = {}) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [sep && "sep"].filter(Boolean) };
};

export default {
  id: "aqa-gcse-chemistry-8462",
  framework: "aqa-gcse-chemistry",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Chemistry", code: "8462",
  title: "AQA GCSE Chemistry (8462)",
  course: "chemistry",
  url: "https://www.aqa.org.uk/subjects/chemistry/gcse/chemistry-8462/specification",
  version: "Headings as known to Gradify (first teaching 2016)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2016)" },
  flags: {
    sep: { short: "Chemistry only", name: "In GCSE Chemistry, not Combined Science" },
  },
  options: [],
  topics: [
    { id: "4.1", title: "Atomic structure and the periodic table", groups: [
      { id: "4.1.1", title: "A simple model of the atom, symbols, relative atomic mass, electronic charge and isotopes", points: [
        P("4.1.1.1", "Atoms, elements and compounds", "Tell atoms, elements and compounds apart, and describe how compounds form from elements in chemical reactions, using formulae and equations."),
        P("4.1.1.2", "Mixtures", "Describe a mixture and the physical methods that separate one: filtration, crystallisation, simple and fractional distillation and chromatography."),
        P("4.1.1.3", "The development of the model of the atom (common content with physics)", "Describe how the model of the atom changed over time, from the plum pudding model to the nuclear model and Bohr's electron shells, and what evidence drove each change."),
        P("4.1.1.4", "Relative electrical charges of subatomic particles", "State the relative charges and masses of protons, neutrons and electrons, and explain why atoms have no overall charge."),
        P("4.1.1.5", "Size and mass of atoms", "Describe the size of an atom and its nucleus, and use atomic number and mass number to work out the particles in an atom or ion."),
        P("4.1.1.6", "Relative atomic mass", "Explain relative atomic mass as an average that allows for isotopes, and calculate it from isotope abundances."),
        P("4.1.1.7", "Electronic structure", "Write the arrangement of electrons in shells for the first 20 elements, and link it to the position of an element in the periodic table."),
      ] },
      { id: "4.1.2", title: "The periodic table", points: [
        P("4.1.2.1", "The periodic table", "Describe how elements are arranged by atomic number into groups and periods, and link position to electronic structure."),
        P("4.1.2.2", "Development of the periodic table", "Describe how early chemists arranged the elements, why Mendeleev left gaps and reordered some elements, and how later discoveries supported his table."),
        P("4.1.2.3", "Metals and non-metals", "Compare metals and non-metals by position, properties and the ions they form, and relate this to electronic structure."),
        P("4.1.2.4", "Group 0", "Describe the noble gases: why they are unreactive and how their boiling points change down the group."),
        P("4.1.2.5", "Group 1", "Describe the alkali metals: their properties, how they react with water and chlorine, and how reactivity changes down the group."),
        P("4.1.2.6", "Group 7", "Describe the halogens: their properties, how reactivity and boiling point change down the group, and displacement reactions."),
      ] },
      { id: "4.1.3", title: "Properties of transition metals", points: [
        P("4.1.3.1", "Comparison with Group 1 elements", "Compare transition metals with Group 1 metals in density, strength, melting point and reactivity."),
        P("4.1.3.2", "Typical properties", "Describe typical properties of transition metals: several ions, coloured compounds and use as catalysts."),
      ] },
    ] },
    { id: "4.2", title: "Bonding, structure, and the properties of matter", groups: [
      { id: "4.2.1", title: "Chemical bonds, ionic, covalent and metallic", points: [
        P("4.2.1.1", "Chemical bonds", "Describe the three main types of chemical bond (ionic, covalent, metallic) and which kinds of atoms form each."),
        P("4.2.1.2", "Ionic bonding", "Describe how ionic bonds form by transfer of electrons, and show this with dot and cross diagrams."),
        P("4.2.1.3", "Ionic compounds", "Describe the structure of an ionic compound as a giant lattice and work out its formula from the charges on its ions."),
        P("4.2.1.4", "Covalent bonding", "Describe covalent bonding as sharing of electrons, and draw the bonding in small molecules and polymers."),
        P("4.2.1.5", "Metallic bonding", "Describe metallic bonding as positive ions in a sea of delocalised electrons."),
      ] },
      { id: "4.2.2", title: "How bonding and structure are related to the properties of substances", points: [
        P("4.2.2.1", "The three states of matter", "Describe solids, liquids and gases using the particle model, and explain changes of state in terms of energy and the strength of forces between particles."),
        P("4.2.2.2", "State symbols", "Use the state symbols (s), (l), (g) and (aq) in equations."),
        P("4.2.2.3", "Properties of ionic compounds", "Explain the high melting points of ionic compounds and why they conduct electricity only when molten or dissolved."),
        P("4.2.2.4", "Properties of small molecules", "Explain why small molecules have low melting and boiling points and do not conduct electricity."),
        P("4.2.2.5", "Polymers", "Describe polymers as very large molecules with strong covalent bonds, and explain why they are solid at room temperature."),
        P("4.2.2.6", "Giant covalent structures", "Describe giant covalent structures such as diamond, graphite and silicon dioxide, and why they have high melting points."),
        P("4.2.2.7", "Properties of metals and alloys", "Explain why metals are malleable, why alloys are harder than pure metals, and how structure explains these properties."),
        P("4.2.2.8", "Metals as conductors", "Explain why metals conduct electricity and heat well in terms of delocalised electrons."),
      ] },
      { id: "4.2.3", title: "Structure and bonding of carbon", points: [
        P("4.2.3.1", "Diamond", "Describe the structure of diamond and link it to its hardness and high melting point."),
        P("4.2.3.2", "Graphite", "Describe the layered structure of graphite and link it to its softness and electrical conductivity."),
        P("4.2.3.3", "Graphene and fullerenes", "Describe graphene and fullerenes, including nanotubes and buckminsterfullerene, and their uses."),
      ] },
      { id: "4.2.4", title: "Bulk and surface properties of matter including nanoparticles", points: [
        P("4.2.4.1", "Sizes of particles and their properties", "Describe how the properties of nanoparticles differ from bulk material and how size relates to surface area to volume ratio."),
        P("4.2.4.2", "Uses of nanoparticles", "Describe uses of nanoparticles, and weigh up their benefits against possible risks."),
      ] },
    ] },
    { id: "4.3", title: "Quantitative chemistry", groups: [
      { id: "4.3.1", title: "Chemical measurements, conservation of mass and the quantitative interpretation of chemical equations", points: [
        P("4.3.1.1", "Conservation of mass and balanced chemical equations", "Explain that mass is conserved in a reaction, and write and balance symbol equations."),
        P("4.3.1.2", "Relative formula mass", "Calculate relative formula mass from relative atomic masses."),
        P("4.3.1.3", "Mass changes when a reactant or product is a gas", "Explain apparent changes in mass when a gas is gained or lost in a reaction."),
        P("4.3.1.4", "Chemical measurements", "Use measurements and their uncertainty, and use appropriate units and significant figures, in chemical calculations."),
      ] },
      { id: "4.3.2", title: "Use of amount of substance in relation to masses of pure substances", points: [
        P("4.3.2.1", "Moles", "Describe the mole as a unit of amount and calculate between mass, moles and relative formula mass."),
        P("4.3.2.2", "Amounts of substances in equations", "Use balanced equations to work out the mass of one substance from the mass of another."),
        P("4.3.2.3", "Using moles to balance equations", "Work out the balancing numbers of an equation from reacting masses."),
        P("4.3.2.4", "Limiting reactants", "Explain a limiting reactant and use it to predict how much product forms."),
        P("4.3.2.5", "Concentration of solutions", "Calculate the concentration of a solution in grams per dm3."),
      ] },
      { id: "4.3.3", title: "Yield and atom economy of chemical reactions", points: [
        P("4.3.3.1", "Percentage yield", "Calculate percentage yield and explain why yields are below 100%."),
        P("4.3.3.2", "Atom economy", "Calculate atom economy and explain why it matters for sustainability and cost."),
      ] },
      { id: "4.3.4", title: "Using concentrations of solutions in mol/dm3", points: [
        P("4.3.4", "Using concentrations of solutions in mol/dm3", "Calculate amounts, volumes and concentrations of solutions in mol/dm3, including in titrations."),
      ] },
      { id: "4.3.5", title: "Use of amount of substance in relation to volumes of gases", points: [
        P("4.3.5", "Use of amount of substance in relation to volumes of gases", "Use the molar volume of a gas to calculate volumes of gases from amounts and equations."),
      ] },
    ] },
    { id: "4.4", title: "Chemical changes", groups: [
      { id: "4.4.1", title: "Reactivity of metals", points: [
        P("4.4.1.1", "Metal oxides", "Describe how metals react with oxygen to form oxides, and how this is an oxidation."),
        P("4.4.1.2", "The reactivity series", "Place metals in order of reactivity from their reactions with water and acid, and use the order to predict reactions, including displacement."),
        P("4.4.1.3", "Extraction of metals and reduction", "Explain how metals are extracted from their ores, by reduction with carbon or by electrolysis, depending on reactivity."),
        P("4.4.1.4", "Oxidation and reduction in terms of electrons", "Describe oxidation and reduction as loss and gain of electrons, and use half equations."),
      ] },
      { id: "4.4.2", title: "Reactions of acids", points: [
        P("4.4.2.1", "Reactions of acids with metals", "Describe and write equations for the reactions of acids with metals, and identify what is oxidised and reduced."),
        P("4.4.2.2", "Neutralisation of acids and salt production", "Describe how acids react with bases, alkalis and carbonates to make salts, and name the salts made from common acids."),
        P("4.4.2.3", "Soluble salts", "Describe how to make a pure, dry sample of a soluble salt from an insoluble base or carbonate, or from an alkali."),
        P("4.4.2.4", "The pH scale and neutralisation", "Describe the pH scale, and acids and alkalis in terms of hydrogen and hydroxide ions."),
        P("4.4.2.5", "Titrations", "Carry out and describe a titration, and calculate the concentration of an unknown solution."),
        P("4.4.2.6", "Strong and weak acids", "Compare strong and weak acids by ionisation, and relate pH to hydrogen ion concentration."),
      ] },
      { id: "4.4.3", title: "Electrolysis", points: [
        P("4.4.3.1", "The process of electrolysis", "Describe electrolysis as using electricity to break down an ionic compound, and what happens at each electrode."),
        P("4.4.3.2", "Electrolysis of molten ionic compounds", "Predict the products of electrolysis of molten ionic compounds."),
        P("4.4.3.3", "Using electrolysis to extract metals", "Explain how aluminium is extracted by electrolysis, including the role of cryolite and the carbon electrodes."),
        P("4.4.3.4", "Electrolysis of aqueous solutions", "Predict the products of electrolysis of aqueous solutions from the ions present and the reactivity of the metal."),
        P("4.4.3.5", "Representation of reactions at electrodes as half equations", "Write half equations for the reactions at the electrodes during electrolysis."),
      ] },
    ] },
    { id: "4.5", title: "Energy changes", groups: [
      { id: "4.5.1", title: "Exothermic and endothermic reactions", points: [
        P("4.5.1.1", "Energy transfer during exothermic and endothermic reactions", "Describe exothermic and endothermic reactions with examples, and their everyday uses."),
        P("4.5.1.2", "Reaction profiles", "Interpret reaction profile diagrams, including the activation energy and the overall energy change."),
        P("4.5.1.3", "The energy change of reactions", "Calculate the energy change of a reaction from bond energies."),
      ] },
      { id: "4.5.2", title: "Chemical cells and fuel cells", points: [
        P("4.5.2.1", "Cells and batteries", "Describe how a simple cell and a battery produce voltage, and how the voltage depends on the metals and the electrolyte."),
        P("4.5.2.2", "Fuel cells", "Describe how a hydrogen fuel cell works, and compare it with rechargeable cells and batteries."),
      ] },
    ] },
    { id: "4.6", title: "The rate and extent of chemical change", groups: [
      { id: "4.6.1", title: "Rate of reaction", points: [
        P("4.6.1.1", "Calculating rates of reactions", "Calculate the mean rate of reaction from the amount of reactant used or product formed, and from the gradient of a graph."),
        P("4.6.1.2", "Factors which affect the rates of chemical reactions", "Describe how concentration, pressure, surface area, temperature and catalysts change the rate of reaction."),
        P("4.6.1.3", "Collision theory and activation energy", "Explain rates using collision theory and activation energy."),
        P("4.6.1.4", "Catalysts", "Describe how catalysts work by giving an alternative pathway with a lower activation energy."),
      ] },
      { id: "4.6.2", title: "Reversible reactions and dynamic equilibrium", points: [
        P("4.6.2.1", "Reversible reactions", "Describe reversible reactions and write them with the reversible arrow."),
        P("4.6.2.2", "Energy changes and reversible reactions", "Explain that the energy change in one direction is opposite in the other direction."),
        P("4.6.2.3", "Equilibrium", "Describe dynamic equilibrium in a closed system, where forward and reverse rates are equal."),
        P("4.6.2.4", "The effect of changing conditions on equilibrium", "Use Le Chatelier's principle to predict how a change of conditions shifts the position of equilibrium."),
        P("4.6.2.5", "The effect of changing concentration", "Predict how changing the concentration of a reactant or product shifts equilibrium."),
        P("4.6.2.6", "The effect of temperature changes on equilibrium", "Predict how raising or lowering temperature shifts equilibrium for exothermic and endothermic reactions."),
        P("4.6.2.7", "The effect of pressure changes on equilibrium", "Predict how changing pressure shifts equilibrium for reactions involving gases."),
      ] },
    ] },
    { id: "4.7", title: "Organic chemistry", groups: [
      { id: "4.7.1", title: "Carbon compounds as fuels and feedstock", points: [
        P("4.7.1.1", "Crude oil, hydrocarbons and alkanes", "Describe crude oil as a mixture of hydrocarbons, and alkanes as saturated hydrocarbons with the general formula CnH2n+2."),
        P("4.7.1.2", "Fractional distillation and petrochemicals", "Describe how fractional distillation separates crude oil into fractions, and how they are used as fuels and as feedstock for the petrochemical industry."),
        P("4.7.1.3", "Properties of hydrocarbons", "Describe how boiling point, viscosity and flammability of hydrocarbons change with chain length, and write equations for complete combustion."),
        P("4.7.1.4", "Cracking and alkenes", "Describe cracking as breaking larger hydrocarbons into smaller alkanes and alkenes, and why it is done."),
      ] },
      { id: "4.7.2", title: "Reactions of alkenes and alcohols", points: [
        P("4.7.2.1", "Structure and formulae of alkenes", "Describe the structure of the alkenes, their general formula and the test that tells them from alkanes."),
        P("4.7.2.2", "Reactions of alkenes", "Describe the addition reactions of alkenes with hydrogen, water and halogens, and their combustion."),
        P("4.7.2.3", "Alcohols", "Describe alcohols: the functional group, uses, combustion and reactions with sodium and oxidising agents."),
        P("4.7.2.4", "Carboxylic acids", "Describe carboxylic acids: the functional group, weak acid behaviour and how they make esters."),
      ] },
      { id: "4.7.3", title: "Synthetic and naturally occurring polymers", points: [
        P("4.7.3.1", "Addition polymerisation", "Describe addition polymerisation: how monomers join and how to draw a polymer from its monomer."),
        P("4.7.3.2", "Condensation polymerisation", "Describe condensation polymerisation, including polyesters made from two different monomers."),
        P("4.7.3.3", "Amino acids", "Describe amino acids as monomers that join to make proteins."),
        P("4.7.3.4", "DNA (deoxyribonucleic acid) and other naturally occurring polymers", "Describe DNA as a polymer and name other natural polymers such as proteins, starch and cellulose."),
      ] },
    ] },
    { id: "4.8", title: "Chemical analysis", groups: [
      { id: "4.8.1", title: "Purity, formulations and chromatography", points: [
        P("4.8.1.1", "Pure substances", "Describe what makes a substance pure in chemistry, and use melting and boiling points to test purity."),
        P("4.8.1.2", "Formulations", "Describe formulations as mixtures designed for a purpose, with examples."),
        P("4.8.1.3", "Chromatography", "Describe paper chromatography, and calculate and interpret Rf values."),
      ] },
      { id: "4.8.2", title: "Identification of common gases", points: [
        P("4.8.2.1", "Test for hydrogen", "Describe the test for hydrogen."),
        P("4.8.2.2", "Test for oxygen", "Describe the test for oxygen."),
        P("4.8.2.3", "Test for carbon dioxide", "Describe the test for carbon dioxide using limewater."),
        P("4.8.2.4", "Test for chlorine", "Describe the test for chlorine using damp litmus paper."),
      ] },
      { id: "4.8.3", title: "Identification of ions by chemical and spectroscopic means", points: [
        P("4.8.3.1", "Flame tests", "Use flame tests to identify metal ions, and describe the colours produced."),
        P("4.8.3.2", "Metal hydroxides", "Use sodium hydroxide solution to identify metal ions from the colour of the precipitate."),
        P("4.8.3.3", "Carbonates", "Describe the test for carbonate ions using acid."),
        P("4.8.3.4", "Halides", "Describe the test for halide ions using silver nitrate solution."),
        P("4.8.3.5", "Sulfates", "Describe the test for sulfate ions using barium chloride solution."),
        P("4.8.3.6", "Instrumental methods", "Describe instrumental methods of analysis and why they are faster, more sensitive and more accurate than chemical tests."),
        P("4.8.3.7", "Flame emission spectroscopy", "Describe flame emission spectroscopy and interpret its results."),
      ] },
    ] },
    { id: "4.9", title: "Chemistry of the atmosphere", groups: [
      { id: "4.9.1", title: "The composition and evolution of the Earth's atmosphere", points: [
        P("4.9.1.1", "The proportions of different gases in the atmosphere", "Describe the proportions of the main gases in today's atmosphere."),
        P("4.9.1.2", "The Earth's early atmosphere", "Describe theories about how the early atmosphere formed from volcanic activity and the evidence behind them."),
        P("4.9.1.3", "How oxygen increased", "Explain how the amount of oxygen in the atmosphere increased because of photosynthesis by algae and plants."),
        P("4.9.1.4", "How carbon dioxide decreased", "Explain how carbon dioxide levels fell through photosynthesis, the formation of sedimentary rock and fossil fuels, and dissolving in oceans."),
      ] },
      { id: "4.9.2", title: "Carbon dioxide and methane as greenhouse gases", points: [
        P("4.9.2.1", "Greenhouse gases", "Describe the greenhouse effect and name the main greenhouse gases."),
        P("4.9.2.2", "Human activities which contribute to an increase in greenhouse gases in the atmosphere", "Describe human activities that increase carbon dioxide and methane in the atmosphere."),
        P("4.9.2.3", "Global climate change", "Describe the possible effects of global climate change and why predictions are hard to make."),
        P("4.9.2.4", "The carbon footprint and its reduction", "Describe the carbon footprint and ways to reduce it."),
      ] },
      { id: "4.9.3", title: "Common atmospheric pollutants and their sources", points: [
        P("4.9.3.1", "Atmospheric pollutants from fuels", "Describe how burning fuels produces carbon dioxide, water, carbon monoxide, sulfur dioxide, nitrogen oxides and particulates."),
        P("4.9.3.2", "Properties and effects of atmospheric pollutants", "Describe the properties and effects of these pollutants, including acid rain and global dimming."),
      ] },
    ] },
    { id: "4.10", title: "Using resources", groups: [
      { id: "4.10.1", title: "Using the Earth's resources and obtaining potable water", points: [
        P("4.10.1.1", "Using the Earth's resources and sustainable development", "Describe how finite and renewable resources are used, and what sustainable development means."),
        P("4.10.1.2", "Potable water", "Describe how potable water is produced from fresh water and from sea water."),
        P("4.10.1.3", "Waste water treatment", "Describe how sewage and industrial waste water are treated."),
        P("4.10.1.4", "Alternative methods of extracting metals", "Describe phytomining and bioleaching as ways to extract metals from low-grade ores."),
      ] },
      { id: "4.10.2", title: "Life cycle assessment and recycling", points: [
        P("4.10.2.1", "Life cycle assessment", "Carry out and evaluate a life cycle assessment of a product."),
        P("4.10.2.2", "Ways of reducing the use of resources", "Describe ways of reducing use of resources, including reuse and recycling, and why they matter."),
      ] },
      { id: "4.10.3", title: "Using materials", points: [
        P("4.10.3.1", "Corrosion and its prevention", "Describe corrosion and rusting, and methods of preventing them such as coatings and sacrificial protection."),
        P("4.10.3.2", "Alloys as useful materials", "Explain how alloys such as steel, brass and bronze have properties suited to their uses."),
        P("4.10.3.3", "Ceramics, polymers and composites", "Compare ceramics, polymers and composites, and how their structure relates to their uses."),
      ] },
      { id: "4.10.4", title: "The Haber process and the use of NPK fertilisers", points: [
        P("4.10.4.1", "The Haber process", "Describe the Haber process, the conditions used and why they are a compromise.", { sep: true }),
        P("4.10.4.2", "Production and uses of NPK fertilisers", "Describe how NPK fertilisers are made and why they are used.", { sep: true }),
      ] },
    ] },
  ],
};
