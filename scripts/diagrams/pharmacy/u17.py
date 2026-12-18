"""Pharmacy 17, clinical pharmacy practice."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u17")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=("a1", "a3", "a4", "a5", "a2", "muted")):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    cs = ("a1", "a3", "a4", "a5", "a2", "muted")
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or cs[i % 6]} for i, (l, n, c) in enumerate(items)])


# u17-01
B.mk("u17-01", "pha-clinical-check", "radial", "The clinical check",
     "If something isn't right, don't supply until it's resolved; record the intervention.",
     "A prescription item in the centre with six checks: indication; dose, frequency, route, duration; interactions; contraindications and cautions; monitoring up to date; changes (new, changed or stopped).",
     ["Indication.", "Dose.", "Interactions.", "Contraindications.", "Monitoring.", "Changes."],
     terms=["Indication", "Dose, frequency, route and duration", "Interactions", "Contraindications and cautions", "Monitoring", "Changes"],
     count=7, inward=True, centre={"label": "Clinical check"},
     arms=spread([{"label": "Indication"}, {"label": "Dose, route, duration"}, {"label": "Interactions"}, {"label": "Contraindications"}, {"label": "Monitoring", "note": "INR, lithium"}, {"label": "Changes"}]))

B.mk("u17-01", "pha-check-sources", "blocks", "Where clinical check information comes from",
     "Some things only the person can tell you.",
     "Two sources. Records: patient medication record, Summary Care Record, GP record. The person: medicines bought or prescribed elsewhere, pregnancy, how they actually take it.",
     ["Records.", "The person."],
     terms=["patient medication record", "Summary Care Record", "only the person can give"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Records", "note": "PMR · Summary Care Record · GP record", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Only the person knows", "note": "other medicines · pregnancy · how they take it", "col": 1, "row": 0, "colour": "a3"}])

# u17-02
B.mk("u17-02", "pha-medrec-sources", "radial", "Medicines reconciliation: at least two sources",
     "NICE: within 24 hours of admission.",
     "Reconciliation in the centre with four sources: the person or carer; GP record or Summary Care Record; the person's own medicines; the previous discharge letter.",
     ["Person.", "GP record.", "Own medicines.", "Discharge letter."],
     terms=["at least two sources", "previous discharge letter", "within 24 hours of admission"],
     count=5, inward=True, centre={"label": "≥ 2 sources"},
     arms=spread([{"label": "Person, carer"}, {"label": "GP record, SCR"}, {"label": "Own medicines"}, {"label": "Discharge letter"}], 45))

B.mk("u17-02", "pha-medrec-omissions", "blocks", "High-risk omissions on admission",
     "Confirm intended changes; don't reverse them.",
     "Four high-risk omissions: anticoagulants; insulin; antiepileptics; Parkinson's medicines (timing critical).",
     ["Anticoagulants.", "Insulin.", "Antiepileptics.", "Parkinson's."],
     terms=["anticoagulants, insulin, antiepileptics, Parkinson's medicines", "timing critical"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Anticoagulants", "col": 0, "row": 0, "colour": "a2"}, {"label": "Insulin", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Antiepileptics", "col": 2, "row": 0, "colour": "a5"}, {"label": "Parkinson's", "note": "timing critical", "col": 3, "row": 0, "colour": "a3"}])

# u17-03
table("u17-03", "pha-interaction-manage", "Four ways to manage an interaction",
      "Has the person taken the combination safely for years, or is it new?",
      "Four options with examples. Avoid: a different antibiotic with simvastatin. Adjust: separate levothyroxine and calcium. Monitor: INR when an antibiotic is added to warfarin. Advise: what to look for and when to seek help.",
      ["Avoid.", "Adjust.", "Monitor.", "Advise."],
      ["Avoid", "Adjust", "Monitor", "Advise", "levothyroxine and calcium"],
      [("Avoid", "Different antibiotic with simvastatin"), ("Adjust", "Separate levothyroxine and calcium"), ("Monitor", "INR when antibiotic added to warfarin"), ("Advise", "What to look for, when to seek help")])

table("u17-03", "pha-high-risk-combos", "High-risk combinations to know",
      "Check severity, evidence and mechanism in the BNF and Stockley's.",
      "Six combinations: warfarin with many drugs (bleeding or clots); serotonergic combinations (serotonin syndrome); QT-prolonging combinations (arrhythmia); NSAIDs with anticoagulants, ACE inhibitors or diuretics (bleeding, AKI); strong CYP3A4 inhibitors with simvastatin (myopathy); methotrexate with trimethoprim (marrow toxicity).",
      ["Warfarin.", "Serotonergic.", "QT.", "NSAID combos.", "CYP3A4 + simvastatin.", "Methotrexate + trimethoprim."],
      ["warfarin with many drugs", "serotonergic combinations", "QT-prolonging combinations", "methotrexate with trimethoprim", "Stockley's"],
      [("Warfarin + many", "Bleeding or clots"), ("Serotonergic pairs", "Serotonin syndrome"), ("QT-prolonging pairs", "Arrhythmia"),
       ("NSAID + anticoagulant / ACEi / diuretic", "Bleeding, AKI"), ("CYP3A4 inhibitor + simvastatin", "Myopathy"), ("Methotrexate + trimethoprim", "Marrow toxicity")])

# u17-04
B.mk("u17-04", "pha-adr-causality", "process", "Is it an adverse drug reaction?",
     "The Naranjo scale gives a structured score.",
     "A chain of four questions: timing (after starting or a dose rise?); plausibility (known effect in the SPC or BNF?); other causes (illness or another drug?); dechallenge (better when stopped or reduced?).",
     ["Timing.", "Plausibility.", "Other causes.", "Dechallenge."],
     terms=["Timing", "Plausibility", "Other causes", "Dechallenge", "Naranjo"],
     kind="chain", end="score it (Naranjo); report if appropriate",
     steps=[{"label": "Timing"}, {"label": "Plausible?", "note": "SPC, BNF"}, {"label": "Other causes?"}, {"label": "Dechallenge"}])

B.mk("u17-04", "pha-prescribing-cascade", "process", "A prescribing cascade",
     "Treating a side effect with another drug adds harm without fixing the cause.",
     "A chain: amlodipine started; ankle swelling (a side effect); misread as a new problem; a diuretic is added, bringing its own side effects. The fix: recognise the ADR and review amlodipine.",
     ["Amlodipine.", "Ankle swelling.", "Diuretic added."],
     terms=["prescribing cascades", "ankle swelling from amlodipine treated with a diuretic"],
     kind="chain", end="fix: review the first drug",
     steps=[{"label": "Amlodipine"}, {"label": "Ankle swelling", "note": "side effect"}, {"label": "Diuretic added", "note": "new harms"}])

# u17-05
table("u17-05", "pha-yellow-card-what", "What to report on a Yellow Card",
      "A suspicion is enough: you don't need to be certain.",
      "Four rules. Black triangle medicines: all suspected reactions, however minor. Established medicines: serious reactions, even if known. Children: all suspected reactions. Herbal and unlicensed products: all suspected reactions. Also defective or falsified medicines and device problems.",
      ["Black triangle: all.", "Established: serious.", "Children: all.", "Herbal: all."],
      ["black triangle", "established medicines", "All suspected reactions in children", "herbal and unlicensed products"],
      [("Black triangle ▼", "All suspected reactions"), ("Established medicines", "Serious reactions, even if known"), ("Children", "All suspected reactions"),
       ("Herbal, unlicensed", "All suspected reactions"), ("Also", "Defective, falsified, devices")])

B.mk("u17-05", "pha-serious-adr", "radial", "What counts as serious",
     "Anyone can report: professionals, patients, carers.",
     "Serious reaction in the centre with five criteria: fatal; life-threatening; disabling; causing hospital admission; congenital abnormality.",
     ["Fatal.", "Life-threatening.", "Disabling.", "Admission.", "Congenital."],
     terms=["fatal, life-threatening, disabling, causing hospital admission or congenital abnormality"],
     count=6, inward=True, centre={"label": "Serious ADR"},
     arms=spread([{"label": "Fatal"}, {"label": "Life-threatening"}, {"label": "Disabling"}, {"label": "Hospital admission"}, {"label": "Congenital abnormality"}]))

# u17-06
B.mk("u17-06", "pha-intervention-steps", "process", "Making an intervention",
     "Contact the prescriber with a specific recommendation, using SBAR.",
     "A chain: identify the problem; gather facts (kidney function, other medicines, the person's account); contact the prescriber with a recommendation (SBAR); agree the outcome and explain it to the person; record it.",
     ["Identify.", "Gather facts.", "SBAR.", "Agree.", "Record."],
     terms=["Identify the problem", "Gather the relevant facts", "SBAR", "Agree the outcome"],
     kind="chain", end="record and categorise for audit",
     steps=[{"label": "Identify problem"}, {"label": "Gather facts"}, {"label": "SBAR to prescriber"}, {"label": "Agree, explain"}])

row("u17-06", "pha-soap", "SOAP notes",
    "Record it where it will be seen next time.",
    "Four parts: Subjective (what the person reports); Objective (findings); Assessment (your judgement); Plan.",
    ["S.", "O.", "A.", "P."],
    ["SOAP structure", "objective findings", "your assessment and the plan"],
    [("S", "what they report", "a1"), ("O", "objective findings", "a3"), ("A", "your assessment", "a4"), ("P", "the plan", "a5")])

# u17-07
row("u17-07", "pha-rps-principles", "Four principles of medicines optimisation (RPS)",
    "Polypharmacy is a problem only when it adds harm or burden without benefit.",
    "Four principles: understand the person's experience; evidence-based choice; as safe as possible; part of routine practice.",
    ["Experience.", "Evidence.", "Safety.", "Routine."],
    ["person's experience", "Evidence-based choice", "as safe as possible", "routine practice"],
    [("Person's experience", None, "a1"), ("Evidence-based choice", None, "a3"), ("As safe as possible", None, "a4"), ("Routine practice", None, "a5")])

B.mk("u17-07", "pha-optimise-questions", "blocks", "Four questions for every medicine",
     "Tools: STOPP/START, anticholinergic burden scales, deprescribing guides.",
     "Four questions against the person's goals: still needed? effective? safe? acceptable to the person?",
     ["Needed?", "Effective?", "Safe?", "Acceptable?"],
     terms=["still needed, effective, safe and acceptable", "STOPP/START", "anticholinergic burden"],
     cols=2, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Still needed?", "col": 0, "row": 0, "colour": "a1"}, {"label": "Effective?", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Safe?", "col": 0, "row": 1, "colour": "a2"}, {"label": "Acceptable to them?", "col": 1, "row": 1, "colour": "a4"}])

# u17-08
table("u17-08", "pha-nonadherence", "Two kinds of non-adherence",
      "A third to a half of long-term medicines aren't taken as recommended.",
      "Two kinds with fixes. Unintentional (forgetting, opening packs, swallowing, inhalers, complex regimens, cost): simplify, reminders, fix the practical problem. Intentional (side effect worries, doubt about need, feeling well): explain, discuss concerns, respect informed choices.",
      ["Unintentional: fix practicalities.", "Intentional: discuss beliefs."],
      ["Unintentional", "Intentional", "between a third and a half"],
      [("Unintentional", "Forgetting, packs, complex regimen"), ("Fix", "Simplify, reminders, practical help"), ("Intentional", "Worries, doubts, feeling well"), ("Fix", "Explain, discuss, respect choice")],
      colours=("a1", "a1", "a3", "a3"))

B.mk("u17-08", "pha-mca-caution", "decision-tree", "Should this person get a compliance aid?",
     "Dosette boxes help some but have drawbacks.",
     "Has the reason for non-adherence been assessed? If no, assess first. If yes, would a multi-compartment aid fix that reason? If yes, consider one; if no, address the actual reason (simplify, explain, practical help).",
     ["Assess first.", "Aid fits reason?", "Otherwise fix the reason."],
     terms=["Multi-compartment compliance aids", "only after assessment", "non-judgemental"],
     start="a", nodes={"a": {"q": "Reason assessed?", "yes": "b", "no": "assess"},
                       "assess": {"outcome": "Assess first", "tone": "warn"},
                       "b": {"q": "Would an aid fix that reason?", "yes": "aid", "no": "fix"},
                       "aid": {"outcome": "Consider an aid", "tone": "good"},
                       "fix": {"outcome": "Address the real reason", "tone": "neutral"}})

# u17-09
B.mk("u17-09", "pha-smr-who", "radial", "Who to prioritise for a structured medication review",
     "Agree how and when each change will be monitored.",
     "SMR in the centre with five groups: care home residents; complex polypharmacy (ten or more medicines); medicines linked to harm (opioids, anticholinergics, sedatives); frailty; others at risk of medicines-related problems.",
     ["Care homes.", "10+ medicines.", "Harmful medicines.", "Frailty.", "At risk."],
     terms=["care homes", "ten or more medicines", "opioids, anticholinergics or sedatives", "frailty"],
     count=6, inward=True, centre={"label": "SMR"},
     arms=spread([{"label": "Care home"}, {"label": "10+ medicines"}, {"label": "Opioids, sedatives"}, {"label": "Frailty"}, {"label": "Other risk"}]))

B.mk("u17-09", "pha-smr-steps", "process", "Running a structured medication review",
     "NICE NG56 and local deprescribing guides support decisions.",
     "A chain: prepare (records, results); talk with the person (what matters, how they take medicines); review each medicine; agree changes by shared decision-making; record, communicate and follow up.",
     ["Prepare.", "Talk.", "Review each.", "Agree.", "Follow up."],
     terms=["Prepare", "what matters to them", "Review each medicine", "shared decision-making", "follow up"],
     kind="chain", end="record, communicate, follow up",
     steps=[{"label": "Prepare"}, {"label": "Talk", "note": "what matters"}, {"label": "Review each"}, {"label": "Agree changes"}])

# u17-10
row("u17-10", "pha-bran", "BRAN: four questions for a decision",
    "Explain there's a choice, including doing nothing.",
    "Four questions: Benefits; Risks; Alternatives; what if I do Nothing?",
    ["B.", "R.", "A.", "N."],
    ["BRAN", "Benefits, Risks, Alternatives", "do Nothing"],
    [("B", "benefits", "good"), ("R", "risks", "a2"), ("A", "alternatives", "a3"), ("N", "do nothing?", "muted")])

B.mk("u17-10", "pha-risk-framing", "blocks", "Saying risk clearly",
     "Illustrative numbers. Use the same denominator for comparisons; icon arrays help.",
     "One effect framed two ways. Relative: \"halves your risk\". Absolute, natural frequency: \"of 100 people like you, about 4 will have a stroke without it and about 2 with it\". The absolute version lets the person weigh it.",
     ["Relative: halves.", "Absolute: 4 → 2 in 100."],
     terms=["absolute risks and natural frequencies", "of 100 people like you, about 4", "relative risks alone", "icon arrays"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Relative only", "note": "\"halves your risk\": sounds huge", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Natural frequency", "note": "\"of 100 like you: 4 without, 2 with\"", "col": 1, "row": 0, "colour": "good"}])

# u17-11
table("u17-11", "pha-counsel-highrisk", "Counselling high-risk medicines",
      "Use teach-back and give written information.",
      "Five medicines. Anticoagulants: bleeding signs, interactions, alert card. Methotrexate: weekly, bloods, infection signs. Insulin: hypos, sick-day rules, technique. Opioids: constipation, drowsiness and driving, dependence, storage. Lithium: levels, toxicity, fluid and salt, NSAID/ACEi/diuretic interactions.",
      ["Anticoagulants.", "Methotrexate.", "Insulin.", "Opioids.", "Lithium."],
      ["Anticoagulants", "Methotrexate", "Insulin", "Opioids", "Lithium", "teach-back"],
      [("Anticoagulants", "Bleeding, interactions, alert card"), ("Methotrexate", "Weekly; bloods; infection signs"), ("Insulin", "Hypos, sick days, technique"),
       ("Opioids", "Constipation, driving, dependence"), ("Lithium", "Levels, toxicity, fluids, NSAIDs")])

B.mk("u17-11", "pha-counsel-cover", "process", "What every counselling covers",
     "End with: what to do if a dose is missed.",
     "A chain: what it's for; how and when to take it, and for how long; common and serious side effects; interactions (OTC, herbal, alcohol); monitoring and storage; missed doses.",
     ["Purpose.", "How, when.", "Side effects.", "Interactions.", "Monitoring."],
     terms=["What the medicine is for", "Common side effects", "Monitoring needed, and storage", "a dose is missed"],
     kind="chain", end="missed dose plan",
     steps=[{"label": "Purpose"}, {"label": "How, when, how long"}, {"label": "Side effects"}, {"label": "Interactions"}, {"label": "Monitoring, storage"}])

# u17-12
B.mk("u17-12", "pha-wwham", "blocks", "WWHAM questions",
     "ASMETHOD adds age, appearance, history and danger symptoms.",
     "Five questions: Who is it for? What are the symptoms? How long? Action taken? Medicines taken?",
     ["Who.", "What.", "How long.", "Action.", "Medicines."],
     terms=["WWHAM", "ASMETHOD", "danger symptoms"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Who", "col": 0, "row": 0, "colour": "a1"}, {"label": "What", "col": 1, "row": 0, "colour": "a3"},
             {"label": "How long", "col": 2, "row": 0, "colour": "a4"}, {"label": "Action", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Medicines", "col": 4, "row": 0, "colour": "a2"}])

B.mk("u17-12", "pha-symptom-flags", "radial", "Red flags when responding to symptoms",
     "Decide: treat, refer, or both, and safety-net.",
     "Red flags in the centre with six examples: unexplained weight loss; blood in vomit, stools, urine or sputum; difficulty swallowing; severe pain or chest pain; breathlessness; symptoms persisting or not responding.",
     ["Weight loss.", "Blood.", "Swallowing.", "Severe pain.", "Breathless.", "Persisting."],
     terms=["Unexplained weight loss", "difficulty swallowing", "breathlessness", "failing to respond", "safety-net"],
     count=7, inward=True, centre={"label": "Red flag"},
     arms=spread([{"label": "Weight loss"}, {"label": "Blood"}, {"label": "Swallowing"}, {"label": "Severe, chest pain"}, {"label": "Breathless"}, {"label": "Persisting"}]))

# u17-13
row("u17-13", "pha-referral-urgency", "Three levels of referral",
    "Tell the person where to go and why; share details with consent.",
    "Three levels. Emergency (999 or A&E): chest pain, stroke, anaphylaxis, severe breathing difficulty, sepsis. Urgent (same day: GP, NHS 111, urgent care): suspected infection, worsening. Routine: persistent symptoms without red flags.",
    ["Emergency.", "Urgent.", "Routine."],
    ["Emergency", "Urgent", "Routine", "NHS 111"],
    [("Emergency", "999 / A&E: chest pain, stroke, sepsis", "bad"), ("Urgent", "same day: GP, NHS 111", "a3"), ("Routine", "persistent, no red flags", "good")], rowH=140)

B.mk("u17-13", "pha-minor-otc-check", "radial", "Checking an OTC product is suitable",
     "A cough can last about three weeks: explain the expected course.",
     "OTC choice in the centre with four checks: age; pregnancy; other conditions (for example decongestants in hypertension); other medicines.",
     ["Age.", "Pregnancy.", "Conditions.", "Medicines."],
     terms=["decongestants in hypertension", "about three weeks", "self-limiting"],
     count=5, inward=True, centre={"label": "OTC OK?"},
     arms=spread([{"label": "Age"}, {"label": "Pregnancy"}, {"label": "Conditions", "note": "decongestant + BP"}, {"label": "Other medicines"}], 45))

# u17-14
table("u17-14", "pha-pf-ages", "Pharmacy First (England): seven conditions and ages",
      "Use the gateway criteria and scoring tools such as FeverPAIN.",
      "Seven conditions: UTI women 16 to 64; sore throat 5 and over; sinusitis 12 and over; otitis media 1 to 17; infected insect bites 1 and over; impetigo 1 and over; shingles 18 and over.",
      ["UTI 16–64.", "Sore throat 5+.", "Sinusitis 12+.", "Otitis media 1–17.", "Bites 1+.", "Impetigo 1+.", "Shingles 18+."],
      ["women aged 16 to 64", "aged 5 and over", "12 and over", "1 to 17", "shingles (18 and over)"],
      [("Uncomplicated UTI", "Women 16–64"), ("Sore throat", "5 and over"), ("Sinusitis", "12 and over"), ("Otitis media", "1 to 17"),
       ("Infected insect bite", "1 and over"), ("Impetigo", "1 and over"), ("Shingles", "18 and over")])

B.mk("u17-14", "pha-pf-pathway", "process", "Following a Pharmacy First pathway",
     "Scotland, Wales and Northern Ireland run their own services.",
     "A chain: check gateway criteria and exclusions; use the scoring tool; supply under the PGD if criteria are met, or refer; record and notify the GP.",
     ["Gateway.", "Score.", "Supply or refer.", "Record, notify."],
     terms=["gateway criteria", "scoring tools", "under the service's PGDs", "notify the GP"],
     kind="chain", end="record and notify the GP",
     steps=[{"label": "Gateway criteria"}, {"label": "Scoring tool"}, {"label": "Supply (PGD) or refer"}])

# u17-15
B.mk("u17-15", "pha-nms-stages", "process", "The New Medicine Service",
     "Evaluations showed better adherence and good value.",
     "A chain of three stages: engagement when the medicine is first supplied; intervention consultation after about 1 to 2 weeks; follow-up a few weeks later.",
     ["Engagement.", "1–2 weeks.", "Follow-up."],
     terms=["engagement", "intervention consultation", "one to two weeks", "follow-up"],
     kind="chain", end="refer problems to the prescriber",
     steps=[{"label": "Engagement", "note": "first supply"}, {"label": "Intervention", "note": "~1–2 weeks"}, {"label": "Follow-up", "note": "few weeks later"}])

B.mk("u17-15", "pha-dms-flow", "process", "The Discharge Medicines Service",
     "Similar arrangements exist under other names in Scotland, Wales and Northern Ireland.",
     "A chain: hospital refers the person on discharge; community pharmacy checks discharge information against community prescriptions; resolves discrepancies with the GP; talks to the person.",
     ["Hospital refers.", "Pharmacy checks.", "Resolve with GP.", "Talk to person."],
     terms=["Hospitals refer", "checks the discharge information", "resolves discrepancies with the GP"],
     kind="chain", end="talk to the person",
     steps=[{"label": "Hospital refers"}, {"label": "Check vs community Rx"}, {"label": "Resolve with GP"}])

# u17-16
B.mk("u17-16", "pha-ward-roles", "radial", "The ward pharmacist's day",
     "Specialist roles span critical care, oncology, paediatrics, renal and more.",
     "Ward pharmacist in the centre with five roles: medicines reconciliation; daily chart review (dose, interactions, renal, monitoring); TDM (gentamicin, vancomycin); antimicrobial stewardship (IV to oral, durations); discharge planning and counselling.",
     ["Reconciliation.", "Chart review.", "TDM.", "Stewardship.", "Discharge."],
     terms=["Medicines reconciliation on admission", "daily review of charts", "Therapeutic drug monitoring", "Antimicrobial stewardship", "Discharge planning"],
     count=6, centre={"label": "Ward pharmacist"},
     arms=spread([{"label": "Reconciliation"}, {"label": "Chart review"}, {"label": "TDM", "note": "gentamicin"}, {"label": "Stewardship", "note": "IV → oral"}, {"label": "Discharge"}]))

row("u17-16", "pha-hospital-services", "Hospital pharmacy services",
    "Pharmacist prescribers increasingly manage medicines directly.",
    "Four services: aseptic services; clinical trials; medicines information; formulary management.",
    ["Aseptic.", "Trials.", "Medicines information.", "Formulary."],
    ["Aseptic services", "clinical trials", "medicines information", "formulary management"],
    [("Aseptic", None, "a1"), ("Clinical trials", None, "a3"), ("Medicines information", None, "a4"), ("Formulary", None, "a5")])

# u17-17
B.mk("u17-17", "pha-transfer-risks", "radial", "Where transfers of care go wrong",
     "Critical medicines are most harmed by delays.",
     "Transfer in the centre with four risks: changes not communicated or explained; old supplies at home that conflict; delayed prescriptions or supplies; compliance aids needing re-filling.",
     ["Uncommunicated changes.", "Old supplies.", "Delays.", "Compliance aids."],
     terms=["Changes not communicated", "Old supplies at home", "Delays in prescriptions", "Compliance aids"],
     count=5, inward=True, centre={"label": "Transfer risk"},
     arms=spread([{"label": "Changes unexplained"}, {"label": "Old supplies at home"}, {"label": "Delays"}, {"label": "Compliance aids"}], 45))

B.mk("u17-17", "pha-safer-transfer", "process", "Making a transfer safer",
     "Moving into a care home: agree one up-to-date list.",
     "A chain: complete discharge summary with changes and reasons, sent promptly; referral to community pharmacy; reconcile the first community prescription; counsel the person and return stopped medicines.",
     ["Summary.", "Referral.", "Reconcile.", "Counsel."],
     terms=["complete discharge summary", "Discharge Medicines Service", "Reconciling the first community prescription", "return medicines that have been stopped"],
     kind="chain", end="return stopped medicines",
     steps=[{"label": "Discharge summary", "note": "changes + reasons"}, {"label": "Pharmacy referral"}, {"label": "Reconcile first Rx"}, {"label": "Counsel"}])

R = [("u17-02", "nurs-med-reconciliation", "Collect, check, communicate"),
     ("u17-03", "nurs-interaction-types", "Types of interaction"),
     ("u17-03", "pha-cyp-table", "CYP inducers and inhibitors"),
     ("u17-04", "nurs-adr-types", "Classifying ADRs"),
     ("u17-05", "med-yellow-card", "Suspect, record, report"),
     ("u17-08", "nurs-adherence-reasons", "Why people don't take medicines"),
     ("u17-10", "med-sdm-talk", "Three steps"),
     ("u17-10", "med-risk-three-ways", "One benefit, three ways"),
     ("u17-16", "med-tdm-drugs", "Drugs we measure"),
     ("u17-17", "nurs-discharge-meds", "Medicines at discharge")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
