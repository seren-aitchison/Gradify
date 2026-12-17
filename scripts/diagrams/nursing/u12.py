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

B.save()
