// VetGradify Farm Animal Practice and Herd Health (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Mastitis
LV: Clinical · Application
S: Mastitis, inflammation of the udder, is one of the most costly diseases of dairy cattle. This lesson covers the causes and detection of mastitis, somatic cell counts and approaches to control.
O: Distinguish clinical and subclinical, contagious and environmental mastitis
O: Interpret somatic cell counts at cow and herd level
O: Describe a mastitis control plan, including selective dry cow therapy
PRE: Infectious diseases of dogs and cats
H: Types
- **Clinical mastitis**: visible changes in milk (clots, watery milk) or udder (heat, swelling, pain), sometimes with systemic illness.
- **Subclinical mastitis**: no visible signs but raised **somatic cell count (SCC)** and reduced yield.
- **Contagious** pathogens, such as *Staphylococcus aureus* and *Streptococcus agalactiae*, spread cow to cow during milking.
- **Environmental** pathogens, such as *Escherichia coli* and *Streptococcus uberis*, come from bedding and the environment.
D: vet-mastitis-types
H: Somatic cell counts
- An individual cow SCC above about **200,000 cells/mL** suggests intramammary infection.
- **Bulk milk SCC** reflects the herd; milk with a bulk SCC above **400,000 cells/mL** does not meet legal standards for sale.
- The **California Mastitis Test** is a cow-side test of SCC by quarter.
- Milk culture identifies pathogens and guides treatment.
D: vet-scc-thresholds
H: Control
P: The **AHDB Mastitis Control Plan** uses records to identify whether infections arise mainly in the dry period or lactation and from contagious or environmental sources. Measures include a good **milking routine** (clean, dry teats, gloves, post-milking teat disinfection), machine maintenance, clean dry housing, culling chronically infected cows and prompt treatment of clinical cases. **Selective dry cow therapy**, giving antibiotics only to infected cows and using **internal teat sealants** in others, reduces antibiotic use as part of responsible stewardship.
D: vet-mastitis-control
X: A rising cell count.
> A herd's bulk SCC rises from 180,000 to 320,000 cells/mL over three months.
> Records show most new infections occur in early lactation, and cultures grow Streptococcus uberis.
> This points to an environmental problem around calving.
> The vet recommends cleaner calving pens and bedding, and new infections fall.
K: Mastitis can be clinical or subclinical and contagious or environmental; SCC above about 200,000 cells/mL suggests infection, and bulk SCC above 400,000 cells/mL fails sale standards; control combines milking hygiene, housing, records and selective dry cow therapy.
!: Treating every cow with antibiotics at drying off. Selective dry cow therapy with teat sealants reduces antibiotic use without harming udder health when well managed.
EV: established | Selective dry cow therapy using internal teat sealants can maintain udder health while substantially reducing antibiotic use.
T: Somatic cell count | The number of cells, mainly white blood cells, per millilitre of milk
T: Subclinical mastitis | Udder infection without visible signs but with raised SCC
T: Teat sealant | A product placed in the teat canal at drying off to block new infections
SUM: Clinical or subclinical; contagious or environmental.
SUM: SCC shows infection.
SUM: Hygiene, records and selective dry cow therapy.
SRC: Agriculture and Horticulture Development Board, AHDB Dairy Mastitis Control Plan | guidance | 2024 | https://ahdb.org.uk/mastitis
SRC: Bradley A. J. and Green M. J., "The importance of the nonlactating period in the epidemiology of intramammary infection and strategies for prevention", Veterinary Clinics of North America: Food Animal Practice 20(3), 547–568 | primary | 2004
Q: What is subclinical mastitis? | Udder infection with no visible signs but a raised somatic cell count and reduced yield.
Q: Name two environmental mastitis pathogens. | Escherichia coli and Streptococcus uberis.
M1#veterinary-u11-01-q1@1: Which pathogen is a classic contagious cause of mastitis? | Staphylococcus aureus | Escherichia coli from bedding | Clostridium perfringens | Salmonella Dublin in calves | Contagious pathogens spread between cows during milking.
M2#veterinary-u11-01-q2@2: What does an individual cow SCC of 450,000 cells/mL suggest? | Likely intramammary infection | A normal, healthy udder quarter | A reaction to recent vaccination | A low milk fat content that day | Counts above about 200,000 cells/mL suggest infection.
M3#veterinary-u11-01-q3@3: Records show most new infections occur in early lactation with environmental pathogens. What should be the main focus? | Improving hygiene of calving and early-lactation housing | Increasing antibiotic use at every milking for all cows | Selling all the cows in the herd and restocking at once | Changing the breed of bull used for the next generation | Environmental infections around calving point to housing hygiene.
MATCH2#veterinary-u11-01-q4@2: Match each measure to its target. | Post-milking teat dip = Contagious spread ; Clean dry bedding = Environmental infection ; Teat sealant at drying off = New dry-period infections ; Culling chronic cases = Reservoir of infection | Control targets different sources.
SA2#veterinary-u11-01-q5@1,3: Describe how a vet would investigate and control rising mastitis in a dairy herd. | Review bulk and individual SCC records and clinical case records to see when infections arise and whether they are contagious or environmental. Culture milk from cases. For contagious problems, focus on milking routine, gloves, post-milking teat disinfection and machine checks; for environmental problems, improve housing, bedding and calving hygiene. Use selective dry cow therapy with teat sealants, treat clinical cases promptly and cull chronically infected cows. Monitor progress. | Records ; Culture ; Contagious control ; Environmental control ; Dry cow strategy

## Lameness in cattle
LV: Clinical · Application
S: Lameness is a major welfare and productivity problem in dairy cattle. This lesson describes the common causes of lameness, mobility scoring and strategies to reduce lameness.
O: Describe the common causes of lameness in dairy cattle
O: Apply mobility scoring to detect lameness early
O: Describe treatment and herd-level prevention
PRE: Lameness diagnosis in the horse
H: Common causes
- **Sole ulcers** and **white line disease**: claw horn lesions linked to standing time, hard surfaces, nutrition and changes around calving.
- **Digital dermatitis**: an infectious skin disease of the heel caused by *Treponema* species, often called "Mortellaro".
- **Interdigital phlegmon** (foul in the foot): sudden swelling and lameness.
- Most lameness in cattle arises in the **foot**, usually the outer claw of the hind legs.
D: vet-cattle-lameness
H: Mobility scoring
- The **AHDB mobility score** grades cows from **0** (good mobility) to **3** (severely impaired).
- Cows scoring 2 or 3 should be treated promptly.
- Regular scoring, for example monthly, detects lameness early, when treatment is most effective.
D: vet-mobility-score
H: Treatment and prevention
P: Treatment includes **foot trimming** to rebalance the claw, a **block** on the healthy claw to relieve weight on a lesion, and **NSAIDs** for pain relief. Digital dermatitis is treated topically and controlled with **footbaths**. Prevention includes regular preventive trimming, comfortable lying areas to reduce standing time, good cow tracks, a healthy transition period and biosecurity. Lameness reduces milk yield and fertility and is a major welfare concern.
D: vet-claw-treatment
X: A lame cow.
> During monthly mobility scoring, a cow scores 2, with a shortened stride on her left hind leg.
> The foot trimmer finds a sole ulcer on the outer claw.
> He trims the claw, applies a block to the inner claw and the vet prescribes an NSAID.
> The cow is rescored in a week and has improved.
K: Most cattle lameness arises in the foot, from sole ulcers, white line disease, digital dermatitis and foul; mobility scoring from 0 to 3 detects cases early; treatment uses trimming, blocks and NSAIDs, and prevention addresses comfort, trimming, tracks and footbaths.
!: Waiting until a cow is severely lame before treating. Early detection and prompt treatment improve recovery.
EV: established | Prompt treatment of newly lame cows, including NSAIDs, improves recovery compared with delayed treatment.
T: Mobility score | A 0 to 3 score of how well a cow walks
T: Digital dermatitis | An infectious skin disease of the bovine foot caused by Treponema species
T: Sole ulcer | A lesion of the sole horn, usually on the outer hind claw
SUM: Claw horn lesions and digital dermatitis.
SUM: Mobility score 0 to 3.
SUM: Trim, block, relieve pain, prevent.
SRC: Agriculture and Horticulture Development Board, AHDB Dairy Mobility Score | guidance | 2024 | https://ahdb.org.uk/mobility-score
SRC: Thomas H. J. et al., "Evaluation of treatments for claw horn lesions in dairy cows in a randomized controlled trial", Journal of Dairy Science 98(7), 4477–4486 | primary | 2015
Q: What does an AHDB mobility score of 3 mean? | Severely impaired mobility.
Q: What causes digital dermatitis? | Treponema bacteria.
M1#veterinary-u11-02-q1@1: Where does most lameness in dairy cattle arise? | In the foot, usually the outer hind claw | In the hip joint and the pelvis | In the shoulder and upper forelimb | In the spine and the sacroiliac joint | Most bovine lameness is caused by foot lesions.
M2#veterinary-u11-02-q2@2: Why is a block glued to the healthy claw when treating a sole ulcer? | It takes weight off the claw with the lesion to allow healing | It makes the cow walk faster so she reaches the parlour sooner | It replaces the need for any pain relief during healing | It prevents digital dermatitis completely on that foot | Offloading the injured claw reduces pain and aids healing.
M3#veterinary-u11-02-q3@3: Which housing change most reduces claw horn lesions? | Comfortable cubicles that encourage cows to lie down longer | Making cows stand on concrete for longer to harden the horn | Removing all bedding from cubicles to keep them cleaner | Reducing the number of cubicles so cows spend less time idle | Long standing times on hard floors increase claw lesions.
MATCH2#veterinary-u11-02-q4@2: Match each condition to its treatment or control. | Sole ulcer = Trimming and a block ; Digital dermatitis = Topical treatment and footbaths ; Foul in the foot = Systemic antibiotics ; Pain = NSAIDs | Treatment depends on the cause.
SA2#veterinary-u11-02-q5@1,3: Explain how a dairy farm can reduce lameness in its herd. | Mobility score cows regularly to detect lameness early and treat cases promptly with trimming, blocks and NSAIDs. Carry out preventive foot trimming. Improve cow comfort with well-designed, well-bedded cubicles so cows lie longer, and maintain cow tracks. Manage the transition period and nutrition to protect claw horn. Use footbaths and biosecurity to control digital dermatitis. Record lameness to monitor progress. | Mobility scoring ; Prompt treatment ; Preventive trimming ; Comfort and tracks ; Footbaths and records

## Metabolic disease of dairy cows
LV: Clinical · Application
S: The transition period around calving puts great metabolic stress on dairy cows. This lesson covers milk fever, ketosis, displaced abomasum and hypomagnesaemia, and how they are prevented.
O: Explain why metabolic diseases occur around calving
O: Recognise and treat milk fever, ketosis, displaced abomasum and hypomagnesaemia
O: Describe preventive management of the transition cow
PRE: Diabetes mellitus
H: The transition period
- The **transition period** runs from about three weeks before to three weeks after calving.
- Milk production rises rapidly, demanding large amounts of **calcium** and **energy**, while appetite is reduced.
- Cows enter **negative energy balance** and mobilise fat.
D: vet-transition
H: The main diseases
- **Milk fever (hypocalcaemia)**: around calving, especially in older, high-yielding cows; weakness, cold ears, recumbency; treated with **intravenous calcium borogluconate**.
- **Ketosis**: from negative energy balance; reduced appetite and yield, ketones in milk or blood; treated with propylene glycol and glucose.
- **Left displaced abomasum (LDA)**: the abomasum moves to the left, causing reduced appetite and a "ping" on percussion; usually needs surgical correction.
- **Hypomagnesaemia (grass staggers)**: low magnesium, often on lush spring grass; tremors, convulsions and sudden death; an **emergency**.
D: vet-metabolic-diseases
H: Prevention
P: Good transition management includes appropriate **body condition** at calving (avoid over-fat cows), dry cow diets that control calcium balance, such as **low-DCAB** (dietary cation-anion balance) diets, adequate feed intake and comfort, and monitoring for early signs. **Magnesium supplementation** prevents grass staggers in at-risk animals. Metabolic diseases are linked: milk fever increases the risk of ketosis, displaced abomasum and mastitis.
D: vet-metabolic-cascade
X: A cow down after calving.
> A 6-year-old high-yielding cow is found lying down 12 hours after calving.
> Her ears are cold, she has a fast weak pulse and an S-shaped neck.
> The vet diagnoses milk fever and gives calcium borogluconate slowly into a vein while monitoring the heart.
> The cow stands within an hour.
K: Around calving, high demands for calcium and energy cause milk fever, ketosis and displaced abomasum, while low magnesium causes grass staggers; prevention focuses on body condition, transition diets such as low DCAB, intake and magnesium supplementation.
!: Giving intravenous calcium quickly without monitoring the heart. Rapid infusion can cause dangerous arrhythmias.
EV: established | Low-DCAB diets fed before calving reduce the incidence of milk fever in dairy cows.
T: Transition period | The weeks around calving when cows face major metabolic change
T: Negative energy balance | When energy output exceeds energy intake, causing fat mobilisation
T: DCAB | Dietary cation-anion balance, used in dry cow diets to prevent milk fever
SUM: Transition stress drives disease.
SUM: Milk fever, ketosis, LDA, staggers.
SUM: Prevent through condition and diet.
SRC: Agriculture and Horticulture Development Board, Transition cow management | guidance | 2024 | https://ahdb.org.uk/knowledge-library/transition-cow-management
SRC: Goff J. P., "Macromineral physiology and application to the feeding of the dairy cow for prevention of milk fever and other periparturient mineral disorders", Animal Feed Science and Technology 126(3–4), 237–257 | primary | 2006
Q: What is the treatment for milk fever? | Slow intravenous calcium borogluconate, with monitoring of the heart.
Q: What is the classic finding when examining a cow with a left displaced abomasum? | A "ping" on percussion and auscultation of the left flank.
M1#veterinary-u11-03-q1@1: Which mineral is low in milk fever? | Calcium | Magnesium | Iron | Copper | Milk fever is periparturient hypocalcaemia.
M2#veterinary-u11-03-q2@2: Why are metabolic diseases common around calving? | Milk production rises rapidly while appetite is reduced | Cows stop producing milk for several days after calving | Calcium needs fall sharply at calving as the calf is born | Cows eat much more just before calving than at any time | Demand outstrips supply in early lactation.
M3#veterinary-u11-03-q3@3: A cow on lush spring grass has tremors and convulsions. What is the priority? | Treat urgently for hypomagnesaemia with magnesium and calcium | Wait 24 hours to see whether she improves on her own | Give a worm treatment | Move her to a different field only | Grass staggers is an emergency and can cause sudden death without treatment.
MATCH2#veterinary-u11-03-q4@2: Match each disease to its key cause. | Milk fever = Low calcium ; Ketosis = Negative energy balance ; Grass staggers = Low magnesium ; LDA = Abomasum displaced to the left | Each metabolic disease has a key cause.
SA2#veterinary-u11-03-q5@1,3: Explain how a dairy herd can prevent metabolic diseases around calving. | Manage body condition so cows calve neither too fat nor too thin. Feed dry cows a balanced transition diet, using low-DCAB diets to reduce milk fever. Maximise feed intake and comfort before and after calving, avoiding overcrowding and sudden diet changes. Supplement magnesium for at-risk cattle on lush grass. Monitor fresh cows for early signs of ketosis and displaced abomasum, and recognise that milk fever increases risk of other diseases. | Body condition ; Transition diet ; Intake and comfort ; Magnesium ; Monitoring

## Calf health and the colostrum
LV: Clinical · Application
S: Calves are born without protective antibodies and rely on colostrum. This lesson explains passive transfer, colostrum management and the prevention of calf scour.
O: Explain passive transfer of immunity in calves
O: Apply the principles of good colostrum management
O: Describe the causes, treatment and prevention of calf scour
PRE: Metabolic disease of dairy cows
H: Passive transfer
- Calves are born with almost no antibodies because the bovine placenta does not allow them to pass.
- They absorb antibodies (**immunoglobulins**, mainly IgG) from **colostrum** through the gut, but this ability falls rapidly in the first **24 hours**.
- **Failure of passive transfer** leaves calves vulnerable to disease and death.
D: vet-colostrum-closure
H: Colostrum management
- **Quality**: colostrum with at least **50 g/L IgG** (a **Brix** reading of at least 22%) is good.
- **Quantity**: about **10% of body weight** at the first feed, around 4 litres for a 40 kg calf.
- **Quickly**: ideally within the first **2 hours**.
- **Clean**: collected and stored hygienically to avoid bacterial contamination.
- Passive transfer can be checked by measuring serum total protein or Brix in calves.
D: vet-colostrum-4q
H: Calf scour
P: **Calf scour** (diarrhoea) is a major cause of death in young calves. Causes include **rotavirus**, **coronavirus**, **Cryptosporidium parvum** and **E. coli**, often together. The key treatment is **oral rehydration** with electrolytes, continuing milk feeding, with intravenous fluids for severely dehydrated calves. Prevention includes colostrum management, clean calving and calf housing, vaccinating dams against rotavirus, coronavirus and E. coli, and hygiene. *Cryptosporidium* is zoonotic, so handlers must wash hands.
D: vet-calf-scour
X: A colostrum check.
> A farm loses several calves to scour.
> Blood tests on healthy calves show many have low serum protein, suggesting failure of passive transfer.
> Investigation finds calves often get colostrum after 6 hours.
> The farm now feeds 4 litres of tested colostrum within 2 hours, and calf deaths fall.
K: Calves depend on colostrum for passive immunity, absorbed best in the first hours; good management follows quality, quantity, quickly and clean; scour is caused by viruses, Cryptosporidium and E. coli and treated with oral rehydration, with colostrum and hygiene key to prevention.
!: Stopping milk feeding in scouring calves. Calves need continued milk for energy alongside electrolytes.
EV: established | Failure of passive transfer is associated with higher rates of illness and death in calves.
T: Passive transfer | Transfer of antibodies from colostrum to the newborn
T: Colostrum | The first milk, rich in antibodies
T: Oral rehydration solution | A fluid with electrolytes and energy used to treat dehydration
SUM: Calves need colostrum fast.
SUM: Quality, quantity, quickly, clean.
SUM: Rehydrate scouring calves.
SRC: Agriculture and Horticulture Development Board, Colostrum management | guidance | 2024 | https://ahdb.org.uk/colostrum
SRC: Godden S. M., Lombard J. E. and Woolums A. R., "Colostrum management for dairy calves", Veterinary Clinics of North America: Food Animal Practice 35(3), 535–556 | primary | 2019
Q: Why are calves born with very few antibodies? | Because the bovine placenta does not let antibodies pass from cow to calf.
Q: What Brix reading indicates good-quality colostrum? | At least 22%, equivalent to about 50 g/L IgG.
M1#veterinary-u11-04-q1@1: Within what time should a calf ideally receive its first colostrum? | Within 2 hours of birth | After 24 hours | After one week | Only once it is weaned | Absorption of antibodies falls quickly after birth.
M2#veterinary-u11-04-q2@2: What is the key treatment for a scouring calf? | Oral rehydration with electrolytes while continuing milk | Stopping all fluids and milk for two days to rest the gut | Antibiotics for every case, without any extra fluids | Moving the calf into a colder pen to lower its fever | Dehydration is the main cause of death in scour.
M3#veterinary-u11-04-q3@3: Why must farm workers wash hands after handling scouring calves? | Cryptosporidium can infect people | Calves can catch colds from people | It keeps the calves warmer | It improves milk quality | Cryptosporidium from calves is a zoonosis that can cause diarrhoea in people.
NUM2#veterinary-u11-04-q4@2: A calf weighs 40 kg. How many litres of colostrum is 10% of its body weight, assuming 1 kg is about 1 litre? | 4 | 0.1 | litres | 10% of 40 kg is 0.1 × 40 = 4 kg, about 4 litres of colostrum.
SA2#veterinary-u11-04-q5@1,3: Explain how good colostrum management reduces disease in calves. | Calves are born without antibodies and absorb them from colostrum mainly in the first hours. Feeding high-quality colostrum, tested by Brix at 22% or more, in sufficient volume, about 10% of body weight, within 2 hours, and collected and stored cleanly, ensures passive transfer. This protects calves against scour and pneumonia, reducing illness and death. Farms can monitor success by measuring serum protein in calves. | Passive transfer ; Quality ; Quantity and timing ; Hygiene ; Monitoring

## Bovine respiratory disease
LV: Clinical · Application
S: Bovine respiratory disease, or calf pneumonia, is a leading cause of illness and death in young cattle. This lesson covers the causes, risk factors, diagnosis and prevention of respiratory disease.
O: Describe the viral and bacterial causes of bovine respiratory disease
O: Explain how housing and management influence risk
O: Describe treatment, vaccination and prevention
PRE: Calf health and the colostrum
H: Causes
- Bovine respiratory disease is **multifactorial**: viruses, bacteria, the environment and the calf's immunity interact.
- Viruses include **bovine respiratory syncytial virus (BRSV)**, **parainfluenza-3**, **infectious bovine rhinotracheitis (IBR)** and **BVD**.
- Bacteria include **Mannheimia haemolytica**, **Pasteurella multocida**, **Histophilus somni** and **Mycoplasma bovis**.
D: vet-brd
H: Risk factors
- Poor **ventilation**, high humidity and draughts at calf level.
- **Mixing** calves of different ages and sources, and transport stress.
- **Failure of passive transfer** and poor nutrition.
- Weaning and other stresses.
H: Diagnosis, treatment and prevention
P: Signs include fever, cough, nasal discharge, increased breathing rate and reduced appetite. Calf **health scoring** and **thoracic ultrasound** can detect lung lesions early. Treatment includes appropriate **antibiotics** for bacterial infection and **NSAIDs** to reduce inflammation and fever. Prevention focuses on good **colostrum**, well-ventilated housing without draughts, avoiding mixing, and **vaccination** against key viruses and bacteria before risk periods. Lung damage can reduce growth for life.
D: vet-brd-plan
X: A pneumonia outbreak.
> Several 8-week-old calves in a shed develop fever and coughing in damp autumn weather.
> The vet finds the shed has poor air movement and calves from different farms were mixed.
> Nasal swabs identify BRSV and Mannheimia haemolytica.
> Sick calves are treated, the shed ventilation is improved, and future calves are vaccinated before housing.
K: Bovine respiratory disease is multifactorial, involving viruses such as BRSV and bacteria such as Mannheimia, with ventilation, mixing and immunity as key risks; treatment uses antibiotics and NSAIDs, and prevention relies on colostrum, housing and vaccination.
!: Treating pneumonia only with antibiotics and ignoring housing. Without fixing ventilation and management, outbreaks recur.
EV: established | Good ventilation and colostrum management reduce the risk of respiratory disease in housed calves.
T: Bovine respiratory disease | A multifactorial respiratory disease complex of cattle
T: BRSV | Bovine respiratory syncytial virus, a common viral cause of calf pneumonia
T: Thoracic ultrasound | Ultrasound imaging of the chest to detect lung lesions
SUM: Viruses, bacteria and environment.
SUM: Ventilation, mixing and immunity.
SUM: Treat, house well, vaccinate.
SRC: Agriculture and Horticulture Development Board, Calf pneumonia | guidance | 2024 | https://ahdb.org.uk/knowledge-library/pneumonia-in-calves
SRC: Ollivett T. L. and Buczinski S., "On-farm use of ultrasonography for bovine respiratory disease", Veterinary Clinics of North America: Food Animal Practice 32(1), 19–35 | primary | 2016
Q: Name two viral causes of bovine respiratory disease. | BRSV, parainfluenza-3, IBR or BVD.
Q: Why is ventilation important in calf housing? | It removes moisture and pathogens from the air, reducing respiratory disease.
M1#veterinary-u11-05-q1@1: Which bacterium commonly causes calf pneumonia? | Mannheimia haemolytica | Staphylococcus aureus from the udder | Clostridium tetani | Leptospira hardjo | Mannheimia is a key bacterial pathogen in BRD.
M2#veterinary-u11-05-q2@2: Which management factor increases the risk of respiratory disease? | Mixing calves of different ages and sources | Feeding colostrum promptly after birth | Good ventilation without any draughts | Vaccinating the calves before housing | Mixing spreads pathogens and adds stress.
M3#veterinary-u11-05-q3@3: Why are NSAIDs given alongside antibiotics for pneumonia? | They reduce inflammation, fever and pain, improving recovery | They kill the bacteria in the lungs directly, like antibiotics | They replace the need for any antibiotic course in pneumonia | They prevent future infections by boosting immunity in calves | Anti-inflammatory treatment improves welfare and outcomes.
MATCH2#veterinary-u11-05-q4@2: Match each factor to its role. | BRSV = Viral pathogen ; Mycoplasma bovis = Bacterial pathogen ; Poor ventilation = Environmental risk ; Failure of passive transfer = Immune risk | BRD results from several interacting factors.
SA2#veterinary-u11-05-q5@1,3: Explain how a farm can reduce bovine respiratory disease in calves. | Ensure good colostrum management so calves have strong passive immunity. Provide well-ventilated housing with dry bedding and no draughts at calf level. Avoid mixing calves of different ages and sources, and reduce stress at weaning and transport. Vaccinate against key viruses and bacteria before risk periods. Monitor calves with health scoring or ultrasound and treat early with appropriate antibiotics and NSAIDs. | Colostrum ; Housing ; Mixing and stress ; Vaccination ; Early detection

## Bovine tuberculosis
LV: Clinical · Application
S: Bovine tuberculosis is one of the most serious and costly animal diseases in Great Britain. This lesson explains the disease, testing, control measures and the debate about wildlife.
O: Describe the cause and transmission of bovine tuberculosis
O: Explain the skin test and other tests used in cattle
O: Evaluate control measures, including the role of badgers
PRE: Infectious diseases of dogs and cats
H: The disease
- Bovine TB is caused by **Mycobacterium bovis** and is a **notifiable** disease and a **zoonosis**.
- It spreads mainly through the respiratory route between cattle, and between cattle and wildlife, especially **badgers**.
- Infected cattle may show few signs for a long time.
- Pasteurisation of milk prevents most human infection.
H: Testing
- The main test is the **single intradermal comparative cervical tuberculin (SICCT) test**: avian and bovine tuberculins are injected into the neck skin and the reaction is read after **72 hours**.
- Cattle with a greater reaction to bovine tuberculin are **reactors** and are removed; the herd faces movement restrictions.
- The **interferon-gamma blood test** is used alongside the skin test in some situations.
- England is divided into risk areas with different testing frequencies.
D: vet-siCCT
H: Control and debate
P: Control includes regular testing, slaughter of reactors with **compensation**, movement restrictions, **pre-movement testing** and biosecurity to reduce contact with wildlife. The government's strategy aims for England to be officially TB-free by **2038**. **Badger culling** to reduce TB in cattle has been controversial: supporters cite reductions in herd breakdowns in cull areas, while opponents point to welfare concerns and alternative measures. Government policy has moved towards **badger vaccination** and improved cattle testing. A cattle vaccine is being developed alongside tests to distinguish vaccinated from infected animals.
D: vet-tb-control
X: A herd breakdown.
> A routine skin test finds two reactors in a dairy herd in the High Risk Area.
> The reactors are removed and the farmer receives compensation.
> The herd is placed under movement restrictions and retested every 60 days.
> The farmer improves biosecurity, such as raising water troughs to reduce badger contact.
K: Bovine TB, caused by Mycobacterium bovis, is notifiable and zoonotic; the SICCT skin test, read at 72 hours, identifies reactors for removal; control includes testing, movement restrictions and biosecurity, with badger culling and vaccination debated, aiming for TB freedom in England by 2038.
!: Believing badgers are the only source of TB in cattle. Cattle-to-cattle spread is also important, which is why testing and movement controls matter.
EV: contested | The effectiveness and acceptability of badger culling as a TB control measure remain scientifically and publicly debated.
T: SICCT test | The single intradermal comparative cervical tuberculin skin test for bovine TB
T: Reactor | An animal that reacts positively to a TB test
T: Herd breakdown | When TB is confirmed or suspected in a herd, triggering restrictions
SUM: Mycobacterium bovis: notifiable and zoonotic.
SUM: Skin test read at 72 hours.
SUM: Testing, restrictions, biosecurity and wildlife policy.
SRC: Department for Environment, Food and Rural Affairs, Bovine TB eradication strategy for England | guidance | 2024 | https://www.gov.uk/government/collections/bovine-tb
SRC: Donnelly C. A. et al., "Positive and negative effects of widespread badger culling on tuberculosis in cattle", Nature 439(7078), 843–846 | primary | 2006
Q: What causes bovine tuberculosis? | Mycobacterium bovis.
Q: When is the SICCT skin test read? | After 72 hours.
M1#veterinary-u11-06-q1@1: Which wild animal is most associated with bovine TB in Britain? | The badger | The fox | The red deer | The hedgehog | Badgers are a wildlife reservoir of M. bovis in Britain.
M2#veterinary-u11-06-q2@2: What happens to a reactor in the SICCT test? | It is removed from the herd, with compensation paid | It is vaccinated against TB and kept in the herd | It is moved to another farm immediately for isolation | Nothing happens until it shows clinical signs of TB | Reactors are removed to stop further spread.
M3#veterinary-u11-06-q3@3: Which statement about bovine TB control is most accurate? | Both cattle-to-cattle and wildlife transmission must be addressed | Badgers are the only source of infection for cattle | Testing cattle has no effect on spread | TB cannot infect people in any way | Effective control targets all transmission routes.
MATCH2#veterinary-u11-06-q4@2: Match each measure to its purpose. | Skin testing = Detecting infected cattle ; Movement restrictions = Preventing spread between herds ; Pre-movement testing = Checking cattle before sale ; Raised water troughs = Reducing badger contact | Control combines several measures.
SA3#veterinary-u11-06-q5@2,3: Evaluate the measures used to control bovine TB in England. | Regular skin and blood testing with removal of reactors and compensation reduces infection within herds, and movement restrictions and pre-movement testing limit spread between herds. Biosecurity reduces contact with badgers. Badger culling has been associated with reduced breakdowns in some areas, but is controversial for welfare reasons and possible perturbation effects; policy is shifting to vaccination. Tests are imperfect, so some infected cattle are missed. A combination, with future cattle vaccination, is needed to meet the 2038 target. | Testing ; Movement controls ; Biosecurity ; Wildlife debate ; Limitations and future

## Bovine viral diarrhoea and Johne's disease
LV: Clinical · Application
S: Bovine viral diarrhoea and Johne's disease are endemic diseases that cause major losses in cattle. This lesson explains how each spreads, how they are detected and how herds can control or eradicate them.
O: Explain the role of persistently infected animals in BVD
O: Describe the cause, spread and testing of Johne's disease
O: Describe control and eradication schemes for BVD and Johne's
PRE: Bovine respiratory disease
H: Bovine viral diarrhoea
- BVD is caused by a **pestivirus** and causes immunosuppression, poor fertility, abortion and calf illness.
- If a cow is infected in roughly the first four months of pregnancy, the calf may be born **persistently infected (PI)**: it sheds huge amounts of virus for life without developing antibodies.
- PI animals are the main source of infection; many develop fatal **mucosal disease**.
- **Ear notch tissue tests** at birth identify PI calves for removal.
D: vet-bvd-pi
H: Johne's disease
- Caused by **Mycobacterium avium subspecies paratuberculosis (MAP)**.
- Calves are infected early in life, mainly through **faeces**, colostrum and milk, but signs of chronic diarrhoea and wasting usually appear only in adult cattle.
- Tests include milk or blood **ELISA** and faecal culture or PCR; tests are imperfect, especially early in infection.
D: vet-johnes
H: Control schemes
P: **BVD** can be eradicated by removing PI animals, vaccination and biosecurity. Scotland has had a compulsory BVD eradication scheme since 2013, and England has the voluntary industry scheme **BVDFree England**. For **Johne's**, the **National Johne's Management Plan** supports dairy farmers to assess risk, test, manage high-risk cows and improve calving and colostrum hygiene to reduce calf exposure. Both diseases highlight the importance of biosecurity when buying cattle.
D: vet-bvd-johnes-control
X: Finding a PI calf.
> A herd has poor fertility and frequent calf pneumonia.
> Ear notch testing of all new calves identifies one persistently infected calf.
> It is removed and the herd is vaccinated.
> Over the following year, fertility improves and calf disease falls.
K: BVD is spread mainly by persistently infected animals, found by ear notch testing and removed, with vaccination and biosecurity enabling eradication; Johne's disease, caused by MAP, infects calves early and shows signs in adults, controlled through testing and hygiene.
!: Assuming an antibody-negative animal cannot be spreading BVD. PI animals have no antibodies but shed large amounts of virus.
EV: established | Removing persistently infected animals is central to BVD eradication, as demonstrated by national schemes.
T: Persistently infected | An animal infected before birth that sheds BVD virus for life without antibodies
T: Ear notch test | A test on a small piece of ear tissue to detect BVD virus in calves
T: MAP | Mycobacterium avium subspecies paratuberculosis, the cause of Johne's disease
SUM: Find and remove PI calves.
SUM: Johne's: early infection, late signs.
SUM: Testing, vaccination, hygiene.
SRC: BVDFree England, About the scheme | guidance | 2024 | https://bvdfree.org.uk/
SRC: Action Group on Johne's, National Johne's Management Plan | guidance | 2024 | https://www.actiononjohnes.co.uk/
Q: What is a persistently infected BVD calf? | A calf infected before birth that sheds BVD virus for life without developing antibodies.
Q: How are Johne's disease bacteria mainly spread to calves? | Through faeces, and through contaminated colostrum and milk.
M1#veterinary-u11-07-q1@1: What kind of agent causes BVD? | A pestivirus | A bacterium | A protozoan parasite | A prion | Bovine viral diarrhoea is caused by a pestivirus, a type of RNA virus.
M2#veterinary-u11-07-q2@2: Why do Johne's disease signs usually appear only in adult cattle? | Infection in calfhood progresses slowly over years | Calves cannot be infected with the bacterium at any age | The disease infects only bulls, which are kept to adulthood | Signs in young stock are hidden by routine vaccination | Johne's disease has a long incubation period of several years.
M3#veterinary-u11-07-q3@3: Which measure is most important for eradicating BVD from a herd? | Identifying and removing persistently infected animals | Treating every animal in the herd with antibiotics | Ignoring calves and testing only the adult cattle | Feeding more concentrates to boost the cows' immunity | Persistently infected animals are the main source of BVD virus in a herd.
MATCH2#veterinary-u11-07-q4@2: Match each term to its disease. | Persistently infected calf = BVD ; Mucosal disease = BVD ; MAP = Johne's disease ; Chronic wasting in adults = Johne's disease | Each disease has key features.
SA2#veterinary-u11-07-q5@1,3: Explain how a dairy herd could eliminate BVD and reduce Johne's disease. | For BVD, ear notch test all calves to identify and remove persistently infected animals, test bought-in cattle, vaccinate breeding stock and maintain biosecurity, with schemes such as BVDFree England supporting progress. For Johne's, test the herd with milk ELISA, manage or cull high-risk cows, keep calving areas clean, separate calves quickly, feed colostrum from low-risk cows and avoid faecal contamination of feed, following the National Johne's Management Plan. | BVD testing ; Removal and vaccination ; Johne's testing ; Calf hygiene ; Schemes

## Fertility and herd health planning
LV: Clinical · Application
S: Good fertility and proactive herd health planning keep dairy and beef herds productive and healthy. This lesson explains fertility measures, the causes of poor fertility and how vets work with farmers on herd health plans.
O: Calculate and interpret key fertility measures
O: Identify common causes of poor fertility in dairy cows
O: Describe the purpose and contents of a herd health plan
PRE: Metabolic disease of dairy cows
H: Fertility measures
- **Calving interval**: time between calvings, often targeted around 365 to 400 days in dairy herds.
- **Submission rate**: the percentage of eligible cows served in each 21-day period.
- **Conception rate**: the percentage of services resulting in pregnancy.
- **Pregnancy rate** = submission rate × conception rate; for example 50% × 40% = 20%.
- Pregnancy rate is a key measure of how quickly cows get back in calf.
D: vet-pregnancy-rate
H: Causes of poor fertility
- Poor **heat detection**, reducing submission rate.
- **Negative energy balance** and poor body condition after calving.
- Uterine infections, such as metritis and endometritis.
- Lameness, mastitis and infectious diseases such as BVD.
D: vet-poor-fertility
H: Herd health planning
P: A **herd health plan** is a written, proactive plan agreed between the vet and farmer, reviewed regularly. It sets out disease risks, vaccination, parasite control, biosecurity, fertility management, mastitis and lameness control, and monitoring of key performance indicators. Herd health plans are required by farm assurance schemes such as **Red Tractor**. Regular fertility visits allow pregnancy diagnosis and early treatment of problem cows.
D: vet-herd-health-plan
X: Improving pregnancy rate.
> A dairy herd has a 21-day submission rate of 40% and a conception rate of 35%.
> Its pregnancy rate is 40% × 35% = 14%.
> Activity collars improve heat detection, raising submission to 60%.
> With the same conception rate, pregnancy rate rises to 21%.
K: Key fertility measures include calving interval, submission rate, conception rate and pregnancy rate (submission × conception); poor fertility often stems from heat detection, energy balance and disease; herd health plans set out proactive disease and fertility management.
!: Focusing only on conception rate. Poor heat detection and low submission rates are often the bigger problem.
EV: established | Pregnancy rate, combining submission and conception rates, is a robust measure of reproductive performance in dairy herds.
T: Submission rate | The percentage of eligible cows served in a 21-day period
T: Pregnancy rate | Submission rate multiplied by conception rate
T: Herd health plan | A written plan for proactive health management agreed by vet and farmer
SUM: Submission × conception = pregnancy rate.
SUM: Heat detection and energy balance matter.
SUM: Plan proactively with the vet.
SRC: Agriculture and Horticulture Development Board, In-calf: improving dairy herd fertility | guidance | 2024 | https://ahdb.org.uk/incalf
SRC: Red Tractor, Dairy Standards | standard | 2024 | https://redtractor.org.uk/standards/
Q: How is pregnancy rate calculated? | Submission rate multiplied by conception rate.
Q: What is a herd health plan? | A written, proactive plan agreed between vet and farmer covering disease, fertility and welfare.
M1#veterinary-u11-08-q1@1: Which measure is the percentage of eligible cows served in 21 days? | Submission rate | Conception rate | Calving interval | Culling rate | Submission rate reflects heat detection and service.
M2#veterinary-u11-08-q2@2: Why does negative energy balance after calving reduce fertility? | It delays the return to normal ovarian cycles | It increases the number of eggs released | It improves heat detection | It has no effect on reproduction | Poor energy status impairs ovulation and conception.
M3#veterinary-u11-08-q3@3: A herd's conception rate is good but its pregnancy rate is low. What is the most likely problem? | Poor heat detection and a low submission rate | Too many cows becoming pregnant | Excellent heat detection | Calving intervals that are too short | Pregnancy rate depends on submission as well as conception.
NUM2#veterinary-u11-08-q4@2: A herd has a 21-day submission rate of 50% and a conception rate of 40%. What is the pregnancy rate, in %? | 20 | 0 | % | Pregnancy rate = 0.5 × 0.4 = 0.2, which is 20%.
SA2#veterinary-u11-08-q5@1,3: Explain how a vet and farmer can improve fertility in a dairy herd. | Analyse records of calving interval, submission, conception and pregnancy rates to find the weak point. Improve heat detection with observation or activity monitors to raise submission. Manage body condition and the transition period to reduce negative energy balance, and treat uterine infections. Control lameness, mastitis and diseases such as BVD. Use regular fertility visits and a written herd health plan to set targets and review progress. | Records ; Heat detection ; Nutrition and transition ; Disease control ; Health planning

## Sheep health planning
LV: Clinical · Application
S: Flock health planning helps sheep farmers prevent disease and improve productivity. This lesson covers body condition scoring, vaccination, iceberg diseases and quarantine for bought-in sheep.
O: Use body condition scoring to manage ewes through the year
O: Describe key vaccinations and the iceberg diseases of sheep
O: Apply quarantine procedures for bought-in sheep
PRE: Fertility and herd health planning
H: Body condition
- **Body condition scoring (BCS)** on a scale of 1 (thin) to 5 (fat) assesses fat cover over the loin.
- Target scores vary through the year, for example around **3 to 3.5** for lowland ewes at mating.
- Poor condition reduces fertility and lamb survival; over-fat ewes have more lambing problems.
D: vet-sheep-bcs
H: Vaccination and iceberg diseases
- **Clostridial** vaccines protect against diseases such as pulpy kidney and tetanus.
- **Enzootic abortion** (*Chlamydia abortus*) and **toxoplasmosis** vaccines reduce abortion.
- **Iceberg diseases**, such as **Maedi Visna**, **caseous lymphadenitis (CLA)**, **ovine pulmonary adenocarcinoma (OPA)**, **Johne's** and **border disease**, are chronic and often hidden in the flock.
D: vet-sheep-vaccines
H: Quarantine
P: Bought-in sheep are a major source of disease. The SCOPS approach recommends **quarantining** incoming sheep, treating them for **sheep scab** and for roundworms with an effective anthelmintic, such as a newer group of wormer, then holding them off pasture before turning onto land that has carried sheep, to avoid bringing in **anthelmintic-resistant** worms. Isolate them for at least three weeks and check feet and condition. A written flock health plan agreed with the vet sets out vaccination, parasite control and biosecurity.
D: vet-sheep-quarantine
X: New rams.
> A farmer buys two new rams at a sale.
> He isolates them for three weeks, treats them for scab and worms using a quarantine treatment, and checks their feet.
> He blood tests them for Maedi Visna before mixing.
> This prevents bringing new diseases and resistant worms into the flock.
K: Flock health planning uses body condition scoring, clostridial and abortion vaccines, awareness of iceberg diseases and strict quarantine of bought-in sheep to prevent scab, resistant worms and chronic disease.
!: Mixing bought-in sheep straight into the flock. Quarantine prevents introducing scab, resistant worms and iceberg diseases.
EV: established | Quarantine treatments help prevent the introduction of anthelmintic-resistant worms into sheep flocks.
T: Body condition score | A 1 to 5 assessment of fat cover in sheep
T: Iceberg disease | A chronic disease that is often present unseen in a flock
T: Quarantine | Isolating and treating incoming animals before mixing them with the flock
SUM: Score body condition.
SUM: Vaccinate and watch for iceberg diseases.
SUM: Quarantine bought-in sheep.
SRC: Sustainable Control of Parasites in Sheep (SCOPS), Quarantine guidance | guidance | 2024 | https://www.scops.org.uk/
SRC: Agriculture and Horticulture Development Board, Sheep health and welfare | guidance | 2024 | https://ahdb.org.uk/sheep-health-and-welfare
Q: What scale is used for body condition scoring in sheep? | A 1 (thin) to 5 (fat) scale.
Q: Name two iceberg diseases of sheep. | Maedi Visna, caseous lymphadenitis, ovine pulmonary adenocarcinoma, Johne's or border disease.
M1#veterinary-u11-09-q1@1: Which vaccine protects sheep against pulpy kidney and tetanus? | A clostridial vaccine | A rabies vaccine | A foot-and-mouth vaccine | A bluetongue vaccine only | Clostridial vaccines cover several diseases.
M2#veterinary-u11-09-q2@2: Why are bought-in sheep quarantined before joining the flock? | They may bring in scab, resistant worms and iceberg diseases | They need time on the farm to grow a full fleece first | They are always healthier than the flock they are joining | Quarantine increases their market value when they are sold | Bought-in stock are a major disease risk.
M3#veterinary-u11-09-q3@3: Which pathogen causes enzootic abortion of ewes? | Chlamydia abortus | Staphylococcus aureus | Clostridium perfringens | Streptococcus uberis | Enzootic abortion is caused by Chlamydia abortus.
MATCH2#veterinary-u11-09-q4@2: Match each disease to its type. | Maedi Visna = Iceberg disease ; Pulpy kidney = Clostridial disease ; Enzootic abortion = Abortion disease ; Sheep scab = Parasitic disease | Flock plans address many disease types.
SA2#veterinary-u11-09-q5@1,3: Describe the main elements of a flock health plan. | Use body condition scoring to manage nutrition through mating, pregnancy and lactation. Vaccinate with clostridial vaccines and against enzootic abortion and toxoplasmosis where needed. Plan parasite control to reduce anthelmintic resistance. Monitor for iceberg diseases such as Maedi Visna and CLA. Quarantine and treat bought-in sheep for scab and worms before mixing. Review the plan with the vet regularly. | Body condition ; Vaccination ; Parasites ; Iceberg diseases ; Quarantine

## Lambing and neonatal lamb losses
LV: Clinical · Application
S: Lambing is the most important time of the sheep year, and lamb losses are a major welfare and economic issue. This lesson covers common causes of lamb death, colostrum management and pregnancy-related ewe diseases.
O: Describe the main causes of neonatal lamb losses
O: Explain colostrum and hypothermia management in lambs
O: Recognise twin lamb disease and other ewe problems around lambing
PRE: Sheep health planning
H: Causes of lamb losses
- **Starvation and hypothermia** (exposure), often linked, are leading causes.
- **Dystocia** (difficult birth), from large lambs or malpresentation.
- **Infections**, such as **watery mouth** (E. coli) and joint ill, from poor hygiene and colostrum.
- **Abortion** from infections such as enzootic abortion and toxoplasmosis.
D: vet-lamb-losses
H: Colostrum and warmth
- Lambs need about **50 mL/kg** of colostrum within the first few hours and around **200 mL/kg** in the first 24 hours.
- Weak or cold lambs may need stomach tubing.
- Hypothermic lambs: dry and warm; lambs over 5 hours old that are very cold may need an **intraperitoneal glucose** injection before warming, given by trained people.
D: vet-lamb-colostrum
D: vet-cold-lamb
H: Ewe problems
P: **Twin lamb disease (pregnancy toxaemia)** occurs in late pregnancy when ewes with multiple lambs cannot meet energy demands, causing dullness, blindness and recumbency; it is prevented by good nutrition guided by **scanning** results. **Hypocalcaemia**, prolapses and mastitis also occur. Good lambing hygiene, adequate staff, clean bedding, navel dipping and checking every lamb has had colostrum reduce losses.
D: vet-twin-lamb
X: A cold lamb.
> A shepherd finds a twin lamb weak and cold, with a rectal temperature of 36 °C, at 8 hours old.
> She dries the lamb and, as it is over 5 hours old and very cold, gives intraperitoneal glucose after training.
> The lamb is warmed in a warming box and then stomach-tubed with colostrum.
> It recovers and is returned to its mother.
K: Lamb losses are mainly from starvation, hypothermia, dystocia and infection; lambs need 50 mL/kg colostrum soon after birth and 200 mL/kg in 24 hours; twin lamb disease is prevented by nutrition matched to scanning results.
!: Warming a very cold lamb over 5 hours old without giving energy. It may have used its reserves, and warming without glucose can cause fatal hypoglycaemia.
EV: established | Ensuring adequate colostrum intake in the first hours of life reduces neonatal lamb mortality.
T: Dystocia | Difficult birth
T: Twin lamb disease | Pregnancy toxaemia in ewes carrying multiple lambs
T: Watery mouth | A bacterial disease of young lambs linked to poor colostrum intake
SUM: Starvation and hypothermia.
SUM: Colostrum: 50 then 200 mL/kg.
SUM: Feed ewes to scanning results.
SRC: Agriculture and Horticulture Development Board, Reducing lamb losses | guidance | 2024 | https://ahdb.org.uk/knowledge-library/reducing-lamb-losses
SRC: Dwyer C. M. et al., "Improving neonatal survival in small ruminants: science into practice", Animal 10(3), 449–459 | primary | 2016
Q: How much colostrum does a newborn lamb need in the first 24 hours? | About 200 mL per kg of body weight.
Q: What causes twin lamb disease? | Ewes carrying multiple lambs being unable to meet their energy needs in late pregnancy.
M1#veterinary-u11-10-q1@1: Which are leading causes of neonatal lamb death? | Starvation and hypothermia | Too much colostrum | Over-warm lambing sheds | Excessive shearing | Starvation and exposure are often linked.
M2#veterinary-u11-10-q2@2: How can farmers prevent twin lamb disease? | Feed ewes according to scanning results for lamb numbers | Feed all ewes exactly the same, whatever they are carrying | Reduce feeding in late pregnancy to keep lambs small | Shear the ewes in winter so they eat more forage | Ewes with twins or triplets need more energy.
M3#veterinary-u11-10-q3@3: Why are cold lambs over 5 hours old given glucose before warming? | They may have used their energy reserves, risking hypoglycaemia when warmed | Glucose slows their metabolism so they warm more gradually and safely | It replaces the need for colostrum entirely in lambs of this age | Glucose has antimicrobial effects that prevent infection while warming | Warming increases energy demand, which a lamb with no reserves cannot meet.
NUM2#veterinary-u11-10-q4@2: A lamb weighs 4 kg. How much colostrum does it need in the first 24 hours at 200 mL/kg, in mL? | 800 | 0 | mL | At 200 mL per kg, a 4 kg lamb needs 4 × 200 = 800 mL in 24 hours.
SA2#veterinary-u11-10-q5@1,3: Explain how a sheep farmer can reduce lamb losses. | Scan ewes and feed them according to lamb numbers to prevent twin lamb disease and ensure good colostrum and lamb birth weights. Vaccinate against abortion diseases and clostridial diseases. Provide clean, dry lambing areas and good hygiene, dip navels and check every lamb receives enough colostrum quickly, tubing weak lambs. Manage hypothermia promptly, with glucose for older cold lambs. Ensure enough skilled staff at lambing. | Nutrition and scanning ; Vaccination ; Hygiene ; Colostrum ; Hypothermia management

## Sheep scab, fly strike and lameness
LV: Clinical · Application
S: Sheep scab, blowfly strike and lameness are major welfare problems in UK sheep. This lesson explains their causes, diagnosis, treatment and prevention, including responsible use of medicines.
O: Describe the cause, diagnosis and control of sheep scab
O: Explain the prevention of blowfly strike
O: Describe the causes of lameness in sheep and the Five Point Plan
PRE: Sheep health planning
H: Sheep scab
- Caused by the mite **Psoroptes ovis**, which causes intense itching, wool loss and skin damage.
- Highly contagious; spreads by contact and contaminated objects.
- Diagnosed by skin scrapings or a **blood ELISA test**.
- Treated with injectable **macrocyclic lactones** or plunge dipping with organophosphates; resistance to some products has been reported, so correct diagnosis and use matter.
- Sheep scab is notifiable in Scotland.
D: vet-scab-strike
H: Blowfly strike
- Mainly caused by the greenbottle fly **Lucilia sericata**, whose larvae (maggots) feed on the sheep's skin.
- Risk is highest in warm, humid weather and in dirty fleeces.
- Prevention includes **dagging** or crutching, controlling worms and diarrhoea, and preventive products such as **insect growth regulators**.
- Strike causes severe suffering and can kill quickly.
H: Lameness
P: Common causes include **footrot** (*Dichelobacter nodosus*), **scald**, and **contagious ovine digital dermatitis (CODD)**. The **Five Point Plan** reduces lameness: **cull** repeatedly lame sheep, **quarantine** bought-in sheep, **treat** lame sheep promptly with appropriate antibiotics, **avoid** spreading infection at gathering points, and **vaccinate** against footrot. Routine foot trimming is no longer recommended for footrot, as it can delay healing and spread infection.
D: vet-five-point-plan
X: Itchy sheep.
> In autumn, several ewes are rubbing against fences and have patches of wool loss.
> Skin scrapings confirm Psoroptes ovis.
> The whole flock is treated with an effective injectable product, as mites spread easily.
> The farmer adds scab treatment to his quarantine routine for bought-in sheep.
K: Sheep scab is caused by Psoroptes ovis and treated flock-wide; blowfly strike is prevented by dagging, worm control and insect growth regulators; lameness from footrot, scald and CODD is reduced by the Five Point Plan.
!: Routinely trimming feet to treat footrot. This can delay healing and spread infection; prompt antibiotic treatment is recommended.
EV: established | Prompt antibiotic treatment of lame sheep with footrot, without foot trimming, reduces lameness in flocks.
T: Sheep scab | A contagious skin disease caused by the mite Psoroptes ovis
T: Blowfly strike | Infestation of a sheep's skin by fly larvae
T: Five Point Plan | A strategy to reduce lameness: cull, quarantine, treat, avoid, vaccinate
SUM: Scab: diagnose and treat the flock.
SUM: Prevent strike with hygiene and products.
SUM: Five Point Plan for lameness.
SRC: Sustainable Control of Parasites in Sheep (SCOPS), Sheep scab | guidance | 2024 | https://www.scops.org.uk/external-parasites/sheep-scab/
SRC: Kaler J. and Green L. E., "Farmers' practices and factors associated with the prevalence of all lameness and lameness attributed to interdigital dermatitis and footrot in sheep flocks in England in 2004", Preventive Veterinary Medicine 92(1–2), 52–59 | primary | 2009
Q: What causes sheep scab? | The mite Psoroptes ovis.
Q: What are the five points of the Five Point Plan for lameness? | Cull, quarantine, treat, avoid and vaccinate.
M1#veterinary-u11-11-q1@1: Which fly mainly causes blowfly strike in UK sheep? | The greenbottle Lucilia sericata | The common house fly Musca domestica | The horse fly Tabanus bovinus | The biting midge Culicoides | Greenbottle larvae feed on the skin of sheep with soiled fleeces.
M2#veterinary-u11-11-q2@2: Why is the whole flock treated when sheep scab is found? | The mites spread easily, so untreated sheep would reinfect others | Treating only one sheep is illegal in all of the UK | Scab only affects one sheep at a time | Treatment makes wool grow faster | Scab mites spread easily, so any untreated sheep can reinfect the flock.
M3#veterinary-u11-11-q3@3: What is the recommended treatment for a sheep lame with footrot? | Prompt treatment with an appropriate antibiotic, without routine trimming | Routine foot trimming to remove all the infected and underrun horn | Waiting until the next shearing to treat all the lame sheep together | Moving the lame sheep to a wetter field to soften the hooves | Trimming can delay healing and spread infection.
MATCH2#veterinary-u11-11-q4@2: Match each problem to its cause. | Sheep scab = Psoroptes ovis ; Footrot = Dichelobacter nodosus ; Blowfly strike = Lucilia sericata ; CODD = Treponema bacteria | Each problem has a specific cause.
SA2#veterinary-u11-11-q5@1,3: Explain how a sheep farmer can reduce lameness in the flock. | Follow the Five Point Plan: cull sheep that are repeatedly lame, quarantine and check bought-in sheep, treat lame sheep promptly with appropriate antibiotics and avoid routine trimming, avoid spreading infection at gathering areas such as handling pens and gateways, and vaccinate against footrot. Record lameness to monitor progress and work with the vet to identify causes such as footrot, scald and CODD. | Cull ; Quarantine ; Treat ; Avoid ; Vaccinate

## Goat medicine
LV: Clinical · Application
S: Goats are not simply small sheep: they have distinct diseases, behaviour and drug responses. This lesson covers key goat diseases, medicines and legal requirements.
O: Describe important infectious diseases of goats
O: Explain differences in drug use and the prescribing cascade for goats
O: Describe legal and welfare requirements, including disbudding
PRE: Sheep health planning
H: Important diseases
- **Caprine arthritis encephalitis (CAE)**: a viral disease causing arthritis and mastitis in adults and encephalitis in kids; spread through colostrum and milk.
- **Caseous lymphadenitis (CLA)**: abscesses in lymph nodes.
- **Johne's disease** and **enterotoxaemia** (clostridial disease).
- **Urolithiasis**: urinary stones, especially in castrated males fed concentrates.
- Goats are also susceptible to heavy worm burdens and **anthelmintic resistance**.
D: vet-goat-diseases
H: Medicines
- Few veterinary medicines are licensed for goats, so vets often prescribe under the **prescribing cascade**, using products licensed for other species.
- Goats metabolise some drugs faster than sheep, so doses may differ.
- Statutory **withdrawal periods** must be followed for milk and meat when using products under the cascade.
D: vet-goat-cascade
H: Law and welfare
P: In the UK, **disbudding** of goat kids must be carried out by a **veterinary surgeon** under anaesthesia, because the procedure is painful and the skull is thin. Goats are curious and active, and need shelter from rain, as their coats are less waterproof than sheep's. Keepers must register their holding and identify and record goat movements. Herd health planning, including CAE and CLA testing, helps protect dairy goat herds.
X: A lame dairy goat.
> A milking goat has swollen knees and reduced milk yield.
> Blood tests confirm CAE.
> The herd starts a control programme, testing all goats and feeding kids heat-treated colostrum.
> Infected goats are separated, and new stock are tested before purchase.
K: Key goat diseases include CAE, CLA, Johne's, enterotoxaemia and urolithiasis; few drugs are licensed for goats, so the cascade and withdrawal periods apply; disbudding must be done by a vet under anaesthesia.
!: Treating goats exactly like sheep. Goats differ in drug metabolism, disease and needs.
EV: established | Feeding heat-treated colostrum and separating kids can control CAE transmission in goat herds.
T: Caprine arthritis encephalitis | A viral disease of goats spread mainly through colostrum and milk
T: Prescribing cascade | The legal framework allowing vets to use medicines not licensed for a species
T: Withdrawal period | The time after treatment before milk or meat can enter the food chain
SUM: CAE, CLA, Johne's and stones.
SUM: Cascade and withdrawal periods.
SUM: Disbudding only by vets.
SRC: Veterinary Medicines Directorate, The cascade: prescribing unauthorised medicines | guidance | 2024 | https://www.gov.uk/guidance/the-cascade-prescribing-unauthorised-medicines
SRC: Harwood D. and Mueller K., Goat Medicine and Surgery, CRC Press | secondary | 2018
Q: How is caprine arthritis encephalitis mainly spread? | Through colostrum and milk from infected goats.
Q: Who may disbud goat kids in the UK? | Only a veterinary surgeon, under anaesthesia.
M1#veterinary-u11-12-q1@1: Which disease causes abscesses in goat lymph nodes? | Caseous lymphadenitis | Caprine arthritis encephalitis | Urolithiasis | Enterotoxaemia | Caseous lymphadenitis causes abscesses in lymph nodes and can spread in herds.
M2#veterinary-u11-12-q2@2: Why do vets often use the prescribing cascade for goats? | Few medicines are licensed specifically for goats | Goats cannot legally be given any medicines at all | All medicines for goats have been banned in the UK | The cascade is used only for pets, not farm animals | The cascade allows use of products licensed for other species.
M3#veterinary-u11-12-q3@3: Why are castrated male goats at risk of urolithiasis? | Concentrate-rich diets and a narrow urethra encourage urinary stones | High water intake concentrates their urine and forms stones | They are kept with females | They are always vaccinated | Diet and anatomy predispose males to stones.
MATCH2#veterinary-u11-12-q4@2: Match each disease to its feature. | CAE = Arthritis and encephalitis ; CLA = Lymph node abscesses ; Enterotoxaemia = Clostridial disease ; Urolithiasis = Urinary stones | Goat diseases differ from those of sheep.
SA2#veterinary-u11-12-q5@1,3: Explain why goats should not be treated simply as small sheep. | Goats have specific diseases such as CAE, and differ in behaviour, needing shelter from rain. Few medicines are licensed for goats, so vets use the cascade, and goats metabolise some drugs faster, so doses and withdrawal periods must be carefully set. Disbudding is legally restricted to vets under anaesthesia. Goats are prone to heavy worm burdens and resistance. Health planning should be tailored to goats. | Diseases ; Behaviour and housing ; Medicines ; Disbudding law ; Parasites

## Pig health and production
LV: Clinical · Application
S: Pig health depends on biosecurity, housing and careful medicine use. This lesson covers important pig diseases, biosecurity, welfare issues such as tail biting, and reducing antibiotic use.
O: Describe important endemic and exotic diseases of pigs
O: Explain biosecurity measures on pig units
O: Describe welfare issues and the reduction of antibiotic use in pigs
PRE: Notifiable diseases of livestock
H: Diseases
- **Endemic** diseases include **porcine reproductive and respiratory syndrome (PRRS)**, **porcine circovirus type 2**, **swine dysentery** and **enzootic pneumonia**.
- **Exotic notifiable** diseases include **African swine fever (ASF)**, which has spread across parts of Europe and Asia but has not been found in UK pigs, and **classical swine fever**.
- ASF has no vaccine in general use and causes very high mortality.
D: vet-pig-diseases
H: Biosecurity
- Control movements of people, vehicles, feed and pigs onto units.
- Showers or changing facilities and dedicated clothing for staff and visitors.
- Never feed **kitchen scraps** or catering waste to pigs: this is illegal and a major ASF risk.
- Quarantine incoming stock.
D: vet-pig-biosecurity
H: Welfare and antibiotics
P: **Tail biting** is a major welfare problem linked to barren environments, stocking density and health; UK law requires **environmental enrichment**, and tail docking must not be carried out routinely. **Antibiotic use** in UK pigs has fallen considerably through industry targets and the electronic medicine book (**eMB-Pigs**). The use of high-dose **zinc oxide** in feed to prevent post-weaning diarrhoea ended in 2022. Vaccination, better weaning management and biosecurity support lower antibiotic use.
D: vet-pig-welfare
X: Tail biting.
> A grower unit sees an outbreak of tail biting.
> The vet notes the pens have little enrichment and are crowded after a delayed sale.
> The farm adds straw and rooting materials and reduces stocking density.
> Bitten pigs are treated and the outbreak settles.
K: Pigs suffer endemic diseases such as PRRS and swine dysentery and face exotic threats such as African swine fever; strict biosecurity, including never feeding catering waste, is vital; enrichment reduces tail biting, and antibiotic use has fallen through stewardship.
!: Thinking feeding kitchen scraps to pigs is harmless. It is illegal and can spread African swine fever and foot-and-mouth disease.
EV: established | Providing manipulable enrichment such as straw reduces tail biting in pigs.
T: African swine fever | A highly lethal, notifiable viral disease of pigs with no widely used vaccine
T: Biosecurity | Measures to prevent disease entering or spreading on a farm
T: Environmental enrichment | Materials that allow pigs to root, chew and explore
SUM: Endemic and exotic diseases.
SUM: Biosecurity: no catering waste.
SUM: Enrichment and antibiotic stewardship.
SRC: Department for Environment, Food and Rural Affairs, African swine fever: how to spot and report the disease | guidance | 2024 | https://www.gov.uk/guidance/african-swine-fever
SRC: Veterinary Medicines Directorate, UK Veterinary Antibiotic Resistance and Sales Surveillance Report (UK-VARSS) | data | 2024 | https://www.gov.uk/government/collections/veterinary-antimicrobial-resistance-and-sales-surveillance
Q: Why must catering waste never be fed to pigs? | It is illegal and can spread diseases such as African swine fever and foot-and-mouth disease.
Q: What is environmental enrichment for pigs? | Materials such as straw that allow pigs to root, chew and explore.
M1#veterinary-u11-13-q1@1: Which pig disease is notifiable and has spread across parts of Europe? | African swine fever | Enzootic pneumonia | Swine dysentery | Porcine circovirus type 2 | African swine fever is a major exotic threat to UK pigs with no common vaccine.
M2#veterinary-u11-13-q2@2: Which measure most reduces tail biting? | Providing enrichment such as straw and rooting materials | Routinely docking every pig's tail in the first days | Keeping pens bare and stocked at higher densities | Removing all bedding so the pens stay cleaner | Enrichment meets pigs' need to root and explore.
M3#veterinary-u11-13-q3@3: Why did UK pig farms stop using high-dose zinc oxide in feed in 2022? | Concerns about environmental contamination and antimicrobial resistance | It had become far too expensive for most pig farmers to keep using | It improved growth too much, making the pigs overweight at slaughter | Pigs refused to eat feed containing it after weaning | Its use was phased out for environmental and resistance reasons.
MATCH2#veterinary-u11-13-q4@2: Match each disease to its type. | PRRS = Endemic viral disease ; Swine dysentery = Endemic bacterial disease ; African swine fever = Exotic notifiable disease ; Classical swine fever = Exotic notifiable disease | Pig diseases are endemic or exotic.
SA2#veterinary-u11-13-q5@1,3: Explain how pig units can protect themselves from African swine fever. | Strict biosecurity is essential: control movements of people, vehicles and pigs, use showers or changing facilities and dedicated clothing, and quarantine incoming stock. Never feed catering waste or kitchen scraps, which is illegal. Prevent contact with wild boar and secure feed and bedding. Staff and visitors should avoid bringing pork products onto the unit. Report any suspicion immediately to APHA, as ASF is notifiable and has no widely used vaccine. | Movements ; Hygiene ; No catering waste ; Wildlife ; Reporting

## Poultry health and avian influenza
LV: Clinical · Application
S: Poultry health is shaped by housing, biosecurity and the threat of avian influenza. This lesson covers key poultry diseases, avian influenza control and keepers' legal duties.
O: Describe key diseases and welfare issues in commercial and backyard poultry
O: Explain how avian influenza spreads and is controlled in Great Britain
O: Describe keepers' legal duties, including registration and reporting
PRE: Notifiable diseases of livestock
H: Poultry diseases
- **Avian influenza (bird flu)**: highly pathogenic strains such as **H5N1** cause high mortality and are notifiable.
- **Newcastle disease**: notifiable viral disease.
- **Salmonella**: controlled by the **National Control Programme** in commercial flocks.
- **Red mite**, coccidiosis and respiratory diseases are common problems.
- Welfare concerns include stocking density, lameness in fast-growing broilers and feather pecking.
D: vet-poultry-diseases
H: Avian influenza
- Wild birds, especially waterfowl, spread HPAI, with outbreaks often peaking in autumn and winter.
- The government can declare an **Avian Influenza Prevention Zone (AIPZ)**, requiring enhanced biosecurity and sometimes **housing measures** for all birds.
- Infected premises are culled, with protection and surveillance zones around them.
- Since 2021, Great Britain has experienced its largest avian influenza outbreaks on record.
D: vet-hpai-response
H: Keepers' duties
P: All bird keepers in Great Britain, including backyard keepers, must **register** their birds with APHA (registration became compulsory for all keepers in 2024). Keepers must **report** any suspicion of avian influenza or Newcastle disease immediately. Good biosecurity includes keeping wild birds away from feed and water, footdips, cleaning equipment and limiting visitors. Avian influenza can occasionally infect people, so dead wild birds should not be handled.
D: vet-keeper-duties
X: A backyard flock.
> A family keeps six hens in their garden.
> During an AIPZ with housing measures, they move the hens into a covered run.
> When two hens die suddenly and others have swollen heads, they report it to APHA.
> APHA investigates and the case is managed under notifiable disease rules.
K: Key poultry diseases include notifiable avian influenza and Newcastle disease, salmonella and red mite; avian influenza spread by wild birds is controlled through AIPZs, housing measures, culling and zones; all keepers must register and report suspicion.
!: Thinking small backyard flocks do not need to follow bird flu rules. All keepers must register, follow AIPZ measures and report suspicion.
EV: established | Wild waterfowl are a key reservoir for spreading highly pathogenic avian influenza to poultry.
T: Avian influenza | A viral disease of birds, with highly pathogenic strains that are notifiable
T: AIPZ | Avian Influenza Prevention Zone, requiring enhanced biosecurity
T: Housing measures | Legal requirements to keep birds indoors or under cover during high risk
SUM: Bird flu and Newcastle disease are notifiable.
SUM: AIPZ, housing, culling and zones.
SUM: Register and report.
SRC: Department for Environment, Food and Rural Affairs and Animal and Plant Health Agency, Bird flu (avian influenza): latest situation in England | guidance | 2025 | https://www.gov.uk/government/news/bird-flu-avian-influenza-latest-situation-in-england
SRC: Animal and Plant Health Agency, Register as a poultry or bird keeper | guidance | 2024 | https://www.gov.uk/government/publications/poultry-including-game-birds-registration-rules-and-forms
Q: What is an Avian Influenza Prevention Zone? | A zone declared by government requiring enhanced biosecurity, and sometimes housing of birds.
Q: Must backyard keepers register their birds in Great Britain? | Yes, all bird keepers must register with APHA.
M1#veterinary-u11-14-q1@1: Which poultry disease is notifiable in the UK? | Avian influenza | Red mite infestation | Coccidiosis | Feather pecking | Avian influenza must be reported immediately.
M2#veterinary-u11-14-q2@2: Why are outbreaks of avian influenza often seen in autumn and winter? | Migrating wild waterfowl bring the virus | Poultry eat less and lose immunity in winter | Cold weather spreads the virus through feed | Farms keep birds outdoors more in winter | Wild birds are a major source of infection.
M3#veterinary-u11-14-q3@3: What should a keeper do if several birds die suddenly with swollen heads? | Report the suspicion to APHA immediately | Wait a week to see whether more birds die | Bury the birds on site and say nothing | Move the flock to another farm at once | Suspected notifiable disease must be reported straight away.
MATCH2#veterinary-u11-14-q4@2: Match each measure to its purpose. | Housing measures = Keep birds away from wild birds ; Registration = Allow contact during outbreaks ; Culling infected flocks = Stop spread ; Footdips = Reduce entry of virus | Control combines several measures.
SA2#veterinary-u11-14-q5@1,3: Explain how avian influenza is controlled in Great Britain. | Wild birds spread highly pathogenic avian influenza, so government declares Avian Influenza Prevention Zones requiring biosecurity and, when risk is high, housing measures for all birds. All keepers must register and report suspicion immediately. APHA investigates suspected cases; infected premises are culled with compensation where appropriate, and protection and surveillance zones restrict movements. Surveillance of wild birds and good farm biosecurity reduce risk. | Wild birds ; AIPZ and housing ; Registration and reporting ; Culling and zones ; Biosecurity

## Notifiable diseases of livestock
LV: Clinical · Application
S: Some animal diseases are so serious that suspicion must be reported to the government. This lesson explains notifiable diseases, the duty to report and the measures used to control outbreaks.
O: Explain what a notifiable disease is and the legal duty to report
O: Name important notifiable diseases of livestock in Great Britain
O: Describe how outbreaks are controlled, using foot-and-mouth disease as an example
PRE: Bovine tuberculosis
H: Notifiable diseases
- A **notifiable disease** is one that must be reported to the government even on **suspicion**, under the **Animal Health Act 1981**.
- In England, reports go to the **Animal and Plant Health Agency (APHA)**.
- Failure to report is an offence.
D: vet-notifiable-livestock
H: Examples
- **Foot-and-mouth disease (FMD)**: cattle, sheep, pigs; blisters on feet and mouth.
- **Bovine tuberculosis**, **avian influenza**, **African and classical swine fever**.
- **Bluetongue**: spread by midges; serotype 3 cases were found in England from 2023.
- **Anthrax**, **rabies**, **sheep and goat pox** and **BSE**.
D: vet-notifiable-examples
H: Control
P: When disease is suspected, APHA investigates and may impose movement restrictions. If confirmed, control can include **culling** infected and exposed animals, **protection** and **surveillance zones**, national **movement standstills**, cleansing and disinfection and, for some diseases, **vaccination**. The **2001 foot-and-mouth outbreak** led to the culling of over 6 million animals and cost the UK economy billions of pounds, showing why early reporting and rapid response are vital. Vets play a central role in recognising and reporting disease.
D: vet-fmd-2001
X: Blisters on the feet.
> A vet examining lame sheep finds blisters on their feet and in their mouths.
> She suspects foot-and-mouth disease and immediately reports it to APHA, keeping all animals on the farm.
> APHA vets visit, take samples and impose restrictions.
> Tests rule out FMD, and the restrictions are lifted.
K: Notifiable diseases must be reported to APHA on suspicion under the Animal Health Act 1981; examples include FMD, bTB, avian influenza, swine fevers and bluetongue; control uses restrictions, culling, zones, standstills and sometimes vaccination.
!: Waiting for laboratory confirmation before reporting. The legal duty is to report suspicion immediately.
EV: established | The 2001 foot-and-mouth disease epidemic in the UK led to the culling of over 6 million animals.
T: Notifiable disease | A disease that must be reported to government on suspicion
T: Movement standstill | A ban on moving animals to prevent spread of disease
T: APHA | The Animal and Plant Health Agency, which deals with animal disease in Great Britain
SUM: Report suspicion to APHA.
SUM: FMD, TB, bird flu, swine fevers, bluetongue.
SUM: Restrict, cull, zone and vaccinate.
SRC: Animal Health Act 1981 | legislation | 1981 | https://www.legislation.gov.uk/ukpga/1981/22
SRC: Department for Environment, Food and Rural Affairs, Notifiable diseases in animals | guidance | 2024 | https://www.gov.uk/government/collections/notifiable-diseases-in-animals
Q: When must a notifiable disease be reported? | Immediately on suspicion, without waiting for confirmation.
Q: Which agency investigates notifiable disease reports in England? | The Animal and Plant Health Agency (APHA).
M1#veterinary-u11-15-q1@1: Which disease is spread by biting midges? | Bluetongue | Bovine tuberculosis | Johne's disease | Mastitis | Bluetongue virus is transmitted by Culicoides midges.
M2#veterinary-u11-15-q2@2: What is the legal duty for a vet who suspects foot-and-mouth disease? | Report it immediately to APHA | Wait for laboratory confirmation first | Treat the animals and tell no one | Move the animals to another farm | Suspicion alone triggers the duty to report.
M3#veterinary-u11-15-q3@3: What lesson did the 2001 foot-and-mouth outbreak teach? | Early reporting and rapid response are vital to limit spread | Notifiable diseases are minor problems that resolve alone | Movement controls are never useful against airborne spread | Culling is never used as a tool for controlling disease | Delays in detection and response allowed the 2001 outbreak to spread widely.
MATCH2#veterinary-u11-15-q4@2: Match each disease to its main species. | Foot-and-mouth disease = Cattle, sheep and pigs ; African swine fever = Pigs ; Avian influenza = Birds ; Bovine tuberculosis = Cattle | Notifiable diseases affect different species.
SA2#veterinary-u11-15-q5@1,3: Explain how notifiable animal disease outbreaks are controlled in Great Britain. | Anyone suspecting a notifiable disease must report it immediately to APHA under the Animal Health Act 1981. APHA investigates and restricts movements on the premises. If confirmed, control may include culling infected and exposed animals with compensation, protection and surveillance zones, national movement standstills, cleansing and disinfection and, for some diseases, vaccination. Contingency plans and surveillance support rapid response, as the 2001 FMD outbreak showed the cost of delay. | Reporting ; Investigation ; Culling and zones ; Standstills and vaccination ; Lessons of 2001
`;
