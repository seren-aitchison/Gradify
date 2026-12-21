"""Dentistry 08, dental radiography."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u08")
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


# u08-01 Production
chain("u08-01", "dent-xray-tube", "Inside the X-ray tube",
      "The copper anode conducts heat away; a small focal spot gives sharp images.",
      "A chain: heated tungsten filament (cathode) releases electrons by thermionic emission; kilovoltage accelerates them across a vacuum; they strike the tungsten target in the copper anode; energy becomes about 99% heat and 1% X-rays; aluminium filter and collimator shape the beam.",
      ["Filament.", "Acceleration.", "Target.", "Heat and X-rays.", "Filter, collimator."],
      ["tungsten filament", "thermionic emission", "tungsten target", "copper anode", "focal spot"],
      [("Heated tungsten filament", "thermionic emission"), ("kV accelerates electrons", "across a vacuum"), ("Strike tungsten target", "copper anode"), ("~99% heat, ~1% X-rays", None)],
      "Filtered, collimated beam")

table("u08-01", "dent-exposure-factors", "Exposure factors",
      "Dental intraoral sets usually run at 60 to 70 kV.",
      "Four rows: kilovoltage, photon energy (quality); mA and time, number of photons (quantity); aluminium filtration, removes low-energy photons (1.5 mm up to 70 kV); collimator, limits beam size.",
      ["kV: quality.", "mA, time: quantity.", "Filtration.", "Collimation."],
      ["Kilovoltage (kV)", "quality", "quantity", "Aluminium filtration", "collimator"],
      [("kV", "Energy (quality)"), ("mA × time", "Number (quantity)"), ("Aluminium filter", "Removes soft photons"), ("Collimator", "Limits beam size")])

B.mk("u08-01", "dent-inverse-square", "graph", "The inverse square law",
     "Relative to the intensity at 1 m: double the distance and intensity falls to a quarter; treble it and it falls to a ninth.",
     "Graph of relative intensity against distance from the focal spot in metres: 1 at 1 m, 0.25 at 2 m, about 0.11 at 3 m, a steeply falling curve.",
     ["At 1 m: 1.", "At 2 m: 0.25.", "At 3 m: about 0.11."],
     terms=["inverse square law", "square of distance"],
     range={"x": [0.8, 3.2], "y": [0, 1.6]}, ticks=[[1, 1.5, 2, 2.5, 3], [0.25, 0.5, 1, 1.5]], height=[340, 320], xLabelBelow=True,
     axisLabels=["distance from focal spot / m", "intensity (1 = at 1 m)"],
     curves=[{"expr": "1/x^2", "colour": "a1", "domain": [0.8, 3.2]}], points=[{"x": 1, "y": 1, "label": "1"}, {"x": 2, "y": 0.25, "label": "¼"}, {"x": 3, "y": 0.1111, "label": "⅑"}],
     checks=[{"type": "point", "expr": "1/x^2", "x": 2, "y": 0.25, "name": "at twice the distance, a quarter of the intensity"},
             {"type": "point", "expr": "1/x^2", "x": 3, "y": 0.1111, "name": "at three times the distance, a ninth"}])

table("u08-01", "dent-xray-photons", "Two ways X-ray photons arise",
      "Most of the useful dental beam is bremsstrahlung.",
      "Two rows: bremsstrahlung, electrons braked by nuclei, continuous spectrum up to the peak kilovoltage; characteristic, inner-shell electron ejected and replaced, fixed energy.",
      ["Bremsstrahlung.", "Characteristic."],
      ["Bremsstrahlung", "continuous spectrum", "Characteristic radiation"],
      [("Bremsstrahlung", "Braking: continuous spectrum"), ("Characteristic", "Shell refill: fixed energy")])

# u08-02 Interactions
table("u08-02", "dent-photoelectric-compton", "Photoelectric effect or Compton scatter",
      "Lead protects because its high atomic number gives strong photoelectric absorption.",
      "Two columns. Photoelectric: photon absorbed, depends on Z cubed, creates contrast, much of patient dose. Compton: photon scattered with less energy, depends on density, fogs the image, main dose to staff.",
      ["Photoelectric: contrast.", "Compton: fog, staff dose."],
      ["photoelectric effect", "Compton scatter", "Z cubed", "dose to staff"],
      [("Photoelectric", "Compton"), ("Photon absorbed", "Photon scattered"), ("Depends on Z³", "Depends on density"), ("Makes contrast", "Fogs the image"), ("Patient dose", "Staff dose")])

row("u08-02", "dent-attenuation", "What increases attenuation",
    "Few photons through: radiopaque (white). Many through: radiolucent (dark).",
    "Four boxes: greater thickness; greater density; higher atomic number; lower photon energy.",
    ["Thickness.", "Density.", "Atomic number.", "Lower energy."],
    ["attenuation", "radiopaque", "radiolucent", "atomic number"],
    [("Thicker", None, "a1"), ("Denser", None, "a3"), ("Higher Z", "metal brightest", "a4"), ("Lower energy", None, "a5")], rowH=100)

table("u08-02", "dent-kv-tradeoff", "Choosing kilovoltage",
      "Collimation reduces the irradiated volume and so scatter.",
      "Two rows: lower kV, more photoelectric absorption, higher contrast, higher patient dose; higher kV, lower dose and contrast, more scatter.",
      ["Lower kV.", "Higher kV."],
      ["Lower kV", "Higher kV", "contrast", "scatter"],
      [("Lower kV", "More contrast, more dose"), ("Higher kV", "Less dose, more scatter")])

# u08-03 Biology
chain("u08-03", "dent-indirect-damage", "How X-rays damage DNA",
      "Cells are mostly water, so indirect damage predominates.",
      "A chain: X-ray ionises water; free radicals such as hydroxyl form; radicals attack DNA; repair fails; cell death, mutation or cancer.",
      ["Ionises water.", "Free radicals.", "DNA attacked.", "Faulty repair."],
      ["ionising", "free radicals", "hydroxyl radical", "indirect", "carcinogenesis"],
      [("Ionises water", None), ("Free radicals", "hydroxyl"), ("Attack DNA", "indirect damage")], "Cell death, mutation, cancer", endColour="bad")

table("u08-03", "dent-deterministic-stochastic", "Deterministic or stochastic?",
      "Dental doses are far below deterministic thresholds; stochastic risk is the concern.",
      "Two columns. Deterministic: threshold, severity rises with dose, e.g. mucositis, xerostomia after radiotherapy. Stochastic: no threshold, probability rises with dose, e.g. cancer.",
      ["Deterministic: threshold.", "Stochastic: no threshold."],
      ["Deterministic effects", "Stochastic effects", "threshold dose", "no safe threshold"],
      [("Deterministic", "Stochastic"), ("Threshold dose", "No safe threshold"), ("Severity rises", "Probability rises"), ("Mucositis, cataract", "Cancer")])

B.mk("u08-03", "dent-lnt", "graph", "The linear no-threshold model",
     "LNT assumes risk is proportional to dose with no safe lower limit, so doses are kept as low as reasonably practicable. Deterministic effects, by contrast, appear only above a threshold.",
     "Graph of risk against dose in arbitrary units: a straight line from the origin (stochastic, LNT), and a dashed line flat at zero until a threshold of 6, then rising (deterministic).",
     ["Stochastic (LNT): straight line from zero.", "Deterministic: zero until the threshold, then rising."],
     terms=["linear no-threshold (LNT)", "as low as reasonably practicable (ALARP)", "threshold dose"],
     range={"x": [0, 10], "y": [0, 10]}, ticks=[[2, 4, 6, 8, 10], []], height=[340, 320], xLabelBelow=True,
     axisLabels=["dose", "risk or severity"],
     curves=[{"expr": "0.8*x", "colour": "a1", "label": "stochastic (LNT)", "labelAt": [1.2, 6.4]},
             {"expr": "2.2*(x-6)", "colour": "bad", "dash": "6 4", "domain": [6, 10], "label": "deterministic", "labelAt": [7.4, 2.2]},
             {"expr": "0*x", "colour": "bad", "dash": "6 4", "domain": [0, 6]}],
     checks=[{"type": "point", "expr": "0.8*x", "x": 0, "y": 0, "name": "LNT risk starts at zero dose: no threshold"},
             {"type": "point", "expr": "2.2*(x-6)", "x": 6, "y": 0, "name": "deterministic effects begin only at the threshold"}])

# u08-04 Doses
stack("u08-04", "dent-dose-quantities", "From absorbed to effective dose",
      "Effective dose estimates stochastic risk for a reference person, not an individual.",
      "From top: absorbed dose, energy per kilogram, grays; equivalent dose, × radiation weighting factor (1 for X-rays), sieverts; effective dose, sum over organs × tissue weighting factors, sieverts.",
      ["Absorbed.", "Equivalent.", "Effective."],
      ["Absorbed dose", "Equivalent dose", "Effective dose", "tissue weighting factor", "grays"],
      [("Absorbed dose (Gy)", "energy per kg"), ("Equivalent dose (Sv)", "× radiation weighting (1 for X-rays)"), ("Effective dose (Sv)", "Σ organs × tissue weighting")], "")

table("u08-04", "dent-typical-doses", "Typical effective doses",
      "UK natural background is about 2.7 mSv (2,700 μSv) a year, much of it radon.",
      "Four rows: intraoral, a few μSv; panoramic, a few to about 20 μSv; CBCT, tens to several hundred μSv; medical CT head, far higher.",
      ["Intraoral.", "Panoramic.", "CBCT.", "Medical CT."],
      ["Intraoral", "panoramic", "Cone beam CT", "background radiation"],
      [("Intraoral", "A few μSv"), ("Panoramic", "A few to ~20 μSv"), ("CBCT", "Tens to hundreds of μSv"), ("Medical CT head", "Far higher")])

row("u08-04", "dent-dose-talk", "Talking about dose",
    "Record the justification and exposure in the notes.",
    "Three boxes: compare with days of natural background; explain it is taken only if it will change care; say the risk is very small, never none.",
    ["Background days.", "Changes care.", "Very small."],
    ["days of natural background", "change care", "very small"],
    [("Days of background", None, "a1"), ("Only if it changes care", None, "a4"), ("'Very small', not 'none'", None, "a3")])

# u08-05 IRR17, IR(ME)R
table("u08-05", "dent-irr-irmer", "Two sets of regulations",
      "One dentist may act in several IR(ME)R roles if trained for each.",
      "Two columns. IRR17: staff and public, HSE, registration, risk assessment, RPA, RPS, local rules. IR(ME)R 2017: patients, CQC in England, employer, referrer, practitioner, operator, MPE.",
      ["IRR17: staff.", "IR(ME)R: patients."],
      ["Ionising Radiations Regulations 2017", "Health and Safety Executive", "Ionising Radiation (Medical Exposure) Regulations 2017", "Care Quality Commission"],
      [("IRR17", "IR(ME)R 2017"), ("Staff and public", "Patients"), ("HSE enforces", "CQC enforces (England)"), ("RPA, RPS, local rules", "Duty holders, MPE")])

chain("u08-05", "dent-irmer-roles", "IR(ME)R duty holders",
      "The employer provides procedures, training records and quality assurance.",
      "A chain: referrer supplies clinical information; practitioner justifies the exposure; operator carries out practical aspects such as positioning; clinical evaluation recorded.",
      ["Referrer.", "Practitioner.", "Operator.", "Evaluation."],
      ["referrer", "practitioner", "operator", "clinical evaluation"],
      [("Referrer", "clinical information"), ("Practitioner", "justifies"), ("Operator", "positions, processes")], "Clinical evaluation recorded")

B.mk("u08-05", "dent-dose-limits", "barchart", "Annual effective dose limits (IRR17)",
     "Staff doses in a well-run dental practice are tiny. Patients have no dose limit: justification and optimisation protect them.",
     "Bar chart: employees 20 mSv a year; members of the public 1 mSv a year.",
     ["Employees 20 mSv.", "Public 1 mSv."],
     terms=["dose limits", "20 mSv", "1 mSv"],
     categories=["employee", "public"], values=[20, 1], range={"y": [0, 25]}, ticks=[5, 10, 15, 20, 25],
     axisLabels=["group", "mSv per year"], checks=[{"type": "mode", "value": "employee", "name": "the employee limit is twenty times the public limit"}])

# u08-06 Justification, optimisation
chain("u08-06", "dent-justification", "Justifying a radiograph",
      "Routine screening at fixed intervals for every patient is not justified.",
      "A chain: history and clinical examination; obtain previous images; would the result change management? weigh benefit against risk, guided by FGDP selection criteria; justified exposure.",
      ["History, exam.", "Previous images.", "Change management?", "Net benefit."],
      ["Justification", "net benefit", "change management", "FGDP selection criteria"],
      [("History and examination", None), ("Get previous images", "avoid repeats"), ("Will it change management?", None), ("Net benefit?", "selection criteria")],
      "Justified exposure")

radial("u08-06", "dent-optimisation", "Optimising the exposure",
       "Thyroid collars only when the thyroid is in or near the primary beam.",
       "Centre: lowest dose for a diagnostic image. Arms: rectangular collimation; fast receptors (F-speed, digital); film holders with beam aiming; 60–70 kV; diagnostic reference levels.",
       ["Rectangular collimation.", "Fast receptors.", "Holders.", "60–70 kV.", "DRLs."],
       ["Rectangular collimation", "fast receptors", "film holders", "diagnostic reference levels"],
       "Optimisation", [("Rectangular collimation", None), ("Fast receptors", "F-speed, digital"), ("Holders, beam aiming", "avoid retakes"), ("60–70 kV", None), ("Reference levels", None)], offset=0)

row("u08-06", "dent-radiograph-record", "What to record for every radiograph",
    "An unreported radiograph has given dose without benefit.",
    "Three boxes: the reason (justification); the views taken; a clinical evaluation of the findings.",
    ["Reason.", "Views.", "Evaluation."],
    ["reason for every radiograph", "views taken", "clinical evaluation"],
    [("Reason", "justification", "a1"), ("Views taken", None, "a3"), ("Clinical evaluation", "findings", "a4")])

# u08-07 Protection
radial("u08-07", "dent-protection-tools", "Time, distance, shielding",
       "Staff never hold a sensor or the tube head.",
       "Centre: staff protection. Arms: time; distance, outside the 1.5 m controlled area; shielding, walls or screens set by the risk assessment.",
       ["Time.", "Distance.", "Shielding."],
       ["time", "distance", "shielding", "controlled area"],
       "Staff and public", [("Time", None), ("Distance", "outside 1.5 m"), ("Shielding", "screens, walls")], offset=90)

table("u08-07", "dent-controlled-area", "The controlled area (intraoral sets)",
      "A warning light or sign shows when the set is ready to expose.",
      "Two rows: within 1.5 metres of the tube and patient; anywhere in the primary beam until attenuated.",
      ["1.5 m.", "Primary beam."],
      ["controlled area", "1.5 metres", "primary beam"],
      [("Within 1.5 m", "Of tube and patient"), ("Primary beam", "Until attenuated")])

table("u08-07", "dent-protection-special", "Special cases",
      "Lead aprons are not needed for routine dental radiography.",
      "Four rows: pregnant patient, fetal dose negligible, same justification; pregnant staff, tell employer, specific risk assessment; children, more radiosensitive; holding a patient, a carer, never staff.",
      ["Pregnant patient.", "Pregnant staff.", "Children.", "Holding."],
      ["pregnant patients", "Pregnant staff", "Children", "Lead aprons"],
      [("Pregnant patient", "Fetal dose negligible"), ("Pregnant staff", "Tell employer; assess"), ("Children", "More radiosensitive"), ("Holding a patient", "Carer, never staff")])

# u08-08 QA
radial("u08-08", "dent-qa-programme", "What the QA programme covers",
       "A physicist tests equipment at least every three years; staff check daily or weekly.",
       "Centre: QA programme. Arms: image quality; patient dose and DRLs; equipment; receptors and processing, including monitors; staff training; audit.",
       ["Image quality.", "Dose.", "Equipment.", "Receptors.", "Training.", "Audit."],
       ["quality assurance (QA) programme", "image quality", "critical examination", "monitors"],
       "QA programme", [("Image quality", None), ("Dose, DRLs", None), ("Equipment", "critical examination"), ("Receptors, monitors", None), ("Staff training", None), ("Audit", None)], offset=0)

B.mk("u08-08", "dent-image-grading", "barchart", "Image quality standard",
     "Two-point scale: A, diagnostically acceptable; N, not acceptable. Older audits used excellent, acceptable, unacceptable.",
     "Bar chart of the targets: at least 95% graded A; no more than 5% graded N.",
     ["A: at least 95%.", "N: at most 5%."],
     terms=["diagnostically acceptable", "diagnostically not acceptable", "95%"],
     categories=["A (minimum)", "N (maximum)"], values=[95, 5], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["grade", "% of radiographs"], checks=[{"type": "mode", "value": "A (minimum)", "name": "at least 95% should be grade A"}])

chain("u08-08", "dent-audit-cycle-xray", "Auditing image quality",
      "Common N causes: positioning errors, cone cutting, wrong exposure.",
      "A cycle: compare practice with the standard; identify causes of failure; plan changes; re-audit to confirm improvement.",
      ["Compare.", "Causes.", "Change.", "Re-audit."],
      ["audit", "standards", "Re-audit"],
      [("Compare with standard", "≥95% A"), ("Find causes", "positioning, cone cut"), ("Plan changes", None)], "Re-audit: loop closed")

# u08-09 Receptors
chain("u08-09", "dent-film-processing", "From exposure to film image",
      "A packet placed back to front gives a pale image with the lead foil pattern.",
      "A chain: X-rays form a latent image in silver halide; developer reduces exposed crystals to black silver; fixer removes unexposed crystals; wash and dry.",
      ["Latent image.", "Developer.", "Fixer.", "Wash."],
      ["silver halide", "latent image", "developer", "fixer", "lead foil"],
      [("Latent image", "silver halide"), ("Developer", "exposed → black silver"), ("Fixer", "removes unexposed")], "Wash and dry")

table("u08-09", "dent-digital-receptors", "Solid-state sensor or PSP plate",
      "Both go in single-use barrier envelopes (HTM 01-05).",
      "Two columns. Solid-state (CCD, CMOS): instant image, thick and rigid, smaller area. PSP plate: thin and flexible, laser-scanned, can scratch, fades if delayed.",
      ["Sensor: instant, rigid.", "PSP: thin, scanned."],
      ["Solid-state sensors", "Photostimulable phosphor (PSP) plates", "laser scanner"],
      [("Solid-state sensor", "PSP plate"), ("Instant image", "Laser-scanned"), ("Thick, rigid", "Thin, flexible"), ("Smaller area", "Scratches; fades")])

table("u08-09", "dent-digital-pros-cons", "Digital: gains and pitfalls",
      "F-speed film needs a similar exposure to PSP.",
      "Two columns. Gains: no chemicals, quick, easy storage, enhancement. Pitfalls: over-processing misleads, dose creep from wide latitude, data protection.",
      ["Gains.", "Pitfalls."],
      ["dose creep", "over-processing", "data protection"],
      [("Gains", "Pitfalls"), ("No chemicals", "Over-processing misleads"), ("Quick, easy to store", "Dose creep"), ("Adjustable display", "Secure storage needed")])

# u08-10 Bitewing, periapical
table("u08-10", "dent-bitewing-periapical", "Bitewing or periapical",
      "Vertical bitewings show more bone where loss is advanced.",
      "Two columns. Bitewing: crowns of both arches and alveolar crest, approximal caries, beam horizontal through contacts. Periapical: whole tooth with apex and 2–3 mm of bone, apical pathology, endodontics.",
      ["Bitewing: crowns, contacts.", "Periapical: apex."],
      ["Bitewings", "approximal caries", "Periapicals", "root apex"],
      [("Bitewing", "Periapical"), ("Crowns + alveolar crest", "Whole tooth + 2–3 mm bone"), ("Approximal caries", "Apical pathology"), ("Beam through contacts", "Endodontics, trauma")])

table("u08-10", "dent-paralleling-bisecting", "Paralleling or bisecting angle",
      "Paralleling is preferred; bisecting is used when paralleling is impossible.",
      "Two columns. Paralleling: receptor parallel to the tooth in a holder, beam at right angles, accurate and reproducible. Bisecting: beam at right angles to the bisector, elongation, foreshortening, zygomatic superimposition.",
      ["Paralleling: accurate.", "Bisecting: distortion."],
      ["paralleling technique", "bisecting angle technique", "elongation", "foreshortening"],
      [("Paralleling", "Bisecting angle"), ("Receptor ∥ tooth", "Beam ⟂ bisector"), ("Little distortion", "Elongation, foreshortening"), ("Reproducible", "Zygoma superimposed")])

chain("u08-10", "dent-intraoral-steps", "Taking an intraoral view",
      "Correct horizontal angulation avoids overlapping contacts.",
      "A sequence: explain, remove spectacles and appliances; assemble holder before placing; place receptor far enough to be parallel; align rectangular collimator with aiming ring; check and report the image.",
      ["Prepare.", "Assemble.", "Place.", "Align.", "Check."],
      ["Assemble holders", "aiming ring", "cone cutting", "report"],
      [("Explain, remove appliances", None), ("Assemble holder", "outside the mouth"), ("Place receptor parallel", None), ("Align collimator to ring", "no cone cut")], "Check and report", kind="sequence")

# u08-11 Occlusal
table("u08-11", "dent-occlusal-views", "Occlusal projections",
      "Useful for children and patients who cannot tolerate other receptors.",
      "Three rows: upper standard occlusal, 65–70 degrees down through the nose bridge, unerupted canines, supernumeraries; lower true occlusal, vertical through the floor of mouth, submandibular duct stones; lower oblique occlusal, submandibular gland region.",
      ["Upper standard.", "Lower true.", "Lower oblique."],
      ["upper standard occlusal", "lower true occlusal", "submandibular duct stones", "Lower oblique occlusals"],
      [("Upper standard (65–70°)", "Canines, supernumeraries"), ("Lower true (90°)", "Duct stones, expansion"), ("Lower oblique", "Submandibular region")])

table("u08-11", "dent-slob", "Parallax: the SLOB rule",
      "Two images with the tube moved between them, horizontally or vertically.",
      "Two rows: the object moves the same way as the tube, it is lingual or palatal; opposite way, buccal.",
      ["Same: lingual.", "Opposite: buccal."],
      ["Parallax", "SLOB rule", "Same Lingual, Opposite Buccal"],
      [("Moves same way as tube", "Lingual / palatal"), ("Moves opposite way", "Buccal")])

row("u08-11", "dent-canine-report", "Reporting a localised canine",
    "CBCT may be justified if resorption of adjacent roots is suspected.",
    "Three boxes: position; state of adjacent roots; any pathology.",
    ["Position.", "Adjacent roots.", "Pathology."],
    ["impacted upper canine", "adjacent roots", "pathology"],
    [("Position", "buccal or palatal", "a1"), ("Adjacent roots", "resorption?", "a3"), ("Pathology", None, "a4")])

# u08-12 Panoramic
radial("u08-12", "dent-panoramic-uses", "What a panoramic is (and is not) for",
       "Not justified as routine screening of all new patients.",
       "Centre: panoramic. Arms: third molars; developing dentitions; large lesions; jaw fractures; orthodontic assessment. Poor for early caries and fine periapical detail.",
       ["Third molars.", "Developing dentition.", "Large lesions.", "Fractures.", "Orthodontics."],
       ["third molars", "developing dentitions", "jaw fractures", "focal trough"],
       "Panoramic (DPT)", [("Third molars", None), ("Developing dentition", None), ("Large lesions", None), ("Jaw fractures", None), ("Orthodontics", "with examination")], offset=0)

table("u08-12", "dent-panoramic-errors", "Panoramic positioning errors",
      "Remove earrings, glasses and dentures to avoid ghost images.",
      "Six rows: chin low, smiling occlusal plane; chin high, frowning plane, palate over upper apices; too far forward, narrow blurred incisors; too far back, wide blurred incisors; rotated, one side wider; tongue down, dark band over upper apices.",
      ["Chin low.", "Chin high.", "Forward.", "Back.", "Rotated.", "Tongue."],
      ["Head tipped down", "Head tipped up", "too far forward", "Head rotated", "Tongue not against the palate"],
      [("Chin low", "'Smiling' occlusal plane"), ("Chin high", "'Frowning'; palate over apices"), ("Too far forward", "Narrow, blurred incisors"),
       ("Too far back", "Wide, blurred incisors"), ("Head rotated", "One side wider"), ("Tongue down", "Dark band over apices")])

chain("u08-12", "dent-ghost-image", "Why ghost images appear",
      "Only structures in the focal trough are sharp.",
      "A chain: the narrow beam passes slightly upwards; objects on the far side, such as the opposite ramus or earrings, are projected; they appear higher, larger and blurred on the other side.",
      ["Beam upwards.", "Far-side objects.", "Ghost."],
      ["ghost images", "focal trough", "earrings"],
      [("Beam angled slightly up", None), ("Far-side object in beam", "opposite ramus, earring"), ("Projected across", None)], "Ghost image, higher and blurred")

# u08-13 CBCT
table("u08-13", "dent-cbct-vs-ct", "CBCT compared with medical CT",
      "Metal artefacts can mimic or hide disease.",
      "Two columns. CBCT: cone beam, one rotation, lower dose, good bone and tooth detail, poor soft tissue contrast. Medical CT: far higher dose, better soft tissue.",
      ["CBCT: lower dose, poor soft tissue.", "CT: higher dose."],
      ["Cone beam CT (CBCT)", "voxels", "poor soft tissue contrast", "metal artefacts"],
      [("CBCT", "Medical CT"), ("Lower dose", "Far higher dose"), ("Good bone, teeth", "Better soft tissue")])

radial("u08-13", "dent-cbct-uses", "Justified uses of CBCT",
       "Not routine, and not first-line when intraoral or panoramic views would answer the question.",
       "Centre: CBCT. Arms: implant planning; lower third molar near the inferior alveolar canal; impacted teeth and resorption; complex endodontics; some jaw lesions and trauma.",
       ["Implants.", "Third molar.", "Impacted teeth.", "Endodontics.", "Lesions."],
       ["Implant planning", "inferior alveolar canal", "impacted teeth", "endodontics"],
       "CBCT", [("Implant planning", None), ("3rd molar near canal", None), ("Impacted teeth", "resorption"), ("Complex endodontics", None), ("Lesions, trauma", None)], offset=0)

row("u08-13", "dent-cbct-principles", "CBCT dose and reporting",
    "SEDENTEXCT and Radiation Protection 172 set basic principles.",
    "Three boxes: smallest field of view that answers the question; report the whole volume; specialist reporting for large fields including skull base and airway.",
    ["Smallest FOV.", "Whole volume.", "Specialist."],
    ["smallest FOV", "whole volume", "SEDENTEXCT"],
    [("Smallest field of view", "lower dose, sharper", "a4"), ("Report whole volume", None, "a1"), ("Large FOV: specialist", "skull base, airway", "a3")])

# u08-14 Selection criteria
B.mk("u08-14", "dent-bitewing-intervals", "barchart", "Bitewing interval by caries risk (adults)",
     "Reassess caries risk at every recall. High-risk intervals apply until no new or active lesions are seen.",
     "Bar chart of months between bitewings: high risk 6; moderate risk 12; low risk adults 24.",
     ["High: 6 months.", "Moderate: 12 months.", "Low (adult): 24 months."],
     terms=["High caries risk", "Moderate risk", "Low risk", "24 months"],
     categories=["high", "moderate", "low (adult)"], values=[6, 12, 24], range={"y": [0, 28]}, ticks=[6, 12, 18, 24],
     axisLabels=["caries risk", "months between bitewings"], checks=[{"type": "mode", "value": "low (adult)", "name": "low-risk adults have the longest interval"}])

table("u08-14", "dent-selection-situations", "Which radiograph for which situation",
      "Radiographs follow a history and clinical examination.",
      "Five rows: new patient with likely caries or periodontal disease, bitewings; symptomatic tooth, periapical; pockets 6 mm or more, periapicals or vertical bitewings; third molar removal, panoramic; orthodontics, panoramic after examination.",
      ["New patient.", "Symptomatic tooth.", "Deep pockets.", "Third molar.", "Orthodontics."],
      ["New patients", "Symptomatic teeth", "Periodontal disease", "Third molars", "Orthodontic assessment"],
      [("New patient", "Bitewings"), ("Symptomatic tooth", "Periapical"), ("Pockets ≥6 mm", "Periapicals, vertical BWs"), ("Third molar removal", "Panoramic"), ("Orthodontics", "Panoramic after exam")])

row("u08-14", "dent-selection-principles", "Selection criteria principles",
    "Record reasons for departing from the criteria.",
    "Three boxes: after history and examination; caries risk sets the bitewing interval; no routine panoramic screening.",
    ["After examination.", "Risk sets interval.", "No screening."],
    ["history and clinical examination", "caries risk", "routine panoramic screening"],
    [("After history, exam", None, "a1"), ("Caries risk sets interval", None, "a4"), ("No routine panoramic", None, "bad")])

# u08-15 Interpretation: caries, bone
chain("u08-15", "dent-reporting-system", "A systematic report",
      "Compare with previous images; radiographs show only a 2D shadow.",
      "A sequence: patient details, date, view and image quality; teeth; periodontal tissues; periapical tissues; rest of the image.",
      ["Details, quality.", "Teeth.", "Periodontal.", "Periapical.", "Rest."],
      ["image quality", "periodontal tissues", "periapical tissues", "radiolucency"],
      [("Details, view, quality", None), ("Teeth", "crowns, caries, roots"), ("Periodontal", "crest, lamina dura"), ("Periapical", None)], "Rest of the image", kind="sequence")

stack("u08-15", "dent-caries-depth", "Describing approximal caries depth",
      "Radiographs underestimate the true depth.",
      "From the surface inwards: outer half of enamel; inner half of enamel; outer third of dentine; middle third of dentine; inner third of dentine.",
      ["Outer enamel.", "Inner enamel.", "Outer dentine.", "Middle dentine.", "Inner dentine."],
      ["Approximal caries", "outer or inner half of enamel", "underestimate"],
      [("Outer half enamel", None), ("Inner half enamel", None), ("Outer third dentine", None), ("Middle third dentine", None), ("Inner third dentine", "near pulp")], "")

table("u08-15", "dent-bone-patterns", "Reading periodontal bone",
      "Bone loss as a percentage of root length feeds periodontitis staging.",
      "Four rows: health, crest 1–2 mm below CEJ; horizontal loss, several teeth evenly; vertical defect, one surface; furcation, radiolucency between roots.",
      ["Health.", "Horizontal.", "Vertical.", "Furcation."],
      ["alveolar crest", "Horizontal bone loss", "vertical (angular) defects", "Furcation involvement"],
      [("Health", "Crest 1–2 mm below CEJ"), ("Horizontal loss", "Several teeth, even"), ("Vertical defect", "One surface"), ("Furcation", "Between molar roots")])

# u08-16 Periapical and jaw lesions
chain("u08-16", "dent-apical-progression", "Apical periodontitis on radiographs",
      "Granuloma and radicular cyst cannot be reliably told apart radiographically.",
      "A sequence: pulp necrosis; widened PDL space and loss of lamina dura at the apex; well-defined periapical radiolucency (granuloma or cyst).",
      ["Necrosis.", "Widened PDL.", "Radiolucency."],
      ["apical periodontitis", "widening of the periodontal ligament space", "loss of the lamina dura", "radicular cyst"],
      [("Pulp necrosis", "radiographs lag"), ("Widened PDL space", None), ("Lamina dura lost", "at apex")], "Periapical radiolucency", kind="sequence", endColour="bad")

radial("u08-16", "dent-lesion-description", "Describing a jaw lesion",
       "The description narrows the differential and helps communication.",
       "Centre: jaw lesion. Arms: site; size and shape; margins; internal structure; effect on surrounding structures.",
       ["Site.", "Size, shape.", "Margins.", "Internal.", "Effects."],
       ["Site", "Margins", "Internal structure", "Effect on surrounding structures", "multilocular"],
       "Jaw lesion", [("Site", "bone, teeth"), ("Size, shape", "uni/multilocular"), ("Margins", "corticated? ill-defined?"), ("Internal", "lucent, opaque, mixed"), ("Effects", "displace, resorb, expand")], offset=0)

table("u08-16", "dent-lesion-red-flags", "Benign-looking or worrying?",
      "Suspected malignancy: suspected cancer pathway, NICE NG12.",
      "Two columns. Usually benign: well-defined, corticated margins. Worrying: ill-defined ragged moth-eaten bone, floating teeth, irregular PDL widening, lip numbness, rapid swelling, non-healing socket.",
      ["Corticated: usually benign.", "Ill-defined: worry."],
      ["Ill-defined, ragged margins", "Floating teeth", "numbness of the lip", "suspected cancer pathway"],
      [("Usually benign", "Worrying"), ("Well-defined", "Ill-defined, moth-eaten"), ("Corticated margin", "Floating teeth"), ("Slow, symptom-free", "Lip numbness, rapid swelling")])

# u08-17 Faults
table("u08-17", "dent-geometric-faults", "Positioning faults and causes",
      "Holders and beam-aiming devices prevent most of these.",
      "Six rows: elongation, angle too shallow; foreshortening, too steep; overlapping contacts, wrong horizontal angle; cone cutting, collimator misaligned; apices cut off, receptor not deep enough; motion blur.",
      ["Elongation.", "Foreshortening.", "Overlap.", "Cone cut.", "Apices cut.", "Blur."],
      ["Elongation", "foreshortening", "Overlapping contacts", "Cone cutting", "Motion blur"],
      [("Elongation", "Vertical angle too shallow"), ("Foreshortening", "Too steep"), ("Overlapping contacts", "Horizontal angle wrong"),
       ("Cone cutting", "Collimator not aligned"), ("Apices cut off", "Receptor not deep"), ("Motion blur", "Movement")])

table("u08-17", "dent-exposure-faults", "Exposure and processing faults",
      "A milky film from poor fixing darkens with time.",
      "Four rows: underexposure, pale and grainy; overexposure, dark and burnt out; back-to-front packet, pale with foil pattern; processing, fog from light leaks or old chemicals, stains.",
      ["Under.", "Over.", "Back to front.", "Processing."],
      ["Underexposure", "overexposure", "back-to-front", "fogging"],
      [("Underexposure", "Pale, grainy"), ("Overexposure", "Dark, burnt out"), ("Back-to-front packet", "Pale, foil pattern"), ("Processing", "Fog, stains, milky")])

row("u08-17", "dent-digital-artefacts", "Digital artefacts",
    "A retake must be justified again, not automatic.",
    "Three boxes: PSP scratches and bends, white lines; delayed scanning, fading; sensor saturation from overexposure.",
    ["Scratches.", "Fading.", "Saturation."],
    ["PSP plate scratches", "fade", "Saturation"],
    [("Scratches, bends", "white lines", "a1"), ("Delayed scan", "image fades", "a3"), ("Saturation", "overexposure", "bad")])

B.save()
