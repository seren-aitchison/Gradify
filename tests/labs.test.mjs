// The science inside the SciGradify interactives (kit/labs/): each model is checked against known values, so a
// change that breaks the chemistry or biology fails here rather than silently in a lesson.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CODE, translate, transcribeCoding } from "../kit/labs/biology/code.js";
import { simulate as hh, spikes } from "../kit/labs/biology/action-potential.js";
import { chiSquareP } from "../kit/labs/lab.js";
import { align } from "../kit/labs/biology/align.js";
import { upgma, pdist, SEQS } from "../kit/labs/biology/phylo.js";
import { simulate as heart } from "../kit/labs/biology/heart.js";
import { COMPONENTS as MEMBRANE_PARTS, fluidity } from "../kit/labs/biology/membrane.js";
import { simulate as flowSample, gateStats } from "../kit/labs/biology/gating.js";
import { GCSE_PARTS } from "../kit/labs/biology/cell.js";
import { THINGS as SIZES, standard, inUnit, ordersApart, seenWith, parseNumber, question, isRight } from "../kit/labs/biology/scale.js";
import { capillary, alveolarPO2, sat } from "../kit/labs/biology/gas.js";
import { gfr, glucose } from "../kit/labs/biology/kidney.js";
import { amplify, ct } from "../kit/labs/biology/pcr.js";
import { digest } from "../kit/labs/biology/gel.js";
import { rate, apparent } from "../kit/labs/biology/enzyme.js";
import { ELEMENTS, bySym } from "../kit/labs/chemistry/elements.js";
import { molecule, formula, stereocentres, chirality, ez } from "../kit/labs/chemistry/mol.js";
import { pH } from "../kit/labs/chemistry/acidbase.js";
import { cell } from "../kit/labs/chemistry/electrochem.js";
import { isotopes } from "../kit/labs/chemistry/spectra.js";
import { fractionAbove, halfLife } from "../kit/labs/chemistry/kinetics.js";
import { R as radial } from "../kit/labs/chemistry/orbitals.js";
import { ezAnswer, EZ as EZ_CASES } from "../kit/labs/chemistry/stereo.js";
import { parseSmiles } from "../kit/labs/chemistry/mol.js";
import { check as lewisCheck, MOLS as LEWIS } from "../kit/labs/chemistry/lewis.js";

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test("biology: the standard genetic code", () => {
  assert.equal(Object.keys(CODE).length, 64);
  assert.equal(CODE.ATG, "M"); assert.equal(CODE.TGG, "W");
  for (const s of ["TAA", "TAG", "TGA"]) assert.equal(CODE[s], "*");
  assert.equal(translate(transcribeCoding("GCCACCATGGCTTCAAAGGGAGAAGAACTGTTCACCTGGTAA")).protein, "MASKGEELFTW*");
});

test("biology: Hodgkin–Huxley threshold, refractoriness and repetitive firing", () => {
  assert.equal(spikes(hh({ stim: [{ t: 5, dur: 1, amp: 5 }] })), 0);
  assert.equal(spikes(hh({ stim: [{ t: 5, dur: 1, amp: 10 }] })), 1);
  assert.equal(spikes(hh({ stim: [{ t: 5, dur: 1, amp: 10 }, { t: 9, dur: 1, amp: 10 }] })), 1, "absolute refractory period");
  assert.ok(spikes(hh({ hold: 10 })) >= 3, "sustained current fires repeatedly");
  const peak = Math.max(...hh({ stim: [{ t: 5, dur: 1, amp: 10 }] }).map((p) => p.V)); near(peak, 40, 10, "overshoot");
});

test("biology: chi-squared critical values, alignment and UPGMA", () => {
  near(chiSquareP(3.841, 1), 0.05, 0.001, "df 1"); near(chiSquareP(7.815, 3), 0.05, 0.001, "df 3");
  const a = align("GATTACA", "GATTACA"); assert.equal(a.score, 7); assert.equal(a.identity, 1);
  const names = Object.keys(SEQS), D = names.map((x) => names.map((y) => pdist(SEQS[x], SEQS[y])));
  assert.equal(upgma(names, D).tree.name, "(Mouse,(Macaque,(Orangutan,(Gorilla,(Human,Chimpanzee)))))", "accepted primate topology");
});

test("biology: physiology models give resting-adult values", () => {
  const h = heart(); near(h.sys, 120, 8, "systolic"); near(h.dia, 80, 8, "diastolic"); near(h.SV, 70, 10, "stroke volume"); near(h.EF, 0.55, 0.06, "ejection fraction");
  near(alveolarPO2(760), 100, 2, "alveolar PO2 at sea level");
  near(sat(26.8), 0.5, 1e-9, "P50"); assert.ok(sat(100) > 0.96);
  const tr = capillary({ PA: 100 }), t = tr.find(([, P]) => P > 99)[0]; assert.ok(t > 0.15 && t < 0.4, `equilibration at ${t} s`);
  assert.equal(gfr({}), 125);
  assert.equal(glucose({ GFR: 125, plasma: 5 }).excreted, 0); assert.ok(glucose({ GFR: 125, plasma: 15 }).excreted > 5, "glycosuria above threshold");
});

test("biology: PCR, gels and enzyme kinetics", () => {
  const d = ct(amplify({ N0: 100, eff: 1 }), 1e10) - ct(amplify({ N0: 1000, eff: 1 }), 1e10); near(d, 3.32, 0.05, "10-fold dilution ΔCt");
  assert.deepEqual(digest(["HindIII"]), [2790, 2210]); assert.deepEqual(digest(["EcoRI"]), [5000]);
  near(rate(2, { Vmax: 100, Km: 2 }), 50, 1e-9, "v = Vmax/2 at Km");
  const c = apparent({ Vmax: 100, Km: 2, I: 1, Ki: 1, type: "competitive" }); assert.equal(c.Vmax, 100); assert.equal(c.Km, 4);
  const u = apparent({ Vmax: 100, Km: 2, I: 1, Ki: 1, type: "uncompetitive" }); assert.equal(u.Vmax, 50); assert.equal(u.Km, 1);
});

test("chemistry: element data", () => {
  assert.equal(ELEMENTS.length, 118);
  assert.equal(bySym.F.en, 3.98); assert.equal(bySym.He.ie, 2372); assert.equal(bySym.C.mass, 12.011);
  assert.equal(bySym.Fe.config, "[Ar] 3d6 4s2"); assert.equal(bySym.Cr.config, "[Ar] 3d5 4s1"); assert.equal(bySym.Cu.config, "[Ar] 3d10 4s1");
  assert.deepEqual([bySym.Au.group, bySym.Au.period], [11, 6]); assert.deepEqual([bySym.Og.group, bySym.Og.period], [18, 7]);
  for (const e of ELEMENTS) assert.ok(e.group >= 1 && e.group <= 18 && e.period >= 1 && e.period <= 7, e.sym);
});

test("chemistry: SMILES, formulae, geometry and stereodescriptors", () => {
  assert.equal(formula(molecule("Cn1cnc2c1c(=O)n(C)c(=O)n2C", { iters: 200 })).text, "C8H10N4O2", "caffeine");
  near(formula(molecule("CC(=O)Oc1ccccc1C(=O)O", { iters: 200 })).mass, 180.16, 0.02, "aspirin");
  const s = (smi) => { const m = molecule(smi); return stereocentres(m).map((i) => chirality(m, i)); };
  assert.deepEqual(s("C[C@@H](C(=O)O)N"), ["S"], "L-alanine"); assert.deepEqual(s("CC[C@@H](C)O"), ["R"], "(R)-butan-2-ol");
  const e = (smi) => { const m = molecule(smi); const b = m.bonds.find((x) => x.order === 2); return ez(m, b.a, b.b); };
  assert.equal(e("C/C=C/C"), "E"); assert.equal(e("C/C=C\\C"), "Z");
  assert.equal(ezAnswer(["C(=O)O", "CC", "Br", "F"]), "Z");
});

test("chemistry: the 3D embedding keeps the cis/trans geometry written with / and \\", () => {
  // E/Z read off the embedded coordinates for the double bond between heavy atoms a and b, over several random starts
  const ezAt = (smi, a, b) => [7, 1, 2, 3, 42, 2024].map((seed) => ez(molecule(smi, { seed }), a, b));
  const all = (smi, a, b, want, msg) => assert.deepEqual(ezAt(smi, a, b), Array(6).fill(want), `${msg} (${smi})`);
  all("OC(=O)/C=C\\C(=O)O", 3, 4, "Z", "maleic acid"); all("OC(=O)/C=C/C(=O)O", 3, 4, "E", "fumaric acid");
  all("CC/C=C(\\C)Cl", 2, 3, "E", "ethyl cis to methyl, so trans to Cl"); all("CC/C=C(/C)Cl", 2, 3, "Z", "ethyl trans to methyl");
  all("C/C=C/C", 1, 2, "E", "trans-but-2-ene"); all("C/C=C\\C", 1, 2, "Z", "cis-but-2-ene");
  all("F/C=C/F", 1, 2, "E", "trans-1,2-difluoroethene"); all("Cl/C(Br)=C(/I)C", 1, 3, "Z", "tetrasubstituted: Cl trans to I puts Br cis to I");
  all("I/C=C\\I", 1, 2, "Z", "large cis substituents"); all("I/C=C/I", 1, 2, "E", "large trans substituents");
  // the read-out follows the signed geometry even when cis atoms sit further apart than a distance cut-off would allow
  const m = molecule("I/C=C\\I"); m.pos = [[-2, 2, 0], [-0.67, 0, 0], [0.67, 0, 0], [2, 2, 0], ...m.pos.slice(4)];
  assert.equal(ez(m, 1, 2), "Z", "planar cis with the iodines 4.0 Å apart");
  // the E/Z exercise: up-left and up-right on the same side, written C(/ul)(dl)=C(/ur)dr (each fragment attached
  // by its first atom, as ezAnswer builds it), must give ezAnswer's descriptor
  const heavy = (f) => parseSmiles(f).atoms.length;
  for (const [[ul, dl, ur, dr], label] of EZ_CASES) {
    all(`C(/${ul})(${dl})=C(/${ur})${dr}`, 0, 1 + heavy(ul) + heavy(dl), ezAnswer([ul, dl, ur, dr]), `E/Z exercise: ${label.join(", ")}`);
  }
});

test("chemistry: the 3D embedding doesn't leave substituents folded in or bonds crushed", () => {
  // each of these seeds gave a distorted structure before: an H or halogen folded into the angle of the other two
  // bonds (benzene at the default seed), or a squeezed C=C with splayed halogens (the crowded alkenes, caffeine)
  const cases = [["c1ccccc1", 7], ["c1ccccc1", 6], ["BrC(Br)=C(Br)Br", 3], ["I/C(Br)=C(/Br)I", 2], ["I/C(Br)=C(\\Br)I", 23], ["IC(I)=C(I)I", 2], ["Cn1cnc2c1c(=O)n(C)c(=O)n2C", 7], ["CC(=O)Oc1ccccc1C(=O)O", 12]];
  for (const [smi, seed] of cases) {
    const m = molecule(smi, { seed }), P = m.pos, d = (a, b) => Math.hypot(...P[a].map((v, k) => v - P[b][k]));
    for (const b of m.bonds) assert.ok(d(b.a, b.b) > 0.85 && d(b.a, b.b) < 2.4, `${smi} seed ${seed}: bond ${b.a}-${b.b} is ${d(b.a, b.b).toFixed(2)} Å`);
    m.atoms.forEach((a, i) => {
      if (a.nb.length !== 3 || !m.bonds.some((b) => (b.a === i || b.b === i) && (b.order === 2 || b.order === 1.5))) return;
      const [x, y, z] = a.nb, ang = (p, q) => { const u = P[p].map((v, k) => v - P[i][k]), w = P[q].map((v, k) => v - P[i][k]); return (Math.acos((u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
      for (const A of [ang(x, y), ang(x, z), ang(y, z)]) assert.ok(A > 95 && A < 145, `${smi} seed ${seed}: an angle at atom ${i} is ${A.toFixed(0)}°`);
    });
  }
});

test("chemistry: the 3D embedding is reproducible for a given seed, through its repairs and retries", () => {
  // each case goes through a different path: caffeine at seed 7 and the tetrabromo alkene at seed 3 start strained
  // and are retried, benzene at seed 7 has an H unfolded, and maleic acid at seed 7 has its cis geometry flipped
  for (const [smi, seed] of [["Cn1cnc2c1c(=O)n(C)c(=O)n2C", 7], ["BrC(Br)=C(Br)Br", 3], ["c1ccccc1", 7], ["OC(=O)/C=C\\C(=O)O", 7]]) {
    assert.deepStrictEqual(molecule(smi, { seed }).pos, molecule(smi, { seed }).pos, `${smi} seed ${seed}`);
  }
});

test("chemistry: Lewis checker", () => {
  assert.ok(lewisCheck(LEWIS[0], [1, 1], [2, 0, 0]).ok, "water");
  assert.ok(lewisCheck(LEWIS[2], [2, 2], [2, 0, 2]).ok, "carbon dioxide");
  assert.ok(!lewisCheck(LEWIS[2], [1, 1], [3, 0, 3]).ok, "CO2 with single bonds leaves carbon short");
});

test("chemistry: exact pH, cell potentials, isotope patterns, kinetics and orbitals", () => {
  near(pH({ Ca: 0.1 }), 1, 0.001, "0.1 M HCl"); near(pH({ Ca: 1e-8 }), 6.98, 0.01, "very dilute HCl");
  near(pH({ Ca: 0.1, Ka: 1.8e-5 }), 2.87, 0.01, "0.1 M ethanoic acid"); near(pH({ Ca: 0.05, Ka: 1.8e-5, Na: 0.05 }), 8.72, 0.01, "equivalence point");
  near(pH({ Cb: 0.1, Kb: 1.8e-5 }), 11.13, 0.01, "0.1 M ammonia");
  const d = cell("Zn", "Cu"); assert.equal(d.anode, "Zn"); near(d.E0, 1.1, 1e-9, "Daniell"); near(d.dG, -212, 1, "ΔG°");
  near(cell("Zn", "Cu", 1, 0.01).E, 1.041, 0.001, "Nernst");
  const cl = isotopes({ C: 3, H: 7, Cl: 1 }); near(cl[2][1], 32, 1, "Cl M+2 about a third of M");
  const br = isotopes({ C: 2, H: 5, Br: 1 }); near(br[2][1], 97, 2, "Br M+2 almost equal to M");
  near(fractionAbove(0, 298), 1, 1e-6, "all molecules have E ≥ 0"); near(halfLife(1, 1, Math.LN2), 1, 1e-12, "first-order half-life");
  for (const n of Object.keys(radial)) { let s = 0; for (let r = 0; r < 80; r += 0.002) s += r * r * radial[n](r) ** 2 * 0.002; near(s, 1, 1e-3, `${n} normalised`); }
});

test("membrane explorer: every component explains itself, and fluidity follows the lesson", () => {
  for (const [id, c] of Object.entries(MEMBRANE_PARTS)) { assert.ok(c.name && c.fn && c.detail, id); }
  assert.equal(Object.keys(MEMBRANE_PARTS).length, 8);
  const f = (temp, cholesterol, unsaturated) => fluidity({ temp, cholesterol, unsaturated }).level;
  assert.ok(f("cold", false, false) < f("body", false, false) && f("body", false, false) < f("warm", false, false)); // heat loosens packing
  assert.ok(f("body", false, true) > f("body", false, false)); // unsaturated tails keep it fluid
  assert.ok(f("cold", true, false) > f("cold", false, false)); // cholesterol stops tight packing in the cold
  assert.ok(f("warm", true, false) < f("warm", false, false)); // and restrains movement when warm
  assert.equal(fluidity({ temp: "cold", cholesterol: false, unsaturated: false }).label, "rigid, gel-like");
});

test("flow gating lab: a seeded sample, and a gate's share, purity, recall and CD4 percentage are counted from it", () => {
  const ev = flowSample(), again = flowSample();
  assert.equal(ev.length, again.length); assert.equal(ev[10].fsc, again[10].fsc); // seeded: repeatable
  const good = gateStats(ev, { fsc: [190, 420], ssc: [90, 320] });
  assert.ok(good.purity > 0.9 && good.recall > 0.9, "a gate round the lymphocyte cluster is pure and complete");
  near(good.cd4, 40, 5, "about 40% of gated cells are CD4-positive");
  const all = gateStats(ev, { fsc: [0, 1000], ssc: [0, 1000] });
  assert.equal(all.percent, 100); assert.ok(all.purity < 0.5, "a gate round everything is mostly not lymphocytes"); near(all.recall, 1, 1e-9, "but it catches every lymphocyte");
  assert.ok(all.cd4 < good.cd4 / 2, "a sloppy gate dilutes the CD4 percentage");
  const tight = gateStats(ev, { fsc: [280, 320], ssc: [180, 220] });
  assert.ok(tight.recall < 0.5 && tight.purity > 0.9, "a tight gate is pure but loses most lymphocytes");
  assert.equal(gateStats(ev, { fsc: [900, 950], ssc: [0, 10] }).gated, 0);
});

test("cell sizes lab: standard form, unit conversions, orders of magnitude, and what a learner types is read", () => {
  assert.equal(standard(8e-6), "8 × 10<sup>−6</sup>"); assert.equal(standard(1e-4), "1 × 10<sup>−4</sup>"); assert.equal(standard(9.999e-6), "1 × 10<sup>−5</sup>");
  assert.equal(inUnit(1e-4, "µm"), "100"); assert.equal(inUnit(1e-4, "mm"), "0.1"); assert.equal(inUnit(1e-7, "nm"), "100");
  const by = (id) => SIZES.find((t) => t.id === id).m;
  assert.equal(ordersApart(by("egg"), by("bacterium")), 2);    // the lesson's worked example: 100 µm ÷ 1 µm = 100
  assert.equal(ordersApart(by("rbc"), by("virus")), 2);        // 80 times is closer to 100 than to 10
  assert.equal(ordersApart(by("plant"), by("animal")), 0);
  assert.match(seenWith(by("virus")), /electron/); assert.match(seenWith(by("rbc")), /light/); assert.match(seenWith(by("egg")), /naked eye/);
  for (const [s, v] of [["0.025", 0.025], ["2.5e-2", 0.025], ["2.5 x 10^-2", 0.025], ["2.5×10−2", 0.025], ["10^-5", 1e-5], ["25,000", 25000], ["8 × 10^(-6)", 8e-6]]) assert.ok(Math.abs(parseNumber(s) - v) < 1e-12, s);
  assert.ok(Number.isNaN(parseNumber("about 3")));
  for (let i = 0; i < 14; i++) { const q = question(i); assert.ok(isRight(q.answer, q.answer) && !isRight(q.answer * 10, q.answer) && !isRight(q.answer / 1000, q.answer), `question ${i}`); }
  assert.equal(question(1).to, "µm"); assert.ok(isRight(parseNumber("2500"), 2500));
});

test("GCSE cell parts: five shared by animal and plant cells, three only in plant cells", () => {
  const where = (w) => Object.entries(GCSE_PARTS).filter(([, p]) => p.in === w).map(([id]) => id).sort();
  assert.deepEqual(where("both"), ["cytoplasm", "membrane", "mito", "nucleus", "ribo"]);
  assert.deepEqual(where("plant"), ["chloro", "vacuole", "wall"]);
  for (const p of Object.values(GCSE_PARTS)) assert.ok(p.fn.length > 20 && p.detail.length > 20, p.name);
});
