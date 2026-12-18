// MedGradify Infection, Haematology and Oncology (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Principles of microbiology
LV: Clinical · Application
S: Choosing the right investigation and treatment for an infection starts with basic microbiology. This lesson covers bacterial classification, Gram staining, culture and sensitivity, and the modern laboratory tests clinicians request.
O: Classify bacteria by Gram stain, shape and oxygen requirement
O: Explain culture, sensitivity testing and the minimum inhibitory concentration
O: Choose appropriate samples and tests for common infections
PRE: Mental health law
H: Classifying bacteria
- **Gram stain**: Gram-positive bacteria have a thick peptidoglycan wall and stain purple, such as Staphylococcus aureus and Streptococcus pneumoniae. Gram-negative bacteria have a thin wall with an outer membrane and stain pink, such as Escherichia coli and Pseudomonas aeruginosa.
- **Shape**: cocci (spheres), bacilli (rods) and spirochaetes (spirals); cocci in clusters suggest staphylococci, in chains or pairs streptococci.
- **Oxygen**: aerobes, anaerobes (such as Bacteroides, important in abdominal sepsis) and facultative organisms.
- **Atypical organisms**, such as Mycoplasma and Legionella, do not Gram-stain well and are missed by routine culture.
D: med-bacteria-id
D: bio-gram-walls
H: Culture and sensitivity
P: Samples are cultured to grow and identify the organism, then tested against antibiotics. The **minimum inhibitory concentration (MIC)** is the lowest concentration that prevents visible growth; laboratories report organisms as susceptible or resistant using standard breakpoints. Results take 24–72 hours, so initial treatment is usually **empirical**, guided by local guidelines, then **targeted** once results are known.
D: med-mic
H: Samples and modern tests
- Take **blood cultures** before antibiotics where possible, but never delay antibiotics in suspected sepsis.
- Send samples from the likely source: urine, sputum, wound swabs, cerebrospinal fluid or joint fluid.
- **PCR** detects pathogen DNA or RNA rapidly, as for respiratory viruses, meningitis panels and sexually transmitted infections.
- **Serology** detects antibodies or antigens, such as for HIV and hepatitis.
- Contaminants, such as skin commensals in a single blood culture bottle, must be interpreted with care.
D: med-micro-tests
X: Interpreting a blood culture.
> A patient with fever after abdominal surgery has blood cultures taken.
> After 18 hours the laboratory reports Gram-negative bacilli.
> This suggests an organism such as E. coli from the gut, so empirical treatment follows the local guideline for intra-abdominal sepsis.
> Two days later, sensitivities allow a narrower-spectrum antibiotic, discussed with the microbiology team.
K: Bacteria are classified by Gram stain, shape and oxygen needs; culture and sensitivity testing, reported using MIC breakpoints, guide the move from empirical to targeted treatment, supported by PCR and serology.
!: Waiting for culture results before treating suspected sepsis. Take cultures quickly, but give antibiotics without delay.
EV: established | Blood cultures taken after antibiotics have a lower yield.
T: Gram-positive | Bacteria with a thick cell wall that stain purple
T: Minimum inhibitory concentration | The lowest antibiotic concentration that prevents visible growth
T: Empirical treatment | Treatment started before the causative organism is known
SUM: Gram stain, shape and oxygen classify bacteria.
SUM: Culture and MIC guide targeted therapy.
SUM: Sample before antibiotics, but never delay in sepsis.
SRC: Public Health England (now UKHSA), UK Standards for Microbiology Investigations: Investigation of Blood Cultures (B 37) | standard | 2019
SRC: Murray P. R., Rosenthal K. S. and Pfaller M. A., Medical Microbiology, 9th edition, Elsevier | secondary | 2020
Q: Why do Gram-negative bacteria stain pink? | Their thin peptidoglycan wall does not retain the crystal violet, so they take up the pink counterstain.
Q: What is empirical treatment? | Treatment started on the basis of the likely organism, before culture results are known.
M1#medicine-u08-01-q1@1: Gram-positive cocci in clusters most likely indicate which organism? | Staphylococci | Streptococci | Escherichia coli | Pseudomonas | Applying the standard result: Clusters suggest staphylococci.
M2#medicine-u08-01-q2@2: What does the minimum inhibitory concentration describe? | The lowest antibiotic concentration preventing visible growth | The lowest antibiotic concentration that kills 99.9% of bacteria | The highest antibiotic dose that can be given safely | The serum level needed at the end of a dosing interval | Applying the standard result: MIC measures susceptibility.
M3#medicine-u08-01-q3@3: A single blood culture bottle grows coagulase-negative staphylococci in a well patient without a line. What is most likely? | Skin contamination | Severe staphylococcal sepsis | Infective endocarditis | A Gram-negative bacteraemia | A single positive bottle with a skin commensal is often a contaminant.
MATCH1#medicine-u08-01-q4@2: Match each test to its use. | Culture and sensitivity = Identify organism and susceptibility ; PCR = Rapid detection of pathogen genes ; Serology = Detect antibodies or antigens ; Gram stain = Rapid classification by cell wall | Each test answers a different question.
SA2#medicine-u08-01-q5@2,3: Explain how microbiology results guide the change from empirical to targeted antibiotic therapy. | Initial treatment is chosen from local guidelines based on the likely source and organisms, because culture takes one to three days. As results arrive, the Gram stain narrows the likely organisms, then identification and sensitivity testing show which antibiotics are effective. Treatment can then be changed to a narrower, targeted agent, reducing side effects and resistance. | Empirical start ; Gram stain clue ; Identification and sensitivity ; Narrowing therapy

## Antimicrobial therapy and stewardship
LV: Clinical · Application
S: Antibiotics save lives, but every prescription selects for resistance. This lesson covers how antibiotics are chosen and reviewed, the Start Smart then Focus approach, penicillin allergy and the harms of broad-spectrum use.
O: Apply principles for choosing an antimicrobial
O: Describe the Start Smart then Focus approach to review
O: Recognise risks including C. difficile and mislabelled allergy
PRE: Principles of microbiology
H: Choosing an antibiotic
- Confirm there is a likely bacterial infection; many respiratory infections are viral.
- Follow **local guidelines**, which reflect local resistance patterns.
- Consider the likely organism, site of infection, severity, allergies, renal and liver function, pregnancy and interactions.
- Prefer **narrow-spectrum** agents where possible; broad-spectrum agents disrupt normal flora and drive resistance.
- Document the indication, the agent, the route and a review or stop date.
D: nurs-antibiotic-groups
D: med-abx-choice
D: bio-resistance-selection
H: Start Smart then Focus
P: The UKHSA toolkit **Start Smart then Focus** asks prescribers to start appropriate treatment promptly in serious infection, take cultures, and document the plan. At **48–72 hours**, a clinical review should make one of five decisions: **stop**, if there is no infection; switch from **IV to oral**; **change** to a narrower agent based on results; **continue** and set a review date; or move to **outpatient parenteral therapy**. NICE guidance (NG15) supports antimicrobial stewardship teams and audit.
D: nurs-abx-review
D: med-ssf
H: Harms and allergy
- **Clostridioides difficile** infection is linked especially to broad-spectrum agents such as cephalosporins, co-amoxiclav, clindamycin and quinolones.
- Around 10% of patients carry a penicillin allergy label, but most are not truly allergic; mislabelling leads to broader, less effective alternatives. History-taking and allergy delabelling pathways help.
- True allergy history includes the reaction type: rash, angioedema or anaphylaxis versus intolerance such as nausea.
D: med-penicillin-label
X: A 48-hour review.
> A man admitted with suspected pneumonia receives IV antibiotics from the local guideline.
> At 48 hours he is afebrile, eating and drinking, with improving inflammatory markers; sputum culture grows a sensitive Streptococcus pneumoniae.
> The team switches to an oral narrow-spectrum agent and sets a total course length.
> The decision and the stop date are documented on the drug chart.
K: Choose antibiotics using local guidelines, patient factors and the narrowest effective spectrum; review at 48–72 hours to stop, switch, narrow or continue; and remember the harms of broad-spectrum use and mislabelled penicillin allergy.
!: Continuing IV antibiotics by default. Review at 48–72 hours and switch to oral when the patient meets criteria.
EV: established | Antimicrobial stewardship programmes reduce inappropriate prescribing and C. difficile infection.
EV: established | Most patients labelled as penicillin-allergic can tolerate penicillins after assessment.
T: Antimicrobial stewardship | Coordinated actions to promote appropriate antimicrobial use
T: Narrow-spectrum | Active against a limited range of bacteria
T: IV to oral switch | Changing from intravenous to oral therapy once criteria are met
SUM: Choose using guidelines and patient factors.
SUM: Review at 48–72 hours.
SUM: Beware C. difficile and false allergy labels.
SRC: UK Health Security Agency, Start Smart then Focus: Antimicrobial Stewardship Toolkit for Inpatient Care Settings | guidance | 2023
SRC: NICE, Antimicrobial stewardship: systems and processes for effective antimicrobial medicine use (NG15) | guidance | 2015 | https://www.nice.org.uk/guidance/ng15
SRC: NICE, Drug allergy: diagnosis and management (CG183) | guidance | 2014 | https://www.nice.org.uk/guidance/cg183
Q: When should antibiotic therapy be reviewed under Start Smart then Focus? | At 48–72 hours.
Q: Why does a false penicillin allergy label matter? | It leads to broader or less effective alternatives, increasing resistance and C. difficile risk.
M1#medicine-u08-02-q1@1: Which is one of the five decisions at the 48–72 hour review? | Switch from IV to oral | Double the antibiotic dose | Add a second broad-spectrum agent | Stop all cultures | Applying the standard result: IV to oral switch is a key option.
M2#medicine-u08-02-q2@2: Which antibiotics are most strongly associated with C. difficile infection? | Broad-spectrum agents such as cephalosporins and quinolones | Narrow-spectrum penicillins such as phenoxymethylpenicillin | Nitrofurantoin used for uncomplicated urinary infections | Topical antibiotics such as fusidic acid cream | Applying the standard result: Broad-spectrum agents disrupt gut flora.
M3#medicine-u08-02-q3@3: A patient reports "penicillin allergy" that was nausea as a child. What is the best approach? | Record it as intolerance and consider assessment or delabelling | Record it as allergy and avoid all beta-lactams for life | Prescribe a quinolone instead without further questions | Record it as allergy but give penicillin with an antihistamine | Applying the standard result: Intolerance is not allergy.
TF1#medicine-u08-02-q4@1: Most people with a penicillin allergy label are not truly allergic. | true | Assessment finds most labelled patients can tolerate penicillins.
SA2#medicine-u08-02-q5@2,3: Explain the principles of antimicrobial stewardship in hospital. | Stewardship means prescribing antibiotics only when needed, choosing narrow-spectrum agents according to local guidelines and culture results, documenting indication and duration, and reviewing at 48–72 hours to stop, switch to oral, narrow or continue. It also includes allergy assessment, audit and feedback, reducing resistance, C. difficile and side effects while preserving effective treatment. | Need and choice ; Documentation ; 48–72 hour review ; Audit and allergy

## Sepsis
LV: Clinical · Application
S: Sepsis is life-threatening organ dysfunction caused by a dysregulated response to infection. This lesson covers recognition with NEWS2, NICE risk stratification, the first-hour bundle and escalation.
O: Define sepsis and septic shock
O: Recognise sepsis using NEWS2 and NICE risk criteria
O: Describe initial management and escalation
PRE: Antimicrobial therapy and stewardship
H: Definitions
P: The **Sepsis-3** consensus (2016) defines sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection. **Septic shock** is sepsis with persisting hypotension needing vasopressors to maintain a mean arterial pressure of 65 mmHg or more, and a lactate above 2 mmol/L despite adequate fluid resuscitation. Mortality from septic shock is high, and every hour of delay in effective treatment increases risk.
D: med-sepsis-defs
H: Recognition
- **NEWS2**, the Royal College of Physicians' early warning score, combines respiratory rate, oxygen saturation, supplemental oxygen, temperature, systolic blood pressure, heart rate and level of consciousness, including new confusion.
- A NEWS2 of **5 or more** (or 3 in a single parameter) prompts urgent clinical review; 7 or more triggers an emergency response.
- NICE guidance stratifies risk using features such as new confusion, respiratory rate of 25 or more, systolic pressure of 90 mmHg or less, heart rate over 130, non-blanching rash, mottled skin or not passing urine in 18 hours.
- Think "could this be sepsis?" in anyone with infection who is unwell, especially at the extremes of age, after surgery, or if immunosuppressed or pregnant.
D: nurs-news2-response
H: Initial management
- Senior review, and escalate early to critical care if there are signs of shock or failing organs.
- Take blood cultures, measure lactate and check the full blood count, renal function and clotting.
- Give **broad-spectrum antibiotics within one hour** for high-risk patients, following local guidelines; do not wait for results.
- **IV fluid** resuscitation if hypotensive or lactate is raised, with oxygen to target saturations and close monitoring of urine output.
- Identify and control the **source**, such as draining an abscess.
D: nurs-sepsis-six
D: med-sepsis-hour
X: Recognising sepsis on a ward.
> A 70-year-old woman, two days after hip surgery, becomes confused.
> Respiratory rate 26, heart rate 118, systolic pressure 88 mmHg, temperature 38.6 °C: NEWS2 is well above 7.
> The nurse calls an emergency response; the doctor takes cultures and lactate (4.1 mmol/L) and starts antibiotics within the hour, with an IV fluid bolus.
> Critical care is called when blood pressure does not respond.
K: Sepsis is infection-driven organ dysfunction; recognise it with NEWS2 and NICE criteria, and for high-risk patients take cultures and lactate, give antibiotics within the hour, resuscitate with fluids, control the source and escalate early to senior and critical care.
!: Being reassured by a normal temperature. Sepsis can occur without fever, especially in older or immunosuppressed people.
EV: established | Delay in antibiotics for septic shock is associated with increased mortality.
EV: contested | The optimal volume and type of initial fluid resuscitation in sepsis remain debated.
T: Sepsis | Life-threatening organ dysfunction due to a dysregulated response to infection
T: Septic shock | Sepsis with vasopressor-dependent hypotension and raised lactate
T: NEWS2 | The National Early Warning Score 2 for detecting deterioration
SUM: Sepsis is organ dysfunction from infection.
SUM: NEWS2 and NICE criteria identify risk.
SUM: Antibiotics within the hour for high risk.
SRC: Singer M. et al., "The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)", JAMA 315(8), 801–810 | primary | 2016
SRC: NICE, Suspected sepsis: recognition, diagnosis and early management (NG51) | guidance | 2016 | https://www.nice.org.uk/guidance/ng51
SRC: Royal College of Physicians, National Early Warning Score (NEWS) 2 | standard | 2017
Q: What NEWS2 score prompts an emergency response? | 7 or more.
Q: Why measure lactate in suspected sepsis? | A raised lactate indicates tissue hypoperfusion and higher risk, guiding resuscitation.
M1#medicine-u08-03-q1@1: How does Sepsis-3 define sepsis? | Life-threatening organ dysfunction from a dysregulated response to infection | Infection with two or more SIRS criteria, such as fever and a fast heart rate | Any bloodstream infection confirmed by a positive blood culture | Infection with a raised white cell count and C-reactive protein | Applying the standard result: Organ dysfunction is central.
M2#medicine-u08-03-q2@2: Within what time should high-risk patients with suspected sepsis receive antibiotics? | One hour | Six hours | Twelve hours | Twenty-four hours | Applying the standard result: NICE advises within the first hour.
NUM2#medicine-u08-03-q3@2: At what aggregate NEWS2 score is an urgent clinical review first triggered? | 5 | 0 | points | An aggregate NEWS2 of 5 or more (or 3 in one parameter) prompts urgent review; 7 or more prompts an emergency response.
M3#medicine-u08-03-q4@3: A patient with sepsis remains hypotensive after fluids, with lactate 5 mmol/L. What is the priority? | Urgent critical care review for vasopressor support | Repeat the observations in four hours' time | Wait for blood culture results to guide treatment | Give further fluid boluses until the lactate is normal | Applying the standard result: This suggests septic shock.
SA2#medicine-u08-03-q5@2,3: Describe the first-hour management of a high-risk patient with suspected sepsis. | Call for senior review and consider critical care early. Take blood cultures and measure lactate, then give broad-spectrum IV antibiotics according to local guidelines within one hour without waiting for results. Give IV fluids if hypotensive or lactate is raised, give oxygen to target, monitor urine output and observations closely, and identify and control the source. | Senior escalation ; Cultures and lactate ; Antibiotics within the hour ; Fluids, monitoring and source

## Fever in the returning traveller
LV: Clinical · Application
S: Fever after travel may be a routine infection or something life-threatening. This lesson covers the travel history, the rule that malaria must be excluded urgently, other key causes and infection control for viral haemorrhagic fever.
O: Take a focused travel history
O: Explain why malaria must be excluded urgently
O: Recognise other important causes and when to isolate
PRE: Sepsis
H: The travel history
- **Where**: countries and regions visited, rural or urban, with dates.
- **When**: onset of symptoms relative to travel, compared with incubation periods.
- **What exposure**: insect bites, fresh water, animals, sexual contact, unsafe food or water, healthcare abroad.
- **Prevention**: vaccines received and malaria prophylaxis, and whether it was taken correctly.
D: med-travel-history
H: Malaria first
P: Anyone with fever who has returned from a malaria-endemic area in the past year, especially sub-Saharan Africa, has **malaria until proven otherwise**. Plasmodium falciparum can progress to severe disease within hours. Send blood for **thick and thin films** or rapid diagnostic tests urgently, with results the same day; if negative, repeat over the following days, with three negative tests needed to exclude it. Severe features, such as confusion, high parasitaemia, acidosis or kidney injury, need urgent specialist and critical care input, following UK malaria treatment guidelines.
D: med-travel-fever
H: Other causes
- **Dengue**: fever, severe aches, rash; warning signs include abdominal pain and bleeding.
- **Enteric fever** (typhoid): gradual fever, abdominal pain, from South Asia especially.
- **Common infections**: respiratory and urinary infections, gastroenteritis.
- **Viral haemorrhagic fevers** (such as Lassa or Ebola): rare, but if the patient was in an affected area within 21 days, follow the national risk assessment, isolate, and contact infectious diseases and public health before routine samples are sent.
X: A fever after a safari.
> A 30-year-old returns from Kenya with fever, headache and rigors, seven days later; he took no malaria prophylaxis.
> Malaria films are requested urgently and show P. falciparum with 3% parasitaemia.
> He is admitted and treated under the infectious diseases team according to UK guidelines.
> Severe features are monitored closely, with critical care alerted.
K: A focused travel history guides investigation; fever after travel to a malaria-endemic area is malaria until proven otherwise and needs same-day films, while dengue, enteric fever and common infections are also considered, and viral haemorrhagic fever needs risk assessment and isolation.
!: Dismissing malaria because the patient took prophylaxis. No prophylaxis is fully protective, and adherence is often incomplete.
EV: established | Most imported malaria in the UK is P. falciparum acquired in sub-Saharan Africa.
T: Malaria | A parasitic infection transmitted by Anopheles mosquitoes
T: Incubation period | The time between exposure and onset of symptoms
T: Viral haemorrhagic fever | Severe viral illnesses that can cause bleeding and need strict infection control
SUM: Take a detailed travel history.
SUM: Malaria until proven otherwise.
SUM: Risk-assess and isolate for VHF.
SRC: Lalloo D. G. et al., "UK malaria treatment guidelines 2016", Journal of Infection 72(6), 635–649 | guidance | 2016
SRC: Advisory Committee on Dangerous Pathogens, Management of Hazard Group 4 Viral Haemorrhagic Fevers and Similar Human Infectious Diseases of High Consequence | guidance | 2015
Q: How many negative malaria tests are needed to exclude malaria? | Three, taken over successive days.
Q: Within how many days of travel must viral haemorrhagic fever be considered? | 21 days.
M1#medicine-u08-04-q1@1: Which infection must be excluded urgently in fever after travel to sub-Saharan Africa? | Malaria | Influenza | Lyme disease | Norovirus | Applying the standard result: Malaria until proven otherwise.
M2#medicine-u08-04-q2@2: Which species causes most severe imported malaria? | Plasmodium falciparum | Plasmodium vivax | Plasmodium ovale | Plasmodium malariae | Applying the standard result: Falciparum can deteriorate rapidly.
M3#medicine-u08-04-q3@3: A traveller returned from an Ebola-affected area 10 days ago and now has fever. What is the first step? | Isolate and follow the national VHF risk assessment | Send routine bloods and a malaria film to the laboratory | Discharge with paracetamol and advice to return if worse | Admit to an open medical ward for observation | High-consequence infection needs isolation first.
MATCH1#medicine-u08-04-q4@2: Match each infection to a typical clue. | Malaria = Fever after sub-Saharan Africa ; Dengue = Fever, severe aches and rash ; Enteric fever = Gradual fever after South Asia ; VHF = Bleeding after travel to an outbreak area | Travel and symptoms suggest likely causes.
SA2#medicine-u08-04-q5@2,3: Explain the approach to a patient with fever after returning from the tropics. | Take a detailed travel history including destinations, dates, exposures and prevention. Assume malaria until proven otherwise in anyone back from an endemic area and send urgent films or rapid tests, repeating if negative. Consider dengue, enteric fever and common infections, assess for viral haemorrhagic fever risk with isolation if needed, and involve infectious diseases early, especially with severe features. | Travel history ; Urgent malaria testing ; Differential diagnosis ; VHF risk and escalation

## HIV infection
LV: Clinical · Application
S: HIV is now a manageable long-term condition, but late diagnosis remains common. This lesson covers how HIV affects the immune system, testing and indicator conditions, treatment as prevention, and PrEP and PEP.
O: Explain the natural history of HIV infection
O: Identify indications for HIV testing, including indicator conditions
O: Describe treatment as prevention, PrEP and PEP
PRE: Fever in the returning traveller
H: Natural history
- **Transmission**: sexual contact, blood (shared injecting equipment), and from parent to child.
- **Primary HIV infection**: a flu-like illness with fever, rash, sore throat and lymphadenopathy two to six weeks after infection; often missed.
- **Chronic infection**: years without symptoms as CD4 T cells fall.
- **Advanced HIV**: a CD4 count below 200 cells/mm³ increases the risk of opportunistic infections such as Pneumocystis pneumonia, and AIDS-defining illnesses.
D: med-hiv-course
H: Testing
P: UK national guidelines recommend offering HIV testing routinely in sexual health and antenatal services, to people from higher-prevalence groups, in areas of high prevalence, and to anyone with an **indicator condition**, such as tuberculosis, lymphoma, hepatitis B or C, unexplained weight loss, recurrent pneumonia, or a sexually transmitted infection. Fourth-generation tests detect both antibodies and p24 antigen. Testing should be offered as a normal part of care, with consent but without lengthy pre-test counselling.
D: nurs-bbv-compare
H: Treatment and prevention
- **Antiretroviral therapy (ART)** is recommended for everyone with HIV, regardless of CD4 count, and allows near-normal life expectancy.
- **Undetectable = Untransmittable (U=U)**: people on effective treatment with an undetectable viral load do not transmit HIV sexually, as the PARTNER studies showed.
- **PrEP** (pre-exposure prophylaxis) protects HIV-negative people at higher risk.
- **PEP** (post-exposure prophylaxis) should start as soon as possible, ideally within 24 hours and no later than 72 hours, after a significant exposure; seek urgent advice from sexual health or the emergency department.
D: nurs-hiv-prevention
D: med-hiv-prevention
X: An indicator condition.
> A 38-year-old man has a second episode of pneumonia in a year and has lost weight.
> His clinician offers an HIV test as part of routine investigation.
> The test is positive, with a CD4 count of 150 cells/mm³.
> He is referred urgently to the HIV team for treatment and assessment for opportunistic infections.
K: HIV causes progressive loss of CD4 cells; offering testing widely, including for indicator conditions, prevents late diagnosis, and effective ART gives near-normal life expectancy and prevents transmission, alongside PrEP and timely PEP.
!: Testing only people who seem to be at risk. Indicator conditions and routine opt-out testing find many people who would otherwise be missed.
EV: established | People with HIV on effective ART with an undetectable viral load do not transmit HIV sexually.
EV: established | Late diagnosis of HIV is associated with higher mortality.
T: CD4 count | The number of CD4 T cells, a marker of immune function in HIV
T: Indicator condition | A condition associated with undiagnosed HIV that should prompt testing
T: U=U | Undetectable equals untransmittable
SUM: HIV depletes CD4 cells over years.
SUM: Test widely, including indicator conditions.
SUM: ART, U=U, PrEP and PEP.
SRC: British HIV Association, British Association for Sexual Health and HIV and British Infection Association, Adult HIV Testing Guidelines | guidance | 2020
SRC: Rodger A. J. et al., "Risk of HIV transmission through condomless sex in serodifferent gay couples with the HIV-positive partner taking suppressive antiretroviral therapy (PARTNER)", The Lancet 393(10189), 2428–2438 | primary | 2019
Q: What is an HIV indicator condition? | A condition associated with undiagnosed HIV, such as tuberculosis or lymphoma, that should prompt an HIV test.
Q: Within what time should PEP be started? | As soon as possible, and no later than 72 hours after exposure.
M1#medicine-u08-05-q1@1: Below what CD4 count is the risk of opportunistic infections greatly increased? | 200 cells/mm³ | 800 cells/mm³ | 500 cells/mm³ | 1,000 cells/mm³ | CD4 below 200 defines advanced disease risk.
M2#medicine-u08-05-q2@2: What does U=U mean? | People with an undetectable viral load do not transmit HIV sexually | People with an undetectable viral load have been cured of HIV | Untreated HIV is undetectable on standard antibody tests | Undetectable levels mean treatment can be stopped safely | Effective treatment prevents transmission.
M3#medicine-u08-05-q3@3: A patient has a new diagnosis of lymphoma. What should be offered? | An HIV test | Pre-exposure prophylaxis | A PEP course | No HIV testing | Applying the standard result: Lymphoma is an indicator condition.
TF1#medicine-u08-05-q4@1: Antiretroviral therapy is recommended for all people with HIV regardless of CD4 count. | true | Early treatment improves outcomes and prevents transmission.
SA2#medicine-u08-05-q5@2,3: Explain how HIV testing and treatment strategies reduce both illness and transmission. | Routine and indicator-condition testing finds people before advanced immune damage, reducing opportunistic infections and deaths. Starting ART for everyone diagnosed restores immune function and gives near-normal life expectancy, and suppressing viral load prevents sexual transmission (U=U). PrEP protects people at higher risk, and PEP after exposure prevents infection. | Early diagnosis ; ART benefits ; Treatment as prevention ; PrEP and PEP

## Healthcare-associated infection and infection control
LV: Clinical · Application
S: Infections acquired in hospital harm patients and are often preventable. This lesson covers the main healthcare-associated infections, including MRSA and C. difficile, device-related infection, and the precautions every clinician must follow.
O: Identify the main healthcare-associated infections and their risk factors
O: Describe the management of C. difficile infection
O: Apply standard and transmission-based precautions
PRE: HIV infection
H: Common healthcare-associated infections
- **Device-related**: catheter-associated urinary tract infection, peripheral and central line bloodstream infection, ventilator-associated pneumonia.
- **Surgical site infection**.
- **MRSA** (meticillin-resistant Staphylococcus aureus): carried on skin and in the nose; screening and decolonisation reduce spread.
- **Clostridioides difficile**: spore-forming bacterium causing diarrhoea and colitis after antibiotics disrupt gut flora.
- **Multidrug-resistant Gram-negative organisms**, such as carbapenemase-producing Enterobacterales.
- **Norovirus** and respiratory viruses causing ward outbreaks.
D: nurs-mrsa-pathway
H: C. difficile infection
P: Suspect C. difficile in anyone with new diarrhoea (three or more loose stools in 24 hours) in hospital or after recent antibiotics, especially older people and those on proton pump inhibitors. **Isolate** the patient in a single room with its own toilet, send a stool sample, and use **soap and water** for hand hygiene, as alcohol gel does not kill spores. Review and, where possible, stop the causative antibiotics, and treat according to NICE guidance (NG199). Severe infection, with a high white cell count, rising creatinine, fever, or signs of colitis or ileus, needs senior and surgical review.
D: nurs-sight
D: nurs-cdiff-pathway
H: Precautions
- **Standard precautions** for all patients: hand hygiene at the WHO five moments, appropriate PPE, safe sharps and waste handling, and clean equipment.
- **Transmission-based precautions**: contact (C. difficile, MRSA), droplet (influenza) and airborne (tuberculosis, measles), with isolation and appropriate masks.
- **Device care bundles**: insert only when needed, use aseptic technique, review daily and remove as soon as possible.
D: med-device-bundle
D: nurs-five-moments
D: med-precaution-levels
X: Preventing a line infection.
> A patient has had a peripheral cannula for four days but is now on oral medication.
> The site is red and tender.
> The cannula is removed, the tip is sent if bacteraemia is suspected, and observations are checked.
> Daily review would have prompted earlier removal, as it was no longer needed.
K: Healthcare-associated infections include device-related infections, surgical site infection, MRSA, C. difficile and resistant Gram-negatives; prevention relies on standard and transmission-based precautions, device bundles and stewardship, with prompt isolation and NICE-guided management for C. difficile.
!: Using alcohol gel alone during a C. difficile case. Spores are resistant; wash hands with soap and water.
EV: established | Hand hygiene and care bundles reduce healthcare-associated infections.
T: Healthcare-associated infection | An infection acquired as a result of healthcare
T: Transmission-based precautions | Extra measures for infections spread by contact, droplets or air
T: Care bundle | A set of evidence-based practices applied together
SUM: Many HCAIs are device-related.
SUM: Isolate and use soap and water for C. difficile.
SUM: Standard precautions for everyone.
SRC: Loveday H. P. et al., "epic3: national evidence-based guidelines for preventing healthcare-associated infections in NHS hospitals in England", Journal of Hospital Infection 86(S1), S1–S70 | guidance | 2014
SRC: NICE, Clostridioides difficile infection: antimicrobial prescribing (NG199) | guidance | 2021 | https://www.nice.org.uk/guidance/ng199
SRC: NHS England, National Infection Prevention and Control Manual for England | guidance | 2022
Q: Why is soap and water used for hand hygiene with C. difficile? | Alcohol gel does not kill C. difficile spores.
Q: What should happen to a cannula that is no longer needed? | It should be removed promptly.
M1#medicine-u08-06-q1@1: What is the main risk factor for C. difficile infection? | Recent antibiotic use | Recent vaccination | High-fibre diet | Regular exercise | Applying the standard result: Antibiotics disrupt gut flora.
M2#medicine-u08-06-q2@2: Which precautions are needed for pulmonary tuberculosis? | Airborne precautions | Contact precautions only | Standard precautions only | Droplet precautions only | Applying the standard result: TB spreads by aerosols.
M3#medicine-u08-06-q3@3: A hospital patient develops profuse diarrhoea after antibiotics. What should be done first? | Isolate in a single room and send a stool sample | Move them to a shared bay | Start an antidiarrhoeal and continue antibiotics | Discharge them home immediately | Applying the standard result: Suspect C. difficile and isolate.
MATCH1#medicine-u08-06-q4@2: Match each organism to the main precaution. | C. difficile = Contact precautions with soap and water ; Influenza = Droplet precautions ; Measles = Airborne precautions ; MRSA = Contact precautions and decolonisation | Precautions follow transmission route.
SA2#medicine-u08-06-q5@2,3: Explain how healthcare-associated infections can be prevented in hospital. | Prevention combines standard precautions, especially hand hygiene and PPE, with transmission-based isolation for infectious patients. Device care bundles limit catheters and lines to when necessary, with aseptic insertion and daily review. Antimicrobial stewardship reduces C. difficile and resistance, and screening, decolonisation, environmental cleaning and surveillance complete the approach. | Standard precautions ; Isolation ; Device bundles ; Stewardship and surveillance

## Vaccination and immunisation
LV: Clinical · Application
S: Immunisation prevents disease in individuals and populations. This lesson covers types of vaccine, the UK schedule and the Green Book, contraindications, and the clinician's role in addressing hesitancy.
O: Distinguish live, inactivated, subunit and mRNA vaccines
O: Apply contraindications and precautions from the Green Book
O: Discuss vaccines effectively with patients
PRE: Healthcare-associated infection and infection control
H: Types of vaccine
- **Live attenuated**: weakened organisms, such as MMR, BCG, rotavirus and the nasal influenza vaccine; strong immunity, but generally avoided in significant immunosuppression and pregnancy.
- **Inactivated**: killed organisms, such as inactivated polio vaccine.
- **Subunit, toxoid and conjugate**: parts of organisms, such as tetanus toxoid, hepatitis B and pneumococcal conjugate vaccines.
- **mRNA** and **viral vector**: deliver genetic instructions for an antigen, as with COVID-19 vaccines.
D: nurs-vaccine-types
H: The UK schedule and the Green Book
P: The UK routine schedule, published by UKHSA in the **Green Book** (*Immunisation against Infectious Disease*), covers infancy (including the 6-in-1 vaccine, pneumococcal, rotavirus and MenB), the first year (MMR and boosters), preschool and adolescence (HPV, MenACWY, tetanus–diphtheria–polio), pregnancy (pertussis, influenza and RSV) and older adults (influenza, pneumococcal, shingles and RSV). Selective programmes cover groups such as healthcare workers (hepatitis B) and those with medical conditions.
D: bio-immune-response
H: Contraindications and precautions
- **True contraindications** are few: confirmed **anaphylaxis** to a previous dose or a vaccine component, and live vaccines in significant **immunosuppression** or pregnancy.
- **Minor illness** without fever is not a reason to delay.
- Egg allergy is not a contraindication to most influenza vaccines in the UK; follow current Green Book advice.
- Every vaccination setting must be prepared to manage anaphylaxis, with staff trained and adrenaline available.
D: med-vaccine-contra
H: Talking about vaccines
- Listen to concerns, acknowledge them and give clear, accurate information.
- Use a presumptive approach ("Your child is due their MMR today"), which increases uptake.
- Record the vaccine, batch and site, and report suspected adverse reactions through the MHRA Yellow Card scheme.
D: med-vaccine-talk
X: A child on immunosuppressants.
> A 4-year-old taking high-dose corticosteroids is due a preschool MMR booster.
> MMR is a live vaccine, so the Green Book advises deferring it while she is significantly immunosuppressed.
> Inactivated vaccines due at the same visit can still be given.
> Household contacts are encouraged to be fully vaccinated to protect her.
K: Vaccines may be live, inactivated, subunit or mRNA; the Green Book sets the UK schedule and the few true contraindications, chiefly anaphylaxis and live vaccines in immunosuppression, and clinicians support uptake by listening and giving clear information.
!: Delaying vaccination for a mild cold. Minor illness without fever is not a contraindication.
EV: established | Vaccination programmes have greatly reduced childhood mortality from infectious disease.
T: Live attenuated vaccine | A vaccine containing a weakened form of the organism
T: Green Book | UKHSA's guidance on immunisation against infectious disease
T: Yellow Card scheme | The MHRA system for reporting suspected adverse drug and vaccine reactions
SUM: Know the vaccine types.
SUM: Use the Green Book for schedules and contraindications.
SUM: Listen and inform to support uptake.
SRC: UK Health Security Agency, Immunisation against Infectious Disease (the Green Book) | guidance | 2024 | https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book
SRC: Opel D. J. et al., "The architecture of provider-parent vaccine discussions at health supervision visits", Pediatrics 132(6), 1037–1046 | primary | 2013
Q: Name a live attenuated vaccine. | MMR (also BCG, rotavirus or nasal influenza vaccine).
Q: How should suspected vaccine adverse reactions be reported in the UK? | Through the MHRA Yellow Card scheme.
M1#medicine-u08-07-q1@1: Which vaccine is live attenuated? | MMR | Tetanus toxoid | Hepatitis B | Inactivated polio | Applying the standard result: MMR contains weakened viruses.
M2#medicine-u08-07-q2@2: Which is a true contraindication to a vaccine? | Anaphylaxis to a previous dose | A mild cold without fever | A family history of allergies | Prematurity at birth | Confirmed anaphylaxis contraindicates further doses.
M3#medicine-u08-07-q3@3: A patient on chemotherapy is due a live vaccine. What is appropriate? | Defer the live vaccine and seek specialist advice | Give the live vaccine as scheduled, as usual | Give the inactivated version at a double dose | Give it during the week between chemo cycles | Live vaccines are avoided in significant immunosuppression.
MATCH1#medicine-u08-07-q4@1: Match each vaccine to its type. | MMR = Live attenuated ; Tetanus = Toxoid ; COVID-19 (Pfizer) = mRNA ; Pneumococcal conjugate = Conjugate subunit | Vaccine types differ in composition.
SA2#medicine-u08-07-q5@2,3: Describe how a clinician can address vaccine hesitancy. | The clinician should listen to concerns without dismissing them, acknowledge uncertainty, and give clear, accurate information about the disease and vaccine risks and benefits, using the Green Book. A presumptive, recommending approach improves uptake. Follow-up opportunities, written information and respect for autonomy maintain trust. | Listening ; Accurate information ; Presumptive approach ; Trust and follow-up

## Anaemia
LV: Clinical · Application
S: Anaemia is a reduced haemoglobin concentration, and its cause must always be sought. This lesson covers classification by red cell size, iron deficiency and its investigation, B12 and folate deficiency, and when to refer.
O: Classify anaemia by mean cell volume
O: Investigate iron deficiency anaemia, including the need to exclude GI malignancy
O: Recognise and manage B12 and folate deficiency
PRE: Vaccination and immunisation
H: Classification
- **Microcytic** (low MCV): iron deficiency (most common), thalassaemia trait, anaemia of chronic disease (sometimes).
- **Normocytic**: acute blood loss, anaemia of chronic disease, chronic kidney disease, bone marrow failure.
- **Macrocytic** (high MCV): B12 or folate deficiency, alcohol, liver disease, hypothyroidism, some medicines, myelodysplasia.
- Symptoms include fatigue, breathlessness and palpitations; signs include pallor and, in iron deficiency, koilonychia and angular stomatitis.
D: nurs-anaemia-causes
D: med-anaemia-mcv
H: Iron deficiency anaemia
P: A low **ferritin** confirms iron deficiency, though ferritin rises in inflammation. Causes are blood loss (menstrual, gastrointestinal), poor intake, malabsorption (such as coeliac disease) and increased demand, as in pregnancy. The British Society of Gastroenterology recommends testing all adults with iron deficiency anaemia for **coeliac disease** and, in men and postmenopausal women, investigating the upper and lower gastrointestinal tract, because of the risk of **cancer**; NICE NG12 sets referral criteria. Iron is replaced, and haemoglobin is rechecked to confirm a response.
D: med-iron-causes
H: B12 and folate deficiency
- **B12 deficiency**: caused by pernicious anaemia (autoimmune loss of intrinsic factor), dietary lack in vegans, gastric or ileal surgery, and medicines such as metformin. It can cause neurological problems, such as peripheral neuropathy and subacute combined degeneration of the cord.
- **Folate deficiency**: poor diet, alcohol, pregnancy, malabsorption and some medicines.
- With neurological symptoms, B12 treatment is urgent; seek haematology advice, and do not give folic acid alone if B12 deficiency is possible.
D: med-b12-folate
X: Investigating iron deficiency.
> A 68-year-old man has fatigue and a haemoglobin of 98 g/L with MCV 72 fL.
> Ferritin is low, confirming iron deficiency.
> He has no obvious bleeding, so coeliac serology is sent and he is referred on the suspected cancer pathway for gastroscopy and colonoscopy.
> Colonoscopy finds a caecal cancer, illustrating why unexplained iron deficiency must be investigated.
K: Classify anaemia by MCV; iron deficiency needs a cause, with coeliac testing and GI investigation in men and postmenopausal women; B12 and folate deficiency cause macrocytosis, and B12 deficiency with neurological signs needs urgent treatment.
!: Treating iron deficiency without looking for the cause. In older adults it may be the first sign of bowel cancer.
EV: established | Unexplained iron deficiency anaemia in older adults is associated with gastrointestinal malignancy.
T: Mean cell volume | The average size of red blood cells
T: Ferritin | A protein that reflects body iron stores
T: Pernicious anaemia | Autoimmune loss of intrinsic factor causing B12 deficiency
SUM: Classify by MCV.
SUM: Find the cause of iron deficiency.
SUM: Treat B12 deficiency urgently if neurological.
SRC: Snook J. et al., "British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults", Gut 70(11), 2030–2051 | guidance | 2021
SRC: Devalia V., Hamilton M. S. and Molloy A. M., "Guidelines for the diagnosis and treatment of cobalamin and folate disorders", British Journal of Haematology 166(4), 496–513 | guidance | 2014
SRC: NICE, Suspected cancer: recognition and referral (NG12) | guidance | 2015 | https://www.nice.org.uk/guidance/ng12
Q: Which test best confirms iron deficiency? | A low serum ferritin.
Q: Why should folic acid not be given alone when B12 deficiency is possible? | It can worsen or unmask neurological damage from B12 deficiency.
M1#medicine-u08-08-q1@1: Which anaemia is typically microcytic? | Iron deficiency anaemia | Pernicious anaemia | Folate deficiency anaemia | Anaemia from alcohol excess | Applying the standard result: Low iron produces small cells.
M2#medicine-u08-08-q2@2: Which cause of macrocytosis is autoimmune? | Pernicious anaemia | Excess alcohol intake | Hypothyroidism | Liver disease | Antibodies destroy intrinsic factor production.
NUM2#medicine-u08-08-q3@2: A patient's haemoglobin is 98 g/L. The lower limit of normal for an adult man is 130 g/L. By how many g/L is it below that limit? | 32 | 0 | g/L | 130 − 98 = 32 g/L below the lower limit.
M3#medicine-u08-08-q4@3: A postmenopausal woman has iron deficiency anaemia with no obvious cause. What is the next step? | Coeliac testing and GI investigation for possible cancer | Oral iron alone, with a blood count recheck in a month | A blood transfusion and discharge with dietary advice | A pelvic ultrasound only, looking for a gynae cause | Unexplained iron deficiency must be investigated.
SA2#medicine-u08-08-q5@2,3: Explain why the cause of iron deficiency anaemia must always be investigated. | Iron deficiency is a sign, not a diagnosis. In men and postmenopausal women it often results from gastrointestinal blood loss, which may be due to cancer, while coeliac disease causes malabsorption. Investigating with coeliac serology and endoscopy, following BSG and NICE guidance, can find treatable or serious disease that iron replacement alone would mask. | Sign not diagnosis ; GI blood loss and cancer ; Coeliac disease ; Guideline investigation

## Haemoglobinopathies: sickle cell disease and thalassaemia
LV: Clinical · Application
S: Inherited disorders of haemoglobin are common worldwide and in the UK. This lesson covers the genetics of sickle cell disease and thalassaemia, acute sickle complications, and NICE standards for painful crises.
O: Explain the inheritance and pathophysiology of sickle cell disease and thalassaemia
O: Recognise and manage acute complications of sickle cell disease
O: Describe screening and long-term care
PRE: Anaemia
H: Sickle cell disease
P: Sickle cell disease is an **autosomal recessive** condition caused by a variant in the β-globin gene producing haemoglobin S. When deoxygenated, HbS polymerises and red cells become rigid and sickle-shaped, blocking small vessels (**vaso-occlusion**) and breaking down early (**haemolysis**). Carriers (sickle cell trait) are usually well. The condition is most common in people of African and Caribbean heritage, and is screened for in pregnancy and at birth in England.
D: med-sickling
H: Acute complications
- **Painful crisis**: the commonest reason for admission. NICE (CG143) advises assessing pain and giving effective analgesia **within 30 minutes** of arrival, reassessing regularly.
- **Acute chest syndrome**: chest pain, fever, hypoxia and new infiltrates on chest X-ray; a leading cause of death, needing urgent senior and haematology review.
- **Stroke**, especially in children.
- **Splenic sequestration** and **aplastic crisis** (often after parvovirus B19), causing a sudden fall in haemoglobin.
- **Infection**: functional asplenia increases the risk of serious infection, so fever needs urgent assessment.
D: med-sickle-crises
H: Thalassaemia
- Reduced production of α- or β-globin chains, common in people of Mediterranean, South Asian, Middle Eastern and South-East Asian heritage.
- **Trait** causes a mild microcytic anaemia with normal ferritin, often mistaken for iron deficiency.
- **β-thalassaemia major** needs regular transfusions from early childhood, with iron chelation to prevent iron overload.
D: med-thal-vs-iron
H: Long-term care
- Specialist haemoglobinopathy services, vaccinations, and prophylactic antibiotics in childhood.
- Hydroxycarbamide reduces painful crises in many people with sickle cell disease; transcranial Doppler screening in children identifies stroke risk.
X: A painful crisis in the emergency department.
> A 22-year-old with sickle cell disease presents with severe limb and back pain.
> Analgesia is given within 30 minutes, following an individual care plan, with regular pain reassessment.
> She develops chest pain, fever and falling oxygen saturation the next day.
> A chest X-ray shows new shadowing: acute chest syndrome, prompting urgent haematology and critical care involvement.
K: Sickle cell disease and thalassaemia are inherited haemoglobin disorders; sickle crises need effective analgesia within 30 minutes, and acute chest syndrome, stroke, sequestration and infection are emergencies needing urgent specialist care.
!: Doubting the severity of a sickle cell patient's pain. Pain is often severe and must be treated promptly as NICE advises.
EV: established | Acute chest syndrome is a major cause of death in sickle cell disease.
EV: established | Delays to analgesia for sickle cell crises are a recognised quality concern in UK hospitals.
T: Vaso-occlusion | Blockage of small vessels by sickled cells
T: Acute chest syndrome | A sickle cell complication with chest symptoms and new lung infiltrates
T: Thalassaemia trait | A carrier state causing mild microcytosis
SUM: Recessive haemoglobin disorders.
SUM: Analgesia within 30 minutes for crises.
SUM: Acute chest syndrome is an emergency.
SRC: NICE, Sickle cell disease: managing acute painful episodes in hospital (CG143) | guidance | 2012 | https://www.nice.org.uk/guidance/cg143
SRC: Sickle Cell Society, Standards for the Clinical Care of Adults with Sickle Cell Disease in the UK, 2nd edition | guidance | 2018
Q: Within what time does NICE advise analgesia for a sickle cell painful crisis? | Within 30 minutes of arrival.
Q: How does thalassaemia trait differ from iron deficiency on blood tests? | Both are microcytic, but ferritin is normal in thalassaemia trait.
M1#medicine-u08-09-q1@1: How is sickle cell disease inherited? | Autosomal recessive | Autosomal dominant | X-linked recessive | Mitochondrial | Applying the standard result: Two altered genes are needed.
M2#medicine-u08-09-q2@2: Which complication combines chest pain, fever, hypoxia and new chest X-ray shadowing? | Acute chest syndrome | Splenic sequestration | Aplastic crisis | Avascular necrosis | Applying the standard result: It is a sickle emergency.
M3#medicine-u08-09-q3@3: A patient has a microcytic anaemia with normal ferritin and Mediterranean heritage. What should be considered? | Thalassaemia trait | Iron deficiency | Pernicious anaemia | Folate deficiency | Normal ferritin with microcytosis suggests trait.
TF1#medicine-u08-09-q4@1: People with sickle cell disease have an increased risk of serious infection. | true | Functional asplenia increases susceptibility to encapsulated bacteria.
SA2#medicine-u08-09-q5@2,3: Describe the emergency management priorities in a patient with sickle cell disease. | Pain should be assessed and treated with effective analgesia within 30 minutes, following any individual care plan, with regular reassessment. Clinicians should watch for complications: acute chest syndrome, stroke, splenic sequestration, aplastic crisis and infection, any of which needs urgent haematology and senior review, with oxygen, fluids and antibiotics as appropriate. | Rapid analgesia ; Reassessment ; Complication recognition ; Specialist escalation

## Haemostasis and bleeding disorders
LV: Clinical · Application
S: Normal haemostasis balances bleeding and clotting. This lesson explains primary and secondary haemostasis, interpretation of clotting tests, and common bleeding disorders including von Willebrand disease, haemophilia, immune thrombocytopenia and DIC.
O: Describe primary and secondary haemostasis
O: Interpret platelet count, PT and APTT patterns
O: Recognise common inherited and acquired bleeding disorders
PRE: Haemoglobinopathies: sickle cell disease and thalassaemia
H: Normal haemostasis
P: **Primary haemostasis** forms a platelet plug: platelets adhere to exposed collagen via **von Willebrand factor** and aggregate. **Secondary haemostasis** forms a stable fibrin clot through the coagulation cascade. Platelet problems tend to cause mucosal bleeding, easy bruising and petechiae; clotting factor problems tend to cause deep bleeding into joints and muscles, and delayed bleeding after surgery.
D: med-bleeding-pattern
H: Clotting tests
- **Prothrombin time (PT)**: tests the extrinsic pathway; prolonged with warfarin, liver disease and vitamin K deficiency.
- **Activated partial thromboplastin time (APTT)**: tests the intrinsic pathway; prolonged in haemophilia A and B and with heparin.
- **Platelet count**: low in immune thrombocytopenia, marrow failure and DIC.
- **Fibrinogen and D-dimer**: low fibrinogen and high D-dimer support DIC.
D: med-clotting-tests
H: Bleeding disorders
- **Von Willebrand disease**: the commonest inherited bleeding disorder, causing heavy menstrual bleeding and nosebleeds.
- **Haemophilia A** (factor VIII) and **B** (factor IX): X-linked recessive, so mostly affecting males, with joint bleeds; managed in haemophilia centres.
- **Immune thrombocytopenia (ITP)**: autoimmune platelet destruction, causing petechiae; often after a viral illness in children.
- **Disseminated intravascular coagulation (DIC)**: widespread activation of clotting in sepsis, trauma or obstetric emergencies, consuming platelets and factors, causing both bleeding and clotting; treat the cause and seek urgent haematology advice.
- Red flags needing same-day assessment: unexplained petechiae, especially with fever or in a child, and bleeding with a very low platelet count.
X: Interpreting clotting results.
> A 6-year-old boy has a swollen, painful knee after a minor fall, and a family history of a bleeding disorder in his mother's brother.
> Platelets and PT are normal, but the APTT is prolonged.
> Factor VIII is low, consistent with haemophilia A.
> He is referred urgently to a haemophilia centre for factor replacement and long-term care.
K: Primary haemostasis forms a platelet plug and secondary haemostasis a fibrin clot; patterns of platelet count, PT and APTT point to causes, and key disorders include von Willebrand disease, haemophilia, ITP and DIC, with unexplained petechiae needing urgent assessment.
!: Reassuring a child with unexplained petechiae and fever. This may be meningococcal sepsis or leukaemia and needs immediate assessment.
EV: established | Von Willebrand disease is the most common inherited bleeding disorder.
T: Primary haemostasis | Formation of a platelet plug
T: APTT | A clotting test of the intrinsic pathway
T: Disseminated intravascular coagulation | Widespread clotting activation causing consumption of clotting factors and platelets
SUM: Platelets then fibrin.
SUM: PT and APTT patterns point to causes.
SUM: Petechiae with fever is an emergency.
SRC: Hoffbrand A. V. and Steensma D. P., Hoffbrand's Essential Haematology, 8th edition, Wiley-Blackwell | secondary | 2019
SRC: Provan D. et al., "Updated international consensus report on the investigation and management of primary immune thrombocytopenia", Blood Advances 3(22), 3780–3817 | guidance | 2019
Q: What type of bleeding suggests a platelet disorder? | Mucosal bleeding, easy bruising and petechiae.
Q: Which clotting test is prolonged in haemophilia? | The APTT.
M1#medicine-u08-10-q1@1: What is the commonest inherited bleeding disorder? | Von Willebrand disease | Haemophilia A | Haemophilia B | Glanzmann thrombasthenia | Applying the standard result: Von Willebrand disease is most common.
M2#medicine-u08-10-q2@2: How are haemophilia A and B inherited? | X-linked recessive | Autosomal dominant | Autosomal recessive | Mitochondrial | Applying the standard result: They mostly affect males.
M3#medicine-u08-10-q3@3: A septic patient bleeds from cannula sites, with low platelets, low fibrinogen and high D-dimer. What is most likely? | Disseminated intravascular coagulation | Immune thrombocytopenic purpura | Thrombotic thrombocytopenic purpura | Heparin-induced thrombocytopenia | Consumption of factors and platelets in sepsis.
MATCH2#medicine-u08-10-q4@2: Match each result pattern to a likely cause. | Prolonged PT only = Warfarin or vitamin K deficiency ; Prolonged APTT only = Haemophilia ; Low platelets only = Immune thrombocytopenia ; Low platelets, prolonged PT and APTT, low fibrinogen = DIC | Patterns localise the defect.
SA2#medicine-u08-10-q5@2,3: Explain how the pattern of bleeding helps distinguish platelet from coagulation factor disorders. | Platelet disorders impair primary haemostasis, so bleeding occurs immediately from small vessels, giving petechiae, bruising, nosebleeds and heavy periods. Coagulation factor disorders impair the fibrin clot, so bleeding is deeper, into joints and muscles, and may be delayed after injury or surgery. Clotting tests then confirm the defect. | Platelet bleeding ; Factor bleeding ; Timing ; Confirming tests

## Anticoagulation
LV: Clinical · Application
S: Anticoagulants prevent stroke and treat venous thromboembolism but carry a risk of bleeding. This lesson covers indications, assessing stroke and bleeding risk in atrial fibrillation, warfarin and DOACs, and the management of bleeding.
O: Identify the main indications for anticoagulation
O: Apply CHA2DS2-VASc and ORBIT in atrial fibrillation as NICE advises
O: Recognise and escalate bleeding in anticoagulated patients
PRE: Haemostasis and bleeding disorders
H: Indications
- **Atrial fibrillation**: to prevent cardioembolic stroke.
- **Venous thromboembolism**: deep vein thrombosis and pulmonary embolism, usually for at least three months, then reviewed; NICE NG158 guides duration.
- **Mechanical heart valves**: warfarin is required; DOACs are not suitable.
- **Prophylaxis** for hospital inpatients at risk of VTE, after risk assessment.
H: Risk assessment in atrial fibrillation
P: NICE (NG196) recommends **CHA2DS2-VASc** to estimate stroke risk: Congestive heart failure (1), Hypertension (1), Age 75 or over (2), Diabetes (1), previous Stroke, TIA or thromboembolism (2), Vascular disease (1), Age 65–74 (1) and Sex category female (1). Anticoagulation is offered to people with a score of 2 or more, and considered in men with a score of 1. **ORBIT** is used to assess bleeding risk, so that modifiable risks, such as uncontrolled hypertension or concurrent antiplatelets, can be addressed; a high bleeding score is not on its own a reason to withhold anticoagulation.
D: med-cha2ds2vasc
H: Medicines and monitoring
- **Direct oral anticoagulants (DOACs)**, such as apixaban, rivaroxaban, edoxaban and dabigatran, are first line for most people with AF or VTE; doses depend on indication and kidney function.
- **Warfarin**, a vitamin K antagonist, needs INR monitoring, usually with a target of 2.5 (range 2–3), and has many drug and food interactions.
- Review kidney function, weight, interactions and adherence regularly.
D: med-inr-range
D: nurs-anticoagulant-types
D: med-doac-warfarin
H: Bleeding and escalation
- **Major bleeding** (such as gastrointestinal haemorrhage or intracranial bleeding): stop the anticoagulant, resuscitate, seek urgent senior and haematology advice; specific reversal agents exist for warfarin and for each DOAC class.
- **Head injury** in an anticoagulated patient needs CT imaging promptly, following NICE head injury guidance, even if they seem well.
- Patients should carry an anticoagulant alert card and know to seek urgent help for black stools, vomiting blood or severe headache.
D: med-anticoag-bleed
X: Calculating CHA2DS2-VASc.
> A 76-year-old woman with hypertension has newly diagnosed atrial fibrillation.
> Age 75 or over scores 2, female sex 1 and hypertension 1: CHA2DS2-VASc is 4.
> Her ORBIT score is low, and her kidney function is normal.
> Following NG196, a DOAC is offered after discussing benefits and risks.
K: Anticoagulants prevent stroke in AF and treat VTE; NICE recommends CHA2DS2-VASc for stroke risk and ORBIT for bleeding risk, DOACs are first line for most, warfarin needs INR monitoring, and major bleeding or head injury needs urgent escalation.
!: Withholding anticoagulation because of a fall risk alone. The stroke benefit usually outweighs the bleeding risk; address modifiable factors instead.
EV: established | Anticoagulation reduces the risk of stroke in atrial fibrillation by about two-thirds.
T: CHA2DS2-VASc | A score estimating stroke risk in atrial fibrillation
T: INR | International normalised ratio, a measure of warfarin effect
T: DOAC | Direct oral anticoagulant
SUM: Score stroke and bleeding risk.
SUM: DOACs first line for most.
SUM: Escalate bleeding and head injury.
SRC: NICE, Atrial fibrillation: diagnosis and management (NG196) | guidance | 2021 | https://www.nice.org.uk/guidance/ng196
SRC: NICE, Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158) | guidance | 2020 | https://www.nice.org.uk/guidance/ng158
SRC: Hart R. G., Pearce L. A. and Aguilar M. I., "Meta-analysis: antithrombotic therapy to prevent stroke in patients who have nonvalvular atrial fibrillation", Annals of Internal Medicine 146(12), 857–867 | primary | 2007
Q: Which bleeding risk score does NICE recommend in atrial fibrillation? | The ORBIT score.
Q: Why are DOACs unsuitable for mechanical heart valves? | They are less effective and less safe than warfarin in this setting.
M1#medicine-u08-11-q1@1: What does CHA2DS2-VASc estimate? | Stroke risk in atrial fibrillation | Bleeding risk on anticoagulation | Risk of recurrence after a first DVT | Probability of a pulmonary embolism | Applying the standard result: It guides anticoagulation in AF.
M2#medicine-u08-11-q2@2: Which anticoagulant requires INR monitoring? | Warfarin | Apixaban | Rivaroxaban | Edoxaban | Applying the standard result: Warfarin's effect varies widely.
NUM2#medicine-u08-11-q3@2: A 68-year-old man has AF, hypertension and diabetes. What is his CHA2DS2-VASc score? | 3 | 0 | points | Age 65–74 scores 1, hypertension 1 and diabetes 1, giving 3.
M3#medicine-u08-11-q4@3: A patient on a DOAC falls and hits his head but feels well. What is needed? | Prompt CT imaging following head injury guidance | Reassurance and discharge, since he feels well | Stopping the DOAC and reviewing in a week | Observation at home overnight by a relative | Anticoagulation raises the risk of intracranial bleeding.
SA2#medicine-u08-11-q5@2,3: Explain how the decision to anticoagulate a patient with atrial fibrillation is made. | Stroke risk is estimated with CHA2DS2-VASc, and anticoagulation is offered at a score of 2 or more, or considered at 1 in men. Bleeding risk is assessed with ORBIT to identify modifiable factors rather than to deny treatment. The decision is shared with the patient, considering kidney function, interactions and preferences, usually choosing a DOAC with regular review. | CHA2DS2-VASc ; ORBIT ; Shared decision ; DOAC and review

## Blood transfusion
LV: Clinical · Application
S: Blood transfusion can save lives but carries risks, and many transfusions are avoidable. This lesson covers NICE thresholds, safe administration, consent, transfusion reactions and alternatives.
O: Apply restrictive transfusion thresholds from NICE NG24
O: Describe the steps of safe transfusion
O: Recognise and respond to transfusion reactions
PRE: Anticoagulation
H: When to transfuse
P: NICE guidance (NG24) recommends a **restrictive threshold**: consider red cell transfusion at a haemoglobin of **70 g/L**, aiming for 70–90 g/L afterwards, in most patients without major bleeding; use a higher threshold of 80 g/L in acute coronary syndrome. In stable patients, transfuse **one unit** at a time and reassess. Treat the cause of anaemia, such as iron deficiency, where possible, and use **tranexamic acid** in surgery with expected moderate blood loss. In major haemorrhage, follow the local major haemorrhage protocol.
D: med-transfusion-threshold
H: Safe administration
- **Consent**: explain the reasons, risks, benefits and alternatives, and record it.
- **Positive patient identification** at sampling and at the bedside: full name, date of birth and hospital number, checked against the wristband and the blood component.
- Observe the patient before, 15 minutes after starting, and at the end of each unit, and more often if unwell.
- Wrong blood incidents, most often from identification errors, are reported to the UK haemovigilance scheme, **SHOT**.
D: nurs-transfusion-steps
H: Reactions
- **Acute haemolytic reaction** (ABO incompatibility): fever, loin pain, hypotension and dark urine, often early. **Stop the transfusion immediately**, keep the line open, call for senior help and inform the laboratory.
- **Anaphylaxis**: stop, call for help and follow the anaphylaxis algorithm.
- **Transfusion-associated circulatory overload (TACO)**: breathlessness and hypertension, especially in older people or those with heart failure.
- **Transfusion-related acute lung injury (TRALI)**: acute hypoxia within six hours.
- **Febrile non-haemolytic reactions** are common and usually mild, but serious causes must be excluded.
D: nurs-transfusion-reaction
D: med-transfusion-reactions
X: A reaction on the ward.
> Ten minutes into a unit of red cells, a patient develops fever, rigors, back pain and falling blood pressure.
> The nurse stops the transfusion, calls the doctor and checks the identification details.
> The patient's wristband shows a different hospital number from the unit's label: a wrong blood error.
> The patient is resuscitated, the laboratory and haematology are informed, and the incident is reported to SHOT.
K: NICE recommends restrictive thresholds (usually 70 g/L), single-unit transfusion and treating the cause; safe transfusion depends on consent, positive identification and observation, and suspected reactions mean stopping the transfusion and seeking urgent help.
!: Transfusing two units by default in a stable patient. Give one unit and reassess.
EV: established | Restrictive transfusion thresholds are as safe as liberal thresholds for most patients.
EV: established | Identification errors are the commonest cause of wrong blood transfusions.
T: Restrictive threshold | Transfusing only below a lower haemoglobin level
T: TACO | Transfusion-associated circulatory overload
T: SHOT | Serious Hazards of Transfusion, the UK haemovigilance scheme
SUM: Transfuse at 70 g/L for most.
SUM: Identify positively every time.
SUM: Stop and escalate if a reaction occurs.
SRC: NICE, Blood transfusion (NG24) | guidance | 2015 | https://www.nice.org.uk/guidance/ng24
SRC: Serious Hazards of Transfusion (SHOT), Annual SHOT Report | data | 2023
Q: What red cell transfusion threshold does NICE recommend for most patients without major bleeding? | 70 g/L.
Q: What should be done first if an acute transfusion reaction is suspected? | Stop the transfusion and call for urgent help.
M1#medicine-u08-12-q1@1: What is the most common cause of wrong blood transfusions? | Patient identification errors | Faulty blood bags | Laboratory equipment failures | Allergy to plastic tubing | Identification checks prevent most errors.
M2#medicine-u08-12-q2@2: In acute coronary syndrome, what threshold does NICE suggest? | 80 g/L | 70 g/L | 60 g/L | 100 g/L | Applying the standard result: A higher threshold is used in ACS.
M3#medicine-u08-12-q3@3: An older patient with heart failure becomes breathless and hypertensive during a transfusion. What is likely? | Transfusion-associated circulatory overload | Febrile non-haemolytic transfusion reaction | Transfusion-related acute lung injury (TRALI) | Acute haemolytic reaction from ABO mismatch | Applying the standard result: Fluid overload causes TACO.
SEQ1#medicine-u08-12-q4@2: Order the steps for giving a unit of blood. | Obtain and record consent ; Check positive patient identification ; Record baseline observations ; Start the transfusion ; Observe at 15 minutes and at the end | Safety checks come before the transfusion starts.
SA2#medicine-u08-12-q5@2,3: Explain how transfusion errors and harms can be prevented. | Use transfusion only when indicated, following restrictive NICE thresholds and single-unit dosing, and treat underlying causes. Obtain consent and use positive patient identification at sampling and at the bedside. Observe patients closely to detect reactions early, stop immediately if one occurs, and report incidents to SHOT so lessons are learned. | Appropriate use ; Identification ; Observation ; Reporting

## Leukaemia
LV: Clinical · Application
S: Leukaemias are cancers of blood-forming cells. This lesson compares the four main types, describes the features of bone marrow failure, and sets out NICE NG12 criteria for urgent testing and referral.
O: Distinguish acute and chronic, myeloid and lymphoid leukaemias
O: Recognise features of bone marrow failure
O: Apply NICE NG12 criteria for urgent blood tests and referral
PRE: Blood transfusion
H: The four main types
- **Acute lymphoblastic leukaemia (ALL)**: the commonest childhood cancer, peaking at ages 2–5.
- **Acute myeloid leukaemia (AML)**: mostly in older adults; may show Auer rods on the blood film.
- **Chronic myeloid leukaemia (CML)**: defined by the **Philadelphia chromosome**, t(9;22), producing the BCR-ABL1 fusion gene; treated with oral tyrosine kinase inhibitors, transforming survival.
- **Chronic lymphocytic leukaemia (CLL)**: the commonest leukaemia in Western adults, often found incidentally as a raised lymphocyte count; many people need monitoring only at first.
D: med-leukaemia-grid
H: Bone marrow failure
P: In acute leukaemia, immature blast cells crowd out normal marrow, causing **anaemia** (fatigue, pallor, breathlessness), **neutropenia** (recurrent or severe infections) and **thrombocytopenia** (bruising, petechiae, bleeding gums). Other features include bone pain, lymphadenopathy and hepatosplenomegaly. Acute leukaemia can progress rapidly, so suspected cases need same-day discussion with haematology.
D: med-marrow-failure
H: NICE NG12 criteria
- Offer a **very urgent full blood count** (within 48 hours) to children and young people with unexplained pallor, persistent fatigue, fever, persistent infections, generalised lymphadenopathy, bone pain, bruising or bleeding.
- **Refer immediately** children and young people with unexplained petechiae or hepatosplenomegaly.
- In adults, consider a full blood count for similar unexplained symptoms.
- A blood film showing blasts needs immediate haematology contact.
D: med-white-cells
X: A child with bruising.
> A 4-year-old has been pale and tired for three weeks, with new bruises and petechiae.
> Examination finds hepatosplenomegaly.
> Following NG12, she is referred immediately for specialist assessment.
> The blood count shows anaemia, thrombocytopenia and circulating blasts: acute lymphoblastic leukaemia, now with high cure rates in children.
K: Leukaemias are acute or chronic and myeloid or lymphoid; acute leukaemia causes bone marrow failure and needs urgent assessment, and NICE NG12 sets very urgent blood count and immediate referral criteria, especially for children.
!: Attributing a child's bruising and pallor to minor illness without a blood count. Unexplained petechiae need immediate assessment.
EV: established | Tyrosine kinase inhibitors have transformed survival in chronic myeloid leukaemia.
EV: established | Most children with acute lymphoblastic leukaemia are now cured with modern treatment.
T: Blast cell | An immature white blood cell, increased in acute leukaemia
T: Philadelphia chromosome | The t(9;22) translocation characteristic of CML
T: Bone marrow failure | Inadequate production of normal blood cells
SUM: Four main types.
SUM: Marrow failure: anaemia, infection, bleeding.
SUM: NG12: urgent blood count and referral.
SRC: NICE, Suspected cancer: recognition and referral (NG12) | guidance | 2015 | https://www.nice.org.uk/guidance/ng12
SRC: Hoffbrand A. V. and Steensma D. P., Hoffbrand's Essential Haematology, 8th edition, Wiley-Blackwell | secondary | 2019
Q: What is the commonest childhood cancer? | Acute lymphoblastic leukaemia.
Q: Which genetic abnormality defines CML? | The Philadelphia chromosome, t(9;22), producing BCR-ABL1.
M1#medicine-u08-13-q1@1: Which leukaemia is most common in Western adults? | Chronic lymphocytic leukaemia | Acute lymphoblastic leukaemia | Acute myeloid leukaemia | Chronic myeloid leukaemia | Applying the standard result: CLL is often found incidentally.
M2#medicine-u08-13-q2@2: Why does acute leukaemia cause recurrent infections? | Blasts crowd out normal neutrophil production | Blasts make excess antibodies that are faulty | Leukaemic cells release toxins that kill bacteria | Leukaemic cells destroy circulating lymphocytes | Applying the standard result: Neutropenia follows marrow failure.
M3#medicine-u08-13-q3@3: A child has unexplained petechiae and hepatosplenomegaly. What does NICE NG12 advise? | Immediate specialist referral | A blood test within two weeks | Watchful waiting for a month | Reassurance and review if worse | These features need immediate assessment.
MATCH1#medicine-u08-13-q4@2: Match each leukaemia to a key feature. | ALL = Commonest childhood cancer ; AML = Auer rods in older adults ; CML = Philadelphia chromosome ; CLL = Incidental lymphocytosis | Each type has characteristic features.
SA2#medicine-u08-13-q5@2,3: Explain the clinical features of acute leukaemia in terms of bone marrow failure. | Leukaemic blasts fill the marrow and suppress normal blood cell production. Fewer red cells cause anaemia, with fatigue, pallor and breathlessness; fewer neutrophils cause frequent or severe infections; and fewer platelets cause bruising, petechiae and bleeding. Infiltration can also cause bone pain, lymphadenopathy and hepatosplenomegaly. | Marrow infiltration ; Anaemia ; Neutropenia ; Thrombocytopenia

## Lymphoma
LV: Clinical · Application
S: Lymphomas are cancers of lymphocytes, usually presenting with enlarged lymph nodes. This lesson compares Hodgkin and non-Hodgkin lymphoma, describes B symptoms, diagnosis and staging, and when to refer.
O: Distinguish Hodgkin from non-Hodgkin lymphoma
O: Recognise B symptoms and features needing referral
O: Describe diagnosis and staging
PRE: Leukaemia
H: Types
- **Hodgkin lymphoma**: characterised by **Reed–Sternberg cells**; peaks in young adults and again in older age; associated with Epstein–Barr virus; usually spreads in an orderly way between node groups; highly curable.
- **Non-Hodgkin lymphoma (NHL)**: a diverse group, mostly of B-cell origin.
- **Diffuse large B-cell lymphoma**: the commonest aggressive NHL, growing quickly but often curable.
- **Follicular lymphoma**: the commonest indolent NHL, slow-growing, sometimes managed by "watch and wait".
D: med-lymphoma-types
H: Presentation
P: The usual presentation is **painless, persistent lymphadenopathy**, often in the neck, armpit or groin. **B symptoms** are fever over 38 °C, drenching night sweats and unexplained weight loss of more than 10% in six months; they indicate more active disease. Other features include itch, fatigue and, rarely in Hodgkin lymphoma, node pain after alcohol. Mediastinal masses can cause breathlessness or superior vena cava obstruction. NICE NG12 advises considering a suspected cancer referral for adults and children with unexplained lymphadenopathy, taking into account associated symptoms such as fever, night sweats and weight loss.
D: nurs-lymph-pathway
H: Diagnosis and staging
- **Excision or core biopsy** of a lymph node is needed for diagnosis; fine-needle aspiration is not enough to classify lymphoma.
- **PET-CT** is used for staging and assessing response.
- The **Lugano classification** (based on Ann Arbor) stages disease from I (one node region) to IV (widespread extranodal disease), with "A" or "B" for symptoms.
- Treatment, planned by a haematology MDT, includes chemotherapy, immunotherapy (such as anti-CD20 antibodies) and radiotherapy.
D: med-lymphoma-stage
X: A young adult with a neck lump.
> A 24-year-old has a painless neck lump for six weeks, with night sweats and itch.
> Examination finds rubbery cervical and supraclavicular nodes.
> She is referred on the suspected cancer pathway; an excision biopsy shows Reed–Sternberg cells.
> PET-CT shows nodes above and below the diaphragm: stage III B Hodgkin lymphoma, treated with curative intent.
K: Lymphomas are Hodgkin or non-Hodgkin and usually present with painless persistent lymphadenopathy, sometimes with B symptoms; diagnosis needs excision or core biopsy, staging uses PET-CT and Lugano, and NICE NG12 guides referral.
!: Accepting fine-needle aspiration as diagnostic for lymphoma. A core or excision biopsy is needed to classify it.
EV: established | Most patients with Hodgkin lymphoma are cured with modern treatment.
T: Reed–Sternberg cell | A large abnormal cell characteristic of Hodgkin lymphoma
T: B symptoms | Fever, drenching night sweats and significant weight loss
T: Indolent lymphoma | A slow-growing lymphoma
SUM: Hodgkin and non-Hodgkin types.
SUM: Painless nodes, sometimes B symptoms.
SUM: Biopsy, PET-CT and Lugano staging.
SRC: Cheson B. D. et al., "Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification", Journal of Clinical Oncology 32(27), 3059–3067 | standard | 2014
SRC: NICE, Non-Hodgkin's lymphoma: diagnosis and management (NG52) | guidance | 2016 | https://www.nice.org.uk/guidance/ng52
Q: What are B symptoms? | Fever over 38 °C, drenching night sweats and weight loss of more than 10% in six months.
Q: What biopsy is needed to diagnose lymphoma? | An excision or core biopsy of a lymph node.
M1#medicine-u08-14-q1@1: Which cell is characteristic of Hodgkin lymphoma? | Reed–Sternberg cell | Auer rod in a blast | Smudge cell on film | Starry-sky macrophage | Applying the standard result: It defines Hodgkin lymphoma.
M2#medicine-u08-14-q2@2: Which is the commonest aggressive non-Hodgkin lymphoma? | Diffuse large B-cell lymphoma | Follicular lymphoma (grade 1) | Burkitt lymphoma in adults | Small lymphocytic lymphoma | Applying the standard result: DLBCL is most common.
M3#medicine-u08-14-q3@3: A man has painless enlarged nodes in the neck and groin, with weight loss. What is the next step? | Suspected cancer referral for biopsy | Reassurance and review in a year | A course of antibiotics only | Fine-needle aspiration alone | Persistent unexplained nodes need investigation.
TF1#medicine-u08-14-q4@1: B symptoms include drenching night sweats. | true | Fever, night sweats and weight loss are B symptoms.
SA2#medicine-u08-14-q5@2,3: Compare Hodgkin and non-Hodgkin lymphoma. | Hodgkin lymphoma has Reed–Sternberg cells, affects young adults and older people, is linked to EBV, spreads predictably between node groups and is highly curable. Non-Hodgkin lymphoma is a diverse group, mostly B-cell, including aggressive types like DLBCL and indolent ones like follicular lymphoma. Both present with lymphadenopathy and need biopsy and staging. | Hodgkin features ; NHL diversity ; Aggressive versus indolent ; Shared diagnosis

## Myeloma
LV: Clinical · Application
S: Myeloma is a cancer of plasma cells in the bone marrow, often diagnosed late because its symptoms are non-specific. This lesson covers its features, investigation following NICE NG35, MGUS and emergencies.
O: Describe the clinical features of myeloma (CRAB)
O: Request appropriate investigations as NICE advises
O: Recognise MGUS and myeloma emergencies
PRE: Lymphoma
H: What is myeloma?
P: Myeloma is a cancer of **plasma cells**, which normally make antibodies. Malignant plasma cells multiply in the bone marrow and usually produce a single abnormal antibody, the **paraprotein**, or free light chains. It mainly affects older adults, is more common in men and is about twice as common in people of Black African and Caribbean heritage. Symptoms are often vague, such as back pain and tiredness, so diagnosis is frequently delayed.
H: CRAB features
- **C**alcium raised: thirst, confusion, constipation and vomiting.
- **R**enal impairment: from light chains and hypercalcaemia.
- **A**naemia: fatigue and breathlessness.
- **B**one disease: lytic lesions, pain and fractures, often in the spine.
- Recurrent infections are also common because normal antibodies are reduced.
D: med-calcium-highlow
D: med-crab
H: Investigation and MGUS
- NICE NG35 recommends **serum protein electrophoresis** and a **serum free light chain assay** when myeloma is suspected, alongside full blood count, calcium, kidney function and imaging.
- Bone marrow biopsy and whole-body imaging confirm and stage the disease.
- **MGUS** (monoclonal gammopathy of undetermined significance) is a small paraprotein without CRAB features; it progresses to myeloma or a related disorder at about 1% per year, so it is monitored.
D: med-mgus
H: Emergencies
- **Hypercalcaemia**, **acute kidney injury**, **spinal cord compression** from vertebral collapse, and **hyperviscosity** need urgent assessment.
- New back pain with neurological symptoms in someone with myeloma is an emergency requiring immediate referral.
X: Back pain in an older man.
> A 70-year-old man has back pain, tiredness and recurrent chest infections.
> Bloods show anaemia, raised calcium and raised creatinine.
> Following NG35, serum protein electrophoresis and free light chains are sent: a paraprotein is present.
> He is referred urgently to haematology, and imaging shows lytic lesions, confirming myeloma.
K: Myeloma is a plasma cell cancer causing CRAB features and infections; NICE NG35 recommends serum protein electrophoresis and free light chains when it is suspected, MGUS needs monitoring, and hypercalcaemia, kidney injury and cord compression are emergencies.
!: Attributing persistent back pain with anaemia in an older person to simple mechanical causes. Consider myeloma and test.
EV: established | Myeloma is often diagnosed late, after several consultations.
EV: established | MGUS progresses to myeloma or related disorders at about 1% per year.
T: Paraprotein | A single abnormal antibody made by a clone of plasma cells
T: MGUS | Monoclonal gammopathy of undetermined significance
T: Lytic lesion | An area of bone destroyed by myeloma
SUM: Plasma cell cancer with CRAB.
SUM: Electrophoresis and free light chains.
SUM: Watch for emergencies.
SRC: NICE, Myeloma: diagnosis and management (NG35) | guidance | 2016 | https://www.nice.org.uk/guidance/ng35
SRC: Kyle R. A. et al., "A long-term study of prognosis in monoclonal gammopathy of undetermined significance", New England Journal of Medicine 346(8), 564–569 | primary | 2002
Q: What does CRAB stand for in myeloma? | Calcium raised, Renal impairment, Anaemia and Bone disease.
Q: What tests does NICE recommend when myeloma is suspected? | Serum protein electrophoresis and a serum free light chain assay.
M1#medicine-u08-15-q1@1: Myeloma is a cancer of which cells? | Plasma cells | T lymphocytes | Red blood cells | Platelets | Applying the standard result: Plasma cells make antibodies.
M2#medicine-u08-15-q2@2: Which feature is part of CRAB? | Raised calcium | Low potassium | High platelets | Enlarged thyroid | Applying the standard result: Hypercalcaemia is common.
NUM2#medicine-u08-15-q3@2: MGUS progresses at about 1% per year. Approximately what percentage would be expected to progress over 10 years, ignoring other factors? | 10 | 1 | % | About 1% per year for 10 years gives roughly 10%.
M3#medicine-u08-15-q4@3: A patient with myeloma develops new back pain and leg weakness. What is the priority? | Emergency referral for possible cord compression | Physiotherapy referral for back pain next month | An increase in regular analgesia, reviewing later | Review at the next routine haematology clinic | Neurological signs need immediate assessment.
SA2#medicine-u08-15-q5@2,3: Explain why myeloma is often diagnosed late and how this can be improved. | Its symptoms, such as back pain, fatigue and infections, are common and non-specific, and patients are often older with other conditions. Considering myeloma in persistent bone pain with anaemia, hypercalcaemia or kidney impairment, and testing with serum protein electrophoresis and free light chains as NICE recommends, can shorten the time to diagnosis. | Non-specific symptoms ; Older patients ; Red flag combinations ; Appropriate tests

## Myeloproliferative neoplasms
LV: Clinical · Application
S: Myeloproliferative neoplasms are chronic blood cancers in which the marrow makes too many blood cells. This lesson covers polycythaemia vera, essential thrombocythaemia and myelofibrosis, their genetics, thrombotic risk and management.
O: Describe the main myeloproliferative neoplasms
O: Distinguish primary from secondary causes of a raised haemoglobin or platelet count
O: Explain management principles, including thrombosis prevention
PRE: Myeloma
H: The main types
- **Polycythaemia vera (PV)**: raised red cell mass; over 95% have the **JAK2 V617F** mutation. Features include headache, itch after a warm bath (aquagenic pruritus), facial plethora, splenomegaly and thrombosis.
- **Essential thrombocythaemia (ET)**: raised platelets; driven by JAK2, CALR or MPL mutations; risk of both clotting and bleeding.
- **Primary myelofibrosis**: marrow scarring, leading to anaemia, a very large spleen, teardrop red cells and symptoms such as fatigue, sweats and weight loss.
- **Chronic myeloid leukaemia**, with BCR-ABL1, is also classed as a myeloproliferative neoplasm.
D: med-mpn-types
H: Primary or secondary?
P: A raised haemoglobin or platelet count is more often **secondary** than due to an MPN. Secondary erythrocytosis can result from smoking, chronic hypoxia (as in COPD or sleep apnoea), high altitude, testosterone use, or erythropoietin-secreting tumours such as renal cancer. A raised platelet count is often **reactive**, due to iron deficiency, infection, inflammation, bleeding or cancer. Testing for JAK2, CALR and MPL mutations, alongside iron studies and clinical assessment, helps distinguish them, and persistent unexplained results need haematology referral.
D: med-high-hb
H: Management
- **PV**: venesection to keep the haematocrit below 0.45, as British Society for Haematology guidance recommends, and low-dose aspirin for most patients; cytoreductive medicines for higher-risk people.
- **ET**: aspirin and cytoreduction according to thrombotic risk.
- **Myelofibrosis**: JAK inhibitors relieve symptoms and splenomegaly; stem cell transplant is the only potential cure for selected patients.
- Address cardiovascular risk factors, because thrombosis is the main cause of morbidity.
- New symptoms of thrombosis, such as stroke signs or a swollen leg, need emergency assessment.
X: A raised haemoglobin.
> A 60-year-old non-smoker has headaches and itching after showers; haemoglobin and haematocrit are raised.
> Oxygen saturation is normal, and there is no history of testosterone use or kidney disease.
> JAK2 V617F is detected, confirming polycythaemia vera.
> He is managed with venesection to a haematocrit below 0.45, and aspirin, under the haematology team.
K: Myeloproliferative neoplasms, polycythaemia vera, essential thrombocythaemia and myelofibrosis, arise from driver mutations such as JAK2; secondary causes must be excluded, and management focuses on preventing thrombosis, controlling counts and treating symptoms.
!: Assuming every raised haemoglobin is polycythaemia vera. Secondary causes, such as smoking and hypoxia, are more common.
EV: established | JAK2 V617F is present in over 95% of patients with polycythaemia vera.
EV: established | Keeping haematocrit below 0.45 reduces cardiovascular events in polycythaemia vera.
T: Polycythaemia vera | A myeloproliferative neoplasm with raised red cell mass
T: JAK2 V617F | A driver mutation found in most cases of polycythaemia vera
T: Secondary erythrocytosis | Raised red cell mass due to another cause, such as hypoxia
SUM: PV, ET and myelofibrosis.
SUM: Exclude secondary causes.
SUM: Prevent thrombosis.
SRC: McMullin M. F. et al., "A guideline for the diagnosis and management of polycythaemia vera: a British Society for Haematology guideline", British Journal of Haematology 184(2), 176–191 | guidance | 2019
SRC: Marchioli R. et al., "Cardiovascular events and intensity of treatment in polycythemia vera", New England Journal of Medicine 368(1), 22–33 | primary | 2013
Q: What is aquagenic pruritus? | Itching after contact with warm water, typical of polycythaemia vera.
Q: Name two causes of secondary erythrocytosis. | Smoking and chronic hypoxia (also testosterone use or EPO-secreting tumours).
M1#medicine-u08-16-q1@1: Which mutation is found in most cases of polycythaemia vera? | JAK2 V617F | BCR-ABL1 | BRCA1 | HbS | Applying the standard result: JAK2 drives PV.
M2#medicine-u08-16-q2@2: What haematocrit target is recommended in polycythaemia vera? | Below 0.45 | Below 0.60 | Above 0.50 | Below 0.25 | Applying the standard result: Lower haematocrit reduces thrombosis.
M3#medicine-u08-16-q3@3: A patient has a raised platelet count with iron deficiency from heavy periods. What is most likely? | Reactive thrombocytosis | Essential thrombocythaemia | Primary myelofibrosis | Chronic myeloid leukaemia | Iron deficiency commonly raises platelets.
MATCH1#medicine-u08-16-q4@2: Match each MPN to a key feature. | Polycythaemia vera = Raised red cell mass ; Essential thrombocythaemia = Raised platelets ; Myelofibrosis = Marrow scarring and teardrop cells ; CML = BCR-ABL1 fusion gene | Each MPN has a characteristic feature.
SA2#medicine-u08-16-q5@2,3: Explain how to approach a patient with a persistently raised haemoglobin. | First confirm the result and look for secondary causes: smoking, hypoxia from lung disease or sleep apnoea, testosterone use, dehydration and kidney tumours. Check oxygen saturation, kidney function and history. If no secondary cause is found, test for JAK2 mutations and refer to haematology; polycythaemia vera is managed with venesection, aspirin and risk factor control to prevent thrombosis. | Confirm result ; Secondary causes ; JAK2 testing ; Management

## Principles of cancer staging and treatment
LV: Clinical · Application
S: Cancer care depends on accurate diagnosis, staging and a plan agreed by a multidisciplinary team. This lesson covers TNM staging, grade, performance status, treatment intent and the main treatment modalities.
O: Apply the TNM staging system and distinguish stage from grade
O: Use performance status in treatment decisions
O: Describe treatment intent and the main treatment modalities
PRE: Myeloproliferative neoplasms
H: Staging and grade
- **TNM** (UICC): **T** describes the size and local extent of the primary tumour; **N** the involvement of regional lymph nodes; **M** distant metastasis (M0 or M1).
- TNM categories are combined into **stages I to IV**, with stage IV indicating distant spread.
- **Grade** describes how abnormal the cells look under the microscope; high-grade tumours tend to grow faster.
- Staging uses imaging, such as CT, MRI and PET-CT, and pathology from biopsy or surgery.
D: med-benign-malignant
D: med-tumour-spread
D: med-tnm
H: The patient
P: **Performance status** describes how a person's daily activity is affected by illness. The ECOG scale runs from 0 (fully active) to 4 (completely disabled, confined to bed or chair), with 5 meaning death. It strongly influences which treatments are safe and helpful. Treatment decisions also consider other illnesses, frailty and, crucially, the patient's own goals. Every cancer is discussed at a **multidisciplinary team (MDT)** meeting.
D: med-ecog
H: Intent and modalities
- **Curative** intent aims to eradicate the cancer; **palliative** intent aims to control it, extend life and relieve symptoms.
- **Surgery**: removal of the tumour and sometimes nodes.
- **Radiotherapy**: ionising radiation to the tumour, given radically or palliatively, for example for bone pain.
- **Systemic anticancer therapy**: chemotherapy, targeted therapy, immunotherapy and hormone therapy.
- **Neoadjuvant** treatment is given before surgery to shrink the tumour; **adjuvant** treatment after surgery to reduce the risk of recurrence.
- Early **palliative care** involvement improves quality of life in advanced cancer.
D: med-neo-adjuvant
X: Staging a colon cancer.
> A 64-year-old has a colon cancer that has grown through the bowel wall (T3), with cancer in 2 of 18 lymph nodes (N1) and no distant spread (M0).
> This is stage III disease.
> His ECOG performance status is 0.
> The MDT recommends surgery followed by adjuvant chemotherapy with curative intent, which he agrees to after discussing risks and benefits.
K: TNM describes tumour, nodes and metastases and combines into stages I–IV, distinct from grade; performance status, comorbidities and patient goals guide MDT decisions on curative or palliative treatment with surgery, radiotherapy and systemic therapy.
!: Confusing grade with stage. Grade describes how abnormal the cells look; stage describes how far the cancer has spread.
EV: established | Performance status is a strong predictor of tolerance of treatment and survival.
EV: established | Early palliative care alongside oncology care improves quality of life in advanced cancer.
T: TNM | A staging system describing tumour, nodes and metastases
T: Performance status | A measure of how illness affects daily activity
T: Adjuvant therapy | Treatment given after primary treatment to reduce recurrence risk
SUM: TNM gives the stage.
SUM: Performance status guides treatment.
SUM: Curative or palliative intent.
SRC: Brierley J. D., Gospodarowicz M. K. and Wittekind C. (eds), TNM Classification of Malignant Tumours, 8th edition, Wiley-Blackwell | standard | 2017
SRC: Oken M. M. et al., "Toxicity and response criteria of the Eastern Cooperative Oncology Group", American Journal of Clinical Oncology 5(6), 649–655 | standard | 1982
SRC: Temel J. S. et al., "Early palliative care for patients with metastatic non-small-cell lung cancer", New England Journal of Medicine 363(8), 733–742 | primary | 2010
Q: What does the M in TNM describe? | Distant metastasis.
Q: What is neoadjuvant therapy? | Treatment given before the main treatment, such as surgery, to shrink the tumour.
M1#medicine-u08-17-q1@1: What does an ECOG performance status of 0 mean? | Fully active | Confined to bed | Unable to self-care | Dead | Applying the standard result: ECOG 0 is fully active.
M2#medicine-u08-17-q2@2: What is the difference between grade and stage? | Grade is how abnormal cells look; stage is how far it has spread | Grade is how far it has spread; stage is how abnormal cells look | Grade is the size of the tumour; stage is the type of cell involved | Grade applies to solid tumours only; stage applies to blood cancers | Applying the standard result: They describe different features.
NUM2#medicine-u08-17-q3@2: On the ECOG scale, a patient confined to bed or chair and unable to self-care scores 4. How many points is this above a fully active patient? | 4 | 0 | points | Fully active is ECOG 0, so ECOG 4 is 4 points higher.
M3#medicine-u08-17-q4@3: A patient with stage IV lung cancer and ECOG 3 asks about treatment. What is most appropriate? | Discuss palliative options focused on symptoms and goals | Recommend radical surgery with curative intent | Offer intensive chemotherapy without discussion | Avoid any discussion of prognosis | Poor performance status limits safe treatment.
SA2#medicine-u08-17-q5@2,3: Explain how treatment decisions are made for a patient with newly diagnosed cancer. | The cancer is diagnosed and staged using imaging and pathology, including TNM and grade. The MDT considers the stage, tumour biology, performance status and other illnesses to define whether treatment is curative or palliative and which modalities fit. Options are then discussed with the patient, whose goals and preferences shape the final, shared decision. | Diagnosis and staging ; MDT discussion ; Patient factors ; Shared decision

## Systemic anticancer therapy and its toxicities
LV: Clinical · Application
S: Systemic anticancer therapy includes chemotherapy, targeted therapy and immunotherapy, each with characteristic side effects. This lesson covers how they work, common toxicities, neutropenic sepsis and immune-related adverse events.
O: Distinguish chemotherapy, targeted therapy and immunotherapy
O: Recognise common and serious toxicities
O: Manage suspected neutropenic sepsis and immune-related adverse events urgently
PRE: Principles of cancer staging and treatment
H: Types of therapy
- **Cytotoxic chemotherapy** kills rapidly dividing cells, affecting cancer and normal cells in the marrow, gut lining and hair follicles.
- **Targeted therapy** acts on specific molecules, such as tyrosine kinase inhibitors or anti-HER2 antibodies.
- **Immune checkpoint inhibitors**, such as anti-PD-1 antibodies, release the brakes on T cells so they attack cancer.
- **Hormone therapy** blocks hormone-driven growth, as in breast and prostate cancer.
D: med-sact-types
H: Common toxicities
- **Myelosuppression**: low neutrophils, anaemia and low platelets, often 7–14 days after chemotherapy.
- **Nausea and vomiting**, **mucositis**, **diarrhoea**, **fatigue** and **alopecia**.
- Agent-specific effects: **anthracyclines** can damage the heart; **cisplatin** affects the kidneys and hearing; **vincristine** causes peripheral neuropathy; **bleomycin** can cause lung fibrosis.
- **Extravasation**: leakage of some agents into tissue can cause severe damage; stop the infusion and follow local policy.
D: med-agent-toxicity
D: med-nadir
H: Emergencies
P: **Neutropenic sepsis**, a neutrophil count of 0.5 × 10^9/L or lower with a temperature above 38 °C or signs of sepsis, is a medical emergency. NICE (CG151) advises treating suspected neutropenic sepsis immediately and giving empirical antibiotics **within one hour** of arrival, without waiting for the blood count. Patients on SACT should have a 24-hour acute oncology helpline. **Immune-related adverse events** from checkpoint inhibitors can affect almost any organ, causing colitis, pneumonitis, hepatitis, skin rashes or endocrine problems such as thyroiditis and hypophysitis; they can occur weeks or months after treatment and need early discussion with oncology, as some are life-threatening.
D: nurs-febrile-neutropenia
X: Fever after chemotherapy.
> A woman 10 days after chemotherapy for breast cancer calls the acute oncology helpline with a temperature of 38.4 °C.
> She is told to attend hospital immediately.
> On arrival she is assessed as possible neutropenic sepsis, and empirical antibiotics are started within an hour while bloods are sent.
> Her neutrophil count is 0.2 × 10^9/L, confirming neutropenia.
K: Chemotherapy, targeted therapy, immunotherapy and hormone therapy have different mechanisms and toxicities; neutropenic sepsis needs antibiotics within one hour without waiting for results, and immune-related adverse events need prompt oncology involvement.
!: Waiting for the neutrophil count before giving antibiotics to a febrile chemotherapy patient. Treat suspected neutropenic sepsis immediately.
EV: established | Delay in antibiotics for neutropenic sepsis increases mortality.
EV: established | Immune-related adverse events can occur long after checkpoint inhibitor therapy has stopped.
T: Neutropenic sepsis | Sepsis in a patient with a very low neutrophil count
T: Immune checkpoint inhibitor | A drug that enhances T-cell attack on cancer
T: Myelosuppression | Reduced production of blood cells by the bone marrow
SUM: Know the therapy types.
SUM: Expect marrow and gut toxicity.
SUM: Neutropenic sepsis: antibiotics within the hour.
SRC: NICE, Neutropenic sepsis: prevention and management in people with cancer (CG151) | guidance | 2012 | https://www.nice.org.uk/guidance/cg151
SRC: Haanen J. B. A. G. et al., "Management of toxicities from immunotherapy: ESMO Clinical Practice Guidelines", Annals of Oncology 28(suppl 4), iv119–iv142 | guidance | 2017
SRC: UK Oncology Nursing Society, UKONS 24-Hour Triage Tool | guidance | 2016
Q: How is neutropenic sepsis defined? | A neutrophil count of 0.5 × 10^9/L or lower with fever above 38 °C or signs of sepsis.
Q: Name a toxicity of anthracyclines. | Cardiotoxicity.
M1#medicine-u08-18-q1@1: When is chemotherapy-induced neutropenia usually most severe? | About 7–14 days after treatment | On the day of treatment | Six months after treatment | Only after the final cycle | Applying the standard result: The nadir is usually 7–14 days.
M2#medicine-u08-18-q2@2: Which drug class can cause immune-related colitis and pneumonitis? | Immune checkpoint inhibitors | Anthracyclines (doxorubicin) | Platinum agents (cisplatin) | Aromatase inhibitors | Checkpoint inhibitors activate T cells against normal tissue.
M3#medicine-u08-18-q3@3: A febrile patient eight days after chemotherapy arrives in A&E. What should happen first? | Empirical antibiotics within one hour | Wait for the full blood count | Send home with paracetamol | Arrange an outpatient review | Treat suspected neutropenic sepsis immediately.
MATCH2#medicine-u08-18-q4@2: Match each drug to a characteristic toxicity. | Doxorubicin = Cardiotoxicity ; Cisplatin = Nephrotoxicity and hearing loss ; Vincristine = Peripheral neuropathy ; Bleomycin = Lung fibrosis | Agents have specific toxicities.
SA2#medicine-u08-18-q5@2,3: Explain how immune-related adverse events differ from chemotherapy toxicities. | Chemotherapy toxicities mainly reflect damage to rapidly dividing cells, such as marrow suppression, mucositis and hair loss, usually in a predictable time after each cycle. Immune-related adverse events arise when activated T cells attack normal organs, causing colitis, pneumonitis, hepatitis or endocrine disorders, which can appear weeks or months after treatment and need early oncology input and often immunosuppressive treatment. | Mechanism of chemotherapy ; Immune mechanism ; Timing ; Management

## Oncological emergencies
LV: Clinical · Application
S: Cancer and its treatment can cause emergencies that need rapid recognition. This lesson covers hypercalcaemia of malignancy, superior vena cava obstruction, tumour lysis syndrome and the role of acute oncology services.
O: Recognise hypercalcaemia of malignancy, SVCO and tumour lysis syndrome
O: Describe their initial management and escalation
O: Explain the role of acute oncology services
PRE: Systemic anticancer therapy and its toxicities
H: Hypercalcaemia of malignancy
P: Hypercalcaemia is common in myeloma and in breast, lung and kidney cancers, caused by bone metastases or by tumours secreting **parathyroid hormone-related protein**. Symptoms are often non-specific: thirst, polyuria, constipation, abdominal pain, nausea, confusion and drowsiness ("bones, stones, groans and moans"). Check adjusted calcium in any unwell cancer patient. Initial management is **IV fluid rehydration**, then bisphosphonates, guided by senior and oncology advice; severe hypercalcaemia with confusion or arrhythmia is an emergency.
D: med-onc-emergencies
H: Superior vena cava obstruction
- Caused by tumour compressing or invading the SVC, most often lung cancer or lymphoma.
- Features: facial and arm swelling, breathlessness, headache worse on bending, and distended neck and chest veins.
- Stridor or airway compromise is an emergency.
- Management includes urgent imaging, sitting the patient up, oncology input, and often **endovascular stenting**, with treatment of the underlying cancer.
D: med-svco
H: Tumour lysis syndrome
- Rapid breakdown of tumour cells, usually after starting treatment for bulky, fast-growing haematological cancers.
- Releases potassium, phosphate and uric acid, and causes low calcium.
- Can cause **acute kidney injury**, **arrhythmias** and seizures.
- Prevention in high-risk patients includes hydration and medicines that lower uric acid; monitor electrolytes and kidney function closely, and escalate early.
D: med-tls
H: Acute oncology
- Hospitals have **acute oncology services** to support patients presenting acutely with cancer or treatment complications.
- Metastatic spinal cord compression, covered earlier, is managed following NICE NG234 with urgent MRI.
D: med-cord-cauda
D: nurs-oncology-emergencies
X: Confusion in a patient with lung cancer.
> A 68-year-old with lung cancer becomes confused, constipated and very thirsty.
> Adjusted calcium is 3.4 mmol/L, with raised urea and creatinine.
> He is rehydrated with IV fluids and the acute oncology team advises on further treatment.
> Over two days, his calcium falls and his confusion resolves.
K: Hypercalcaemia of malignancy causes non-specific symptoms and needs rehydration and specialist treatment; SVCO causes facial swelling and distended veins and may need stenting; tumour lysis syndrome causes dangerous electrolyte changes and kidney injury; acute oncology teams coordinate urgent care.
!: Attributing confusion in a cancer patient to "the cancer" without checking calcium. Hypercalcaemia is common and treatable.
EV: established | Hypercalcaemia is one of the most common metabolic emergencies in cancer.
T: Hypercalcaemia of malignancy | Raised calcium due to cancer
T: Superior vena cava obstruction | Blocked venous return from the head and arms
T: Tumour lysis syndrome | Metabolic derangement from rapid tumour cell breakdown
SUM: Check calcium in unwell cancer patients.
SUM: SVCO: facial swelling and distended veins.
SUM: TLS: high potassium, phosphate and urate.
SRC: Cairo M. S. and Bishop M., "Tumour lysis syndrome: new therapeutic strategies and classification", British Journal of Haematology 127(1), 3–11 | primary | 2004
SRC: NICE, Spinal metastases and metastatic spinal cord compression (NG234) | guidance | 2023 | https://www.nice.org.uk/guidance/ng234
SRC: Stewart A. F., "Hypercalcemia associated with cancer", New England Journal of Medicine 352(4), 373–379 | primary | 2005
Q: What causes hypercalcaemia of malignancy? | Bone metastases or tumour secretion of parathyroid hormone-related protein.
Q: Which cancers most often cause SVCO? | Lung cancer and lymphoma.
M1#medicine-u08-19-q1@1: Which electrolyte is typically low in tumour lysis syndrome? | Calcium | Potassium | Phosphate | Uric acid | Applying the standard result: Phosphate binds calcium, lowering it.
M2#medicine-u08-19-q2@2: What is the first treatment for hypercalcaemia of malignancy? | IV fluid rehydration | Oral calcium supplements | Restricting all fluids | Immediate surgery | Applying the standard result: Rehydration comes first.
M3#medicine-u08-19-q3@3: A patient with lymphoma develops facial swelling, distended neck veins and new stridor. What is needed? | Emergency assessment for SVCO with airway compromise | Routine outpatient CT chest within two weeks | Oral antibiotics for cellulitis of the face | Antihistamines for an allergic reaction | Applying the standard result: Stridor signals an emergency.
TF1#medicine-u08-19-q4@1: Tumour lysis syndrome usually follows treatment of bulky, fast-growing haematological cancers. | true | Rapid cell breakdown releases intracellular contents.
SA2#medicine-u08-19-q5@2,3: Explain why acute oncology services are important. | Patients with cancer may present acutely with complications of the disease or its treatment, such as neutropenic sepsis, hypercalcaemia, SVCO, spinal cord compression or tumour lysis. Acute oncology teams provide rapid specialist advice, help recognise emergencies early, coordinate investigations and treatment with oncologists, and support decisions that reflect the patient's goals. | Acute presentations ; Specialist advice ; Coordination ; Patient-centred decisions

## Cancer screening programmes
LV: Clinical · Evaluation
S: Screening aims to detect cancer or pre-cancer before symptoms appear. This lesson covers the principles of screening, the UK programmes, test accuracy and the biases and harms that complicate the evaluation of screening.
O: Apply the Wilson and Jungner principles of screening
O: Describe the UK cancer screening programmes
O: Explain test accuracy and screening biases
PRE: Oncological emergencies
H: Principles
P: In 1968 Wilson and Jungner set out principles for screening for the World Health Organization: the condition should be an important health problem; its natural history should be understood, with a recognisable early stage; there should be an acceptable, accurate test and an effective treatment for early disease; and the benefits should outweigh the harms and costs. In the UK, the **UK National Screening Committee** advises ministers on which programmes to offer.
H: UK cancer screening programmes
- **Bowel**: a home faecal immunochemical test (FIT) every two years for people in the eligible age range, which in England now starts at 50.
- **Breast**: mammography every three years for women aged 50 to 71.
- **Cervical**: HPV testing, with cytology if positive, for women and people with a cervix aged 25 to 64.
- **Lung**: targeted lung cancer screening for people aged 55 to 74 with a history of smoking, being rolled out across England.
- There is no national prostate cancer screening programme, because the PSA test does not meet the criteria; men can discuss testing with their GP.
D: med-fit
D: med-uk-screening
H: Accuracy and bias
- **Sensitivity**: the proportion of people with the disease who test positive. **Specificity**: the proportion without it who test negative.
- **Positive predictive value** depends on prevalence: in low-prevalence screening, many positives are false.
- **Lead-time bias**: earlier diagnosis appears to lengthen survival even if death is not delayed.
- **Length bias**: screening detects more slow-growing cancers.
- **Overdiagnosis**: finding cancers that would never have caused harm, leading to unnecessary treatment.
D: med-lead-time
D: nurs-screening-ppv
D: med-ppv-prevalence
X: Positive predictive value in screening.
> 10,000 people are screened for a cancer with a prevalence of 1%: 100 have it.
> The test has 90% sensitivity, so 90 true positives; and 95% specificity, so 5% of 9,900, or 495, false positives.
> Total positives are 90 + 495 = 585.
> The positive predictive value is 90 ÷ 585, about 15%: most positive results are false, which is why diagnostic tests follow.
K: Screening must meet the Wilson and Jungner principles; the UK offers bowel, breast, cervical and targeted lung screening, and evaluating screening requires understanding sensitivity, specificity, predictive values, lead-time and length bias, and overdiagnosis.
!: Assuming longer survival after screen-detected cancer proves screening works. Lead-time and length bias can create that appearance.
EV: established | Bowel and cervical screening reduce deaths from these cancers.
EV: contested | The balance of benefit and overdiagnosis in breast screening has been debated, prompting independent reviews.
T: Sensitivity | The proportion of people with a condition who test positive
T: Positive predictive value | The proportion of positive results that are true positives
T: Overdiagnosis | Detection of disease that would never have caused harm
SUM: Screening must meet strict principles.
SUM: Bowel, breast, cervical and lung programmes.
SUM: Beware bias and overdiagnosis.
SRC: Wilson J. M. G. and Jungner G., Principles and Practice of Screening for Disease, World Health Organization | primary | 1968
SRC: Independent UK Panel on Breast Cancer Screening, "The benefits and harms of breast cancer screening: an independent review", The Lancet 380(9855), 1778–1786 | primary | 2012
Q: Why is there no national PSA screening programme in the UK? | The PSA test does not meet screening criteria, with risks of false positives and overdiagnosis.
Q: What is lead-time bias? | Earlier diagnosis makes survival seem longer even if the time of death is unchanged.
M1#medicine-u08-20-q1@1: Which test is used in the NHS bowel screening programme? | Faecal immunochemical test | Guaiac faecal occult blood test | Flexible sigmoidoscopy for all | CT colonography every 5 years | Applying the standard result: FIT is a home test.
M2#medicine-u08-20-q2@2: What does specificity measure? | The proportion without disease who test negative | The proportion with disease who test positive | The prevalence of disease | The cost of the test | Applying the standard result: Specificity concerns true negatives.
NUM2#medicine-u08-20-q3@2: In a screened group, 40 people have true positive results and 160 have false positive results. What is the positive predictive value, in per cent? | 20 | 0.5 | % | PPV = 40 ÷ (40 + 160) = 40 ÷ 200 = 20%.
M3#medicine-u08-20-q4@3: Screening detects many small, slow-growing cancers that would never have caused symptoms. What is this called? | Overdiagnosis | Lead-time bias | Low sensitivity | Selection bias | Applying the standard result: Harmless cancers are overdiagnosed.
SA2#medicine-u08-20-q5@2,3: Evaluate the benefits and harms of cancer screening. | Screening can find cancers or pre-cancers early, when treatment is more effective, reducing deaths, as bowel and cervical screening show. But it also produces false positives, anxiety and invasive follow-up tests, overdiagnosis and overtreatment, and false reassurance from false negatives. Evaluation must allow for lead-time and length bias, and programmes should meet Wilson and Jungner principles and support informed choice. | Early detection ; False positives and anxiety ; Overdiagnosis ; Biases and informed choice
`;
