// School 8: Infection Prevention and Control. UK, as at 2026. Written to standard 2
// (docs/CURRICULUM_CONTENT_STANDARD.md). School 6 teaches the practical skills (hand hygiene technique,
// putting on PPE, aseptic technique); this school teaches the science, evidence and organisational systems
// behind them, and goes deeper. Infection prevention policies differ between organisations and the four UK
// nations (England's NIPCM, Scotland's NIPCM, and Welsh and Northern Irish manuals); follow your own and
// your infection prevention team's advice. Sources are listed with the edition known when written and are
// pending verification (docs/qa/nursing-sources.md).
export default `
## Microorganisms
S: Microorganisms are living things too small to see without a microscope. Most are harmless or helpful, but some cause disease. Infection prevention starts with understanding what they are, where they live and how they cause harm.
O: Describe the main groups of microorganisms and how they differ
O: Explain the difference between colonisation, infection and disease, and the role of the normal microbiome
O: Describe the factors that determine whether exposure leads to infection
PRE: Microbiology (School 2)
H: Main groups
- **Bacteria**: single-celled, without a nucleus; can live independently and reproduce rapidly.
- **Viruses**: not cells; genetic material in a protein coat that must enter host cells to reproduce.
- **Fungi**: yeasts and moulds, with cell structures closer to human cells, which makes them harder to treat.
- **Parasites**: protozoa (single-celled) and larger organisms such as worms and ectoparasites (lice, scabies mites).
- **Prions**: misfolded proteins (not living organisms) that cause rare, fatal brain diseases such as Creutzfeldt-Jakob disease and resist standard decontamination.
D: nurs-microbe-groups
H: Colonisation, infection and disease
- **Colonisation**: organisms live on or in the body without causing harm (for example, MRSA in the nose).
- **Infection**: organisms invade tissues and multiply, provoking an immune response.
- **Disease**: infection causes signs and symptoms.
- The **normal microbiome** (skin, gut, mouth, vagina) protects us by competing with harmful organisms; antibiotics and illness can disrupt it, allowing organisms such as *C. difficile* or *Candida* to overgrow.
H: Will exposure cause infection?
- **Virulence**: how harmful the organism is, including toxins and ways of evading immunity.
- **Infectious dose**: how many organisms are needed (very few for norovirus; many more for some bacteria).
- **Portal of entry**: broken skin, devices, mucous membranes.
- **Host susceptibility**: age, immunity, nutrition, chronic disease, invasive devices, surgery and medicines.
P: Healthcare settings concentrate susceptible people, invasive devices and organisms, which is why infection prevention and control is a core part of every nurse's practice.
D: nurs-infection-factors
K: Most microorganisms are harmless; infection depends on the organism, the dose, the route and the person's susceptibility.
!: Treating colonisation as infection. A positive swab without signs of infection doesn't always need treatment, though it may need precautions.
T: Colonisation | The presence of microorganisms on or in the body without causing tissue damage or illness
T: Virulence | The degree to which an organism can cause disease
T: Microbiome | The community of microorganisms living in and on the body
SUM: Bacteria, viruses, fungi, parasites and prions differ in structure and how they are controlled.
SUM: Colonisation, infection and disease are different stages.
SUM: Virulence, dose, route and host susceptibility decide whether infection occurs.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Gould D, Brooker C (eds), Infection Prevention and Control: applied microbiology for healthcare, 3rd edition, Red Globe Press | secondary | 2021
Q: What is the difference between colonisation and infection? | Colonisation is presence without harm; infection is invasion and multiplication with an immune response.
Q: Why are prions difficult to control? | They are misfolded proteins that resist standard decontamination methods.
M1#nursing-u08-01-q1@1: Which microorganisms can reproduce only inside host cells? | Viruses | Bacteria | Fungi | Protozoa | Viruses lack the machinery to reproduce independently and must use host cells.
M2#nursing-u08-01-q2@2: A patient's nasal swab grows MRSA, but they have no signs of infection. How is this best described? | Colonisation | Active infection needing urgent treatment | Disease | Contamination of the swab only | Organisms present without harm is colonisation, though precautions and decolonisation may follow local policy.
M2#nursing-u08-01-q3@3: Why are hospital patients more susceptible to infection than the general population? | Illness, invasive devices, surgery and medicines reduce their defences | Hospitals contain more bacteria in the air than most other buildings | Hospital patients have weaker skin because they wash less often | Hospital organisms are always more virulent than community ones | Many hospital patients have breaches in their defences and weakened immunity.
MATCH1#nursing-u08-01-q4@1: Match each organism group to an example. | Bacterium = Staphylococcus aureus ; Virus = Norovirus ; Fungus = Candida albicans ; Prion = Agent of Creutzfeldt-Jakob disease | Different groups need different prevention and treatment.

## Bacteria
S: Bacteria are single-celled organisms responsible for many healthcare-associated infections. Their structure, growth and ability to form spores and biofilms explain how they spread and why some are hard to remove.
O: Describe bacterial structure, classification and growth
O: Explain spores, toxins and biofilms and their significance in healthcare
O: Relate bacterial characteristics to infection prevention measures
PRE: Microorganisms
H: Structure and classification
- **Shape**: cocci (spheres, such as staphylococci in clusters and streptococci in chains), bacilli (rods, such as *E. coli*) and spirals.
- **Gram stain**: **Gram-positive** bacteria have a thick cell wall and stain purple; **Gram-negative** bacteria have a thinner wall with an outer membrane and stain pink. The outer membrane makes many Gram-negative bacteria naturally more resistant to some antibiotics.
- **Oxygen needs**: aerobic, anaerobic or both.
D: nurs-gram-stain
H: Growth
P: Bacteria divide by binary fission, some as often as every 20 minutes in ideal conditions. They thrive in warmth, moisture and nutrients, which is why damp equipment, standing water, wounds and devices can become reservoirs.
D: nurs-bacterial-growth
H: Spores, toxins and biofilms
- **Spores**: some bacteria (*Clostridioides difficile*, *Bacillus*) form tough, dormant spores that survive drying, heat and alcohol, persisting in the environment for months.
- **Toxins**: some bacteria release toxins that cause disease (*C. difficile* toxins damage the gut; some *Staphylococcus aureus* strains cause toxic shock).
- **Biofilms**: communities of bacteria attached to surfaces in a protective slime layer, especially on medical devices such as urinary catheters, central lines and prosthetic joints. Biofilms protect bacteria from antibiotics and the immune system, so device-related infections often need the device removed.
H: Implications for practice
- Spore-forming organisms need **soap and water** for hands and **sporicidal** (often chlorine-based) cleaning.
- Remove invasive devices as soon as they are no longer needed to reduce biofilm infections.
- Keep equipment clean and dry.
D: nurs-spores-toxins-biofilms
K: Bacteria are classified by shape and Gram stain; spores, toxins and biofilms explain why some are hard to remove and why devices are a major infection risk.
!: Using alcohol products alone where spore-forming bacteria are involved. Spores survive alcohol.
T: Gram stain | A staining method dividing bacteria into Gram-positive (thick wall) and Gram-negative (thin wall with outer membrane)
T: Spore | A dormant, highly resistant form some bacteria produce that survives harsh conditions
T: Biofilm | A community of bacteria attached to a surface and protected by a slime layer
SUM: Bacteria are classified by shape, Gram stain and oxygen needs.
SUM: Spores, toxins and biofilms affect how bacteria spread and resist treatment.
SUM: Use sporicidal cleaning, soap and water for spores, and remove devices promptly.
SRC: Gould D, Brooker C (eds), Infection Prevention and Control: applied microbiology for healthcare, 3rd edition, Red Globe Press | secondary | 2021
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
Q: What is a biofilm? | A community of bacteria attached to a surface, protected by a slime layer.
Q: What colour do Gram-negative bacteria stain? | Pink (red).
M1#nursing-u08-02-q1@1: Streptococci are which shape? | Cocci in chains | Rods | Spirals | Cocci in clusters | Streptococci are spherical bacteria arranged in chains; staphylococci form clusters.
M2#nursing-u08-02-q2@2: Why are infections of long-term urinary catheters hard to treat with antibiotics alone? | Bacteria form biofilms on the catheter that protect them | The catheter material breaks down most antibiotics | Urine dilutes the antibiotic so it can't reach the bladder | Catheter infections are usually caused by viruses | Biofilms shield bacteria, so catheter-associated infections often need the catheter changed or removed.
M2#nursing-u08-02-q3@3: Which cleaning approach is needed for a room after a patient with C. difficile? | Sporicidal cleaning, often chlorine-based | Alcohol wipes only | Dry dusting | Detergent alone with no further steps | C. difficile spores survive alcohol and many disinfectants; sporicidal agents are required.
TF2#nursing-u08-02-q4@2: Many Gram-negative bacteria are naturally more resistant to some antibiotics because of their outer membrane. | True | The outer membrane acts as a barrier that limits the entry of some antibiotics.

## Viruses
S: Viruses cause many common and serious infections, from colds and norovirus to influenza, hepatitis and HIV. Their structure and the way they spread determine how they are prevented and treated.
O: Describe viral structure and replication
O: Explain the differences between enveloped and non-enveloped viruses and why they matter for infection prevention
O: Describe prevention and treatment approaches for viral infections
PRE: Microorganisms
H: Structure and replication
- A virus is genetic material (**DNA or RNA**) in a protein coat (**capsid**); some also have a lipid **envelope**.
- To replicate, a virus attaches to a host cell, enters, uses the cell's machinery to make copies, and releases new viruses, often damaging the cell.
- Some viruses become **latent** and reactivate later (herpes simplex as cold sores; varicella zoster as shingles).
- RNA viruses such as influenza mutate rapidly, which is why flu vaccines are updated each year.
D: nurs-virus-replication
H: Enveloped and non-enveloped
- **Enveloped viruses** (influenza, SARS-CoV-2, HIV, hepatitis B and C, RSV) are generally more easily inactivated by alcohol, detergents and drying.
- **Non-enveloped viruses** (norovirus, rotavirus, adenovirus, hepatitis A) are tougher: they survive longer on surfaces and resist alcohol more, so **soap and water** and appropriate disinfectants (often chlorine-based) are needed.
D: nurs-enveloped-viruses
H: Prevention and treatment
- **Vaccination** (influenza, COVID-19, hepatitis B, MMR, RSV for some groups).
- **Standard and transmission-based precautions**, matched to the route of spread.
- **Antivirals** exist for some viruses (influenza, HIV, hepatitis B and C, herpes, COVID-19 in some people), but most viral infections are managed with supportive care.
- **Antibiotics do not treat viruses** and shouldn't be used for uncomplicated viral illness.
H: Viruses in healthcare
P: Norovirus causes frequent ward closures because it spreads easily, has a very low infectious dose and survives on surfaces. Respiratory viruses (influenza, RSV, SARS-CoV-2) spread among patients and staff each winter. Staff vaccination protects patients as well as staff.
K: Viruses replicate inside cells; enveloped viruses are easier to inactivate, while non-enveloped viruses such as norovirus need soap and water and stronger disinfectants.
!: Relying on alcohol hand rub during a norovirus outbreak. Norovirus is non-enveloped and resists alcohol; wash with soap and water.
T: Capsid | The protein coat surrounding a virus's genetic material
T: Enveloped virus | A virus with an outer lipid membrane, generally easier to inactivate
T: Latency | A dormant state in which a virus persists in the body and may later reactivate
SUM: Viruses need host cells to replicate; some become latent.
SUM: Non-enveloped viruses such as norovirus are tougher than enveloped viruses.
SUM: Vaccination and precautions prevent spread; antibiotics don't treat viruses.
SRC: UK Health Security Agency, Norovirus: guidance, data and analysis | guidance | 2024 | https://www.gov.uk/government/collections/norovirus-guidance-data-and-analysis
SRC: UK Health Security Agency, Immunisation against infectious disease (the Green Book) | guidance | 2026 | https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book
SRC: Gould D, Brooker C (eds), Infection Prevention and Control: applied microbiology for healthcare, 3rd edition, Red Globe Press | secondary | 2021
Q: Which is easier to inactivate with alcohol: an enveloped or non-enveloped virus? | An enveloped virus.
Q: Give an example of a virus that becomes latent. | Varicella zoster (reactivating as shingles) or herpes simplex.
M1#nursing-u08-03-q1@1: What is the protein coat of a virus called? | The capsid | The envelope | The cell wall | The nucleus | The capsid surrounds and protects the viral genetic material.
M2#nursing-u08-03-q2@2: Why does norovirus spread so easily on hospital wards? | It has a very low infectious dose and survives well on surfaces | It is killed within seconds by alcohol hand rub on hands | It only spreads by blood | It cannot survive outside the body for more than a minute | Norovirus is non-enveloped, survives on surfaces and needs only a few particles to infect.
M3#nursing-u08-03-q3@3: A ward has several patients with sudden vomiting and diarrhoea. Which hand hygiene method should staff use? | Soap and water, because norovirus resists alcohol | Alcohol rub only, because it is faster | Gloves instead of hand hygiene | Antiseptic wipes only | Suspected norovirus needs soap and water; alcohol rub isn't reliably effective against non-enveloped viruses.
MS2#nursing-u08-03-q4@2: Which are enveloped viruses? | Influenza ; HIV ; SARS-CoV-2 | Norovirus ; Rotavirus | Influenza, HIV and SARS-CoV-2 have lipid envelopes; norovirus and rotavirus don't.

## Fungi
S: Fungi include yeasts and moulds. They cause common minor infections and, in people with weakened immunity, life-threatening invasive disease. Some are increasingly resistant to treatment.
O: Distinguish yeasts from moulds and describe common fungal infections
O: Identify people at risk of invasive fungal infection
O: Describe infection prevention measures for fungal organisms, including Candida auris
PRE: Microorganisms
H: Yeasts and moulds
- **Yeasts** are single-celled; the commonest in healthcare is *Candida*, part of the normal flora of the mouth, gut, skin and vagina.
- **Moulds** grow as branching filaments; *Aspergillus* spores are found in the air, soil and dust.
H: Common and invasive infections
- **Superficial**: oral thrush, vaginal candidiasis, nappy rash, skin and nail infections (tinea).
- **Invasive**: candidaemia (bloodstream infection), often linked to central lines; invasive aspergillosis of the lungs in severely immunosuppressed people.
D: nurs-fungi-infections
H: Who is at risk
- People on **broad-spectrum antibiotics** (which disrupt normal bacteria, letting *Candida* overgrow).
- **Immunosuppressed** people: chemotherapy, transplant recipients, high-dose steroids, advanced HIV.
- People with **central venous catheters**, parenteral nutrition, diabetes, or in intensive care.
- Babies born prematurely.
H: Prevention
- Good oral care, especially in people using inhaled steroids or who are unwell.
- Antimicrobial stewardship to reduce unnecessary antibiotics.
- Careful line care and prompt removal of devices.
- Controlling dust during building work near immunosuppressed patients, to reduce *Aspergillus* exposure.
- *Candida auris* is an emerging, often drug-resistant yeast that spreads between patients in healthcare settings and persists on surfaces; it needs isolation, screening and enhanced cleaning according to UKHSA guidance and local policy.
D: nurs-fungal-risk
K: Yeasts like Candida and moulds like Aspergillus are usually harmless but cause serious invasive infection in vulnerable people; prevention relies on stewardship, device care and, for C. auris, strict control measures.
!: Ignoring oral thrush as trivial. It causes discomfort, affects eating and can signal immunosuppression or antibiotic effects.
T: Yeast | A single-celled fungus, such as Candida
T: Mould | A filamentous fungus, such as Aspergillus
T: Candida auris | An emerging, often multidrug-resistant yeast that spreads in healthcare settings
SUM: Fungi include yeasts and moulds.
SUM: Invasive fungal infections affect immunosuppressed people and those with devices.
SUM: Stewardship, device care, oral care and specific controls for C. auris reduce risk.
SRC: UK Health Security Agency, Candida auris: guidance for acute healthcare settings | guidance | 2024 | https://www.gov.uk/government/publications/candida-auris-laboratory-investigation-management-and-infection-prevention-and-control
SRC: Gould D, Brooker C (eds), Infection Prevention and Control: applied microbiology for healthcare, 3rd edition, Red Globe Press | secondary | 2021
Q: Name a common yeast and a common mould. | Candida (yeast) and Aspergillus (mould).
Q: Why do broad-spectrum antibiotics increase the risk of thrush? | They disrupt normal bacteria, allowing Candida to overgrow.
M1#nursing-u08-04-q1@1: Which fungus is a yeast? | Candida albicans | Aspergillus fumigatus | Staphylococcus aureus | Norovirus | Candida is a yeast; Aspergillus is a mould; the others aren't fungi.
M2#nursing-u08-04-q2@2: Which patient is at highest risk of invasive candidaemia? | A patient in intensive care with a central line and broad-spectrum antibiotics | A healthy adult with oral thrush after a short course of inhaled steroids | An outpatient with a fungal nail infection who is otherwise well | A woman with vaginal thrush after a three-day course of antibiotics | Central lines, antibiotics and critical illness are major risk factors.
M2#nursing-u08-04-q3@3: Why is Candida auris a particular concern in hospitals? | It spreads between patients, persists on surfaces and is often drug-resistant | It only affects plants | It is easily killed by any detergent used for routine cleaning | It only causes mild skin infections, never bloodstream infections | C. auris needs isolation, screening and enhanced cleaning under national and local guidance.
TF1#nursing-u08-04-q4@3: Good mouth care helps prevent oral thrush in people using inhaled steroids. | True | Rinsing and oral care reduce Candida overgrowth associated with inhaled steroids.

## Parasites
S: Parasites live on or in a host and benefit at the host's expense. In UK healthcare the most common are ectoparasites such as scabies and lice, alongside protozoa and worms, often linked to travel.
O: Distinguish protozoa, helminths and ectoparasites with examples
O: Describe the recognition and management of scabies and head lice in care settings
O: Recognise when travel-related parasitic infection, such as malaria, needs urgent action
PRE: Microorganisms
H: Types
- **Protozoa**: single-celled; examples include *Plasmodium* (malaria), *Giardia* and *Cryptosporidium* (diarrhoea), and *Toxoplasma*.
- **Helminths** (worms): threadworms (common in children in the UK), roundworms, tapeworms.
- **Ectoparasites**: live on the skin or hair: scabies mites, head and body lice, bed bugs.
D: nurs-parasite-types
H: Scabies
- Caused by a mite that burrows into the skin, causing intense itching (worse at night) and a rash, often between the fingers, at the wrists and around the waist.
- **Crusted scabies** in older, immunosuppressed or frail people involves huge numbers of mites and is highly infectious; rash may be crusted rather than itchy.
- Spread is mainly by prolonged skin-to-skin contact; crusted scabies can also spread via bedding and clothing.
- Management: treat the person and their close contacts at the same time, launder bedding and clothing, follow local policy; outbreaks in care homes need the infection prevention or health protection team.
D: nurs-scabies
H: Head lice
- Spread by head-to-head contact; common in children.
- Diagnosed by finding live lice with detection combing; treated by wet combing or approved products.
H: Travel-related infections
P: **Malaria** is a medical emergency in anyone with fever who has travelled to an endemic area, even months earlier. Ask about travel history in every febrile patient. *Plasmodium falciparum* can cause severe illness and death within hours, so urgent testing is essential.
K: Parasites include protozoa, worms and ectoparasites; manage scabies by treating contacts together and treat fever after travel to a malaria area as an emergency.
!: Missing a travel history in a patient with fever. Malaria can be fatal and needs urgent testing.
T: Ectoparasite | A parasite that lives on the outside of the host, such as scabies mites or lice
T: Crusted scabies | A severe, highly infectious form of scabies with very large numbers of mites
T: Protozoa | Single-celled parasitic organisms, such as Plasmodium
SUM: Parasites include protozoa, helminths and ectoparasites.
SUM: Scabies spreads by skin contact; treat contacts at the same time; crusted scabies is highly infectious.
SUM: Fever after travel to a malaria area needs urgent testing.
SRC: UK Health Security Agency, Guidance on the management of scabies cases and outbreaks in long-term care facilities and other closed settings | guidance | 2023 | https://www.gov.uk/government/publications/scabies-management-advice-for-health-professionals
SRC: UK Health Security Agency, Malaria: guidance, data and analysis | guidance | 2024 | https://www.gov.uk/government/collections/malaria-guidance-data-and-analysis
SRC: NICE Clinical Knowledge Summaries, Scabies | guidance | 2024 | https://cks.nice.org.uk/topics/scabies/
Q: How does scabies usually spread? | By prolonged skin-to-skin contact.
Q: What should be asked of every patient with fever? | Their recent travel history.
M1#nursing-u08-05-q1@1: Which is an ectoparasite? | Head louse | Plasmodium | Giardia | Threadworm | Head lice live on the outside of the host; the others live inside.
M2#nursing-u08-05-q2@2: A care home resident has crusted scabies. What is most important? | Prompt treatment of the resident and contacts, with enhanced precautions and involvement of the health protection team | Treat the resident only and wait to see whether any other residents or staff go on to develop symptoms | Apply moisturiser to the crusted areas and review the rash at the next routine GP visit to the home | Isolate the resident in their room and wait for the rash to settle before starting any treatment | Crusted scabies is highly infectious; coordinated treatment and outbreak management are needed.
M3#nursing-u08-05-q3@3: A man returned from West Africa two months ago and now has fever, headache and aches. What should the nurse ensure? | The travel history is reported so urgent malaria testing is arranged | He is reassured that two months is too long for malaria | He is advised to rest at home with paracetamol | He is tested only if the fever lasts a week | Malaria can present months after travel; falciparum malaria can be rapidly fatal.
MATCH1#nursing-u08-05-q4@1: Match each parasite to its type. | Plasmodium = Protozoan ; Threadworm = Helminth ; Scabies mite = Ectoparasite | Classifying parasites guides treatment and control.

## Transmission routes
S: Microorganisms spread from one place to another by specific routes. Knowing the route tells you which precautions break transmission.
O: Describe the main routes of transmission with examples
O: Distinguish droplet from airborne transmission and explain why it matters
O: Match transmission routes to appropriate precautions
PRE: Microorganisms
H: Main routes
- **Contact**: **direct** (skin to skin, such as MRSA on hands) or **indirect** via contaminated objects or surfaces (fomites, such as equipment, bed rails, door handles).
- **Droplet**: larger respiratory particles expelled when coughing, sneezing or talking, which travel short distances and land on mucous membranes or surfaces (such as influenza and pertussis).
- **Airborne**: very small particles (aerosols) that stay suspended in air and can be inhaled over longer distances (such as tuberculosis, measles and chickenpox).
- **Faecal-oral**: organisms in faeces reach the mouth via hands, food or water (norovirus, *C. difficile*, hepatitis A).
- **Bloodborne**: through blood or body fluids, by sharps injuries, mucous membrane exposure or sexual contact (hepatitis B, hepatitis C, HIV).
- **Vector-borne**: through insects such as mosquitoes (malaria); rare in UK healthcare.
- **Vertical**: from mother to baby during pregnancy, birth or breastfeeding.
H: Droplets and aerosols
P: The distinction between droplets and aerosols is a spectrum rather than a sharp line, and understanding of respiratory transmission has developed since COVID-19. In practice, UK guidance uses risk assessment: **droplet precautions** (fluid-resistant surgical masks) for many respiratory infections, and **airborne precautions** (respirators such as FFP3, fit-tested) for organisms spread by aerosols, and during **aerosol-generating procedures** on patients with suspected or known infections transmitted by the airborne route. Ventilation also matters.
H: Matching precautions to routes
- Contact: hand hygiene, gloves and aprons, cleaning of equipment and environment.
- Droplet: masks, spatial separation, respiratory hygiene.
- Airborne: respirators, single rooms ideally with negative pressure or good ventilation.
- Faecal-oral: hand washing with soap and water, food hygiene, environmental cleaning.
- Bloodborne: sharps safety, PPE for splash risk, vaccination against hepatitis B.
D: nurs-routes-precautions
K: Identify the route, then choose the precautions that break it; many organisms have more than one route.
!: Assuming every respiratory infection needs the same precautions. Precautions depend on the organism, the route and whether aerosol-generating procedures are performed.
T: Fomite | An object or surface that can carry infectious organisms
T: Aerosol | Very small particles that can remain suspended in the air and be inhaled
T: Vertical transmission | Transmission from mother to baby during pregnancy, birth or breastfeeding
SUM: Routes include contact, droplet, airborne, faecal-oral, bloodborne, vector-borne and vertical.
SUM: Droplet and airborne spread form a spectrum; guidance uses risk assessment.
SUM: Precautions must match the route of transmission.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, chapter 2: transmission-based precautions | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Antimicrobial Resistance and Healthcare Associated Infection (ARHAI) Scotland, National Infection Prevention and Control Manual | guidance | 2024 | https://www.nipcm.scot.nhs.uk/
Q: What is a fomite? | An object or surface that can carry infectious organisms, such as a stethoscope or bed rail.
Q: Give an example of an organism spread by the airborne route. | Tuberculosis, measles or chickenpox.
M1#nursing-u08-06-q1@1: Which route spreads norovirus? | Faecal-oral | Airborne only | Bloodborne | Vector-borne | Norovirus spreads by the faecal-oral route, through hands, surfaces, food and vomit aerosols.
M2#nursing-u08-06-q2@2: A stethoscope used on several patients without cleaning spreads MRSA. Which route is this? | Indirect contact via a fomite | Airborne via droplet nuclei | Direct contact skin to skin | Vector-borne via insects | Contaminated equipment transfers organisms between patients by indirect contact.
M2#nursing-u08-06-q3@3: Which precaution is needed when caring for a patient with suspected pulmonary tuberculosis? | Airborne precautions, including a fit-tested respirator and a suitable room | Gloves and an apron, with the door left open for ventilation | No precautions, as TB isn't infectious | A surgical mask for the patient only, with no staff precautions | TB spreads by the airborne route and needs airborne precautions per local policy.
MATCH2#nursing-u08-06-q4@3: Match each route to a key precaution. | Contact = Gloves, apron and hand hygiene ; Droplet = Fluid-resistant surgical mask ; Airborne = Fit-tested respirator ; Bloodborne = Safe sharps practice | Each route is broken by specific precautions.

## Chain of infection
S: The chain of infection is a model showing the six links needed for infection to spread. Infection prevention works by breaking one or more links, and it gives a structured way to analyse any infection risk.
O: Describe the six links in the chain of infection with healthcare examples
O: Identify interventions that break each link
O: Apply the chain of infection to analyse a clinical situation
PRE: Transmission routes
H: The six links
- **Infectious agent**: the organism (such as *S. aureus*, norovirus).
- **Reservoir**: where it lives and multiplies: people, animals, water, equipment, the environment.
- **Portal of exit**: how it leaves the reservoir: respiratory secretions, faeces, blood, wound exudate, skin scales.
- **Mode of transmission**: how it travels (contact, droplet, airborne and so on).
- **Portal of entry**: how it enters the new host: broken skin, mucous membranes, respiratory tract, invasive devices.
- **Susceptible host**: a person who can become infected.
D: nurs-chain-of-infection
H: Breaking the links
- Agent: accurate diagnosis, appropriate treatment, disinfection and sterilisation.
- Reservoir: environmental cleaning, decontamination of equipment, water safety, treating colonised or infected people.
- Portal of exit: covering wounds, respiratory hygiene, safe handling of body fluids and waste.
- Transmission: hand hygiene, PPE, isolation, cleaning, safe sharps.
- Portal of entry: aseptic technique, device care, wound care, removing devices promptly.
- Susceptible host: vaccination, nutrition, treating underlying conditions, skin integrity, mobility.
H: Applying the model
P: Consider a patient who develops a catheter-associated urinary tract infection. The agent may be gut bacteria; the reservoir the patient's own bowel or another patient; the portal of exit faeces; transmission via hands or a contaminated drainage bag; the portal of entry the catheter; the susceptible host an older person with a device. Every link offers a preventive action, and removing an unnecessary catheter breaks two (the portal of entry and the host's susceptibility).
K: Infection needs all six links; analysing each link shows where prevention can act, and breaking any one stops spread.
!: Focusing only on hand hygiene. It breaks one link; good practice addresses several links together.
T: Reservoir | The place where an organism lives and multiplies, such as a person, water or equipment
T: Portal of entry | The route by which an organism enters a new host, such as broken skin or a device
T: Susceptible host | A person who can become infected because their defences are insufficient
SUM: The six links are agent, reservoir, portal of exit, transmission, portal of entry and susceptible host.
SUM: Every link can be broken by specific actions.
SUM: Use the chain to analyse risks and choose prevention.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Royal College of Nursing, Infection prevention and control (RCN learning resources) | guidance | 2024 | https://www.rcn.org.uk/clinical-topics/Infection-prevention-and-control
Q: Which link does vaccination break? | The susceptible host.
Q: Which link does covering a wound with a dressing help break? | The portal of exit (and protects the portal of entry).
M1#nursing-u08-07-q1@1: In the chain of infection, a contaminated water tap is an example of what? | A reservoir | A portal of entry | A susceptible host | An infectious agent | A reservoir is where organisms live and multiply, such as water systems.
M2#nursing-u08-07-q2@2: Which intervention breaks the portal of entry link? | Aseptic technique when accessing an IV line | Vaccinating the patient | Cleaning the floor | Treating the organism with antibiotics | Aseptic technique protects the point where organisms could enter the body.
M3#nursing-u08-07-q3@3: Removing a urinary catheter that is no longer needed breaks which links? | The portal of entry and reduces host susceptibility | The infectious agent only | The reservoir only | None, because catheters don't affect infection | Without the catheter there is no device route into the bladder, and the person's risk falls.
SEQ1#nursing-u08-07-q4@1: Put the links in the chain of infection in order. | Infectious agent ; Reservoir ; Portal of exit ; Mode of transmission ; Portal of entry ; Susceptible host | The organism leaves its reservoir, travels, enters a new host and infects them if they are susceptible.

## Standard precautions
S: Standard infection control precautions (SICPs) are the basic measures used by all staff, for all people, at all times, whether or not infection is known. They are the foundation of infection prevention because many infections are unrecognised.
O: List the ten elements of standard infection control precautions in the national manuals
O: Explain the rationale for applying precautions universally
O: Describe how organisations support, monitor and audit standard precautions
PRE: Standard infection precautions (School 6)
H: Why universal
P: People can carry organisms such as bloodborne viruses, MRSA or norovirus without symptoms or a diagnosis. Applying the same baseline precautions to everyone protects people without relying on knowing who is infected, and avoids stigmatising particular groups.
H: The elements (UK national manuals)
- Patient placement and assessment for infection risk.
- Hand hygiene.
- Respiratory and cough hygiene.
- Personal protective equipment.
- Safe management of care equipment.
- Safe management of the care environment.
- Safe management of linen.
- Safe management of blood and body fluid spillages.
- Safe disposal of waste, including sharps.
- Occupational safety: prevention and exposure management (including sharps).
D: nurs-sicps
H: Standard and transmission-based precautions
P: **Transmission-based precautions** (contact, droplet, airborne) are added to SICPs when a specific infection is suspected or known. They never replace SICPs.
H: Organisational responsibilities
- In England, the **Health and Social Care Act 2008 Code of Practice on the prevention and control of infections** sets out what registered providers must do, and the Care Quality Commission checks compliance. Scotland, Wales and Northern Ireland have equivalent frameworks.
- Providers must have infection prevention teams, policies, training, audit and surveillance.
- **Audit** (such as hand hygiene and environmental audits) measures practice and drives improvement; results are fed back to teams.
H: Why compliance slips
P: Time pressure, staffing, lack of equipment or sinks, skin problems, poor role-modelling and a culture where challenge is difficult all reduce compliance. Improvement needs system fixes (available supplies, alcohol rub at the point of care) as well as education, and a culture where anyone, including patients, can prompt staff.
K: SICPs are ten baseline measures used for everyone, always; organisations must provide the systems, supplies, training and audit that make them happen.
!: Using SICPs only for patients known to be infectious. They apply to everyone, because infection is often unrecognised.
T: Standard infection control precautions | Baseline measures used by all staff for all people at all times to reduce infection risk
T: Transmission-based precautions | Extra measures added to standard precautions for known or suspected infections, by route
T: Audit | Systematic measurement of practice against a standard to identify where improvement is needed
SUM: SICPs apply to everyone, at all times, because infection is often unrecognised.
SUM: There are ten elements in the UK national manuals.
SUM: Organisations must provide systems, audit and a culture that support compliance.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, chapter 1: standard infection control precautions | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Department of Health and Social Care, The Health and Social Care Act 2008: code of practice on the prevention and control of infections and related guidance | guidance | 2022 | https://www.gov.uk/government/publications/the-health-and-social-care-act-2008-code-of-practice-on-the-prevention-and-control-of-infections-and-related-guidance
SRC: Antimicrobial Resistance and Healthcare Associated Infection (ARHAI) Scotland, National Infection Prevention and Control Manual | guidance | 2024 | https://www.nipcm.scot.nhs.uk/
Q: Why are standard precautions applied to everyone? | Because many infections are carried without symptoms or diagnosis, so precautions can't depend on knowing who is infected.
Q: Do transmission-based precautions replace standard precautions? | No. They are added to standard precautions.
M1#nursing-u08-08-q1@1: Which is one of the standard infection control precautions? | Safe management of blood and body fluid spillages | Isolating every patient in a side room on admission | Giving prophylactic antibiotics to every patient | Wearing an FFP3 respirator for every clinical task | Spillage management is one of the ten SICP elements.
M2#nursing-u08-08-q2@3: In England, which body checks that registered care providers meet infection prevention requirements? | The Care Quality Commission | The Nursing and Midwifery Council | The World Health Organization | The Health and Safety Executive alone | The CQC inspects providers against the Code of Practice on infection prevention and control.
M2#nursing-u08-08-q3@3: A ward's hand hygiene audit shows poor compliance. Which response is most likely to improve it? | Fixing system barriers such as rub at the point of care, with feedback, education and role-modelling | Disciplining the staff members with the lowest scores so that others follow the example | Stopping the audit for a few months so that staff feel less pressure and morale improves | Sending an email to all staff reminding them of the policy and the five moments | Sustained improvement addresses systems and culture as well as individual knowledge.
TF2#nursing-u08-08-q4@2: Standard precautions should only be used for patients with a confirmed infection. | False | They apply to everyone at all times because infection is often unrecognised.

## Hand hygiene
S: Hand hygiene is the most important measure for preventing healthcare-associated infection. This lesson looks beyond technique to the evidence, the science of skin flora, why compliance falls short and how organisations improve it.
O: Explain the evidence and history behind hand hygiene in healthcare
O: Distinguish resident from transient flora and how products act on them
O: Describe strategies, including the WHO multimodal approach, that improve hand hygiene compliance
PRE: Hand hygiene (School 6)
H: Evidence and history
P: In the 1840s, Ignaz Semmelweis showed that maternal deaths from puerperal fever fell sharply when doctors cleaned their hands with chlorinated lime between the mortuary and the delivery ward. Since then, studies have repeatedly linked better hand hygiene with fewer healthcare-associated infections, though compliance remains imperfect.
H: Skin flora
- **Transient flora** are picked up from people, surfaces and equipment, sit on the skin surface and are easily transferred; they cause most cross-infection and are removed by hand hygiene.
- **Resident flora** live deeper in the skin; they are less often harmful but matter in surgery, which is why **surgical hand antisepsis** is more thorough.
- **Alcohol-based hand rub** kills most bacteria and enveloped viruses rapidly and is gentler on skin than repeated washing; it doesn't reliably act on spores or some non-enveloped viruses.
- **Soap and water** removes organisms mechanically, including spores, which is why it is used for visible soiling and for *C. difficile* and norovirus.
D: nurs-rub-or-wash
H: Why compliance falls short
- Workload, staffing and interruptions.
- Lack of products at the point of care.
- Skin irritation (dermatitis), which also harbours more organisms.
- Over-reliance on gloves.
- Habits and culture, including lack of role-modelling by senior staff.
H: Improving compliance: the WHO multimodal strategy
- **System change**: alcohol rub at the point of care and sinks where needed.
- **Training and education**.
- **Evaluation and feedback**: audit with feedback to teams.
- **Reminders** in the workplace.
- **Institutional safety climate**: leadership commitment and patient involvement.
P: Patients and families may be invited to ask staff whether they have cleaned their hands; a positive response from staff supports a safety culture.
D: nurs-who-multimodal
K: Hand hygiene removes the transient flora that cause cross-infection; improvement needs a multimodal approach, not just reminders.
!: Wearing gloves instead of cleaning hands. Gloves can be contaminated and have micro-perforations; clean hands before and after.
T: Transient flora | Organisms picked up on the skin surface from the environment and others, easily removed and transferred
T: Resident flora | Organisms living in deeper skin layers, less easily removed
T: Multimodal strategy | An improvement approach combining system change, education, feedback, reminders and safety culture
SUM: Hand hygiene is the most important single measure against healthcare-associated infection.
SUM: It mainly removes transient flora; product choice depends on the organism and soiling.
SUM: The WHO multimodal strategy improves compliance through systems and culture.
SRC: World Health Organization, WHO Guidelines on Hand Hygiene in Health Care | guidance | 2009 | https://www.who.int/publications/i/item/9789241597906
SRC: World Health Organization, A guide to the implementation of the WHO multimodal hand hygiene improvement strategy | guidance | 2009 | https://www.who.int/publications/i/item/a-guide-to-the-implementation-of-the-who-multimodal-hand-hygiene-improvement-strategy
SRC: NICE QS61, Infection prevention and control (quality standard) | guidance | 2014 | https://www.nice.org.uk/guidance/qs61
Q: Which skin flora are mainly responsible for cross-infection? | Transient flora.
Q: Name the five components of the WHO multimodal hand hygiene strategy. | System change, training and education, evaluation and feedback, reminders, and institutional safety climate.
M1#nursing-u08-09-q1@2: Which flora does routine hand hygiene mainly remove? | Transient flora | Resident flora only | All organisms in the deepest skin layers | None, as hand hygiene only removes dirt | Transient organisms on the skin surface are easily removed and are the main cause of cross-infection.
M2#nursing-u08-09-q2@1: What did Semmelweis demonstrate? | Hand cleaning between the mortuary and delivery ward reduced maternal deaths | Wearing gloves for deliveries reduced infections among midwives and doctors | Childbed fever was spread mainly through the air on poorly ventilated wards | Alcohol rub killed spores that soap and water could not remove from hands | His work showed the link between contaminated hands and puerperal fever.
M3#nursing-u08-09-q3@3: A nurse develops cracked, sore hands and starts skipping hand hygiene. What is the best response? | Report to occupational health, use emollients and suitable products, and keep cleaning hands as required | Stop hand hygiene until the skin has fully healed, then restart it gradually over a week | Wear gloves all day instead of cleaning the hands, changing them only when visibly dirty | Rinse the hands with water only, to avoid soap and alcohol until the skin improves | Damaged skin harbours organisms; occupational health support and skin care allow safe hand hygiene to continue.
MS2#nursing-u08-09-q4@3: Which are components of the WHO multimodal strategy? | Alcohol rub at the point of care ; Audit with feedback ; Leadership and safety climate | Punishing individuals ; Removing sinks | Multimodal improvement combines system change, education, feedback, reminders and culture.

## PPE
S: Personal protective equipment protects staff and patients from exposure to infectious organisms and hazardous substances. This lesson covers the legal basis, the hierarchy of controls, selection by risk and the evidence on how PPE is used and misused.
O: Explain the legal framework and the place of PPE in the hierarchy of controls
O: Select PPE by risk assessment, including when respiratory protective equipment and fit testing are needed
O: Recognise common misuse of PPE, including glove overuse, and its consequences
PRE: Personal protective equipment (School 6)
H: Legal framework
- The **Personal Protective Equipment at Work Regulations 1992** (as amended) and **COSHH 2002** (Control of Substances Hazardous to Health, which covers biological agents) require employers to assess risk and provide suitable PPE, training and fit testing where needed.
- Employees must use PPE as trained and report defects.
H: The hierarchy of controls
P: PPE is the **last line of defence**. Before it come **elimination** (for example, removing an unnecessary device), **substitution**, **engineering controls** (ventilation, safety-engineered sharps, single rooms) and **administrative controls** (policies, training, vaccination, cohorting). PPE works only if it is chosen correctly, fits, and is put on and removed correctly.
D: nurs-hierarchy-of-controls
H: Selection by risk
- **Gloves**: when contact with blood, body fluids, non-intact skin, mucous membranes or hazardous drugs is anticipated.
- **Aprons or gowns**: when clothing may be contaminated; long-sleeved fluid-repellent gowns where there is a risk of extensive splashing.
- **Eye and face protection**: when splashing to the face is possible.
- **Fluid-resistant surgical masks (FRSM)**: for droplet precautions and splash protection.
- **Respirators** (FFP3, or FFP2 where guidance allows): for airborne precautions and aerosol-generating procedures on patients with relevant infections. Respirators must be **fit-tested** for the wearer and **fit-checked** each time they are put on.
D: nurs-ppe-by-exposure
H: Misuse and its harms
- **Glove overuse**: wearing gloves when not needed, or between patients, spreads organisms, wastes resources and increases waste and skin damage. Campaigns such as "Gloves Off" aim to reduce unnecessary use.
- **Touching the face or surroundings** while wearing contaminated PPE.
- **Incorrect removal**, which causes self-contamination; removal order and hand hygiene matter.
- **Wearing PPE outside the care area**.
K: PPE is the last line in the hierarchy of controls; select it by risk, fit-test respirators, and avoid unnecessary glove use.
!: Wearing the same gloves between tasks or patients. Gloves are single-use for a single task; remove them and clean hands.
T: Hierarchy of controls | An ordered approach to controlling hazards: elimination, substitution, engineering, administrative controls, then PPE
T: Fit testing | A test confirming that a specific respirator model forms an adequate seal on the wearer's face
T: COSHH | The Control of Substances Hazardous to Health Regulations 2002, covering hazardous substances including biological agents
SUM: Employers must assess risk and provide suitable PPE and training.
SUM: PPE is the last line of defence after other controls.
SUM: Select PPE by risk; fit-test respirators; avoid glove overuse.
SRC: Control of Substances Hazardous to Health Regulations 2002 (COSHH) | legislation | 2002 | https://www.legislation.gov.uk/uksi/2002/2677
SRC: Personal Protective Equipment at Work Regulations 1992 (as amended 2022) | legislation | 2022 | https://www.legislation.gov.uk/uksi/1992/2966
SRC: Health and Safety Executive, Respiratory protective equipment at work: a practical guide (HSG53) | guidance | 2013 | https://www.hse.gov.uk/pubns/books/hsg53.htm
SRC: Royal College of Nursing, Glove awareness: tools for appropriate glove use | guidance | 2023 | https://www.rcn.org.uk/
Q: Where does PPE sit in the hierarchy of controls? | Last, after elimination, substitution, engineering and administrative controls.
Q: What is the difference between fit testing and a fit check? | Fit testing confirms a respirator model seals on the wearer; a fit check is done each time it is put on.
M1#nursing-u08-10-q1@1: Which regulations cover exposure to biological agents at work? | COSHH 2002 | RIDDOR 2013 only | The Mental Capacity Act 2005 | The Equality Act 2010 | COSHH requires employers to assess and control exposure to hazardous substances, including biological agents.
M2#nursing-u08-10-q2@2: Which PPE is needed for an aerosol-generating procedure on a patient with suspected airborne infection? | A fit-tested respirator, eye protection, gown and gloves | A fluid-resistant surgical mask, apron and gloves | A surgical mask and visor with no gown or gloves | An apron and gloves, with a mask if available | Aerosol-generating procedures on such patients need respiratory protection per national and local guidance.
M2#nursing-u08-10-q3@3: A healthcare support worker wears gloves to give out meal trays. What is the problem? | Gloves aren't needed and may spread organisms between patients | There is no problem, as gloves always give extra protection | Gloves should be double, as food trays are high-risk items | An apron should be worn instead, as gloves are not enough | Unnecessary glove use doesn't protect anyone and can transfer organisms, as well as increasing waste.
SEQ2#nursing-u08-10-q4@1: Put the hierarchy of controls in order, from most to least effective. | Elimination ; Substitution ; Engineering controls ; Administrative controls ; Personal protective equipment | Controls that remove the hazard are more effective than those relying on people wearing equipment correctly.

## Isolation precautions
S: Isolation and cohorting separate people with infections from others to stop spread. They protect patients and staff but have real costs for the isolated person, so decisions need risk assessment and regular review.
O: Explain source isolation, protective isolation and cohorting
O: Prioritise single rooms using risk assessment
O: Minimise the psychological and clinical harms of isolation
PRE: Transmission routes
H: Types of isolation
- **Source isolation**: separating a person with a known or suspected infection to protect others (such as *C. difficile*, norovirus, influenza, TB).
- **Protective isolation**: protecting a highly vulnerable person, such as someone with severe neutropenia, from organisms in the environment.
- **Cohorting**: grouping people with the same infection together in a bay with dedicated staff, used when single rooms are insufficient, such as in norovirus outbreaks.
- **Negative pressure rooms** draw air in to contain airborne organisms (TB, measles); **positive pressure** rooms protect immunosuppressed patients.
D: nurs-isolation-types
H: Prioritising single rooms
- Single rooms are limited, so organisations use a priority system based on the organism, how easily it spreads, symptoms (such as diarrhoea or cough) and the vulnerability of other patients.
- Typically high priority: diarrhoea or vomiting of possible infective origin, suspected or confirmed airborne infections, multidrug-resistant organisms with high transmission risk.
- Isolate **on suspicion**, not on confirmation: waiting for results allows spread.
H: Running isolation
- Clear signage that protects confidentiality (state the precautions, not the diagnosis).
- Dedicated equipment where possible; PPE available at the door.
- Keep the door closed for airborne infections.
- Clean and decontaminate the room after discharge, using the appropriate agent.
- Review the need for isolation regularly, and stop it when no longer required.
H: The harms of isolation
P: Isolated patients receive fewer visits from staff, have more falls, pressure ulcers and adverse events in some studies, and experience anxiety, depression, loneliness and stigma. Explain why isolation is needed, visit regularly, maintain communication, make sure call bells are in reach, support visitors with the right precautions, and include the person's mental health in assessment.
D: nurs-isolation-harms
K: Isolate on suspicion using a risk-based priority system, run isolation well, review it regularly and actively reduce its harms.
!: Waiting for laboratory confirmation before isolating a patient with diarrhoea. Isolate on suspicion.
T: Source isolation | Separating a person with an infection to prevent spread to others
T: Protective isolation | Separating a vulnerable person to protect them from infection
T: Cohorting | Grouping patients with the same infection together, with dedicated staff
SUM: Source isolation protects others; protective isolation protects the vulnerable person.
SUM: Prioritise single rooms by risk and isolate on suspicion.
SUM: Review isolation regularly and reduce its psychological and clinical harms.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, chapter 2: transmission-based precautions and patient placement | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Purssell E, Gould D, Chudleigh J, Impact of isolation on hospitalised patients who are infectious: systematic review with meta-analysis, BMJ Open 10:e030371 | primary | 2020 | https://bmjopen.bmj.com/content/10/2/e030371
Q: What is cohorting? | Grouping patients with the same infection together in one area with dedicated staff.
Q: When should a patient with diarrhoea of possible infective cause be isolated? | On suspicion, without waiting for laboratory confirmation.
M1#nursing-u08-11-q1@1: A patient with severe neutropenia is placed in a single room to protect them. What is this called? | Protective isolation | Source isolation | Cohorting | Quarantine of staff | Protective isolation reduces a vulnerable person's exposure to organisms.
M2#nursing-u08-11-q2@2: There is one side room free. Which patient should usually take priority? | A patient with new, unexplained diarrhoea | A patient with a healed wound | A patient waiting for routine discharge | A patient with a long-standing dry cough already investigated | Diarrhoea of possible infective cause spreads easily and is a high priority for isolation.
M3#nursing-u08-11-q3@3: A patient in source isolation for a week becomes withdrawn and tearful and says no one comes in. What should the nurse do? | Review the need for isolation, increase contact and communication, and assess mood | Keep the door closed and limit visits further, to reduce the risk of spreading infection | Move the patient into an open bay straight away, without assessing the infection risk | Document the low mood in the notes and continue the isolation plan without changes | Isolation has psychological harms; review its necessity and actively support the person.
TF2#nursing-u08-11-q4@3: Signs on isolation room doors should state the patient's diagnosis. | False | Signs should state the precautions needed, protecting the person's confidentiality.

## Aseptic technique
S: Aseptic technique prevents microorganisms being introduced into susceptible sites during clinical procedures. This lesson looks at the principles, frameworks and evidence behind it, and how organisations ensure competence.
O: Distinguish asepsis, clean technique and sterile technique
O: Explain the principles of the Aseptic Non Touch Technique (ANTT) framework and risk assessment
O: Describe how competence in aseptic technique is assured and why it matters for device-related infection
PRE: Aseptic technique (School 6)
H: Terms
- **Asepsis**: the absence of pathogenic organisms in a defined area.
- **Aseptic technique**: practices that prevent the introduction of pathogens into key sites and key parts.
- **Sterile technique**: maintaining a sterile field, used in theatres and some high-risk procedures.
- **Clean technique**: a term used inconsistently in the literature; many organisations now use the **ANTT** framework to standardise practice.
H: ANTT principles
- Identify and protect **key parts** (parts of equipment that must remain free of organisms, such as a syringe tip) and **key sites** (such as an insertion site or open wound).
- **Non-touch**: key parts and sites are never touched directly, or are touched only with sterile gloves when unavoidable.
- **Aseptic fields**: general (to promote asepsis) or critical (to ensure it), chosen by risk.
- **Standard ANTT** for technically simple, short procedures with few key parts; **surgical ANTT** for complex, longer procedures with many or large key parts.
- Risk assessment decides the approach, gloves and field for each procedure.
D: nurs-antt-choice
H: Why it matters
P: Peripheral and central venous catheters, urinary catheters, surgical wounds and ventilators are major routes for healthcare-associated infection. Bloodstream infections linked to vascular devices are serious and largely preventable. Care bundles (such as for central line insertion and maintenance) combine aseptic technique with other evidence-based steps.
H: Assuring competence
P: Organisations should train staff in a standardised aseptic technique and assess competence, with periodic reassessment and audit. Students learn and are assessed under supervision; until competence is assessed and confirmed, they shouldn't perform aseptic procedures independently.
K: Aseptic technique protects key parts and key sites; ANTT standardises practice through risk assessment, and organisations must train and assess competence.
!: Touching a key part with a gloved hand because "the gloves are clean". Non-sterile gloves aren't sterile; protect key parts with a non-touch approach.
T: Key part | A part of equipment that must remain free of organisms, such as a needle or syringe tip
T: Key site | A site on the patient that must be protected, such as an insertion site or open wound
T: Aseptic field | A controlled working area that promotes or ensures asepsis during a procedure
SUM: Aseptic technique protects key parts and key sites from contamination.
SUM: ANTT uses standard or surgical approaches chosen by risk assessment.
SUM: Device-related infections are largely preventable; competence must be trained and assessed.
SRC: Association for Safe Aseptic Practice, The ANTT Clinical Practice Framework | guidance | 2023 | https://www.antt.org/
SRC: NICE CG139, Healthcare-associated infections: prevention and control in primary and community care | guidance | 2017 | https://www.nice.org.uk/guidance/cg139
SRC: Loveday HP and others, epic3: national evidence-based guidelines for preventing healthcare-associated infections in NHS hospitals in England, Journal of Hospital Infection 86(S1) | guidance | 2014 | https://doi.org/10.1016/S0195-6701(13)60012-2
Q: What is a key part in ANTT? | A part of equipment that must remain free of organisms, such as a syringe tip.
Q: When is surgical ANTT used? | For technically complex, longer procedures with many or large key parts.
M1#nursing-u08-12-q1@2: What is the core principle of ANTT? | Protecting key parts and key sites by not touching them | Always using sterile gloves for every procedure | Cleaning the floor before procedures | Using antibiotics before procedures | Non-touch protection of key parts and sites is the central principle.
M2#nursing-u08-12-q2@2: What decides whether a procedure needs standard or surgical ANTT? | A risk assessment of technical complexity, duration and key parts | The patient's age and how long they have been in hospital | The time of day and how busy the ward is at the time | Whether the patient is already known to have an infection | Risk assessment determines the aseptic approach.
M2#nursing-u08-12-q3@3: Why are care bundles used for central line insertion and maintenance? | They combine evidence-based steps, including asepsis, to reduce bloodstream infections | They replace the need for aseptic technique when the line is accessed by trained staff | They limit the time any central line may stay in to a single day to prevent infection | They are used mainly for audit and do not change how the line is actually cared for | Bundles group several proven measures that together reduce device-related infection.
TF1#nursing-u08-12-q4@1: Non-sterile gloves are sterile enough to touch key parts directly. | False | Non-sterile gloves aren't sterile; key parts should be protected by a non-touch technique.

## Sterilisation
S: Sterilisation destroys all microorganisms, including bacterial spores. It is required for instruments that enter sterile body tissues or the bloodstream. Nurses need to understand it to handle sterile items safely and recognise when sterility may be compromised.
O: Explain the Spaulding classification of risk for equipment
O: Describe common sterilisation methods and their uses
O: Check the integrity of sterile items and handle single-use and reusable devices correctly
PRE: Chain of infection
H: Spaulding classification
- **High risk (critical)**: items that enter sterile tissue or the vascular system (surgical instruments, implants, needles): need **sterilisation**.
- **Medium risk (semi-critical)**: items in contact with mucous membranes or non-intact skin (some endoscopes, vaginal specula): need high-level **disinfection** or sterilisation.
- **Low risk (non-critical)**: items in contact with intact skin (blood pressure cuffs, stethoscopes): need **cleaning**, and disinfection if contaminated.
D: nurs-spaulding
H: Sterilisation methods
- **Steam under pressure (autoclaving)**: the most common method for heat-tolerant instruments, in sterile services departments.
- **Low-temperature methods** (such as hydrogen peroxide gas plasma or ethylene oxide) for heat-sensitive items.
- **Irradiation**, used by manufacturers for many single-use items.
- Reusable instruments are decontaminated in accredited **sterile services** departments following national technical guidance, with tracking and traceability.
H: Using sterile items safely
- Check packaging is **intact, dry and in date**, and that indicators show it has been processed.
- Open sterile items without contaminating the contents.
- Don't use items that have been dropped, wet or damaged.
H: Single-use and reusable devices
- A device marked **single use** (a "2" in a circle) must not be reprocessed and reused; **single patient use** devices can be used more than once on the same patient only.
- Reusable instruments must be returned to sterile services for reprocessing; don't attempt to clean them in clinical areas unless local procedures specify it.
- Prion diseases need special handling of instruments used on high-risk tissues, under national guidance.
K: Sterilise items that enter sterile tissue; check sterile packs are intact, dry and in date; never reuse single-use devices.
!: Reusing a single-use device to save money or time. It may be unsafe and isn't permitted.
T: Sterilisation | A process that destroys all microorganisms, including spores
T: Spaulding classification | A system classifying equipment as high, medium or low risk to decide the level of decontamination needed
T: Single-use device | A device intended to be used once on one patient and then discarded
SUM: Spaulding classifies equipment as high, medium or low risk.
SUM: Steam sterilisation is most common; low-temperature methods suit heat-sensitive items.
SUM: Check sterile packs before use and never reprocess single-use devices.
SRC: Department of Health and Social Care, Health Technical Memorandum 01-01: management and decontamination of surgical instruments (medical devices) used in acute care | guidance | 2016 | https://www.england.nhs.uk/publication/decontamination-of-surgical-instruments-htm-01-01/
SRC: Medicines and Healthcare products Regulatory Agency, Single-use medical devices: implications and consequences of reuse | guidance | 2021 | https://www.gov.uk/government/publications/single-use-medical-devices-implications-and-consequences-of-reuse
SRC: Rutala WA, Weber DJ, Guideline for disinfection and sterilization in healthcare facilities, CDC Healthcare Infection Control Practices Advisory Committee | guidance | 2019 | https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/
Q: What does sterilisation destroy that disinfection may not? | All microorganisms, including bacterial spores.
Q: What does the symbol of a "2" in a circle on a device mean? | Single use: do not reuse.
M1#nursing-u08-13-q1@1: A surgical instrument enters sterile tissue. What level of decontamination does it need? | Sterilisation | Cleaning only | Low-level disinfection | Wiping with alcohol | High-risk items entering sterile tissue must be sterilised.
M2#nursing-u08-13-q2@3: A nurse finds a sterile dressing pack that is slightly damp and its outer packaging torn. What should they do? | Not use it, discard or return it per local policy and use another | Use it if the inner contents look clean | Dry it on a radiator and then use it | Use it for a low-risk wound where sterility matters less | Damp or torn packs may be contaminated and mustn't be used.
M2#nursing-u08-13-q3@2: Which is low risk under the Spaulding classification? | A blood pressure cuff | A surgical scalpel | An implant | A urinary catheter | Items touching only intact skin are low risk and need cleaning.
MATCH1#nursing-u08-13-q4@1: Match each item to its Spaulding category. | Surgical instrument = High risk ; Vaginal speculum = Medium risk ; Stethoscope = Low risk | The category determines whether sterilisation, disinfection or cleaning is required.

## Disinfection
S: Disinfection reduces the number of viable microorganisms to a level that isn't harmful, but doesn't necessarily kill spores. Choosing and using disinfectants correctly makes them effective and safe.
O: Distinguish cleaning, disinfection and sterilisation
O: Describe common disinfectants, their uses and limitations
O: Use disinfectants safely, following manufacturers' instructions and COSHH
PRE: Sterilisation
H: The decontamination spectrum
- **Cleaning** removes dirt and many organisms; it is always the first step, because organic matter inactivates many disinfectants.
- **Disinfection** reduces organisms to a safe level; **high-level disinfection** kills most organisms except large numbers of spores.
- **Sterilisation** kills all organisms, including spores.
D: nurs-decontamination-levels
H: Common disinfectants
- **Chlorine-releasing agents** (such as sodium hypochlorite or sodium dichloroisocyanurate): broad-spectrum and **sporicidal** at the right concentration; used for blood spills, *C. difficile* and norovirus. Corrosive to some surfaces and can irritate skin and lungs.
- **Alcohol** (70%): rapid action on many bacteria and enveloped viruses, for clean, hard surfaces and skin; not sporicidal; flammable.
- **Hydrogen peroxide** (liquid, wipes or vapour): broad-spectrum, used for some surfaces and whole-room decontamination.
- **Chlorhexidine**: a skin antiseptic (for line care and surgical preparation), not a surface disinfectant.
- **Combined detergent-disinfectant** wipes and products are widely used for equipment.
D: nurs-disinfectants
H: Using them correctly
- Follow the manufacturer's instructions for **concentration**, **contact time** and compatible surfaces.
- Make up solutions fresh as directed and label them.
- Use the product specified in local policy for the organism and setting.
- Wear PPE as the COSHH assessment requires; ensure ventilation.
- Check that the product won't damage the equipment (check the device manufacturer's advice).
H: When things go wrong
P: Using the wrong concentration, not leaving the surface wet for the contact time, wiping before cleaning off organic matter, or using alcohol for spores all lead to failure. Over-strong solutions cause harm to people and equipment.
K: Clean first, then disinfect with the right product at the right concentration for the right contact time, following COSHH and local policy.
!: Spraying disinfectant onto a soiled surface and wiping it off at once. Clean first, then allow the full contact time.
T: Disinfection | A process reducing microorganisms to a safe level, not necessarily killing spores
T: Contact time | The length of time a disinfectant must remain on a surface to be effective
T: Sporicidal | Able to kill bacterial spores
SUM: Cleaning comes first; disinfection reduces organisms; sterilisation kills all.
SUM: Chlorine-releasing agents are sporicidal; alcohol isn't.
SUM: Use the right concentration and contact time, following COSHH and policy.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, appendix: safe management of care equipment and environment | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Control of Substances Hazardous to Health Regulations 2002 (COSHH) | legislation | 2002 | https://www.legislation.gov.uk/uksi/2002/2677
SRC: Rutala WA, Weber DJ, Guideline for disinfection and sterilization in healthcare facilities, CDC Healthcare Infection Control Practices Advisory Committee | guidance | 2019 | https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/
Q: Why must surfaces be cleaned before disinfection? | Organic matter inactivates many disinfectants and shields organisms.
Q: What is contact time? | The time a disinfectant must remain on a surface to be effective.
M1#nursing-u08-14-q1@1: Which disinfectant is sporicidal at the right concentration? | A chlorine-releasing agent | 70% alcohol | Chlorhexidine skin wash | Plain detergent | Chlorine-releasing agents can kill spores; alcohol and detergent can't.
M2#nursing-u08-14-q2@3: A disinfectant label states a contact time of five minutes. A nurse sprays and immediately wipes the surface dry. What is the problem? | The disinfectant hasn't had time to work | Nothing, as wiping increases effectiveness | Five minutes applies only to floors | Drying makes it sporicidal | Disinfectants need their full contact time to be effective.
M2#nursing-u08-14-q3@2: What is chlorhexidine mainly used for in healthcare? | As a skin antiseptic, for example before line insertion | As a floor disinfectant after cases of C. difficile | As a sterilising agent for surgical instruments | As a treatment for viral infections of the skin | Chlorhexidine is a skin antiseptic rather than a surface disinfectant.
SEQ1#nursing-u08-14-q4@2: Put the steps of decontaminating a soiled surface in order. | Put on appropriate PPE ; Remove organic matter and clean with detergent ; Apply the disinfectant at the correct concentration ; Leave for the full contact time ; Dispose of waste and clean hands | Cleaning must come before disinfection, which needs its full contact time.

## Cleaning
S: Cleaning removes dirt, organic matter and many microorganisms from surfaces and equipment. A clean environment is essential to preventing infection and is a shared responsibility of nursing, domestic and estates staff.
O: Explain the role of the environment and equipment as reservoirs of infection
O: Describe national cleaning standards and how responsibilities are allocated
O: Clean care equipment correctly between patients and identify clean equipment
PRE: Disinfection
H: The environment as a reservoir
P: Organisms such as MRSA, *C. difficile*, norovirus and resistant Gram-negative bacteria can survive on surfaces for days to months. High-touch surfaces near the patient (bed rails, call bells, tables, door handles, keyboards) are frequently contaminated. Patients admitted to a room previously occupied by someone with certain organisms have a higher risk of acquiring them, which shows why thorough cleaning matters.
H: Standards and responsibilities
- In England, the **National Standards of Healthcare Cleanliness 2021** set functional risk categories for areas, cleaning frequencies, and audit requirements, and require a **cleaning responsibilities framework** showing which staff group cleans what.
- Scotland, Wales and Northern Ireland have their own standards.
- Nurses are usually responsible for cleaning patient care equipment; domestic staff for the environment; estates for fixtures and fittings; agreed locally.
- **Star ratings** and **commitment to cleanliness charters** displayed publicly show performance.
H: Cleaning care equipment
- Clean equipment **between every patient**, and when visibly soiled, using the product in local policy (usually a detergent wipe, or a combined detergent and disinfectant).
- Work from clean to dirty and top to bottom.
- Allow surfaces to dry.
- Label clean equipment (for example, with "I am clean" tape or tags) so others know it is ready to use.
- Report damaged equipment, because cracks and tears can't be cleaned properly.
D: nurs-equipment-cleaning
H: Enhanced and terminal cleaning
P: **Terminal cleaning** is thorough cleaning of a room after a patient with an infection leaves, often with a disinfectant or sporicidal agent and sometimes with hydrogen peroxide vapour or UV systems. **Enhanced cleaning** (more frequent, with disinfectant) is used during outbreaks.
D: nurs-cleaning-levels
K: The environment and equipment harbour organisms; clean equipment between every patient, follow the cleaning responsibilities framework and use the right level of cleaning.
!: Assuming someone else has cleaned shared equipment. Clean it before and after use unless it is clearly labelled as clean.
T: High-touch surface | A surface frequently touched by patients or staff, often contaminated, such as bed rails
T: Terminal cleaning | Thorough cleaning and disinfection of a room after a patient with an infection is discharged or moved
T: Cleaning responsibilities framework | A local agreement showing which staff group cleans each item and area
SUM: Organisms survive on surfaces; high-touch areas matter most.
SUM: National standards and local frameworks allocate cleaning responsibilities.
SUM: Clean equipment between patients, label it, and use terminal and enhanced cleaning as needed.
SRC: NHS England, National Standards of Healthcare Cleanliness 2021 | standard | 2021 | https://www.england.nhs.uk/publication/national-standards-of-healthcare-cleanliness-2021/
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, safe management of the care environment | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
Q: What is terminal cleaning? | Thorough cleaning and disinfection of a room after a patient with an infection leaves.
Q: When should shared patient equipment be cleaned? | Between every patient, and whenever it is visibly soiled.
M1#nursing-u08-15-q1@1: Which is a high-touch surface? | A bed rail | A ceiling tile | The top of a high cupboard | A window pane | Bed rails are frequently touched and often contaminated.
M2#nursing-u08-15-q2@2: Who is responsible for cleaning a commode between patients on most wards? | Whoever the local cleaning responsibilities framework assigns, usually nursing staff | Nobody between patients, as commodes are only cleaned during terminal cleans | The patient, who should wipe it with a detergent wipe after each use | Only the domestic staff, who clean all equipment on a daily schedule | Responsibilities are set locally; commodes and other care equipment are usually cleaned by nursing staff.
M3#nursing-u08-15-q3@3: A commode marked as clean has visible staining under the seat. What should the nurse do? | Not use it, reclean it properly and report the cleaning failure | Use it, because the label shows it has already been cleaned | Cover the stained area with a pad and use it as normal | Wipe the top of the seat only and then use it as normal | Labels don't guarantee cleanliness; a visibly soiled item must be recleaned and the failure reported.
TF2#nursing-u08-15-q4@1: Some organisms, such as C. difficile spores, can survive on surfaces for months. | True | Spores and some other organisms persist in the environment, which is why cleaning standards matter.

## Healthcare-associated infections
S: Healthcare-associated infections (HCAIs) are infections acquired as a result of healthcare, in hospital or in the community. They cause harm, extend stays and cost lives, yet many are preventable.
O: Define healthcare-associated infection and describe the most common types
O: Identify patient, device and system risk factors for HCAI
O: Describe the national and local measures used to reduce HCAI
PRE: Chain of infection
H: Definition and burden
P: An HCAI is an infection that develops as a result of healthcare, often defined as starting 48 hours or more after admission to hospital, or linked to healthcare in the community. Point prevalence surveys in England have found that around one in fifteen hospital patients has an HCAI at any time. HCAIs cause pain, prolonged stays, antimicrobial use and deaths.
H: Common types
- **Pneumonia**, including hospital-acquired and ventilator-associated pneumonia.
- **Urinary tract infection**, often catheter-associated (CAUTI).
- **Surgical site infection**.
- **Bloodstream infection**, often linked to vascular devices.
- **Gastrointestinal infection**, including *C. difficile* and norovirus.
D: nurs-hcai-types
H: Risk factors
- **Patient**: age, immunosuppression, diabetes, malnutrition, wounds, reduced mobility.
- **Devices and procedures**: catheters, lines, ventilators, surgery.
- **System**: overcrowding, bed moves, staffing shortages, poor cleaning, inadequate isolation facilities, antimicrobial overuse.
D: nurs-hcai-risks
H: Reducing HCAI
- Standard and transmission-based precautions.
- **Device bundles**: insertion only when needed, aseptic insertion, daily review, prompt removal.
- **Antimicrobial stewardship**.
- **Surveillance**: mandatory reporting in England of MRSA and MSSA bacteraemia, *E. coli*, *Klebsiella* and *Pseudomonas aeruginosa* bacteraemia, and *C. difficile* infection, with thresholds set nationally.
- **Post-infection review** of serious cases to learn lessons.
- Leadership, staffing and a safety culture.
K: HCAIs are common and often preventable; reduce them by addressing patient, device and system risks through precautions, bundles, stewardship and surveillance.
!: Assuming HCAI only happens in hospital. It also occurs in care homes, at home and in other community settings linked to care.
T: Healthcare-associated infection | An infection that develops as a result of healthcare in any setting
T: CAUTI | Catheter-associated urinary tract infection
T: Mandatory surveillance | Required national reporting of specified infections, such as MRSA bacteraemia, to monitor and reduce them
SUM: HCAIs affect around one in fifteen hospital patients at any time.
SUM: Common types are pneumonia, urinary, surgical site, bloodstream and gastrointestinal infections.
SUM: Precautions, bundles, stewardship and surveillance reduce HCAI.
SRC: UK Health Security Agency, Healthcare-associated infections (HCAI): guidance, data and analysis | guidance | 2024 | https://www.gov.uk/government/collections/healthcare-associated-infections-hcai-guidance-data-and-analysis
SRC: NICE QS113, Healthcare-associated infections (quality standard) | guidance | 2016 | https://www.nice.org.uk/guidance/qs113
SRC: Public Health England, English national point prevalence survey on healthcare-associated infections and antimicrobial use, 2016 | primary | 2016 | https://www.gov.uk/government/publications/healthcare-associated-infections-hcai-point-prevalence-survey-england
Q: What is a healthcare-associated infection? | An infection that develops as a result of healthcare in any setting.
Q: Give three common types of HCAI. | Pneumonia, urinary tract infection, surgical site infection, bloodstream infection or gastrointestinal infection.
M1#nursing-u08-16-q1@1: Which is a device-related HCAI? | Catheter-associated urinary tract infection | Community-acquired pneumonia after a cold | Chickenpox caught in a children's nursery | Food poisoning from a takeaway meal | CAUTI is linked to a urinary catheter, a healthcare device.
M2#nursing-u08-16-q2@3: Which system factor increases HCAI risk? | Frequent bed moves and overcrowding | Prompt removal of unnecessary devices | Good hand hygiene compliance | Clear isolation policies | Moving patients and overcrowding increase contact and contamination.
M2#nursing-u08-16-q3@2: Which infection is part of mandatory surveillance in England? | MRSA bacteraemia | The common cold | Head lice | Athlete's foot | Specified bloodstream infections and C. difficile are reported nationally.
MS2#nursing-u08-16-q4@3: Which measures reduce device-related infection? | Inserting devices only when needed ; Daily review of the need for the device ; Prompt removal | Leaving lines in "just in case" ; Routine device changes without assessment | Device bundles focus on necessity, asepsis and prompt removal.

## MRSA
S: Meticillin-resistant Staphylococcus aureus (MRSA) is a strain of a common bacterium that is resistant to many antibiotics. It can colonise people harmlessly or cause serious infection, and remains a key target of infection prevention.
O: Describe Staphylococcus aureus, MRSA and the difference between colonisation and infection
O: Explain screening, decolonisation and precautions for MRSA
O: Describe the impact of MRSA bacteraemia and how it is prevented
PRE: Healthcare-associated infections
H: Staphylococcus aureus and MRSA
- *S. aureus* lives on the skin and in the nose of about a third of people without harm.
- It can cause skin and soft tissue infections, wound infections, bone and joint infections, pneumonia and bloodstream infection.
- **MRSA** strains are resistant to meticillin (flucloxacillin) and other beta-lactam antibiotics, limiting treatment options.
- **MSSA** (meticillin-sensitive) can cause equally serious infections.
H: Screening and decolonisation
- Screening policies vary by nation and organisation; many target high-risk admissions (such as elective surgery, critical care, dialysis, previous MRSA).
- Swabs are usually taken from the nose and other sites such as the groin, wounds and device sites.
- **Decolonisation** uses an antiseptic body wash and a nasal treatment (such as mupirocin or an alternative) for a set course, especially before surgery.
H: Precautions
- Standard precautions, with contact precautions according to local risk assessment; single rooms may be prioritised for people with MRSA in high-risk areas or with heavy shedding (such as extensive skin conditions).
- Clean equipment and environment thoroughly.
- Explain to the person what MRSA means: colonisation isn't a sign of poor hygiene, and they shouldn't be stigmatised.
H: MRSA bacteraemia
P: MRSA bloodstream infection is serious and often linked to vascular devices, wounds or invasive procedures. National targets, mandatory reporting and post-infection review have substantially reduced MRSA bacteraemia in England since the mid-2000s. Prevention depends on screening and decolonisation where indicated, aseptic device care and prompt device removal.
D: nurs-mrsa-pathway
K: MRSA is S. aureus resistant to beta-lactams; screen and decolonise as policy directs, use contact precautions by risk, and prevent bacteraemia through device care.
!: Treating a person with MRSA colonisation as dirty or dangerous. Explain calmly; it is common and manageable.
T: MRSA | Meticillin-resistant Staphylococcus aureus, resistant to beta-lactam antibiotics
T: Decolonisation | Treatment with antiseptic washes and nasal products to reduce MRSA carriage
T: Bacteraemia | The presence of bacteria in the bloodstream
SUM: S. aureus commonly colonises people; MRSA is a resistant strain.
SUM: Screening and decolonisation reduce risk, especially before surgery.
SUM: MRSA bacteraemia is prevented through device care and has fallen with national action.
SRC: Coia JE and others, Joint Healthcare Infection Society and Infection Prevention Society guidelines for the prevention and control of meticillin-resistant Staphylococcus aureus (MRSA) in healthcare facilities, Journal of Hospital Infection 118 suppl | guidance | 2021 | https://doi.org/10.1016/j.jhin.2021.09.022
SRC: UK Health Security Agency, MRSA, MSSA and Gram-negative bacteraemia and C. difficile infection: annual epidemiological commentary | primary | 2024 | https://www.gov.uk/government/statistics/mrsa-mssa-and-e-coli-bacteraemia-and-c-difficile-infection-annual-epidemiological-commentary
Q: What does MRSA stand for? | Meticillin-resistant Staphylococcus aureus.
Q: What does MRSA decolonisation usually involve? | An antiseptic body wash and a nasal treatment for a set course.
M1#nursing-u08-17-q1@1: Approximately what proportion of people carry Staphylococcus aureus in their nose without harm? | About a third | Almost nobody | Everyone | About 1 in 1,000 | S. aureus colonisation is common, often in the nose.
M2#nursing-u08-17-q2@2: Why are patients often screened for MRSA before elective surgery? | So carriers can be decolonised to reduce the risk of surgical site infection | To decide whether to cancel surgery for every patient found to be a carrier | Because MRSA is spread only within operating theatres and recovery areas | To check that the patient doesn't need any antibiotics after their surgery | Decolonisation before surgery reduces the risk of post-operative infection.
M3#nursing-u08-17-q3@3: A patient tells the nurse they're ashamed to have MRSA and think it means they're dirty. What is the best response? | Explain that colonisation is common, isn't about hygiene, and describe the plan and precautions | Agree that hygiene was probably a factor, and give advice on washing more carefully | Avoid discussing MRSA at all, so as not to upset the patient any further today | Tell them MRSA is very dangerous, so they must stay away from other people at home | Accurate, non-stigmatising information supports the person and the plan.
TF1#nursing-u08-17-q4@3: MRSA bacteraemia in England fell substantially after national targets and mandatory reporting were introduced. | True | Mandatory surveillance, targets and post-infection review drove a large reduction.

## Clostridioides difficile
S: Clostridioides difficile (C. difficile) is a spore-forming bacterium that causes diarrhoea and colitis, mainly after antibiotics disrupt the gut flora. It spreads easily in healthcare settings and can be severe or fatal.
O: Explain how C. difficile infection develops and who is at risk
O: Recognise C. difficile infection and its severe forms
O: Apply prevention and control measures, including the SIGHT mnemonic
PRE: Bacteria
H: How infection develops
- Antibiotics (especially broad-spectrum ones such as clindamycin, cephalosporins, co-amoxiclav and quinolones) disrupt normal gut bacteria.
- *C. difficile* spores, swallowed from the environment or hands, germinate and produce **toxins** that damage the colon.
- Proton pump inhibitors, older age, recent hospital stay and serious illness also increase risk.
D: nurs-cdiff-pathway
H: Recognition
- Diarrhoea (often watery and offensive), abdominal pain, fever, raised white cell count.
- **Severe** disease: very high white cell count, rising creatinine, high temperature, signs of colitis; **life-threatening** disease includes hypotension, ileus or toxic megacolon.
- Record stools with the Bristol Stool Chart; send a stool sample per local criteria.
- Recurrence is common.
H: SIGHT
- **S**uspect that a case may be infective where there is no clear alternative cause for diarrhoea.
- **I**solate the patient and consult the infection prevention team.
- **G**loves and aprons for all contact with the patient and environment.
- **H**and washing with soap and water before and after each contact.
- **T**est the stool for toxin by sending a specimen immediately.
D: nurs-sight
H: Control and treatment
- Sporicidal (chlorine-based) cleaning, including terminal cleaning.
- Antibiotic review: stop the causing antibiotic where possible; review PPIs.
- Treatment with specific antibiotics (such as oral vancomycin or fidaxomicin) per national and local guidelines.
- Monitor fluids, electrolytes and nutrition, and escalate signs of severe disease.
K: C. difficile follows antibiotic disruption of gut flora; use SIGHT, soap and water, sporicidal cleaning and antibiotic review.
!: Waiting for the toxin result before isolating. Isolate on suspicion.
T: C. difficile infection | Diarrhoea or colitis caused by toxin-producing Clostridioides difficile
T: SIGHT | Suspect, isolate, gloves and aprons, hand washing, test: the mnemonic for managing suspected infective diarrhoea
T: Pseudomembranous colitis | Severe inflammation of the colon associated with C. difficile toxins
SUM: Antibiotics disrupt gut flora, allowing C. difficile to produce toxins.
SUM: Suspect, isolate, use PPE, wash hands with soap and water and test promptly.
SUM: Sporicidal cleaning and antibiotic review prevent spread and recurrence.
SRC: Public Health England, Updated guidance on the management and treatment of Clostridium difficile infection | guidance | 2013 | https://www.gov.uk/government/publications/clostridium-difficile-infection-guidance-on-management-and-treatment
SRC: NICE NG199, Clostridioides difficile infection: antimicrobial prescribing | guidance | 2021 | https://www.nice.org.uk/guidance/ng199
SRC: Department of Health and Health Protection Agency, Clostridium difficile infection: how to deal with the problem (SIGHT) | guidance | 2008 | https://www.gov.uk/government/publications/clostridium-difficile-infection-how-to-deal-with-the-problem
Q: What does SIGHT stand for? | Suspect, isolate, gloves and aprons, hand washing, test.
Q: Which antibiotics carry a high risk of C. difficile? | Broad-spectrum antibiotics such as clindamycin, cephalosporins, co-amoxiclav and quinolones.
M1#nursing-u08-18-q1@1: What is the main risk factor for C. difficile infection? | Recent antibiotic use | Recent vaccination | High-fibre diet | Regular exercise | Antibiotics disrupt protective gut flora, allowing C. difficile to flourish.
M2#nursing-u08-18-q2@3: A patient on antibiotics develops three episodes of watery diarrhoea today. What should the nurse do first? | Isolate the patient, apply SIGHT and send a stool sample | Wait three days to see whether the diarrhoea settles | Give loperamide straight away to stop the diarrhoea | Move them to a bay near the toilets for easier access | Infective diarrhoea is isolated on suspicion and tested promptly.
M3#nursing-u08-18-q3@2: A patient with C. difficile develops a distended abdomen, has stopped opening their bowels and is hypotensive. What does this suggest? | Life-threatening disease, such as ileus or toxic megacolon: escalate as an emergency | Improvement, because the diarrhoea has now stopped and the infection is clearing | Constipation from dehydration, which needs a laxative and extra oral fluids | Normal recovery, so the C. difficile precautions can now safely be stopped | Cessation of diarrhoea with distension and hypotension can signal severe colitis.
MATCH1#nursing-u08-18-q4@3: Match each SIGHT letter to its action. | S = Suspect an infective cause ; I = Isolate the patient ; G = Gloves and aprons ; H = Hand washing with soap and water ; T = Test the stool | SIGHT gives an immediate response to suspected infective diarrhoea.

## Bloodborne viruses
S: Bloodborne viruses (BBVs), mainly hepatitis B, hepatitis C and HIV, are carried in blood and some body fluids. In healthcare the main risk comes from sharps injuries and splashes, which standard precautions and vaccination largely prevent.
O: Describe hepatitis B, hepatitis C and HIV and their transmission
O: Explain the comparative risk of transmission after occupational exposure
O: Describe prevention, including hepatitis B vaccination, and non-stigmatising care
PRE: Transmission routes
H: The main viruses
- **Hepatitis B (HBV)**: infects the liver; can be acute or chronic; highly infectious in blood. An effective vaccine exists.
- **Hepatitis C (HCV)**: infects the liver; often chronic and unnoticed for years; now curable in most people with direct-acting antiviral medicines. No vaccine.
- **HIV**: infects immune cells; untreated, leads to AIDS. Effective antiretroviral treatment allows a normal life expectancy, and people with an **undetectable viral load can't pass HIV on sexually** ("undetectable = untransmittable").
H: Transmission
- Blood-to-blood (sharps injuries, sharing injecting equipment, unscreened blood products).
- Sexual contact.
- Mother to baby.
- Not by casual contact, sharing toilets, cutlery or hugging.
H: Occupational risk
- Approximate risk after a needlestick injury from an infected source is often quoted as about **1 in 3** for HBV (if the recipient isn't immune and the source is highly infectious), about **1 in 30** for HCV and about **1 in 300** for HIV; actual risk depends on the injury and the source's viral load.
- Hollow-bore needles with visible blood and deep injuries carry the highest risk.
D: nurs-bbv-compare
H: Prevention
- **Hepatitis B vaccination** for healthcare workers at risk, with antibody testing to confirm response.
- Standard precautions, safe sharps practice and PPE for splash risk.
- National guidance on health clearance for staff performing exposure-prone procedures.
- Prompt management of exposures, including post-exposure prophylaxis where indicated.
H: Non-stigmatising care
P: People living with BBVs should receive the same respectful care as anyone else. Standard precautions are used for everyone, so no extra precautions are needed because of a BBV diagnosis alone. Protect confidentiality carefully.
K: HBV, HCV and HIV spread through blood and some body fluids; prevent occupational infection with vaccination, standard precautions and safe sharps, and care without stigma.
!: Using extra precautions such as double gloving for routine care because someone has HIV. Standard precautions apply to everyone.
T: Bloodborne virus | A virus carried in blood and some body fluids, such as hepatitis B, hepatitis C and HIV
T: Undetectable = untransmittable | The evidence that people with HIV on effective treatment with an undetectable viral load don't transmit HIV sexually
T: Exposure-prone procedure | A procedure where injury to the worker could result in their blood contaminating the patient's open tissues
SUM: The main BBVs are hepatitis B, hepatitis C and HIV.
SUM: Occupational risk is highest for HBV and lowest for HIV; vaccination prevents HBV.
SUM: Standard precautions protect everyone; avoid stigma and protect confidentiality.
SRC: UK Health Security Agency, Integrated guidance for management of bloodborne viruses in healthcare workers | guidance | 2024 | https://www.gov.uk/government/publications/bbvs-in-healthcare-workers-health-clearance-and-management
SRC: UK Health Security Agency, Immunisation against infectious disease (the Green Book), chapter 18: hepatitis B | guidance | 2026 | https://www.gov.uk/government/publications/hepatitis-b-the-green-book-chapter-18
SRC: British HIV Association, Position statement on undetectable equals untransmittable | guidance | 2018 | https://www.bhiva.org/
Q: Which bloodborne virus has an effective vaccine? | Hepatitis B.
Q: What does "undetectable = untransmittable" mean? | People with HIV on effective treatment with an undetectable viral load don't pass HIV on sexually.
M1#nursing-u08-19-q1@1: Which bloodborne virus carries the highest risk of transmission after a needlestick injury from an infected source to a non-immune worker? | Hepatitis B | HIV | Hepatitis C | They all carry the same risk | HBV is far more infectious in blood than HCV or HIV.
M2#nursing-u08-19-q2@2: Which of these does NOT transmit HIV? | Sharing a toilet or cutlery | A needlestick injury with blood | Unprotected sex with a person with a detectable viral load | Mother to baby without treatment | HIV isn't spread by casual contact such as sharing toilets, cutlery or hugging.
M2#nursing-u08-19-q3@3: A colleague says they will double-glove for all care of a patient because the patient has hepatitis C. What is the best response? | Explain that standard precautions apply to everyone and no extra measures are needed for routine care | Agree, as patients with hepatitis C need extra PPE for all care to protect staff from infection | Suggest the patient is moved to a side room so that staff and other patients are safer | Ask the patient to wear gloves when touching any shared equipment or the bathroom | Standard precautions apply to all patients; extra precautions based on diagnosis alone are unnecessary and stigmatising.
TF2#nursing-u08-19-q4@3: Hepatitis C can now be cured in most people with direct-acting antiviral medicines. | True | Modern antiviral treatment cures most people with hepatitis C.

## Respiratory infections
S: Respiratory infections, including influenza, COVID-19, RSV and tuberculosis, spread readily in healthcare settings and cause serious illness in vulnerable people. Recognising them early and applying the right precautions protects patients and staff.
O: Describe the main respiratory infections encountered in healthcare and how they spread
O: Apply respiratory and cough hygiene and transmission-based precautions
O: Describe the role of vaccination and staff health in preventing respiratory infection
PRE: Transmission routes
H: Common respiratory infections
- **Influenza**: seasonal epidemics; spreads by droplets, aerosols and contact; can cause severe illness in older and vulnerable people and outbreaks in hospitals and care homes.
- **COVID-19** (SARS-CoV-2): spreads mainly through respiratory particles; remains a risk for vulnerable patients.
- **Respiratory syncytial virus (RSV)**: causes bronchiolitis in infants and serious illness in older adults.
- **Tuberculosis (TB)**: bacterial, spreads by the airborne route from people with infectious pulmonary disease; needs prolonged treatment.
- **Pertussis** (whooping cough), **measles** and **chickenpox** are highly transmissible.
H: Respiratory and cough hygiene
- Cover the nose and mouth with a disposable tissue when coughing or sneezing, dispose of it promptly and clean hands.
- Offer tissues, bins and masks to symptomatic patients and visitors where appropriate.
- Encourage symptomatic people to keep a distance from others where possible.
D: nurs-cough-hygiene
H: Precautions
- Assess every admission for respiratory symptoms and isolate on suspicion.
- Droplet or airborne precautions according to the organism and national guidance.
- Keep the door closed for airborne infections; ensure good ventilation.
- Plan aerosol-generating procedures carefully, with the right PPE.
D: nurs-resp-infection-precautions
H: Vaccination and staff health
P: Annual influenza vaccination and COVID-19 vaccination of eligible staff protect patients, reduce staff sickness and limit outbreaks. RSV vaccination is now offered to some older adults and in pregnancy in the UK. Staff with symptoms of respiratory infection should follow occupational health guidance on whether to work, to avoid spreading infection to vulnerable patients.
K: Assess for respiratory symptoms, isolate on suspicion, use respiratory hygiene and the right precautions, and vaccinate to protect patients and staff.
!: Working with vulnerable patients while unwell with a respiratory infection. Follow occupational health guidance to avoid spreading it.
T: Respiratory hygiene | Practices that reduce spread of respiratory secretions, such as covering coughs and disposing of tissues
T: Aerosol-generating procedure | A procedure that can produce aerosols from the respiratory tract, such as intubation or open suctioning
T: Tuberculosis | A bacterial infection spread by the airborne route, mainly affecting the lungs
SUM: Influenza, COVID-19, RSV and TB are key healthcare respiratory infections.
SUM: Respiratory hygiene and transmission-based precautions reduce spread.
SUM: Vaccination and staff health policies protect patients.
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England, respiratory infections and aerosol-generating procedures | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: NICE NG33, Tuberculosis | guidance | 2024 | https://www.nice.org.uk/guidance/ng33
SRC: UK Health Security Agency, Immunisation against infectious disease (the Green Book), influenza and RSV chapters | guidance | 2026 | https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book
Q: What is respiratory hygiene? | Covering coughs and sneezes with a tissue, disposing of it and cleaning hands.
Q: How is tuberculosis transmitted? | By the airborne route, from people with infectious pulmonary disease.
M1#nursing-u08-20-q1@1: Which infection commonly causes bronchiolitis in infants? | Respiratory syncytial virus (RSV) | Haemophilus influenzae type b | Streptococcus pneumoniae | Bordetella pertussis | RSV is the leading cause of bronchiolitis in babies.
M2#nursing-u08-20-q2@3: Why is annual influenza vaccination recommended for healthcare staff? | It protects vulnerable patients, reduces staff illness and limits outbreaks | It replaces the need for hand hygiene | It treats influenza once staff are infected | It is only needed for staff aged over 65 or with conditions | Staff vaccination protects patients as well as staff.
M2#nursing-u08-20-q3@2: A patient is admitted with fever and a new cough. What should happen on arrival? | Assess for respiratory infection and apply precautions on suspicion, per local policy | Place them in an open bay and apply precautions only once results confirm infection | Wait for a chest X-ray to confirm pneumonia before starting any precautions | Take no extra precautions, as coughs are common in patients on admission | Early recognition and isolation on suspicion prevent spread.
MS2#nursing-u08-20-q4@2: Which are part of respiratory and cough hygiene? | Covering coughs with a tissue ; Disposing of tissues promptly ; Cleaning hands afterwards | Coughing into the hand and touching surfaces ; Reusing tissues | Covering coughs, disposing of tissues and cleaning hands reduce spread.

## Sepsis recognition
S: Sepsis is a life-threatening response to infection that damages the body's own tissues and organs. Early recognition and rapid treatment save lives, and nurses are often the first to notice the signs.
O: Define sepsis and describe who is at higher risk
O: Recognise red flag signs of sepsis in adults and children using national tools
O: Describe the immediate actions when sepsis is suspected, including escalation
PRE: Sepsis (School 5)
H: What sepsis is
P: Sepsis occurs when the body's response to an infection injures its own tissues and organs. It can progress to septic shock with low blood pressure and organ failure. It can follow any infection: chest, urine, abdomen, skin, wounds or devices.
H: Who is at higher risk
- Very young and older people.
- People with impaired immunity (chemotherapy, steroids, diabetes, no spleen).
- People who have recently had surgery or invasive procedures, or who have indwelling devices.
- People with recent trauma, burns, or who are pregnant or recently pregnant.
- People who inject drugs.
H: Recognising sepsis
- **Think sepsis** in anyone with signs of infection who is unwell or deteriorating.
- Use **NEWS2** in adults (a score of 5 or more, or 3 in a single parameter, prompts urgent review in many policies). NICE's updated sepsis guideline uses NEWS2 to stratify risk in adults over 16 in acute settings.
- **Red flags** include new confusion, very fast breathing, low oxygen saturation, low blood pressure, very fast heart rate, not passing urine, and mottled or ashen skin or a non-blanching rash.
- In children, use age-appropriate assessment and paediatric early warning tools; signs include lethargy, unusual crying, fast breathing, cold extremities and prolonged capillary refill.
- Listen to patients and families who say the person "isn't right".
H: Immediate actions
- **Escalate immediately** to a senior clinician according to local policy.
- Support the team to deliver time-critical treatment: oxygen if needed, blood cultures before antibiotics where it won't cause delay, antibiotics within the timeframe set by national guidance (as soon as possible, and within one hour for the highest risk), IV fluids, lactate and other bloods, and urine output monitoring.
- Find and treat the source of infection (such as a device or abscess).
- Monitor closely and escalate further if not improving.
D: nurs-sepsis-six
K: Think sepsis in anyone with infection who is unwell; use NEWS2 and red flags, escalate immediately and support time-critical treatment.
!: Waiting for a fever before considering sepsis. Many people with sepsis, especially older or immunosuppressed people, have a normal or low temperature.
T: Sepsis | A life-threatening organ dysfunction caused by a dysregulated response to infection
T: Septic shock | Sepsis with circulatory failure, needing vasopressors to maintain blood pressure, and raised lactate
T: Red flag | A sign that indicates high risk of serious illness and needs immediate action
SUM: Sepsis is a dysregulated response to infection causing organ damage.
SUM: Think sepsis; use NEWS2 and red flags; listen to families.
SUM: Escalate immediately and support time-critical treatment.
SRC: NICE NG51, Suspected sepsis: recognition, diagnosis and early management | guidance | 2024 | https://www.nice.org.uk/guidance/ng51
SRC: Singer M and others, The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3), JAMA 315(8):801–810 | primary | 2016 | https://jamanetwork.com/journals/jama/fullarticle/2492881
SRC: UK Sepsis Trust, Clinical tools and screening | guidance | 2024 | https://sepsistrust.org/professional-resources/clinical/
Q: What is sepsis? | A life-threatening organ dysfunction caused by a dysregulated response to infection.
Q: Does a person with sepsis always have a fever? | No. Temperature may be normal or low, especially in older or immunosuppressed people.
M1#nursing-u08-21-q1@2: Which is a red flag sign of sepsis? | New confusion | Mild runny nose | A temperature of 37.2°C with normal observations | Feeling hungry | New confusion can signal reduced brain perfusion and organ dysfunction.
M2#nursing-u08-21-q2@3: A post-operative patient with a wound infection has a NEWS2 score of 6 and is newly confused. What should the nurse do? | Escalate immediately as suspected sepsis according to local policy | Recheck observations in four hours | Give paracetamol for the temperature and observe closely | Wait for the wound swab result before involving the doctor | A high NEWS2 with suspected infection and confusion needs urgent senior review.
M3#nursing-u08-21-q3@1,3: A daughter says her father, who has a urinary catheter, "isn't himself" today. His temperature is 36.1°C, heart rate 112 and respiratory rate 24. What is the most appropriate response? | Take her concern seriously, recognise possible sepsis and escalate | Reassure her, because his temperature is within the normal range | Encourage oral fluids and recheck his observations in four hours | Record her comment in the notes and continue routine catheter care | Family concern, a device and abnormal observations together suggest possible sepsis, even without fever.
MS2#nursing-u08-21-q4@1: Which groups are at higher risk of sepsis? | People receiving chemotherapy ; Older people ; People with indwelling devices | Healthy young adults with no risk factors ; People who have just been vaccinated | Immunosuppression, age and devices increase sepsis risk.

## Antimicrobial resistance
S: Antimicrobial resistance (AMR) happens when microorganisms change so that medicines no longer work against them. It is one of the most serious global health threats, making common infections harder to treat and procedures such as surgery and chemotherapy more dangerous.
O: Explain how antimicrobial resistance develops and spreads
O: Describe important resistant organisms in UK healthcare
O: Describe the UK and global response to AMR and the nurse's part in it
PRE: Bacteria
H: How resistance develops
- Microorganisms reproduce quickly, and random genetic changes can make some resistant.
- Antimicrobial use **selects** for resistant organisms: susceptible ones die, resistant ones survive and multiply.
- Bacteria can share resistance genes with each other on mobile genetic elements such as **plasmids**, even between species.
- Overuse and misuse (antibiotics for viral infections, unnecessarily broad-spectrum choices, too long or too short courses where not indicated, use in agriculture) accelerate resistance.
D: bio-resistance-selection
H: Important resistant organisms
- **MRSA** (meticillin-resistant *Staphylococcus aureus*).
- **VRE** (vancomycin-resistant enterococci).
- **ESBL-producing** Gram-negative bacteria (such as *E. coli* and *Klebsiella*), resistant to many penicillins and cephalosporins.
- **Carbapenemase-producing Enterobacterales (CPE)**, resistant to carbapenems, often the last-line antibiotics; these need screening and strict control.
- Drug-resistant **TB**, **gonorrhoea** and fungi such as *Candida auris*.
H: The scale of the problem
P: Global estimates attribute over a million deaths a year directly to bacterial AMR, with many more associated with it. Without effective antibiotics, routine surgery, caesarean sections, joint replacements, chemotherapy and care of premature babies become far riskier.
H: The response
- The UK's national action plan (**Confronting antimicrobial resistance 2024 to 2029**) and the 20-year vision aim to reduce the need for antimicrobials, optimise their use and invest in new ones, using a **One Health** approach linking human, animal and environmental health.
- Infection prevention reduces the need for antibiotics in the first place.
- Vaccination reduces infections and therefore antibiotic use.
- Screening for resistant organisms (such as CPE) on admission where risk factors exist.
K: Antimicrobial use selects for resistance, which spreads between organisms and people; preventing infection and using antimicrobials wisely are everyone's responsibility.
!: Thinking AMR is only about prescribers. Nurses prevent infections, give antimicrobials, take specimens and educate patients.
T: Antimicrobial resistance | The ability of microorganisms to survive medicines that previously killed them or stopped their growth
T: Plasmid | A small circle of DNA that bacteria can share, often carrying resistance genes
T: One Health | An approach recognising that human, animal and environmental health are linked
SUM: Resistance is selected by antimicrobial use and spreads between bacteria.
SUM: MRSA, VRE, ESBL producers and CPE are key resistant organisms.
SUM: The UK action plan uses a One Health approach; infection prevention and stewardship are central.
SRC: Department of Health and Social Care, Confronting antimicrobial resistance 2024 to 2029 (UK national action plan) | guidance | 2024 | https://www.gov.uk/government/publications/uk-5-year-action-plan-for-antimicrobial-resistance-2024-to-2029
SRC: Antimicrobial Resistance Collaborators, Global burden of bacterial antimicrobial resistance in 2019: a systematic analysis, The Lancet 399:629–655 | primary | 2022 | https://doi.org/10.1016/S0140-6736(21)02724-0
SRC: UK Health Security Agency, English surveillance programme for antimicrobial utilisation and resistance (ESPAUR) report | primary | 2024 | https://www.gov.uk/government/publications/english-surveillance-programme-antimicrobial-utilisation-and-resistance-espaur-report
Q: How does antimicrobial use cause resistance? | It kills susceptible organisms, leaving resistant ones to survive and multiply (selection).
Q: What does CPE stand for? | Carbapenemase-producing Enterobacterales.
M1#nursing-u08-22-q1@1: What is a plasmid? | A small circle of DNA bacteria can share, often carrying resistance genes | A protein coat that protects a virus when it is outside a host cell | An antibiotic made by fungi that stops bacteria building cell walls | A white blood cell that engulfs bacteria and digests them inside it | Plasmids allow resistance to spread between bacteria, even across species.
M2#nursing-u08-22-q2@3: Why are carbapenemase-producing organisms a particular concern? | They resist carbapenems, which are often last-line antibiotics | They are resistant to all antibiotics, so no treatment exists | They cause only mild infections, but spread very quickly | They spread only through the air, so isolation is difficult | Resistance to last-line drugs leaves very few treatment options.
M2#nursing-u08-22-q3@2: Which practice contributes most directly to antimicrobial resistance? | Using antibiotics for viral infections | Hand hygiene | Vaccination | Removing unnecessary catheters | Unnecessary antibiotic use selects for resistance without benefit.
TF2#nursing-u08-22-q4@3: Infection prevention and vaccination help reduce antimicrobial resistance. | True | Fewer infections mean fewer antimicrobials are needed, reducing selection pressure.

## Antimicrobial stewardship
S: Antimicrobial stewardship is a coordinated approach to using antimicrobials responsibly, so that people get effective treatment while resistance is slowed. Nurses are central to stewardship because they give medicines, monitor patients and talk with them every day.
O: Describe the principles of antimicrobial stewardship, including Start Smart then Focus
O: Identify nursing actions that support stewardship across the treatment pathway
O: Educate patients and the public about appropriate antibiotic use
PRE: Antimicrobial resistance
H: Principles
- **Right drug, right dose, right route, right duration**, for the right patient, only when needed.
- Base choices on local guidelines, which reflect local resistance patterns.
- Use the narrowest-spectrum effective agent.
- Switch from intravenous to oral when appropriate.
H: Start Smart then Focus (England)
- **Start smart**: don't start antimicrobials without clinical evidence of bacterial infection; take relevant cultures before starting (where this won't delay urgent treatment); document the indication, drug, dose, route and review or stop date on the prescription; start promptly in life-threatening infection.
- **Then focus**: at 48–72 hours, review the diagnosis and results and make a clear decision: **stop**, **switch** route, **change** (often to narrower spectrum), **continue** with a review date, or refer to outpatient therapy.
D: nurs-start-smart
H: Nursing contributions
- Obtain good-quality specimens before antimicrobials where possible.
- Give antimicrobials **on time**, especially first doses in sepsis.
- Monitor the response, side effects, and drug levels where needed (such as gentamicin or vancomycin).
- Check that the indication and review date are documented, and **prompt the 48–72 hour review**.
- Recognise when IV-to-oral switch may be possible and raise it.
- Question prescriptions that seem unclear or inconsistent with guidelines.
- Record and challenge unclear **penicillin allergy** labels: many people labelled allergic aren't, and the label pushes prescribers to broader-spectrum alternatives.
D: nurs-nurse-stewardship
H: Patients and the public
P: Explain that antibiotics don't work for colds and most coughs and sore throats, how to take prescribed antibiotics, and what to do with leftovers (return them to a pharmacy, don't save or share them). Campaigns such as **Antibiotic Guardian** invite everyone, including staff, to pledge to use antibiotics wisely.
K: Start smart then focus: prescribe only when needed, document the plan, and review at 48–72 hours; nurses support stewardship at every step.
!: Accepting "allergic to penicillin" without detail. Ask what happened, because inaccurate labels lead to broader-spectrum antibiotics and worse outcomes.
T: Start Smart then Focus | The UKHSA antimicrobial stewardship approach for hospitals: start appropriately, then review at 48–72 hours
T: IV-to-oral switch | Changing from intravenous to oral antimicrobial when the patient is improving and can take oral medicines
T: Narrow-spectrum antibiotic | An antibiotic active against a limited range of bacteria, reducing collateral damage to normal flora
SUM: Stewardship means the right antimicrobial, dose, route and duration, only when needed.
SUM: Start smart, then focus with a 48–72 hour review decision.
SUM: Nurses support stewardship through specimens, timely doses, prompting review and education.
SRC: UK Health Security Agency, Start smart then focus: antimicrobial stewardship toolkit for inpatient care settings | guidance | 2023 | https://www.gov.uk/government/publications/antimicrobial-stewardship-start-smart-then-focus
SRC: NICE NG15, Antimicrobial stewardship: systems and processes for effective antimicrobial medicine use | guidance | 2015 | https://www.nice.org.uk/guidance/ng15
SRC: UK Health Security Agency, Antibiotic Guardian | guidance | 2024 | https://antibioticguardian.com/
Q: What decisions are made at the 48–72 hour antimicrobial review? | Stop, switch route, change, continue with a review date, or refer to outpatient therapy.
Q: Why should unclear penicillin allergy labels be questioned? | Many are inaccurate, and they lead to broader-spectrum antibiotics and worse outcomes.
M1#nursing-u08-23-q1@1: In Start Smart then Focus, when should the "focus" review usually happen? | At 48–72 hours | After the course ends | Only if the patient deteriorates | After two weeks | A structured review at 48–72 hours decides whether to stop, switch, change or continue.
M2#nursing-u08-23-q2@2: A patient on IV antibiotics is eating, drinking and improving, and their observations are normal. What should the nurse do? | Raise whether an IV-to-oral switch is appropriate | Continue IV antibiotics for at least two weeks | Stop the antibiotics without discussion | Increase the dose | IV-to-oral switch, when appropriate, reduces line infections and length of stay.
M3#nursing-u08-23-q3@2,3: A patient's drug chart shows "allergic to penicillin". When asked, he says penicillin once gave him diarrhoea as a child. What should the nurse do? | Record the details of the reaction and inform the prescriber, as this may not be a true allergy | Change the label to "severe allergy", as any reaction to penicillin must be treated as serious | Remove the allergy label straight away and give penicillin without discussing it with anyone | Leave the label unchanged and record nothing further, because the label is already there | A detailed history helps the team assess whether the label is accurate, supporting appropriate prescribing.
MS2#nursing-u08-23-q4@2: Which nursing actions support antimicrobial stewardship? | Giving the first dose on time in sepsis ; Prompting the 48–72 hour review ; Checking the indication is documented | Saving leftover antibiotics for the next infection ; Giving antibiotics for a cold | Timely doses, reviews and documentation support stewardship.

## Outbreak management
S: An outbreak is two or more linked cases of the same infection, or a rise in cases above what is expected. Rapid recognition and a coordinated response limit harm to patients and disruption to services.
O: Define an outbreak and recognise when one may be occurring
O: Describe the stages of outbreak management and the roles of the outbreak control team
O: Apply control measures and communicate effectively during an outbreak
PRE: Isolation precautions
H: Recognising an outbreak
- **Two or more linked cases** of the same infection in the same time and place, or an increase above the expected baseline.
- Common in healthcare: norovirus, influenza, COVID-19, *C. difficile*, resistant organisms, scabies.
- Report clusters early to the infection prevention team: staff on the ground are often the first to notice.
H: Stages
- **Detect and confirm**: is it a real outbreak, and of what?
- **Investigate**: case definition, case finding, timeline (epidemic curve), where and how spread is occurring.
- **Control**: put measures in place immediately, before all results are back.
- **Communicate**: staff, patients, visitors, the public and external agencies.
- **Declare the end** when no new cases have occurred for a defined period (often two incubation periods), and review lessons learned.
D: nurs-outbreak-stages
H: The outbreak control team
P: Usually led by the infection prevention team, with representatives from clinical areas, microbiology, estates, facilities, communications and management, and the local health protection team when needed. It meets regularly, decides actions and records decisions.
H: Control measures
- Isolation or cohorting of cases, with dedicated staff.
- Closing bays or wards to admissions and transfers where needed.
- Enhanced cleaning, often with a disinfectant or sporicidal agent.
- Hand hygiene with soap and water for organisms such as norovirus and *C. difficile*.
- Restricting visiting appropriately, with exceptions for end-of-life care and essential carers.
- Staff exclusion: for norovirus, staff with symptoms usually stay off until **48 hours** after symptoms stop.
- Screening of contacts for some organisms.
D: nurs-outbreak-controls
K: Report clusters early, act on control measures straight away, and let the outbreak control team coordinate investigation and communication.
!: Waiting for laboratory confirmation before acting on a suspected outbreak. Start control measures on suspicion.
T: Outbreak | Two or more linked cases of the same infection, or more cases than expected, in a time and place
T: Case definition | Agreed criteria for deciding who counts as a case during an outbreak investigation
T: Epidemic curve | A graph of cases over time, showing how an outbreak is developing
SUM: Outbreaks are two or more linked cases or a rise above expected levels.
SUM: Detect, investigate, control, communicate and declare the end.
SUM: Act on control measures straight away, coordinated by the outbreak control team.
SRC: UK Health Security Agency, Communicable disease outbreak management: operational guidance | guidance | 2023 | https://www.gov.uk/government/publications/communicable-disease-outbreak-management-operational-guidance
SRC: Norovirus Working Party, Guidelines for the management of norovirus outbreaks in acute and community health and social care settings | guidance | 2012 | https://www.gov.uk/government/publications/norovirus-managing-outbreaks-in-acute-and-community-health-and-social-care-settings
Q: What is an outbreak? | Two or more linked cases of the same infection, or more cases than expected, in a time and place.
Q: How long should staff with norovirus usually stay off work? | Until 48 hours after their symptoms have stopped.
M1#nursing-u08-24-q1@1: Which situation suggests a possible outbreak? | Three patients in the same bay develop vomiting within 24 hours | One patient with known Crohn's disease has loose stools today | Two patients on different wards have positive urine dipsticks | A single patient develops a cold during a two-week admission | Linked cases of the same illness in time and place suggest an outbreak.
M2#nursing-u08-24-q2@3: During a norovirus outbreak, when can a nurse who had symptoms return to work? | 48 hours after symptoms have stopped | As soon as they feel well | After 12 hours | After a week, regardless of symptoms | People remain infectious after symptoms stop, so a 48-hour exclusion is usual.
M2#nursing-u08-24-q3@2: When should control measures start during a suspected outbreak? | Immediately, on suspicion | Only after laboratory confirmation | Only when the ward is closed | After the outbreak meeting next week | Early action limits spread while investigation continues.
SEQ2#nursing-u08-24-q4@2: Put the stages of outbreak management in order. | Detect and confirm ; Investigate ; Control ; Communicate ; Declare the end and review | Control and communication run alongside investigation once an outbreak is suspected.

## Waste management
S: Healthcare waste must be segregated, stored and disposed of safely to protect people and the environment and to comply with the law. Correct segregation at the point of use also reduces cost and carbon emissions.
O: Describe the main categories of healthcare waste and their colour coding
O: Segregate waste correctly at the point of use
O: Explain the legal duty of care and the environmental impact of healthcare waste
PRE: Standard precautions
H: Legal framework and duty of care
P: Producers of waste have a **duty of care** under environmental legislation to manage it safely from creation to final disposal. In England, Health Technical Memorandum **HTM 07-01** sets out how healthcare waste should be classified and segregated; the devolved nations have equivalent guidance.
H: Categories and colour coding (typical UK system)
- **Orange**: infectious waste that can be treated (for example, PPE and dressings contaminated with body fluids from a patient with a known or suspected infection), suitable for alternative treatment.
- **Yellow**: infectious waste requiring incineration, including anatomical waste and waste contaminated with medicines or chemicals.
- **Tiger** (yellow and black stripes): offensive or hygiene waste, non-infectious (such as incontinence pads and PPE from patients without infection).
- **Black or clear**: domestic waste (packaging, paper towels).
- **Sharps bins**: lids colour-coded by content (for example, orange-lidded for sharps not contaminated with medicines; yellow-lidded for sharps contaminated with medicines; purple-lidded for cytotoxic or cytostatic contamination).
- **Blue**: pharmaceutical waste (medicines) for incineration; **purple**: cytotoxic and cytostatic waste.
- **Red**: anatomical waste in some systems; always check local labels.
D: nurs-waste-streams
H: Good practice
- Segregate at the point of use, following local signage and colour codes.
- Don't overfill bags (usually no more than three-quarters full); seal and label them with the source.
- Store securely until collection.
- Wear appropriate PPE when handling waste.
H: Environmental impact
P: The NHS has committed to reaching net zero carbon emissions. Incineration is costly and carbon-intensive, so placing non-infectious waste in infectious streams wastes money and increases emissions. Reducing unnecessary glove and single-use item use also reduces waste.
K: Segregate waste at the point of use by category and colour code, follow the duty of care, and avoid putting non-infectious waste into infectious streams.
!: Putting everything in the infectious waste bin "to be safe". It is costly, harms the environment and isn't required for non-infectious waste.
T: Duty of care | The legal responsibility of waste producers to manage waste safely until final disposal
T: Offensive waste | Non-infectious waste that may be unpleasant, such as incontinence pads, usually in tiger-striped bags
T: Segregation | Separating waste into the correct streams at the point where it is produced
SUM: Waste producers have a legal duty of care.
SUM: Use colour-coded streams; check local labels.
SUM: Correct segregation protects people, saves money and reduces carbon emissions.
SRC: NHS England, Health Technical Memorandum 07-01: Safe and sustainable management of healthcare waste | guidance | 2023 | https://www.england.nhs.uk/publication/management-and-disposal-of-healthcare-waste-htm-07-01/
SRC: Environmental Protection Act 1990, section 34 (duty of care) | legislation | 1990 | https://www.legislation.gov.uk/ukpga/1990/43/section/34
SRC: NHS England, Delivering a "Net Zero" National Health Service | guidance | 2022 | https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/
Q: What is offensive waste? | Non-infectious waste that may be unpleasant, such as incontinence pads.
Q: How full should a waste bag be before it is sealed? | Usually no more than three-quarters full.
M1#nursing-u08-25-q1@1: Which waste stream is usually used for non-infectious incontinence pads? | Offensive (tiger-striped) waste | Domestic black bag | Yellow incineration waste | Sharps bin | Offensive waste is non-infectious but unpleasant.
M2#nursing-u08-25-q2@2: Why shouldn't non-infectious waste be put in infectious waste bags? | It increases costs and carbon emissions unnecessarily | It makes the bags lighter | It is illegal to dispose of infectious waste | Infectious bags can't be sealed | Infectious streams are treated or incinerated at higher cost and environmental impact.
M2#nursing-u08-25-q3@3: A nurse is unsure which bin to use for a used dressing from a patient with a wound infection. What should they do? | Follow the local colour-coded signage, usually infectious waste, and ask if unsure | Put it in the domestic black-bag bin, as dressings are general waste | Put it in the offensive waste bag together with incontinence pads | Flush it down the sluice so that nobody needs to handle it again | Infectious waste goes in the designated stream according to local policy.
MATCH1#nursing-u08-25-q4@2: Match each waste type to its usual stream. | Packaging from a dressing pack = Domestic waste ; Dressing from an infected wound = Infectious waste ; Used needle = Sharps bin ; Unused tablets = Pharmaceutical waste | Correct segregation depends on what the waste is and whether it is contaminated.

## Sharps safety
S: Sharps injuries expose healthcare workers to bloodborne viruses and cause anxiety and harm. They are largely preventable through safe systems, safety-engineered devices and safe practice.
O: Describe the legal requirements for sharps safety in healthcare
O: Apply safe practice when using and disposing of sharps
O: Explain the hierarchy of controls for preventing sharps injuries
PRE: Bloodborne viruses
H: The law
P: The **Health and Safety (Sharp Instruments in Healthcare) Regulations 2013** require employers to avoid unnecessary use of sharps, use safer sharps (with protection mechanisms) where reasonably practicable, prohibit recapping of needles, place sharps containers close to where sharps are used, provide training, and have arrangements for responding to injuries. Employees must report sharps injuries.
H: Safe practice
- Use **safety-engineered devices** and activate the safety mechanism immediately after use.
- **Never re-sheath** a used needle.
- Don't pass sharps hand to hand; use a tray.
- **The user disposes** of their own sharps at the point of use.
- Don't disassemble needles and syringes; dispose of them as one unit.
- Take a sharps bin to the point of use.
D: nurs-sharps-rules
H: Sharps containers
- Assemble correctly and label with the date and source.
- Use the **temporary closure** when not in use.
- **Fill no more than the marked line** (about three-quarters).
- Never push sharps into a full container.
- Close permanently and store securely for collection.
H: Hierarchy of controls
- **Eliminate** unnecessary sharps use (needle-free connectors, oral rather than injected medicines where appropriate).
- **Engineering controls**: safety-engineered devices, sharps bins at the point of use.
- **Administrative controls**: training, policies, incident reporting.
- **PPE**: gloves reduce, but don't prevent, injury.
K: Use safer sharps, never re-sheath, dispose of your own sharps at the point of use, and never overfill containers.
!: Re-sheathing a used needle "to make it safe". This is a major cause of injury and is prohibited.
T: Safety-engineered device | A sharp with a built-in mechanism to reduce the risk of injury after use
T: Re-sheathing | Replacing the cap on a used needle, which is prohibited because it causes injuries
T: Temporary closure | A partial lid on a sharps container used between uses to prevent spillage and injury
SUM: The 2013 Sharps Regulations set legal duties for employers and employees.
SUM: Never re-sheath; dispose of your own sharps at the point of use.
SUM: Eliminate sharps where possible and use safety-engineered devices.
SRC: Health and Safety (Sharp Instruments in Healthcare) Regulations 2013 | legislation | 2013 | https://www.legislation.gov.uk/uksi/2013/645
SRC: Health and Safety Executive, Health and Safety (Sharp Instruments in Healthcare) Regulations 2013: guidance for employers and employees (HSIS7) | guidance | 2013 | https://www.hse.gov.uk/pubns/hsis7.htm
Q: Who should dispose of a used sharp? | The person who used it, at the point of use.
Q: How full should a sharps container be before it is closed? | No higher than the marked fill line.
M1#nursing-u08-26-q1@1: Which practice is prohibited by the sharps regulations? | Re-sheathing used needles | Using safety-engineered devices | Taking a sharps bin to the bedside | Reporting injuries | Re-sheathing is a major cause of injury and is prohibited.
M2#nursing-u08-26-q2@2: A sharps container has reached its fill line. What should the nurse do? | Close and lock it, label it and replace it | Push the sharps down to make space | Empty it into another container | Keep using it until it's completely full | Overfilled containers cause injuries; close them at the fill line.
M2#nursing-u08-26-q3@3: Which is an engineering control for sharps safety? | A needle with a built-in safety mechanism | Annual training on sharps safety | Wearing gloves for all sharps use | Reporting all sharps injuries | Safety-engineered devices physically reduce the risk of injury.
SEQ1#nursing-u08-26-q4@2: Put the steps for safe sharps use in order. | Bring a sharps container to the point of use ; Use the sharp ; Activate the safety mechanism ; Dispose of it immediately into the container ; Use the temporary closure | Safe sharps practice keeps the container close and disposes of the sharp straight away.

## Occupational exposure
S: Occupational exposure is contact with blood or body fluids at work that could transmit infection, such as a needlestick injury, a splash to the eyes or mouth, or a bite that breaks the skin. Prompt, correct first aid and reporting can prevent infection.
O: Describe the immediate first aid after a sharps injury or splash
O: Explain the reporting process and risk assessment after an exposure
O: Describe post-exposure prophylaxis and follow-up for bloodborne viruses
PRE: Sharps safety
H: Types of exposure
- **Percutaneous**: needlestick, cut from a sharp, or a bite that breaks the skin.
- **Mucocutaneous**: splash of blood or body fluid to the eyes, nose, mouth, or non-intact skin.
H: Immediate first aid
- **Encourage bleeding** gently from the wound; **don't suck** it or scrub it.
- **Wash** the area under running water with soap (don't use a nail brush).
- **Rinse** splashes to the eyes, nose or mouth with plenty of water (remove contact lenses after rinsing).
- **Cover** the wound with a waterproof dressing.
H: Report and assess
- **Report immediately** to the line manager and to occupational health or the emergency department out of hours, as local policy directs: post-exposure treatment works best when started quickly.
- Complete an **incident report**.
- A risk assessment considers the type of injury, the body fluid, and the **source patient**'s risk; the source may be asked to consent to testing for bloodborne viruses by someone other than the injured person.
- Some injuries must be reported to the Health and Safety Executive under **RIDDOR** (for example, when the source is known to be infected).
D: nurs-exposure-first-aid
H: Post-exposure management
- **Hepatitis B**: depending on the worker's immunity and the source, a booster vaccine or hepatitis B immunoglobulin may be given.
- **HIV**: **post-exposure prophylaxis (PEP)** is recommended after significant exposure to a source with HIV and a detectable viral load, ideally started within hours and no later than 72 hours.
- **Hepatitis C**: no PEP, but follow-up testing allows early treatment if infection occurs.
- Follow-up blood tests, support and counselling are provided; worry is common and needs addressing.
D: nurs-pep
K: Bleed, wash, cover and report immediately; post-exposure management depends on rapid risk assessment and works best when started quickly.
!: Delaying reporting until the end of the shift. HIV PEP is most effective when started as soon as possible.
T: Post-exposure prophylaxis | Treatment given after exposure to reduce the chance of infection developing, such as HIV PEP
T: Percutaneous exposure | An injury that penetrates the skin, such as a needlestick or cut
T: RIDDOR | The Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013
SUM: First aid: encourage bleeding, wash, rinse splashes, cover.
SUM: Report immediately for urgent risk assessment.
SUM: Hepatitis B and HIV can be prevented after exposure; hepatitis C is followed up for early treatment.
SRC: UK Health Security Agency, Eye of the needle: surveillance of significant occupational exposures to bloodborne viruses in healthcare workers | primary | 2020 | https://www.gov.uk/government/publications/bloodborne-viruses-eye-of-the-needle
SRC: British Association for Sexual Health and HIV, UK guideline for the use of HIV post-exposure prophylaxis | guidance | 2021 | https://www.bashh.org/
SRC: Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013 (RIDDOR) | legislation | 2013 | https://www.legislation.gov.uk/uksi/2013/1471
Q: What is the immediate first aid after a needlestick injury? | Encourage bleeding gently, wash with soap and running water, cover with a waterproof dressing and report immediately.
Q: Is there post-exposure prophylaxis for hepatitis C? | No, but follow-up testing allows early treatment if infection occurs.
M1#nursing-u08-27-q1@1: What should you do first after a needlestick injury? | Encourage gentle bleeding and wash with soap and running water | Suck the wound to remove any blood before applying a plaster | Scrub the wound hard with a nail brush and alcohol hand rub | Finish the procedure and shift, then report the injury afterwards | Gentle bleeding and washing reduce contamination; scrubbing or sucking can cause harm.
M2#nursing-u08-27-q2@3: Why should a sharps injury be reported immediately? | Post-exposure treatment, such as HIV PEP, works best when started quickly | Reporting is mainly needed for statistics, so it can wait until the end | Reporting quickly avoids filling in forms later in the shift or week | Reporting is needed only if the needle had visible blood on it | Rapid assessment allows timely post-exposure prophylaxis where indicated.
M2#nursing-u08-27-q3@2: Who should ask the source patient for consent to blood-borne virus testing after a staff needlestick injury? | A clinician other than the injured person, per local policy | The injured nurse, immediately | Nobody; the laboratory tests stored blood without consent | The patient's relatives, on the patient's behalf | Consent is sought by an appropriate clinician who isn't the injured person, to avoid pressure and conflict of interest.
TF2#nursing-u08-27-q4@3: HIV post-exposure prophylaxis should ideally be started as soon as possible after a significant exposure. | True | PEP is most effective when started within hours, and no later than 72 hours.

## Infection surveillance
S: Surveillance is the systematic collection, analysis and sharing of infection data to guide action. It shows where infections are happening, whether interventions work and when an outbreak is beginning.
O: Explain the purpose and types of infection surveillance
O: Describe mandatory and local surveillance in UK healthcare
O: Describe how nurses contribute to surveillance and use its results to improve care
PRE: Healthcare-associated infections
H: Purpose
- Establish **baseline rates** and spot changes early.
- Detect **outbreaks** and emerging resistant organisms.
- Evaluate whether **interventions** work.
- Provide **feedback** to clinical teams to drive improvement.
- Support **accountability** and national planning.
H: Types
- **Mandatory national surveillance**: in England, reporting of MRSA and MSSA bacteraemia, *E. coli*, *Klebsiella* and *Pseudomonas aeruginosa* bacteraemia, *C. difficile* infection, and surgical site infection after orthopaedic surgery; equivalent schemes in other UK nations.
- **Alert organism and alert condition** surveillance by infection prevention teams, flagging important organisms (such as CPE or norovirus) for immediate action.
- **Point prevalence surveys**: a snapshot of infection and antimicrobial use on a given day.
- **Notifiable diseases**: registered medical practitioners must notify suspected cases of specified diseases (such as measles, TB and meningitis) to the health protection team.
- **Syndromic surveillance**: monitoring patterns of symptoms in the population.
D: nurs-surveillance-types
H: The nurse's role
- Recognise and report potential infections and clusters promptly.
- Take good-quality specimens with complete request information.
- Document accurately (such as stool charts, wound assessments, device insertion and removal dates).
- Take part in audits and post-infection reviews.
- Use feedback on your ward's data to make changes.
D: nurs-surveillance-cycle
H: Using data well
P: Surveillance is only useful if it leads to action. Run charts and statistical process control charts help teams see whether changes are real improvements. Compare like with like, and remember that better detection can make rates appear to rise.
K: Surveillance collects and feeds back infection data to detect problems early, evaluate interventions and drive improvement; nurses supply much of the data and act on the results.
!: Seeing surveillance as just paperwork. Its value is in the feedback and changes it prompts.
T: Surveillance | The ongoing systematic collection, analysis and dissemination of data to guide action
T: Notifiable disease | A disease that must, by law, be reported to public health authorities when suspected
T: Point prevalence survey | A snapshot of infections and antimicrobial use at a single point in time
SUM: Surveillance establishes baselines, detects outbreaks and evaluates interventions.
SUM: Types include mandatory, alert organism, point prevalence and notifiable disease surveillance.
SUM: Nurses report, sample, document and use feedback to improve care.
SRC: UK Health Security Agency, Healthcare-associated infections (HCAI): guidance, data and analysis | guidance | 2024 | https://www.gov.uk/government/collections/healthcare-associated-infections-hcai-guidance-data-and-analysis
SRC: Health Protection (Notification) Regulations 2010 | legislation | 2010 | https://www.legislation.gov.uk/uksi/2010/659
SRC: UK Health Security Agency, Surgical site infection surveillance service (SSISS) protocol | guidance | 2024 | https://www.gov.uk/government/publications/surgical-site-infection-surveillance-service-protocol-procedure-codes-and-user-manual
Q: What is a notifiable disease? | A disease that must by law be reported to public health authorities when suspected.
Q: What is a point prevalence survey? | A snapshot of infections and antimicrobial use at a single point in time.
M1#nursing-u08-28-q1@1: What is the main purpose of infection surveillance? | To provide information that guides action to prevent infection | To identify individual staff responsible for each infection | To replace clinical assessment of patients with infections | To decide which patients should be refused admission | Surveillance drives prevention through information and feedback.
M2#nursing-u08-28-q2@3: A ward's C. difficile rate appears to rise after a new testing method is introduced. What should the team consider? | Better detection may explain part of the rise, so interpret the data carefully | Infection must have increased, so the ward should close to admissions now | The data should be ignored until a full year of new results is available | Testing should go back to the old method to bring the rate back down | Changes in detection can affect rates; data need careful interpretation.
M2#nursing-u08-28-q3@2: Which is an example of mandatory national surveillance in England? | Reporting of MRSA bacteraemia | Counting the number of visitors | Monitoring ward temperatures | Recording meal choices | MRSA bacteraemia is part of mandatory HCAI surveillance.
MS2#nursing-u08-28-q4@3: How do nurses contribute to infection surveillance? | Reporting possible infections promptly ; Taking good-quality specimens ; Recording device insertion and removal dates | Delaying stool samples ; Discarding audit results | Prompt reporting, good specimens and accurate records make surveillance reliable.
`;
