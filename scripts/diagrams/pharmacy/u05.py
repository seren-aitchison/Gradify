"""Pharmacy 5, pharmaceutics: formulation and dosage forms."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u05")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u05-01
B.mk("u05-01", "pha-pharmaceutics-branches", "radial", "The branches of pharmaceutics",
     "Preformulation studies feed every branch: solubility, pKa, log P, polymorphism and stability.",
     "Pharmaceutics in the centre with five branches: physical pharmacy (solubility, particle size, flow, rheology); formulation science (excipients, dosage forms); biopharmaceutics (how the dosage form affects absorption); pharmaceutical technology (manufacture, packaging); pharmaceutical microbiology (sterility, preservation).",
     ["Physical pharmacy.", "Formulation.", "Biopharmaceutics.", "Technology.", "Microbiology."],
     terms=["Physical pharmacy", "Formulation science", "Biopharmaceutics", "Pharmaceutical technology", "Pharmaceutical microbiology"],
     count=6, centre={"label": "Pharmaceutics"},
     arms=spread([{"label": "Physical pharmacy", "note": "solubility, flow"}, {"label": "Formulation", "note": "excipients"},
                  {"label": "Biopharmaceutics", "note": "absorption"}, {"label": "Technology", "note": "manufacture"}, {"label": "Microbiology", "note": "sterility"}]))

B.mk("u05-01", "pha-dosage-aims", "blocks", "What a good dosage form does",
     "An MR tablet, a solution and an injection of one drug can give very different levels: they're not interchangeable.",
     "Five aims: the right dose to the right site; stable until used; acceptable to patients (taste, size, ease); manufacturable at scale; matched to route and need (rapid, long or local action).",
     ["Right dose.", "Stable.", "Acceptable.", "Manufacturable.", "Matched to need."],
     terms=["right dose", "stable", "acceptable", "manufacture", "route"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Right dose", "note": "right site", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Stable", "note": "until used", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Acceptable", "note": "taste, size", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Makeable", "note": "at scale", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Fits route", "note": "fast, long, local", "col": 4, "row": 0, "colour": "a2"}])

# u05-02
B.mk("u05-02", "pha-solubility-strategies", "radial", "Ways to improve solubility and dissolution",
     "For BCS Class II drugs these strategies can change bioavailability markedly.",
     "Better dissolution in the centre with six strategies: salt formation; a more soluble polymorph or amorphous form; micronising or nanoparticles; cosolvents; surfactants or cyclodextrins; solid dispersions in polymers.",
     ["Salt.", "Polymorph.", "Micronise.", "Cosolvent.", "Surfactant, cyclodextrin.", "Solid dispersion."],
     terms=["salt", "polymorph", "micronising", "cosolvents", "cyclodextrins", "solid dispersions"],
     count=7, inward=True, centre={"label": "Dissolve faster"},
     arms=spread([{"label": "Salt form"}, {"label": "Polymorph", "note": "or amorphous"}, {"label": "Micronise", "note": "nanoparticles"},
                  {"label": "Cosolvents"}, {"label": "Surfactants", "note": "cyclodextrins"}, {"label": "Solid dispersion"}]))

B.mk("u05-02", "pha-solubility-terms", "blocks", "Pharmacopoeial solubility terms",
     "Parts of solvent needed to dissolve one part of solute.",
     "From very soluble (less than 1 part of solvent per part of solute) to practically insoluble (more than 10,000 parts). Solubility depends on structure, pH and pKa, temperature, polymorph and salt form.",
     ["Very soluble: < 1 part.", "Practically insoluble: > 10,000."],
     terms=["very soluble", "practically insoluble", "10,000 parts", "polymorphs"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Very soluble", "note": "< 1 part solvent", "col": 0, "row": 0, "colour": "good"},
             {"label": "Practically insoluble", "note": "> 10,000 parts", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Depends on: structure, pH and pKa, temperature, polymorph, salt", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u05-03
B.mk("u05-03", "pha-flow-indices", "blocks", "Measuring powder flow",
     "Machines fill by volume: poor flow means variable doses.",
     "Carr's index and Hausner ratio from bulk and tapped density. Good flow: Carr's index under about 15%, Hausner ratio under 1.25. Worked: bulk 0.40 g/mL, tapped 0.48 g/mL gives Hausner 1.2 and Carr's index 16.7%: borderline.",
     ["Hausner = tapped ÷ bulk.", "Good: < 1.25.", "Carr's: < 15%."],
     terms=["Carr's index", "Hausner ratio", "under 1.25", "angle of repose"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Hausner = tapped ÷ bulk", "note": "good < 1.25", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Carr's = (tapped − bulk) ÷ tapped", "note": "good < 15%", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Angle of repose", "note": "lower = better flow", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Example: bulk 0.40, tapped 0.48 g/mL → Hausner 1.2, Carr's 16.7%: borderline", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u05-03", "pha-particle-flow", "blocks", "Particle shape, flow and fixes",
     "For low-dose potent drugs each tablet may contain only micrograms: mixing must be excellent.",
     "Small, irregular or cohesive particles flow poorly; larger, rounder ones flow better. Fixes: granulation enlarges and densifies particles and reduces segregation; glidants such as colloidal silica improve flow.",
     ["Small, irregular: poor flow.", "Large, round: good.", "Granulation, glidants."],
     terms=["cohesive", "Segregation", "Glidants", "Granulation enlarges"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Poor flow", "note": "small, irregular, cohesive", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Good flow", "note": "larger, rounder", "col": 1, "row": 0, "colour": "good"},
             {"label": "Fixes", "note": "granulate; add glidant (silica)", "col": 2, "row": 0, "colour": "a1"}])

# u05-04
B.mk("u05-04", "pha-rheograms", "graph", "Four kinds of flow",
     "Illustrative rheograms. Viscosity is the slope: stress ÷ shear rate.",
     "Shear stress against shear rate. Newtonian: a straight line through the origin (water, syrup), constant slope. Pseudoplastic: starts steep and flattens, so it thins as shear rises. Plastic (Bingham): no flow until a yield value of 3, then a straight line (ointments, pastes). Dilatant: starts flat and steepens, so it thickens.",
     ["Newtonian: straight.", "Pseudoplastic: flattens.", "Plastic: yield value.", "Dilatant: steepens."],
     terms=["Newtonian", "Pseudoplastic", "yield value", "Dilatant"],
     labelHalo=True, range={"x": [0, 10], "y": [0, 14]}, ticks=[[2, 4, 6, 8, 10], [3, 6, 9, 12]], grid=[1, 1], height=[300, 280], xLabelBelow=True,
     axisLabels=["shear rate", "shear stress"],
     curves=[{"expr": "0.6*x", "domain": [0, 10], "colour": "a1", "width": 3, "label": "Newtonian", "labelAt": [8.5, 3.7]},
             {"expr": "2.4*sqrt(x)", "domain": [0, 10], "colour": "a2", "width": 3, "label": "pseudoplastic", "labelAt": [5.4, 4.3]},
             {"expr": "3+0.6*x", "domain": [0, 10], "colour": "a4", "width": 3, "label": "plastic", "labelAt": [2, 6.4]},
             {"expr": "0.13*x^2", "domain": [0, 10], "colour": "a3", "width": 3, "label": "dilatant", "labelAt": [8.6, 12.4]}],
     points=[{"x": 0, "y": 3, "label": "yield value", "anchor": "start", "dx": 8, "dy": 16, "colour": "a4"}],
     checks=[{"type": "value", "expr": "3+0.6*x", "x": 0, "between": [2.99, 3.01], "name": "yield value"}])

B.mk("u05-04", "pha-rheology-products", "blocks", "Rheology in products",
     "Thixotropic suspensions pour after shaking but resist settling at rest.",
     "Four needs. Suspensions: viscous at rest, thin when shaken (thixotropy). Creams and ointments: a yield value so they stay put, but spread on rubbing. Injections: thin enough for a fine needle. Temperature: viscosity falls as it warms.",
     ["Suspensions: thixotropic.", "Semisolids: yield value.", "Injections: thin.", "Heat thins."],
     terms=["Thixotropic", "yield value", "fine needle", "temperature"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Suspensions", "note": "thixotropic: thick at rest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Creams, ointments", "note": "yield value; spread on rubbing", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Injections", "note": "thin for fine needles", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Temperature", "note": "warmer = thinner", "col": 1, "row": 1, "colour": "a2"}])

# u05-05
B.mk("u05-05", "pha-surfactant-classes", "blocks", "Surfactant classes",
     "Surfactants can irritate, sensitise and bind preservatives.",
     "Four classes. Anionic: sodium lauryl sulfate (wetting, detergent). Cationic: benzalkonium chloride, cetrimide (antimicrobial). Non-ionic: polysorbates (Tweens), sorbitan esters (Spans); low-irritant emulsifiers. Amphoteric: lecithin.",
     ["Anionic: SLS.", "Cationic: benzalkonium.", "Non-ionic: Tweens, Spans.", "Amphoteric: lecithin."],
     terms=["Anionic", "Cationic", "Non-ionic", "Amphoteric", "polysorbates"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Anionic", "note": "sodium lauryl sulfate", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Cationic", "note": "benzalkonium: antimicrobial", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Non-ionic", "note": "Tweens, Spans: low irritancy", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Amphoteric", "note": "lecithin", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u05-05", "pha-hlb-scale", "blocks", "The HLB scale, with a blend worked",
     "The HLB of a blend is the weighted average of its components.",
     "Low HLB (about 3 to 6): water-in-oil emulsifiers. High HLB (about 8 to 18): oil-in-water emulsifiers. Worked: 60% of a surfactant with HLB 15 plus 40% of one with HLB 4.3 gives 0.6 × 15 + 0.4 × 4.3 = 10.7, suited to an o/w emulsion.",
     ["Low 3–6: w/o.", "High 8–18: o/w.", "Blend = weighted average."],
     terms=["hydrophile-lipophile balance", "water-in-oil", "oil-in-water", "weighted average"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "HLB 3–6", "note": "water-in-oil", "col": 0, "row": 0, "colour": "a4"},
             {"label": "HLB 8–18", "note": "oil-in-water", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Blend: 0.6 × 15 + 0.4 × 4.3 = 10.7 → o/w", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u05-06
B.mk("u05-06", "pha-solution-parts", "blocks", "What goes into an oral solution",
     "A pH that improves solubility may speed hydrolysis: formulators balance the two.",
     "Five components: vehicle (purified water; cosolvents such as ethanol, glycerol, propylene glycol); buffers; sweeteners, flavours, colours; preservatives for multi-dose products; the drug in solution.",
     ["Vehicle.", "Buffer.", "Sweetener, flavour.", "Preservative."],
     terms=["Vehicle", "Buffers", "Sweeteners", "Preservatives", "propylene glycol"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Vehicle", "note": "water ± ethanol, glycerol, PG", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Buffer", "note": "stability, solubility", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Sweetener, flavour", "note": "acceptability", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Preservative", "note": "multi-dose", "col": 1, "row": 1, "colour": "a2"}])

B.mk("u05-06", "pha-solution-pros-cons", "blocks", "Solutions: for and against",
     "Measure with an oral syringe, not a household spoon.",
     "For: rapid absorption (no dissolution), flexible doses, easy to swallow. Against: bulky, often less stable, unpleasant taste, microbial growth, measuring errors. Watch excipients: ethanol in children, sugar and teeth, propylene glycol in neonates.",
     ["For: fast, flexible.", "Against: stability, measuring.", "Excipient care."],
     terms=["rapid absorption", "less stable", "ethanol in children", "propylene glycol in neonates", "oral syringe"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "For", "note": "fast absorption; flexible dose; easy to swallow", "col": 0, "row": 0, "colour": "good"},
             {"label": "Against", "note": "bulky; less stable; taste; measuring errors", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Excipients to check: ethanol (children), sugar (teeth, diabetes), propylene glycol (neonates)", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u05-07
B.mk("u05-07", "pha-stokes-graph", "graph", "Stokes' law: particle size and settling",
     "Illustrative. Velocity ∝ r² × density difference ÷ viscosity: halve the radius, quarter the speed.",
     "Relative sedimentation velocity against particle radius in micrometres. Velocity rises with the square of radius: radius 10 gives 100 units, radius 5 gives 25. A vehicle twice as viscous halves every value.",
     ["v ∝ r².", "Halve r: quarter v.", "Double viscosity: halve v."],
     terms=["Stokes' law", "square of particle radius", "falls with viscosity"],
     labelHalo=True, range={"x": [0, 10], "y": [0, 100]}, ticks=[[2, 4, 6, 8, 10], [25, 50, 75, 100]], grid=[1, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["particle radius (µm)", "settling speed (relative)"],
     curves=[{"expr": "x^2", "domain": [0, 10], "colour": "a1", "width": 3, "label": "water-like vehicle", "labelAt": [5.3, 60]},
             {"expr": "0.5*x^2", "domain": [0, 10], "colour": "a2", "width": 3, "label": "twice as viscous", "labelAt": [8.4, 24]}],
     points=[{"x": 5, "y": 25, "label": "r 5: 25", "anchor": "end", "dx": -6, "dy": -10, "colour": "a1"},
             {"x": 10, "y": 100, "colour": "a1"}],
     checks=[{"type": "value", "expr": "x^2", "x": 5, "between": [24.9, 25.1], "name": "r 5"}])

B.mk("u05-07", "pha-floc-defloc", "blocks", "Flocculated or deflocculated",
     "Controlled flocculation plus a suspending agent gives the best balance.",
     "Two columns. Deflocculated: particles separate, settle slowly, but form a dense cake that is hard to redisperse. Flocculated: loose clusters settle quickly into a bulky sediment that redisperses easily.",
     ["Deflocculated: slow, cakes.", "Flocculated: fast, redisperses."],
     terms=["Deflocculated", "Flocculated", "cake", "redisperses easily", "Controlled flocculation"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Deflocculated", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Flocculated", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Settles slowly", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Settles fast, bulky", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Dense cake: won't shake up", "col": 0, "row": 2, "colour": "bad"},
             {"label": "Redisperses easily", "col": 1, "row": 2, "colour": "good"}])

# u05-08
B.mk("u05-08", "pha-emulsion-tests", "blocks", "Telling o/w from w/o",
     "Aqueous creams and IV lipid emulsions are o/w; oily creams are w/o.",
     "Three tests. Dilution: o/w mixes with water; w/o doesn't. Dye: a water-soluble dye colours the continuous phase of o/w. Conductivity: o/w conducts; w/o doesn't.",
     ["Dilution.", "Dye.", "Conductivity."],
     terms=["dilution test", "dye test", "conductivity", "Oil-in-water", "Water-in-oil"],
     cols=3, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Water-soluble dye", "col": 0, "row": 3, "colour": "muted"}, {"label": "Colours it all", "col": 1, "row": 3, "colour": "a1"}, {"label": "Droplets only", "col": 2, "row": 3, "colour": "a4"},
             {"label": "Test", "col": 0, "row": 0, "colour": "muted"}, {"label": "o/w", "col": 1, "row": 0, "colour": "a1"}, {"label": "w/o", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Dilute with water", "col": 0, "row": 1, "colour": "muted"}, {"label": "Mixes", "col": 1, "row": 1, "colour": "a1"}, {"label": "Doesn't mix", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Conductivity", "col": 0, "row": 2, "colour": "muted"}, {"label": "Conducts", "col": 1, "row": 2, "colour": "a1"}, {"label": "Doesn't", "col": 2, "row": 2, "colour": "a4"}])

B.mk("u05-08", "pha-emulsion-instability", "process", "From creaming to cracking",
     "Cracked IV lipid emulsions must be discarded: large droplets risk fat embolism.",
     "A chain of worsening instability: creaming (droplets rise or sink, reversible by shaking); flocculation (droplets cluster without merging); coalescence (droplets merge); cracking (phases separate irreversibly).",
     ["Creaming: shake.", "Flocculation.", "Coalescence.", "Cracking: discard."],
     terms=["Creaming", "Flocculation", "Coalescence", "cracking", "fat embolism"],
     kind="chain", end="cracked: discard",
     steps=[{"label": "Creaming", "note": "reversible"}, {"label": "Flocculation", "note": "clusters"}, {"label": "Coalescence", "note": "merge"}, {"label": "Cracking", "note": "irreversible"}])

# u05-09
B.mk("u05-09", "pha-topical-bases", "blocks", "Matching the base to the skin",
     "Corticosteroids thinly; emollients liberally and often.",
     "Four bases. Ointment (white soft paraffin, wool fat, macrogols): greasy, occlusive; dry, thickened skin; few preservatives. Cream: o/w aqueous creams non-greasy, need preservatives; w/o oily creams more emollient; weeping skin and face. Gel (carbomer): cooling; hairy areas. Paste: high powder; protective.",
     ["Ointment: dry skin.", "Cream: weeping, face.", "Gel: hairy areas.", "Paste: protective."],
     terms=["Ointments", "Creams", "Gels", "Pastes", "Dry, scaly skin"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Ointment", "col": 0, "row": 0, "colour": "a4"}, {"label": "Dry, scaly skin", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Cream", "col": 0, "row": 1, "colour": "a1"}, {"label": "Weeping skin, face", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Gel, lotion, foam", "col": 0, "row": 2, "colour": "a3"}, {"label": "Scalp, hairy skin", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Paste", "col": 0, "row": 3, "colour": "a5"}, {"label": "Protective, drying", "col": 1, "row": 3, "colour": "a5"}])

B.mk("u05-09", "pha-emollient-fire", "process", "Emollients and fire risk",
     "MHRA warning: paraffin-based and other emollients.",
     "A chain: emollient soaks into clothing and bedding; dried residue acts as fuel; a naked flame or cigarette ignites it; severe burns. Advice: don't smoke or go near flames; wash fabrics often.",
     ["Soaks into fabric.", "Acts as fuel.", "Ignites.", "Advice."],
     terms=["fire risk", "clothing and bedding", "naked flames", "fabrics should be washed often"],
     kind="chain", end="no smoking or flames; wash fabrics often",
     steps=[{"label": "Into fabric"}, {"label": "Fuel"}, {"label": "Flame or cigarette"}, {"label": "Burns"}])

# u05-10
B.mk("u05-10", "pha-granulation-routes", "blocks", "Three ways to make tablets",
     "Problems: capping, lamination and sticking to punches.",
     "Three routes. Wet granulation: binder solution, dry, size, compress; robust but uses water and heat. Dry granulation: roller compaction or slugging, then mill; for moisture- or heat-sensitive drugs. Direct compression: blend and compress; simple but needs good flow.",
     ["Wet: robust; water, heat.", "Dry: for sensitive drugs.", "Direct: simplest; needs flow."],
     terms=["Wet granulation", "Dry granulation", "Direct compression", "capping"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Wet granulation", "note": "binder, dry, compress", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Dry granulation", "note": "roller compaction", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Direct compression", "note": "blend and press", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Uses water and heat", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Moisture-sensitive drugs", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Needs good flow", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u05-10", "pha-tablet-excipients", "blocks", "Tablet excipients and tests",
     "Uncoated tablets usually disintegrate within 15 minutes; friability usually under 1% loss.",
     "Excipients: diluents (lactose, microcrystalline cellulose); binders (povidone); disintegrants (croscarmellose, starch); lubricants (magnesium stearate); glidants (colloidal silica). Coats: film (protect, mask taste) and enteric (resist acid). Tests: uniformity, disintegration, dissolution, friability, crushing strength.",
     ["Diluent.", "Binder.", "Disintegrant.", "Lubricant.", "Glidant."],
     terms=["Diluents", "binders", "disintegrants", "lubricants", "friability"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Diluent", "note": "lactose, MCC", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Binder", "note": "povidone", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Disintegrant", "note": "croscarmellose", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Lubricant", "note": "Mg stearate", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Glidant", "note": "silica", "col": 4, "row": 0, "colour": "a2"},
             {"label": "Tests: disintegration ≤ 15 min (uncoated) · friability < 1% · dissolution · uniformity", "col": 0, "row": 1, "cs": 5, "colour": "muted"}])

# u05-11
B.mk("u05-11", "pha-hard-soft-capsules", "blocks", "Hard and soft capsules",
     "Swallow capsules with water while upright: they can stick in the oesophagus.",
     "Two columns. Hard: two pieces (body and cap); powders, granules or pellets; sizes 000 (largest) to 5 (smallest); pellets can be coated for modified release. Soft: one piece plasticised with glycerol or sorbitol; oils or solutions (vitamin D, nifedipine).",
     ["Hard: two pieces, powders.", "Soft: one piece, liquids."],
     terms=["Hard capsules", "Soft capsules", "000", "glycerol or sorbitol"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Hard", "col": 0, "row": 0, "colour": "a1"}, {"label": "Soft", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Body + cap", "col": 0, "row": 1, "colour": "a1"}, {"label": "One piece, plasticised", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Powders, pellets; 000 to 5", "col": 0, "row": 2, "colour": "a1"}, {"label": "Oils: vitamin D, nifedipine", "col": 1, "row": 2, "colour": "a3"}])

B.mk("u05-11", "pha-capsule-shells", "blocks", "Shell materials and storage",
     "Check product information for gelatin; HPMC alternatives may exist.",
     "Gelatin: usual shell; brittle when very dry, soft and sticky when humid; ageing cross-links slow dissolution. HPMC: suits vegetarian, vegan and some religious needs.",
     ["Gelatin: humidity-sensitive.", "Cross-linking slows dissolution.", "HPMC: vegetarian."],
     terms=["Gelatin", "hydroxypropyl methylcellulose", "brittle", "cross-linking"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Too dry", "note": "gelatin brittle", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Too humid", "note": "soft, sticky; cross-linking", "col": 1, "row": 0, "colour": "a2"},
             {"label": "HPMC shell", "note": "vegetarian, vegan, religious", "col": 2, "row": 0, "colour": "good"}])

# u05-12
B.mk("u05-12", "pha-mr-curves", "graph", "Immediate and prolonged release",
     "Illustrative: the same daily dose, as three immediate-release doses or one prolonged-release dose.",
     "Concentration against time over 24 hours. Immediate release three times daily: three sharp peaks and deep troughs. Prolonged release once daily: one low, broad plateau with smaller swings, reducing peak-related side effects.",
     ["IR: peaks and troughs.", "MR: steady plateau.", "Once daily helps adherence."],
     terms=["Prolonged release", "once-daily dosing", "peak-related side effects"],
     labelHalo=True, range={"x": [0, 24], "y": [0, 10]}, ticks=[[4, 8, 12, 16, 20, 24], [2, 4, 6, 8, 10]], grid=[2, 2], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours", "concentration"],
     curves=[{"expr": "10*(exp(-0.35*(x-0+abs(x-0))/2)-exp(-1.5*(x-0+abs(x-0))/2))+10*(exp(-0.35*(x-8+abs(x-8))/2)-exp(-1.5*(x-8+abs(x-8))/2))+10*(exp(-0.35*(x-16+abs(x-16))/2)-exp(-1.5*(x-16+abs(x-16))/2))", "domain": [0, 24], "colour": "a2", "width": 2.5, "label": "immediate release × 3", "labelAt": [5.5, 9.3]},
             {"expr": "4.6*(1-exp(-0.5*x))", "domain": [0, 24], "colour": "a1", "width": 3, "label": "prolonged release × 1", "labelAt": [19, 5.4]}],
     checks=[{"type": "value", "expr": "4.6*(1-exp(-0.5*x))", "x": 20, "between": [4.55, 4.6], "name": "MR plateau"}])

B.mk("u05-12", "pha-mr-types", "blocks", "Modified-release technologies",
     "Osmotic tablet shells may appear intact in stools: this is normal.",
     "Delayed release: enteric coats dissolve above pH 5 to 6 (omeprazole; colon-targeted mesalazine). Prolonged release: matrix (polymer slowly dissolves or swells); reservoir (core with a rate-controlling membrane); osmotic pump (pushed through a laser-drilled hole).",
     ["Enteric.", "Matrix.", "Reservoir.", "Osmotic pump."],
     terms=["Delayed release", "matrix", "reservoir", "osmotic pumps", "laser-drilled hole"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Enteric coat", "note": "dissolves above pH 5–6", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Matrix", "note": "polymer dissolves or swells", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Reservoir", "note": "rate-controlling membrane", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Osmotic pump", "note": "laser-drilled hole; ghost shell", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u05-12", "pha-mr-crush", "decision-tree", "Can this tablet be crushed?",
     "Crushing an MR product can dump the whole dose at once.",
     "Is it modified release? If yes, don't crush: dose dumping; look for an alternative. If no, is it enteric coated? If yes, don't crush. If no, is it hazardous (cytotoxic) or unpleasant tasting? If yes, seek another form. If no, crushing may be acceptable: check the product information.",
     ["MR: never.", "Enteric: no.", "Hazardous: no.", "Otherwise: check."],
     terms=["crush or chew", "dose dumping", "enteric", "Do not"],
     start="a", nodes={"a": {"q": "Plain tablet (not MR)?", "yes": "b", "no": "mr"},
                       "b": {"q": "No enteric coat?", "yes": "c", "no": "ent"},
                       "c": {"q": "Safe to handle, tolerable taste?", "yes": "ok", "no": "haz"},
                       "mr": {"outcome": "Don't crush: dose dumping", "tone": "warn"},
                       "ent": {"outcome": "Don't crush: coat lost", "tone": "warn"},
                       "haz": {"outcome": "Find another formulation", "tone": "warn"},
                       "ok": {"outcome": "May be OK: check SPC", "tone": "good"}})

# u05-13
B.mk("u05-13", "pha-excipient-effects", "blocks", "Excipients with known effects",
     "Switching brand can change excipients.",
     "Six to check. Aspartame: phenylalanine, matters in phenylketonuria. Lactose: declared; usually tolerated. Ethanol, sucrose, sodium, potassium: diabetes, alcohol dependence, diet. Arachis (peanut) oil and soya: allergy. Propylene glycol and benzyl alcohol: neonatal toxicity. Gelatin and colourants: religious, dietary, allergy.",
     ["Aspartame: PKU.", "Lactose.", "Ethanol, sugar, sodium.", "Peanut, soya.", "PG, benzyl alcohol: neonates.", "Gelatin."],
     terms=["Aspartame", "phenylketonuria", "Arachis", "benzyl alcohol", "Gelatin", "Lactose"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Aspartame", "note": "phenylketonuria", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Lactose", "note": "declared; usually OK", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Ethanol, sugar, Na, K", "note": "diabetes, alcohol, diet", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Arachis oil, soya", "note": "allergy", "col": 0, "row": 1, "colour": "bad"},
             {"label": "PG, benzyl alcohol", "note": "neonates", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Gelatin, colours", "note": "religion, diet", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u05-13", "pha-excipient-functions", "radial", "What excipients do",
     "Excipients aren't inert fillers: each has a job.",
     "Excipients in the centre with five roles: solid-dose processing (fillers, binders, disintegrants, lubricants, glidants); liquid vehicles (solvents, buffers, tonicity, viscosity); stability (preservatives, antioxidants, chelators); acceptability (sweeteners, flavours, colours); release control (polymers, coatings).",
     ["Solids.", "Liquids.", "Stability.", "Acceptability.", "Release."],
     terms=["Fillers and diluents", "tonicity agents", "antioxidants", "Sweeteners", "Release-controlling polymers"],
     count=6, centre={"label": "Excipients"},
     arms=spread([{"label": "Solids", "note": "fillers, binders"}, {"label": "Liquids", "note": "buffers, tonicity"}, {"label": "Stability", "note": "preservatives"},
                  {"label": "Acceptability", "note": "flavour"}, {"label": "Release", "note": "polymers, coats"}]))

# u05-14
B.mk("u05-14", "pha-parenteral-requirements", "radial", "What every injection must be",
     "Intrathecal products must be preservative free.",
     "An injection in the centre with five requirements: sterile; pyrogen-free (endotoxin tested by LAL or recombinant tests); free from visible particles; ideally isotonic and near physiological pH; water for injections as vehicle.",
     ["Sterile.", "Pyrogen-free.", "Particle-free.", "Isotonic, right pH.", "Water for injections."],
     terms=["Sterile", "pyrogen-free", "visible particles", "isotonic", "Water for injections"],
     count=6, inward=True, centre={"label": "Injection"},
     arms=spread([{"label": "Sterile"}, {"label": "Pyrogen-free", "note": "LAL test"}, {"label": "No particles"}, {"label": "Isotonic, pH"}, {"label": "WFI vehicle"}]))

B.mk("u05-14", "pha-never-event-vinca", "process", "Preventing wrong-route vinca alkaloids",
     "Intrathecal vincristine is fatal and an NHS Never Event.",
     "A chain: vinca alkaloids (vincristine) are supplied diluted in minibags, not syringes; minibags can't connect to intrathecal devices; the wrong-route error is designed out; intrathecal drugs are given separately with their own checks.",
     ["Minibag, not syringe.", "Can't connect intrathecally.", "Error designed out."],
     terms=["intrathecal vincristine", "Never Events", "minibags rather than syringes"],
     kind="chain", end="error designed out",
     steps=[{"label": "Vinca alkaloid"}, {"label": "In a minibag", "note": "not a syringe"}, {"label": "Can't fit spinal device"}])

# u05-15
B.mk("u05-15", "pha-sterilisation-methods", "blocks", "Sterilisation methods",
     "Terminal sterilisation gives the highest sterility assurance.",
     "Four methods. Moist heat (autoclave) 121 °C for 15 minutes: preferred for aqueous products. Dry heat 160 °C for at least 2 hours: glassware, oils. Ionising (gamma) radiation: devices, some heat-sensitive products. Filtration through 0.22 µm then aseptic filling: heat-sensitive solutions.",
     ["Autoclave 121 °C 15 min.", "Dry heat 160 °C 2 h.", "Gamma.", "0.22 µm filter."],
     terms=["121 °C for 15 minutes", "160 °C", "Ionising radiation", "0.22 µm"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Moist heat", "note": "121 °C, 15 min: aqueous", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Dry heat", "note": "160 °C, ≥ 2 h: glass, oils", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Gamma radiation", "note": "devices", "col": 0, "row": 1, "colour": "a4"},
             {"label": "0.22 µm filtration", "note": "heat-sensitive + aseptic fill", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u05-15", "pha-sterile-choice", "decision-tree", "Choosing how to make it sterile",
     "Aseptic products get short expiries: sterility can't be assured as well.",
     "Can the product survive heat? If yes, terminal sterilisation by autoclave (or dry heat for oils). If no, filter through 0.22 µm and fill aseptically in a Grade A zone, validated by media fills.",
     ["Heat-stable: terminal.", "Heat-labile: filter + aseptic."],
     terms=["Terminal sterilisation", "Grade A", "media fills", "isolators"],
     start="a", nodes={"a": {"q": "Withstands heat?", "yes": "t", "no": "f"},
                       "t": {"outcome": "Terminal: autoclave", "tone": "good"},
                       "f": {"outcome": "0.22 µm filter, aseptic fill (Grade A)", "tone": "neutral"}})

# u05-16
B.mk("u05-16", "pha-eye-drop-volume", "blocks", "Why one drop is enough",
     "Wait about 5 minutes between different drops; ointments last.",
     "A drop is about 30 to 50 µL; the eye holds only about 7 to 10 µL. The excess drains into the nasolacrimal duct and can be absorbed systemically (timolol). Nasolacrimal occlusion and closing the eye reduce this.",
     ["Drop 30–50 µL.", "Eye holds 7–10 µL.", "Excess → nasolacrimal duct."],
     terms=["30 to 50 µL", "7 to 10 µL", "one drop", "Nasolacrimal occlusion", "timolol"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "One drop", "note": "30–50 µL", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Eye holds", "note": "7–10 µL", "col": 1, "row": 0, "colour": "a3"},
             {"label": "The rest drains", "note": "systemic: occlude duct", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u05-16", "pha-eye-drop-steps", "process", "Using eye drops well",
     "Benzalkonium is absorbed by soft lenses: remove them and wait about 15 minutes.",
     "A chain: wash hands; remove soft contact lenses; one drop without touching the tip to the eye; close the eye and press the inner corner for a minute or two; wait 5 minutes before another drop; discard multi-dose bottles 28 days after opening.",
     ["Wash hands.", "Lenses out.", "One drop.", "Occlude.", "Wait 5 min.", "Discard at 28 days."],
     terms=["28 days", "wait about 15 minutes", "about 5 minutes", "benzalkonium chloride"],
     kind="chain", end="discard 28 days after opening",
     steps=[{"label": "Wash hands"}, {"label": "Lenses out"}, {"label": "One drop", "note": "tip off the eye"}, {"label": "Close, press corner"}, {"label": "Wait 5 min", "note": "next drop"}])

# u05-17
B.mk("u05-17", "pha-inhaler-breath", "blocks", "Device, breath and technique",
     "Check technique at every opportunity.",
     "Four devices. pMDI: slow, steady breath, coordinated with pressing; a spacer helps. DPI: quick, forceful breath; no coordination needed. Soft mist: slow-moving mist, easier. Nebuliser: for those unable to use inhalers.",
     ["pMDI: slow.", "DPI: fast.", "Soft mist.", "Nebuliser."],
     terms=["pMDIs", "DPIs", "Soft mist inhalers", "Nebulisers", "quick, forceful"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "pMDI", "note": "slow, steady; spacer", "col": 0, "row": 0, "colour": "a1"},
             {"label": "DPI", "note": "quick, forceful", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Soft mist", "note": "slow mist", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Nebuliser", "note": "can't use inhalers", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u05-17", "pha-particle-deposition", "blocks", "Where inhaled particles land",
     "Rinse the mouth after inhaled corticosteroids to prevent thrush and hoarseness.",
     "By particle size. Over about 5 µm: mouth and throat, then swallowed. About 1 to 5 µm: lower airways, where they work. Under about 1 µm: may be breathed out.",
     ["> 5 µm: mouth, throat.", "1–5 µm: lungs.", "< 1 µm: exhaled."],
     terms=["1 to 5 µm", "mouth and throat", "breathed out", "oral thrush"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "> 5 µm", "note": "mouth, throat: thrush", "col": 0, "row": 0, "colour": "a2"},
             {"label": "1–5 µm", "note": "lower airways", "col": 1, "row": 0, "colour": "good"},
             {"label": "< 1 µm", "note": "breathed out", "col": 2, "row": 0, "colour": "muted"}])

# u05-18
B.mk("u05-18", "pha-transdermal-candidate", "blocks", "What makes a good transdermal drug",
     "Fentanyl, buprenorphine, nicotine, oestradiol, rivastigmine and glyceryl trinitrate all qualify.",
     "Three properties: potent (low daily dose); moderately lipophilic; low molecular weight (usually under about 500). The stratum corneum is the main barrier; drugs cross by passive diffusion (Fick's law).",
     ["Potent.", "Moderately lipophilic.", "MW < 500."],
     terms=["potent", "moderate lipophilicity", "stratum corneum", "Fick's law"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Potent", "note": "low daily dose", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Moderately lipophilic", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Small", "note": "MW < ~500", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Barrier: stratum corneum · route: passive diffusion (Fick's law)", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u05-18", "pha-fentanyl-patch-heat", "process", "Fentanyl patches and heat",
     "MHRA has warned about accidental overdose; children and pets have been harmed by used patches.",
     "A chain: heat (hot water bottle, electric blanket, sauna, hot bath, fever); more drug absorbed through the skin; higher fentanyl levels; respiratory depression. Safe disposal: fold used patches in half, sticky sides together.",
     ["Heat.", "More absorption.", "Overdose.", "Fold and dispose."],
     terms=["fentanyl patches", "hot water bottles", "fever", "folded in half"],
     kind="chain", end="fold used patches; dispose safely",
     steps=[{"label": "Heat or fever"}, {"label": "Absorption ↑"}, {"label": "Fentanyl ↑"}, {"label": "Overdose risk"}])

# u05-19
B.mk("u05-19", "pha-rectal-drainage", "blocks", "Rectal absorption and first pass",
     "Rectal absorption can be slow and variable.",
     "Two regions. Lower rectum: drains partly into veins that bypass the liver, so first-pass metabolism is partly avoided. Upper rectum: drains into the portal system, so first pass applies.",
     ["Lower: bypasses liver.", "Upper: portal."],
     terms=["lower rectum", "upper rectum", "portal system", "first-pass metabolism"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Lower rectum", "note": "partly bypasses liver", "col": 0, "row": 0, "colour": "good"},
             {"label": "Upper rectum", "note": "portal: first pass", "col": 1, "row": 0, "colour": "a2"}])

B.mk("u05-19", "pha-suppository-bases", "blocks", "Suppository bases and uses",
     "Some vaginal creams weaken latex condoms and diaphragms.",
     "Fatty bases (hard fat, theobroma oil): melt at body temperature. Water-soluble bases (glycerol-gelatin, macrogols): dissolve in body fluids. Uses: vomiting, seizures (rectal diazepam), swallowing difficulty, palliative care, local treatment (mesalazine enemas, clotrimazole pessaries).",
     ["Fatty: melt.", "Water-soluble: dissolve.", "When oral isn't possible."],
     terms=["fatty bases", "water-soluble bases", "theobroma oil", "macrogols", "latex condoms"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Fatty base", "note": "melts at 37 °C", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Water-soluble base", "note": "dissolves in fluid", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Uses: vomiting, seizures, can't swallow, palliative care, local treatment", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u05-20
B.mk("u05-20", "pha-unlicensed-hierarchy", "process", "Before you make it yourself",
     "Extemporaneous preparation is a last resort.",
     "A chain in order of preference: a licensed product; a licensed product used off-label; an imported licensed product; a special from a licensed manufacturer; extemporaneous preparation.",
     ["Licensed.", "Off-label.", "Imported.", "Special.", "Extemporaneous."],
     terms=["licensed", "off-label", "imported licensed product", "special", "last resort"],
     kind="chain", end="last resort",
     steps=[{"label": "Licensed"}, {"label": "Off-label"}, {"label": "Imported"}, {"label": "Special"}, {"label": "Extemporaneous"}])

B.mk("u05-20", "pha-extemp-calc", "blocks", "An extemporaneous calculation, worked",
     "Always have an independent second check.",
     "To make 150 mL of a 10 mg in 5 mL suspension: 150 ÷ 5 = 30 doses-worth; 30 × 10 mg = 300 mg of drug, which is 30 tablets of 10 mg.",
     ["150 ÷ 5 = 30.", "× 10 mg = 300 mg.", "= 30 × 10 mg tablets."],
     terms=["150 mL of a 10 mg in 5 mL suspension", "300 mg", "30 tablets", "second check"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "150 mL ÷ 5 mL", "note": "= 30", "col": 0, "row": 0, "colour": "a1"},
             {"label": "30 × 10 mg", "note": "= 300 mg", "col": 1, "row": 0, "colour": "a3"},
             {"label": "300 ÷ 10 mg", "note": "= 30 tablets", "col": 2, "row": 0, "colour": "good"}])

# u05-21
B.mk("u05-21", "pha-pack-interactions", "blocks", "When packaging and product interact",
     "Glyceryl trinitrate tablets stay in their original glass bottle.",
     "Three interactions. Sorption: GTN, diazepam and insulin taken up by plastics such as PVC. Leaching: plastic components move into the product. Permeation: moisture or oxygen passes through plastic walls.",
     ["Sorption.", "Leaching.", "Permeation."],
     terms=["Sorption", "Leaching", "Permeation", "PVC"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Sorption", "note": "drug into plastic: GTN, diazepam, insulin", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Leaching", "note": "plastic into drug", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Permeation", "note": "water, O₂ through walls", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u05-21", "pha-cold-chain", "process", "The cold chain",
     "Keep medicines away from heat and moisture: not in the bathroom.",
     "A cycle for vaccines and biologics: store at 2 to 8 °C; monitor and record fridge temperatures daily; if out of range, quarantine stock and investigate the breach before use; restore and resume.",
     ["2–8 °C.", "Record daily.", "Breach: quarantine.", "Investigate."],
     terms=["cold chain", "2 to 8 °C", "monitored and recorded daily", "breach"],
     kind="cycle",
     steps=[{"label": "Store 2–8 °C"}, {"label": "Record daily"}, {"label": "Breach?", "note": "quarantine"}, {"label": "Investigate", "note": "before use"}])

# u05-22
B.mk("u05-22", "pha-preservative-factors", "radial", "What decides whether a preservative works",
     "Weak acid preservatives work best at low pH, where they're un-ionised.",
     "Preservative efficacy in the centre with five factors: concentration; pH (sorbic and benzoic acids need low pH); binding to surfactants such as polysorbates; absorption into plastics and rubber; oil-water ratio.",
     ["Concentration.", "pH.", "Surfactant binding.", "Container uptake.", "Oil-water ratio."],
     terms=["concentration", "pH", "polysorbates", "plastics and rubber", "oil-water ratio"],
     count=6, inward=True, centre={"label": "Preservative works?"},
     arms=spread([{"label": "Concentration"}, {"label": "pH", "note": "acids: low pH"}, {"label": "Surfactants", "note": "bind it"}, {"label": "Container", "note": "absorbs it"}, {"label": "Oil : water"}]))

B.mk("u05-22", "pha-preservative-table", "blocks", "Common preservatives and their drawbacks",
     "Efficacy is proven by challenge testing with Pseudomonas, Staph aureus, Candida and Aspergillus.",
     "Four examples. Parabens: sensitisation. Benzalkonium chloride: corneal damage with long-term use. Benzyl alcohol: toxic in neonates. Sorbic and benzoic acids: need low pH.",
     ["Parabens.", "Benzalkonium.", "Benzyl alcohol.", "Sorbic, benzoic acid."],
     terms=["parabens", "benzalkonium", "benzyl alcohol", "sorbic and benzoic acids", "Pseudomonas aeruginosa"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Parabens", "note": "sensitisation", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Benzalkonium", "note": "eye surface damage", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Benzyl alcohol", "note": "neonatal toxicity", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Sorbic, benzoic acid", "note": "need low pH", "col": 1, "row": 1, "colour": "a3"}])

# u05-23
B.mk("u05-23", "pha-qa-vs-qc", "blocks", "QA, QC and the ICH guidelines",
     "QC is part of QA, not the whole of it.",
     "Quality control: tests materials and products against specifications. Quality assurance: everything that affects quality (GMP, training, documentation, audit). ICH Q8 quality by design; Q9 quality risk management; Q10 pharmaceutical quality systems.",
     ["QC: testing.", "QA: everything.", "Q8, Q9, Q10."],
     terms=["Quality control", "Quality assurance", "ICH Q8", "Q9", "Q10"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "QC: test against specification", "col": 0, "row": 0, "colour": "a3"},
             {"label": "QA: GMP, training, documents, audit", "col": 1, "row": 0, "cs": 2, "colour": "a1"},
             {"label": "Q8", "note": "quality by design", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Q9", "note": "risk management", "col": 1, "row": 1, "colour": "muted"},
             {"label": "Q10", "note": "quality systems", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u05-23", "pha-deviation-capa", "process", "Deviation to CAPA",
     "Community pharmacies apply the same ideas through SOPs, near-miss logs and incident reports.",
     "A cycle: a deviation occurs from an SOP or batch record; record it; investigate the root cause; corrective and preventive action (CAPA); change control assesses any change; self-inspection checks it worked.",
     ["Deviation.", "Record.", "Investigate.", "CAPA.", "Check."],
     terms=["Deviations", "CAPA", "Change control", "Self-inspection", "near-miss logs"],
     kind="cycle",
     steps=[{"label": "Deviation"}, {"label": "Record"}, {"label": "Investigate"}, {"label": "CAPA"}, {"label": "Change control"}, {"label": "Self-inspect"}])

R = [("u05-02", "pha-noyes-whitney", "Noyes–Whitney"),
     ("u05-02", "pha-bcs", "The BCS"),
     ("u05-05", "chem-surfactant-interface", "A surfactant at an interface"),
     ("u05-08", "chem-colloid", "Colloids"),
     ("u05-09", "nurs-topical-safety", "Topical doesn't mean harmless"),
     ("u05-12", "pha-keep-brand", "When to keep the same product"),
     ("u05-14", "nurs-iv-methods", "IV methods"),
     ("u05-15", "nurs-decontamination-levels", "From cleaning to sterilisation"),
     ("u05-17", "nurs-inhaler-devices", "Inhaler devices"),
     ("u05-18", "nurs-patch-steps", "Applying a transdermal patch"),
     ("u05-21", "pha-degradation-protect", "Degradation and protection"),
     ("u05-21", "pha-expiry-types", "Three kinds of expiry"),
     ("u05-23", "pha-batch-release", "From batch to patient")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
