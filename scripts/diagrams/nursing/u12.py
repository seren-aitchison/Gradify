"""Nursing school 12, mental health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u12")
B.mk("u12-17", "nurs-cycle-of-change", "process", "The cycle of change",
     "People move through these stages, often more than once. Relapse is a common part of recovery, not a failure; match support to the stage the person is in, using motivational interviewing.",
     "A cycle of six stages: precontemplation, contemplation, preparation, action, maintenance and relapse, which leads back round the cycle.",
     ["Precontemplation: not yet considering change.", "Contemplation: weighing up change.", "Preparation: planning to change.", "Action: making the change.", "Maintenance: sustaining it.", "Relapse: a common part of recovery, not a failure; the cycle starts again."],
     terms=["Precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse", "motivational interviewing"],
     kind="cycle", loop=True, centre="match support to the stage", expect=["Precontemplation", "Contemplation", "Preparation", "Action", "Maintenance", "Relapse"],
     steps=[{"label": "Precontemplation", "note": "not yet considering change"}, {"label": "Contemplation", "note": "weighing it up"},
            {"label": "Preparation", "note": "planning"}, {"label": "Action", "note": "making the change"},
            {"label": "Maintenance", "note": "sustaining it"}, {"label": "Relapse", "note": "part of recovery, not failure"}])

B.mk("u12-03", "nurs-mse", "blocks", "The mental state examination",
     "The MSE is a snapshot of what you observe and what the person tells you now, recorded in their own words where possible. It sits alongside the history; it doesn't replace it.",
     "Nine boxes: appearance and behaviour; speech; mood and affect; thought form; thought content; perception; cognition; insight; judgement.",
     ["Appearance and behaviour: self-care, eye contact, posture, movements, agitation, rapport.", "Speech: rate, volume, tone, quantity.", "Mood (the sustained emotional state, subjective and objective) and affect (the observed expression: flat, blunted, labile, incongruent).",
      "Thought form: the flow of ideas, such as flight of ideas or thought block.", "Thought content: preoccupations, obsessions, delusions, thoughts of harm.", "Perception: hallucinations and illusions.",
      "Cognition: orientation, attention, memory.", "Insight: understanding of their difficulties and need for help.", "Judgement, where relevant."],
     terms=["Appearance and behaviour", "Speech", "Mood", "affect", "Thought form", "Thought content", "delusions", "Perception", "hallucinations", "Cognition", "Insight", "Judgement"],
     cols=3, rows=3, cover=True, rowH=84,
     blocks=[{"label": "Appearance and behaviour", "col": 0, "row": 0, "note": "self-care, eye contact, agitation, rapport", "colour": "a1"},
             {"label": "Speech", "col": 1, "row": 0, "note": "rate, volume, tone, quantity", "colour": "a1"},
             {"label": "Mood and affect", "col": 2, "row": 0, "note": "mood: sustained state; affect: observed expression", "colour": "a5"},
             {"label": "Thought form", "col": 0, "row": 1, "note": "flight of ideas, thought block", "colour": "a4"},
             {"label": "Thought content", "col": 1, "row": 1, "note": "obsessions, delusions, thoughts of harm", "colour": "a4"},
             {"label": "Perception", "col": 2, "row": 1, "note": "hallucinations, illusions", "colour": "a4"},
             {"label": "Cognition", "col": 0, "row": 2, "note": "orientation, attention, memory", "colour": "a3"},
             {"label": "Insight", "col": 1, "row": 2, "note": "understanding of difficulties and need for help", "colour": "a3"},
             {"label": "Judgement", "col": 2, "row": 2, "note": "where relevant", "colour": "a3"}])

B.mk("u12-04", "nurs-peplau-phases", "process", "Peplau's phases of the nurse–person relationship",
     "Peplau saw nursing itself as an interpersonal process. The relationship has a beginning, a middle and a planned end, and the end is part of the therapy, not an afterthought.",
     "A chain of three phases: orientation (getting to know each other, building trust); working (identifying and using resources to address problems); resolution (ending, with growing independence).",
     ["Orientation: getting to know each other and building trust.", "Working: identification and exploitation of resources to address problems.", "Resolution: ending, with growing independence.", "Nurses take roles such as stranger, resource person, teacher, counsellor, surrogate and leader."],
     terms=["Peplau", "orientation", "working", "resolution", "trust", "independence"],
     kind="chain", expect=["Orientation", "Working", "Resolution"],
     steps=[{"label": "Orientation", "note": "getting to know each other; building trust"}, {"label": "Working", "note": "identifying and using resources to address problems"},
            {"label": "Resolution", "note": "ending, with growing independence"}])

B.mk("u12-04", "nurs-rogers-core-conditions", "blocks", "Rogers' core conditions",
     "Rogers argued that these three conditions, offered consistently, are what make a relationship therapeutic. They are attitudes shown in behaviour, not techniques.",
     "Three boxes: empathy, understanding the person's experience from their perspective and communicating it; congruence, being genuine; unconditional positive regard, accepting the person without judgement.",
     ["Empathy: understanding the person's experience from their perspective and communicating that understanding.", "Congruence (genuineness): being authentic, not hiding behind a professional façade.", "Unconditional positive regard: accepting the person without judgement."],
     terms=["Empathy", "Congruence", "genuineness", "Unconditional positive regard", "without judgement"],
     shows="Rogers' three core conditions",
     cols=3, rows=1, cover=True, rowH=116, expect=["Empathy", "Congruence", "Unconditional positive regard"],
     blocks=[{"label": "Empathy", "col": 0, "row": 0, "note": "understand their experience from their perspective, and show it", "colour": "a1"},
             {"label": "Congruence", "col": 1, "row": 0, "note": "genuine; no professional façade", "colour": "a5"},
             {"label": "Unconditional positive regard", "col": 2, "row": 0, "note": "accept the person without judgement", "colour": "a4"}])

B.mk("u12-06", "nurs-trauma-informed-principles", "radial", "Principles of trauma-informed care",
     "Trauma-informed care assumes that anyone may have experienced trauma, and organises care so it doesn't repeat the loss of safety, trust and control that trauma involves.",
     "Trauma-informed care in the centre with six principles around it: safety; trustworthiness and transparency; choice; collaboration; empowerment; and cultural, historical and gender considerations.",
     ["Safety: physical and emotional.", "Trustworthiness and transparency: clear, consistent, honest communication.", "Choice: options and control wherever possible.", "Collaboration: working with the person, not doing to them.",
      "Empowerment: recognising strengths and building skills.", "Cultural, historical and gender considerations."],
     terms=["Safety", "Trustworthiness and transparency", "Choice", "Collaboration", "Empowerment", "Cultural, historical and gender considerations"],
     count=7, inward=False, centre={"label": "Trauma-informed care", "note": "avoid re-traumatising"},
     arms=[{"label": "Safety", "note": "physical and emotional", "dir": 0}, {"label": "Trust and transparency", "dir": 60}, {"label": "Choice", "note": "options and control", "dir": 120},
           {"label": "Collaboration", "note": "with, not to", "dir": 180}, {"label": "Empowerment", "note": "build on strengths", "dir": 240}, {"label": "Culture, history, gender", "dir": 300}])

B.mk("u12-08", "nurs-lithium-safety", "blocks", "Lithium: a narrow therapeutic range",
     "Small changes push lithium from effective to toxic. Dehydration and common medicines raise the level, so the person needs to know the warning signs as well as the staff do.",
     "Three boxes. Monitoring: serum level about 12 hours after the last dose, kidney and thyroid function, weight and calcium. Levels rise with dehydration, vomiting, diarrhoea, NSAIDs, ACE inhibitors and diuretics. Toxicity: coarse tremor, diarrhoea and vomiting, unsteadiness, slurred speech, confusion, drowsiness, seizures: escalate urgently.",
     ["Monitoring: serum lithium usually 12 hours after the last dose, with kidney and thyroid function, weight and calcium.", "Raised levels with dehydration, vomiting, diarrhoea and interacting medicines such as NSAIDs, ACE inhibitors and diuretics.",
      "Toxicity: coarse tremor, diarrhoea and vomiting, unsteadiness, slurred speech, confusion, drowsiness and seizures. Escalate urgently."],
     terms=["narrow therapeutic range", "12 hours", "kidney and thyroid function", "dehydration", "NSAIDs", "ACE inhibitors", "diuretics", "Toxicity", "coarse tremor", "slurred speech"],
     cols=3, rows=1, cover=True, rowH=150, expect=["Monitor", "What raises the level", "Toxicity"],
     blocks=[{"label": "Monitor", "col": 0, "row": 0, "note": "level 12 hours after the last dose; kidneys, thyroid, weight, calcium", "colour": "a1"},
             {"label": "What raises the level", "col": 1, "row": 0, "note": "dehydration, vomiting, diarrhoea; NSAIDs, ACE inhibitors, diuretics", "colour": "a3"},
             {"label": "Toxicity", "col": 2, "row": 0, "note": "coarse tremor, D&V, unsteady, slurred speech, confusion, seizures: escalate", "colour": "bad"}])

B.mk("u12-09", "nurs-anxiety-types", "blocks", "Types of anxiety disorder",
     "The core of each is the same, fear or worry out of proportion that disrupts life; what differs is what triggers it and its shape.",
     "Five boxes: generalised anxiety disorder (persistent worry about many things); panic disorder (unexpected panic attacks and fear of more); social anxiety disorder (fear of being judged); specific phobias (particular objects or situations); health anxiety (worry about serious illness).",
     ["Generalised anxiety disorder: persistent, excessive worry about many things, with restlessness, tension, poor sleep and concentration.", "Panic disorder: recurrent, unexpected panic attacks and worry about further attacks; may lead to agoraphobia.",
      "Social anxiety disorder: intense fear of social situations and being judged.", "Specific phobias: intense fear of particular objects or situations.", "Health anxiety: persistent worry about having a serious illness."],
     terms=["Generalised anxiety disorder", "GAD", "Panic disorder", "panic attacks", "agoraphobia", "Social anxiety disorder", "Specific phobias", "Health anxiety"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Generalised anxiety", "col": 0, "row": 0, "note": "persistent worry about many things", "colour": "a1"},
             {"label": "Panic disorder", "col": 1, "row": 0, "note": "unexpected attacks; fear of more; may lead to agoraphobia", "colour": "a3"},
             {"label": "Social anxiety", "col": 2, "row": 0, "note": "fear of social situations and judgement", "colour": "a5"},
             {"label": "Specific phobias", "col": 0, "row": 1, "note": "particular objects or situations", "colour": "a4"},
             {"label": "Health anxiety", "col": 1, "row": 1, "note": "worry about having a serious illness", "colour": "a2", "cs": 2}])

B.mk("u12-10", "nurs-ocd-cycle", "process", "How OCD keeps itself going",
     "The compulsion brings relief, but only briefly, and the relief teaches the brain that the compulsion was needed. Reassurance-seeking works the same way, which is why ERP aims to break the loop.",
     "A cycle of four stages: an obsession, which raises anxiety, which drives a compulsion, which brings brief relief; the obsession then returns stronger.",
     ["Obsession.", "Anxiety.", "Compulsion.", "Brief relief, which reinforces the cycle: the obsession returns stronger.", "Reassurance-seeking works in the same way."],
     terms=["obsession", "anxiety", "compulsion", "relief", "returns stronger", "Reassurance-seeking"],
     kind="cycle", loop=True, centre="relief reinforces the cycle", expect=["Obsession", "Anxiety", "Compulsion", "Relief"],
     steps=[{"label": "Obsession", "note": "an intrusive thought or urge"}, {"label": "Anxiety", "note": "rises"}, {"label": "Compulsion", "note": "or reassurance-seeking"},
            {"label": "Relief", "note": "brief; the obsession returns stronger"}])

B.mk("u12-11", "nurs-ptsd-clusters", "blocks", "PTSD: four symptom clusters",
     "Each cluster is the mind continuing to respond as if the trauma were still happening. Complex PTSD adds problems with emotional regulation, self-identity and relationships.",
     "Four boxes: re-experiencing (flashbacks, nightmares); avoidance (of reminders); hyperarousal (hypervigilance, startle, poor sleep); negative changes in mood and thinking (guilt, shame, numbing).",
     ["Re-experiencing: flashbacks, nightmares and intrusive memories.", "Avoidance of reminders, places, people or thoughts.", "Hyperarousal: hypervigilance, exaggerated startle, irritability, poor sleep and concentration.",
      "Negative changes in mood and thinking: guilt, shame, detachment, emotional numbing.", "Complex PTSD adds difficulties in emotional regulation, self-identity and relationships."],
     terms=["Re-experiencing", "flashbacks", "Avoidance", "Hyperarousal", "hypervigilance", "startle", "Negative changes in mood and thinking", "Complex PTSD"],
     cols=4, rows=1, cover=True, rowH=140, expect=["Re-experiencing", "Avoidance", "Hyperarousal", "Mood and thinking"],
     blocks=[{"label": "Re-experiencing", "col": 0, "row": 0, "note": "flashbacks, nightmares, intrusive memories", "colour": "bad"},
             {"label": "Avoidance", "col": 1, "row": 0, "note": "of reminders, places, people, thoughts", "colour": "a3"},
             {"label": "Hyperarousal", "col": 2, "row": 0, "note": "hypervigilance, startle, irritability, poor sleep", "colour": "a5"},
             {"label": "Mood and thinking", "col": 3, "row": 0, "note": "guilt, shame, detachment, numbing", "colour": "a1"}])

B.mk("u12-12", "nurs-psychosis-symptoms", "blocks", "Symptoms of psychosis",
     "Positive symptoms are added experiences, negative symptoms are things taken away. Negative and cognitive symptoms are less obvious but often affect daily life the most.",
     "Three boxes: positive symptoms (hallucinations, delusions, disorganised thinking and speech); negative symptoms (reduced motivation, expression and speech, social withdrawal); cognitive difficulties (attention, memory, planning).",
     ["Positive symptoms: hallucinations (often voices), delusions, disorganised thinking and speech, unusual behaviour.", "Negative symptoms: reduced motivation, emotional expression and speech, social withdrawal.",
      "Cognitive difficulties: attention, memory and planning.", "A prodrome of gradual changes may come first."],
     terms=["Positive symptoms", "hallucinations", "delusions", "disorganised thinking", "Negative symptoms", "motivation", "social withdrawal", "Cognitive difficulties", "prodrome"],
     cols=3, rows=1, cover=True, rowH=130, expect=["Positive", "Negative", "Cognitive"],
     blocks=[{"label": "Positive", "col": 0, "row": 0, "note": "added: hallucinations, delusions, disorganised thinking and speech", "colour": "a3"},
             {"label": "Negative", "col": 1, "row": 0, "note": "taken away: motivation, expression, speech; social withdrawal", "colour": "a1"},
             {"label": "Cognitive", "col": 2, "row": 0, "note": "attention, memory, planning", "colour": "a5"}])

B.mk("u12-15", "nurs-eating-disorder-types", "blocks", "Types of eating disorder",
     "They differ in the pattern of eating and in what drives it. Weight isn't the only measure of risk: people with bulimia are often at normal weight but at risk from purging.",
     "Four boxes: anorexia nervosa (restriction, low weight, fear of weight gain); bulimia nervosa (binges with compensatory behaviours, often at normal weight); binge eating disorder (binges without compensation); ARFID (restriction for reasons other than weight or shape).",
     ["Anorexia nervosa: restriction leading to low weight, intense fear of weight gain, disturbed body image.", "Bulimia nervosa: recurrent binge eating with compensatory behaviours, often at normal weight.",
      "Binge eating disorder: recurrent binges without compensation.", "ARFID: restriction for reasons other than weight or shape.", "Weight isn't the only indicator of risk; purging causes low potassium and arrhythmias."],
     terms=["Anorexia nervosa", "Bulimia nervosa", "compensatory behaviours", "normal weight", "Binge eating disorder", "ARFID", "weight or shape"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Anorexia nervosa", "Bulimia nervosa", "Binge eating disorder", "ARFID"],
     blocks=[{"label": "Anorexia nervosa", "col": 0, "row": 0, "note": "restriction, low weight, fear of weight gain", "colour": "bad"},
             {"label": "Bulimia nervosa", "col": 1, "row": 0, "note": "binges plus vomiting, laxatives or exercise; often normal weight", "colour": "a3"},
             {"label": "Binge eating disorder", "col": 2, "row": 0, "note": "binges without compensation", "colour": "a5"},
             {"label": "ARFID", "col": 3, "row": 0, "note": "restriction not about weight or shape: sensory, fear of choking", "colour": "a1"}])

B.mk("u12-16", "nurs-alcohol-withdrawal", "process", "Alcohol withdrawal",
     "Withdrawal can kill. Severe withdrawal needs medical treatment, and thiamine is given because Wernicke's encephalopathy can leave permanent memory damage.",
     "A chain from the last drink: withdrawal usually begins 6 to 24 hours later with tremor, sweating, anxiety, nausea and tachycardia; severe withdrawal brings seizures and delirium tremens; it is managed with a structured scale such as CIWA-Ar and prescribed benzodiazepines; thiamine prevents and treats Wernicke's encephalopathy.",
     ["Withdrawal usually begins 6–24 hours after the last drink: tremor, sweating, anxiety, nausea, tachycardia.", "Severe withdrawal: seizures and delirium tremens (confusion, hallucinations, agitation, autonomic instability), a medical emergency.",
      "Use a structured scale such as CIWA-Ar and give medicines, usually a benzodiazepine, as prescribed.", "Thiamine prevents and treats Wernicke's encephalopathy, which can lead to Korsakoff's syndrome."],
     terms=["6–24 hours", "tremor", "seizures", "delirium tremens", "CIWA-Ar", "benzodiazepine", "Thiamine", "Wernicke's encephalopathy", "Korsakoff's syndrome"],
     kind="chain", expect=["Last drink", "6–24 hours", "Severe", "Manage"],
     steps=[{"label": "Last drink", "note": ""}, {"label": "6–24 hours", "note": "tremor, sweating, anxiety, nausea, tachycardia"},
            {"label": "Severe", "note": "seizures; delirium tremens: an emergency"}, {"label": "Manage", "note": "CIWA-Ar scale; benzodiazepine as prescribed"}],
     end="Thiamine: prevents Wernicke's encephalopathy (and Korsakoff's syndrome)")

B.mk("u12-20", "nurs-crisis-intervention", "process", "Crisis intervention",
     "Safety comes first, but listening comes before problem-solving: a person who feels heard is more able to look at options and agree a plan.",
     "A chain of five steps: safety first; listen and stabilise; understand the crisis and why now; explore options and coping; agree a plan with a safety plan and follow-up. Use the person's own crisis plan if they have one.",
     ["Safety first: assess immediate risks to the person and others.", "Listen and stabilise: a calm, non-judgemental presence.", "Understand the crisis: what has happened and why now.",
      "Explore options and coping: what has helped before, what support is available.", "Agree a plan: short-term actions, a safety plan, follow-up.", "Involve the person's crisis plan or advance statement if they have one."],
     terms=["Safety first", "Listen and stabilise", "Understand the crisis", "why now", "Explore options and coping", "Agree a plan", "safety plan", "crisis plan"],
     kind="chain", expect=["Safety first", "Listen and stabilise", "Understand", "Explore options", "Agree a plan"],
     steps=[{"label": "Safety first", "note": "immediate risks to them and others"}, {"label": "Listen and stabilise", "note": "calm, non-judgemental"},
            {"label": "Understand", "note": "what happened, and why now"}, {"label": "Explore options", "note": "what has helped before"},
            {"label": "Agree a plan", "note": "short-term actions, safety plan, follow-up"}])

B.mk("u12-21", "nurs-psych-med-classes", "blocks", "Psychiatric medicines and what to monitor",
     "Each class has its own signature risks. Knowing them tells you what to ask about, what to measure and which rare reactions to escalate at once.",
     "Five boxes: antidepressants (nausea, sexual dysfunction, hyponatraemia; serotonin syndrome); antipsychotics (movement and metabolic effects, prolactin, QTc; neuroleptic malignant syndrome); mood stabilisers (lithium's range, valproate in pregnancy, lamotrigine rash); anxiolytics and hypnotics (sedation, falls, dependence); ADHD stimulants (appetite, sleep, heart rate, blood pressure).",
     ["Antidepressants: nausea, sexual dysfunction, hyponatraemia, discontinuation symptoms; serotonin syndrome is rare but serious.", "Antipsychotics: movement side effects, metabolic effects, raised prolactin, QTc prolongation; neuroleptic malignant syndrome.",
      "Mood stabilisers: lithium's narrow range, valproate's pregnancy risks, lamotrigine rash.", "Anxiolytics and hypnotics: sedation, falls, dependence; short-term use only.", "ADHD stimulants: appetite, sleep, heart rate and blood pressure."],
     terms=["Antidepressants", "hyponatraemia", "serotonin syndrome", "Antipsychotics", "metabolic", "prolactin", "QTc", "neuroleptic malignant syndrome", "Mood stabilisers", "valproate", "lamotrigine", "Anxiolytics", "dependence", "ADHD"],
     cols=3, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Antidepressants", "col": 0, "row": 0, "note": "nausea, sexual dysfunction, hyponatraemia; serotonin syndrome", "colour": "a1"},
             {"label": "Antipsychotics", "col": 1, "row": 0, "note": "movement, metabolic, prolactin, QTc; NMS", "colour": "a3"},
             {"label": "Mood stabilisers", "col": 2, "row": 0, "note": "lithium's range; valproate in pregnancy; lamotrigine rash", "colour": "a5"},
             {"label": "Anxiolytics and hypnotics", "col": 0, "row": 1, "note": "sedation, falls, dependence: short-term only", "colour": "a4"},
             {"label": "ADHD stimulants", "col": 1, "row": 1, "note": "appetite, sleep, heart rate, blood pressure", "colour": "a2", "cs": 2}])

B.mk("u12-25", "nurs-de-escalation", "blocks", "De-escalation techniques",
     "De-escalation comes first, every time; restrictive interventions are a last resort, used only when necessary and proportionate, for the shortest time, and always followed by a debrief.",
     "Seven boxes: stay calm; give space; listen and acknowledge; offer choices; one person leads; reduce stimulation; address the cause. An eighth box notes that restrictive interventions are a last resort.",
     ["Stay calm: slow, low voice, relaxed posture, open hands.", "Give space: respect personal space, avoid blocking exits, stand at an angle.", "Listen and acknowledge.", "Offer choices and solutions; be honest about what is possible.",
      "One person leads the conversation.", "Reduce stimulation: a quieter area, fewer people.", "Look for and address the cause: pain, hunger, waiting, misunderstanding.", "Restrictive interventions are a last resort; avoid prone restraint."],
     terms=["Stay calm", "Give space", "Listen and acknowledge", "Offer choices", "One person leads", "Reduce stimulation", "cause", "last resort", "Prone"],
     cols=4, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Stay calm", "col": 0, "row": 0, "note": "low voice, open hands", "colour": "a1"}, {"label": "Give space", "col": 1, "row": 0, "note": "don't block exits; stand at an angle", "colour": "a1"},
             {"label": "Listen and acknowledge", "col": 2, "row": 0, "note": "\"I can see you're frustrated\"", "colour": "a5"}, {"label": "Offer choices", "col": 3, "row": 0, "note": "be honest about what's possible", "colour": "a5"},
             {"label": "One person leads", "col": 0, "row": 1, "note": "others give space", "colour": "a4"}, {"label": "Reduce stimulation", "col": 1, "row": 1, "note": "quieter area, fewer people", "colour": "a4"},
             {"label": "Address the cause", "col": 2, "row": 1, "note": "pain, hunger, waiting", "colour": "a4"}, {"label": "Last resort only", "col": 3, "row": 1, "note": "restrictive interventions; never prone if avoidable", "colour": "bad"}])

B.mk("u12-26", "nurs-chime", "radial", "CHIME: what personal recovery involves",
     "Personal recovery is living a satisfying, hopeful life with or without symptoms. CHIME names the processes people describe; services support them rather than define them.",
     "Personal recovery in the centre with five processes around it: connectedness, hope, identity, meaning and empowerment.",
     ["Connectedness: relationships and community.", "Hope and optimism about the future.", "Identity: rebuilding a positive sense of self beyond illness.", "Meaning in life: purpose, roles and spirituality.", "Empowerment: personal responsibility, control and strengths."],
     terms=["CHIME", "Connectedness", "Hope", "Identity", "Meaning", "Empowerment"],
     count=6, inward=False, centre={"label": "Personal recovery", "note": "CHIME"},
     arms=[{"label": "Connectedness", "note": "relationships, community", "dir": 0}, {"label": "Hope", "note": "optimism about the future", "dir": 72},
           {"label": "Identity", "note": "a self beyond illness", "dir": 144}, {"label": "Meaning", "note": "purpose, roles, spirituality", "dir": 216},
           {"label": "Empowerment", "note": "control, strengths", "dir": 288}])

B.mk("u12-28", "nurs-observation-levels", "layers", "Levels of therapeutic observation",
     "Higher levels are more intrusive, so the level is the least needed for safety and is reviewed regularly. At every level observation should be engagement: talking with the person, not just watching.",
     "Four layers from least to most intensive: general observation; intermittent checks at set intervals; within eyesight; within arm's length. Names vary locally.",
     ["General observation.", "Intermittent: checks at set intervals.", "Within eyesight.", "Within arm's length.", "Observation should be therapeutic engagement, reviewed regularly, balancing safety with intrusiveness."],
     terms=["general", "intermittent", "within eyesight", "within arm's length", "therapeutic engagement"],
     shape="stack", count=4, expect=["General", "Intermittent", "Within eyesight", "Within arm's length"], arrowLabel="more intensive, and more intrusive",
     items=[{"label": "General", "detail": "knowing where the person is", "colour": "good"}, {"label": "Intermittent", "detail": "checks at set intervals", "colour": "a1"},
            {"label": "Within eyesight", "detail": "continuous", "colour": "a3"}, {"label": "Within arm's length", "detail": "the highest level", "colour": "bad"}])

B.mk("u12-23", "nurs-mca-or-mha", "decision-tree", "Mental Capacity Act or Mental Health Act?",
     "Detention under the MHA authorises treatment for the mental disorder, not everything. A detained person's physical treatment still needs their consent, or the MCA if they lack capacity, unless it treats the disorder or its direct consequences.",
     "A decision. Is this assessment or treatment of mental disorder, or its direct consequences? If not, it is a physical health or care decision: the person's consent, or the MCA if they lack capacity. If so, does the person need detention in hospital and meet the MHA criteria? If yes, the MHA applies, with or without capacity; if no, the MHA does not: seek consent, or use the MCA if they lack capacity.",
     ["The Mental Health Act is used for assessing or treating mental disorder in hospital when a person, with or without capacity, needs detention and the criteria are met.",
      "The Mental Capacity Act applies to physical health decisions for people who lack capacity, such as treating a chest infection in someone with dementia.",
      "Detention doesn't authorise physical treatment without consent unless it is for the mental disorder or its direct consequences."],
     terms=["Mental Health Act", "mental disorder", "detention", "criteria", "Mental Capacity Act", "physical health", "lack capacity", "direct consequences"],
     start="md", nodes={"md": {"q": "Is it assessment or treatment of mental disorder, or its direct consequences?", "yes": "det", "no": "phys"},
                        "phys": {"outcome": "Physical health or care decision: consent, or the MCA if they lack capacity", "tone": "neutral"},
                        "det": {"q": "Does the person need detention in hospital, and are the MHA criteria met?", "yes": "mha", "no": "nomha"},
                        "mha": {"outcome": "The MHA applies, with or without capacity", "tone": "warn"},
                        "nomha": {"outcome": "Not the MHA: consent, or the MCA if they lack capacity", "tone": "good"}})

B.mk("u12-01", "nurs-biopsychosocial", "radial", "The biopsychosocial model",
     "Mental health reflects biological, psychological and social factors acting together, so care looks at all three rather than treating a diagnosis alone.",
     "A hub labelled mental health with three arms feeding in: biological (genetics, brain chemistry, physical illness), psychological (thoughts, coping, trauma) and social (relationships, poverty, discrimination).",
     ["Biological: genetics, brain chemistry, physical illness.", "Psychological: thoughts, coping, trauma.", "Social: relationships, poverty, discrimination.", "The factors interact."],
     terms=["Biopsychosocial model", "biological", "psychological", "social", "genetics", "trauma", "poverty", "discrimination"],
     count=4, centre={"label": "Mental health", "note": "interacting factors"},
     arms=[{"label": "Biological", "note": "genetics, brain chemistry, physical illness", "dir": 0},
           {"label": "Psychological", "note": "thoughts, coping, trauma", "dir": 120},
           {"label": "Social", "note": "relationships, poverty, discrimination", "dir": 240}])

B.mk("u12-01", "nurs-stress-vulnerability", "blocks", "The stress-vulnerability model",
     "Illness occurs when stress exceeds a person's threshold. Someone more vulnerable crosses it with less stress, which is why reducing stress and building resilience reduces relapse.",
     "A two-by-two grid. Columns: low stress, high stress. Rows: low vulnerability, high vulnerability. Low vulnerability with low or high stress usually stays well, though very high stress can still cross the threshold; high vulnerability with low stress stays well; high vulnerability with high stress crosses the threshold and illness occurs.",
     ["Zubin and Spring: people have different vulnerabilities.", "Illness occurs when stress exceeds a person's threshold.", "Reducing stress and building resilience reduces relapse."],
     terms=["Stress-vulnerability model", "Zubin and Spring", "vulnerabilities", "threshold", "resilience", "relapse"],
     cols=3, rows=3, cover=False, rowH=80, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Low stress", "col": 1, "row": 0, "colour": "muted"}, {"label": "High stress", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Low vulnerability", "col": 0, "row": 1, "colour": "muted"}, {"label": "High vulnerability", "col": 0, "row": 2, "colour": "muted"},
             {"label": "Stays well", "col": 1, "row": 1, "note": "well below the threshold", "colour": "good"},
             {"label": "Usually copes", "col": 2, "row": 1, "note": "a high threshold", "colour": "a3"},
             {"label": "Stays well", "col": 1, "row": 2, "note": "if stress is kept low", "colour": "a3"},
             {"label": "Illness or relapse", "col": 2, "row": 2, "note": "stress exceeds the threshold", "colour": "bad"}])

B.mk("u12-02", "nurs-five-ps", "process", "Formulation: the 5 Ps",
     "A formulation is a shared story of why this is happening now and what keeps it going. Protective factors are part of it, not an afterthought: they point to what will help.",
     "A chain: predisposing factors (what made the person vulnerable), then precipitating factors (what triggered it now), then the presenting problem, then perpetuating factors (what keeps it going). Protective factors (strengths and supports) sit beneath the chain.",
     ["Predisposing: what made the person vulnerable.", "Precipitating: what triggered it now.", "Presenting problem.", "Perpetuating: what keeps it going.", "Protective: strengths and supports.", "It guides a care plan that makes sense to the person."],
     terms=["formulation", "5 Ps", "presenting problem", "predisposing", "precipitating", "perpetuating", "protective"],
     kind="chain", end="protective factors: strengths and supports that point to what will help",
     steps=[{"label": "Predisposing", "note": "why vulnerable"}, {"label": "Precipitating", "note": "why now"},
            {"label": "Presenting problem", "note": "in their words"}, {"label": "Perpetuating", "note": "what keeps it going"}])

B.mk("u12-02", "nurs-mh-screening-tools", "blocks", "Screening tools in mental health assessment",
     "Each tool answers one narrow question. They support a conversation, never replace it.",
     "Five boxes: PHQ-9 for depression, GAD-7 for anxiety, AUDIT or AUDIT-C for alcohol, EPDS for perinatal depression, and HoNOS for outcomes. A bar underneath: tools support but don't replace a conversation.",
     ["PHQ-9: depression.", "GAD-7: anxiety.", "AUDIT or AUDIT-C: alcohol.", "EPDS: perinatal depression.", "HoNOS: outcomes."],
     terms=["PHQ-9", "GAD-7", "AUDIT", "EPDS", "HoNOS", "don't replace a conversation"],
     cols=5, rows=2, cover=True, rowH=80,
     blocks=[{"label": "PHQ-9", "col": 0, "row": 0, "note": "depression", "colour": "a1"}, {"label": "GAD-7", "col": 1, "row": 0, "note": "anxiety", "colour": "a2"},
             {"label": "AUDIT-C", "col": 2, "row": 0, "note": "alcohol", "colour": "a4"}, {"label": "EPDS", "col": 3, "row": 0, "note": "perinatal depression", "colour": "a5"},
             {"label": "HoNOS", "col": 4, "row": 0, "note": "outcomes", "colour": "a3"},
             {"label": "Tools support, but don't replace, a conversation", "col": 0, "row": 1, "cs": 5, "colour": "good"}])

B.mk("u12-05", "nurs-oars", "blocks", "OARS: core counselling skills",
     "OARS keeps the person doing most of the talking. Summaries are especially useful at the end of a conversation and before changing topic.",
     "Four boxes: open questions, affirmations, reflections and summaries, each with an example. Underneath: avoid premature reassurance, advice-giving, judgement or arguing.",
     ["Open questions.", "Affirmations.", "Reflections.", "Summaries.", "Avoid premature reassurance, advice-giving, judgement or arguing."],
     terms=["OARS", "pen questions", "ffirmations", "eflections", "ummaries", "premature reassurance"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Open questions", "col": 0, "row": 0, "note": "\"How have things been?\"", "colour": "a1"},
             {"label": "Affirmations", "col": 1, "row": 0, "note": "\"It took courage to come.\"", "colour": "a2"},
             {"label": "Reflections", "col": 2, "row": 0, "note": "\"It sounds exhausting.\"", "colour": "a3"},
             {"label": "Summaries", "col": 3, "row": 0, "note": "pull it together; check you understood", "colour": "a4"},
             {"label": "Avoid: premature reassurance, advice-giving, judgement, arguing", "col": 0, "row": 1, "cs": 4, "colour": "bad"}])

B.mk("u12-05", "nurs-mh-comm-situations", "blocks", "Adapting communication",
     "The same skills, adjusted for the situation. Asking directly about suicide does not put the idea into someone's head; it gives them permission to talk.",
     "Four boxes. Psychosis: don't argue or agree with delusions, acknowledge feelings, keep it simple and calm. Distress and anger: stay calm, give space, acknowledge feelings. Suicidal thoughts: ask directly and listen without judgement. Cognitive impairment: short sentences, one question at a time, visual cues.",
     ["Psychosis: acknowledge feelings; don't argue or agree with delusions.", "Distress and anger: stay calm, give space.", "Suicidal thoughts: ask directly.", "Cognitive impairment: short sentences, one question at a time."],
     terms=["Psychosis", "delusions", "Distress and anger", "Suicidal thoughts", "ask directly", "Cognitive impairment", "one question at a time"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Psychosis", "col": 0, "row": 0, "note": "acknowledge feelings (\"that sounds frightening\"); neither argue nor agree", "colour": "a5"},
             {"label": "Distress and anger", "col": 1, "row": 0, "note": "stay calm, listen, give space", "colour": "a4"},
             {"label": "Suicidal thoughts", "col": 0, "row": 1, "note": "ask directly; listen without judgement", "colour": "bad"},
             {"label": "Cognitive impairment", "col": 1, "row": 1, "note": "short sentences, one question at a time, visual cues", "colour": "a1"}])

B.mk("u12-07", "nurs-depression-symptoms", "blocks", "Recognising depression",
     "At least one core symptom must be present for two weeks or more. Severe depression can include psychotic features or stopping eating and drinking.",
     "Two core symptoms across the top: persistently low mood and anhedonia, for at least two weeks. Below, six other symptoms: fatigue; sleep and appetite changes; poor concentration; worthlessness or guilt; psychomotor slowing or agitation; thoughts of death or suicide.",
     ["Core: persistently low mood and anhedonia for at least two weeks.", "Other: fatigue, sleep and appetite change, poor concentration, worthlessness or guilt, psychomotor change, thoughts of death or suicide."],
     terms=["Core symptoms", "low mood", "anhedonia", "two weeks", "fatigue", "concentration", "worthlessness", "psychomotor", "suicide"],
     cols=3, rows=3, cover=True, rowH=80,
     blocks=[{"label": "Low mood", "col": 0, "row": 0, "note": "persistent: core", "colour": "a5"},
             {"label": "Anhedonia", "col": 1, "row": 0, "note": "loss of interest or pleasure: core", "colour": "a5"},
             {"label": "≥ 2 weeks", "col": 2, "row": 0, "note": "at least one core symptom", "colour": "muted"},
             {"label": "Fatigue", "col": 0, "row": 1, "colour": "a1"}, {"label": "Sleep, appetite", "col": 1, "row": 1, "note": "changes", "colour": "a1"},
             {"label": "Poor concentration", "col": 2, "row": 1, "colour": "a1"}, {"label": "Worthlessness, guilt", "col": 0, "row": 2, "colour": "a2"},
             {"label": "Slowing or agitation", "col": 1, "row": 2, "note": "psychomotor", "colour": "a2"},
             {"label": "Thoughts of death", "col": 2, "row": 2, "note": "always ask about suicide", "colour": "bad"}])

B.mk("u12-07", "nurs-stepped-care", "layers", "Stepped care for depression",
     "Start with the least intensive treatment that is likely to work and step up if it doesn't. More severe depression may start higher up.",
     "Four steps from least to most intensive: guided self-help and behavioural activation; high-intensity therapy such as CBT or interpersonal therapy; therapy combined with an antidepressant; specialist care, including ECT for severe, life-threatening depression.",
     ["Least intensive effective treatment first, stepping up as needed.", "Guided self-help, behavioural activation, CBT, interpersonal therapy.", "Antidepressants such as SSRIs by shared decision.", "ECT for severe, life-threatening depression."],
     terms=["stepped care", "guided self-help", "behavioural activation", "cognitive behavioural therapy", "Antidepressants", "Combination treatment", "ECT"],
     shape="stack", count=4, expect=["Guided self-help", "High-intensity therapy", "Combination", "Specialist"], arrowLabel="step up if not improving",
     items=[{"label": "Guided self-help", "detail": "behavioural activation, NHS Talking Therapies", "colour": "good"},
            {"label": "High-intensity therapy", "detail": "CBT, interpersonal therapy, counselling; or an SSRI", "colour": "a1"},
            {"label": "Combination", "detail": "therapy plus an antidepressant for more severe depression", "colour": "a3"},
            {"label": "Specialist", "detail": "ECT for severe, life-threatening depression", "colour": "bad"}])

B.mk("u12-13", "nurs-antipsychotic-effects", "radial", "Antipsychotic side effects",
     "Side effects vary between medicines and drive people to stop them. Neuroleptic malignant syndrome is rare but an emergency: stop the antipsychotic and escalate.",
     "Antipsychotics in the centre with six effects: extrapyramidal effects (stiffness, tremor, akathisia, dystonia); tardive dyskinesia with long-term use; metabolic effects (weight, diabetes, cholesterol); raised prolactin; sedation; QTc prolongation. Neuroleptic malignant syndrome is the emergency.",
     ["Extrapyramidal: stiffness, tremor, akathisia, acute dystonia.", "Tardive dyskinesia with long-term use.", "Metabolic: weight gain, diabetes, raised cholesterol.", "Raised prolactin.", "Sedation.", "QTc prolongation.", "Neuroleptic malignant syndrome: fever, rigidity, confusion, autonomic instability."],
     terms=["extrapyramidal", "akathisia", "tardive dyskinesia", "metabolic effects", "prolactin", "sedation", "QTc prolongation", "Neuroleptic malignant syndrome"],
     count=7, inward=False, centre={"label": "Antipsychotics", "note": "NMS: stop and escalate"},
     arms=[{"label": "Extrapyramidal", "note": "stiffness, tremor, akathisia", "dir": 0}, {"label": "Tardive dyskinesia", "note": "long-term use", "dir": 60},
           {"label": "Metabolic", "note": "weight, diabetes, lipids", "dir": 120}, {"label": "Raised prolactin", "dir": 180},
           {"label": "Sedation", "dir": 240}, {"label": "QTc prolongation", "note": "ECG", "dir": 300}])

B.mk("u12-13", "nurs-clozapine-safety", "blocks", "Clozapine safety",
     "Clozapine works when other antipsychotics haven't, but needs blood monitoring and attention to four other dangers. Constipation can kill through bowel obstruction.",
     "A timeline of blood monitoring across the top: weekly for 18 weeks, fortnightly to one year, then monthly. Below, four dangers: constipation, myocarditis early on, smoking changes altering levels, and missed doses over about 48 hours needing retitration.",
     ["Blood monitoring for neutropenia: weekly for 18 weeks, fortnightly up to a year, then monthly.", "Constipation can be fatal.", "Myocarditis, especially early.", "Starting or stopping smoking changes levels.", "Missed doses over about 48 hours need retitration."],
     terms=["Blood monitoring", "neutropenia", "18 weeks", "fortnightly", "monthly", "constipation", "myocarditis", "Smoking", "48 hours", "retitration"],
     cols=4, rows=2, cover=False, rowH=90,
     blocks=[{"label": "Weeks 1–18", "col": 0, "row": 0, "note": "blood test weekly", "colour": "a5"},
             {"label": "To 1 year", "col": 1, "row": 0, "note": "fortnightly", "colour": "a1"},
             {"label": "After 1 year", "col": 2, "row": 0, "note": "monthly", "colour": "a3"},
             {"label": "Why", "col": 3, "row": 0, "note": "neutropenia, agranulocytosis", "colour": "muted"},
             {"label": "Constipation", "col": 0, "row": 1, "note": "can be fatal: treat proactively", "colour": "bad"},
             {"label": "Myocarditis", "col": 1, "row": 1, "note": "especially early", "colour": "bad"},
             {"label": "Smoking change", "col": 2, "row": 1, "note": "toxicity or relapse: tell the prescriber", "colour": "a4"},
             {"label": "Missed > 48 h", "col": 3, "row": 1, "note": "retitrate on medical advice", "colour": "a4"}])

B.mk("u12-14", "nurs-pd-care", "radial", "Principles of care in personality disorder",
     "Consistency across the whole team matters more than any single intervention. Labels such as \"attention-seeking\" are harmful and inaccurate: the distress is real.",
     "Five arms around consistent, compassionate care: consistency with clear boundaries; validation; collaborative crisis plans; avoiding stigma; supervision and team support. Risk is reviewed regularly.",
     ["Consistency: agreed, team-wide approaches and clear boundaries.", "Validation.", "Collaborative crisis plans.", "Avoid stigma.", "Supervision and team support."],
     terms=["Consistency", "Validation", "Collaborative crisis plans", "Avoid stigma", "Supervision", "attention-seeking"],
     count=6, centre={"label": "Consistent, compassionate care"},
     arms=[{"label": "Consistency", "note": "team-wide approach, clear boundaries", "dir": 0}, {"label": "Validation", "note": "emotions make sense", "dir": 72},
           {"label": "Crisis plan", "note": "agreed with the person", "dir": 144}, {"label": "No stigmatising labels", "note": "distress is real", "dir": 216},
           {"label": "Supervision", "note": "support for staff", "dir": 288}])

B.mk("u12-18", "nurs-safety-plan", "layers", "A safety plan",
     "Written with the person, in their words, and worked through in order: if one step doesn't help, move to the next. Everyone should leave knowing how to get help.",
     "Five steps from top to bottom: my warning signs; things I can do myself; people and places that help; professionals and crisis lines; making my environment safer.",
     ["Warning signs.", "Coping strategies.", "People and places that help.", "Professional contacts.", "Ways to make the environment safer."],
     terms=["safety plan", "warning signs", "coping strategies", "people and places", "professional contacts", "environment safer"],
     shape="stack", count=5, expect=["Warning signs", "Coping", "People and places", "Professionals", "Safer environment"], arrowLabel="if it doesn't help, move down",
     items=[{"label": "Warning signs", "detail": "how I know a crisis is building", "colour": "a5"},
            {"label": "Coping", "detail": "things I can do on my own", "colour": "a1"},
            {"label": "People and places", "detail": "who and where helps me", "colour": "a2"},
            {"label": "Professionals", "detail": "team, crisis line, 111, 999", "colour": "a3"},
            {"label": "Safer environment", "detail": "reduce access to means", "colour": "good"}])

B.mk("u12-19", "nurs-suicide-explore", "radial", "Exploring suicidal thoughts",
     "Ask directly, then explore. Use professional judgement and formulation rather than a risk score: risk tools don't predict suicide.",
     "Suicidal thoughts in the centre with seven things to explore: nature and frequency of thoughts; intent; plans, including timing and method; access to means; preparations; previous attempts; and protective factors.",
     ["Nature and frequency of thoughts.", "Intent.", "Plans, including timing and method.", "Access to means.", "Preparations.", "Previous attempts.", "Protective factors: reasons for living, family, faith, hope."],
     terms=["Ask directly", "intent", "plans", "access to means", "preparations", "previous attempts", "protective factors", "risk scores"],
     count=8, inward=False, centre={"label": "\"Are you having thoughts of ending your life?\""},
     arms=[{"label": "Thoughts", "note": "nature, frequency", "dir": 0}, {"label": "Intent", "dir": 51}, {"label": "Plans", "note": "timing, method", "dir": 103},
           {"label": "Means", "note": "access", "dir": 154}, {"label": "Preparations", "note": "goodbyes, possessions", "dir": 206},
           {"label": "Previous attempts", "dir": 257}, {"label": "Protective factors", "note": "reasons for living", "dir": 309}])

B.mk("u12-19", "nurs-suicide-response", "process", "Responding to suicide risk",
     "The weeks after discharge from a mental health ward are among the highest-risk periods, especially the first week, so follow-up within 72 hours is expected.",
     "A chain: ask directly; explore intent, plans and means; agree a safety plan; reduce access to means; agree the level of support (community, crisis team or admission); follow up within 72 hours of discharge.",
     ["Agree a safety plan.", "Reduce access to means.", "Agree the level of support: community follow-up, crisis team or admission.", "Follow-up within 72 hours of discharge.", "Record your reasoning."],
     terms=["safety plan", "access to means", "crisis team", "admission", "72 hours", "record your reasoning"],
     kind="chain",
     steps=[{"label": "Ask directly", "note": "calmly"}, {"label": "Explore", "note": "intent, plans, means"}, {"label": "Safety plan", "note": "with the person"},
            {"label": "Reduce means", "note": "medicines, ligatures"}, {"label": "Level of support", "note": "community, crisis team, admission"},
            {"label": "Follow up", "note": "within 72 hours of discharge"}])

B.mk("u12-22", "nurs-part4-consent", "decision-tree", "Medicines under the MHA: the three-month rule",
     "Before giving medicine for mental disorder to a detained person, check the certificate. After three months, a capable, consenting person has a T2; otherwise a SOAD issues a T3.",
     "A decision. Has it been more than three months since medicine for mental disorder was first given in this detention? If not, it can be given under the Act. If so, does the person have capacity and consent? If yes, the approved clinician certifies it (T2). If no, a Second Opinion Appointed Doctor must certify it (T3).",
     ["After three months, treatment needs the person's capacity and consent certified by the approved clinician, or a SOAD certificate.", "Check T2 or T3 forms before giving medicines."],
     terms=["three months", "capacity and consent", "approved clinician", "Second Opinion Appointed Doctor", "T2", "T3"],
     start="t", nodes={"t": {"q": "More than three months since medicine for mental disorder was first given in this detention?", "yes": "c", "no": "early"},
                       "early": {"outcome": "Can be given under the Act; still seek consent", "tone": "good"},
                       "c": {"q": "Does the person have capacity and consent?", "yes": "t2", "no": "t3"},
                       "t2": {"outcome": "T2: certified by the approved clinician", "tone": "good"},
                       "t3": {"outcome": "T3: a SOAD must certify it", "tone": "warn"}})

B.mk("u12-22", "nurs-s17-leave", "process", "Section 17 leave",
     "Authorised leave is permission, not an instruction. Assess the person on the day: if their mental state or risk has changed, leave can be postponed.",
     "A chain: the responsible clinician grants leave; the conditions are documented (escorted or not, duration, destination); the nurse assesses mental state and risk before leave; leave; on return, review. If the person doesn't return, follow the AWOL policy and they can be returned under section 18.",
     ["Only the responsible clinician can grant leave.", "Documented with conditions.", "Assess mental state and risk before leave.", "AWOL: inform police, family and responsible clinician; return under section 18."],
     terms=["Section 17 leave", "responsible clinician", "conditions", "mental state and risk", "AWOL", "section 18"],
     kind="chain", end="not back? AWOL policy: inform police, family and RC; return under s18",
     steps=[{"label": "RC grants leave", "note": "only the responsible clinician"}, {"label": "Conditions recorded", "note": "escort, duration, destination"},
            {"label": "Assess on the day", "note": "mental state and risk"}, {"label": "Leave and return", "note": "review how it went"}])

B.mk("u12-24", "nurs-mh-safeguarding-risks", "blocks", "Safeguarding risks in mental health",
     "People using mental health services are at higher risk of abuse and exploitation, and services themselves can become abusive when restriction and closed cultures go unchallenged.",
     "Six boxes: exploitation, including cuckooing; domestic abuse; self-neglect; discrimination and hate crime; organisational abuse; and the children and dependants of the person (think family).",
     ["Exploitation: financial, cuckooing, sexual, criminal, radicalisation.", "Domestic abuse.", "Self-neglect.", "Discrimination and hate crime.", "Organisational abuse.", "Think family: children and young carers."],
     terms=["Exploitation", "cuckooing", "Domestic abuse", "Self-neglect", "hate crime", "Organisational abuse", "Think family", "young carers"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Exploitation", "col": 0, "row": 0, "note": "financial, cuckooing, sexual, criminal", "colour": "bad"},
             {"label": "Domestic abuse", "col": 1, "row": 0, "note": "ask routinely and safely", "colour": "bad"},
             {"label": "Self-neglect", "col": 2, "row": 0, "note": "and neglect by others", "colour": "a4"},
             {"label": "Hate crime", "col": 0, "row": 1, "note": "and discrimination", "colour": "a4"},
             {"label": "Organisational abuse", "col": 1, "row": 1, "note": "closed cultures, overuse of restriction", "colour": "a5"},
             {"label": "Think family", "col": 2, "row": 1, "note": "children, young carers", "colour": "a1"}])

B.mk("u12-27", "nurs-cmhn-role", "radial", "The community mental health nurse",
     "Care coordination makes the nurse the person's main point of contact. Missed appointments are a reason to find out why, not to close the case.",
     "Care coordination in the centre, with six parts of the role: holistic assessment and care planning; medication monitoring including depots and clozapine; psychological interventions and family work; physical health checks; housing, benefits and work; risk and safety planning.",
     ["Holistic assessment and care planning.", "Care coordination: the main point of contact.", "Medication monitoring, including depot injections and clozapine.", "Psychological interventions, psychoeducation and family work.", "Physical health checks.", "Housing, benefits, work.", "Risk assessment and safety planning."],
     terms=["Care coordination", "care planning", "depot injections", "clozapine", "psychoeducation", "Physical health", "housing", "safety planning"],
     count=7, inward=False, centre={"label": "Care coordination", "note": "the main point of contact"},
     arms=[{"label": "Assessment", "note": "and care planning", "dir": 0}, {"label": "Medicines", "note": "depots, clozapine", "dir": 60},
           {"label": "Therapy", "note": "psychoeducation, family work", "dir": 120}, {"label": "Physical health", "dir": 180},
           {"label": "Social", "note": "housing, benefits, work", "dir": 240}, {"label": "Risk", "note": "safety plans, relapse", "dir": 300}])

B.mk("u12-29", "nurs-secure-levels", "layers", "Levels of secure care",
     "Security rises from low to high secure. At every level, physical and procedural security are combined with relational security: knowing the person well.",
     "Three layers from least to most secure: low secure, medium secure, high secure (Ashworth, Broadmoor, Rampton; the State Hospital at Carstairs).",
     ["Low, medium and high secure services.", "High secure hospitals: Ashworth, Broadmoor and Rampton; the State Hospital at Carstairs.", "Community forensic teams and liaison and diversion."],
     terms=["Low secure", "medium secure", "high secure", "Ashworth", "Broadmoor", "Rampton", "Carstairs"],
     shape="stack", count=3, expect=["Low secure", "Medium secure", "High secure"], arrowLabel="more physical, procedural and relational security",
     items=[{"label": "Low secure", "detail": "locally based", "colour": "a1"},
            {"label": "Medium secure", "detail": "regional units", "colour": "a3"},
            {"label": "High secure", "detail": "Ashworth, Broadmoor, Rampton; Carstairs", "colour": "bad"}])

B.mk("u12-29", "nurs-security-types", "blocks", "Three kinds of security",
     "Locks and searches alone don't keep people safe. Relational security, knowing the person, notices changes before they become incidents.",
     "Three boxes: physical security (fences, locks); procedural security (searches, policies); and relational security (knowing the person: See, Think, Act). All three combine for safety.",
     ["Physical: fences, locks.", "Procedural: searches, policies.", "Relational: knowing the person well and using that knowledge (See, Think, Act)."],
     terms=["Relational security", "physical", "procedural", "See, Think, Act", "fences", "searches"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Physical", "col": 0, "row": 0, "note": "fences, locks", "colour": "a1"},
             {"label": "Procedural", "col": 1, "row": 0, "note": "searches, policies", "colour": "a3"},
             {"label": "Relational", "col": 2, "row": 0, "note": "knowing the person: See, Think, Act", "colour": "good"},
             {"label": "Safety comes from all three together", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u12-30", "nurs-three-ds", "blocks", "Dementia, delirium or depression?",
     "They can look alike and often coexist. Any sudden change in an older person needs a search for a physical cause: delirium is a medical emergency.",
     "Three columns compared across three rows. Onset: dementia gradual; delirium acute; depression over weeks. Course: dementia progressive; delirium fluctuating; depression persistent low mood. Attention and awareness: dementia consciousness normal; delirium attention and awareness impaired; depression slowed thinking and poor concentration that can mimic dementia.",
     ["Dementia: gradual, progressive; consciousness normal.", "Delirium: acute, fluctuating attention and awareness; usually a physical cause; an emergency.", "Depression: low mood and slowed thinking can mimic dementia (pseudodementia).", "Delirium on top of dementia is common."],
     terms=["Dementia", "Delirium", "Depression", "gradual", "acute", "fluctuating", "consciousness is normal", "pseudodementia", "medical emergency"],
     cols=4, rows=4, cover=False, rowH=80, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Dementia", "col": 1, "row": 0, "colour": "a1"}, {"label": "Delirium", "col": 2, "row": 0, "note": "an emergency", "colour": "bad"},
             {"label": "Depression", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Onset", "col": 0, "row": 1, "colour": "muted"}, {"label": "Gradual", "col": 1, "row": 1, "note": "months to years", "colour": "a1"},
             {"label": "Acute", "col": 2, "row": 1, "note": "hours to days", "colour": "bad"}, {"label": "Weeks", "col": 3, "row": 1, "note": "often after loss", "colour": "a5"},
             {"label": "Course", "col": 0, "row": 2, "colour": "muted"}, {"label": "Progressive", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Fluctuating", "col": 2, "row": 2, "colour": "bad"}, {"label": "Persistent low mood", "col": 3, "row": 2, "colour": "a5"},
             {"label": "Attention", "col": 0, "row": 3, "colour": "muted"}, {"label": "Alert", "col": 1, "row": 3, "note": "consciousness normal", "colour": "a1"},
             {"label": "Inattentive", "col": 2, "row": 3, "note": "physical cause", "colour": "bad"}, {"label": "Slowed", "col": 3, "row": 3, "note": "can mimic dementia", "colour": "a5"}])

B.mk("u12-31", "nurs-mh-placement-prep", "blocks", "Preparing for a mental health placement",
     "Know how to call for help before you need to. Learn the alarm and safety procedures on your first day.",
     "Four boxes: practical (alarms, lone working, items you can bring, mandatory training, dress code); emotional (distressing stories, self-harm, aggression, restrictive practice; supervision and wellbeing); learning goals (linked to the proficiencies and practice assessment document); professional boundaries (self-disclosure, no social media contact).",
     ["Practical: personal safety, alarms, lone working, mandatory training, dress code.", "Emotional: reflect, use supervision, look after your wellbeing.", "Learning goals linked to the proficiencies.", "Professional boundaries."],
     terms=["personal safety", "alarms", "lone working", "Emotional preparation", "supervision", "Learning goals", "proficiencies", "Professional boundaries", "social media"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Practical", "col": 0, "row": 0, "note": "alarms, lone working, ward rules, training, dress code", "colour": "a1"},
             {"label": "Emotional", "col": 1, "row": 0, "note": "distressing stories, aggression; use supervision", "colour": "a5"},
             {"label": "Learning goals", "col": 0, "row": 1, "note": "linked to the proficiencies and your PAD", "colour": "a3"},
             {"label": "Boundaries", "col": 1, "row": 1, "note": "careful self-disclosure; no social media contact", "colour": "a4"}])

B.mk("u12-32", "nurs-mh-case-study", "process", "Structuring a mental health case study",
     "Anonymise fully: unusual events, locations or offences can identify a person even without a name.",
     "A chain: anonymise; presentation, mental state and history; formulation using the 5 Ps; interventions with evidence, law and ethics; recovery and the person's goals; reflection on your learning.",
     ["Anonymise fully.", "Presentation, mental state, history and context.", "Formulation, such as the 5 Ps.", "Interventions with evidence, legal frameworks and ethical issues.", "Recovery and the person's goals.", "Reflect on your learning."],
     terms=["Anonymise", "presentation", "formulation", "5 Ps", "evidence", "legal frameworks", "ethical issues", "recovery", "Reflect"],
     kind="chain",
     steps=[{"label": "Anonymise", "note": "no offences or local details"}, {"label": "Presentation", "note": "mental state, history"},
            {"label": "Formulation", "note": "the 5 Ps"}, {"label": "Interventions", "note": "evidence, MHA/MCA, ethics"},
            {"label": "Recovery", "note": "the person's goals"}, {"label": "Reflection", "note": "your learning"}])

B.reuse("u12-02", "nurs-mse", "The mental state examination")
B.reuse("u12-14", "nurs-trauma-informed-principles", "Principles of trauma-informed care")
B.reuse("u12-18", "nurs-self-harm-response", "Responding to self-harm")
B.reuse("u12-19", "nurs-safety-plan", "A safety plan")
B.reuse("u12-22", "nurs-mha-sections", "Common sections of the Mental Health Act")
B.reuse("u12-24", "nurs-safeguarding-response", "Responding to a safeguarding concern")
B.reuse("u12-30", "nurs-distress-causes", "Distressed behaviour is communication")
B.reuse("u12-30", "nurs-dementia-types", "Types of dementia")
B.reuse("u12-31", "nurs-boundary-continuum", "Professional boundaries")
B.reuse("u12-32", "nurs-gibbs-cycle", "Gibbs' reflective cycle")
B.reuse("u12-32", "nurs-driscoll", "Driscoll's What? model")
B.reuse("u12-32", "nurs-five-ps", "The 5 Ps of formulation")

B.save()
