// Gradify's illustrations for open space: three of the lesson-style figures on white sheets, fanned like a desk.
import { diagram, lined } from "./subject-motifs.js";

const SETS = { home: ["biology", "maths", "physics"], exams: ["history", "maths", "chemistry"], homework: ["literature", "geography", "economics"],
  timetable: ["music", "sport", "maths"], sleep: ["health", "psychology", "biology"], "next-steps": ["law", "engineering", "business"] };
export const illustration = (name = "home") => {
  const [a, b, c] = SETS[name] || SETS.home;
  return `<div class="ill" aria-hidden="true"><i>${diagram(a)}</i><i>${diagram(b)}</i><i>${diagram(c)}</i></div>`;
};
export const page = () => `<div class="ill one" aria-hidden="true"><i>${lined()}</i></div>`;
