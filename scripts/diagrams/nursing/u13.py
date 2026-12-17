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

B.save()
