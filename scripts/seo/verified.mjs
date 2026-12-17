// getgradify.com/verified/: the honest state of Gradify's Verified pipeline, course by course, and a waitlist per subject.
// A course is Verified only when a qualified reviewer has signed off every one of its units (the `signoff` field of
// each unit's QA record in kit/courses/<slug>/course.js, docs/CURRICULUM_QA.md). Every number on the page is counted
// from those records and the curriculum maps at build time, so the page can't claim more than the files show.
// No target date is published here: that's a founder decision (docs/STRATEGY-BUILD-PLAN.md, D5).
import { readFile, readdir } from "node:fs/promises";
import { esc, related } from "./shell.mjs";
import { coverageOf, STATUS } from "../../kit/curriculum/coverage.js";

const root = new URL("../../", import.meta.url);
const json = async (p) => JSON.parse(await readFile(new URL(p, root), "utf8"));
const MAPS = { biology: ["aqa-gcse-biology", "aqa-a-level-biology"], chemistry: ["aqa-gcse-chemistry"] };
const STEPS = [
  ["Written", "Every lesson has notes, worked examples and questions."],
  ["Specification-mapped", "Each lesson is matched to the specification points it teaches."],
  ["Reviewed", "Each unit is checked against Gradify's curriculum standard, and the findings are fixed."],
  ["Expert sign-off", "A qualified teacher or practitioner in the subject signs off each unit. Only then is the course Verified."],
];

export async function verifiedRows() {
  const cat = await json("kit/api/v1/catalogue.json"), live = new Map(cat.courses.filter((c) => ["live", "beta"].includes(c.status) && c.page?.startsWith("/")).map((c) => [c.slug, c]));
  const rows = [];
  for (const slug of (await readdir(new URL("kit/courses/", root))).sort()) {
    if (!live.has(slug)) continue;
    let c; try { c = (await import(new URL(`kit/courses/${slug}/course.js`, root))).default; } catch { continue; }
    const units = c.units.length, qa = c.qa ? Object.values(c.qa) : [];
    const lessons = c.units.reduce((a, u) => a + u.lessons.length, 0);
    const written = c.units.filter((u) => !c.written || c.written.includes(u.id)).reduce((a, u) => a + u.lessons.length, 0);
    let mapped = 0, points = 0;
    for (const m of MAPS[slug] || []) {
      try { const l = Object.values((await json(`kit/curriculum/maps/${m}.json`)).links); points += l.length; mapped += l.filter((x) => ["ai-confirmed", "confirmed"].includes(x.status) && (x.lessons || []).length).length; } catch { /* no map yet */ }
    }
    const reviewed = qa.filter((r) => r.reviewed).length, signed = qa.filter((r) => r.signoff).length;
    const cov = coverageOf(slug).serves.map((s) => s.status);
    rows.push({ slug, name: c.name, page: live.get(slug).page, units, lessons, written, mapped, points, reviewed, signed, verified: units > 0 && signed === units, spec: cov.includes("mapped") || points > 0 });
  }
  return rows;
}

const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
const step = (n, d, label) => `<td data-label="${esc(label)}"><b>${n.toLocaleString("en-GB")}</b> / ${d.toLocaleString("en-GB")}<span class="vbar" aria-hidden="true"><i style="width:${pct(n, d)}%"></i></span></td>`;

export async function verifiedPages() {
  const rows = await verifiedRows();
  const done = rows.filter((r) => r.verified).length, signedUnits = rows.reduce((a, r) => a + r.signed, 0), units = rows.reduce((a, r) => a + r.units, 0);
  const reviewedUnits = rows.reduce((a, r) => a + r.reviewed, 0);
  const options = rows.map((r) => `<option value="${esc(r.name)}">${esc(r.name)}</option>`).join("");
  return [{
    path: "verified/index.html", ogType: "website", updated: "2026-12-08",
    title: "Gradify Verified: Which Courses an Expert Has Signed Off",
    description: `How a Gradify course becomes Verified, and where every course is now: ${done} Verified so far, with ${signedUnits} of ${units} units signed off by an expert.`,
    crumbs: [["About", "about.html"], ["Verified", "verified/"]],
    schema: [{ "@type": "WebPage", name: "Gradify Verified", publisher: { "@id": "https://getgradify.com/#org" } }],
    body: `<h1>Gradify Verified</h1><p class="answer"><b>${done === 0 ? "No Gradify course is Verified yet." : `${done} Gradify course${done === 1 ? " is" : "s are"} Verified.`}</b> A course is Verified when a qualified expert in the subject has signed off every unit. So far ${signedUnits} of ${units} units have that sign-off. Every number here is counted from our course files each time the site is built, so it's never ahead of the truth.</p>
    <p class="checked-line"><b>Checked against the evidence.</b> Until a course is Verified it carries a draft notice, and we say exactly what has and hasn't been checked. ${esc(STATUS.verified.line)}</p>
    <h2>The four steps</h2><ol class="vsteps">${STEPS.map(([h, p]) => `<li><b>${esc(h)}.</b> ${esc(p)}</li>`).join("")}</ol>
    <h2>Where every course is now</h2>
    <p>${reviewedUnits} of ${units} units have been through the curriculum review. Specification mapping is counted only for courses with a published mapping.</p>
    <div class="table-scroll"><table class="vtable"><thead><tr><th scope="col">Course</th><th scope="col">Lessons written</th><th scope="col">Spec points mapped</th><th scope="col">Units reviewed</th><th scope="col">Units signed off</th></tr></thead><tbody>
    ${rows.map((r) => `<tr><th scope="row"><a href="${esc(r.page)}">${esc(r.name)}</a>${r.verified ? ' <span class="vbadge">Verified</span>' : ""}</th>${step(r.written, r.lessons, "Lessons written")}${r.points ? step(r.mapped, r.points, "Spec points mapped") : '<td data-label="Spec points mapped">–</td>'}${step(r.reviewed, r.units, "Units reviewed")}${step(r.signed, r.units, "Units signed off")}</tr>`).join("")}
    </tbody></table></div>
    <form class="optin" data-verified-join>
      <h2>Tell me when my subject is Verified</h2>
      <p>One email when the course you pick is signed off, nothing else. If you teach or practise the subject and could review a unit, say so: reviewers are what move a course to Verified.</p>
      <div class="optin-row"><label class="sr-only" for="v-subject">Subject</label><select id="v-subject" name="subject" required><option value="">Choose a subject</option>${options}</select>
      <label class="sr-only" for="v-role">I am</label><select id="v-role" name="role"><option value="student">I'm a student</option><option value="teacher">I'm a teacher</option><option value="reviewer">I could review a unit</option></select></div>
      <div class="optin-row"><label class="sr-only" for="v-email">Email address</label><input id="v-email" type="email" name="email" autocomplete="email" required placeholder="you@school.ac.uk"><button type="submit" class="btn btn-primary lg"><span>Join the list</span></button></div>
      <p class="optin-msg" role="status" aria-live="polite"></p>
    </form>
    ${related("How we check", [["quality.html", "Quality and coverage", "the audit behind every lesson"], ["about.html", "About Gradify", "who builds it"], ["tools/check-a-flashcard/", "Check a flashcard", "the check every card goes through"]])}`,
  }];
}
