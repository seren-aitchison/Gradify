// Which question banks there are, and each one's written papers (dates and names as in data/exams/aqa-2027.json,
// checked by tests/exam-bank.test.mjs).
export const BANKS = [
  { id: "gcse-maths", level: "GCSE", subject: "Maths", spec: "AQA 8300", papers: [["Paper 1 (non-calculator)", "2027-05-14"], ["Paper 2", "2027-05-27"], ["Paper 3", "2027-06-14"]], load: () => import("./gcse-maths.js") },
  { id: "gcse-physics", level: "GCSE", subject: "Physics", spec: "AQA 8463", papers: [], load: () => import("./gcse-physics.js") },
  { id: "a-level-maths", level: "A-level", subject: "Maths", spec: "AQA 7357", papers: [["Paper 1", "2027-05-26"], ["Paper 2", "2027-06-09"], ["Paper 3", "2027-06-16"]], load: () => import("./a-level-maths.js") },
  { id: "a-level-physics", level: "A-level", subject: "Physics", spec: "AQA 7408", papers: [["Paper 1", "2027-05-21"], ["Paper 2", "2027-05-27"], ["Paper 3", "2027-06-08"]], load: () => import("./a-level-physics.js") },
];
