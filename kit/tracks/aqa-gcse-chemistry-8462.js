// AQA GCSE Chemistry (8462): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own (kit/curriculum/specs/aqa-gcse-chemistry.json, refs 4.1 to 4.10). Lessons come from the course's published
// lessons' requirement links (kit/courses/chemistry/published.js), never copied into the track. Each topic's one-line description is Gradify's own.
export default {
  id: "aqa-gcse-chemistry-8462",
  course: "chemistry",
  framework: "aqa-gcse-chemistry",
  spec: "aqa-gcse-chemistry-8462",
  group: "gcse", board: "AQA", code: "8462", level: "GCSE",
  title: "AQA GCSE Chemistry (8462)",
  short: "AQA GCSE Chemistry",
  sub: "GCSE Chemistry as AQA examines it, built from the course's lessons.",
  topics: [
    { ref: "4.1", title: "Atomic structure and the periodic table", sub: "Atoms, the periodic table and the groups" },
    { ref: "4.2", title: "Bonding, structure, and the properties of matter", sub: "Bonding, structure and the properties of matter" },
    { ref: "4.3", title: "Quantitative chemistry", sub: "Moles, formulae and calculations" },
    { ref: "4.4", title: "Chemical changes", sub: "Reactivity, acids, salts and electrolysis" },
    { ref: "4.5", title: "Energy changes", sub: "Exothermic and endothermic reactions" },
    { ref: "4.6", title: "The rate and extent of chemical change", sub: "Rates, equilibrium and reversible reactions" },
    { ref: "4.7", title: "Organic chemistry", sub: "Hydrocarbons, polymers and organic compounds" },
    { ref: "4.8", title: "Chemical analysis", sub: "Tests for gases, ions and pure substances" },
    { ref: "4.9", title: "Chemistry of the atmosphere", sub: "The atmosphere and climate change" },
    { ref: "4.10", title: "Using resources", sub: "Water, resources, recycling and life cycles" },
  ],
};
