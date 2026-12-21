"""Dentistry 09, restorative dentistry, endodontics and prosthodontics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u09")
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


# u09-01 Assessment and planning
radial("u09-01", "dent-history-parts", "Taking a dental history",
       "The medical history is updated at every course of treatment.",
       "Centre: history. Arms: presenting complaint; dental history (attendance, anxiety, habits, expectations); medical history (conditions, medicines, allergies); social history (smoking, alcohol, diet, occupation).",
       ["Complaint.", "Dental.", "Medical.", "Social."],
       ["presenting complaint", "dental history", "medical history", "social history"],
       "History", [("Presenting complaint", None), ("Dental history", "attendance, anxiety"), ("Medical history", "medicines, allergies"), ("Social history", "smoking, diet")])

chain("u09-01", "dent-treatment-phases", "Phased treatment planning",
      "Present options, including no treatment, with costs and likely outcomes.",
      "A sequence: emergency phase, pain and infection; stabilisation, prevention, periodontal therapy, caries control; reassessment; definitive phase, endodontics, crowns, bridges, dentures, implants; maintenance, recall by risk (NICE CG19).",
      ["Emergency.", "Stabilisation.", "Reassessment.", "Definitive.", "Maintenance."],
      ["Emergency or urgent phase", "Stabilisation phase", "Reassessment", "Definitive phase", "Maintenance phase"],
      [("Emergency", "pain, infection"), ("Stabilisation", "prevention, perio, caries"), ("Reassess", "response, commitment"), ("Definitive", "endo, crowns, prostheses")],
      "Maintenance: recall by risk", kind="sequence")

table("u09-01", "dent-special-tests", "Special tests and what they show",
      "Tests are chosen from the history and examination findings.",
      "Five rows: sensibility tests, pulp response; percussion and palpation, periapical or periodontal inflammation; radiographs, by selection criteria; bite test, cracked tooth; study models and photographs, complex cases.",
      ["Sensibility.", "Percussion.", "Radiographs.", "Bite test.", "Models."],
      ["Sensibility tests", "Percussion", "Radiographs", "Tooth Slooth", "Study models"],
      [("Cold, electric", "Pulp sensibility"), ("Percussion, palpation", "Apical/periodontal"), ("Radiographs", "By selection criteria"), ("Bite test", "Cracked tooth"), ("Models, photos", "Complex cases")])

# u09-02 Consent
radial("u09-02", "dent-valid-consent", "Three conditions for valid consent",
       "Consent is a process, not a signature, and can be withdrawn at any time.",
       "Centre: valid consent. Arms: informed, including options, risks, benefits, costs and no treatment; capacity; voluntary.",
       ["Informed.", "Capacity.", "Voluntary."],
       ["valid", "informed", "capacity", "voluntarily"],
       "Valid consent", [("Informed", "options, risks, costs"), ("Capacity", None), ("Voluntary", "no pressure")], offset=90)

table("u09-02", "dent-montgomery", "Material risk (Montgomery, 2015)",
      "Disclose any risk that is material in either sense.",
      "Two rows: a risk a reasonable person in the patient's position would think significant; a risk the clinician knows this patient would think significant.",
      ["Reasonable person.", "This patient."],
      ["Montgomery v Lanarkshire Health Board", "material risk", "reasonable person"],
      [("Reasonable person test", "Would they think it significant?"), ("Particular patient test", "Would this patient?")])

chain("u09-02", "dent-capacity-test", "Assessing capacity (MCA 2005)",
      "An unwise decision does not by itself show lack of capacity. Under-16s may be Gillick competent.",
      "A chain: presume capacity; for this decision can the person understand, retain, weigh and communicate? If not, act in best interests, consulting carers or an attorney.",
      ["Presume.", "Four abilities.", "Best interests."],
      ["Mental Capacity Act 2005", "understand, retain, weigh", "best interests", "Gillick competent"],
      [("Presume capacity", None), ("Decision-specific test", "understand, retain"), ("Weigh, communicate", None)], "If lacking: best interests")

# u09-03 Occlusion
table("u09-03", "dent-occlusion-terms", "Occlusal positions and guidance",
      "Non-working side contacts are generally the most damaging interferences.",
      "Five rows: ICP, maximum intercuspation; RCP, first contact in the retruded hinge position; slide from RCP to ICP; canine guidance; group function.",
      ["ICP.", "RCP.", "Slide.", "Canine guidance.", "Group function."],
      ["intercuspal position (ICP)", "retruded contact position (RCP)", "slide", "canine guidance", "group function"],
      [("ICP", "Teeth fit most fully"), ("RCP", "Retruded hinge contact"), ("Slide", "RCP → ICP, usually small"), ("Canine guidance", "Canines alone"), ("Group function", "Several teeth")])

table("u09-03", "dent-conformative-reorganised", "Conformative or reorganised?",
      "Restorations should not introduce interferences or leave a tooth high.",
      "Two columns. Conformative: keep existing ICP and guidance, most simple work. Reorganised: new occlusion, often in RCP, when ICP is unsuitable or many teeth are restored, planned on articulated models.",
      ["Conformative.", "Reorganised."],
      ["conformative approach", "reorganised approach", "diagnostic wax-ups"],
      [("Conformative", "Reorganised"), ("Keep existing ICP", "New occlusion, often RCP"), ("Most simple work", "Many teeth restored"), ("Chairside check", "Articulator, wax-up")])

row("u09-03", "dent-occlusal-exam", "Examining the occlusion",
    "Mounted models on an articulator help in complex cases.",
    "Four boxes: stability of ICP and posterior stops; contacts with articulating paper and shim stock; guidance and interferences; signs of parafunction.",
    ["ICP stops.", "Contacts.", "Guidance.", "Parafunction."],
    ["articulating paper", "shim stock", "interferences", "parafunction"],
    [("ICP stability", "posterior stops", "a1"), ("Mark contacts", "paper, shim stock", "a3"), ("Guidance", "interferences?", "a4"), ("Parafunction", "facets, cusps", "a5")], rowH=100)

# u09-04 Cavity preparation
table("u09-04", "dent-black-classes", "G. V. Black's classification",
      "Black (1908) also set outline, resistance, retention and convenience form.",
      "Six rows: Class I pits and fissures; II approximal posterior; III approximal anterior, not incisal edge; IV approximal anterior with incisal edge; V cervical; VI cusp tips.",
      ["I.", "II.", "III.", "IV.", "V.", "VI."],
      ["G. V. Black", "Class I", "Class II", "Class V", "Class VI"],
      [("Class I", "Pits and fissures"), ("Class II", "Approximal, posterior"), ("Class III", "Approximal, anterior"), ("Class IV", "Anterior + incisal edge"), ("Class V", "Cervical"), ("Class VI", "Cusp tips")])

table("u09-04", "dent-old-new-prep", "Then and now",
      "Resistance and retention still matter for non-adhesive materials.",
      "Two columns. Black (amalgam): extension for prevention, fixed outline shapes, undercuts. Minimally invasive: shape set by caries and material, preserve marginal ridges, no undercuts for adhesives, seal non-cavitated lesions.",
      ["Black.", "Minimally invasive."],
      ["extension for prevention", "marginal ridges", "Minimally invasive"],
      [("Black (amalgam)", "Minimally invasive"), ("Extension for prevention", "Seal, don't drill, where suitable"), ("Fixed outline", "Set by caries extent"), ("Undercuts", "None for adhesives")])

table("u09-04", "dent-selective-zones", "Where to stop removing caries",
      "A good seal arrests the remaining bacteria.",
      "Two rows: periphery, remove to hard dentine for a seal; over the pulp in deep lesions, selective removal to soft or leathery dentine.",
      ["Periphery: hard.", "Over pulp: soft or leathery."],
      ["hard dentine", "selective removal to soft or leathery dentine", "Non-selective (complete) removal"],
      [("Periphery", "To hard dentine: seal"), ("Over pulp (deep)", "Leave soft/leathery")])

# u09-05 Moisture control
radial("u09-05", "dent-moisture-methods", "Moisture control methods",
       "Retraction cord and haemostatics control crevicular fluid.",
       "Centre: dry field. Arms: aspiration; absorbent materials; retraction of tongue and cheeks; retraction cord; rubber dam.",
       ["Aspiration.", "Absorbents.", "Retraction.", "Cord.", "Rubber dam."],
       ["aspiration", "absorbent materials", "retraction", "Gingival retraction cord", "rubber dam"],
       "Dry field", [("Aspiration", "high-volume"), ("Absorbents", "cotton rolls"), ("Soft tissue retraction", None), ("Retraction cord", "crevicular fluid"), ("Rubber dam", "best isolation")], offset=0)

chain("u09-05", "dent-rubber-dam-steps", "Placing rubber dam",
      "Use non-latex dam for latex allergy; check the patient can breathe comfortably.",
      "A sequence: choose a clamp and tie floss to it; punch holes to match; place clamp and dam; floss through contacts and invert at margins; dam frame.",
      ["Clamp, floss.", "Punch.", "Place.", "Floss, invert.", "Frame."],
      ["clamp", "Punch holes", "invert", "non-latex dam"],
      [("Clamp + floss safety line", None), ("Punch holes", None), ("Place clamp and dam", None), ("Floss contacts, invert", None)], "Frame; check breathing", kind="sequence")

table("u09-05", "dent-dam-when", "When rubber dam is used",
      "An inhaled object needs urgent hospital referral for a chest X-ray.",
      "Three rows: root canal treatment, mandatory; adhesive restorations, strongly recommended; impossible, record why and use alternatives carefully.",
      ["Mandatory for RCT.", "Recommended for adhesives.", "Record if impossible."],
      ["Rubber dam is mandatory for root canal treatment", "adhesive restorations", "inhaled"],
      [("Root canal treatment", "Mandatory"), ("Adhesive restorations", "Strongly recommended"), ("Genuinely impossible", "Record why")])

# u09-06 Posterior direct
table("u09-06", "dent-posterior-materials", "Choosing a posterior material",
      "Composite is the default, but very large cavities, poor isolation and high risk reduce its survival.",
      "Three rows: composite, appearance, minimal prep, technique sensitive; amalgam, durable, less sensitive, where permitted; glass ionomer, high risk, primary teeth, intermediate, wears in large load-bearing cavities.",
      ["Composite.", "Amalgam.", "Glass ionomer."],
      ["resin composite", "amalgam", "glass ionomer", "Bulk-fill"],
      [("Composite", "Default; needs isolation"), ("Amalgam", "Durable; where permitted"), ("Glass ionomer", "High risk; intermediate")])

chain("u09-06", "dent-class-ii-steps", "Restoring a Class II cavity",
      "Building the marginal ridge first turns a Class II into a Class I.",
      "A sequence: isolate and protect the adjacent tooth; sectional matrix, ring and wedge; build the marginal ridge; fill the Class I remainder; check contact with floss and remove overhangs; adjust occlusion, polish.",
      ["Isolate.", "Matrix.", "Marginal ridge.", "Fill.", "Check.", "Polish."],
      ["sectional matrix", "wedge", "marginal ridge", "overhangs"],
      [("Isolate", "protect neighbour"), ("Sectional matrix, wedge", "tight contact"), ("Build marginal ridge", "Class II → I"), ("Fill remainder", None), ("Floss contact", "remove overhangs")],
      "Adjust occlusion, polish", kind="sequence")

table("u09-06", "dent-restoration-failure", "Why posterior restorations fail",
      "Repair rather than replace partly failed restorations.",
      "Four rows: secondary caries; fracture of restoration or tooth; overhangs, plaque and bone loss; open contacts, food packing.",
      ["Secondary caries.", "Fracture.", "Overhang.", "Open contact."],
      ["secondary caries", "fracture", "Overhangs", "Open contacts"],
      [("Secondary caries", "High caries risk"), ("Fracture", "Bruxism, large cavity"), ("Overhang", "Plaque, bone loss"), ("Open contact", "Food packing")])

# u09-07 Anterior
stack("u09-07", "dent-layering", "Layering an anterior composite",
      "Take the shade first, before teeth dry and lighten.",
      "From the palate outwards: palatal enamel shell on a silicone key; dentine shades recreating the core; enamel shades for the surface; finish and polish for texture and gloss.",
      ["Palatal shell.", "Dentine.", "Enamel.", "Polish."],
      ["palatal enamel shell", "palatal key", "dentine shades", "enamel shades", "polishing"],
      [("Palatal enamel shell", "silicone key"), ("Dentine shades", "opaque core"), ("Enamel shades", "translucent surface"), ("Finish and polish", "texture, gloss")], "")

table("u09-07", "dent-anterior-classes", "Anterior cavity tips",
      "Non-carious cervical lesions may not need restoration.",
      "Three rows: Class III, palatal approach to keep labial enamel; Class IV, palatal key and short labial bevel; Class V, retraction cord or clamp, RMGI or composite.",
      ["Class III.", "Class IV.", "Class V."],
      ["Class III", "Class IV", "Class V", "palatal key"],
      [("Class III", "Palatal approach"), ("Class IV", "Palatal key, labial bevel"), ("Class V", "Cord or clamp; RMGI/composite")])

table("u09-07", "dent-aesthetic-bonding", "Composite bonding: pros and cons",
      "In the UK only registered dental professionals may provide whitening.",
      "Two columns. Pros: little or no preparation, reversible, repairable, closes diastemas. Cons: stains, chips, needs maintenance; whiten first to set the shade.",
      ["Pros.", "Cons."],
      ["diastemas", "reversible and repairable", "stain and chip", "Whitening"],
      [("Pros", "Cons"), ("Little or no prep", "Stains over time"), ("Reversible, repairable", "Chips"), ("Closes diastemas", "Maintenance, cost")])

# u09-08 Deep caries
table("u09-08", "dent-deep-lesion-ese", "Deep and extremely deep (ESE 2019)",
      "Preserving vitality avoids root canal treatment.",
      "Two rows: deep, inner quarter of dentine with hard or firm dentine between caries and pulp; extremely deep, through the entire dentine thickness.",
      ["Deep.", "Extremely deep."],
      ["deep lesion", "extremely deep lesion", "inner quarter of dentine"],
      [("Deep", "Inner ¼ dentine; firm zone left"), ("Extremely deep", "Through whole dentine")])

table("u09-08", "dent-removal-strategies", "Caries removal in deep lesions",
      "A well-sealed restoration is essential to arrest remaining caries.",
      "Three rows: selective to soft, one visit, ESE recommended; stepwise, two visits months apart, second visit risks exposure; non-selective to hard, avoid, exposure risk.",
      ["Selective.", "Stepwise.", "Non-selective."],
      ["Selective removal to soft dentine", "Stepwise removal", "Non-selective removal"],
      [("Selective to soft", "Recommended; one visit"), ("Stepwise", "Two visits; exposure risk"), ("Non-selective", "Avoid in deep lesions")])

chain("u09-08", "dent-exposure-management", "After a pulp exposure",
      "Antibiotics are not indicated for pulpitis.",
      "A chain: exposure; control bleeding with hypochlorite on a pledget; if controlled and no irreversible pulpitis, direct pulp cap or partial pulpotomy with calcium silicate; uncontrollable bleeding suggests deeper inflammation, full pulpotomy or pulpectomy.",
      ["Exposure.", "Haemostasis.", "Cap or pulpotomy.", "Else pulpectomy."],
      ["direct pulp capping", "pulpotomy", "sodium hypochlorite", "pulpectomy"],
      [("Exposure", None), ("Hypochlorite pledget", "bleeding stops?"), ("Yes: cap or partial pulpotomy", "calcium silicate")],
      "No: deeper pulpotomy or pulpectomy")

# u09-09 Wear
table("u09-09", "dent-wear-types", "Four types of tooth wear",
      "Most wear is multifactorial: erosion softens, mechanics remove.",
      "Four rows: erosion, non-bacterial acid, extrinsic or intrinsic; attrition, tooth on tooth, bruxism; abrasion, external objects such as brushing; abfraction, proposed cervical flexural loss.",
      ["Erosion.", "Attrition.", "Abrasion.", "Abfraction."],
      ["Erosion", "Attrition", "Abrasion", "Abfraction"],
      [("Erosion", "Acid: diet or reflux"), ("Attrition", "Tooth on tooth"), ("Abrasion", "Brushing, objects"), ("Abfraction", "Cervical flexure (proposed)")])

stack("u09-09", "dent-bewe", "BEWE scores",
      "Sextant scores are summed into a cumulative score that guides management.",
      "From 3 down to 0: 3, hard tissue loss over half the surface; 2, distinct defect under half; 1, initial loss of surface texture; 0, no wear.",
      ["3.", "2.", "1.", "0."],
      ["Basic Erosive Wear Examination (BEWE)", "cumulative score", "initial loss of surface texture"],
      [("3", ">50% of surface"), ("2", "Defect <50%"), ("1", "Surface texture lost"), ("0", "No wear")], "")

chain("u09-09", "dent-wear-management", "Managing tooth wear",
      "Palatal erosion of upper anteriors suggests an intrinsic cause: refer to the GP sensitively.",
      "A sequence: prevention (diet, straws, no brushing straight after acid, fluoride); refer if reflux or eating disorder suspected; monitor mild wear; restore for symptoms, function, appearance or rapid progression, often additive composite with the Dahl concept.",
      ["Prevent.", "Refer.", "Monitor.", "Restore."],
      ["prevention", "Monitor", "Dahl concept", "Additive composite"],
      [("Prevention", "diet, fluoride"), ("Refer if intrinsic", "reflux, eating disorder"), ("Monitor", "photos, models")], "Restore: additive composite, Dahl", kind="sequence")

# u09-10 Diagnosis
table("u09-10", "dent-pulpal-dx", "Pulpal diagnoses",
      "Always compare sensibility responses with control teeth.",
      "Four rows: reversible pulpitis, sharp short pain that stops with the stimulus; symptomatic irreversible, lingering or spontaneous pain, worse lying down; asymptomatic irreversible; necrosis, no response.",
      ["Reversible.", "Symptomatic irreversible.", "Asymptomatic irreversible.", "Necrosis."],
      ["reversible pulpitis", "symptomatic irreversible pulpitis", "pulp necrosis", "lingering"],
      [("Reversible pulpitis", "Short; stops with stimulus"), ("Symptomatic irreversible", "Lingers; spontaneous"), ("Asymptomatic irreversible", "Deep caries, no pain"), ("Necrosis", "No sensibility response")])

table("u09-10", "dent-periapical-dx", "Periapical diagnoses",
      "Trace a sinus with a gutta-percha point and a radiograph.",
      "Five rows: symptomatic apical periodontitis, tender to bite; asymptomatic, radiolucency only; acute apical abscess, rapid swelling; chronic apical abscess, draining sinus; condensing osteitis.",
      ["Symptomatic AP.", "Asymptomatic AP.", "Acute abscess.", "Chronic abscess.", "Condensing osteitis."],
      ["symptomatic apical periodontitis", "asymptomatic apical periodontitis", "acute apical abscess", "chronic apical abscess", "condensing osteitis"],
      [("Symptomatic AP", "Tender to bite"), ("Asymptomatic AP", "Radiolucency, no pain"), ("Acute apical abscess", "Rapid pain, swelling"), ("Chronic apical abscess", "Draining sinus"), ("Condensing osteitis", "Radiopacity")])

table("u09-10", "dent-sensibility-errors", "When sensibility tests mislead",
      "Electric tests check nerve response, not blood supply.",
      "Two columns. False negative: recent trauma, young teeth, heavily restored. False positive: anxious patient, multi-rooted tooth with partial necrosis.",
      ["False negative.", "False positive."],
      ["false negatives", "false positives", "electric pulp tests"],
      [("False negative", "False positive"), ("Recent trauma", "Anxious patient"), ("Young, immature teeth", "Partial necrosis"), ("Heavily restored", "Multi-rooted teeth")])

chain("u09-10", "dent-swelling-urgency", "Dental swelling: how urgent?",
      "Antibiotics only for spreading infection or systemic involvement (SDCEP).",
      "A chain: assess the swelling; airway compromise, call 999; spreading swelling, trismus, difficulty swallowing or fever with illness, same-day assessment and possible hospital referral; localised abscess, drain and remove the cause.",
      ["Assess.", "Airway: 999.", "Spreading: same day.", "Localised: drain."],
      ["same-day", "999", "drainage", "trismus"],
      [("Airway compromised?", "→ 999"), ("Spreading, trismus, fever?", "→ same day, hospital"), ("Localised", None)], "Drain and remove the cause")

# u09-11 Access and preparation
table("u09-11", "dent-access-shapes", "Access cavity shapes and canals",
      "Assess restorability before root treatment begins.",
      "Three rows: upper molar, triangular, look for MB2; lower premolar, oval; lower molar, trapezoid, two mesial and one or two distal canals.",
      ["Upper molar.", "Lower premolar.", "Lower molar."],
      ["straight-line access", "second mesiobuccal canal (MB2)", "trapezoid", "triangular"],
      [("Upper molar", "Triangular; find MB2"), ("Lower premolar", "Oval"), ("Lower molar", "Trapezoid; 2 mesial, 1–2 distal")])

chain("u09-11", "dent-working-length", "Establishing working length",
      "Record the length and reference point for each canal.",
      "A chain: glide path; electronic apex locator; radiograph with a file in place; working length 0.5–2 mm short of the radiographic apex, near the apical constriction.",
      ["Glide path.", "Apex locator.", "Radiograph.", "Length set."],
      ["Working length", "electronic apex locator", "apical constriction", "glide path"],
      [("Glide path", None), ("Electronic apex locator", None), ("Radiograph with file", "confirm path")], "0.5–2 mm short: apical constriction")

radial("u09-11", "dent-prep-errors", "Canal preparation errors",
       "Recapitulate and irrigate; inspect files and follow limits.",
       "Centre: errors. Arms: ledge; zip; perforation; transportation; instrument separation.",
       ["Ledge.", "Zip.", "Perforation.", "Transportation.", "Separation."],
       ["ledges", "zips", "perforations", "transportation", "instrument separation"],
       "Preparation errors", [("Ledge", None), ("Zip", None), ("Perforation", None), ("Transportation", None), ("Separated file", None)], offset=0)

# u09-12 Irrigation
chain("u09-12", "dent-irrigation-protocol", "A typical irrigation protocol",
      "Never mix hypochlorite and chlorhexidine in the canal.",
      "A sequence: rubber dam, side-vented needle loose 1–2 mm short; hypochlorite throughout shaping; EDTA after shaping for the smear layer; final hypochlorite with activation; dry with paper points.",
      ["Set up.", "Hypochlorite.", "EDTA.", "Final activated rinse.", "Dry."],
      ["side-vented needle", "sodium hypochlorite", "EDTA", "Activation", "paper points"],
      [("Dam, side-vented needle", "1–2 mm short"), ("Hypochlorite throughout", None), ("EDTA after shaping", "smear layer"), ("Final NaOCl, activated", None)],
      "Dry with paper points", kind="sequence")

radial("u09-12", "dent-biofilm-hiding", "Where bacteria escape instruments",
       "Micro-CT shows instruments leave much of the canal wall untouched.",
       "Centre: root canal biofilm. Arms: canal walls; isthmuses; lateral canals; dentinal tubules.",
       ["Walls.", "Isthmuses.", "Lateral canals.", "Tubules."],
       ["biofilms", "isthmuses", "lateral canals", "dentinal tubules"],
       "Canal biofilm", [("Untouched walls", None), ("Isthmuses", None), ("Lateral canals", None), ("Dentinal tubules", None)])

stack("u09-12", "dent-double-seal", "The interappointment seal",
      "Coronal leakage between visits allows reinfection.",
      "From top: glass ionomer outer seal; temporary material; sterile spacer; non-setting calcium hydroxide dressing in the canal. At least 3 to 4 mm thick.",
      ["Glass ionomer.", "Temporary.", "Spacer.", "Calcium hydroxide."],
      ["double seal", "sterile spacer", "non-setting calcium hydroxide", "3 to 4 mm"],
      [("Glass ionomer", "outer seal"), ("Temporary material", "≥3–4 mm total"), ("Sterile spacer", None), ("Calcium hydroxide", "in canal")], "")

# u09-13 Obturation
row("u09-13", "dent-obturation-ready", "Ready to obturate?",
    "The master cone fits at working length with tug-back.",
    "Four boxes: shaped; disinfected; dry; symptom-free with no persistent exudate.",
    ["Shaped.", "Disinfected.", "Dry.", "Symptom-free."],
    ["shaped", "disinfected", "dry", "tug-back"],
    [("Shaped", None, "a1"), ("Disinfected", None, "a3"), ("Dry", None, "a4"), ("No exudate", "symptom-free", "a5")], rowH=90)

table("u09-13", "dent-obturation-techniques", "Obturation techniques",
      "None has clearly better outcomes when done well.",
      "Four rows: cold lateral condensation; warm vertical compaction; single cone with calcium silicate sealer; carrier-based.",
      ["Cold lateral.", "Warm vertical.", "Single cone.", "Carrier."],
      ["Cold lateral condensation", "Warm vertical compaction", "Single-cone", "Carrier-based"],
      [("Cold lateral", "Spreader; well studied"), ("Warm vertical", "Fills irregularities"), ("Single cone", "Calcium silicate sealer"), ("Carrier-based", "Heated GP on core")])

table("u09-13", "dent-obturation-quality", "Judging a root filling",
      "Review usually at one year.",
      "Three rows: length, 0.5–2 mm from radiographic apex; density, no voids, continuous taper; extension errors, short leaves infection, overextended irritates.",
      ["Length.", "Density.", "Errors."],
      ["0.5 to 2 mm", "dense", "Short", "overextended"],
      [("Length", "0.5–2 mm short of apex"), ("Density", "No voids, tapered"), ("Short / over", "Infection / irritation")])

# u09-14 Outcomes
stack("u09-14", "dent-endo-outcome", "ESE outcome categories",
      "Healing can take up to four years (Strindberg).",
      "From best: favourable, no symptoms and normal PDL space; uncertain, lesion same size or smaller but not healed; unfavourable, signs of infection, new or larger lesion.",
      ["Favourable.", "Uncertain.", "Unfavourable."],
      ["favourable", "uncertain", "unfavourable", "Strindberg"],
      [("Favourable", "no symptoms, normal PDL"), ("Uncertain", "lesion same or smaller"), ("Unfavourable", "infection, lesion new or larger")], "")

table("u09-14", "dent-endo-success-factors", "What affects success",
      "Missed canals such as MB2 cause persistent infection.",
      "Three rows: pre-operative, periapical lesion presence and size; intra-operative, length, density, patency, no errors; post-operative, coronal restoration and cuspal coverage.",
      ["Pre-op.", "Intra-op.", "Post-op."],
      ["Pre-operative", "Intra-operative", "Post-operative", "coronal restoration"],
      [("Pre-operative", "Periapical lesion?"), ("Intra-operative", "Length, density, no errors"), ("Post-operative", "Coronal seal, cusp cover")])

chain("u09-14", "dent-endo-failure-options", "Options for a failing root filling",
      "Refer complex cases to a specialist endodontist.",
      "A sequence of options: monitor an uncertain shrinking lesion; non-surgical retreatment, usually first; surgical endodontics where retreatment is impossible or failed; extraction with or without replacement.",
      ["Monitor.", "Retreat.", "Surgery.", "Extract."],
      ["Non-surgical retreatment", "Surgical endodontics", "apicectomy", "Extraction"],
      [("Monitor", "shrinking lesion"), ("Non-surgical retreatment", "usually first"), ("Surgical endodontics", "apicectomy")], "Extraction ± replacement", kind="sequence")

# u09-15 Trauma
row("u09-15", "dent-trauma-red-flags", "Send to the emergency department",
    "Airway problems need a 999 call. Record how, when and where.",
    "Four boxes: head injury or loss of consciousness; vomiting; neck pain; suspected jaw or facial fracture.",
    ["Head injury.", "Vomiting.", "Neck pain.", "Facial fracture."],
    ["head injury", "urgent hospital assessment", "999 call"],
    [("Head injury, LOC", None, "bad"), ("Vomiting", None, "bad"), ("Neck pain", None, "bad"), ("Jaw/facial fracture", None, "bad")], rowH=90)

table("u09-15", "dent-injury-types", "Injuries and first management",
      "Follow IADT guidance.",
      "Five rows: enamel–dentine fracture, restore or reattach; complicated crown fracture, pulp cap or partial pulpotomy; root fracture, reposition and splint; concussion or subluxation, monitor; luxation, reposition and splint.",
      ["Crown fracture.", "Complicated.", "Root fracture.", "Concussion.", "Luxation."],
      ["enamel–dentine fractures", "Complicated crown fracture", "Root fractures", "Concussion", "luxation"],
      [("Enamel–dentine fracture", "Restore, reattach"), ("Complicated crown fracture", "Cap or partial pulpotomy"), ("Root fracture", "Reposition, splint"), ("Concussion, subluxation", "Monitor"), ("Luxation", "Reposition, splint")])

chain("u09-15", "dent-avulsion", "An avulsed permanent tooth",
      "Review at set intervals for necrosis, resorption and ankylosis.",
      "A chain: replant at the scene, holding the crown, brief rinse if dirty; if not, store in milk, saline or saliva, not water; flexible splint about two weeks; root canal treatment for mature teeth within about two weeks.",
      ["Replant.", "Or store.", "Splint.", "RCT."],
      ["replantation", "milk, saline", "flexible splint", "Avulsion"],
      [("Replant at scene", "hold the crown"), ("Else store", "milk, saline, saliva; not water"), ("Flexible splint", "~2 weeks")], "RCT for mature teeth within ~2 weeks")

# u09-16 Crowns
table("u09-16", "dent-coverage-options", "How much tooth to cover",
      "Crowning a vital tooth risks loss of vitality: a material risk.",
      "Two columns. Onlay or partial coverage: protects cusps, preserves tissue, bonded. Full crown: maximal retention, removes a large proportion of coronal tooth.",
      ["Onlay: conservative.", "Crown: more removal."],
      ["Onlays", "partial-coverage", "full-coverage crown", "loss of pulp vitality"],
      [("Onlay / partial", "Full crown"), ("Protects cusps", "Covers all"), ("Preserves tissue", "Removes much tooth"), ("Bonded", "Retentive form")])

radial("u09-16", "dent-prep-principles", "Principles of crown preparation",
       "Use water cooling and putty indices to guide reduction.",
       "Centre: preparation. Arms: preserve tooth and pulp; retention and resistance form; structural durability; marginal integrity; periodontal health.",
       ["Preservation.", "Retention.", "Durability.", "Margins.", "Periodontium."],
       ["Preservation of tooth structure", "Retention and resistance form", "Structural durability", "Marginal integrity", "Periodontal health"],
       "Crown preparation", [("Preserve tooth, pulp", "water cooling"), ("Retention, resistance", "small taper"), ("Durability", "enough reduction"), ("Marginal integrity", None), ("Periodontal health", "supracrestal")], offset=0)

chain("u09-16", "dent-crown-stages", "Clinical stages of a crown",
      "A good provisional protects the pulp, position and gingiva.",
      "A sequence: assess and plan with consent; prepare with putty indices; impression or scan with retraction, occlusion and shade; provisional; fit, check margins, contacts, occlusion and appearance, then cement.",
      ["Assess.", "Prepare.", "Impression.", "Provisional.", "Fit."],
      ["restorability", "putty indices", "provisional restoration", "fit stage"],
      [("Assess, consent", None), ("Prepare", "putty indices"), ("Impression or scan", "occlusion, shade"), ("Provisional", None)], "Fit, check, cement", kind="sequence")

# u09-17 Bridges
radial("u09-17", "dent-bridge-parts", "Parts of a bridge",
       "Clean under the pontic with floss threaders or interdental brushes.",
       "Centre: bridge. Arms: abutment, the supporting tooth; retainer, fixed to the abutment; pontic, the replacement tooth; connector, joining them.",
       ["Abutment.", "Retainer.", "Pontic.", "Connector."],
       ["abutment", "retainers", "pontic", "connectors"],
       "Bridge", [("Abutment", "supporting tooth"), ("Retainer", "on abutment"), ("Pontic", "replaces tooth"), ("Connector", "joins")])

table("u09-17", "dent-bridge-designs", "Bridge designs",
      "Single-retainer cantilever resin-bonded bridges debond less anteriorly.",
      "Four rows: fixed–fixed, retainers both ends; cantilever, one side; fixed–movable, with a joint; spring cantilever.",
      ["Fixed–fixed.", "Cantilever.", "Fixed–movable.", "Spring."],
      ["fixed–fixed", "cantilever", "fixed–movable", "spring"],
      [("Fixed–fixed", "Rigid, both ends"), ("Cantilever", "One side only"), ("Fixed–movable", "With a joint"), ("Spring cantilever", "Long arm")])

table("u09-17", "dent-rbb-vs-conventional", "Resin-bonded or conventional bridge",
      "Long spans and multiple pontics fail more often.",
      "Two columns. Resin-bonded: minimal preparation, cheaper, reversible, main failure debonding. Conventional: more retentive, heavy reduction, risk to pulp, suits heavily restored abutments.",
      ["Resin-bonded.", "Conventional."],
      ["Resin-bonded bridges", "Conventional bridges", "debonding", "minimally invasive"],
      [("Resin-bonded", "Conventional"), ("Minimal prep", "Heavy reduction"), ("Reversible, cheaper", "More retentive"), ("Fails by debonding", "Pulp risk"), ("Unrestored abutments", "Restored abutments")])

# u09-18 Complete dentures
table("u09-18", "dent-retention-support-stability", "Retention, support and stability",
      "Two implants greatly improve a lower denture (McGill consensus).",
      "Three rows: retention, resists displacement away, peripheral seal and saliva; support, resists movement towards, palate and ridges; stability, resists sideways movement, ridge shape and neutral zone.",
      ["Retention.", "Support.", "Stability."],
      ["Retention", "Support", "Stability", "peripheral seal", "neutral zone"],
      [("Retention", "Away: seal, saliva"), ("Support", "Towards: palate, ridges"), ("Stability", "Sideways: neutral zone")])

chain("u09-18", "dent-denture-stages", "Complete denture stages",
      "Review after about a week to ease sore spots.",
      "A sequence: primary impressions in stock trays; secondary impressions in special trays with border moulding; registration of vertical dimension and jaw relation; try-in in wax; fit; review.",
      ["Primary.", "Secondary.", "Registration.", "Try-in.", "Fit.", "Review."],
      ["Primary impressions", "Secondary (working) impressions", "Registration", "Try-in", "occlusal vertical dimension"],
      [("Primary impressions", "stock trays"), ("Secondary impressions", "special trays, border moulding"), ("Registration", "OVD, jaw relation"), ("Try-in in wax", None), ("Fit", None)],
      "Review at ~1 week", kind="sequence")

table("u09-18", "dent-denture-problems", "Denture problems",
      "A non-healing ulcer two weeks after adjustment needs urgent referral (NICE NG12).",
      "Four rows: denture stomatitis, red palate, Candida, night wear; angular cheilitis, reduced vertical dimension or Candida; excessive vertical dimension, clicking teeth and sore ridges; insufficient, collapsed appearance.",
      ["Stomatitis.", "Cheilitis.", "OVD too high.", "OVD too low."],
      ["Denture-related stomatitis", "Angular cheilitis", "Excessive vertical dimension", "collapsed appearance"],
      [("Denture stomatitis", "Candida; night wear"), ("Angular cheilitis", "Low OVD, Candida"), ("OVD too high", "Clicking, sore ridges"), ("OVD too low", "Collapsed face")])

# u09-19 Partial dentures
table("u09-19", "dent-kennedy", "Kennedy classification",
      "Extra saddles are modifications; free-end saddles tend to rotate.",
      "Four rows: Class I, bilateral free-end; Class II, unilateral free-end; Class III, unilateral bounded; Class IV, single bounded saddle crossing the midline anteriorly.",
      ["I.", "II.", "III.", "IV."],
      ["Kennedy classification", "bilateral free-end", "unilateral free-end", "unilateral bounded", "crossing the midline"],
      [("Class I", "Bilateral free-end"), ("Class II", "Unilateral free-end"), ("Class III", "Unilateral bounded"), ("Class IV", "Anterior, crosses midline")])

radial("u09-19", "dent-rpd-components", "Components of a partial denture",
       "Guide planes define the path of insertion.",
       "Centre: partial denture. Arms: saddles; rests (support); clasps with reciprocal arms (retention, bracing); connectors; indirect retainers.",
       ["Saddles.", "Rests.", "Clasps.", "Connectors.", "Indirect retainers."],
       ["Saddles", "Rests", "Clasps", "Connectors", "Indirect retainers"],
       "Partial denture", [("Saddles", "carry teeth"), ("Rests", "support"), ("Clasps", "retention, reciprocation"), ("Connectors", "plate, bar"), ("Indirect retainers", "resist rotation")], offset=0)

chain("u09-19", "dent-rpd-design", "Designing a partial denture",
      "Keep gingival margins free; consider a shortened dental arch.",
      "A sequence on surveyed models: saddles; support; retention; bracing; connectors.",
      ["Saddles.", "Support.", "Retention.", "Bracing.", "Connectors."],
      ["surveyed study models", "support", "retention", "bracing", "shortened dental arch"],
      [("Saddles", None), ("Support", "rests"), ("Retention", "clasps"), ("Bracing", "reciprocal arms")], "Connectors", kind="sequence")

# u09-20 Implants
table("u09-20", "dent-implant-assessment", "Implant suitability",
      "Treat periodontal disease first; explain cost, time and lifelong maintenance.",
      "Two columns. Medical: uncontrolled diabetes, smoking, head and neck radiotherapy, antiresorptives (MRONJ risk). Dental: periodontal disease, hygiene, bone volume, space, occlusion.",
      ["Medical.", "Dental."],
      ["Medical factors", "Dental factors", "medication-related osteonecrosis of the jaw", "antiresorptive"],
      [("Medical", "Dental"), ("Uncontrolled diabetes", "Periodontal disease"), ("Smoking", "Oral hygiene"), ("Radiotherapy", "Bone volume, space"), ("Antiresorptives (MRONJ)", "Occlusion")])

chain("u09-20", "dent-implant-stages", "Stages of implant treatment",
      "Altered sensation after lower implant surgery needs prompt review.",
      "A sequence: assessment, often CBCT; restoratively driven planning with wax-up and surgical guide; placement and osseointegration; restoration, screw-retained or cemented; maintenance.",
      ["Assess.", "Plan.", "Place.", "Restore.", "Maintain."],
      ["CBCT", "surgical guide", "osseointegration", "screw-retained"],
      [("Assess", "CBCT"), ("Plan", "wax-up, guide"), ("Place", "osseointegration"), ("Restore", "screw or cement")], "Maintenance for life", kind="sequence")

table("u09-20", "dent-implant-complications", "Implant complications",
      "Peri-implantitis is the main biological threat.",
      "Five rows: surgical, nerve injury, sinus perforation, bleeding; early failure, no osseointegration; biological, mucositis and peri-implantitis; mechanical, screw loosening, porcelain fracture; aesthetic, recession, grey show-through.",
      ["Surgical.", "Early failure.", "Biological.", "Mechanical.", "Aesthetic."],
      ["nerve injury", "Early failure", "Biological", "Mechanical", "Aesthetic"],
      [("Surgical", "Nerve, sinus, bleeding"), ("Early failure", "No osseointegration"), ("Biological", "Mucositis, peri-implantitis"), ("Mechanical", "Screws, porcelain"), ("Aesthetic", "Recession, grey show")])

# u09-21 Restoring root-filled teeth
B.mk("u09-21", "dent-ferrule", "blocks", "Building up a root-filled tooth",
     "A ferrule of 1.5–2 mm of sound dentine improves fracture resistance; posts do not strengthen teeth.",
     "Layers from crown to apex: crown with ferrule gripping 1.5–2 mm of sound dentine; core; post only if needed; at least 4–5 mm of gutta-percha apically.",
     ["Crown and ferrule.", "Core.", "Post if needed.", "4–5 mm gutta-percha."],
     terms=["ferrule", "1.5 to 2 mm", "core", "4 to 5 mm of gutta-percha"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Crown", "col": 0, "row": 0, "colour": "a1"}, {"label": "Ferrule: 1.5–2 mm sound dentine", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Core", "col": 0, "row": 1, "colour": "a3"}, {"label": "Replaces lost coronal tooth", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Post (only if needed)", "col": 0, "row": 2, "colour": "a4"}, {"label": "Retains core; does not strengthen", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Gutta-percha", "col": 0, "row": 3, "colour": "a5"}, {"label": "Keep ≥4–5 mm apical seal", "col": 1, "row": 3, "colour": "a5"}])

table("u09-21", "dent-post-types", "Fibre or metal post",
      "Over-preparing the post space risks perforation or fracture.",
      "Two rows: fibre posts, modulus closer to dentine; cast and prefabricated metal posts, stiffer.",
      ["Fibre.", "Metal."],
      ["Fibre posts", "prefabricated metal posts", "modulus"],
      [("Fibre post", "Modulus near dentine"), ("Cast / metal post", "Stiffer")])

table("u09-21", "dent-no-ferrule", "When there is no ferrule",
      "Place the definitive restoration promptly after root treatment.",
      "Three options when too little sound dentine stands above the margin: crown lengthening; orthodontic extrusion; reconsider the prognosis.",
      ["Crown lengthening.", "Extrusion.", "Reconsider."],
      ["crown lengthening", "orthodontic extrusion", "prognosis"],
      [("Crown lengthening", "Expose more dentine"), ("Orthodontic extrusion", "Bring root up"), ("Reconsider prognosis", "Extraction options")])

B.save()
