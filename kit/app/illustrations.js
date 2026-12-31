// Gradify's illustrations for open space: three of the lesson-style figures on white sheets, fanned like a desk.
import { diagram, lined } from "./subject-motifs.js";

const SETS = { home: ["biology", "maths", "physics"], exams: ["history", "maths", "chemistry"], homework: ["literature", "geography", "economics"],
  timetable: ["music", "sport", "maths"], sleep: ["health", "psychology", "biology"], "next-steps": ["law", "engineering", "business"] };
export const illustration = (name = "home") => {
  const [a, b, c] = SETS[name] || SETS.home;
  return `<div class="ill" aria-hidden="true"><i>${diagram(a)}</i><i>${diagram(b)}</i><i>${diagram(c)}</i></div>`;
};
export const page = () => `<div class="ill one" aria-hidden="true"><i>${lined()}</i></div>`;

/** The desk, across the top of Your Gradify: a window, a lamp, books and a page of working, in one fine line. */
export const desk = () => `<svg class="ill-desk" viewBox="0 0 360 150" role="img" aria-label="A desk with a lamp, books and a page of working">
  <rect width="360" height="150" fill="#1c1e26"/>
  <g fill="none" stroke="#d9d4c7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M208 122V60a40 40 0 0 1 80 0v62M248 20v102M208 76h80" opacity=".5"/><path d="M272 34a10 10 0 1 0 9 14 8 8 0 0 1-9-14Z"/>
    <path d="M14 122h332"/>
    <path d="M42 122h30M57 122 40 82l30-36M66 38l28 12-6 13-28-13Z"/><circle cx="40" cy="82" r="2.5"/><path d="M62 56 44 122M88 66l34 56" opacity=".3" stroke-dasharray="2 5"/>
    <path d="M292 122v-13h50v13M297 109V97h40v12M290 97V86h44v11M300 115h24M304 103h18M298 92h22"/>
    <path d="m112 122 10-28h70l-8 28M132 114V99M132 114h24M135 101c6 16 13 13 20-2M164 101h18M162 107h18M160 113h16"/>
    <path d="m190 118 26-30 5 4-26 30-7 2Z"/>
    <path d="M228 122v-17h18v17M246 109c9 0 9 9 0 9M233 98c-3-5 3-6 0-11M241 98c-3-5 3-6 0-11"/>
  </g>
</svg>`;
