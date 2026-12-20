"""Dentistry 05, periodontology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u05")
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


# u05-01 Health
radial("u05-01", "dent-periodontium", "The four tissues of the periodontium",
       "The junctional epithelium forms the seal around the tooth.",
       "Centre: periodontium. Arms: gingiva with the junctional epithelium; periodontal ligament; cementum with Sharpey's fibres; alveolar bone, the lamina dura.",
       ["Gingiva.", "PDL.", "Cementum.", "Alveolar bone."],
       ["Gingiva", "Periodontal ligament", "Cementum", "Alveolar bone"],
       "Periodontium", [("Gingiva", "junctional epithelium seal"), ("Periodontal ligament", "fibres to bone"), ("Cementum", "Sharpey's fibres"), ("Alveolar bone", "lamina dura")])

stack("u05-01", "dent-supracrestal", "The supracrestal tissue attachment",
      "Restorations that invade it cause chronic inflammation and bone loss, so crown margins are not placed too deep.",
      "From the gingival margin down: sulcus; junctional epithelium; supracrestal connective tissue fibres; the alveolar crest. The middle two together are about 2 mm, formerly called biologic width.",
      ["Sulcus.", "Junctional epithelium.", "Connective tissue.", "Alveolar crest."],
      ["supracrestal tissue attachment", "biologic width", "2 mm", "junctional epithelium"],
      [("Gingival sulcus", "above the attachment"), ("Junctional epithelium", "part of ~2 mm"), ("Supracrestal fibres", "part of ~2 mm"), ("Alveolar crest", "bone")], "")

table("u05-01", "dent-gingival-health", "Clinical gingival health (2017)",
      "Health can also exist on a reduced periodontium after successful treatment.",
      "Three rows on an intact periodontium: bleeding on probing at fewer than 10% of sites; probing depths 3 mm or less; no attachment or bone loss.",
      ["BOP under 10%.", "Depths 3 mm or less.", "No loss."],
      ["clinical gingival health on an intact periodontium", "fewer than 10%", "reduced periodontium"],
      [("Bleeding on probing", "<10% of sites"), ("Probing depth", "≤3 mm"), ("Attachment, bone", "No loss")])

radial("u05-01", "dent-gingival-defences", "Host defences at the gingival margin",
       "Neutrophil defects such as leukocyte adhesion deficiency cause severe early periodontitis.",
       "Centre: the sulcus. Arms: junctional epithelium turnover; gingival crevicular fluid with antibodies and complement; neutrophil traffic; saliva.",
       ["Turnover.", "Crevicular fluid.", "Neutrophils.", "Saliva."],
       ["gingival crevicular fluid", "neutrophils", "leukocyte adhesion deficiency"],
       "Gingival sulcus", [("Epithelial turnover", "shedding"), ("Crevicular fluid", "antibodies, complement"), ("Neutrophils", "constant traffic"), ("Saliva", None)])

# u05-02 Gingivitis
chain("u05-02", "dent-gingival-lesion", "From initial lesion to periodontitis",
      "Page and Schroeder (1976). The established lesion is still reversible.",
      "A sequence: initial lesion at 2–4 days, vasodilation and neutrophils; early lesion at about a week, lymphocytes and collagen loss; established lesion, plasma cells, reversible; advanced lesion with attachment and bone loss is periodontitis.",
      ["Initial.", "Early.", "Established.", "Advanced."],
      ["Initial lesion", "Early lesion", "Established lesion", "advanced lesion", "Page and Schroeder"],
      [("Initial (2–4 days)", "vasodilation, neutrophils"), ("Early (~1 week)", "lymphocytes, collagen loss"), ("Established", "plasma cells; reversible")],
      "Advanced: periodontitis", kind="sequence", endColour="bad")

table("u05-02", "dent-gingivitis-extent", "Gingivitis case (2017)",
      "Bleeding is the most reliable sign, and it is usually painless.",
      "Two rows on an intact periodontium with no attachment loss: localised, bleeding at 10–30% of sites; generalised, more than 30%.",
      ["Localised 10–30%.", "Generalised over 30%."],
      ["bleeding on probing", "localised", "generalised"],
      [("Localised", "BOP 10–30% of sites"), ("Generalised", "BOP >30% of sites")])

radial("u05-02", "dent-gingivitis-modifiers", "Factors that amplify gingivitis",
       "Smoking reduces bleeding and can mask disease.",
       "Centre: plaque response. Arms: hormones (puberty, pregnancy); poorly controlled diabetes; smoking; retentive factors; medicines (phenytoin, ciclosporin, calcium channel blockers).",
       ["Hormones.", "Diabetes.", "Smoking.", "Retentive factors.", "Medicines."],
       ["Modifying factors", "pregnancy", "phenytoin, ciclosporin and calcium channel blockers", "plaque-retentive factors"],
       "Response to plaque", [("Hormones", "puberty, pregnancy"), ("Diabetes", "poorly controlled"), ("Smoking", "masks bleeding"), ("Retentive factors", "overhangs, crowding"),
                              ("Medicines", "enlargement: phenytoin, nifedipine")], offset=0)

# u05-03 Pathogenesis
chain("u05-03", "dent-perio-pathogenesis", "How periodontitis destroys tissue",
      "Page and Kornman: bacteria are essential but not sufficient; the host response decides the outcome.",
      "A chain: dysbiotic biofilm with keystone pathogens; LPS triggers neutrophils and macrophages; cytokines (IL-1β, TNF-α, IL-6) and PGE2; MMPs degrade collagen and the junctional epithelium migrates, forming a pocket; RANKL outweighs OPG and osteoclasts resorb bone.",
      ["Dysbiosis.", "Immune activation.", "Cytokines.", "Pocket.", "Bone loss."],
      ["keystone pathogens", "lipopolysaccharide", "Matrix metalloproteinases", "periodontal pocket", "RANKL", "osteoprotegerin"],
      [("Dysbiotic biofilm", "keystone P. gingivalis"), ("LPS activates immunity", "neutrophils, macrophages"), ("IL-1β, TNF-α, IL-6, PGE2", None), ("MMPs degrade collagen", "pocket forms")],
      "RANKL > OPG: bone loss", endColour="bad")

table("u05-03", "dent-red-complex", "The red complex",
      "Socransky (1998): most strongly associated with deep pockets.",
      "Three rows: Porphyromonas gingivalis, a keystone pathogen; Tannerella forsythia; Treponema denticola.",
      ["P. gingivalis.", "T. forsythia.", "T. denticola."],
      ["red complex", "Porphyromonas gingivalis", "Tannerella forsythia", "Treponema denticola"],
      [("Porphyromonas gingivalis", "Keystone pathogen"), ("Tannerella forsythia", "Gram-negative anaerobe"), ("Treponema denticola", "Spirochaete")])

table("u05-03", "dent-rankl-opg", "The bone balance",
      "Osteoclasts are activated when RANKL wins.",
      "Two rows: RANKL drives osteoclast activation and bone loss; OPG is its decoy receptor, protecting bone.",
      ["RANKL: resorption.", "OPG: decoy."],
      ["RANKL", "osteoprotegerin (OPG)", "osteoclasts"],
      [("RANKL", "Activates osteoclasts"), ("OPG (decoy)", "Blocks RANKL, protects bone")])

# u05-04 Risk
table("u05-04", "dent-perio-risk", "Risk factors for periodontitis",
      "Smoking is the most important modifiable factor.",
      "Three rows. Modifiable: smoking, poorly controlled diabetes, plaque, stress, obesity. Non-modifiable: age, genetics, family history, Down syndrome. Social: lower socioeconomic position.",
      ["Modifiable.", "Non-modifiable.", "Social."],
      ["Modifiable", "Non-modifiable", "Social", "smoking"],
      [("Modifiable", "Smoking, diabetes, plaque"), ("Non-modifiable", "Age, genetics, Down syndrome"), ("Social", "Lower socioeconomic position")])

radial("u05-04", "dent-smoking-perio", "How smoking harms the periodontium",
       "Former smokers' risk falls towards that of never-smokers.",
       "Centre: smoking. Arms: impaired neutrophils and antibodies; reduced blood flow masking bleeding; pathogenic flora; impaired healing and poorer treatment response.",
       ["Neutrophils.", "Blood flow.", "Flora.", "Healing."],
       ["neutrophil function", "masking bleeding", "impairs healing", "dose-dependent"],
       "Smoking", [("Immunity impaired", "neutrophils, antibodies"), ("Blood flow reduced", "masks bleeding"), ("Pathogenic flora", None), ("Healing impaired", "poorer response")])

chain("u05-04", "dent-diabetes-perio", "Diabetes and periodontitis: two ways",
      "Periodontal treatment produces a modest reduction in HbA1c.",
      "A loop: poor glycaemic control; advanced glycation end products bind RAGE, raising cytokines; worse periodontitis; periodontal inflammation worsens glycaemic control.",
      ["Poor control.", "AGEs bind RAGE.", "Worse periodontitis.", "Worse control."],
      ["bidirectional", "Advanced glycation end products", "RAGE", "HbA1c"],
      [("Poor glycaemic control", None), ("AGEs bind RAGE", "more cytokines"), ("Worse periodontitis", None)], "Inflammation worsens glycaemic control", endColour="bad")

# u05-05 Systemic
table("u05-05", "dent-perio-systemic", "What the evidence shows",
      "Associations are not proof that treatment prevents disease.",
      "Three rows: diabetes, bidirectional, treatment modestly lowers HbA1c; cardiovascular disease, more events in observational studies, no trials showing fewer heart attacks; pregnancy, linked to preterm birth, treatment has not consistently helped.",
      ["Diabetes.", "Cardiovascular.", "Pregnancy."],
      ["Diabetes", "Atherosclerotic cardiovascular disease", "Adverse pregnancy outcomes", "surrogate markers"],
      [("Diabetes", "Treatment lowers HbA1c a little"), ("Cardiovascular", "Surrogates improve; events unproven"), ("Pregnancy", "Treatment: inconsistent benefit")])

radial("u05-05", "dent-perio-links", "Possible mechanisms",
       "Shared risk factors can produce an association with no direct causal link.",
       "Centre: periodontitis and systemic disease. Arms: bacteraemia through ulcerated pocket epithelium; systemic inflammation (CRP, cytokines); molecular mimicry; shared risk factors (confounding).",
       ["Bacteraemia.", "Inflammation.", "Mimicry.", "Confounding."],
       ["bacteraemia", "systemic inflammation", "molecular mimicry", "confounding"],
       "Mouth–body link", [("Bacteraemia", "ulcerated pockets"), ("Systemic inflammation", "CRP, cytokines"), ("Molecular mimicry", None), ("Shared risk factors", "confounding")])

row("u05-05", "dent-perio-team-actions", "What the dental team does",
    "Good mouth care in frail residents reduces aspiration pneumonia risk.",
    "Three boxes: ask about diabetes and cardiovascular disease; very brief advice on shared risks; liaise with medical teams, for example suggesting diabetes screening.",
    ["Ask.", "Advise.", "Liaise."],
    ["very brief advice", "diabetes screening", "aspiration pneumonia"],
    [("Ask", "diabetes, CVD", "a1"), ("Advise", "shared risk factors", "a3"), ("Liaise", "diabetes screening", "a4")])

# u05-06 BPE
table("u05-06", "dent-bpe-codes", "BPE codes",
      "WHO 621 probe: black band 3.5–5.5 mm. Record the highest code per sextant; a sextant needs at least two teeth.",
      "Six rows: 0 healthy; 1 bleeding; 2 calculus or retentive factor, pockets under 3.5 mm; 3 pockets 3.5–5.5 mm, band partly visible; 4 over 5.5 mm, band disappears; asterisk, furcation involvement.",
      ["0.", "1.", "2.", "3.", "4.", "*."],
      ["WHO 621 probe", "black band", "sextants", "highest code", "furcation involvement"],
      [("0", "Healthy"), ("1", "Bleeding on probing"), ("2", "Calculus or overhang; <3.5 mm"), ("3", "3.5–5.5 mm: band partly seen"), ("4", ">5.5 mm: band disappears"), ("*", "Furcation involvement")])

table("u05-06", "dent-bpe-children", "Simplified BPE for children",
      "Index teeth: 16, 11, 26, 36, 31, 46.",
      "Two rows: ages 7 to 11, codes 0 to 2 only, to avoid false pockets from erupting teeth; ages 12 to 17, the full codes.",
      ["7–11: 0–2.", "12–17: full."],
      ["simplified BPE", "six index teeth", "false pockets"],
      [("Age 7–11", "Codes 0–2 only"), ("Age 12–17", "Full codes")])

B.mk("u05-06", "dent-cal", "barchart", "Probing depth, recession and attachment (illustrative)",
     "Clinical attachment level is probing depth plus recession: here 4 + 2 = 6 mm from the CEJ to the pocket base.",
     "Bar chart for one illustrative site: probing depth 4 mm, recession 2 mm, clinical attachment level 6 mm.",
     ["Probing depth 4 mm.", "Recession 2 mm.", "CAL 6 mm."],
     terms=["clinical attachment level (CAL)", "Recession", "Probing depth"],
     categories=["probing depth", "recession", "CAL"], values=[4, 2, 6], range={"y": [0, 7]}, ticks=[1, 2, 3, 4, 5, 6, 7],
     axisLabels=["measurement", "mm"], checks=[{"type": "mode", "value": "CAL", "name": "CAL is the largest: probing depth plus recession"}])

# u05-07 Classification
table("u05-07", "dent-2017-classification", "The 2017 classification",
      "Peri-implant conditions are classified alongside periodontal ones.",
      "Four rows: health and gingival diseases; periodontitis (necrotising, systemic manifestation, periodontitis by stage, grade and extent); other conditions (abscess, endo-perio, mucogingival, occlusal trauma); peri-implant diseases.",
      ["Health, gingival.", "Periodontitis.", "Other.", "Peri-implant."],
      ["necrotising periodontal diseases", "periodontitis as a manifestation of systemic disease", "Peri-implant diseases and conditions", "mucogingival deformities"],
      [("Health, gingival diseases", "Intact or reduced"), ("Periodontitis", "Stage, grade, extent"), ("Other conditions", "Abscess, endo-perio, recession"), ("Peri-implant", "Mucositis, peri-implantitis")])

table("u05-07", "dent-1999-vs-2017", "Why the classification changed",
      "Many 1999 cases overlapped between chronic and aggressive.",
      "Two columns. 1999: chronic and aggressive as separate diseases, by age and rate. 2017: one disease described by stage (severity, complexity), grade (rate, risk) and extent.",
      ["1999: chronic or aggressive.", "2017: one disease, staged and graded."],
      ["chronic", "aggressive", "severity and complexity", "rate of progression"],
      [("1999", "2017"), ("Chronic vs aggressive", "One disease"), ("Split by age, rate", "Stage: severity"), ("Overlapping cases", "Grade: rate; plus extent")])

radial("u05-07", "dent-describe-periodontitis", "Three descriptors of periodontitis",
       "Extent: localised, generalised or molar–incisor pattern.",
       "Centre: periodontitis. Arms: stage, severity and complexity; grade, rate and risk; extent.",
       ["Stage.", "Grade.", "Extent."],
       ["stage", "grade", "extent", "molar–incisor pattern"],
       "Periodontitis", [("Stage", "severity, complexity"), ("Grade", "rate, risk"), ("Extent", "localised, generalised, MIP")], offset=90)

# u05-08 Staging and grading
stack("u05-08", "dent-staging", "Stage by bone loss at the worst site (BSP)",
      "Tooth loss and complexity can raise the stage.",
      "From top: stage I, under 15% (or under 2 mm attachment loss); stage II, coronal third (15–33%); stage III, middle third; stage IV, apical third.",
      ["Stage I.", "Stage II.", "Stage III.", "Stage IV."],
      ["Stage I", "Stage II", "Stage III", "Stage IV", "radiographic bone loss"],
      [("Stage I", "<15% bone loss"), ("Stage II", "coronal third, 15–33%"), ("Stage III", "middle third"), ("Stage IV", "apical third")], "")

B.mk("u05-08", "dent-grading", "graph", "Grade from bone loss and age",
     "The grade index is % bone loss at the worst site ÷ age. Example: 30% at age 50 gives 0.6, grade B. Heavy smoking or HbA1c ≥ 53 mmol/mol pushes towards grade C.",
     "Graph of percentage bone loss against age. A line at index 0.5 (y = 0.5 × age) separates grade A below from grade B; a line at index 1.0 (y = age) separates grade B from grade C above. A point at age 50, 30% sits between them, in grade B.",
     ["Below the 0.5 line: grade A.", "Between the lines: grade B.", "Above the 1.0 line: grade C.", "Example: 50 years, 30%: index 0.6, grade B."],
     terms=["Grade index", "grade A", "grade B", "grade C", "HbA1c"],
     range={"x": [20, 80], "y": [0, 100]}, ticks=[[30, 40, 50, 60, 70, 80], [20, 40, 60, 80, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["age / years", "% bone loss at worst site"],
     curves=[{"expr": "0.5*x", "colour": "a4", "label": "index 0.5", "labelAt": [62, 26]},
             {"expr": "x", "colour": "bad", "label": "index 1.0", "labelAt": [23, 44], "domain": [20, 80]}],
     points=[{"x": 50, "y": 30, "label": "50 y, 30%: B"}],
     checks=[{"type": "point", "expr": "0.5*x", "x": 60, "y": 30, "name": "on the lower line, 30% at age 60 is index 0.5"},
             {"type": "point", "expr": "x", "x": 50, "y": 50, "name": "on the upper line, 50% at age 50 is index 1.0"},
             {"type": "point", "expr": "0.6*x", "x": 50, "y": 30, "name": "30% at age 50 is index 0.6: between the lines, grade B"}])

table("u05-08", "dent-grade-modifiers", "Grade modifiers",
      "Lighter smoking or milder hyperglycaemia moves a case towards grade B.",
      "Two rows: smoking 10 or more cigarettes a day, towards grade C; HbA1c 7.0% (53 mmol/mol) or more, towards grade C.",
      ["Smoking 10+ a day.", "HbA1c 53+."],
      ["10 or more cigarettes a day", "53 mmol/mol"],
      [("Smoking ≥10 a day", "Towards grade C"), ("HbA1c ≥53 mmol/mol", "Towards grade C")])

# u05-09 Necrotising, abscess
radial("u05-09", "dent-necrotising-predisposing", "What predisposes to necrotising disease",
       "Organisms: fusiforms, spirochaetes (Treponema) and Prevotella intermedia.",
       "Centre: necrotising gingivitis. Arms: poor oral hygiene; smoking; psychological stress; sleep deprivation; malnutrition; immunosuppression including HIV.",
       ["Hygiene.", "Smoking.", "Stress.", "Sleep.", "Malnutrition.", "Immunosuppression."],
       ["poor oral hygiene", "psychological stress", "malnutrition", "immunosuppression", "Prevotella intermedia"],
       "Necrotising disease", [("Poor oral hygiene", None), ("Smoking", None), ("Stress", None), ("Sleep deprivation", None), ("Malnutrition", None), ("Immunosuppression", "incl. HIV")], offset=0)

table("u05-09", "dent-necrotising-spectrum", "Necrotising gingivitis, periodontitis, stomatitis",
      "Features: painful punched-out papillae, grey slough, bleeding, halitosis.",
      "Three rows: necrotising gingivitis, confined to the gingiva; necrotising periodontitis, adds attachment and bone loss; necrotising stomatitis, spreads beyond the gingiva.",
      ["NG.", "NP.", "NS."],
      ["necrotising gingivitis (NG)", "necrotising periodontitis (NP)", "necrotising stomatitis (NS)", "punched-out, ulcerated papillae"],
      [("Necrotising gingivitis", "Gingiva: punched-out papillae"), ("Necrotising periodontitis", "+ attachment, bone loss"), ("Necrotising stomatitis", "Beyond the gingiva")])

table("u05-09", "dent-abscess-compare", "Periodontal or periapical abscess?",
      "Endodontic–periodontal lesions combine both.",
      "Two columns. Periodontal: in a pre-existing pocket, deep pocket with pus, tooth responds to sensibility tests. Periapical: from a non-vital pulp, swelling near the apex, tooth does not respond, periapical radiolucency.",
      ["Periodontal: vital, pocket.", "Periapical: non-vital, apex."],
      ["periodontal abscess", "periapical abscess", "pulp sensibility tests", "periapical radiolucency"],
      [("Periodontal", "Periapical"), ("In a deep pocket", "From non-vital pulp"), ("Tooth responds", "Tooth does not respond"), ("Pus on probing", "Apical radiolucency")])

# u05-10 OHI
table("u05-10", "dent-interdental-aids", "Choosing an interdental aid",
      "Interdental brushes are most effective where they fit.",
      "Four rows: interdental brushes, sized to the space, open embrasures; floss, tight contacts, weak evidence; single-tufted brushes, furcations, last molars, implants; wooden sticks and water flossers, alternatives.",
      ["Interdental brushes.", "Floss.", "Single-tufted.", "Alternatives."],
      ["Interdental brushes", "Floss", "Single-tufted brushes", "water flossers"],
      [("Interdental brushes", "Open spaces; most effective"), ("Floss", "Tight contacts; weak evidence"), ("Single-tufted brush", "Furcations, implants"), ("Sticks, water flossers", "Some evidence")])

chain("u05-10", "dent-ohi-behaviour", "Instruction that changes behaviour",
      "Knowing what to do is not enough.",
      "A chain: explore the patient's goals; specific planning of when and where; self-monitoring; feedback with plaque and bleeding scores; review.",
      ["Goals.", "Planning.", "Self-monitoring.", "Feedback.", "Review."],
      ["motivational interviewing", "specific planning", "self-monitoring", "plaque and bleeding scores"],
      [("Explore goals", "motivational interviewing"), ("Specific plan", "when, where"), ("Self-monitoring", None), ("Feedback", "plaque, bleeding scores")], "Review")

row("u05-10", "dent-brushing-method", "Modified Bass technique",
    "Powered oscillating–rotating brushes reduce plaque slightly more than manual.",
    "Three boxes: bristles at about 45 degrees into the sulcus; short vibratory strokes; every surface systematically, two minutes twice daily.",
    ["45 degrees.", "Short strokes.", "Systematic."],
    ["modified Bass technique", "45 degrees", "two minutes"],
    [("45° into the sulcus", None, "a1"), ("Short vibratory strokes", None, "a3"), ("Every surface", "2 min, twice daily", "a4")])

# u05-11 PMPR
table("u05-11", "dent-scaling-instruments", "Hand or powered instruments",
      "Clinical outcomes are similar; choose by site, deposits and patient.",
      "Two columns. Hand: sickles supragingivally, curettes such as Gracey, fine tactile control. Powered: ultrasonic or sonic, water spray, efficient and gentle, but aerosols.",
      ["Hand: tactile.", "Powered: aerosols."],
      ["sickle scalers", "Gracey curettes", "ultrasonic", "aerosols"],
      [("Hand", "Powered"), ("Sickle (supragingival)", "Ultrasonic or sonic"), ("Curettes (Gracey)", "Water spray"), ("Fine tactile control", "Produces aerosols")])

chain("u05-11", "dent-calculus-role", "Why calculus is removed",
      "Calculus itself is not directly harmful.",
      "A chain: calculus is mineralised plaque; its rough porous surface is always covered by living plaque; cleaning is impossible; so it is removed.",
      ["Mineralised plaque.", "Covered by plaque.", "Cannot clean."],
      ["Calculus", "mineralised plaque", "rough, porous surface"],
      [("Mineralised plaque", None), ("Rough, porous surface", "always plaque-covered"), ("Cleaning impossible", None)], "Remove it")

row("u05-11", "dent-retentive-factors", "Plaque-retentive factors",
    "Correcting them is part of step 1 therapy; found, they score BPE code 2.",
    "Four boxes: overhanging or deficient margins; open contacts trapping food; poorly designed partial dentures; crowding.",
    ["Overhangs.", "Open contacts.", "Dentures.", "Crowding."],
    ["Overhanging", "open contacts", "partial dentures", "crowding"],
    [("Overhangs", "deficient margins", "a1"), ("Open contacts", "food trap", "a3"), ("Partial dentures", "poor design", "a4"), ("Crowding", None, "a5")], rowH=100)

# u05-12 Non-surgical
chain("u05-12", "dent-perio-steps", "The four steps of periodontal therapy",
      "All patients receive step 1; supportive care is for life.",
      "A sequence: step 1, behaviour change, risk factors, supragingival PMPR; step 2, subgingival instrumentation; step 3, re-evaluation, then repeat instrumentation or surgery for pockets 6 mm or more; step 4, supportive periodontal care.",
      ["Step 1.", "Step 2.", "Step 3.", "Step 4."],
      ["Step 1", "Step 2", "Step 3", "Step 4", "supportive periodontal care"],
      [("Step 1", "OHI, risk factors, PMPR"), ("Step 2", "subgingival instrumentation"), ("Step 3", "re-evaluate; ≥6 mm: surgery")], "Step 4: supportive care for life", kind="sequence")

chain("u05-12", "dent-instrumentation-healing", "How pockets heal after instrumentation",
      "Deeper pockets reduce more; smokers respond less well.",
      "A chain: biofilm and calculus removed, cementum not deliberately removed; inflammation resolves; a long junctional epithelium forms; recession and some attachment gain reduce probing depth.",
      ["Biofilm removed.", "Inflammation resolves.", "Long junctional epithelium.", "Shallower."],
      ["long junctional epithelium", "gingival recession", "root planing"],
      [("Biofilm, calculus removed", "not cementum"), ("Inflammation resolves", None), ("Long junctional epithelium", None)], "Recession + attachment gain")

radial("u05-12", "dent-perio-consent", "Warnings before therapy",
       "Also explain the likely consequences of not treating.",
       "Centre: consent. Arms: recession; dentine sensitivity; black triangles; lifelong maintenance.",
       ["Recession.", "Sensitivity.", "Black triangles.", "Maintenance."],
       ["recession", "sensitivity", "black triangles", "lifelong maintenance"],
       "Consent", [("Recession", None), ("Sensitivity", None), ("Black triangles", None), ("Lifelong maintenance", None)])

# u05-13 Adjuncts
table("u05-13", "dent-perio-adjuncts", "Adjuncts and their place",
      "Antibiotics are no substitute for mechanical treatment.",
      "Five rows: chlorhexidine mouthwash, short-term, stains; local antimicrobials, small gains; systemic amoxicillin with metronidazole, not routine; host modulation, limited, diabetes and smoking control matter most; lasers and photodynamic therapy, insufficient evidence.",
      ["Chlorhexidine.", "Local antimicrobials.", "Systemic antibiotics.", "Host modulation.", "Lasers."],
      ["chlorhexidine", "Local antimicrobials", "Systemic antibiotics", "Host modulation", "photodynamic therapy"],
      [("Chlorhexidine rinse", "Short-term; stains"), ("Local antimicrobials", "Small extra gain"), ("Systemic antibiotics", "Not routine (EFP S3)"),
       ("Host modulation", "Best: diabetes, smoking"), ("Lasers, PDT", "Insufficient evidence")])

row("u05-13", "dent-adjunct-weighing", "Weighing any adjunct",
    "The UK action plan asks all prescribers, including dentists, to reduce antimicrobial use.",
    "Three boxes: cost; side effects; for antimicrobials, the risk of resistance.",
    ["Cost.", "Side effects.", "Resistance."],
    ["cost", "side effects", "resistance"],
    [("Cost", None, "a1"), ("Side effects", None, "a3"), ("Resistance risk", "antimicrobials", "bad")])

# u05-14 Surgery
table("u05-14", "dent-perio-surgery-types", "Types of periodontal surgery",
      "Considered at step 3 for residual pockets of 6 mm or more with good plaque control.",
      "Five rows: access flap, see and instrument the root; resective, recontour bone, apical flap, recession; regenerative, deep intrabony defects with enamel matrix derivative or GTR; mucogingival, root coverage grafts; crown lengthening, respecting the supracrestal attachment.",
      ["Access flap.", "Resective.", "Regenerative.", "Mucogingival.", "Crown lengthening."],
      ["Access flap surgery", "Resective surgery", "Regenerative surgery", "Mucogingival surgery", "Crown lengthening"],
      [("Access flap", "See and clean root"), ("Resective", "Recontour bone; recession"), ("Regenerative", "Intrabony ≥3 mm: EMD, GTR"),
       ("Mucogingival", "Root coverage grafts"), ("Crown lengthening", "Expose sound tooth")])

row("u05-14", "dent-surgery-prerequisites", "Before surgery is considered",
    "After surgery: pain, swelling, bleeding, recession, sensitivity; short-term chlorhexidine.",
    "Three boxes: residual pockets of 6 mm or more after non-surgical therapy; good plaque control; controlled risk factors.",
    ["Residual 6 mm.", "Good plaque control.", "Risk factors controlled."],
    ["residual pockets of 6 mm or more", "good plaque control", "controlled risk factors"],
    [("Residual pocket ≥6 mm", "after step 2", "a1"), ("Good plaque control", None, "a4"), ("Risk factors controlled", "smoking, diabetes", "a3")])

# u05-15 SPC
chain("u05-15", "dent-spc-visit", "A supportive care visit",
      "Pocket charts over time separate stability from recurrence.",
      "A sequence: update history and risk factors; plaque and bleeding scores and pocket chart; reinforce hygiene; PMPR and re-instrument bleeding or deepened sites; check caries and sensitivity; agree recall.",
      ["History.", "Scores, chart.", "Hygiene.", "PMPR.", "Caries.", "Recall."],
      ["medical history", "pocket chart", "PMPR", "root caries"],
      [("Update history, risks", None), ("Scores and pocket chart", "compare"), ("Reinforce hygiene", None), ("PMPR, re-instrument", "bleeding, deeper sites"), ("Check caries", "root caries, sensitivity")],
      "Agree recall interval", kind="sequence")

radial("u05-15", "dent-pra", "Periodontal risk assessment (Lang and Tonetti)",
       "SPC intervals are 3 to 12 months, tailored to risk; often 3 months to start.",
       "Centre: recurrence risk. Arms: bleeding; residual pockets of 5 mm or more; tooth loss; bone loss relative to age; systemic conditions; smoking.",
       ["Bleeding.", "Residual pockets.", "Tooth loss.", "Bone loss/age.", "Systemic.", "Smoking."],
       ["periodontal risk assessment", "residual pockets of 5 mm or more", "3 to 12 months"],
       "Recurrence risk", [("Bleeding", None), ("Pockets ≥5 mm", None), ("Tooth loss", None), ("Bone loss / age", None), ("Systemic", "diabetes"), ("Smoking", None)], offset=0)

table("u05-15", "dent-spc-roles", "Who does what",
      "Hygienists and therapists work within their scope.",
      "Two rows: dentist, responsible for diagnosis and treatment plan; hygienist and therapist, deliver much supportive care.",
      ["Dentist.", "Hygienist, therapist."],
      ["dental hygienists and therapists", "diagnosis and the treatment plan"],
      [("Dentist", "Diagnosis, treatment plan"), ("Hygienist, therapist", "Much of supportive care")])

# u05-16 Peri-implant
chain("u05-16", "dent-peri-implant-spectrum", "Peri-implant health to peri-implantitis",
      "Without a baseline: BOP or pus, depth 6 mm or more and bone 3 mm or more below the intraosseous top.",
      "A sequence: health, no inflammation or bone loss beyond remodelling; mucositis, bleeding without bone loss, reversible; peri-implantitis, inflammation with progressive bone loss.",
      ["Health.", "Mucositis.", "Peri-implantitis."],
      ["Peri-implant health", "Peri-implant mucositis", "Peri-implantitis", "reversible"],
      [("Peri-implant health", "no bleeding, no loss"), ("Mucositis", "bleeding; reversible"), ("Bone loss beyond remodelling", None)],
      "Peri-implantitis: progressive bone loss", kind="sequence", endColour="bad")

table("u05-16", "dent-tooth-vs-implant", "Tooth or implant: why implants fare worse",
      "Rough implant surfaces, once exposed, are hard to decontaminate.",
      "Two columns. Tooth: periodontal ligament, cementum, fibres insert into the root. Implant: no PDL or cementum, fibres run parallel, poorer blood supply, inflammation spreads into bone.",
      ["Tooth: PDL.", "Implant: no PDL."],
      ["no periodontal ligament", "parallel", "blood supply"],
      [("Tooth", "Implant"), ("Periodontal ligament", "No PDL, no cementum"), ("Fibres insert", "Fibres run parallel"), ("Good blood supply", "Poorer blood supply")])

row("u05-16", "dent-peri-implant-prevention", "Preventing peri-implant disease",
    "Baseline records are what later diagnosis depends on.",
    "Four boxes: treat periodontitis first; cleansable restorations; baseline probing and radiographs; supportive care with home cleaning.",
    ["Treat first.", "Cleansable.", "Baseline.", "Supportive care."],
    ["Treat periodontitis before placing implants", "baseline probing and radiographs", "supportive care"],
    [("Treat periodontitis first", None, "a1"), ("Cleansable design", None, "a3"), ("Baseline records", "probing, radiographs", "a4"), ("Supportive care", None, "a5")], rowH=100)

B.save()
