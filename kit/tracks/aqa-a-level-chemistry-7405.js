// AQA A level Chemistry (7405): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own (kit/curriculum/specs/aqa-a-level-chemistry.json, refs 3.1 to 3.3). Lessons come from the course's published
// lessons' requirement links (kit/courses/chemistry/published.js), never copied into the track. Each topic's one-line description is Gradify's own.
export default {
  id: "aqa-a-level-chemistry-7405",
  course: "chemistry",
  framework: "aqa-a-level-chemistry",
  spec: "aqa-a-level-chemistry-7405",
  group: "a-level", board: "AQA", code: "7405", level: "A level",
  title: "AQA A level Chemistry (7405)",
  short: "AQA A level Chemistry",
  sub: "A level Chemistry as AQA examines it: physical, inorganic and organic chemistry.",
  topics: [
    { ref: "3.1", title: "Physical chemistry", sub: "Energetics, kinetics, equilibria, acids and electrochemistry" },
    { ref: "3.2", title: "Inorganic chemistry", sub: "Periodicity, the s, p and d blocks and reactions of ions" },
    { ref: "3.3", title: "Organic chemistry", sub: "Organic compounds, mechanisms, synthesis and analysis" },
  ],
};
