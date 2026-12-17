"""Nursing school 5, disease processes."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u05")

B.mk("u05-03", "nurs-chain-of-infection", "process", "The chain of infection",
     "Infection spreads only when every link is in place, so breaking any one link stops it. Hand hygiene breaks the commonest route in hospital: contact.",
     "A cycle of six links: infectious agent, reservoir, portal of exit, mode of transmission, portal of entry and susceptible host, which can become the next reservoir.",
     ["Infectious agent.", "Reservoir.", "Portal of exit.", "Mode of transmission: contact, droplet, airborne, faecal-oral, blood-borne.", "Portal of entry.", "Susceptible host.",
      "Breaking any link prevents spread: hand hygiene, PPE, aseptic technique, cleaning, isolation, vaccination."],
     terms=["Infectious agent", "reservoir", "portal of exit", "mode of transmission", "portal of entry", "susceptible host", "Breaking any link", "hand hygiene", "isolation", "vaccination"],
     kind="cycle", loop=True, centre="break any link",
     expect=["Infectious agent", "Reservoir", "Portal of exit", "Mode of transmission", "Portal of entry", "Susceptible host"],
     steps=[{"label": "Infectious agent", "note": "cleaning, antimicrobials"}, {"label": "Reservoir", "note": "source control, cleaning"}, {"label": "Portal of exit", "note": "covering wounds, PPE"},
            {"label": "Mode of transmission", "note": "hand hygiene, isolation"}, {"label": "Portal of entry", "note": "aseptic technique"}, {"label": "Susceptible host", "note": "vaccination"}])

B.mk("u05-06", "nurs-bp-thresholds", "bands", "Clinic blood pressure thresholds (NICE)",
     "A clinic reading of 140/90 or higher is confirmed with ambulatory or home monitoring before hypertension is diagnosed. Severe hypertension, 180 systolic or 120 diastolic, needs prompt action, and urgently if there are symptoms.",
     "Three bands of clinic systolic pressure: below 140 is under the diagnostic threshold, 140 to 179 suggests hypertension to be confirmed by ambulatory or home readings, and 180 or more is severe hypertension.",
     ["Clinic systolic below 140 mmHg: below the threshold.", "140 to 179 mmHg: hypertension if confirmed by ABPM or home monitoring (average 135/85 or higher).", "180 mmHg or more (or diastolic 120 or more): severe hypertension."],
     terms=["140/90", "ABPM", "home monitoring", "135/85", "Severe hypertension", "180", "120"],
     quantity="clinic systolic blood pressure", units=" mmHg", step=1, valueLabel="diastolic thresholds: 90 for hypertension, 120 for severe",
     bands=[{"max": 139, "label": "below 140", "value": "below threshold", "tone": "good"},
            {"min": 140, "max": 179, "label": "140–179", "value": "hypertension?", "note": "confirm with ABPM or home readings", "tone": "a3"},
            {"min": 180, "label": "180 or more", "value": "severe", "note": "act promptly; urgently if symptoms", "tone": "bad"}],
     claims=[{"x": 152, "value": "hypertension?"}, {"x": 186, "value": "severe"}, {"x": 128, "value": "below threshold"}])

B.mk("u05-11", "nurs-fast", "process", "FAST: recognising a stroke",
     "Time is brain: the time symptoms started decides which treatments are possible, so note it. Keep the person nil by mouth until their swallow has been screened.",
     "A chain of four boxes: face drooping, arm weakness, speech difficulty, time to call 999.",
     ["Face: is it drooping?", "Arm: is there weakness?", "Speech: is it difficult or slurred?", "Time: call 999 and note when symptoms started."],
     terms=["FAST", "Face drooping", "Arm weakness", "Speech difficulty", "Time to call 999", "time of onset", "swallow screen"],
     kind="chain", expect=["Face", "Arm", "Speech", "Time"],
     steps=[{"label": "Face", "note": "drooping"}, {"label": "Arm", "note": "weakness"}, {"label": "Speech", "note": "difficulty"}, {"label": "Time", "note": "to call 999: note the time of onset"}],
     end="Nil by mouth until a swallow screen")

B.mk("u05-13", "nurs-asthma-severity", "bands", "Acute asthma: severity by peak flow",
     "Peak flow as a percentage of the person's best or predicted value sets the severity, but any one life-threatening feature (SpO2 below 92%, a silent chest, exhaustion, cyanosis) makes the attack life-threatening whatever the peak flow.",
     "Three bands of peak flow as a percentage of best or predicted: below 33% life-threatening, 33 to 50% acute severe, over 50 to 75% moderate.",
     ["Peak flow below 33%: life-threatening.", "33–50%: acute severe, often with a respiratory rate of 25 or more, heart rate of 110 or more, or being unable to complete sentences.",
      "Over 50 to 75%: moderate.", "A silent chest, exhaustion or falling consciousness are pre-arrest signs."],
     terms=["Moderate", "50–75%", "Acute severe", "33–50%", "Life-threatening", "below 33%", "SpO2 below 92%", "silent chest", "best or predicted"],
     quantity="peak flow, % of best or predicted", units="%", step=0.1,
     bands=[{"max": 32.9, "label": "below 33%", "value": "Life-threatening", "note": "also: SpO2 below 92%, silent chest, exhaustion", "tone": "bad"},
            {"min": 33, "max": 50, "label": "33–50%", "value": "Acute severe", "note": "RR 25+, HR 110+, can't finish sentences", "tone": "a3"},
            {"min": 50.1, "max": 75, "label": "over 50–75%", "value": "Moderate", "note": "increasing symptoms", "tone": "a5"}],
     claims=[{"x": 28, "value": "Life-threatening"}, {"x": 42, "value": "Acute severe"}, {"x": 62, "value": "Moderate"}])

B.mk("u05-16", "nurs-virchow-triad", "blocks", "Virchow's triad",
     "Three conditions make clots form in veins. Most risk factors act through one or more of them, and prophylaxis targets them: mobilisation and stockings against stasis, anticoagulants against hypercoagulability.",
     "Three boxes: stasis (immobility, long-haul travel), vessel damage (surgery, especially orthopaedic) and hypercoagulability (cancer, pregnancy, oestrogen-containing contraception or HRT, thrombophilia).",
     ["Stasis: immobility, long-haul travel, dehydration.", "Vessel damage: surgery, especially orthopaedic.", "Hypercoagulability: cancer, pregnancy and the postnatal period, oestrogen-containing contraception or HRT, thrombophilia."],
     terms=["Virchow's triad", "stasis", "vessel damage", "hypercoagulability", "Immobility", "long-haul travel", "orthopaedic", "cancer", "pregnancy", "HRT", "thrombophilia"],
     cols=3, rows=1, cover=True, rowH=110, expect=["Stasis", "Vessel damage", "Hypercoagulability"],
     blocks=[{"label": "Stasis", "col": 0, "row": 0, "note": "immobility, long-haul travel, dehydration", "colour": "a1"},
             {"label": "Vessel damage", "col": 1, "row": 0, "note": "surgery, especially orthopaedic", "colour": "a3"},
             {"label": "Hypercoagulability", "col": 2, "row": 0, "note": "cancer, pregnancy, oestrogen-containing contraception or HRT, thrombophilia", "colour": "a2"}])

B.mk("u05-20", "nurs-aki-causes", "flow", "Where acute kidney injury starts",
     "Sort the cause by where it acts: before the kidney, in it, or after it. Most AKI is pre-renal, so fluids, treating sepsis and pausing risky medicines prevent much of it.",
     "Three boxes in a line: pre-renal (reduced blood flow to the kidney, the commonest), renal or intrinsic (damage within the kidney) and post-renal (obstruction to urine flow), all leading to reduced filtration.",
     ["Pre-renal, the most common: reduced blood flow from dehydration, bleeding, sepsis, heart failure or low blood pressure.", "Renal (intrinsic): acute tubular injury, nephrotoxic drugs, glomerulonephritis.",
      "Post-renal: obstruction, such as retention, stones or tumours.", "Each reduces filtration, so urea, creatinine, potassium, acid and fluid are retained."],
     terms=["Pre-renal", "most common", "dehydration", "sepsis", "Renal (intrinsic)", "acute tubular injury", "nephrotoxic", "Post-renal", "obstruction", "Reduced filtration", "potassium"],
     layout="grid", boxWidth=190, rowHeight=120,
     nodes=[{"id": "pre", "label": "Pre-renal (most common)", "sub": "less blood reaches the kidney: dehydration, bleeding, sepsis, low BP", "col": 0, "row": 0, "tone": "a1"},
            {"id": "ren", "label": "Renal (intrinsic)", "sub": "damage in the kidney: acute tubular injury, nephrotoxic drugs", "col": 1, "row": 0, "tone": "a3"},
            {"id": "post", "label": "Post-renal", "sub": "urine can't leave: retention, stones, tumours", "col": 2, "row": 0, "tone": "a5"},
            {"id": "gfr", "label": "Reduced filtration", "sub": "urea, creatinine, potassium, acid and fluid retained", "col": 1, "row": 1, "tone": "a2"}],
     edges=[{"from": "pre", "to": "gfr"}, {"from": "ren", "to": "gfr"}, {"from": "post", "to": "gfr"}])

B.mk("u05-33", "nurs-sepsis-six", "blocks", "The Sepsis Six",
     "Six actions commonly bundled for suspected sepsis. For the highest-risk adults, NICE sets antibiotics within 1 hour: follow your local pathway and don't wait for results to act.",
     "Six boxes: oxygen to target, blood cultures, IV antibiotics, IV fluids as prescribed, lactate measurement and urine output monitoring.",
     ["Give oxygen to target.", "Take blood cultures, without delaying antibiotics.", "Give IV antibiotics.", "Give IV fluids as prescribed.", "Measure lactate.", "Monitor urine output."],
     terms=["Sepsis Six", "oxygen to target", "blood cultures", "IV antibiotics", "IV fluids", "lactate", "urine output", "within 1 hour"],
     cols=3, rows=2, cover=True, rowH=84,
     blocks=[{"label": "Oxygen", "col": 0, "row": 0, "note": "to target", "colour": "a1"}, {"label": "Blood cultures", "col": 1, "row": 0, "note": "before antibiotics, without delaying them", "colour": "a5"},
             {"label": "IV antibiotics", "col": 2, "row": 0, "note": "within 1 hour for the highest risk", "colour": "bad"}, {"label": "IV fluids", "col": 0, "row": 1, "note": "as prescribed", "colour": "a4"},
             {"label": "Lactate", "col": 1, "row": 1, "note": "measure, and repeat", "colour": "a3"}, {"label": "Urine output", "col": 2, "row": 1, "note": "monitor, often hourly", "colour": "a2"}])

B.mk("u05-34", "nurs-shock-types", "blocks", "Four types of shock",
     "Every type ends in the same place, too little oxygen reaching the tissues, but the cause decides the treatment. Compensation keeps blood pressure up until late, so act on rising heart and breathing rates.",
     "Four boxes: hypovolaemic (loss of blood or fluid), cardiogenic (the heart fails as a pump), distributive (vessels dilate and leak: septic, anaphylactic, neurogenic) and obstructive (blood flow is blocked).",
     ["Hypovolaemic: loss of blood or fluid, such as haemorrhage, burns, vomiting and diarrhoea.", "Cardiogenic: the heart fails as a pump, such as after myocardial infarction.",
      "Distributive: vessels dilate and leak: septic, anaphylactic and neurogenic shock.", "Obstructive: blood flow is blocked: massive pulmonary embolism, tension pneumothorax, cardiac tamponade."],
     terms=["Hypovolaemic", "Cardiogenic", "Distributive", "Obstructive", "haemorrhage", "pump", "septic", "anaphylactic", "neurogenic", "tension pneumothorax", "cardiac tamponade"],
     cols=2, rows=2, cover=True, rowH=96, expect=["Hypovolaemic", "Cardiogenic", "Distributive", "Obstructive"],
     blocks=[{"label": "Hypovolaemic", "col": 0, "row": 0, "note": "loss of blood or fluid: haemorrhage, burns, vomiting and diarrhoea", "colour": "a3"},
             {"label": "Cardiogenic", "col": 1, "row": 0, "note": "the heart fails as a pump: myocardial infarction, arrhythmias", "colour": "a2"},
             {"label": "Distributive", "col": 0, "row": 1, "note": "vessels dilate and leak: septic, anaphylactic, neurogenic", "colour": "a5"},
             {"label": "Obstructive", "col": 1, "row": 1, "note": "flow blocked: massive PE, tension pneumothorax, cardiac tamponade", "colour": "a1"}])

for lid, d, shows in [("u05-02", "bio-inflammation", "acute inflammation"), ("u05-05", "bio-gcse-narrowed-artery", "a healthy and a narrowed artery"),
                      ("u05-08", "bio-gcse-coronary-arteries", "the coronary arteries, one narrowed"), ("u05-17", "bio-gcse-glucose-diabetes", "blood glucose with and without diabetes"),
                      ("u05-21", "bio-gcse-kidney-failure", "treating kidney failure")]:
    B.reuse(lid, d, shows)
B.save()
