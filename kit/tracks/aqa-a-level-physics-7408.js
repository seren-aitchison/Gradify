// AQA A level Physics (7408): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own (kit/curriculum/specs/aqa-a-level-physics.json, refs 3.1–3.13: 3.9–3.13 are
// the options, of which a student takes one). Lessons come from kit/courses/physics/reqs.js, never copied.
export default {
  id: "aqa-a-level-physics-7408",
  course: "physics",
  framework: "aqa-a-level-physics",
  spec: "aqa-a-level-physics-7408",
  group: "a-level", board: "AQA", code: "7408", level: "A level",
  title: "AQA A level Physics (7408)",
  short: "AQA A level Physics",
  sub: "A level Physics as AQA examines it: the core content, then one option topic.",
  topics: [
    { ref: "3.1", title: "Measurements and their errors", sub: "Units, uncertainty and estimation" },
    { ref: "3.2", title: "Particles and radiation", sub: "Particles, quarks and quantum phenomena" },
    { ref: "3.3", title: "Waves", sub: "Stationary waves, interference and refraction" },
    { ref: "3.4", title: "Mechanics and materials", sub: "Motion, momentum, energy and materials" },
    { ref: "3.5", title: "Electricity", sub: "Circuits, resistivity and internal resistance" },
    { ref: "3.6", title: "Further mechanics and thermal physics", sub: "Circular motion, SHM and gases" },
    { ref: "3.7", title: "Fields and their consequences", sub: "Gravity, electric and magnetic fields, capacitors" },
    { ref: "3.8", title: "Nuclear physics", sub: "Radioactivity, nuclear energy and fission" },
    { ref: "3.9", title: "Astrophysics", sub: "Option: telescopes, stars and cosmology" },
    { ref: "3.10", title: "Medical physics", sub: "Option: the eye, ear, heart and imaging" },
    { ref: "3.11", title: "Engineering physics", sub: "Option: rotation and thermodynamics" },
    { ref: "3.12", title: "Turning points in physics", sub: "Option: electrons, light and relativity" },
    { ref: "3.13", title: "Electronics", sub: "Option: components, amplifiers and communication" },
  ],
};
