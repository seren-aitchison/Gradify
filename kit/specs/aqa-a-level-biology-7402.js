// AQA A level Biology (7402), mapped onto SciGradify Biology's lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.5). The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// Marked here: only what the headings say is A-level only (not in AS): topics 3.5 and 3.7 and group 3.8.2. The headings of the other
// topics do not say, and some of them (the rest of 3.8, for example) may also be A-level only, so no AS option is offered and no
// point is hidden. Add the flags when someone has checked the specification.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-a-level-biology.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-biology-7402.links.js";
const P = (id, title, text, { sep = false } = {}) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [sep && "sep"].filter(Boolean) };
};

export default {
  id: "aqa-a-level-biology-7402",
  framework: "aqa-a-level-biology",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Biology", code: "7402",
  title: "AQA A level Biology (7402)",
  course: "biology",
  url: "https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification",
  version: "Headings as known to Gradify (first teaching 2015)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2015)" },
  flags: {
    sep: { short: "A-level only", name: "In A level, not AS" },
  },
  options: [],
  topics: [
    { id: "3.1", title: "Biological molecules", groups: [
      { id: "3.1.1", title: "Monomers and polymers", points: [
        P("3.1.1", "Monomers and polymers", "Describe monomers and polymers, and the condensation and hydrolysis reactions that join and break them."),
      ] },
      { id: "3.1.2", title: "Carbohydrates", points: [
        P("3.1.2", "Carbohydrates", "Describe monosaccharides, disaccharides and polysaccharides, how they are built and tested for, and how structure relates to function (starch, glycogen, cellulose)."),
      ] },
      { id: "3.1.3", title: "Lipids", points: [
        P("3.1.3", "Lipids", "Describe the structure of triglycerides and phospholipids, how they differ, and how structure relates to function; describe the emulsion test."),
      ] },
      { id: "3.1.4", title: "Proteins", points: [
        P("3.1.4.1", "General properties of proteins", "Describe the structure of amino acids and proteins at primary, secondary, tertiary and quaternary levels, and the biuret test."),
        P("3.1.4.2", "Many proteins are enzymes", "Explain how enzymes lower activation energy, the induced-fit model, the factors that affect rate, and inhibition."),
      ] },
      { id: "3.1.5", title: "Nucleic acids are important information-carrying molecules", points: [
        P("3.1.5.1", "Structure of DNA and RNA", "Describe the structure of DNA, RNA and ATP-related nucleotides and how DNA and RNA differ."),
        P("3.1.5.2", "DNA replication", "Explain semi-conservative DNA replication and why it ensures genetic continuity between generations of cells."),
      ] },
      { id: "3.1.6", title: "ATP", points: [
        P("3.1.6", "ATP", "Describe the structure of ATP, how it is made and broken down, and why it is a useful energy source in cells."),
      ] },
      { id: "3.1.7", title: "Water", points: [
        P("3.1.7", "Water", "Explain how the properties of water relate to its roles in living organisms."),
      ] },
      { id: "3.1.8", title: "Inorganic ions", points: [
        P("3.1.8", "Inorganic ions", "Describe the roles of inorganic ions in cells and organisms, with examples."),
      ] },
    ] },
    { id: "3.2", title: "Cells", groups: [
      { id: "3.2.1", title: "Cell structure", points: [
        P("3.2.1.1", "Structure of eukaryotic cells", "Describe the structure and function of the parts of eukaryotic cells and how cells are specialised and organised into tissues and organs."),
        P("3.2.1.2", "Structure of prokaryotic cells and of viruses", "Describe the structure of prokaryotic cells and viruses and how they differ from eukaryotic cells."),
        P("3.2.1.3", "Methods of studying cells", "Compare optical, transmission and scanning electron microscopes, use magnification calculations, and describe cell fractionation and ultracentrifugation."),
      ] },
      { id: "3.2.2", title: "All cells arise from other cells", points: [
        P("3.2.2", "All cells arise from other cells", "Describe the cell cycle, mitosis and binary fission, and how uncontrolled division causes cancer; investigate mitosis with a root tip squash."),
      ] },
      { id: "3.2.3", title: "Transport across cell membranes", points: [
        P("3.2.3", "Transport across cell membranes", "Describe the structure of cell membranes and how substances cross them by diffusion, facilitated diffusion, osmosis, active transport and co-transport."),
      ] },
      { id: "3.2.4", title: "Cell recognition and the immune system", points: [
        P("3.2.4", "Cell recognition and the immune system", "Describe how the immune system recognises and responds to pathogens, antibodies, vaccination, and the use of monoclonal antibodies and HIV."),
      ] },
    ] },
    { id: "3.3", title: "Organisms exchange substances with their environment", groups: [
      { id: "3.3.1", title: "Surface area to volume ratio", points: [
        P("3.3.1", "Surface area to volume ratio", "Explain how surface area to volume ratio affects exchange and how organisms are adapted to it."),
      ] },
      { id: "3.3.2", title: "Gas exchange", points: [
        P("3.3.2", "Gas exchange", "Describe gas exchange in single-celled organisms, insects, fish and plants, and in the human lungs, including the effects of lung disease."),
      ] },
      { id: "3.3.3", title: "Digestion and absorption", points: [
        P("3.3.3", "Digestion and absorption", "Describe the digestion of carbohydrates, lipids and proteins and how the products are absorbed."),
      ] },
      { id: "3.3.4", title: "Mass transport", points: [
        P("3.3.4.1", "Mass transport in animals", "Describe the circulatory system, the heart, and how haemoglobin carries oxygen, including the dissociation curve and tissue fluid formation."),
        P("3.3.4.2", "Mass transport in plants", "Describe the structure of xylem and phloem and how water and organic substances are transported, with the cohesion-tension and mass flow models."),
      ] },
    ] },
    { id: "3.4", title: "Genetic information, variation and relationships between organisms", groups: [
      { id: "3.4.1", title: "DNA, genes and chromosomes", points: [
        P("3.4.1", "DNA, genes and chromosomes", "Describe the structure and organisation of DNA, genes and chromosomes in eukaryotes and prokaryotes."),
      ] },
      { id: "3.4.2", title: "DNA and protein synthesis", points: [
        P("3.4.2", "DNA and protein synthesis", "Explain how DNA codes for proteins through transcription and translation, including the genetic code and the roles of mRNA and tRNA."),
      ] },
      { id: "3.4.3", title: "Genetic diversity can arise as a result of mutation or during meiosis", points: [
        P("3.4.3", "Genetic diversity can arise as a result of mutation or during meiosis", "Describe how gene mutations and meiosis produce genetic diversity."),
      ] },
      { id: "3.4.4", title: "Genetic diversity and adaptation", points: [
        P("3.4.4", "Genetic diversity and adaptation", "Explain how genetic diversity and natural selection lead to adaptation, with examples such as antibiotic resistance."),
      ] },
      { id: "3.4.5", title: "Species and taxonomy", points: [
        P("3.4.5", "Species and taxonomy", "Describe the classification of organisms, the binomial system and the use of DNA comparisons in taxonomy."),
      ] },
      { id: "3.4.6", title: "Biodiversity within a community", points: [
        P("3.4.6", "Biodiversity within a community", "Describe how biodiversity is measured, including the index of diversity, and the factors that affect it."),
      ] },
      { id: "3.4.7", title: "Investigating diversity", points: [
        P("3.4.7", "Investigating diversity", "Describe how to investigate genetic diversity and variation, and how to use statistical tests on the data."),
      ] },
    ] },
    { id: "3.5", title: "Energy transfers in and between organisms", groups: [
      { id: "3.5.1", title: "Photosynthesis", points: [
        P("3.5.1", "Photosynthesis", "Describe photosynthesis, the light-dependent and light-independent reactions, and the factors limiting its rate.", { sep: true }),
      ] },
      { id: "3.5.2", title: "Respiration", points: [
        P("3.5.2", "Respiration", "Describe aerobic and anaerobic respiration: glycolysis, the link reaction, the Krebs cycle and oxidative phosphorylation.", { sep: true }),
      ] },
      { id: "3.5.3", title: "Energy and ecosystems", points: [
        P("3.5.3", "Energy and ecosystems", "Describe energy flow, productivity and efficiency in ecosystems, and how farming practices change them.", { sep: true }),
      ] },
      { id: "3.5.4", title: "Nutrient cycles", points: [
        P("3.5.4", "Nutrient cycles", "Describe the carbon and nitrogen cycles and the roles of microorganisms, and how fertilisers affect ecosystems.", { sep: true }),
      ] },
    ] },
    { id: "3.6", title: "Organisms respond to changes in their internal and external environments", groups: [
      { id: "3.6.1", title: "Stimuli, both internal and external, are detected and lead to a response", points: [
        P("3.6.1.1", "Survival and response", "Describe how organisms respond to stimuli, including plant growth factors, taxes and kineses."),
        P("3.6.1.2", "Receptors", "Describe how receptors work, including the Pacinian corpuscle and the rods and cones of the eye."),
        P("3.6.1.3", "Control of heart rate", "Describe how the heart rate is controlled by the nervous system and by chemical changes."),
      ] },
      { id: "3.6.2", title: "Nervous coordination", points: [
        P("3.6.2.1", "Nerve impulses", "Describe the structure of a neurone, the resting potential, action potentials and how impulses are conducted."),
        P("3.6.2.2", "Synaptic transmission", "Describe how synapses transmit impulses, summation and inhibition at synapses, and how drugs affect synapses."),
      ] },
      { id: "3.6.3", title: "Skeletal muscles are stimulated to contract by nerves and act as effectors", points: [
        P("3.6.3", "Skeletal muscles are stimulated to contract by nerves and act as effectors", "Describe the structure of skeletal muscle and the roles of actin, myosin, calcium ions, ATP and phosphocreatine in contraction."),
      ] },
      { id: "3.6.4", title: "Homeostasis is the maintenance of a stable internal environment", points: [
        P("3.6.4.1", "Principles of homeostasis and negative feedback", "Describe homeostasis, negative feedback, and why control of internal conditions matters."),
        P("3.6.4.2", "Control of blood glucose concentration", "Describe how blood glucose is controlled by insulin and glucagon, and the causes and management of diabetes."),
        P("3.6.4.3", "Control of blood water potential", "Describe how the kidney controls blood water potential, including the nephron, osmoregulation and the role of ADH."),
      ] },
    ] },
    { id: "3.7", title: "Genetics, populations, evolution and ecosystems", groups: [
      { id: "3.7.1", title: "Inheritance", points: [
        P("3.7.1", "Inheritance", "Describe genetic crosses, including monohybrid, dihybrid, co-dominance, sex linkage and epistasis, and use the chi-squared test.", { sep: true }),
      ] },
      { id: "3.7.2", title: "Populations", points: [
        P("3.7.2", "Populations", "Use the Hardy-Weinberg principle to calculate allele and genotype frequencies and describe how populations change.", { sep: true }),
      ] },
      { id: "3.7.3", title: "Evolution may lead to speciation", points: [
        P("3.7.3", "Evolution may lead to speciation", "Describe how natural selection, isolation and genetic drift can lead to speciation.", { sep: true }),
      ] },
      { id: "3.7.4", title: "Populations in ecosystems", points: [
        P("3.7.4", "Populations in ecosystems", "Describe populations in ecosystems: abundance, distribution, competition, succession, and how to investigate them with sampling and the use of statistics.", { sep: true }),
      ] },
    ] },
    { id: "3.8", title: "The control of gene expression", groups: [
      { id: "3.8.1", title: "Alteration of the sequence of bases in DNA can alter the structure of proteins", points: [
        P("3.8.1", "Alteration of the sequence of bases in DNA can alter the structure of proteins", "Describe how gene mutations, such as substitution and deletion, can change the structure and function of proteins."),
      ] },
      { id: "3.8.2", title: "Gene expression is controlled by a number of features", points: [
        P("3.8.2.1", "Most of a cell’s DNA is not translated", "Explain that most DNA in a eukaryotic cell is not translated, and describe introns, non-coding sequences and their roles.", { sep: true }),
        P("3.8.2.2", "Regulation of transcription and translation", "Describe how transcription factors, oestrogen and RNA interference regulate gene expression.", { sep: true }),
        P("3.8.2.3", "Gene expression and cancer", "Describe how epigenetic changes and mutations in gene expression contribute to the development of tumours, and how treatments target them.", { sep: true }),
      ] },
      { id: "3.8.3", title: "Using genome projects", points: [
        P("3.8.3", "Using genome projects", "Describe how genome projects allow the sequencing of DNA and the comparison of genomes, and the use of simpler organisms and proteomics."),
      ] },
      { id: "3.8.4", title: "Gene technologies allow the study and alteration of gene function allowing a better understanding of organism function and the design of new industrial and medical processes", points: [
        P("3.8.4.1", "Recombinant DNA technology", "Describe how recombinant DNA technology produces transformed organisms, including the use of vectors, and the ethical, financial and social issues."),
        P("3.8.4.2", "Differences in DNA between individuals of the same species can be exploited for identification and diagnosis of heritable conditions", "Describe how DNA probes, DNA hybridisation and the polymerase chain reaction are used to identify and diagnose heritable conditions."),
        P("3.8.4.3", "Genetic fingerprinting", "Describe genetic fingerprinting using gel electrophoresis and VNTRs, and its uses in forensics and medicine."),
      ] },
    ] },
  ],
};
