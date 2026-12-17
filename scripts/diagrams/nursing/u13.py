"""Nursing u13: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u13")
B.reuse("u13-10", "nurs-valid-consent", "Is this consent valid?")
B.mk("u13-02", "nurs-ld-levels", "layers", "Levels of learning disability",
     "Levels describe how much support a person needs, not their worth or potential, and the right support changes what is possible at every level.",
     "Four layers from mild (may live independently with some support) through moderate and severe to profound and multiple learning disabilities (PMLD), needing high levels of support for all aspects of life.",
     ["Mild: may live independently with some support; may not be known to services.", "Moderate: needs more support with daily living and communication.", "Severe: needs significant support; limited verbal communication.",
      "Profound and multiple learning disabilities (PMLD): profound learning disability with other disabilities, needing high levels of support for all aspects of life."],
     terms=["Mild", "Moderate", "Severe", "Profound and multiple learning disabilities", "PMLD", "live independently", "limited verbal communication"],
     shape="stack", count=4, expect=["Mild", "Moderate", "Severe", "PMLD"], arrowLabel="more support needed",
     items=[{"label": "Mild", "detail": "may live independently with some support", "colour": "good"}, {"label": "Moderate", "detail": "more support with daily living and communication", "colour": "a1"},
            {"label": "Severe", "detail": "significant support; limited verbal communication", "colour": "a5"}, {"label": "PMLD", "detail": "profound, with physical, sensory or health disabilities; support with all of life", "colour": "a3"}])

B.mk("u13-06", "nurs-communication-methods", "blocks", "Ways to support communication",
     "No single method suits everyone. Total communication uses every channel together, so a person can understand and be understood in whatever way works for them.",
     "Seven boxes: Makaton (signs and symbols with speech); PECS (exchanging pictures); objects of reference; easy read; Talking Mats; electronic communication aids; and total communication, using every method together.",
     ["Makaton: signs and symbols used with speech.", "PECS: exchanging pictures to communicate.", "Objects of reference: objects that represent activities, such as a cup for a drink.", "Easy read: simple words with pictures.",
      "Talking Mats: a visual framework for expressing views.", "Electronic communication aids: voice output devices, tablets.", "Total communication: speech, signs, symbols, objects, gestures, facial expression and touch together."],
     terms=["Makaton", "PECS", "Objects of reference", "Easy read", "Talking Mats", "Electronic communication aids", "Total communication"],
     cols=4, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Makaton", "col": 0, "row": 0, "note": "signs and symbols with speech", "colour": "a1"}, {"label": "PECS", "col": 1, "row": 0, "note": "exchanging pictures", "colour": "a1"},
             {"label": "Objects of reference", "col": 2, "row": 0, "note": "a cup means a drink", "colour": "a5"}, {"label": "Easy read", "col": 3, "row": 0, "note": "simple words with pictures", "colour": "a5"},
             {"label": "Talking Mats", "col": 0, "row": 1, "note": "a visual way to give views", "colour": "a4"}, {"label": "Electronic aids", "col": 1, "row": 1, "note": "voice output devices, tablets", "colour": "a4"},
             {"label": "Total communication", "col": 2, "row": 1, "note": "every method together: speech, signs, objects, touch", "colour": "a2", "cs": 2}])

B.mk("u13-07", "nurs-access-barriers", "blocks", "Barriers to healthcare for people with a learning disability",
     "Most barriers are created by services rather than by the person, which is why reasonable adjustments are a legal duty. Diagnostic overshadowing is one of the most dangerous.",
     "Six boxes: inaccessible booking and information; busy, noisy environments and long waits; communication difficulties and lack of time; diagnostic overshadowing; low expectations and lack of training; fear and previous bad experiences.",
     ["Inaccessible appointment systems and information.", "Busy, noisy environments and long waits.", "Communication difficulties and lack of time.", "Diagnostic overshadowing: symptoms attributed to the learning disability.",
      "Low expectations, lack of staff training, and reliance on carers who may not know the person well.", "Fear of procedures and previous bad experiences."],
     terms=["appointment systems", "noisy environments", "long waits", "Communication difficulties", "Diagnostic overshadowing", "Low expectations", "staff training", "Fear of procedures"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Booking and information", "col": 0, "row": 0, "note": "phone lines, online forms, inaccessible letters", "colour": "a1"},
             {"label": "Environment", "col": 1, "row": 0, "note": "busy, noisy, long waits", "colour": "a1"},
             {"label": "Communication and time", "col": 2, "row": 0, "note": "difficulties understanding; short appointments", "colour": "a5"},
             {"label": "Diagnostic overshadowing", "col": 0, "row": 1, "note": "symptoms put down to the learning disability", "colour": "bad"},
             {"label": "Low expectations", "col": 1, "row": 1, "note": "little training; relying on carers who don't know the person", "colour": "a3"},
             {"label": "Fear", "col": 2, "row": 1, "note": "of procedures; previous bad experiences", "colour": "a3"}])

B.mk("u13-08", "nurs-adjustments-pathway", "process", "Reasonable adjustments along the care pathway",
     "Adjustments are needed at every step, not only in the consulting room, and they are recorded and shared so the person doesn't have to ask again each time.",
     "A chain of six stages with examples: booking (easy read letters, first or last appointment); arrival (quiet waiting area, seen promptly); assessment (longer appointments, communication aids, adapted equipment); procedures (desensitisation, combining procedures under one anaesthetic); admission (a carer staying, side room); discharge (easy read information, follow-up).",
     ["Booking: easy read letters, phone reminders, flexible times, first or last appointment.", "Arrival: quiet waiting area, being seen promptly, familiar staff.", "Assessment: longer appointments, communication aids, carers present, adapted equipment.",
      "Procedures: desensitisation, sedation where agreed through best interests, combining procedures under one anaesthetic.", "Admission: a carer staying overnight, side room, routine maintained.", "Discharge: easy read information, follow-up, communication with community teams."],
     terms=["Booking", "easy read", "Arrival", "quiet waiting area", "Assessment", "longer appointments", "Procedures", "desensitisation", "one anaesthetic", "Admission", "Discharge"],
     kind="chain", expect=["Booking", "Arrival", "Assessment", "Procedures", "Admission", "Discharge"],
     steps=[{"label": "Booking", "note": "easy read; first or last appointment"}, {"label": "Arrival", "note": "quiet area; seen promptly"},
            {"label": "Assessment", "note": "longer; communication aids; adapted equipment"}, {"label": "Procedures", "note": "desensitisation; combine under one anaesthetic"},
            {"label": "Admission", "note": "carer stays; side room; routine"}, {"label": "Discharge", "note": "easy read; follow-up arranged"}])

B.mk("u13-11", "nurs-advocacy-types", "blocks", "Types of advocacy",
     "Advocacy ranges from people speaking for themselves to legally required independent advocates. Families advocate strongly, but their views may differ from the person's own.",
     "Six boxes: self-advocacy; peer advocacy; citizen advocacy; independent professional advocacy; family and carer advocacy; statutory advocacy (IMCAs, IMHAs and Care Act advocates).",
     ["Self-advocacy: people speaking up for themselves, often with self-advocacy groups such as People First.", "Peer advocacy: support from someone with similar experiences.", "Citizen advocacy: a long-term relationship with a volunteer.",
      "Independent professional advocacy: issue-based support from trained advocates.", "Family and carer advocacy, though their views may differ from the person's.", "Statutory advocacy: IMCAs, IMHAs and Care Act advocates."],
     terms=["Self-advocacy", "People First", "Peer advocacy", "Citizen advocacy", "Independent professional advocacy", "Family and carer advocacy", "Statutory advocacy", "IMCA", "IMHA", "Care Act advocate"],
     cols=3, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Self-advocacy", "col": 0, "row": 0, "note": "speaking up for themselves (People First)", "colour": "good"}, {"label": "Peer advocacy", "col": 1, "row": 0, "note": "someone with similar experiences", "colour": "a1"},
             {"label": "Citizen advocacy", "col": 2, "row": 0, "note": "a long-term volunteer relationship", "colour": "a1"}, {"label": "Independent professional", "col": 0, "row": 1, "note": "issue-based, trained advocates", "colour": "a5"},
             {"label": "Family and carers", "col": 1, "row": 1, "note": "strong, but may differ from the person", "colour": "a3"}, {"label": "Statutory", "col": 2, "row": 1, "note": "IMCA, IMHA, Care Act advocate", "colour": "a4"}])

B.mk("u13-11", "nurs-statutory-advocates", "blocks", "The three statutory advocates",
     "Each comes from a different Act and is triggered by different circumstances. Knowing which applies means referring early, before the decision is made.",
     "Three boxes. IMCA, under the Mental Capacity Act: serious medical treatment or accommodation changes for a person who lacks capacity and has no one appropriate to consult; also DoLS. IMHA, under the Mental Health Act: people detained or on community treatment orders. Care Act advocate (England): substantial difficulty taking part in assessments, care planning and safeguarding, with no appropriate person to help.",
     ["IMCA (Mental Capacity Act): serious medical treatment, accommodation changes and some safeguarding and care reviews, when a person lacks capacity and has no one appropriate to consult; also DoLS.",
      "IMHA (Mental Health Act): for people detained or on community treatment orders.", "Care Act advocate (England): for people with substantial difficulty taking part in assessments, care planning and safeguarding, with no appropriate person to help."],
     terms=["IMCA", "Mental Capacity Act", "serious medical treatment", "accommodation", "no one appropriate to consult", "IMHA", "Mental Health Act", "community treatment orders", "Care Act advocate", "substantial difficulty"],
     shows="IMCA, IMHA and Care Act advocates",
     cols=3, rows=1, cover=True, rowH=160, expect=["IMCA", "IMHA", "Care Act advocate"],
     blocks=[{"label": "IMCA", "col": 0, "row": 0, "note": "MCA: lacks capacity, no one appropriate to consult; serious treatment, moves; DoLS", "colour": "a1"},
             {"label": "IMHA", "col": 1, "row": 0, "note": "MHA: detained, or on a community treatment order", "colour": "a3"},
             {"label": "Care Act advocate", "col": 2, "row": 0, "note": "substantial difficulty taking part in assessment, planning, safeguarding", "colour": "a5"}])

B.mk("u13-12", "nurs-abc-functions", "process", "Functional assessment: finding what the behaviour is for",
     "Behaviour that challenges usually communicates a need. Recording what happens before and after it, and looking for setting events such as pain, reveals its function, which the PBS plan then meets another way.",
     "A chain: setting events (pain, poor sleep, illness) make behaviour more likely; an antecedent or trigger; the behaviour; the consequence. Together they point to the function: to get something (attention, an item, an activity, sensory input) or to escape or avoid something (demands, noise, pain, people).",
     ["Setting events, such as pain, poor sleep or illness.", "ABC charts record the antecedent, the behaviour and the consequence.", "Common functions: to get something (attention, an item, an activity, sensory input) or to escape or avoid something (demands, noise, pain, people).",
      "Always consider physical health causes such as pain, constipation, infection, seizures or medication side effects."],
     terms=["ABC charts", "antecedent", "behaviour", "consequence", "setting events", "triggers", "function", "get", "escape or avoid", "physical health causes"],
     kind="chain", expect=["Setting events", "Antecedent", "Behaviour", "Consequence"],
     steps=[{"label": "Setting events", "note": "pain, poor sleep, illness"}, {"label": "Antecedent", "note": "the trigger"}, {"label": "Behaviour", "note": "what happened"},
            {"label": "Consequence", "note": "what followed"}],
     end="The function: to get something, or to escape or avoid something")

B.mk("u13-12", "nurs-pbs-plan", "layers", "A positive behavioural support plan",
     "Most of a good PBS plan is proactive: meeting needs so the behaviour isn't needed. Reactive strategies are the smallest part and use the least restrictive option.",
     "Five layers: primary (proactive) strategies; teaching new skills; secondary strategies at early warning signs; reactive strategies when behaviour happens, least restrictive; post-incident support and review.",
     ["Primary (proactive) strategies: change the environment and support to meet needs and prevent behaviour.", "Teaching new skills: alternative ways to meet the same need, such as a way to ask for a break.",
      "Secondary strategies: what to do when early warning signs appear (redirection, reducing demands, offering choices).", "Reactive strategies: keeping everyone safe, using the least restrictive option.", "Post-incident support and review."],
     terms=["Primary", "proactive", "Teaching new skills", "Secondary strategies", "early warning signs", "Reactive strategies", "least restrictive", "Post-incident support"],
     shows="The parts of a PBS plan",
     shape="stack", count=5, expect=["Primary (proactive)", "Teaching new skills", "Secondary", "Reactive", "Post-incident"],
     items=[{"label": "Primary (proactive)", "detail": "meet needs: activity, communication, routines, health", "colour": "good"}, {"label": "Teaching new skills", "detail": "another way to meet the same need", "colour": "good"},
            {"label": "Secondary", "detail": "at early warning signs: redirect, reduce demands", "colour": "a3"}, {"label": "Reactive", "detail": "keep everyone safe; least restrictive option", "colour": "bad"},
            {"label": "Post-incident", "detail": "support and review", "colour": "a1"}])

B.mk("u13-14", "nurs-ld-health-conditions", "blocks", "Common causes of ill health and avoidable death",
     "Several of these kill people with learning disabilities far more often than the general population, and most are preventable or treatable when they are spotted early.",
     "Eight boxes: respiratory disease and aspiration pneumonia; constipation; epilepsy; dysphagia; weight, diabetes and heart disease; sensory impairments; dental disease, reflux and osteoporosis; cancer diagnosed late.",
     ["Respiratory disease, including aspiration pneumonia linked to dysphagia.", "Constipation, which can become life-threatening.", "Epilepsy and seizure-related deaths.", "Dysphagia, causing choking, aspiration and malnutrition.",
      "Obesity or underweight, diabetes, heart disease, thyroid disease.", "Hearing and vision loss, often undiagnosed.", "Dental disease, reflux, osteoporosis and fractures.", "Cancer: lower screening uptake can mean later diagnosis."],
     terms=["aspiration pneumonia", "Constipation", "life-threatening", "Epilepsy", "Dysphagia", "Obesity", "Sensory impairments", "Dental disease", "Cancer", "screening"],
     cols=4, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Respiratory", "col": 0, "row": 0, "note": "aspiration pneumonia", "colour": "bad"}, {"label": "Constipation", "col": 1, "row": 0, "note": "can become life-threatening", "colour": "bad"},
             {"label": "Epilepsy", "col": 2, "row": 0, "note": "seizure-related deaths", "colour": "bad"}, {"label": "Dysphagia", "col": 3, "row": 0, "note": "choking, aspiration, malnutrition", "colour": "a3"},
             {"label": "Weight and metabolic", "col": 0, "row": 1, "note": "obesity or underweight; diabetes; heart", "colour": "a5"}, {"label": "Sensory", "col": 1, "row": 1, "note": "hearing and vision loss missed", "colour": "a1"},
             {"label": "Teeth, reflux, bones", "col": 2, "row": 1, "note": "dental disease, reflux, osteoporosis", "colour": "a1"}, {"label": "Cancer", "col": 3, "row": 1, "note": "low screening uptake: later diagnosis", "colour": "a4"}])

B.mk("u13-20", "nurs-hospital-ld-risks", "blocks", "Risks to prevent in hospital",
     "Each of these has contributed to avoidable deaths. A learning disability or autism is never, on its own, a reason for a DNACPR decision.",
     "Four boxes: diagnostic overshadowing; inappropriate DNACPR decisions; delays in treatment from difficulties with procedures; missed care with nutrition, hydration and continence.",
     ["Diagnostic overshadowing: investigate changes properly.", "Inappropriate DNACPR: a learning disability or autism is never on its own a reason; decisions must be individual, discussed and recorded.",
      "Delays in treatment from difficulties with procedures such as blood tests; plan adjustments.", "Missed care: nutrition, hydration and continence needs."],
     terms=["Diagnostic overshadowing", "DNACPR", "never on its own", "Delays", "blood tests", "Missed care", "nutrition", "hydration", "continence"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Diagnostic overshadowing", "Inappropriate DNACPR", "Delays", "Missed care"],
     blocks=[{"label": "Diagnostic overshadowing", "col": 0, "row": 0, "note": "investigate every change properly", "colour": "bad"},
             {"label": "Inappropriate DNACPR", "col": 1, "row": 0, "note": "a learning disability is never on its own a reason", "colour": "bad"},
             {"label": "Delays", "col": 2, "row": 0, "note": "procedures such as blood tests: plan adjustments", "colour": "a3"},
             {"label": "Missed care", "col": 3, "row": 0, "note": "nutrition, hydration, continence", "colour": "a3"}])

B.mk("u13-24", "nurs-disability-models", "blocks", "Medical and social models of disability",
     "Where you locate the problem decides what you try to change. Most UK disability organisations support the social model: remove the barriers society puts up.",
     "Two boxes. The medical model sees disability as a problem within the person to be fixed. The social model sees people as disabled by barriers in society (attitudes, environments, systems), so removing barriers is key.",
     ["Medical model: disability as a problem within the person to be fixed.", "Social model: people are disabled by barriers in society (attitudes, environments, systems), so removing barriers is key.", "Most UK disability organisations support the social model."],
     terms=["Medical model", "within the person", "Social model", "barriers in society", "attitudes", "environments", "systems"],
     cols=2, rows=1, cover=True, rowH=120, expect=["Medical model", "Social model"],
     blocks=[{"label": "Medical model", "col": 0, "row": 0, "note": "the problem is within the person, to be fixed", "colour": "a3"},
             {"label": "Social model", "col": 1, "row": 0, "note": "people are disabled by barriers: attitudes, environments, systems. Remove them", "colour": "good"}])

B.mk("u13-24", "nurs-five-accomplishments", "radial", "O'Brien's five accomplishments",
     "A way to check whether a service is helping someone live an ordinary life: ask whether each of the five is growing in the person's life.",
     "An ordinary life in the centre, with O'Brien's five accomplishments around it: community presence, relationships, choice, respect and competence.",
     ["Community presence.", "Relationships.", "Choice.", "Respect.", "Competence."],
     terms=["O'Brien's five accomplishments", "community presence", "relationships", "choice", "respect", "competence"],
     shows="O'Brien's five accomplishments",
     count=6, inward=False, centre={"label": "An ordinary life", "note": "valued social roles"},
     arms=[{"label": "Community presence", "dir": 0}, {"label": "Relationships", "dir": 72}, {"label": "Choice", "dir": 144}, {"label": "Respect", "dir": 216}, {"label": "Competence", "dir": 288}])

B.mk("u13-01", "nurs-ld-history", "process", "From institutions to community: lessons from history",
     "Each scandal showed the same thing: closed environments, power imbalances and low expectations allow harm. Openness, advocacy and community inclusion protect people.",
     "A timeline: long-stay institutions for much of the 20th century; closure and community living from the 1970s; Valuing People (2001) with rights, independence, choice and inclusion; Winterbourne View (2011) exposes abuse; Transforming Care; Whorlton Hall (2019); Building the Right Support to reduce admissions.",
     ["Long-stay institutions.", "Closure from the 1970s onwards.", "Valuing People (2001).", "Winterbourne View (2011) and Whorlton Hall (2019) exposed abuse.", "Transforming Care and Building the Right Support."],
     terms=["long-stay institutions", "1970s", "Valuing People", "Winterbourne View", "Whorlton Hall", "Transforming Care", "Building the Right Support"],
     kind="chain", end="closed environments allow harm; openness, advocacy and inclusion protect",
     steps=[{"label": "Long-stay institutions", "note": "large, isolated"}, {"label": "1970s onwards", "note": "closure, community living"},
            {"label": "Valuing People", "note": "2001: rights, choice, inclusion"}, {"label": "Winterbourne View", "note": "2011: abuse exposed"},
            {"label": "Whorlton Hall", "note": "2019"}, {"label": "Building the Right Support", "note": "fewer admissions"}])

B.mk("u13-01", "nurs-avoidable-deaths", "blocks", "Why people with a learning disability die early",
     "People with learning disabilities die on average more than 20 years earlier. LeDeR reviews find the same avoidable factors again and again.",
     "A bar: more than 20 years earlier, many deaths avoidable (LeDeR). Below, four common factors: delays in recognising illness; diagnostic overshadowing; poor reasonable adjustments; inappropriate DNACPR decisions.",
     ["Often more than 20 years earlier.", "LeDeR reviews deaths in England.", "Delays in recognising illness.", "Diagnostic overshadowing.", "Poor reasonable adjustments.", "Inappropriate DNACPR decisions."],
     terms=["20 years earlier", "LeDeR", "delays in recognising illness", "diagnostic overshadowing", "reasonable adjustments", "DNACPR"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Dying 20+ years earlier: many deaths avoidable", "col": 0, "row": 0, "cs": 4, "note": "LeDeR reviews each death to learn", "colour": "bad"},
             {"label": "Delayed recognition", "col": 0, "row": 1, "note": "illness missed", "colour": "a4"},
             {"label": "Diagnostic overshadowing", "col": 1, "row": 1, "note": "symptoms blamed on the disability", "colour": "a4"},
             {"label": "No adjustments", "col": 2, "row": 1, "note": "care not adapted", "colour": "a4"},
             {"label": "Wrong DNACPR", "col": 3, "row": 1, "note": "inappropriate decisions", "colour": "a4"}])

B.mk("u13-03", "nurs-neurodev-conditions", "blocks", "Neurodevelopmental conditions",
     "These conditions often occur together and can mask each other, so assess the whole person rather than attributing everything to one known diagnosis.",
     "Six boxes: autism; ADHD (inattention, hyperactivity-impulsivity); cerebral palsy (movement and posture from early brain injury); FASD (alcohol before birth); Fragile X syndrome; tic disorders and Tourette syndrome. A bar beneath: they often co-occur with learning disability, epilepsy and sensory impairment.",
     ["Autism.", "ADHD: inattention and/or hyperactivity-impulsivity.", "Cerebral palsy: movement and posture.", "FASD: alcohol exposure before birth.", "Fragile X syndrome.", "Tic disorders, including Tourette syndrome.", "Conditions often occur together."],
     terms=["Autism", "ADHD", "Cerebral palsy", "Fetal alcohol spectrum disorder", "Fragile X syndrome", "Tourette syndrome", "occur together"],
     cols=3, rows=3, cover=True, rowH=84,
     blocks=[{"label": "Autism", "col": 0, "row": 0, "note": "communication, sensory, routine", "colour": "a1"},
             {"label": "ADHD", "col": 1, "row": 0, "note": "inattention, hyperactivity-impulsivity", "colour": "a2"},
             {"label": "Cerebral palsy", "col": 2, "row": 0, "note": "movement, posture: early brain injury", "colour": "a3"},
             {"label": "FASD", "col": 0, "row": 1, "note": "alcohol exposure before birth", "colour": "a4"},
             {"label": "Fragile X", "col": 1, "row": 1, "note": "a genetic cause", "colour": "a5"},
             {"label": "Tics, Tourette", "col": 2, "row": 1, "note": "and dyspraxia, DLD", "colour": "a1"},
             {"label": "They often co-occur, with each other and with epilepsy and sensory loss", "col": 0, "row": 2, "cs": 3, "colour": "bad"}])

B.mk("u13-04", "nurs-autism-features", "blocks", "What autism is",
     "Autism is a spectrum: needs vary widely. Most autistic people do not have a learning disability, though about a third or more of people with a learning disability are autistic.",
     "Three boxes: differences in social communication and interaction; restricted and repetitive patterns, including a need for routine; and sensory differences, over- or under-sensitive.",
     ["Social communication and interaction differences.", "Restricted and repetitive patterns, need for routine and predictability.", "Sensory differences: over- or under-sensitivity."],
     terms=["social communication and interaction", "Restricted and repetitive", "routine", "Sensory differences", "spectrum"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Social communication", "col": 0, "row": 0, "note": "non-verbal cues; literal understanding", "colour": "a1"},
             {"label": "Restricted, repetitive", "col": 1, "row": 0, "note": "routine, predictability, focused interests", "colour": "a3"},
             {"label": "Sensory differences", "col": 2, "row": 0, "note": "over- or under-sensitive: sound, light, touch, pain", "colour": "a5"}])

B.mk("u13-04", "nurs-autism-adjustments", "radial", "Healthcare adjustments for autistic people",
     "Small changes make care possible: preparation, a quiet space and literal language. Pain may be shown differently or not reported at all, so ask carers about usual behaviour.",
     "Six adjustments around better care: prepare the person with visual information; reduce sensory load; clear, literal language with processing time; respect routines and special interests; use the person's communication method; observe for pain.",
     ["Prepare people for appointments; use visual information.", "Reduce sensory load.", "Clear, literal language; allow processing time.", "Respect routines and special interests.", "Use the person's communication method.", "Pain may be expressed differently."],
     terms=["Prepare people", "Reduce sensory load", "literal language", "processing time", "special interests", "communication method", "Pain"],
     count=7, centre={"label": "Accessible care"},
     arms=[{"label": "Prepare", "note": "what, who, how long; visuals", "dir": 0}, {"label": "Less sensory load", "note": "quiet room, dim lights", "dir": 60},
           {"label": "Literal language", "note": "and processing time", "dir": 120}, {"label": "Routines", "note": "special interests calm", "dir": 180},
           {"label": "Their communication", "note": "and trusted people", "dir": 240}, {"label": "Watch for pain", "note": "ask carers what's usual", "dir": 300}])

B.mk("u13-04", "nurs-autistic-overload", "blocks", "Masking, overload and burnout",
     "Meltdowns and shutdowns are responses to overload, not deliberate behaviour: reduce demands and stimulation.",
     "Four boxes. Masking: suppressing autistic traits to fit in, which is exhausting. Meltdown: overwhelm and loss of control. Shutdown: withdrawal. Autistic burnout: exhaustion and loss of skills after prolonged stress. A bar: higher anxiety, depression and suicide risk.",
     ["Masking: suppressing autistic traits to fit in.", "Meltdowns: overwhelm, loss of control.", "Shutdowns: withdrawal.", "Autistic burnout.", "Higher anxiety, depression and suicide risk."],
     terms=["Masking", "Meltdowns", "shutdowns", "Autistic burnout", "not deliberate"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Masking", "col": 0, "row": 0, "note": "hiding traits to fit in: exhausting", "colour": "a1"},
             {"label": "Meltdown", "col": 1, "row": 0, "note": "overwhelm, loss of control", "colour": "a4"},
             {"label": "Shutdown", "col": 2, "row": 0, "note": "withdrawal", "colour": "a2"},
             {"label": "Burnout", "col": 3, "row": 0, "note": "exhaustion, loss of skills", "colour": "a5"},
             {"label": "Responses to overload, not deliberate: reduce demands and stimulation", "col": 0, "row": 1, "cs": 4, "colour": "good"}])

B.mk("u13-05", "nurs-down-syndrome-health", "radial", "Health conditions linked with Down syndrome",
     "Regular surveillance catches treatable problems. Hypothyroidism is common at every age, and dementia risk rises sharply from the 40s.",
     "Trisomy 21 in the centre with eight associated conditions: congenital heart disease (about half of babies); hearing loss; vision problems; hypothyroidism; obstructive sleep apnoea; coeliac disease and diabetes; atlanto-axial instability; early-onset dementia.",
     ["Congenital heart disease.", "Hearing loss.", "Vision problems.", "Hypothyroidism.", "Obstructive sleep apnoea.", "Coeliac disease, diabetes, leukaemia.", "Atlanto-axial instability.", "Early-onset dementia."],
     terms=["trisomy 21", "Congenital heart disease", "Hearing loss", "vision problems", "Hypothyroidism", "sleep apnoea", "coeliac disease", "Atlanto-axial instability", "Early-onset dementia"],
     count=9, inward=False, centre={"label": "Down syndrome", "note": "trisomy 21"},
     arms=[{"label": "Heart disease", "note": "about half of babies", "dir": 0}, {"label": "Hearing loss", "note": "glue ear", "dir": 45},
           {"label": "Vision", "note": "cataracts, keratoconus", "dir": 90}, {"label": "Hypothyroidism", "note": "check regularly", "dir": 135},
           {"label": "Sleep apnoea", "dir": 180}, {"label": "Coeliac, diabetes", "note": "leukaemia in childhood", "dir": 225},
           {"label": "Atlanto-axial instability", "note": "neurological signs", "dir": 270}, {"label": "Early dementia", "note": "risk from the 40s", "dir": 315}])

B.mk("u13-05", "nurs-ds-change-check", "process", "A change in someone with Down syndrome: is it dementia?",
     "Early dementia in Down syndrome often shows as changes in personality, behaviour or daily skills, or new seizures, rather than memory loss. Treatable causes come first.",
     "A chain: notice a change in behaviour, skills or personality, or new seizures; exclude hypothyroidism; exclude depression; check hearing and vision; check for sleep apnoea; compare with the baseline assessment; only then consider dementia.",
     ["Early signs: personality, behaviour, daily skills, new seizures.", "Exclude hypothyroidism, depression, hearing or vision loss, sleep apnoea.", "Baseline assessments in early adulthood help detect decline."],
     terms=["personality, behaviour, or daily skills", "new seizures", "hypothyroidism", "depression", "hearing or vision loss", "sleep apnoea", "Baseline"],
     kind="chain", end="then consider dementia, and plan support to maintain quality of life",
     steps=[{"label": "A change", "note": "behaviour, skills, seizures"}, {"label": "Thyroid", "note": "hypothyroidism?"},
            {"label": "Mood", "note": "depression?"}, {"label": "Hearing, vision", "note": "new loss?"},
            {"label": "Sleep", "note": "sleep apnoea?"}, {"label": "Baseline", "note": "compare with earlier skills"}])

B.mk("u13-09", "nurs-supported-decision", "process", "Supporting a person to make a decision",
     "Take all practicable steps before concluding someone lacks capacity. One verbal explanation is not enough.",
     "A chain: the right time and place; accessible information (easy read, pictures, objects, visits); small parts, time and repetition; involve people who know the person; speech and language therapy advice; record the steps taken.",
     ["Right time and place.", "Accessible formats: easy read, pictures, objects, demonstrations, real experiences.", "Small parts; allow time; repeat.", "Involve people who know the person.", "Speech and language therapy advice.", "Record the steps taken."],
     terms=["time and place", "accessible formats", "easy read", "Break information into small parts", "people who know the person", "speech and language therapy", "Record the steps"],
     kind="chain",
     steps=[{"label": "Time and place", "note": "calm, familiar"}, {"label": "Accessible info", "note": "easy read, objects, visits"},
            {"label": "Small parts", "note": "time, repetition"}, {"label": "People who know them", "note": "how they communicate"},
            {"label": "SLT advice"}, {"label": "Record", "note": "the steps taken"}])

B.mk("u13-13", "nurs-restrictive-practices", "blocks", "Restrictive practices and STOMP",
     "Every restrictive practice is a last resort: lawful, proportionate and the least restrictive option, with a plan to reduce it. Prone restraint should be avoided because of the risk of death.",
     "Five boxes for the types: physical restraint, seclusion, mechanical restraint, chemical restraint and environmental restriction. Beneath: last resort, least restrictive, with a reduction plan; avoid prone restraint; STOMP: review and reduce psychotropics given without a mental illness diagnosis.",
     ["Physical, seclusion, mechanical, chemical, environmental.", "Last resort, lawful, proportionate, least restrictive, with plans to reduce.", "Avoid prone restraint.", "STOMP: review and reduce psychotropics."],
     terms=["physical restraint", "seclusion", "mechanical restraint", "chemical restraint", "environmental restrictions", "last resort", "Prone restraint", "STOMP"],
     cols=5, rows=2, cover=True, rowH=84,
     blocks=[{"label": "Physical", "col": 0, "row": 0, "note": "never prone", "colour": "a4"}, {"label": "Seclusion", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Mechanical", "col": 2, "row": 0, "colour": "a4"}, {"label": "Chemical", "col": 3, "row": 0, "note": "STOMP: review, reduce", "colour": "a5"},
             {"label": "Environmental", "col": 4, "row": 0, "colour": "a4"},
             {"label": "Last resort · lawful · proportionate · least restrictive · plan to reduce", "col": 0, "row": 1, "cs": 5, "colour": "good"}])

B.mk("u13-13", "nurs-incident-cycle", "process", "Responding to an incident, and learning from it",
     "Each incident is information. Reviewing what happened and why, and looking for patterns, improves the PBS plan and prevents the next one.",
     "A cycle: during the incident stay calm, keep everyone safe and reduce demands; follow the PBS plan with the least restrictive response; afterwards check for injuries and support the person and staff; debrief and record; review patterns and update the plan.",
     ["Stay calm, keep everyone safe, reduce demands and stimulation, follow the PBS plan.", "Least restrictive response.", "Check for injuries, support the person and staff, debrief, record.", "Look for patterns to improve the plan."],
     terms=["Stay calm", "reduce demands", "PBS plan", "least restrictive", "injuries", "debrief", "patterns"],
     kind="cycle",
     steps=[{"label": "Calm and safe", "note": "reduce demands"}, {"label": "PBS plan", "note": "least restrictive"},
            {"label": "Afterwards", "note": "injuries, support"}, {"label": "Debrief, record"}, {"label": "Review patterns", "note": "update the plan"}])

B.mk("u13-15", "nurs-seizure-record", "blocks", "What a seizure record captures",
     "Seizures in people with learning disabilities can be subtle, or behaviour can be mistaken for seizures. Accurate records, and video where appropriate, help diagnosis and treatment.",
     "Six boxes: type, time, duration, triggers, recovery and injuries. Beneath: video recordings, with consent or in best interests, help diagnosis.",
     ["Type, time, duration, triggers, recovery, injuries.", "Video recordings help diagnosis."],
     terms=["Seizure diaries", "type", "time", "duration", "triggers", "recovery", "injuries", "video"],
     cols=3, rows=3, cover=True, rowH=70,
     blocks=[{"label": "Type", "col": 0, "row": 0, "note": "what it looked like", "colour": "a1"}, {"label": "Time", "col": 1, "row": 0, "note": "day or night", "colour": "a1"},
             {"label": "Duration", "col": 2, "row": 0, "note": "timed", "colour": "a5"}, {"label": "Triggers", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Recovery", "col": 1, "row": 1, "note": "how long", "colour": "a3"}, {"label": "Injuries", "col": 2, "row": 1, "colour": "bad"},
             {"label": "Video, with consent or in best interests, helps diagnosis", "col": 0, "row": 2, "cs": 3, "colour": "good"}])

B.mk("u13-15", "nurs-seizure-999", "blocks", "When to call an ambulance for a seizure",
     "Rescue medication such as buccal midazolam is given only by trained staff, following the person's own plan.",
     "Four reasons to call 999: a seizure lasting 5 minutes or more without a rescue plan; rescue medication doesn't work; injury; a first seizure.",
     ["5 minutes or more without a rescue plan.", "Rescue medication doesn't work.", "After injury.", "A first seizure."],
     terms=["5 minutes", "rescue plan", "rescue medication doesn't work", "injury", "first seizure", "buccal midazolam"],
     cols=4, rows=1, cover=True, rowH=100,
     blocks=[{"label": "5 minutes +", "col": 0, "row": 0, "note": "and no rescue plan", "colour": "bad"},
             {"label": "Rescue fails", "col": 1, "row": 0, "note": "medication hasn't worked", "colour": "bad"},
             {"label": "Injury", "col": 2, "row": 0, "colour": "bad"},
             {"label": "First seizure", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u13-15", "nurs-sudep-reduction", "radial", "Reducing the risk of SUDEP",
     "SUDEP is a leading cause of epilepsy-related death, with higher risk from uncontrolled tonic-clonic seizures, especially at night.",
     "Reducing SUDEP risk in the centre with five measures: optimise seizure control; take medicines consistently; night-time monitoring where appropriate; safety in bathing; discuss the risks with the person and family.",
     ["Optimise seizure control.", "Take medicines consistently.", "Night-time monitoring where appropriate.", "Safety in bathing.", "Discuss risks with the person and family."],
     terms=["SUDEP", "seizure control", "medicines consistently", "night-time monitoring", "bathing", "discussing risks"],
     count=6, centre={"label": "Lower SUDEP risk", "note": "tonic-clonic, night"},
     arms=[{"label": "Seizure control", "note": "medication reviews", "dir": 0}, {"label": "Consistent medicines", "dir": 72},
           {"label": "Night monitoring", "note": "where appropriate", "dir": 144}, {"label": "Bathing safety", "dir": 216},
           {"label": "Talk about risk", "note": "person and family", "dir": 288}])

B.mk("u13-16", "nurs-pmld-needs", "radial", "Health needs in profound and multiple learning disabilities",
     "People with PMLD depend on others for all care, so problems are found only by people who know them well and look.",
     "The person in the centre with six areas of need: communication through sounds, movement and expression; dysphagia and nutrition; 24-hour postural care; epilepsy; reflux and constipation; and sensory impairments.",
     ["Communication through sounds, movement, expressions and behaviour.", "Dysphagia and nutrition.", "Posture: scoliosis, contractures.", "Epilepsy.", "Reflux, constipation, respiratory problems.", "Sensory impairments."],
     terms=["PMLD", "communicate through sounds", "dysphagia", "scoliosis", "epilepsy", "reflux", "constipation", "sensory impairments"],
     count=7, inward=False, centre={"label": "The person", "note": "detailed knowledge of them"},
     arms=[{"label": "Communication", "note": "sounds, movement, expression", "dir": 0}, {"label": "Dysphagia", "note": "eating and drinking plan", "dir": 60},
           {"label": "Posture", "note": "24-hour postural care", "dir": 120}, {"label": "Epilepsy", "dir": 180},
           {"label": "Reflux, constipation", "note": "chest infections", "dir": 240}, {"label": "Sensory", "note": "hearing, vision checks", "dir": 300}])

B.mk("u13-16", "nurs-safe-eating", "blocks", "Safe eating and drinking with dysphagia",
     "Follow the person's eating and drinking plan exactly. Coughing, a wet voice or repeated chest infections suggest aspiration.",
     "Four boxes: the SLT eating and drinking plan; the right IDDSI texture; upright positioning; slow pacing with supervision. Beneath: signs of aspiration are coughing, a wet voice and chest infections.",
     ["Speech and language therapy assessment and eating and drinking plan.", "IDDSI textures.", "Upright positioning, pacing, supervision.", "Signs of aspiration: coughing, wet voice, chest infections."],
     terms=["eating and drinking plan", "IDDSI", "upright", "pacing", "supervision", "aspiration", "wet voice"],
     cols=4, rows=2, cover=True, rowH=84,
     blocks=[{"label": "The plan", "col": 0, "row": 0, "note": "SLT eating and drinking plan", "colour": "a1"},
             {"label": "IDDSI texture", "col": 1, "row": 0, "note": "as prescribed", "colour": "a3"},
             {"label": "Upright", "col": 2, "row": 0, "note": "never lying back", "colour": "a5"},
             {"label": "Pace, supervise", "col": 3, "row": 0, "note": "no hurrying", "colour": "a2"},
             {"label": "Aspiration signs: coughing · wet voice · chest infections", "col": 0, "row": 1, "cs": 4, "colour": "bad"}])

B.mk("u13-17", "nurs-ld-abuse-signs", "blocks", "Signs of abuse",
     "People with learning disabilities may not be able to tell you, or may not be believed. Changes in behaviour are often the first sign.",
     "Four groups of signs. Behaviour: changes in mood, sleep or eating; fear of particular people or places. Physical: unexplained injuries, unusual bruising, weight loss, poor hygiene. Financial: missing money, new friends, unusual purchases (mate crime). Sexual: sexualised behaviour, STIs, pregnancy.",
     ["Behaviour, mood, sleep, eating; fear of people or places.", "Unexplained injuries, bruising, weight loss, poor hygiene.", "Missing money, new friends, unusual purchases.", "Sexualised behaviour, STIs or pregnancy."],
     terms=["Changes in behaviour", "fear of particular people", "Unexplained injuries", "Missing money", "new \"friends\"", "Mate crime", "Sexualised behaviour"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Behaviour", "col": 0, "row": 0, "note": "mood, sleep, eating changes; fear of people or places", "colour": "a1"},
             {"label": "Physical", "col": 1, "row": 0, "note": "unexplained injuries, odd bruising, weight loss, poor hygiene", "colour": "bad"},
             {"label": "Financial", "col": 0, "row": 1, "note": "missing money, new 'friends' (mate crime), purchases", "colour": "a4"},
             {"label": "Sexual", "col": 1, "row": 1, "note": "sexualised behaviour, STIs, pregnancy", "colour": "a5"}])

B.mk("u13-17", "nurs-closed-culture", "radial", "Warning signs of a closed culture",
     "Abuse at Winterbourne View and Whorlton Hall grew in services that showed these signs. Staff who notice them must raise concerns.",
     "A closed culture in the centre with six warning signs: poor leadership; isolation from families and community; high use of restraint; heavy use of agency staff; staff seeing residents as 'other'; and a lack of activities and advocacy.",
     ["Poor leadership.", "Isolation from families and the community.", "High use of restraint.", "Agency staff.", "Staff who see residents as other.", "Lack of activities and advocacy."],
     terms=["closed cultures", "poor leadership", "isolation from families", "restraint", "agency staff", "activities and advocacy"],
     count=7, centre={"label": "Closed culture", "note": "harm becomes normal"},
     arms=[{"label": "Poor leadership", "dir": 0}, {"label": "Isolated", "note": "from families, community", "dir": 60},
           {"label": "High restraint", "dir": 120}, {"label": "Agency staff", "note": "high use", "dir": 180},
           {"label": "Residents as 'other'", "dir": 240}, {"label": "No activities", "note": "or advocacy", "dir": 300}])

B.mk("u13-18", "nurs-ld-family-life", "process", "Key transitions for families",
     "Each transition can bring stress. Future planning for housing, support, finances and legal arrangements is best done before a crisis, especially as parents age.",
     "A chain of life transitions: diagnosis; starting school; adolescence and transition to adult services; leaving home; parents ageing; bereavement. Future planning should happen before a crisis.",
     ["Diagnosis, starting school, adolescence and transition to adult services, leaving home, parents ageing, bereavement.", "Future planning: housing, support, finances, legal arrangements."],
     terms=["Diagnosis", "starting school", "transition to adult services", "leaving home", "parents ageing", "bereavement", "Future planning"],
     kind="chain", end="future planning (housing, support, finances, legal) before a crisis",
     steps=[{"label": "Diagnosis"}, {"label": "Starting school"}, {"label": "Adult services", "note": "adolescence, transition"},
            {"label": "Leaving home"}, {"label": "Parents ageing"}, {"label": "Bereavement"}])

B.mk("u13-18", "nurs-family-partners", "blocks", "Working with families",
     "Families often know the person best, but an adult with capacity makes their own decisions. Listen to both and involve independent advocacy where views differ.",
     "Three boxes: families as experts (how the person communicates and shows pain); carers' own needs (carers' assessment, short breaks, peer support); and balancing views (the person's rights, consent, independent advocacy).",
     ["Families as experts.", "Carers' assessments; respite or short breaks.", "Balancing views: the person's right to decide; independent advocacy."],
     terms=["Families as experts", "Carers' assessments", "short breaks", "Balancing views", "independent advocacy"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Families as experts", "col": 0, "row": 0, "note": "communication, pain, what helps", "colour": "a1"},
             {"label": "Carers' needs", "col": 1, "row": 0, "note": "carers' assessment, short breaks, peer support", "colour": "a3"},
             {"label": "Balancing views", "col": 2, "row": 0, "note": "the person's rights; independent advocacy", "colour": "a5"}])

B.mk("u13-19", "nurs-admission-prevention", "process", "Preventing crises and admissions",
     "Specialist teams aim to keep people at home: identify risk early, support intensively, and check that any admission is really needed.",
     "A chain: dynamic support register identifies people at risk; intensive support team gives rapid help; keyworkers for children and young people; Care (Education) and Treatment Review checks whether admission is needed and plans discharge.",
     ["Dynamic support registers identify people at risk.", "Intensive support teams.", "Keyworkers for children and young people.", "C(E)TRs check whether admission is needed and plan discharge."],
     terms=["Dynamic support registers", "Intensive support teams", "Keyworkers", "Care (Education) and Treatment Reviews"],
     kind="chain", end="the aim: support in the community, not a hospital far from home",
     steps=[{"label": "Dynamic support register", "note": "identify risk early"}, {"label": "Intensive support team", "note": "rapid, intensive help"},
            {"label": "Keyworker", "note": "children and young people"}, {"label": "C(E)TR", "note": "is admission needed?"}])

B.mk("u13-19", "nurs-cldn-role", "radial", "The community learning disability nurse",
     "The role is to help people use mainstream services with adjustments, not to replace them.",
     "Six parts of the role around access to mainstream healthcare: health assessment and health action plans; annual health checks and screening; epilepsy and physical health; positive behaviour and mental health support; training carers and staff; liaison with GPs, hospitals, schools and social care.",
     ["Health assessment and health action planning.", "Access to mainstream healthcare with reasonable adjustments.", "Epilepsy and physical health monitoring.", "Positive behaviour support and mental health support.", "Training family carers and support staff.", "Liaison."],
     terms=["health action planning", "mainstream healthcare", "annual health checks", "Epilepsy", "Positive behaviour support", "Training", "Liaison"],
     count=7, inward=False, centre={"label": "Access to mainstream care", "note": "with adjustments"},
     arms=[{"label": "Health action plan", "dir": 0}, {"label": "Health checks", "note": "screening, appointments", "dir": 60},
           {"label": "Epilepsy", "note": "physical health", "dir": 120}, {"label": "PBS, mental health", "dir": 180},
           {"label": "Train carers", "note": "and support staff", "dir": 240}, {"label": "Liaison", "note": "GP, hospital, school", "dir": 300}])

B.mk("u13-21", "nurs-ld-health-priorities", "radial", "Health promotion priorities",
     "Accessible information, annual health checks and preparation for screening close the gap, while respecting people's right to make their own lifestyle choices.",
     "Seven priorities around health promotion: weight; oral health; cancer screening; vaccinations; sexual health and relationships; mental wellbeing, sleep and activity; smoking and alcohol.",
     ["Weight.", "Oral health.", "Screening: cervical, breast, bowel.", "Vaccinations.", "Sexual health and relationships.", "Mental health and wellbeing, sleep and physical activity.", "Smoking, alcohol and substance use."],
     terms=["Weight", "Oral health", "Screening", "Vaccinations", "Sexual health", "wellbeing", "Smoking"],
     count=8, centre={"label": "Health promotion", "note": "accessible, by choice"},
     arms=[{"label": "Weight", "note": "obesity and underweight", "dir": 0}, {"label": "Oral health", "dir": 51},
           {"label": "Screening", "note": "uptake is lower", "dir": 103}, {"label": "Vaccinations", "dir": 154},
           {"label": "Sexual health", "dir": 206}, {"label": "Wellbeing", "note": "sleep, activity", "dir": 257},
           {"label": "Smoking, alcohol", "dir": 309}])

B.mk("u13-21", "nurs-accessible-promo", "blocks", "Making health promotion accessible",
     "Much health depends on daily support: shopping, cooking and activity. Training carers and staff is part of health promotion.",
     "Four boxes: easy read materials, pictures and real objects; annual health checks and health action plans; preparation and desensitisation for screening; involving carers and support staff.",
     ["Easy read materials and videos.", "Annual health checks.", "Preparation and desensitisation for screening.", "Involve carers and support staff."],
     terms=["Easy read", "Annual health checks", "desensitisation", "carers and support staff"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Easy read", "col": 0, "row": 0, "note": "videos, pictures, real objects", "colour": "a1"},
             {"label": "Annual health check", "col": 1, "row": 0, "note": "and health action plan", "colour": "a3"},
             {"label": "Prepare for screening", "col": 0, "row": 1, "note": "visits, models, practice", "colour": "a5"},
             {"label": "Carers and staff", "col": 1, "row": 1, "note": "shape daily routines", "colour": "a2"}])

B.mk("u13-22", "nurs-living-options", "blocks", "Where people live, and who is in control",
     "Supported living separates the tenancy from the support, which gives the person more control: they can change support without losing their home.",
     "Five living arrangements: family home; supported living (own tenancy, separate support); Shared Lives (living with an approved carer's family); residential care home; independent living. Beneath: personal budgets and direct payments give choice and control.",
     ["Family home.", "Supported living: own tenancy, separate support.", "Shared Lives.", "Residential care homes.", "Independent living.", "Personal budgets and direct payments."],
     terms=["Family home", "Supported living", "Shared Lives", "Residential care homes", "Independent living", "Personal budgets", "Direct payments"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Family home", "col": 0, "row": 0, "note": "often with support", "colour": "a1"},
             {"label": "Supported living", "col": 1, "row": 0, "note": "own tenancy, separate support", "colour": "good"},
             {"label": "Shared Lives", "col": 2, "row": 0, "note": "with an approved carer", "colour": "a3"},
             {"label": "Residential care", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Independent", "col": 4, "row": 0, "note": "little or no support", "colour": "a5"},
             {"label": "Choice and control: personal budgets · direct payments · person-centred planning", "col": 0, "row": 1, "cs": 5, "colour": "muted"}])

B.mk("u13-23", "nurs-ld-mdt-roles", "blocks", "Who's who in learning disability care",
     "Many professionals, one person-centred plan and a named coordinator, with the person and family at the centre.",
     "Eight professional roles: learning disability nurse (health, behaviour, capacity, coordination); psychiatrist (mental health, STOMP reviews); psychologist (PBS, cognitive assessment); speech and language therapist (communication and swallowing); occupational therapist (daily living, sensory); physiotherapist (mobility, posture); dietitian (nutrition, enteral feeding); social worker (safeguarding, support). The person, family, support staff and advocates are at the centre.",
     ["Learning disability nurses.", "Psychiatrists: STOMP reviews.", "Psychologists: PBS.", "Speech and language therapists: communication and swallowing.", "Occupational therapists.", "Physiotherapists.", "Dietitians.", "Social workers.", "The person, family, support staff and advocates."],
     terms=["Learning disability nurses", "Psychiatrists", "Psychologists", "Speech and language therapists", "Occupational therapists", "Physiotherapists", "Dietitians", "Social workers", "named coordinator"],
     cols=4, rows=3, cover=True, rowH=84,
     blocks=[{"label": "LD nurse", "col": 0, "row": 0, "note": "health, capacity, coordination", "colour": "a1"},
             {"label": "Psychiatrist", "col": 1, "row": 0, "note": "mental health, STOMP", "colour": "a2"},
             {"label": "Psychologist", "col": 2, "row": 0, "note": "PBS, cognition", "colour": "a2"},
             {"label": "SLT", "col": 3, "row": 0, "note": "communication, swallowing", "colour": "a3"},
             {"label": "OT", "col": 0, "row": 1, "note": "daily living, sensory", "colour": "a3"},
             {"label": "Physio", "col": 1, "row": 1, "note": "mobility, posture", "colour": "a4"},
             {"label": "Dietitian", "col": 2, "row": 1, "note": "nutrition, tube feeding", "colour": "a4"},
             {"label": "Social worker", "col": 3, "row": 1, "note": "safeguarding, support", "colour": "a5"},
             {"label": "One plan, a named coordinator: the person, family and advocates at the centre", "col": 0, "row": 2, "cs": 4, "colour": "good"}])

B.mk("u13-25", "nurs-ld-placement-prep", "blocks", "Preparing for a learning disability placement",
     "Address the person you are there to support, not their support staff.",
     "Four boxes: communication (learn methods such as Makaton and some basic signs); people's homes (respect their space, routines and choices); training (Oliver McGowan, safeguarding, PBS); and raising concerns (recognise closed cultures).",
     ["Learn communication methods such as Makaton.", "Respect people's homes.", "Mandatory training including Oliver McGowan training.", "Know how to raise concerns and recognise closed cultures."],
     terms=["Makaton", "people's homes", "Oliver McGowan training", "raise concerns", "closed cultures"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Communication", "col": 0, "row": 0, "note": "learn Makaton and basic signs", "colour": "a1"},
             {"label": "People's homes", "col": 1, "row": 0, "note": "respect space, routines, choices", "colour": "a3"},
             {"label": "Training", "col": 0, "row": 1, "note": "Oliver McGowan, safeguarding, PBS", "colour": "a5"},
             {"label": "Speak up", "col": 1, "row": 1, "note": "recognise closed cultures", "colour": "a4"}])

B.mk("u13-26", "nurs-ld-case-study", "process", "Structuring a learning disability case study",
     "Centre the person's own voice and goals. Rare syndromes, distinctive behaviours and small services can identify people, so anonymise fully.",
     "A chain: anonymise; the person (communication, health, support, goals); evidence and law (NICE, MCA, Equality Act, PBS, LeDeR); reasonable adjustments, capacity and multidisciplinary working; reflection on what will change in your practice.",
     ["Anonymise fully.", "Describe the person, their communication, health, support and goals.", "Link to evidence and law.", "Analyse reasonable adjustments, capacity and best interests, and multidisciplinary working.", "Reflect."],
     terms=["Anonymise", "communication", "evidence and law", "reasonable adjustments", "capacity and best interests", "multidisciplinary", "Reflect"],
     kind="chain",
     steps=[{"label": "Anonymise", "note": "rare syndromes identify"}, {"label": "The person", "note": "voice, communication, goals"},
            {"label": "Evidence and law", "note": "NICE, MCA, Equality Act"}, {"label": "Analysis", "note": "adjustments, capacity, MDT"},
            {"label": "Reflection", "note": "what will change"}])

B.reuse("u13-01", "nurs-ld-health-conditions", "Common causes of ill health and avoidable death")
B.reuse("u13-03", "nurs-communication-methods", "Ways to support communication")
B.reuse("u13-09", "nurs-mca-principles", "The five principles of the Mental Capacity Act")
B.reuse("u13-09", "nurs-best-interests-checklist", "The best interests checklist")
B.reuse("u13-13", "nurs-abc-functions", "Functional assessment")
B.reuse("u13-15", "nurs-seizure-response", "Responding to a seizure")
B.reuse("u13-17", "nurs-safeguarding-response", "Responding to a safeguarding concern")
B.reuse("u13-23", "nurs-coordination-loop", "Coordinating care")
B.reuse("u13-25", "nurs-communication-methods", "Ways to support communication")
B.reuse("u13-26", "nurs-gibbs-cycle", "Gibbs' reflective cycle")
B.reuse("u13-26", "nurs-adjustments-pathway", "Reasonable adjustments along the care pathway")

B.save()
