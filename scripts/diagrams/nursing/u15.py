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

B.mk("u15-01", "nurs-homeostenosis", "process", "Homeostenosis: why small stresses cause big problems",
     "An older person can be stable at rest yet tip over with a minor stress. Expect atypical presentations: a new fall or confusion may be the only sign of infection.",
     "A chain: stable at rest, but with narrow reserve; a minor stress such as an infection, a new medicine or dehydration; reserve is exceeded; an atypical presentation such as delirium, a fall or immobility rather than the classic symptoms.",
     ["Homeostenosis: progressive narrowing of the body's ability to maintain balance under stress.", "Minor stresses: infection, a new medicine, dehydration.", "Older people may not mount a fever."],
     terms=["Homeostenosis", "infection", "new medicine", "dehydration", "may not mount a fever"],
     kind="chain", end="look for the cause: a new fall or confusion may be the only sign of illness",
     steps=[{"label": "Stable at rest", "note": "but narrow reserve"}, {"label": "Minor stress", "note": "infection, new medicine, dehydration"},
            {"label": "Reserve exceeded"}, {"label": "Atypical presentation", "note": "delirium, falls, immobility; often no fever"}])

B.mk("u15-01", "nurs-ageing-medicines", "blocks", "How ageing changes medicines",
     "Low muscle mass can make creatinine look normal despite reduced kidney function. Start low, go slow.",
     "Four boxes: distribution (more fat, less water: fat-soluble drugs last longer); liver (metabolism slows for some drugs); kidneys (renally cleared drugs accumulate: digoxin, DOACs, morphine metabolites); sensitivity (sedatives, anticholinergics and antipsychotics cause confusion and falls). Beneath: start low, go slow.",
     ["Distribution: more body fat, less body water.", "Liver metabolism slows for some drugs.", "Kidney function declines; renally cleared drugs accumulate.", "Increased sensitivity to sedatives, anticholinergics and antipsychotics.", "Start low, go slow."],
     terms=["distribution", "Liver metabolism", "Kidney function", "digoxin", "DOACs", "Increased sensitivity", "anticholinergics", "Start low, go slow"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Distribution", "col": 0, "row": 0, "note": "more fat, less water: fat-soluble drugs linger", "colour": "a1"},
             {"label": "Liver", "col": 1, "row": 0, "note": "slower metabolism for some", "colour": "a3"},
             {"label": "Kidneys", "col": 2, "row": 0, "note": "digoxin, DOACs, morphine metabolites build up", "colour": "a4"},
             {"label": "Sensitivity", "col": 3, "row": 0, "note": "sedatives, anticholinergics: confusion, falls", "colour": "bad"},
             {"label": "Start low, go slow", "col": 0, "row": 1, "cs": 4, "colour": "good"}])

B.mk("u15-06", "nurs-seven-steps", "process", "The 7 steps of a medication review",
     "From the Scottish polypharmacy guidance: start with what matters to the person, and end by checking they are willing and able to take what remains.",
     "A chain of seven steps: aims (what matters to the person); need (essential medicines); effectiveness; safety; cost-effectiveness; adherence; patient-centred (is the person willing and able?).",
     ["Aims.", "Need.", "Effectiveness.", "Safety.", "Cost-effectiveness.", "Adherence.", "Patient-centred."],
     terms=["7 steps", "aims", "need", "effectiveness", "safety", "cost-effectiveness", "adherence"],
     kind="chain",
     steps=[{"label": "Aims", "note": "what matters"}, {"label": "Need", "note": "essential?"}, {"label": "Effective?"}, {"label": "Safe?"},
            {"label": "Cost-effective?"}, {"label": "Adherence", "note": "able to take it?"}, {"label": "Person-centred", "note": "agreed plan"}])

B.mk("u15-06", "nurs-deprescribing", "process", "Deprescribing safely",
     "Stopping several medicines at once makes it impossible to tell what caused a problem. Some medicines must be reduced gradually.",
     "A chain: review with STOPP/START and anticholinergic burden; discuss with the person and family (goals, life expectancy, burden); stop one medicine at a time; reduce gradually where needed (benzodiazepines, antidepressants, beta-blockers); monitor for withdrawal or returning symptoms.",
     ["STOPP/START criteria.", "Anticholinergic burden.", "Discuss with the person and family.", "Stop one medicine at a time.", "Benzodiazepines, antidepressants and beta-blockers need gradual reduction.", "Monitor for withdrawal or return of symptoms."],
     terms=["STOPP/START", "Anticholinergic burden", "Deprescribing", "one medicine at a time", "gradual reduction", "withdrawal"],
     kind="chain",
     steps=[{"label": "Review", "note": "STOPP/START, anticholinergic burden"}, {"label": "Discuss", "note": "goals, burden"},
            {"label": "One at a time"}, {"label": "Taper if needed", "note": "benzodiazepines, antidepressants, beta-blockers"},
            {"label": "Monitor", "note": "withdrawal, returning symptoms"}])

B.mk("u15-07", "nurs-iad-vs-pressure", "blocks", "Incontinence-associated dermatitis or pressure damage?",
     "They need different prevention, so tell them apart: moisture damage is diffuse and superficial, pressure damage sits over a bony prominence.",
     "Two columns. Incontinence-associated dermatitis: diffuse, shiny and red, in skin folds and areas in contact with moisture; prevent with prompt cleansing and barrier products. Pressure damage: over bony prominences, localised; prevent with repositioning and pressure relief.",
     ["Incontinence-associated dermatitis: usually diffuse, shiny and red, in skin folds and moist areas.", "Different from pressure damage."],
     terms=["Incontinence-associated dermatitis", "diffuse", "shiny and red", "skin folds", "pressure damage"],
     cols=2, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Incontinence-associated dermatitis", "col": 0, "row": 0, "note": "diffuse, shiny, red; skin folds and moist areas; cleanse promptly, barrier products", "colour": "a4"},
             {"label": "Pressure damage", "col": 1, "row": 0, "note": "localised over bony prominences; reposition, relieve pressure", "colour": "a5"}])

B.mk("u15-07", "nurs-constipation-effects", "radial", "What constipation causes in older people",
     "Constipation is common and causes more than discomfort. Check bowels whenever an older person becomes confused or incontinent.",
     "Constipation in the centre with four effects: discomfort; delirium; overflow faecal incontinence; urinary retention.",
     ["Discomfort.", "Delirium.", "Overflow faecal incontinence.", "Urinary retention.", "Prevent: fluids, fibre, activity, routine, privacy, position, medicine review."],
     terms=["Constipation", "discomfort", "delirium", "overflow faecal incontinence", "urinary retention"],
     count=5, inward=False, centre={"label": "Constipation", "note": "prevent: fluids, fibre, activity, routine"},
     arms=[{"label": "Discomfort", "dir": "top"}, {"label": "Delirium", "dir": "right"},
           {"label": "Overflow incontinence", "note": "faecal", "dir": "bottom"}, {"label": "Urinary retention", "dir": "left"}])

B.mk("u15-08", "nurs-food-first", "layers", "Nutritional support: food first",
     "Start with ordinary food made richer. Supplements come in when food first isn't enough, and every step needs accurate charts that are acted on.",
     "Three steps: food first (fortify food with energy and protein); small, frequent meals, snacks and nourishing drinks; oral nutritional supplements as prescribed when food first isn't enough.",
     ["Food first: fortifying food.", "Small frequent meals, snacks and nourishing drinks.", "Oral nutritional supplements when food first isn't enough."],
     terms=["Food first", "fortifying food", "small frequent meals", "nourishing drinks", "Oral nutritional supplements"],
     shape="stack", count=3, expect=["Food first", "Little and often", "Supplements"], arrowLabel="step up if intake is still low",
     items=[{"label": "Food first", "detail": "fortify with energy and protein", "colour": "good"},
            {"label": "Little and often", "detail": "small meals, snacks, nourishing drinks", "colour": "a3"},
            {"label": "Supplements", "detail": "oral nutritional supplements, as prescribed", "colour": "a1"}])

B.mk("u15-08", "nurs-mealtime-support", "radial", "Mealtime support",
     "Help with eating is basic care, given with dignity. A red tray or similar flags people who need help.",
     "Eating well in the centre with six supports: protected mealtimes; sitting upright; hand hygiene; food within reach and packaging opened; adapted cutlery; help to eat with dignity, flagged by a red tray or similar.",
     ["Protected mealtimes.", "Sitting upright.", "Hand hygiene.", "Food within reach, help opening packaging.", "Adapted cutlery.", "Assistance with eating with dignity; red tray."],
     terms=["Mealtime support", "protected mealtimes", "sitting upright", "hand hygiene", "within reach", "adapted cutlery", "red tray"],
     count=7, centre={"label": "Eating well", "note": "with dignity"},
     arms=[{"label": "Protected mealtimes", "dir": 0}, {"label": "Upright", "dir": 60}, {"label": "Hand hygiene", "dir": 120},
           {"label": "Within reach", "note": "packaging opened", "dir": 180}, {"label": "Adapted cutlery", "dir": 240},
           {"label": "Help to eat", "note": "red tray flags need", "dir": 300}])

B.mk("u15-10", "nurs-mobility-support", "blocks", "Keeping older people moving in hospital",
     "Bed rest causes rapid deconditioning. Get up, get dressed, get moving, and do with, not for.",
     "Six boxes: get up and dressed (End PJ paralysis); sit out for meals; walking aids of the right type and height, within reach; well-fitting footwear with backs and non-slip soles, not socks; chairs at the right height and clear paths to the toilet; do with, not for.",
     ["End PJ paralysis: get up, get dressed, get moving.", "Sit out for meals and walk regularly.", "Walking aids: correct type and height, within reach.", "Footwear: non-slip soles; avoid socks.", "Chairs at the right height, clear pathways.", "Doing with, not for."],
     terms=["End PJ paralysis", "sitting out for meals", "Walking aids", "Footwear", "non-slip soles", "clear pathways", "doing with, not for"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Up and dressed", "col": 0, "row": 0, "note": "End PJ paralysis", "colour": "good"},
             {"label": "Sit out, walk", "col": 1, "row": 0, "note": "meals in a chair; walk regularly", "colour": "good"},
             {"label": "Walking aid", "col": 2, "row": 0, "note": "right type and height, within reach", "colour": "a1"},
             {"label": "Footwear", "col": 0, "row": 1, "note": "backs, non-slip soles; not socks", "colour": "a3"},
             {"label": "Environment", "col": 1, "row": 1, "note": "right chair height, clear path to toilet", "colour": "a4"},
             {"label": "Do with, not for", "col": 2, "row": 1, "note": "as much as they safely can", "colour": "a5"}])

B.mk("u15-11", "nurs-intermediate-care", "blocks", "Types of intermediate care",
     "Short-term, time-limited services to help people recover, avoid admission or get home sooner. Delays waiting for them cause deconditioning.",
     "Four boxes: bed-based (community hospitals, rehabilitation units, care home beds); home-based (therapy and nursing at home); reablement (relearning daily living skills, often free for up to six weeks); crisis response (urgent support to prevent admission).",
     ["Bed-based.", "Home-based.", "Reablement, often free for up to six weeks in England.", "Crisis response."],
     terms=["Intermediate care", "Bed-based", "Home-based", "Reablement", "six weeks", "Crisis response"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Bed-based", "col": 0, "row": 0, "note": "community hospital, rehab unit, care home bed", "colour": "a1"},
             {"label": "Home-based", "col": 1, "row": 0, "note": "therapy and nursing at home", "colour": "a3"},
             {"label": "Reablement", "col": 2, "row": 0, "note": "relearn daily skills; often free up to 6 weeks", "colour": "good"},
             {"label": "Crisis response", "col": 3, "row": 0, "note": "urgent help to prevent admission", "colour": "a4"}])

B.mk("u15-11", "nurs-rehab-goals", "process", "Goal-focused rehabilitation",
     "Goals are the person's own, in their words: make a cup of tea, walk to the post box, manage the stairs to bed. Dementia and delirium don't rule rehabilitation out.",
     "A cycle: agree goals with the person; assess function; MDT interventions, with family involvement and equipment; track progress; address pain, fatigue, low mood and fear of falling; review goals.",
     ["Agree goals with the person.", "Functional assessments; track progress.", "Multidisciplinary team.", "Involve families and carers.", "Address pain, fatigue, low mood and fear of falling."],
     terms=["Agree goals", "functional assessments", "track progress", "Multidisciplinary team", "families and carers", "fear of falling"],
     kind="cycle",
     steps=[{"label": "Agree goals", "note": "\"walk to the post box\""}, {"label": "Assess function"},
            {"label": "MDT therapy", "note": "family, equipment"}, {"label": "Track progress"},
            {"label": "Remove barriers", "note": "pain, fatigue, mood, fear"}])

B.mk("u15-12", "nurs-care-home-types", "blocks", "Residential and nursing homes",
     "Residential homes have no registered nurses on site: residents' nursing comes from community teams.",
     "Two boxes. Residential care home: personal care and support, no on-site registered nurses; nursing from community teams. Nursing home: 24-hour registered nursing care. Beneath, the regulators: CQC (England), Care Inspectorate (Scotland), Care Inspectorate Wales, RQIA (Northern Ireland).",
     ["Residential care homes: no on-site registered nurses.", "Nursing homes: 24-hour registered nursing.", "Regulated by the CQC, Care Inspectorate, Care Inspectorate Wales and RQIA."],
     terms=["Residential care homes", "Nursing homes", "24-hour registered nursing", "Care Quality Commission", "Care Inspectorate", "Regulation and Quality Improvement Authority"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Residential home", "col": 0, "row": 0, "cs": 2, "note": "personal care; nursing from community teams", "colour": "a1"},
             {"label": "Nursing home", "col": 2, "row": 0, "cs": 2, "note": "24-hour registered nursing on site", "colour": "a5"},
             {"label": "CQC", "col": 0, "row": 1, "note": "England", "colour": "muted"}, {"label": "Care Inspectorate", "col": 1, "row": 1, "note": "Scotland", "colour": "muted"},
             {"label": "CIW", "col": 2, "row": 1, "note": "Wales", "colour": "muted"}, {"label": "RQIA", "col": 3, "row": 1, "note": "Northern Ireland", "colour": "muted"}])

B.mk("u15-12", "nurs-ehch", "radial", "Enhanced Health in Care Homes",
     "NHS support brought to the home, so residents get proactive care rather than waiting for a crisis and a hospital admission.",
     "Enhanced Health in Care Homes in the centre with five elements: an aligned GP practice; weekly multidisciplinary home rounds; medication reviews; personalised care plans and advance care planning; tools such as RESTORE2 to recognise deterioration.",
     ["Aligned GP practices.", "Weekly multidisciplinary home rounds.", "Medication reviews.", "Personalised care plans.", "RESTORE2 to recognise and escalate deterioration."],
     terms=["Enhanced Health in Care Homes", "aligned GP practices", "home rounds", "medication reviews", "personalised care plans", "RESTORE2"],
     count=6, centre={"label": "Enhanced Health in Care Homes"},
     arms=[{"label": "Aligned GP practice", "dir": 0}, {"label": "Weekly home round", "note": "multidisciplinary", "dir": 72},
           {"label": "Medication reviews", "dir": 144}, {"label": "Care plans", "note": "and advance care planning", "dir": 216},
           {"label": "RESTORE2", "note": "spot deterioration", "dir": 288}])

B.mk("u15-13", "nurs-older-abuse-indicators", "blocks", "Indicators of abuse in older people",
     "About 1 in 6 people aged 60 and over experience abuse each year in community settings, much of it hidden. People with dementia must still be listened to.",
     "Five groups. Physical: unexplained injuries, unusual bruises, weight loss, dehydration, poor hygiene. Emotional: fear, withdrawal, anxiety around a person. Financial: sudden changes, missing possessions, unpaid bills. Carer behaviour: refusing access, speaking for the person. Care settings: rigid routines, overuse of sedation or restraint.",
     ["Unexplained injuries, bruises, weight loss, dehydration, poor hygiene.", "Fear, withdrawal, anxiety around a particular person.", "Sudden changes in finances, missing possessions, unpaid bills.", "Carers who refuse access or speak for the person.", "In care settings: rigid routines, overuse of sedation or restraint."],
     terms=["1 in 6", "Unexplained injuries", "Fear, withdrawal", "Sudden changes in finances", "refuse access", "rigid routines", "sedation or restraint"],
     cols=3, rows=2, cover=False, rowH=96,
     blocks=[{"label": "Physical", "col": 0, "row": 0, "note": "unexplained injuries, weight loss, dehydration, poor hygiene", "colour": "bad"},
             {"label": "Emotional", "col": 1, "row": 0, "note": "fear, withdrawal around a person", "colour": "a5"},
             {"label": "Financial", "col": 2, "row": 0, "note": "sudden changes, missing items, unpaid bills, scams", "colour": "a4"},
             {"label": "Carer behaviour", "col": 0, "row": 1, "note": "refuses access, speaks for the person", "colour": "a1"},
             {"label": "Care settings", "col": 1, "row": 1, "note": "rigid routines, sedation, restraint", "colour": "a3"},
             {"label": "Carer strain", "col": 2, "row": 1, "note": "a risk factor: support carers", "colour": "muted"}])

B.mk("u15-16", "nurs-antiemetic-choice", "blocks", "Choosing an anti-emetic by cause",
     "Match the drug to the likely cause, following palliative care guidelines, and treat reversible causes such as constipation and hypercalcaemia.",
     "Three columns, each a cause and a usual choice. Chemical or metabolic (medicines, kidney failure, hypercalcaemia): haloperidol. Gastric stasis: metoclopramide, unless there is complete bowel obstruction. Raised intracranial pressure or vestibular: cyclizine.",
     ["Chemical or metabolic: often haloperidol.", "Gastric stasis: often metoclopramide, unless complete bowel obstruction.", "Raised intracranial pressure or vestibular: often cyclizine."],
     terms=["Chemical or metabolic", "haloperidol", "Gastric stasis", "metoclopramide", "complete bowel obstruction", "Raised intracranial pressure", "cyclizine"],
     cols=3, rows=2, cover=True, rowH=84, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "Chemical, metabolic", "col": 0, "row": 0, "note": "medicines, kidney failure, hypercalcaemia", "colour": "a1"},
             {"label": "Gastric stasis", "col": 1, "row": 0, "note": "slow emptying", "colour": "a3"},
             {"label": "ICP, vestibular", "col": 2, "row": 0, "note": "raised pressure, balance", "colour": "a5"},
             {"label": "Haloperidol", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Metoclopramide", "col": 1, "row": 1, "note": "not if completely obstructed", "colour": "a3"},
             {"label": "Cyclizine", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u15-16", "nurs-breathlessness", "blocks", "Managing breathlessness at the end of life",
     "Oxygen only helps if the person is hypoxic. A fan, positioning and prescribed low-dose opioids often help more.",
     "Non-drug measures across the top: positioning, a handheld fan, breathing techniques and pacing, calm reassurance. Below: treat causes where appropriate (effusions, infection, anaemia); low-dose opioids as prescribed; oxygen only if hypoxic.",
     ["Positioning, handheld fan, breathing techniques, pacing, reassurance.", "Treat causes such as effusions, infection, anaemia.", "Low-dose opioids, as prescribed.", "Oxygen only helps if the person is hypoxic."],
     terms=["Positioning", "handheld fan", "breathing techniques", "pacing", "Low-dose opioids", "hypoxic", "Anxiety"],
     cols=4, rows=2, cover=True, rowH=84,
     blocks=[{"label": "Positioning", "col": 0, "row": 0, "colour": "good"}, {"label": "Handheld fan", "col": 1, "row": 0, "colour": "good"},
             {"label": "Breathing, pacing", "col": 2, "row": 0, "colour": "good"}, {"label": "Calm reassurance", "col": 3, "row": 0, "note": "anxiety worsens it", "colour": "good"},
             {"label": "Treat causes", "col": 0, "row": 1, "note": "effusion, infection, anaemia", "colour": "a1"},
             {"label": "Low-dose opioids", "col": 1, "row": 1, "cs": 2, "note": "reduce the sensation, as prescribed", "colour": "a5"},
             {"label": "Oxygen", "col": 3, "row": 1, "note": "only if hypoxic", "colour": "a4"}])

B.mk("u15-21", "nurs-family-meeting", "process", "Running a family meeting",
     "Check first who the person wants to receive information. Focus disagreements back on the person's wishes and best interests.",
     "A chain: plan and agree the goals; include the right people, with the person's consent; give clear information; allow questions; agree a plan; record it.",
     ["Plan, agree goals, include the right people.", "Give clear information.", "Allow questions.", "Agree a plan and record it."],
     terms=["Family meetings", "agree goals", "right people", "clear information", "questions", "record it"],
     kind="chain",
     steps=[{"label": "Plan", "note": "agree the goals"}, {"label": "Right people", "note": "with consent"},
            {"label": "Clear information"}, {"label": "Questions"}, {"label": "Agree a plan"}, {"label": "Record it"}])

B.mk("u15-21", "nurs-carer-support", "blocks", "Supporting carers",
     "Many carers are older or unwell themselves, and some are young carers. Anticipatory grief, guilt and exhaustion are common: normalise and support them.",
     "Four boxes: information and involvement (with consent, updated when things change); practical help (carer's assessment, respite, equipment, out-of-hours numbers); financial (Attendance Allowance, Carer's Allowance, fast-track at end of life); emotional (anticipatory grief, guilt, bereavement support).",
     ["Information and involvement.", "Carer's assessments and respite.", "Attendance Allowance and Carer's Allowance; fast-track processes at the end of life.", "Anticipatory grief; bereavement support."],
     terms=["Carer's assessments", "respite", "Attendance Allowance", "Carer's Allowance", "Anticipatory grief", "young carers"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Information", "col": 0, "row": 0, "note": "with consent; updates when things change", "colour": "a1"},
             {"label": "Practical help", "col": 1, "row": 0, "note": "carer's assessment, respite, equipment, out-of-hours", "colour": "a3"},
             {"label": "Money", "col": 0, "row": 1, "note": "Attendance Allowance, Carer's Allowance, fast-track", "colour": "a4"},
             {"label": "Emotional", "col": 1, "row": 1, "note": "anticipatory grief, guilt; bereavement support", "colour": "a5"}])

B.reuse("u15-01", "nurs-older-age-changes", "How the body changes with age")
B.reuse("u15-06", "nurs-prescribing-cascade", "The prescribing cascade")
B.reuse("u15-07", "nurs-incontinence-types", "Types of urinary incontinence")
B.reuse("u15-07", "nurs-continence-pathway", "A continence assessment")
B.reuse("u15-08", "nurs-must-steps", "MUST screening")
B.reuse("u15-10", "nurs-bed-rest-harms", "What bed rest does")
B.reuse("u15-11", "nurs-rehab-pathways", "Rehabilitation pathways")
B.reuse("u15-13", "nurs-adult-abuse-types", "Types of adult abuse")
B.reuse("u15-13", "nurs-safeguarding-response", "Responding to a safeguarding concern")
B.reuse("u15-16", "nurs-anticipatory-medicines", "Anticipatory medicines")
B.reuse("u15-21", "nurs-bereavement-support", "Bereavement support")

B.save()
