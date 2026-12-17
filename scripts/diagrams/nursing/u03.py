"""Nursing school 3, clinical assessment: the nursing process, examination order, NEWS2 bands, the Glasgow Coma
Scale, MUST, pressure ulcer categories and aSSKINg, the clinical reasoning cycle, ABCDE and escalation."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u03")

B.mk("u03-01", "nurs-nursing-process", "process", "The nursing process",
     "Assessment is the start of a continuous cycle, not a one-off task: every intervention is followed by evaluation and reassessment.",
     "A cycle of five stages: assess, diagnose or identify needs, plan, implement, evaluate, and back to assess.",
     ["Assess: collect subjective and objective information.", "Diagnose or identify needs: interpret the information into problems and priorities.",
      "Plan: agree goals and interventions with the person.", "Implement: deliver care.", "Evaluate: check whether goals are met, then reassess."],
     terms=["Assess", "Diagnose or identify needs", "Plan", "Implement", "Evaluate", "subjective and objective", "problems and priorities", "reassess"],
     kind="cycle", loop=True, centre="continuous", expect=["Assess", "Diagnose or identify needs", "Plan", "Implement", "Evaluate"],
     steps=[{"label": "Assess", "note": "subjective and objective information"}, {"label": "Diagnose or identify needs", "note": "problems and priorities"},
            {"label": "Plan", "note": "goals agreed with the person"}, {"label": "Implement", "note": "deliver care"}, {"label": "Evaluate", "note": "goals met? reassess"}])

B.mk("u03-05", "nurs-examination-order", "process", "The four techniques, in order",
     "Inspect, palpate, percuss, auscultate. The abdomen is the exception: listen before you palpate, so palpation doesn't change the bowel sounds.",
     "A chain of four boxes: inspection, palpation, percussion and auscultation, with what each one assesses.",
     ["Inspection: look at colour, shape, symmetry, movement and behaviour.", "Palpation: feel for temperature, texture, tenderness, pulses, masses and oedema.",
      "Percussion: tap to assess underlying structures: resonance over air-filled lung, dullness over fluid or solid organs.", "Auscultation: listen with a stethoscope to breath, heart and bowel sounds.",
      "For the abdomen, auscultate before palpating."],
     terms=["Inspection", "Palpation", "Percussion", "Auscultation", "symmetry", "tenderness", "resonance", "dullness", "bowel sounds", "auscultate before palpating"],
     kind="chain", expect=["Inspection", "Palpation", "Percussion", "Auscultation"],
     steps=[{"label": "Inspection", "note": "colour, shape, symmetry, movement"}, {"label": "Palpation", "note": "temperature, tenderness, pulses, oedema"},
            {"label": "Percussion", "note": "resonance over lung, dullness over fluid"}, {"label": "Auscultation", "note": "breath, heart and bowel sounds"}],
     end="Abdomen: auscultate before palpating")

B.mk("u03-12", "nurs-news2-spo2-scale1", "bands", "NEWS2 oxygen saturation, scale 1",
     "Most people are scored on scale 1. Being on supplemental oxygen adds 2 more points; scale 2 is only for confirmed hypercapnic respiratory failure, documented by a clinician.",
     "Four bands of SpO2 on scale 1: 91% or below scores 3, 92 to 93% scores 2, 94 to 95% scores 1, and 96% or above scores 0.",
     ["91% or below scores 3.", "92–93% scores 2.", "94–95% scores 1.", "96% or above scores 0.", "Supplemental oxygen adds 2 points; scale 2 is used only for confirmed hypercapnic respiratory failure."],
     terms=["Scale 1", "96% or above", "94–95", "92–93", "91 or below", "adds 2 points", "Scale 2", "hypercapnic"],
     quantity="SpO2 (scale 1)", units="%", step=1, valueLabel="NEWS2 points (add 2 if on supplemental oxygen)",
     bands=[{"max": 91, "value": 3, "tone": "bad"}, {"min": 92, "max": 93, "value": 2, "tone": "a3"}, {"min": 94, "max": 95, "value": 1, "tone": "a5"}, {"min": 96, "value": 0, "tone": "good"}],
     claims=[{"x": 93, "value": 2}, {"x": 95, "value": 1}, {"x": 90, "value": 3}, {"x": 97, "value": 0}])

B.mk("u03-14", "nurs-glasgow-coma-scale", "scorecard", "The Glasgow Coma Scale",
     "Record the three components, not just the total: E3 V4 M6 is a total of 13, and it tells the team which response has changed.",
     "Three columns: eye opening scored 4 to 1, verbal response 5 to 1 and motor response 6 to 1, each with its descriptors, and a total of 3 to 15.",
     ["Eye opening, 1 to 4: spontaneous 4, to sound 3, to pressure 2, none 1.", "Verbal response, 1 to 5: orientated 5, confused 4, words 3, sounds 2, none 1.",
      "Motor response, 1 to 6: obeys commands 6, localising 5, normal flexion 4, abnormal flexion 3, extension 2, none 1.",
      "Total 3 to 15. A GCS of 8 or less suggests the airway may be at risk."],
     terms=["Eye opening", "Verbal response", "Motor response", "spontaneous", "to sound", "to pressure", "orientated", "confused", "obeys commands", "localising", "normal flexion", "abnormal flexion", "extension", "3–15", "8 or less", "E3 V4 M6"],
     components=[{"label": "Eye opening", "short": "E", "colour": "a1", "rows": [{"score": 4, "label": "spontaneous"}, {"score": 3, "label": "to sound"}, {"score": 2, "label": "to pressure"}, {"score": 1, "label": "none"}]},
                 {"label": "Verbal response", "short": "V", "colour": "a5", "rows": [{"score": 5, "label": "orientated"}, {"score": 4, "label": "confused"}, {"score": 3, "label": "words"}, {"score": 2, "label": "sounds"}, {"score": 1, "label": "none"}]},
                 {"label": "Motor response", "short": "M", "colour": "a4", "rows": [{"score": 6, "label": "obeys commands"}, {"score": 5, "label": "localising"}, {"score": 4, "label": "normal flexion"}, {"score": 3, "label": "abnormal flexion"}, {"score": 2, "label": "extension"}, {"score": 1, "label": "none"}]}],
     total={"min": 3, "max": 15, "label": "GCS total"}, note="8 or less: the airway may be at risk",
     claims=[{"name": "E3 V4 M6 adds up to 13", "picks": {"E": "to sound", "V": "confused", "M": "obeys commands"}, "total": 13}])

B.mk("u03-20", "nurs-must-steps", "process", "MUST in five steps",
     "Three scores add to an overall risk, and the risk sets the plan. Screen on admission and repeat regularly.",
     "A chain of five steps: BMI score, weight loss score, acute disease effect score, total risk (0 low, 1 medium, 2 or more high), and the care plan.",
     ["Step 1: BMI score.", "Step 2: unplanned weight loss in the past 3–6 months.", "Step 3: acute disease effect: 2 if acutely ill with no nutritional intake for more than 5 days.",
      "Step 4: add up: 0 is low risk, 1 medium risk, 2 or more high risk.", "Step 5: follow the local care plan, for example refer to a dietitian for high risk."],
     terms=["BMI", "weight loss", "acute disease effect", "more than 5 days", "low risk", "medium risk", "high risk", "dietitian"],
     kind="chain", expect=["1 BMI", "2 Weight loss", "3 Acute disease", "4 Total risk", "5 Care plan"],
     steps=[{"label": "1 BMI", "note": "scores 0, 1 or 2"}, {"label": "2 Weight loss", "note": "unplanned, past 3–6 months"},
            {"label": "3 Acute disease", "note": "2 if no intake for more than 5 days"}, {"label": "4 Total risk", "note": "0 low, 1 medium, 2+ high"},
            {"label": "5 Care plan", "note": "e.g. dietitian for high risk"}])

B.mk("u03-20", "nurs-must-bmi", "bands", "MUST step 1: the BMI score",
     "The lower the BMI, the higher the score. Where weight can't be measured, estimate from mid-upper arm circumference instead.",
     "Three bands of body mass index: below 18.5 scores 2, 18.5 to 20 scores 1, above 20 scores 0.",
     ["BMI below 18.5 scores 2.", "BMI 18.5 to 20 scores 1.", "BMI above 20 scores 0."],
     terms=["above 20 scores 0", "18.5–20 scores 1", "below 18.5 scores 2", "mid-upper arm circumference"],
     quantity="BMI (kg/m²)", units="", step=0.1, valueLabel="MUST score",
     bands=[{"max": 18.4, "label": "below 18.5", "value": 2, "tone": "bad"}, {"min": 18.5, "max": 20.0, "label": "18.5–20", "value": 1, "tone": "a3"}, {"min": 20.1, "label": "above 20", "value": 0, "tone": "good"}],
     claims=[{"x": 17.2, "value": 2}, {"x": 19.4, "value": 1}, {"x": 23, "value": 0}])

B.mk("u03-24", "nurs-pressure-ulcer-categories", "layers", "Pressure ulcer categories, by depth",
     "Each category goes deeper into the tissue. An ulcer whose base is hidden by slough or eschar is unstageable, and a purple or maroon area over intact skin may be a deep tissue injury.",
     "A stack of four layers from category 1, intact skin with non-blanching redness, down to category 4, exposed bone, tendon or muscle.",
     ["Category 1: intact skin with non-blanching redness (or discolouration in darker skin).", "Category 2: partial-thickness skin loss, a shallow open ulcer or blister.",
      "Category 3: full-thickness skin loss; fat may be visible.", "Category 4: full-thickness tissue loss with exposed bone, tendon or muscle.",
      "Unstageable: depth obscured by slough or eschar. Deep tissue injury: purple or maroon discolouration from underlying damage."],
     terms=["Category 1", "Category 2", "Category 3", "Category 4", "non-blanching redness", "partial-thickness", "full-thickness", "exposed bone, tendon or muscle", "Unstageable", "slough or eschar", "Deep tissue injury"],
     shape="stack", expect=["Category 1", "Category 2", "Category 3", "Category 4"], count=4,
     arrowLabel="Unstageable: depth hidden by slough or eschar · Deep tissue injury: purple or maroon over damage",
     items=[{"label": "Category 1", "detail": "intact skin, non-blanching redness", "colour": "a5"}, {"label": "Category 2", "detail": "partial-thickness loss: shallow ulcer or blister", "colour": "a3"},
            {"label": "Category 3", "detail": "full-thickness skin loss; fat may be visible", "colour": "a2"}, {"label": "Category 4", "detail": "exposed bone, tendon or muscle", "colour": "bad"}])

B.mk("u03-24", "nurs-asskking", "blocks", "Preventing pressure ulcers: aSSKINg",
     "Seven parts of prevention, each a question to ask every shift. Repositioning and the right surface do most of the work, but none can be skipped.",
     "Seven boxes: assess risk, skin assessment, surface, keep moving, incontinence and moisture, nutrition and hydration, and giving information.",
     ["a: assess risk.", "S: skin assessment.", "S: surface (pressure-relieving equipment).", "K: keep moving (repositioning).", "I: incontinence and moisture.", "N: nutrition and hydration.", "g: giving information."],
     terms=["aSSKINg", "assess risk", "Skin assessment", "Surface", "Keep moving", "repositioning", "Incontinence and moisture", "Nutrition and hydration", "giving information"],
     cols=4, rows=2, rowH=84,
     blocks=[{"label": "a: assess risk", "col": 0, "row": 0, "note": "on admission and regularly", "colour": "a1"},
             {"label": "S: skin assessment", "col": 1, "row": 0, "note": "inspect, including under devices", "colour": "a5"},
             {"label": "S: surface", "col": 2, "row": 0, "note": "pressure-relieving equipment", "colour": "a5"},
             {"label": "K: keep moving", "col": 3, "row": 0, "note": "repositioning", "colour": "a4"},
             {"label": "I: incontinence and moisture", "col": 0, "row": 1, "note": "keep skin clean and dry", "colour": "a3"},
             {"label": "N: nutrition and hydration", "col": 1, "row": 1, "note": "intake supports skin", "colour": "good"},
             {"label": "g: giving information", "col": 2, "row": 1, "note": "to the person and carers", "colour": "a2"}])

B.mk("u03-25", "nurs-clinical-reasoning-cycle", "process", "The clinical reasoning cycle (Levett-Jones)",
     "Eight steps that loop: reflecting on one situation sharpens how you consider the next. Escalate whenever the reasoning leaves you concerned, rather than waiting for certainty.",
     "A cycle of eight steps: consider the situation, collect cues, process information, identify problems, establish goals, take action, evaluate outcomes, and reflect.",
     ["Consider the person's situation.", "Collect cues and information.", "Process information: interpret, relate, infer and predict.", "Identify problems or issues.",
      "Establish goals.", "Take action.", "Evaluate outcomes.", "Reflect on the process and learning."],
     terms=["Levett-Jones", "Consider", "Collect", "Process", "Identify", "Establish", "Take action", "Evaluate", "Reflect", "cues"],
     kind="cycle", loop=True, expect=["Consider", "Collect", "Process", "Identify", "Establish", "Take action", "Evaluate", "Reflect"],
     steps=[{"label": "Consider", "note": "the person's situation"}, {"label": "Collect", "note": "cues and information"}, {"label": "Process", "note": "interpret, relate, infer"},
            {"label": "Identify", "note": "problems or issues"}, {"label": "Establish", "note": "goals"}, {"label": "Take action"}, {"label": "Evaluate", "note": "outcomes"}, {"label": "Reflect", "note": "on the process"}])

B.mk("u03-27", "nurs-abcde", "process", "The ABCDE approach",
     "Work through the letters in order and treat each problem as you find it before moving on, because an airway problem will kill sooner than a breathing problem. Call for help early and reassess often.",
     "A chain of five steps: airway, breathing, circulation, disability and exposure, each with what to check.",
     ["Airway: is it patent? Look, listen and feel.", "Breathing: respiratory rate, effort, SpO2, chest movement, breath sounds.",
      "Circulation: pulse, blood pressure, capillary refill, colour, urine output, bleeding.", "Disability: consciousness (ACVPU or GCS), pupils, blood glucose, pain.",
      "Exposure: examine the whole body with dignity.", "Treat problems as you find them, before moving on."],
     terms=["Airway", "Breathing", "Circulation", "Disability", "Exposure", "patent", "capillary refill", "ACVPU", "blood glucose", "dignity", "Treat problems as you find them"],
     kind="chain", expect=["Airway", "Breathing", "Circulation", "Disability", "Exposure"],
     steps=[{"label": "Airway", "note": "patent? look, listen, feel"}, {"label": "Breathing", "note": "rate, effort, SpO2, sounds"}, {"label": "Circulation", "note": "pulse, BP, capillary refill, urine"},
            {"label": "Disability", "note": "ACVPU or GCS, pupils, glucose"}, {"label": "Exposure", "note": "whole body, with dignity"}],
     end="Treat problems as you find them, call for help early, reassess")

B.mk("u03-28", "nurs-news2-response", "bands", "NEWS2: from score to response",
     "The total sets how fast and by whom the person is reviewed. A single parameter scoring 3 also prompts an urgent review, and concern alone is reason to escalate whatever the score.",
     "Three bands of the total NEWS2 score: 1 to 4 needs assessment by a registered nurse, 5 to 6 an urgent review by a clinician, and 7 or more an emergency response.",
     ["A total of 1 to 4: assessment by a registered nurse.", "A total of 5 to 6, or a single parameter scoring 3: urgent review by a clinician.", "A total of 7 or more: emergency response, often including critical care outreach."],
     terms=["1–4", "registered nurse", "single parameter scoring 3", "5–6", "urgent review", "7 or more", "emergency response", "critical care outreach"],
     quantity="NEWS2 total", units="", step=1, valueLabel="a single parameter scoring 3 also needs an urgent review",
     bands=[{"min": 1, "max": 4, "label": "1–4", "value": "RN assessment", "note": "assessment by a registered nurse", "tone": "a5"},
            {"min": 5, "max": 6, "label": "5–6", "value": "Urgent review", "note": "by a clinician", "tone": "a3"},
            {"min": 7, "label": "7 or more", "value": "Emergency response", "note": "often critical care outreach", "tone": "bad"}],
     claims=[{"x": 3, "value": "RN assessment"}, {"x": 6, "value": "Urgent review"}, {"x": 9, "value": "Emergency response"}])

B.mk("u03-28", "nurs-sbar", "process", "SBAR: escalating clearly",
     "Four parts in a fixed order, so the person you call hears what is happening, why it matters and exactly what you need, and by when.",
     "A chain of four boxes: situation, background, assessment and recommendation.",
     ["Situation: who you are, who the person is and what is happening now.", "Background: the relevant history.", "Assessment: what you have found and what you think it means.",
      "Recommendation: what you need, and by when, for example a review within 30 minutes."],
     terms=["SBAR", "Situation", "Background", "Assessment", "Recommendation", "within 30 minutes"],
     kind="chain", expect=["Situation", "Background", "Assessment", "Recommendation"],
     steps=[{"label": "Situation", "note": "what is happening now"}, {"label": "Background", "note": "relevant history"},
            {"label": "Assessment", "note": "what you found and think"}, {"label": "Recommendation", "note": "what you need, by when"}])

B.reuse("u03-02", "nurs-person-centred-principles", "Four principles of person-centred care")
B.reuse("u03-02", "nurs-holistic-dimensions", "The dimensions of holistic care")

B.mk("u03-03", "nurs-history-structure", "blocks", "The structure of a history",
     "Working through the same headings every time means nothing is missed, and the person's own words come first.",
     "Nine boxes: presenting complaint, in the person's words; history of the presenting complaint, using SOCRATES for pain; past medical and surgical history; medicines, including over the counter and herbal; allergies, the substance and the reaction; family history; social history; systems review; and ICE, the person's ideas, concerns and expectations.",
     ["Presenting complaint, in the person's own words.", "History of the presenting complaint: onset, duration, progression; SOCRATES for pain.", "Past medical and surgical history.",
      "Medicines: prescribed, over the counter, herbal, recreational; adherence.", "Allergies: substance and reaction.", "Family history.", "Social history: home, support, smoking, alcohol, function, driving.",
      "Systems review.", "ICE: ideas, concerns and expectations."],
     terms=["Presenting complaint", "History of the presenting complaint", "SOCRATES", "Past medical", "Medicines", "Allergies", "Family history", "Social history", "Systems review", "ICE"],
     cols=3, rows=3, cover=True, rowH=76, narrowGrid=False,
     expect=["Presenting complaint", "History of it", "Past history", "Medicines", "Allergies", "Family history", "Social history", "Systems review", "ICE"],
     blocks=[{"label": "Presenting complaint", "col": 0, "row": 0, "note": "in their own words", "colour": "a1"},
             {"label": "History of it", "col": 1, "row": 0, "note": "onset, course; SOCRATES", "colour": "a1"},
             {"label": "Past history", "col": 2, "row": 0, "note": "medical and surgical", "colour": "a5"},
             {"label": "Medicines", "col": 0, "row": 1, "note": "incl. over the counter, herbal", "colour": "a4"},
             {"label": "Allergies", "col": 1, "row": 1, "note": "substance and reaction", "colour": "bad"},
             {"label": "Family history", "col": 2, "row": 1, "colour": "a5"},
             {"label": "Social history", "col": 0, "row": 2, "note": "home, support, smoking, alcohol", "colour": "a3"},
             {"label": "Systems review", "col": 1, "row": 2, "note": "brief check of each system", "colour": "a4"},
             {"label": "ICE", "col": 2, "row": 2, "note": "ideas, concerns, expectations", "colour": "a2"}])

B.mk("u03-04", "nurs-data-cluster", "radial", "Clustering data: one picture from four findings",
     "One finding alone can mislead; four that point the same way make a pattern. Here, subjective and objective data together suggest possible hypovolaemia.",
     "Possible hypovolaemia in the centre, with four findings pointing to it: tachycardia; low blood pressure; dry mouth; and reduced urine output.",
     ["Tachycardia (objective).", "Low blood pressure (objective).", "Dry mouth (objective; thirst is subjective).", "Reduced urine output (objective).", "Together: possible hypovolaemia. Validate unexpected readings and compare with baseline."],
     terms=["Cluster", "tachycardia", "low blood pressure", "dry mouth", "reduced urine output", "hypovolaemia", "baseline"],
     count=5, inward=True,
     centre={"label": "Possible hypovolaemia", "note": "a pattern, not one value"},
     arms=[{"label": "Tachycardia", "dir": "top"}, {"label": "Low blood pressure", "dir": "right"},
           {"label": "Less urine", "dir": "bottom"}, {"label": "Dry mouth", "dir": "left"}])
B.reuse("u03-04", "nurs-assessment-data", "Where assessment data comes from")

B.mk("u03-06", "nurs-end-of-bed", "radial", "The end-of-the-bed look",
     "A few seconds before touching anything can tell you whether the person is critically ill. If they are, call for help and start ABCDE straight away.",
     "The person in the centre, with eight things to look for: overall appearance; colour; breathing; posture and movement; hydration and nutrition; skin; behaviour and mood; and the environment, such as oxygen, drips, drains and whether food and drink are in reach.",
     ["Overall appearance: comfortable or distressed, alert or drowsy.", "Colour: pallor, cyanosis, jaundice, mottling.", "Breathing: effort, accessory muscles, full sentences, noisy breathing.",
      "Posture and movement: lying still, restless, tripod.", "Hydration and nutrition: sunken eyes, dry lips, wasting.", "Skin: rashes, bruising, wounds, sweating.", "Behaviour and mood.",
      "Environment: oxygen, drips, drains, catheter, aids, food and drink in reach."],
     terms=["Overall appearance", "Colour", "Breathing", "Posture and movement", "Hydration and nutrition", "Skin", "Behaviour and mood", "Environment", "ABCDE"],
     count=9, inward=True,
     centre={"label": "Look first", "note": "critically ill? call for help"},
     arms=[{"label": "Appearance", "note": "well or unwell", "dir": 0}, {"label": "Colour", "note": "pale, blue, yellow, mottled", "dir": 45},
           {"label": "Breathing", "note": "effort; full sentences?", "dir": 90}, {"label": "Posture", "note": "still, restless, tripod", "dir": 135},
           {"label": "Hydration", "note": "sunken eyes, dry lips", "dir": 180}, {"label": "Skin", "note": "rash, bruising, sweat", "dir": 225},
           {"label": "Behaviour", "note": "confused, agitated", "dir": 270}, {"label": "Environment", "note": "O₂, drips, drains", "dir": 315}])

B.mk("u03-07", "nurs-news2-parameters", "radial", "What NEWS2 scores",
     "Each parameter scores 0 to 3. The total, or a single score of 3 in any one parameter, triggers a set response.",
     "NEWS2 in the centre with seven parameters: respiratory rate; oxygen saturation; air or oxygen; systolic blood pressure; pulse; consciousness or new confusion (ACVPU); and temperature.",
     ["Respiratory rate.", "Oxygen saturation (scale 1 or 2).", "Air or supplemental oxygen.", "Systolic blood pressure.", "Pulse.", "Consciousness or new confusion: ACVPU.", "Temperature.",
      "Total, or any single 3, triggers a response."],
     terms=["NEWS2", "Respiratory rate", "Oxygen saturation", "oxygen", "Blood pressure", "Pulse", "ACVPU", "Temperature", "single score of 3"],
     count=8, inward=True,
     centre={"label": "NEWS2", "note": "each 0–3; any single 3 triggers"},
     arms=[{"label": "Respiratory rate", "dir": 0}, {"label": "SpO₂", "dir": 51}, {"label": "Air or oxygen", "dir": 103},
           {"label": "Systolic BP", "dir": 154}, {"label": "Pulse", "dir": 206}, {"label": "Consciousness", "note": "ACVPU", "dir": 257},
           {"label": "Temperature", "dir": 309}])

B.mk("u03-08", "nurs-news2-temperature", "bands", "NEWS2 temperature bands",
     "Both ends score. A low temperature can be a sign of sepsis too, and older or immunosuppressed people may not mount a fever.",
     "Five bands of temperature: 35.0°C or below scores 3; 35.1 to 36.0 scores 1; 36.1 to 38.0 scores 0; 38.1 to 39.0 scores 1; 39.1 or above scores 2.",
     ["35.0°C or below: 3.", "35.1–36.0°C: 1.", "36.1–38.0°C: 0.", "38.1–39.0°C: 1.", "39.1°C or above: 2."],
     terms=["36.1–38.0", "Hypothermia", "35.0", "38.0", "sepsis"],
     quantity="temperature", units="°C", step=0.1, valueLabel="NEWS2 points",
     bands=[{"max": 35.0, "value": 3, "tone": "bad"}, {"min": 35.1, "max": 36.0, "value": 1, "tone": "a5"}, {"min": 36.1, "max": 38.0, "value": 0, "tone": "good"},
            {"min": 38.1, "max": 39.0, "value": 1, "tone": "a5"}, {"min": 39.1, "value": 2, "tone": "a3"}],
     claims=[{"x": 34.8, "value": 3}, {"x": 35.5, "value": 1}, {"x": 37.0, "value": 0}, {"x": 38.5, "value": 1}, {"x": 39.5, "value": 2}])

B.mk("u03-09", "nurs-news2-pulse", "bands", "NEWS2 pulse bands",
     "A resting rate of 60 to 100 is usually normal, but NEWS2 starts scoring above 90 and below 51, because a change matters before it is extreme.",
     "Six bands of pulse rate: 40 or below scores 3; 41 to 50 scores 1; 51 to 90 scores 0; 91 to 110 scores 1; 111 to 130 scores 2; 131 or above scores 3.",
     ["40 or below: 3.", "41–50: 1.", "51–90: 0.", "91–110: 1.", "111–130: 2.", "131 or above: 3."],
     terms=["51–90", "Tachycardia", "Bradycardia", "60–100"],
     quantity="pulse (beats per minute)", units="", step=1, valueLabel="NEWS2 points",
     bands=[{"max": 40, "value": 3, "tone": "bad"}, {"min": 41, "max": 50, "value": 1, "tone": "a5"}, {"min": 51, "max": 90, "value": 0, "tone": "good"},
            {"min": 91, "max": 110, "value": 1, "tone": "a5"}, {"min": 111, "max": 130, "value": 2, "tone": "a3"}, {"min": 131, "value": 3, "tone": "bad"}],
     claims=[{"x": 38, "value": 3}, {"x": 45, "value": 1}, {"x": 72, "value": 0}, {"x": 100, "value": 1}, {"x": 120, "value": 2}, {"x": 140, "value": 3}])

B.mk("u03-10", "nurs-news2-resp", "bands", "NEWS2 respiratory rate bands",
     "Respiratory rate is often the first sign to change. Count it for a full minute: an estimate of \"18\" can hide a real 26.",
     "Five bands of respiratory rate: 8 or below scores 3; 9 to 11 scores 1; 12 to 20 scores 0; 21 to 24 scores 2; 25 or above scores 3.",
     ["8 or below: 3.", "9–11: 1.", "12–20: 0.", "21–24: 2.", "25 or above: 3."],
     terms=["12–20", "Tachypnoea", "Bradypnoea", "60 seconds"],
     quantity="respiratory rate (breaths per minute)", units="", step=1, valueLabel="NEWS2 points",
     bands=[{"max": 8, "value": 3, "tone": "bad"}, {"min": 9, "max": 11, "value": 1, "tone": "a5"}, {"min": 12, "max": 20, "value": 0, "tone": "good"},
            {"min": 21, "max": 24, "value": 2, "tone": "a3"}, {"min": 25, "value": 3, "tone": "bad"}],
     claims=[{"x": 7, "value": 3}, {"x": 10, "value": 1}, {"x": 16, "value": 0}, {"x": 22, "value": 2}, {"x": 28, "value": 3}])

B.mk("u03-11", "nurs-news2-systolic", "bands", "NEWS2 systolic blood pressure bands",
     "Low pressure scores sooner and higher than high pressure. Compare with the person's own baseline: 100 may be normal for one person and shock for another.",
     "Five bands of systolic pressure: 90 or below scores 3; 91 to 100 scores 2; 101 to 110 scores 1; 111 to 219 scores 0; 220 or above scores 3.",
     ["90 or below: 3.", "91–100: 2.", "101–110: 1.", "111–219: 0.", "220 or above: 3."],
     terms=["90 or below as 3", "91–100 as 2", "101–110 as 1", "220 or above as 3", "baseline"],
     quantity="systolic BP", units="mmHg", step=1, valueLabel="NEWS2 points",
     bands=[{"max": 90, "value": 3, "tone": "bad"}, {"min": 91, "max": 100, "value": 2, "tone": "a3"}, {"min": 101, "max": 110, "value": 1, "tone": "a5"},
            {"min": 111, "max": 219, "value": 0, "tone": "good"}, {"min": 220, "value": 3, "tone": "bad"}],
     claims=[{"x": 85, "value": 3}, {"x": 95, "value": 2}, {"x": 105, "value": 1}, {"x": 130, "value": 0}, {"x": 225, "value": 3}])
B.reuse("u03-11", "nurs-orthostatic-bp", "Lying and standing blood pressure")

B.mk("u03-13", "nurs-socrates", "blocks", "SOCRATES: describing pain",
     "SOCRATES gives a full description that the next nurse can compare against. A change in character, such as new radiation or severity, can signal a new problem.",
     "Eight boxes: Site; Onset; Character; Radiation; Associated symptoms; Time course; Exacerbating and relieving factors; Severity.",
     ["Site: where is it?", "Onset: when and how did it start?", "Character: sharp, dull, burning, crushing?", "Radiation: does it spread?", "Associated symptoms: nausea, sweating, breathlessness?",
      "Time course: constant or coming and going?", "Exacerbating and relieving factors.", "Severity: a score, such as 0–10."],
     terms=["SOCRATES", "Referred", "severe"],
     cols=4, rows=2, cover=True, rowH=80,
     expect=["Site", "Onset", "Character", "Radiation", "Associated", "Time course", "Exacerbating / relieving", "Severity"],
     blocks=[{"label": "Site", "col": 0, "row": 0, "note": "where?", "colour": "a1"}, {"label": "Onset", "col": 1, "row": 0, "note": "sudden or gradual?", "colour": "a4"},
             {"label": "Character", "col": 2, "row": 0, "note": "sharp, dull, burning?", "colour": "a5"}, {"label": "Radiation", "col": 3, "row": 0, "note": "does it spread?", "colour": "a3"},
             {"label": "Associated", "col": 0, "row": 1, "note": "nausea, sweating?", "colour": "a2"}, {"label": "Time course", "col": 1, "row": 1, "note": "constant or on and off?", "colour": "a1"},
             {"label": "Exacerbating / relieving", "col": 2, "row": 1, "note": "what helps or worsens?", "colour": "a4"}, {"label": "Severity", "col": 3, "row": 1, "note": "0–10", "colour": "bad"}])

B.mk("u03-13", "nurs-pain-tools", "blocks", "Choosing a pain tool",
     "Self-report is best when it is possible. Observational tools are for people who can't tell you: a quiet, still person may still be in pain.",
     "Four boxes. Numerical or verbal rating scales: adults who can self-report. Wong-Baker FACES: children and some adults. FLACC (face, legs, activity, cry, consolability): young children who can't self-report. Abbey Pain Scale or PAINAD: people with dementia who can't self-report.",
     ["Numerical (0–10) or verbal (none to severe) scales: people who can self-report.", "Wong-Baker FACES: children and some adults.", "FLACC: young children who can't self-report.", "Abbey Pain Scale or PAINAD: people with dementia who can't self-report.",
      "Reassess after treatment: about 30–60 minutes after oral analgesia."],
     terms=["Numerical rating scale", "verbal rating scale", "Wong-Baker FACES", "FLACC", "Abbey Pain Scale", "PAINAD", "30–60 minutes"],
     cols=4, rows=1, cover=True, rowH=110, expect=["Numerical or verbal", "FACES", "FLACC", "Abbey or PAINAD"],
     blocks=[{"label": "Numerical or verbal", "col": 0, "row": 0, "note": "can self-report: 0–10 or none to severe", "colour": "a1"},
             {"label": "FACES", "col": 1, "row": 0, "note": "children and some adults", "colour": "a4"},
             {"label": "FLACC", "col": 2, "row": 0, "note": "young children who can't self-report", "colour": "a3"},
             {"label": "Abbey or PAINAD", "col": 3, "row": 0, "note": "dementia; can't self-report", "colour": "a5"}])

B.mk("u03-15", "nurs-cvs-exam", "blocks", "Cardiovascular examination",
     "Most of this is within every nurse's scope; auscultation of heart sounds is done where competent. New chest pain is treated as cardiac until assessed.",
     "Four boxes. Inspection: colour, breathlessness, peripheral cyanosis, raised jugular venous pressure, oedema. Palpation: pulses, capillary refill of 2 seconds or less, peripheral temperature, pitting oedema. Auscultation: heart sounds and murmurs, where competent. Observations: heart rate, blood pressure, SpO2, weight trends, fluid balance.",
     ["Inspection: colour, breathlessness, peripheral cyanosis, scars, raised JVP, oedema.", "Palpation: pulses (rate, rhythm, volume, symmetry); capillary refill 2 seconds or less; peripheral temperature; pitting oedema.",
      "Auscultation (where competent): S1, S2, murmurs.", "Observations: HR, BP, SpO2, RR; weight trends; fluid balance. 12-lead ECG for chest pain, palpitations, syncope."],
     terms=["Inspection", "Palpation", "Auscultation", "capillary refill", "2 seconds or less", "pitting oedema", "jugular venous pressure", "12-lead ECG"],
     cols=4, rows=1, cover=True, rowH=104, expect=["Inspection", "Palpation", "Auscultation", "Observations"],
     blocks=[{"label": "Inspection", "col": 0, "row": 0, "note": "colour, breathlessness, JVP, oedema", "colour": "a1"},
             {"label": "Palpation", "col": 1, "row": 0, "note": "pulses; refill ≤ 2 s; pitting oedema", "colour": "a4"},
             {"label": "Auscultation", "col": 2, "row": 0, "note": "heart sounds, murmurs: if competent", "colour": "a5"},
             {"label": "Observations", "col": 3, "row": 0, "note": "HR, BP, SpO₂; weight; fluid balance", "colour": "a3"}])

B.mk("u03-16", "nurs-breath-sounds", "blocks", "What breath sounds suggest",
     "Stridor is the one to act on immediately: a high-pitched sound on breathing in means the upper airway is narrowed.",
     "Five boxes. Vesicular: normal soft breath sounds. Wheeze: narrowed airways, as in asthma or COPD. Crackles: fluid, infection or fibrosis. Reduced or absent: effusion, pneumothorax or consolidation. Stridor: high-pitched, on breathing in, upper airway obstruction: an emergency.",
     ["Vesicular: normal.", "Wheeze: narrowed airways.", "Crackles: fluid, infection, fibrosis.", "Reduced or absent: effusion, pneumothorax, consolidation.", "Stridor: high-pitched inspiratory sound from upper airway narrowing: an emergency."],
     terms=["vesicular", "wheeze", "crackles", "reduced or absent", "effusion", "pneumothorax", "consolidation", "Stridor"],
     cols=5, rows=1, cover=True, rowH=110, expect=["Vesicular", "Wheeze", "Crackles", "Reduced or absent", "Stridor"],
     blocks=[{"label": "Vesicular", "col": 0, "row": 0, "note": "normal", "colour": "good"},
             {"label": "Wheeze", "col": 1, "row": 0, "note": "narrowed airways", "colour": "a1"},
             {"label": "Crackles", "col": 2, "row": 0, "note": "fluid, infection, fibrosis", "colour": "a5"},
             {"label": "Reduced or absent", "col": 3, "row": 0, "note": "effusion, pneumothorax, consolidation", "colour": "a3"},
             {"label": "Stridor", "col": 4, "row": 0, "note": "upper airway: emergency", "colour": "bad"}])

B.mk("u03-17", "nurs-abdo-exam-order", "process", "The abdomen is examined in a different order",
     "Listening comes before percussion and palpation, because pressing on the abdomen can change the bowel sounds you are trying to hear.",
     "A chain of four steps: inspection, for distension, scars, stomas and jaundice; auscultation, for bowel sounds, which may be absent or tinkling in ileus or obstruction; percussion, for gas or fluid; palpation, light then deep, starting away from the pain and watching the face.",
     ["Inspection: distension, scars, stomas, masses, jaundice.", "Auscultation: bowel sounds before palpation; absent or tinkling in ileus or obstruction.",
      "Percussion: tympany (gas) or dullness (fluid or solid).", "Palpation: light then deep, away from the painful area first, watching the face: tenderness, guarding, rigidity."],
     terms=["Inspection", "Auscultation", "bowel sounds before palpation", "Percussion", "Palpation", "guarding", "rigidity", "ileus or obstruction"],
     kind="chain", expect=["Inspect", "Listen", "Percuss", "Palpate"],
     steps=[{"label": "Inspect", "note": "distension, scars, stomas"}, {"label": "Listen", "note": "bowel sounds first"},
            {"label": "Percuss", "note": "gas or fluid?"}, {"label": "Palpate", "note": "light then deep; away from pain"}])

B.mk("u03-18", "nurs-skin-assessment", "radial", "Assessing the skin",
     "Check pressure areas every time, and on darker skin feel for warmth, coolness, firmness or bogginess as well as looking. A rash that doesn't blanch can mean meningococcal sepsis.",
     "Skin assessment in the centre with seven things to check: colour; temperature and moisture; turgor and texture; integrity, including pressure areas and wounds; lesions and rashes, including non-blanching; oedema; hair and nails.",
     ["Colour: pallor, cyanosis, jaundice, erythema, mottling.", "Temperature and moisture.", "Turgor and texture: reduced turgor in dehydration.", "Integrity: pressure areas, moisture lesions, skin tears, wounds.",
      "Lesions and rashes: a non-blanching rash is an emergency.", "Oedema.", "Hair and nails: clubbing, infection, neglect."],
     terms=["Colour", "Temperature and moisture", "Turgor", "Integrity", "pressure areas", "Lesions and rashes", "blanch", "Oedema", "Hair and nails", "bogginess"],
     count=8, inward=True,
     centre={"label": "Skin assessment", "note": "look and feel"},
     arms=[{"label": "Colour", "note": "pale, blue, yellow, red", "dir": 0}, {"label": "Temperature, moisture", "dir": 51},
           {"label": "Turgor", "note": "dehydration", "dir": 103}, {"label": "Integrity", "note": "pressure areas, wounds", "dir": 154},
           {"label": "Rashes", "note": "non-blanching: emergency", "dir": 206}, {"label": "Oedema", "dir": 257},
           {"label": "Hair and nails", "note": "clubbing, neglect", "dir": 309}])

B.mk("u03-19", "nurs-dry-or-overloaded", "blocks", "Dehydrated or overloaded?",
     "The two can look alike at first (breathlessness and confusion occur in both), so put the signs together with weight, fluid balance and blood results.",
     "Two columns. Dehydration: thirst, dry mouth, less and concentrated urine, tachycardia, low or postural blood pressure, slow capillary refill, confusion; urine below about 0.5 mL/kg/hour. Fluid overload: oedema, breathlessness, crackles, raised jugular venous pressure, rapid weight gain, hypertension.",
     ["Dehydration: thirst, dry mouth and membranes, reduced concentrated urine, headache, dizziness, confusion; tachycardia, low or postural BP, prolonged capillary refill; urine below about 0.5 mL/kg/hour.",
      "Overload: peripheral or sacral oedema, breathlessness, crackles, raised JVP, rapid weight gain, hypertension.", "Daily weights are one of the most reliable measures."],
     terms=["dehydration", "fluid overload", "0.5 mL/kg/hour", "oedema", "crackles", "jugular venous pressure", "weight gain", "Daily weights"],
     cols=2, rows=1, cover=True, rowH=100, expect=["Dehydration", "Fluid overload"],
     blocks=[{"label": "Dehydration", "col": 0, "row": 0, "note": "thirst · dry mouth · less, darker urine (< 0.5 mL/kg/h) · fast pulse · low or postural BP · slow refill · confusion", "colour": "a3"},
             {"label": "Fluid overload", "col": 1, "row": 0, "note": "oedema · breathless · crackles · raised JVP · rapid weight gain · high BP", "colour": "a1"}])
B.reuse("u03-19", "nurs-fluid-picture", "Building a picture of fluid balance")

B.reuse("u03-21", "nurs-mse", "The mental state examination")
B.reuse("u03-21", "nurs-4at", "The 4AT delirium screen")
B.reuse("u03-22", "nurs-tileo", "TILEO: assessing a moving and handling task")
B.reuse("u03-22", "nurs-bed-rest-harms", "What bed rest does")

B.mk("u03-23", "nurs-falls-factors", "radial", "A multifactorial falls assessment",
     "Most falls have several causes acting together, so NICE advises assessing each factor rather than relying on a risk score. Each factor found is something to act on.",
     "Falls risk in the centre with eight factors: falls history and fear of falling; gait, balance and strength; postural hypotension; medicines; cognition and delirium; continence and urgency; vision; and footwear and environment.",
     ["Previous falls and fear of falling.", "Gait, balance, mobility, muscle weakness.", "Postural hypotension: lying and standing BP.", "Medicines: sedatives, antipsychotics, antihypertensives, diuretics, opioids, polypharmacy.",
      "Cognitive impairment, delirium.", "Continence and urgency.", "Visual impairment.", "Footwear, feet, environment: lighting, clutter, bed height, call bell."],
     terms=["multifactorial assessment", "fear of falling", "Gait, balance", "Postural hypotension", "polypharmacy", "Cognitive impairment", "Continence", "Visual impairment", "Footwear", "Environment"],
     count=9, inward=True,
     centre={"label": "Falls risk", "note": "assess every factor"},
     arms=[{"label": "Falls history", "note": "and fear of falling", "dir": 0}, {"label": "Gait and balance", "note": "strength", "dir": 45},
           {"label": "Postural BP", "note": "lying and standing", "dir": 90}, {"label": "Medicines", "note": "sedatives, diuretics, polypharmacy", "dir": 135},
           {"label": "Cognition", "note": "delirium, dementia", "dir": 180}, {"label": "Continence", "note": "urgency", "dir": 225},
           {"label": "Vision", "dir": 270}, {"label": "Feet and environment", "note": "footwear, clutter, bed height", "dir": 315}])

B.mk("u03-23", "nurs-after-a-fall", "process", "After a fall",
     "Never lift someone manually from the floor. A head injury in a person on anticoagulants can bleed slowly, so neurological observations continue even if they seem well.",
     "A chain of four steps: don't move the person until assessed for injury to the head, neck, hip or spine; lift with safe equipment, never manually; follow the post-fall protocol, with medical review and neurological observations, especially on anticoagulants; document, report as an incident, inform family and review the care plan.",
     ["Don't move them until checked for head, neck, hip or spine injury.", "Use safe lifting equipment; never lift manually from the floor.",
      "Follow the post-fall protocol: medical review; neurological observations, particularly on anticoagulants.", "Document, report as an incident, inform family with consent, review the plan."],
     terms=["Don't move", "head, neck, hip or spine", "post-fall protocol", "neurological observations", "anticoagulants", "never lift manually", "incident"],
     kind="chain", expect=["Check before moving", "Lift with equipment", "Post-fall protocol", "Record and review"],
     steps=[{"label": "Check before moving", "note": "head, neck, hip, spine"}, {"label": "Lift with equipment", "note": "never manually"},
            {"label": "Post-fall protocol", "note": "review; neuro obs if anticoagulated"}, {"label": "Record and review", "note": "incident report; update the plan"}])

B.mk("u03-26", "nurs-confusion-causes", "radial", "New confusion in an older person: what could it be?",
     "Think worst first and check the quick, treatable causes: blood glucose, oxygen, observations, bladder and bowel. New confusion is never \"just age\".",
     "New confusion in the centre with six groups of causes: infection, such as urinary or chest; dehydration; constipation or urinary retention; low glucose or low oxygen; pain or medicines, new or stopped; and stroke, head injury after a fall, or alcohol withdrawal.",
     ["Infection: urinary, chest.", "Dehydration.", "Constipation or urinary retention.", "Hypoglycaemia or hypoxia.", "Pain; medicines new or stopped.", "Stroke; head injury after an unwitnessed fall; alcohol withdrawal.",
      "Actions: NEWS2, blood glucose, 4AT, bladder and bowel check, medicines review, hydration, escalate."],
     terms=["new confusion", "Infection", "dehydration", "constipation", "urinary retention", "hypoglycaemia", "hypoxia", "pain", "medicines", "alcohol withdrawal", "stroke", "head injury", "4AT"],
     count=7, inward=True,
     centre={"label": "New confusion", "note": "find the cause; think worst first"},
     arms=[{"label": "Infection", "note": "urine, chest", "dir": 0}, {"label": "Dehydration", "dir": 60},
           {"label": "Bladder or bowel", "note": "retention, constipation", "dir": 120}, {"label": "Glucose or oxygen low", "dir": 180},
           {"label": "Pain or medicines", "note": "new or stopped", "dir": 240}, {"label": "Brain", "note": "stroke, head injury, withdrawal", "dir": 300}])

B.reuse("u03-29", "nurs-sbar", "SBAR: escalating clearly")
B.mk("u03-29", "nurs-rsvp", "process", "RSVP: an alternative handover structure",
     "RSVP ends with the plan, so the receiving nurse knows exactly what to do next. Read back critical information to check it was understood.",
     "A chain of four parts: Reason, why the person is here; Story, relevant background and what has happened; Vital signs, current observations, early warning score and trends; Plan, what needs doing and by when.",
     ["Reason: why they are here.", "Story: relevant background and events.", "Vital signs: observations, early warning score, trends.", "Plan: outstanding tasks and what happens next."],
     terms=["RSVP", "Reason", "Story", "Vital signs", "Plan", "read-back"],
     kind="chain", expect=["Reason", "Story", "Vital signs", "Plan"],
     steps=[{"label": "Reason", "note": "why they're here"}, {"label": "Story", "note": "background and events"},
            {"label": "Vital signs", "note": "obs, NEWS2, trends"}, {"label": "Plan", "note": "tasks, what's next"}])

B.mk("u03-30", "nurs-reassess-loop", "process", "Reassess after every intervention",
     "Reassessment shows whether something worked: pain after analgesia, breathing after a nebuliser, observations after fluids. Look for trends against the baseline, not single values.",
     "A cycle of five steps: assess; intervene; reassess at the right time; compare with baseline and the last assessment; document and update the plan.",
     ["Assess.", "Intervene.", "Reassess: pain after analgesia, breathing after a nebuliser, observations after fluids.", "Compare with baseline and the previous assessment: trends, not single values.",
      "Document and update the plan; communicate changes."],
     terms=["Reassess after every intervention", "baseline", "trends", "nebuliser", "analgesia", "Communicate changes"],
     kind="cycle", loop=True, centre="trends, not single values", expect=["Assess", "Intervene", "Reassess", "Compare", "Document"],
     steps=[{"label": "Assess", "note": "baseline"}, {"label": "Intervene", "note": "e.g. analgesia, fluids"},
            {"label": "Reassess", "note": "at the right time"}, {"label": "Compare", "note": "with baseline and last time"},
            {"label": "Document", "note": "update the plan"}])

B.save()
