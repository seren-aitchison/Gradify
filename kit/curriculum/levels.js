// The levels a student picks between first ("What are you studying?", kit/ui/study-picker.js), in that order.
// Each workbook qualification belongs to one (kit/curriculum/catalogue.js QUALS[].level). Small on purpose: the home
// page draws the first step from this alone and loads the full catalogue only when a level is chosen.
export const LEVELS = [
  { key: "gcse", name: "GCSE", sub: "Years 10–11, age 14–16" },
  { key: "a-level", name: "A level", sub: "AS and A level, age 16–18" },
  { key: "scotland", name: "Scottish qualifications", sub: "National 2 to Advanced Higher" },
  { key: "international", name: "International", sub: "IGCSE, O Level, IB, International A level" },
  { key: "vocational", name: "Vocational and technical", sub: "BTEC, T Level, Cambridge Nationals, V Level" },
  { key: "university", name: "University", sub: "Degree subject benchmarks" },
  { key: "professional", name: "Professional exams", sub: "SQE, MLA, NMC, GDC, GPhC, RCVS" },
  { key: "school", name: "School curriculum", sub: "National curricula, ages 3–16" },
];
