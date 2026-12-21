"""Dentistry 11, pain control, sedation and oral surgery."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u11")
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


# u11-01 LA pharmacology
chain("u11-01", "dent-la-mechanism", "How local anaesthetics work",
      "Inflamed, acidic tissue leaves less uncharged drug, so anaesthesia is harder.",
      "A chain: uncharged base crosses the nerve membrane; blocks voltage-gated sodium channels; no action potentials; small unmyelinated pain fibres blocked first, pressure may remain.",
      ["Crosses membrane.", "Blocks Na⁺ channels.", "No action potential.", "Pain fibres first."],
      ["voltage-gated sodium channels", "action potentials", "inflamed, acidic tissue", "unmyelinated"],
      [("Uncharged base crosses", "less in acidic tissue"), ("Blocks Na⁺ channels", None), ("No action potentials", None)], "Pain blocked; pressure may remain")

table("u11-01", "dent-la-agents", "Dental local anaesthetic cartridges",
      "Amides are liver-metabolised; articaine largely in plasma. Esters such as benzocaine are mainly topical.",
      "Three rows: lidocaine 2% with 1:80,000 adrenaline, most used; articaine 4% with 1:100,000 adrenaline, diffuses through bone; prilocaine 3% with felypressin, when adrenaline is avoided, methaemoglobinaemia at high dose.",
      ["Lidocaine.", "Articaine.", "Prilocaine."],
      ["Lidocaine 2% with 1:80,000 adrenaline", "Articaine 4%", "Prilocaine 3% with felypressin", "methaemoglobinaemia"],
      [("Lidocaine 2% + adrenaline", "Most widely used"), ("Articaine 4% + adrenaline", "Diffuses through bone"), ("Prilocaine 3% + felypressin", "No adrenaline")])

B.mk("u11-01", "dent-lidocaine-max", "graph", "Maximum lidocaine (with adrenaline) by weight",
     "The commonly used maximum is 7 mg/kg up to 500 mg; a 2.2 mL cartridge of 2% lidocaine holds 44 mg. Reduce for children, frail patients and liver disease.",
     "Graph of maximum dose in mg against body weight in kg: a straight line 7 mg per kg rising from 0, reaching the 500 mg ceiling at about 71 kg, then flat.",
     ["Rises 7 mg for each kg.", "At 20 kg: 140 mg.", "Caps at 500 mg from about 71 kg."],
     terms=["7 mg/kg", "500 mg", "44 mg"],
     range={"x": [0, 100], "y": [0, 600]}, ticks=[[20, 40, 60, 80, 100], [100, 200, 300, 400, 500]], height=[340, 320], xLabelBelow=True,
     axisLabels=["body weight / kg", "maximum lidocaine / mg"],
     curves=[{"expr": "7*x", "colour": "a1", "domain": [0, 71.43]}, {"expr": "500+0*x", "colour": "a1", "domain": [71.43, 100], "label": "ceiling 500 mg", "labelAt": [74, 540]}],
     points=[{"x": 20, "y": 140, "label": "20 kg: 140 mg"}],
     checks=[{"type": "point", "expr": "7*x", "x": 20, "y": 140, "name": "a 20 kg child may have at most 140 mg"},
             {"type": "point", "expr": "7*x", "x": 71.43, "y": 500.01, "name": "the 500 mg ceiling is reached at about 71 kg"}])

# u11-02 Techniques
table("u11-02", "dent-infiltration-vs-block", "Infiltration or block?",
      "Palatal injections are needed for palatal soft tissue.",
      "Two columns. Infiltration: deposit near apex, diffuses through thin porous bone, maxilla and lower anteriors. IANB: near the mandibular foramen, for posterior mandible with thick cortical bone.",
      ["Infiltration: maxilla.", "Block: posterior mandible."],
      ["infiltration", "inferior alveolar nerve block (IANB)", "mandibular foramen", "thick cortical bone"],
      [("Infiltration", "IANB"), ("Near apex", "Near mandibular foramen"), ("Thin, porous bone", "Thick cortical bone"), ("Maxilla, lower anteriors", "Posterior mandible")])

radial("u11-02", "dent-ianb-area", "What an IANB (plus lingual) numbs",
       "Add a long buccal block for buccal soft tissue of lower molars.",
       "Centre: IANB with lingual nerve. Arms: mandibular teeth on that side; lower lip and chin via the mental nerve; anterior two-thirds of the tongue via the lingual nerve.",
       ["Teeth.", "Lip and chin.", "Tongue."],
       ["mandibular teeth", "mental nerve", "lingual nerve", "long buccal nerve"],
       "IANB + lingual", [("Lower teeth (that side)", None), ("Lower lip, chin", "mental nerve"), ("Anterior ⅔ tongue", "lingual nerve")], offset=90)

stack("u11-02", "dent-ianb-failure-options", "If the IANB fails",
      "Always aspirate before injecting a block.",
      "Options: repeat the block; buccal infiltration with articaine; intraligamentary injection; intraosseous injection.",
      ["Repeat.", "Articaine infiltration.", "Intraligamentary.", "Intraosseous."],
      ["buccal infiltration with articaine", "intraligamentary", "intraosseous", "aspirate"],
      [("Repeat the block", None), ("Buccal articaine infiltration", None), ("Intraligamentary", "into PDL"), ("Intraosseous", None)], "")

# u11-03 Complications
table("u11-03", "dent-la-local-complications", "Local complications of LA",
      "Most nerve injuries recover; follow them up.",
      "Five rows: haematoma, after posterior superior alveolar blocks; trismus, muscle injury; facial palsy, solution in parotid, protect the eye; nerve injury, usually lingual; lip biting in children.",
      ["Haematoma.", "Trismus.", "Facial palsy.", "Nerve injury.", "Lip biting."],
      ["Haematoma", "Trismus", "Facial nerve palsy", "Nerve injury", "Self-inflicted soft tissue injury"],
      [("Haematoma", "PSA block"), ("Trismus", "Muscle injury"), ("Facial palsy", "Parotid; protect eye"), ("Nerve injury", "Usually lingual"), ("Lip biting", "Warn parents")])

table("u11-03", "dent-la-systemic", "Systemic reactions",
      "Lay a fainting patient flat with legs raised.",
      "Four rows: fainting, the most common emergency; toxicity from overdose or intravascular injection; true amide allergy, very rare; palpitations from adrenaline.",
      ["Fainting.", "Toxicity.", "Allergy.", "Palpitations."],
      ["vasovagal syncope", "Toxicity", "Allergy", "Palpitations"],
      [("Vasovagal syncope", "Most common emergency"), ("Toxicity", "Overdose, intravascular"), ("Amide allergy", "Very rare"), ("Adrenaline", "Palpitations, anxiety")])

row("u11-03", "dent-la-prevention", "Preventing LA complications",
    "Staff are trained in emergencies with Resuscitation Council UK drugs and equipment.",
    "Four boxes: medical history; calculate dose; aspirate; inject slowly with correct technique.",
    ["History.", "Dose.", "Aspirate.", "Slow."],
    ["medical history", "calculating doses", "aspirating", "injecting slowly"],
    [("Medical history", None, "a1"), ("Calculate dose", None, "a3"), ("Aspirate", None, "a4"), ("Inject slowly", None, "a5")], rowH=90)

# u11-04 Anxiety
chain("u11-04", "dent-avoidance-cycle", "The cycle of avoidance",
      "Around 12% of adults had extreme dental anxiety (ADHS 2009).",
      "A cycle: anxiety; avoiding care; problems become severe; more invasive treatment; more anxiety.",
      ["Anxiety.", "Avoidance.", "Severe problems.", "Invasive care."],
      ["cycle of avoidance", "12%", "Adult Dental Health Survey"],
      [("Anxiety", None), ("Avoids care", None), ("Problems worsen", None)], "Invasive treatment: more anxiety", endColour="bad")

B.mk("u11-04", "dent-mdas", "barchart", "The Modified Dental Anxiety Scale",
     "Five questions scored 1 to 5. A total of 19 or more suggests high anxiety (dental phobia).",
     "Bar chart of MDAS totals: minimum 5, high-anxiety threshold 19, maximum 25.",
     ["Lowest possible 5.", "Threshold 19.", "Highest 25."],
     terms=["Modified Dental Anxiety Scale", "19 or more", "5 to 25"],
     categories=["minimum", "high-anxiety cut-off", "maximum"], values=[5, 19, 25], range={"y": [0, 25]}, ticks=[5, 10, 15, 20, 25],
     axisLabels=["MDAS total", "score"], checks=[{"type": "mode", "value": "maximum", "name": "the maximum total is 25"}])

table("u11-04", "dent-anxiety-approaches", "Managing dental anxiety",
      "Sedation enables treatment; behavioural approaches reduce anxiety long term.",
      "Three rows: behavioural, explanation, tell-show-do, stop signal, control, relaxation; CBT, specialist services; pharmacological, inhalation or IV sedation, rarely GA.",
      ["Behavioural.", "CBT.", "Pharmacological."],
      ["Behavioural", "stop signal", "Cognitive behavioural therapy", "Pharmacological"],
      [("Behavioural", "Stop signal, tell-show-do"), ("CBT", "Lasting reduction"), ("Pharmacological", "Sedation, rarely GA")])

# u11-05 Sedation
table("u11-05", "dent-sedation-techniques", "Inhalation or IV sedation",
      "Verbal contact is maintained throughout conscious sedation.",
      "Two columns. Inhalation: nitrous oxide and oxygen via nasal hood, quick onset and recovery, widely used in children. IV: midazolam titrated, anxiolysis and amnesia, reversible with flumazenil, pulse oximetry, escort needed.",
      ["Inhalation.", "IV midazolam."],
      ["Inhalation sedation", "nitrous oxide and oxygen", "midazolam", "flumazenil"],
      [("Inhalation", "Intravenous"), ("N₂O + O₂, nasal hood", "Midazolam, titrated"), ("Quick recovery", "Amnesia; flumazenil reverses"), ("Children", "Escort; no driving")])

chain("u11-05", "dent-iv-sedation-safety", "Safe IV sedation",
      "IACSD 2020 standards cover training, assessment, monitoring and environment.",
      "A sequence: assess fitness, usually ASA I or II; titrate midazolam in small increments; monitor clinically and with pulse oximetry; discharge with an escort, no driving or important decisions that day.",
      ["Assess.", "Titrate.", "Monitor.", "Discharge."],
      ["ASA I or II", "pulse oximetry", "escort", "Intercollegiate Advisory Committee for Sedation in Dentistry"],
      [("Assess", "ASA I–II"), ("Titrate midazolam", "small increments"), ("Monitor", "pulse oximetry")], "Escort home; no driving", kind="sequence")

table("u11-05", "dent-sedation-vs-ga", "Conscious sedation or GA",
      "The margin of safety makes loss of consciousness unlikely.",
      "Two rows: conscious sedation, CNS depression with verbal contact maintained; general anaesthesia, unconscious.",
      ["Sedation: verbal contact.", "GA: unconscious."],
      ["Conscious sedation", "verbal contact", "general anaesthesia", "margin of safety"],
      [("Conscious sedation", "Verbal contact kept"), ("General anaesthesia", "Unconscious")])

# u11-06 GA
radial("u11-06", "dent-ga-indications", "When dental GA is used",
       "Since 2001 (after A Conscious Decision), only in hospitals with critical care.",
       "Centre: GA. Arms: children with extensive caries unable to cooperate; learning disabilities or additional needs; complex oral surgery; severe anxiety where sedation fails.",
       ["Children.", "Additional needs.", "Complex surgery.", "Severe anxiety."],
       ["extensive caries", "learning disabilities", "Complex oral surgery", "A Conscious Decision"],
       "Dental GA", [("Children, extensive caries", None), ("Additional needs", None), ("Complex surgery", None), ("Severe anxiety", "sedation failed")])

chain("u11-06", "dent-ga-prevention-loop", "Breaking the GA cycle in children",
      "Extraction for decay is the commonest reason for hospital admission at 6 to 10.",
      "A chain: preventable decay; GA extraction in hospital; full preventive plan and follow-up; less sugar, fluoride toothpaste and varnish, regular visits; further GA avoided.",
      ["Decay.", "GA.", "Prevention plan.", "Habits.", "No repeat."],
      ["preventable", "preventive plan", "fluoride varnish"],
      [("Preventable decay", None), ("GA extraction", "hospital"), ("Preventive plan, follow-up", None)], "Further GA avoided")

# u11-07 Exodontia
table("u11-07", "dent-extraction-indications", "Why teeth are extracted",
      "Bleeding disorders, jaw radiotherapy and antiresorptives need special planning.",
      "Five rows: unrestorable caries or fracture; advanced periodontal disease; orthodontic reasons; associated pathology such as cysts; symptomatic impaction.",
      ["Unrestorable.", "Periodontal.", "Orthodontic.", "Pathology.", "Impaction."],
      ["Unrestorable caries", "Advanced periodontal disease", "Orthodontic reasons", "Symptomatic impacted teeth"],
      [("Unrestorable", "Caries, fracture"), ("Periodontal", "Advanced"), ("Orthodontic", "Space"), ("Pathology", "Cysts"), ("Impacted", "Symptomatic")])

table("u11-07", "dent-elevator-principles", "Forceps and elevator principles",
      "The aim is to expand the socket and tear the PDL with controlled force.",
      "Four rows: forceps luxation, buccal-lingual movement; forceps rotation, single conical roots; elevator lever; elevator wedge and wheel-and-axle.",
      ["Luxation.", "Rotation.", "Lever.", "Wedge, wheel."],
      ["luxation", "rotation", "lever", "wheel-and-axle"],
      [("Forceps: luxation", "Buccal-lingual"), ("Forceps: rotation", "Conical roots, upper 1s"), ("Elevator: lever", "Coupland, Warwick James"), ("Elevator: wedge", "Wheel-and-axle too")])

radial("u11-07", "dent-extraction-consent", "Extraction risks to explain",
       "Check anticoagulants, antiplatelets and bisphosphonates in the history.",
       "Centre: consent. Arms: pain; swelling; bleeding; infection; dry socket; nerve injury.",
       ["Pain.", "Swelling.", "Bleeding.", "Infection.", "Dry socket.", "Nerve injury."],
       ["Consent", "dry socket", "nerve injury"],
       "Risks", [("Pain", None), ("Swelling", None), ("Bleeding", None), ("Infection", None), ("Dry socket", None), ("Nerve injury", None)], offset=0)

# u11-08 Surgical
chain("u11-08", "dent-surgical-steps", "Surgical extraction step by step",
      "Copious sterile saline irrigation avoids overheating bone.",
      "A sequence: incision and mucoperiosteal flap; bone removal with irrigated bur; section the tooth; debride and smooth bone; close with sutures.",
      ["Flap.", "Bone removal.", "Section.", "Debride.", "Close."],
      ["mucoperiosteal flap", "Bone removal", "Sectioning", "Debridement", "Closure"],
      [("Incision, flap", "envelope or triangular"), ("Remove bone", "irrigated bur"), ("Section tooth", None), ("Debride, smooth", None)], "Close: sutures", kind="sequence")

radial("u11-08", "dent-surgical-indications", "When a surgical approach is needed",
       "Antibiotics are not routinely needed for healthy patients.",
       "Centre: surgical extraction. Arms: curved, divergent or fragile roots; retained roots; impacted teeth; hypercementosis or ankylosis.",
       ["Difficult roots.", "Retained roots.", "Impacted.", "Hypercementosis."],
       ["Retained roots", "Impacted", "hypercementosis", "ankylosis"],
       "Surgical extraction", [("Curved, fragile roots", None), ("Retained roots", None), ("Impacted teeth", None), ("Hypercementosis, ankylosis", None)])

table("u11-08", "dent-post-op-course", "After surgery",
      "Swelling, bruising and trismus peak around 48 to 72 hours.",
      "Four rows: analgesia; ice packs; gentle saltwater rinses after 24 hours; avoid smoking.",
      ["Analgesia.", "Ice.", "Rinses after 24 h.", "No smoking."],
      ["48 to 72 hours", "saltwater rinses", "avoiding smoking"],
      [("Analgesia", "Regular"), ("Ice packs", "Swelling"), ("Saltwater rinses", "After 24 h"), ("Avoid smoking", "Healing")])

# u11-09 Third molars
table("u11-09", "dent-third-molar-indications", "Third molars: remove or leave?",
      "NICE (2000): no prophylactic removal of pathology-free impacted third molars.",
      "Two columns. Remove: recurrent pericoronitis, unrestorable caries, caries in the second molar, periodontal disease, cysts, tumours, resorption. Leave: pathology-free impacted teeth.",
      ["Remove for disease.", "Leave if healthy."],
      ["against prophylactic removal", "recurrent pericoronitis", "adjacent second molar", "cysts"],
      [("Remove", "Leave"), ("Recurrent pericoronitis", "Pathology-free"), ("Caries in 8 or 7", "No symptoms"), ("Cysts, resorption", "Prophylaxis not advised")])

table("u11-09", "dent-winter", "Winter's classification",
      "Depth and relation to the ramus are assessed too.",
      "Four rows: mesioangular, most common; horizontal; vertical; distoangular.",
      ["Mesioangular.", "Horizontal.", "Vertical.", "Distoangular."],
      ["Winter's classification", "mesioangular", "horizontal", "distoangular"],
      [("Mesioangular", "Most common"), ("Horizontal", "Lying flat"), ("Vertical", "Upright"), ("Distoangular", "Tilted back")])

radial("u11-09", "dent-ian-proximity", "Radiographic signs of nerve proximity",
       "When present, CBCT may help; coronectomy can reduce nerve injury risk.",
       "Centre: close to the IAN. Arms: darkening of the root; interruption of the canal's white lines; diversion of the canal.",
       ["Root darkening.", "Interrupted lines.", "Canal diversion."],
       ["darkening of the root", "interruption of the white lines", "diversion of the canal", "coronectomy"],
       "Near the IAN", [("Root darkening", None), ("White lines interrupted", None), ("Canal diverted", None)], offset=90)

# u11-10 Extraction complications
table("u11-10", "dent-dry-socket", "Bleeding or dry socket?",
      "Dry socket is more common after lower molars and in smokers; antibiotics are not usually needed.",
      "Two columns. Bleeding: firm gauze pressure 15–20 minutes, then haemostatic agents and sutures. Dry socket: severe pain from day 2–4, empty socket, bad taste; irrigate, dressing, analgesia.",
      ["Bleeding: pressure.", "Dry socket: irrigate, dress."],
      ["Dry socket (alveolar osteitis)", "2 to 4 days", "15 to 20 minutes", "haemostatic agents"],
      [("Bleeding", "Dry socket"), ("At the time", "Day 2–4"), ("Pressure 15–20 min", "Empty socket, bad taste"), ("Haemostatics, sutures", "Irrigate, dressing")])

table("u11-10", "dent-other-extraction-complications", "Other complications",
      "Advise against nose-blowing after an oroantral communication.",
      "Three rows: oroantral communication, small may heal, large needs closure; fractured roots or tuberosity, adjacent tooth damage, nerve injury; MRONJ, non-healing exposed bone with antiresorptives.",
      ["OAC.", "Fractures.", "MRONJ."],
      ["Oroantral communication", "tuberosity", "Medication-related osteonecrosis of the jaw (MRONJ)", "denosumab"],
      [("Oroantral communication", "Small heals; large closed"), ("Fractures", "Root, tuberosity"), ("MRONJ", "Bisphosphonates, denosumab")])

table("u11-10", "dent-anticoagulant-extraction", "Extractions on anticoagulants (SDCEP)",
      "Always use local haemostatic measures.",
      "Two rows: warfarin, continue if INR below 4, checked ideally within 24 hours; DOACs, depends on drug and procedure, some delay or miss a morning dose for higher-risk procedures.",
      ["Warfarin: INR <4.", "DOAC: drug-specific."],
      ["warfarin", "INR", "below 4", "direct oral anticoagulants"],
      [("Warfarin", "Proceed if INR <4 (≤24 h)"), ("DOAC", "Maybe delay/miss morning dose")])

# u11-11 Infections
table("u11-11", "dent-infection-types", "Odontogenic infections",
      "Removing the source and drainage are the key treatment.",
      "Four rows: periapical abscess, necrotic pulp; periodontal abscess, pocket; pericoronitis, partly erupted tooth; cellulitis, diffuse spreading swelling.",
      ["Periapical.", "Periodontal.", "Pericoronitis.", "Cellulitis."],
      ["Periapical abscess", "Periodontal abscess", "Pericoronitis", "Cellulitis"],
      [("Periapical abscess", "Necrotic pulp"), ("Periodontal abscess", "Pocket"), ("Pericoronitis", "Partly erupted tooth"), ("Cellulitis", "Diffuse, spreading")])

radial("u11-11", "dent-infection-red-flags", "Red flags: urgent hospital referral",
       "Ludwig's angina: bilateral floor-of-mouth and submandibular cellulitis.",
       "Centre: urgent. Arms: difficulty breathing or swallowing; trismus; swelling closing the eye or spreading to the neck; raised floor of mouth; sepsis (fever, tachycardia).",
       ["Breathing, swallowing.", "Trismus.", "Eye, neck.", "Floor of mouth.", "Sepsis."],
       ["difficulty breathing or swallowing", "trismus", "Ludwig's angina", "sepsis"],
       "Urgent referral", [("Breathing, swallowing", None), ("Trismus", None), ("Eye closing, neck", None), ("Raised floor of mouth", None), ("Sepsis", "fever, tachycardia")], offset=0)

chain("u11-11", "dent-infection-management", "Managing a dental infection",
      "Antibiotics are not a substitute for drainage.",
      "A chain: remove the source and drain (extraction, extirpation, incision and drainage); antibiotics only if spreading, systemic or immunocompromised; analgesia; follow-up.",
      ["Drain, remove source.", "Antibiotics if needed.", "Analgesia.", "Follow-up."],
      ["removing the source", "drainage", "immunocompromised"],
      [("Remove source, drain", None), ("Antibiotics only if needed", "spreading, systemic"), ("Analgesia", None)], "Follow-up")

# u11-12 Antibiotics
table("u11-12", "dent-antibiotic-indications", "Antibiotics: yes or no?",
      "Infective endocarditis prophylaxis is not routinely recommended in the UK (NICE).",
      "Two columns. Yes: spreading infection, systemic signs, immunocompromised, some necrotising or pericoronitis cases. No: pulpitis, drainable abscess, dry socket, routine extractions.",
      ["Indicated.", "Not indicated."],
      ["Spreading infection", "Irreversible pulpitis", "Dry socket", "infective endocarditis"],
      [("Indicated", "Not indicated"), ("Spreading, systemic", "Pulpitis, toothache"), ("Immunocompromised", "Drainable abscess"), ("Some necrotising cases", "Dry socket, routine")])

table("u11-12", "dent-antibiotic-choice", "First-line antibiotic choices",
      "Short courses, typically up to 5 days, reviewed.",
      "Three rows: phenoxymethylpenicillin or amoxicillin, first line; metronidazole, alternative or addition; penicillin allergy, clarithromycin or metronidazole.",
      ["Penicillins.", "Metronidazole.", "Allergy."],
      ["phenoxymethylpenicillin", "amoxicillin", "metronidazole", "clarithromycin"],
      [("First line", "Phenoxymethylpenicillin, amoxicillin"), ("Alternative/addition", "Metronidazole"), ("Penicillin allergy", "Clarithromycin, metronidazole")])

radial("u11-12", "dent-stewardship", "Antimicrobial stewardship",
       "Antimicrobial resistance is a major global threat.",
       "Centre: stewardship. Arms: prescribe only when needed; right drug; right dose and duration; always with drainage or source removal.",
       ["Only when needed.", "Right drug.", "Right dose, duration.", "With drainage."],
       ["Antimicrobial stewardship", "right drug", "drainage"],
       "Stewardship", [("Only when needed", None), ("Right drug", None), ("Right dose, duration", None), ("With drainage", "source removal")])

# u11-13 Analgesia
table("u11-13", "dent-analgesic-doses", "Adult analgesic doses",
      "Combining paracetamol and ibuprofen beats either alone; opioids are not for routine dental pain.",
      "Two rows: paracetamol 1 g up to four times a day, maximum 4 g in 24 hours; ibuprofen 400 mg up to three or four times a day with food.",
      ["Paracetamol.", "Ibuprofen."],
      ["Paracetamol", "1 g up to four times a day", "Ibuprofen", "400 mg"],
      [("Paracetamol", "1 g ×4/day; max 4 g"), ("Ibuprofen", "400 mg ×3–4/day, with food")])

radial("u11-13", "dent-nsaid-cautions", "When to avoid NSAIDs",
       "Paracetamol overdose damages the liver: watch combination products.",
       "Centre: NSAID caution. Arms: stomach ulcers; kidney disease; heart failure; NSAID-sensitive asthma; anticoagulants; older people; late pregnancy.",
       ["Ulcers.", "Kidney.", "Heart failure.", "Asthma.", "Anticoagulants.", "Elderly.", "Pregnancy."],
       ["stomach ulcers", "kidney disease", "heart failure", "asthma", "anticoagulants"],
       "NSAID caution", [("Stomach ulcers", None), ("Kidney disease", None), ("Heart failure", None), ("NSAID-sensitive asthma", None), ("Anticoagulants", None), ("Older people", None), ("Late pregnancy", None)], offset=0)

row("u11-13", "dent-analgesia-practice", "Analgesia good practice",
    "Analgesics treat symptoms, not the cause.",
    "Three boxes: definitive treatment of the cause; clear written instructions; child doses by age and weight.",
    ["Treat the cause.", "Written instructions.", "Child doses."],
    ["definitive treatment", "written instructions", "age and weight"],
    [("Treat the cause", "pulp removal, extraction", "a4"), ("Written instructions", "avoid overdose", "a1"), ("Child doses", "age, weight", "a3")])

# u11-14 Trauma
chain("u11-14", "dent-facial-trauma-abcde", "First steps in facial trauma",
      "Account for missing teeth: they may have been inhaled.",
      "A sequence: ABCDE with cervical spine protection; airway threats from bleeding, fractures, swelling, loose teeth; consciousness and head injury; then facial and dental examination.",
      ["ABCDE.", "Airway.", "Head injury.", "Face and teeth."],
      ["ABCDE", "cervical spine", "Airway", "head injury"],
      [("ABCDE + C-spine", None), ("Airway threats", "bleeding, swelling, teeth"), ("Consciousness, head injury", None)], "Face and teeth examined", kind="sequence")

table("u11-14", "dent-facial-fractures", "Signs of facial fractures",
      "Suspected fractures go to oral and maxillofacial surgery, with OPG and CT.",
      "Four rows: mandible, altered occlusion, step, lip numbness; zygoma, flat cheek, cheek numbness, double vision; orbital floor, double vision looking up, enophthalmos; Le Fort, mobile upper jaw, facial elongation.",
      ["Mandible.", "Zygoma.", "Orbital floor.", "Le Fort."],
      ["Mandible", "Zygoma", "Orbital floor (blowout)", "Le Fort"],
      [("Mandible", "Occlusion off, step, lip numb"), ("Zygoma", "Flat cheek, cheek numb"), ("Orbital floor", "Diplopia up, enophthalmos"), ("Le Fort I–III", "Mobile maxilla, long face")])

row("u11-14", "dent-trauma-urgent", "Urgent maxillofacial referral",
    "Many injuries follow assaults, falls and road collisions.",
    "Five boxes: airway compromise; uncontrolled bleeding; visual problems; open fractures; head injury.",
    ["Airway.", "Bleeding.", "Vision.", "Open fracture.", "Head injury."],
    ["airway compromise", "uncontrolled bleeding", "visual problems", "open fractures"],
    [("Airway", None, "bad"), ("Bleeding", None, "bad"), ("Vision", None, "bad"), ("Open fracture", None, "bad"), ("Head injury", None, "bad")], rowH=80)

# u11-15 Referral
table("u11-15", "dent-urgent-routes", "Where to send urgent patients",
      "Out of hours in England, NHS 111 directs to urgent dental care.",
      "Two rows: severe pain, spreading infection, dental trauma, own practice or NHS 111; swelling affecting breathing, swallowing or vision, uncontrolled bleeding, major facial trauma, A&E or 999.",
      ["NHS 111.", "A&E, 999."],
      ["NHS 111", "A&E", "999", "urgent dental care"],
      [("Pain, infection, dental trauma", "Practice or NHS 111"), ("Airway, vision, bleeding, major trauma", "A&E or 999")])

radial("u11-15", "dent-suspected-cancer", "Suspected oral cancer: refer urgently",
       "Dentists play an important part in early detection.",
       "Centre: urgent suspected cancer pathway. Arms: unexplained ulcer over 3 weeks; persistent lump in mouth or lip; red or red and white patch.",
       ["Ulcer >3 weeks.", "Lump.", "Red or red-white patch."],
       ["unexplained ulceration", "3 weeks", "persistent lump", "red and white patch", "urgent suspected cancer pathway"],
       "Urgent cancer referral", [("Ulcer > 3 weeks", "unexplained"), ("Persistent lump", "mouth or lip"), ("Red / red-white patch", None)], offset=90)

radial("u11-15", "dent-good-referral", "What a good referral contains",
       "Tell the patient why and what to expect; track urgent referrals.",
       "Centre: referral. Arms: relevant history and medicines; findings; radiographs; the question asked; urgency.",
       ["History.", "Findings.", "Radiographs.", "Question.", "Urgency."],
       ["relevant history", "radiographs", "the question being asked", "urgency"],
       "Referral", [("History, medicines", None), ("Findings", None), ("Radiographs", None), ("The question", None), ("Urgency", None)], offset=0)

B.save()
