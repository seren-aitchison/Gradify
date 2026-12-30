// The site colour behind a course: the site whose folder holds its lessons (kit/learning/learner-data.js, kit/core/sites.js).
import { readFileSync } from "node:fs";
import { COURSES } from "../../kit/learning/learner-data.js";
const sites = readFileSync(new URL("../../kit/core/sites.js", import.meta.url), "utf8");
const colours = Object.fromEntries([...sites.matchAll(/n: "([A-Za-z]+Gradify)"[^}]*?c: "([0-9a-f]{6})"/g)].map((m) => [m[1].toLowerCase(), m[2]]));
// subjects with exam questions but no lessons yet take the colour of the site named for them
const UNTAUGHT = { geography: "geographygradify", economics: "econgradify" };
export const SITES_BY_COURSE = (course) => colours[COURSES[course]?.split("/")[1] || UNTAUGHT[course]];
