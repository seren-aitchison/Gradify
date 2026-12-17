"""Nursing u07: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u07")
B.reuse("u07-01", "nurs-nursing-process", "The nursing process")
B.reuse("u07-07", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u07-24", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u07-25", "nurs-sbar", "SBAR: escalating clearly")
B.reuse("u07-23", "nurs-abcde", "The ABCDE approach")
B.mk("u07-05", "nurs-smart-goals", "blocks", "SMART goals",
     "A goal is an outcome for the person, not a task for the nurse. Writing it so it is specific, measurable, achievable, relevant and time-bound means everyone can tell at evaluation whether it was met.",
     "Five boxes, one for each letter of SMART, each with a short test and an example: specific, measurable, achievable, relevant and time-bound.",
     ["Specific: clear about what will change, such as walking to the bathroom rather than improving mobility.", "Measurable: you can observe or measure it, such as distance, a pain score, weight or frequency.",
      "Achievable: realistic for this person, given their condition and resources.", "Relevant: it matters to the person and addresses the problem.", "Time-bound: it has a date or timeframe for review."],
     terms=["Specific", "Measurable", "Achievable", "Relevant", "Time-bound", "pain score", "outcomes for the person"],
     cols=5, rows=1, cover=True, rowH=130, expect=["Specific", "Measurable", "Achievable", "Relevant", "Time-bound"],
     blocks=[{"label": "Specific", "col": 0, "row": 0, "note": "\"walk to the bathroom\", not \"improve mobility\"", "colour": "a1"},
             {"label": "Measurable", "col": 1, "row": 0, "note": "distance, pain score, weight, frequency", "colour": "a5"},
             {"label": "Achievable", "col": 2, "row": 0, "note": "realistic for this person and their resources", "colour": "a4"},
             {"label": "Relevant", "col": 3, "row": 0, "note": "matters to the person; addresses the problem", "colour": "a3"},
             {"label": "Time-bound", "col": 4, "row": 0, "note": "a date or timeframe for review", "colour": "a2"}])

B.mk("u07-15", "nurs-prevention-levels", "layers", "Levels of prevention",
     "Each level acts at a later point in the course of disease: stopping it starting, finding it early, then limiting its impact. Quaternary prevention protects people from unnecessary or harmful intervention.",
     "Four stacked layers from primary to quaternary prevention, each with examples: vaccination and smoking cessation; screening and blood pressure checks; rehabilitation and diabetic foot care; avoiding unnecessary intervention.",
     ["Primary: preventing disease before it occurs, such as vaccination, smoking cessation, a healthy diet and hand hygiene.", "Secondary: detecting disease early to treat it before it causes harm, such as screening programmes, blood pressure checks and NHS Health Checks.",
      "Tertiary: reducing the impact of established disease, such as rehabilitation, diabetic foot care and cardiac rehabilitation.", "Quaternary (in some frameworks): protecting people from unnecessary or harmful medical intervention."],
     terms=["Primary", "Secondary", "Tertiary", "quaternary", "vaccination", "smoking cessation", "screening programmes", "NHS Health Checks", "rehabilitation", "diabetic foot care"],
     shape="stack", count=4, expect=["Primary", "Secondary", "Tertiary", "Quaternary"], arrowLabel="later in the course of disease",
     items=[{"label": "Primary", "detail": "stop disease starting: vaccination, smoking cessation, hand hygiene", "colour": "good"},
            {"label": "Secondary", "detail": "find it early: screening, blood pressure checks, NHS Health Checks", "colour": "a1"},
            {"label": "Tertiary", "detail": "limit its impact: rehabilitation, diabetic foot care", "colour": "a5"},
            {"label": "Quaternary", "detail": "protect from unnecessary or harmful intervention", "colour": "a3"}])

B.mk("u07-02", "nurs-assessment-data", "blocks", "Where assessment data comes from",
     "Assessment combines two kinds of data from two kinds of source. What the person says and what you measure check each other, and secondary sources fill gaps but should be confirmed with the person where possible.",
     "A two-by-two grid. Columns: subjective data (what the person tells you) and objective data (what you observe or measure). Rows: primary source, the person themselves, and secondary sources such as family, records and other professionals. Each cell has an example.",
     ["Subjective, primary: the person describes their pain or breathlessness.", "Objective, primary: you measure their observations, weight or wound size.",
      "Subjective, secondary: a family member reports the person has been more confused.", "Objective, secondary: blood results or a previous admission's records.",
      "Confirm secondary information with the person, with consent, where possible."],
     terms=["Subjective data", "Objective data", "Primary source", "Secondary sources", "family and carers", "records", "blood results", "weight"],
     cols=3, rows=3, cover=False, rowH=96, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Subjective", "col": 1, "row": 0, "note": "what the person tells you", "colour": "a1"},
             {"label": "Objective", "col": 2, "row": 0, "note": "what you observe or measure", "colour": "a4"},
             {"label": "Primary", "col": 0, "row": 1, "note": "the person", "colour": "a5"},
             {"label": "\"It hurts when I breathe in\"", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Respiratory rate 24, SpO₂ 93%", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Secondary", "col": 0, "row": 2, "note": "family, records, other professionals", "colour": "a3"},
             {"label": "Daughter: \"more confused since Monday\"", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Blood results; last discharge letter", "col": 2, "row": 2, "colour": "a4"}])

B.mk("u07-03", "nurs-problem-statement", "process", "Building a nursing problem statement",
     "A useful problem statement has three parts, so the next nurse knows what the problem is, why it is happening and how you know. The cause points to the interventions; the evidence gives a baseline for evaluation.",
     "Three linked boxes building one statement: the problem (risk of pressure damage to sacrum and heels), related to its cause (reduced mobility and incontinence), evidenced by (Waterlow score 18, unable to reposition independently).",
     ["Problem: risk of pressure damage to sacrum and heels.", "Related to: reduced mobility and incontinence.", "Evidenced by: Waterlow score 18; unable to reposition independently.",
      "Write the person's response, not a medical diagnosis: \"breathlessness limiting washing\", not \"COPD\"."],
     terms=["problem", "cause or related factors", "evidence", "Waterlow score 18", "reduced mobility and incontinence", "medical diagnosis"],
     kind="chain", expect=["Problem", "Related to", "Evidenced by"],
     steps=[{"label": "Problem", "note": "risk of pressure damage to sacrum and heels"},
            {"label": "Related to", "note": "reduced mobility and incontinence"},
            {"label": "Evidenced by", "note": "Waterlow 18; can't reposition alone"}])

B.mk("u07-03", "nurs-problem-priority", "layers", "Prioritising nursing problems",
     "Problems that threaten life come first, then those that could quickly become serious. Below that, the person's own priorities carry real weight in deciding the order.",
     "A pyramid of three levels, top to bottom: life-threatening problems (airway, breathing, circulation); problems that could quickly become serious; then comfort, function and wellbeing, ordered with the person's own priorities.",
     ["First: life-threatening problems: airway, breathing, circulation.", "Then: problems that could quickly become serious, such as a high risk of falls or pressure damage.",
      "Then: comfort, function and wellbeing: here the person's own priorities can change the order."],
     terms=["Life-threatening", "airway, breathing, circulation", "quickly become serious", "comfort, function and wellbeing", "person's own priorities"],
     shape="pyramid", count=3, expect=["Life-threatening", "Could quickly become serious", "Comfort, function, wellbeing"],
     items=[{"label": "Life-threatening", "detail": "airway, breathing, circulation", "colour": "bad"},
            {"label": "Could quickly become serious", "detail": "such as high falls or pressure risk", "colour": "a2"},
            {"label": "Comfort, function, wellbeing", "detail": "ordered with the person's priorities", "colour": "a4"}])

B.mk("u07-04", "nurs-care-plan-parts", "process", "The parts of a care plan",
     "Each part depends on the one before: the goal answers the problem, the interventions serve the goal, the rationale justifies them, and evaluation checks whether they worked.",
     "A chain of five boxes: problem or need, with cause and evidence; goal, an outcome for the person; interventions, what, by whom and how often; rationale, why, ideally from evidence; evaluation, when and how progress is checked.",
     ["Problem or need, with cause and evidence.", "Goal: an outcome for the person, often SMART.", "Interventions: what will be done, by whom, how often.",
      "Rationale: why each intervention is used, ideally evidence-based.", "Evaluation: when and how progress will be checked.", "Write it with the person and individualise any standard plan."],
     terms=["problem or need", "goal", "interventions", "rationale", "Evaluation", "evidence-based", "individualised"],
     kind="chain", expect=["Problem", "Goal", "Interventions", "Rationale", "Evaluation"],
     steps=[{"label": "Problem", "note": "with cause and evidence"},
            {"label": "Goal", "note": "an outcome for the person"},
            {"label": "Interventions", "note": "what, by whom, how often"},
            {"label": "Rationale", "note": "why: ideally evidence"},
            {"label": "Evaluation", "note": "when and how checked"}])

B.mk("u07-06", "nurs-intervention-types", "blocks", "Three types of nursing intervention",
     "The types differ in who decides, not in who is accountable: a nurse giving a prescribed medicine is still accountable for checking and giving it safely.",
     "Three columns. Independent: the nurse decides, such as repositioning, mouth care or health education. Interdependent: with other professionals, such as a mobility plan with physiotherapy. Dependent: needs a prescription or instruction, such as giving a prescribed medicine, with the nurse still accountable.",
     ["Independent: nurses decide and act within their scope: repositioning, mouth care, health education, emotional support.",
      "Interdependent: with other professionals: a mobility plan with physiotherapy, a nutrition plan with a dietitian.",
      "Dependent: needs a prescription or instruction: giving a prescribed medicine. The nurse remains accountable for how it is done."],
     terms=["Independent", "Interdependent", "Dependent", "repositioning", "mouth care", "physiotherapy", "dietitian", "prescribed medicine", "accountable"],
     cols=3, rows=1, cover=True, rowH=110, expect=["Independent", "Interdependent", "Dependent"],
     blocks=[{"label": "Independent", "col": 0, "row": 0, "note": "nurse decides: repositioning, mouth care, health education", "colour": "a4"},
             {"label": "Interdependent", "col": 1, "row": 0, "note": "with others: mobility plan with physiotherapy, nutrition with a dietitian", "colour": "a1"},
             {"label": "Dependent", "col": 2, "row": 0, "note": "needs a prescription: giving a medicine; nurse still accountable", "colour": "a2"}])

B.mk("u07-08", "nurs-evaluation-outcomes", "blocks", "What an evaluation leads to",
     "Every evaluation ends in a decision. A goal not met is a question to answer, not a failure to record: something in the assessment, goal or intervention needs to change.",
     "Three boxes. Goal met: stop the intervention or set a new goal. Partly met: continue, perhaps adjusting the intervention or timeframe. Not met: find out why: incomplete assessment, unrealistic goal, wrong intervention, not carried out, or a changed situation. A bar beneath: escalate any deterioration found.",
     ["Met: stop the intervention or set a new goal.", "Partly met: continue, adjusting the intervention or timeframe.",
      "Not met: ask why: assessment incomplete, goal unrealistic, intervention wrong or not done, or the situation changed.", "Any deterioration found is escalated, not just recorded."],
     terms=["Goal met", "Partly met", "Not met", "deterioration", "escalated", "unrealistic", "timeframe"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Met", "col": 0, "row": 0, "note": "stop, or set a new goal", "colour": "good"},
             {"label": "Partly met", "col": 1, "row": 0, "note": "continue; adjust intervention or timeframe", "colour": "a2"},
             {"label": "Not met", "col": 2, "row": 0, "note": "ask why: assessment, goal, intervention, or changed situation", "colour": "a3"},
             {"label": "Deterioration found: escalate, don't just record", "col": 0, "row": 1, "cs": 3, "colour": "bad"}])

B.mk("u07-09", "nurs-person-centred-principles", "radial", "Four principles of person-centred care",
     "The Health Foundation's four principles describe care built around the person, who is the expert in their own life.",
     "The person in the centre, with four principles around them: dignity, compassion and respect; coordinated care; personalised care; and enabling people to use their own strengths.",
     ["Dignity, compassion and respect.", "Coordinated care.", "Personalised care.", "Enabling: helping people recognise and develop their own strengths and abilities."],
     terms=["dignity, compassion and respect", "coordinated", "personalised", "enabling", "strengths", "expert in their own life"],
     count=5, inward=True,
     centre={"label": "The person", "note": "expert in their own life"},
     arms=[{"label": "Dignity, compassion, respect", "dir": "top"},
           {"label": "Coordinated", "note": "care fits together", "dir": "right"},
           {"label": "Personalised", "note": "fitted to them", "dir": "bottom"},
           {"label": "Enabling", "note": "builds their own strengths", "dir": "left"}])

B.mk("u07-10", "nurs-holistic-dimensions", "radial", "The dimensions of holistic care",
     "The dimensions interact: pain worsens anxiety and sleep, money worries can stop someone heating their home, and loneliness harms physical health. Helping in one often helps others.",
     "The whole person in the centre, with five dimensions around them: physical, psychological, social, spiritual and cultural, each with examples.",
     ["Physical: symptoms, function, nutrition, sleep.", "Psychological: mood, anxiety, cognition, coping.", "Social: family, carers, housing, money, isolation.",
      "Spiritual: meaning, purpose, faith, values, religious or not.", "Cultural: language, customs, diet, beliefs about illness."],
     terms=["Physical", "Psychological", "Social", "Spiritual", "Cultural", "housing", "money", "meaning", "language"],
     count=6, inward=True,
     centre={"label": "The whole person", "note": "dimensions interact"},
     arms=[{"label": "Physical", "note": "symptoms, sleep, nutrition", "dir": 0},
           {"label": "Psychological", "note": "mood, anxiety, coping", "dir": 72},
           {"label": "Social", "note": "carers, housing, money", "dir": 144},
           {"label": "Spiritual", "note": "meaning, values, faith", "dir": 216},
           {"label": "Cultural", "note": "language, diet, customs", "dir": 288}])

B.mk("u07-11", "nurs-equality-equity", "blocks", "Equality and equity",
     "People start from different places, so identical care can give unequal results. Reasonable adjustments are how services give people what they need to reach the same outcome.",
     "Two boxes compared. Equality: everyone gets the same, such as the same appointment length and standard written leaflet; people who start with more barriers still fall behind. Equity: each person gets what they need, such as a longer appointment, a quiet room, easy-read information or a BSL interpreter, so everyone can achieve good outcomes.",
     ["Equality: identical treatment: the same appointment, the same leaflet.", "Equity: adjusted treatment so everyone can achieve good outcomes.",
      "Reasonable adjustments: longer appointments, a quiet room, a familiar carer, easy-read information, BSL interpreters, flexible visiting.",
      "Equality Act 2010 and the Accessible Information Standard (England) require them."],
     terms=["Equity", "reasonable adjustments", "longer appointments", "quiet room", "easy-read", "BSL interpreters", "Equality Act 2010", "Accessible Information Standard"],
     cols=2, rows=1, cover=True, rowH=110, expect=["Equality: the same for everyone", "Equity: what each person needs"],
     blocks=[{"label": "Equality: the same for everyone", "col": 0, "row": 0, "note": "same appointment, same leaflet; people facing more barriers still fall behind", "colour": "a5"},
             {"label": "Equity: what each person needs", "col": 1, "row": 0, "note": "longer appointment, quiet room, easy-read, BSL interpreter: good outcomes for all", "colour": "good"}])

B.mk("u07-12", "nurs-three-talk", "process", "Three-talk shared decision-making",
     "Each stage needs both kinds of expertise: the professional's evidence and the person's knowledge of their own life and values. Doing nothing is always one of the options where that is reasonable.",
     "A chain of three steps: choice talk, saying there is a choice; option talk, describing options including doing nothing, with benefits and risks in absolute numbers; decision talk, exploring what matters and deciding together. Below: the BRAN questions.",
     ["Choice talk: explain that there is a choice to be made.", "Option talk: describe the options, including doing nothing, with benefits and material risks in absolute numbers.",
      "Decision talk: explore what matters to the person and decide together.", "BRAN: Benefits, Risks, Alternatives, what if I do Nothing?",
      "Check understanding with teach-back; respect a capacitous decision you disagree with."],
     terms=["Choice talk", "Option talk", "Decision talk", "doing nothing", "absolute numbers", "material risks", "BRAN", "teach-back"],
     kind="chain", end="BRAN: Benefits, Risks, Alternatives, Nothing?", expect=["Choice talk", "Option talk", "Decision talk"],
     steps=[{"label": "Choice talk", "note": "there is a choice to make"},
            {"label": "Option talk", "note": "options incl. doing nothing; risks as \"3 in 100\""},
            {"label": "Decision talk", "note": "what matters to you? decide together"}])

B.mk("u07-13", "nurs-teach-back", "process", "Chunk, check and teach-back",
     "Teach-back tests the explanation, not the person. If they can't explain it back, explain it differently and check again, before the misunderstanding causes harm at home.",
     "A cycle of four steps: give a small chunk of information; ask the person to explain or show it in their own words; clarify anything missed, explaining differently; check again. When understood, move to the next chunk and record what was taught.",
     ["Chunk: two or three key messages, in plain language; demonstrate skills.", "Ask: \"Can you tell me how you'll take this at home?\"",
      "Clarify: explain differently anything missed.", "Check again until it is right; then the next chunk.", "Record what was taught and understood."],
     terms=["chunk and check", "teach-back", "own words", "demonstrate", "plain language", "Record what was taught"],
     kind="cycle", loop=True, centre="checks your explanation, not their intelligence", expect=["Chunk", "Ask", "Clarify", "Check again"],
     steps=[{"label": "Chunk", "note": "2–3 key messages; show and do"},
            {"label": "Ask", "note": "\"tell me how you'll take it\""},
            {"label": "Clarify", "note": "explain it differently"},
            {"label": "Check again", "note": "then the next chunk"}])

B.mk("u07-14", "nurs-very-brief-advice", "process", "Very brief advice on smoking",
     "Very brief advice takes under a minute and doubles as Making Every Contact Count in practice. Offering support works better than lecturing about the harm.",
     "A chain of three steps: Ask about smoking and record it; Advise that the best way to stop is with support; Act by offering referral to a stop smoking service or treatment.",
     ["Ask: about smoking, and record the answer.", "Advise: the best way of stopping is with support and treatment.", "Act: offer referral or treatment, and respect the choice.", "It takes under a minute and is non-judgemental."],
     terms=["Very brief advice", "Ask, Advise, Act", "under a minute", "referral", "non-judgemental", "MECC"],
     kind="chain", end="under a minute; non-judgemental", expect=["Ask", "Advise", "Act"],
     steps=[{"label": "Ask", "note": "do you smoke? record it"},
            {"label": "Advise", "note": "best way to stop is with support"},
            {"label": "Act", "note": "offer referral or treatment"}])
B.reuse("u07-14", "nurs-ottawa-charter", "The Ottawa Charter's five action areas")
B.reuse("u07-14", "nurs-cycle-of-change", "Stages of change")

B.mk("u07-16", "nurs-bed-rest-harms", "radial", "What bed rest does",
     "Older people can lose muscle strength quickly in bed. Getting people up, dressed and moving prevents a cascade of complications.",
     "Prolonged bed rest in the centre, with six harms around it: deconditioning and lost muscle strength; pressure ulcers; venous thromboembolism; pneumonia; constipation; and delirium.",
     ["Deconditioning: lost muscle strength and function.", "Pressure ulcers.", "Venous thromboembolism.", "Pneumonia.", "Constipation.", "Delirium.",
      "Prevention: \"End PJ paralysis\": up, dressed and moving; \"doing with, not for\"."],
     terms=["Deconditioning", "pressure ulcers", "venous thromboembolism", "pneumonia", "constipation", "delirium", "End PJ paralysis", "doing with, not for"],
     count=7, inward=False,
     centre={"label": "Prolonged bed rest", "note": "\"End PJ paralysis\""},
     arms=[{"label": "Deconditioning", "note": "muscle strength lost", "dir": 0},
           {"label": "Pressure ulcers", "dir": 60},
           {"label": "VTE", "note": "clots in leg veins", "dir": 120},
           {"label": "Pneumonia", "dir": 180},
           {"label": "Constipation", "dir": 240},
           {"label": "Delirium", "dir": 300}])

B.mk("u07-17", "nurs-safe-discharge", "radial", "Elements of a safe discharge",
     "Discharge planning starts on admission, with an expected date reviewed daily. Each element can delay or derail discharge if it is left until the last day.",
     "A safe discharge in the centre, with six elements: ready, medically and functionally; medicines reconciled, explained and supplied; information to the GP and the person; follow-up arranged; practical arrangements; and carers involved.",
     ["Ready: medically and functionally, with the person's views heard.", "Medicines: reconciled, explained, supplied; changes sent to the GP and pharmacy.",
      "Information: a discharge letter; written warning signs and who to contact.", "Follow-up: appointments, community nursing, therapy, tests.",
      "Practical: transport, keys, heating, food, equipment working.", "Carers: involved, informed, offered a carer's assessment."],
     terms=["expected date of discharge", "Medicines", "discharge letter", "Follow-up", "transport", "keys", "Carers", "carer's assessment"],
     count=7, inward=True,
     centre={"label": "Safe discharge", "note": "planned from admission"},
     arms=[{"label": "Ready", "note": "medically and functionally", "dir": 0},
           {"label": "Medicines", "note": "reconciled, explained, supplied", "dir": 60},
           {"label": "Information", "note": "GP letter; warning signs", "dir": 120},
           {"label": "Follow-up", "note": "appointments, referrals", "dir": 180},
           {"label": "Practical", "note": "transport, keys, heating, food", "dir": 240},
           {"label": "Carers", "note": "involved; carer's assessment", "dir": 300}])
B.reuse("u07-17", "nurs-discharge-pathways", "Discharge pathways 0 to 3 (England)")

B.mk("u07-18", "nurs-continuity-types", "blocks", "Three kinds of continuity",
     "Continuity is lost most often at transitions: between shifts, wards, hospitals and services. Each kind is protected in a different way.",
     "Three columns. Relational: an ongoing relationship with the same professional, protected by a named nurse or key worker. Informational: information follows the person, protected by structured handover, good records and medicines reconciliation. Management: care is coordinated across providers, protected by a shared plan.",
     ["Relational: an ongoing relationship: a named nurse, GP or key worker.", "Informational: the person's history and preferences follow them: structured handover, records, medicines reconciliation, care passports.",
      "Management: different providers follow one coordinated plan.", "The person and carers are often the only constant across settings."],
     terms=["Relational", "Informational", "Management", "named nurse", "Structured handover", "Medicines reconciliation", "care passports"],
     cols=3, rows=1, cover=True, rowH=110, expect=["Relational", "Informational", "Management"],
     blocks=[{"label": "Relational", "col": 0, "row": 0, "note": "the same professional or small team: a named nurse or key worker", "colour": "a1"},
             {"label": "Informational", "col": 1, "row": 0, "note": "information follows the person: handover, records, reconciliation", "colour": "a4"},
             {"label": "Management", "col": 2, "row": 0, "note": "providers follow one shared, coordinated plan", "colour": "a5"}])
B.reuse("u07-19", "nurs-multimorbidity-approach", "A person-centred approach to multimorbidity")

B.mk("u07-20", "nurs-mdt", "radial", "The multidisciplinary team",
     "The person and their family are central members of the team, not recipients of its decisions. The nurse brings a 24-hour view and often coordinates.",
     "The person and family in the centre, with six groups around them: nurses and nursing associates; doctors; allied health professionals; pharmacists; healthcare assistants; and social workers, psychologists and chaplains.",
     ["Nurses and nursing associates: continuous assessment, care, coordination, advocacy.", "Doctors: diagnosis and medical treatment.",
      "Allied health professionals: physiotherapy, occupational therapy, speech and language therapy, dietetics and more.", "Pharmacists and pharmacy technicians.",
      "Healthcare assistants and support workers.", "Social workers, psychologists, chaplains and specialist nurses.", "Effective teams: shared goals, clear roles, good communication, mutual respect."],
     terms=["Nurses", "Doctors", "Allied health professionals", "Pharmacists", "Healthcare assistants", "Social workers", "family or carers", "Shared goals", "Clear roles"],
     count=7, inward=True,
     centre={"label": "Person and family", "note": "central members"},
     arms=[{"label": "Nurses", "note": "24-hour view; coordinate", "dir": 0},
           {"label": "Doctors", "note": "diagnosis, treatment", "dir": 60},
           {"label": "Allied health", "note": "physio, OT, SLT, dietitians", "dir": 120},
           {"label": "Pharmacists", "note": "medicines", "dir": 180},
           {"label": "Social care", "note": "social workers, psychology, chaplains", "dir": 240},
           {"label": "Healthcare assistants", "note": "support workers", "dir": 300}])

B.mk("u07-21", "nurs-coordination-loop", "process", "Coordinating care",
     "Coordination isn't finished when a referral is sent: the coordinator checks it arrived, was acted on, and closes any gap.",
     "A cycle of five steps around a named coordinator: assess needs and who should be involved; arrange services, referrals and appointments; share information appropriately; monitor that actions happen; close gaps, then reassess.",
     ["Assess needs and who should be involved.", "Arrange and sequence services, referrals and appointments.", "Share information appropriately and promptly.",
      "Monitor that agreed actions happen.", "Close gaps; reassess.", "A named nurse, key worker or care coordinator is the single point of contact."],
     terms=["Assessing needs", "Arranging", "information is shared", "Monitoring", "closing gaps", "single point of contact", "care coordinator", "key worker"],
     kind="cycle", loop=True, centre="one named coordinator", expect=["Assess", "Arrange", "Share", "Monitor", "Close gaps"],
     steps=[{"label": "Assess", "note": "needs; who's involved"},
            {"label": "Arrange", "note": "referrals, appointments"},
            {"label": "Share", "note": "information, with consent"},
            {"label": "Monitor", "note": "did it happen?"},
            {"label": "Close gaps", "note": "chase; reassess"}])

B.mk("u07-22", "nurs-risk-steps", "process", "Assessing a clinical risk",
     "Tools such as NEWS2, MUST and Waterlow help with the assess step, but judgement decides the plan. Choose the least restrictive measure, and review after any change.",
     "A cycle of five steps: identify the risk; assess likelihood and severity with tools and judgement; plan proportionate, least restrictive actions; communicate and record; review regularly and after any change.",
     ["Identify the hazard: falls, pressure damage, malnutrition, self-harm, deterioration.", "Assess likelihood and severity, using tools and judgement.",
      "Plan proportionate actions; least restrictive; positive risk-taking agreed with the person.", "Communicate to the person and team; record it.", "Review regularly and after any change."],
     terms=["Identify", "Assess", "Plan", "Communicate", "Review", "likelihood and severity", "least restrictive", "Positive risk-taking", "NEWS2", "MUST", "Waterlow"],
     kind="cycle", loop=True, centre="tools support, judgement decides", expect=["Identify", "Assess", "Plan", "Communicate", "Review"],
     steps=[{"label": "Identify", "note": "falls, pressure, nutrition, deterioration"},
            {"label": "Assess", "note": "likelihood and severity"},
            {"label": "Plan", "note": "proportionate; least restrictive"},
            {"label": "Communicate", "note": "person, team, record"},
            {"label": "Review", "note": "regularly; after change"}])

B.reuse("u07-26", "nurs-advocacy-types", "Types of advocacy")
B.reuse("u07-26", "nurs-statutory-advocates", "The three statutory advocates")
B.reuse("u07-27", "nurs-five-priorities", "Priorities for care of the dying person")
B.reuse("u07-27", "nurs-anticipatory-medicines", "Anticipatory medicines")
B.reuse("u07-27", "nurs-acp-outputs", "What advance care planning can lead to")

B.save()
