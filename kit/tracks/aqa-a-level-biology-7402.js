// AQA A level Biology (7402): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own (kit/curriculum/specs/aqa-a-level-biology.json, refs 3.1 to 3.8). Lessons come from the course's published
// lessons' requirement links (kit/courses/biology/published.js), never copied into the track. Each topic's one-line description is Gradify's own.
export default {
  id: "aqa-a-level-biology-7402",
  course: "biology",
  framework: "aqa-a-level-biology",
  spec: "aqa-a-level-biology-7402",
  group: "a-level", board: "AQA", code: "7402", level: "A level",
  title: "AQA A level Biology (7402)",
  short: "AQA A level Biology",
  sub: "A level Biology as AQA examines it, built from the course's lessons.",
  topics: [
    { ref: "3.1", title: "Biological molecules", sub: "Carbohydrates, lipids, proteins, nucleic acids and enzymes" },
    { ref: "3.2", title: "Cells", sub: "Cell structure, membranes, division and the immune system" },
    { ref: "3.3", title: "Organisms exchange substances with their environment", sub: "Gas exchange, digestion, mass transport and the heart" },
    { ref: "3.4", title: "Genetic information, variation and relationships between organisms", sub: "DNA, genes, variation, diversity and classification" },
    { ref: "3.5", title: "Energy transfers in and between organisms (A-level only)", sub: "Photosynthesis, respiration and nutrient cycles" },
    { ref: "3.6", title: "Organisms respond to changes in their internal and external environments", sub: "Stimuli, nervous and hormonal coordination and homeostasis" },
    { ref: "3.7", title: "Genetics, populations, evolution and ecosystems (A- level only)", sub: "Inheritance, populations, evolution and ecosystems" },
    { ref: "3.8", title: "The control of gene expression", sub: "Gene mutation, regulation and genome technologies" },
  ],
};
