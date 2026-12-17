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

for lid, why in [("u03-07", "the NEWS2 lab (IX: news2) lets learners score a set of observations; the score bands are drawn in u03-12 and u03-28"),
                 ("u03-02", "principles of person-centred assessment; no structure to draw"),
                 ("u03-03", "history taking is a list of headings best kept as text"),
                 ("u03-04", "a two-way distinction made in one sentence"),
                 ("u03-06", "general inspection is a checklist best kept as text"),
                 ("u03-23", "falls risk is a list of individual factors; NICE advises against scoring it"),
                 ("u03-26", "a reasoning lesson taught through cases"),
                 ("u03-29", "handover content is a checklist; SBAR is drawn in u03-28"),
                 ("u03-30", "documentation principles; no structure to draw")]:
    B.skip(lid, why)
B.save()
