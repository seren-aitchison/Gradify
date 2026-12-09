// AQA GCSE Physics (8463): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own eight (kit/curriculum/specs/aqa-gcse-physics.json, refs 4.1–4.8); the
// one-line descriptions are Gradify's. Which lessons sit in each topic comes from the requirement links of physics's
// existing lessons (kit/courses/physics/reqs.js), so the track rearranges the course and never copies a lesson.
export default {
  id: "aqa-gcse-physics-8463",
  course: "physics",
  framework: "aqa-gcse-physics",   // requirement ids in kit/courses/physics/reqs.js (kit/curriculum/uk.js)
  spec: "aqa-gcse-physics-8463",   // the catalogue entry (kit/curriculum/catalogue/)
  group: "gcse", board: "AQA", code: "8463", level: "GCSE",
  title: "AQA GCSE Physics (8463)",
  short: "AQA GCSE Physics",
  sub: "The separate-science GCSE Physics, as AQA examines it: two papers, Foundation or Higher tier.",
  topics: [
    { ref: "4.1", title: "Energy", sub: "Stores, transfers, efficiency and resources" },
    { ref: "4.2", title: "Electricity", sub: "Circuits, mains electricity and static" },
    { ref: "4.3", title: "Particle model of matter", sub: "Density, changes of state and gas pressure" },
    { ref: "4.4", title: "Atomic structure", sub: "The atom, radioactivity, fission and fusion" },
    { ref: "4.5", title: "Forces", sub: "Forces, motion, pressure and momentum" },
    { ref: "4.6", title: "Waves", sub: "Wave properties, light and the EM spectrum" },
    { ref: "4.7", title: "Magnetism and electromagnetism", sub: "Fields, motors, generators and transformers" },
    { ref: "4.8", title: "Space physics", sub: "Stars, orbits and the expanding universe" },
  ],
};
