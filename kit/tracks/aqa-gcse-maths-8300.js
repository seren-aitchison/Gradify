// AQA GCSE Mathematics (8300): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own six (kit/curriculum/specs/aqa-gcse-maths.json, 3.1–3.6). Lessons come from
// the requirement links of maths's existing lessons (kit/courses/maths/reqs.js), never copied into the track.
export default {
  id: "aqa-gcse-maths-8300",
  course: "maths",
  framework: "aqa-gcse-maths",
  spec: "aqa-gcse-mathematics-8300",
  group: "gcse", board: "AQA", code: "8300", level: "GCSE",
  title: "AQA GCSE Mathematics (8300)",
  short: "AQA GCSE Maths",
  sub: "GCSE Mathematics as AQA examines it: three papers, Foundation or Higher tier.",
  topics: [
    { ref: "3.1", title: "Number", sub: "Integers, fractions, powers and accuracy" },
    { ref: "3.2", title: "Algebra", sub: "Expressions, graphs, equations and sequences" },
    { ref: "3.3", title: "Ratio, proportion and rates of change", sub: "Ratio, percentages and proportion" },
    { ref: "3.4", title: "Geometry and measures", sub: "Shapes, mensuration, trigonometry and vectors" },
    { ref: "3.5", title: "Probability", sub: "Outcomes, tree diagrams and conditional probability" },
    { ref: "3.6", title: "Statistics", sub: "Sampling, charts, averages and correlation" },
  ],
};
