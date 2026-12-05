// AQA GCSE Biology (8461): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own seven (kit/curriculum/specs/aqa-gcse-biology.json, refs 4.1–4.7); the
// one-line descriptions are Gradify's. Which lessons sit in each topic isn't listed here: it comes from the lessons
// themselves (their REQ: lines, recorded at publish in the course's published.js), so a new GCSE lesson joins the
// right topic by itself and a lesson is never copied into a track.
export default {
  id: "aqa-gcse-biology-8461",
  course: "biology",
  framework: "aqa-gcse-biology",   // requirement ids in lessons' REQ: lines (kit/curriculum/uk.js)
  spec: "aqa-gcse-biology-8461",   // Specification Mastery (kit/specs/) and the catalogue entry (kit/curriculum/catalogue/)
  group: "gcse", board: "AQA", code: "8461", level: "GCSE",
  title: "AQA GCSE Biology (8461)",
  short: "AQA GCSE Biology",
  sub: "The separate-science GCSE Biology, as AQA examines it: two papers, Foundation or Higher tier.",
  topics: [
    { ref: "4.1", title: "Cell biology", sub: "Cell structure, transport and division" },
    { ref: "4.2", title: "Organisation", sub: "Digestive system, heart and plant tissues" },
    { ref: "4.3", title: "Infection and response", sub: "Pathogens, immunity and medicines" },
    { ref: "4.4", title: "Bioenergetics", sub: "Photosynthesis and respiration" },
    { ref: "4.5", title: "Homeostasis and response", sub: "Nervous and hormonal coordination" },
    { ref: "4.6", title: "Inheritance, variation and evolution", sub: "Genetics, evolution and selection" },
    { ref: "4.7", title: "Ecology", sub: "Ecosystems, cycles and biodiversity" },
  ],
};
