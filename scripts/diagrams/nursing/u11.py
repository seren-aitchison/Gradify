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

B.mk("u11-01", "nurs-child-compensation", "process", "How a sick child compensates, then collapses",
     "Children keep their blood pressure normal until late, so a normal blood pressure doesn't mean a child is well. Low blood pressure is a late sign, close to collapse.",
     "A chain of four stages: early, heart rate and breathing rate rise; compensating, blood pressure is still normal and the child may look well; late, blood pressure falls; then rapid collapse. Act at the first stage.",
     ["Early: heart rate and respiratory rate rise.", "Compensating: blood pressure stays normal; the child may look deceptively well.", "Late: blood pressure falls.", "Then rapid deterioration and collapse.",
      "Act on the early signs: low blood pressure is a late sign."],
     terms=["compensate well", "Low blood pressure is a late sign", "higher normal heart rates", "deteriorate rapidly"],
     kind="chain", end="act at the first stage, not the third", expect=["Early", "Compensating", "Late", "Collapse"],
     steps=[{"label": "Early", "note": "heart rate and breathing rise"}, {"label": "Compensating", "note": "BP still normal; may look well"},
            {"label": "Late", "note": "BP falls"}, {"label": "Collapse", "note": "rapid"}])
B.reuse("u11-01", "nurs-children-differences", "Why children are different")

B.mk("u11-03", "nurs-growth-flags", "blocks", "Growth patterns that need assessment",
     "A single measurement says little; the pattern over time on the right chart says a lot. Correct for prematurity until about 2 years.",
     "Four boxes. Falling across two or more centile spaces: faltering growth. Weight well below the height centile, or below the 0.4th centile. BMI at or above the 91st centile suggests overweight, 98th or above obesity. Head growth too fast or too slow.",
     ["Crossing down two or more centile spaces: faltering growth (or rapid upward crossing).", "Weight well below the height centile, or below the 0.4th centile.", "BMI centile: 91st or above overweight; 98th or above obesity.",
      "Abnormal head growth: too fast or too slow.", "Plot by corrected age for prematurity until about 2 years."],
     terms=["two or more centile spaces", "faltering growth", "0.4th centile", "91st", "98th", "head growth", "prematurity", "UK-WHO growth charts"],
     cols=2, rows=2, cover=True, rowH=84, expect=["Falls 2+ centile spaces", "Below the 0.4th", "BMI 91st+ or 98th+", "Head growth"],
     blocks=[{"label": "Falls 2+ centile spaces", "col": 0, "row": 0, "note": "faltering growth", "colour": "bad"},
             {"label": "Below the 0.4th", "col": 1, "row": 0, "note": "or weight well below height centile", "colour": "a3"},
             {"label": "BMI 91st+ or 98th+", "col": 0, "row": 1, "note": "overweight or obesity", "colour": "a5"},
             {"label": "Head growth", "col": 1, "row": 1, "note": "too fast or too slow", "colour": "a1"}])

B.mk("u11-04", "nurs-dev-red-flags", "process", "Developmental red flags by age",
     "These are later limits, not average ages: most children reach each milestone well before. Loss of skills already gained is a red flag at any age, and parental concern always counts.",
     "A timeline of four red flags: not smiling by about 8 weeks; not sitting unsupported by about 9 months; not walking and no words by about 18 months; no joined words by about 2½ years. Below: loss of skills at any age.",
     ["Not smiling by about 8 weeks.", "Not sitting unsupported by about 9 months.", "Not walking, or no words, by about 18 months.", "No joined words by about 2½ years.", "Regression (losing skills) at any age.", "Hand preference before about 12 months."],
     terms=["Not smiling", "8 weeks", "sitting unsupported", "9 months", "18 months", "joined words", "Loss of skills", "Parental concern"],
     kind="chain", end="losing skills at any age: refer", expect=["8 weeks", "9 months", "18 months", "2½ years"],
     steps=[{"label": "8 weeks", "note": "not smiling"}, {"label": "9 months", "note": "not sitting unsupported"},
            {"label": "18 months", "note": "not walking; no words"}, {"label": "2½ years", "note": "no joined words"}])

B.mk("u11-04", "nurs-hcp-reviews", "process", "Health visiting reviews (England)",
     "The Healthy Child Programme offers every family the same universal reviews; extra support is added where needed.",
     "A timeline of five reviews: antenatal; new birth; 6 to 8 weeks; 9 to 12 months; 2 to 2½ years, often using the Ages and Stages Questionnaire.",
     ["Antenatal.", "New birth.", "6–8 weeks.", "9–12 months.", "2–2½ years: often with the ASQ-3, completed with parents."],
     terms=["Healthy Child Programme", "antenatal", "new birth", "6–8 weeks", "9–12 months", "2–2½ years", "ASQ-3"],
     kind="chain", expect=["Antenatal", "New birth", "6–8 weeks", "9–12 months", "2–2½ years"],
     steps=[{"label": "Antenatal"}, {"label": "New birth"}, {"label": "6–8 weeks"}, {"label": "9–12 months"}, {"label": "2–2½ years", "note": "ASQ-3"}])

B.mk("u11-05", "nurs-family-centred", "radial", "Principles of family-centred care",
     "Families take part at the level they choose, negotiated with nurses. The child's welfare stays paramount: if a parent's wishes conflict with it, seek senior and safeguarding advice.",
     "The child and family in the centre with four principles: respect and dignity; information sharing; participation; and collaboration.",
     ["Respect and dignity: listen to and honour family perspectives.", "Information sharing: complete, honest, timely.", "Participation: at the level the family chooses.", "Collaboration: families and professionals work together.",
      "Casey's partnership model: care negotiated between nurse and family."],
     terms=["Respect and dignity", "Information sharing", "Participation", "Collaboration", "partnership model", "paramount"],
     count=5, inward=True,
     centre={"label": "Child and family", "note": "the child's welfare is paramount"},
     arms=[{"label": "Respect and dignity", "dir": "top"}, {"label": "Information sharing", "note": "honest, timely", "dir": "right"},
           {"label": "Participation", "note": "at the level they choose", "dir": "bottom"}, {"label": "Collaboration", "note": "negotiated care", "dir": "left"}])

B.mk("u11-06", "nurs-talking-by-age", "blocks", "Communicating at each age",
     "Get down to the child's eye level and introduce yourself. Be honest: don't say it won't hurt if it will.",
     "Four boxes. Infants: soothing voice, touch, eye contact, parents close. Toddlers and preschool: simple words just before events, choices, familiar toys. School-age: honest explanations with pictures or models, simple decisions. Adolescents: privacy, speak to them directly, time without parents.",
     ["Infants: soothing voice, touch, eye contact; keep parents close.", "Toddlers and preschool: simple words, short explanations just before events, choices, familiar objects.",
      "School-age: honest explanations with pictures or models; involve them in simple decisions.", "Adolescents: privacy, speak directly, time without parents, no patronising."],
     terms=["Infants", "Toddlers", "School-age", "Adolescents", "eye level", "play specialists", "Distraction"],
     cols=4, rows=1, cover=True, rowH=110, expect=["Infants", "Toddlers", "School-age", "Adolescents"],
     blocks=[{"label": "Infants", "col": 0, "row": 0, "note": "soothing voice, touch; parents close", "colour": "a4"},
             {"label": "Toddlers", "col": 1, "row": 0, "note": "simple words just before; choices", "colour": "a3"},
             {"label": "School-age", "col": 2, "row": 0, "note": "honest; pictures and models", "colour": "a1"},
             {"label": "Adolescents", "col": 3, "row": 0, "note": "privacy; time without parents", "colour": "a5"}])

B.mk("u11-08", "nurs-neglect-signs", "radial", "Early signs children's nurses notice",
     "Children depend on adults to bring them, so a missed appointment is recorded as \"was not brought\". A pattern of these signs is a reason to offer early help or raise a concern.",
     "Possible neglect in the centre with five signs: repeatedly not brought to appointments; untreated dental decay; poor hygiene; missed immunisations; and frequent emergency attendances.",
     ["\"Was not brought\" to appointments, repeatedly.", "Untreated dental decay.", "Poor hygiene.", "Missed immunisations.", "Frequent emergency attendances.", "Respond with early help or a safeguarding referral; share information proportionately."],
     terms=["was not brought", "untreated dental decay", "poor hygiene", "missed immunisations", "frequent emergency attendances", "Early help"],
     count=6, inward=True,
     centre={"label": "A pattern?", "note": "early help or a referral"},
     arms=[{"label": "Was not brought", "note": "repeated missed appointments", "dir": 0}, {"label": "Dental decay", "note": "untreated", "dir": 72},
           {"label": "Poor hygiene", "dir": 144}, {"label": "Missed immunisations", "dir": 216}, {"label": "Frequent ED visits", "dir": 288}])
B.reuse("u11-08", "nurs-child-protection-process", "The child protection process (England)")

B.mk("u11-10", "nurs-paeds-obs-tips", "blocks", "Getting children's observations right",
     "Normal ranges fall with age, so use the age-specific PEWS chart. A falling heart rate or slowing breathing in a sick child is ominous.",
     "Six boxes. Respiratory rate: observe before touching, for a full minute. Heart rate: apical in infants. Blood pressure: a cuff covering about two-thirds of the upper arm. Saturation: a paediatric or neonatal probe. Temperature: electronic axillary under 4 weeks. Capillary refill: press the sternum for 5 seconds; normal is under 3 seconds.",
     ["Respiratory rate: observe before touching; a full minute.", "Heart rate: apical (stethoscope) in infants; a full minute.", "Blood pressure: cuff covering about two-thirds of the upper arm.", "SpO2: paediatric or neonatal probe; good trace.",
      "Temperature: electronic axillary thermometer under 4 weeks.", "Capillary refill: sternum for 5 seconds; normal under 3 seconds."],
     terms=["full minute", "PEWS", "apical", "two-thirds", "neonatal probe", "axilla", "under 4 weeks", "5 seconds", "under 3 seconds"],
     cols=3, rows=2, cover=True, rowH=84, expect=["Breathing rate", "Heart rate", "Blood pressure", "SpO₂", "Temperature", "Capillary refill"],
     blocks=[{"label": "Breathing rate", "col": 0, "row": 0, "note": "watch before touching; full minute", "colour": "a1"},
             {"label": "Heart rate", "col": 1, "row": 0, "note": "apical in infants; full minute", "colour": "bad"},
             {"label": "Blood pressure", "col": 2, "row": 0, "note": "cuff ≈ two-thirds of upper arm", "colour": "a5"},
             {"label": "SpO₂", "col": 0, "row": 1, "note": "paediatric or neonatal probe", "colour": "a4"},
             {"label": "Temperature", "col": 1, "row": 1, "note": "axillary electronic under 4 weeks", "colour": "a3"},
             {"label": "Capillary refill", "col": 2, "row": 1, "note": "sternum 5 s; normal < 3 s", "colour": "a2"}])

B.mk("u11-11", "nurs-newborn-checks", "process", "A newborn's first checks",
     "Each check has a window. Jaundice in the first 24 hours is always abnormal and needs urgent assessment.",
     "A timeline of five checks: at birth, Apgar at 1, 5 and 10 minutes, drying and warmth, vitamin K offered; within 72 hours, the NIPE examination; newborn hearing screening; day 5, the blood spot heel prick; 6 to 8 weeks, the second NIPE.",
     ["Birth: Apgar at 1, 5 and 10 minutes; dry and keep warm; vitamin K offered.", "Within 72 hours: NIPE (eyes, heart, hips, testes).", "Newborn hearing screening.",
      "Day 5 (ideally): blood spot (heel prick): sickle cell, cystic fibrosis, congenital hypothyroidism, metabolic diseases.", "6–8 weeks: NIPE again."],
     terms=["Apgar", "Vitamin K", "NIPE", "72 hours", "hearing screening", "blood spot", "day 5", "first 24 hours"],
     kind="chain", expect=["Birth", "Within 72 hours", "Hearing screen", "Day 5", "6–8 weeks"],
     steps=[{"label": "Birth", "note": "Apgar; warmth; vitamin K"}, {"label": "Within 72 hours", "note": "NIPE examination"},
            {"label": "Hearing screen"}, {"label": "Day 5", "note": "blood spot (heel prick)"}, {"label": "6–8 weeks", "note": "NIPE again"}])

B.mk("u11-13", "nurs-nipe", "radial", "The NIPE examination",
     "The newborn and infant physical examination looks for four things where early treatment changes the outcome. It is done within 72 hours of birth and again at 6 to 8 weeks.",
     "NIPE in the centre with four checks: eyes, the red reflex; heart, for congenital heart disease; hips, for developmental dysplasia; and testes, for undescended testes.",
     ["Eyes: the red reflex (cataract, retinoblastoma).", "Heart: murmurs, cyanosis; congenital heart disease.", "Hips: developmental dysplasia (risk: breech, family history).", "Testes: undescended."],
     terms=["NIPE", "red reflex", "heart", "hips", "testes", "Developmental dysplasia of the hip", "breech"],
     count=5, inward=True,
     centre={"label": "NIPE", "note": "within 72 hours; again at 6–8 weeks"},
     arms=[{"label": "Eyes", "note": "red reflex", "dir": "top"}, {"label": "Heart", "note": "congenital heart disease", "dir": "right"},
           {"label": "Hips", "note": "dysplasia: breech, family history", "dir": "bottom"}, {"label": "Testes", "note": "undescended?", "dir": "left"}])

B.mk("u11-15", "nurs-infant-hf-signs", "radial", "Heart failure in an infant",
     "In babies, feeding is exercise, so heart failure shows first at feeds. Watch weight and fluid balance closely.",
     "Heart failure in an infant in the centre with six signs: breathlessness and sweating during feeds; poor feeding; faltering growth; fast breathing and heart rate; an enlarged liver; and recurrent chest infections.",
     ["Breathlessness and sweating during feeds.", "Poor feeding.", "Faltering growth.", "Fast breathing and heart rate.", "Enlarged liver.", "Recurrent chest infections."],
     terms=["breathlessness and sweating during feeds", "poor feeding", "faltering growth", "enlarged liver", "recurrent chest infections"],
     count=7, inward=True,
     centre={"label": "Infant heart failure", "note": "feeds are exercise"},
     arms=[{"label": "Sweaty, breathless feeds", "dir": 0}, {"label": "Poor feeding", "dir": 60}, {"label": "Faltering growth", "dir": 120},
           {"label": "Fast breathing and pulse", "dir": 180}, {"label": "Enlarged liver", "dir": 240}, {"label": "Chest infections", "note": "recurrent", "dir": 300}])

B.mk("u11-19", "nurs-paeds-med-safety", "radial", "Safeguards for children's medicines",
     "Weight-based doses make tenfold errors possible: a slipped decimal point or pounds read as kilograms. Each safeguard catches a different error.",
     "A safe dose in the centre with six safeguards: weigh in kilograms and date it; check the BNF for Children and the maximum dose; independent double-check where policy requires; oral syringes for oral liquids; check identity and allergies; and involve parents.",
     ["Weigh in kilograms; record the date.", "BNF for Children; check against the maximum dose.", "Independent double-check (IV and high-risk medicines).", "Oral syringes for oral liquids: they can't connect to IV lines.",
      "Check the ID band and allergies.", "Involve parents."],
     terms=["kilograms", "tenfold", "BNF for Children", "independently double-check", "oral syringes", "identity", "allergies", "parents"],
     count=7, inward=True,
     centre={"label": "A safe dose", "note": "beware tenfold errors"},
     arms=[{"label": "Weigh in kg", "note": "dated", "dir": 0}, {"label": "BNFC", "note": "check the maximum", "dir": 60},
           {"label": "Double-check", "note": "independently", "dir": 120}, {"label": "Oral syringes", "note": "can't fit IV lines", "dir": 180},
           {"label": "ID and allergies", "dir": 240}, {"label": "Ask parents", "note": "usual medicines", "dir": 300}])

B.mk("u11-19", "nurs-paeds-avoid", "blocks", "Two medicines to avoid in children",
     "Both are common in adults, which is why they are easy to give wrongly. Check BNFC cautions for every medicine.",
     "Two boxes. Aspirin: not for under-16s, except on specialist advice, because of Reye's syndrome. Codeine: contraindicated under 12, and after tonsillectomy or adenoidectomy in under-18s, because of opioid toxicity in some children.",
     ["Aspirin: not under 16 (except specialist advice): risk of Reye's syndrome.", "Codeine: contraindicated under 12, and for pain after tonsillectomy or adenoidectomy under 18: risk of opioid toxicity."],
     terms=["Aspirin", "under-16s", "Reye's syndrome", "Codeine", "under 12", "tonsillectomy", "opioid toxicity"],
     cols=2, rows=1, cover=True, rowH=96, expect=["Aspirin: not under 16", "Codeine: not under 12"],
     blocks=[{"label": "Aspirin: not under 16", "col": 0, "row": 0, "note": "risk of Reye's syndrome (unless specialist advice)", "colour": "bad"},
             {"label": "Codeine: not under 12", "col": 1, "row": 0, "note": "nor after tonsillectomy under 18: opioid toxicity", "colour": "bad"}])

B.mk("u11-20", "nurs-four-ts", "blocks", "The 4Ts of type 1 diabetes",
     "A child with any of these needs a same-day finger-prick glucose test. Delay leads to diabetic ketoacidosis.",
     "Four boxes: Toilet, passing more urine, bedwetting, heavy nappies; Thirsty; Tired; Thinner, losing weight. Beneath: same-day finger-prick blood glucose.",
     ["Toilet: more urine, bedwetting, heavy nappies.", "Thirsty.", "Tired.", "Thinner: weight loss.", "Same-day finger-prick blood glucose test."],
     terms=["4Ts", "Toilet", "Thirsty", "Tired", "Thinner", "same-day", "DKA"],
     cols=4, rows=2, cover=True, rowH=70, expect=["Toilet", "Thirsty", "Tired", "Thinner", "Test glucose the same day"],
     blocks=[{"label": "Toilet", "col": 0, "row": 0, "note": "bedwetting, heavy nappies", "colour": "a1"}, {"label": "Thirsty", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Tired", "col": 2, "row": 0, "colour": "a5"}, {"label": "Thinner", "col": 3, "row": 0, "note": "weight loss", "colour": "a3"},
             {"label": "Test glucose the same day", "col": 0, "row": 1, "cs": 4, "note": "delay leads to DKA", "colour": "bad"}])

B.mk("u11-21", "nurs-febrile-neutropenia", "process", "Fever in a child on chemotherapy",
     "Febrile neutropenia is an emergency: infection can overwhelm a child with few neutrophils within hours, and the usual signs of infection may be absent.",
     "A chain of three steps: fever, or the child is unwell, during chemotherapy; urgent assessment, with observations, cultures and line check; antibiotics within 1 hour, as the protocol sets out.",
     ["Fever or unwell during chemotherapy: treat as febrile neutropenia until proved otherwise.", "Urgent assessment: observations, blood cultures (including from the central line), bloods.", "Antibiotics within 1 hour, per protocol."],
     terms=["Febrile neutropenia", "emergency", "within 1 hour", "Central venous access devices"],
     kind="chain", expect=["Fever on chemotherapy", "Urgent assessment", "Antibiotics within 1 hour"],
     steps=[{"label": "Fever on chemotherapy", "note": "or just unwell"}, {"label": "Urgent assessment", "note": "obs, cultures incl. the line"},
            {"label": "Antibiotics within 1 hour", "note": "per protocol"}])
B.reuse("u11-21", "nurs-oncology-emergencies", "Oncological emergencies")

B.mk("u11-23", "nurs-self-harm-response", "process", "Responding to a young person after self-harm",
     "Asking directly about suicidal thoughts doesn't increase risk. Risk tools alone can't predict suicide: assessment and a collaborative safety plan matter more.",
     "A chain of four steps: respond with compassion and ask directly about suicidal thoughts; treat injuries and overdoses promptly, as paracetamol overdose can be serious even if the young person seems well; a psychosocial assessment by a trained professional; agree a safety plan, involve parents appropriately and consider safeguarding.",
     ["Compassion without judgement; ask directly about suicidal thoughts.", "Treat injuries and overdoses promptly: paracetamol overdose can be serious even when they seem well.",
      "Psychosocial assessment by a trained professional for every young person who presents.", "Safety plan; involve parents or carers appropriately; consider safeguarding."],
     terms=["compassion", "ask directly", "paracetamol overdose", "psychosocial assessment", "safety plan", "safeguarding"],
     kind="chain", expect=["Compassion", "Treat injuries", "Psychosocial assessment", "Safety plan"],
     steps=[{"label": "Compassion", "note": "ask directly about suicide"}, {"label": "Treat injuries", "note": "paracetamol: serious even if well"},
            {"label": "Psychosocial assessment", "note": "trained professional"}, {"label": "Safety plan", "note": "family; safeguarding"}])
B.reuse("u11-23", "nurs-eating-disorder-types", "Types of eating disorder")

B.mk("u11-25", "nurs-transition-steps", "process", "Planning transition to adult services",
     "Poorly planned transitions lead to missed appointments and worse control. Transfer depends on readiness, not a fixed birthday.",
     "A chain of five steps: start planning around age 13 to 14 (school year 9); build independence with a readiness programme such as Ready Steady Go; joint clinics and meeting the adult team; transfer, with information passed on and a named worker; follow up to check the young person is engaged.",
     ["Start at about 13–14 (year 9), or soon after a later diagnosis.", "Readiness programme (such as Ready Steady Go): knowing the condition, medicines, speaking alone.", "Joint clinics; meet the adult team.",
      "Transfer when ready, with a named worker and information shared.", "After transfer: check they are engaged and know who to contact."],
     terms=["13–14", "Ready Steady Go", "Named worker", "joint clinics", "readiness", "Mental Capacity Act from 16"],
     kind="chain", expect=["Age 13–14", "Readiness", "Joint clinics", "Transfer", "Follow up"],
     steps=[{"label": "Age 13–14", "note": "start planning"}, {"label": "Readiness", "note": "e.g. Ready Steady Go"},
            {"label": "Joint clinics", "note": "meet the adult team"}, {"label": "Transfer", "note": "when ready; named worker"},
            {"label": "Follow up", "note": "engaged? who to call?"}])

B.reuse("u11-26", "nurs-student-roles", "Who supports a student on placement")
B.reuse("u11-27", "nurs-gibbs-cycle", "Gibbs' reflective cycle")
B.reuse("u11-27", "nurs-driscoll", "Driscoll's model: What? So what? Now what?")

B.save()
