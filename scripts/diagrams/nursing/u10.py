"""Nursing school 10, adult nursing."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u10")
B.reuse("u10-01", "nurs-abcde", "The ABCDE approach")
B.reuse("u10-01", "nurs-news2-response", "NEWS2 scores and the response each triggers")
B.reuse("u10-02", "nurs-news2-response", "NEWS2 scores and the response each triggers")
B.reuse("u10-05", "nurs-asthma-severity", "Grading acute asthma")
B.reuse("u10-06", "nurs-glasgow-coma-scale", "The Glasgow Coma Scale")
B.reuse("u10-06", "nurs-fast", "FAST")
B.reuse("u10-08", "nurs-aki-causes", "Causes of acute kidney injury")
B.reuse("u10-15", "nurs-sepsis-six", "The Sepsis Six")
B.reuse("u10-16", "nurs-4at", "The 4AT delirium screen")
B.reuse("u10-26", "nurs-capacity-assessment", "Assessing capacity under the MCA 2005")

B.mk("u10-03", "nurs-preop-pathway", "process", "Getting a patient ready for theatre",
     "Each step catches a different risk before anaesthesia. Fasting is measured back from the time of anaesthesia, not from midnight, so people aren't left dehydrated by unnecessarily long fasts.",
     "A chain of five steps: pre-operative assessment; consent, obtained by the surgeon, with the nurse checking understanding; fasting, with no food for 6 hours and clear fluids until 2 hours before anaesthesia; the pre-operative checklist; and the WHO Surgical Safety Checklist in theatre (sign in, time out, sign out).",
     ["Pre-operative assessment: history, medicines to stop or continue (including anticoagulants and diabetes medicines), allergies, frailty and anaesthetic risk.",
      "Consent is obtained by the surgeon; the nurse checks understanding and flags concerns.", "Fasting: commonly no food for 6 hours and clear fluids until 2 hours before anaesthesia; avoid unnecessarily long fasting.",
      "Pre-operative checklist: identity, consent, site marking, allergies, fasting, jewellery and prostheses, VTE assessment, blood results, pregnancy test where relevant.", "In theatre, the WHO Surgical Safety Checklist: sign in, time out, sign out."],
     terms=["Pre-operative assessment", "Consent", "Fasting", "6 hours", "2 hours", "Pre-operative checklist", "WHO Surgical Safety Checklist", "sign in", "time out", "sign out"],
     kind="chain", expect=["Pre-operative assessment", "Consent", "Fasting", "Pre-operative checklist", "WHO checklist"],
     steps=[{"label": "Pre-operative assessment", "note": "history, medicines to stop or continue, allergies, frailty"}, {"label": "Consent", "note": "by the surgeon; the nurse checks understanding"},
            {"label": "Fasting", "note": "food until 6 hours before; clear fluids until 2 hours"}, {"label": "Pre-operative checklist", "note": "identity, site marking, allergies, VTE, bloods"},
            {"label": "WHO checklist", "note": "sign in, time out, sign out"}])

B.mk("u10-03", "nurs-postop-complications", "blocks", "Early and later complications after surgery",
     "What to watch for changes with time after the operation: bleeding, airway and circulation problems come first; infection, clots, ileus and leaks follow over days.",
     "Two columns. Early complications: haemorrhage (tachycardia, hypotension, rising drain output), airway problems and hypoxia, hypotension, nausea and vomiting, urinary retention and delirium. Later complications: infection of the wound, chest or urine, VTE, ileus, and anastomotic leak after bowel surgery.",
     ["Early: haemorrhage, shown by tachycardia, hypotension and increasing drain output.", "Early: airway problems, hypoxia, hypotension, post-operative nausea and vomiting, urinary retention and delirium.",
      "Later: infection of the wound, chest or urine, and VTE.", "Later: ileus, and anastomotic leak after bowel surgery (pain, fever, tachycardia, deterioration)."],
     terms=["Early complications", "haemorrhage", "drain output", "hypoxia", "urinary retention", "delirium", "Later complications", "infection", "VTE", "ileus", "anastomotic leak"],
     shows="Early and later post-operative complications",
     cols=2, rows=2, cover=True, rowH=96, expect=["Early: bleeding", "Later: infection and VTE", "Early: airway and more", "Later: gut"],
     blocks=[{"label": "Early: bleeding", "col": 0, "row": 0, "note": "haemorrhage: tachycardia, hypotension, rising drain output", "colour": "bad"},
             {"label": "Later: infection and VTE", "col": 1, "row": 0, "note": "wound, chest or urine infection; VTE", "colour": "a1"},
             {"label": "Early: airway and more", "col": 0, "row": 1, "note": "airway, hypoxia, hypotension, nausea and vomiting, urinary retention, delirium", "colour": "a3"},
             {"label": "Later: gut", "col": 1, "row": 1, "note": "ileus; anastomotic leak after bowel surgery", "colour": "a5"}])

B.mk("u10-04", "nurs-acs-response", "process", "Responding to suspected acute coronary syndrome",
     "Treat chest pain as cardiac until it has been assessed. The ECG comes first because it decides the pathway, including whether the person goes for primary PCI.",
     "A chain of five steps: record a 12-lead ECG and show it to a clinician immediately; observations, pain assessment and IV access, with oxygen only if saturation is below target; prescribed medicines such as aspirin and analgesia; monitor for arrhythmias and deterioration; prepare for transfer to primary PCI or a coronary care unit. Reassure throughout.",
     ["Record a 12-lead ECG promptly and show it to a clinician immediately, following the local chest pain pathway.", "Observations, pain assessment and IV access; oxygen only if saturation is below target.",
      "Give prescribed medicines, such as aspirin and analgesia, per the pathway.", "Monitor for arrhythmias and deterioration.", "Prepare for transfer to primary PCI or a coronary care unit where indicated.", "Reassure: fear and anxiety are common."],
     terms=["12-lead ECG", "chest pain pathway", "IV access", "oxygen only if saturation is below target", "aspirin", "arrhythmias", "primary PCI", "coronary care unit"],
     kind="chain", expect=["12-lead ECG", "Assess", "Medicines", "Monitor", "Transfer"],
     steps=[{"label": "12-lead ECG", "note": "promptly; show a clinician immediately"}, {"label": "Assess", "note": "observations, pain, IV access; oxygen only if below target"},
            {"label": "Medicines", "note": "aspirin and analgesia, per the pathway"}, {"label": "Monitor", "note": "arrhythmias and deterioration"},
            {"label": "Transfer", "note": "primary PCI or coronary care unit"}],
     end="Reassure throughout: fear and anxiety are common")

B.mk("u10-08", "nurs-kidney-failure-options", "blocks", "Options when the kidneys fail",
     "Each option brings its own nursing priorities. The fistula arm is protected for life, cloudy peritoneal fluid suggests peritonitis, and transplant medicines must be taken exactly as prescribed.",
     "Four boxes: haemodialysis, with the arteriovenous fistula protected; peritoneal dialysis, with aseptic exchanges; transplantation, with lifelong immunosuppression; and conservative kidney management, with palliative support.",
     ["Haemodialysis: protect the arteriovenous fistula (no blood pressure cuffs, cannulation or blood tests in that arm); check the thrill and bruit.", "Peritoneal dialysis: aseptic exchanges; cloudy fluid and abdominal pain suggest peritonitis.",
      "Transplant: lifelong immunosuppression; monitor for rejection and infection.", "Conservative kidney management: a valid choice for some older or frail people, with palliative support."],
     terms=["Haemodialysis", "arteriovenous fistula", "thrill and bruit", "Peritoneal dialysis", "cloudy fluid", "peritonitis", "Transplant", "immunosuppression", "rejection", "Conservative kidney management", "palliative support"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Haemodialysis", "Peritoneal dialysis", "Transplant", "Conservative management"],
     blocks=[{"label": "Haemodialysis", "col": 0, "row": 0, "note": "protect the fistula arm: no BP cuffs, cannulas or bloods; check thrill and bruit", "colour": "a1"},
             {"label": "Peritoneal dialysis", "col": 1, "row": 0, "note": "aseptic exchanges; cloudy fluid or pain: peritonitis?", "colour": "a5"},
             {"label": "Transplant", "col": 2, "row": 0, "note": "lifelong immunosuppression; watch for rejection and infection", "colour": "a4"},
             {"label": "Conservative management", "col": 3, "row": 0, "note": "a valid choice for some older or frail people, with palliative support", "colour": "a3"}])

B.mk("u10-09", "nurs-thyroid-compare", "blocks", "Under- and overactive thyroid",
     "The two conditions are near mirror images: hypothyroidism slows the body down and hyperthyroidism speeds it up, so weight, temperature tolerance and pulse move in opposite directions.",
     "Two columns comparing hypothyroidism (tiredness, weight gain, cold intolerance, constipation, slow pulse; levothyroxine) with hyperthyroidism (weight loss, anxiety, heat intolerance, tremor, palpitations, fast or irregular pulse; antithyroid medicines, radioactive iodine or surgery).",
     ["Hypothyroidism: tiredness, weight gain, cold intolerance, constipation, slow pulse; treated with levothyroxine taken consistently.", "Hyperthyroidism: weight loss, anxiety, heat intolerance, tremor, palpitations, fast or irregular pulse; treated with antithyroid medicines, radioactive iodine or surgery."],
     terms=["Hypothyroidism", "weight gain", "cold intolerance", "constipation", "slow pulse", "levothyroxine", "Hyperthyroidism", "weight loss", "heat intolerance", "tremor", "palpitations", "antithyroid medicines", "radioactive iodine"],
     cols=2, rows=2, cover=True, rowH=96, expect=["Hypothyroidism", "Hyperthyroidism", "Treatment", "Treatment"],
     blocks=[{"label": "Hypothyroidism", "col": 0, "row": 0, "note": "tired, weight gain, cold intolerance, constipation, slow pulse", "colour": "a1"},
             {"label": "Hyperthyroidism", "col": 1, "row": 0, "note": "weight loss, anxiety, heat intolerance, tremor, fast or irregular pulse", "colour": "a3"},
             {"label": "Treatment", "col": 0, "row": 1, "note": "levothyroxine, taken consistently on an empty stomach", "colour": "a1"},
             {"label": "Treatment", "col": 1, "row": 1, "note": "antithyroid medicines, radioactive iodine or surgery", "colour": "a3"}])

B.mk("u10-10", "nurs-hypo-treatment", "decision-tree", "Treating hypoglycaemia",
     "Four is the floor. Whether the person can safely swallow decides the route; never give anything by mouth to someone who can't. Once glucose is back up, look for the cause.",
     "A decision. Is blood glucose below 4.0 mmol/L in someone on glucose-lowering medicines? If not, it isn't hypoglycaemia by this definition. If it is: is the person conscious and able to swallow? If yes, give 15–20 g of quick-acting carbohydrate, recheck after 10–15 minutes, repeat up to three times, then a longer-acting carbohydrate. If no, call for help and give glucagon IM or IV glucose as per protocol, with nothing by mouth.",
     ["Hypoglycaemia is a blood glucose below 4.0 mmol/L in a person on glucose-lowering medicines.", "Conscious and able to swallow: 15–20 g of quick-acting carbohydrate, recheck after 10–15 minutes, repeat up to three times, then a longer-acting carbohydrate.",
      "Unconscious or unable to swallow: call for help; glucagon IM or IV glucose as per protocol; nothing by mouth.", "Afterwards look for the cause: a missed meal, too much insulin, alcohol, kidney impairment."],
     terms=["4.0 mmol/L", "four is the floor", "conscious and able to swallow", "15–20 g", "quick-acting carbohydrate", "10–15 minutes", "three times", "longer-acting carbohydrate", "glucagon", "IV glucose"],
     start="bg", nodes={"bg": {"q": "Is blood glucose below 4.0 mmol/L in someone on glucose-lowering medicines?", "yes": "sw", "no": "not"},
                        "not": {"outcome": "Not hypoglycaemia by this definition: look for another cause", "tone": "neutral"},
                        "sw": {"q": "Is the person conscious and able to swallow?", "yes": "oral", "no": "iv"},
                        "oral": {"outcome": "15–20 g quick-acting carbohydrate; recheck in 10–15 min, up to 3 times; then longer-acting carbohydrate", "tone": "good"},
                        "iv": {"outcome": "Call for help: glucagon IM or IV glucose per protocol; nothing by mouth", "tone": "bad"}})

B.mk("u10-10", "nurs-dka-hhs", "blocks", "DKA and HHS compared",
     "Both are hyperglycaemic emergencies, but they differ in who gets them, how fast they come on and what drives them: ketones and acidosis in DKA, extreme glucose and dehydration in HHS.",
     "Two columns. Diabetic ketoacidosis: usually type 1 diabetes; raised ketones (3.0 mmol/L or more) and acidosis; vomiting, abdominal pain, deep rapid breathing; can occur at near-normal glucose with SGLT2 inhibitors. Hyperosmolar hyperglycaemic state: usually type 2 diabetes; very high glucose and dehydration, often with confusion, developing over days.",
     ["DKA: usually type 1 diabetes; blood ketones 3.0 mmol/L or more and acidosis; vomiting, abdominal pain, dehydration, deep rapid breathing and drowsiness.", "DKA can occur with near-normal glucose in people taking SGLT2 inhibitors; it needs fixed-rate insulin, fluids and potassium monitoring.",
      "HHS: usually type 2 diabetes; very high glucose and dehydration, often with confusion, developing over days."],
     terms=["Diabetic ketoacidosis", "DKA", "type 1", "ketones", "3.0 mmol/L", "acidosis", "SGLT2 inhibitors", "fixed-rate insulin", "Hyperosmolar hyperglycaemic state", "HHS", "type 2", "dehydration", "over days"],
     shows="DKA and HHS compared",
     cols=2, rows=2, cover=True, rowH=100, expect=["DKA", "HHS", "Treatment", "Course"],
     blocks=[{"label": "DKA", "col": 0, "row": 0, "note": "usually type 1; ketones ≥ 3.0 mmol/L and acidosis; deep rapid breathing", "colour": "bad"},
             {"label": "HHS", "col": 1, "row": 0, "note": "usually type 2; very high glucose and dehydration; confusion", "colour": "a3"},
             {"label": "Treatment", "col": 0, "row": 1, "note": "fixed-rate insulin, fluids, potassium monitoring; near-normal glucose possible on SGLT2 inhibitors", "colour": "bad"},
             {"label": "Course", "col": 1, "row": 1, "note": "develops over days", "colour": "a3"}])

B.mk("u10-11", "nurs-oncology-emergencies", "blocks", "Oncological emergencies",
     "Each has a recognisable pattern. Neutropenic sepsis and spinal cord compression are the two where hours matter most: antibiotics within an hour, imaging and treatment before paralysis sets in.",
     "Five boxes: neutropenic sepsis (unwell or above 38°C after chemotherapy; antibiotics within 1 hour); metastatic spinal cord compression (new back pain with leg weakness or bladder change); hypercalcaemia (thirst, confusion, constipation); superior vena cava obstruction (facial and arm swelling); tumour lysis syndrome (electrolyte disturbance after starting treatment).",
     ["Neutropenic sepsis: suspect in anyone unwell or above 38°C during or after chemotherapy; empirical antibiotics within 1 hour.", "Metastatic spinal cord compression: new back or neck pain with leg weakness, sensory changes or bladder or bowel dysfunction; urgent imaging.",
      "Hypercalcaemia: thirst, confusion, constipation, drowsiness.", "Superior vena cava obstruction: facial and arm swelling, breathlessness.", "Tumour lysis syndrome: electrolyte disturbances after starting treatment for some cancers."],
     terms=["Neutropenic sepsis", "38°C", "1 hour", "Metastatic spinal cord compression", "leg weakness", "Hypercalcaemia", "Superior vena cava obstruction", "Tumour lysis syndrome", "electrolyte"],
     cols=3, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Neutropenic sepsis", "col": 0, "row": 0, "note": "unwell or > 38°C after chemo: antibiotics within 1 hour", "colour": "bad"},
             {"label": "Spinal cord compression", "col": 1, "row": 0, "note": "new back pain + leg weakness, numbness, bladder or bowel change", "colour": "bad"},
             {"label": "Hypercalcaemia", "col": 2, "row": 0, "note": "thirst, confusion, constipation, drowsiness", "colour": "a3"},
             {"label": "SVC obstruction", "col": 0, "row": 1, "note": "facial and arm swelling, breathlessness", "colour": "a5"},
             {"label": "Tumour lysis syndrome", "col": 1, "row": 1, "note": "electrolyte disturbance after starting treatment", "colour": "a1", "cs": 2}])

B.mk("u10-12", "nurs-transfusion-steps", "process", "A safe blood transfusion",
     "Most serious transfusion errors are identification errors, so the patient is positively identified at every step. Observations are timed to catch reactions, which are most likely early in each unit.",
     "A chain of five steps: prescribed with a documented indication and consented; positive identification at sampling and collection; bedside checks of identity, component, group, expiry and special requirements; observations before starting, 15 minutes into each unit and at the end; completed within the local time limit, with errors and reactions reported to SHOT.",
     ["Prescribed with a documented indication; consent where possible.", "Positive patient identification at sampling, collection and administration, using the identity band.",
      "Bedside checks: identity matches the component label and prescription; component type, blood group compatibility, expiry, special requirements such as irradiated, and pack integrity.",
      "Observations before starting, 15 minutes after the start of each unit, at the end, and whenever the patient feels unwell.", "Errors and reactions are reported to SHOT and the MHRA (SABRE)."],
     terms=["prescribed", "consented", "Positive patient identification", "identity band", "Bedside checks", "blood group compatibility", "expiry", "irradiated", "15 minutes", "Serious Hazards of Transfusion", "SHOT"],
     kind="chain", expect=["Prescribe and consent", "Identify", "Bedside checks", "Observe", "Report"],
     steps=[{"label": "Prescribe and consent", "note": "documented indication"}, {"label": "Identify", "note": "at sampling, collection and the bedside"},
            {"label": "Bedside checks", "note": "ID, component, group, expiry, special requirements"}, {"label": "Observe", "note": "before, at 15 minutes, at the end"},
            {"label": "Report", "note": "errors and reactions to SHOT"}])

B.mk("u10-12", "nurs-transfusion-reaction", "process", "Suspected transfusion reaction",
     "Stop first: every extra millilitre of an incompatible unit adds harm. Keeping the line open with saline keeps venous access for treatment.",
     "A chain of four actions when a reaction is suspected (fever, rigors, rash, breathlessness, hypotension, back pain, a feeling of impending doom): stop the transfusion; keep the line open with saline as prescribed; check the patient's ID against the unit; call for urgent medical review and follow local protocols.",
     ["Signs include fever, rigors, rash, itching, breathlessness, hypotension, tachycardia, back or loin pain, and a feeling of impending doom.", "Stop the transfusion.", "Keep the line open with saline as prescribed.",
      "Check the patient's ID against the unit.", "Call for urgent medical review and follow local reaction protocols; anaphylaxis and ABO incompatibility are emergencies."],
     terms=["stop the transfusion", "saline", "check the patient's ID", "urgent medical review", "rigors", "impending doom", "anaphylaxis", "ABO incompatibility"],
     shows="What to do in a suspected transfusion reaction",
     kind="chain", expect=["Stop", "Keep the line open", "Check ID", "Call for review"],
     steps=[{"label": "Stop", "note": "the transfusion, at once"}, {"label": "Keep the line open", "note": "with saline as prescribed"},
            {"label": "Check ID", "note": "patient against the unit"}, {"label": "Call for review", "note": "urgent; follow the reaction protocol"}])

B.mk("u10-13", "nurs-neurovascular-obs", "blocks", "Neurovascular observations",
     "Each check is compared with the other limb. In compartment syndrome the early sign is pain out of proportion and on passive stretch; numbness, pallor and absent pulses come late, when damage may already be done.",
     "Six boxes for the limb checks: colour, warmth, capillary refill, pulses, sensation and movement, each compared with the other limb, with a note that pain out of proportion and on passive stretch is the early sign of compartment syndrome.",
     ["Check the affected limb for colour, warmth, capillary refill, pulses, sensation and movement, compared with the other limb.", "Compartment syndrome: the key early sign is pain out of proportion to the injury and pain on passive stretch.",
      "Numbness, pallor and absent pulses are late signs; it is a surgical emergency."],
     terms=["colour", "warmth", "capillary refill", "pulses", "sensation", "movement", "Compartment syndrome", "pain out of proportion", "passive stretch", "late signs"],
     cols=3, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Colour", "col": 0, "row": 0, "note": "pallor is a late sign", "colour": "a1"}, {"label": "Warmth", "col": 1, "row": 0, "note": "against the other limb", "colour": "a1"},
             {"label": "Capillary refill", "col": 2, "row": 0, "note": "against the other limb", "colour": "a1"}, {"label": "Pulses", "col": 0, "row": 1, "note": "absent pulses are late", "colour": "a5"},
             {"label": "Sensation", "col": 1, "row": 1, "note": "numbness is late", "colour": "a5"}, {"label": "Movement", "col": 2, "row": 1, "note": "pain on passive stretch is early", "colour": "bad"}])

B.mk("u10-14", "nurs-leg-ulcer-types", "blocks", "Venous and arterial leg ulcers",
     "Telling them apart matters because compression helps venous ulcers but can harm a limb with poor arterial supply.",
     "Two columns. Venous ulcers: moderate exudate, around the ankle, often with oedema and skin changes. Arterial ulcers: punched-out, painful, on the foot, with poor pulses.",
     ["Venous leg ulcers: moderate exudate, around the ankle, often with oedema and skin changes.", "Arterial leg ulcers: punched-out, painful, on the foot, with poor pulses."],
     terms=["venous", "arterial", "exudate", "ankle", "oedema", "punched-out", "foot", "poor pulses"],
     cols=2, rows=1, cover=True, rowH=120, expect=["Venous", "Arterial"],
     blocks=[{"label": "Venous", "col": 0, "row": 0, "note": "around the ankle; moderate exudate; oedema and skin changes", "colour": "a1"},
             {"label": "Arterial", "col": 1, "row": 0, "note": "on the foot; punched-out and painful; poor pulses", "colour": "bad"}])

B.mk("u10-16", "nurs-geriatric-syndromes", "radial", "Geriatric syndromes",
     "In older people, acute illness often shows itself through one of these rather than through classic symptoms. A fall or new confusion is a reason to look for the underlying cause.",
     "An older person with acute illness in the centre, with five ways it often presents around them: falls, delirium, incontinence, immobility and functional decline.",
     ["Older people often present with falls, delirium, incontinence, immobility and functional decline rather than classic symptoms of illness."],
     terms=["falls", "delirium", "incontinence", "immobility", "functional decline"],
     count=6, inward=False, centre={"label": "Acute illness", "note": "in an older person"},
     arms=[{"label": "Falls", "dir": 0}, {"label": "Delirium", "dir": 72}, {"label": "Incontinence", "dir": 144}, {"label": "Immobility", "dir": 216}, {"label": "Functional decline", "dir": 288}])

B.mk("u10-17", "nurs-clinical-frailty-scale", "layers", "The Clinical Frailty Scale",
     "The score describes how the person was before this illness, usually two weeks before, not how they are on the worst day in hospital.",
     "Nine levels from 1, very fit, through managing well and living with very mild, mild, moderate, severe and very severe frailty, to 9, terminally ill.",
     ["The Clinical Frailty Scale runs from 1 (very fit) to 9 (terminally ill).", "Levels 4 to 8 describe living with very mild, mild, moderate, severe and very severe frailty.",
      "It is scored on function before the current illness, usually two weeks before."],
     terms=["Clinical Frailty Scale", "very fit", "terminally ill", "before the current illness", "two weeks"],
     shape="stack", count=9, arrowLabel="scored on function two weeks before this illness",
     expect=["1 Very fit", "2 Fit", "3 Managing well", "4 Very mild frailty", "5 Mild frailty", "6 Moderate frailty", "7 Severe frailty", "8 Very severe frailty", "9 Terminally ill"],
     items=[{"label": "1 Very fit", "detail": "robust, active, energetic", "colour": "good"}, {"label": "2 Fit", "detail": "no active disease symptoms", "colour": "good"},
            {"label": "3 Managing well", "detail": "medical problems well controlled", "colour": "good"}, {"label": "4 Very mild frailty", "detail": "slowed up; tired during the day", "colour": "a1"},
            {"label": "5 Mild frailty", "detail": "help with higher-order activities", "colour": "a1"}, {"label": "6 Moderate frailty", "detail": "help with outside activities and housekeeping", "colour": "a3"},
            {"label": "7 Severe frailty", "detail": "dependent for personal care", "colour": "a3"}, {"label": "8 Very severe frailty", "detail": "completely dependent; approaching end of life", "colour": "bad"},
            {"label": "9 Terminally ill", "detail": "life expectancy under 6 months", "colour": "bad"}])

B.mk("u10-22", "nurs-anticipatory-medicines", "radial", "Anticipatory medicines: the five symptoms",
     "Prescribing in advance for these five means a symptom can be treated quickly, by subcutaneous injection, at home or in hospital, without waiting for a prescriber.",
     "Anticipatory medicines in the centre, usually given subcutaneously, with the five symptoms around them: pain, breathlessness, nausea and vomiting, agitation and restlessness, and respiratory tract secretions.",
     ["Anticipatory medicines are prescribed in advance for five common symptoms at the end of life.", "Pain; breathlessness; nausea and vomiting; agitation and restlessness; respiratory tract secretions.", "They are usually given by subcutaneous injection."],
     terms=["Anticipatory medicines", "pain", "breathlessness", "nausea and vomiting", "agitation and restlessness", "respiratory tract secretions", "subcutaneous"],
     count=6, inward=False, centre={"label": "Anticipatory medicines", "note": "usually subcutaneous"},
     arms=[{"label": "Pain", "dir": 0}, {"label": "Breathlessness", "dir": 72}, {"label": "Nausea and vomiting", "dir": 144},
           {"label": "Agitation and restlessness", "dir": 216}, {"label": "Respiratory secretions", "dir": 288}])

B.mk("u10-23", "nurs-postop-prevention", "blocks", "Preventing post-operative complications",
     "Most of these are prevented by the same few habits: getting people moving, removing devices promptly, and screening and checking at set times.",
     "Six boxes, each a complication with how it is prevented: respiratory (early mobilisation, deep breathing, sitting upright); VTE (risk assessment, prophylaxis, mobilisation); infection (aseptic wound care, prompt removal of devices); urinary retention (monitor voiding, bladder scans); delirium (screening); pressure ulcers (especially after long operations).",
     ["Respiratory: early mobilisation, deep breathing and coughing, sitting upright.", "VTE: risk assessment, mechanical and drug prophylaxis as prescribed, mobilisation.", "Infection: aseptic wound care, catheter and line care, prompt removal of devices.",
      "Urinary retention: monitor voiding, use bladder scans.", "Delirium: screen, especially in older adults.", "Pressure ulcers: especially after long operations."],
     terms=["Respiratory", "early mobilisation", "deep breathing", "VTE", "prophylaxis", "Infection", "aseptic technique", "Urinary retention", "bladder scans", "Delirium", "Pressure ulcers"],
     cols=3, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Chest", "col": 0, "row": 0, "note": "mobilise early; deep breathing and coughing; sit upright", "colour": "a1"},
             {"label": "VTE", "col": 1, "row": 0, "note": "risk assessment; prophylaxis as prescribed; mobilise", "colour": "a5"},
             {"label": "Infection", "col": 2, "row": 0, "note": "aseptic wound care; remove devices promptly", "colour": "a4"},
             {"label": "Urinary retention", "col": 0, "row": 1, "note": "monitor voiding; bladder scans", "colour": "a3"},
             {"label": "Delirium", "col": 1, "row": 1, "note": "screen, especially older adults", "colour": "a2"},
             {"label": "Pressure ulcers", "col": 2, "row": 1, "note": "especially after long operations", "colour": "a2"}])

B.mk("u10-24", "nurs-discharge-pathways", "layers", "Discharge pathways 0 to 3 (England)",
     "The pathway describes the support the person needs on leaving hospital. Under discharge to assess, longer-term needs are assessed after they leave, not while they wait in a bed.",
     "Four layers: pathway 0, simple discharge home with no new support; pathway 1, home with new or extra support such as reablement; pathway 2, a rehabilitation or short-term care bed; pathway 3, a care home bed for people likely to need long-term care.",
     ["Pathway 0: simple discharge home with no new support.", "Pathway 1: home with new or extra support, such as reablement or community nursing.", "Pathway 2: to a rehabilitation or short-term care bed.",
      "Pathway 3: to a care home bed for people likely to need long-term care.", "Discharge to assess: longer-term needs are assessed after leaving hospital rather than before."],
     terms=["Pathway 0", "Pathway 1", "Pathway 2", "Pathway 3", "reablement", "rehabilitation", "short-term care bed", "care home", "Discharge to assess"],
     shape="stack", count=4, expect=["Pathway 0", "Pathway 1", "Pathway 2", "Pathway 3"], arrowLabel="more support needed",
     items=[{"label": "Pathway 0", "detail": "home, with no new support", "colour": "good"}, {"label": "Pathway 1", "detail": "home with new or extra support: reablement, community nursing", "colour": "a1"},
            {"label": "Pathway 2", "detail": "a rehabilitation or short-term care bed", "colour": "a5"}, {"label": "Pathway 3", "detail": "a care home bed, likely long-term", "colour": "a3"}])

B.mk("u10-07", "nurs-upper-gi-bleed", "process", "Responding to an upper GI bleed",
     "Haematemesis or melaena with a rising pulse and falling blood pressure means significant blood loss. Escalate early; risk scores help the team decide how urgent endoscopy is.",
     "A chain of five steps: recognise haematemesis, coffee grounds or melaena with signs of blood loss; ABCDE and escalate; IV access, bloods including group and save or crossmatch, observations with NEWS2; fluids and blood as prescribed, nil by mouth; prepare for endoscopy and review anticoagulants and antiplatelets with the team.",
     ["Recognise: haematemesis (blood or coffee grounds), melaena (black, tarry stool); tachycardia, hypotension, pallor, dizziness, less urine.", "ABCDE; escalate.",
      "Large-bore IV access support; bloods including group and save or crossmatch; NEWS2 observations.", "Fluids and blood as prescribed; nil by mouth pending endoscopy.", "Review anticoagulant and antiplatelet medicines with the team."],
     terms=["haematemesis", "coffee grounds", "melaena", "group and save", "crossmatch", "nil by mouth", "endoscopy", "anticoagulant and antiplatelet"],
     kind="chain", expect=["Recognise", "ABCDE", "Access and bloods", "Fluids and blood", "Endoscopy"],
     steps=[{"label": "Recognise", "note": "haematemesis, melaena; pulse up, BP down"}, {"label": "ABCDE", "note": "and escalate"},
            {"label": "Access and bloods", "note": "group and save or crossmatch"}, {"label": "Fluids and blood", "note": "as prescribed; nil by mouth"},
            {"label": "Endoscopy", "note": "review anticoagulants"}])
B.reuse("u10-07", "nurs-ibd-compare", "Crohn's disease and ulcerative colitis")
B.reuse("u10-07", "nurs-liver-progression", "From liver injury to cirrhosis")

B.mk("u10-18", "nurs-rehab-pathways", "blocks", "Specialist rehabilitation pathways",
     "Each pathway has its own team and focus, but all set goals with the person and continue them through everyday care: 24-hour rehabilitation.",
     "Six boxes: stroke, on specialist units with intensive therapy and early supported discharge; cardiac, after heart attack, surgery or with heart failure; pulmonary, exercise and education in COPD; orthopaedic and trauma, after fractures and joint replacement; neurological, after brain or spinal injury or in progressive conditions; critical illness, after intensive care.",
     ["Stroke: specialist units; physiotherapy, OT, speech and language therapy; early supported discharge.", "Cardiac: after heart attack or surgery, or with heart failure: exercise, education, risk factors.",
      "Pulmonary: COPD and other lung conditions: exercise and education.", "Orthopaedic and trauma: after fractures and joint replacement.", "Neurological: after brain or spinal cord injury, or progressive conditions.",
      "Critical illness: weakness, fatigue, post-intensive care syndrome, family impact."],
     terms=["Stroke rehabilitation", "Cardiac rehabilitation", "Pulmonary rehabilitation", "Orthopaedic", "Neurological rehabilitation", "Critical illness rehabilitation", "24-hour rehabilitation", "Barthel Index"],
     cols=3, rows=2, cover=True, rowH=90, expect=["Stroke", "Cardiac", "Pulmonary", "Orthopaedic and trauma", "Neurological", "Critical illness"],
     blocks=[{"label": "Stroke", "col": 0, "row": 0, "note": "stroke unit; early supported discharge", "colour": "a1"},
             {"label": "Cardiac", "col": 1, "row": 0, "note": "after MI or surgery; heart failure", "colour": "bad"},
             {"label": "Pulmonary", "col": 2, "row": 0, "note": "COPD: exercise and education", "colour": "a4"},
             {"label": "Orthopaedic and trauma", "col": 0, "row": 1, "note": "fractures, joint replacement", "colour": "a3"},
             {"label": "Neurological", "col": 1, "row": 1, "note": "brain or spinal injury; progressive", "colour": "a5"},
             {"label": "Critical illness", "col": 2, "row": 1, "note": "after ICU: weakness, fatigue, PICS", "colour": "a2"}])

B.mk("u10-19", "nurs-ltc-pyramid", "layers", "Matching support to need in long-term conditions",
     "Most people with a long-term condition manage day to day themselves, with the right support. More intensive approaches are kept for those at highest risk and with the most complex needs.",
     "A pyramid of three levels: at the top, case management for people with complex needs; in the middle, proactive care for people identified by risk stratification as at high risk of admission; at the base, supported self-management for most people, with education, monitoring and action plans. Personalised care and support planning runs through all three.",
     ["Top: case management for people with complex needs.", "Middle: proactive care for people at high risk of admission, found by risk stratification.",
      "Base: supported self-management: education, self-monitoring, action plans.", "Personalised care and support planning at every level."],
     terms=["Case management", "Risk stratification", "Supported self-management", "Personalised care and support planning", "action plans"],
     shape="pyramid", count=3, expect=["Case management", "Proactive care for high risk", "Supported self-management"],
     items=[{"label": "Case management", "detail": "complex needs: a named case manager", "colour": "bad"},
            {"label": "Proactive care for high risk", "detail": "found by risk stratification", "colour": "a3"},
            {"label": "Supported self-management", "detail": "most people: education, monitoring, action plans", "colour": "good"}])

B.reuse("u10-20", "nurs-multimorbidity-approach", "A person-centred approach to multimorbidity")
B.mk("u10-20", "nurs-prescribing-cascade", "process", "A prescribing cascade",
     "A side effect mistaken for a new condition gets treated with another medicine. A structured medication review looks for these chains and breaks them.",
     "A chain of four steps: medicine A is started; it causes a side effect; the side effect is mistaken for a new condition; medicine B is prescribed to treat it, adding more side effects and treatment burden. A structured medication review breaks the chain.",
     ["Medicine A is started.", "It causes a side effect.", "The side effect is mistaken for a new condition.", "Medicine B is prescribed to treat it: more side effects, more burden.", "A structured medication review looks for and breaks the cascade."],
     terms=["prescribing cascades", "side effect", "Polypharmacy", "structured medication review", "treatment burden"],
     kind="chain", end="structured medication review breaks the chain", expect=["Medicine A", "Side effect", "Mistaken for illness", "Medicine B"],
     steps=[{"label": "Medicine A", "note": "started"}, {"label": "Side effect", "note": "e.g. ankle swelling"},
            {"label": "Mistaken for illness", "note": "a \"new\" condition"}, {"label": "Medicine B", "note": "more burden, more side effects"}])

B.reuse("u10-21", "nurs-illness-trajectories", "Three typical illness trajectories")
B.reuse("u10-21", "nurs-analgesic-ladder", "The WHO analgesic ladder")

B.mk("u10-25", "nurs-community-teams", "radial", "Nursing teams in the community",
     "Community teams keep people at home and out of hospital. Virtual wards and urgent community response teams extend acute care into the home.",
     "The person at home in the centre, with six services around them: district nursing teams; community specialist nurses; practice nurses; community matrons and case managers; care home support teams; and virtual wards with urgent community response.",
     ["District nursing: wounds, catheters, injections, palliative care, long-term conditions.", "Community specialist nurses: heart failure, respiratory, diabetes, tissue viability, continence.",
      "Practice nurses: chronic disease clinics, immunisation, screening.", "Community matrons and case managers: complex long-term conditions.", "Care home support teams.",
      "Virtual wards and urgent community response (within two hours)."],
     terms=["District nursing", "Community specialist nurses", "Practice nurses", "Community matrons", "Care home", "Virtual wards", "Urgent community response", "two hours"],
     count=7, inward=True,
     centre={"label": "The person at home", "note": "you are a guest"},
     arms=[{"label": "District nurses", "note": "wounds, catheters, palliative care", "dir": 0},
           {"label": "Specialist nurses", "note": "heart failure, diabetes, respiratory", "dir": 60},
           {"label": "Practice nurses", "note": "clinics, immunisation", "dir": 120},
           {"label": "Community matrons", "note": "complex conditions", "dir": 180},
           {"label": "Care home teams", "dir": 240},
           {"label": "Virtual wards", "note": "urgent response in 2 hours", "dir": 300}])

B.mk("u10-27", "nurs-student-roles", "blocks", "Who supports a student on placement",
     "Under the NMC standards for student supervision and assessment, the person who supervises day to day is usually not the person who assesses: separating the roles makes assessment fairer.",
     "Three boxes. Practice supervisor: any registered health or social care professional who supports and supervises learning day to day. Practice assessor: a registered nurse who assesses practice and confirms proficiency. Academic assessor: from the university, working with the practice assessor on progression.",
     ["Practice supervisor: any registered health or social care professional; supports and supervises learning.", "Practice assessor: a registered nurse who assesses practice and confirms proficiency.",
      "Academic assessor: from the university.", "Students are supernumerary; proficiencies are recorded in the practice assessment document."],
     terms=["practice supervisors", "practice assessors", "academic assessors", "supernumerary", "practice assessment document"],
     cols=3, rows=1, cover=True, rowH=90, expect=["Practice supervisor", "Practice assessor", "Academic assessor"],
     blocks=[{"label": "Practice supervisor", "col": 0, "row": 0, "note": "any registered professional: supports learning day to day", "colour": "a4"},
             {"label": "Practice assessor", "col": 1, "row": 0, "note": "a registered nurse: assesses, confirms proficiency", "colour": "a1"},
             {"label": "Academic assessor", "col": 2, "row": 0, "note": "from the university", "colour": "a5"}])

B.reuse("u10-28", "nurs-gibbs-cycle", "Gibbs' reflective cycle")
B.mk("u10-28", "nurs-driscoll", "process", "Driscoll's model: What? So what? Now what?",
     "Three questions take you from describing an event to changing practice. The depth of analysis matters more than which model you use.",
     "A chain of three questions: What? describe what happened; So what? analyse what it meant, linking to evidence and feelings; Now what? decide what you will do differently.",
     ["What? Describe what happened.", "So what? Analyse its meaning: what you felt, what the evidence says, what mattered.", "Now what? Decide what you will do differently, and how."],
     terms=["Driscoll", "What? So what? Now what?", "reflection-in-action", "Anonymise"],
     kind="chain", expect=["What?", "So what?", "Now what?"],
     steps=[{"label": "What?", "note": "describe what happened"}, {"label": "So what?", "note": "what it meant; the evidence"},
            {"label": "Now what?", "note": "what you'll do differently"}])

B.save()
