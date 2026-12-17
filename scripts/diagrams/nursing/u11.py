"""Nursing school 11, children and young people."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u11")
B.mk("u11-17", "nurs-fever-traffic-light", "blocks", "NICE traffic light system for feverish children",
     "Features are sorted by risk across colour, activity, breathing, circulation and hydration, and other signs. Any red feature puts the child at high risk of serious illness, and a non-blanching rash in an unwell child is an emergency.",
     "Three columns: green for low risk, amber for intermediate risk, and red for high risk, which lists red features such as pale, mottled or blue skin, no response to social cues, a weak, high-pitched or continuous cry, grunting and very fast breathing.",
     ["NICE's traffic light system classifies features as green (low risk), amber (intermediate) or red (high risk).", "Features are grouped by colour, activity, respiratory, circulation and hydration, and other signs.",
      "Red features include pale, mottled or blue skin; no response to social cues; appearing ill to a professional; not waking or not staying awake; a weak, high-pitched or continuous cry; grunting; and very fast breathing or moderate to severe recession.",
      "A non-blanching rash in a febrile or unwell child is an emergency."],
     terms=["traffic light system", "green", "amber", "red", "low risk", "intermediate", "high risk", "mottled", "social cues", "high-pitched", "grunting", "recession", "non-blanching rash"],
     cols=3, rows=1, cover=True, rowH=170, expect=["Green: low risk", "Amber: intermediate risk", "Red: high risk"],
     blocks=[{"label": "Green: low risk", "col": 0, "row": 0, "note": "no amber or red features", "colour": "good"},
             {"label": "Amber: intermediate risk", "col": 1, "row": 0, "note": "needs a safety net or further assessment", "colour": "a3"},
             {"label": "Red: high risk", "col": 2, "row": 0, "note": "pale, mottled or blue; no response to social cues; weak, high-pitched cry; grunting; very fast breathing", "colour": "bad"}])

B.mk("u11-02", "nurs-piaget-stages", "process", "Piaget's stages of cognitive development",
     "Each stage changes what a child can understand about illness and treatment, which is why explanations are pitched differently for a toddler, a school-age child and an adolescent.",
     "A chain of four stages with approximate ages: sensorimotor (birth to about 2), preoperational (about 2 to 7, egocentric and magical thinking), concrete operational (about 7 to 11, logical thinking about concrete things) and formal operational (abstract reasoning).",
     ["Sensorimotor: birth to about 2.", "Preoperational: about 2 to 7, with egocentric and magical thinking; preschool children may think illness is a punishment.",
      "Concrete operational: about 7 to 11, logical thinking about concrete things; simple explanations of body parts and procedures work.", "Formal operational: abstract reasoning; adolescents want to be involved in decisions."],
     terms=["Piaget", "sensorimotor", "preoperational", "egocentric", "magical thinking", "concrete operational", "formal operational"],
     kind="chain", expect=["Sensorimotor", "Preoperational", "Concrete operational", "Formal operational"],
     steps=[{"label": "Sensorimotor", "note": "birth to about 2"}, {"label": "Preoperational", "note": "about 2–7: egocentric, magical thinking"},
            {"label": "Concrete operational", "note": "about 7–11: logic about concrete things"}, {"label": "Formal operational", "note": "abstract reasoning"}])

B.mk("u11-07", "nurs-child-consent", "decision-tree", "Who can consent to a child's treatment? (England, Wales, Northern Ireland)",
     "Competence is judged decision by decision. In Scotland, under-16s can consent if they understand the nature and possible consequences of the treatment. A competent young person's refusal is a separate and more complex legal question.",
     "A decision. Is the young person under 16? If not, 16- and 17-year-olds are presumed to have capacity to consent. If so, are they Gillick competent for this decision? If yes, they can consent themselves, with the Fraser guidelines applying to contraception. If no, a person with parental responsibility consents in the child's best interests.",
     ["16- and 17-year-olds are presumed to have capacity to consent to treatment; the Mental Capacity Act 2005 applies to them for many purposes.",
      "Under-16s can consent if they are Gillick competent for the decision; for contraception the Fraser guidelines apply.", "If a child isn't competent, a person with parental responsibility consents in the child's best interests."],
     terms=["16 and 17-year-olds", "presumed to have capacity", "Under 16s", "Gillick competent", "Fraser guidelines", "parental responsibility", "best interests"],
     start="age", nodes={"age": {"q": "Is the young person under 16?", "yes": "gillick", "no": "16"},
                         "16": {"outcome": "16 or 17: presumed to have capacity to consent", "tone": "good"},
                         "gillick": {"q": "Are they Gillick competent for this decision?", "yes": "self", "no": "pr"},
                         "self": {"outcome": "They can consent (Fraser guidelines for contraception)", "tone": "good"},
                         "pr": {"outcome": "A person with parental responsibility consents, in the child's best interests", "tone": "warn"}})

B.mk("u11-09", "nurs-paeds-abcde", "process", "ABCDE in children",
     "The same order as in adults, with signs that matter more in children: work of breathing, central capillary refill, and wet nappies. Blood pressure falls late, so a normal reading doesn't rule out shock.",
     "A chain of five steps: airway (stridor, drooling); breathing (rate, recession, nasal flaring, grunting, head bobbing, saturation); circulation (heart rate, central capillary refill abnormal at 3 seconds or more, blood pressure a late sign, wet nappies); disability (AVPU or modified GCS, pupils, glucose); exposure (temperature, non-blanching rashes, injuries).",
     ["Airway: is it open? Stridor, drooling or noisy breathing suggest obstruction.", "Breathing: respiratory rate, work of breathing (recession, nasal flaring, grunting, head bobbing), oxygen saturation.",
      "Circulation: heart rate, central capillary refill (abnormal if 3 seconds or more), skin colour and temperature, blood pressure (a late sign), urine output or wet nappies.",
      "Disability: AVPU or a modified Glasgow Coma Scale, pupils, posture, blood glucose.", "Exposure: temperature, rashes (especially non-blanching), injuries."],
     terms=["Airway", "Stridor", "drooling", "Breathing", "recession", "nasal flaring", "grunting", "head bobbing", "Circulation", "capillary refill", "3 seconds", "late sign", "wet nappies", "Disability", "AVPU", "blood glucose", "Exposure", "non-blanching"],
     kind="chain", expect=["Airway", "Breathing", "Circulation", "Disability", "Exposure"],
     steps=[{"label": "Airway", "note": "stridor, drooling, noisy breathing"}, {"label": "Breathing", "note": "rate, recession, flaring, grunting, head bobbing"},
            {"label": "Circulation", "note": "central CRT ≥ 3 s abnormal; BP falls late; wet nappies"}, {"label": "Disability", "note": "AVPU, pupils, posture, glucose"},
            {"label": "Exposure", "note": "temperature, non-blanching rash, injuries"}])

B.mk("u11-12", "nurs-preterm-bands", "bands", "How preterm? Gestation at birth",
     "Risk rises steeply the earlier a baby is born: extremely preterm babies face the most complications, from respiratory distress syndrome to chronic lung disease.",
     "A scale of completed weeks of gestation at birth cut into four bands: before 28 weeks, extremely preterm; 28 to under 32, very preterm; 32 to under 37, moderate to late preterm; 37 weeks or more, not preterm.",
     ["Preterm means born before 37 completed weeks.", "Extremely preterm: before 28 weeks.", "Very preterm: 28 to under 32 weeks.", "Moderate to late preterm: 32 to under 37 weeks."],
     terms=["Preterm", "37 completed weeks", "Moderate to late preterm", "Very preterm", "Extremely preterm", "28 weeks", "32"],
     quantity="completed weeks of gestation at birth", units=" weeks", step=1,
     bands=[{"max": 27, "label": "under 28", "value": "extremely preterm", "tone": "bad"},
            {"min": 28, "max": 31, "label": "28 to under 32", "value": "very preterm", "tone": "a3"},
            {"min": 32, "max": 36, "label": "32 to under 37", "value": "moderate to late preterm", "tone": "a1"},
            {"min": 37, "label": "37 or more", "value": "not preterm", "tone": "good"}],
     claims=[{"x": 26, "value": "extremely preterm"}, {"x": 30, "value": "very preterm"}, {"x": 35, "value": "moderate to late preterm"}, {"x": 39, "value": "not preterm"}])

B.mk("u11-14", "nurs-paeds-resp-compare", "blocks", "Bronchiolitis, croup and acute asthma",
     "Three common causes of breathing difficulty in children, told apart by age and the main sign. Bronchiolitis is managed supportively; croup and asthma have specific treatments.",
     "Three columns. Bronchiolitis: babies under 1, viral (often RSV), cough, wheeze or crackles, feeding difficulty, worst at days 3 to 5; supportive care. Croup: 6 months to 3 years, barking cough and stridor, worse at night; oral dexamethasone. Acute asthma: wheeze; bronchodilators via spacer and oral steroids; SpO2 below 92% or a silent chest is life-threatening.",
     ["Bronchiolitis: a viral infection, often RSV, mainly in babies under 1; cough, wheeze or crackles, fast breathing and feeding difficulty, worst around days 3 to 5; care is supportive.",
      "Croup: viral, mainly 6 months to 3 years; barking cough, stridor and hoarse voice, often worse at night; a single dose of oral dexamethasone, nebulised adrenaline if severe.",
      "Acute asthma: inhaled bronchodilators via spacer, oral steroids and oxygen to target; SpO2 below 92%, a silent chest or exhaustion are life-threatening."],
     terms=["Bronchiolitis", "RSV", "under 1 year", "days 3–5", "supportive", "Croup", "6 months to 3 years", "barking cough", "stridor", "oral dexamethasone", "Acute asthma", "spacer", "SpO2 below 92%", "silent chest"],
     cols=3, rows=1, cover=True, rowH=170, expect=["Bronchiolitis", "Croup", "Acute asthma"],
     blocks=[{"label": "Bronchiolitis", "col": 0, "row": 0, "note": "under 1; viral (often RSV); wheeze or crackles, poor feeding; worst days 3–5; supportive care", "colour": "a1"},
             {"label": "Croup", "col": 1, "row": 0, "note": "6 months–3 years; barking cough, stridor, worse at night; oral dexamethasone", "colour": "a5"},
             {"label": "Acute asthma", "col": 2, "row": 0, "note": "bronchodilator via spacer, oral steroids; SpO2 < 92% or silent chest: life-threatening", "colour": "a3"}])

B.mk("u11-16", "nurs-paeds-raised-icp", "blocks", "Raised intracranial pressure in children",
     "The signs depend on age: an infant's skull can still expand, so the fontanelle bulges and the head grows. The late signs in every age group mean the brain is being compressed: act before they appear.",
     "Three boxes. Infants: bulging fontanelle, increasing head circumference, irritability, vomiting, high-pitched cry, sunsetting eyes. Older children: headache worse in the morning, vomiting, drowsiness, visual disturbance. Late signs at any age: falling consciousness, pupil changes, bradycardia, raised blood pressure, irregular breathing.",
     ["Infants: bulging fontanelle, increasing head circumference, irritability, vomiting, a high-pitched cry and sunsetting eyes.", "Older children: headache (worse in the morning), vomiting, drowsiness and visual disturbance.",
      "Late signs: falling consciousness, pupil changes, bradycardia, raised blood pressure and irregular breathing."],
     terms=["bulging fontanelle", "head circumference", "high-pitched cry", "sunsetting", "headache", "worse in the morning", "vomiting", "Late signs", "pupil changes", "bradycardia", "irregular breathing"],
     cols=3, rows=1, cover=True, rowH=150, expect=["Infants", "Older children", "Late signs"],
     blocks=[{"label": "Infants", "col": 0, "row": 0, "note": "bulging fontanelle, growing head, irritable, vomiting, high-pitched cry, sunsetting eyes", "colour": "a1"},
             {"label": "Older children", "col": 1, "row": 0, "note": "morning headache, vomiting, drowsiness, visual disturbance", "colour": "a5"},
             {"label": "Late signs", "col": 2, "row": 0, "note": "falling consciousness, pupil changes, bradycardia, raised BP, irregular breathing", "colour": "bad"}])

B.mk("u11-18", "nurs-paeds-bls", "process", "Paediatric basic life support (healthcare staff)",
     "Children usually arrest because of a breathing problem, so paediatric BLS starts with five rescue breaths before compressions, and uses a 15:2 ratio.",
     "A chain: check for danger and response and open the airway (neutral position in infants); if not breathing normally, give 5 rescue breaths; if no signs of life, chest compressions at 15 to 2, 100 to 120 a minute, at least one third of the chest depth; use an AED when available.",
     ["Check for danger and response, and open the airway with head tilt and chin lift (neutral position in infants).", "If not breathing normally, give 5 rescue breaths.",
      "If no signs of life, start chest compressions at 15 compressions to 2 breaths, 100–120 per minute, at least one third of the chest's depth.", "Infants: two-thumb encircling or two fingers; children: one or two hands.", "Use an AED when available, with paediatric pads or attenuation."],
     terms=["danger", "response", "open the airway", "neutral position", "5 rescue breaths", "chest compressions", "15 compressions to 2 breaths", "100–120 per minute", "one third", "AED"],
     kind="chain", expect=["Danger, response, airway", "5 rescue breaths", "15:2 compressions", "AED"],
     steps=[{"label": "Danger, response, airway", "note": "head tilt, chin lift; neutral in infants"}, {"label": "5 rescue breaths", "note": "if not breathing normally"},
            {"label": "15:2 compressions", "note": "100–120 a minute, one third of chest depth"}, {"label": "AED", "note": "paediatric pads or attenuation"}])

B.mk("u11-18", "nurs-paeds-choking", "decision-tree", "A choking child",
     "An effective cough clears the airway better than anything you can do, so encourage it. Thrusts differ by age: chest thrusts in infants, abdominal thrusts only over 1 year.",
     "A decision. Is the child responsive? If not, start CPR. If so, is the cough effective? If yes, encourage coughing; if not, give back blows then chest thrusts for infants or abdominal thrusts for children over 1 year.",
     ["If the cough is effective, encourage coughing.", "If it is ineffective, give back blows and then chest thrusts (infants) or abdominal thrusts (children over 1 year).", "If the child becomes unresponsive, start CPR."],
     terms=["Choking", "coughing", "back blows", "chest thrusts", "abdominal thrusts", "over 1 year", "CPR", "unresponsive"],
     shows="Choking: what to do",
     start="resp", nodes={"resp": {"q": "Is the child responsive?", "yes": "cough", "no": "cpr"},
                          "cpr": {"outcome": "Unresponsive: start CPR", "tone": "bad"},
                          "cough": {"q": "Is the cough effective?", "yes": "enc", "no": "blows"},
                          "enc": {"outcome": "Encourage coughing and watch closely", "tone": "good"},
                          "blows": {"outcome": "Back blows, then chest thrusts (infant) or abdominal thrusts (over 1 year)", "tone": "warn"}})

B.mk("u11-22", "nurs-heeadsss", "blocks", "HEEADSSS: a psychosocial assessment for young people",
     "Work from the less sensitive topics towards the more sensitive ones, after explaining confidentiality and its limits, and with time alone without parents.",
     "Eight boxes in order: home; education and employment; eating; activities; drugs; sexuality; suicide and depression; safety.",
     ["Home.", "Education and employment.", "Eating.", "Activities.", "Drugs.", "Sexuality.", "Suicide and depression.", "Safety.", "Start with less sensitive topics; explain confidentiality and its limits first; give young people time alone without parents."],
     terms=["HEEADSSS", "Home", "Education and employment", "Eating", "Activities", "Drugs", "Sexuality", "Suicide and depression", "Safety", "confidentiality"],
     cols=4, rows=2, cover=True, rowH=80, expect=["H Home", "E Education", "E Eating", "A Activities", "D Drugs", "S Sexuality", "S Suicide", "S Safety"],
     blocks=[{"label": "H Home", "col": 0, "row": 0, "colour": "a1"}, {"label": "E Education", "col": 1, "row": 0, "note": "and employment", "colour": "a1"},
             {"label": "E Eating", "col": 2, "row": 0, "colour": "a1"}, {"label": "A Activities", "col": 3, "row": 0, "colour": "a5"},
             {"label": "D Drugs", "col": 0, "row": 1, "colour": "a3"}, {"label": "S Sexuality", "col": 1, "row": 1, "colour": "a3"},
             {"label": "S Suicide", "col": 2, "row": 1, "note": "and depression", "colour": "bad"}, {"label": "S Safety", "col": 3, "row": 1, "colour": "bad"}])

B.mk("u11-24", "nurs-child-protection-process", "process", "The child protection process (England)",
     "Each step is multi-agency. A nurse's referral, records and attendance at conferences feed directly into the decisions made at every stage.",
     "A chain of six steps: referral to children's social care; assessment and, where there is reasonable cause to suspect significant harm, a strategy discussion; section 47 enquiries; an initial child protection conference; a child protection plan carried out by a core group; review conferences.",
     ["Referral to children's social care, or the police in an emergency.", "Assessment, and a strategy discussion between agencies where there is reasonable cause to suspect significant harm.",
      "Section 47 enquiries, which may include a child protection medical.", "An initial child protection conference decides whether a child protection plan is needed.", "Core groups implement the plan; review conferences follow."],
     terms=["Referral", "children's social care", "strategy discussion", "significant harm", "Section 47 enquiries", "initial child protection conference", "child protection plan", "Core groups", "review conferences"],
     kind="chain", expect=["Referral", "Strategy discussion", "Section 47 enquiries", "Initial conference", "Core group and plan", "Review conferences"],
     steps=[{"label": "Referral", "note": "to children's social care (police in an emergency)"}, {"label": "Strategy discussion", "note": "if significant harm is suspected"},
            {"label": "Section 47 enquiries", "note": "may include a child protection medical"}, {"label": "Initial conference", "note": "is a plan needed?"},
            {"label": "Core group and plan", "note": "carry out the plan"}, {"label": "Review conferences", "note": "is it working?"}])

B.save()
