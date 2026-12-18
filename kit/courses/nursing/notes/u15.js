// School 15: Older Adult, Palliative and End-of-Life Nursing. UK, as at 2026. Written to standard 2
// (docs/CURRICULUM_CONTENT_STANDARD.md). Earlier schools introduce ageing (2), frailty and older adult care
// (10), palliative and end-of-life care (7, 10) and the law (17); this school goes deeper into the
// specialist knowledge of caring for older people and people at the end of life. Medicine information,
// including opioid principles, supports understanding only: prescribing and dosing follow the BNF,
// palliative care formularies, the prescriber and local policy. Sources are listed with the edition known
// when written and are pending verification (docs/qa/nursing-sources.md).
export default `
## Ageing physiology
S: Ageing brings gradual changes in every body system that reduce physiological reserve. Understanding these changes helps nurses interpret observations, anticipate risks, adjust medicines and avoid attributing illness to "old age".
O: Explain homeostenosis and how reduced reserve affects older people's responses to illness
O: Describe age-related changes in pharmacokinetics and their implications for medicines
O: Relate sensory, sleep and thermoregulatory changes to nursing care
PRE: Age-related physiological changes (School 2)
H: Homeostenosis
P: **Homeostenosis** describes the progressive narrowing of the body's ability to maintain balance under stress. An older person may be stable at rest, but a minor stress (an infection, a new medicine, dehydration) pushes them past their reduced reserve into failure, such as delirium, falls or kidney injury. This explains why illness often presents atypically and why recovery can be slower.
H: Medicines and ageing
- **Absorption** changes little, but **distribution** changes: more body fat and less body water mean fat-soluble drugs (such as some benzodiazepines) last longer, and water-soluble drugs reach higher concentrations.
- **Liver metabolism** slows for some drugs.
- **Kidney function** declines, so renally cleared drugs (such as some antibiotics, digoxin, DOACs, morphine metabolites) can accumulate; doses may need adjusting using creatinine clearance or eGFR as the guidance specifies.
- **Increased sensitivity** to some drugs (such as sedatives, anticholinergics and antipsychotics) increases the risk of confusion and falls.
- "**Start low, go slow**" is a common principle.
D: nurs-ageing-medicines
D: nurs-homeostenosis
H: Senses, sleep and temperature
- **Hearing loss** (presbycusis) and **vision changes** (cataracts, macular degeneration) affect communication, safety and cognition; make sure hearing aids and glasses are used.
- **Taste and smell** decline, affecting appetite.
- **Sleep** becomes lighter and more fragmented; avoid routine hypnotics, which increase falls.
- **Thermoregulation** is less effective, increasing the risk of hypothermia and heat illness; older people may not mount a fever.
D: nurs-older-age-changes
H: Healthy ageing
P: Ageing varies greatly between individuals: activity, nutrition, social connection and purpose help maintain function. Many older people live independently and contribute greatly; avoid ageism.
K: Older people have narrower physiological reserve (homeostenosis), altered medicine handling and sensory changes; anticipate atypical presentations and adjust medicines.
!: Assuming normal blood results mean normal kidney function in an older person. Low muscle mass can make creatinine look normal despite reduced function.
T: Homeostenosis | The progressive narrowing of physiological reserve with ageing
T: Pharmacokinetics | How the body absorbs, distributes, metabolises and excretes a medicine
T: Ageism | Stereotyping or discrimination based on age
SUM: Homeostenosis explains why minor stresses cause major decline.
SUM: Changes in distribution and kidney function alter medicine effects; start low, go slow.
SUM: Sensory, sleep and temperature changes need adjusted care; avoid ageism.
SRC: British Geriatrics Society, Comprehensive Geriatric Assessment toolkit | guidance | 2019 | https://www.bgs.org.uk/
SRC: Joint Formulary Committee, British National Formulary: prescribing in the elderly | guidance | 2026 | https://bnf.nice.org.uk/
SRC: World Health Organization, Decade of Healthy Ageing 2021–2030 | guidance | 2020 | https://www.who.int/initiatives/decade-of-healthy-ageing
Q: What is homeostenosis? | The progressive narrowing of physiological reserve with ageing.
Q: Why might creatinine look normal in an older person with reduced kidney function? | Low muscle mass produces less creatinine.
M1#nursing-u15-01-q1@1: What does "start low, go slow" mean in prescribing for older people? | Begin with low doses and increase gradually | Avoid starting any new medicines in older age | Start at the usual adult dose and reduce if needed | Stop medicines as soon as the symptoms ease | Altered pharmacokinetics make older people more sensitive to medicines.
M2#nursing-u15-01-q2@2: Why do some fat-soluble sedatives last longer in older people? | The proportion of body fat increases with age | Older people have more total body water | Liver blood flow increases with age | They absorb medicines faster from the gut | More fat increases the distribution and duration of fat-soluble drugs.
M3#nursing-u15-01-q3@3: A previously independent 88-year-old becomes confused and falls after starting a new sleeping tablet. Which concept best explains this? | Homeostenosis | Normal ageing that needs no action | A sudden psychiatric illness | An unrelated coincidence | Reduced reserve means a small change causes major decline.
TF2#nursing-u15-01-q4@3: Older people may not mount a fever when they have a serious infection. | True | Reduced thermoregulatory and immune responses can mask infection.

## Frailty
S: Frailty is a distinct clinical state of vulnerability. This lesson looks at the models used to understand and measure frailty, and at interventions that can prevent, slow or partly reverse it.
O: Compare the frailty phenotype and the cumulative deficit models of frailty
O: Describe screening and assessment approaches for frailty in different settings
O: Plan interventions to prevent or reduce frailty, including exercise, nutrition and medication review
PRE: Frailty (School 10)
H: Two models
- **Frailty phenotype** (Fried and colleagues, 2001): frailty is present with three or more of five criteria: **unintentional weight loss**, **self-reported exhaustion**, **weakness** (low grip strength), **slow walking speed** and **low physical activity**. One or two criteria indicate "pre-frailty".
- **Cumulative deficit model** (Rockwood): frailty reflects the accumulation of health deficits (symptoms, conditions, disabilities); the **frailty index** is the proportion of deficits present. The **electronic Frailty Index (eFI)** in English primary care uses this approach.
D: nurs-frailty-models
H: Screening and assessment
- **Clinical Frailty Scale** in acute settings.
- **eFI** for population identification in primary care.
- **Gait speed**, **timed up and go** and **PRISMA-7** questionnaires as quick screens.
- Positive screening leads to **comprehensive geriatric assessment** and individual care plans.
H: Interventions
- **Exercise**: progressive resistance and balance training are among the most effective interventions.
- **Nutrition**: adequate protein and energy; address weight loss.
- **Medication review**: reduce harmful polypharmacy.
- **Treat reversible causes**: anaemia, thyroid disease, depression, vision and hearing problems.
- **Social engagement** and support.
- Frailty is dynamic: people can move between states, and some improvement is possible.
H: Frailty and decisions
P: Frailty affects outcomes of surgery, chemotherapy and critical care, so it informs shared decisions about treatment, alongside the person's own goals and values.
K: Frailty can be understood as a phenotype (Fried) or as accumulated deficits (Rockwood); screen, assess comprehensively, and intervene with exercise, nutrition and medication review.
!: Assuming frailty is fixed and irreversible. Exercise, nutrition and treating reversible causes can improve it.
T: Frailty phenotype | Fried's model defining frailty by weight loss, exhaustion, weakness, slow walking and low activity
T: Frailty index | A measure of frailty as the proportion of health deficits present
T: Pre-frailty | A state with one or two frailty phenotype criteria, at risk of progression
SUM: The phenotype and deficit models describe frailty differently.
SUM: Screen with tools such as the CFS and eFI; follow with comprehensive assessment.
SUM: Exercise, nutrition and medication review can improve frailty.
SRC: Fried LP and others, Frailty in older adults: evidence for a phenotype, Journals of Gerontology Series A 56(3):M146–M156 | primary | 2001
SRC: Clegg A and others, Development and validation of an electronic frailty index using routine primary care electronic health record data, Age and Ageing 45(3):353–360 | primary | 2016
SRC: British Geriatrics Society, Fit for Frailty part 1: consensus best practice guidance | guidance | 2014 | https://www.bgs.org.uk/resources/fit-for-frailty
Q: Name the five criteria of the frailty phenotype. | Unintentional weight loss, exhaustion, weakness, slow walking speed and low physical activity.
Q: What is the electronic Frailty Index? | A primary care tool that identifies frailty using accumulated health deficits in electronic records.
M1#nursing-u15-02-q1@1: How many frailty phenotype criteria indicate frailty? | Three or more | One | Two | All five only | Three or more of the five criteria define frailty in Fried's model.
M2#nursing-u15-02-q2@2: Which intervention has strong evidence for improving frailty? | Progressive resistance and balance exercise | Bed rest to conserve energy for recovery | High-calorie supplements on their own | Vitamin B12 injections every three months | Exercise is among the most effective interventions.
M2#nursing-u15-02-q3@3: Which model underpins the electronic Frailty Index? | The cumulative deficit model | The frailty phenotype | The stages of change | The biopsychosocial model | The electronic Frailty Index counts accumulated deficits in primary care records, following Rockwood's cumulative deficit model.
TF2#nursing-u15-02-q4@1: People can move between non-frail, pre-frail and frail states. | True | Frailty is dynamic and can improve with intervention.

## Falls
S: Falls are common in older people and can cause injury, fear, loss of independence and death. Most falls have several causes, and multifactorial assessment and intervention reduce falls and their harm.
O: Identify risk factors for falls, including medicines and orthostatic hypotension
O: Carry out key parts of a multifactorial falls assessment, including lying and standing blood pressure
O: Manage the consequences of falls, including the long lie, fear of falling and bone health
PRE: Older adult care (School 10)
H: Risk factors
- **Intrinsic**: muscle weakness, balance and gait problems, previous falls, cognitive impairment, visual impairment, continence problems (urgency, nocturia), foot problems, orthostatic hypotension, and acute illness.
- **Medicines** (falls-risk-increasing drugs): sedatives, antidepressants, antipsychotics, antihypertensives, diuretics, opioids, anticholinergics.
- **Environmental**: poor lighting, trip hazards, unfamiliar surroundings, inappropriate footwear, walking aids out of reach.
H: Multifactorial assessment
- Falls history, gait, balance and strength, medicines review, vision, cognition, continence, feet and footwear, home hazards, and fear of falling.
- **Lying and standing blood pressure**: a fall in systolic of 20 mmHg or more, or diastolic of 10 mmHg or more, within 3 minutes of standing (or a symptomatic drop) suggests orthostatic hypotension.
- In hospital, follow national guidance on multifactorial assessment for inpatients aged 65 and over (and younger people judged at higher risk).
D: nurs-orthostatic-bp
H: Consequences
- **Injury**: fractures (especially hip, wrist, vertebrae) and head injury, particularly in people on anticoagulants.
- **The long lie**: lying on the floor for a long time causes pressure damage, dehydration, hypothermia, pneumonia and rhabdomyolysis; teach people how to get up or summon help, and consider telecare (pendant alarms).
- **Fear of falling** leads to reduced activity, deconditioning and further falls; address it with confidence-building and exercise.
H: Prevention and bone health
- **Strength and balance exercise** (such as the evidence-based programmes delivered by trained instructors).
- Medication review, home hazard modification, vision correction, footwear.
- **Bone health assessment** (fracture risk tools) and treatment for osteoporosis where appropriate.
K: Falls have multiple causes; assess medicines, orthostatic hypotension, strength, balance, vision, continence and environment; address the long lie, fear of falling and bone health.
!: Measuring blood pressure only lying down. Lying and standing measurements are needed to detect orthostatic hypotension.
T: Orthostatic hypotension | A drop in blood pressure on standing (systolic 20 mmHg or diastolic 10 mmHg within 3 minutes)
T: Long lie | Remaining on the floor for a long time after a fall, causing serious complications
T: Falls-risk-increasing drugs | Medicines that increase the risk of falling, such as sedatives and antihypertensives
SUM: Falls usually have several intrinsic, medicine-related and environmental causes.
SUM: Multifactorial assessment includes lying and standing blood pressure.
SUM: Address the long lie, fear of falling and bone health.
SRC: NICE NG249, Falls: assessment and prevention in older people and in people 50 and over at higher risk | guidance | 2025 | https://www.nice.org.uk/guidance/ng249
SRC: Royal College of Physicians, National Audit of Inpatient Falls | primary | 2024 | https://www.rcp.ac.uk/improving-care/national-clinical-audits/falls-and-fragility-fracture-audit-programme/
SRC: Montero-Odasso M and others, World guidelines for falls prevention and management for older adults, Age and Ageing 51(9) | guidance | 2022
Q: What blood pressure change on standing suggests orthostatic hypotension? | A fall in systolic of 20 mmHg or more, or diastolic of 10 mmHg or more, within 3 minutes.
Q: What are the complications of a long lie? | Pressure damage, dehydration, hypothermia, pneumonia and rhabdomyolysis.
M1#nursing-u15-03-q1@1: Which medicines increase falls risk? | Sedatives and antihypertensives | Vitamin D and calcium tablets | Emollient creams and ointments | Proton pump inhibitors | Many medicines cause dizziness, sedation or hypotension.
M2#nursing-u15-03-q2@2: An older man's blood pressure is 142/80 lying and 116/72 after 3 minutes standing, and he feels dizzy. What does this show? | Orthostatic hypotension | Normal blood pressure response | Hypertension only | Measurement error | A 26 mmHg systolic drop with symptoms indicates orthostatic hypotension.
M2#nursing-u15-03-q3@3: A woman who lives alone fell and lay on the floor overnight. Which complication should be checked for? | Rhabdomyolysis and pressure damage | Hyperglycaemia and ketoacidosis | Fluid overload and oedema | Hypertension and headache | Long lies cause muscle breakdown, pressure injury, dehydration and hypothermia.
MS2#nursing-u15-03-q4@3: Which interventions reduce falls in older people? | Strength and balance exercise ; Medication review ; Home hazard modification | Prolonged bed rest ; Routine night sedation | Multifactorial interventions reduce falls.

## Dementia
S: Dementia is a progressive syndrome affecting memory, thinking, behaviour and daily function. Nurses in every setting care for people living with dementia and their families, and person-centred care makes a profound difference.
O: Describe the main types of dementia and their features
O: Explain diagnosis, treatment and post-diagnostic support
O: Provide person-centred care, including communication, distress and end-of-life care in dementia
PRE: Older adult mental health (School 12)
H: Types
- **Alzheimer's disease**: the most common; gradual memory loss, then language, orientation and function.
- **Vascular dementia**: related to cerebrovascular disease; may progress in steps; often with mixed Alzheimer's changes.
- **Dementia with Lewy bodies**: fluctuating cognition, visual hallucinations, parkinsonism and REM sleep behaviour disorder; **severe sensitivity to antipsychotics**, which can be dangerous.
- **Frontotemporal dementia**: often younger onset; changes in personality, behaviour or language.
- **Mixed dementia** and dementia in Parkinson's disease.
- **Young-onset dementia** (before 65) has particular impacts on work and families.
D: nurs-dementia-types
H: Diagnosis and treatment
- Assessment by memory services: history from the person and someone who knows them, cognitive testing, physical examination, blood tests (to exclude reversible causes) and imaging.
- **Acetylcholinesterase inhibitors** (donepezil, rivastigmine, galantamine) and **memantine** for some types; they may slow symptom progression.
- **Post-diagnostic support**: information, a care plan, support for carers, and planning for the future (lasting powers of attorney, advance care planning) while the person can take part.
H: Person-centred care
- See the person, not the disease (Kitwood); use life story work and documents such as "This is me".
- **Communication**: calm, simple sentences, one question at a time, non-verbal cues, enter the person's reality rather than correcting them repeatedly.
- **Distress**: look for causes (pain, constipation, infection, hunger, noise, unmet needs); use non-drug approaches first.
- **Dementia-friendly environments**: good lighting, clear signs, contrasting colours, familiar objects.
- **John's Campaign**: carers' right to stay with the person in hospital.
- **Herbert Protocol**: a form held by families with information to help police if a person with dementia goes missing.
H: End of life in dementia
P: Advanced dementia is a life-limiting condition. Recognise it, plan ahead, focus on comfort (eating and drinking for pleasure, pain assessment with observational tools), and avoid burdensome interventions that don't help.
K: Know the dementia types (including Lewy body sensitivity to antipsychotics), support diagnosis and planning, give person-centred care that seeks causes of distress, and recognise advanced dementia as life-limiting.
!: Giving an antipsychotic to a person with dementia with Lewy bodies for hallucinations without specialist advice. Severe, sometimes fatal reactions can occur.
T: Dementia with Lewy bodies | A dementia with fluctuating cognition, visual hallucinations and parkinsonism, with severe antipsychotic sensitivity
T: Acetylcholinesterase inhibitor | A medicine that may slow symptom progression in some dementias, such as donepezil
T: Herbert Protocol | A form with information to help police find a person with dementia who goes missing
SUM: Dementia types include Alzheimer's, vascular, Lewy body and frontotemporal.
SUM: Diagnosis excludes reversible causes; medicines may slow symptoms; plan early.
SUM: Person-centred care seeks causes of distress; advanced dementia is life-limiting.
SRC: NICE NG97, Dementia: assessment, management and support for people living with dementia and their carers | guidance | 2018 | https://www.nice.org.uk/guidance/ng97
SRC: Alzheimer's Society, Types of dementia and dementia-friendly resources | secondary | 2024 | https://www.alzheimers.org.uk/
SRC: Kitwood T, Dementia Reconsidered: the person comes first, Open University Press | secondary | 1997
Q: Which type of dementia carries severe sensitivity to antipsychotics? | Dementia with Lewy bodies.
Q: What is the Herbert Protocol? | A form with information to help police find a person with dementia who goes missing.
M1#nursing-u15-04-q1@1: Which is the most common type of dementia? | Alzheimer's disease | Frontotemporal dementia | Dementia with Lewy bodies | Huntington's disease | Alzheimer's is the most common cause of dementia.
M2#nursing-u15-04-q2@2: A man with dementia has fluctuating confusion, vivid visual hallucinations and parkinsonism. Which type is most likely? | Dementia with Lewy bodies | Vascular dementia | Frontotemporal dementia | Alzheimer's disease alone | These features are characteristic of Lewy body dementia.
M3#nursing-u15-04-q3@3: A woman with dementia keeps asking for her mother, who died years ago, and becomes distressed when told. What is the best approach? | Acknowledge her feelings, don't keep correcting | Remind her firmly each time that her mother is dead | Ignore her questions | Give a sedative | Validation reduces distress; repeated corrections cause renewed grief.
MATCH1#nursing-u15-04-q4@1: Match each dementia type to a feature. | Alzheimer's disease = Gradual memory loss ; Vascular dementia = Stepwise progression ; Dementia with Lewy bodies = Visual hallucinations ; Frontotemporal dementia = Personality change | Recognising features supports diagnosis and care.

## Delirium
S: Delirium is a sudden, fluctuating disturbance of attention and awareness, usually caused by physical illness. It is common in older people in hospital, frightening, often missed and associated with longer stays, institutionalisation and death. Much of it is preventable.
O: Recognise delirium and its subtypes using the 4AT
O: Prevent delirium with multicomponent interventions
O: Manage delirium by treating causes, supporting the person and involving families
PRE: Older adult care (School 10)
H: Recognition
- Acute onset and fluctuating course; inattention; altered awareness; disorganised thinking.
- **Subtypes**: hyperactive (agitated, restless), hypoactive (quiet, sleepy, withdrawn, often missed) and mixed.
- The **4AT** assesses: **A**lertness, **A**MT4 (age, date of birth, place, year), **A**ttention (months of the year backwards) and **A**cute change or fluctuating course. A score of 4 or more suggests possible delirium.
- Always ask family or carers about changes from the person's baseline.
D: nurs-4at
H: Risk factors
- Age 65 or over, existing cognitive impairment or dementia, current hip fracture, severe illness, and others such as sensory impairment, polypharmacy and surgery.
H: Prevention (multicomponent)
- Address **cognitive impairment and disorientation** (lighting, clocks, orientation, familiar people), **dehydration and constipation**, **hypoxia**, **infection**, **immobility**, **pain**, **medicines**, **poor nutrition**, **sensory impairment** (glasses, hearing aids) and **sleep disturbance**.
- Avoid unnecessary moves between wards and catheters.
H: Management
- **Find and treat the cause**: infection, medicines, dehydration, electrolyte imbalance, pain, constipation, urinary retention, hypoxia, alcohol withdrawal.
- **Non-drug care**: reassurance, orientation, consistent staff, family presence, quiet environment.
- **Medicines** (such as short-term low-dose antipsychotics) only if the person is very distressed or at risk of harm and other measures have failed, with caution (and avoiding them in Lewy body dementia and Parkinson's disease).
- Explain delirium to the person and family; it can be frightening and memories may persist.
- Delirium may take time to resolve; follow up cognition after discharge.
K: Screen with the 4AT, prevent delirium with multicomponent measures, find and treat the cause, use non-drug care first, and support families.
!: Treating agitation in delirium with sedatives before looking for the cause. Treat the underlying cause and use non-drug approaches first.
T: Hypoactive delirium | Delirium with reduced activity and alertness, often missed
T: 4AT | A rapid delirium screening tool assessing alertness, orientation, attention and acute change
T: Multicomponent intervention | A bundle of measures targeting several delirium risk factors together
SUM: Delirium is acute, fluctuating and often hypoactive; screen with the 4AT.
SUM: Multicomponent measures prevent many cases.
SUM: Treat causes, use non-drug care, and involve families.
SRC: NICE CG103, Delirium: prevention, diagnosis and management in hospital and long-term care | guidance | 2023 | https://www.nice.org.uk/guidance/cg103
SRC: The 4AT rapid clinical test for delirium | guidance | 2018 | https://www.the4at.com/
SRC: Scottish Intercollegiate Guidelines Network, SIGN 157: Risk reduction and management of delirium | guidance | 2019 | https://www.sign.ac.uk/
Q: What does the 4AT assess? | Alertness, orientation (AMT4), attention and acute change or fluctuating course.
Q: Name three delirium subtypes. | Hyperactive, hypoactive and mixed.
M1#nursing-u15-05-q1@1: What 4AT score suggests possible delirium? | 4 or more | 1 | 0 | Exactly 2 | A score of 4 or more suggests possible delirium.
M2#nursing-u15-05-q2@2: Which is part of multicomponent delirium prevention? | Making sure glasses and hearing aids are used | Moving the patient between wards often | Routine night sedation | Keeping lights on all night | Addressing sensory impairment reduces delirium risk.
M3#nursing-u15-05-q3@3: An 84-year-old becomes acutely agitated on day two after admission. Before considering medicines, what should the nurse do? | Look for causes such as pain or retention | Ask for haloperidol to settle her quickly | Use bed rails to stop her getting out | Ask her family to leave so she can rest | Treating the underlying cause is the priority.
MS2#nursing-u15-05-q4@2: Which are risk factors for delirium? | Existing dementia ; Hip fracture ; Severe illness | Being under 40 and well ; Good sleep | These factors increase delirium risk.

## Polypharmacy
S: Many older people take several medicines, often for multiple conditions. While many are beneficial, polypharmacy increases the risk of side effects, interactions, falls, confusion and admissions. Structured review and deprescribing help.
O: Distinguish appropriate from problematic polypharmacy
O: Use tools such as STOPP/START and anticholinergic burden scales to review medicines
O: Support deprescribing, adherence and shared decisions about medicines
PRE: Multimorbidity (School 10)
H: Appropriate and problematic polypharmacy
- **Appropriate polypharmacy**: multiple medicines that are evidence-based, optimised and in line with the person's goals.
- **Problematic polypharmacy**: medicines that are inappropriate, no longer needed, cause harm, or burden the person more than they help.
- Risk increases with the number of medicines, frailty, kidney impairment and cognitive impairment.
D: nurs-prescribing-cascade
H: Review tools
- **STOPP/START** criteria: lists of potentially inappropriate medicines to stop (STOPP) and potentially omitted beneficial medicines to start (START) in older people.
- **Anticholinergic burden** scales: many medicines (such as some bladder medicines, older antihistamines, tricyclic antidepressants) have anticholinergic effects that add up, increasing confusion, falls, constipation and urinary retention.
- **Structured medication reviews** by pharmacists and prescribers, using approaches such as the "7 steps" (Scottish polypharmacy guidance): aims, need, effectiveness, safety, cost-effectiveness, adherence and patient-centredness.
D: nurs-seven-steps
H: Deprescribing
- Planned, supervised reduction or stopping of medicines that are no longer beneficial.
- Discuss with the person and family; consider life expectancy, goals and treatment burden.
- Stop one medicine at a time where possible and monitor for withdrawal or return of symptoms; some medicines (such as benzodiazepines, antidepressants and beta-blockers) need gradual reduction.
D: nurs-deprescribing
H: Nursing role
P: Nurses notice side effects, falls, confusion and swallowing difficulties; check that people can open packaging and manage their medicines; and raise concerns. Compliance aids (multi-compartment packs) aren't always the answer; consider each person's needs. Review medicines at transitions of care.
K: Distinguish appropriate from problematic polypharmacy, use STOPP/START and anticholinergic burden tools, deprescribe carefully with the person, and watch for side effects.
!: Stopping several medicines at once without a plan. Deprescribe one at a time, with monitoring and gradual reduction where needed.
T: STOPP/START | Criteria listing potentially inappropriate medicines to stop and beneficial medicines to start in older people
T: Anticholinergic burden | The cumulative effect of medicines with anticholinergic properties
T: Deprescribing | The planned, supervised reduction or stopping of medicines
SUM: Polypharmacy can be appropriate or problematic.
SUM: STOPP/START and anticholinergic burden scales guide review.
SUM: Deprescribe carefully, one medicine at a time, with the person.
SRC: O'Mahony D and others, STOPP/START criteria for potentially inappropriate prescribing in older people: version 3, European Geriatric Medicine 14:625–632 | primary | 2023
SRC: Scottish Government, Polypharmacy guidance: realistic prescribing, 3rd edition | guidance | 2018 | https://www.therapeutics.scot.nhs.uk/polypharmacy/
SRC: NICE NG5, Medicines optimisation | guidance | 2015 | https://www.nice.org.uk/guidance/ng5
Q: What do STOPP/START criteria identify? | Potentially inappropriate medicines to stop and beneficial medicines that may have been omitted.
Q: What is anticholinergic burden? | The cumulative effect of medicines with anticholinergic properties.
M1#nursing-u15-06-q1@1: Which effect is associated with a high anticholinergic burden? | Confusion and constipation | Diarrhoea and drooling | A slow heart rate | Pinpoint pupils | Anticholinergic effects include confusion, constipation and urinary retention.
M2#nursing-u15-06-q2@2: What is deprescribing? | The planned, supervised reduction or stopping of medicines | Prescribing more medicines to treat side effects | Changing to a different brand | Stopping all medicines suddenly | Deprescribing is a deliberate, monitored process.
M2#nursing-u15-06-q3@3: An older woman on a bladder antimuscarinic, an older antihistamine and amitriptyline is increasingly confused. What should the nurse raise? | Her anticholinergic burden, for a medication review | That confusion is normal at her age | A need for more sedatives | Nothing, as the medicines are prescribed | Several anticholinergic medicines together can cause confusion.
TF2#nursing-u15-06-q4@2: Some medicines, such as benzodiazepines, need gradual reduction when deprescribed. | True | Stopping suddenly can cause withdrawal or rebound effects.

## Continence
S: Bladder and bowel problems are common in older people but aren't an inevitable part of ageing. Good continence assessment and care improve dignity, skin health and quality of life, and can prevent admissions to care homes.
O: Assess urinary and faecal continence using bladder diaries and structured assessment
O: Plan person-centred continence care, avoiding unnecessary catheters and containment
O: Prevent and manage incontinence-associated dermatitis and constipation
PRE: Continence care (School 6)
H: Assessment
- History: symptoms (urgency, frequency, nocturia, leakage on coughing, straining), fluid and caffeine intake, bowel habit, medicines, mobility and toilet access, cognition.
- **Bladder diary** (frequency-volume chart) for several days.
- **Urinalysis**, and **post-void residual** volume by bladder scan to detect retention.
- Examination as appropriate, and review of reversible causes (infection, constipation, medicines such as diuretics, poor mobility).
D: nurs-continence-pathway
H: Person-centred care
- **Treat the cause**: bladder training, pelvic floor exercises, toileting programmes (prompted voiding for people with cognitive impairment), managing constipation, medication review.
- **Accessible toilets**, clothing that is easy to remove, and help when needed.
- **Containment products** (pads) should be assessed for, not used routinely, and never as a substitute for toileting assistance.
- **Avoid indwelling catheters** unless clearly indicated (such as retention not managed otherwise); they cause infection and loss of function.
- **Nocturia**: review fluid timing, medicines and conditions such as heart failure; reduce falls risk at night.
D: nurs-incontinence-types
H: Bowel care
- **Constipation** is common, causing discomfort, delirium, overflow faecal incontinence and urinary retention.
- Prevention: fluids, fibre, activity, a regular toileting routine, privacy, correct position (feet supported), and medicine review.
- **Faecal incontinence** needs assessment for causes (including overflow from constipation).
D: nurs-constipation-effects
H: Skin
P: **Incontinence-associated dermatitis** (skin damage from urine or faeces) is different from pressure damage: it is usually diffuse, shiny and red, in skin folds and areas in contact with moisture. Prevent it with prompt cleansing using pH-balanced cleansers, barrier products and appropriate containment.
D: nurs-iad-vs-pressure
K: Assess continence fully, treat causes, support toileting, avoid unnecessary pads and catheters, prevent constipation and protect skin from incontinence-associated dermatitis.
!: Using pads instead of helping people to the toilet. Pads should be assessed for and never replace toileting support.
T: Bladder diary | A record of fluid intake, voiding times and volumes, and leakage over several days
T: Prompted voiding | A toileting programme where people are regularly asked and helped to use the toilet
T: Incontinence-associated dermatitis | Skin inflammation caused by prolonged contact with urine or faeces
SUM: Assess with history, bladder diary, urinalysis and post-void residual.
SUM: Treat causes and support toileting; avoid routine pads and catheters.
SUM: Prevent constipation and incontinence-associated dermatitis.
SRC: NICE NG123, Urinary incontinence and pelvic organ prolapse in women: management | guidance | 2019 | https://www.nice.org.uk/guidance/ng123
SRC: NICE CG49, Faecal incontinence in adults: management | guidance | 2007 | https://www.nice.org.uk/guidance/cg49
SRC: NHS England, Excellence in continence care: practical guidance for commissioners and leaders | guidance | 2018 | https://www.england.nhs.uk/publication/excellence-in-continence-care/
Q: What is prompted voiding? | A toileting programme where people are regularly asked and helped to use the toilet.
Q: How does incontinence-associated dermatitis differ from pressure damage? | It is caused by moisture from urine or faeces, is usually diffuse and in skin folds, rather than over bony prominences.
M1#nursing-u15-07-q1@1: What is a bladder diary? | A record of drinks and voiding over days | A list of medicines affecting the bladder | A chart of pad changes over 24 hours | A plan for timing fluids around the day | Bladder diaries help identify patterns and causes.
M2#nursing-u15-07-q2@2: Why should indwelling catheters be avoided where possible in older people? | They increase infection risk and reduce function | They are needed to monitor fluid balance in all cases | They reduce the risk of pressure damage from wet skin | They prevent falls when getting up to the toilet | Catheters should be used only when clearly indicated.
M2#nursing-u15-07-q3@3: A man with dementia has new urinary incontinence and hasn't opened his bowels for five days. What should the nurse consider? | Constipation causing urinary symptoms or retention | That incontinence is inevitable in dementia | Fitting a catheter immediately | Using larger pads | Constipation commonly causes urinary problems and should be treated.
MS2#nursing-u15-07-q4@2: Which reduce incontinence-associated dermatitis? | Prompt cleansing with pH-balanced cleansers ; Barrier products ; Appropriate containment | Leaving pads unchanged ; Scrubbing with soap and water | Gentle cleansing and barriers protect skin.

## Nutrition and hydration
S: Malnutrition and dehydration are common in older people, in hospital, in care homes and at home. They worsen frailty, falls, pressure damage, infection and delirium, and are often preventable with good assessment and support.
O: Identify older people at risk of malnutrition and dehydration
O: Plan nutritional support, including food first approaches, supplements and mealtime help
O: Promote hydration and recognise the signs of dehydration in older people
PRE: Nutrition support (School 6)
H: Risk factors
- Reduced appetite, taste and smell; poor dentition or dysphagia; cognitive impairment; depression; isolation; poverty; acute illness; medicines; physical disability making shopping or cooking hard.
- Many older people admitted to hospital are already malnourished or at risk.
H: Screening and assessment
- **MUST** screening on admission and regularly.
- Weight trends, BMI, recent unplanned weight loss, appetite and intake.
- Swallowing and dental assessment, and referral to dietitians and speech and language therapists.
D: nurs-must-steps
H: Nutritional support
- **Food first**: fortifying food (adding energy and protein), small frequent meals, snacks and nourishing drinks.
- **Oral nutritional supplements** when food first isn't enough, as prescribed.
- **Mealtime support**: protected mealtimes, sitting upright, hand hygiene, food within reach, help with opening packaging, adapted cutlery, assistance with eating with dignity, and a red tray or similar system to flag those who need help.
- **Food and fluid charts** that are accurate and acted on.
- Respect preferences, culture and religious requirements.
D: nurs-mealtime-support
D: nurs-food-first
H: Hydration
- Older people have a reduced sense of thirst and may limit drinking to avoid incontinence.
- Signs of dehydration: dry mouth, reduced urine output, dark urine, confusion, dizziness, constipation, tachycardia, low blood pressure; skin turgor is unreliable in older people.
- Offer drinks regularly and in preferred forms; jelly drops and high-water foods can help.
- Care homes and hospitals should have hydration plans.
K: Screen with MUST, use food first and supplements, give mealtime support with dignity, and promote hydration because thirst declines with age.
!: Relying on skin turgor to assess dehydration in older people. It is unreliable; use a range of signs and intake records.
T: Food first | Increasing energy and protein using ordinary food before supplements
T: Oral nutritional supplement | A prescribed drink or food product providing extra energy and nutrients
T: Protected mealtimes | Times when non-urgent activities stop so patients can eat with support
SUM: Malnutrition and dehydration are common and harmful in older people.
SUM: Screen with MUST; use food first, supplements and mealtime support.
SUM: Thirst declines with age; offer drinks regularly and monitor.
SRC: NICE CG32, Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition | guidance | 2017 | https://www.nice.org.uk/guidance/cg32
SRC: British Association for Parenteral and Enteral Nutrition, Malnutrition Universal Screening Tool | guidance | 2003 | https://www.bapen.org.uk/
SRC: NHS England, Water UK and others, Hydration resources for care homes | guidance | 2023 | https://www.england.nhs.uk/
Q: What is a "food first" approach? | Increasing energy and protein using ordinary food before supplements.
Q: Why are older people at risk of dehydration? | Their sense of thirst declines and they may limit drinking to avoid incontinence.
M1#nursing-u15-08-q1@1: Which tool screens for malnutrition? | MUST | 4AT | NEWS2 | CFS | MUST identifies adults at risk of malnutrition.
M2#nursing-u15-08-q2@2: Why is skin turgor unreliable for assessing dehydration in older people? | Skin elasticity reduces with age | It is too difficult to measure | It only works in children over 18 | It shows overhydration only | Age-related skin changes make turgor misleading.
M2#nursing-u15-08-q3@3: An older woman's meals are repeatedly left untouched on her tray out of reach. What should the nurse do? | Help her eat and record intake | Remove the tray without comment | Assume she isn't hungry | Order larger portions | Mealtime help and accurate records prevent malnutrition.
TF2#nursing-u15-08-q4@3: Older people may limit their drinking to reduce the need to use the toilet. | True | Addressing continence and toilet access supports hydration.

## Pressure injuries
S: Pressure injuries (pressure ulcers) are localised damage to the skin and underlying tissue, usually over a bony prominence, caused by pressure or pressure with shear. They are painful, often preventable and a key indicator of care quality.
O: Classify pressure injuries using recognised categories
O: Identify risk factors and assess skin, including across skin tones
O: Plan prevention and management, including reporting and learning
PRE: Pressure area care (School 6)
H: Categories
- **Category 1**: intact skin with non-blanchable redness (may appear differently on darker skin, such as purple or blue discolouration, or warmth and firmness).
- **Category 2**: partial-thickness skin loss with exposed dermis (a shallow open wound or intact blister).
- **Category 3**: full-thickness skin loss; fat may be visible but not bone, tendon or muscle.
- **Category 4**: full-thickness tissue loss with exposed bone, tendon or muscle.
- **Unstageable**: the base is obscured by slough or eschar.
- **Deep tissue injury (suspected)**: persistent deep red, maroon or purple discolouration, or a blood-filled blister, over intact or non-intact skin.
- **Medical device-related** pressure injuries follow the shape of the device.
D: nurs-pressure-ulcer-categories
H: Risk and assessment
- Risk factors: immobility, sensory loss, poor perfusion, malnutrition, moisture, previous pressure damage, frailty, acute illness and medical devices.
- Use a structured risk assessment (such as Purpose T, Waterlow or Braden) with clinical judgement.
- Inspect skin regularly, including heels, sacrum, hips, ears and under devices.
- Assess darker skin using touch (warmth, coolness, firmness, bogginess), changes from the person's usual skin tone and the person's report of pain or discomfort.
H: Prevention and management
- **Repositioning** schedules, **pressure-redistributing** mattresses and cushions, **heel offloading**, managing moisture, nutrition and hydration, and checking devices.
- Wound management for existing injuries, with tissue viability input for category 3, 4 and unstageable injuries.
- Pain management and patient education.
H: Reporting and learning
P: New pressure injuries are reported through local incident systems and reviewed to identify learning. National guidance in England (the NHS Improvement 2018 recommendations) standardised definitions and measurement. Avoid blame; focus on system improvements.
K: Classify pressure injuries by category, assess risk and skin carefully across skin tones, prevent with repositioning, equipment, nutrition and device checks, and report to learn.
!: Classifying a wound covered with slough as category 2 because it looks shallow. If the base can't be seen, it is unstageable.
T: Pressure injury | Localised damage to skin and underlying tissue from pressure or pressure with shear
T: Unstageable pressure injury | Full-thickness damage whose depth can't be seen because of slough or eschar
T: Deep tissue injury | Persistent deep red, maroon or purple discolouration indicating damage to deeper tissue
SUM: Pressure injuries are categorised 1–4, unstageable and deep tissue injury.
SUM: Assess risk and skin regularly, adapting for darker skin tones.
SUM: Prevent with repositioning, equipment, nutrition and device checks; report and learn.
SRC: National Pressure Injury Advisory Panel, European Pressure Ulcer Advisory Panel and Pan Pacific Pressure Injury Alliance, Prevention and treatment of pressure ulcers/injuries: clinical practice guideline | guidance | 2019 | https://www.epuap.org/
SRC: NHS Improvement, Pressure ulcers: revised definition and measurement | guidance | 2018 | https://www.england.nhs.uk/pressure-ulcers-revised-definition-and-measurement/
SRC: NICE CG179, Pressure ulcers: prevention and management | guidance | 2014 | https://www.nice.org.uk/guidance/cg179
Q: What defines an unstageable pressure injury? | Full-thickness damage whose base is obscured by slough or eschar.
Q: What is a category 2 pressure injury? | Partial-thickness skin loss with exposed dermis, such as a shallow open wound or intact blister.
M1#nursing-u15-09-q1@1: Which describes a category 1 pressure injury? | Intact skin with non-blanchable redness | Exposed bone | Full-thickness loss with slough | An open wound with exposed muscle | Category 1 is intact skin with non-blanchable erythema (presenting differently on darker skin).
M2#nursing-u15-09-q2@2: A heel has a dark purple, blood-filled blister over intact skin. How should it be classified? | Suspected deep tissue injury | Category 1 | Category 2 only | A bruise needing no action | Purple discolouration or blood-filled blisters suggest deep tissue injury.
M2#nursing-u15-09-q3@3: A sacral wound is covered with yellow slough so the base can't be seen. How should it be categorised? | Unstageable | Category 1 | Category 2 | Healed | Depth can't be assessed when the base is obscured.
MATCH1#nursing-u15-09-q4@1: Match each category to its description. | Category 1 = Non-blanchable redness on intact skin ; Category 2 = Partial-thickness loss ; Category 3 = Full-thickness loss without exposed bone ; Category 4 = Exposed bone, tendon or muscle | Categories describe the depth of damage.

## Mobility
S: Mobility underpins independence, dignity and health in older age. Hospital stays and illness can rapidly reduce mobility, so maintaining movement is a key nursing priority.
O: Explain hospital-associated deconditioning and its consequences
O: Support safe mobility, including walking aids, footwear and moving and handling
O: Promote activity and independence in hospital and at home
PRE: Rehabilitation (School 10)
H: Hospital-associated deconditioning
- Older people can lose significant muscle strength in a few days of bed rest; many leave hospital less able than when they arrived.
- Consequences: falls, pressure injuries, incontinence, VTE, pneumonia, delirium, loss of independence and care home admission.
- Campaigns such as **"End PJ paralysis"** and "get up, get dressed, get moving" aim to reduce this.
D: nurs-bed-rest-harms
H: Supporting mobility
- Assess mobility on admission with the person and physiotherapists; record what they could do before admission.
- Encourage getting up, dressed and sitting out for meals, and walking regularly.
- **Walking aids**: correct type and height (such as frames, sticks), within reach, in good repair; the person knows how to use them.
- **Footwear**: well-fitting shoes or slippers with a back and non-slip soles; avoid walking in socks.
- **Moving and handling**: use equipment and techniques that promote the person's own movement where possible, following risk assessments.
H: Activity and independence
- Encourage people to do as much as they safely can ("doing with, not for").
- Provide chairs at the right height, clear pathways and toilets nearby.
- Balance safety and independence; restrictions such as keeping people in bed increase harm.
- Community services: physiotherapy, falls prevention exercise classes, social activities.
D: nurs-mobility-support
H: Specific conditions
P: Parkinson's disease, stroke, arthritis, foot problems and fear of falling all affect mobility; specialist input (physiotherapy, podiatry, occupational therapy) helps.
K: Prevent hospital-associated deconditioning by getting people up and moving, with correct aids and footwear, safe handling that promotes independence, and specialist input.
!: Keeping an older person in bed "to be safe". Bed rest causes rapid deconditioning and other harms.
T: Hospital-associated deconditioning | Loss of strength and function during a hospital stay
T: Walking aid | A device such as a frame or stick that supports walking
T: Independence | The ability to carry out daily activities with as little help as possible
SUM: Bed rest rapidly reduces strength and function in older people.
SUM: Use correct aids, footwear and handling that promotes movement.
SUM: Encourage activity and balance safety with independence.
SRC: NHS England, Get up, get dressed, get moving: reducing deconditioning | guidance | 2019 | https://www.england.nhs.uk/
SRC: British Geriatrics Society, Joining the dots: a blueprint for preventing and managing frailty | guidance | 2017 | https://www.bgs.org.uk/
SRC: Chartered Society of Physiotherapy, Mobility and deconditioning resources | guidance | 2023 | https://www.csp.org.uk/
Q: What is hospital-associated deconditioning? | Loss of strength and function during a hospital stay.
Q: What footwear is safest for older people in hospital? | Well-fitting shoes or slippers with a back and non-slip soles.
M1#nursing-u15-10-q1@1: Which is a consequence of bed rest in older people? | Rapid loss of muscle strength | Rising blood pressure at rest | Lower risk of a blood clot | Improved bladder control | Older people lose muscle strength quickly in bed, leading to falls, pressure injuries and loss of independence.
M2#nursing-u15-10-q2@2: An older man's walking frame is kept across the room so it doesn't get in the way. What is the problem? | He can't reach it, raising falls risk | Nothing, as tidiness matters most | Frames should always be stored away | He should use a wheelchair instead | Aids must be within reach to be used safely.
M2#nursing-u15-10-q3@3: A woman who walked independently before admission has stayed in bed for three days. What should the nurse do? | Get her up and moving safely | Keep her in bed until discharge | Use a hoist for all transfers | Wait for her to ask to get up | Early mobilisation prevents further decline.
MS2#nursing-u15-10-q4@3: Which support safe mobility in hospital? | Walking aids within reach ; Non-slip footwear ; Clear pathways to the toilet | Walking in socks ; Cluttered bed spaces | Simple measures reduce falls and support independence.

## Rehabilitation
S: Rehabilitation and intermediate care help older people recover function after illness, injury or surgery, often outside hospital. They reduce long-term care needs and help people return home.
O: Describe intermediate care and reablement services for older people
O: Plan goal-focused rehabilitation that involves the person and family
O: Coordinate transitions between hospital, intermediate care and home
PRE: Rehabilitation (School 7)
H: Intermediate care
- Short-term, time-limited services that help people recover, avoid unnecessary hospital admission or move home sooner. Main types:
- **Bed-based**: community hospitals, rehabilitation units or care home beds.
- **Home-based**: therapy and nursing at home.
- **Reablement**: help with relearning daily living skills at home, often free for up to six weeks in England under social care rules.
- **Crisis response**: urgent support to prevent admission.
D: nurs-intermediate-care
H: Goal-focused rehabilitation
- Agree goals with the person (such as "make a cup of tea", "walk to the post box", "manage the stairs to bed").
- Use functional assessments and track progress.
- Multidisciplinary team: physiotherapy, occupational therapy, nursing, social care, speech and language therapy, dietetics.
- Involve families and carers; teach techniques and use equipment.
D: nurs-rehab-goals
H: Specific older adult considerations
- Rehabilitation after hip fracture, stroke and acute illness.
- Cognitive impairment and delirium don't rule out rehabilitation; adapt methods.
- Pain, fatigue, low mood and fear of falling can limit progress; address them.
- Some people reach a plateau; plan long-term support and adapt the environment.
D: nurs-rehab-pathways
H: Transitions
P: Good handovers between hospital, intermediate care and home preserve progress. Delays waiting for intermediate care can cause deconditioning, so timely flow matters. Discharge to assess and home-first approaches aim to assess needs once the person is home.
K: Intermediate care and reablement provide time-limited recovery support; set goals with the person, involve the team and family, and keep transitions smooth.
!: Excluding a person with dementia from rehabilitation. Many benefit when methods are adapted.
T: Intermediate care | Short-term services to help people recover, avoid admission or return home sooner
T: Reablement | Short-term support to help people relearn daily living skills at home
T: Community hospital | A local hospital providing bed-based rehabilitation and step-down care
SUM: Intermediate care includes bed-based, home-based, reablement and crisis response services.
SUM: Rehabilitation is goal-focused and multidisciplinary.
SUM: Adapt for cognitive impairment and keep transitions smooth.
SRC: NICE NG74, Intermediate care including reablement | guidance | 2017 | https://www.nice.org.uk/guidance/ng74
SRC: NHS England, Intermediate care framework for rehabilitation, reablement and recovery following hospital discharge | guidance | 2023 | https://www.england.nhs.uk/publication/intermediate-care-framework-for-rehabilitation-reablement-and-recovery-following-hospital-discharge/
SRC: Care and Support (Charging and Assessment of Resources) Regulations 2014 (intermediate care and reablement) | legislation | 2014 | https://www.legislation.gov.uk/uksi/2014/2672
Q: What is reablement? | Short-term support to help people relearn daily living skills at home.
Q: Name three types of intermediate care. | Bed-based, home-based, reablement and crisis response.
M1#nursing-u15-11-q1@1: What is the main aim of intermediate care? | Short-term recovery support to regain independence | Permanent placement in a nursing or residential home | Extended stays on an acute hospital ward | Specialist end-of-life care in a hospice | Intermediate care is time-limited and recovery-focused.
M2#nursing-u15-11-q2@2: Which is a person-centred rehabilitation goal? | "Walk to the post box to send letters" | "Mobilise as able with the frame" | "Improve function and independence" | "Complete the physiotherapy plan" | Personal, specific goals motivate and guide rehabilitation.
M3#nursing-u15-11-q3@3: A man with mild dementia is recovering from a hip fracture. A colleague suggests he can't benefit from rehabilitation. What is the best response? | Explain that adapted rehab can help | Agree and plan care home placement | Refuse all therapy input | Discharge him without support | Evidence supports rehabilitation for people with dementia.
TF2#nursing-u15-11-q4@3: Delays waiting for intermediate care can cause further deconditioning in hospital. | True | Timely flow preserves function.

## Care homes
S: Several hundred thousand older people in the UK live in care homes. Residents often have complex needs, including dementia, frailty and multiple conditions. Good care homes provide a home, not just care, and nurses support residents both inside and outside nursing homes.
O: Distinguish residential and nursing homes and describe how care homes are regulated and funded
O: Describe the health needs of care home residents and how the NHS supports care homes
O: Promote quality of life, dignity and rights in care homes
PRE: Older adult care (School 10)
H: Types and regulation
- **Residential care homes**: personal care and support, without on-site registered nurses; residents receive nursing from community teams.
- **Nursing homes**: provide 24-hour registered nursing care.
- Regulated by the **Care Quality Commission** (England), the **Care Inspectorate** (Scotland), **Care Inspectorate Wales** and the **Regulation and Quality Improvement Authority** (Northern Ireland).
- **Funding**: local authority means-tested funding, self-funding, NHS-funded nursing care contributions, and NHS Continuing Healthcare for people with a primary health need.
D: nurs-care-home-types
H: Health needs
- High rates of dementia, frailty, multimorbidity, polypharmacy, falls, malnutrition, pressure injuries and continence needs.
- Many residents are in their last year or so of life; advance care planning is essential.
- Infection outbreaks spread easily.
H: NHS support
- In England, the **Enhanced Health in Care Homes** framework provides aligned GP practices and weekly multidisciplinary "home rounds", medication reviews, personalised care plans, and support for hydration, nutrition and falls prevention.
- Community nurses, specialist nurses, pharmacists, therapists and older people's mental health teams support homes.
- Tools such as **RESTORE2** help staff recognise and escalate deterioration.
D: nurs-ehch
H: Quality of life and rights
- Meaningful activity, choice, privacy, relationships (including visiting), and personalised care.
- Respect for capacity and consent; Deprivation of Liberty Safeguards where needed.
- Avoid inappropriate antipsychotics and restraint.
- Support residents and families through moving in, which is a major life transition.
K: Residential and nursing homes differ in on-site nursing; residents have complex needs, supported by the NHS through frameworks such as Enhanced Health in Care Homes; protect quality of life and rights.
!: Assuming residential care homes have registered nurses on site. Nursing in residential homes comes from community teams.
T: Residential care home | A care home providing personal care without on-site registered nursing
T: Nursing home | A care home providing 24-hour registered nursing care
T: Enhanced Health in Care Homes | An NHS England framework providing aligned GP and multidisciplinary support to care homes
SUM: Residential homes don't have on-site nurses; nursing homes do.
SUM: Residents have complex needs and often limited life expectancy.
SUM: NHS frameworks support homes; quality of life and rights are central.
SRC: NHS England, The framework for enhanced health in care homes | guidance | 2023 | https://www.england.nhs.uk/community-health-services/ehch/
SRC: Care Quality Commission, The state of health care and adult social care in England | primary | 2024 | https://www.cqc.org.uk/publications/major-report/state-care
SRC: British Geriatrics Society, Care homes: Fit for Frailty and good practice guidance | guidance | 2023 | https://www.bgs.org.uk/
Q: What is the difference between a residential home and a nursing home? | Nursing homes provide 24-hour registered nursing; residential homes don't have on-site nurses.
Q: What is the Enhanced Health in Care Homes framework? | An NHS England framework providing aligned GP practices and multidisciplinary support to care homes.
M1#nursing-u15-12-q1@1: Which care home type provides 24-hour registered nursing care? | A nursing home | A residential home | Sheltered housing | A day centre | Nursing homes employ registered nurses on site around the clock; residential homes rely on community nursing teams.
M2#nursing-u15-12-q2@2: Which body regulates care homes in Scotland? | The Care Inspectorate | The Care Quality Commission | Care Inspectorate Wales | RQIA | The Care Inspectorate regulates care services in Scotland; each UK nation has its own regulator.
M2#nursing-u15-12-q3@3: A resident in a residential care home needs a leg ulcer dressed. Who usually provides this? | The community nursing team | The care home manager | Nobody, as residential homes don't treat wounds | A hospital ward | Community nurses provide nursing care to residential homes.
TF2#nursing-u15-12-q4@2: Many care home residents are in their last year or so of life. | True | Advance care planning is a key part of care home care.

## Safeguarding older people
S: Older people can experience abuse and neglect at home, in care homes and in hospitals, often from people they trust. Many cases go unreported. Nurses are well placed to recognise concerns and act.
O: Recognise forms and indicators of abuse affecting older people, including financial abuse and scams
O: Understand risk factors, including carer strain and dependency
O: Respond to concerns using safeguarding procedures while respecting the person's wishes
PRE: Safeguarding adults (School 17)
H: Scale and forms
- The World Health Organization estimates that around 1 in 6 people aged 60 and over experience some form of abuse in community settings each year.
- Forms: physical, psychological, financial or material, sexual, neglect and acts of omission, self-neglect, discriminatory and organisational abuse.
- **Financial abuse and scams** are particularly common: pressure to change wills, misuse of lasting powers of attorney, doorstep and telephone fraud, and online scams.
D: nurs-adult-abuse-types
H: Indicators
- Unexplained injuries, bruises in unusual places, weight loss, dehydration, poor hygiene, untreated medical needs.
- Fear, withdrawal, anxiety around a particular person.
- Sudden changes in finances, missing possessions, unpaid bills despite adequate income.
- Carers who refuse access or speak for the person.
- In care settings: poor standards, rigid routines, overuse of sedation or restraint, and disrespectful staff attitudes.
D: nurs-older-abuse-indicators
H: Risk factors
- Dependency on others, cognitive impairment, social isolation.
- **Carer strain**: exhausted, unsupported carers may neglect or harm; supporting carers can prevent abuse.
- Carer substance misuse or mental health problems, and family conflict.
H: Responding
- Ensure immediate safety and medical care.
- Listen to the person; respect their wishes where they have capacity, but share information when others are at risk, a crime has been committed, or the person lacks capacity to decide.
- Report through local adult safeguarding procedures (such as section 42 enquiries in England) and involve police where a crime is suspected.
- Record facts carefully.
- Consider the Office of the Public Guardian if a lasting power of attorney is being misused.
D: nurs-safeguarding-response
K: Older people experience physical, financial, psychological and other abuse, often hidden; recognise indicators, support strained carers, and report through safeguarding procedures.
!: Dismissing an older person's account of abuse because they have dementia. People with dementia must be listened to and concerns investigated.
T: Elder abuse | A single or repeated act, or lack of appropriate action, causing harm or distress to an older person in a relationship of trust
T: Carer strain | Physical and emotional exhaustion in carers, which can increase the risk of neglect
T: Scam | A fraudulent scheme to take money or information, often targeting older people
SUM: Abuse of older people is common and often hidden.
SUM: Financial abuse and scams are frequent; carer strain is a risk factor.
SUM: Listen, protect, report and respect wishes within safeguarding duties.
SRC: World Health Organization, Abuse of older people fact sheet | secondary | 2024 | https://www.who.int/news-room/fact-sheets/detail/abuse-of-older-people
SRC: Care Act 2014, section 42 and statutory guidance chapter 14 | legislation | 2014 | https://www.legislation.gov.uk/ukpga/2014/23
SRC: Office of the Public Guardian, Safeguarding policy | guidance | 2023 | https://www.gov.uk/government/organisations/office-of-the-public-guardian
Q: What is carer strain? | Physical and emotional exhaustion in carers, which can increase the risk of neglect.
Q: Which body investigates misuse of a lasting power of attorney? | The Office of the Public Guardian.
M1#nursing-u15-13-q1@1: An older man's new "friend" has started managing his bank account and he now can't afford food. What might this be? | Financial abuse | A sensible budgeting arrangement | Self-neglect only | A normal part of ageing | Taking control of someone's money so they can't meet their needs suggests financial abuse, which needs a safeguarding response.
M2#nursing-u15-13-q2@2: An exhausted son caring for his mother with dementia says he sometimes leaves her alone all day. What should the nurse do? | Support him and follow safeguarding | Tell him off | Ignore it as it's a family matter | Advise him to try harder | Supporting carers and safeguarding both protect the person.
M2#nursing-u15-13-q3@3: A woman with mild dementia says a neighbour takes her pension card. She has capacity and doesn't want a fuss. What should the nurse do? | Discuss her wishes and report | Promise to keep it secret | Confront the neighbour personally | Do nothing because she has capacity | Financial abuse may be a crime; concerns should be shared appropriately.
MS2#nursing-u15-13-q4@3: Which are risk factors for abuse of older people? | Dependency on others ; Social isolation ; Carer strain | Strong social networks ; Full independence | These increase vulnerability to abuse.

## Advanced care planning
S: Advance care planning is a voluntary process of discussion between a person, those close to them and professionals about future wishes and priorities for care. It helps people receive care that reflects what matters to them, especially when they can no longer decide.
O: Describe the process, timing and outcomes of advance care planning
O: Conduct or support sensitive advance care planning conversations
O: Document and share advance care plans so they can be found and followed
PRE: Advance decisions (School 17)
H: The process
- Voluntary and person-led; it may happen over several conversations.
- Explores values, beliefs, priorities, fears, preferred places of care and death, and who should be involved.
- Can lead to: an **advance statement**, an **advance decision to refuse treatment**, a **lasting power of attorney**, a **ReSPECT** plan or **DNACPR** decision, and organ donation wishes.
D: nurs-acp-outputs
H: When to start
- Ideally early, when the person is well enough to think and talk: after a diagnosis of a progressive condition, with frailty, at care home admission, or when the "surprise question" suggests the person may be in their last year of life.
- Triggers include changes in health, repeated admissions, or the person raising it.
H: Conversations
- Choose the right time and place; check readiness ("Have you thought about what might happen if you became less well?").
- Use open questions about what matters to the person.
- Be honest about uncertainty and possible future decisions.
- Involve family with the person's consent; recognise that wishes can change.
- Frameworks such as **REDMAP** (Ready, Expect, Diagnosis, Matters, Actions, Plan) can structure conversations about goals of care.
H: Documenting and sharing
P: Plans are only useful if they can be found when needed. Record them in shared electronic records (such as Electronic Palliative Care Coordination Systems or local shared care records), give the person a copy, and share with GPs, ambulance services, care homes and hospitals. Review plans regularly.
K: Advance care planning is voluntary, person-led and ongoing; start early, explore what matters, record outcomes clearly and share plans so they are followed.
!: Treating advance care planning as a single form to complete. It is an ongoing conversation that should be reviewed.
T: Advance care planning | A voluntary process of discussing and recording future wishes and priorities for care
T: EPaCCS | Electronic Palliative Care Coordination Systems for sharing end-of-life care preferences
T: REDMAP | A framework for conversations about goals of care: Ready, Expect, Diagnosis, Matters, Actions, Plan
SUM: Advance care planning is voluntary, person-led and may lead to several documents.
SUM: Start early and use sensitive, open conversations.
SUM: Record and share plans widely and review them.
SRC: NICE NG142, End of life care for adults: service delivery | guidance | 2019 | https://www.nice.org.uk/guidance/ng142
SRC: NHS England and partners, Universal principles for advance care planning | guidance | 2022 | https://www.england.nhs.uk/publication/universal-principles-for-advance-care-planning/
SRC: Healthcare Improvement Scotland (iHub), REDMAP: a framework for conversations about future care | guidance | 2021 | https://ihub.scot/
Q: What can advance care planning lead to? | Advance statements, advance decisions, lasting powers of attorney, ReSPECT or DNACPR decisions, and organ donation wishes.
Q: What is EPaCCS? | Electronic Palliative Care Coordination Systems for sharing end-of-life care preferences.
M1#nursing-u15-14-q1@1: Who leads advance care planning? | The person, with support | The hospital manager | The GP alone, without the person | The family alone | Advance care planning is voluntary and person-led.
M2#nursing-u15-14-q2@2: When is a good time to start advance care planning? | Early, after a progressive diagnosis | Only in the last hours of life | Only after the person loses capacity | Never, as it upsets people | Early conversations allow the person to take part fully.
M2#nursing-u15-14-q3@3: A woman's advance care plan is in a folder at home, but she is admitted to hospital at night. What would help? | Recording plans in shared electronic records accessible to all services | Keeping the plan in its folder at home, where her family can find it | Asking the admitting team to use their judgement about her wishes | Writing a new plan with her in the emergency department that night | Sharing plans makes them usable when needed.
TF2#nursing-u15-14-q4@3: Wishes recorded in advance care planning can change and should be reviewed. | True | Preferences can change as circumstances change.

## Palliative care
S: Palliative care for older people often involves non-cancer conditions such as frailty, dementia, heart failure and COPD, with uncertain trajectories. This lesson focuses on illness trajectories, service models and national ambitions for palliative and end-of-life care.
O: Describe illness trajectories and how they affect palliative care planning
O: Explain the roles of generalist and specialist palliative care services, including hospices
O: Apply national ambitions for palliative and end-of-life care to practice
PRE: Palliative care (School 10)
H: Illness trajectories
- **Short period of evident decline** (typical of cancer): function is maintained for a long time, then declines fairly predictably over weeks or months.
- **Long-term limitations with intermittent serious episodes** (such as heart failure and COPD): gradual decline with acute exacerbations, any of which could be fatal; harder to predict.
- **Prolonged dwindling** (frailty and dementia): slow, steady decline from a low baseline over a long time.
- Recognising the trajectory helps plan care, though uncertainty is common.
D: nurs-illness-trajectories
H: Services
- **Generalist palliative care** by GPs, district nurses, ward teams and care homes for most people.
- **Specialist palliative care** for complex needs: hospital and community specialist teams, **hospices** (inpatient, day, community and hospice at home), and palliative care consultants and clinical nurse specialists.
- Access to specialist care has historically been lower for people with non-cancer conditions, older people and some ethnic minority groups.
H: National ambitions
- The **Ambitions for Palliative and End of Life Care** framework (England) sets six ambitions: each person is seen as an individual; each person gets fair access to care; maximising comfort and wellbeing; care is coordinated; all staff are prepared to care; and each community is prepared to help.
- **Compassionate communities** support people at the end of life beyond health services.
H: Holistic assessment
P: Use holistic needs assessments and tools such as the **Integrated Palliative care Outcome Scale (IPOS)**, which covers physical symptoms, emotional concerns, family, information and practical issues. Reassess as needs change.
K: Know the three illness trajectories, ensure fair access to generalist and specialist palliative care including for non-cancer conditions, and apply the six national ambitions.
!: Waiting for a predictable decline before involving palliative care in heart failure or frailty. These trajectories are uncertain; plan early.
T: Illness trajectory | The typical pattern of decline in a particular type of illness towards death
T: Hospice | A service providing specialist palliative care in inpatient, day, community or home settings
T: IPOS | Integrated Palliative care Outcome Scale, a holistic needs assessment tool
SUM: Three trajectories: cancer-like decline, organ failure with exacerbations, and prolonged dwindling.
SUM: Generalist and specialist services, including hospices, should be fairly accessible.
SUM: The six ambitions guide palliative and end-of-life care.
SRC: Lynn J, Adamson DM, Living well at the end of life: adapting health care to serious chronic illness in old age, RAND Corporation | secondary | 2003
SRC: National Palliative and End of Life Care Partnership, Ambitions for palliative and end of life care: a national framework for local action 2021–2026 | guidance | 2021 | https://www.england.nhs.uk/publication/ambitions-for-palliative-and-end-of-life-care-a-national-framework-for-local-action-2021-2026/
SRC: Cicely Saunders Institute, Integrated Palliative care Outcome Scale (IPOS) | guidance | 2024 | https://pos-pal.org/
Q: Name the three illness trajectories. | Short period of evident decline, long-term limitations with intermittent serious episodes, and prolonged dwindling.
Q: Name two of the six ambitions for palliative and end-of-life care. | Each person is seen as an individual; fair access to care; maximising comfort and wellbeing; coordinated care; all staff prepared to care; each community prepared to help.
M1#nursing-u15-15-q1@1: Which trajectory is typical of frailty and dementia? | Prolonged dwindling | Short period of evident decline | Sudden recovery | No decline | Frailty and dementia show slow, steady decline.
M2#nursing-u15-15-q2@2: Which trajectory is typical of heart failure and COPD? | Long-term limitations with intermittent serious episodes | Prolonged gradual dwindling over many years | A short, predictable decline over weeks | Steady function until a sudden final decline | Organ failure such as heart failure and COPD shows gradual decline punctuated by serious exacerbations, any of which may be fatal.
M2#nursing-u15-15-q3@3: Which group has historically had lower access to specialist palliative care? | People with non-cancer conditions | People with cancer | Younger adults with cancer | Hospice staff | Access has been inequitable for non-cancer conditions.
MATCH1#nursing-u15-15-q4@1: Match each condition to its typical trajectory. | Cancer = Short period of evident decline ; Heart failure = Intermittent serious episodes ; Dementia = Prolonged dwindling | Trajectories help plan care.

## Symptom management
S: Good symptom management relieves suffering and improves quality of life at the end of life. It relies on careful assessment of each symptom's likely cause, and on matching treatment, including non-drug measures, to that cause.
O: Assess common symptoms in palliative care and their likely causes
O: Describe principles for managing breathlessness, nausea and vomiting, constipation and agitation
O: Use non-drug measures alongside prescribed medicines and reassess regularly
PRE: Palliative care
H: Principles
- Assess each symptom: severity, impact, cause and what the person wants.
- Treat reversible causes where appropriate and in line with the person's goals.
- Combine **non-drug** and **drug** approaches.
- Anticipate symptoms and plan ahead (anticipatory medicines).
- Reassess frequently.
D: nurs-anticipatory-medicines
H: Breathlessness
- Positioning, a handheld fan, breathing techniques, pacing activities, calm reassurance.
- Treat causes where appropriate (such as effusions, infection, anaemia).
- Low-dose opioids can reduce the sensation of breathlessness, as prescribed; oxygen only helps if the person is hypoxic.
- Anxiety often accompanies breathlessness; address it.
D: nurs-breathlessness
H: Nausea and vomiting
- Identify the likely cause to choose the anti-emetic, according to palliative care guidelines, for example:
- **Chemical or metabolic** causes (such as medicines, kidney failure, hypercalcaemia): often haloperidol.
- **Gastric stasis**: often metoclopramide (a prokinetic), unless there is complete bowel obstruction.
- **Raised intracranial pressure or vestibular causes**: often cyclizine.
- Treat reversible causes (constipation, hypercalcaemia, medicines).
D: nurs-antiemetic-choice
H: Constipation
- Very common, especially with opioids; prescribe laxatives proactively with regular opioids and monitor bowel function.
H: Agitation and other symptoms
- **Terminal agitation**: look for reversible causes (pain, full bladder, constipation, hypoxia, medicines) before sedation; midazolam may be used as prescribed.
- **Mouth problems** (dry mouth, thrush, ulcers): regular mouth care.
- **Fatigue**, **anorexia** and **pruritus** also need assessment and support.
K: Assess symptoms and their causes, match treatment to the cause (such as anti-emetic choice), combine non-drug and drug measures, anticipate symptoms and reassess.
!: Giving oxygen for breathlessness to a person who isn't hypoxic. A fan, positioning and prescribed opioids are often more helpful.
T: Anti-emetic | A medicine that relieves nausea and vomiting
T: Terminal agitation | Restlessness and distress in the last days of life, sometimes from reversible causes
T: Prokinetic | A medicine that increases gut motility, such as metoclopramide
SUM: Assess each symptom's cause and impact.
SUM: Choose anti-emetics by cause; prevent opioid constipation; use fans and positioning for breathlessness.
SUM: Look for reversible causes of agitation before sedation.
SRC: Scottish Palliative Care Guidelines, Symptom control guidelines | guidance | 2024 | https://www.palliativecareguidelines.scot.nhs.uk/
SRC: Wilcock A, Howard P, Charlesworth S (eds), Palliative Care Formulary, 8th edition, Pharmaceutical Press | secondary | 2022
SRC: NICE NG31, Care of dying adults in the last days of life | guidance | 2015 | https://www.nice.org.uk/guidance/ng31
SAFE: Palliative medicines, including anti-emetics, opioids and sedatives, are prescribed and given according to palliative care guidelines, the prescription and local policy.
Q: Why should laxatives be prescribed with regular opioids? | Opioids almost always cause constipation.
Q: Does oxygen relieve breathlessness in people who aren't hypoxic? | Usually not; a fan, positioning and prescribed opioids are often more helpful.
M1#nursing-u15-16-q1@1: Which simple measure can relieve breathlessness? | A handheld fan directed at the face | Lying flat with a single pillow | Restricting fluids to reduce sputum | Keeping the room warm and closed | Airflow on the face reduces the sensation of breathlessness.
M2#nursing-u15-16-q2@2: A patient's nausea is caused by kidney failure (a metabolic cause). Which anti-emetic is often used? | Haloperidol | Cyclizine for vestibular causes only | Metoclopramide for gastric stasis only | None, as nausea can't be treated | Haloperidol acts on the chemoreceptor trigger zone for chemical causes.
M3#nursing-u15-16-q3@3: A dying man becomes restless and agitated. What should the nurse check before considering sedation? | Reversible causes such as pain, a full bladder or constipation | Nothing further, as agitation is expected when dying | His blood pressure and oxygen saturation only | Whether the family would prefer him to be sedated | Treating reversible causes may relieve agitation without sedation.
MS2#nursing-u15-16-q4@2: Which are non-drug measures for breathlessness? | A handheld fan ; Positioning upright ; Breathing techniques | Lying flat ; Rushing activities | Non-drug measures are effective and empowering.

## Pain management
S: Pain is one of the most feared symptoms at the end of life. Most pain can be well controlled with careful assessment, the right medicines given regularly, and attention to the emotional, social and spiritual aspects of suffering.
O: Assess pain in older and dying people, including those who can't report it
O: Apply principles of analgesia, including the WHO approach, regular and breakthrough dosing, and opioid safety
O: Recognise total pain and address its non-physical dimensions
PRE: Pain physiology (School 2)
H: Assessment
- Ask about location, character, severity, timing, aggravating and relieving factors, and impact.
- Use validated tools: numerical scales, or observational tools such as **PAINAD** or the **Abbey pain scale** for people with dementia who can't report pain.
- Distinguish **nociceptive** pain (such as bone pain) from **neuropathic** pain (burning, shooting).
H: Principles of analgesia
- The **WHO analgesic ladder** approach: non-opioids, then weak opioids, then strong opioids, with adjuvants at any step; in practice, many people go straight to a low-dose strong opioid.
- Give analgesia **regularly** ("by the clock") for persistent pain, with **breakthrough doses** available (commonly around one-tenth to one-sixth of the total 24-hour regular opioid dose, as prescribed).
- **Adjuvants**: such as gabapentinoids or antidepressants for neuropathic pain, steroids for some pain, and radiotherapy for bone pain.
D: nurs-analgesic-ladder
H: Opioid safety
- Start low and titrate; review breakthrough use daily to adjust the regular dose.
- **Routes and conversions**: when changing route (such as oral to subcutaneous), doses change (subcutaneous morphine is roughly half the oral dose); conversions must be checked against current guidance and a prescriber's calculation.
- **Kidney impairment**: some opioids (such as morphine) accumulate; alternatives may be chosen.
- **Toxicity**: drowsiness, confusion, myoclonic jerks, hallucinations, pinpoint pupils and slow breathing; report promptly.
- Address myths: correctly used opioids rarely cause addiction or hasten death in palliative care.
H: Total pain
P: **Dame Cicely Saunders**, founder of the modern hospice movement, described **total pain**: physical, psychological, social and spiritual suffering combined. Fear, loss, worry about family, and questions of meaning can all intensify pain. Listen, support, involve chaplaincy and psychological care, and treat the whole person.
K: Assess pain carefully (with observational tools when needed), give regular analgesia with breakthrough doses, use opioids safely with checked conversions, and address total pain.
!: Converting an oral morphine dose to subcutaneous at the same dose. Subcutaneous doses are lower; conversions must be checked by the prescriber.
T: Total pain | Cicely Saunders' concept of combined physical, psychological, social and spiritual suffering
T: Breakthrough pain | Pain that breaks through regular analgesia
T: Opioid toxicity | Harmful effects of excess opioid, such as drowsiness, myoclonus and slow breathing
SUM: Assess pain with suitable tools, including for people who can't report it.
SUM: Give regular analgesia with breakthrough doses; titrate opioids safely and check conversions.
SUM: Address total pain: physical, psychological, social and spiritual.
SRC: World Health Organization, Cancer pain relief (the analgesic ladder) | guidance | 1986 | https://www.who.int/
SRC: NICE CG140, Palliative care for adults: strong opioids for pain relief | guidance | 2016 | https://www.nice.org.uk/guidance/cg140
SRC: Saunders C, The symptomatic treatment of incurable malignant disease, Prescribers' Journal 4(4):68–73 | primary | 1964
SRC: Warden V, Hurley AC, Volicer L, Development and psychometric evaluation of the Pain Assessment in Advanced Dementia (PAINAD) scale, Journal of the American Medical Directors Association 4(1):9–15 | primary | 2003
SAFE: Opioid prescribing, titration and route conversion follow the prescriber, palliative care formularies and local policy; nurses check doses and report toxicity.
Q: What is total pain? | Cicely Saunders' concept of combined physical, psychological, social and spiritual suffering.
Q: Name two observational pain tools for people with dementia. | PAINAD and the Abbey pain scale.
M1#nursing-u15-17-q1@1: How should analgesia be given for persistent pain? | Regularly, "by the clock", with breakthrough doses available | Only when the pain becomes severe, to avoid dependence | As a single long-acting dose once a week by patch only | At night only, so the person is alert during the day | Regular dosing keeps analgesic levels steady and prevents pain returning, with breakthrough doses for extra pain.
M2#nursing-u15-17-q2@2: Which sign suggests opioid toxicity? | Myoclonic jerks and increasing drowsiness | Improved alertness and better sleep | Diarrhoea and increased appetite | Dilated pupils and a fast heart rate | Myoclonus and drowsiness are signs of toxicity.
M3#nursing-u15-17-q3@3: A patient on oral morphine can no longer swallow and needs a syringe pump. What should the nurse ensure? | A prescriber-checked dose conversion | The same total dose is given subcutaneously | The morphine is stopped | The family choose the dose | Route changes alter doses and must be calculated and checked.
TF2#nursing-u15-17-q4@1: Correctly used opioids in palliative care rarely cause addiction or hasten death. | True | Addressing this myth helps people accept effective pain relief.

## End-of-life communication
S: Conversations about serious illness, dying and death are among the most important nurses have. Done well, they help people understand their situation, make choices and feel supported; done poorly, they cause lasting distress.
O: Use structured approaches such as SPIKES to share difficult news
O: Respond to emotions, uncertainty and questions about dying
O: Navigate challenges including collusion, cultural considerations and conversations with children
PRE: Communication (School 12)
H: SPIKES
- **S**etting: private, uninterrupted, seated, with chosen people present.
- **P**erception: find out what the person already understands ("What have you been told so far?").
- **I**nvitation: ask how much they want to know.
- **K**nowledge: give information clearly, in small chunks, avoiding jargon; give a warning shot.
- **E**motions: respond with empathy; allow silence.
- **S**trategy and summary: agree next steps and check understanding.
D: nurs-spikes
H: Responding to emotions and questions
- Acknowledge feelings ("This is a lot to take in").
- Use "ask-tell-ask" to tailor information.
- Be honest about uncertainty while supporting realistic hope (such as hope for comfort, time with family or specific goals).
- Questions such as "Am I dying?" deserve honest, gentle exploration ("What makes you ask?") and, if the person wants, an honest answer.
H: Challenges
- **Collusion**: families may ask staff not to tell the person. Acknowledge their wish to protect, explore their fears, and explain that the person has a right to information if they want it; most people want to know.
- **Culture and faith**: preferences about information, decision-making, and rituals vary; ask rather than assume; use professional interpreters, not family members, for difficult news.
- **Children**: involve children in age-appropriate ways; honest explanations help grief; support parents to talk with them.
- **Cognitive impairment**: adapt communication and involve those who know the person.
H: Looking after yourself
P: These conversations can be emotionally demanding. Prepare, debrief and use supervision and peer support. Communication skills can be learned and improved with training.
K: Use SPIKES and ask-tell-ask, respond to emotions, be honest while supporting realistic hope, address collusion sensitively, adapt for culture and children, and look after yourself.
!: Using a family member as an interpreter to share difficult news. Use a professional interpreter.
T: SPIKES | A six-step framework for sharing difficult news: setting, perception, invitation, knowledge, emotions, strategy
T: Collusion | A request to withhold information from the person, often from family wishing to protect them
T: Ask-tell-ask | A technique of asking what someone knows, telling them information, then checking understanding
SUM: SPIKES structures difficult conversations.
SUM: Respond to emotions and support realistic hope.
SUM: Address collusion, culture, children and cognitive impairment sensitively.
SRC: Baile WF and others, SPIKES: a six-step protocol for delivering bad news, The Oncologist 5(4):302–311 | primary | 2000
SRC: General Medical Council, Treatment and care towards the end of life: good practice in decision making | guidance | 2022 | https://www.gmc-uk.org/
SRC: Marie Curie, Talking about dying: resources for professionals | guidance | 2024 | https://www.mariecurie.org.uk/
Q: What does SPIKES stand for? | Setting, perception, invitation, knowledge, emotions, strategy and summary.
Q: What is collusion in end-of-life care? | A request, often from family, to withhold information from the person.
M1#nursing-u15-18-q1@1: What is the first step in SPIKES? | Setting up a private, appropriate environment | Giving the diagnosis clearly at the start | Asking what the person already knows | Inviting the person to set the agenda | A private, uninterrupted setting comes first.
M2#nursing-u15-18-q2@2: A patient asks, "Am I dying?" What is the best first response? | "What makes you ask?" | "Don't worry, you'll be fine." | "I can't talk about that." | "Ask the doctor tomorrow." | Exploring the question helps understand what the person wants to know.
M3#nursing-u15-18-q3@3: A daughter asks the nurse not to tell her father that his cancer has spread. What is the best approach? | Explore her fears and his right to know | Agree and withhold everything | Tell him immediately without involving her | Refuse to speak to the daughter | Addressing collusion respects both the family and the patient's rights.
MS2#nursing-u15-18-q4@2: Which support good end-of-life conversations? | Allowing silence ; Checking understanding ; Using a professional interpreter | Using medical jargon ; Rushing to finish | These help people understand and feel supported.

## Last days of life
S: The last days of life are a time when the focus of care shifts to comfort, dignity and the wishes of the dying person and those close to them. Recognising that someone may be dying, and responding well, is central to good end-of-life care.
O: Apply the five priorities for care of the dying person
O: Plan individualised care in the last days, including hydration, nutrition and anticipatory medicines
O: Support the dying person and those close to them, and respond to change
PRE: End-of-life care (School 10)
H: The five priorities (One Chance to Get it Right, 2014)
- **Recognise**: the possibility that a person may die within the next few days or hours is recognised and communicated clearly, decisions are made and actions taken in line with the person's needs and wishes, and these are reviewed and revised regularly.
- **Communicate**: sensitive communication takes place between staff and the dying person and those identified as important to them.
- **Involve**: the dying person, and those important to them, are involved in decisions about treatment and care to the extent that the dying person wants.
- **Support**: the needs of families and others important to the dying person are actively explored, respected and met as far as possible.
- **Plan and do**: an individual plan of care, which includes food and drink, symptom control and psychological, social and spiritual support, is agreed, coordinated and delivered with compassion.
D: nurs-five-priorities
H: Individualised care
- Review and stop unnecessary medicines, observations and interventions.
- **Anticipatory medicines** for pain, breathlessness, nausea, agitation and secretions.
- **Hydration**: support drinking if the person wishes; consider clinically assisted hydration individually, discussing benefits and burdens; mouth care is essential.
- **Nutrition**: offer food for comfort and pleasure.
- **Spiritual and cultural care**: rituals, prayers and preferences around death.
H: Uncertainty and change
P: Recognising dying is uncertain: some people improve. Review at least daily, communicate changes, and be ready to adjust the plan. Avoid the mistakes of the former Liverpool Care Pathway, which was phased out after concerns that it was applied as a tick-box process without individual care or communication.
K: Follow the five priorities: recognise, communicate, involve, support, and plan and do, with individualised, reviewed care focused on comfort and wishes.
!: Applying a standard "end-of-life pathway" without individual assessment and communication. Care must be individualised and reviewed.
T: Five priorities for care | Recognise, communicate, involve, support, and plan and do: principles for care of the dying person
T: Clinically assisted hydration | Fluids given by a drip or tube rather than by mouth
T: Liverpool Care Pathway | A former end-of-life care pathway phased out in 2014 after concerns about its use
SUM: The five priorities guide care in the last days of life.
SUM: Individualise care, stop unnecessary interventions and plan for symptoms.
SUM: Review regularly because dying is uncertain.
SRC: Leadership Alliance for the Care of Dying People, One chance to get it right: improving people's experience of care in the last few days and hours of life | guidance | 2014 | https://www.gov.uk/government/publications/liverpool-care-pathway-review-response-to-recommendations
SRC: NICE NG31, Care of dying adults in the last days of life | guidance | 2015 | https://www.nice.org.uk/guidance/ng31
SRC: Neuberger J and others, More care, less pathway: a review of the Liverpool Care Pathway | primary | 2013 | https://www.gov.uk/government/publications/review-of-liverpool-care-pathway-for-dying-patients
Q: Name the five priorities for care of the dying person. | Recognise, communicate, involve, support, and plan and do.
Q: Why was the Liverpool Care Pathway phased out? | Concerns that it was applied as a tick-box process without individual care or communication.
M1#nursing-u15-19-q1@1: Which is one of the five priorities for care of the dying person? | Involve the dying person and those important to them | Increase observations to hourly to detect any change | Limit family visits so that the person can rest | Transfer to hospital so that all options are open | Involvement in decisions is a core priority.
M2#nursing-u15-19-q2@2: A dying person can no longer drink much. What is essential regardless of other hydration decisions? | Regular mouth care | Insisting on oral fluids | Stopping all care | Weighing daily | Mouth care maintains comfort whatever the hydration plan.
M2#nursing-u15-19-q3@3: A man thought to be dying becomes more alert and asks for food. What should happen? | Review and revise the care plan, as dying is uncertain | Continue the end-of-life plan unchanged, as before | Offer sips only, as food may cause him to aspirate | Restart all his usual medicines and observations | Plans must be reviewed as the situation changes.
SEQ2#nursing-u15-19-q4@1: Put the five priorities for care in order. | Recognise ; Communicate ; Involve ; Support ; Plan and do | The priorities move from recognition to delivering an individual plan.

## Bereavement support
S: Bereavement is the experience of losing someone close; grief is the response. Nurses support people before and after a death, recognising that grief is individual and that some people need extra help.
O: Describe models of grief, including the dual process model and continuing bonds
O: Provide practical and emotional support to bereaved people
O: Recognise prolonged grief and when to refer for specialist support
PRE: Last days of life
H: Models of grief
- **Stages** (Kübler-Ross: denial, anger, bargaining, depression, acceptance) were developed for dying people and are now seen as describing common reactions rather than fixed stages.
- **Dual process model** (Stroebe and Schut): people oscillate between **loss-oriented** coping (focusing on the loss) and **restoration-oriented** coping (adjusting to life changes).
- **Continuing bonds**: maintaining a connection with the person who has died is normal and can be healthy.
- Grief is individual, shaped by relationship, circumstances of death, culture and support.
D: nurs-dual-process-grief
H: Support around the time of death
- Compassionate communication, time with the person who has died, respect for rituals and wishes.
- Practical information: death certificates and the medical examiner process, registering the death, funeral arrangements, "Tell Us Once" services, and bereavement leaflets.
- Signpost to support services.
H: A three-component model of bereavement support
- **Component 1**: most people manage with support from family, friends and information.
- **Component 2**: some benefit from more structured support (such as volunteer bereavement services and support groups).
- **Component 3**: a smaller number need specialist help (such as counselling or psychological therapy).
D: nurs-bereavement-support
H: Prolonged grief
P: **Prolonged grief disorder** (recognised in ICD-11) involves intense longing or preoccupation with the deceased, with emotional pain, persisting well beyond expected norms (often around 6 months or more) and affecting daily life. Risk factors include sudden or traumatic deaths, lack of support and previous mental health problems. Refer for specialist support and watch for depression and suicide risk.
H: Staff grief
P: Nurses also experience grief, especially after long relationships with patients or difficult deaths. Debriefs, supervision and support services help.
K: Grief is individual; the dual process and continuing bonds models describe healthy grieving; offer practical and emotional support, tiered by need, and refer prolonged grief.
!: Expecting bereaved people to move neatly through stages of grief. Grief is individual and oscillates; support people where they are.
T: Dual process model | A model of grief in which people oscillate between loss-oriented and restoration-oriented coping
T: Continuing bonds | Maintaining an ongoing connection with someone who has died
T: Prolonged grief disorder | Persistent, intense grief affecting daily life well beyond expected norms
SUM: Grief models include the dual process model and continuing bonds.
SUM: Provide practical and emotional support, tiered by need.
SUM: Recognise prolonged grief and refer; support staff too.
SRC: Stroebe M, Schut H, The dual process model of coping with bereavement: rationale and description, Death Studies 23(3):197–224 | primary | 1999
SRC: NICE Guidance on cancer services: improving supportive and palliative care for adults with cancer (bereavement support model) | guidance | 2004 | https://www.nice.org.uk/guidance/csg4
SRC: World Health Organization, ICD-11: prolonged grief disorder | standard | 2022 | https://icd.who.int/
Q: What is the dual process model of grief? | A model in which people oscillate between loss-oriented and restoration-oriented coping.
Q: What is prolonged grief disorder? | Persistent, intense grief affecting daily life well beyond expected norms.
M1#nursing-u15-20-q1@1: Which model describes oscillating between focusing on loss and adjusting to life changes? | The dual process model | The stages of change | The nursing process | The biopsychosocial model | Stroebe and Schut described this oscillation.
M2#nursing-u15-20-q2@2: A widow says she still talks to her late husband each evening and finds comfort in it. How should this be understood? | As a healthy continuing bond | As a sign of psychosis | As denial needing correction | As prolonged grief disorder | Continuing bonds are a normal part of grieving.
M2#nursing-u15-20-q3@3: Most bereaved people need which level of support? | Support from family, friends and information | Specialist psychological therapy for grief | Referral to a bereavement counsellor | Antidepressants for the first few months | Most people cope with general support; fewer need specialist help.
TF2#nursing-u15-20-q4@3: Prolonged grief disorder is recognised in ICD-11. | True | It describes persistent, impairing grief beyond expected norms.

## Family support
S: Families and those close to older and dying people are often carers, decision-makers and people in their own distress. Supporting them improves care for the person and their own wellbeing.
O: Recognise the roles and needs of families and carers in older adult and end-of-life care
O: Communicate with families, including through family meetings
O: Support carers practically and emotionally, including anticipatory grief and respite
PRE: Family and carer support (School 13)
H: Roles and needs
- Families may provide care, advocate, hold lasting power of attorney, and know the person's wishes and history.
- **Carers' needs**: information, involvement, practical help, rest, financial support and emotional support.
- Many carers are older themselves or have health problems; some are **young carers**.
H: Communication with families
- Agree with the person (where they have capacity) who should receive information.
- Keep families updated, especially when condition changes.
- **Family meetings**: plan, agree goals, include the right people, give clear information, allow questions, agree a plan and record it.
- Be alert to disagreements within families; focus on the person's wishes and best interests.
D: nurs-family-meeting
H: Practical support
- **Carer's assessments** and access to respite or short breaks.
- Benefits and financial advice (such as Attendance Allowance and Carer's Allowance in the UK, and fast-track processes at the end of life).
- Equipment, training in care tasks and out-of-hours contact numbers.
- Carers' organisations and peer support.
D: nurs-carer-support
H: Emotional support
- **Anticipatory grief**: grief before the death, common in dementia and long illnesses.
- Guilt, exhaustion and conflicting feelings are common; normalise and support.
- Offer time with the person, involvement in care if wanted, and bereavement support afterwards.
D: nurs-bereavement-support
K: Support families as carers and as people in distress: communicate with consent, hold well-planned family meetings, arrange practical help and respite, and recognise anticipatory grief.
!: Sharing information with family members the person doesn't want informed. Check the person's wishes about who receives information.
T: Family meeting | A planned meeting between professionals and family to share information and agree a plan
T: Anticipatory grief | Grief experienced before an expected death
T: Respite care | Short-term care that gives carers a break
SUM: Families provide care and need information, practical help and emotional support.
SUM: Communicate with consent; use structured family meetings.
SUM: Arrange respite and support anticipatory grief.
SRC: NICE NG150, Supporting adult carers | guidance | 2020 | https://www.nice.org.uk/guidance/ng150
SRC: Carers UK, State of caring report | primary | 2024 | https://www.carersuk.org/
SRC: Hospice UK, Family meetings in palliative care resources | guidance | 2023 | https://www.hospiceuk.org/
Q: What is anticipatory grief? | Grief experienced before an expected death.
Q: What is respite care? | Short-term care that gives carers a break.
M1#nursing-u15-21-q1@1: What should be checked before sharing information with family? | Who the person wants to receive information | Which relative is recorded as next of kin | Whether the family have power of attorney | Whether the family have visited this week | Consent governs information sharing where the person has capacity.
M2#nursing-u15-21-q2@2: A wife caring for her husband with advanced dementia says she feels she's "already lost him". What is she describing? | Anticipatory grief | Prolonged grief disorder | Denial | Depression only | Grief before death is common in long illnesses.
M2#nursing-u15-21-q3@3: Which is a key element of a good family meeting? | Agreeing and recording a plan with clear next steps | Letting the family lead and set the whole agenda | Keeping it short by avoiding difficult subjects | Having the consultant explain all the test results | Clear plans and records make meetings effective.
MS2#nursing-u15-21-q4@1: Which support carers? | Carer's assessments ; Respite care ; Information and contact numbers | Ignoring their own health ; Excluding them from care | Carers need practical and emotional support.

## Ethical decision-making
S: Caring for older and dying people raises difficult ethical questions about treatment, autonomy, burden and benefit. Structured approaches help teams reach decisions that respect the person and can be explained.
O: Apply ethical frameworks, such as the four quadrants approach, to end-of-life decisions
O: Reason through decisions about starting, withholding and withdrawing treatment, including ceilings of care
O: Manage disagreement between patients, families and teams, including when to seek further help
PRE: Ethical dilemmas (School 17)
H: The four quadrants approach
- **Medical indications**: the diagnosis, prognosis, treatment options and their likely benefits and burdens.
- **Patient preferences**: the person's wishes, values and capacity; advance decisions or statements.
- **Quality of life**: the person's own view of their quality of life and how treatment would affect it.
- **Contextual features**: family, resources, law, culture and professional guidance.
- Considering all four helps structure discussion and balance principles.
D: nurs-four-quadrants
H: Withholding, withdrawing and ceilings of care
- There is no ethical or legal obligation to provide treatment that isn't clinically indicated or isn't in a person's best interests.
- **Withholding** and **withdrawing** treatment are ethically and legally equivalent in UK guidance, though withdrawing can feel harder.
- **Ceilings of care** (treatment escalation plans) set out which treatments are appropriate if a person deteriorates, agreed with the person or, if they lack capacity, in their best interests.
- Decisions about **clinically assisted nutrition and hydration** need particular care and discussion; in England and Wales, national guidance applies to such decisions for people who lack capacity.
H: Disagreement
- Explore the reasons, share information, and seek a second opinion.
- Involve independent advocates where appropriate (such as IMCAs).
- Clinical ethics committees or services can help.
- The Court of Protection decides unresolved disputes about best interests in England and Wales.
H: Nursing perspective
P: Nurses spend the most time with patients and families and often know their wishes. They should contribute to decisions, advocate for the person, raise concerns, and seek support for moral distress.
K: Use the four quadrants to structure decisions, recognise that withholding and withdrawing are equivalent, agree ceilings of care, and manage disagreement through discussion, second opinions and formal routes.
!: Continuing a treatment only because stopping it feels harder than not starting. Withholding and withdrawing are ethically equivalent.
T: Four quadrants approach | An ethics framework considering medical indications, patient preferences, quality of life and contextual features
T: Ceiling of care | An agreed limit on the treatments appropriate if a person deteriorates
T: Clinical ethics committee | A group that supports clinicians, patients and families with ethical issues in care
SUM: The four quadrants approach structures ethical decisions.
SUM: Withholding and withdrawing are equivalent; agree ceilings of care.
SUM: Resolve disagreement through discussion, second opinions, ethics support and the courts if needed.
SRC: Jonsen AR, Siegler M, Winslade WJ, Clinical Ethics: a practical approach to ethical decisions in clinical medicine, 9th edition, McGraw Hill | secondary | 2022
SRC: General Medical Council, Treatment and care towards the end of life: good practice in decision making | guidance | 2022 | https://www.gmc-uk.org/
SRC: British Medical Association, Royal College of Physicians, Clinically-assisted nutrition and hydration (CANH) and adults who lack the capacity to consent: guidance for decision-making in England and Wales | guidance | 2018 | https://www.bma.org.uk/
Q: What are the four quadrants in clinical ethics? | Medical indications, patient preferences, quality of life and contextual features.
Q: Are withholding and withdrawing treatment ethically different in UK guidance? | No, they are considered ethically and legally equivalent.
M1#nursing-u15-22-q1@1: What is a ceiling of care? | An agreed limit on treatment escalation | An agreed limit on visitors at the bedside | The highest dose allowed for a medicine | The maximum length of a hospital stay | Ceilings of care guide escalation decisions.
M2#nursing-u15-22-q2@2: Which quadrant considers the person's own view of how treatment would affect their life? | Quality of life | Contextual features | Medical indications | Patient preferences about food | Quality of life focuses on the person's own perspective.
M3#nursing-u15-22-q3@3: A family insists on continuing all treatment for their father, who lacks capacity, but the team believes it is no longer in his best interests. What should happen? | Explore views, seek second opinions, then court | Stop treatment immediately without discussion | Continue indefinitely to avoid conflict | Ask the family to sign a form | Structured steps help resolve disagreement fairly.
MATCH1#nursing-u15-22-q4@1: Match each quadrant to an example. | Medical indications = Likely benefit of antibiotics ; Patient preferences = Advance statement wishes ; Quality of life = Person's view of living with a feeding tube ; Contextual features = Family and legal considerations | The quadrants organise ethical discussion.
`;
