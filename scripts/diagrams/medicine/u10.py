"""Medicine school 10, acute, surgical and palliative care."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u10")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u10-01 ABCDE
B.mk("u10-01", "med-abcde-actions", "blocks", "ABCDE: what you check and what you do",
     "Fix each problem before moving on, and reassess after every intervention.",
     "Five rows pairing assessment with action. Airway: talking? stridor, gurgling; head tilt and chin lift or jaw thrust, suction, call anaesthetics. Breathing: rate, saturations, chest; oxygen to target (94–98%, or 88–92% if at risk of CO₂ retention). Circulation: pulse, BP, capillary refill, urine; IV access, bloods, cultures, fluid bolus. Disability: ACVPU or GCS, pupils, glucose; treat hypoglycaemia. Exposure: rashes, bleeding, wounds; keep warm and preserve dignity.",
     ["Airway: open and clear.", "Breathing: oxygen to target.", "Circulation: access, bloods, fluids.", "Disability: consciousness, glucose.", "Exposure: look everywhere."],
     terms=["A, airway", "B, breathing", "C, circulation", "D, disability", "E, exposure", "Reassess"],
     cols=2, rows=5, cover=True, rowH=54, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "A: talking? stridor?", "col": 0, "row": 0, "colour": "a1"}, {"label": "Head tilt, jaw thrust, suction", "col": 1, "row": 0, "colour": "a1"},
             {"label": "B: rate, SpO₂, chest", "col": 0, "row": 1, "colour": "a3"}, {"label": "O₂ to 94–98% (88–92% if CO₂ risk)", "col": 1, "row": 1, "colour": "a3"},
             {"label": "C: pulse, BP, refill, urine", "col": 0, "row": 2, "colour": "a4"}, {"label": "IV access, bloods, cultures, bolus", "col": 1, "row": 2, "colour": "a4"},
             {"label": "D: ACVPU/GCS, pupils", "col": 0, "row": 3, "colour": "a5"}, {"label": "Check and treat glucose", "col": 1, "row": 3, "colour": "a5"},
             {"label": "E: rashes, bleeding, wounds", "col": 0, "row": 4, "colour": "muted"}, {"label": "Keep warm; preserve dignity", "col": 1, "row": 4, "colour": "muted"}])

# u10-02 Shock
B.mk("u10-02", "med-shock-jvp", "decision-tree", "Using the neck veins to type shock",
     "Simplified. A raised JVP points to a pump or a blockage; flat veins to an empty or dilated circulation.",
     "A decision tree. Is the JVP raised? If yes: cardiogenic or obstructive shock (MI, tension pneumothorax, tamponade, massive PE). If no: are the peripheries warm? If yes, distributive shock (sepsis, anaphylaxis, neurogenic). If no, hypovolaemic shock (bleeding, vomiting, diarrhoea, burns).",
     ["Raised JVP: cardiogenic or obstructive.", "Flat JVP and warm: distributive.", "Flat JVP and cold: hypovolaemic."],
     terms=["jugular venous pressure", "cardiogenic or obstructive", "hypovolaemia or distributive", "warm in early sepsis"],
     start="a",
     nodes={"a": {"q": "JVP flat?", "yes": "b", "no": "o1"},
            "b": {"q": "Cold peripheries?", "yes": "o2", "no": "o3"},
            "o1": {"outcome": "Raised JVP: cardiogenic or obstructive", "tone": "warn"},
            "o2": {"outcome": "Hypovolaemic: bleeding, losses, burns", "tone": "warn"},
            "o3": {"outcome": "Distributive: sepsis, anaphylaxis, neurogenic", "tone": "warn"}})

B.mk("u10-02", "med-shock-treat", "blocks", "Treating shock by type",
     "Treat the cause: fluids alone will not fix a tension pneumothorax or a failing pump.",
     "Four boxes. Hypovolaemic: stop bleeding, replace volume, blood products in haemorrhage. Distributive: antibiotics and fluids then vasopressors in sepsis; adrenaline in anaphylaxis. Cardiogenic: cautious fluids, inotropes, revascularise. Obstructive: decompress the pneumothorax, drain tamponade, thrombolyse massive PE.",
     ["Hypovolaemic: stop bleeding, replace.", "Distributive: treat cause, vasopressors.", "Cardiogenic: inotropes, revascularise.", "Obstructive: relieve the obstruction."],
     terms=["Hypovolaemic", "Distributive", "Cardiogenic", "Obstructive", "tension pneumothorax", "cardiac tamponade"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Hypovolaemic", "note": "stop bleeding; blood products", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Distributive", "note": "antibiotics, vasopressors; adrenaline in anaphylaxis", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Cardiogenic", "note": "careful fluids, inotropes, revascularise", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Obstructive", "note": "decompress, drain, thrombolyse", "col": 3, "row": 0, "colour": "a5"}])

# u10-03 Anaphylaxis
B.mk("u10-03", "med-anaphylaxis-steps", "process", "Treating anaphylaxis",
     "Adrenaline first: antihistamines and steroids are not first-line and must not delay it.",
     "A chain: call for help, remove trigger, lie flat (sit if breathless); IM adrenaline into the anterolateral thigh; repeat after 5 minutes if no improvement; oxygen, IV access, fluid bolus; refractory after two doses, adrenaline infusion with critical care.",
     ["Help, remove trigger, position.", "IM adrenaline, thigh.", "Repeat at 5 minutes.", "Oxygen, fluids.", "Refractory: infusion."],
     terms=["intramuscular adrenaline", "anterolateral thigh", "five minutes", "refractory anaphylaxis", "not** first-line"],
     kind="chain",
     steps=[{"label": "Help, lie flat", "note": "remove trigger"}, {"label": "IM adrenaline", "note": "anterolateral thigh"},
            {"label": "Repeat at 5 min", "note": "if no better"}, {"label": "O₂, IV fluids"}, {"label": "Refractory", "note": "infusion, critical care"}])

B.mk("u10-03", "med-anaphylaxis-abc", "blocks", "Anaphylaxis is an A, B or C problem",
     "Skin changes are common but can be absent; their absence does not rule it out.",
     "Three boxes plus a fourth. Airway: tongue or throat swelling, hoarseness, stridor. Breathing: wheeze, breathlessness, hypoxia. Circulation: hypotension, tachycardia, collapse. Skin: urticaria, flushing, angioedema, common but can be absent.",
     ["Airway swelling.", "Wheeze, hypoxia.", "Hypotension, collapse.", "Skin changes may be absent."],
     terms=["Airway", "Breathing", "Circulation", "urticaria", "can be absent"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Airway", "note": "swelling, hoarse, stridor", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Breathing", "note": "wheeze, hypoxia", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Circulation", "note": "hypotension, collapse", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Skin and mucosa: urticaria, flushing, angioedema; often present, can be absent", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

# u10-04 ALS
B.mk("u10-04", "med-als-tree", "decision-tree", "The ALS loop: shockable or not?",
     "Either way, CPR resumes immediately for two minutes before the next rhythm check.",
     "A decision tree at each rhythm check. Shockable rhythm (VF or pulseless VT)? If yes, shock, then CPR for 2 minutes. If no (PEA or asystole), give adrenaline as soon as access is obtained and continue CPR for 2 minutes.",
     ["Shockable: VF, pVT → shock.", "Non-shockable: PEA, asystole → adrenaline.", "CPR 2 minutes, then reassess."],
     terms=["Shockable rhythms", "ventricular fibrillation", "Non-shockable rhythms", "asystole", "adrenaline"],
     start="a",
     nodes={"a": {"q": "Shockable rhythm (VF or pulseless VT)?", "yes": "o1", "no": "o2"},
            "o1": {"outcome": "Shock → CPR 2 min → recheck", "tone": "warn"},
            "o2": {"outcome": "PEA/asystole: adrenaline ASAP, CPR 2 min", "tone": "neutral"}})

B.mk("u10-04", "med-4h4t", "blocks", "The 4 Hs and 4 Ts",
     "Look for and treat reversible causes throughout the arrest.",
     "Two columns. Hs: hypoxia; hypovolaemia; hypo- or hyperkalaemia and other metabolic; hypothermia. Ts: thrombosis (coronary or pulmonary); tension pneumothorax; tamponade; toxins.",
     ["Hypoxia, hypovolaemia, potassium, hypothermia.", "Thrombosis, tension, tamponade, toxins."],
     terms=["4 Hs and 4 Ts", "hypoxia", "hypovolaemia", "hypothermia", "thrombosis", "tension pneum"],
     cols=2, rows=4, cover=True, rowH=56,
     blocks=[{"label": "Hypoxia", "col": 0, "row": 0, "colour": "a1"}, {"label": "Thrombosis", "note": "coronary or pulmonary", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Hypovolaemia", "col": 0, "row": 1, "colour": "a1"}, {"label": "Tension pneumothorax", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Hypo/hyperkalaemia, metabolic", "col": 0, "row": 2, "colour": "a1"}, {"label": "Tamponade", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Hypothermia", "col": 0, "row": 3, "colour": "a1"}, {"label": "Toxins", "col": 1, "row": 3, "colour": "a4"}])

B.mk("u10-04", "med-cpr-numbers", "blocks", "High-quality CPR in numbers",
     "Minimise every pause: perfusion stops the moment compressions do.",
     "Four boxes: depth 5 to 6 cm; rate 100 to 120 a minute; full recoil; 30 compressions to 2 breaths until the airway is secured.",
     ["5–6 cm deep.", "100–120 a minute.", "Full recoil.", "30:2."],
     terms=["High-quality CPR", "5 to 6 cm", "100 to 120 a minute", "full recoil", "30 compressions to 2 breaths"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "5–6 cm", "note": "depth", "col": 0, "row": 0, "colour": "a4"},
             {"label": "100–120/min", "note": "rate", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Full recoil", "col": 2, "row": 0, "colour": "a3"},
             {"label": "30 : 2", "note": "until airway secured", "col": 3, "row": 0, "colour": "a1"}])

# u10-05 Poisoning
B.mk("u10-05", "med-toxidromes", "blocks", "Toxidromes",
     "Pupils are the quickest clue: pinpoint for opioids, dilated for anticholinergic and sympathomimetic.",
     "Three columns. Opioid: pinpoint pupils, reduced breathing, drowsiness; naloxone. Anticholinergic: dilated pupils, dry hot skin, tachycardia, confusion. Sympathomimetic: dilated pupils, sweating, tachycardia, hypertension, agitation.",
     ["Opioid: pinpoint pupils, slow breathing.", "Anticholinergic: dry, hot, confused.", "Sympathomimetic: sweaty, agitated."],
     terms=["toxidromes", "opioid", "pinpoint pupils", "anticholinergic", "dry hot skin", "sympathom"],
     cols=3, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Opioid", "col": 0, "row": 0, "colour": "a1"}, {"label": "Anticholinergic", "col": 1, "row": 0, "colour": "a3"}, {"label": "Sympathomimetic", "col": 2, "row": 0, "colour": "a4"},
             {"label": "pinpoint pupils", "note": "slow breathing, drowsy", "col": 0, "row": 1, "colour": "a1"},
             {"label": "dilated pupils", "note": "dry hot skin, confused", "col": 1, "row": 1, "colour": "a3"},
             {"label": "dilated pupils", "note": "sweaty, hypertensive, agitated", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u10-05", "med-paracetamol-line", "graph", "The paracetamol treatment line",
     "Illustrative shape of the UK treatment line: 100 mg/L at 4 hours, halving every 4 hours. Levels before 4 hours can't be interpreted.",
     "A graph of plasma paracetamol against hours since a single acute ingestion. The treatment line starts at 100 mg/L at 4 hours and falls, halving every 4 hours, to about 6 mg/L at 20 hours. A patient level of 150 mg/L at 4 hours lies above the line: treat with acetylcysteine.",
     ["Measure at 4 hours.", "Plot against the treatment line.", "On or above the line: treat."],
     terms=["Paracetamol", "4 hours", "plot"],
     labelHalo=True, range={"x": [0, 24], "y": [0, 200]}, ticks=[[4, 8, 12, 16, 20, 24], [50, 100, 150, 200]], grid=[4, 50], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours since ingestion", "plasma paracetamol (mg/L)"],
     curves=[{"expr": "100*0.5^((x-4)/4)", "domain": [4, 24], "colour": "bad", "width": 3, "label": "treatment line", "labelAt": [11, 52]}],
     points=[{"x": 4, "y": 150, "label": "patient: 150 at 4 h → treat", "anchor": "start", "dx": 10, "colour": "a1"}],
     marks=[{"x": 4, "to": 200}],
     checks=[{"type": "value", "expr": "100*0.5^((x-4)/4)", "x": 8, "between": [49, 51], "name": "50 at 8 h"}])

# u10-06 Major trauma
B.mk("u10-06", "med-hidden-bleeding", "radial", "On the floor and four more",
     "Where a trauma patient can hide a lethal bleed.",
     "Blood loss in the centre with five arms: on the floor (external); chest; abdomen; pelvis; long bones.",
     ["Floor (external).", "Chest.", "Abdomen.", "Pelvis.", "Long bones."],
     terms=["on the floor and four more", "chest, abdomen, pelvis, long bones"],
     count=6, centre={"label": "Where is the blood?"},
     arms=spread([{"label": "On the floor"}, {"label": "Chest"}, {"label": "Abdomen"}, {"label": "Pelvis", "note": "binder"}, {"label": "Long bones"}]))

B.mk("u10-06", "med-major-haemorrhage", "blocks", "Managing major haemorrhage",
     "Tranexamic acid helps only if given early: within three hours of injury.",
     "Four boxes: activate the major haemorrhage protocol for balanced red cells, plasma and platelets; tranexamic acid within three hours (CRASH-2); permissive hypotension in some patients without head injury; definitive control by surgery, interventional radiology or a pelvic binder.",
     ["Major haemorrhage protocol.", "TXA within 3 hours.", "Permissive hypotension.", "Stop the bleeding."],
     terms=["major haemorrhage protocol", "tranexamic acid", "CRASH-2", "permissive hypotension", "pelvic binder"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "MHP", "note": "red cells, plasma, platelets", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Tranexamic acid", "note": "within 3 h (CRASH-2)", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Permissive hypotension", "note": "if no head injury", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Stop bleeding", "note": "surgery, IR, pelvic binder", "col": 3, "row": 0, "colour": "a1"}])

# u10-07 Burns
B.mk("u10-07", "med-burn-depth", "blocks", "Burn depth",
     "Painless burns are the deepest: nerve endings are destroyed.",
     "Four layers. Superficial (epidermal): red, painful, no blisters. Superficial dermal: pink, blistered, painful. Deep dermal: mottled, reduced sensation. Full thickness: white, leathery or charred, painless; needs surgery.",
     ["Superficial: red, no blisters.", "Superficial dermal: blisters, painful.", "Deep dermal: mottled.", "Full thickness: painless, leathery."],
     terms=["Superficial", "Partial thickness", "superficial dermal", "deep dermal", "Full thickness"],
     cols=1, rows=4, cover=True, rowH=56,
     blocks=[{"label": "Superficial (epidermal)", "note": "red, painful, no blisters", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Superficial dermal", "note": "pink, blistered, painful", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Deep dermal", "note": "mottled, reduced sensation", "col": 0, "row": 2, "colour": "a5"},
             {"label": "Full thickness", "note": "white or charred, painless: surgery", "col": 0, "row": 3, "colour": "bad"}])

B.mk("u10-07", "med-parkland", "blocks", "Parkland formula, worked",
     "A starting estimate only: titrate to urine output. Worked for a 70 kg adult with 20% TBSA.",
     "Calculation: 4 mL × 70 kg × 20% = 5600 mL over 24 hours from the time of burn. Half, 2800 mL, in the first 8 hours; the other 2800 mL over the next 16 hours. Titrate to urine output.",
     ["4 × 70 × 20 = 5600 mL in 24 h.", "2800 mL in first 8 h.", "2800 mL over next 16 h.", "Adjust to urine output."],
     terms=["Parkland formula", "4 mL × body weight (kg) × %TBSA", "first 8 hours", "urine output"],
     cols=2, rows=3, cover=True, rowH=70,
     blocks=[{"label": "4 mL × 70 kg × 20% = 5600 mL over 24 h", "col": 0, "row": 0, "cs": 2, "colour": "a1"},
             {"label": "First 8 h from burn", "note": "2800 mL", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Next 16 h", "note": "2800 mL", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Titrate to urine output", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

B.mk("u10-07", "med-rule-nines", "blocks", "Rule of nines (adult)",
     "A rough guide; a Lund and Browder chart is more accurate, especially in children.",
     "Body regions with their percentage of total body surface area: head 9%; each arm 9%; front of trunk 18%; back of trunk 18%; each leg 18%; perineum 1%.",
     ["Head 9.", "Each arm 9.", "Front 18, back 18.", "Each leg 18.", "Perineum 1."],
     terms=["rule of nines", "Lund and Browder", "total body surface area"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Head", "note": "9%", "col": 0, "row": 0, "colour": "a1"}, {"label": "Each arm", "note": "9%", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Front of trunk", "note": "18%", "col": 2, "row": 0, "colour": "a4"}, {"label": "Back of trunk", "note": "18%", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Each leg", "note": "18%", "col": 0, "row": 1, "cs": 2, "colour": "a5"}, {"label": "Perineum", "note": "1%", "col": 2, "row": 1, "colour": "muted"},
             {"label": "Total", "note": "100%", "col": 3, "row": 1, "colour": "muted"}])

# u10-08 Acute abdomen
B.mk("u10-08", "med-abdo-quadrants", "blocks", "Acute abdominal pain by site",
     "Central pain with collapse: think ruptured AAA. Any woman of reproductive age needs a pregnancy test.",
     "A three by three grid of the abdomen. Right upper: biliary colic, cholecystitis, cholangitis. Epigastric: pancreatitis, perforated ulcer, MI. Left upper: blank. Right flank and left flank: loin to groin, renal colic, pyelonephritis. Central: AAA, mesenteric ischaemia. Right iliac fossa: appendicitis, ectopic, ovarian torsion. Left iliac fossa: diverticulitis. Suprapubic: retention, UTI.",
     ["RUQ: biliary.", "Epigastric: pancreatitis, perforation, MI.", "RIF: appendicitis, ectopic.", "LIF: diverticulitis.", "Central with collapse: AAA."],
     terms=["Right upper quadrant", "Epigastric", "Right iliac fossa", "Left iliac fossa", "Loin to groin", "abdominal aortic aneurysm"],
     cols=3, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "RUQ", "note": "biliary colic, cholecystitis", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Epigastric", "note": "pancreatitis, perforation, MI", "col": 1, "row": 0, "colour": "a4"},
             {"label": "LUQ", "note": "", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Loin to groin", "note": "renal colic", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Central + collapse", "note": "AAA, mesenteric ischaemia", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Loin to groin", "note": "pyelonephritis", "col": 2, "row": 1, "colour": "a1"},
             {"label": "RIF", "note": "appendicitis, ectopic, torsion", "col": 0, "row": 2, "colour": "a5"},
             {"label": "Suprapubic", "note": "retention, UTI", "col": 1, "row": 2, "colour": "muted"},
             {"label": "LIF", "note": "diverticulitis", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u10-08", "med-colic-constant", "blocks", "Colicky or constant pain?",
     "The character of the pain points to the mechanism.",
     "Two columns. Colicky: obstruction of a hollow tube (bowel, ureter, biliary tree); restless patient. Constant: inflammation; peritonitis makes the patient lie still, with guarding, rebound and rigidity.",
     ["Colicky: obstructed tube, restless.", "Constant: inflammation; peritonitis, lies still."],
     terms=["Colicky", "constant", "Peritonitis", "guarding", "rebound tenderness"],
     cols=2, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Colicky", "note": "obstructed bowel, ureter or bile duct; restless", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Constant", "note": "inflammation; peritonitis: lies still, guarding, rigid", "col": 1, "row": 0, "colour": "a4"}])

# u10-09 Appendicitis
B.mk("u10-09", "med-appendicitis-story", "process", "The classic story of appendicitis",
     "Atypical presentations are common in children, older people, pregnancy and retrocaecal appendices.",
     "A chain: vague central abdominal pain; anorexia and nausea; pain migrates to the right iliac fossa; tenderness at McBurney's point and low-grade fever; if missed, perforation and peritonitis.",
     ["Central pain.", "Anorexia, nausea.", "Migrates to RIF.", "McBurney's point tenderness.", "Perforation if missed."],
     terms=["central abdominal pain", "migrates to the right iliac fossa", "McBurney's point", "anorexia"],
     kind="chain",
     steps=[{"label": "Central pain"}, {"label": "Anorexia, nausea"}, {"label": "Moves to RIF"}, {"label": "McBurney's point", "note": "low fever"}, {"label": "Perforation", "note": "if delayed"}])

B.mk("u10-09", "med-appendix-imaging", "blocks", "Imaging suspected appendicitis",
     "Always exclude ectopic pregnancy in women of reproductive age.",
     "Three boxes: children and pregnant women, ultrasound first; most adults, CT; pregnancy with inconclusive ultrasound, MRI.",
     ["Children, pregnancy: ultrasound.", "Most adults: CT.", "Pregnancy, unclear: MRI."],
     terms=["Ultrasound", "CT", "MRI in pregnancy", "ectopic pregnancy"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Ultrasound", "note": "children, pregnant women", "col": 0, "row": 0, "colour": "a1"},
             {"label": "CT", "note": "most adults", "col": 1, "row": 0, "colour": "a3"},
             {"label": "MRI", "note": "pregnancy, ultrasound unclear", "col": 2, "row": 0, "colour": "a4"}])

# u10-10 Obstruction
B.mk("u10-10", "med-sbo-lbo", "blocks", "Small or large bowel obstruction?",
     "Vomiting comes early in small bowel and late in large bowel obstruction.",
     "Two columns. Small bowel: adhesions (commonest), hernias, Crohn's strictures; early vomiting, less distension. Large bowel: colorectal cancer (commonest), volvulus, diverticular stricture; late vomiting, marked distension, closed loop risk with caecal perforation.",
     ["Small: adhesions, hernias; early vomiting.", "Large: cancer, volvulus; distension, late vomiting."],
     terms=["Small bowel", "adhesions", "Large bowel", "colorectal cancer", "volvulus", "closed loop"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Small bowel", "col": 0, "row": 0, "colour": "a1"}, {"label": "Large bowel", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Adhesions, hernias, Crohn's", "col": 0, "row": 1, "colour": "a1"}, {"label": "Cancer, volvulus, diverticular", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Early vomiting", "col": 0, "row": 2, "colour": "a1"}, {"label": "Distension; late vomiting; closed loop", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u10-10", "med-strangulation", "radial", "Signs of strangulation",
     "Any of these means compromised blood supply and urgent surgery.",
     "Strangulation in the centre with five arms: constant pain (replacing colic); fever; tachycardia; peritonism; raised lactate.",
     ["Constant pain.", "Fever.", "Tachycardia.", "Peritonism.", "Raised lactate."],
     terms=["Strangulation", "constant pain", "fever", "tachycardia", "peritonism", "raised lactate"],
     count=6, centre={"label": "Strangulation?", "note": "urgent surgery"},
     arms=spread([{"label": "Constant pain"}, {"label": "Fever"}, {"label": "Tachycardia"}, {"label": "Peritonism"}, {"label": "Lactate ↑"}]))

# u10-11 Hernias
B.mk("u10-11", "med-groin-hernias", "blocks", "Inguinal or femoral hernia?",
     "Femoral hernias have a narrow neck and a high strangulation risk: repair promptly.",
     "Two columns related to the pubic tubercle. Inguinal: above and medial; commonest, especially men; indirect through the deep ring lateral to the inferior epigastric vessels, direct through the posterior wall medial to them. Femoral: below and lateral; commoner in women; high strangulation risk.",
     ["Inguinal: above and medial to the pubic tubercle.", "Femoral: below and lateral; strangulates."],
     terms=["Inguinal", "above and medial", "Indirect", "direct", "Femoral", "below and lateral", "strangulation"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Inguinal", "col": 0, "row": 0, "colour": "a1"}, {"label": "Femoral", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Above and medial to pubic tubercle", "col": 0, "row": 1, "colour": "a1"}, {"label": "Below and lateral", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Commonest; indirect or direct", "col": 0, "row": 2, "colour": "a1"}, {"label": "Women; high strangulation risk", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u10-11", "med-hernia-states", "process", "Reducible, incarcerated, strangulated",
     "A tender, red, irreducible hernia with obstruction needs emergency surgery.",
     "A chain of worsening states: reducible (pushes back); incarcerated (irreducible); strangulated (blood supply cut off: tender, red, systemically unwell), emergency surgery.",
     ["Reducible.", "Incarcerated: irreducible.", "Strangulated: emergency."],
     terms=["reducible", "incarcerated", "strangulated"],
     kind="chain",
     steps=[{"label": "Reducible", "note": "pushes back"}, {"label": "Incarcerated", "note": "won't reduce"}, {"label": "Strangulated", "note": "ischaemic: operate now"}])

# u10-12 Preop
B.mk("u10-12", "med-asa", "blocks", "ASA physical status",
     "ASA grade and the size of surgery together guide which preoperative tests are needed (NICE NG45).",
     "Six grades: I healthy; II mild systemic disease; III severe systemic disease; IV severe disease that is a constant threat to life; V moribund, not expected to survive without the operation; VI brain-dead organ donor.",
     ["I: healthy.", "II: mild disease.", "III: severe disease.", "IV: constant threat to life.", "V: moribund.", "VI: organ donor."],
     terms=["ASA physical status", "I (healthy)", "V (moribund)", "organ donors"],
     cols=6, rows=1, cover=True, rowH=140,
     blocks=[{"label": "I", "note": "healthy", "col": 0, "row": 0, "colour": "good"},
             {"label": "II", "note": "mild systemic disease", "col": 1, "row": 0, "colour": "good"},
             {"label": "III", "note": "severe systemic disease", "col": 2, "row": 0, "colour": "a3"},
             {"label": "IV", "note": "constant threat to life", "col": 3, "row": 0, "colour": "a4"},
             {"label": "V", "note": "moribund", "col": 4, "row": 0, "colour": "bad"},
             {"label": "VI", "note": "organ donor", "col": 5, "row": 0, "colour": "muted"}])

B.mk("u10-12", "med-fasting", "blocks", "Fasting before elective anaesthesia",
     "Clear fluids are allowed much closer to surgery than food; check local policy.",
     "Two boxes: food, about 6 hours before; clear fluids, about 2 hours before.",
     ["Food: 6 hours.", "Clear fluids: 2 hours."],
     terms=["Fasting", "6 hours", "2 hours", "clear fluids"],
     cols=2, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Food", "note": "stop ≈6 h before", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Clear fluids", "note": "stop ≈2 h before", "col": 1, "row": 0, "colour": "a1"}])

# u10-13 Anaesthesia
B.mk("u10-13", "med-airway-ladder", "process", "Escalating airway management",
     "Confirm any tube with waveform capnography: no trace, wrong place.",
     "A chain of escalating steps: head tilt and chin lift or jaw thrust, suction; oropharyngeal or nasopharyngeal adjunct; bag-valve-mask; supraglottic airway; tracheal intubation; front-of-neck airway if can't intubate, can't oxygenate.",
     ["Basic manoeuvres.", "Adjuncts.", "Bag-valve-mask.", "Supraglottic device.", "Intubation.", "Front of neck."],
     terms=["jaw thrust", "Guedel", "Supraglottic airway devices", "Tracheal intubation", "front-of-neck airway", "waveform capnography"],
     kind="chain",
     steps=[{"label": "Manoeuvres", "note": "tilt, thrust, suction"}, {"label": "Adjuncts", "note": "OPA, NPA"}, {"label": "Bag-valve-mask"},
            {"label": "Supraglottic"}, {"label": "Intubation"}, {"label": "Front of neck", "note": "CICO"}])

B.mk("u10-13", "med-anaesthesia-types", "blocks", "Types of anaesthesia",
     "Sedation can tip into general anaesthesia, so it needs the same vigilance.",
     "Four boxes: general (hypnosis, analgesia, often muscle relaxation); regional (spinal, epidural, nerve blocks); local (small-area infiltration); sedation (reduced awareness, breathing spontaneously).",
     ["General.", "Regional.", "Local.", "Sedation."],
     terms=["General anaesthesia", "Regional anaesthesia", "Local anaesthesia", "Sedation"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "General", "note": "hypnosis, analgesia, relaxation", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Regional", "note": "spinal, epidural, nerve block", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Local", "note": "infiltration", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Sedation", "note": "can tip into GA", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u10-13", "med-who-checklist", "process", "The WHO Surgical Safety Checklist",
     "Three pauses that catch wrong-site, wrong-patient and missing-equipment errors.",
     "A chain: sign in, before induction; time out, before incision; sign out, before the patient leaves theatre.",
     ["Sign in.", "Time out.", "Sign out."],
     terms=["WHO Surgical Safety Checklist", "sign in", "time out", "sign out"],
     kind="chain",
     steps=[{"label": "Sign in", "note": "before induction"}, {"label": "Time out", "note": "before incision"}, {"label": "Sign out", "note": "before leaving theatre"}])

# u10-14 Postop
B.mk("u10-14", "med-postop-fever", "blocks", "Postoperative fever by day",
     "A guide, not a rule: sepsis can start any time, so always assess fully.",
     "A timeline of four bands: days 1–2, inflammatory response or atelectasis; days 3–5, urinary, chest or line infection; days 5–7, wound infection, anastomotic leak, collection; after about day 5, DVT or PE.",
     ["Days 1–2: inflammation, atelectasis.", "Days 3–5: UTI, chest, line.", "Days 5–7: wound, leak, collection.", "After day 5: VTE."],
     terms=["Day 1 to 2", "Day 3 to 5", "Day 5 to 7", "anastomotic leak", "deep vein thrombosis"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Days 1–2", "note": "inflammatory response, atelectasis", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Days 3–5", "note": "urine, chest, line infection", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Days 5–7", "note": "wound, anastomotic leak, abscess", "col": 2, "row": 0, "colour": "a4"},
             {"label": "After ~day 5", "note": "DVT or PE", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u10-14", "med-postop-timing", "blocks", "Complications by timing",
     "Anastomotic leaks typically show on days 3 to 7.",
     "Three columns. Immediate, within 24 hours: bleeding, airway, hypotension, pain, nausea, retention. Early, days: atelectasis, pneumonia, wound infection, anastomotic leak, ileus, delirium, AKI, VTE. Late, weeks to months: incisional hernia, adhesions, chronic pain.",
     ["Immediate: bleeding, airway, retention.", "Early: chest, wound, leak, VTE.", "Late: hernia, adhesions, chronic pain."],
     terms=["Immediate", "Early", "Late", "incisional hernia", "ileus"],
     cols=3, rows=1, cover=True, rowH=160,
     blocks=[{"label": "Immediate (<24 h)", "note": "bleeding, airway, hypotension, retention", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Early (days)", "note": "atelectasis, wound, leak, ileus, delirium, AKI, VTE", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Late (weeks+)", "note": "incisional hernia, adhesions, chronic pain", "col": 2, "row": 0, "colour": "a1"}])

# u10-15 Fluids
B.mk("u10-15", "med-maintenance-worked", "blocks", "Routine maintenance fluids, worked for 70 kg",
     "Per NICE CG174. Check whether the patient can simply drink first.",
     "Daily needs for a 70 kg adult: water 25–30 mL/kg/day = 1750–2100 mL; sodium, potassium and chloride about 1 mmol/kg/day = about 70 mmol each; glucose 50–100 g/day to limit starvation ketosis.",
     ["Water 1750–2100 mL.", "Na⁺, K⁺, Cl⁻ about 70 mmol each.", "Glucose 50–100 g."],
     terms=["Routine maintenance", "25 to 30 mL/kg/day", "1 mmol/kg/day"],
     cols=3, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Water", "note": "25–30 mL/kg/day", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Na⁺, K⁺, Cl⁻", "note": "≈1 mmol/kg/day each", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Glucose", "note": "50–100 g/day", "col": 2, "row": 0, "colour": "a4"},
             {"label": "70 kg: 1750–2100 mL", "col": 0, "row": 1, "colour": "a1"},
             {"label": "≈70 mmol each", "col": 1, "row": 1, "colour": "a3"},
             {"label": "50–100 g", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u10-15", "med-resus-bolus", "process", "Fluid resuscitation cycle",
     "Reassess after every bolus; get expert help if more than 2000 mL is needed.",
     "A cycle: assess (ABCDE, signs of hypovolaemia); give a 500 mL crystalloid bolus with sodium 130–154 mmol/L over under 15 minutes; reassess; repeat if still hypovolaemic.",
     ["Assess.", "500 mL bolus under 15 minutes.", "Reassess.", "Repeat or seek help."],
     terms=["Resuscitation", "500 mL", "130 to 154 mmol/L", "15 minutes"],
     kind="cycle",
     steps=[{"label": "Assess", "note": "hypovolaemic?"}, {"label": "500 mL bolus", "note": "<15 min"}, {"label": "Reassess"}, {"label": "Repeat", "note": "or get help"}])

# u10-16 Urology
B.mk("u10-16", "med-retention-plan", "process", "Acute urinary retention",
     "Retention with neurological symptoms raises concern for cauda equina syndrome.",
     "A chain: painful inability to pass urine, tender palpable bladder; confirm with a bladder scan; urethral catheter, record residual volume; treat the cause; alpha-blocker for prostatic enlargement before trial without catheter.",
     ["Recognise.", "Bladder scan.", "Catheter, residual volume.", "Treat cause.", "Alpha-blocker, then TWOC."],
     terms=["bladder scan", "urethral catheter", "residual volume", "alpha-blocker", "trial without catheter"],
     kind="chain",
     steps=[{"label": "Can't pass urine", "note": "tender bladder"}, {"label": "Bladder scan"}, {"label": "Catheter", "note": "record residual"},
            {"label": "Treat cause"}, {"label": "Alpha-blocker", "note": "then TWOC"}])

B.mk("u10-16", "med-uro-emergencies", "blocks", "Urological emergencies",
     "An obstructed, infected kidney needs decompression, not just antibiotics.",
     "Three boxes. Obstructed infected kidney: stone with fever or sepsis; antibiotics and urgent nephrostomy or stent. Testicular torsion: sudden pain, high-riding tender testis, absent cremasteric reflex; emergency surgery. Renal colic: loin to groin, CT KUB, NSAIDs.",
     ["Obstructed infected kidney: decompress.", "Torsion: theatre now.", "Renal colic: CT KUB, NSAID."],
     terms=["obstructed, infected kidney", "nephrostomy", "Testicular torsion", "cremasteric reflex", "CT KUB", "NSAIDs"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Obstructed + infected kidney", "note": "antibiotics + nephrostomy or stent", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Testicular torsion", "note": "high-riding testis; theatre now", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Renal colic", "note": "CT KUB; NSAID first", "col": 2, "row": 0, "colour": "a4"}])

# u10-17 Breast
B.mk("u10-17", "med-triple-assessment", "blocks", "Triple assessment of a breast lump",
     "All three must agree before a lump is called benign.",
     "Three boxes: clinical (history and examination of both breasts and axillae); imaging (mammography around 40 and over, ultrasound in younger women); pathology (core biopsy or fine-needle aspiration).",
     ["Clinical.", "Imaging.", "Pathology."],
     terms=["Triple assessment", "Clinical", "Imaging", "mammography", "Pathology", "core needle biopsy"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Clinical", "note": "both breasts and axillae", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Imaging", "note": "mammogram ≥40; ultrasound if younger", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Pathology", "note": "core biopsy or FNA", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u10-17", "med-benign-breast", "blocks", "Benign breast conditions",
     "Fat necrosis can mimic cancer, so it still needs triple assessment.",
     "Five boxes: fibroadenoma, smooth mobile lump in younger women; cysts, around the menopause; mastitis and abscess, breastfeeding; fat necrosis, after trauma, can mimic cancer; cyclical breast pain.",
     ["Fibroadenoma: young, mobile.", "Cysts: perimenopause.", "Mastitis: breastfeeding.", "Fat necrosis: mimics cancer.", "Cyclical pain."],
     terms=["Fibroadenoma", "Cysts", "Mastitis", "Fat necrosis", "Benign breast pain"],
     cols=5, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Fibroadenoma", "note": "young; smooth, mobile", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Cyst", "note": "around menopause", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Mastitis, abscess", "note": "breastfeeding", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Fat necrosis", "note": "after trauma; mimics cancer", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Cyclical pain", "col": 4, "row": 0, "colour": "muted"}])

# u10-18 Frailty
B.mk("u10-18", "med-frailty-syndromes", "radial", "The frailty syndromes",
     "A minor stressor, such as a UTI, presents as one of these rather than with typical signs.",
     "Frailty in the centre with five arms: falls; immobility; delirium; incontinence; susceptibility to medication side effects.",
     ["Falls.", "Immobility.", "Delirium.", "Incontinence.", "Medication side effects."],
     terms=["frailty syndromes", "falls", "immobility", "delirium", "incontinence"],
     count=6, inward=False, centre={"label": "Frailty", "note": "low reserve"},
     arms=spread([{"label": "Falls"}, {"label": "Immobility"}, {"label": "Delirium"}, {"label": "Incontinence"}, {"label": "Drug side effects"}]))

B.mk("u10-18", "med-cga", "radial", "Comprehensive geriatric assessment",
     "CGA in hospital increases the chance of being alive and at home months later (Cochrane).",
     "CGA in the centre with five domains: medical (including STOPP/START medication review); functional; psychological; social; environmental. Output: a coordinated multidisciplinary plan.",
     ["Medical, medicines.", "Function.", "Psychological.", "Social.", "Environment."],
     terms=["Comprehensive geriatric assessment", "multidimensional, multidisciplinary", "STOPP/START", "medication review"],
     count=6, centre={"label": "CGA", "note": "coordinated plan"},
     arms=spread([{"label": "Medical", "note": "STOPP/START"}, {"label": "Function"}, {"label": "Psychological"}, {"label": "Social"}, {"label": "Environment"}]))

# u10-19 Falls
B.mk("u10-19", "med-fall-or-syncope", "decision-tree", "Fall or blackout?",
     "Simplified. Transient loss of consciousness changes the whole work-up.",
     "A decision tree. Was there no loss of consciousness? If there was, treat as syncope: ECG and cardiovascular assessment. If not: injury, such as hip fracture or head injury on anticoagulants? If yes, treat the injury first. If not, multifactorial falls assessment.",
     ["Loss of consciousness: syncope work-up with ECG.", "Injury: treat first.", "Otherwise: multifactorial assessment."],
     terms=["syncope", "ECG", "hip fracture", "head injury", "Multifactorial assessment"],
     start="a",
     nodes={"a": {"q": "No loss of consciousness?", "yes": "b", "no": "o1"},
            "b": {"q": "No injury (hip, head on anticoagulant)?", "yes": "o3", "no": "o2"},
            "o1": {"outcome": "Syncope: ECG, cardiovascular assessment", "tone": "warn"},
            "o2": {"outcome": "Treat the injury first", "tone": "warn"},
            "o3": {"outcome": "Multifactorial falls assessment", "tone": "good"}})

B.mk("u10-19", "med-postural-bp", "blocks", "Lying and standing blood pressure, worked",
     "Orthostatic hypotension: a fall of 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing.",
     "A worked example. Lying 142/84; standing at 1 minute 118/76; at 3 minutes 116/74. The systolic falls by 26 mmHg: orthostatic hypotension. Review antihypertensives, diuretics and other culprits.",
     ["Lying 142/84.", "Standing 116/74.", "Systolic fall 26: orthostatic hypotension."],
     terms=["Orthostatic (postural) hypotension", "lying and standing blood pressure"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Lying", "note": "142/84", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Standing 1 min", "note": "118/76", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Standing 3 min", "note": "116/74", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Systolic drop 26 mmHg (≥20) → orthostatic hypotension: review medicines", "col": 0, "row": 1, "cs": 3, "colour": "bad"}])

# u10-20 Palliative
B.mk("u10-20", "med-antiemetic-choice", "blocks", "Choosing an antiemetic by cause",
     "Match the drug to the mechanism of the nausea.",
     "Three rows. Gastric stasis: a prokinetic such as metoclopramide. Chemical or metabolic (drugs, hypercalcaemia, uraemia): haloperidol. Raised intracranial pressure or vestibular causes: cyclizine.",
     ["Gastric stasis: prokinetic.", "Chemical, metabolic: haloperidol.", "Intracranial, vestibular: cyclizine."],
     terms=["Nausea and vomiting", "prokinetic", "gastric stasis", "haloperidol", "cycli"],
     cols=2, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Gastric stasis", "col": 0, "row": 0, "colour": "a1"}, {"label": "Prokinetic (metoclopramide)", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Chemical, metabolic", "col": 0, "row": 1, "colour": "a3"}, {"label": "Haloperidol", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Intracranial, vestibular", "col": 0, "row": 2, "colour": "a4"}, {"label": "Cyclizine", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u10-20", "med-opioid-start", "blocks", "Starting regular opioids in palliative care",
     "Always prescribe a laxative with regular opioids.",
     "Three boxes: regular analgesia with a breakthrough dose available; a laxative whenever regular opioids start; adjuvants for neuropathic or bone pain.",
     ["Regular dose plus breakthrough.", "Laxative with every opioid.", "Adjuvants."],
     terms=["breakthrough", "laxative", "regular opioids", "adjuvants"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Regular + breakthrough", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Laxative", "note": "with every regular opioid", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Adjuvants", "note": "neuropathic, bone pain", "col": 2, "row": 0, "colour": "a3"}])

# u10-21 Last days
B.mk("u10-21", "med-recognising-dying", "radial", "Signs that someone may be dying",
     "Recognising dying is uncertain: review regularly and be open to improvement.",
     "Recognising dying in the centre with six arms: increasing weakness, mostly in bed; reduced intake; drowsiness; changes in breathing; cool peripheries; mottled skin.",
     ["Weakness, in bed.", "Reduced intake.", "Drowsiness.", "Breathing changes.", "Cool, mottled skin."],
     terms=["increasing weakness", "reduced intake", "drowsiness", "changes in breathing", "mottled skin"],
     count=7, inward=False, centre={"label": "May be dying", "note": "review regularly"},
     arms=spread([{"label": "Weak, mostly in bed"}, {"label": "Reduced intake"}, {"label": "Drowsy"}, {"label": "Breathing changes"},
                  {"label": "Cool peripheries"}, {"label": "Mottled skin"}]))

B.mk("u10-21", "med-last-days-care", "blocks", "Individualised care in the last days",
     "The Liverpool Care Pathway was phased out because it was applied as a tick-box; care must be individual.",
     "Four boxes: stop non-essential medicines, observations and tests; anticipatory medicines for pain, breathlessness, nausea, agitation and secretions; support drinking and consider assisted hydration; mouth care, positioning, pressure care, emotional and spiritual support.",
     ["Stop non-essentials.", "Anticipatory medicines.", "Support drinking.", "Comfort care."],
     terms=["non-essential", "anticipatory medicines", "drinking", "mouth care", "Liverpool Care Pathway"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Stop non-essentials", "note": "drugs, obs, tests", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Anticipatory medicines", "note": "pain, breath, nausea, agitation, secretions", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Hydration", "note": "support drinking; discuss assisted", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Comfort", "note": "mouth, position, pressure, spirit", "col": 3, "row": 0, "colour": "a4"}])

R = [("u10-01", "nurs-abcde", "The ABCDE approach"),
     ("u10-01", "med-news2-worked", "NEWS2, worked"),
     ("u10-01", "nurs-sbar", "SBAR: escalating clearly"),
     ("u10-02", "nurs-shock-types", "Four types of shock"),
     ("u10-04", "nurs-adult-bls", "Adult basic life support, in order"),
     ("u10-05", "med-paracetamol-od", "Why paracetamol overdose needs hospital"),
     ("u10-06", "nurs-cabcde", "The trauma primary survey: <C>ABCDE"),
     ("u10-06", "nurs-lethal-triad", "The lethal triad of trauma"),
     ("u10-08", "nurs-abdo-exam-order", "The abdomen is examined in a different order"),
     ("u10-12", "nurs-preop-pathway", "Getting a patient ready for theatre"),
     ("u10-14", "nurs-postop-complications", "Early and later complications after surgery"),
     ("u10-14", "nurs-postop-prevention", "Preventing post-operative complications"),
     ("u10-15", "nurs-five-rs", "The 5 Rs of IV fluid prescribing (NICE)"),
     ("u10-15", "nurs-fluid-picture", "Five sources for judging fluid status"),
     ("u10-16", "nurs-catheter-indications", "When a catheter is and isn't indicated"),
     ("u10-18", "nurs-clinical-frailty-scale", "The Clinical Frailty Scale"),
     ("u10-18", "nurs-frailty-models", "Two models of frailty"),
     ("u10-19", "nurs-falls-factors", "A multifactorial falls assessment"),
     ("u10-20", "nurs-breathlessness", "Managing breathlessness at the end of life"),
     ("u10-20", "nurs-acp-outputs", "What advance care planning can lead to"),
     ("u10-21", "nurs-anticipatory-medicines", "Anticipatory medicines: the five symptoms"),
     ("u10-21", "nurs-five-priorities", "The five priorities for care of the dying person")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
