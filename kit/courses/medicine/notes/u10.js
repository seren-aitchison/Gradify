// MedGradify Acute, Surgical and Palliative Care (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## The ABCDE assessment of the acutely ill patient
LV: Clinical · Application
S: The ABCDE approach is a systematic way to assess and treat an acutely unwell patient, dealing with life-threatening problems in order of urgency. This lesson explains each step, the use of NEWS2 and structured escalation with SBAR.
O: Carry out an ABCDE assessment and treat problems as they are found
O: Use NEWS2 to recognise deterioration and decide on escalation
O: Hand over an acutely ill patient using SBAR
PRE: Vital signs and the early warning score (NEWS2)
H: The approach
- **A, airway**: is the patient talking? Look for obstruction (stridor, gurgling, see-saw breathing). Open with head tilt and chin lift or jaw thrust; suction; call for anaesthetic help early.
- **B, breathing**: respiratory rate, oxygen saturation, chest expansion, percussion and auscultation. Give oxygen to target saturations (94 to 98%, or 88 to 92% in those at risk of hypercapnia).
- **C, circulation**: pulse, blood pressure, capillary refill, skin colour and temperature, urine output. Gain IV access, take bloods and cultures, consider a fluid bolus.
- **D, disability**: consciousness (ACVPU or GCS), pupils, blood glucose; treat hypoglycaemia.
- **E, exposure**: examine the whole body for rashes, bleeding, swelling or wounds, while preserving dignity and preventing heat loss.
- **Reassess** after every intervention and call for help early.
D: med-abcde-actions
D: nurs-abcde
H: Recognising deterioration
P: **NEWS2** scores respiratory rate, oxygen saturation, supplemental oxygen, systolic blood pressure, pulse, consciousness (including new confusion) and temperature. A score of 5 or more, or 3 in any single parameter, should prompt an urgent clinical review; 7 or more an emergency response, often including critical care. Scores support, but do not replace, clinical judgement.
D: med-news2-worked
H: Escalation with SBAR
- **Situation**: who you are, the patient and the problem.
- **Background**: relevant history and diagnosis.
- **Assessment**: ABCDE findings and NEWS2 score.
- **Recommendation**: what you need, by when.
D: nurs-sbar
X: A deteriorating patient on the ward.
> A 70-year-old after hip surgery is drowsy. Respiratory rate 28, SpO2 89% on air, BP 92/50, pulse 118, new confusion, temperature 38.4 °C. NEWS2 is high.
> A: talking, airway clear. B: oxygen started; crackles at the right base. C: cannula, bloods, blood cultures, fluid bolus. D: glucose normal. E: no wound or calf problems.
> Suspected pneumonia with sepsis: antibiotics are started within an hour per local guidance.
> The doctor calls the registrar with an SBAR handover, requesting review and critical care input.
K: Assess and treat in order, A then B then C then D then E, reassessing after each step; use NEWS2 and clinical judgement to escalate, and hand over with SBAR.
!: Moving on before fixing a problem. An airway or breathing problem must be treated before assessing circulation.
!: This lesson describes the approach for study. In practice, follow local escalation policies and call for emergency help when needed.
EV: established | The ABCDE approach is recommended by the Resuscitation Council UK for the initial assessment of acutely ill patients.
T: ABCDE | A structured approach: airway, breathing, circulation, disability, exposure
T: NEWS2 | The National Early Warning Score 2, used to detect clinical deterioration
T: SBAR | A structured handover: situation, background, assessment, recommendation
SUM: Treat problems in the order found.
SUM: NEWS2 of 5 or more prompts urgent review.
SUM: Escalate early with SBAR.
SRC: Resuscitation Council UK, The ABCDE approach | guidance | 2021 | https://www.resus.org.uk/library/abcde-approach
SRC: Royal College of Physicians, National Early Warning Score (NEWS) 2 | standard | 2017
Q: What does D stand for in ABCDE, and what must always be checked? | Disability: consciousness, pupils and blood glucose.
Q: What NEWS2 score should prompt an urgent clinical review? | A total of 5 or more, or 3 in any single parameter.
M1#medicine-u10-01-q1@1: What is the first step in the ABCDE approach? | Assess the airway | Check blood glucose | Take blood pressure | Examine the abdomen | Airway problems kill fastest, so they are assessed first.
M2#medicine-u10-01-q2@2: A patient has stridor and is struggling to breathe. What is the priority? | Call for urgent anaesthetic help and manage the airway | Give a salbutamol nebuliser and reassess in 15 minutes | Arrange an urgent chest X-ray to look for a cause | Lie the patient flat and give high-flow oxygen | Stridor suggests upper airway obstruction, a life-threatening A problem.
M3#medicine-u10-01-q3@3: A patient with COPD and known hypercapnic respiratory failure is hypoxic. What oxygen saturation target is appropriate? | 88 to 92% | 94 to 98% | 100% | 80 to 85% | Patients at risk of hypercapnia have a lower target to avoid worsening CO2 retention.
SEQ1#medicine-u10-01-q4@1: Order the ABCDE assessment. | Airway ; Breathing ; Circulation ; Disability ; Exposure | Life-threatening problems are found and treated in order of urgency.
SA3#medicine-u10-01-q5@1,3: Explain why reassessment and early escalation are central to the ABCDE approach. | An acutely unwell patient can change quickly, and each treatment, such as oxygen or fluids, may help or reveal new problems, so reassessment after each step checks the response. Junior staff should call for senior or specialist help early, using NEWS2 and judgement, because delay in recognising deterioration is a common cause of avoidable harm. SBAR gives a clear, rapid handover. | Dynamic condition ; Check response ; Early help ; Avoidable harm ; SBAR

## Shock
LV: Clinical · Application
S: Shock is circulatory failure leading to inadequate oxygen delivery to the tissues. This lesson classifies shock, explains how to recognise it and outlines the principles of initial management.
O: Classify shock into hypovolaemic, distributive, cardiogenic and obstructive types
O: Recognise the clinical features and investigation findings of shock
O: Outline the initial management of each type of shock
PRE: The ABCDE assessment of the acutely ill patient
H: Types of shock
- **Hypovolaemic**: loss of circulating volume from haemorrhage, vomiting, diarrhoea or burns.
- **Distributive**: abnormal vasodilatation, as in **sepsis**, **anaphylaxis** and **neurogenic** shock after spinal cord injury.
- **Cardiogenic**: pump failure, such as after a large myocardial infarction.
- **Obstructive**: blocked flow, as in **tension pneumothorax**, **cardiac tamponade** or massive **pulmonary embolism**.
D: nurs-shock-types
H: Recognising shock
- Tachycardia, tachypnoea, hypotension (often late, especially in the young), prolonged capillary refill, cool peripheries (warm in early sepsis), reduced urine output and confusion.
- A raised **lactate** reflects tissue hypoperfusion.
- Clues to type: raised jugular venous pressure suggests cardiogenic or obstructive shock; flat neck veins suggest hypovolaemia or distributive shock.
D: med-shock-jvp
H: Management principles
P: Use ABCDE, give oxygen, gain large-bore access and treat the cause. **Hypovolaemic**: stop bleeding and replace volume, using blood products in haemorrhage. **Septic**: early antibiotics and fluid, then vasopressors in critical care if needed. **Anaphylactic**: intramuscular adrenaline. **Cardiogenic**: cautious fluid, treat the cause, inotropes in critical care. **Obstructive**: relieve the obstruction, for example needle decompression of a tension pneumothorax. Monitor response with observations, urine output and lactate.
D: med-shock-treat
X: Hypotension after a fall.
> A 30-year-old falls from a ladder: pulse 130, BP 88/60, cool and pale, abdominal tenderness.
> This suggests haemorrhagic, hypovolaemic shock.
> Two large-bore cannulas, bloods with cross-match, the major haemorrhage protocol activated, and urgent CT and surgical review.
> Blood products are given to restore circulation while the bleeding is controlled.
K: Shock is inadequate tissue perfusion from hypovolaemic, distributive, cardiogenic or obstructive causes; recognise it early from tachycardia, poor perfusion and raised lactate, and treat the cause as well as supporting the circulation.
!: Waiting for hypotension before diagnosing shock. Young people can maintain blood pressure until they are severely shocked.
!: Treatment choices and doses follow local protocols and senior or critical care advice.
EV: established | Raised lactate is associated with increased mortality in shock and is used to guide resuscitation.
T: Shock | Circulatory failure causing inadequate tissue oxygen delivery
T: Distributive shock | Shock due to abnormal vasodilatation, as in sepsis or anaphylaxis
T: Obstructive shock | Shock due to obstruction of blood flow, such as tension pneumothorax or tamponade
SUM: Four types: hypovolaemic, distributive, cardiogenic, obstructive.
SUM: Look for poor perfusion and raised lactate.
SUM: Support the circulation and treat the cause.
SRC: Vincent J.-L. and De Backer D., "Circulatory shock", New England Journal of Medicine 369(18), 1726–1734 | secondary | 2013
SRC: NICE, Suspected sepsis: recognition, diagnosis and early management (NG51) | guidance | 2024 | https://www.nice.org.uk/guidance/ng51
Q: Name the four types of shock. | Hypovolaemic, distributive, cardiogenic and obstructive.
Q: Why can blood pressure be a misleading sign of shock in young people? | They compensate with tachycardia and vasoconstriction, keeping blood pressure normal until late.
M1#medicine-u10-02-q1@1: Which is an example of obstructive shock? | Tension pneumothorax | Septic shock | Major haemorrhage | Anaphylaxis | Obstruction to venous return or outflow causes obstructive shock.
M2#medicine-u10-02-q2@2: A shocked patient has distended neck veins and muffled heart sounds after a stab wound. What is likely? | Cardiac tamponade | Hypovolaemic shock | Septic shock | Anaphylaxis | Raised JVP, hypotension and muffled heart sounds suggest tamponade.
M3#medicine-u10-02-q3@3: What does a raised serum lactate in shock indicate? | Tissue hypoperfusion with anaerobic metabolism | Adequate oxygen delivery to all the tissues | Fluid overload from excessive resuscitation | A primary problem with lactate clearance | Lactate rises when tissues are not adequately perfused.
MATCH2#medicine-u10-02-q4@1: Match each cause to its type of shock. | Gram-negative septicaemia = Distributive ; Massive pulmonary embolism = Obstructive ; Large anterior myocardial infarction = Cardiogenic ; Gastrointestinal bleeding = Hypovolaemic | Classification guides treatment.
SA3#medicine-u10-02-q5@2,3: Explain how you would distinguish cardiogenic from hypovolaemic shock at the bedside. | Both cause hypotension, tachycardia and poor perfusion. Cardiogenic shock usually has a raised JVP, lung crackles, possibly a gallop rhythm or new murmur, and a history of chest pain or heart disease; ECG and echocardiography confirm. Hypovolaemic shock has flat neck veins, clear lungs and a source of fluid or blood loss. The distinction matters because large fluid boluses can worsen cardiogenic shock. | Shared features ; JVP ; Lung signs ; History and tests ; Fluid implications

## Anaphylaxis
LV: Clinical · Application
S: Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction. This lesson covers recognition, emergency treatment with intramuscular adrenaline, aftercare and prevention.
O: Recognise anaphylaxis from its airway, breathing and circulation features
O: Describe the emergency management of anaphylaxis
O: Plan observation, investigation and follow-up after anaphylaxis
PRE: Shock
H: Recognition
- Sudden onset after exposure to a trigger, such as food, drugs, insect stings or latex.
- **Airway**: swelling of the tongue or throat, hoarseness, stridor.
- **Breathing**: wheeze, breathlessness, hypoxia.
- **Circulation**: hypotension, tachycardia, collapse.
- Skin or mucosal changes (urticaria, flushing, angioedema) are common but can be absent.
D: med-anaphylaxis-abc
H: Emergency treatment
- Call for help, remove the trigger if possible, and lie the patient flat (or sitting if breathing is difficult; never stand them up).
- Give **intramuscular adrenaline** into the anterolateral thigh as soon as anaphylaxis is suspected; repeat after five minutes if there is no improvement.
- High-flow oxygen, IV access and fluid bolus for hypotension.
- If the patient does not respond to two doses of intramuscular adrenaline (**refractory anaphylaxis**), get senior and critical care help for an adrenaline infusion.
- Antihistamines and corticosteroids are **not** first-line treatments and must not delay adrenaline.
D: med-anaphylaxis-steps
H: After the reaction
P: Take blood for **mast cell tryptase** as soon as possible after the start of treatment and again later, to support the diagnosis. Observe patients, as reactions can recur (biphasic reactions). Before discharge, patients at risk should receive two adrenaline **auto-injectors**, training, a written action plan and referral to an allergy service.
X: A reaction in clinic.
> Minutes after an intravenous antibiotic, a patient develops stridor, wheeze and a BP of 80/45.
> The antibiotic is stopped, help is called and intramuscular adrenaline given into the thigh.
> Oxygen and a fluid bolus are started. Symptoms improve after a repeat dose of adrenaline at five minutes.
> Tryptase is sent, the allergy is recorded and the patient is referred to an allergy clinic.
K: Anaphylaxis is a life-threatening airway, breathing or circulation problem after a trigger; give intramuscular adrenaline promptly, repeat after five minutes if needed, and escalate refractory cases.
!: Giving an antihistamine first and waiting. Adrenaline is the only first-line treatment and must not be delayed.
!: Doses and routes follow the current Resuscitation Council UK guideline and local policy.
EV: established | Early intramuscular adrenaline is the cornerstone of anaphylaxis treatment in UK and international guidelines.
T: Anaphylaxis | A severe, life-threatening systemic hypersensitivity reaction
T: Refractory anaphylaxis | Anaphylaxis that persists despite two doses of intramuscular adrenaline
T: Mast cell tryptase | A blood test that rises after mast cell activation and supports a diagnosis of anaphylaxis
SUM: Recognise A, B or C problems after a trigger.
SUM: Intramuscular adrenaline first; repeat after five minutes.
SUM: Tryptase, observation, auto-injectors and allergy referral.
SRC: Resuscitation Council UK, Emergency treatment of anaphylaxis: guidelines for healthcare providers | guidance | 2021 | https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis
SRC: NICE, Anaphylaxis: assessment and referral after emergency treatment (CG134) | guidance | 2020 | https://www.nice.org.uk/guidance/cg134
Q: Where is intramuscular adrenaline given in anaphylaxis? | Into the anterolateral aspect of the middle third of the thigh.
Q: Why should mast cell tryptase be measured? | It rises after mast cell activation and supports the diagnosis of anaphylaxis.
M1#medicine-u10-03-q1@1: What is the first-line drug for anaphylaxis? | Intramuscular adrenaline | Oral antihistamine | Intravenous hydrocortisone | Nebulised salbutamol alone | Adrenaline reverses airway swelling, bronchospasm and hypotension.
M2#medicine-u10-03-q2@2: Symptoms persist five minutes after a first dose of IM adrenaline. What should happen? | Give a repeat dose of IM adrenaline | Wait 30 minutes for steroids to work | Give an oral antihistamine and observe | Discharge with an auto-injector | Guidance recommends repeating IM adrenaline after five minutes if there is no improvement.
M3#medicine-u10-03-q3@3: A patient with anaphylaxis feels faint and has a BP of 75/40. How should they be positioned? | Lying flat, with legs raised if possible | Standing and walking to keep the circulation going | Sitting upright on a chair to ease breathing | Lying on their side in the recovery position | Standing or sitting can precipitate cardiovascular collapse.
MATCH2#medicine-u10-03-q4@2: Match each feature to its ABC category. | Stridor = Airway ; Wheeze = Breathing ; Hypotension = Circulation ; Tongue swelling = Airway | Anaphylaxis is defined by life-threatening A, B or C problems.
SA3#medicine-u10-03-q5@2,3: Outline the care of a patient after an episode of anaphylaxis treated in hospital. | Observe for a period guided by severity and response, as reactions can recur. Take timed mast cell tryptase samples. Identify and document the trigger. Before discharge, give information on avoidance, prescribe two adrenaline auto-injectors with training if indicated, provide a written emergency action plan and refer to a specialist allergy service. | Observation ; Tryptase ; Trigger documented ; Auto-injectors and plan ; Allergy referral

## Cardiac arrest and advanced life support
LV: Clinical · Application
S: Cardiac arrest needs immediate, coordinated resuscitation. This lesson covers recognition, high-quality CPR, the advanced life support algorithm for shockable and non-shockable rhythms, reversible causes and decisions about resuscitation.
O: Recognise cardiac arrest and start high-quality CPR
O: Apply the advanced life support algorithm for shockable and non-shockable rhythms
O: Identify the reversible causes of cardiac arrest and the role of advance decisions
PRE: The ABCDE assessment of the acutely ill patient
H: Recognition and CPR
- An unresponsive patient who is not breathing normally is in cardiac arrest: call the arrest team and start CPR.
- **High-quality CPR**: compressions 5 to 6 cm deep at 100 to 120 a minute, allowing full recoil, with a ratio of **30 compressions to 2 breaths** until the airway is secured, minimising interruptions.
- Attach a defibrillator as soon as possible.
D: med-cpr-numbers
D: nurs-adult-bls
H: The ALS algorithm
- **Shockable rhythms**: ventricular fibrillation (VF) and pulseless ventricular tachycardia (pVT). Give a shock, then resume CPR immediately for two minutes before rechecking the rhythm. Adrenaline and amiodarone are given after the third shock.
- **Non-shockable rhythms**: pulseless electrical activity (PEA) and asystole. Give adrenaline as soon as IV or intraosseous access is obtained and continue CPR, rechecking the rhythm every two minutes.
- Airway management, waveform **capnography** and treatment of reversible causes continue throughout.
D: med-als-tree
H: Reversible causes and decisions
P: The **4 Hs and 4 Ts**: hypoxia, hypovolaemia, hypo- or hyperkalaemia and other metabolic disorders, hypothermia; thrombosis (coronary or pulmonary), tension pneumothorax, tamponade and toxins. Where CPR would not succeed or is not wanted, a **DNACPR** decision, often recorded within a wider **ReSPECT** plan, should be discussed with the patient or those close to them in advance.
D: med-4h4t
X: VF arrest on the ward.
> A patient collapses; there is no breathing or pulse. The team starts CPR and attaches the defibrillator.
> The monitor shows VF: a shock is given and CPR resumes immediately for two minutes.
> After the third shock, adrenaline and amiodarone are given per the algorithm.
> The team checks the 4 Hs and 4 Ts; potassium is very high and is treated. Circulation returns.
K: Start high-quality CPR immediately, defibrillate VF or pVT promptly, give adrenaline early in non-shockable rhythms, minimise pauses and treat the 4 Hs and 4 Ts.
!: Pausing CPR after a shock to check for a pulse. Resume compressions immediately and check the rhythm after two minutes.
!: Drug doses and sequences follow the current Resuscitation Council UK algorithm; this lesson describes it for study.
EV: established | Early CPR and early defibrillation are the interventions most strongly associated with survival from cardiac arrest.
T: Shockable rhythm | VF or pulseless VT, which may respond to defibrillation
T: Pulseless electrical activity | Organised electrical activity without a palpable pulse
T: ReSPECT | A process for recording personalised recommendations for emergency care, including CPR
SUM: High-quality CPR at 30:2 with minimal interruption.
SUM: Shock VF or pVT; adrenaline early in PEA and asystole.
SUM: Treat the 4 Hs and 4 Ts; plan ahead with DNACPR.
SRC: Resuscitation Council UK, Adult advanced life support guidelines | guidance | 2021 | https://www.resus.org.uk/library/2021-resuscitation-guidelines/adult-advanced-life-support-guidelines
SRC: Soar J. et al., "European Resuscitation Council Guidelines 2021: Adult advanced life support", Resuscitation 161, 115–151 | standard | 2021
Q: What are the shockable rhythms? | Ventricular fibrillation and pulseless ventricular tachycardia.
Q: Name the 4 Hs. | Hypoxia, hypovolaemia, hypo- or hyperkalaemia (metabolic), hypothermia.
M1#medicine-u10-04-q1@1: What is the compression-to-ventilation ratio in adult CPR before the airway is secured? | 30:2 | 15:2 | 5:1 | 30:1 | Adult CPR uses 30 compressions to 2 breaths.
M2#medicine-u10-04-q2@2: When is adrenaline first given in a non-shockable arrest? | As soon as vascular access is obtained | After the third shock has been delivered | After two minutes of CPR and a rhythm check | Only if the rhythm changes to VF | Early adrenaline is recommended in PEA and asystole.
M3#medicine-u10-04-q3@3: A patient with a cardiac arrest has absent breath sounds on one side and a deviated trachea. Which reversible cause is likely? | Tension pneumothorax | Hypothermia | Hypokalaemia | Coronary thrombosis | These signs suggest tension pneumothorax, treated by decompression.
MATCH2#medicine-u10-04-q4@3: Match each reversible cause to its treatment. | Tension pneumothorax = Needle or finger decompression ; Hyperkalaemia = Calcium and measures to lower potassium ; Tamponade = Pericardial decompression ; Hypovolaemia = Fluids or blood | Treating the cause can restore circulation.
SA3#medicine-u10-04-q5@2,3: Explain why minimising interruptions to chest compressions is emphasised in advanced life support. | Compressions generate a small but vital coronary and cerebral blood flow; each pause causes perfusion pressure to fall and it takes several compressions to rebuild. Longer pauses before a shock reduce the chance of successful defibrillation. Guidelines therefore recommend continuing compressions while the defibrillator charges, resuming immediately after shocks, and keeping rhythm checks brief. | Coronary perfusion ; Pressure falls with pauses ; Shock success ; Charging during CPR ; Brief checks

## Poisoning and overdose
LV: Clinical · Application
S: Poisoning is a common reason for hospital attendance, often after intentional self-harm. This lesson covers the general approach to poisoning, the management of paracetamol and opioid overdose, and the psychosocial care that every patient needs.
O: Describe the general approach to a poisoned patient, including use of TOXBASE
O: Outline the management of paracetamol and opioid overdose
O: Explain the psychosocial assessment and safeguarding after self-harm
PRE: The ABCDE assessment of the acutely ill patient
H: General approach
- ABCDE first, including glucose, ECG and temperature.
- Take a history of what, how much, when and with what else (including alcohol); collateral history and pill packets help.
- Look for **toxidromes**: opioid (pinpoint pupils, reduced breathing, drowsiness); anticholinergic (dilated pupils, dry hot skin, tachycardia, confusion); sympathomimetic (agitation, hypertension, sweating).
- Consult **TOXBASE**, the UK National Poisons Information Service database, or the NPIS telephone service for specific advice.
- **Activated charcoal** may be considered for some poisons if given within about an hour of ingestion and the airway is protected.
D: med-toxidromes
H: Paracetamol and opioids
- **Paracetamol** overdose may cause no early symptoms, then liver failure days later. Measure a plasma level at **4 hours** after a single acute ingestion and plot it on the treatment nomogram; give **acetylcysteine** if above the line, or immediately if the timing is unknown, the overdose was staggered, or presentation is late.
- **Opioid** toxicity: support breathing and give **naloxone**, titrated to restore adequate breathing; its effect may wear off before a long-acting opioid's, so observe closely.
D: med-paracetamol-line
D: med-paracetamol-od
H: After the overdose
P: Every person who has self-harmed should have a **psychosocial assessment** by a trained professional, covering intent, risk, mental health, social circumstances and safety planning, as recommended by NICE. Consider safeguarding for children and vulnerable adults. Mental capacity must be assessed if the person refuses treatment.
X: A staggered paracetamol overdose.
> A 22-year-old says she has taken extra paracetamol tablets over two days for toothache and now feels nauseated.
> Because the overdose is staggered, the nomogram cannot be used.
> Acetylcysteine is started without waiting for levels, following TOXBASE and local guidance; liver function, INR and renal function are checked.
> She is offered a psychosocial assessment, and her toothache is treated.
K: Treat the patient with ABCDE, identify the poison and consult TOXBASE; treat paracetamol overdose with acetylcysteine guided by the nomogram or immediately if staggered or late; give naloxone for opioid toxicity; always offer psychosocial assessment.
!: Being reassured by a well patient after paracetamol overdose. Early symptoms are often absent despite risk of severe liver injury.
!: Antidote doses and regimens must follow TOXBASE and local protocols.
EV: established | Acetylcysteine is highly effective at preventing liver injury when given within 8 hours of paracetamol overdose.
T: Toxidrome | A cluster of signs characteristic of a particular class of poison
T: TOXBASE | The online database of the UK National Poisons Information Service
T: Staggered overdose | Overdose taken over more than one hour, so a single timed level cannot be interpreted
SUM: ABCDE, history, toxidromes and TOXBASE.
SUM: Paracetamol: nomogram and acetylcysteine; opioids: naloxone.
SUM: Psychosocial assessment after self-harm.
SRC: National Poisons Information Service, TOXBASE | guidance | 2024 | https://www.toxbase.org/
SRC: NICE, Self-harm: assessment, management and preventing recurrence (NG225) | guidance | 2022 | https://www.nice.org.uk/guidance/ng225
Q: When should paracetamol levels be taken after a single acute overdose? | At 4 hours after ingestion, or as soon as possible after that.
Q: What is the antidote for opioid toxicity? | Naloxone.
M1#medicine-u10-05-q1@1: Which signs suggest opioid toxicity? | Pinpoint pupils, slow breathing and drowsiness | Dilated pupils, dry hot skin and confusion | Agitation, sweating and a fast heart rate | High fever, rigidity and a raised CK | Miosis, respiratory depression and reduced consciousness form the opioid toxidrome.
M2#medicine-u10-05-q2@2: A patient presents 16 hours after an unknown amount of paracetamol. What should be done? | Start acetylcysteine without waiting for the level | Wait for the 4-hour level before any treatment | Give activated charcoal and discharge | Give naloxone | Late presentation means treatment should start immediately while bloods are processed.
M3#medicine-u10-05-q3@3: A patient given naloxone wakes up but becomes drowsy again an hour later. Why? | The opioid's effect outlasts naloxone's | Naloxone causes sedation | The overdose was of paracetamol | Naloxone was given into the wrong site | Naloxone has a short duration, so repeated doses or an infusion may be needed.
MATCH2#medicine-u10-05-q4@1: Match each toxidrome to its typical cause. | Pinpoint pupils and slow breathing = Opioids ; Dry skin, dilated pupils, confusion = Anticholinergics ; Agitation, hypertension, sweating = Stimulants such as cocaine ; Delayed liver failure = Paracetamol | Toxidromes guide initial treatment.
SA3#medicine-u10-05-q5@1,3: Explain why a psychosocial assessment is offered to every person who presents after self-harm. | Self-harm is associated with a high risk of repetition and of suicide. A psychosocial assessment explores intent, current risk, mental health problems, social circumstances and protective factors, and builds a safety plan and follow-up. It helps engage the person in care, address underlying problems and identify safeguarding needs, and NICE recommends it for everyone, whatever the method or medical severity. | Repetition and suicide risk ; Needs and risk ; Safety planning ; Safeguarding ; NICE recommendation

## Major trauma
LV: Clinical · Application
S: Major trauma is a leading cause of death in younger adults. This lesson covers the trauma system, the primary survey with control of catastrophic haemorrhage, the management of major bleeding and the secondary survey.
O: Describe the organisation of major trauma care in England
O: Carry out a primary survey using the catastrophic haemorrhage, ABCDE approach
O: Outline the management of major haemorrhage, including tranexamic acid
PRE: Shock
H: Trauma systems
P: Since 2012, England has organised trauma care into regional **trauma networks** with **major trauma centres** that provide specialist care around the clock. Ambulance triage tools take seriously injured patients directly to a major trauma centre where possible, which has been associated with improved survival.
D: nurs-lethal-triad
H: Primary survey
- **<C> catastrophic haemorrhage**: control external bleeding first with pressure, haemostatic dressings or a tourniquet.
- **A**: airway with cervical spine protection where indicated.
- **B**: breathing, looking for tension pneumothorax, open chest wounds, flail chest and massive haemothorax.
- **C**: circulation and control of bleeding; look for blood loss "on the floor and four more" (chest, abdomen, pelvis, long bones).
- **D**: disability, including GCS and pupils.
- **E**: exposure, preventing hypothermia.
D: med-hidden-bleeding
D: nurs-cabcde
H: Major haemorrhage and secondary survey
- Activate the **major haemorrhage protocol** for balanced transfusion of red cells, plasma and platelets.
- Give **tranexamic acid** as early as possible and within three hours of injury, based on the CRASH-2 trial.
- Consider **permissive hypotension** (aiming for a lower blood pressure until bleeding is controlled) in some patients without head injury.
- Bleeding may need surgery or interventional radiology; a pelvic binder for suspected pelvic fracture.
- The **secondary survey** is a head-to-toe examination once the patient is stable, followed by a tertiary survey later to find missed injuries.
D: med-major-haemorrhage
X: A motorcyclist.
> A motorcyclist hits a car at speed; he has a pulsing thigh wound and is pale and tachycardic.
> A tourniquet controls the catastrophic bleeding; the airway is clear with spinal precautions.
> The pelvis is tender, so a pelvic binder is applied. The major haemorrhage protocol and tranexamic acid are started.
> CT shows a pelvic fracture with bleeding, treated by interventional radiology.
K: Trauma care starts with control of catastrophic bleeding, then ABCDE; major haemorrhage is treated with balanced blood products, early tranexamic acid and definitive control of bleeding in a major trauma centre.
!: Focusing on a dramatic but non-life-threatening injury first. Follow <C>ABCDE so that the threats that kill fastest are treated first.
EV: established | The CRASH-2 trial showed that tranexamic acid given early reduces death from bleeding in trauma.
T: Major trauma centre | A hospital providing specialist, round-the-clock care for severely injured patients
T: Catastrophic haemorrhage | Life-threatening external bleeding that is controlled before the airway in trauma
T: Permissive hypotension | Accepting a lower blood pressure until bleeding is controlled
SUM: Trauma networks and major trauma centres.
SUM: <C>ABCDE primary survey.
SUM: Balanced transfusion, early tranexamic acid, control bleeding.
SRC: NICE, Major trauma: assessment and initial management (NG39) | guidance | 2016 | https://www.nice.org.uk/guidance/ng39
SRC: CRASH-2 trial collaborators, "Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2)", The Lancet 376(9734), 23–32 | primary | 2010
Q: Within what time should tranexamic acid be given after injury? | As early as possible and within three hours.
Q: Where is hidden blood loss found in trauma? | Chest, abdomen, pelvis and long bones, as well as external bleeding.
M1#medicine-u10-06-q1@1: What is treated first in the trauma primary survey? | Catastrophic external haemorrhage | Airway with cervical spine control | Breathing and ventilation | Disability and conscious level | <C> comes before A in modern trauma care.
M2#medicine-u10-06-q2@2: A trauma patient has a suspected pelvic fracture and is shocked. What should be applied? | A pelvic binder | A cervical collar only | A urinary catheter first | A long-leg cast | A binder reduces pelvic volume and bleeding.
M3#medicine-u10-06-q3@3: Why is a tertiary survey performed after major trauma? | To find injuries missed in the initial surveys | To repeat the primary survey every hour | To decide whether to give tranexamic acid | To replace the CT scan | Some injuries, such as small fractures, are missed initially and found on later review.
SEQ1#medicine-u10-06-q4@1: Order the trauma primary survey. | Catastrophic haemorrhage ; Airway with spinal protection ; Breathing ; Circulation ; Disability and exposure | The order follows what kills fastest.
SA3#medicine-u10-06-q5@2,3: Explain the principles of managing major haemorrhage after trauma. | Control external bleeding immediately. Activate the major haemorrhage protocol to give blood products in balanced ratios, avoiding large volumes of crystalloid that dilute clotting factors. Give tranexamic acid early. Prevent hypothermia and acidosis, which worsen coagulopathy. Use permissive hypotension where appropriate. Arrange definitive control by surgery or interventional radiology. | Control bleeding ; Balanced transfusion ; Tranexamic acid ; Lethal triad ; Definitive control

## Burns
LV: Clinical · Application
S: Burns range from minor scalds to life-threatening injuries with airway compromise and major fluid loss. This lesson covers first aid, assessment of burn size and depth, fluid resuscitation and referral to specialist burns services.
O: Describe first aid and initial assessment of a burn
O: Estimate burn size and depth
O: Outline fluid resuscitation and the criteria for specialist referral
PRE: Major trauma
H: First aid and assessment
- Stop the burning process and cool the burn with **cool running water for 20 minutes**, ideally within three hours, while keeping the patient warm. Cover with cling film.
- Assess with ABCDE. **Inhalation injury** is suggested by burns in an enclosed space, facial burns, singed nasal hairs, soot in the mouth, hoarse voice or stridor; get early anaesthetic help as the airway can swell rapidly.
- **Circumferential** full-thickness burns of the chest or limbs may restrict breathing or circulation and need **escharotomy**.
D: med-burn-depth
H: Size and depth
- Estimate **total body surface area (TBSA)** with a **Lund and Browder** chart; the **rule of nines** is a rough guide in adults; the patient's palm and fingers are about 1%. Do not include simple erythema.
- **Superficial** (epidermal): red, painful, no blisters.
- **Partial thickness**: superficial dermal burns are pink, blistered and painful; deep dermal burns are mottled with reduced sensation.
- **Full thickness**: white, leathery or charred, painless; needs surgical treatment.
D: med-rule-nines
H: Fluids and referral
D: med-parkland
E: Parkland formula: 4 mL × body weight (kg) × %TBSA over 24 hours, half in the first 8 hours from the time of burn :: a starting estimate for crystalloid in large burns
P: Large burns (generally over 15% TBSA in adults, lower in children) need fluid resuscitation guided by urine output. Refer to a specialist burns service according to national referral guidance: for example, large burns, full-thickness burns, burns to the face, hands, feet, genitals or joints, inhalation injury, electrical and chemical burns, and suspected non-accidental injury.
X: Estimating fluids.
> A 70 kg adult has 30% TBSA partial and full-thickness burns, sustained at 13:00.
> Parkland estimate: 4 × 70 × 30 = 8,400 mL over 24 hours.
> Half, 4,200 mL, over the first 8 hours from 13:00 (until 21:00), and the rest over the next 16 hours.
> The rate is adjusted to urine output, and the patient is transferred to a burns centre.
K: Cool burns for 20 minutes, assess for airway injury, estimate size with Lund and Browder and depth by appearance, start fluid resuscitation using the Parkland formula for large burns, and refer to specialist services.
!: Including simple erythema in the TBSA estimate. This overestimates the burn and leads to over-resuscitation.
!: Fluid formulae are a starting point; actual volumes follow local burns guidance and the patient's response.
EV: established | Cooling with running water for 20 minutes improves outcomes in burns and is recommended in UK first aid guidance.
T: Total body surface area | The percentage of body surface affected by a burn
T: Escharotomy | An incision through burnt tissue to relieve constriction
T: Parkland formula | A formula estimating crystalloid needs in the first 24 hours after a major burn
SUM: Cool for 20 minutes; watch the airway.
SUM: Lund and Browder for size; appearance for depth.
SUM: Parkland formula and specialist referral for large burns.
SRC: British Burn Association, First Aid Clinical Practice Guidelines | guidance | 2018 | https://www.britishburnassociation.org/
SRC: National Network for Burn Care, National Burn Care Referral Guidance | guidance | 2012
Q: How long should a burn be cooled with running water? | For 20 minutes.
Q: What does a full-thickness burn look like? | White, leathery or charred, and painless.
M1#medicine-u10-07-q1@1: Which tool gives the most accurate estimate of burn size? | A Lund and Browder chart | Visual guess from the doorway | Counting blisters | Measuring the depth | Lund and Browder charts adjust body proportions for age.
NUM2#medicine-u10-07-q2@2: Using the Parkland formula, how much fluid does an 80 kg adult with 25% TBSA burns need in the first 24 hours, in mL? | 8000 | 10 | mL | 4 × 80 × 25 = 8,000 mL, half in the first 8 hours.
M2#medicine-u10-07-q3@2: A man rescued from a house fire has a hoarse voice and soot in his mouth. What is the priority? | Early airway assessment by an anaesthetist | Calculating the burnt body surface area | Cooling and dressing the burns on his hands | Starting IV fluids by the Parkland formula | These signs suggest inhalation injury, which can rapidly obstruct the airway.
M3#medicine-u10-07-q4@3: Over what period should the first half of the Parkland volume be given? | The first 8 hours from the time of the burn | The first 8 hours from arrival in hospital | The first 24 hours | The first hour | Timing starts from when the burn happened, so late arrivals need faster initial rates.
SA3#medicine-u10-07-q5@2,3: Explain why circumferential full-thickness burns can be dangerous and how they are managed. | Full-thickness burnt skin (eschar) is inelastic. As tissues swell with fluid resuscitation, a circumferential burn around a limb acts like a tourniquet, compromising circulation, and around the chest restricts breathing. Signs include falling pulses, rising airway pressures or poor ventilation. Escharotomy, incising the eschar, relieves the constriction, usually under specialist guidance. | Inelastic eschar ; Oedema ; Limb ischaemia ; Chest restriction ; Escharotomy

## The acute abdomen
LV: Clinical · Application
S: The acute abdomen is sudden, severe abdominal pain that may need urgent surgery. This lesson gives a structured approach to history, examination and investigation, and highlights causes that must not be missed.
O: Generate a differential diagnosis for acute abdominal pain by site and pattern
O: Recognise peritonitis and other signs needing urgent surgical review
O: Select appropriate initial investigations, including pregnancy testing and imaging
PRE: The ABCDE assessment of the acutely ill patient
H: History and examination
- Ask about **site**, onset, character, radiation, timing and severity of pain, plus vomiting, bowel habit, urinary symptoms, menstrual history and previous surgery.
- **Colicky** pain suggests obstruction of a hollow tube (bowel, ureter, biliary tree); **constant** pain suggests inflammation.
- **Peritonitis**: the patient lies still; there is guarding, rebound tenderness and a rigid abdomen. Generalised peritonitis suggests perforation.
- Examine hernial orifices and, where indicated, perform a rectal examination.
D: med-colic-constant
D: nurs-abdo-exam-order
H: Causes by site
- **Right upper quadrant**: biliary colic, cholecystitis, cholangitis.
- **Epigastric**: pancreatitis, peptic ulcer perforation, myocardial infarction.
- **Right iliac fossa**: appendicitis, ectopic pregnancy, ovarian torsion or cyst, mesenteric adenitis.
- **Left iliac fossa**: diverticulitis.
- **Loin to groin**: renal colic, pyelonephritis.
- **Central with collapse**: ruptured **abdominal aortic aneurysm** and mesenteric ischaemia (pain out of proportion to signs).
D: med-abdo-quadrants
H: Investigations
P: Bloods include full blood count, CRP, renal and liver function, **amylase or lipase**, lactate and group and save. Every woman of reproductive age needs a **pregnancy test** to exclude ectopic pregnancy. Urinalysis helps but can mislead. An erect chest X-ray can show free air under the diaphragm; **CT** is the main imaging test for many adults, and ultrasound for biliary and gynaecological causes and in pregnancy and children.
X: Pain and collapse.
> A 72-year-old man with hypertension has sudden severe back and abdominal pain and collapses. BP 80/50; there is a tender pulsatile mass.
> A ruptured abdominal aortic aneurysm is the main concern.
> He is resuscitated cautiously, the vascular team is called immediately and blood is cross-matched.
> If he is unstable, he goes straight to theatre without waiting for CT.
K: Use site, pattern and peritoneal signs to narrow the differential, always test for pregnancy in women of reproductive age, and act immediately on red flags such as ruptured aneurysm, perforation and mesenteric ischaemia.
!: Forgetting a pregnancy test in a woman with lower abdominal pain. Ruptured ectopic pregnancy is life-threatening and easily missed.
EV: established | CT has improved diagnostic accuracy for the acute abdomen in adults and is widely used in UK emergency surgery.
T: Peritonitis | Inflammation of the peritoneum causing guarding, rebound tenderness and rigidity
T: Colic | Intermittent pain from contraction against obstruction of a hollow organ
T: Guarding | Involuntary tightening of abdominal muscles over an inflamed area
SUM: Site and character narrow the differential.
SUM: Peritonitis and collapse need urgent surgical review.
SUM: Pregnancy test, bloods and CT or ultrasound.
SRC: NICE, Ectopic pregnancy and miscarriage: diagnosis and initial management (NG126) | guidance | 2023 | https://www.nice.org.uk/guidance/ng126
SRC: Williams N. S., O'Connell P. R. and McCaskie A. W. (eds), Bailey and Love's Short Practice of Surgery, 27th edition, CRC Press | secondary | 2018
Q: What does colicky abdominal pain suggest? | Obstruction of a hollow organ such as bowel, ureter or biliary tree.
Q: Which test must be done in every woman of reproductive age with abdominal pain? | A pregnancy test.
M1#medicine-u10-08-q1@1: Pain in the left iliac fossa of an older adult with fever most often suggests what? | Diverticulitis | Appendicitis | Biliary colic | Pancreatitis | Diverticular disease mainly affects the sigmoid colon in the left iliac fossa.
M2#medicine-u10-08-q2@2: A patient lies very still with a rigid abdomen and rebound tenderness. What does this suggest? | Generalised peritonitis | Irritable bowel syndrome | Constipation | Renal colic | Peritoneal irritation causes rigidity; movement worsens pain.
M3#medicine-u10-08-q3@3: An older patient with atrial fibrillation has severe abdominal pain but a soft, mildly tender abdomen and a high lactate. What should be suspected? | Acute mesenteric ischaemia | Gastroenteritis | Biliary colic | Musculoskeletal pain | Pain out of proportion to signs, with AF and raised lactate, suggests mesenteric ischaemia.
MATCH2#medicine-u10-08-q4@1: Match each site to a typical cause. | Right upper quadrant = Cholecystitis ; Epigastric radiating to back = Pancreatitis ; Right iliac fossa = Appendicitis ; Loin to groin = Renal colic | The site of pain narrows the differential.
SA3#medicine-u10-08-q5@2,3: Describe the initial investigation of an adult with acute abdominal pain and explain each test. | Bloods: FBC and CRP for infection or bleeding, renal function for dehydration, liver function for biliary disease, amylase or lipase for pancreatitis, lactate for ischaemia or sepsis, group and save for possible surgery. Pregnancy test in women of reproductive age. Urinalysis for infection or blood. Erect chest X-ray for free air if perforation is suspected. CT or ultrasound to identify the cause, chosen by likely diagnosis. | Bloods ; Pregnancy test ; Urinalysis ; Free air ; Imaging choice

## Appendicitis
LV: Clinical · Application
S: Appendicitis is the commonest surgical emergency of the abdomen. This lesson covers its typical and atypical presentations, the use of scores and imaging, and the choice between surgery and antibiotics.
O: Recognise the typical and atypical presentations of appendicitis
O: Use clinical scores and imaging appropriately in suspected appendicitis
O: Outline the management of appendicitis and its complications
PRE: The acute abdomen
H: Presentation
- Typically, **central abdominal pain** that **migrates to the right iliac fossa**, with anorexia, nausea and low-grade fever.
- Tenderness at **McBurney's point** (two-thirds of the way from umbilicus to the anterior superior iliac spine); pain in the right iliac fossa when the left is pressed (**Rovsing's sign**).
- **Atypical** presentations are common in young children, older people, pregnant women and with a retrocaecal or pelvic appendix.
D: med-appendicitis-story
H: Diagnosis
- Raised white cell count and CRP support the diagnosis but are not specific.
- Scores such as the **Alvarado** score or the Appendicitis Inflammatory Response score help stratify risk.
- **Ultrasound** is preferred in children and pregnant women; **CT** in many adults; MRI in pregnancy if ultrasound is inconclusive.
- Always exclude ectopic pregnancy in women of reproductive age.
D: med-appendix-imaging
H: Management
P: The standard treatment is **appendicectomy**, now usually laparoscopic, with antibiotics. In selected adults with uncomplicated appendicitis on CT, **antibiotics alone** are an option, though some patients go on to need surgery later. **Complications** include perforation with peritonitis and an **appendix mass** or abscess, which may be treated with antibiotics and drainage before interval surgery.
X: A teenager with abdominal pain.
> A 16-year-old has pain that began around the umbilicus and moved to the right iliac fossa over a day. He has not eaten and has a temperature of 37.9 °C.
> He is tender at McBurney's point with Rovsing's sign; white cells and CRP are raised.
> The diagnosis is clinically clear; he has a laparoscopic appendicectomy.
> Histology confirms acute appendicitis.
K: Appendicitis classically causes periumbilical pain moving to the right iliac fossa with anorexia and fever; use scores and appropriate imaging, and treat with appendicectomy or, in selected adults, antibiotics.
!: Ruling out appendicitis because of normal blood tests or an atypical story. Presentations vary, especially in the very young and old.
EV: contested | Trials such as CODA (2020) show antibiotics are an option for uncomplicated appendicitis, but the best patients for non-operative care are debated.
T: McBurney's point | The point two-thirds of the way from the umbilicus to the anterior superior iliac spine
T: Rovsing's sign | Right iliac fossa pain when the left iliac fossa is pressed
T: Appendix mass | An inflammatory mass around an inflamed appendix, walled off by omentum and bowel
SUM: Periumbilical pain migrating to the right iliac fossa.
SUM: Scores and ultrasound or CT help.
SUM: Appendicectomy, or antibiotics in selected adults.
SRC: CODA Collaborative, "A randomized trial comparing antibiotics with appendectomy for appendicitis", New England Journal of Medicine 383(20), 1907–1919 | primary | 2020
SRC: Di Saverio S. et al., "Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines", World Journal of Emergency Surgery 15, 27 | guidance | 2020
Q: What is the classic history of appendicitis? | Central abdominal pain migrating to the right iliac fossa, with anorexia, nausea and low-grade fever.
Q: Which imaging test is preferred for suspected appendicitis in a child? | Ultrasound.
M1#medicine-u10-09-q1@1: Where is McBurney's point? | Two-thirds of the way from the umbilicus to the right anterior superior iliac spine | One-third of the way from the umbilicus to the right anterior superior iliac spine | Midway between the umbilicus and the pubic symphysis in the midline | Two-thirds of the way from the umbilicus to the left anterior superior iliac spine | McBurney's point overlies the usual position of the appendix base.
M2#medicine-u10-09-q2@2: Pressing the left iliac fossa causes pain in the right iliac fossa. What is this sign? | Rovsing's sign | Murphy's sign | Cullen's sign | Grey Turner's sign | Rovsing's sign, referred right iliac fossa pain, supports appendicitis.
M3#medicine-u10-09-q3@3: An adult has uncomplicated appendicitis on CT and wishes to avoid surgery. What is a reasonable option? | Antibiotics alone, explaining the risk of later surgery | Analgesia alone, with discharge and no antibiotics | Colonoscopy to exclude an underlying tumour first | Right hemicolectomy as a planned elective operation | Trials support antibiotics as an option, with some needing appendicectomy later.
MATCH1#medicine-u10-09-q4@2: Match each sign to its condition. | Rovsing's sign = Appendicitis ; Murphy's sign = Cholecystitis ; Pulsatile abdominal mass = Abdominal aortic aneurysm ; Absent cremasteric reflex = Testicular torsion | Bedside signs support specific diagnoses.
SA3#medicine-u10-09-q5@1,3: Explain why appendicitis can be difficult to diagnose in older people and young children. | Young children cannot describe pain well, progress quickly to perforation and may present with vomiting and irritability. Older people often have milder pain, little fever and fewer signs because of reduced immune response, so diagnosis is delayed and perforation rates are higher. In both groups, a low threshold for imaging and senior review is needed. | Communication in children ; Rapid perforation ; Muted signs in older people ; Delay ; Low threshold

## Bowel obstruction
LV: Clinical · Application
S: Bowel obstruction is a common surgical emergency in which intestinal contents cannot pass. This lesson covers the causes, features of small and large bowel obstruction, investigation and management, including signs of strangulation.
O: List the main causes of small and large bowel obstruction
O: Recognise the features of obstruction and of strangulation
O: Outline conservative and surgical management
PRE: The acute abdomen
H: Causes
- **Small bowel**: adhesions from previous surgery (commonest in the UK), hernias, Crohn's disease strictures and tumours.
- **Large bowel**: colorectal cancer (commonest), volvulus (sigmoid or caecal) and diverticular strictures.
- **Pseudo-obstruction** mimics large bowel obstruction without a mechanical blockage, often in frail or unwell patients.
H: Features
- **Colicky** abdominal pain, **vomiting** (early in small bowel, late in large bowel), **abdominal distension** and **absolute constipation** (no stool or flatus).
- Tinkling bowel sounds may be heard early.
- **Strangulation** (compromised blood supply) causes constant pain, fever, tachycardia, peritonism and raised lactate; it needs urgent surgery.
- In large bowel obstruction with a competent ileocaecal valve, a **closed loop** forms and the caecum may perforate.
D: med-sbo-lbo
H: Investigation and management
P: Bloods (including lactate and electrolytes) and **CT** with contrast confirm the level and cause. Initial management is "**drip and suck**": IV fluids, nasogastric decompression, analgesia, correction of electrolytes and nil by mouth. Adhesional obstruction often settles with this, sometimes helped by water-soluble contrast. Surgery is needed for strangulation, closed loop obstruction, hernias, tumours or failure to settle. Sigmoid volvulus is often decompressed endoscopically first.
D: med-strangulation
X: Adhesional small bowel obstruction.
> A woman who had a hysterectomy years ago has colicky pain, vomiting and distension, with no flatus for a day.
> CT shows small bowel obstruction from adhesions, with no signs of ischaemia.
> She is managed with IV fluids, a nasogastric tube and close observation; water-soluble contrast is given.
> Contrast reaches the colon and symptoms settle without surgery.
K: Small bowel obstruction is usually from adhesions or hernias, large bowel obstruction from cancer or volvulus; recognise colicky pain, vomiting, distension and constipation, watch for strangulation, and manage with drip and suck or surgery.
!: Missing a strangulated femoral hernia as the cause of obstruction. Always examine the hernial orifices.
EV: established | Most adhesional small bowel obstruction resolves with non-operative management, supported by water-soluble contrast studies.
T: Strangulation | Compromise of the blood supply to obstructed bowel, risking necrosis
T: Volvulus | Twisting of a loop of bowel around its mesentery
T: Closed loop obstruction | Obstruction at two points so that gas and fluid cannot escape either way
SUM: Adhesions and hernias cause small bowel obstruction; cancer and volvulus large.
SUM: Colicky pain, vomiting, distension, constipation.
SUM: Drip and suck; surgery for strangulation or failure.
SRC: Ten Broek R. P. G. et al., "Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update", World Journal of Emergency Surgery 13, 24 | guidance | 2018
SRC: Williams N. S., O'Connell P. R. and McCaskie A. W. (eds), Bailey and Love's Short Practice of Surgery, 27th edition, CRC Press | secondary | 2018
Q: What is the commonest cause of small bowel obstruction in the UK? | Adhesions from previous surgery.
Q: What does "drip and suck" mean? | IV fluids and nasogastric tube decompression.
M1#medicine-u10-10-q1@1: What is the commonest cause of large bowel obstruction? | Colorectal cancer | Adhesions | Sigmoid volvulus | Diverticular stricture | Colorectal cancer accounts for most large bowel obstruction in adults.
M2#medicine-u10-10-q2@2: Which feature suggests strangulation in bowel obstruction? | Constant pain with fever, tachycardia and raised lactate | Colicky pain that comes and goes every few minutes | Abdominal distension with tinkling bowel sounds | Vomiting that eases the pain for a short while | These signs suggest ischaemia, which needs urgent surgery.
M3#medicine-u10-10-q3@3: Why is large bowel obstruction with a competent ileocaecal valve dangerous? | A closed loop forms and the caecum may perforate | The small bowel immediately perforates | It always resolves without treatment | It causes early vomiting only | Gas cannot reflux into the small bowel, so the caecum distends dangerously.
MATCH2#medicine-u10-10-q4@1: Match each cause to its typical site. | Adhesions = Small bowel ; Sigmoid volvulus = Large bowel ; Colorectal cancer = Large bowel ; Incarcerated inguinal hernia = Small bowel | Cause and level guide management.
SA3#medicine-u10-10-q5@2,3: Explain the initial management of adhesional small bowel obstruction and when surgery is needed. | Resuscitate with IV fluids and correct electrolytes, decompress with a nasogastric tube, give analgesia, keep nil by mouth and monitor fluid balance. Water-soluble contrast can predict and aid resolution. Surgery is needed for signs of strangulation or ischaemia (constant pain, peritonism, fever, raised lactate, CT signs), closed loop obstruction, or failure to resolve after a period of conservative care. | Fluids and electrolytes ; NG decompression ; Contrast ; Strangulation ; Failure to settle

## Hernias
LV: Clinical · Application
S: A hernia is the protrusion of a structure through a defect in the wall that normally contains it. This lesson covers the common abdominal wall hernias, how to distinguish them, and when urgent surgery is needed.
O: Describe the anatomy of inguinal and femoral hernias
O: Distinguish the common abdominal wall hernias clinically
O: Recognise incarceration and strangulation and plan management
PRE: Bowel obstruction
H: Inguinal and femoral hernias
- **Inguinal** hernias are the commonest, especially in men. They emerge **above and medial** to the pubic tubercle.
- **Indirect** inguinal hernias pass through the deep inguinal ring, lateral to the inferior epigastric vessels, along the inguinal canal; **direct** hernias push through the posterior wall (Hesselbach's triangle), medial to the vessels. The distinction is made reliably at surgery.
- **Femoral** hernias emerge **below and lateral** to the pubic tubercle, are commoner in women, and have a high risk of **strangulation** because the femoral canal is narrow.
D: med-groin-hernias
H: Other hernias
- **Umbilical** and **paraumbilical** hernias.
- **Incisional** hernias through previous surgical scars.
- **Hiatus** hernias, where the stomach passes through the diaphragm, are internal and cause reflux rather than a lump.
H: Complications and management
P: A hernia is **reducible** if it can be pushed back, **incarcerated** (irreducible) if it cannot, and **strangulated** if its blood supply is cut off: tender, red, irreducible and often with bowel obstruction. Strangulation needs **emergency surgery**. Elective repair, often with **mesh** and by open or laparoscopic surgery, is offered for symptomatic hernias; femoral hernias should be repaired promptly because of the high strangulation risk. Some minimally symptomatic inguinal hernias in men can be watched.
D: med-hernia-states
X: A painful groin lump.
> An 80-year-old woman has vomiting and a tender, irreducible lump in her groin below and lateral to the pubic tubercle.
> This is a strangulated femoral hernia causing small bowel obstruction.
> After resuscitation she has emergency surgery; a short segment of non-viable bowel is resected.
> Earlier elective repair could have avoided this emergency.
K: Inguinal hernias emerge above and medial to the pubic tubercle, femoral hernias below and lateral and strangulate more often; a tender, irreducible hernia needs emergency surgery.
!: Mistaking a femoral hernia for a lymph node in an older woman. Always consider a femoral hernia for a groin lump with obstruction.
EV: established | Mesh repair reduces recurrence of inguinal hernia compared with suture repair alone.
T: Indirect inguinal hernia | A hernia passing through the deep inguinal ring lateral to the inferior epigastric vessels
T: Incarcerated hernia | A hernia that cannot be reduced
T: Strangulated hernia | A hernia whose blood supply is compromised, risking necrosis
SUM: Inguinal above and medial; femoral below and lateral.
SUM: Femoral hernias strangulate more often.
SUM: Strangulation needs emergency surgery.
SRC: HerniaSurge Group, "International guidelines for groin hernia management", Hernia 22(1), 1–165 | guidance | 2018
SRC: Williams N. S., O'Connell P. R. and McCaskie A. W. (eds), Bailey and Love's Short Practice of Surgery, 27th edition, CRC Press | secondary | 2018
Q: Where does a femoral hernia emerge relative to the pubic tubercle? | Below and lateral.
Q: What are the signs of a strangulated hernia? | A tender, red, irreducible lump, often with bowel obstruction and systemic upset.
M1#medicine-u10-11-q1@1: Which hernia is most common overall? | Inguinal hernia | Femoral hernia | Obturator hernia | Spigelian hernia | Inguinal hernias are the most common abdominal wall hernias.
M2#medicine-u10-11-q2@2: Why should femoral hernias be repaired promptly? | Their narrow neck gives a high risk of strangulation | They usually grow large enough to need open repair | They are more common in men than inguinal hernias | They become impossible to repair once they reduce | The femoral canal is narrow and rigid, so strangulation is common.
M3#medicine-u10-11-q3@3: Where does an indirect inguinal hernia pass? | Through the deep inguinal ring, lateral to the inferior epigastric vessels | Through the posterior wall of the canal, medial to the inferior epigastric vessels | Through the femoral canal, below and lateral to the pubic tubercle | Through the superficial ring only, without entering the inguinal canal | Indirect hernias follow the inguinal canal from the deep ring.
MATCH1#medicine-u10-11-q4@2: Match each hernia to its feature. | Femoral = Below and lateral to the pubic tubercle ; Direct inguinal = Through Hesselbach's triangle ; Incisional = Through a surgical scar ; Hiatus = Stomach through the diaphragm | Location distinguishes hernia types.
SA3#medicine-u10-11-q5@2,3: Explain how you would examine a groin lump to decide whether it is an inguinal or femoral hernia. | Examine standing and lying; ask the patient to cough to see an impulse. Identify the pubic tubercle: an inguinal hernia emerges above and medial to it, a femoral hernia below and lateral. Check whether it is reducible and tender. Look for signs of obstruction or strangulation, and examine the other side and the scrotum. Ultrasound can help if uncertain. | Standing and cough ; Pubic tubercle landmark ; Reducibility ; Strangulation signs ; Imaging

## Preoperative assessment
LV: Clinical · Application
S: Preoperative assessment identifies and reduces risk before surgery and helps patients decide whether to proceed. This lesson covers risk assessment, investigations, medicines management, fasting and consent.
O: Assess fitness for surgery using history, ASA grade and functional capacity
O: Select preoperative investigations in line with NICE guidance and manage medicines
O: Explain fasting, VTE prevention and the requirements for valid consent
PRE: The acute abdomen
H: Assessing risk
- History of heart, lung, kidney and liver disease, diabetes, previous anaesthetic problems, family history of anaesthetic reactions, smoking, alcohol and frailty.
- **Functional capacity**: being able to climb two flights of stairs without stopping suggests reasonable reserve.
- **ASA physical status** grades from I (healthy) to V (moribund), with VI for organ donors.
- Surgical risk depends on the patient, the operation and urgency; risk calculators and shared decision-making help.
D: med-asa
H: Investigations and medicines
- NICE NG45 recommends tests according to the patient's ASA grade and the size of surgery, rather than routine testing for everyone; for example, ECG and kidney function in many older or comorbid patients having major surgery.
- **Medicines**: plan for anticoagulants and antiplatelets (balancing bleeding and clotting risk), diabetes medicines, and drugs such as some antihypertensives; continue most others. Follow local perioperative medicines guidance.
D: nurs-preop-pathway
H: Fasting, VTE and consent
P: Fasting is usually about **6 hours** for food and **2 hours** for clear fluids before elective anaesthesia, following current anaesthetic guidance and local policy. Assess **venous thromboembolism** risk and offer mechanical or drug prophylaxis as indicated (NICE NG89). **Consent** must be voluntary, informed and given by a person with capacity. Since *Montgomery v Lanarkshire Health Board* [2015] UKSC 11, doctors must disclose **material risks** a reasonable person in the patient's position would want to know, and reasonable alternatives.
D: med-fasting
X: A patient for hip replacement.
> A 78-year-old with hypertension and type 2 diabetes is listed for a hip replacement.
> She can climb one flight of stairs slowly; ASA III.
> Tests per NICE NG45 include full blood count, kidney function and ECG; HbA1c is checked.
> Plans are made for her diabetes medicines on the day of surgery, VTE prophylaxis and a frailty assessment, and risks and alternatives are discussed for consent.
K: Preoperative assessment reviews comorbidity, functional capacity and ASA grade, orders tests by NICE NG45, plans medicines, fasting and VTE prophylaxis, and secures informed consent disclosing material risks.
!: Ordering every test for every patient. Routine testing of healthy patients for minor surgery rarely changes management.
!: Medicine adjustments around surgery must follow local perioperative protocols and specialist advice.
EV: established | Montgomery v Lanarkshire set the legal standard for disclosure of material risks in UK consent.
T: ASA grade | The American Society of Anesthesiologists physical status classification
T: Material risk | A risk a reasonable person in the patient's position would consider significant
T: Functional capacity | A person's ability to perform activities, often expressed in metabolic equivalents
SUM: Assess comorbidity, function and ASA grade.
SUM: Tests by NICE NG45; plan medicines.
SUM: Fasting, VTE prevention and informed consent.
SRC: NICE, Routine preoperative tests for elective surgery (NG45) | guidance | 2016 | https://www.nice.org.uk/guidance/ng45
SRC: Montgomery v Lanarkshire Health Board [2015] UKSC 11 | case | 2015
SRC: NICE, Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89) | guidance | 2019 | https://www.nice.org.uk/guidance/ng89
Q: What does ASA I mean? | A normal healthy patient.
Q: What did Montgomery v Lanarkshire establish? | Doctors must disclose material risks that a reasonable person in the patient's position would want to know, and reasonable alternatives.
M1#medicine-u10-12-q1@1: Which simple question estimates functional capacity? | Can you climb two flights of stairs without stopping? | How far can you walk on the flat before resting? | Do you get breathless lying flat in bed at night? | Have you had any chest pain over the past year? | Stair climbing roughly indicates adequate cardiorespiratory reserve.
M2#medicine-u10-12-q2@2: What is the usual fasting time for clear fluids before elective surgery? | About 2 hours | About 12 hours | About 24 hours | No fasting is required | Clear fluids are usually allowed until about 2 hours before anaesthesia, per local policy.
M3#medicine-u10-12-q3@3: A surgeon does not mention a 1% risk of nerve damage that the patient, a professional musician, would consider important. What is the legal issue? | Failure to disclose a material risk under Montgomery | Breach of confidentiality about the procedure | Battery, because no consent was obtained at all | No issue, as the risk was below 1 in 100 | Materiality depends on what this patient would reasonably want to know.
MATCH2#medicine-u10-12-q4@1: Match each element to its guidance. | Preoperative tests = NICE NG45 ; VTE prophylaxis = NICE NG89 ; Disclosure of risks = Montgomery v Lanarkshire ; Physical status grading = ASA classification | Preoperative care draws on several sources.
SA3#medicine-u10-12-q5@2,3: Explain the elements of valid consent for surgery. | Consent must be given by a person with capacity (Mental Capacity Act 2005 in England and Wales), voluntarily without coercion, and be informed: the patient must understand the nature and purpose of the procedure, material risks a reasonable person in their position would want to know, and reasonable alternatives, including doing nothing (Montgomery). It should be recorded, can be withdrawn at any time, and is best obtained by someone able to answer questions about the procedure. | Capacity ; Voluntary ; Material risks ; Alternatives ; Documentation and withdrawal

## Anaesthesia and airway management
LV: Clinical · Application
S: Anaesthesia makes surgery possible, and airway management is a core skill in anaesthesia and resuscitation. This lesson describes types of anaesthesia, basic and advanced airway techniques, and the safety systems that protect patients.
O: Distinguish general, regional and local anaesthesia and sedation
O: Describe basic and advanced airway management techniques
O: Explain key anaesthetic safety measures, including capnography and the WHO checklist
PRE: Preoperative assessment
H: Types of anaesthesia
- **General anaesthesia**: reversible loss of consciousness, combining **hypnosis**, **analgesia** and often **muscle relaxation**.
- **Regional anaesthesia**: spinal or epidural blocks, or peripheral nerve blocks, numbing part of the body.
- **Local anaesthesia**: infiltration of a small area.
- **Sedation**: reduced awareness while breathing spontaneously; it can tip into general anaesthesia.
D: med-anaesthesia-types
H: Airway management
- **Basic**: head tilt and chin lift, or **jaw thrust** if cervical injury is possible; suction; oropharyngeal (Guedel) and nasopharyngeal adjuncts; bag-valve-mask ventilation.
- **Supraglottic airway devices**, such as a laryngeal mask, sit above the larynx.
- **Tracheal intubation** secures the airway with a cuffed tube; **rapid sequence induction** is used when there is a risk of aspiration.
- Difficult airway guidelines from the Difficult Airway Society set out plans, ending in a front-of-neck airway when the patient "can't intubate, can't oxygenate".
- Tube position must be confirmed with **waveform capnography**: "no trace, wrong place".
D: med-airway-ladder
H: Safety
P: The **WHO Surgical Safety Checklist** (sign in, time out, sign out) reduces avoidable harm. Anaesthetists also watch for rare emergencies such as **malignant hyperthermia** (a reaction to volatile agents and suxamethonium, treated with dantrolene), anaphylaxis and awareness. These skills are taught for study and performed only by trained clinicians within their competence.
D: med-who-checklist
X: Confirming tube placement.
> After intubation in the emergency department, the chest moves and the tube mists.
> These signs can be misleading.
> Waveform capnography shows a sustained carbon dioxide trace with each breath, confirming tracheal placement.
> If there were no trace, the tube would be assumed to be in the oesophagus and removed.
K: Anaesthesia may be general, regional, local or sedation; airway management progresses from simple manoeuvres to supraglottic devices and intubation; capnography and the WHO checklist are key safety measures.
!: Relying on chest movement or auscultation to confirm intubation. Only waveform capnography reliably confirms tracheal placement.
!: Advanced airway skills are performed only by trained practitioners within their competence and local policy.
EV: established | The Fourth National Audit Project (NAP4) found that failure to use capnography contributed to deaths from unrecognised oesophageal intubation.
T: Rapid sequence induction | Induction of anaesthesia and intubation designed to reduce the risk of aspiration
T: Capnography | Measurement of exhaled carbon dioxide over time, used to confirm ventilation and tube placement
T: Supraglottic airway | A device inserted into the pharynx to sit over the larynx, such as a laryngeal mask
SUM: General, regional, local or sedation.
SUM: Basic manoeuvres, then devices, then intubation.
SUM: Capnography and the WHO checklist protect patients.
SRC: Royal College of Anaesthetists and Difficult Airway Society, 4th National Audit Project (NAP4): Major complications of airway management in the UK | primary | 2011
SRC: Frerk C. et al., "Difficult Airway Society 2015 guidelines for management of unanticipated difficult intubation in adults", British Journal of Anaesthesia 115(6), 827–848 | guidance | 2015
SRC: World Health Organization, WHO Surgical Safety Checklist | standard | 2009 | https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery
Q: What are the three components of general anaesthesia? | Hypnosis (unconsciousness), analgesia and muscle relaxation.
Q: What does "no trace, wrong place" mean? | If capnography shows no CO2 trace after intubation, the tube is not in the trachea.
M1#medicine-u10-13-q1@1: Which manoeuvre opens the airway when cervical spine injury is suspected? | Jaw thrust | Head tilt and chin lift | Neck flexion | Recovery position only | Jaw thrust opens the airway with less neck movement.
M2#medicine-u10-13-q2@2: What is the most reliable way to confirm tracheal tube placement? | Waveform capnography | Listening over the stomach | Watching the chest rise | Misting in the tube | Capnography detects exhaled CO2 from the lungs.
M3#medicine-u10-13-q3@3: During anaesthesia a patient develops rising temperature, rigidity and rising end-tidal CO2. What is suspected? | Malignant hyperthermia | Anaphylaxis to an antibiotic | Thyroid storm | Neuroleptic malignant syndrome | This hypermetabolic reaction to volatile agents is treated with dantrolene.
SEQ1#medicine-u10-13-q4@2: Order the phases of the WHO Surgical Safety Checklist. | Sign in before induction ; Time out before incision ; Sign out before leaving theatre | Each phase checks key safety items.
SA3#medicine-u10-13-q5@1,3: Compare regional and general anaesthesia for a hip fracture operation in an older person. | General anaesthesia secures the airway and gives full unconsciousness but carries risks of airway complications, haemodynamic instability and postoperative confusion. Spinal (regional) anaesthesia avoids airway instrumentation and may allow quicker recovery, but needs the patient to be positioned, can cause hypotension and may be difficult with anticoagulants. Evidence shows similar outcomes overall; choice depends on patient factors and preference. | GA benefits and risks ; Spinal benefits and risks ; Anticoagulation ; Similar outcomes ; Individual choice

## Postoperative complications
LV: Clinical · Application
S: Complications after surgery can be general or specific to the operation and tend to occur at characteristic times. This lesson covers early and late complications, postoperative fever and how to prevent and detect problems.
O: Classify postoperative complications by timing and type
O: Assess postoperative fever using a time-based approach
O: Describe measures to prevent common postoperative complications
PRE: Anaesthesia and airway management
H: By timing
- **Immediate** (within 24 hours): bleeding, airway problems, hypotension, pain, nausea and vomiting, urinary retention.
- **Early** (days): atelectasis and pneumonia, wound infection, anastomotic leak (often days 3 to 7), ileus, delirium, acute kidney injury, VTE.
- **Late** (weeks to months): incisional hernia, adhesions, chronic pain.
D: nurs-postop-complications
D: med-postop-timing
H: Postoperative fever
- **Day 1 to 2**: often physiological inflammatory response or atelectasis.
- **Day 3 to 5**: urinary tract or chest infection, line infections.
- **Day 5 to 7**: wound infection, anastomotic leak, collection or abscess.
- **Any time after day 5 or so**: deep vein thrombosis or pulmonary embolism.
- Drugs and transfusion can also cause fever. Always assess fully, as sepsis can start at any time.
D: med-postop-fever
H: Prevention and detection
P: Enhanced recovery programmes encourage early mobilisation, early eating and drinking, good pain control and minimal drains and lines. Chest physiotherapy and breathing exercises reduce atelectasis; VTE prophylaxis reduces clots; good glucose control and antibiotic prophylaxis reduce infection. Regular observations with NEWS2, fluid balance monitoring and early senior review catch deterioration.
D: nurs-postop-prevention
X: Day 5 after bowel surgery.
> A man is 5 days after a bowel resection with a new fever, tachycardia, worsening abdominal pain and a rising CRP.
> An anastomotic leak is the main concern.
> He is assessed with ABCDE, given IV fluids and antibiotics per local guidance, and has an urgent CT.
> CT shows a leak with a collection; he returns to theatre.
K: Postoperative complications follow a typical timeline; fever on days 1 to 2 is often inflammation or atelectasis, later fever suggests infection, leak or VTE; enhanced recovery and vigilant monitoring prevent and detect problems.
!: Dismissing tachycardia after bowel surgery as pain. Unexplained tachycardia can be the first sign of an anastomotic leak or bleeding.
EV: established | Enhanced recovery after surgery programmes reduce length of stay and complications in many types of surgery.
T: Atelectasis | Collapse of small airways and alveoli, common after anaesthesia
T: Anastomotic leak | Leakage from a surgical join between two parts of bowel
T: Ileus | Temporary loss of normal bowel movement after surgery
SUM: Complications are immediate, early or late.
SUM: Use timing to assess postoperative fever.
SUM: Enhanced recovery and monitoring reduce harm.
SRC: Ljungqvist O., Scott M. and Fearon K. C., "Enhanced recovery after surgery: a review", JAMA Surgery 152(3), 292–298 | secondary | 2017
SRC: Williams N. S., O'Connell P. R. and McCaskie A. W. (eds), Bailey and Love's Short Practice of Surgery, 27th edition, CRC Press | secondary | 2018
Q: What is the commonest cause of fever on day 1 after surgery? | The inflammatory response to surgery or atelectasis.
Q: When do anastomotic leaks typically present? | Often around days 3 to 7 after surgery.
M1#medicine-u10-14-q1@1: Which complication typically occurs in the first 24 hours? | Primary haemorrhage | Incisional hernia | Adhesional obstruction | Chronic pain | Bleeding is an immediate complication of surgery.
M2#medicine-u10-14-q2@2: A patient develops calf swelling and a fever on day 8 after a hip replacement. What is likely? | Deep vein thrombosis | Atelectasis | Primary haemorrhage | Malignant hyperthermia | DVT often presents after the first week and can cause low-grade fever.
M3#medicine-u10-14-q3@3: Why are early mobilisation and breathing exercises encouraged after surgery? | They reduce atelectasis, pneumonia and VTE | They shorten anaesthetic time | They remove the need for analgesia | They prevent anastomotic leaks entirely | Movement and deep breathing improve lung expansion and venous return.
MATCH2#medicine-u10-14-q4@2: Match each day to a likely cause of fever. | Day 1 = Inflammatory response or atelectasis ; Day 3 = Urinary or chest infection ; Day 6 = Wound infection or leak ; Day 10 = Venous thromboembolism | Timing guides the search for a cause.
SA3#medicine-u10-14-q5@2,3: Describe how you would assess a patient with fever on day 4 after abdominal surgery. | ABCDE assessment and NEWS2, then review the history: pain, cough, urinary symptoms, bowel function, calf symptoms. Examine the chest, abdomen, wound, lines, catheter and calves. Investigate with bloods (FBC, CRP, renal function, lactate), blood and urine cultures, chest X-ray and, if leak or collection is suspected, CT. Treat sepsis promptly and involve the senior surgical team. | ABCDE and NEWS2 ; Focused history ; Examination of likely sources ; Investigations ; Escalation

## Fluid prescribing
LV: Clinical · Application
S: Intravenous fluids are among the most commonly prescribed treatments, and errors cause real harm. This lesson applies NICE guidance on the 5 Rs: resuscitation, routine maintenance, replacement, redistribution and reassessment.
O: Assess a patient's fluid status and need for IV fluids
O: Prescribe fluids for resuscitation and routine maintenance using NICE principles
O: Recognise the harms of inappropriate fluid prescribing
PRE: Postoperative complications
H: Assessment
- Ask whether the patient needs IV fluids at all: can they drink?
- Assess fluid status from history, observations (pulse, blood pressure, capillary refill), JVP, oedema, urine output, fluid balance charts, weight and blood results.
- Consider ongoing losses (vomiting, drains, fistulas) and redistribution (oedema, sepsis).
D: nurs-fluid-picture
H: The 5 Rs (NICE CG174)
- **Resuscitation**: for hypovolaemia, NICE suggests a crystalloid bolus of **500 mL** containing sodium in the range 130 to 154 mmol/L over less than 15 minutes, then reassess.
- **Routine maintenance**: NICE suggests about **25 to 30 mL/kg/day** of water, about **1 mmol/kg/day** each of sodium, potassium and chloride, and **50 to 100 g/day** of glucose to limit starvation ketosis.
- **Replacement**: add to maintenance for ongoing losses, matching their content.
- **Redistribution**: account for fluid shifts in sepsis, oedema or after major surgery.
- **Reassessment**: review fluids at least daily, and more often when unwell.
D: med-maintenance-worked
D: nurs-five-rs
H: Harms
P: Too little fluid causes acute kidney injury and poor perfusion; too much causes pulmonary oedema, tissue oedema and impaired wound healing. Large volumes of 0.9% sodium chloride can cause hyperchloraemic acidosis; balanced solutions such as Hartmann's are often preferred. Hypotonic fluids can cause dangerous **hyponatraemia**, especially in children and after surgery. Older people and those with heart or kidney failure need extra care.
D: med-resus-bolus
X: Maintenance fluids for one day.
> A 70 kg patient is nil by mouth for 24 hours and has no extra losses.
> Water: 25 to 30 mL/kg/day gives about 1,750 to 2,100 mL.
> Sodium, potassium and chloride: about 70 mmol each per day.
> A suitable regimen meets these needs using available premixed bags, chosen with local guidance, and the patient is reassessed the next day.
K: Decide whether IV fluids are needed, assess fluid status, then prescribe using the 5 Rs: resuscitation boluses of 500 mL with reassessment, maintenance of about 25 to 30 mL/kg/day with electrolytes and glucose, and regular review.
!: Prescribing the same maintenance fluids every day without review. Needs change, and unreviewed fluids cause overload and electrolyte problems.
!: Fluid choice and volumes must follow NICE guidance, local protocols and the individual patient's needs.
EV: established | NICE CG174 is the UK standard for adult IV fluid therapy in hospital.
T: Maintenance fluids | Fluids given to meet normal daily water, electrolyte and glucose needs in someone unable to drink
T: Crystalloid | A solution of electrolytes in water, such as sodium chloride 0.9% or Hartmann's solution
T: Hyperchloraemic acidosis | Metabolic acidosis caused by excess chloride, for example from large volumes of 0.9% saline
SUM: Assess need and fluid status first.
SUM: Use the 5 Rs.
SUM: Too much or too little fluid causes harm.
SRC: NICE, Intravenous fluid therapy in adults in hospital (CG174) | guidance | 2017 | https://www.nice.org.uk/guidance/cg174
SRC: Powell-Tuck J. et al., British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP) | guidance | 2011
Q: What are the 5 Rs of IV fluid therapy? | Resuscitation, routine maintenance, replacement, redistribution and reassessment.
Q: What daily water volume does NICE suggest for routine maintenance? | About 25 to 30 mL/kg/day.
M1#medicine-u10-15-q1@1: What is the first question before prescribing IV fluids? | Does the patient need IV fluids at all? | Which crystalloid is most balanced? | How fast should the infusion run? | What were the last electrolyte results? | If the patient can drink safely, oral fluids are preferable.
NUM2#medicine-u10-15-q2@2: Using 30 mL/kg/day, what daily maintenance water volume does a 60 kg patient need, in mL? | 1800 | 10 | mL | 30 × 60 = 1,800 mL a day.
M2#medicine-u10-15-q3@3: What is a recognised risk of giving large volumes of 0.9% sodium chloride? | Hyperchloraemic acidosis | Hypercalcaemia | Hypoglycaemia | Hyperkalaemia in every patient | The high chloride content can cause metabolic acidosis.
M3#medicine-u10-15-q4@2: A hypotensive, dry patient needs resuscitation. What does NICE suggest initially? | A 500 mL crystalloid bolus over less than 15 minutes, then reassess | 3 litres of 5% glucose over the next 24 hours as maintenance fluid | 250 mL of 20% albumin over an hour, followed by a crystalloid | No fluid until the blood results return, then replace any deficit | Rapid boluses with reassessment correct hypovolaemia safely.
SA3#medicine-u10-15-q5@2,3: Explain why hypotonic fluids can be dangerous after surgery. | After surgery, stress and pain raise antidiuretic hormone, so the kidneys retain water. Giving hypotonic fluids such as 5% glucose or low-sodium solutions adds free water, which can lower sodium and cause hyponatraemia, leading to cerebral oedema, seizures and death, especially in children and older women. Isotonic fluids, monitoring of sodium and limiting volumes reduce the risk. | ADH release ; Free water ; Hyponatraemia ; Cerebral oedema ; Prevention

## Urological emergencies and urinary retention
LV: Clinical · Application
S: Several urological conditions need urgent recognition and treatment. This lesson covers acute urinary retention, renal colic and the obstructed infected kidney, testicular torsion and other urological emergencies.
O: Assess and manage acute urinary retention
O: Recognise renal colic and the obstructed infected kidney as an emergency
O: Recognise testicular torsion and other urological emergencies needing immediate surgery
PRE: The acute abdomen
H: Acute urinary retention
- Painful inability to pass urine with a palpable, tender bladder.
- Causes in men include **benign prostatic enlargement**, constipation, drugs (anticholinergics, opioids), infection and postoperative pain; in women it is less common and may be neurological or pelvic.
- Confirm with a **bladder scan**, then insert a **urethral catheter** and record the residual volume.
- Treat the cause; men with prostatic enlargement are often started on an **alpha-blocker** before a **trial without catheter**.
- Retention with neurological symptoms raises concern for **cauda equina syndrome**.
D: nurs-catheter-indications
D: med-retention-plan
H: Renal colic and obstructed infected kidney
- **Renal colic**: severe loin-to-groin pain, restlessness and haematuria; **CT KUB** (non-contrast) confirms stones. **NSAIDs** are first-line analgesia unless contraindicated. Small stones often pass spontaneously.
- An **obstructed, infected kidney** (stone with fever or sepsis) is a urological emergency: give antibiotics and arrange urgent decompression with a nephrostomy or ureteric stent.
D: med-uro-emergencies
H: Testicular torsion and others
P: **Testicular torsion** typically causes sudden severe testicular pain in teenagers and young men, with a high-riding, tender testis and an absent cremasteric reflex. Surgical exploration is needed **immediately**, ideally within six hours; do not delay for imaging if the diagnosis is likely. Other emergencies include **Fournier's gangrene** (necrotising infection of the perineum), **priapism** and **paraphimosis**. Visible haematuria in adults needs investigation for cancer under suspected cancer guidance.
X: Retention after surgery.
> An 80-year-old man has not passed urine for 10 hours after hip surgery and has lower abdominal pain.
> A bladder scan shows 900 mL. He is on regular opioids and is constipated.
> A catheter is inserted, constipation treated and opioids reviewed.
> After a few days on an alpha-blocker, a trial without catheter succeeds.
K: Acute retention is treated with catheterisation and correction of the cause; an infected obstructed kidney needs urgent decompression; suspected testicular torsion needs immediate surgical exploration.
!: Delaying surgery for an ultrasound in suspected testicular torsion. The testis may be lost within hours.
EV: established | Testicular salvage rates are highest when torsion is relieved within six hours of symptom onset.
T: Acute urinary retention | Sudden, painful inability to pass urine
T: Trial without catheter | Removing a catheter to see whether the patient can pass urine
T: Testicular torsion | Twisting of the spermatic cord cutting off the testicular blood supply
SUM: Catheterise and treat the cause of retention.
SUM: Infected obstructed kidney: antibiotics and urgent drainage.
SUM: Torsion: immediate surgery.
SRC: NICE, Renal and ureteric stones: assessment and management (NG118) | guidance | 2019 | https://www.nice.org.uk/guidance/ng118
SRC: NICE, Lower urinary tract symptoms in men: management (CG97) | guidance | 2015 | https://www.nice.org.uk/guidance/cg97
Q: What is the first-line analgesia for renal colic? | An NSAID, unless contraindicated.
Q: What signs suggest testicular torsion? | Sudden severe testicular pain, a high-riding tender testis and an absent cremasteric reflex.
M1#medicine-u10-16-q1@1: What confirms acute urinary retention at the bedside? | A bladder scan showing a large residual volume | A urine dipstick positive for nitrites | A digital rectal examination of the prostate | A raised serum creatinine and urea | A bladder scan confirms retention before catheterisation.
M2#medicine-u10-16-q2@2: A patient with a ureteric stone has fever and rigors. What is needed? | Antibiotics and urgent decompression of the kidney | Discharge with analgesia | Oral fluids and waiting for the stone to pass | Lithotripsy the next month | An infected obstructed kidney can cause rapid sepsis and needs drainage.
M3#medicine-u10-16-q3@3: A 15-year-old has sudden severe testicular pain for two hours. What is the next step? | Urgent surgical exploration | Ultrasound the next day | Antibiotics for epididymitis | Analgesia and review in a week | Torsion must be relieved quickly; imaging should not delay surgery.
MATCH2#medicine-u10-16-q4@1: Match each condition to its management. | Acute urinary retention = Catheterisation ; Testicular torsion = Immediate exploration ; Obstructed infected kidney = Nephrostomy or stent ; Fournier's gangrene = Urgent debridement | Each emergency has a time-critical treatment.
SA3#medicine-u10-16-q5@1,3: Describe the management of acute urinary retention in an older man. | Confirm with bladder scan and examination, including abdominal, rectal and neurological examination. Insert a urethral catheter and record the residual volume. Check renal function and urine. Treat causes: constipation, drugs, infection. Start an alpha-blocker if prostatic enlargement is suspected, then arrange a trial without catheter. If it fails, refer to urology. Watch for post-obstructive diuresis after large residuals. | Confirm ; Catheter and residual ; Treat causes ; Alpha-blocker and TWOC ; Urology and diuresis

## Breast disease
LV: Clinical · Application
S: Breast symptoms are common and most are benign, but breast cancer is the commonest cancer in the UK. This lesson covers triple assessment, benign breast conditions, breast cancer and screening.
O: Describe triple assessment of a breast symptom
O: Distinguish common benign breast conditions from features suggesting cancer
O: Outline breast cancer risk factors, screening and principles of treatment
PRE: Describing skin lesions
H: Triple assessment
- **Clinical** assessment: history and examination of both breasts and axillae.
- **Imaging**: mammography (usually in women aged around 40 and over) and ultrasound (especially in younger women).
- **Pathology**: core needle biopsy or fine-needle aspiration.
- NICE recommends a suspected cancer referral for people aged **30 and over** with an unexplained breast lump, and for those aged **50 and over** with nipple discharge, retraction or other concerning changes in one nipple.
D: med-triple-assessment
H: Benign conditions
- **Fibroadenoma**: a smooth, mobile lump in younger women.
- **Cysts**: common around the menopause.
- **Mastitis and breast abscess**: usually during breastfeeding; antibiotics and drainage.
- **Fat necrosis**: after trauma, can mimic cancer.
- **Benign breast pain** related to the menstrual cycle.
D: med-benign-breast
H: Breast cancer
P: Risk factors include female sex, increasing age, family history and inherited mutations such as **BRCA1** and **BRCA2**, early menarche, late menopause, hormone therapy, alcohol and obesity. The **NHS Breast Screening Programme** invites women aged 50 to 71 for mammography every three years. Treatment is planned by a multidisciplinary team: **surgery** (breast-conserving surgery with radiotherapy, or mastectomy) with **sentinel lymph node** biopsy; **endocrine therapy** for oestrogen receptor-positive cancers; **HER2-targeted therapy** such as trastuzumab for HER2-positive cancers; and chemotherapy where indicated. Men can also develop breast cancer.
X: A new lump.
> A 52-year-old woman finds a hard, irregular, painless lump in her left breast with skin tethering.
> She is referred on the suspected cancer pathway.
> Triple assessment: examination, mammogram and ultrasound, then core biopsy, which shows an invasive ductal carcinoma, oestrogen receptor-positive and HER2-negative.
> After MDT discussion she has breast-conserving surgery, sentinel node biopsy, radiotherapy and endocrine therapy.
K: Triple assessment combines clinical examination, imaging and biopsy; most breast lumps are benign, but hard, irregular, fixed lumps need urgent referral; breast cancer treatment is guided by stage and receptor status.
!: Reassuring a woman because a lump is painless. Painless, hard, irregular lumps are more concerning than tender ones.
EV: established | Breast screening reduces breast cancer mortality, though it also leads to some overdiagnosis, as the UK Independent Breast Screening Review (2012) concluded.
T: Triple assessment | Combined clinical examination, imaging and biopsy of a breast symptom
T: Fibroadenoma | A benign, smooth, mobile breast lump common in younger women
T: Sentinel lymph node | The first lymph node to which a cancer drains, sampled to assess spread
SUM: Triple assessment for every breast symptom.
SUM: Most lumps are benign; know the red flags.
SUM: Treatment depends on stage and receptor status.
SRC: NICE, Early and locally advanced breast cancer: diagnosis and management (NG101) | guidance | 2018 | https://www.nice.org.uk/guidance/ng101
SRC: Independent UK Panel on Breast Cancer Screening, "The benefits and harms of breast cancer screening: an independent review", The Lancet 380(9855), 1778–1786 | primary | 2012
Q: What are the three parts of triple assessment? | Clinical examination, imaging (mammography or ultrasound) and biopsy.
Q: Who is invited for NHS breast screening? | Women aged 50 to 71, every three years.
M1#medicine-u10-17-q1@1: Which breast lump is typical of a young woman and benign? | A smooth, mobile fibroadenoma | A hard, fixed lump with skin tethering | A lump with bloody nipple discharge | A lump with axillary nodes | Fibroadenomas are smooth and mobile and common in younger women.
M2#medicine-u10-17-q2@2: Which imaging is usually preferred first for a breast lump in a 25-year-old? | Ultrasound | Mammography | CT | PET-CT | Dense breast tissue in young women makes ultrasound more useful.
M3#medicine-u10-17-q3@3: A breast cancer is HER2-positive. Which treatment is targeted at this feature? | Trastuzumab | Tamoxifen | Aromatase inhibitor alone | Radiotherapy alone | Trastuzumab is a monoclonal antibody that targets HER2.
MATCH2#medicine-u10-17-q4@2: Match each condition to its typical feature. | Mastitis = Breastfeeding with a red, painful breast ; Fat necrosis = History of trauma ; Breast cyst = Smooth lump around the menopause ; Breast cancer = Hard, irregular lump | Features guide the likely diagnosis, but triple assessment confirms it.
SA3#medicine-u10-17-q5@2,3: Discuss the benefits and harms of the NHS Breast Screening Programme. | Benefits: earlier detection of cancers, when treatment is more effective, reducing breast cancer deaths. Harms: overdiagnosis of cancers that would never have caused harm, leading to overtreatment; false positives causing anxiety and further tests; false reassurance from false negatives; discomfort and radiation. Women should receive balanced information to make an informed choice. | Mortality reduction ; Overdiagnosis ; False positives and negatives ; Informed choice

## Frailty and comprehensive geriatric assessment
LV: Clinical · Application
S: Frailty is a state of reduced reserve that makes older people vulnerable to sudden decline after minor stresses. This lesson explains how frailty is identified and how comprehensive geriatric assessment improves outcomes.
O: Define frailty and describe how it is identified
O: Describe the domains of comprehensive geriatric assessment
O: Explain how recognising frailty changes clinical decisions
PRE: Fractures and orthopaedic trauma
H: What frailty is
- **Frailty** is a state of increased vulnerability to poor outcomes from a minor stressor, because of reduced physiological reserve across several systems.
- The **frailty phenotype** (Fried) includes unintentional weight loss, exhaustion, weakness, slow walking speed and low physical activity.
- The **Clinical Frailty Scale** (Rockwood) grades people from very fit (1) to terminally ill (9), based on function.
- Frailty presents with the **frailty syndromes**: falls, immobility, delirium, incontinence and susceptibility to medication side effects.
D: med-frailty-syndromes
D: nurs-clinical-frailty-scale
D: nurs-frailty-models
H: Comprehensive geriatric assessment
- A **multidimensional, multidisciplinary** assessment of an older person's medical, functional, psychological, social and environmental needs.
- It produces a coordinated plan, including **medication review** (for example using STOPP/START criteria to reduce inappropriate polypharmacy), rehabilitation, social support and advance care planning.
- A Cochrane review found that CGA in hospital increases the chance that older people are alive and living at home months later.
D: med-cga
H: Changing decisions
P: Recognising frailty helps match treatment to what matters to the person: weighing the benefits and burdens of surgery or intensive treatment, deprescribing, planning for future deterioration, and involving the person and family in shared decisions. Frailty is not inevitable with age, and can sometimes be improved by exercise, nutrition and treating reversible problems.
X: A "funny turn".
> An 85-year-old is admitted after a fall and new confusion. She takes 12 medicines.
> CGA finds a urinary tract infection, delirium, low mood, poor nutrition, orthostatic hypotension from antihypertensives and difficulty managing at home.
> The team treats the infection, stops two antihypertensives and a sedative, involves a dietitian and physiotherapist, and arranges care at home.
> She returns home with a clearer plan and fewer medicines.
K: Frailty is reduced reserve that leads to falls, delirium and immobility after minor stress; comprehensive geriatric assessment addresses medical, functional, psychological and social needs and improves outcomes.
!: Equating frailty with age. Many older people are fit, and frailty can occur in younger people with multiple long-term conditions.
EV: established | Comprehensive geriatric assessment for older adults admitted to hospital increases the likelihood of being alive and at home, according to Cochrane review evidence.
T: Frailty | A state of reduced reserve that makes a person vulnerable to decline after minor stress
T: Comprehensive geriatric assessment | A multidimensional, multidisciplinary assessment and plan for an older person
T: Polypharmacy | The use of multiple medicines, which may increase the risk of harm
SUM: Frailty is reduced reserve, not just age.
SUM: CGA covers medical, functional, psychological and social needs.
SUM: Frailty should shape shared decisions.
SRC: Clegg A., Young J., Iliffe S., Rikkert M. O. and Rockwood K., "Frailty in elderly people", The Lancet 381(9868), 752–762 | secondary | 2013
SRC: Ellis G. et al., "Comprehensive geriatric assessment for older adults admitted to hospital", Cochrane Database of Systematic Reviews 9, CD006211 | primary | 2017
Q: Name the five features of the frailty phenotype. | Unintentional weight loss, exhaustion, weakness, slow walking speed and low physical activity.
Q: What are the frailty syndromes? | Falls, immobility, delirium, incontinence and susceptibility to side effects of medicines.
M1#medicine-u10-18-q1@1: What does the Clinical Frailty Scale grade? | A person's overall fitness and function from 1 to 9 | A person's risk of falling over the next year | A person's cognitive function on a 30-point scale | A person's risk of fracture over 10 years | The Rockwood scale grades frailty from very fit to terminally ill.
M2#medicine-u10-18-q2@2: Which tool helps identify potentially inappropriate medicines in older people? | STOPP/START criteria | The Beers list only | NEWS2 and MEWS | The FRAX tool | STOPP/START lists medicines to stop and those to start in older people.
M3#medicine-u10-18-q3@3: A frail 90-year-old is being considered for major elective surgery. What should frailty assessment inform? | A shared decision weighing benefits, burdens and what matters to her | An automatic decision not to offer surgery because she is frail | Surgery as planned, as frailty scores do not predict outcomes | The anaesthetic technique only, leaving the decision unchanged | Frailty predicts complications and should inform, not dictate, shared decisions.
MATCH2#medicine-u10-18-q4@1: Match each CGA domain to an example. | Medical = Review of medicines ; Functional = Ability to wash and dress ; Psychological = Mood and cognition ; Social = Carer support and housing | CGA addresses every domain affecting wellbeing.
SA3#medicine-u10-18-q5@2,3: Explain why an older person with frailty may present with a fall or confusion rather than typical symptoms of illness. | Reduced physiological reserve means a minor stressor, such as an infection or new medicine, tips the person into failure of the weakest system. This shows up as a frailty syndrome, such as delirium, a fall or immobility, rather than classic signs like high fever or localised pain. Clinicians must look for an underlying cause rather than attributing the change to age. | Reduced reserve ; Minor stressor ; Frailty syndromes ; Atypical presentation ; Search for cause

## Falls
LV: Clinical · Application
S: Falls are common in older people and cause injury, fear and loss of independence. This lesson covers the multifactorial assessment of falls, the causes to look for and interventions that reduce future falls.
O: Assess an older person after a fall, distinguishing syncope from other causes
O: Identify modifiable risk factors through multifactorial falls assessment
O: Describe interventions that reduce falls and fracture risk
PRE: Fractures and orthopaedic trauma
H: Assessing a fall
- Ask exactly what happened: trip, dizziness, blackout or "legs gave way"; witness account; injuries; time on the floor (a **long lie** can cause pressure damage, dehydration and rhabdomyolysis).
- Distinguish **syncope** (transient loss of consciousness), which needs cardiovascular assessment including ECG, from mechanical falls.
- Check for injury, especially hip fracture and head injury in people on anticoagulants.
D: med-postural-bp
D: med-fall-or-syncope
H: Multifactorial assessment
- **Gait, balance and strength**, for example the Timed Up and Go test.
- **Medicines**: sedatives, antipsychotics, antidepressants, antihypertensives and diuretics; consider deprescribing.
- **Orthostatic (postural) hypotension**: measure lying and standing blood pressure.
- **Vision**, **cognition**, **continence**, **foot problems** and footwear.
- **Home hazards** and fear of falling.
- **Bone health**: assess osteoporosis and fracture risk.
D: nurs-falls-factors
H: Interventions
P: **Strength and balance exercise** programmes (such as the Otago programme) reduce falls. Other interventions are targeted at risk factors found: medication review, treating postural hypotension, cataract surgery, home hazard modification by an occupational therapist, footwear advice and continence care. Bone protection treatment reduces fracture risk. Personal alarms and planning for getting up after a fall reduce the harm of a long lie.
X: Recurrent falls.
> A 79-year-old has fallen three times this year, usually when getting up at night.
> Lying and standing BP shows a drop of 30 mmHg; she takes a diuretic, an alpha-blocker and a sleeping tablet.
> The alpha-blocker and sleeping tablet are stopped, a night light and commode are provided, and she joins a strength and balance class.
> A fracture risk assessment leads to bone protection treatment.
K: After a fall, distinguish syncope from mechanical falls, carry out a multifactorial assessment of gait, medicines, postural blood pressure, vision, cognition, continence, home and bones, and offer strength and balance training plus targeted interventions.
!: Treating a fall as an inevitable part of ageing. Falls usually have treatable causes and predict future falls.
EV: established | Exercise programmes including balance and strength training reduce the rate of falls in older people living in the community.
T: Long lie | Remaining on the floor for an hour or more after a fall, unable to get up
T: Orthostatic hypotension | A fall in blood pressure on standing that can cause dizziness and falls
T: Timed Up and Go test | A test timing a person rising from a chair, walking three metres and returning
SUM: Ask what happened; identify syncope.
SUM: Multifactorial assessment of modifiable risks.
SUM: Strength and balance training and targeted interventions.
SRC: Montero-Odasso M. et al., "World guidelines for falls prevention and management for older adults: a global initiative", Age and Ageing 51(9), afac205 | guidance | 2022
SRC: Sherrington C. et al., "Exercise for preventing falls in older people living in the community", Cochrane Database of Systematic Reviews 1, CD012424 | primary | 2019
Q: Why is a long lie dangerous? | It can cause pressure damage, dehydration, hypothermia and rhabdomyolysis.
Q: How is orthostatic hypotension tested? | By measuring blood pressure lying and then standing.
M1#medicine-u10-19-q1@1: Which intervention has the strongest evidence for preventing falls in community-dwelling older people? | Strength and balance exercise | Hip protectors on their own | Vitamin D for everyone | Annual eye tests alone | Exercise programmes reduce the rate of falls.
M2#medicine-u10-19-q2@2: Which medicine class most increases falls risk? | Sedatives such as benzodiazepines | Inhaled corticosteroids for COPD | Proton pump inhibitors | Topical emollient creams | Sedatives impair balance, reaction time and alertness, increasing falls.
M3#medicine-u10-19-q3@3: A patient blacked out before falling and has a slow irregular pulse. What is the priority? | Cardiovascular assessment, including ECG, for syncope | A home hazard assessment by an occupational therapist | Physiotherapy for strength and balance training | A review of footwear and walking aids | Transient loss of consciousness suggests syncope, which may have a cardiac cause.
MATCH2#medicine-u10-19-q4@1: Match each risk factor to its intervention. | Postural hypotension = Medication review and fluids ; Cataracts = Eye surgery referral ; Home hazards = Occupational therapy assessment ; Poor balance = Strength and balance training | Targeted interventions address individual risks.
SA3#medicine-u10-19-q5@2,3: Describe a multifactorial falls assessment for an older person. | Take a history of the falls and any blackouts; check for injuries. Assess gait and balance (Timed Up and Go), muscle strength, lying and standing blood pressure, vision, cognition, continence, feet and footwear, and review medicines for those that increase falls risk. Assess the home environment and fear of falling. Assess bone health and fracture risk. Use findings to plan targeted interventions. | Falls history ; Gait and balance ; Postural BP and medicines ; Vision, cognition, continence ; Home and bones

## Palliative care and symptom control
LV: Clinical · Application
S: Palliative care aims to improve the quality of life of people with life-limiting illness and their families. This lesson covers the principles of palliative care, the management of pain, nausea, breathlessness and constipation, and advance care planning.
O: Describe the principles of palliative care and when to involve specialist services
O: Outline the management of pain, nausea and vomiting, breathlessness and constipation
O: Explain advance care planning and its documentation
PRE: Frailty and comprehensive geriatric assessment
H: Principles
- The WHO describes palliative care as an approach that improves the quality of life of patients and families facing life-threatening illness, through prevention and relief of suffering, including **physical, psychological, social and spiritual** problems.
- It can be offered alongside treatments aimed at prolonging life, from diagnosis onwards.
- Most palliative care is given by generalists; **specialist palliative care** teams help with complex needs.
H: Symptom control
- **Pain**: assess cause and type; use regular analgesia, often stepped up to opioids, with doses available for breakthrough pain; add adjuvants for neuropathic or bone pain. The WHO analgesic ladder is a useful guide, though not a rigid rule.
- **Constipation**: prescribe a laxative whenever regular opioids are started.
- **Nausea and vomiting**: choose an antiemetic by likely cause, for example a prokinetic for gastric stasis, haloperidol for chemical or metabolic causes, and cyclizine for raised intracranial pressure or vestibular causes.
- **Breathlessness**: treat reversible causes; use a fan, positioning and breathing techniques; low-dose opioids can relieve the sensation of breathlessness.
- Address anxiety, low mood and spiritual distress.
D: nurs-breathlessness
D: med-opioid-start
D: med-antiemetic-choice
H: Advance care planning
P: **Advance care planning** is a voluntary process of discussion about future care, recording wishes, preferences and values. It may include a **lasting power of attorney** for health and welfare, an **advance decision to refuse treatment** (legally binding if valid and applicable under the Mental Capacity Act 2005 in England and Wales), a preferred place of care and death, and a **DNACPR** or **ReSPECT** form.
D: nurs-acp-outputs
X: Pain in advanced cancer.
> A man with metastatic prostate cancer has constant bone pain that wakes him at night.
> He starts regular oral morphine with an as-needed dose for breakthrough pain, and a laxative.
> Radiotherapy is arranged for the painful bone metastasis.
> The team also discusses his wishes for future care, and he chooses to be cared for at home.
K: Palliative care relieves physical, psychological, social and spiritual suffering alongside other treatment; manage pain with regular and breakthrough analgesia, always prescribe laxatives with opioids, choose antiemetics by cause, and support advance care planning.
!: Starting regular opioids without a laxative. Opioid-induced constipation is almost universal and preventable.
!: Drug choices and doses follow specialist palliative care guidance and local formularies.
EV: established | Early integration of palliative care in advanced cancer improves quality of life, as shown in randomised trials.
T: Palliative care | Care that improves quality of life for people with life-limiting illness and their families
T: Breakthrough pain | A flare of pain despite regular analgesia
T: Advance decision to refuse treatment | A legally binding refusal of specified treatment made while the person has capacity
SUM: Palliative care is holistic and can start early.
SUM: Treat pain, nausea, breathlessness and constipation by cause.
SUM: Support advance care planning.
SRC: World Health Organization, Palliative care fact sheet | guidance | 2020 | https://www.who.int/news-room/fact-sheets/detail/palliative-care
SRC: Temel J. S. et al., "Early palliative care for patients with metastatic non-small-cell lung cancer", New England Journal of Medicine 363(8), 733–742 | primary | 2010
SRC: Mental Capacity Act 2005, sections 24 to 26 | legislation | 2005 | https://www.legislation.gov.uk/ukpga/2005/9/contents
Q: What must be prescribed alongside regular opioids? | A laxative, to prevent constipation.
Q: When is an advance decision to refuse treatment legally binding? | When it is valid and applicable, made by a person with capacity, and meets the Mental Capacity Act requirements.
M1#medicine-u10-20-q1@1: When can palliative care begin? | From diagnosis of a life-limiting illness, alongside other treatment | Only in the last weeks of life, once dying is recognised | Only after all active and disease-modifying treatment has stopped | Only once the person has been admitted to a hospice | Palliative care can be integrated early, alongside active treatment.
M2#medicine-u10-20-q2@2: Which antiemetic is suited to nausea from metabolic causes such as hypercalcaemia? | Haloperidol | Cyclizine | A prokinetic | Ondansetron for vestibular nausea | Haloperidol acts on the chemoreceptor trigger zone, suiting chemical causes.
M3#medicine-u10-20-q3@3: A patient with lung cancer is breathless at rest despite treatment of reversible causes. What can help? | A fan, positioning and low-dose opioids | High-flow oxygen for everyone | Stopping all medication | Bed rest without other measures | Non-drug measures and low-dose opioids relieve the sensation of breathlessness.
MATCH2#medicine-u10-20-q4@3: Match each cause of nausea to an antiemetic approach. | Gastric stasis = Prokinetic ; Metabolic or drug-induced = Haloperidol ; Raised intracranial pressure = Cyclizine ; Vestibular = Cyclizine | Choosing by mechanism improves control.
SA3#medicine-u10-20-q5@1,3: Explain the purpose of advance care planning and the documents it may produce. | It helps people think about and record their values and wishes for future care while they can, so that care reflects them if they lose capacity. It may produce a statement of wishes and preferred place of care, a lasting power of attorney for health and welfare, a legally binding advance decision to refuse specified treatment, and DNACPR or ReSPECT recommendations. It is voluntary and should be reviewed and shared with those involved in care. | Values and wishes ; Loss of capacity ; LPA ; ADRT ; ReSPECT and review

## Care in the last days of life
LV: Clinical · Evaluation
S: Good care in the last days of life focuses on comfort, dignity and the needs of the person and those close to them. This lesson covers recognising dying, communication, managing symptoms with anticipatory medicines, hydration and care after death.
O: Recognise when a person may be in the last days of life and communicate this sensitively
O: Plan individualised care, including anticipatory medicines and decisions about hydration
O: Evaluate the lessons from the withdrawal of the Liverpool Care Pathway
PRE: Palliative care and symptom control
H: Recognising dying
- Signs may include increasing weakness, spending most of the time in bed, reduced intake, drowsiness, changes in breathing, cool peripheries and mottled skin.
- Recognising dying is uncertain; the team should review regularly and be open to the person improving.
- Discuss with the person, where possible, and those close to them, and record decisions.
D: med-recognising-dying
H: Individualised care
- Review and stop **non-essential** medicines, observations and investigations.
- Prescribe **anticipatory medicines** ("just in case") for the common symptoms of **pain**, **breathlessness**, **nausea and vomiting**, **anxiety and agitation**, and **noisy respiratory secretions**, usually by the subcutaneous route.
- Support **drinking** if the person wants to and is able; assess whether clinically assisted hydration may help, discussing risks and benefits.
- Provide **mouth care**, positioning, pressure area care and emotional and spiritual support.
D: nurs-anticipatory-medicines
D: med-last-days-care
D: nurs-five-priorities
H: Lessons and principles
P: The **Liverpool Care Pathway** was phased out in England by 2014 after the Neuberger review ("More Care, Less Pathway", 2013) found it had too often been applied as a tick-box protocol, with poor communication and inappropriate withdrawal of food, fluids and medicines. The **Five Priorities for Care** (2014) and NICE NG31 now emphasise recognising dying, sensitive communication, involving the person and family, supporting their needs and an **individualised plan of care**. After death, care continues with verification of death, respectful care of the body and support for the bereaved.
X: The last days in hospital.
> An 88-year-old with advanced heart failure is now mostly asleep, drinking sips only, with changed breathing.
> The team recognises he may be dying and talks with his daughter about what to expect.
> Routine blood tests and some tablets are stopped; anticipatory medicines are prescribed for pain, agitation, nausea, breathlessness and secretions.
> Mouth care is given, his daughter is supported to stay, and his wish for his priest to visit is met.
K: Recognise and communicate that a person may be dying, review regularly, stop what is not helping, prescribe anticipatory medicines, support hydration and mouth care, and plan individualised care with the person and family.
!: Treating care of the dying as a fixed protocol. Care must be individualised and reviewed regularly, as the Neuberger review emphasised.
!: Anticipatory medicine choices and doses follow local palliative care guidance.
EV: established | The Neuberger review led to the replacement of the Liverpool Care Pathway with individualised care based on the Five Priorities for Care.
T: Anticipatory medicines | Medicines prescribed in advance to manage expected symptoms at the end of life
T: Individualised care plan | A plan for the last days of life based on the person's needs and wishes
T: Clinically assisted hydration | Fluids given by drip or subcutaneously rather than by mouth
SUM: Recognise dying and communicate sensitively.
SUM: Anticipatory medicines, hydration decisions and comfort care.
SUM: Individualise care; avoid tick-box pathways.
SRC: NICE, Care of dying adults in the last days of life (NG31) | guidance | 2015 | https://www.nice.org.uk/guidance/ng31
SRC: Independent Review of the Liverpool Care Pathway (Neuberger J., chair), More Care, Less Pathway | primary | 2013
SRC: Leadership Alliance for the Care of Dying People, One Chance to Get It Right | guidance | 2014
Q: Name five symptoms for which anticipatory medicines are commonly prescribed. | Pain, breathlessness, nausea and vomiting, anxiety and agitation, and respiratory secretions.
Q: Why was the Liverpool Care Pathway withdrawn? | It was often applied as a tick-box protocol, with poor communication and inappropriate withdrawal of treatment.
M1#medicine-u10-21-q1@1: Which is a common sign that a person may be in the last days of life? | Increasing drowsiness and reduced intake | A sudden increase in appetite and thirst | Rising energy levels and restlessness | Improved mobility and wanting to get up | Weakness, drowsiness and reduced intake are common signs of dying.
M2#medicine-u10-21-q2@2: What route is usually used for anticipatory medicines in the last days of life? | Subcutaneous | Intramuscular | Intravenous | Oral tablets only | Swallowing becomes difficult, and subcutaneous delivery is simple and comfortable.
M3#medicine-u10-21-q3@3: A dying patient's family asks why routine blood tests have been stopped. What is the best explanation? | They no longer change care and may cause discomfort, so the focus is comfort | Tests are stopped once a DNACPR decision is made, as a matter of policy | Blood tests can't be analysed accurately in people who are dying | They are stopped to save resources for patients who will recover | Stopping non-essential interventions avoids burden without benefit.
MATCH2#medicine-u10-21-q4@2: Match each document to its focus. | NICE NG31 = Care of dying adults ; More Care, Less Pathway = Review of the Liverpool Care Pathway ; One Chance to Get It Right = Five Priorities for Care ; ReSPECT = Emergency care recommendations | These documents shape end-of-life care in England.
SA3#medicine-u10-21-q5@2,3: Evaluate what the experience of the Liverpool Care Pathway teaches about care of the dying. | The pathway aimed to bring hospice standards to hospitals, and in good hands improved care. But it was often used as a rigid protocol: dying was diagnosed without senior review, families were not consulted, and food, fluids and medicines were withdrawn inappropriately. The lesson is that care must be individualised, regularly reviewed, communicated sensitively and focused on the person and family, not on completing a document. | Original aims ; Misuse ; Poor communication ; Individualisation ; Review and family
`;
