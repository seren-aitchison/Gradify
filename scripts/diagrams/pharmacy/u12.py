"""Pharmacy 12, gastrointestinal, renal and hepatic."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u12")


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


# u12-01
B.mk("u12-01", "pha-dyspepsia-steps", "process", "Managing dyspepsia and reflux",
     "Use the lowest effective PPI dose and review long-term use.",
     "A chain: lifestyle (weight, meals, triggers, smoking, head of bed); review causative medicines; antacids or alginates for occasional symptoms; a PPI for 4 weeks or H. pylori test and treat; review long-term PPI.",
     ["Lifestyle.", "Review medicines.", "Antacid, alginate.", "PPI 4 weeks.", "Review."],
     terms=["Lifestyle", "Review medicines", "Antacids and alginates", "for 4 weeks", "lowest effective PPI dose"],
     kind="chain", end="review long-term PPI",
     steps=[{"label": "Lifestyle"}, {"label": "Review medicines"}, {"label": "Antacid, alginate", "note": "occasional"}, {"label": "PPI 4 weeks", "note": "or test and treat"}])

B.mk("u12-01", "pha-ppi-longterm", "radial", "Risks of long-term PPIs",
     "Many people stay on PPIs long after the reason has gone.",
     "Long-term PPI in the centre with four risks: C. difficile; fractures; low magnesium; B12 deficiency.",
     ["C. difficile.", "Fractures.", "Low magnesium.", "Low B12."],
     terms=["C. difficile, fractures, low magnesium and B12 deficiency"],
     count=5, inward=False, centre={"label": "Long-term PPI"},
     arms=spread([{"label": "C. difficile"}, {"label": "Fractures"}, {"label": "Low magnesium"}, {"label": "Low B12"}], 45))

B.mk("u12-01", "pha-dyspepsia-drugs", "blocks", "Medicines that cause dyspepsia",
     "Review these before treating the symptom.",
     "Six medicines or groups: NSAIDs; bisphosphonates; calcium channel blockers; nitrates; theophylline; corticosteroids.",
     ["NSAIDs.", "Bisphosphonates.", "CCBs.", "Nitrates.", "Theophylline.", "Corticosteroids."],
     terms=["NSAIDs, bisphosphonates, calcium channel blockers, nitrates, theophylline, corticosteroids"],
     cols=3, rows=2, cover=True, rowH=70,
     blocks=[{"label": "NSAIDs", "col": 0, "row": 0, "colour": "a2"}, {"label": "Bisphosphonates", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Calcium channel blockers", "col": 2, "row": 0, "colour": "a3"}, {"label": "Nitrates", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Theophylline", "col": 1, "row": 1, "colour": "a4"}, {"label": "Corticosteroids", "col": 2, "row": 1, "colour": "a5"}])

# u12-02
B.mk("u12-02", "pha-hp-test-washout", "graph", "Washout before an H. pylori test",
     "Stop PPIs for 2 weeks and antibiotics for 4 weeks before testing.",
     "A timeline in weeks before the test. A bar for PPIs covers the last 2 weeks; a bar for antibiotics covers the last 4 weeks; the test is at week 0.",
     ["PPIs: 2 weeks off.", "Antibiotics: 4 weeks off.", "Test at 0."],
     terms=["stop PPIs for 2 weeks and antibiotics for 4 weeks", "false negatives"],
     range={"x": [-6, 0.5], "y": [0, 3]}, ticks=[[-6, -4, -2, 0], []], grid=False, height=220,
     axisLabels=["weeks before the test", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "2", "domain": [-2, 0], "colour": "a1", "width": 6, "label": "no PPI", "labelAt": [-1, 2.35]},
             {"expr": "1", "domain": [-4, 0], "colour": "a2", "width": 6, "label": "no antibiotic", "labelAt": [-2, 1.35]}],
     points=[{"x": 0, "y": 0, "label": "test"}],
     checks=[{"type": "value", "expr": "2", "x": -1, "between": [1.9, 2.1], "name": "PPI bar"}])

B.mk("u12-02", "pha-pud-treatment", "decision-tree", "Treating a peptic ulcer",
     "Bleeding ulcers (black stools, vomiting blood, collapse) are emergencies.",
     "Is H. pylori positive? If yes, eradication: a PPI plus two antibiotics for 7 days. If no, is it an NSAID ulcer? If yes, stop the NSAID and give a PPI, or gastroprotect if it must continue. If no, investigate further.",
     ["H. pylori: eradicate.", "NSAID: stop, PPI.", "Else investigate."],
     terms=["Eradication", "two antibiotics", "for 7 days", "NSAID ulcers", "gastroprotection"],
     start="a", nodes={"a": {"q": "H. pylori negative?", "yes": "b", "no": "erad"},
                       "erad": {"outcome": "PPI + 2 antibiotics, 7 days", "tone": "good"},
                       "b": {"q": "NSAID ulcer?", "yes": "ns", "no": "inv"},
                       "ns": {"outcome": "Stop NSAID; PPI", "tone": "good"},
                       "inv": {"outcome": "Investigate further", "tone": "neutral"}})

# u12-03
table("u12-03", "pha-antiemetic-cause", "Matching the antiemetic to the cause",
      "Pregnancy: lifestyle first, then cyclizine or promethazine.",
      "Five causes. Drugs, toxins, metabolic: haloperidol or metoclopramide. Gastric stasis: metoclopramide or domperidone. Motion and vestibular: hyoscine hydrobromide, cyclizine, promethazine. Chemotherapy and post-operative: ondansetron with dexamethasone. Pregnancy: cyclizine or promethazine after lifestyle.",
      ["Toxic: dopamine antagonist.", "Stasis: prokinetic.", "Motion: antihistamine, hyoscine.", "Chemo: ondansetron.", "Pregnancy: cyclizine."],
      ["Drugs, toxins, metabolic causes", "Gastric stasis", "Motion sickness", "ondansetron", "Pregnancy"],
      [("Drugs, toxins, metabolic", "Haloperidol, metoclopramide"), ("Gastric stasis", "Metoclopramide, domperidone"),
       ("Motion, vestibular", "Hyoscine hydrobromide, cyclizine"), ("Chemotherapy, post-op", "Ondansetron ± dexamethasone"), ("Pregnancy", "Lifestyle, then cyclizine")])

B.mk("u12-03", "pha-antiemetic-cautions", "blocks", "Antiemetic safety limits (MHRA)",
     "Refer dehydration, blood in vomit, severe pain, headache with vomiting, infants.",
     "Three cautions. Metoclopramide: maximum 5 days in adults (extrapyramidal effects); avoid in young people. Domperidone: QT prolongation; restricted doses. Ondansetron: constipation, QT prolongation.",
     ["Metoclopramide: 5 days.", "Domperidone: QT.", "Ondansetron: constipation, QT."],
     terms=["maximum 5 days in adults", "extrapyramidal", "Domperidone", "QT prolongation"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Metoclopramide", "note": "max 5 days; EPSE", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Domperidone", "note": "QT; restricted dose", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Ondansetron", "note": "constipation; QT", "col": 2, "row": 0, "colour": "a1"}])

# u12-04
B.mk("u12-04", "pha-laxative-ladder", "process", "The laxative sequence",
     "Opioid-induced: osmotic plus stimulant, avoid bulk-forming.",
     "A chain: lifestyle (fibre, fluids, activity); bulk-forming (ispaghula); osmotic (macrogol); add a stimulant (senna, bisacodyl) if stools are soft but hard to pass.",
     ["Lifestyle.", "Bulk-forming.", "Osmotic.", "Stimulant."],
     terms=["Bulk-forming", "ispaghula", "osmotic", "macrogol", "stimulant", "Opioid-induced"],
     kind="chain", end="opioid-induced: skip bulk-forming",
     steps=[{"label": "Lifestyle", "note": "fibre, fluids"}, {"label": "Bulk-forming", "note": "ispaghula"}, {"label": "Osmotic", "note": "macrogol"}, {"label": "Stimulant", "note": "senna"}])

B.mk("u12-04", "pha-constipation-drugs", "radial", "Medicines that constipate",
     "Children: macrogols first line (NICE CG99).",
     "Constipation in the centre with five causes: opioids; antimuscarinics; iron; calcium channel blockers; aluminium antacids.",
     ["Opioids.", "Antimuscarinics.", "Iron.", "CCBs.", "Aluminium antacids."],
     terms=["opioids, antimuscarinics, iron, calcium channel blockers, aluminium antacids"],
     count=6, inward=True, centre={"label": "Constipation"},
     arms=spread([{"label": "Opioids"}, {"label": "Antimuscarinics"}, {"label": "Iron"}, {"label": "CCBs"}, {"label": "Aluminium antacids"}]))

# u12-05
B.mk("u12-05", "pha-sick-day-pause", "blocks", "Sick day rules: medicines to pause",
     "Restart once eating and drinking normally, following local guidance.",
     "Six medicines to pause in dehydrating illness: metformin; ACE inhibitors; ARBs; diuretics; NSAIDs; SGLT2 inhibitors.",
     ["Metformin.", "ACEi.", "ARBs.", "Diuretics.", "NSAIDs.", "SGLT2i."],
     terms=["Sick day rules", "metformin, ACE inhibitors, ARBs, diuretics, NSAIDs or SGLT2 inhibitors"],
     cols=3, rows=2, cover=True, rowH=70,
     blocks=[{"label": "Metformin", "col": 0, "row": 0, "colour": "a1"}, {"label": "ACE inhibitors", "col": 1, "row": 0, "colour": "a2"},
             {"label": "ARBs", "col": 2, "row": 0, "colour": "a2"}, {"label": "Diuretics", "col": 0, "row": 1, "colour": "a3"},
             {"label": "NSAIDs", "col": 1, "row": 1, "colour": "a4"}, {"label": "SGLT2 inhibitors", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u12-05", "pha-loperamide-ok", "decision-tree", "Can loperamide be used?",
     "Rehydration with ORS comes first.",
     "Is there blood, fever or suspected C. difficile? If yes, avoid loperamide and refer. If no, is the person a young child? If yes, no loperamide: ORS. If no, loperamide is suitable for uncomplicated adult diarrhoea.",
     ["Blood, fever, C. diff: avoid.", "Young child: no.", "Adult uncomplicated: yes."],
     terms=["Loperamide", "blood, fever or suspected C. difficile", "not for young children", "ORS"],
     start="a", nodes={"a": {"q": "No blood, fever or C. diff?", "yes": "b", "no": "ref"},
                       "ref": {"outcome": "Avoid; refer", "tone": "warn"},
                       "b": {"q": "Adult?", "yes": "ok", "no": "kid"},
                       "ok": {"outcome": "Loperamide suitable", "tone": "good"},
                       "kid": {"outcome": "No loperamide: ORS", "tone": "neutral"}})

# u12-06
table("u12-06", "pha-ibd-monitoring", "IBD medicines and their checks",
      "Corticosteroids induce remission but aren't for maintenance.",
      "Four groups. Mesalazine: prescribe by brand; report bleeding, bruising, sore throat, fever; renal function. Corticosteroids: induction only; bone protection, steroid card. Thiopurines: check TPMT first; blood monitoring. Biologics: specialist; infection screening first.",
      ["Mesalazine: brand, blood.", "Steroids: induction only.", "Thiopurines: TPMT.", "Biologics: screen."],
      ["mesalazine", "prescribe by brand", "Corticosteroids", "check TPMT", "infection screening"],
      [("Mesalazine", "By brand; blood disorder signs; renal"), ("Corticosteroids", "Induction only; bone, steroid card"),
       ("Azathioprine, mercaptopurine", "TPMT first; blood tests"), ("Biologics, JAK inhibitors", "Specialist; infection screen")])

B.mk("u12-06", "pha-ibd-flare", "radial", "Severe IBD flare: refer urgently",
     "Avoid NSAIDs and live vaccines on immunosuppression.",
     "Urgent referral in the centre with three signs: bloody diarrhoea more than 6 times a day; fever; fast heart rate.",
     ["Bloody diarrhoea > 6/day.", "Fever.", "Fast heart rate."],
     terms=["more than 6 times a day", "fast heart rate", "live vaccines"],
     count=4, inward=True, centre={"label": "Urgent referral"},
     arms=spread([{"label": "Bloody diarrhoea", "note": "> 6 a day"}, {"label": "Fever"}, {"label": "Fast heart rate"}], 90))

# u12-07
table("u12-07", "pha-ibs-symptom-drug", "IBS: treat the main symptom",
      "Low-dose tricyclics second line; psychological therapy if refractory.",
      "Three symptoms. Pain and spasm: mebeverine, peppermint oil, hyoscine butylbromide. Constipation: laxatives but not lactulose; linaclotide if others fail. Diarrhoea: loperamide.",
      ["Pain: antispasmodic.", "Constipation: not lactulose.", "Diarrhoea: loperamide."],
      ["antispasmodics", "avoid lactulose", "linaclotide", "Low-dose tricyclic"],
      [("Pain, spasm", "Mebeverine, peppermint oil"), ("Constipation", "Laxative (not lactulose); linaclotide"), ("Diarrhoea", "Loperamide"), ("Refractory", "Low-dose TCA; psychological therapy")])

B.mk("u12-07", "pha-ibs-not", "radial", "When it might not be IBS",
     "Persistent bloating in women over 50: think ovarian cancer (CA125).",
     "Referral in the centre with six features: over 50 with new symptoms; weight loss; rectal bleeding; anaemia; family history of bowel or ovarian cancer; nocturnal symptoms.",
     ["Over 50.", "Weight loss.", "Bleeding.", "Anaemia.", "Family history.", "Nocturnal."],
     terms=["age over 50", "weight loss", "rectal bleeding", "nocturnal symptoms", "CA125"],
     count=7, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "> 50, new"}, {"label": "Weight loss"}, {"label": "Rectal bleeding"}, {"label": "Anaemia"}, {"label": "Family history"}, {"label": "Nocturnal"}]))

# u12-08
B.mk("u12-08", "pha-aki-triple-whammy", "blocks", "The triple whammy",
     "Together these greatly increase the risk of acute kidney injury.",
     "Three drugs combine: an NSAID (constricts the afferent arteriole), an ACE inhibitor or ARB (dilates the efferent arteriole), and a diuretic (reduces volume). Together, filtration pressure collapses.",
     ["NSAID.", "ACE inhibitor or ARB.", "Diuretic.", "AKI."],
     terms=["triple whammy", "NSAID with ACE inhibitor or ARB and a diuretic"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "NSAID", "note": "afferent narrows", "col": 0, "row": 0, "colour": "a2"},
             {"label": "ACEi or ARB", "note": "efferent widens", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Diuretic", "note": "less volume", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Filtration pressure falls: acute kidney injury", "col": 0, "row": 1, "cs": 3, "colour": "bad"}])

table("u12-08", "pha-aki-drug-actions", "AKI: what to do with each medicine",
      "Restart paused medicines when kidneys recover.",
      "Three groups. Nephrotoxic or risk-increasing (NSAIDs, ACE inhibitors, ARBs, diuretics, aminoglycosides, vancomycin, contrast, lithium): pause or avoid. Renally cleared (metformin, DOACs, gentamicin): review dose. All others: review on admission; restart on recovery.",
      ["Nephrotoxic: pause.", "Renally cleared: adjust.", "Restart on recovery."],
      ["Nephrotoxic or risk-increasing", "Dose adjustments", "restart those paused"],
      [("NSAIDs, ACEi, ARBs, diuretics", "Pause or avoid"), ("Aminoglycosides, vancomycin, lithium", "Avoid; monitor levels"),
       ("Metformin, DOACs, gentamicin", "Adjust as function falls"), ("When kidneys recover", "Restart what was paused")])

# u12-09
B.mk("u12-09", "pha-ckd-protect", "process", "Slowing CKD",
     "Staged by eGFR (G1 to G5) and ACR (A1 to A3).",
     "A chain: control blood pressure; ACE inhibitor or ARB if albuminuria; SGLT2 inhibitor such as dapagliflozin; atorvastatin for cardiovascular protection.",
     ["Blood pressure.", "ACEi or ARB.", "SGLT2 inhibitor.", "Atorvastatin."],
     terms=["control blood pressure", "ACE inhibitor or ARB if albuminuria", "dapagliflozin", "atorvastatin"],
     kind="chain", end="manage anaemia, bone, acidosis, potassium",
     steps=[{"label": "BP control"}, {"label": "ACEi or ARB", "note": "if albuminuria"}, {"label": "SGLT2 inhibitor"}, {"label": "Atorvastatin"}])

table("u12-09", "pha-ckd-complications", "CKD complications and treatments",
      "Narrow-margin drugs: dose by creatinine clearance where the SPC says.",
      "Four complications. Anaemia: iron, erythropoiesis-stimulating agents. Mineral and bone disorder: phosphate binders, vitamin D. Acidosis. Hyperkalaemia: take care with potassium-raising drugs.",
      ["Anaemia.", "Bone.", "Acidosis.", "Potassium."],
      ["erythropoiesis-stimulating agents", "phosphate binders", "acidosis", "hyperkalaemia"],
      [("Anaemia", "Iron, ESAs"), ("Mineral and bone", "Phosphate binders, vitamin D"), ("Acidosis", "Specialist correction"), ("Hyperkalaemia", "Avoid K⁺-raising drugs")])

# u12-10
table("u12-10", "pha-electrolyte-drugs", "Medicines behind electrolyte disorders",
      "Hypokalaemia increases digoxin toxicity.",
      "Five disorders. High potassium: ACE inhibitors, ARBs, spironolactone, trimethoprim, potassium supplements. Low potassium: loop and thiazide diuretics. Low sodium: thiazides, SSRIs, carbamazepine, PPIs. High calcium: thiazides, vitamin D. Low magnesium: long-term PPIs, diuretics.",
      ["K⁺ high.", "K⁺ low.", "Na⁺ low.", "Ca²⁺ high.", "Mg²⁺ low."],
      ["Hyperkalaemia", "Hypokalaemia", "Hyponatraemia", "Hypercalcaemia", "Hypomagnesaemia"],
      [("K⁺ high", "ACEi, ARB, spironolactone, trimethoprim"), ("K⁺ low", "Loop, thiazide diuretics"), ("Na⁺ low", "Thiazides, SSRIs, carbamazepine, PPIs"),
       ("Ca²⁺ high", "Thiazides, vitamin D"), ("Mg²⁺ low", "Long-term PPIs, diuretics")])

B.mk("u12-10", "pha-hyperk-emergency", "process", "Severe hyperkalaemia: three jobs",
     "Correct sodium slowly to avoid brain damage; potassium is the urgent one.",
     "A chain: calcium gluconate protects the heart; insulin with glucose and salbutamol shift potassium into cells; then remove potassium and the cause.",
     ["Protect heart.", "Shift in.", "Remove cause."],
     terms=["calcium gluconate protects the heart", "insulin with glucose", "salbutamol"],
     kind="chain", end="remove the cause",
     steps=[{"label": "Calcium gluconate", "note": "protect heart"}, {"label": "Insulin + glucose", "note": "shift in"}, {"label": "Salbutamol", "note": "shift in"}])

# u12-11
B.mk("u12-11", "pha-maintenance-calc", "blocks", "Maintenance water, worked",
     "Illustrative NICE figure: about 25 to 30 ml/kg/day.",
     "A worked example for 60 kg: 25 ml/kg/day gives 1500 ml; 30 ml/kg/day gives 1800 ml; so about 1.5 to 1.8 litres a day with sodium, potassium and glucose.",
     ["60 kg.", "× 25 = 1500 ml.", "× 30 = 1800 ml."],
     terms=["25 to 30 ml/kg/day", "Routine maintenance"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "60 kg", "col": 0, "row": 0, "colour": "a1"},
             {"label": "× 25–30 ml/kg/day", "col": 1, "row": 0, "colour": "a3"},
             {"label": "1500–1800 ml/day", "col": 2, "row": 0, "colour": "good"}])

B.mk("u12-11", "pha-fluid-risks", "blocks", "Fluid therapy risks",
     "Concentrated potassium is a high-risk medicine: use pre-mixed bags.",
     "Three risks. Overload: heart failure, kidney disease, older people. Hyponatraemia: hypotonic fluids. Hyperchloraemic acidosis: large volumes of sodium chloride 0.9%.",
     ["Overload.", "Hyponatraemia.", "Hyperchloraemic acidosis."],
     terms=["Overload", "hypotonic fluids", "hyperchloraemic acidosis", "pre-mixed bags"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Overload", "note": "HF, CKD, elderly", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Hyponatraemia", "note": "hypotonic fluids", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Hyperchloraemic acidosis", "note": "lots of 0.9% NaCl", "col": 2, "row": 0, "colour": "a2"}])

# u12-12
B.mk("u12-12", "pha-liver-effects", "blocks", "Why low albumin matters: free fraction, worked",
     "A small fall in binding can double the active, free drug.",
     "A worked example. A drug 99% protein-bound has 1% free. If low albumin drops binding to 98%, 2% is free: the active concentration doubles, though total levels look unchanged.",
     ["99% bound: 1% free.", "98% bound: 2% free.", "Free drug doubles."],
     terms=["Low albumin increases free drug", "highly protein-bound"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Normal albumin", "note": "99% bound → 1% free", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Low albumin", "note": "98% bound → 2% free", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Free drug × 2", "note": "total level looks normal", "col": 2, "row": 0, "colour": "bad"}])

table("u12-12", "pha-liver-caution-drugs", "Medicines to use with care in liver disease",
      "Lactulose and rifaximin treat encephalopathy.",
      "Five groups. Sedatives and opioids: precipitate encephalopathy. NSAIDs: bleeding, kidney injury, fluid. Constipating drugs: worsen encephalopathy. Hepatotoxic drugs: avoid. Paracetamol: usually preferred, sometimes reduced dose.",
      ["Sedatives, opioids.", "NSAIDs.", "Constipating.", "Hepatotoxic.", "Paracetamol preferred."],
      ["Sedatives and opioids", "encephalopathy", "Constipating drugs", "Hepatotoxic drugs", "usually preferred analgesic"],
      [("Sedatives, opioids", "Encephalopathy"), ("NSAIDs", "Bleeding, AKI, fluid"), ("Constipating drugs", "Worsen encephalopathy"),
       ("Hepatotoxic drugs", "Avoid where possible"), ("Paracetamol", "Preferred; ↓ dose if low weight")], colours=("a2", "a2", "a3", "a2", "good"))

# u12-13
table("u12-13", "pha-dili-causes", "Drug-induced liver injury: causes",
      "Co-amoxiclav injury can appear weeks after stopping.",
      "Three types. Dose-dependent: paracetamol overdose (acetylcysteine by nomogram). Idiosyncratic: co-amoxiclav, flucloxacillin, isoniazid, methotrexate, valproate, nitrofurantoin. Herbal and dietary supplements.",
      ["Paracetamol: dose-dependent.", "Idiosyncratic list.", "Herbals."],
      ["Paracetamol overdose", "acetylcysteine", "Idiosyncratic", "co-amoxiclav", "Herbal and dietary supplements"],
      [("Dose-dependent", "Paracetamol: acetylcysteine"), ("Idiosyncratic", "Co-amoxiclav, flucloxacillin, isoniazid"), ("Also", "Methotrexate, valproate, nitrofurantoin"), ("Herbal, supplements", "Increasingly recognised")])

B.mk("u12-13", "pha-dili-response", "process", "Responding to suspected DILI",
     "Jaundice, dark urine, pale stools, itching.",
     "A chain: recognise symptoms; stop the suspected drug; check liver function tests; refer severe or worsening cases; report on Yellow Card.",
     ["Recognise.", "Stop drug.", "LFTs.", "Refer.", "Yellow Card."],
     terms=["Stop the suspected drug", "liver function tests", "Yellow Card", "pale stools"],
     kind="chain", end="report: Yellow Card",
     steps=[{"label": "Recognise", "note": "jaundice, dark urine"}, {"label": "Stop the drug"}, {"label": "Check LFTs"}, {"label": "Refer if severe"}])

# u12-14
B.mk("u12-14", "pha-ald-progression", "process", "Alcohol-related liver disease progression",
     "Stopping drinking can reverse early stages.",
     "A chain: fatty liver; alcoholic hepatitis; cirrhosis. Complications: ascites, varices, encephalopathy, infections.",
     ["Fatty liver.", "Hepatitis.", "Cirrhosis."],
     terms=["fatty liver", "alcoholic hepatitis", "cirrhosis", "can reverse early stages"],
     kind="chain", end="ascites · varices · encephalopathy",
     steps=[{"label": "Fatty liver", "note": "reversible"}, {"label": "Alcoholic hepatitis"}, {"label": "Cirrhosis"}])

table("u12-14", "pha-alcohol-meds", "Medicines in alcohol dependence",
      "Stopping suddenly risks seizures: withdrawal is medically managed.",
      "Four roles. Withdrawal: reducing chlordiazepoxide. Wernicke's prevention: thiamine (oral, or IV Pabrinex if high risk). Relapse prevention: acamprosate, naltrexone, disulfiram with psychosocial support. Brief intervention: AUDIT.",
      ["Chlordiazepoxide.", "Thiamine.", "Relapse prevention.", "AUDIT."],
      ["chlordiazepoxide", "Thiamine", "Pabrinex", "acamprosate, naltrexone, or disulfiram", "AUDIT"],
      [("Withdrawal", "Reducing chlordiazepoxide"), ("Wernicke's prevention", "Thiamine; IV Pabrinex if high risk"),
       ("Relapse prevention", "Acamprosate, naltrexone, disulfiram"), ("Brief intervention", "AUDIT; ≤ 14 units a week")])

R = [("u12-01", "med-gord-plan", "Managing reflux"),
     ("u12-01", "med-gi-alarm", "Alarm features"),
     ("u12-02", "med-hpylori-path", "Testing and treating H. pylori"),
     ("u12-02", "med-pud", "Ulcer causes and complications"),
     ("u12-03", "med-antiemetic-choice", "Antiemetic by cause"),
     ("u12-04", "nurs-constipation-effects", "Constipation in older people"),
     ("u12-05", "med-sick-day", "Sick day rules"),
     ("u12-05", "med-diarrhoea-duration", "Diarrhoea by duration"),
     ("u12-06", "med-ibd-drugs", "Drug classes in IBD"),
     ("u12-07", "med-ibs-flags", "IBS red flags"),
     ("u12-08", "med-aki-stages", "KDIGO stages"),
     ("u12-08", "nurs-aki-causes", "Where AKI starts"),
     ("u12-09", "med-ckd-grid", "CKD grid"),
     ("u12-09", "pha-crcl-or-egfr", "CrCl or eGFR"),
     ("u12-10", "med-hyperk-ecg", "ECG as potassium rises"),
     ("u12-10", "med-hyponatraemia-volume", "Hyponatraemia by volume"),
     ("u12-11", "nurs-five-rs", "The 5 Rs"),
     ("u12-11", "med-litre-distribution", "Where a litre goes"),
     ("u12-12", "pha-hepatic-pk-changes", "Hepatic PK changes"),
     ("u12-12", "med-liver-prescribing", "Prescribing in liver disease"),
     ("u12-13", "med-paracetamol-line", "Paracetamol treatment line"),
     ("u12-13", "med-lft-patterns", "LFT patterns"),
     ("u12-14", "med-ald-spectrum", "ALD spectrum"),
     ("u12-14", "med-withdrawal-timeline", "Withdrawal timeline"),
     ("u12-14", "med-wernicke", "Wernicke's")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
