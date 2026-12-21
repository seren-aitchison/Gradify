"""Health 05, sleep and stress."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u05")
CS = ("a1", "a3", "a4", "a5", "a2", "muted")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=CS):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or CS[i % 6]} for i, (l, n, c) in enumerate(items)])


def chain(lesson, id, title, caption, alt, desc, terms, steps, end, kind="chain", endColour=None):
    B.mk(lesson, id, "process", title, caption, alt, desc, terms=terms, kind=kind, end=end,
         **({"endColour": endColour} if endColour else {}),
         steps=[{"label": l, **({"note": n} if n else {})} for l, n in steps])


def radial(lesson, id, title, caption, alt, desc, terms, centre, arms, inward=True, offset=45):
    B.mk(lesson, id, "radial", title, caption, alt, desc, terms=terms, count=len(arms) + 1, inward=inward,
         centre={"label": centre}, arms=spread([{"label": l, **({"note": n} if n else {})} for l, n in arms], offset))


def stack(lesson, id, title, caption, alt, desc, terms, items, arrow):
    B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
         expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": CS[i % 6]} for i, (l, d) in enumerate(items)])


# u05-01
radial("u05-01", "hlth-sleep-functions", "What sleep is for",
       "Short sleep is linked to more infections and more accidents.",
       "Centre: sleep. Arms: restoration and growth hormone; memory consolidation; brain waste clearance; immune function; emotional regulation.",
       ["Restoration.", "Memory.", "Clearance.", "Immunity.", "Emotion."],
       ["Restoration", "Memory and learning", "glymphatic system", "Emotional regulation"],
       "Sleep", [("Restoration", "growth hormone"), ("Memory", "consolidation"), ("Waste clearance", "glymphatic"), ("Immunity", None), ("Emotion", "regulation")])

table("u05-01", "hlth-van-dongen", "Chronic short sleep (Van Dongen, 2003)",
      "People restricted to 6 hours felt only slightly sleepy.",
      "Rows: 6 hours a night for two weeks; attention as bad as one or two nights awake; felt only slightly sleepy, so they underestimated the effect.",
      ["6 h for 2 weeks.", "As bad as no sleep.", "Felt fine."],
      ["Van Dongen", "6 hours a night"],
      [("Restriction", "6 h a night, 2 weeks"), ("Attention", "Like 1–2 nights awake"), ("Felt", "Only slightly sleepy")])

radial("u05-01", "hlth-short-sleep-risks", "Long-term short sleep",
       "Drowsy driving is a major cause of road crashes.",
       "Centre: short sleep. Arms: obesity; type 2 diabetes; hypertension; cardiovascular disease; depression; accidents.",
       ["Obesity.", "Diabetes.", "Hypertension.", "CVD.", "Depression.", "Accidents."],
       ["obesity", "hypertension", "accidents"],
       "Short sleep", [("Obesity", None), ("Type 2 diabetes", None), ("Hypertension", None), ("Heart disease", None), ("Depression", None), ("Accidents", None)])

# u05-02
stack("u05-02", "hlth-sleep-stages", "Stages of sleep",
      "N2 makes up about half of adult sleep.",
      "From lightest: N1, transition; N2, spindles and K-complexes; N3, slow-wave delta sleep, hardest to wake; REM, dreams, atonia.",
      ["N1.", "N2.", "N3.", "REM."],
      ["sleep spindles", "slow-wave sleep", "REM sleep", "atonia"],
      [("N1", "light; easily woken"), ("N2", "spindles, K-complexes"), ("N3", "deep, delta waves"), ("REM", "dreams; muscles still")], "cycle")

table("u05-02", "hlth-polysomnography", "Polysomnography",
      "Stages are scored using AASM criteria.",
      "Rows: EEG, brain waves; EOG, eye movements; EMG, muscle activity; also breathing, oxygen and heart rate.",
      ["EEG.", "EOG.", "EMG.", "Others."],
      ["Polysomnography", "EEG", "EOG", "EMG"],
      [("EEG", "Brain waves"), ("EOG", "Eye movements"), ("EMG", "Muscle tone"), ("Plus", "Breathing, O₂, heart")])

table("u05-02", "hlth-night-cycles", "A typical 8-hour night",
      "Each cycle lasts about 90 minutes; 4–6 a night.",
      "Rows: early cycles, more deep N3; late cycles, more REM; between cycles, brief awakenings, normal.",
      ["Early.", "Late.", "Between."],
      ["90 minutes", "Early cycles", "later cycles"],
      [("Cycles", "~5 × 90 min"), ("Early night", "More deep N3"), ("Late night", "More REM"), ("Between cycles", "Brief waking: normal")])

# u05-03
chain("u05-03", "hlth-body-clock", "How light sets the clock",
      "Without time cues the clock runs slightly longer than 24 hours.",
      "A sequence: light reaches the eyes; suprachiasmatic nucleus resets; in darkness the pineal gland releases melatonin; biological night.",
      ["Light.", "SCN.", "Melatonin.", "Night."],
      ["suprachiasmatic nucleus", "zeitgeber", "melatonin", "pineal gland"],
      [("Light at the eyes", "main zeitgeber"), ("SCN resets", "master clock"), ("Darkness: pineal", None)], "Melatonin: biological night")

table("u05-03", "hlth-two-process", "The two-process model",
      "Borbély (1982): sleep comes easiest when S is high and C is low.",
      "Two columns. Process S: sleep pressure, builds while awake through adenosine, caffeine blocks it, falls in sleep. Process C: circadian alerting, rises by day, falls at night.",
      ["S.", "C."],
      ["Process S", "Process C", "adenosine", "Caffeine blocks adenosine receptors"],
      [("Process S", "Process C"), ("Sleep pressure", "Circadian alerting"), ("Builds awake (adenosine)", "High by day"), ("Caffeine blocks it", "Low at night")])

table("u05-03", "hlth-jet-lag", "London to New York: jet lag",
      "Light is the strongest signal to reset the clock.",
      "Rows: clock is 5 hours ahead of local time; wakes very early, sleepy in the evening; get evening light and stay up to local bedtime; adjust over several days.",
      ["5 hours.", "Early waking.", "Evening light.", "Days."],
      ["Chronotype", "zeitgeber"],
      [("Body clock", "5 h ahead of local"), ("Symptom", "Early waking, evening sleepiness"), ("Help", "Evening light, local bedtime"), ("Time", "Adjusts over days")])

# u05-04
B.mk("u05-04", "hlth-sleep-need-age", "barchart", "Recommended sleep by age",
     "US National Sleep Foundation (2015); bars show the lower end of each range.",
     "Bar chart of minimum recommended hours: newborns 14; toddlers 11; school-age 9; teenagers 8; adults 7; older adults 7.",
     ["14.", "11.", "9.", "8.", "7.", "7."],
     terms=["14–17 hours", "7–9 hours", "8–10 hours"],
     categories=["newborn", "toddler", "6–13", "14–17", "adult", "65+"], values=[14, 11, 9, 8, 7, 7], range={"y": [0, 16]}, ticks=[4, 8, 12, 16],
     axisLabels=["age", "minimum hours"], checks=[{"type": "mode", "value": "newborn", "name": "newborns need the most sleep"}])

table("u05-04", "hlth-sleep-ranges", "Sleep ranges",
      "Needs vary; a small minority genuinely need less.",
      "Rows: newborns 14 to 17 hours; toddlers 11 to 14; 6 to 13 years 9 to 11; teenagers 8 to 10; adults 7 to 9; 65 plus 7 to 8.",
      ["Ranges."],
      ["11–14 hours", "9–11 hours", "7–8 hours"],
      [("Newborn", "14–17 h"), ("Toddler", "11–14 h"), ("School-age", "9–11 h"), ("Teenager", "8–10 h"), ("Adult", "7–9 h"), ("Older adult", "7–8 h")])

radial("u05-04", "hlth-enough-sleep", "Am I getting enough?",
       "Signs of adequate sleep.",
       "Centre: enough sleep. Arms: wake without an alarm; alert all day without caffeine; no long weekend lie-ins; no unintended dozing.",
       ["Alarm.", "Alert.", "Lie-ins.", "Dozing."],
       ["without an alarm", "caffeine", "lie-ins"],
       "Enough sleep?", [("Wake without alarm", None), ("Alert without caffeine", None), ("No catch-up lie-ins", None), ("No unintended dozing", None)])

# u05-05
stack("u05-05", "hlth-safe-sleep", "Safe sleep for babies",
      "NHS advice to reduce the risk of sudden infant death.",
      "A checklist: on their back; in a clear cot; in the parents' room for the first 6 months; smoke-free.",
      ["Back.", "Clear cot.", "Same room.", "Smoke-free."],
      ["safe sleep", "sudden infant death", "first 6 months"],
      [("On their back", None), ("Clear cot", None), ("Parents' room", "first 6 months"), ("Smoke-free", None)], "every sleep")

table("u05-05", "hlth-sleep-lifespan", "Sleep across the lifespan",
      "Older people have less deep sleep and wake earlier.",
      "Rows: newborns, short periods around the clock, half active sleep; adolescents, clock shifts later; adults, work, caring and stress cut sleep; menopause, night sweats; older age, less N3, advanced phase, naps.",
      ["Newborn.", "Teen.", "Adult.", "Menopause.", "Older."],
      ["active sleep", "Adolescents", "Menopause", "advanced phase"],
      [("Newborn", "Around the clock"), ("Adolescent", "Clock shifts later"), ("Adult", "Work, caring cut sleep"), ("Menopause", "Night sweats"), ("Older age", "Less deep; earlier")])

table("u05-05", "hlth-waking-4am", "An 80-year-old waking at 4 am",
      "Earlier timing is normal with age; disorders and pain should be checked.",
      "Rows: advanced phase is normal; evening light helps delay the clock; limit long daytime naps; check pain, nocturia, medicines and sleep apnoea.",
      ["Normal.", "Evening light.", "Naps.", "Check causes."],
      ["advanced phase", "nocturia", "daytime napping"],
      [("Advanced phase", "Normal with age"), ("Evening light", "Delays clock"), ("Naps", "Keep short"), ("Check", "Pain, nocturia, apnoea")])

# u05-06
table("u05-06", "hlth-3p-model", "The 3P model of insomnia",
      "Perpetuating factors keep insomnia going after the trigger has passed.",
      "Rows: predisposing, anxious temperament, family history, female, older; precipitating, stress, illness, bereavement, shift work; perpetuating, long time awake in bed, napping, worry, alcohol.",
      ["Predisposing.", "Precipitating.", "Perpetuating."],
      ["Predisposing", "Precipitating", "Perpetuating"],
      [("Predisposing", "Temperament, age"), ("Precipitating", "Stress, illness"), ("Perpetuating", "Lying awake, napping, worry")])

stack("u05-06", "hlth-cbt-i", "What CBT-I involves",
      "First-line for chronic insomnia (NICE); digital CBT-I is an option.",
      "Components: stimulus control; sleep restriction; cognitive techniques for worry; relaxation; sleep hygiene.",
      ["Stimulus control.", "Restriction.", "Cognitive.", "Relaxation.", "Hygiene."],
      ["CBT-I", "stimulus control", "sleep restriction", "Digital CBT-I"],
      [("Stimulus control", "bed only for sleep"), ("Sleep restriction", "build sleep pressure"), ("Cognitive", "tackle worry"), ("Relaxation", None), ("Sleep hygiene", None)], "together")

table("u05-06", "hlth-chronic-insomnia", "When is insomnia chronic?",
      "About 1 in 10 adults has chronic insomnia.",
      "Rows: problem, difficulty falling or staying asleep or waking early; despite adequate opportunity; daytime effects; at least 3 nights a week for 3 months.",
      ["Problem.", "Opportunity.", "Daytime.", "3 and 3."],
      ["Insomnia", "at least 3 nights a week", "3 months"],
      [("Problem", "Falling, staying asleep"), ("Despite", "Adequate opportunity"), ("Daytime", "Fatigue, low mood"), ("Chronic", "≥3 nights/week, ≥3 months")])

# u05-07
B.mk("u05-07", "hlth-caffeine-decay", "graph", "Caffeine left after a 3 pm coffee",
     "Half-life about 5 hours: a third is still there at 11 pm.",
     "Graph of caffeine in mg against hours after a 200 mg coffee: halving every 5 hours, 100 at 5 hours, about 66 at 8 hours (11 pm), 50 at 10 hours.",
     ["Starts at 200 mg.", "100 mg at 5 hours.", "About 66 mg at 8 hours, 11 pm."],
     terms=["half-life is about 5 hours", "Caffeine"],
     range={"x": [0, 12], "y": [0, 220]}, ticks=[[2, 4, 6, 8, 10, 12], [50, 100, 150, 200]], height=[340, 320], xLabelBelow=True,
     axisLabels=["hours after 3 pm", "caffeine / mg"],
     curves=[{"expr": "200*exp(-0.1386294*x)", "colour": "a1"}],
     points=[{"x": 5, "y": 100, "label": "8 pm: 100"}, {"x": 8, "y": 66, "label": "11 pm: 66"}],
     checks=[{"type": "point", "expr": "200*exp(-0.1386294*x)", "x": 5, "y": 100, "name": "half is left after 5 hours"},
             {"type": "point", "expr": "200*exp(-0.1386294*x)", "x": 8, "y": 65.98, "name": "about 66 mg remains at 11 pm"}])

table("u05-07", "hlth-sleep-habits", "Help or limit",
      "Same wake time every day anchors the body clock.",
      "Two columns. Helps: regular wake time, morning light, wind-down, cool dark room, exercise. Limit: caffeine, alcohol, nicotine, late screens, heavy late meals.",
      ["Helps.", "Limit."],
      ["Regular schedule", "Morning light", "Alcohol", "Bright screens"],
      [("Helps", "Limit"), ("Same wake time", "Caffeine after noon"), ("Morning light", "Alcohol: fragments sleep"), ("Wind-down, dark room", "Late screens"), ("Daytime exercise", "Heavy late meals")])

table("u05-07", "hlth-hygiene-limits", "Sleep hygiene or more?",
      "Hygiene alone rarely treats chronic insomnia.",
      "Rows: occasional poor sleep, sleep hygiene; chronic insomnia, CBT-I; loud snoring, gasping, extreme sleepiness, assess for a sleep disorder.",
      ["Occasional.", "Chronic.", "Snoring."],
      ["sleep hygiene", "CBT-I is more effective", "gasping"],
      [("Occasional poor sleep", "Sleep hygiene"), ("Chronic insomnia", "CBT-I"), ("Snoring, gasping", "Assess for disorder")])

# u05-08
radial("u05-08", "hlth-shift-effects", "Effects of night work",
       "IARC (2019): night shift work is probably carcinogenic (Group 2A).",
       "Centre: night work. Arms: sleepiness and accidents, worst 3 to 6 am; obesity and diabetes; cardiovascular disease; gut and mood problems; cancer, Group 2A; family and social life.",
       ["Accidents.", "Metabolic.", "CVD.", "Gut, mood.", "Cancer.", "Social."],
       ["probably carcinogenic", "3–6 am", "Social effects"],
       "Night work", [("Accidents", "3–6 am low"), ("Obesity, diabetes", None), ("Heart disease", None), ("Gut, mood", None), ("Cancer", "Group 2A"), ("Family life", None)])

chain("u05-08", "hlth-forward-rotation", "Forward rotation",
      "Forward rotation is easier than backward because the clock runs long.",
      "A sequence: morning shifts; afternoon shifts; night shifts; rest days.",
      ["Morning.", "Afternoon.", "Night.", "Rest."],
      ["forward-rotating", "Rotation"],
      [("Mornings", None), ("Afternoons", None), ("Nights", None)], "Rest days", kind="sequence")

table("u05-08", "hlth-night-nurse", "A nurse on four nights",
      "Employers should limit consecutive nights and assess fatigue (HSE).",
      "Rows: before, nap; during, bright light, caffeine early only, short breaks; after, dark glasses home, dark quiet bedroom; employer, limit runs of nights, plan rest.",
      ["Before.", "During.", "After.", "Employer."],
      ["Napping", "dark glasses", "HSE guidance"],
      [("Before shift", "Nap"), ("During", "Bright light, early caffeine"), ("After", "Dark glasses, dark room"), ("Employer", "Limit nights, plan rest")])

# u05-09
table("u05-09", "hlth-sleep-disorders", "Sleep disorders",
      "See a GP for snoring with pauses, falling asleep driving or acting out dreams.",
      "Rows: obstructive sleep apnoea, airway collapse, snoring, CPAP; narcolepsy, sleep attacks, cataplexy, lost orexin; restless legs, urge to move, iron deficiency; circadian disorders, delayed phase in teenagers.",
      ["OSA.", "Narcolepsy.", "RLS.", "Circadian."],
      ["Obstructive sleep apnoea", "Narcolepsy", "Restless legs syndrome", "cataplexy"],
      [("Sleep apnoea", "Snoring, pauses: CPAP"), ("Narcolepsy", "Sleep attacks, cataplexy"), ("Restless legs", "Urge to move; iron"), ("Circadian", "Delayed phase in teens")])

table("u05-09", "hlth-parasomnias", "NREM or REM parasomnia",
      "Acting out dreams can be an early sign of Parkinson's disease.",
      "Two columns. NREM: from deep sleep early in the night, sleepwalking, sleep terrors, children, not remembered. REM: nightmares, REM sleep behaviour disorder, atonia lost.",
      ["NREM.", "REM."],
      ["NREM parasomnias", "REM sleep behaviour disorder", "sleepwalking"],
      [("NREM", "REM"), ("Early night, deep sleep", "Later, dreaming"), ("Sleepwalking, terrors", "Nightmares, RBD"), ("Not remembered", "Atonia lost in RBD")])

chain("u05-09", "hlth-osa-cycle", "Obstructive sleep apnoea",
      "Treated with CPAP and weight loss.",
      "A cycle: airway collapses in sleep; breathing pauses and oxygen falls; brief arousal reopens the airway; fragmented sleep, daytime sleepiness.",
      ["Collapse.", "Pause.", "Arousal.", "Sleepiness."],
      ["Obstructive sleep apnoea", "CPAP", "daytime sleepiness"],
      [("Airway collapses", None), ("Breathing pauses", "oxygen falls"), ("Brief arousal", "airway reopens")], "Daytime sleepiness", endColour="bad")

# u05-10
stack("u05-10", "hlth-gas", "Selye's general adaptation syndrome",
      "Exhaustion increases the risk of illness.",
      "In order: alarm, fight or flight; resistance, coping, resources used up; exhaustion, resources depleted.",
      ["Alarm.", "Resistance.", "Exhaustion."],
      ["Alarm", "Resistance", "Exhaustion"],
      [("Alarm", "mobilise: fight or flight"), ("Resistance", "cope; resources used"), ("Exhaustion", "depleted: illness risk")], "over time")

chain("u05-10", "hlth-transactional", "The transactional model",
      "Lazarus and Folkman (1984): stress depends on appraisal.",
      "A sequence: the event; primary appraisal, threat, challenge or irrelevant; secondary appraisal, do I have resources; threat with too few resources, stress.",
      ["Event.", "Primary.", "Secondary.", "Stress."],
      ["Primary appraisal", "Secondary appraisal", "appraisal"],
      [("Event", "e.g. an exam"), ("Primary appraisal", "threat or challenge?"), ("Secondary appraisal", "can I cope?")], "Threat + too few resources: stress", endColour="bad")

table("u05-10", "hlth-stressor-types", "Types of stressor",
      "Daily hassles may predict health problems as well as life events.",
      "Rows: life events, bereavement, divorce, moving house, Holmes and Rahe; daily hassles, minor irritations, Kanner; chronic stressors, caring, poverty, illness.",
      ["Life events.", "Hassles.", "Chronic."],
      ["Life events", "Daily hassles", "Chronic stressors"],
      [("Life events", "Bereavement, divorce"), ("Daily hassles", "Minor irritations"), ("Chronic stressors", "Caring, poverty")])

# u05-11
chain("u05-11", "hlth-sam", "The SAM pathway",
      "Within seconds: fight or flight.",
      "A sequence: hypothalamus; sympathetic nervous system; adrenal medulla; adrenaline and noradrenaline, faster heart, glucose released, blood to muscles.",
      ["Hypothalamus.", "Sympathetic.", "Medulla.", "Adrenaline."],
      ["sympathetic nervous system", "adrenal medulla", "adrenaline"],
      [("Hypothalamus", None), ("Sympathetic nerves", None), ("Adrenal medulla", None)], "Adrenaline: fight or flight")

chain("u05-11", "hlth-hpa", "The HPA axis",
      "Rising cortisol inhibits CRH and ACTH: negative feedback.",
      "A sequence: hypothalamus releases CRH; pituitary releases ACTH; adrenal cortex releases cortisol; cortisol raises glucose and suppresses inflammation; feedback switches it off.",
      ["CRH.", "ACTH.", "Cortisol.", "Effects."],
      ["CRH", "ACTH", "adrenal cortex", "cortisol"],
      [("Hypothalamus: CRH", None), ("Pituitary: ACTH", None), ("Adrenal cortex: cortisol", None)], "Glucose up; feedback switches off")

table("u05-11", "hlth-sam-vs-hpa", "Fast and slow responses",
      "A job interview triggers both.",
      "Two columns. SAM: seconds, adrenaline, heart and breathing up. HPA: minutes to hours, cortisol, glucose up, immune suppression.",
      ["SAM.", "HPA."],
      ["SAM pathway", "HPA axis", "cortisol"],
      [("SAM", "HPA"), ("Seconds", "Minutes–hours"), ("Adrenaline", "Cortisol"), ("Heart, breathing up", "Glucose up, immunity down")])

# u05-12
radial("u05-12", "hlth-allostatic-load", "Allostatic load",
       "McEwen (1998): wear and tear from repeated stress responses.",
       "Centre: allostatic load. Arms: raised blood pressure; inflammation; insulin resistance; disturbed sleep.",
       ["BP.", "Inflammation.", "Insulin resistance.", "Sleep."],
       ["Allostatic load", "inflammation", "insulin resistance"],
       "Allostatic load", [("Raised BP", None), ("Inflammation", None), ("Insulin resistance", None), ("Poor sleep", None)])

table("u05-12", "hlth-kiecolt-glaser", "Carers and wound healing",
      "Kiecolt-Glaser et al. (1995).",
      "Rows: carers of people with dementia vs controls; standard small wound; carers healed more slowly; chronic stress impairs immunity.",
      ["Groups.", "Wound.", "Result.", "Meaning."],
      ["Kiecolt-Glaser", "wound healing"],
      [("Groups", "Dementia carers vs controls"), ("Test", "Standard small wound"), ("Result", "Carers healed slower"), ("Meaning", "Stress slows immunity")])

table("u05-12", "hlth-demand-control", "Karasek's demand–control model",
      "Whitehall II: low job control linked to higher heart disease risk.",
      "A two by two: high demand, low control, high strain; high demand, high control, active; low demand, low control, passive; low demand, high control, low strain.",
      ["High strain.", "Active.", "Passive.", "Low strain."],
      ["demand–control model", "job control", "Whitehall II"],
      [("High demand + low control", "High strain"), ("High demand + high control", "Active"), ("Low demand + low control", "Passive"), ("Low demand + high control", "Low strain")])

# u05-13
table("u05-13", "hlth-coping-types", "Types of coping",
      "Match the strategy to whether the situation can change.",
      "Rows: problem-focused, tackle the cause, when it can be changed; emotion-focused, manage feelings, when it cannot; avoidance, denial, alcohol, worsens problems.",
      ["Problem.", "Emotion.", "Avoidance."],
      ["Problem-focused coping", "Emotion-focused coping", "Avoidance"],
      [("Problem-focused", "Situation can change"), ("Emotion-focused", "Situation can't change"), ("Avoidance", "Short relief, worse later")])

radial("u05-13", "hlth-social-support", "Kinds of social support",
       "Strong social support buffers the effects of stress.",
       "Centre: support. Arms: emotional; practical; informational; appraisal.",
       ["Emotional.", "Practical.", "Informational.", "Appraisal."],
       ["emotional", "practical", "informational", "appraisal"],
       "Support", [("Emotional", "care, empathy"), ("Practical", "help with tasks"), ("Informational", "advice"), ("Appraisal", "feedback")])

radial("u05-13", "hlth-five-ways", "Five Ways to Wellbeing",
       "New Economics Foundation, 2008.",
       "Centre: wellbeing. Arms: connect; be active; take notice; keep learning; give.",
       ["Connect.", "Active.", "Notice.", "Learn.", "Give."],
       ["Five Ways to Wellbeing", "take notice", "keep learning"],
       "Wellbeing", [("Connect", None), ("Be active", None), ("Take notice", None), ("Keep learning", None), ("Give", None)])

# u05-14
table("u05-14", "hlth-hse-stress-scale", "Work-related stress in Great Britain",
      "HSE, 2023/24: about half of all work-related ill health.",
      "Rows: workers affected, about 776,000; working days lost, about 16.4 million; share of work-related ill health, about half.",
      ["776,000.", "16.4 million.", "Half."],
      ["776,000 workers", "16.4 million working days lost"],
      [("Workers affected", "~776,000"), ("Days lost", "~16.4 million"), ("Share of ill health", "About half")])

radial("u05-14", "hlth-management-standards", "HSE Management Standards",
       "Employers must assess risks to workers' health, including stress.",
       "Centre: work stress. Arms: demands; control; support; relationships; role; change.",
       ["Demands.", "Control.", "Support.", "Relationships.", "Role.", "Change."],
       ["Management Standards", "Demands", "Relationships", "Change"],
       "Standards", [("Demands", None), ("Control", None), ("Support", None), ("Relationships", None), ("Role", None), ("Change", None)])

radial("u05-14", "hlth-burnout", "Burnout (ICD-11)",
       "An occupational phenomenon, not a medical condition.",
       "Centre: burnout. Arms: exhaustion; mental distance or cynicism; reduced professional efficacy.",
       ["Exhaustion.", "Distance.", "Efficacy."],
       ["burnout", "occupational phenomenon", "Mental distance", "Reduced professional efficacy"],
       "Burnout", [("Exhaustion", None), ("Mental distance", "cynicism"), ("Reduced efficacy", None)], offset=0)

B.save()
