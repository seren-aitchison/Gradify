// AQA A level Chemistry (7405), mapped onto SciGradify Chemistry's lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.1). The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// Marked here: only what the headings say is A-level only (not in AS): group 3.1.10. The headings of the other
// topics do not say, and some of them (much of 3.1.8 to 3.1.12, for example) may also be A-level only, so no AS option is offered and no
// point is hidden. Add the flags when someone has checked the specification.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-a-level-chemistry.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-chemistry-7405.links.js";
const P = (id, title, text, { sep = false } = {}) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [sep && "sep"].filter(Boolean) };
};

export default {
  id: "aqa-a-level-chemistry-7405",
  framework: "aqa-a-level-chemistry",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Chemistry", code: "7405",
  title: "AQA A level Chemistry (7405)",
  course: "chemistry",
  url: "https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification",
  version: "Headings as known to Gradify (first teaching 2015)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2015)" },
  flags: {
    sep: { short: "A-level only", name: "In A level, not AS" },
  },
  options: [],
  topics: [
    { id: "3.1", title: "Physical chemistry", groups: [
      { id: "3.1.1", title: "Atomic structure", points: [
        P("3.1.1.1", "Fundamental particles", "Describe protons, neutrons and electrons: their relative masses and charges, and the structure of an atom."),
        P("3.1.1.2", "Mass number and isotopes", "Use mass number and atomic number to describe isotopes and ions, and explain how isotopes differ in physical properties."),
        P("3.1.1.3", "Electron configuration", "Write electron configurations in shells, sub-shells and orbitals for atoms and ions up to krypton, and explain ionisation energy trends."),
      ] },
      { id: "3.1.2", title: "Amount of substance", points: [
        P("3.1.2.1", "Relative atomic mass and relative molecular mass", "Define relative atomic mass and relative molecular mass, and calculate relative formula mass."),
        P("3.1.2.2", "The mole and the Avogadro constant", "Use the mole and the Avogadro constant to convert between mass, amount and number of particles, and in solutions."),
        P("3.1.2.3", "The ideal gas equation", "Use the ideal gas equation to calculate amounts, volumes, pressure and temperature of gases."),
        P("3.1.2.4", "Empirical and molecular formula", "Work out empirical and molecular formulae from composition data."),
        P("3.1.2.5", "Balanced equations and associated calculations", "Use balanced equations to calculate masses, volumes, percentage yield and atom economy."),
      ] },
      { id: "3.1.3", title: "Bonding", points: [
        P("3.1.3.1", "Ionic bonding", "Describe ionic bonding, ionic lattices and how the charge and size of ions affect bonding."),
        P("3.1.3.2", "Nature of covalent and dative covalent bonds", "Describe covalent and dative covalent (coordinate) bonding, with examples."),
        P("3.1.3.3", "Metallic bonding", "Describe metallic bonding as positive ions in a sea of delocalised electrons."),
        P("3.1.3.4", "Bonding and physical properties", "Relate the four main types of structure (ionic, metallic, giant covalent, molecular) to physical properties such as melting point and conductivity."),
        P("3.1.3.5", "Shapes of simple molecules and ions", "Use electron-pair repulsion theory to predict the shapes and bond angles of simple molecules and ions."),
        P("3.1.3.6", "Bond polarity", "Explain electronegativity and how it leads to polar bonds and polar molecules."),
        P("3.1.3.7", "Forces between molecules", "Describe London forces, permanent dipole forces and hydrogen bonding, and how they affect boiling points and solubility."),
      ] },
      { id: "3.1.4", title: "Energetics", points: [
        P("3.1.4.1", "Enthalpy change", "Define enthalpy change and standard enthalpy changes of reaction, formation and combustion."),
        P("3.1.4.2", "Calorimetry", "Use calorimetry to measure enthalpy changes and calculate them from temperature changes."),
        P("3.1.4.3", "Applications of Hess’s law", "Use Hess's law to calculate enthalpy changes that cannot be measured directly."),
        P("3.1.4.4", "Bond enthalpies", "Use mean bond enthalpies to estimate the enthalpy change of a reaction."),
      ] },
      { id: "3.1.5", title: "Kinetics", points: [
        P("3.1.5.1", "Collision theory", "Explain reaction rate using collision theory and activation energy."),
        P("3.1.5.2", "Maxwell–Boltzmann distribution", "Use the Maxwell-Boltzmann distribution to explain how temperature and catalysts change the number of molecules with enough energy to react."),
        P("3.1.5.3", "Effect of temperature on reaction rate", "Explain how temperature changes the rate of reaction."),
        P("3.1.5.4", "Effect of concentration and pressure", "Explain how concentration and pressure change the rate of reaction."),
        P("3.1.5.5", "Catalysts", "Describe how catalysts work, and their economic and environmental importance."),
      ] },
      { id: "3.1.6", title: "Chemical equilibria, Le Chatelier’s principle and K c", points: [
        P("3.1.6.1", "Chemical equilibria and Le Chatelier's principle", "Describe dynamic equilibrium and use Le Chatelier's principle to predict the effect of changes in conditions, including in industrial processes."),
        P("3.1.6.2", "Equilibrium constant K c for homogeneous systems", "Write expressions for the equilibrium constant Kc and use them in calculations, including the effect of changes on its value."),
      ] },
      { id: "3.1.7", title: "Oxidation, reduction and redox equations", points: [
        P("3.1.7", "Oxidation, reduction and redox equations", "Assign oxidation states, identify oxidation and reduction, and write and combine half-equations for redox reactions."),
      ] },
      { id: "3.1.8", title: "Thermodynamics", points: [
        P("3.1.8.1", "Born–Haber cycles", "Construct and use Born-Haber cycles, and explain lattice enthalpy and the factors that affect it."),
        P("3.1.8.2", "Gibbs free-energy change, ∆G, and entropy change, ∆S", "Explain entropy and use Gibbs free-energy change to predict whether a reaction is feasible."),
      ] },
      { id: "3.1.9", title: "Rate equations", points: [
        P("3.1.9.1", "Rate equations", "Define rate of reaction, rate equations, order of reaction and the rate constant, and use them in calculations."),
        P("3.1.9.2", "Determination of rate equation", "Determine orders and rate equations from experimental data, and relate the rate-determining step to the mechanism."),
      ] },
      { id: "3.1.10", title: "Equilibrium constant K p for homogeneous systems", points: [
        P("3.1.10", "Equilibrium constant K p for homogeneous systems", "Write expressions for the equilibrium constant Kp for gas-phase reactions and use them in calculations.", { sep: true }),
      ] },
      { id: "3.1.11", title: "Electrode potentials and electrochemical cells", points: [
        P("3.1.11.1", "Electrode potentials and cells", "Describe electrode potentials and electrochemical cells, use standard electrode potentials to calculate cell voltages and predict reactions."),
        P("3.1.11.2", "Commercial applications of electrochemical cells", "Describe the commercial uses of electrochemical cells, including fuel cells and rechargeable batteries."),
      ] },
      { id: "3.1.12", title: "Acids and bases", points: [
        P("3.1.12.1", "Brønsted–Lowry acid–base equilibria in aqueous solution", "Describe acids as proton donors and bases as proton acceptors, and acid–base equilibria as the transfer of protons."),
        P("3.1.12.2", "Definition and determination of pH", "Define pH and calculate it for strong acids and bases."),
        P("3.1.12.3", "The ionic product of water, K w", "Use the ionic product of water Kw to calculate pH of strong bases."),
        P("3.1.12.4", "Weak acids and bases K a for weak acids", "Use Ka and pKa to calculate the pH of weak acids and describe weak bases."),
        P("3.1.12.5", "pH curves, titrations and indicators", "Sketch and interpret pH curves for titrations, and choose a suitable indicator."),
        P("3.1.12.6", "Buffer action", "Explain buffer action and calculate the pH of a buffer solution."),
      ] },
    ] },
    { id: "3.2", title: "Inorganic chemistry", groups: [
      { id: "3.2.1", title: "Periodicity", points: [
        P("3.2.1.1", "Classification", "Describe how elements are classified into s, p and d blocks by the position of their outer electrons."),
        P("3.2.1.2", "Physical properties of Period 3 elements", "Describe and explain trends in atomic radius, ionisation energy, melting point and electrical conductivity across Period 3."),
      ] },
      { id: "3.2.2", title: "Group 2, the alkaline earth metals", points: [
        P("3.2.2", "Group 2, the alkaline earth metals", "Describe trends in the properties and reactions of the Group 2 elements and their compounds, and their uses."),
      ] },
      { id: "3.2.3", title: "Group 7(17), the halogens", points: [
        P("3.2.3.1", "Trends in properties", "Describe trends in the physical and chemical properties of the halogens and halide ions, including displacement and tests for halide ions."),
        P("3.2.3.2", "Uses of chlorine and chlorate(I)", "Describe the uses of chlorine and chlorate(I), including water treatment and bleach, and the risks."),
      ] },
      { id: "3.2.4", title: "Properties of Period 3 elements and their oxides", points: [
        P("3.2.4", "Properties of Period 3 elements and their oxides", "Describe the reactions of Period 3 elements with oxygen and water, and the structure, bonding and acid-base character of their oxides."),
      ] },
      { id: "3.2.5", title: "Transition metals", points: [
        P("3.2.5.1", "General properties of transition metals", "Describe the general properties of transition metals and why they show these properties."),
        P("3.2.5.2", "Substitution reactions", "Describe ligand substitution reactions of complex ions, and the chelate effect."),
        P("3.2.5.3", "Shapes of complex ions", "Describe the shapes of complex ions, including octahedral, tetrahedral, square planar and linear."),
        P("3.2.5.4", "Formation of coloured ions", "Explain why transition metal ions are coloured and how colour relates to energy gaps and ligands."),
        P("3.2.5.5", "Variable oxidation states", "Describe variable oxidation states and redox reactions of transition metal ions, including titrations."),
        P("3.2.5.6", "Catalysts", "Describe how transition metals and their compounds act as catalysts, in homogeneous and heterogeneous catalysis."),
      ] },
      { id: "3.2.6", title: "Reactions of ions in aqueous solution", points: [
        P("3.2.6", "Reactions of ions in aqueous solution", "Describe the reactions of metal-aqua ions with hydroxide, ammonia and carbonate, including amphoteric behaviour."),
      ] },
    ] },
    { id: "3.3", title: "Organic chemistry", groups: [
      { id: "3.3.1", title: "Introduction to organic chemistry", points: [
        P("3.3.1.1", "Nomenclature", "Name organic compounds and draw their structural, displayed and skeletal formulae."),
        P("3.3.1.2", "Reaction mechanisms", "Describe reaction mechanisms: free-radical mechanisms, and curly arrows to show the movement of electron pairs in other mechanisms."),
        P("3.3.1.3", "Isomerism", "Describe structural isomerism and E-Z stereoisomerism, including CIP priority rules."),
      ] },
      { id: "3.3.2", title: "Alkanes", points: [
        P("3.3.2.1", "Fractional distillation of crude oil", "Describe fractional distillation of crude oil and why it separates hydrocarbons by chain length."),
        P("3.3.2.2", "Modification of alkanes by cracking", "Describe thermal and catalytic cracking and the products and uses of each."),
        P("3.3.2.3", "Combustion of alkanes", "Describe complete and incomplete combustion of alkanes and the pollutants formed, and how they are removed."),
        P("3.3.2.4", "Chlorination of alkanes", "Describe the free-radical substitution of alkanes by chlorine, including initiation, propagation and termination."),
      ] },
      { id: "3.3.3", title: "Halogenoalkanes", points: [
        P("3.3.3.1", "Nucleophilic substitution", "Describe nucleophilic substitution of halogenoalkanes, and how rate depends on the carbon-halogen bond."),
        P("3.3.3.2", "Elimination", "Describe elimination of hydrogen halides from halogenoalkanes and the competition with substitution."),
        P("3.3.3.3", "Ozone depletion", "Describe how halogenoalkanes damage the ozone layer through radical reactions, and why regulation was needed."),
      ] },
      { id: "3.3.4", title: "Alkenes", points: [
        P("3.3.4.1", "Structure, bonding and reactivity", "Describe the bonding in alkenes, including sigma and pi bonds, and why they are reactive."),
        P("3.3.4.2", "Addition reactions of alkenes", "Describe electrophilic addition to alkenes, the bromine test, and major and minor products explained by carbocation stability."),
        P("3.3.4.3", "Addition polymers", "Describe addition polymerisation and the properties and uses of poly(alkenes)."),
      ] },
      { id: "3.3.5", title: "Alcohols", points: [
        P("3.3.5.1", "Alcohol production", "Describe the production of alcohols by hydration of alkenes and of ethanol by fermentation, and biofuels."),
        P("3.3.5.2", "Oxidation of alcohols", "Describe the oxidation of primary, secondary and tertiary alcohols and the products."),
        P("3.3.5.3", "Elimination", "Describe the acid-catalysed elimination of water from alcohols to form alkenes."),
      ] },
      { id: "3.3.6", title: "Organic analysis", points: [
        P("3.3.6.1", "Identification of functional groups by test-tube reactions", "Use test-tube reactions to identify the functional groups listed in the specification."),
        P("3.3.6.2", "Mass spectrometry", "Use mass spectrometry with precise masses to determine the molecular formula of a compound."),
        P("3.3.6.3", "Infrared spectroscopy", "Use infrared spectroscopy to identify functional groups, and describe its uses."),
      ] },
      { id: "3.3.7", title: "Optical isomerism", points: [
        P("3.3.7", "Optical isomerism", "Describe optical isomerism, chiral centres and enantiomers, and the importance of chirality in pharmaceuticals."),
      ] },
      { id: "3.3.8", title: "Aldehydes and ketones", points: [
        P("3.3.8", "Aldehydes and ketones", "Describe the preparation and reactions of aldehydes and ketones, including nucleophilic addition and tests."),
      ] },
      { id: "3.3.9", title: "Carboxylic acids and derivatives", points: [
        P("3.3.9.1", "Carboxylic acids and esters", "Describe the properties and reactions of carboxylic acids and the preparation, hydrolysis and uses of esters."),
        P("3.3.9.2", "Acylation", "Describe the reactions of acyl chlorides and acid anhydrides with water, alcohols, ammonia and amines."),
      ] },
      { id: "3.3.10", title: "Aromatic chemistry", points: [
        P("3.3.10.1", "Bonding", "Describe the delocalised model of benzene and the evidence for it."),
        P("3.3.10.2", "Electrophilic substitution", "Describe electrophilic substitution of benzene, including nitration and Friedel-Crafts reactions."),
      ] },
      { id: "3.3.11", title: "Amines", points: [
        P("3.3.11.1", "Preparation", "Describe how amines are prepared."),
        P("3.3.11.2", "Base properties", "Explain why amines are weak bases, and compare their strength."),
        P("3.3.11.3", "Nucleophilic properties", "Describe amines as nucleophiles, including in the formation of quaternary ammonium salts."),
      ] },
      { id: "3.3.12", title: "Polymers", points: [
        P("3.3.12.1", "Condensation polymers", "Describe condensation polymers such as polyesters and polyamides, and how to draw them."),
        P("3.3.12.2", "Biodegradability and disposal of polymers", "Describe the biodegradability and disposal of polymers, including recycling."),
      ] },
      { id: "3.3.13", title: "Amino acids, proteins and DNA", points: [
        P("3.3.13.1", "Amino acids", "Describe the structure of amino acids, zwitterions and acid-base behaviour."),
        P("3.3.13.2", "Proteins", "Describe proteins as polymers of amino acids and how their structure relates to function."),
        P("3.3.13.3", "Enzymes", "Describe how enzymes act as catalysts and how inhibitors work, including drug design."),
        P("3.3.13.4", "DNA", "Describe the structure of DNA and how bases pair through hydrogen bonds."),
        P("3.3.13.5", "Action of anticancer drugs", "Describe how anticancer drugs such as cisplatin work."),
      ] },
      { id: "3.3.14", title: "Organic synthesis", points: [
        P("3.3.14", "Organic synthesis", "Plan multi-step organic syntheses and choose reagents and conditions."),
      ] },
      { id: "3.3.15", title: "Nuclear magnetic resonance spectroscopy", points: [
        P("3.3.15", "Nuclear magnetic resonance spectroscopy", "Interpret proton and carbon-13 NMR spectra to work out the structure of organic molecules."),
      ] },
      { id: "3.3.16", title: "Chromatography", points: [
        P("3.3.16", "Chromatography", "Describe thin-layer, column and gas chromatography, and how retention time and Rf values identify substances."),
      ] },
    ] },
  ],
};
