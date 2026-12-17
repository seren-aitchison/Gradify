"""Nursing u15: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u15")
B.reuse("u15-09", "nurs-pressure-ulcer-categories", "Pressure ulcer categories, by depth")
B.mk("u15-05", "nurs-4at", "blocks", "The 4AT delirium screen",
     "Four items, each starting with A, scored and added up to 12. A total of 4 or more suggests possible delirium. Alertness and acute change are each worth 4 on their own, so either alone reaches the threshold.",
     "Four boxes for the 4AT items with their scores: alertness (normal 0, clearly abnormal 4); AMT4 (no mistakes 0, one mistake 1, two or more 2); attention, months backwards (seven or more correct 0, starts but fewer than seven 1, untestable 2); acute change or fluctuating course (no 0, yes 4). Total 4 or more: possible delirium.",
     ["Alertness: normal scores 0; clearly abnormal (drowsy or agitated) scores 4.", "AMT4 (age, date of birth, place, year): no mistakes 0, one mistake 1, two or more or untestable 2.",
      "Attention (months of the year backwards): seven or more correct 0, starts but fewer than seven or refuses 1, untestable 2.", "Acute change or fluctuating course: no 0, yes 4.", "A total of 4 or more suggests possible delirium."],
     terms=["4AT", "Alertness", "AMT4", "age, date of birth, place, year", "Attention", "months of the year backwards", "Acute change", "fluctuating course", "4 or more"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Alertness", "AMT4", "Attention", "Acute change"],
     blocks=[{"label": "Alertness", "col": 0, "row": 0, "note": "normal 0; clearly abnormal 4", "colour": "a1"},
             {"label": "AMT4", "col": 1, "row": 0, "note": "age, date of birth, place, year: 0 mistakes 0; 1 mistake 1; 2+ 2", "colour": "a5"},
             {"label": "Attention", "col": 2, "row": 0, "note": "months backwards: 7+ right 0; fewer 1; untestable 2", "colour": "a4"},
             {"label": "Acute change", "col": 3, "row": 0, "note": "or fluctuating course: no 0; yes 4", "colour": "bad"}])

CANCER = "85-65*(x/10)^8"
ORGAN = "70-3*x-25*exp(-(x-3)^2/0.08)-30*exp(-(x-7)^2/0.08)-35*exp(-(x-9.7)^2/0.08)"
FRAIL = "35-2.8*x"
B.mk("u15-15", "nurs-illness-trajectories", "graph", "Three typical illness trajectories",
     "The shape of decline differs by condition. Recognising which trajectory a person is on helps plan care and conversations, though any individual course is uncertain.",
     "A graph of function against time with three curves. Cancer: function maintained for a long time, then a fairly predictable decline over weeks or months. Organ failure such as heart failure or COPD: gradual decline with acute exacerbations, any of which could be fatal. Frailty and dementia: prolonged dwindling from a low baseline.",
     ["Short period of evident decline, typical of cancer: function is maintained for a long time, then declines fairly predictably over weeks or months.",
      "Long-term limitations with intermittent serious episodes, such as heart failure and COPD: gradual decline with acute exacerbations, any of which could be fatal; harder to predict.",
      "Prolonged dwindling, in frailty and dementia: slow, steady decline from a low baseline over a long time."],
     terms=["Short period of evident decline", "cancer", "intermittent serious episodes", "heart failure", "COPD", "exacerbations", "Prolonged dwindling", "frailty", "dementia", "low baseline"],
     labelHalo=True, range={"x": [0, 10], "y": [0, 100]}, ticks=[[], []], height=[360, 340], xLabelBelow=True,
     axisLabels=["time", "function"],
     curves=[{"expr": CANCER, "colour": "a1", "label": "cancer", "labelAt": [0.3, 93]},
             {"expr": ORGAN, "colour": "a3", "domain": [0, 9.7], "label": "organ failure (heart failure, COPD)", "labelAt": [3.6, 63]},
             {"expr": FRAIL, "colour": "a5", "label": "frailty and dementia", "labelAt": [0.3, 15]}],
     checks=[{"type": "value", "expr": CANCER, "x": 5, "between": [84, 85], "name": "cancer: function is maintained for a long time"},
             {"type": "value", "expr": CANCER, "x": 10, "between": [19.9, 20.1], "name": "cancer: then declines over a short period"},
             {"type": "value", "expr": ORGAN, "x": 3, "between": [35, 37], "name": "organ failure: an acute exacerbation is a sharp dip"},
             {"type": "value", "expr": ORGAN, "x": 4, "between": [57, 59], "name": "organ failure: partial recovery, to a lower level than before"},
             {"type": "value", "expr": FRAIL, "x": 0, "between": [34.9, 35.1], "name": "frailty: starts from a low baseline"},
             {"type": "value", "expr": FRAIL, "x": 10, "between": [6.9, 7.1], "name": "frailty: slow, steady decline"}])

B.mk("u15-02", "nurs-frailty-models", "blocks", "Two models of frailty",
     "The phenotype model counts physical signs in one person; the deficit model counts everything that has gone wrong. The electronic Frailty Index used in primary care is built on the second.",
     "Two boxes. The frailty phenotype (Fried, 2001): frail with three or more of unintentional weight loss, self-reported exhaustion, weakness, slow walking speed and low physical activity. The cumulative deficit model (Rockwood): the frailty index is the proportion of health deficits present; the eFI is based on it.",
     ["Frailty phenotype (Fried and colleagues, 2001): three or more of unintentional weight loss, self-reported exhaustion, weakness (low grip strength), slow walking speed and low physical activity.",
      "Cumulative deficit model (Rockwood): frailty reflects accumulated health deficits; the frailty index is the proportion present. The electronic Frailty Index (eFI) is used in English primary care."],
     terms=["Frailty phenotype", "Fried", "three or more", "unintentional weight loss", "exhaustion", "weakness", "slow walking speed", "Cumulative deficit model", "Rockwood", "frailty index", "electronic Frailty Index"],
     cols=2, rows=1, cover=True, rowH=150, expect=["Frailty phenotype (Fried)", "Cumulative deficits (Rockwood)"],
     blocks=[{"label": "Frailty phenotype (Fried)", "col": 0, "row": 0, "note": "3 or more of 5: weight loss, exhaustion, weakness, slow walking, low activity", "colour": "a1"},
             {"label": "Cumulative deficits (Rockwood)", "col": 1, "row": 0, "note": "frailty index = proportion of deficits present; basis of the eFI", "colour": "a5"}])

B.mk("u15-03", "nurs-orthostatic-bp", "decision-tree", "Lying and standing blood pressure",
     "Measure after lying, then within 3 minutes of standing. Orthostatic hypotension is a common, treatable cause of falls, often from medicines.",
     "A decision. Within 3 minutes of standing, does systolic pressure fall by 20 mmHg or more, or diastolic by 10 mmHg or more, or is there a symptomatic drop? If yes, this suggests orthostatic hypotension: review medicines and causes. If no, it is not shown on this measurement.",
     ["Lying and standing blood pressure: a fall in systolic of 20 mmHg or more, or diastolic of 10 mmHg or more, within 3 minutes of standing, or a symptomatic drop, suggests orthostatic hypotension."],
     terms=["Lying and standing blood pressure", "20 mmHg", "10 mmHg", "3 minutes", "symptomatic drop", "orthostatic hypotension"],
     start="q", nodes={"q": {"q": "Within 3 minutes of standing: systolic down ≥ 20 mmHg, diastolic down ≥ 10 mmHg, or a symptomatic drop?", "yes": "oh", "no": "not"},
                       "oh": {"outcome": "Suggests orthostatic hypotension: review medicines and causes", "tone": "warn"},
                       "not": {"outcome": "Not shown on this measurement", "tone": "good"}})

B.mk("u15-04", "nurs-dementia-types", "blocks", "Types of dementia",
     "The type shapes the first symptoms and some risks. In dementia with Lewy bodies, antipsychotics can cause severe and dangerous reactions.",
     "Four boxes: Alzheimer's disease (gradual memory loss, then language, orientation and function); vascular dementia (cerebrovascular, may progress in steps); dementia with Lewy bodies (fluctuating cognition, visual hallucinations, parkinsonism, severe antipsychotic sensitivity); frontotemporal dementia (often younger onset, personality, behaviour or language change).",
     ["Alzheimer's disease: the most common; gradual memory loss, then language, orientation and function.", "Vascular dementia: related to cerebrovascular disease; may progress in steps.",
      "Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behaviour disorder; severe sensitivity to antipsychotics.", "Frontotemporal dementia: often younger onset; changes in personality, behaviour or language."],
     terms=["Alzheimer's disease", "most common", "Vascular dementia", "steps", "Dementia with Lewy bodies", "visual hallucinations", "parkinsonism", "antipsychotics", "Frontotemporal dementia", "personality"],
     cols=4, rows=1, cover=True, rowH=160, expect=["Alzheimer's disease", "Vascular dementia", "Lewy bodies", "Frontotemporal"],
     blocks=[{"label": "Alzheimer's disease", "col": 0, "row": 0, "note": "most common; memory first, then language, orientation, function", "colour": "a1"},
             {"label": "Vascular dementia", "col": 1, "row": 0, "note": "cerebrovascular disease; may decline in steps", "colour": "a5"},
             {"label": "Lewy bodies", "col": 2, "row": 0, "note": "fluctuation, visual hallucinations, parkinsonism; antipsychotic danger", "colour": "bad"},
             {"label": "Frontotemporal", "col": 3, "row": 0, "note": "often younger; personality, behaviour or language", "colour": "a4"}])

B.mk("u15-14", "nurs-acp-outputs", "radial", "What advance care planning can lead to",
     "The conversation comes first and may take several sittings. These are the ways its results can be recorded so they are known and followed when the person can't speak for themselves.",
     "Advance care planning conversations in the centre, leading to an advance statement, an advance decision to refuse treatment, a lasting power of attorney, a ReSPECT plan or DNACPR decision, and organ donation wishes.",
     ["Advance care planning is voluntary and person-led, often over several conversations.", "It can lead to an advance statement, an advance decision to refuse treatment, a lasting power of attorney, a ReSPECT plan or DNACPR decision, and organ donation wishes."],
     terms=["advance statement", "advance decision to refuse treatment", "lasting power of attorney", "ReSPECT", "DNACPR", "organ donation"],
     count=6, inward=False, centre={"label": "ACP conversations", "note": "voluntary, person-led"},
     arms=[{"label": "Advance statement", "note": "wishes and preferences", "dir": 0}, {"label": "Advance decision to refuse treatment", "dir": 72},
           {"label": "Lasting power of attorney", "dir": 144}, {"label": "ReSPECT or DNACPR", "dir": 216}, {"label": "Organ donation wishes", "dir": 288}])

B.mk("u15-17", "nurs-analgesic-ladder", "layers", "The WHO analgesic ladder",
     "Step up as pain demands, give analgesia regularly by the clock with breakthrough doses available, and add adjuvants at any step. In practice many people go straight to a low-dose strong opioid.",
     "Three steps, from the top: strong opioids; weak opioids; non-opioids at the bottom. Adjuvants can be added at any step.",
     ["The WHO analgesic ladder: non-opioids, then weak opioids, then strong opioids, with adjuvants at any step.", "Give analgesia regularly for persistent pain, with breakthrough doses available.",
      "Adjuvants: gabapentinoids or antidepressants for neuropathic pain, steroids, radiotherapy for bone pain."],
     terms=["WHO analgesic ladder", "non-opioids", "weak opioids", "strong opioids", "adjuvants", "regularly", "breakthrough doses"],
     shape="pyramid", count=3, expect=["Step 3: strong opioids", "Step 2: weak opioids", "Step 1: non-opioids"], arrowLabel="adjuvants at any step",
     items=[{"label": "Step 3: strong opioids", "detail": "with breakthrough doses", "colour": "bad"}, {"label": "Step 2: weak opioids", "detail": "plus non-opioids", "colour": "a3"},
            {"label": "Step 1: non-opioids", "detail": "given regularly, by the clock", "colour": "good"}])

B.mk("u15-18", "nurs-spikes", "process", "SPIKES: breaking bad news",
     "Find out what the person knows and wants to know before you tell them anything, give a warning shot, and leave room for silence and emotion before planning next steps.",
     "A chain of six steps: setting; perception; invitation; knowledge; emotions; strategy and summary.",
     ["Setting: private, uninterrupted, seated, with chosen people present.", "Perception: find out what the person already understands.", "Invitation: ask how much they want to know.",
      "Knowledge: give information clearly in small chunks, with a warning shot.", "Emotions: respond with empathy; allow silence.", "Strategy and summary: agree next steps and check understanding."],
     terms=["SPIKES", "Setting", "Perception", "Invitation", "Knowledge", "warning shot", "Emotions", "Strategy and summary"],
     kind="chain", expect=["Setting", "Perception", "Invitation", "Knowledge", "Emotions", "Strategy"],
     steps=[{"label": "Setting", "note": "private, seated, the right people"}, {"label": "Perception", "note": "\"What have you been told so far?\""}, {"label": "Invitation", "note": "how much do they want to know?"},
            {"label": "Knowledge", "note": "warning shot; small chunks; no jargon"}, {"label": "Emotions", "note": "empathy; allow silence"}, {"label": "Strategy", "note": "next steps; check understanding"}])

B.mk("u15-19", "nurs-five-priorities", "process", "The five priorities for care of the dying person",
     "From One Chance to Get it Right (2014). They put the dying person and those important to them at the centre of every decision in the last days of life.",
     "A chain of five priorities: recognise that the person may die within days or hours; communicate sensitively; involve the person and those important to them; support the family; plan and do an individual plan of care.",
     ["Recognise: the possibility of dying within the next few days or hours is recognised and communicated clearly.", "Communicate: sensitive communication between staff, the dying person and those important to them.",
      "Involve: the dying person and those important to them are involved in decisions, to the extent the person wants.", "Support: the needs of families and others are explored, respected and met.",
      "Plan and do: an individual plan of care, including food and drink, symptom control and psychological, social and spiritual support."],
     terms=["Recognise", "Communicate", "Involve", "Support", "Plan and do", "individual plan of care", "One Chance to Get it Right"],
     kind="chain", expect=["Recognise", "Communicate", "Involve", "Support", "Plan and do"],
     steps=[{"label": "Recognise", "note": "may die within days or hours"}, {"label": "Communicate", "note": "sensitively, with the person and family"}, {"label": "Involve", "note": "in decisions, as much as they want"},
            {"label": "Support", "note": "families' needs explored and met"}, {"label": "Plan and do", "note": "an individual plan of care"}])

B.mk("u15-20", "nurs-bereavement-support", "layers", "Three components of bereavement support",
     "Most grieving people need no professional help; a smaller group benefits from structured support, and a few need specialist therapy. Matching support to need avoids both neglect and over-treatment.",
     "A pyramid of three components: at the base, most people manage with support from family, friends and information; in the middle, some benefit from structured support such as volunteer services and groups; at the top, a smaller number need specialist help such as counselling or psychological therapy.",
     ["Component 1: most people manage with support from family, friends and information.", "Component 2: some benefit from more structured support, such as volunteer bereavement services and support groups.", "Component 3: a smaller number need specialist help, such as counselling or psychological therapy."],
     terms=["Component 1", "Component 2", "Component 3", "family, friends and information", "structured support", "specialist help", "counselling"],
     shape="pyramid", count=3, expect=["Component 3: specialist", "Component 2: structured", "Component 1: family, friends, information"],
     items=[{"label": "Component 3: specialist", "detail": "a few: counselling, psychological therapy", "colour": "a3"}, {"label": "Component 2: structured", "detail": "some: volunteer services, support groups", "colour": "a5"},
            {"label": "Component 1: family, friends, information", "detail": "most people", "colour": "good"}])

B.mk("u15-20", "nurs-dual-process-grief", "blocks", "The dual process model of grief",
     "Stroebe and Schut describe healthy grieving as moving back and forth between the two, not completing one and then the other. Time away from grief is part of coping, not avoidance.",
     "Two boxes with oscillation between them: loss-oriented coping, focusing on the loss; restoration-oriented coping, adjusting to life changes.",
     ["Dual process model (Stroebe and Schut): people oscillate between loss-oriented coping (focusing on the loss) and restoration-oriented coping (adjusting to life changes).", "Continuing bonds with the person who has died are normal and can be healthy."],
     terms=["Dual process model", "Stroebe and Schut", "oscillate", "loss-oriented", "restoration-oriented", "Continuing bonds"],
     shows="The dual process model of grief",
     cols=2, rows=1, cover=True, rowH=120, expect=["Loss-oriented", "Restoration-oriented"],
     blocks=[{"label": "Loss-oriented", "col": 0, "row": 0, "note": "focusing on the loss: grief work, memories", "colour": "a1"},
             {"label": "Restoration-oriented", "col": 1, "row": 0, "note": "adjusting to life changes: new roles, time off from grief", "colour": "a5"}])

B.mk("u15-22", "nurs-four-quadrants", "blocks", "The four quadrants of clinical ethics",
     "Working through all four stops one consideration, usually the medical facts, from crowding out the others, and gives a shared structure when people disagree.",
     "Four quadrants: medical indications; patient preferences; quality of life; contextual features.",
     ["Medical indications: diagnosis, prognosis, treatment options and their likely benefits and burdens.", "Patient preferences: wishes, values and capacity; advance decisions or statements.",
      "Quality of life: the person's own view and how treatment would affect it.", "Contextual features: family, resources, law, culture and professional guidance."],
     terms=["Medical indications", "Patient preferences", "Quality of life", "Contextual features", "prognosis", "capacity", "advance decisions"],
     cols=2, rows=2, cover=True, rowH=96, expect=["Medical indications", "Patient preferences", "Quality of life", "Contextual features"],
     blocks=[{"label": "Medical indications", "col": 0, "row": 0, "note": "diagnosis, prognosis, options, benefits and burdens", "colour": "a1"},
             {"label": "Patient preferences", "col": 1, "row": 0, "note": "wishes, values, capacity, advance decisions", "colour": "a5"},
             {"label": "Quality of life", "col": 0, "row": 1, "note": "in the person's own view", "colour": "a4"},
             {"label": "Contextual features", "col": 1, "row": 1, "note": "family, resources, law, culture, guidance", "colour": "a3"}])

B.save()
