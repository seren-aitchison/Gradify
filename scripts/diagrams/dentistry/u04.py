"""Dentistry 04, caries, prevention and dental public health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u04")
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


# u04-01 Caries
radial("u04-01", "dent-caries-factors", "Four factors in caries",
       "Social and behavioural determinants, such as income and access to fluoride, act on all four.",
       "Centre: caries lesion. Arms: a cariogenic biofilm; frequent fermentable carbohydrate; a susceptible host (tooth, saliva, fluoride); time.",
       ["Biofilm.", "Fermentable carbohydrate.", "Host.", "Time."],
       ["biofilm", "fermentable carbohydrate", "host", "time"],
       "Caries lesion", [("Biofilm", "cariogenic"), ("Free sugars", "frequent"), ("Host", "tooth, saliva, fluoride"), ("Time", "months")])

chain("u04-01", "dent-lesion-stages", "Stages of a caries lesion",
      "An initial lesion can arrest or remineralise.",
      "A sequence: initial non-cavitated lesion, subsurface loss under an intact surface (white spot); moderate, localised enamel breakdown or dentine shadow; extensive, a cavity with visible dentine.",
      ["Initial.", "Moderate.", "Extensive."],
      ["Initial (non-cavitated) lesion", "Moderate lesion", "Extensive lesion", "white spot"],
      [("Initial (non-cavitated)", "white spot; can arrest"), ("Moderate", "enamel breakdown or shadow"), ("Extensive", None)], "Cavity with visible dentine", kind="sequence", endColour="bad")

table("u04-01", "dent-active-arrested", "Active or arrested?",
      "Judge activity separately from severity.",
      "Two columns. Active: chalky, rough, near plaque. Arrested: shiny, hard, often stained.",
      ["Active: chalky, rough.", "Arrested: shiny, hard."],
      ["Active", "arrested", "chalky", "shiny"],
      [("Active", "Arrested"), ("Chalky (matt)", "Shiny"), ("Rough", "Hard"), ("Near plaque", "Often stained")])

# u04-02 Plaque hypotheses
table("u04-02", "dent-plaque-hypotheses", "Three plaque hypotheses",
      "The aim is a healthy biofilm, not a sterile mouth.",
      "Three rows. Specific: particular pathogens such as mutans streptococci and lactobacilli. Non-specific: the total amount of plaque. Ecological (Marsh, 1994): environmental change such as frequent sugar selects acidogenic, aciduric bacteria.",
      ["Specific.", "Non-specific.", "Ecological."],
      ["Specific plaque hypothesis", "Non-specific plaque hypothesis", "Ecological plaque hypothesis", "mutans streptococci"],
      [("Specific", "Named pathogens"), ("Non-specific", "Total plaque amount"), ("Ecological (Marsh)", "Environment shifts the balance")])

chain("u04-02", "dent-ecological-cycle", "How frequent sugar shifts the biofilm",
      "Most resident bacteria grow poorly below about pH 5.5.",
      "A chain: frequent sugar; repeated low pH; acidogenic and aciduric bacteria gain an advantage; more acid is made; a cariogenic biofilm.",
      ["Frequent sugar.", "Low pH.", "Acid-tolerant bacteria favoured.", "More acid.", "Cariogenic biofilm."],
      ["frequent sugar", "low pH", "acidogenic", "aciduric", "cariogenic"],
      [("Frequent sugar", None), ("Repeated low pH", "below about 5.5"), ("Acidogenic, aciduric favoured", "mutans strep., lactobacilli"), ("More acid made", None)],
      "Cariogenic biofilm", endColour="bad")

row("u04-02", "dent-ph-reversal", "Reversing the selection",
    "A dry mouth removes saliva's buffering, so pH stays low for longer.",
    "Three boxes that restore a neutral pH: less frequent sugar; more saliva; sugar substitutes.",
    ["Less frequent sugar.", "More saliva.", "Sugar substitutes."],
    ["less frequent sugar", "more saliva", "sugar substitutes"],
    [("Less frequent sugar", None, "a4"), ("More saliva", "buffering", "a1"), ("Sugar substitutes", None, "a3")])

# u04-03 De/remineralisation
B.mk("u04-03", "dent-critical-ph", "barchart", "Critical pH of three tissues",
     "Root dentine and cementum dissolve at about 6.2 to 6.7, a pH enamel would tolerate. Values vary with saliva and plaque calcium and phosphate.",
     "Bar chart of critical pH: fluorapatite about 4.5; enamel hydroxyapatite about 5.5; root dentine and cementum about 6.2 (lower end of 6.2–6.7).",
     ["Fluorapatite 4.5.", "Enamel 5.5.", "Root dentine 6.2 to 6.7."],
     terms=["critical pH", "Fluorapatite", "hydroxyapatite", "root dentine and cementum"],
     categories=["fluorapatite", "enamel", "root dentine"], values=[4.5, 5.5, 6.2], range={"y": [0, 7]}, ticks=[1, 2, 3, 4, 5, 6, 7],
     axisLabels=["mineral", "critical pH"], checks=[{"type": "mode", "value": "root dentine", "name": "root dentine has the highest critical pH"}])

ST = "6.8-1.8*(x/8)*exp(1-x/8)"
B.mk("u04-03", "dent-stephan", "graph", "The Stephan curve (illustrative)",
     "Plaque pH falls within minutes of a sugar rinse, then recovers over about 30 to 60 minutes. Time below the critical pH is time spent demineralising.",
     "A curve of plaque pH against minutes after a sugar rinse: resting about 6.8, falling to about 5.0 at 8 minutes, crossing below the dashed critical pH 5.5 for roughly 13 minutes, and recovering to near rest by 60 minutes.",
     ["Resting pH about 6.8.", "Lowest about 5.0 at 8 minutes.", "Below 5.5 for about 13 minutes.", "Back near rest by 60 minutes."],
     terms=["Stephan", "critical pH", "30 to 60 minutes", "buffered by saliva"],
     range={"x": [0, 60], "y": [4.5, 7.2]}, ticks=[[10, 20, 30, 40, 50, 60], [5, 5.5, 6, 6.5, 7]], height=[340, 320], xLabelBelow=True,
     axisLabels=["minutes after sugar", "plaque pH (dashed: critical pH 5.5)"],
     curves=[{"expr": ST, "colour": "a1"}], marks=[{"y": 5.5}],
     checks=[{"type": "min", "expr": ST, "domain": [0, 60], "x": 8, "y": 5.0, "name": "the lowest pH, 5.0, is reached about 8 minutes after the sugar"},
             {"type": "point", "expr": ST, "x": 60, "y": 6.7797, "name": "by 60 minutes the pH is back near its resting level"}])

B.mk("u04-03", "dent-intake-frequency", "barchart", "Same sugar, different frequency",
     "Illustrative: each intake on the curve above spends about 13 minutes below pH 5.5, so it is how often, not how much, that sets the total.",
     "Bar chart of daily minutes below the critical pH: 3 intakes, about 39 minutes; 7 intakes, about 91 minutes.",
     ["3 intakes: 39 minutes.", "7 intakes: 91 minutes."],
     terms=["number of sugar intakes", "critical pH"],
     categories=["3 intakes", "7 intakes"], values=[39, 91], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["sugar intakes a day", "minutes below pH 5.5"], checks=[{"type": "mode", "value": "7 intakes", "name": "more intakes means more time demineralising"}])

stack("u04-03", "dent-white-spot-zones", "Four zones of a white spot lesion",
      "The surface stays mineralised because ions from the body reprecipitate there, so avoid sharp probing.",
      "From the surface inwards: surface zone, apparently intact; body of the lesion, greatest mineral loss (25% or more); dark zone, some remineralisation; translucent zone at the advancing front.",
      ["Surface zone.", "Body.", "Dark zone.", "Translucent zone."],
      ["surface zone", "body of the lesion", "dark zone", "translucent zone"],
      [("Surface zone", "apparently intact"), ("Body of the lesion", "greatest loss, 25%+"), ("Dark zone", "some remineralisation"), ("Translucent zone", "advancing front")], "")

# u04-04 Diet
table("u04-04", "dent-free-sugars", "What counts as free sugars",
      "Lactose in milk is less cariogenic; sticky starches eaten with sugar add risk.",
      "Two columns. Free sugars: added by manufacturers, cooks or consumers; honey and syrups; unsweetened fruit juices and smoothies. Not free: sugars within intact fruit and vegetables; lactose naturally in milk.",
      ["Added; honey; juice.", "Not: intact fruit; milk."],
      ["Free sugars", "honey, syrups and unsweetened fruit juices and smoothies", "lactose"],
      [("Free sugars", "Not free sugars"), ("Added sugars", "Sugars in intact fruit, veg"), ("Honey, syrups", "Lactose in milk"), ("Fruit juice, smoothies", "Starches (not sugars)")])

table("u04-04", "dent-vipeholm", "What Vipeholm showed",
      "Unethical today, but its findings on frequency and stickiness have been confirmed.",
      "Three rows: sugar at meals, little caries increase; sticky sugar between meals (toffees), large increase; between-meal sugar stopped, increase fell.",
      ["At meals: little.", "Sticky between meals: large.", "Stopped: fell."],
      ["Vipeholm study", "frequency and stickiness", "toffees"],
      [("Sugar at meals", "Little increase"), ("Toffees between meals", "Large increase"), ("Between-meal sugar stopped", "Increase fell")])

table("u04-04", "dent-sugar-limits", "Free sugars limits",
      "Systematic reviews found a dose–response relationship.",
      "Two rows. WHO 2015: below 10% of energy, conditionally below 5%. SACN 2015, UK policy: no more than 5% for everyone aged 2 and over.",
      ["WHO: under 10%, ideally 5%.", "SACN: 5%."],
      ["WHO (2015)", "SACN (2015)", "10%", "5%"],
      [("WHO (2015)", "<10% energy; ideally <5%"), ("SACN (2015), UK", "≤5% energy, age 2+")])

# u04-05 Detection
table("u04-05", "dent-icdas", "ICDAS codes for coronal caries",
      "Activity is judged separately: matt and rough, or shiny and hard.",
      "Seven rows: 0 sound; 1 change seen only after drying; 2 change visible wet; 3 enamel breakdown without visible dentine; 4 dark dentine shadow; 5 distinct cavity with visible dentine; 6 extensive cavity.",
      ["0.", "1.", "2.", "3.", "4.", "5.", "6."],
      ["ICDAS", "only after drying", "visible when wet", "dark shadow", "extensive cavity"],
      [("0", "Sound"), ("1", "Change seen only when dried"), ("2", "Change visible wet"), ("3", "Enamel breakdown, no dentine seen"),
       ("4", "Dark dentine shadow"), ("5", "Cavity, dentine visible"), ("6", "Extensive cavity")])

row("u04-05", "dent-bitewing-why", "What bitewings add",
    "Selection and frequency follow risk and current guidance.",
    "Three boxes: approximal lesions hidden behind contacts; occlusal dentine lesions that look sound; but depth is underestimated.",
    ["Approximal.", "Hidden occlusal.", "Underestimate depth."],
    ["Bitewing radiographs", "approximal lesions", "underestimate depth"],
    [("Approximal lesions", "behind contacts", "a1"), ("Occlusal dentine", "looks sound", "a3"), ("Depth underestimated", "deeper on histology", "bad")])

table("u04-05", "dent-caries-adjuncts", "Detection adjuncts",
      "Useful for monitoring, but stained fissures give false positives.",
      "Four rows: fibre-optic transillumination; near-infrared transillumination; laser fluorescence; electrical conductance. All help monitor; false positives possible.",
      ["FOTI.", "NIR.", "Laser fluorescence.", "Conductance."],
      ["fibre-optic transillumination", "laser fluorescence", "electrical conductance", "false positives"],
      [("FOTI", "Light through tooth"), ("Near-infrared", "Transillumination"), ("Laser fluorescence", "Stain → false positive"), ("Electrical conductance", "Monitoring")])

# u04-06 Risk
radial("u04-06", "dent-risk-domains", "Domains of caries risk",
       "Caries in primary teeth predicts caries in permanent teeth.",
       "Centre: caries risk. Arms: clinical (past caries, plaque, fissures, appliances); saliva (low flow); behavioural (sugar, brushing, fluoride, attendance); social and medical (deprivation, family, disability, sugary medicines).",
       ["Clinical.", "Saliva.", "Behavioural.", "Social and medical."],
       ["Clinical", "Saliva", "Behavioural", "Social and medical"],
       "Caries risk", [("Clinical", "past caries, plaque"), ("Saliva", "low flow"), ("Behavioural", "sugar, brushing"), ("Social, medical", "deprivation, medicines")])

row("u04-06", "dent-risk-uses", "What risk decides",
    "Risk is reviewed at each visit.",
    "Three boxes: intensity of prevention (fluoride, varnish, sealants); recall interval; bitewing frequency.",
    ["Prevention.", "Recall.", "Bitewings."],
    ["intensity of prevention", "recall interval", "bitewing radiographs"],
    [("Prevention intensity", "fluoride, varnish, sealants", "a4"), ("Recall interval", None, "a1"), ("Bitewing frequency", None, "a3")])

table("u04-06", "dent-recall-intervals", "NICE CG19 recall intervals",
      "The interval is set by risk, not by a fixed six months.",
      "Two rows: under-18s, 3 to 12 months; adults, 3 to 24 months.",
      ["Under 18: 3–12.", "Adults: 3–24."],
      ["NICE CG19", "3 to 12 months", "3 to 24 months"],
      [("Under 18", "3–12 months"), ("Adults", "3–24 months")])

# u04-07 Root caries
chain("u04-07", "dent-root-caries-path", "How root caries progresses",
      "Lesions spread around the root along the CEJ rather than deeply.",
      "A chain: recession exposes the root; less mineral and a higher critical pH (6.2–6.7); demineralises in milder acid; bacterial enzymes degrade collagen; lesions spread around and may encircle the tooth.",
      ["Exposed root.", "Higher critical pH.", "Mild acid dissolves.", "Collagen degraded.", "Encircles."],
      ["gingival recession", "higher critical pH", "collagen", "encircle"],
      [("Recession exposes root", None), ("Critical pH 6.2–6.7", "less mineral"), ("Dissolves in milder acid", None), ("Enzymes degrade collagen", None)],
      "Spreads round the CEJ", endColour="bad")

radial("u04-07", "dent-root-caries-risks", "Root caries risk factors",
       "In care homes, daily mouth care depends on carers.",
       "Centre: root caries. Arms: exposed roots; reduced saliva from medicines, radiotherapy or Sjögren's; frequent sugars including sugary medicines; difficulty with hygiene; living in a care home.",
       ["Exposed roots.", "Reduced saliva.", "Frequent sugars.", "Hygiene difficulty.", "Care homes."],
       ["Exposed roots", "Reduced saliva", "Frequent sugars", "care homes"],
       "Root caries", [("Exposed roots", None), ("Reduced saliva", "medicines"), ("Frequent sugars", "incl. medicines"), ("Hygiene difficulty", "frailty"), ("Care home", "carer-dependent")], offset=0)

table("u04-07", "dent-root-materials", "Managing root lesions",
      "Choose by moisture control.",
      "Three rows: glass ionomer, fluoride release and moisture tolerance; resin composite, where moisture control is good; silver diamine fluoride, arrests lesions but stains black.",
      ["Glass ionomer.", "Composite.", "SDF."],
      ["glass ionomer cements", "resin composites", "Silver diamine fluoride", "black staining"],
      [("Glass ionomer", "Fluoride; tolerates moisture"), ("Resin composite", "Good moisture control"), ("Silver diamine fluoride", "Arrests; stains black")])

# u04-08 Fluoride
radial("u04-08", "dent-fluoride-mechanisms", "How fluoride works",
       "Most benefit comes from fluoride in the mouth after eruption.",
       "Centre: fluoride. Arms: inhibits demineralisation; enhances remineralisation as fluorapatite-like mineral; reservoirs of calcium fluoride-like material; antibacterial (enolase), a minor effect.",
       ["Inhibits demineralisation.", "Enhances remineralisation.", "Reservoirs.", "Antibacterial."],
       ["Inhibits demineralisation", "Enhances remineralisation", "calcium fluoride-like", "enolase"],
       "Fluoride", [("Inhibits demineralisation", None), ("Enhances remineralisation", "fluorapatite-like"), ("Reservoirs", "CaF₂-like"), ("Antibacterial", "enolase; minor")])

table("u04-08", "dent-pre-post-eruptive", "Pre-eruptive or post-eruptive?",
      "Even water fluoridation is now thought to work mainly topically.",
      "Two rows. Pre-eruptive, swallowed during tooth formation: small incorporation, minor effect. Post-eruptive, in the mouth: the main benefit.",
      ["Pre-eruptive: minor.", "Post-eruptive: main."],
      ["Pre-eruptive", "post-eruptive", "topical"],
      [("Pre-eruptive (swallowed)", "Minor effect"), ("Post-eruptive (topical)", "Main benefit")])

table("u04-08", "dent-fluoride-excess", "Too much fluoride",
      "Toothpaste is kept out of reach and use supervised; ingestion concerns go to NHS 111.",
      "Two rows. Chronic, while enamel forms (to about 8 years): dental fluorosis, mostly mild in the UK. Acute, a large amount at once: mainly gastrointestinal toxicity, worst in young children because it depends on body weight.",
      ["Chronic: fluorosis.", "Acute: toxicity."],
      ["dental fluorosis", "acute toxicity", "body weight", "NHS 111"],
      [("Chronic, to ~8 years", "Fluorosis, usually mild"), ("Acute, large dose", "GI toxicity; by body weight")])

# u04-09 Vehicles
table("u04-09", "dent-toothpaste-dboh", "Toothpaste by age (DBOH 2021)",
      "Brush last thing at night and once more; spit, don't rinse. Always check the current edition.",
      "Four rows: under 3, smear, at least 1,000 ppm; 3 to 6, pea-sized, more than 1,000 ppm; 7 and over, 1,350 to 1,500 ppm; high risk, prescribed 2,800 ppm from 10 or 5,000 ppm from 16.",
      ["Under 3.", "3 to 6.", "7 and over.", "High risk."],
      ["smear", "pea-sized", "1,350 to 1,500 ppm", "spit, don't rinse"],
      [("Under 3", "Smear, ≥1,000 ppm"), ("3–6", "Pea-sized, >1,000 ppm"), ("7+ and adults", "1,350–1,500 ppm"), ("High risk", "Rx 2,800 (10+), 5,000 (16+)")])

table("u04-09", "dent-fluoride-vehicles", "Other fluoride vehicles",
      "Fluoridated salt is used in some countries but not the UK.",
      "Four rows: varnish, 22,600 ppm, at least twice a year from age 3; mouthrinse, daily or weekly from age 8, at a different time from brushing; water fluoridation; fluoridated milk in some schools.",
      ["Varnish.", "Mouthrinse.", "Water.", "Milk."],
      ["Fluoride varnish", "22,600 ppm", "fluoride mouthrinses", "fluoridated milk"],
      [("Varnish 22,600 ppm", "≥2× a year, age 3+"), ("Mouthrinse", "Age 8+, not at brushing"), ("Water fluoridation", "Population"), ("Fluoridated milk", "Some schools")])

# u04-10 Sealants
chain("u04-10", "dent-fissure-risk", "Why first molars decay first",
      "Plaque stagnates where the brush and chewing cannot reach.",
      "A chain: narrow, deep fissures; the erupting molar is below the occlusal plane, so chewing does not clean it; enamel not fully mature; plaque stagnates.",
      ["Deep fissures.", "Below occlusal plane.", "Immature enamel.", "Stagnation."],
      ["narrow, deep", "below the occlusal plane", "not yet fully mature", "stagnates"],
      [("Narrow, deep fissures", None), ("Below occlusal plane", "not cleaned by chewing"), ("Immature enamel", None)],
      "Plaque stagnates: occlusal caries", endColour="bad")

table("u04-10", "dent-sealant-types", "Resin or glass ionomer sealant?",
      "DBOH recommends sealants for children at increased risk, resin where moisture control allows.",
      "Two columns. Resin: bonded to etched enamel, best retention and evidence, needs good moisture control. Glass ionomer: chemically adhesive, releases fluoride, tolerates moisture, lost more often.",
      ["Resin: retention.", "GI: moisture tolerant."],
      ["Resin-based sealants", "Glass ionomer sealants", "moisture control"],
      [("Resin", "Glass ionomer"), ("Acid-etched bond", "Chemical adhesion"), ("Best retention", "Lost more often"), ("Needs dry field", "Tolerates moisture"), ("Strongest evidence", "Releases fluoride")])

# u04-11 DBOH
radial("u04-11", "dent-dboh-messages", "DBOH key messages (2021)",
       "One consistent evidence-based message from the whole team.",
       "Centre: DBOH. Arms: fluoride toothpaste; fluoride varnish; diet and free sugars; babies and cups; fissure sealants; periodontal health; very brief advice on smoking and alcohol.",
       ["Toothpaste.", "Varnish.", "Diet.", "Babies.", "Sealants.", "Periodontal.", "Very brief advice."],
       ["Fluoride toothpaste", "Fluoride varnish", "free-flow cup", "Fissure sealants", "Very brief advice"],
       "DBOH", [("Toothpaste", "spit, don't rinse"), ("Varnish", "2× a year"), ("Diet", "no sugar at bedtime"), ("Babies", "free-flow cup"),
                ("Sealants", "increased risk"), ("Periodontal", "interdental, smoking"), ("Very brief advice", "smoking, alcohol")], offset=0)

chain("u04-11", "dent-dboh-delivery", "Giving advice people can act on",
      "Advice is recorded in the notes so the team can follow it up.",
      "A chain: ask about the patient's own goals; agree a specific plan; review it; record it in the clinical notes.",
      ["Goals.", "Plan.", "Review.", "Record."],
      ["patient's own goals", "specific plans", "reviewing", "clinical notes"],
      [("Ask their goals", None), ("Agree a specific plan", None), ("Review it", None)], "Record in the notes")

table("u04-11", "dent-dboh-editions", "Where DBOH came from",
      "Recommendations are graded by strength of evidence.",
      "Two rows: 2007, first edition from the Department of Health and BASCD; 2021, fourth edition from OHID, an online toolkit.",
      ["2007 first.", "2021 fourth."],
      ["2007", "fourth edition (2021)", "Office for Health Improvement and Disparities"],
      [("2007", "1st: DH and BASCD"), ("2021", "4th: OHID online toolkit")])

# u04-12 MID
chain("u04-12", "dent-mid-principles", "Minimal intervention dentistry",
      "Repair rather than replace defective restorations.",
      "A sequence: early detection and risk assessment; control the disease; remineralise non-cavitated lesions; minimally invasive operative care; recall by risk.",
      ["Detect.", "Control.", "Remineralise.", "Minimal operative.", "Recall."],
      ["Early detection", "Control the disease", "Remineralise", "repair rather than replace", "Recall"],
      [("Detect early, assess risk", None), ("Control disease", "diet, plaque, fluoride"), ("Remineralise", "non-cavitated"), ("Minimal operative care", "repair, not replace")],
      "Recall by risk", kind="sequence")

table("u04-12", "dent-selective-removal", "Selective caries removal",
      "The seal starves remaining bacteria of sugar, and the risk of pulp exposure falls.",
      "Three rows: peripheral dentine at the margins, cleaned to hard dentine for a seal; outer infected dentine, removed; inner affected dentine near the pulp, may be left in deep lesions.",
      ["Periphery: hard.", "Infected: removed.", "Affected: may stay."],
      ["infected", "affected", "Peripheral dentine", "pulp exposure"],
      [("Peripheral dentine", "Clean to hard: seal"), ("Outer, infected", "Remove"), ("Inner, affected (near pulp)", "May leave")])

chain("u04-12", "dent-hall-technique", "The Hall technique",
      "Trials show good outcomes compared with conventional fillings in primary molars.",
      "A chain: carious primary molar; preformed metal crown cemented with no local anaesthetic, caries removal or preparation; caries sealed in; lesion arrests.",
      ["Primary molar.", "Crown cemented.", "Sealed.", "Arrests."],
      ["Hall technique", "preformed metal crown", "without local anaesthetic"],
      [("Carious primary molar", None), ("Preformed metal crown", "no LA, no prep"), ("Caries sealed in", None)], "Lesion arrests")

# u04-13 Epidemiology
table("u04-13", "dent-epi-measures", "Three basic measures",
      "Severity is often given as mean DMFT.",
      "Three rows: prevalence, the proportion with a condition at a point in time; incidence, new cases over a period; severity, how much disease affected people have.",
      ["Prevalence.", "Incidence.", "Severity."],
      ["Prevalence", "Incidence", "Severity"],
      [("Prevalence", "Proportion at a point"), ("Incidence", "New cases over a period"), ("Severity", "How much (mean DMFT)")])

table("u04-13", "dent-epi-designs", "Which design answers what",
      "Cross-sectional surveys underpin national programmes.",
      "Three rows: cross-sectional surveys, prevalence; cohort studies, incidence and risk factors; case–control studies and trials.",
      ["Cross-sectional.", "Cohort.", "Case–control, trials."],
      ["cross-sectional", "cohort", "case–control", "trials"],
      [("Cross-sectional", "Prevalence"), ("Cohort", "Incidence, risk factors"), ("Case–control", "Rare outcomes"), ("Trial", "Effect of an intervention")])

table("u04-13", "dent-uk-surveys", "UK oral health surveys",
      "Recent surveys find about a quarter of 5-year-olds with obvious decay experience.",
      "Four rows: NDEP in England, 5-year-olds; National Dental Inspection Programme in Scotland, primary 1 and 7; Adult Dental Health Survey, last full 2009; Global Burden of Disease, worldwide.",
      ["NDEP.", "NDIP.", "ADHS.", "GBD."],
      ["National Dental Epidemiology Programme", "National Dental Inspection Programme", "Adult Dental Health Survey", "Global Burden of Disease"],
      [("NDEP (England)", "5-year-olds"), ("NDIP (Scotland)", "Primary 1 and 7"), ("Adult Dental Health Survey", "Last full: 2009"), ("Global Burden of Disease", "Worldwide")])

# u04-14 Indices
B.mk("u04-14", "dent-dmft-example", "barchart", "A DMFT, counted (illustrative)",
     "This child: DMFT = 1 + 0 + 3 = 4. Care index = 3 ÷ 4 × 100 = 75%: most caries experience has been restored. Each tooth is counted once, in its most severe category.",
     "Bar chart of an illustrative child's permanent teeth: decayed 1, missing due to caries 0, filled 3.",
     ["Decayed 1.", "Missing 0.", "Filled 3.", "DMFT 4; care index 75%."],
     terms=["DMFT", "Decayed, Missing (due to caries) or Filled", "Care index"],
     categories=["D", "M", "F"], values=[1, 0, 3], range={"y": [0, 4]}, ticks=[1, 2, 3, 4],
     axisLabels=["component", "teeth"], checks=[{"type": "mode", "value": "F", "name": "filled teeth make up most of this DMFT"}])

table("u04-14", "dent-other-indices", "Other indices and what they measure",
      "SiC exposes polarisation that a mean hides.",
      "Five rows: Significant Caries Index, mean DMFT of the worst third; ICDAS recording, includes early lesions; plaque and gingival indices; BPE and Community Periodontal Index; Dean's and Thylstrup–Fejerskov for fluorosis, IOTN for orthodontic need.",
      ["SiC.", "ICDAS.", "Plaque, gingival.", "BPE, CPI.", "Fluorosis, IOTN."],
      ["Significant Caries Index", "ICDAS", "Basic Periodontal Examination", "Dean's index", "Index of Orthodontic Treatment Need"],
      [("SiC", "Worst-affected third"), ("ICDAS", "Includes early lesions"), ("Plaque, gingival", "Silness and Löe"), ("BPE, CPI", "Periodontal"), ("Dean's, TF; IOTN", "Fluorosis; orthodontic need")])

radial("u04-14", "dent-dmf-limits", "Limits of DMF",
       "It stays in use because it is simple, cheap and comparable over decades.",
       "Centre: DMF. Arms: irreversible; a small filling weighs the same as an extraction; misses early lesions at a dentine threshold; M hard to judge in adults; says nothing about activity, quality of life or need.",
       ["Irreversible.", "Equal weights.", "Misses early lesions.", "M unclear.", "No activity or need."],
       ["irreversible", "early lesions", "quality of life", "need for care"],
       "DMF", [("Irreversible", None), ("Filling = extraction", None), ("Misses early lesions", None), ("M hard in adults", None), ("No activity or need", None)], offset=0)

# u04-15 Inequalities
chain("u04-15", "dent-social-determinants", "How circumstances shape oral health",
      "Explaining inequalities by lifestyle choices alone is inadequate.",
      "A chain: social determinants (income, education, housing, work); exposure to risks such as sugar and tobacco; access to fluoride and healthy food; use of services; a social gradient in oral health.",
      ["Determinants.", "Risk exposure.", "Protection.", "Services.", "Gradient."],
      ["social determinants of health", "gradient", "lifestyle choices"],
      [("Social determinants", "income, education, housing"), ("Exposure to risks", "sugar, tobacco, alcohol"), ("Access to protection", "fluoride, healthy food"), ("Use of services", None)],
      "A social gradient in oral health", endColour="bad")

radial("u04-15", "dent-common-risk", "The common risk factor approach",
       "Sheiham and Watt: acting on shared risks improves oral and general health together.",
       "Centre: shared risk factors. Arms: sugar, linked to caries, obesity and diabetes; tobacco, linked to oral cancer and heart disease; alcohol.",
       ["Sugar.", "Tobacco.", "Alcohol."],
       ["common risk factor approach", "obesity and diabetes", "cancer and heart disease"],
       "Shared risk factors", [("Sugar", "caries, obesity, diabetes"), ("Tobacco", "cancer, heart disease"), ("Alcohol", None)], offset=90)

table("u04-15", "dent-inequality-strategies", "Strategies to reduce inequalities",
      "Leaflet campaigns reach the already advantaged first, so they can widen gaps.",
      "Four rows: proportionate universalism (Marmot 2010); upstream policy on sugar, fluoride and tobacco; targeted programmes such as Childsmile and Designed to Smile; accessible services.",
      ["Proportionate universalism.", "Upstream.", "Targeted.", "Accessible."],
      ["Proportionate universalism", "Upstream", "Childsmile", "Designed to Smile"],
      [("Proportionate universalism", "Universal, scaled to need"), ("Upstream policy", "Sugar, fluoride, tobacco"), ("Targeted", "Childsmile, Designed to Smile"), ("Accessible services", "Outreach, no cost barrier")])

# u04-16 Water fluoridation
table("u04-16", "dent-fluoridation-uk", "Water fluoridation in the UK",
      "About one in ten people in England receive fluoridated water.",
      "Four rows: target about 1 mg per litre; mainly the West Midlands and North East; since the Health and Care Act 2022 the Secretary of State decides after consultation; no schemes in Northern Ireland, Scotland or Wales.",
      ["1 mg/L.", "Where.", "Who decides.", "Devolved nations."],
      ["1 milligram per litre", "West Midlands", "Health and Care Act 2022", "Secretary of State"],
      [("Target", "~1 mg/L (1 ppm)"), ("Where", "West Midlands, North East"), ("Decides (since 2022)", "Secretary of State"), ("NI, Scotland, Wales", "No schemes")])

table("u04-16", "dent-fluoridation-evidence", "Weighing the evidence",
      "Smaller recent benefits are expected now fluoride toothpaste is universal.",
      "Four rows: Cochrane 2015, caries reduced in older studies, little contemporary evidence; PHE monitoring, fewer extraction admissions, more so in deprived areas; recent UK studies, smaller benefits; adverse effect, mild fluorosis.",
      ["Cochrane.", "PHE monitoring.", "Recent studies.", "Adverse effect."],
      ["Cochrane review (2015)", "monitoring reports", "mild dental fluorosis"],
      [("Cochrane 2015", "Benefit, mostly pre-toothpaste"), ("PHE monitoring", "Fewer extraction admissions"), ("Recent UK studies", "Smaller benefits"), ("Adverse effect", "Mild fluorosis")])

table("u04-16", "dent-fluoridation-ethics", "The ethical debate",
      "Nuffield Council (2007): a stewardship model, with democratic decision-making.",
      "Two columns. For: effectiveness, equity, precedent. Against: autonomy, alternatives such as toothpaste, uncertain benefit.",
      ["For.", "Against."],
      ["effectiveness", "equity", "autonomy", "stewardship"],
      [("For", "Against"), ("Effectiveness", "Autonomy"), ("Equity", "Alternatives exist"), ("Precedent", "Uncertain benefit")])

# u04-17 Promotion
radial("u04-17", "dent-ottawa", "Ottawa Charter: five action areas",
       "Health education is only one part.",
       "Centre: health promotion. Arms: build healthy public policy; create supportive environments; strengthen community action; develop personal skills; reorient health services.",
       ["Policy.", "Environments.", "Community.", "Skills.", "Services."],
       ["Ottawa Charter", "healthy public policy", "supportive environments", "community action", "personal skills", "reorient health services"],
       "Health promotion", [("Healthy public policy", None), ("Supportive environments", None), ("Community action", None), ("Personal skills", None), ("Reorient services", None)], offset=0)

radial("u04-17", "dent-com-b", "The COM-B model",
       "Advice works best when personalised, specific and reviewed.",
       "Centre: behaviour. Arms: capability, opportunity, motivation, each feeding behaviour.",
       ["Capability.", "Opportunity.", "Motivation."],
       ["COM-B", "Capability", "Opportunity", "Motivation"],
       "Behaviour", [("Capability", None), ("Opportunity", None), ("Motivation", None)], offset=90)

table("u04-17", "dent-promotion-evidence", "What lasts",
      "Programmes that deliver fluoride and change environments sustain benefit.",
      "Two rows. One-off education: knowledge and plaque improve briefly. Supervised brushing, varnish, sugar policies: sustained benefit.",
      ["Education: brief.", "Programmes: sustained."],
      ["supervised toothbrushing", "one-off education", "sustained"],
      [("One-off education", "Brief gains"), ("Supervised brushing, varnish", "Sustained benefit")])

# u04-18 NHS
table("u04-18", "dent-nhs-structure", "NHS dental services in England",
      "Primary care has been commissioned by ICBs since 2023.",
      "Four rows: general dental services, high-street practices; community dental services, for people who cannot be treated in general practice; secondary care, hospital specialties on referral; urgent care via NHS 111.",
      ["General.", "Community.", "Secondary.", "Urgent."],
      ["General dental services", "Community dental services", "Secondary care", "NHS 111", "integrated care boards"],
      [("General dental services", "Practices; ICBs commission"), ("Community dental services", "Complex needs"), ("Secondary care", "Hospital, on referral"), ("Urgent care", "Via NHS 111")])

stack("u04-18", "dent-charge-bands", "NHS charge bands",
      "Each band includes everything in the one below it.",
      "From top: Band 3, Band 2 plus crowns, dentures, bridges; Band 2, Band 1 plus fillings, root canal treatment and extractions; Band 1, examination, diagnosis, advice, radiographs, scale and polish.",
      ["Band 3.", "Band 2.", "Band 1."],
      ["Band 1", "Band 2", "Band 3", "units of dental activity"],
      [("Band 3", "+ crowns, dentures, bridges"), ("Band 2", "+ fillings, RCT, extractions"), ("Band 1", "exam, radiographs, scale")], "")

radial("u04-18", "dent-charge-exemptions", "Who pays no NHS dental charge",
       "Charges change, usually annually.",
       "Centre: exempt. Arms: under 18; under 19 in full-time education; pregnant or had a baby in the last 12 months; NHS hospital dental patients; certain benefits.",
       ["Under 18.", "Under 19 in education.", "Pregnancy.", "Hospital patients.", "Benefits."],
       ["under 18", "pregnant or who have had a baby in the last 12 months", "certain benefits"],
       "Exempt", [("Under 18", None), ("Under 19, full-time education", None), ("Pregnant or baby < 12 months", None), ("Hospital dental patient", None), ("Certain benefits", None)], offset=0)

B.save()
