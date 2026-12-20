"""Dentistry 02, tooth morphology, development and oral histology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u02")
CS = ("a1", "a3", "a4", "a5", "a2", "muted")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=CS):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or CS[i % 6]} for i, (l, n, c) in enumerate(items)])


def chain(lesson, id, title, caption, alt, desc, terms, steps, end, kind="chain", endColour=None):
    B.mk(lesson, id, "process", title, caption, alt, desc, terms=terms, kind=kind, end=end,
         **({"endColour": endColour} if endColour else {}),
         steps=[{"label": l, **({"note": n} if n else {})} for l, n in steps])


def radial(lesson, id, title, caption, alt, desc, terms, centre, arms, inward=True, offset=45):
    B.mk(lesson, id, "radial", title, caption, alt, desc, terms=terms, count=len(arms) + 1, inward=inward,
         centre={"label": centre}, arms=spread([{"label": l, **({"note": n} if n else {})} for l, n in arms], offset))


def stack(lesson, id, title, caption, alt, desc, terms, items, arrow):
    B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
         expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": CS[i % 6]} for i, (l, d) in enumerate(items)])


# u02-01 Notation
B.mk("u02-01", "dent-fdi-quadrants", "blocks", "FDI quadrants",
     "As the dentist faces the patient: the patient's right is on your left. Primary teeth use 5 to 8.",
     "Four quadrants as the dentist faces the patient: 1 upper right and 2 upper left on top; 4 lower right and 3 lower left below. Primary: 5, 6, 8 and 7 in the same positions.",
     ["1 upper right.", "2 upper left.", "3 lower left.", "4 lower right."],
     terms=["quadrant", "1 upper right", "3 lower left", "ISO 3950"],
     cols=2, rows=2, cover=True, rowH=80, narrowGrid=True,
     blocks=[{"label": "1: upper right", "note": "primary 5", "col": 0, "row": 0, "colour": "a1"}, {"label": "2: upper left", "note": "primary 6", "col": 1, "row": 0, "colour": "a3"},
             {"label": "4: lower right", "note": "primary 8", "col": 0, "row": 1, "colour": "a5"}, {"label": "3: lower left", "note": "primary 7", "col": 1, "row": 1, "colour": "a4"}])

table("u02-01", "dent-notation-compare", "One tooth, three systems",
      "Say FDI digits separately: 34 is three four.",
      "The lower left first premolar written three ways: FDI 34; Palmer, 4 in the lower left angle of the cross (LL4); Universal 21.",
      ["FDI 34.", "Palmer LL4.", "Universal 21."],
      ["FDI World Dental Federation", "Palmer", "Universal"],
      [("FDI", "34"), ("Palmer", "LL4 (4 in lower-left angle)"), ("Universal", "21 (1–32 from upper right 8)")])

chain("u02-01", "dent-wrong-site", "Preventing wrong-site extraction",
      "Use one notation system consistently.",
      "A chain: check the tooth against the referral; against the radiograph, watching for mirrored images; against the patient's mouth; confirm with the patient before treatment.",
      ["Referral.", "Radiograph.", "Mouth.", "Confirm."],
      ["Wrong-site tooth extraction", "referral", "radiograph", "mirrored"],
      [("Check referral", None), ("Check radiograph", "mirrored images?"), ("Check the mouth", None)], "Confirm, then treat")

# u02-02 Dentitions
table("u02-02", "dent-dental-formula", "Dental formulae (one side, upper over lower)",
      "Permanent molars have no primary predecessors; premolars replace primary molars.",
      "Two columns. Primary: incisors 2/2, canine 1/1, molars 2/2: 10 per side, 20 in all. Permanent: incisors 2/2, canine 1/1, premolars 2/2, molars 3/3: 16 per side, 32 in all.",
      ["Primary: 20.", "Permanent: 32."],
      ["primary dentition", "permanent dentition", "diphyodont", "heterodont"],
      [("Primary", "Permanent"), ("I 2/2, C 1/1", "I 2/2, C 1/1"), ("M 2/2", "P 2/2, M 3/3"), ("20 teeth", "32 teeth")])

B.mk("u02-02", "dent-dentition-phases", "blocks", "Three phases of the dentition",
     "Third molars erupt from late adolescence, if at all.",
     "A timeline in three blocks: primary dentition complete by about 2½ to 3 years; mixed dentition from about 6 years (first permanent molars, lower incisors) to about 12 (last primary tooth shed); permanent dentition after.",
     ["Primary to 2½–3 y.", "Mixed 6–12 y.", "Permanent after 12."],
     terms=["primary dentition", "mixed dentition", "permanent dentition"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "Primary", "note": "complete by 2½–3 y", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Mixed", "note": "about 6–12 y", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Permanent", "note": "from about 12 y", "col": 2, "row": 0, "colour": "a4"}])

table("u02-02", "dent-surfaces", "Naming tooth surfaces",
      "Anatomical crown is enamel-covered; clinical crown is what shows in the mouth.",
      "Three pairs: mesial (towards the midline) and distal; buccal or labial (towards cheek or lip) and lingual or palatal; occlusal (posterior) or incisal edge (anterior).",
      ["Mesial/distal.", "Buccal/lingual.", "Occlusal/incisal."],
      ["mesial", "distal", "buccal", "lingual", "occlusal"],
      [("Mesial", "Distal"), ("Towards midline", "Away from midline"), ("Buccal / labial", "Lingual / palatal"), ("Occlusal (back teeth)", "Incisal edge (front)")])

# u02-03 Incisors and canines
table("u02-03", "dent-incisors", "Telling the incisors apart",
      "The upper lateral is one of the most commonly missing teeth.",
      "Four rows: upper central, widest, sharp mesio-incisal angle, mamelons when new; upper lateral, smaller, rounded angles, deep palatal pit, may be peg-shaped; lower central, smallest, symmetrical, often two canals; lower lateral, slightly larger, crown twisted distally.",
      ["Upper central.", "Upper lateral.", "Lower central.", "Lower lateral."],
      ["Upper central incisor", "Upper lateral incisor", "Lower central incisor", "mamelons", "dens invaginatus"],
      [("Upper central", "Widest; sharp mesio-incisal angle"), ("Upper lateral", "Palatal pit; may be peg"), ("Lower central", "Smallest, symmetrical; 2 canals"),
       ("Lower lateral", "Crown twisted distally")])

table("u02-03", "dent-canines", "Upper and lower canines",
      "The upper canine is the longest tooth in the mouth.",
      "Two rows. Upper canine: longest tooth, pointed cusp, mesial cusp ridge shorter than distal, strong labial ridge, root forms the canine eminence. Lower canine: narrower, blunter cusp, mesial outline in line with the root, occasionally bifid root.",
      ["Upper.", "Lower."],
      ["Upper canine", "longest tooth", "canine eminence", "Lower canine", "bifid root"],
      [("Upper canine", "Longest; pointed; canine eminence"), ("Lower canine", "Narrower; sometimes bifid root")])

# u02-04 Premolars
table("u02-04", "dent-premolars", "The four premolars",
      "Premolars, commonly the first, are most often extracted for orthodontics.",
      "Four rows: upper first, buccal cusp longer, mesial concavity, two roots and canals; upper second, cusps nearly equal, single root; lower first, dominant buccal cusp, tiny lingual cusp, crown tilted lingually; lower second, two or three cusps, apex near the mental foramen.",
      ["Upper 4.", "Upper 5.", "Lower 4.", "Lower 5."],
      ["Upper first premolar", "mesial concavity", "Upper second premolar", "Lower first premolar", "three-cusp form"],
      [("Upper first", "Two roots; mesial concavity"), ("Upper second", "Equal cusps; one root"), ("Lower first", "Tiny lingual cusp; canine-like"),
       ("Lower second", "2 or 3 cusps; near mental foramen")])

B.mk("u02-04", "dent-lower-5-forms", "blocks", "Two forms of the lower second premolar",
     "The three-cusp form has a Y-shaped fissure pattern.",
     "Two forms side by side. Two-cusp form: one buccal and one lingual cusp. Three-cusp form: one buccal and two lingual cusps with a Y-shaped fissure.",
     ["Two-cusp.", "Three-cusp, Y fissure."],
     terms=["two-cusp form", "three-cusp form", "Y-shaped"],
     cols=2, rows=2, cover=True, rowH=70, narrowGrid=True,
     blocks=[{"label": "Two-cusp", "note": "1 buccal + 1 lingual", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Three-cusp", "note": "1 buccal + 2 lingual", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Straight fissure", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Y-shaped fissure", "col": 1, "row": 1, "colour": "a3"}])

# u02-05 Molars
table("u02-05", "dent-upper-6", "The upper first molar",
      "The MB2 canal is often missed, a cause of persistent infection after root canal treatment.",
      "Three rows. Cusps: mesiobuccal, distobuccal, mesiopalatal (largest), distopalatal, plus Carabelli on the mesiopalatal; oblique ridge joins MP and DB. Roots: mesiobuccal, distobuccal, palatal (longest). Canals: MB root often has MB2.",
      ["Four cusps + Carabelli.", "Three roots.", "MB2."],
      ["mesiopalatal (the largest)", "oblique ridge", "cusp of Carabelli", "MB2"],
      [("Cusps", "MP largest; Carabelli; oblique ridge"), ("Roots", "MB, DB, palatal (longest)"), ("Canals", "MB2 often in MB root")])

table("u02-05", "dent-lower-molars", "Lower first and second molars",
      "Third molars are the most variable teeth, often impacted or absent.",
      "Two rows. Lower first: five cusps (three buccal, two lingual), two well-separated roots, mesial root usually two canals. Lower second: four similar cusps with a cross-shaped fissure, roots closer together.",
      ["Lower 6: five cusps.", "Lower 7: four cusps, cross fissure."],
      ["Lower first molar", "five cusps", "Lower second molar", "four cusps"],
      [("Lower first molar", "5 cusps; 2 roots; mesial 2 canals"), ("Lower second molar", "4 cusps; + fissure; roots closer")])

chain("u02-05", "dent-root-trunk", "Why the root trunk matters",
      "First molars erupt at about 6 years; their fissures are prime targets for sealants.",
      "A chain: the root trunk is the distance from the cervical line to the furcation; a short trunk means bone loss reaches the furcation sooner; furcation involvement makes periodontal treatment harder.",
      ["Root trunk length.", "Bone loss.", "Furcation reached."],
      ["root trunk", "furcation", "periodontal bone loss"],
      [("Root trunk", "cervical line to furcation"), ("Trunk is short", None), ("Periodontal bone loss", None)], "Furcation involved sooner", endColour="bad")

# u02-06 Primary teeth
radial("u02-06", "dent-primary-differences", "How primary teeth differ",
       "Caries reaches the pulp quickly in primary teeth.",
       "A centre, primary teeth, with six differences: enamel and dentine about half as thick; large pulps and prominent horns; whiter; constricted necks with a cervical bulge; broad flat contacts; long slender, widely splayed roots.",
       ["Thin tissues.", "Big pulps.", "Whiter.", "Cervical bulge.", "Flat contacts.", "Splayed roots."],
       ["Thinner enamel and dentine", "Large pulps", "cervical bulge", "Broad, flat contact areas", "widely splayed"],
       "Primary teeth", [("Thin enamel, dentine", "about half"), ("Large pulps", "prominent horns"), ("Whiter", None), ("Cervical bulge", "constricted neck"),
                         ("Flat contacts", "hidden caries"), ("Splayed roots", "room for premolar")], offset=0)

table("u02-06", "dent-primary-molars", "Primary molars and their look-alikes",
      "Primate spaces lie mesial to upper and distal to lower primary canines.",
      "Four rows: upper primary second molar resembles the upper first permanent molar; lower primary second molar resembles the lower first permanent molar; lower primary first molar is unlike any permanent tooth; upper primary first molar is premolar-like.",
      ["Upper E ≈ upper 6.", "Lower E ≈ lower 6.", "Lower D unique.", "Upper D premolar-like."],
      ["upper primary second molar", "lower primary second molar", "lower primary first molar", "primate spaces"],
      [("Upper primary 2nd molar", "Like upper first permanent molar"), ("Lower primary 2nd molar", "Like lower first permanent molar"),
       ("Lower primary 1st molar", "Unique: big mesial bulge"), ("Upper primary 1st molar", "Premolar-like")])

chain("u02-06", "dent-primary-shedding", "How a primary tooth is shed",
      "Forceps are applied carefully to avoid damaging the successor.",
      "A chain: the permanent successor develops beneath; odontoclasts resorb the primary root; then crown support; the tooth is shed.",
      ["Successor develops.", "Root resorbs.", "Support lost.", "Shed."],
      ["resorb", "odontoclasts", "successor"],
      [("Successor develops", "in crypt beneath"), ("Odontoclasts resorb root", None), ("Crown support removed", None)], "Primary tooth shed")

# u02-07 Odontogenesis
chain("u02-07", "dent-odontogenesis", "From band to bell",
      "Ectomesenchyme derives from the neural crest.",
      "A chain: primary epithelial band at about 6 weeks; dental lamina; bud stage; cap stage (enamel organ, dental papilla, dental follicle, enamel knot); bell stage (crown shape set; ameloblasts and odontoblasts differentiate).",
      ["Band.", "Lamina.", "Bud.", "Cap.", "Bell."],
      ["primary epithelial band", "dental lamina", "Bud stage", "Cap stage", "Bell stage"],
      [("Primary epithelial band", "about 6 weeks"), ("Dental lamina", None), ("Bud", None), ("Cap", "enamel knot")], "Bell: crown shape, hard tissues")

table("u02-07", "dent-cap-parts", "What each part of the tooth germ becomes",
      "Reciprocal epithelial–mesenchymal signalling drives development.",
      "Three rows: enamel organ (epithelium), forms enamel via ameloblasts; dental papilla (mesenchyme inside the cap), forms dentine and pulp; dental follicle (surrounding mesenchyme), forms cementum, periodontal ligament and alveolar bone.",
      ["Enamel organ: enamel.", "Papilla: dentine, pulp.", "Follicle: cementum, PDL, bone."],
      ["enamel organ", "dental papilla", "dental follicle"],
      [("Enamel organ", "Enamel"), ("Dental papilla", "Dentine and pulp"), ("Dental follicle", "Cementum, PDL, bone")])

stack("u02-07", "dent-bell-layers", "The enamel organ at the bell stage",
      "Folding of the inner enamel epithelium sets the crown's shape.",
      "From outside in: outer enamel epithelium; stellate reticulum; stratum intermedium; inner enamel epithelium, which becomes the ameloblasts.",
      ["Outer enamel epithelium.", "Stellate reticulum.", "Stratum intermedium.", "Inner enamel epithelium."],
      ["outer enamel epithelium", "stellate reticulum", "stratum intermedium", "inner enamel epithelium"],
      [("Outer enamel epithelium", None), ("Stellate reticulum", None), ("Stratum intermedium", None), ("Inner enamel epithelium", "→ ameloblasts")], "")

# u02-08 Enamel
chain("u02-08", "dent-amelogenesis", "The stages of amelogenesis",
      "Proteases MMP-20 and KLK4 break down matrix proteins during maturation.",
      "A chain: presecretory, inner enamel epithelium becomes ameloblasts; secretory, amelogenin matrix and Tomes' processes build prisms to full thickness; maturation, calcium and phosphate in, protein and water out; protective, reduced enamel epithelium.",
      ["Presecretory.", "Secretory.", "Maturation.", "Protective."],
      ["Presecretory stage", "Secretory stage", "Maturation stage", "Protective stage", "Tomes' process"],
      [("Presecretory", "ameloblasts form"), ("Secretory", "matrix, Tomes' process"), ("Maturation", "mineral in, protein out")], "Protective: reduced enamel epithelium")

B.mk("u02-08", "dent-tissue-composition", "barchart", "Mineral content of enamel, dentine and cementum",
     "By weight. Enamel is hard but brittle; it depends on the more resilient dentine beneath.",
     "Bars of mineral content by weight: enamel about 96%, dentine about 70%, cementum about 47% (45–50%).",
     ["Enamel 96%.", "Dentine 70%.", "Cementum about 47%."],
     terms=["96% mineral", "hydroxyapatite", "brittleness"],
     categories=["enamel", "dentine", "cementum"], values=[96, 70, 47], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["tissue", "% mineral by weight"],
     checks=[{"type": "mode", "value": "enamel", "name": "enamel is the most mineralised"}])
table("u02-08", "dent-enamel-structure", "Reading enamel structure",
      "Prisms run in a wavy course from the EDJ, which resists cracks.",
      "Five rows: prisms (rods) 4–5 µm, wavy, Hunter–Schreger bands, gnarled under cusps; prismless outer layer; striae of Retzius, reaching the surface as perikymata; neonatal line marking birth; tufts, lamellae and spindles near the EDJ.",
      ["Prisms.", "Prismless layer.", "Retzius, perikymata.", "Neonatal line.", "Tufts, lamellae, spindles."],
      ["Hunter–Schreger bands", "gnarled enamel", "striae of Retzius", "perikymata", "neonatal line"],
      [("Prisms", "Wavy: Hunter–Schreger, gnarled"), ("Outer layer", "Prismless"), ("Striae of Retzius", "Surface: perikymata"),
       ("Neonatal line", "Marks birth"), ("Near EDJ", "Tufts, lamellae, spindles")])

# u02-09 Dentine
chain("u02-09", "dent-dentinogenesis", "How dentine forms",
      "First-formed mantle dentine lies next to the EDJ; the rest is circumpulpal.",
      "A chain: odontoblasts from the dental papilla secrete collagen matrix (predentine); it mineralises at the mineralisation front; odontoblasts retreat towards the pulp; each leaves a process in a dentinal tubule.",
      ["Odontoblasts.", "Predentine.", "Mineralisation front.", "Tubules."],
      ["Odontoblasts", "predentine", "mineralisation front", "dentinal tubule"],
      [("Odontoblasts secrete", "type I collagen"), ("Predentine", "unmineralised"), ("Mineralisation front", None)], "Process left in a tubule")

table("u02-09", "dent-dentine-types", "Primary, secondary and tertiary dentine",
      "Reparative dentine is often less tubular and less regular.",
      "Four rows: primary, until the root is complete; secondary, slowly throughout life, narrowing the pulp; reactionary tertiary, by surviving odontoblasts after a mild stimulus; reparative tertiary, by new odontoblast-like cells after the originals die.",
      ["Primary.", "Secondary.", "Reactionary.", "Reparative."],
      ["Primary dentine", "Secondary dentine", "Reactionary", "reparative"],
      [("Primary", "Until root complete"), ("Secondary", "Lifelong; pulp narrows"), ("Reactionary", "Surviving odontoblasts"), ("Reparative", "New odontoblast-like cells")])

chain("u02-09", "dent-sclerosis", "Why a slow lesion has a hard base",
      "Sclerotic dentine also forms with age and in exposed roots.",
      "A chain: slow caries; mineral occludes the tubules (sclerotic dentine); permeability falls; a hard, often dark base under the lesion.",
      ["Slow caries.", "Tubules occluded.", "Less permeable.", "Hard base."],
      ["Sclerotic dentine", "occluded", "permeability"],
      [("Slow caries", None), ("Tubules occluded by mineral", None), ("Permeability falls", None)], "Hard, dark base")

# u02-10 Pulp
stack("u02-10", "dent-pulp-zones", "Four zones of the pulp",
      "Fibroblasts are the main cell type.",
      "From the dentine inwards: odontoblast layer; cell-free zone of Weil, rich in nerves and capillaries; cell-rich zone with fibroblasts and stem cells; pulp core with larger vessels and nerves.",
      ["Odontoblast layer.", "Cell-free zone.", "Cell-rich zone.", "Core."],
      ["odontoblast layer", "cell-free zone", "cell-rich zone", "pulp core"],
      [("Odontoblast layer", "lines dentine"), ("Cell-free zone (Weil)", "nerves, capillaries"), ("Cell-rich zone", "fibroblasts, stem cells"), ("Pulp core", "vessels, nerves")], "")

table("u02-10", "dent-pulp-fibres", "Two kinds of pulp nerve fibre",
      "Nerves form the subodontoblastic plexus of Raschkow.",
      "Two rows. A-delta: myelinated, fast, near the pulp–dentine border, sharp well-localised pain from dentine stimulation. C fibres: unmyelinated, slow, deeper, dull aching poorly localised pain typical of inflammation.",
      ["A-delta: sharp.", "C: dull ache."],
      ["A-delta fibres", "C fibres", "sharp, well-localised pain", "poorly localised"],
      [("A-delta", "Fast; sharp, localised"), ("C fibre", "Slow; dull, poorly localised")])

chain("u02-10", "dent-pulp-strangulation", "Why an inflamed pulp can die",
      "Older pulps respond less vigorously and have narrower canals.",
      "A chain: inflammation causes swelling; the pulp is enclosed in rigid dentine with a narrow apical blood supply; pressure rises and compresses vessels; ischaemia and necrosis.",
      ["Inflammation.", "Rigid walls.", "Vessels compressed.", "Necrosis."],
      ["inflammation", "apical foramen", "defensive"],
      [("Inflammation", "swelling"), ("Rigid dentine walls", "small apical foramen"), ("Pressure compresses vessels", None)], "Pulp necrosis", endColour="bad")

# u02-11 Sensitivity
chain("u02-11", "dent-hydrodynamic", "The hydrodynamic theory",
      "Proposed by Brännström.",
      "A chain: a stimulus (cold, air, sweet, heat) on exposed dentine; rapid fluid movement in open tubules; the odontoblast layer is deformed; A-delta nerves fire; short sharp pain.",
      ["Stimulus.", "Fluid moves.", "Deformation.", "A-delta fires.", "Sharp pain."],
      ["hydrodynamic theory", "dentinal tubules", "A-delta", "Brännström"],
      [("Stimulus on dentine", "cold, air, sweet"), ("Tubule fluid moves", None), ("Odontoblast layer deformed", None), ("A-delta fires", None)],
      "Short, sharp pain", endColour="bad")

row("u02-11", "dent-dentine-exposure", "How dentine becomes exposed",
    "Only dentine with open, patent tubules is sensitive.",
    "Three boxes: gingival recession exposing root dentine; enamel loss from erosion, abrasion or attrition; periodontal treatment exposing root surfaces.",
    ["Recession.", "Enamel loss.", "Periodontal treatment."],
    ["Gingival recession", "Enamel loss", "Periodontal treatment"],
    [("Gingival recession", None, "a1"), ("Enamel loss", "erosion, abrasion", "a3"), ("Periodontal treatment", None, "a4")])

table("u02-11", "dent-desensitising", "How treatments reduce sensitivity",
      "Erosion removes the smear layer and opens tubules, which is why acidic diet aggravates sensitivity.",
      "Two rows. Occlude tubules: block fluid movement so the stimulus cannot move fluid. Reduce erosion: protect the smear layer that keeps tubules closed.",
      ["Occlude tubules.", "Protect smear layer."],
      ["open, patent tubules", "smear layer", "Erosion"],
      [("Occlude tubules", "No fluid flow, no pain"), ("Limit acid erosion", "Keeps smear layer")])

# u02-12 Roots and cementum
chain("u02-12", "dent-hers", "How a root forms",
      "Root formation completes about two to three years after eruption.",
      "A chain: inner and outer enamel epithelia fuse at the cervical loop; Hertwig's epithelial root sheath grows down; it induces odontoblasts to form root dentine; the sheath fragments into the rests of Malassez.",
      ["Cervical loop.", "HERS.", "Root dentine.", "Rests of Malassez."],
      ["cervical loop", "Hertwig's epithelial root sheath", "epithelial rests of Malassez"],
      [("Cervical loop", None), ("HERS grows down", None), ("Root dentine forms", "odontoblasts induced")], "Sheath fragments: rests of Malassez")

table("u02-12", "dent-cementum-types", "Two kinds of cementum",
      "Cementum is avascular and not remodelled like bone.",
      "Two rows. Acellular extrinsic fibre cementum: cervical and middle root, slow, dense Sharpey's fibres, main attachment. Cellular intrinsic fibre cementum: apical third and furcations, cementocytes, faster, repairs resorption.",
      ["Acellular: attachment.", "Cellular: apical, repair."],
      ["Acellular extrinsic fibre cementum", "Cellular intrinsic fibre cementum", "Sharpey's fibres", "cementocytes"],
      [("Acellular extrinsic", "Cervical, middle; attachment"), ("Cellular intrinsic", "Apical, furcation; repair")])

row("u02-12", "dent-cej", "Three ways enamel and cementum meet",
    "Where dentine is exposed, recession can quickly cause sensitivity.",
    "Three boxes: cementum overlaps enamel; edge to edge; a gap exposing dentine.",
    ["Overlap.", "Edge to edge.", "Gap."],
    ["overlap", "edge to edge", "gap"],
    [("Overlap", None, "a1"), ("Edge to edge", None, "a3"), ("Gap", "dentine exposed", "bad")], rowH=90)

# u02-13 Eruption
chain("u02-13", "dent-eruption-phases", "Three phases of eruption",
      "The dental follicle coordinates bone resorption above the tooth and formation below.",
      "A chain: pre-eruptive, the crypt moves within the growing jaw; pre-functional eruptive, from root formation to the occlusal plane, with reduced enamel epithelium fusing with oral epithelium; functional, slow continued eruption for wear and growth.",
      ["Pre-eruptive.", "Pre-functional eruptive.", "Functional."],
      ["pre-eruptive", "pre-functional eruptive", "functional", "dental follicle", "reduced enamel epithelium"],
      [("Pre-eruptive", "crypt moves in jaw"), ("Pre-functional eruptive", "root forms; reaches occlusal plane"), ("Emerges", "via fused epithelium, no bleeding")],
      "Functional: slow lifelong eruption")

table("u02-13", "dent-primary-chronology", "Primary eruption (approximate)",
      "Ages vary by months: guides, not rules. Complete by about 2½ to 3 years.",
      "Five rows: lower central incisors about 6 months; incisors by about 1 year; first molars 12–16 months; canines 16–20 months; second molars 20–30 months.",
      ["Lower centrals 6 months.", "Incisors 1 year.", "First molars.", "Canines.", "Second molars."],
      ["Primary teeth", "lower central incisors", "about 6 months"],
      [("Lower central incisors", "~6 months"), ("All incisors", "by ~1 year"), ("First molars", "12–16 months"), ("Canines", "16–20 months"), ("Second molars", "20–30 months")])

table("u02-13", "dent-permanent-chronology", "Permanent eruption (approximate)",
      "Lower teeth usually erupt before upper; girls slightly earlier than boys.",
      "Six rows: first molars and lower centrals 6–7 years; upper centrals and lower laterals 7–8; upper laterals 8–9; lower canines 9–10; first premolars 10–11; second premolars and upper canines 11–12; second molars 12–13.",
      ["6–7.", "7–8.", "8–9.", "9–10.", "10–11.", "11–13."],
      ["Permanent teeth", "first molars", "lower canines", "second molars"],
      [("6–7 yr", "First molars, lower centrals"), ("7–8 yr", "Upper centrals, lower laterals"), ("8–9 yr", "Upper laterals"),
       ("9–10 yr", "Lower canines"), ("10–12 yr", "Premolars, upper canines"), ("12–13 yr", "Second molars")])

row("u02-13", "dent-eruption-investigate", "When to investigate delayed eruption",
    "Supernumerary teeth are a common cause of an unerupted upper central incisor.",
    "Four boxes: not erupted 6 months after the contralateral tooth; disrupted sequence; retained primary tooth with no successor erupting; unilateral delay.",
    ["6 months after partner.", "Sequence.", "Retained primary.", "Unilateral."],
    ["6 months after its contralateral partner", "supernumerary teeth", "unilateral delay"],
    [("6 months behind partner", None, "a1"), ("Sequence disrupted", None, "a3"), ("Retained primary", "no successor", "a4"), ("Unilateral delay", None, "a5")], rowH=100)

# u02-14 PDL
table("u02-14", "dent-pdl-fibres", "Principal fibre groups of the PDL",
      "Transseptal fibres belong to the gingiva and contribute to orthodontic relapse.",
      "Five rows: alveolar crest, resists extrusion; horizontal, resists lateral force; oblique, the most numerous, turns biting force into tension on bone; apical; interradicular, in furcations.",
      ["Alveolar crest.", "Horizontal.", "Oblique.", "Apical.", "Interradicular."],
      ["Alveolar crest", "Horizontal", "Oblique", "Apical", "interradicular", "Sharpey's fibres"],
      [("Alveolar crest", "Resists extrusion"), ("Horizontal", "Resists lateral force"), ("Oblique (most)", "Bite → tension on bone"),
       ("Apical", "Around apex"), ("Interradicular", "Furcations")])

radial("u02-14", "dent-pdl-functions", "What the PDL does",
       "Mechanoreceptors give fine proprioception of bite force and direction.",
       "Centre PDL, about 0.2 mm wide. Arms: support and shock absorption; sensory; nutritive; formative and remodelling.",
       ["Support.", "Sensory.", "Nutritive.", "Formative."],
       ["support", "sensory", "nutritive", "0.2 mm"],
       "PDL (~0.2 mm)", [("Support", "shock absorption"), ("Sensory", "proprioception"), ("Nutritive", "vascular"), ("Formative", "remodelling")])

stack("u02-14", "dent-alveolar-bone", "Alveolar bone, from root outwards",
      "On a radiograph the alveolar bone proper is the white lamina dura; the PDL is a thin dark line.",
      "Layers from the root: PDL space; alveolar bone proper (bundle bone, lamina dura); trabecular bone; cortical plate.",
      ["PDL.", "Alveolar bone proper.", "Trabecular.", "Cortical."],
      ["alveolar bone proper", "bundle bone", "lamina dura", "cortical plates"],
      [("PDL space", "dark line on film"), ("Alveolar bone proper", "bundle bone; lamina dura"), ("Trabecular bone", "support"), ("Cortical plate", "outer")], "")

# u02-15 Mucosa
table("u02-15", "dent-mucosa-types", "Three types of oral mucosa",
      "Lining mucosa is more permeable, which is why sublingual drugs absorb rapidly.",
      "Three rows. Masticatory: gingiva and hard palate, keratinised, bound to bone. Lining: lips, cheeks, floor of mouth, non-keratinised, flexible. Specialised: dorsum of the tongue, with papillae.",
      ["Masticatory.", "Lining.", "Specialised."],
      ["Masticatory mucosa", "Lining mucosa", "Specialised mucosa", "Non-keratinised"],
      [("Masticatory", "Gingiva, palate; keratinised"), ("Lining", "Cheeks, floor; non-keratinised"), ("Specialised", "Tongue dorsum; papillae")])

table("u02-15", "dent-papillae", "Tongue papillae",
      "Circumvallate papillae sit in a V in front of the sulcus terminalis.",
      "Four rows: filiform, most numerous, keratinised, no taste buds; fungiform, with taste buds; circumvallate, 8–12, taste buds in trenches; foliate, lateral borders posteriorly.",
      ["Filiform.", "Fungiform.", "Circumvallate.", "Foliate."],
      ["filiform", "fungiform", "circumvallate", "foliate"],
      [("Filiform", "Most; no taste buds"), ("Fungiform", "Taste buds"), ("Circumvallate", "8–12 in a V"), ("Foliate", "Lateral borders")])

stack("u02-15", "dent-keratinised-layers", "Layers of keratinised oral epithelium",
      "In parakeratinised epithelium, common in gingiva, surface cells keep shrunken nuclei.",
      "From surface to base: keratinised layer; granular layer; prickle cell layer joined by desmosomes; basal layer of dividing cells.",
      ["Keratinised.", "Granular.", "Prickle.", "Basal."],
      ["keratinised layer", "granular layer", "prickle cell layer", "basal layer"],
      [("Keratinised layer", "surface"), ("Granular layer", "keratohyalin"), ("Prickle cell layer", "desmosomes"), ("Basal layer", "dividing cells")], "")

chain("u02-15", "dent-gingiva-path", "From tooth to alveolar mucosa",
      "Healthy sulcus probing depth is up to about 3 mm.",
      "A sequence: gingival sulcus floored by junctional epithelium; free gingiva; attached gingiva bound to bone; mucogingival junction; redder alveolar lining mucosa.",
      ["Sulcus.", "Free.", "Attached.", "Junction."],
      ["gingival sulcus", "junctional epithelium", "free gingiva", "attached gingiva", "mucogingival junction"],
      [("Sulcus", "junctional epithelium floor"), ("Free gingiva", None), ("Attached gingiva", "bound to bone"), ("Mucogingival junction", None)],
      "Alveolar (lining) mucosa", kind="sequence")

# u02-16 Anomalies
table("u02-16", "dent-number-anomalies", "Anomalies of number and size",
      "Multiple supernumeraries occur in cleidocranial dysplasia.",
      "Five rows: hypodontia, one or more missing (lower second premolars, upper laterals); oligodontia, six or more; anodontia, all; supernumerary, often mesiodens; microdontia, often peg-shaped upper laterals.",
      ["Hypodontia.", "Oligodontia.", "Anodontia.", "Supernumerary.", "Microdontia."],
      ["Hypodontia", "Oligodontia", "Anodontia", "mesiodens", "Microdontia"],
      [("Hypodontia", "Lower 5s, upper 2s"), ("Oligodontia", "Six or more missing"), ("Anodontia", "All missing"), ("Supernumerary", "Mesiodens"), ("Microdontia", "Peg-shaped laterals")])

table("u02-16", "dent-shape-anomalies", "Anomalies of shape",
      "Dens invaginatus lets bacteria close to the pulp.",
      "Six rows: gemination, one germ splits; fusion, two join; dens invaginatus, infolding in upper laterals; taurodontism, long pulp chamber; dilaceration, bent root; concrescence, roots joined by cementum.",
      ["Gemination.", "Fusion.", "Invaginatus.", "Taurodontism.", "Dilaceration.", "Concrescence."],
      ["Gemination", "fusion", "Dens invaginatus", "Taurodontism", "Dilaceration", "Concrescence"],
      [("Gemination", "One germ splits"), ("Fusion", "Two germs join"), ("Dens invaginatus", "Infolding, near pulp"),
       ("Taurodontism", "Long chamber, short roots"), ("Dilaceration", "Sharp root bend"), ("Concrescence", "Joined by cementum")])

table("u02-16", "dent-fluorosis-mih", "Fluorosis or MIH?",
      "A Turner tooth is a single localised defect from a primary predecessor's infection or trauma.",
      "Two columns. Fluorosis: diffuse, symmetrical, fine white lines to brown pitting, from excess fluoride. MIH: demarcated, first permanent molars often with incisors, enamel may break down.",
      ["Fluorosis: diffuse.", "MIH: demarcated."],
      ["Fluorosis", "Molar–incisor hypomineralisation", "demarcated", "diffuse, symmetrical"],
      [("Fluorosis", "MIH"), ("Diffuse, symmetrical", "Demarcated"), ("Excess fluoride", "Systemic upset, early life"), ("Many teeth", "First molars ± incisors"), ("White lines to brown pits", "May break down after eruption")])

table("u02-16", "dent-imperfecta", "Inherited defects of structure",
      "Both affect all teeth of both dentitions.",
      "Two rows. Amelogenesis imperfecta: enamel, hypoplastic, hypomaturation or hypocalcified. Dentinogenesis imperfecta: dentine, amber-grey, bulbous crowns, obliterated pulps, enamel chips away.",
      ["Amelogenesis imperfecta.", "Dentinogenesis imperfecta."],
      ["Amelogenesis imperfecta", "Dentinogenesis imperfecta", "obliterated pulps"],
      [("Amelogenesis imperfecta", "Enamel: thin or soft"), ("Dentinogenesis imperfecta", "Amber-grey, obliterated pulps")])

B.save()
