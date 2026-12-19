// A hand-written title over 60 characters isn't shown as written: fitTitle (scripts/seo/shell.mjs) shortens it, and
// past the " · Gradify" suffix that means cutting at the colon, so search showed "How to Write a Dissertation" for
// "How to Write a Dissertation: Structure, Chapters and Word Counts". Write titles that fit, so what's written is shown.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fitTitle } from "../scripts/seo/shell.mjs";
import { ws3Pages } from "../scripts/seo/ws3.mjs";
import { tools2Pages } from "../scripts/seo/tools2.mjs";
import { toolPages, landingPages } from "../scripts/seo/tools.mjs";
import { comparePages, glossaryPages, templatePages, aboutPages } from "../scripts/seo/pages.mjs";
import { guidePages } from "../scripts/seo/guides.mjs";
import { guides2Pages } from "../scripts/seo/guides2.mjs";
import { featurePages } from "../scripts/seo/features.mjs";
import { checklistPages } from "../scripts/seo/checklists.mjs";

// fitTitle's own designed steps: drop " · Free" before the suffix, bracketed asides, then the " · Gradify" suffix
const STEPS = [(x) => x.replace(/ · Free(?= ·)/g, ""), (x) => x.replace(/ \([^)]*\)/g, ""), (x) => x.replace(/ · Gradify$/, ""), (x) => x.replace(/ \| Gradify$/, "")];
const designed = (t) => { const out = [String(t).trim()]; for (const f of STEPS) out.push(f(out.at(-1)).trim()); return out; };
test("hand-written titles fit, so search never shows one cut at a colon or mid-phrase", () => {
  const specs = [...ws3Pages(), ...tools2Pages(), ...toolPages(), ...landingPages(), ...comparePages(), ...glossaryPages(), ...templatePages(), ...aboutPages(), ...guidePages(), ...guides2Pages(), ...featurePages(), ...checklistPages()];
  assert.ok(specs.length > 100, `${specs.length} pages`);
  const cut = specs.filter((p) => p.title && !designed(p.title).includes(fitTitle(p.title))).map((p) => `${p.path}: "${p.title}" is shown as "${fitTitle(p.title)}"`);
  assert.deepEqual(cut, []);
});
