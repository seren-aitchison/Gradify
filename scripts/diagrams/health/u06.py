"""Health 06, mental health and wellbeing."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u06")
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


# u06-01
table("u06-01", "hlth-dual-continua", "The dual continua model",
      "Keyes (2002): mental health and mental illness are related but separate.",
      "A two by two: no illness, high wellbeing, flourishing; no illness, low wellbeing, languishing; illness, low wellbeing, struggling; illness, relatively good wellbeing, coping.",
      ["Flourishing.", "Languishing.", "Struggling.", "Coping."],
      ["Flourishing", "Languishing", "Struggling", "Coping"],
      [("No illness, high wellbeing", "Flourishing"), ("No illness, low wellbeing", "Languishing"), ("Illness, low wellbeing", "Struggling"), ("Illness, good wellbeing", "Coping")])

radial("u06-01", "hlth-who-mental-health", "Mental health enables people to",
       "WHO definition: a state of mental wellbeing.",
       "Centre: mental health. Arms: cope with the stresses of life; realise their abilities; learn and work well; contribute to their community.",
       ["Cope.", "Realise abilities.", "Learn, work.", "Contribute."],
       ["mental wellbeing", "realise their abilities", "contribute to their community"],
       "Mental health", [("Cope with stress", None), ("Realise abilities", None), ("Learn, work well", None), ("Contribute", None)])

table("u06-01", "hlth-icd-dsm", "How disorders are diagnosed",
      "Many distressing problems fall below diagnostic thresholds.",
      "Rows: systems, ICD-11 from the WHO, DSM-5-TR from the APA; basis, patterns of symptoms, duration, impact on daily life.",
      ["ICD-11.", "DSM-5-TR.", "Basis."],
      ["ICD-11", "DSM-5-TR", "diagnostic thresholds"],
      [("ICD-11", "WHO"), ("DSM-5-TR", "American Psychiatric Association"), ("Basis", "Symptoms, duration, impact")])

# u06-02
table("u06-02", "hlth-mh-prevalence", "Mental health in numbers",
      "Common mental health problems have risen sharply among young women.",
      "Rows: adults, about 1 in 6 with a common mental health problem (APMS 2014); ages 8 to 16, about 1 in 5 with a probable disorder (2023); suicides, 6,069 in 2023, 11.4 per 100,000, about three-quarters men.",
      ["1 in 6.", "1 in 5.", "6,069."],
      ["1 in 6 adults", "1 in 5 aged 8 to 16", "6,069 suicides"],
      [("Adults (APMS 2014)", "~1 in 6: common problem"), ("Ages 8–16 (2023)", "~1 in 5: probable disorder"), ("Suicides 2023", "6,069; ¾ men")])

radial("u06-02", "hlth-mh-inequalities", "Who is at higher risk",
       "Some ethnic minority groups also face differences in access and detention.",
       "Centre: higher rates. Arms: poverty; unemployment; long-term physical conditions; LGBTQ+ people; some ethnic minority groups; young women.",
       ["Poverty.", "Unemployed.", "LTCs.", "LGBTQ+.", "Ethnicity.", "Young women."],
       ["poverty", "LGBTQ+", "long-term physical conditions"],
       "Higher rates", [("Poverty", None), ("Unemployment", None), ("Long-term conditions", None), ("LGBTQ+", None), ("Some ethnic minorities", None), ("Young women", None)])

radial("u06-02", "hlth-mh-costs", "Who bears the cost",
       "Estimates run to hundreds of billions of pounds a year in England.",
       "Centre: poor mental health. Arms: individuals; families; employers, sickness absence; the NHS; the economy, inactivity.",
       ["Individuals.", "Families.", "Employers.", "NHS.", "Economy."],
       ["sickness absence", "economic inactivity", "Centre for Mental Health"],
       "Costs", [("Individuals", "quality of life"), ("Families", None), ("Employers", "sickness absence"), ("NHS", None), ("Economy", "inactivity")])

# u06-03
radial("u06-03", "hlth-mh-bps", "Biopsychosocial factors",
       "Engel (1977): factors interact.",
       "Centre: mental health. Arms: biological, genes, brain chemistry, illness, substances; psychological, thinking styles, coping, trauma; social, relationships, poverty, discrimination.",
       ["Biological.", "Psychological.", "Social."],
       ["Biological", "Psychological", "Social"],
       "Mental health", [("Biological", "genes, substances"), ("Psychological", "coping, trauma"), ("Social", "poverty, relationships")], offset=0)

chain("u06-03", "hlth-stress-vulnerability", "Stress–vulnerability",
      "A person's vulnerability meets life stressors.",
      "A sequence: vulnerability, such as family history or past trauma; life stressor, such as job loss; demand exceeds coping; mental health problem, unless protective factors buffer.",
      ["Vulnerability.", "Stressor.", "Overwhelmed.", "Problem."],
      ["stress–vulnerability", "Protective factors"],
      [("Vulnerability", "genes, trauma"), ("Life stressor", "e.g. job loss"), ("Coping overwhelmed", None)], "Mental health problem", endColour="bad")

table("u06-03", "hlth-protective-factors", "Protective factors",
      "ACEs: the more adverse childhood experiences, the higher the risk.",
      "Rows: individual, problem-solving, activity, sleep; family, secure relationships; community, connection, safe neighbourhoods, schools; structural, income, housing, decent work.",
      ["Individual.", "Family.", "Community.", "Structural."],
      ["Protective factors", "adverse childhood experiences", "Structural"],
      [("Individual", "Problem-solving, sleep"), ("Family", "Secure relationships"), ("Community", "Connection, good schools"), ("Structural", "Income, housing, work")])

# u06-04
table("u06-04", "hlth-stigma-types", "Three kinds of stigma",
      "Goffman (1963); Corrigan's distinctions.",
      "Rows: public stigma, stereotypes held by others; self-stigma, internalised, lowers self-esteem; structural stigma, policies and practices that disadvantage.",
      ["Public.", "Self.", "Structural."],
      ["Public stigma", "Self-stigma", "Structural stigma"],
      [("Public", "Others' stereotypes"), ("Self", "Internalised; lowers hope"), ("Structural", "Policies that disadvantage")])

chain("u06-04", "hlth-stigma-effects", "How stigma harms",
      "Time to Change worked to reduce stigma through contact and campaigns.",
      "A sequence: stigma; people delay seeking help; discrimination in work, housing, relationships; isolation and worse outcomes.",
      ["Stigma.", "Delay.", "Discrimination.", "Worse outcomes."],
      ["delay or avoid seeking help", "Discrimination"],
      [("Stigma", None), ("Delay seeking help", None), ("Discrimination", "work, housing")], "Isolation, worse outcomes", endColour="bad")

table("u06-04", "hlth-equality-mh", "Mental health and the Equality Act",
      "Person-first language helps reduce stigma.",
      "Rows: disability if substantial and long-term, 12 months or more, adverse effect on daily activities; employers must not discriminate; reasonable adjustments, flexible hours, adjusted duties.",
      ["Disability test.", "No discrimination.", "Adjustments."],
      ["Equality Act 2010", "reasonable adjustments", "12 months or more"],
      [("Counts as disability", "Substantial, ≥12 months"), ("Employers", "Must not discriminate"), ("Adjustments", "Flexible hours, duties")])

# u06-05
table("u06-05", "hlth-anxiety-disorders", "Anxiety disorders",
      "Anxiety is a problem when excessive, persistent and interfering.",
      "Rows: GAD, persistent worry about many things; panic disorder, unexpected attacks; social anxiety, fear of judgement; specific phobia, particular objects; related, OCD and PTSD.",
      ["GAD.", "Panic.", "Social.", "Phobia.", "Related."],
      ["Generalised anxiety disorder", "Panic disorder", "Social anxiety disorder", "Specific phobias"],
      [("GAD", "Worry about many things"), ("Panic disorder", "Unexpected attacks"), ("Social anxiety", "Fear of judgement"), ("Specific phobia", "Particular things"), ("Related", "OCD, PTSD")])

stack("u06-05", "hlth-stepped-care", "Stepped care for anxiety (CG113)",
      "People start at the least intensive step likely to help.",
      "Steps: 1, identification, information, monitoring; 2, low-intensity, guided self-help; 3, high-intensity CBT or medication; 4, specialist care.",
      ["1.", "2.", "3.", "4."],
      ["stepped-care", "guided self-help", "cognitive behavioural therapy"],
      [("Step 1", "identify, inform, monitor"), ("Step 2", "guided self-help"), ("Step 3", "CBT or medication"), ("Step 4", "specialist care")], "more intensive")

table("u06-05", "hlth-gad7", "Scoring the GAD-7",
      "It supports, but does not replace, clinical assessment.",
      "Rows: seven items; each scored 0 to 3; total 0 to 21; 10 or more suggests moderate anxiety.",
      ["7 items.", "0–3 each.", "0–21.", "10 or more."],
      ["GAD-7", "10 or more", "0 to 21"],
      [("Items", "7"), ("Each item", "0–3"), ("Total", "0–21"), ("≥ 10", "Moderate anxiety likely")])

# u06-06
table("u06-06", "hlth-depression-symptoms", "Symptoms of depression",
      "At least two weeks, most of the day, nearly every day.",
      "Two columns. Core: persistent low mood; loss of interest or pleasure, anhedonia. Other: sleep and appetite change, fatigue, poor concentration, worthlessness, slowed or agitated, thoughts of death.",
      ["Core.", "Other."],
      ["Core symptoms", "anhedonia", "two weeks"],
      [("Core", "Other"), ("Low mood", "Sleep, appetite change"), ("Anhedonia", "Fatigue, poor focus"), ("≥ 2 weeks", "Worthlessness, suicidal thoughts")])

stack("u06-06", "hlth-phq9", "PHQ-9 bands",
      "Item 9, on self-harm, always needs follow-up.",
      "From highest: 20 to 27 severe; 15 to 19 moderately severe; 10 to 14 moderate; 5 to 9 mild.",
      ["Severe.", "Moderately severe.", "Moderate.", "Mild."],
      ["PHQ-9", "10–14 moderate", "20–27 severe"],
      [("20–27", "severe"), ("15–19", "moderately severe"), ("10–14", "moderate"), ("5–9", "mild")], "lower score")

table("u06-06", "hlth-ng222", "Treatment options (NG222)",
      "Discuss options and preferences.",
      "Two columns. Less severe: guided self-help, group CBT, behavioural activation, group exercise, mindfulness. More severe: individual CBT or behavioural activation, antidepressants, or both.",
      ["Less severe.", "More severe."],
      ["NG222", "behavioural activation", "antidepressant medication"],
      [("Less severe", "More severe"), ("Guided self-help", "Individual CBT"), ("Group CBT, exercise", "Antidepressants"), ("Mindfulness", "Combination")])

# u06-07
radial("u06-07", "hlth-suicide-warning", "Warning signs",
       "Self-harm is a strong risk factor for later suicide.",
       "Centre: warning signs. Arms: talking about wanting to die or being a burden; withdrawing; hopelessness or sudden calm; giving away possessions; more alcohol or drugs.",
       ["Talk.", "Withdraw.", "Hopeless.", "Goodbyes.", "Substances."],
       ["Withdrawing", "Hopelessness", "Giving away possessions"],
       "Warning signs", [("Talks of dying", "or being a burden"), ("Withdraws", None), ("Hopeless; sudden calm", None), ("Gives things away", None), ("More alcohol, drugs", None)])

chain("u06-07", "hlth-suicide-response", "Responding to someone at risk",
      "Asking directly about suicide does not increase risk.",
      "A sequence: ask directly; listen without judgement; help them stay safe, do not promise secrecy; connect with support, 999 if immediate risk.",
      ["Ask.", "Listen.", "Safety.", "Connect."],
      ["asking directly about suicide does not increase risk", "without judgement"],
      [("Ask directly", None), ("Listen, take seriously", None), ("Help stay safe", "no secrecy promise")], "Connect to support; 999 if immediate", endColour="good")

radial("u06-07", "hlth-prevention-strategy", "Suicide prevention strategy (2023)",
       "NICE NG225: don't rely on risk scales alone.",
       "Centre: prevention. Arms: high-risk groups; less access to means; crisis support; safer online spaces; support after bereavement by suicide.",
       ["Groups.", "Means.", "Crisis.", "Online.", "Bereaved."],
       ["access to means", "crisis support", "bereaved by suicide"],
       "Prevention", [("High-risk groups", None), ("Restrict means", None), ("Crisis support", None), ("Safer online", None), ("Bereaved support", None)])

# u06-08
table("u06-08", "hlth-psychosis-symptoms", "Symptoms of psychosis",
      "Schizophrenia: persistent psychotic symptoms affecting functioning.",
      "Two columns. Positive: hallucinations, often voices; delusions, fixed false beliefs. Negative: low motivation, emotional flatness, social withdrawal.",
      ["Positive.", "Negative."],
      ["Positive symptoms", "Negative symptoms", "hallucinations", "delusions"],
      [("Positive", "Negative"), ("Hallucinations", "Low motivation"), ("Delusions", "Emotional flatness"), ("Added experiences", "Social withdrawal")])

table("u06-08", "hlth-bipolar", "Bipolar disorder",
      "Treatment combines mood stabilisers, psychological support and self-management.",
      "Two columns. Mania or hypomania: elevated mood, more energy, less need for sleep, risk-taking. Depression: low mood, loss of interest.",
      ["Mania.", "Depression."],
      ["Bipolar disorder", "mania", "hypomania"],
      [("Mania, hypomania", "Depression"), ("Elevated mood", "Low mood"), ("Less need for sleep", "Loss of interest"), ("Risk-taking", "Fatigue")])

chain("u06-08", "hlth-eip", "Early intervention in psychosis",
      "Early treatment improves return to work or education.",
      "A sequence: first episode of psychosis; referral to Early Intervention in Psychosis; treatment within two weeks; medication, family intervention, CBT for psychosis.",
      ["First episode.", "Referral.", "Two weeks.", "Treatment."],
      ["Early Intervention in Psychosis", "within two weeks", "family intervention"],
      [("First episode", None), ("Refer to EIP", None), ("Start within 2 weeks", None)], "Medication, family work, CBTp", endColour="good")

# u06-09
B.mk("u06-09", "hlth-onset-age", "barchart", "When mental disorders begin",
     "Kessler et al. (2005).",
     "Bar chart of the share of lifetime mental disorders that have begun: by age 14 about 50%; by the mid-20s about 75%.",
     ["By 14: half.", "By mid-20s: three-quarters."],
     terms=["Kessler", "half", "three-quarters by the mid-20s"],
     categories=["by age 14", "by mid-20s"], values=[50, 75], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["age", "% of lifetime disorders begun"], checks=[{"type": "mode", "value": "by mid-20s", "name": "three-quarters have begun by the mid-20s"}])

table("u06-09", "hlth-cyp-conditions", "Common conditions in young people",
      "Anorexia has the highest mortality of any mental disorder.",
      "Rows: anxiety and depression; behavioural, conduct disorder; neurodevelopmental, ADHD and autism; eating disorders; self-harm, especially adolescent girls.",
      ["Anxiety, depression.", "Behaviour.", "Neurodevelopmental.", "Eating.", "Self-harm."],
      ["conduct disorder", "Neurodevelopmental", "Eating disorders", "Self-harm"],
      [("Emotional", "Anxiety, depression"), ("Behavioural", "Conduct disorder"), ("Neurodevelopmental", "ADHD, autism"), ("Eating disorders", "Highest mortality"), ("Self-harm", "Teen girls")])

stack("u06-09", "hlth-cyp-support", "Layers of support",
      "Childline: 0800 1111.",
      "From universal to specialist: schools, whole-school approach and Mental Health Support Teams; primary care, GPs and school nurses; CYPMHS for complex needs; online and charity services alongside.",
      ["Schools.", "Primary care.", "CYPMHS.", "Charities."],
      ["Mental Health Support Teams", "Children and Young People's Mental Health Services", "Childline"],
      [("Schools", "whole-school, MHSTs"), ("Primary care", "GPs, school nurses"), ("CYPMHS", "complex needs"), ("Charities, online", "Childline, YoungMinds")], "more specialist")

# u06-10
stack("u06-10", "hlth-perinatal-spectrum", "Perinatal mental health",
      "Midwives and health visitors should ask at every contact (CG192).",
      "From most common to rarest: baby blues, common, settles within two weeks; perinatal depression and anxiety, about 1 in 5 overall problems; postpartum psychosis, 1 to 2 per 1,000 births, an emergency.",
      ["Blues.", "Depression, anxiety.", "Psychosis."],
      ["baby blues", "Perinatal depression and anxiety", "Postpartum psychosis"],
      [("Baby blues", "common; settles in 2 weeks"), ("Depression, anxiety", "~1 in 5 perinatal problems"), ("Postpartum psychosis", "1–2 per 1,000: emergency")], "rarer, more severe")

table("u06-10", "hlth-blues-vs-depression", "Blues or depression?",
      "Partners can also be affected.",
      "Two columns. Baby blues: days after birth, tearful, mood swings, settles within about two weeks. Perinatal depression: lasts longer, affects functioning and bonding, needs support.",
      ["Blues.", "Depression."],
      ["baby blues", "bonding"],
      [("Baby blues", "Perinatal depression"), ("Days after birth", "Pregnancy to 1 year"), ("Settles ~2 weeks", "Persists"), ("No treatment needed", "Affects bonding")])

chain("u06-10", "hlth-postpartum-psychosis", "Postpartum psychosis",
      "With treatment, most women recover fully.",
      "A sequence: sudden onset in the first two weeks; confusion, mania, delusions or hallucinations; same-day urgent help, 999, A&E or crisis team; mother and baby unit.",
      ["Onset.", "Symptoms.", "Urgent help.", "MBU."],
      ["Postpartum psychosis", "psychiatric emergency", "mother and baby unit"],
      [("Sudden, first 2 weeks", None), ("Confusion, mania, delusions", None), ("Same-day help", "999, A&E, crisis team")], "Mother and baby unit", endColour="bad")

# u06-11
table("u06-11", "hlth-five-ways-evidence", "Evidence behind the Five Ways",
      "Effects are modest for any single action but add up.",
      "Rows: connect, relationships protect health; be active, reduces depressive symptoms; take notice, mindfulness reduces stress; keep learning, confidence and purpose; give, higher life satisfaction.",
      ["Connect.", "Active.", "Notice.", "Learn.", "Give."],
      ["Connect", "Be active", "Take notice", "Keep learning"],
      [("Connect", "Relationships protect"), ("Be active", "Fewer depressive symptoms"), ("Take notice", "Mindfulness: less stress"), ("Keep learning", "Confidence, purpose"), ("Give", "Life satisfaction")])

table("u06-11", "hlth-wemwbs", "WEMWBS",
      "Used in national surveys and to evaluate programmes.",
      "Rows: 14 positively worded items; each scored 1 to 5; total 14 to 70; short 7-item version.",
      ["14 items.", "1–5.", "14–70.", "Short form."],
      ["Warwick-Edinburgh Mental Wellbeing Scale", "14 to 70"],
      [("Items", "14, positively worded"), ("Each", "Scored 1–5"), ("Total", "14–70"), ("Short form", "7 items")])

table("u06-11", "hlth-five-ways-week", "A week with the Five Ways",
      "Small actions in each area add up.",
      "Rows: connect, call a friend; be active, walk to work; take notice, phone-free walk; keep learning, a new recipe; give, help a neighbour.",
      ["Connect.", "Active.", "Notice.", "Learn.", "Give."],
      ["Give", "Keep learning"],
      [("Connect", "Call a friend"), ("Be active", "Walk to work"), ("Take notice", "Phone-free walk"), ("Keep learning", "New recipe"), ("Give", "Help a neighbour")])

# u06-12
radial("u06-12", "hlth-resilience-factors", "What builds resilience",
       "Masten (2001): 'ordinary magic'.",
       "Centre: resilience. Arms: individual, problem-solving and regulation; relational, one caring stable relationship; community, schools and groups; structural, income and housing.",
       ["Individual.", "Relational.", "Community.", "Structural."],
       ["Resilience", "ordinary magic", "Relational"],
       "Resilience", [("Individual", "problem-solving"), ("Relational", "one caring adult"), ("Community", "schools, faith groups"), ("Structural", "income, housing")])

table("u06-12", "hlth-resilience-process", "Resilience as a process",
      "It can change over time and differ across situations.",
      "Two columns. Myth: a rare fixed trait. Reality: common adaptive systems, a process that can be built and varies by situation.",
      ["Myth.", "Reality."],
      ["process", "adaptive systems"],
      [("Myth", "Reality"), ("Rare quality", "Common adaptive systems"), ("Fixed trait", "A changing process"), ("You have it or not", "Can be built")])

stack("u06-12", "hlth-building-resilience", "Building resilience",
      "Social support is often the most important factor.",
      "Actions: learn coping skills, reframing and breaking problems down; look after sleep, activity, diet; build and use support; make meaning from difficulty.",
      ["Skills.", "Basics.", "Support.", "Meaning."],
      ["coping skills", "social support", "Making meaning"],
      [("Coping skills", "reframe, break down"), ("Basics", "sleep, activity, diet"), ("Support", "build and use it"), ("Meaning", "from difficulty")], "together")

# u06-13
table("u06-13", "hlth-lonely-isolated", "Loneliness or isolation",
      "People can be isolated without feeling lonely, or lonely in a crowd.",
      "Two rows: loneliness, subjective unwelcome lack of wanted connection; social isolation, objective lack of contacts.",
      ["Loneliness.", "Isolation."],
      ["Loneliness", "Social isolation", "subjective"],
      [("Loneliness", "Subjective feeling"), ("Social isolation", "Objective few contacts")])

B.mk("u06-13", "hlth-holt-lunstad", "barchart", "Social relationships and survival",
     "Holt-Lunstad et al. (2010), 148 studies.",
     "Bar chart of relative likelihood of survival: weaker relationships 1.0; stronger relationships about 1.5.",
     ["Weaker 1.0.", "Stronger 1.5."],
     terms=["Holt-Lunstad", "50% greater likelihood of survival"],
     categories=["weaker ties", "stronger ties"], values=[1.0, 1.5], range={"y": [0, 2]}, ticks=[0.5, 1, 1.5, 2],
     axisLabels=["relationships", "relative odds of survival"], checks=[{"type": "mode", "value": "stronger ties", "name": "stronger ties go with better survival"}])

chain("u06-13", "hlth-social-prescribing", "Social prescribing",
      "UK Minister for Loneliness, 2018: A Connected Society.",
      "A sequence: GP or staff notice loneliness; refer to a link worker; link worker finds what matters; connect to walking groups, arts, volunteering.",
      ["Notice.", "Refer.", "Link worker.", "Activities."],
      ["Social prescribing", "link workers", "Minister for Loneliness"],
      [("GP notices loneliness", None), ("Refer to link worker", None), ("What matters to you?", None)], "Walking group, arts, volunteering", endColour="good")

# u06-14
table("u06-14", "hlth-digital-benefits-risks", "Digital life: benefits and risks",
      "Effects depend on what people do online, how much and who they are.",
      "Two columns. Benefits: connection, peer support, information, creativity, help. Risks: cyberbullying, harmful content, comparison, sleep disruption, exploitation.",
      ["Benefits.", "Risks."],
      ["cyberbullying", "social comparison", "peer support"],
      [("Benefits", "Risks"), ("Connection", "Cyberbullying"), ("Peer support", "Harmful content"), ("Information, help", "Comparison, poor sleep")])

B.mk("u06-14", "hlth-orben", "barchart", "How much does technology use explain?",
     "Orben and Przybylski (2019): at most about 0.4% of variation in adolescent wellbeing.",
     "Bar chart of variation in adolescent wellbeing: explained by digital technology use at most 0.4%; everything else 99.6%.",
     ["Technology 0.4%.", "Everything else 99.6%."],
     terms=["0.4%", "Orben"],
     categories=["technology use", "everything else"], values=[0.4, 99.6], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["source", "% of variation"], checks=[{"type": "mode", "value": "everything else", "name": "other factors explain far more"}])

table("u06-14", "hlth-social-media-debate", "The social media debate",
      "The Online Safety Act 2023 places duties on platforms, enforced by Ofcom.",
      "Two columns. Small effect: Orben and Przybylski, at most 0.4% of variation. Large effect: Haidt, smartphones from about 2012 drove rising teen anxiety, especially girls.",
      ["Small.", "Large."],
      ["Jonathan Haidt", "Online Safety Act 2023", "Ofcom"],
      [("Small effect", "Large effect"), ("Orben, Przybylski", "Haidt"), ("≤0.4% of variation", "Smartphones from ~2012"), ("Average is tiny", "Teen girls most hit")])

# u06-15
stack("u06-15", "hlth-help-routes", "Where to get help",
      "Waiting for a crisis is a mistake: early help prevents problems worsening.",
      "By urgency: immediate risk, 999 or A&E; urgent, NHS 111 mental health option or crisis team; someone to talk to now, Samaritans 116 123 or text SHOUT to 85258; ongoing, GP or self-refer to NHS Talking Therapies.",
      ["999.", "111.", "Samaritans, Shout.", "GP, Talking Therapies."],
      ["NHS 111", "Samaritans", "85258", "self-refer"],
      [("Immediate risk", "999 or A&E"), ("Urgent", "NHS 111, mental health option"), ("Talk now", "Samaritans 116 123; text SHOUT 85258"), ("Ongoing", "GP; NHS Talking Therapies")], "less urgent")

chain("u06-15", "hlth-supporting-friend", "Supporting a friend to get help",
      "If they are at immediate risk, stay and contact emergency services.",
      "A sequence: notice changes, choose a quiet time; listen, say you are concerned; help find options, self-referral or GP; immediate risk, stay and call 999.",
      ["Notice.", "Listen.", "Options.", "Emergency."],
      ["self-referring", "Listen without judgement"],
      [("Notice, quiet time", None), ("Listen, show concern", None), ("Find options", "self-referral, GP")], "At risk now: stay, call 999")

table("u06-15", "hlth-other-routes", "Other routes to support",
      "NHS Talking Therapies (formerly IAPT) uses stepped care.",
      "Rows: GP, assessment, treatment, referral; universities and workplaces, counselling; charities, Mind, Rethink; children and young people, school staff, CYPMHS, Childline.",
      ["GP.", "Work, university.", "Charities.", "Young people."],
      ["formerly IAPT", "Rethink Mental Illness", "Childline"],
      [("GP", "Assess, treat, refer"), ("University, work", "Counselling"), ("Charities", "Mind, Rethink"), ("Young people", "School, CYPMHS, Childline")])

B.save()
