// PostGradify Research Data Management and Open Research (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Research data management
LV: Postgraduate · Foundation
S: Research data management covers how data are organised, stored, documented, shared and preserved. This lesson explains why it matters and the stages of the data lifecycle.
O: Define research data and research data management
O: Describe the stages of the research data lifecycle
O: Explain the benefits of good data management for researchers and others
H: What it covers
- **Research data** include numbers, text, audio, images, code, samples and notes that underpin findings.
- **Research data management (RDM)** is the planning and care of data throughout a project and after it.
- Funders such as **UKRI** expect good data management and, where possible, sharing.
H: The data lifecycle
- **Plan**: write a data management plan.
- **Create and collect**: use consistent methods and formats.
- **Process and analyse**: keep records of changes.
- **Store and secure**: back up and protect data.
- **Share and preserve**: deposit in repositories with documentation.
- **Reuse**: enable others to build on the data.
P: Good data management saves time, prevents loss and supports integrity. Well-documented data let researchers find files, retrace analyses and answer questions from examiners or reviewers years later. It also meets funder and institutional requirements, protects participants' data and allows others to verify and reuse findings. Poor practice, such as unlabelled files on a single laptop, risks losing years of work.
X: A lost laptop.
> A doctoral student keeps all interview transcripts on her laptop only.
> The laptop is stolen in her second year.
> Without backups, she loses months of work and faces a data breach.
> She learns to use encrypted university storage with automatic backup.
K: Research data management is the planning and care of data across the lifecycle, from planning and collection to storage, sharing, preservation and reuse, saving time, preventing loss and supporting integrity.
!: Leaving data management until the end of a project. Decisions about formats, storage and documentation are much harder to fix later.
EV: established | UK funders expect researchers to manage data well and share it where appropriate.
T: Research data | Material collected or created to produce and validate research findings
T: Data lifecycle | The stages data pass through, from planning to reuse
T: Data repository | A service that stores and provides access to datasets
SUM: Data need care throughout.
SUM: Plan, store, share, preserve.
SUM: Good RDM saves work.
SRC: UK Research and Innovation, Common principles on research data | guidance | 2016 | https://www.ukri.org/manage-your-award/publishing-your-research-findings/making-your-research-data-open/
SRC: Corti L et al., Managing and Sharing Research Data: A Guide to Good Practice, 2nd edition, SAGE | secondary | 2019
Q: What is research data management? | The planning and care of data throughout and after a research project.
Q: Name two stages of the research data lifecycle. | Planning and collection, or storage and sharing.
M1#research-u09-01-q1@1: Which is an example of research data? | Interview transcripts from a study | A university prospectus | A conference invitation | A library opening times notice | A student union newsletter | Transcripts are data underpinning findings.
M2#research-u09-01-q2@2: What is the first stage of the data lifecycle? | Planning data management | Sharing data in a repository | Deleting old files | Publishing the thesis | Reusing others' data | Good data management starts with a plan written before data collection.
M3#research-u09-01-q3@3: Why is good data management useful to the researcher themselves? | It makes files and analyses easy to find and retrace later | It removes the need for ethics approval of the project | It guarantees that the work will be published | It replaces the need to analyse the data carefully | It means the data never need to be backed up | Documentation helps researchers reproduce their own work.
SEQ1#research-u09-01-q4@2: Order these lifecycle stages. | Plan ; Collect ; Analyse ; Preserve and share | Data move from planning to sharing.
SA2#research-u09-01-q5@1,3: Explain what research data management is and why it matters. | Research data management is the planning and care of research data, such as numbers, text, recordings and code, throughout a project and after it. The lifecycle runs from planning, through creation, processing, analysis, storage and security, to sharing, preservation and reuse. Good management saves time, prevents loss, protects participants, supports integrity and reproducibility, meets funder expectations and allows others to verify and reuse data. | Definition ; Lifecycle ; Preventing loss ; Integrity and reuse ; Funder expectations

## Data management plans
LV: Postgraduate · Core
S: A data management plan sets out how data will be handled during and after a project. This lesson explains what a plan contains and how to write one.
O: Describe the purpose of a data management plan
O: Identify the main sections of a data management plan
O: Write a data management plan that meets funder expectations
H: Purpose
- Plans how data will be **collected, stored, documented, shared and preserved**.
- Required by many **funders** and often by universities for doctoral projects.
- A **living document** to update as the project changes.
H: Typical sections
- **Data description**: types, formats and volume.
- **Documentation and metadata**.
- **Ethics and legal**: consent, confidentiality, data protection and intellectual property.
- **Storage and backup**: where data are kept and how they are protected.
- **Sharing and preservation**: what will be shared, where and when.
- **Responsibilities** and resources.
P: Tools such as **DMPonline**, run by the Digital Curation Centre, provide funder templates and guidance. A good plan is specific: it names storage locations, file formats, backup frequency and repositories, rather than giving vague statements. Consent forms and information sheets should match the sharing plans in the DMP, because data cannot be shared if participants were not told about it.
X: Making a plan specific.
> A first draft says "data will be stored securely".
> The student revises it: "Audio files will be stored on the university's encrypted OneDrive, backed up daily and deleted after transcription."
> She adds that anonymised transcripts will be deposited in the UK Data Service.
> Her consent form tells participants about this sharing.
K: A data management plan describes data types, documentation, ethics and legal issues, storage and backup, sharing and preservation and responsibilities; it should be specific, match consent forms and be updated as the project develops.
!: Writing a DMP that promises data sharing not covered in consent forms. Participants must know how their data will be used.
EV: established | Data management plans are widely required by research funders and institutions.
T: Data management plan (DMP) | A document setting out how research data will be handled
T: DMPonline | A tool from the Digital Curation Centre for writing data management plans
T: Metadata | Information describing data, such as who created it and how
SUM: Plan data handling early.
SUM: Be specific.
SUM: Keep it updated.
SRC: Digital Curation Centre, DMPonline | guidance | 2024 | https://dmponline.dcc.ac.uk/
SRC: UK Research and Innovation, Research data policies of UKRI councils | guidance | 2024 | https://www.ukri.org/
Q: What is DMPonline? | A Digital Curation Centre tool for writing data management plans.
Q: Why should a DMP match consent forms? | Data can only be shared in ways participants were told about.
M1#research-u09-02-q1@1: What is the purpose of a data management plan? | To set out how data will be handled during and after a project | To report the final findings of the research to the funder | To list all of the references cited in the proposal | To record the dates and notes of supervision meetings | To track the research team's annual leave and absences | A DMP sets out how data will be collected, stored, shared and preserved.
M2#research-u09-02-q2@2: Which section belongs in a data management plan? | Storage and backup arrangements | A history of the university | The researcher's holiday plans | The thesis acknowledgements | A list of conferences attended | Storage and backup arrangements are a core part of every data management plan.
M3#research-u09-02-q3@3: Which statement is most suitable for a DMP? | Files will be stored on encrypted university storage with daily backup | Data will be stored somewhere safe and secure during the project | We will decide about storage arrangements later in the project | Data will be kept on the researcher's personal USB stick at home | No storage is needed, because the data will be analysed at once | Specific details show how data will be protected.
MATCH1#research-u09-02-q4@2: Match each DMP section to an example. | Data description = Interview audio files ; Storage = Encrypted university server ; Sharing = UK Data Service deposit ; Ethics = Consent for sharing | Sections cover the whole lifecycle.
SA2#research-u09-02-q5@1,3: Describe what a good data management plan contains and how to write one. | A DMP describes how data will be collected, stored, documented, shared and preserved. Sections include data types, formats and volume, documentation and metadata, ethics and legal issues such as consent and data protection, storage and backup, sharing and preservation and responsibilities. A good plan is specific, naming storage, formats, backup frequency and repositories, matches consent forms, uses tools such as DMPonline and is updated as the project changes. | Purpose ; Sections ; Specificity ; Consent alignment ; Updating

## File organisation and version control
LV: Postgraduate · Foundation
S: Clear file organisation and version control prevent confusion and lost work. This lesson explains how to structure folders, name files and track versions.
O: Design a logical folder structure for a research project
O: Apply consistent file naming conventions
O: Use version control methods for documents, data and code
H: Folders and file names
- Use a consistent **folder structure**, for example by project stage: admin, data raw, data processed, analysis, writing.
- Keep **raw data** separate and unchanged.
- Name files consistently, with dates in **YYYY-MM-DD** format so they sort correctly.
- Avoid spaces and special characters; use underscores or hyphens.
- Include a **README** file explaining the structure.
H: Version control
- Number versions, such as v01, v02, or use dates.
- Avoid names like "final_final2".
- For code and text, **Git** tracks changes and allows return to earlier versions.
- Cloud tools keep version histories but need careful naming too.
P: Good organisation helps you, your supervisors and examiners find what is needed and understand what changed. For analysis, record each processing step so results can be reproduced. Git, often used with GitHub or GitLab, is standard for code and increasingly used for text written in plain formats such as Markdown or LaTeX. Whatever method you choose, apply it consistently from the start.
X: A naming convention.
> A student renames her chapter drafts from "thesis new", "thesis newer" and "thesis FINAL".
> She adopts a convention: 2025-03-14_chapter2_v03.docx.
> Files now sort by date and version.
> She records the convention in a README file.
K: Use a consistent folder structure, keep raw data unchanged, name files with ISO dates and versions, avoid spaces and document conventions in a README; use Git or version histories for tracking changes.
!: Editing raw data files directly. Always keep an unchanged copy of raw data and work on copies.
EV: established | Consistent file naming and version control are widely recommended practices for research data management.
T: Version control | A system for recording changes to files over time
T: Git | A widely used version control system for code and text
T: README | A file explaining the contents and structure of a folder or project
SUM: Structure folders logically.
SUM: Name with dates and versions.
SUM: Track changes.
SRC: Wilson G et al., "Good enough practices in scientific computing", PLOS Computational Biology 13(6), e1005510 | primary | 2017
SRC: UK Data Service, Research data management: file formats and organisation | guidance | 2024 | https://ukdataservice.ac.uk/learning-hub/research-data-management/
Q: Why should dates be written as YYYY-MM-DD in file names? | So files sort correctly in date order.
Q: What is a README file? | A file explaining the contents and structure of a folder or project.
M1#research-u09-03-q1@1: Which folder practice is recommended? | Keeping raw data separate and unchanged | Mixing raw and processed data | Saving everything to the desktop | Using a different structure each week | Deleting raw data after analysis | Unchanged raw data allow analyses to be repeated.
M2#research-u09-03-q2@2: Which file name follows good practice? | 2025-03-14_interview05_v02.docx | final final new version (3).docx | interview!!! LATEST copy.docx | my file (2) - Copy - Copy.docx | thesis.docx.docx.docx.docx | ISO dates and version numbers aid sorting and tracking.
M3#research-u09-03-q3@3: Which tool is commonly used for version control of code? | Git | A paper notebook | Email attachments | A USB stick | A printer | Git records every change to files and allows a return to earlier versions.
TF1#research-u09-03-q4@2: Spaces and special characters in file names can cause problems in some software. | true | Underscores or hyphens are safer across systems and code.
SA2#research-u09-03-q5@1,3: Explain good practice in file organisation and version control for research. | Use a logical folder structure, such as by project stage, and keep raw data separate and unchanged. Name files consistently with ISO dates, descriptive terms and version numbers, avoiding spaces and special characters, and record conventions in a README. Track versions with numbers or dates, avoiding vague names, and use Git for code and plain-text writing. Record processing steps so results can be reproduced, and apply methods consistently from the start. | Folder structure ; Raw data ; File naming ; Version control ; README and consistency

## Secure storage and backup
LV: Postgraduate · Core
S: Research data must be protected against loss, theft and unauthorised access. This lesson explains secure storage options, backup strategies and handling of sensitive data.
O: Describe secure storage options for research data
O: Apply the 3-2-1 backup rule
O: Protect sensitive data through encryption and access control
H: Storage options
- **Institutional storage**: university servers and approved cloud services, usually backed up and secure.
- **Personal devices** and USB sticks are risky unless encrypted, and should not be the only copy.
- **Commercial cloud** services may not meet data protection or funder requirements.
- **Trusted research environments** for highly sensitive data, such as health records.
H: Backup and security
- The **3-2-1 rule**: three copies, on two types of media, with one copy off-site.
- Automatic, regular backups.
- **Encryption** for devices and files containing personal data.
- **Access control**: only authorised people can access data.
- Strong passwords and multi-factor authentication.
P: Sensitive data such as interview recordings should be transferred securely and deleted from recorders or phones once copied to secure storage. Paper consent forms should be kept locked and separate from data. Researchers should check that backups work by occasionally restoring a file. Data breaches involving personal data must be reported to the institution promptly, as they may need reporting to the ICO.
X: Applying 3-2-1.
> A researcher keeps her working data on the university's network drive.
> The drive is backed up nightly to a separate data centre.
> She also keeps an encrypted external drive copy updated weekly.
> This gives three copies, on two media, with one off-site.
K: Store data on secure institutional systems, follow the 3-2-1 backup rule, encrypt devices, control access and report breaches promptly; avoid relying on personal devices or unapproved cloud services.
!: Using personal cloud accounts for participant data. These may not meet data protection or institutional requirements.
EV: established | The 3-2-1 backup rule and encryption are standard recommendations for protecting research data.
T: 3-2-1 rule | Keep three copies of data, on two types of media, with one off-site
T: Encryption | Encoding data so that only authorised people can read it
T: Trusted research environment | A secure computing environment for analysing sensitive data
SUM: Use institutional storage.
SUM: Three copies, two media, one off-site.
SUM: Encrypt and control access.
SRC: National Cyber Security Centre, Backing up your data | guidance | 2024 | https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/always-back-up-your-most-important-data
SRC: UK Data Service, Storing and backing up data | guidance | 2024 | https://ukdataservice.ac.uk/learning-hub/research-data-management/store-your-data/
Q: What is the 3-2-1 backup rule? | Three copies, on two types of media, with one off-site.
Q: What should happen to interview recordings on a phone after transfer? | They should be deleted from the phone once safely stored.
M1#research-u09-04-q1@1: Which is usually the safest place to store research data? | Approved institutional storage with backup | A personal email inbox with attachments | An unencrypted USB stick kept at home | A shared family computer's desktop | A personal social media account | Institutional storage is secure and backed up.
M2#research-u09-04-q2@2: Which arrangement follows the 3-2-1 rule? | Three copies on two media types with one off-site | One copy on a laptop and nowhere else at all | Two copies saved together on the same USB stick | Three copies on three drives all in one room | One printed copy filed in a locked cabinet | 3-2-1 spreads risk across copies, media and locations.
M3#research-u09-04-q3@3: A laptop containing unencrypted interview data is lost. What should the researcher do? | Report the breach to the institution promptly | Keep quiet and hope it is not found | Buy a new laptop and carry on | Delete the remaining data | Tell participants nothing | Personal data breaches must be reported promptly, as the ICO may need to be told.
NUM1#research-u09-04-q4@2: Under the 3-2-1 rule, how many copies of the data should be kept? | 3 | 0 | copies | The rule recommends three copies, on two types of media, with one off-site.
SA2#research-u09-04-q5@1,3: Explain how researchers should store and back up research data securely. | Use approved institutional storage, which is secure and backed up, rather than relying on personal devices or unapproved cloud services, and use trusted research environments for highly sensitive data. Follow the 3-2-1 rule: three copies, two media and one off-site, with automatic backups that are tested. Encrypt devices and files, control access and use strong authentication. Delete recordings from devices after transfer, lock paper forms separately and report breaches promptly. | Institutional storage ; 3-2-1 rule ; Encryption and access ; Sensitive data handling ; Breaches

## Anonymising and pseudonymising data
LV: Postgraduate · Core
S: Removing or masking identifiers protects participants and can allow data to be shared. This lesson explains anonymisation and pseudonymisation and the techniques used for each.
O: Distinguish anonymisation from pseudonymisation
O: Apply techniques for anonymising quantitative and qualitative data
O: Evaluate the risk of re-identification
H: Key distinctions
- **Pseudonymisation**: replacing identifiers with codes, with a separate key that allows re-identification. The data remain **personal data**.
- **Anonymisation**: removing or altering information so individuals cannot reasonably be identified. Truly anonymous data are **not personal data**.
- **Direct identifiers**: names, addresses, email addresses.
- **Indirect identifiers**: combinations such as job, location and age.
H: Techniques
- Quantitative: remove direct identifiers, **aggregate** categories (such as age bands), suppress small counts and remove outliers.
- Qualitative: use **pseudonyms**, remove or change places and organisations, and generalise details.
- Keep a **log** of changes made.
- Keep the pseudonymisation key separate and secure.
P: Re-identification risk depends on context: who might try, what other information they have and how unusual the cases are. Qualitative data are hard to fully anonymise without losing meaning, so controlled access to shared data may be better. The ICO's guidance uses the "motivated intruder" test: could a reasonably competent person, without specialist skills, identify someone? Anonymisation should be planned with sharing in mind.
X: Anonymising a transcript.
> A transcript mentions "my job as head teacher at St Mary's in Kendal".
> The researcher changes it to "my job as [senior role] at [primary school] in [northern town]".
> She records the change in an anonymisation log.
> The meaning is kept while the risk of identification falls.
K: Pseudonymisation replaces identifiers with codes and remains personal data, while anonymisation removes identifiability; use aggregation, suppression, pseudonyms and generalisation, log changes and assess risk with the motivated intruder test.
!: Assuming removing names makes data anonymous. Indirect identifiers can still identify people.
EV: established | ICO guidance distinguishes pseudonymised from anonymised data and recommends assessing re-identification risk.
T: Pseudonymisation | Replacing identifiers with codes while keeping a separate key
T: Anonymisation | Processing data so individuals cannot reasonably be identified
T: Motivated intruder test | Asking whether a competent person without specialist skills could identify someone
SUM: Pseudonymised data are still personal.
SUM: Indirect identifiers matter.
SUM: Assess re-identification risk.
SRC: Information Commissioner's Office, Anonymisation, pseudonymisation and privacy enhancing technologies guidance | guidance | 2024 | https://ico.org.uk/
SRC: UK Data Service, Anonymisation | guidance | 2024 | https://ukdataservice.ac.uk/learning-hub/research-data-management/anonymisation/
Q: Are pseudonymised data personal data? | Yes, because a key allows re-identification.
Q: What is the motivated intruder test? | Asking whether a competent person without specialist skills could identify someone.
M1#research-u09-05-q1@1: What is pseudonymisation? | Replacing identifiers with codes while keeping a separate key | Deleting all the data permanently at the end of the study | Publishing participants' names alongside the data | Encrypting the files with a password and nothing more | Copying the data onto an encrypted USB stick | A key allows re-identification, so data remain personal.
M2#research-u09-05-q2@2: Which technique helps anonymise quantitative data? | Aggregating ages into bands | Adding participants' postcodes | Including exact dates of birth | Listing participants' employers | Keeping rare outliers visible | Aggregation reduces the uniqueness of records.
M3#research-u09-05-q3@3: Why are qualitative data hard to fully anonymise? | Rich details can identify people even without names | Qualitative data never contain personal information | Transcripts are always anonymous | Software anonymises them automatically | Names are the only identifiers | Contextual details can reveal identities.
MATCH1#research-u09-05-q4@1: Match each term to an example. | Direct identifier = Name ; Indirect identifier = Job title and town ; Pseudonym = Participant P07 ; Aggregation = Age band 30 to 39 | Identifiers and techniques differ.
SA2#research-u09-05-q5@1,3: Explain how researchers anonymise and pseudonymise data and assess re-identification risk. | Pseudonymisation replaces identifiers with codes and keeps a separate key, so data remain personal data; anonymisation removes identifiability so data are no longer personal. Quantitative techniques include removing direct identifiers, aggregating categories, suppressing small counts and handling outliers. Qualitative techniques use pseudonyms and generalise places and details, with a log of changes. Researchers assess re-identification risk, including indirect identifiers, using the motivated intruder test, and may use controlled access. | Definitions ; Quantitative techniques ; Qualitative techniques ; Risk assessment ; Controlled access

## Archiving and data sharing
LV: Postgraduate · Core
S: Sharing and archiving data allows others to verify, reuse and build on research. This lesson explains how to prepare data for sharing and choose suitable repositories and access levels.
O: Explain the benefits and challenges of sharing research data
O: Describe how to prepare data and documentation for deposit
O: Choose appropriate repositories and access conditions
H: Benefits and challenges
- Benefits: **verification**, **reuse**, new research, efficiency and greater citations.
- Funders such as UKRI expect data to be shared where possible.
- Challenges: confidentiality, consent, commercial interests, effort and data size.
- "**As open as possible, as closed as necessary**."
H: Preparing data
- Choose **open, sustainable formats**, such as CSV rather than proprietary formats.
- Provide **documentation**: README, codebooks and methods.
- Remove or mask identifiers.
- Check that consent covers sharing.
- Assign a **licence** stating how data can be reused.
P: Repositories include **institutional repositories**, **discipline-specific** ones such as the **UK Data Service** for social science, and **general** ones such as Zenodo. They assign persistent identifiers such as DOIs so datasets can be cited. Access can be **open**, **safeguarded** (registered users) or **controlled** (approved researchers in secure settings). Data underpinning a thesis or publication should usually be deposited and cited in a data availability statement.
X: Depositing data.
> A student finishes a survey study on volunteering.
> She converts her data to CSV, writes a codebook and checks consent covers sharing.
> She deposits the anonymised dataset in the UK Data Service with safeguarded access.
> Her thesis includes a data availability statement with the dataset's DOI.
K: Sharing supports verification and reuse, following "as open as possible, as closed as necessary"; prepare data in open formats with documentation, consent and licences, and deposit in suitable repositories with open, safeguarded or controlled access.
!: Promising open sharing of data that participants did not consent to share. Consent must cover sharing.
EV: established | Data sharing is increasingly expected by UK funders and journals to support transparency and reuse.
T: Data availability statement | A statement explaining where and how the data underlying research can be accessed
T: Controlled access | Access to data limited to approved researchers, often in secure settings
T: Codebook | Documentation describing variables, codes and values in a dataset
SUM: As open as possible.
SUM: Document and license data.
SUM: Choose the right repository.
SRC: UK Research and Innovation, Making your research data open | guidance | 2024 | https://www.ukri.org/manage-your-award/publishing-your-research-findings/making-your-research-data-open/
SRC: UK Data Service, Depositing data | guidance | 2024 | https://ukdataservice.ac.uk/
Q: What does "as open as possible, as closed as necessary" mean? | Share data openly unless there are good reasons, such as confidentiality, to restrict access.
Q: What is a codebook? | Documentation describing the variables and codes in a dataset.
M1#research-u09-06-q1@1: Which is a benefit of sharing research data? | Others can verify and reuse the findings | It removes the need for ethics approval | It prevents any citation of the work | It replaces the need for a thesis | It guarantees funding | Shared data let others verify findings and reuse the data for new research.
M2#research-u09-06-q2@2: Which file format is best for long-term sharing of tabular data? | CSV | A proprietary format needing paid software | A photograph of the table | A handwritten copy | A password-locked PDF image | Open formats such as CSV remain readable without paid software over time.
M3#research-u09-06-q3@3: Which access level suits sensitive data that cannot be openly shared? | Controlled access for approved researchers | Open access to anyone who downloads it | Posting the data on social media platforms | Emailing the files to anyone who asks | Sharing it with no documentation at all | Controlled access balances reuse and protection.
MATCH1#research-u09-06-q4@3: Match each repository to its use. | UK Data Service = Social science data ; Institutional repository = University research outputs ; Zenodo = General research data ; Trusted research environment = Highly sensitive data | Repositories serve different needs.
SA2#research-u09-06-q5@1,3: Explain how researchers should prepare and share research data. | Sharing allows verification and reuse and is expected by funders, following "as open as possible, as closed as necessary". Researchers prepare data in open, sustainable formats with README files, codebooks and methods, remove identifiers, check consent covers sharing and apply a licence. Data are deposited in institutional, discipline-specific or general repositories that assign DOIs, with open, safeguarded or controlled access, and cited in a data availability statement. | Benefits ; Formats and documentation ; Consent and licences ; Repositories ; Access levels

## The FAIR principles
LV: Postgraduate · Core
S: The FAIR principles describe how to make data findable, accessible, interoperable and reusable. This lesson explains each principle and how researchers can apply them.
O: State the four FAIR principles
O: Explain practical steps to make data FAIR
O: Distinguish FAIR data from open data
H: The principles
- **Findable**: data have rich metadata and a **persistent identifier**, and are indexed in searchable resources.
- **Accessible**: data can be retrieved by their identifier using a standard protocol, with authentication where needed; metadata remain available even if data are not.
- **Interoperable**: data use shared vocabularies and formats so they can be combined with other data.
- **Reusable**: data have clear licences, provenance and documentation meeting community standards.
H: Applying FAIR
- Deposit in a repository that assigns **DOIs**.
- Provide detailed metadata and documentation.
- Use open formats and standard vocabularies.
- Apply a clear licence, such as CC BY.
P: FAIR is not the same as open. Data can be FAIR but restricted, for example sensitive health data with rich metadata and controlled access. The principles, published by Wilkinson and colleagues in 2016, apply to machines as well as humans, so that computers can find and use data at scale. Many funders now expect data to be FAIR where possible.
X: Making data FAIR.
> A researcher deposits a dataset in a repository that gives it a DOI (findable).
> It can be downloaded using standard web protocols after registration (accessible).
> It uses CSV files and standard country codes (interoperable).
> It has a CC BY licence and a README describing its creation (reusable).
K: FAIR data are findable through metadata and identifiers, accessible through standard protocols, interoperable through shared formats and vocabularies, and reusable through licences and documentation; FAIR data need not be open.
!: Assuming FAIR means open. Sensitive data can be FAIR with restricted access.
EV: established | The FAIR principles are widely adopted by funders, publishers and repositories.
T: FAIR | Findable, accessible, interoperable and reusable
T: Persistent identifier | A permanent reference to a digital object, such as a DOI
T: Interoperable | Able to be combined with other data using shared formats and vocabularies
SUM: Findable, accessible, interoperable, reusable.
SUM: Metadata, identifiers, formats, licences.
SUM: FAIR is not always open.
SRC: Wilkinson MD et al., "The FAIR Guiding Principles for scientific data management and stewardship", Scientific Data 3, 160018 | primary | 2016
SRC: GO FAIR, FAIR principles | guidance | 2024 | https://www.go-fair.org/fair-principles/
Q: What does FAIR stand for? | Findable, accessible, interoperable and reusable.
Q: Can sensitive data be FAIR? | Yes, with rich metadata and controlled access.
M1#research-u09-07-q1@1: Which principle is supported by assigning a DOI? | Findable | Interoperable | Reusable only | None of the principles | Encrypted | A persistent identifier makes data findable.
M2#research-u09-07-q2@2: Which step makes data interoperable? | Using standard formats and vocabularies | Using a unique, private file format | Removing all metadata from the files | Hiding the data behind a login only | Keeping handwritten notes of the data | Shared formats and vocabularies let datasets be combined with other data.
M3#research-u09-07-q3@3: How do FAIR data differ from open data? | FAIR data can have restricted access but still be well described | FAIR data must always be free and open to everyone to download | Open data must be sensitive, whereas FAIR data must not be | FAIR data have no metadata, whereas open data must have it | There is no difference at all; the two terms mean the same | FAIR focuses on good description and access processes, not openness.
MATCH1#research-u09-07-q4@1: Match each principle to a step. | Findable = Assign a DOI ; Accessible = Use standard retrieval protocols ; Interoperable = Use CSV and standard codes ; Reusable = Apply a clear licence | Each principle has practical steps.
SA2#research-u09-07-q5@1,3: Explain the FAIR principles and how a researcher can apply them. | FAIR data are findable, with rich metadata and persistent identifiers such as DOIs; accessible, retrievable by standard protocols with authentication where needed and with metadata kept available; interoperable, using open formats and shared vocabularies; and reusable, with clear licences, provenance and documentation. Researchers deposit in DOI-assigning repositories, document data, use standards and license them. FAIR data need not be open: sensitive data can be FAIR with controlled access. | Findable ; Accessible ; Interoperable ; Reusable ; FAIR versus open

## Open access publishing
LV: Postgraduate · Core
S: Open access makes research publications free to read. This lesson explains the main routes to open access, funder requirements and licences.
O: Distinguish gold, green and diamond open access
O: Describe UK funder open access requirements
O: Explain the role of Creative Commons licences in open access
H: Routes to open access
- **Gold**: the publisher makes the article open immediately, sometimes with an **article processing charge (APC)**.
- **Green**: the author deposits the accepted manuscript in a repository, sometimes after an **embargo**.
- **Diamond**: open access with no charges to authors or readers, often run by societies or institutions.
- **Hybrid** journals charge APCs to make individual articles open in subscription journals.
H: Requirements and licences
- **UKRI's open access policy** (2022) requires peer-reviewed research articles it funds to be open immediately on publication, under a **CC BY** licence.
- The **REF** has open access requirements for journal articles and conference papers.
- **Creative Commons** licences set reuse terms; CC BY allows reuse with attribution.
P: Researchers should check funder and institutional policies before choosing a journal. Many universities have agreements with publishers ("read and publish" deals) that cover APCs. Depositing the accepted manuscript in an institutional repository is a simple way to meet many requirements. **Rights retention** statements allow authors to keep the right to share their accepted manuscripts openly regardless of publisher policies.
X: Meeting UKRI requirements.
> A UKRI-funded researcher has a paper accepted in a subscription journal.
> She checks that her university has a read-and-publish agreement with the publisher.
> The article is published open access under CC BY, with no cost to her.
> She also deposits the accepted manuscript in her university repository.
K: Open access can be gold, green, diamond or hybrid; UKRI requires immediate open access under CC BY for funded articles, the REF has requirements, and repositories, agreements and rights retention help researchers comply.
!: Assuming open access always means paying a fee. Green and diamond routes involve no author charges.
EV: established | UKRI's 2022 open access policy requires immediate open access for funded peer-reviewed articles.
T: Gold open access | Immediate open access provided by the publisher
T: Green open access | Open access through depositing a manuscript in a repository
T: Article processing charge (APC) | A fee paid to publish an article open access
SUM: Gold, green, diamond.
SUM: UKRI requires immediate CC BY.
SUM: Use repositories and agreements.
SRC: UK Research and Innovation, UKRI open access policy | guidance | 2022 | https://www.ukri.org/publications/ukri-open-access-policy/
SRC: Creative Commons, About CC licenses | guidance | 2024 | https://creativecommons.org/share-your-work/cclicenses/
Q: What is green open access? | Depositing an accepted manuscript in a repository to make it freely available.
Q: What licence does UKRI require for funded articles? | CC BY.
M1#research-u09-08-q1@1: Which route makes an article open with no charges to authors or readers? | Diamond open access | Hybrid open access | Paywalled subscription | Embargoed print only | Pay-per-view access | Diamond open access is free for authors and readers.
M2#research-u09-08-q2@2: What does UKRI's open access policy require for funded articles? | Immediate open access under CC BY | Open access after ten years | Publication only in print | No open access at all | Access for UK readers only | UKRI requires immediate open access with a CC BY licence.
M3#research-u09-08-q3@3: What does a CC BY licence allow? | Reuse with attribution to the author | No reuse of any kind without permission | Commercial use only, with no other reuse | Reuse without giving any credit at all | Reading the work but not sharing it | CC BY permits reuse as long as the author is credited.
MATCH1#research-u09-08-q4@1: Match each route to its description. | Gold = Publisher makes it open ; Green = Repository deposit ; Diamond = No fees for anyone ; Hybrid = Open article in subscription journal | Open access has several routes.
SA2#research-u09-08-q5@1,3: Explain the routes to open access and the requirements for UK researchers. | Gold open access is provided by the publisher, sometimes with an APC; green open access involves depositing the accepted manuscript in a repository; diamond has no charges; and hybrid journals make individual articles open in subscription titles. UKRI requires funded peer-reviewed articles to be open immediately under CC BY, and the REF has requirements. Researchers use repositories, read-and-publish agreements and rights retention to comply, and Creative Commons licences set reuse terms. | Gold and hybrid ; Green ; Diamond ; UKRI and REF ; Licences and tools

## Preregistration and registered reports
LV: Postgraduate · Core
S: Preregistration and registered reports commit researchers to their plans before data are collected. This lesson explains how they work and why they improve the credibility of research.
O: Describe preregistration and registered reports
O: Explain how they reduce bias in research
O: Prepare a preregistration for a study
H: Preregistration
- Recording hypotheses, design and **analysis plans** in a time-stamped public registry before data collection or analysis.
- Platforms include the **Open Science Framework (OSF)** and AsPredicted.
- Clinical trials must be registered in registries such as **ISRCTN** or ClinicalTrials.gov.
- Deviations from the plan are allowed but must be **reported transparently**.
H: Registered reports
- A journal format in which the **introduction and methods** are peer reviewed before data collection.
- Studies that pass **Stage 1** review receive **in-principle acceptance**.
- After data collection, the **Stage 2** paper is published regardless of results, if the protocol was followed.
P: These approaches reduce **p-hacking**, **HARKing** and **publication bias** by separating confirmatory from exploratory analysis and focusing review on the question and methods rather than results. Preregistration is also useful in qualitative and secondary data research, in adapted forms. Critics note it can be time-consuming and less suited to exploratory research, but transparent reporting of deviations addresses many concerns.
X: A registered report.
> A team submits a Stage 1 registered report to a psychology journal.
> Reviewers suggest a larger sample and a clearer primary outcome.
> After revisions, the journal grants in-principle acceptance.
> The study finds no effect, and the Stage 2 paper is published.
K: Preregistration records hypotheses and analysis plans before data collection; registered reports review methods before results and guarantee publication if followed, reducing p-hacking, HARKing and publication bias.
!: Thinking preregistration forbids any change. Changes are allowed but must be reported openly.
EV: established | Registered reports have been shown to publish a higher proportion of null results than traditional articles.
T: Preregistration | Recording a study plan in a public registry before data collection or analysis
T: Registered report | A publication format in which methods are peer reviewed before results are known
T: In-principle acceptance | A journal's commitment to publish a study if the approved protocol is followed
SUM: Commit to plans in advance.
SUM: Review methods, not results.
SUM: Report deviations openly.
SRC: Nosek BA et al., "The preregistration revolution", Proceedings of the National Academy of Sciences 115(11), 2600–2606 | primary | 2018
SRC: Chambers CD and Tzavella L, "The past, present and future of Registered Reports", Nature Human Behaviour 6, 29–42 | primary | 2022
Q: What is in-principle acceptance? | A journal's commitment to publish if the approved protocol is followed.
Q: Which platform is commonly used for preregistration? | The Open Science Framework (OSF).
M1#research-u09-09-q1@1: What is recorded in a preregistration? | Hypotheses, design and analysis plans | Final results and conclusions | The author's CV | Reviewer comments | The journal's impact factor | Preregistration fixes plans before data are seen.
M2#research-u09-09-q2@2: How do registered reports reduce publication bias? | Publication is decided before results are known | They only publish significant results | They avoid peer review | They hide the methods | They publish only positive findings | Acceptance depends on methods, not results.
M3#research-u09-09-q3@3: A researcher deviates from her preregistered analysis plan. What should she do? | Report the deviation and the reasons transparently | Hide the change and report the new analysis alone | Delete the preregistration from the registry | Present the new analysis as if it had been planned | Abandon the study and start again from scratch | Transparency about deviations preserves credibility.
SEQ1#research-u09-09-q4@1: Order the stages of a registered report. | Submit introduction and methods ; Stage 1 peer review ; In-principle acceptance ; Collect data and publish Stage 2 | Methods are reviewed before results.
SA2#research-u09-09-q5@1,3: Explain preregistration and registered reports and how they improve research. | Preregistration records hypotheses, design and analysis plans in a time-stamped registry such as the OSF before data collection or analysis; clinical trials must be registered. Registered reports have introductions and methods peer reviewed at Stage 1, with in-principle acceptance, and the Stage 2 paper is published regardless of results. They reduce p-hacking, HARKing and publication bias by separating confirmatory from exploratory analysis. Deviations are allowed if reported transparently. | Preregistration ; Registered reports ; Reducing bias ; Deviations ; Limitations

## Reproducibility and the replication crisis
LV: Postgraduate · Core
S: Many published findings have failed to replicate. This lesson explains the replication crisis, its causes and the reforms researchers have adopted.
O: Distinguish reproducibility and replicability
O: Explain the causes of the replication crisis
O: Describe reforms that improve the reliability of research
H: Key terms and evidence
- **Reproducibility**: obtaining the same results from the same data and analysis.
- **Replicability**: obtaining consistent results from new data using the same methods.
- The **Open Science Collaboration** (2015) replicated 100 psychology studies; only about 36% gave significant results.
- Concerns have arisen in many fields, including medicine, economics and biology.
H: Causes
- **Small samples** and low statistical power.
- **Questionable research practices**, such as p-hacking.
- **Publication bias** towards positive results.
- Incentives that reward novelty over rigour.
- Incomplete reporting of methods and data.
P: Reforms include preregistration, registered reports, larger and multi-site studies, open data and code, better statistical training, reporting guidelines such as CONSORT, and valuing replication studies. The **UK Reproducibility Network (UKRN)** coordinates efforts across UK institutions. Failure to replicate does not always mean the original was wrong; differences in context and methods matter, but cumulative evidence from replications shows which findings are robust.
X: A replication attempt.
> A team tries to replicate a famous study showing a large effect of a brief intervention.
> They use a sample five times larger and a preregistered analysis.
> They find a much smaller effect.
> The field revises its view of the intervention's importance.
K: Reproducibility uses the same data; replicability uses new data; many findings have failed to replicate due to small samples, questionable practices, publication bias and incentives, and reforms such as preregistration and open data improve reliability.
!: Assuming a single significant study proves an effect. Replication and cumulative evidence are needed.
EV: established | Large replication projects have shown that many published findings do not replicate at expected rates.
T: Reproducibility | Obtaining the same results using the same data and analysis
T: Replicability | Obtaining consistent results with new data using the same methods
T: Statistical power | The probability of detecting a true effect of a given size
SUM: Many findings fail to replicate.
SUM: Small samples and bias are causes.
SUM: Open practices improve reliability.
SRC: Open Science Collaboration, "Estimating the reproducibility of psychological science", Science 349(6251), aac4716 | primary | 2015
SRC: Munafò MR et al., "A manifesto for reproducible science", Nature Human Behaviour 1, 0021 | primary | 2017
Q: What is the difference between reproducibility and replicability? | Reproducibility uses the same data; replicability uses new data.
Q: What is the UK Reproducibility Network? | A network coordinating efforts to improve reproducibility across UK institutions.
M1#research-u09-10-q1@1: What does replicability mean? | Getting consistent results with new data and the same methods | Getting the same results from the same data and the same code | Copying another researcher's paper and publishing it again | Publishing the same paper twice in two different journals | Reusing old results in a new paper without new analysis | Replication collects new data using the same methods to test a finding.
M2#research-u09-10-q2@2: Which is a cause of the replication crisis? | Small samples with low statistical power | Very large preregistered studies | Open sharing of data | Reporting all results | Registered reports | Underpowered studies produce unreliable findings.
M3#research-u09-10-q3@3: Which reform improves the reliability of research? | Preregistration and open data | Publishing only positive results | Using smaller samples | Hiding analysis code | Avoiding replication studies | Open practices reduce bias and allow checking.
NUM1#research-u09-10-q4@1: In the 2015 Open Science Collaboration project, about what percentage of 100 replications gave significant results? | 36 | 2 | % | About 36% of the replications gave statistically significant results.
SA2#research-u09-10-q5@1,3: Explain the replication crisis and how research practice is responding. | Reproducibility means getting the same results from the same data, and replicability means consistent results from new data. Large projects, such as the 2015 Open Science Collaboration, found many findings did not replicate. Causes include small samples, questionable research practices, publication bias, incentives for novelty and poor reporting. Reforms include preregistration, registered reports, larger multi-site studies, open data and code, reporting guidelines, statistical training and valuing replications, coordinated in the UK by UKRN. | Definitions ; Evidence ; Causes ; Reforms ; UKRN

## Open data and open code
LV: Postgraduate · Core
S: Sharing data and code allows others to check, reproduce and build on research. This lesson explains what open data and code involve and how to share them well.
O: Explain the benefits of open data and open code
O: Describe good practice in preparing code for sharing
O: Identify limits on openness and how to handle them
H: Benefits
- Others can **check** and **reproduce** analyses.
- Errors are more likely to be found and corrected.
- Data and code can be **reused**, saving effort.
- Many journals and funders require or encourage sharing.
- Shared outputs can be cited, increasing credit.
H: Sharing code well
- Write clear, **commented** code with a README.
- Record software **versions** and packages.
- Use **relative file paths** and scripts that run from start to finish.
- Share through **GitHub** or GitLab and archive a version in **Zenodo** for a DOI.
- Apply an open **licence**, such as MIT or GPL.
P: Openness has limits. Personal or sensitive data may need anonymisation or controlled access, and commercial or legal restrictions may apply. Code that uses restricted data can still be shared with synthetic or example data. Sharing imperfect code is better than not sharing: it shows how results were produced. Researchers should plan for sharing from the start, which makes code cleaner and analyses easier to repeat.
X: Sharing analysis code.
> A student analyses survey data in R.
> She organises scripts with comments, records package versions and writes a README.
> She uploads the code to GitHub and archives a release in Zenodo with a DOI.
> Her thesis cites the code, and an examiner reproduces a key table.
K: Open data and code allow checking, reproduction and reuse; share code with comments, READMEs, version records and licences through GitHub and Zenodo, and handle sensitive data with anonymisation, controlled access or synthetic examples.
!: Withholding code because it is not perfect. Imperfect but shared code is more useful than none.
EV: established | Sharing data and code is widely recommended to improve reproducibility and is increasingly required by journals.
T: Open code | Analysis or software code shared publicly for others to use and check
T: Software licence | Terms setting out how code can be used and shared
T: Synthetic data | Artificial data that mimic real data without revealing individuals
SUM: Share to check and reuse.
SUM: Comment, document, license.
SUM: Handle sensitive data carefully.
SRC: Wilson G et al., "Good enough practices in scientific computing", PLOS Computational Biology 13(6), e1005510 | primary | 2017
SRC: The Turing Way Community, The Turing Way: A handbook for reproducible, ethical and collaborative research | guidance | 2022 | https://the-turing-way.netlify.app/
Q: Why should software versions be recorded when sharing code? | Different versions can give different results.
Q: How can code be shared when the data are confidential? | With synthetic or example data in place of the real data.
M1#research-u09-11-q1@1: Which is a benefit of open code? | Others can reproduce and check analyses | It hides how results were produced | It prevents reuse | It removes the need for documentation | It guarantees no errors | Open code lets others reproduce and check exactly how results were produced.
M2#research-u09-11-q2@2: Which practice makes shared code easier to use? | Writing comments and a README | Using absolute paths to your own laptop | Leaving out package versions | Using unlabelled variables | Sharing only screenshots of code | Comments and a README explain the code so others can run and understand it.
M3#research-u09-11-q3@3: How can a researcher share code for an analysis of confidential health data? | Share the code with synthetic data | Share the full identifiable dataset | Refuse to share anything | Post the data on social media | Email the data to anyone | Synthetic data let others run the code safely.
TF1#research-u09-11-q4@2: Archiving a code release in Zenodo can give it a DOI. | true | Zenodo assigns DOIs to archived software releases, making them citable.
SA2#research-u09-11-q5@1,3: Explain the benefits of open data and code and how to share them responsibly. | Open data and code allow others to check and reproduce analyses, find errors, reuse materials and cite outputs, and are increasingly required. Good code sharing includes comments, a README, recorded software versions, relative paths and complete scripts, shared through GitHub or GitLab and archived in Zenodo with a DOI and an open licence. Sensitive data may need anonymisation, controlled access or synthetic examples. Planning for sharing from the start improves quality. | Benefits ; Code practices ; Platforms and licences ; Limits ; Planning

## Reproducible workflows
LV: Postgraduate · Core
S: A reproducible workflow lets you or others regenerate results from raw data. This lesson explains the tools and habits that make analysis reproducible.
O: Describe the features of a reproducible workflow
O: Use scripts, literate programming and environment management
O: Evaluate trade-offs in building reproducible workflows
H: Features
- **Raw data** kept unchanged; all processing done by **scripts**.
- Analysis steps run in a clear order, ideally with one command.
- **Version control** records changes.
- Software environments are recorded or managed.
- Outputs such as tables and figures are generated automatically.
H: Tools
- **Scripted analysis** in R, Python or Stata rather than manual point-and-click steps.
- **Literate programming**: R Markdown, Quarto or Jupyter notebooks combine code, results and text.
- **Environment management**: renv in R, conda or virtual environments in Python, or containers such as Docker.
- **Workflow tools**, such as Make or targets, automate pipelines.
P: Reproducible workflows take effort to set up but save time when data change, reviewers request reanalysis or examiners ask questions. Even partial steps help: scripting cleaning steps, using version control and recording package versions make a big difference. Researchers using qualitative software or manual coding can still document decisions in logs and codebooks. Workflow design should match the project's scale and needs.
X: Updating a result.
> A reviewer asks a researcher to exclude a subgroup and rerun all analyses.
> Her workflow uses scripts and a Quarto document.
> She changes one line, reruns the pipeline and all tables and figures update.
> A task that might have taken days takes an hour.
K: Reproducible workflows keep raw data unchanged, use scripts for all processing, version control, environment management and automatic outputs, with tools such as R Markdown, Quarto, Jupyter, renv, conda and Docker.
!: Making manual edits to data or tables without recording them. These cannot be reproduced or checked.
EV: established | Scripted analysis, version control and environment management are recommended practices for reproducible research.
T: Literate programming | Combining code, output and narrative text in one document
T: Environment management | Recording or controlling software versions used in an analysis
T: Pipeline | A sequence of automated analysis steps
SUM: Script everything.
SUM: Record environments.
SUM: Automate outputs.
SRC: Sandve GK et al., "Ten simple rules for reproducible computational research", PLOS Computational Biology 9(10), e1003285 | primary | 2013
SRC: The Turing Way Community, The Turing Way: A handbook for reproducible, ethical and collaborative research | guidance | 2022 | https://the-turing-way.netlify.app/
Q: What is literate programming? | Combining code, output and narrative text in one document.
Q: Why use environment management tools? | To record or control software versions so analyses can be rerun.
M1#research-u09-12-q1@1: Which is a feature of a reproducible workflow? | All processing is done by scripts | Data are edited by hand without records | Results are typed into tables manually | Raw data are overwritten | Software versions are not recorded | Scripts make every processing step repeatable and open to checking.
M2#research-u09-12-q2@2: Which tool combines code, results and text in one document? | Quarto | A paper notebook | An email | A spreadsheet chart alone | A slide deck | Quarto and R Markdown support literate programming.
M3#research-u09-12-q3@3: Why are reproducible workflows worth the effort? | They make reanalysis fast and reliable | They remove the need for data | They prevent peer review | They make analysis impossible to check | They guarantee significant results | Automated pipelines save time when changes are needed.
MATCH1#research-u09-12-q4@2: Match each tool to its purpose. | renv = R package versions ; Docker = Containerised environment ; Jupyter = Notebook of code and text ; Git = Version control | Tools support different parts of reproducibility.
SA2#research-u09-12-q5@1,3: Describe how to build a reproducible analysis workflow. | Keep raw data unchanged and do all processing with scripts in R, Python or similar, run in a clear order. Use version control such as Git, manage environments with tools such as renv, conda or Docker, and generate tables and figures automatically. Literate programming with Quarto, R Markdown or Jupyter combines code, results and text. Workflow tools can automate pipelines. Even partial steps help, and documentation logs support qualitative work. | Raw data and scripts ; Version control ; Environments ; Literate programming ; Automation

## Persistent identifiers: ORCID and DOIs
LV: Postgraduate · Foundation
S: Persistent identifiers give researchers and outputs permanent, unique references. This lesson explains ORCID iDs, DOIs and how they support credit and discovery.
O: Explain what persistent identifiers are and why they matter
O: Describe ORCID iDs and how to use them
O: Explain DOIs and how they are assigned to outputs
H: ORCID
- An **ORCID iD** is a free, unique 16-digit identifier for a researcher.
- It distinguishes researchers with similar names and stays the same across name changes and jobs.
- Researchers link publications, grants and data to their ORCID record.
- Many funders, including UKRI, and publishers require ORCID iDs.
H: DOIs
- A **digital object identifier (DOI)** is a permanent identifier for a digital object, such as an article, dataset or software release.
- DOIs resolve to the object's current location, even if the website changes.
- Assigned by publishers and repositories through registration agencies such as **Crossref** and **DataCite**.
P: Persistent identifiers help credit flow accurately to researchers and help others find and cite outputs. Other identifiers include **ROR** IDs for research organisations and **RAiD** for projects. Researchers should register for an ORCID early, use it whenever submitting work and set it to update automatically from Crossref and DataCite.
X: Using ORCID.
> A doctoral student with a common surname registers for an ORCID iD.
> She links it to her university account and adds it to her first paper submission.
> When the paper is published, Crossref automatically adds it to her ORCID record.
> Funders and employers can see her outputs accurately.
K: Persistent identifiers give permanent references: ORCID iDs identify researchers and DOIs identify outputs such as articles, datasets and software, supporting credit, discovery and citation.
!: Delaying ORCID registration. Early registration helps link all outputs from the start of a career.
EV: established | ORCID and DOIs are widely used persistent identifiers in research.
T: ORCID iD | A unique, persistent identifier for a researcher
T: DOI | A digital object identifier giving a permanent link to a digital object
T: DataCite | A registration agency assigning DOIs to research data and other outputs
SUM: ORCID identifies people.
SUM: DOIs identify outputs.
SUM: Register early.
SRC: ORCID, About ORCID | guidance | 2024 | https://info.orcid.org/what-is-orcid/
SRC: DataCite, What is a DOI? | guidance | 2024 | https://datacite.org/
Q: How many digits are in an ORCID iD? | 16.
Q: What does a DOI do? | Gives a permanent link to a digital object, even if its web address changes.
M1#research-u09-13-q1@1: Why are persistent identifiers useful? | They give permanent, unique references for people and outputs | They make research files smaller and quicker to download | They replace the need for peer review of publications | They encrypt research data so only the owner can open it | They count citations automatically and nothing else | Persistent identifiers support credit and discovery.
M2#research-u09-13-q2@2: What does an ORCID iD identify? | An individual researcher | A journal article | A dataset | A university building | A software licence | ORCID iDs identify individual researchers, while DOIs identify outputs.
M3#research-u09-13-q3@3: Which organisation assigns DOIs to many research datasets? | DataCite | ORCID | UKRI | The Research Excellence Framework | The British Library catalogue | DataCite registers DOIs for data and other outputs.
NUM1#research-u09-13-q4@2: How many digits does an ORCID iD contain? | 16 | 0 | digits | ORCID iDs are 16-digit identifiers, displayed in four groups of four.
SA2#research-u09-13-q5@1,3: Explain ORCID iDs and DOIs and why researchers should use them. | Persistent identifiers give permanent, unique references. An ORCID iD is a free 16-digit identifier that distinguishes researchers, stays the same across name changes and jobs, and links publications, grants and data; many funders and publishers require it. A DOI gives a permanent link to an article, dataset or software release, assigned through agencies such as Crossref and DataCite. Together they support accurate credit, discovery and citation, so researchers should register early. | Persistent identifiers ; ORCID ; DOIs ; Agencies ; Credit and discovery

## Copyright and licensing
LV: Postgraduate · Core
S: Copyright and licences determine how research materials can be used and shared. This lesson explains copyright basics, exceptions for research and how to license your own outputs.
O: Explain copyright in research outputs and materials
O: Describe exceptions that allow use of copyright material in research
O: Choose appropriate licences for publications, data and code
H: Copyright basics
- Copyright protects original works such as text, images, music and software automatically on creation.
- In UK law, copyright usually lasts for the author's life plus **70 years** for literary works.
- For employees, the **employer** may own copyright; university policies vary, and students usually own their thesis.
- Publishing agreements may transfer copyright or grant a licence to the publisher.
H: Exceptions and licences
- UK exceptions include **fair dealing** for non-commercial research and private study, **criticism and review** and **quotation**.
- Using third-party images in a thesis or publication may need **permission**.
- **Creative Commons** licences (CC BY, CC BY-NC, CC0) set reuse terms for publications and data.
- Software uses licences such as **MIT**, **Apache** or **GPL**.
P: Researchers should keep records of permissions and acknowledge sources. When depositing a thesis in a repository, third-party material without permission may need to be removed or replaced. Choosing a licence for your own work makes reuse clear; CC BY is common for publications and CC0 or CC BY for data. The **Copyright, Designs and Patents Act 1988** is the main UK law, and libraries often provide copyright advice.
X: Images in a thesis.
> A student wants to include a published figure in her thesis.
> Fair dealing for criticism and review may cover her use in the examined thesis.
> For the open repository version, she seeks permission from the publisher.
> When permission is refused, she redraws a simplified version and cites the source.
K: Copyright protects original works automatically, often for life plus 70 years; UK exceptions such as fair dealing for research, criticism and quotation allow some uses, and Creative Commons and software licences set reuse terms.
!: Assuming anything online can be reused freely. Most online material is copyright protected.
EV: established | The Copyright, Designs and Patents Act 1988 governs copyright and its exceptions in the UK.
T: Copyright | A legal right protecting original works from unauthorised copying
T: Fair dealing | Exceptions allowing limited use of copyright material for purposes such as research and review
T: Creative Commons | A set of licences allowing creators to grant reuse permissions
SUM: Copyright is automatic.
SUM: Exceptions are limited.
SUM: License your own outputs.
SRC: Copyright, Designs and Patents Act 1988 | legislation | 1988 | https://www.legislation.gov.uk/ukpga/1988/48/contents
SRC: Intellectual Property Office, Exceptions to copyright | guidance | 2024 | https://www.gov.uk/guidance/exceptions-to-copyright
Q: How long does UK copyright usually last for literary works? | The author's life plus 70 years.
Q: What is fair dealing? | Exceptions allowing limited use of copyright material for purposes such as non-commercial research and review.
M1#research-u09-14-q1@1: When does copyright arise in the UK? | Automatically when an original work is created | Only after registration with the government | Only after publication in a journal | Only when a fee is paid | Only for printed books | Copyright arises automatically on creation, with no registration needed in the UK.
M2#research-u09-14-q2@2: Which UK exception may allow a short quotation in a thesis? | Fair dealing for quotation or criticism and review | Unlimited free use of all copyright material in theses | The open access exception for university repositories | The plagiarism exception for properly cited work | The data protection exception for research use | Fair dealing permits limited, acknowledged use.
M3#research-u09-14-q3@3: Which licence is common for open access publications? | CC BY | All rights reserved | No licence at all | A confidentiality agreement | A non-disclosure licence | CC BY allows anyone to reuse the work as long as the author is credited.
MATCH1#research-u09-14-q4@3: Match each licence to its use. | CC BY = Publications with attribution ; CC0 = Data with no restrictions ; MIT = Permissive software ; GPL = Copyleft software | Different licences suit different outputs.
SA2#research-u09-14-q5@1,3: Explain how copyright affects research and how researchers should license their outputs. | Copyright protects original works automatically, usually for the author's life plus 70 years, under the Copyright, Designs and Patents Act 1988; employers or publishers may own or be licensed rights. UK exceptions such as fair dealing for non-commercial research, criticism and review and quotation allow limited use, but third-party material in published or open theses may need permission. Researchers keep permission records and license their outputs, using Creative Commons for publications and data and MIT, Apache or GPL for software. | Copyright basics ; Ownership ; Exceptions ; Permissions ; Licensing outputs
`;
