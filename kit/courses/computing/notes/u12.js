// TechGradify Security, AI and Society (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Malware
LV: GCSE · Foundation
S: Malware is software written to harm a computer system, steal data or take control of a device without the owner's consent. Knowing how the main types spread and what they do is the first step in defending against them.
O: Describe the main types of malware: viruses, worms, trojans, ransomware and spyware
O: Explain how malware spreads and the damage it can cause
O: Evaluate measures that prevent malware infection or limit its effects
H: Types of malware
P: **Malware** (malicious software) is any program designed to damage, disrupt or gain unauthorised access to a system. The types are defined by how they spread and what they do, and one real-world program often combines several.
- A **virus** attaches itself to a host file or program and runs when the host is opened; it copies itself into other files, so it needs a user action to spread.
- A **worm** is self-replicating and spreads across networks on its own, usually by exploiting a weakness in software that hasn't been patched.
- A **trojan** pretends to be useful software, such as a free game or a fake update, so the user installs it willingly; it often opens a **backdoor** for remote control.
- **Ransomware** encrypts the victim's files and demands payment, usually in cryptocurrency, for the key.
- **Spyware** secretly gathers information; a **keylogger** records keystrokes to capture passwords. **Adware** floods the user with unwanted adverts.
P: The malicious code that a piece of malware runs is called its **payload**. Payloads include deleting or encrypting files, stealing data, sending spam or joining the device to a **botnet**: a network of infected machines controlled remotely by an attacker.
X: Analyse how the WannaCry ransomware affected the NHS in May 2017.
> How it spread: WannaCry behaved as a worm, moving between Windows computers through a flaw in a file-sharing service, with no user needing to click anything.
> Why it succeeded: Microsoft had released a patch for the flaw two months earlier, but many affected machines hadn't installed it.
> What it did: the payload encrypted files and displayed a ransom demand, so staff couldn't use their computers.
> The impact: the National Audit Office reported that thousands of appointments and operations were cancelled across England. Prompt patching and tested backups would have limited the damage.
K: Malware types are distinguished by how they spread (a virus needs a host file and a user action, a worm spreads by itself, a trojan tricks the user) and by their payload (ransomware encrypts, spyware spies).
H: Preventing and limiting infection
- **Anti-malware software** compares files against **signatures** of known malware and uses **heuristics** to spot suspicious behaviour; it must be updated often.
- **Patching** operating systems and applications closes the flaws that worms exploit.
- **Backups** kept offline or separate from the network let files be restored after ransomware without paying.
- **User training**, **least privilege** (accounts with only the rights they need) and only installing software from trusted sources reduce the chance of a trojan running.
!: Thinking anti-malware software alone makes a computer safe. Signature scanning can't recognise brand-new malware, so patching, backups and careful users are all needed as well.
EV: established | WannaCry (2017) spread as a worm through computers that hadn't applied an available security update; the National Audit Office found that NHS trusts were affected largely because of unpatched or unsupported Windows systems.
EV: established | Signature-based detection only recognises malware that has already been analysed, so behaviour-based (heuristic) detection is used alongside it.
T: Malware | Software designed to damage, disrupt or gain unauthorised access to a computer system
T: Worm | Malware that copies itself across a network without needing a host file or a user action
T: Ransomware | Malware that encrypts a victim's files and demands payment for the decryption key
SUM: Viruses spread in host files when opened, worms spread across networks on their own, and trojans trick users into installing them.
SUM: Patching, up-to-date anti-malware, offline backups, least privilege and user training together reduce the risk and impact of malware.
SRC: National Audit Office, Investigation: WannaCry cyber attack and the NHS | primary | 2017 | https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/
SRC: OCR, GCSE Computer Science J277 specification, section 1.4.1 "Threats to computer systems and networks" | standard | 2020
Q: What is the difference between a virus and a worm? | A virus attaches to a host file and needs a user to run it; a worm spreads across networks by itself.
Q: Why do offline backups protect against ransomware? | Files can be restored from a copy the malware couldn't reach, so there is no need to pay for a key.
M1#computing-u12-01-q1@1: What makes a piece of malware a trojan? | It disguises itself as legitimate software so the user installs it | It spreads between networked computers without any user action | It encrypts the user's files and then demands a payment | It attaches its code to existing documents and spreads when they open | A trojan relies on deception. Spreading alone is a worm; encrypting for payment is ransomware; attaching to files is a virus.
M2#computing-u12-01-q2@2: An attacker's program records every key pressed on a victim's laptop and sends the text to the attacker. What type of malware is this? | Spyware, specifically a keylogger | Ransomware, which encrypts files | A worm spreading by itself | Adware showing pop-up adverts | It secretly gathers information, and recording keystrokes to capture passwords is what a keylogger does.
TF1#computing-u12-01-q3@2: Anti-malware software that relies only on signatures can detect brand-new malware that has never been analysed. | false | A signature is created from a sample that has already been studied, so new malware is missed until heuristics or an update catch it.
M3#computing-u12-01-q4@3: After a ransomware attack, which measure would best let an organisation recover without paying the ransom? | Restoring files from recent backups kept off the main network | Running an anti-malware scan to decrypt the files | Resetting every user's password so the key stops working | Reinstalling the operating system over the encrypted files | Scanning can remove the malware but not undo strong encryption, and passwords aren't the key. Only clean, separate backups bring the files back.
SA3#computing-u12-01-q5@2,3: A school has been hit by a worm that encrypted files on many of its computers. Explain how this kind of malware spreads and evaluate the measures the school should take to stop it happening again. | A worm spreads across the network by itself, exploiting a vulnerability in software that hasn't been patched, so one infected machine can quickly infect many others without anyone clicking anything; this payload then encrypted files, as ransomware does. The school should install security updates promptly, since that removes the flaw the worm uses; keep backups offline or separate from the network and test restoring them, so files can be recovered without paying; run anti-malware that updates automatically, while recognising that signatures miss new malware; and segment the network and give accounts least privilege to limit spread. Patching and backups matter most because they tackle the cause and the impact. | Worm self-replicates across the network ; Exploits unpatched vulnerability ; Patching as a measure with reason ; Offline backups as a measure with reason ; Reaches a justified judgement on priorities

## Social engineering and phishing
LV: GCSE · Foundation
S: Social engineering attacks people rather than technology, persuading them to hand over information, money or access. Phishing is the most common form, and because it targets human trust, training and good procedures are as important as software.
O: Describe social engineering techniques, including phishing, pretexting, baiting and shoulder surfing
O: Identify the warning signs of a phishing message
O: Explain how individuals and organisations can reduce the risk of social engineering
H: Attacking people
P: **Social engineering** means manipulating people into breaking normal security practice. Attackers exploit trust, fear, urgency, curiosity and helpfulness: it is usually easier to trick someone into giving a password than to break the encryption protecting it.
- **Phishing**: messages that pretend to come from a trusted organisation, such as a bank or delivery company, to make the victim click a link, open an attachment or type their details into a fake website.
- **Spear phishing** targets a named person using personal details; **whaling** targets senior managers. **Smishing** uses text messages and **vishing** uses phone calls.
- **Pretexting**: inventing a believable story, such as posing as IT support, to get information.
- **Baiting**: leaving an infected USB stick or offering a free download so curiosity does the work.
- **Shoulder surfing**: watching someone type a PIN or password. **Tailgating**: following an authorised person through a secure door.
X: Examine a suspicious email that says: "Your account will be closed in 24 hours. Click here to confirm your details."
> The sender's display name says the bank, but the actual address is from an unrelated domain.
> It creates urgency and fear ("closed in 24 hours") to stop the reader thinking carefully.
> Hovering over the link shows a web address that isn't the bank's real domain.
> It uses a generic greeting rather than the customer's name, and asks for details a real bank never requests by email.
> Conclusion: it is phishing. Don't click; report it (in the UK, forward it to the NCSC's reporting service) and contact the bank using a number you already know.
K: Phishing works by creating trust and urgency; check the real sender and link destination, never give credentials in response to an unexpected message, and verify requests through a separate, known channel.
H: Defences
- **Training** staff to recognise warning signs, with practice phishing exercises and a no-blame culture so mistakes are reported quickly.
- **Procedures**: confirm any request to change bank details or make an urgent payment by calling a known number.
- **Technical controls**: email filtering, blocking known malicious websites and **multi-factor authentication**, so a stolen password alone isn't enough.
- **Physical security**: privacy screens, challenging visitors and badge-controlled doors defeat shoulder surfing and tailgating.
!: Thinking a padlock icon or "https" proves a website is genuine. It only shows the connection is encrypted; criminals can easily get certificates for fake sites.
EV: established | The UK government's Cyber Security Breaches Survey 2024 found phishing was by far the most common type of breach or attack identified by businesses and charities.
EV: established | Multi-factor authentication greatly reduces the harm of stolen passwords, because the attacker also needs the second factor.
T: Social engineering | Manipulating people into revealing information or giving access, rather than attacking technology
T: Phishing | Fraudulent messages that pretend to come from a trusted source to steal details or install malware
T: Pretexting | Using an invented scenario to persuade a victim to give information
SUM: Social engineering exploits trust, urgency and curiosity; phishing, pretexting, baiting and shoulder surfing are common forms.
SUM: Training, verification procedures, email filtering and multi-factor authentication reduce the risk.
SRC: Department for Science, Innovation and Technology, Cyber Security Breaches Survey 2024 | primary | 2024 | https://www.gov.uk/government/statistics/cyber-security-breaches-survey-2024
SRC: National Cyber Security Centre, "Phishing attacks: defending your organisation" | guidance | 2018 | https://www.ncsc.gov.uk/guidance/phishing
Q: What is spear phishing? | Phishing aimed at a specific person, using personal details to make the message convincing.
Q: Why do phishing messages often create a sense of urgency? | To pressure the victim into acting before they think carefully or check the request.
M1#computing-u12-02-q1@1: Someone watches over a person's shoulder as they type a PIN at a cash machine. What is this called? | Shoulder surfing | Pretexting | Dumpster diving | Tailgating | Observing someone enter details directly is shoulder surfing; the others use a story, a lure or text messages.
M2#computing-u12-02-q2@2: Which feature of an email is the strongest sign that it is a phishing attempt? | A link whose real destination is a different domain from the claimed sender | It is sent to a work address during normal working hours | The message uses the organisation's official logo and colours | It contains a padlock symbol in the email's footer | Logos and padlocks are easily copied; a mismatched link destination shows the message is trying to send you somewhere else.
TF1#computing-u12-02-q3@1: A website showing a padlock and "https" in the address bar is guaranteed to be genuine. | false | The padlock only means the connection is encrypted. Fake sites can obtain certificates too.
M3#computing-u12-02-q4@3: A finance officer receives an email, apparently from the head teacher, asking for an urgent payment to a new supplier. What is the best response? | Phone the head teacher on a known number to confirm before paying | Reply to the email asking the sender to confirm the request | Pay quickly, because the request comes from a senior manager | Forward the email to colleagues to see whether it looks real | Replying reaches the attacker, who will confirm it. Verifying through a separate, known channel defeats impersonation.
SA3#computing-u12-02-q5@2,3: A company has suffered several phishing incidents. Explain why phishing is successful and evaluate measures the company could use to reduce it. | Phishing succeeds because it targets people: messages imitate trusted organisations and use urgency, fear or curiosity so the victim acts without checking, and one click is enough. Training helps staff spot mismatched senders and links, but people still make mistakes when busy, so a no-blame reporting culture matters. Email filtering blocks many messages but not all. Multi-factor authentication means a stolen password alone can't be used, which limits the damage when training fails. Payment verification procedures stop fraud based on impersonation. The best approach combines these, since no single measure is enough. | Explains exploitation of trust or urgency ; Evaluates training with a limitation ; Evaluates a technical control ; Explains multi-factor authentication limits damage ; Concludes that layered measures are needed

## Network attacks: denial of service and SQL injection
LV: GCSE · Application
S: Some attacks target the network services themselves. A denial of service attack overwhelms a server so genuine users can't reach it, and SQL injection tricks a database into running commands it was never meant to run. Both have well-understood defences.
O: Explain how a denial of service and a distributed denial of service attack work
O: Explain why building SQL queries by joining strings is vulnerable to SQL injection
O: Apply defences, including parameterised queries, input validation and traffic filtering
H: Denial of service
P: A **denial of service (DoS)** attack floods a server or network with so much traffic or so many requests that it runs out of bandwidth, memory or processing power, and genuine users can't be served. Data is usually not stolen; the aim is disruption, sometimes to extort money or as a distraction.
P: A **distributed denial of service (DDoS)** attack sends the traffic from thousands of devices at once, usually a **botnet** of computers and poorly secured Internet of Things devices infected with malware. Because the requests come from so many addresses, blocking one address doesn't stop it.
- Defences: firewalls and filtering that drop suspicious traffic, **rate limiting** (capping the requests from any one source), spare capacity, and specialist DDoS protection services that absorb and filter traffic before it arrives.
- Securing devices, by changing default passwords and patching, stops them being recruited into botnets.
H: SQL injection
P: Many websites send user input to a database in an SQL query. If the program builds the query by joining strings, the input becomes part of the SQL code itself. A user who types a quotation mark can end the string early, and anything after it is read by the database as SQL. This is **SQL injection**: it can reveal, change or delete data, or bypass a login.
X: A login page builds its query as query = "SELECT id FROM users WHERE username = '" + name + "'". Show why this is unsafe and fix it.
> With the input Sam the query is SELECT id FROM users WHERE username = 'Sam', as intended.
> With the input x' OR '1'='1 the quotation marks join up to make WHERE username = 'x' OR '1'='1'.
> Because '1'='1' is always true, every row matches: the input has changed the logic of the query.
> Fix: use a **parameterised query**, cur.execute("SELECT id FROM users WHERE username = ?", (name,)). The SQL and the data are sent separately, so the input is always treated as a value, never as code.
K: SQL injection happens when user input is joined into SQL code; parameterised queries keep code and data separate, so input can never change the query's structure.
H: Further defences
- **Input validation**: check length, type and format (for example, a username may only contain letters and digits), rejecting anything else.
- **Least privilege**: the database account the website uses should only have the permissions it needs, so an attacker can't drop tables.
- **Generic error messages**: don't show database errors to users, because they reveal table and column names.
- Never store passwords in plain text, so even a successful attack reveals only hashes.
!: Thinking input validation alone prevents SQL injection. Validation helps, but parameterised queries are the main defence because they make injected text harmless whatever it contains.
EV: established | OWASP lists injection, including SQL injection, among the most critical web application security risks and recommends parameterised queries as the primary defence.
EV: established | The 2016 Mirai botnet used Internet of Things devices with default passwords to launch some of the largest DDoS attacks recorded at the time.
T: Denial of service | An attack that overwhelms a service so legitimate users can't access it
T: Botnet | A network of malware-infected devices controlled remotely by an attacker
T: SQL injection | An attack where input is crafted so it is executed as part of an SQL query
SUM: A DoS attack floods a service until it can't respond; a DDoS uses a botnet, so it comes from many sources at once.
SUM: SQL injection exploits queries built by joining strings; parameterised queries, validation and least privilege prevent it.
SRC: OWASP Foundation, SQL Injection Prevention Cheat Sheet | guidance | 2024 | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
SRC: Antonakakis M. et al., "Understanding the Mirai botnet", Proceedings of the 26th USENIX Security Symposium, 1093–1110 | primary | 2017
Q: What makes a DDoS attack harder to stop than a DoS attack? | The traffic comes from many devices in a botnet, so blocking one source address doesn't stop it.
Q: How does a parameterised query prevent SQL injection? | It sends the SQL and the user's input separately, so the input is always treated as data, never as code.
M1#computing-u12-03-q1@1: What is the main aim of a denial of service attack? | To stop legitimate users reaching a service | To copy a database's contents to the attacker | To install a keylogger on the server | To guess users' passwords one by one | DoS overwhelms a service so it can't respond; it disrupts rather than steals.
M2#computing-u12-03-q2@2: Why is building an SQL query by joining strings with user input dangerous? | Input containing a quotation mark can change the structure of the query | Joining strings makes queries run too slowly for a login page | The database refuses any query built from more than one string | Joined strings are stored unencrypted in the browser's history | A quote ends the string early and the rest of the input is read as SQL code.
TF1#computing-u12-03-q3@2: Blocking a single IP address is usually enough to stop a distributed denial of service attack. | false | A DDoS comes from thousands of devices with different addresses, so filtering and specialist protection are needed.
M3#computing-u12-03-q4@3: Which change most reliably prevents SQL injection on a login form? | Using parameterised queries for every database call | Hiding the login form behind a CAPTCHA check | Limiting usernames and passwords to 50 characters | Encrypting the connection to the site with HTTPS | HTTPS protects data in transit and CAPTCHAs slow bots, but only parameterised queries stop input being run as SQL. Length limits alone can be bypassed.
SA3#computing-u12-03-q5@2,3: Explain how SQL injection works against a website's search box, and describe how a developer should defend against it. | If the program inserts the search text directly into an SQL string, a user can type a quotation mark to close the string and then add their own SQL, which the database runs; this could reveal other users' data, alter records or delete tables. The main defence is a parameterised query, where the SQL has a placeholder and the input is passed separately, so it can only ever be a value. The developer should also validate input (type, length and allowed characters), give the website's database account least privilege so destructive commands fail, and show generic error messages so database details aren't leaked. | Input joined into SQL string ; Quote ends string so input runs as code ; Gives a consequence ; Parameterised query as main defence ; One further defence explained

## Defences: firewalls, authentication and encryption
LV: GCSE · Application
S: Firewalls control what traffic can enter or leave a network, authentication checks who a user is, and encryption keeps data unreadable to anyone without the key. Together they form the core technical defences of most systems.
O: Explain how a firewall filters network traffic using rules
O: Describe methods of authentication, including strong passwords, hashing and multi-factor authentication
O: Compare symmetric and asymmetric encryption and explain how HTTPS uses both
H: Firewalls
P: A **firewall** sits between a network and the outside world (or on a single computer) and checks each packet against a set of **rules**. A rule can allow or block traffic by source or destination IP address, port number and protocol: for example, allow incoming web traffic on port 443 and block everything else. A **stateful** firewall also tracks connections, so replies to requests made from inside are let back in. Firewalls can be hardware devices or software, and a sensible default is to deny anything not explicitly allowed.
H: Authentication
P: **Authentication** proves a user's identity, using something they know (a password or PIN), something they have (a phone or security key) or something they are (a fingerprint or face). **Multi-factor authentication (MFA)** combines two or more different kinds, so one stolen factor isn't enough.
- Long passwords are hardest to guess; the NCSC suggests three random words combined into a passphrase.
- Systems should store passwords as salted **hashes**, never in plain text. A hash is a one-way function: the stored value can be checked against what is typed but not turned back into the password.
- Locking or slowing down accounts after repeated failed logins defeats automated guessing.
- **Authorisation** is separate: once identified, an account gets only the access levels it needs.
H: Encryption
P: **Encryption** turns plaintext into ciphertext using an algorithm and a **key**. **Symmetric** encryption, such as AES, uses the same key to encrypt and decrypt; it is fast, but the key must somehow be shared secretly. **Asymmetric** (public key) encryption, such as RSA, uses a pair of keys: anything encrypted with the public key can only be decrypted with the matching private key, so the public key can be shared openly. It is much slower.
X: How does HTTPS use both kinds of encryption when you visit a shop's website?
> The server sends its digital certificate, which contains its public key and is signed by a trusted certificate authority, so the browser can check the site's identity.
> Browser and server use asymmetric methods to agree a new secret **session key** without ever sending it in readable form.
> All the page data, including card details, is then encrypted symmetrically with the session key, which is fast.
> Result: the slow asymmetric step solves the key-sharing problem once, and the fast symmetric step protects the bulk of the data.
K: Symmetric encryption is fast but needs a shared secret key; asymmetric encryption solves key distribution with a public and private key pair but is slower, so protocols such as HTTPS use asymmetric methods to agree a symmetric key.
!: Thinking hashing and encryption are the same. Encryption is reversible with the key; a password hash is deliberately one-way, so even the system can't recover the original password.
EV: established | Public key cryptography was first published by Diffie and Hellman in 1976, solving the problem of agreeing a secret key over an insecure channel.
EV: established | NCSC guidance recommends multi-factor authentication and passphrases made of three random words to protect online accounts.
T: Firewall | Hardware or software that allows or blocks network traffic according to a set of rules
T: Multi-factor authentication | Authentication that requires two or more different kinds of evidence of identity
T: Asymmetric encryption | Encryption using a public key to encrypt and a matching private key to decrypt
SUM: Firewalls filter traffic by address, port and protocol, usually denying whatever isn't allowed.
SUM: Strong authentication combines passphrases, salted hashes and MFA; HTTPS uses asymmetric encryption to agree a fast symmetric session key.
SRC: Diffie W. and Hellman M., "New directions in cryptography", IEEE Transactions on Information Theory 22(6), 644–654 | primary | 1976 | https://doi.org/10.1109/TIT.1976.1055638
SRC: National Cyber Security Centre, "Top tips for staying secure online" | guidance | 2023 | https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online
Q: What are the three kinds of authentication factor? | Something you know, something you have and something you are.
Q: Why does HTTPS not use asymmetric encryption for all the data? | Asymmetric encryption is slow, so it is used only to agree a key for fast symmetric encryption.
M1#computing-u12-04-q1@1: What does a firewall do? | Allows or blocks network traffic according to rules | Removes viruses from infected files on a hard disk | Encrypts every file stored on the server | Checks that users have typed a strong password | A firewall filters traffic by address, port and protocol; scanning files is anti-malware's job.
M2#computing-u12-04-q2@2: In asymmetric encryption, Ali wants to send Bea a secret message. Which key should Ali use to encrypt it? | Bea's public key | Bea's private key | Ali's private key | A key both of them chose in advance | Only Bea's private key can decrypt what her public key encrypts, and only she holds it.
TF1#computing-u12-04-q3@3: A well-designed system stores users' passwords encrypted so that administrators can decrypt and read them when needed. | false | Passwords should be stored as salted one-way hashes, so nobody, including administrators, can recover them.
M3#computing-u12-04-q4@3: A bank's users have strong passwords, but some accounts are still taken over after phishing. Which measure best addresses this? | Adding multi-factor authentication to logins | Making users change their password every week | Encrypting the bank's database with AES | Adding a firewall rule to block port 443 | Phished passwords still fail without the second factor. Frequent changes encourage weak passwords, and blocking 443 would stop HTTPS.
SA3#computing-u12-04-q5@2,3: Compare symmetric and asymmetric encryption, and explain why secure websites use both. | Symmetric encryption uses one key for encryption and decryption; it is fast and suits large amounts of data, but both parties must already share the secret key, and sending it safely is the problem. Asymmetric encryption uses a key pair: data encrypted with a public key can only be decrypted with the private key, so the public key can be published, solving key distribution, but it is much slower. In HTTPS the browser checks the server's certificate and asymmetric methods are used to agree a session key; the page data is then encrypted symmetrically with that key, getting the security of the key pair and the speed of symmetric encryption. | Symmetric uses one shared key and is fast ; Key distribution problem ; Asymmetric uses public and private keys ; Asymmetric is slower ; HTTPS uses asymmetric to agree a symmetric session key

## Penetration testing and secure design
LV: GCSE · Evaluation
S: Penetration testing finds weaknesses by attacking a system with the owner's permission, before criminals do. Secure design builds protection in from the start, so there are fewer weaknesses to find. Good organisations do both, and keep doing them.
O: Explain what penetration testing is and why written authorisation and a scope are essential
O: Describe secure design principles, including least privilege, defence in depth and secure defaults
O: Evaluate penetration testing and other measures for keeping a system secure over time
H: Penetration testing
P: A **penetration test** is an authorised, simulated attack on a system to find vulnerabilities, carried out by testers who then report what they found and how to fix it. It differs from an attack only by permission and purpose, so testers need written authorisation and an agreed **scope** (which systems, when and which techniques); without it, the same actions would be offences under the Computer Misuse Act 1990.
- **Black box** (external) testing: the tester starts with no inside knowledge, like an outside attacker.
- **White box** (internal) testing: the tester has system details or an employee's account, simulating a malicious insider or an attacker who has stolen credentials.
- A **vulnerability scan** is an automated check for known weaknesses; a penetration test goes further, with a human trying to combine weaknesses.
- **Responsible disclosure** and bug bounty schemes let outside researchers report flaws privately so they are fixed before being published.
X: Plan an external penetration test of a school's new homework website.
> Agree the scope in writing with the head teacher: the website and its login, but not the school's finance system, tested out of hours.
> The tester checks for common weaknesses, such as SQL injection, weak password rules and software missing updates.
> Findings are ranked by risk: a login form open to SQL injection is critical; a page revealing the web server's version is low.
> The report gives a fix for each finding; once they are applied, the tester retests to confirm they work.
K: A penetration test is lawful only with the owner's written authorisation and an agreed scope; its value comes from the report, the fixes and the retest.
H: Secure by design
- **Least privilege**: users and programs get only the access they need, limiting the damage of any compromise.
- **Defence in depth**: several independent layers (firewall, authentication, encryption, monitoring), so one failure isn't fatal.
- **Secure defaults**: systems ship with strong settings, no default passwords and unused services turned off.
- **Validate all input** and **fail securely**: errors deny access rather than allow it, and reveal no internal details.
- **Keep it simple, patched and logged**: less code has fewer bugs; updates close known holes; logs help detect and investigate attacks.
P: The UK's **Cyber Essentials** scheme sets five basic controls: firewalls, secure configuration, user access control, malware protection and security update management.
!: Thinking a passed penetration test means a system is secure. It shows only what one test found at one time, within its scope; new code, new vulnerabilities and new attack methods appear constantly.
EV: established | Saltzer and Schroeder's 1975 design principles, including least privilege and fail-safe defaults, still underpin secure design guidance today.
EV: established | Cyber Essentials, backed by the UK government and run with the NCSC, certifies that an organisation has five basic technical controls in place.
T: Penetration testing | An authorised simulated attack on a system to find and report vulnerabilities
T: Least privilege | Giving each user or process only the access it needs to do its job
T: Defence in depth | Using several independent layers of security so one failure doesn't expose the system
SUM: Penetration testers attack with permission and a scope, then report risks and fixes and retest.
SUM: Secure design uses least privilege, defence in depth, secure defaults, input validation and patching; testing must be repeated as systems change.
SRC: Saltzer J. H. and Schroeder M. D., "The protection of information in computer systems", Proceedings of the IEEE 63(9), 1278–1308 | primary | 1975 | https://doi.org/10.1109/PROC.1975.9939
SRC: National Cyber Security Centre, "Penetration testing" | guidance | 2017 | https://www.ncsc.gov.uk/guidance/penetration-testing
Q: What separates a penetration test from a criminal attack? | Written authorisation from the system's owner and an agreed scope.
Q: What is defence in depth? | Using several independent layers of security, so if one fails the others still protect the system.
M1#computing-u12-05-q1@1: What is the purpose of a penetration test? | To find vulnerabilities so they can be fixed | To speed up a network by removing unused traffic | To recover files after a ransomware attack | To train staff to spot phishing emails | It is an authorised simulated attack whose findings are reported and fixed.
M2#computing-u12-05-q2@2: A penetration tester is given a normal employee's login before starting. What does this test simulate? | An insider or an attacker with stolen credentials | An outside attacker with no knowledge of the system | A denial of service attack from a botnet | An automated vulnerability scan | Starting with inside access is white box testing, modelling someone already inside.
TF1#computing-u12-05-q3@2: Once a system passes a penetration test, it doesn't need testing again. | false | New code, updates and newly discovered vulnerabilities appear all the time, so testing must be repeated.
M3#computing-u12-05-q4@3: A web app's database account can read, change and delete every table, though the app only reads two of them. Which principle does this break? | Least privilege | Defence in depth | Fail securely | Keep it simple | The account has far more rights than it needs, so any compromise is more damaging.
SA3#computing-u12-05-q5@2,3: A company says it doesn't need a penetration test because it has a firewall and anti-malware software. Evaluate this view. | A firewall and anti-malware are important layers, but they don't find weaknesses such as SQL injection in the company's own website, weak password policies, misconfigured servers or missing patches, which attackers exploit through allowed traffic. A penetration test, carried out with written authorisation and a scope, finds these and gives a prioritised report and fixes. However, a test only covers its scope at one moment, so it should be repeated after changes and combined with secure design (least privilege, secure defaults, patching) and monitoring. The view is mistaken: the tools and the testing complement each other. | Credits firewall and anti-malware ; Gives weaknesses they miss ; Explains what a penetration test provides ; Notes limits of a single test ; Reaches a justified conclusion

## What is artificial intelligence?
LV: GCSE · Foundation
S: Artificial intelligence is the field of building computer systems that perform tasks normally thought to need human intelligence, such as recognising speech, translating text or making decisions. Today's AI is powerful but narrow, and understanding what it is, and isn't, helps us judge its claims.
O: Define artificial intelligence and distinguish narrow AI from general AI
O: Compare rule-based AI with machine learning, using examples
O: Explain the Turing test and the limitations of current AI systems
H: Defining AI
P: **Artificial intelligence (AI)** is the design of computer systems that carry out tasks that would require intelligence if a person did them: recognising objects in images, understanding language, playing games, planning routes and making predictions. The term was coined for a research workshop at Dartmouth College in 1956.
P: Almost all AI in use today is **narrow AI**: it does one kind of task, often very well, but can't transfer that skill to unrelated problems. A chess program can't drive a car. **Artificial general intelligence (AGI)**, a system as flexible across tasks as a human, doesn't yet exist, and experts disagree about whether or when it will.
H: Two approaches
- **Rule-based (symbolic) AI** uses rules written by people, such as "IF temperature > 38 AND rash THEN suggest measles test". **Expert systems** store a knowledge base of facts and rules from human experts and an **inference engine** that applies them. Their reasoning is easy to explain, but every rule has to be written and they cope badly with situations nobody foresaw.
- **Machine learning** systems learn patterns from data instead of being given rules: shown thousands of labelled emails, a spam filter works out for itself which features predict spam. They handle messy real-world data well but need lots of data, and their decisions can be hard to explain.
X: Decide whether each system uses AI and, if so, which approach.
> A heating thermostat that switches on below 18 °C: not really AI; it follows one fixed condition and doesn't reason or learn.
> A spam filter trained on millions of emails marked as spam or not: machine learning.
> A medical expert system that asks questions and applies hundreds of rules written with doctors: rule-based AI.
> A chatbot that writes essays: machine learning, specifically a large language model trained to predict likely next words from huge amounts of text.
K: AI systems perform tasks that would need intelligence if done by a person; rule-based AI follows rules written by experts, while machine learning learns its own patterns from data.
H: Testing and limits
P: In 1950 Alan Turing proposed the **imitation game**, now called the **Turing test**: if a human judge, chatting by text, can't reliably tell a machine from a person, the machine could be said to show intelligent behaviour. The test judges behaviour, not understanding, and modern chatbots have shown that fluent conversation can be produced without reliable reasoning.
- AI systems can be confidently wrong: language models can **hallucinate** facts and references.
- They reflect the data or rules they are given, including mistakes and bias.
- They lack common sense outside their training, and small, unusual changes to an input can fool them.
!: Thinking an AI system that talks fluently must understand what it says. Fluency comes from patterns in training data; it doesn't guarantee accuracy or understanding, so outputs need checking.
EV: established | Current AI systems are narrow: each is built or trained for a particular kind of task, and none matches human general intelligence across domains.
EV: contested | Whether passing the Turing test, or producing human-like text, shows genuine understanding remains disputed among philosophers and computer scientists.
T: Artificial intelligence | Computer systems that carry out tasks normally requiring human intelligence
T: Narrow AI | AI designed or trained for a specific task, unable to generalise to unrelated tasks
T: Expert system | A rule-based AI that applies a knowledge base of expert rules using an inference engine
SUM: AI performs tasks that would need intelligence if done by a person; today's AI is narrow, not general.
SUM: Rule-based systems follow expert-written rules; machine learning learns patterns from data. Both can be wrong, and fluency isn't understanding.
SRC: Turing A. M., "Computing machinery and intelligence", Mind 59(236), 433–460 | primary | 1950 | https://doi.org/10.1093/mind/LIX.236.433
SRC: Russell S. and Norvig P., Artificial Intelligence: A Modern Approach, 4th edition, Pearson, chapter 1 | secondary | 2021
Q: What is narrow AI? | AI built or trained for one specific task, such as recognising faces, that can't transfer its skill to unrelated tasks.
Q: What does the Turing test check? | Whether a human judge, through text conversation, can tell a machine apart from a person.
M1#computing-u12-06-q1@1: Which is an example of narrow AI? | A program that recognises faces in photos | A robot that can learn any task a person can | A calculator that adds two numbers | A spreadsheet that sorts a column | Face recognition is one specialised task. A system as flexible as a person would be general AI, which doesn't exist; a calculator follows fixed arithmetic.
M2#computing-u12-06-q2@2: What is the main difference between an expert system and a machine learning system? | An expert system applies rules written by people; machine learning finds patterns in data | An expert system learns from data; machine learning is given hand-written rules | Expert systems can only run on supercomputers, unlike machine learning | Machine learning is always more accurate than an expert system | The source of the knowledge differs: human-written rules versus patterns learned from examples.
TF1#computing-u12-06-q3@1: Artificial general intelligence, equal to humans across all tasks, already exists in today's products. | false | All AI in use today is narrow; general AI remains a research goal.
M3#computing-u12-06-q4@3: A chatbot passes a Turing-style test with most judges. What does this show? | Its replies were hard to tell from a human's in that conversation | It understands the meaning of everything it writes | It will never state anything that is false | It has become a form of general intelligence | The test measures behaviour in conversation only; it doesn't establish understanding, accuracy or general intelligence.
SA3#computing-u12-06-q5@2,3: A hospital is choosing between a rule-based expert system and a machine learning system to help diagnose a condition. Compare the two approaches for this use. | An expert system uses rules written with doctors, applied by an inference engine. Its reasoning can be shown step by step, which helps doctors trust and check it, but writing and updating every rule is slow, and it handles unusual cases nobody wrote a rule for badly. A machine learning system learns patterns from many past patient records, so it may spot subtle patterns and cope with messy data, but it needs large amounts of good, representative data, may copy biases in that data and its decisions can be hard to explain. For diagnosis, explainability and human oversight are essential whichever is chosen. | Describes rule-based approach ; Strength and weakness of rule-based ; Describes machine learning approach ; Strength and weakness of machine learning ; Judgement referring to explainability or oversight

## Machine learning
LV: A level · Application
S: Machine learning lets a computer improve at a task by learning from data rather than following hand-written rules. Supervised, unsupervised and reinforcement learning suit different problems, and every model must be tested on data it hasn't seen.
O: Distinguish supervised, unsupervised and reinforcement learning, with examples
O: Apply a simple classification algorithm, k-nearest neighbours, to new data
O: Explain training and test data, overfitting and how a model's accuracy is measured
H: Learning from data
P: In **machine learning**, an algorithm builds a **model** from example data. Each example is described by **features** (measurable inputs, such as an email's length or its number of links); in many tasks it also has a **label**, the answer to be predicted.
- **Supervised learning** trains on labelled examples. **Classification** predicts a category (spam or not spam); **regression** predicts a number (a house price).
- **Unsupervised learning** finds structure in unlabelled data, for example **clustering** customers into groups with similar buying habits.
- **Reinforcement learning** has an agent take actions in an environment and receive rewards or penalties, gradually learning a strategy that maximises reward, as in game-playing programs.
H: k-nearest neighbours
P: **k-nearest neighbours (k-NN)** is a simple supervised classifier. To classify a new item, it finds the k training examples closest to it (usually by straight-line distance between feature values) and takes a majority vote of their labels.
E: distance between (x_{1}, y_{1}) and (x_{2}, y_{2}) = √((x_{1} − x_{2})^{2} + (y_{1} − y_{2})^{2}) :: straight-line (Euclidean) distance
X: Training points with two features: (2, 3) A, (3, 4) A, (6, 6) B, (7, 8) B, (8, 7) B. Classify (4, 4) with k = 3.
> Squared distances from (4, 4): to (2, 3) is 4 + 1 = 5; to (3, 4) is 1 + 0 = 1; to (6, 6) is 4 + 4 = 8.
> To (7, 8) is 9 + 16 = 25; to (8, 7) is 16 + 9 = 25. Comparing squared distances gives the same order as distances.
> The three nearest are (3, 4) A, (2, 3) A and (6, 6) B.
> The vote is 2 A to 1 B, so (4, 4) is classified as A.
K: Supervised learning uses labelled data to predict labels, unsupervised learning finds groups in unlabelled data and reinforcement learning learns a strategy from rewards.
H: Training, testing and overfitting
P: Data is split into a **training set**, used to build the model, and a **test set** kept back to measure how well it performs on unseen examples. A **validation set** may also be used to tune settings such as k.
E: accuracy = number of correct predictions ÷ total number of predictions :: usually given as a percentage
- **Overfitting**: the model fits the training data so closely, noise included, that it performs badly on new data. **Underfitting**: it is too simple to capture the real pattern.
- Accuracy alone can mislead: if 99% of transactions are genuine, a model that always says "genuine" is 99% accurate but useless for catching fraud. **False positives** and **false negatives** are counted separately.
!: Measuring a model's accuracy on the same data it was trained on. That rewards memorising; only performance on held-back test data shows whether it generalises.
EV: established | Evaluating models on data held out from training is standard practice, because training-set accuracy overestimates performance on new data.
EV: established | Reinforcement learning combined with neural networks enabled DeepMind's AlphaGo to defeat a world-class professional Go player in 2016.
T: Supervised learning | Machine learning from labelled examples to predict labels for new data
T: Overfitting | When a model fits the training data too closely and generalises poorly to new data
T: Feature | A measurable input property used by a machine learning model
SUM: Supervised learning uses labels; unsupervised learning finds groups; reinforcement learning learns from rewards.
SUM: k-NN classifies by majority vote of the nearest examples; models are judged on unseen test data, watching for overfitting and misleading accuracy.
SRC: Mitchell T. M., Machine Learning, McGraw-Hill, chapter 1 | secondary | 1997
SRC: Silver D. et al., "Mastering the game of Go with deep neural networks and tree search", Nature 529, 484–489 | primary | 2016 | https://doi.org/10.1038/nature16961
Q: What is the difference between classification and regression? | Classification predicts a category; regression predicts a numerical value.
Q: Why is a test set kept separate from the training data? | To measure how well the model performs on data it hasn't seen, showing whether it generalises.
M1#computing-u12-07-q1@1: A model learns to group customers with similar buying habits, without being told any categories in advance. Which type of learning is this? | Unsupervised learning | Supervised learning | Reinforcement learning | Rule-based learning | No labels are given; the algorithm finds clusters itself.
M2#computing-u12-07-q2@2: A model makes 120 predictions on test data and 90 are correct. What is its accuracy? | 75% | 90% | 80% | 133% | Accuracy = 90 ÷ 120 = 0.75, which is 75%.
TF1#computing-u12-07-q3@2: A model that scores 100% on its training data is certain to perform well on new data. | false | Perfect training accuracy often signals overfitting; only test data shows how well it generalises.
M3#computing-u12-07-q4@3: Using k = 3, how is the point (5, 5) classified with training points (4, 5) A, (6, 6) B, (5, 7) B and (1, 1) A? | B, because two of its three nearest neighbours are B | A, because the single nearest neighbour is A | A, because there are as many A points as B points | B, because B points have larger coordinates | Squared distances are 1 to (4, 5) A, 2 to (6, 6) B, 4 to (5, 7) B and 32 to (1, 1) A, so the three nearest vote 2 B to 1 A.
SA3#computing-u12-07-q5@2,3: A bank trains a model to detect fraudulent card payments; 0.5% of payments are fraud. Explain which type of learning suits this and evaluate how the bank should judge whether the model works. | Past payments labelled as fraud or genuine allow supervised learning, specifically classification. The data should be split so the model is tested on payments it wasn't trained on; high training accuracy alone may mean overfitting. Overall accuracy is misleading here: a model that labels everything genuine is 99.5% accurate but catches no fraud. The bank should look at false negatives (missed fraud, which costs money) and false positives (genuine payments blocked, which annoys customers) and choose a balance between them, then monitor the model as fraud patterns change. | Identifies supervised classification ; Uses a separate test set ; Mentions overfitting ; Explains why accuracy misleads with imbalanced data ; Evaluates false positives and false negatives

## Neural networks
LV: A level · Application
S: An artificial neural network is a machine learning model built from layers of simple connected units loosely inspired by brain cells. Each unit calculates a weighted sum of its inputs and passes it through an activation function, and training adjusts the weights to reduce the network's errors.
O: Calculate the output of an artificial neuron from its inputs, weights, bias and activation function
O: Describe the structure of a network with input, hidden and output layers
O: Explain how a network is trained using a loss, backpropagation and gradient descent
H: The artificial neuron
P: An **artificial neuron** (or perceptron) multiplies each input by a **weight**, adds the results and a **bias**, then applies an **activation function** to produce its output. A large positive weight means that input pushes strongly towards activation; a negative weight pushes against it.
E: z = w_{1}x_{1} + w_{2}x_{2} + … + w_{n}x_{n} + b :: then output = activation(z)
- **Step function**: output 1 if z ≥ 0, otherwise 0.
- **Sigmoid**: squashes z smoothly into the range 0 to 1.
- **ReLU** (rectified linear unit): output z if z > 0, otherwise 0; widely used in hidden layers.
X: A neuron has inputs x_{1} = 1, x_{2} = 0, x_{3} = 1, weights 0.6, 0.4 and −0.2, and bias −0.3. Find its output with a step function.
> Weighted inputs: 1 × 0.6 = 0.6; 0 × 0.4 = 0; 1 × (−0.2) = −0.2.
> Sum with bias: z = 0.6 + 0 − 0.2 − 0.3 = 0.1.
> Step function: z = 0.1 ≥ 0, so the output is 1.
> With ReLU the output would be 0.1. With x_{1} = 0 instead, z = −0.5, so both functions output 0.
K: Each neuron computes a weighted sum of its inputs plus a bias and applies an activation function; learning means adjusting the weights and biases.
H: Layers
P: Neurons are arranged in layers. The **input layer** receives the features (for an image, one value per pixel); one or more **hidden layers** transform them; the **output layer** gives the result, such as a probability for each class. Each neuron's output feeds the neurons in the next layer. Networks with many hidden layers are called **deep** neural networks, the basis of **deep learning**, and they can learn complex features, such as edges, then shapes, then whole objects. Non-linear activation functions are essential: without them, any number of layers would behave like a single one.
H: Training
- **Forward pass**: an example goes through the network to give a prediction.
- **Loss**: a loss function measures how far the prediction is from the correct label.
- **Backpropagation** works backwards from the output to calculate how much each weight contributed to the loss.
- **Gradient descent** changes every weight a small step in the direction that reduces the loss; the **learning rate** sets the step size. This repeats over the training data many times (epochs).
!: Thinking an artificial neural network works the way a brain does. The design is only loosely inspired by neurons; it is a mathematical function whose weights are tuned by calculus, and real brains work very differently.
EV: established | Rosenblatt's perceptron (1958) was an early trainable artificial neuron; a single perceptron can only separate classes with a straight line, so it can't learn XOR.
EV: established | Backpropagation, popularised by Rumelhart, Hinton and Williams in 1986, made it practical to train networks with hidden layers.
T: Weight | A value that scales an input to a neuron, adjusted during training
T: Activation function | A function applied to a neuron's weighted sum to give its output, such as step, sigmoid or ReLU
T: Backpropagation | Calculating how much each weight contributed to the error by working backwards through the network
SUM: A neuron outputs activation(weighted sum + bias); layers of neurons pass values from input to output.
SUM: Training repeats forward passes, measures loss, uses backpropagation to find each weight's effect and gradient descent to adjust it.
SRC: Rumelhart D. E., Hinton G. E. and Williams R. J., "Learning representations by back-propagating errors", Nature 323, 533–536 | primary | 1986 | https://doi.org/10.1038/323533a0
SRC: Rosenblatt F., "The perceptron: a probabilistic model for information storage and organization in the brain", Psychological Review 65(6), 386–408 | primary | 1958 | https://doi.org/10.1037/h0042519
Q: What does the bias in a neuron do? | It shifts the weighted sum up or down, changing how easily the neuron activates.
Q: What does the learning rate control in gradient descent? | The size of each step taken when adjusting the weights.
M1#computing-u12-08-q1@1: What does a hidden layer in a neural network do? | Transforms values between the input and output layers | Stores the training data so it can be looked up later | Hides the network's results from the user | Encrypts the inputs before they are processed | Hidden layers sit between input and output and learn intermediate features.
M2#computing-u12-08-q2@2: A neuron has inputs 1 and 1, weights 0.5 and −0.8 and bias 0.2. What is its output with ReLU? | 0 | −0.1 | 0.1 | 1.5 | z = 0.5 − 0.8 + 0.2 = −0.1; ReLU outputs 0 for negative values.
M2#computing-u12-08-q3@2: A perceptron has weights 1 and 1, bias −1.5 and a step function. Which inputs give an output of 1? | Only when both inputs are 1 | When either input is 1 | Only when both inputs are 0 | For every combination of inputs | z is 0.5 for (1, 1) but −0.5 for (1, 0) or (0, 1) and −1.5 for (0, 0), so the neuron computes AND.
TF1#computing-u12-08-q4@3: Adding more layers to a network that uses no non-linear activation functions lets it learn more complex patterns. | false | Without non-linear activations, stacked layers collapse into one linear function, so extra layers add nothing.
SA3#computing-u12-08-q5@2,3: Explain how a neural network learns to classify images of handwritten digits. | Each image's pixel values go into the input layer. In a forward pass each neuron calculates a weighted sum of its inputs plus a bias and applies an activation function, and values pass through the hidden layers to an output layer with one output per digit. A loss function compares the outputs with the correct label. Backpropagation then calculates how much each weight contributed to the error, and gradient descent nudges every weight, by an amount set by the learning rate, to reduce the loss. Repeating this over thousands of labelled images for several epochs gradually improves the weights; the network is then tested on images it hasn't seen. | Input layer receives pixel values ; Weighted sum, bias and activation ; Loss compares with label ; Backpropagation and gradient descent adjust weights ; Repetition and testing on unseen data

## Bias and fairness in AI
LV: A level · Evaluation
S: AI systems learn from data created by people, so they can reproduce and even amplify unfair patterns against particular groups. Where decisions about jobs, loans, policing or exams are automated, finding and reducing bias is a technical, legal and ethical duty.
O: Explain how bias enters AI systems through data, design and deployment
O: Analyse a system's outcomes for different groups to detect possible bias
O: Evaluate measures to make AI systems fairer and more accountable
H: Where bias comes from
- **Historical bias**: the training data records past decisions that were unfair, so the model learns the unfairness.
- **Representation bias**: some groups are under-represented in the data, so the model is less accurate for them.
- **Proxy variables**: removing a protected characteristic doesn't help if another feature, such as postcode, closely predicts it.
- **Labelling and measurement bias**: labels or targets reflect human judgement or a poor stand-in for what matters, such as arrests standing in for crime.
- **Feedback loops**: a model's decisions shape the next round of data, so a bias can grow over time.
P: In 2018 Reuters reported that Amazon had abandoned an experimental recruitment model which had learned to downgrade CVs mentioning women's activities, because it was trained on a decade of applications from a mostly male workforce. The same year, the Gender Shades study found commercial face-analysis systems misclassified the gender of darker-skinned women far more often than that of lighter-skinned men.
X: A bank's loan model approves 240 of 400 applicants from group A and 70 of 200 from group B. Analyse the outcome.
> Approval rates: group A 240 ÷ 400 = 60%; group B 70 ÷ 200 = 35%.
> Ratio of rates: 35 ÷ 60 ≈ 0.58. A common rule of thumb, from US employment guidance, treats a ratio below 0.8 as a sign of possible adverse impact.
> A gap isn't proof of unfairness on its own: the bank must check whether a legitimate factor explains it or whether a proxy, such as postcode, is driving it.
> It should also compare error rates: are creditworthy applicants in group B wrongly refused more often than in group A?
K: Bias can enter through historical data, under-representation, proxy variables, labels and feedback loops; detecting it means comparing outcomes and error rates across groups, not only overall accuracy.
H: Making AI fairer
- Collect **representative data** and test accuracy separately for each group before and after deployment.
- Remove or examine proxy features, and document data and design choices.
- Use **explainable** models where decisions affect people, so reasons can be checked and challenged.
- Keep **meaningful human oversight**; UK GDPR Article 22 restricts solely automated decisions with legal or similarly significant effects.
- Carry out impact assessments and audits, and remember the Equality Act 2010 applies to automated decisions too.
P: Fairness has competing definitions: equal approval rates, equal accuracy and equal error rates across groups usually can't all be met at once when the groups' underlying rates differ, so choosing one is an ethical decision, not only a technical one.
!: Thinking an algorithm is neutral because a computer applies it consistently. It applies whatever patterns it learned, including unfair ones, and does so at scale.
EV: established | Buolamwini and Gebru (2018) found gender classification error rates of up to about 35% for darker-skinned women, against under 1% for lighter-skinned men, in commercial systems.
EV: established | Kleinberg, Mullainathan and Raghavan (2016) showed that several common fairness criteria can't all be satisfied at once except in special cases.
T: Algorithmic bias | Systematic errors in an AI system that produce unfair outcomes for particular groups
T: Proxy variable | A feature that indirectly encodes a protected characteristic, such as postcode standing in for ethnicity
T: Explainability | The ability to give understandable reasons for an AI system's output
SUM: Bias enters through historical data, under-representation, proxies, labels and feedback loops.
SUM: Detect it by comparing outcomes and errors across groups; reduce it with representative data, audits, explainability, human oversight and legal safeguards.
SRC: Buolamwini J. and Gebru T., "Gender shades: intersectional accuracy disparities in commercial gender classification", Proceedings of Machine Learning Research 81, 77–91 | primary | 2018
SRC: Information Commissioner's Office, Guidance on AI and data protection | guidance | 2023 | https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/
Q: What is a proxy variable in AI bias? | A feature that indirectly reveals a protected characteristic, so removing that characteristic doesn't remove the bias.
Q: How can a feedback loop increase bias? | The model's decisions shape the data it is later retrained on, so an initial bias is reinforced.
M1#computing-u12-09-q1@1: A face recognition system is trained mostly on photos of lighter-skinned people. What problem is most likely? | Lower accuracy for darker-skinned people | It will refuse to run on any new photos | Higher accuracy for every group equally | It will only work in black and white | Under-represented groups get less accurate results: representation bias.
M2#computing-u12-09-q2@2: A hiring model never sees applicants' gender but still favours men. Which explanation is most likely? | Other features act as proxies for gender | Models can't be biased without gender as an input | The model has been hacked by an attacker | Gender doesn't affect any data the model uses | Features such as hobbies, colleges or career gaps can encode gender indirectly.
TF1#computing-u12-09-q3@3: If an AI model has high overall accuracy, it must be fair to all groups. | false | High overall accuracy can hide much higher error rates for a smaller group.
M3#computing-u12-09-q4@3: A police force uses past arrest data to decide where to patrol, then records more arrests where it patrols most. Which source of bias is this? | A feedback loop | Representation bias in image data | A proxy for age | Measurement error in a sensor | Decisions generate the next data, reinforcing the original pattern; arrests also measure policing, not only crime.
SA3#computing-u12-09-q5@2,3: A university plans to use an AI model trained on past admissions to rank applicants. Evaluate the risks of bias and the safeguards it should put in place. | Past admissions may reflect historical bias, for example against applicants from some schools or backgrounds, and the model would learn and scale it. Even without protected characteristics, features such as school or postcode may act as proxies. Groups under-represented in past intakes may get less accurate predictions. Safeguards: audit outcomes and error rates by group before and after use; remove or examine proxy features; use explainable models so applicants can understand and challenge decisions; keep humans making the final decision, as UK GDPR restricts solely automated significant decisions; and carry out an impact assessment considering the Equality Act 2010. Because fairness definitions conflict, the university must decide openly which it is aiming for. | Historical bias in training data ; Proxy variables ; Auditing outcomes by group ; Human oversight or legal safeguard ; Recognises competing fairness definitions or reaches a judgement

## The Computer Misuse Act 1990
LV: GCSE · Application
S: The Computer Misuse Act 1990 makes it a crime in the UK to access or interfere with computer systems without permission. Its offences rise in seriousness from unauthorised access to acts that risk serious damage, and the key question is always whether the person was authorised. These notes are for study, not legal advice.
O: Describe the offences in sections 1, 2, 3, 3ZA and 3A of the Computer Misuse Act 1990
O: Apply the Act to scenarios to identify which offences may have been committed
O: Explain why the Act was introduced and how it has been updated
H: Why the Act exists
P: In the 1980s there was no clear law against hacking. In **R v Gold and Schifreen** (1988) two men who had accessed British Telecom's Prestel system using another user's password were acquitted on appeal, because the House of Lords held that the forgery law used to charge them didn't fit. The **Computer Misuse Act 1990** (CMA) was passed to create specific offences. It was amended by the Police and Justice Act 2006 and the Serious Crime Act 2015 to cover denial of service, hacking tools and attacks on critical systems.
H: The offences
- **Section 1: unauthorised access to computer material.** Causing a computer to perform any function intending to secure access to a program or data, knowing the access is unauthorised. Guessing someone's password and logging in is enough. Maximum 2 years' imprisonment.
- **Section 2: unauthorised access with intent to commit or facilitate further offences**, such as fraud or blackmail. The further offence needn't actually happen. Maximum 5 years.
- **Section 3: unauthorised acts with intent to impair, or with recklessness as to impairing, the operation of a computer**, including preventing access to programs or data or harming their reliability. Spreading malware, deleting or altering data and DoS attacks fall here. Maximum 10 years.
- **Section 3ZA: unauthorised acts causing, or creating a risk of, serious damage** to human welfare, the environment, the economy or national security. Maximum 14 years, or life imprisonment where serious damage to human welfare or national security is caused or risked.
- **Section 3A: making, supplying or obtaining articles** (such as malware or hacking tools) for use in an offence under section 1, 3 or 3ZA, or supplying one believing it is likely to be so used. Maximum 2 years.
P: The maximum sentences given are for trial on indictment in England and Wales. In every offence, permission is central: a penetration tester with the owner's written authorisation, acting within scope, isn't committing an offence by doing the same things.
X: A student watches a teacher type her password, later logs in as her and changes his own exam marks. Which offences apply?
> Logging in with a password he knows he isn't allowed to use is unauthorised access: section 1.
> Logging in intending to commit a further offence (falsifying records to gain an advantage dishonestly) suggests section 2.
> Changing the marks impairs the reliability of data without authorisation: section 3.
> If he had also shared the password-capturing method as a tool for others to use, section 3A could apply.
K: The CMA's offences build in seriousness: unauthorised access (s1), access with intent to commit further offences (s2), unauthorised acts impairing a computer (s3), acts risking serious damage (s3ZA), and making or supplying tools for these offences (s3A).
!: Thinking only damaging a system is illegal. Merely accessing data you aren't authorised to see is an offence under section 1, even if nothing is changed or taken.
EV: established | The Computer Misuse Act 1990 was introduced after R v Gold and Schifreen showed existing laws didn't clearly cover unauthorised access to computers.
EV: established | The Serious Crime Act 2015 inserted section 3ZA, with a maximum of life imprisonment for attacks causing or risking serious damage to human welfare or national security.
T: Unauthorised access | Accessing programs or data on a computer without permission from the person entitled to give it
T: Impairment | Preventing or hindering the operation of a computer, access to data or the reliability of data
T: Article | Under section 3A, any program, data or tool made, supplied or obtained for use in a computer misuse offence
SUM: Sections 1 and 2 cover unauthorised access, without and with intent to commit further offences; section 3 covers impairing a computer's operation or data.
SUM: Section 3ZA covers acts risking serious damage and section 3A covers making or supplying hacking tools; authorisation is the deciding factor.
SRC: Computer Misuse Act 1990, c. 18, sections 1, 2, 3, 3ZA and 3A, as amended | legislation | 1990 | https://www.legislation.gov.uk/ukpga/1990/18/contents
SRC: Crown Prosecution Service, Cybercrime: prosecution guidance | guidance | 2019 | https://www.cps.gov.uk/legal-guidance/cybercrime-prosecution-guidance
Q: What is the offence under section 1 of the Computer Misuse Act? | Unauthorised access to computer material: knowingly accessing programs or data without permission.
Q: Which section covers making or supplying hacking tools? | Section 3A.
M1#computing-u12-10-q1@1: Which action is an offence under section 1 of the Computer Misuse Act? | Logging into a friend's account with a guessed password | Using your own account to read your own email | Testing your own laptop for weak settings | Browsing a public website as intended | Section 1 is knowingly accessing programs or data without authorisation; the others are authorised.
M2#computing-u12-10-q2@2: Someone launches a denial of service attack that takes a company's website offline. Which section is most relevant? | Section 3 | Section 1 | Section 2 | Section 3A | Impairing the operation of a computer, or preventing access to data, is a section 3 offence.
TF1#computing-u12-10-q3@2: Under the Computer Misuse Act, accessing someone's files without permission is only an offence if data is changed or deleted. | false | Section 1 makes unauthorised access itself an offence; altering data is a separate, more serious offence under section 3.
M3#computing-u12-10-q4@3: An attack on a hospital's systems disrupts patient care. Why might section 3ZA apply rather than only section 3? | It creates a significant risk of serious damage to human welfare | Section 3ZA covers any unauthorised access to medical records | Section 3 only applies to attacks on private companies | Section 3ZA applies automatically whenever ransomware is used | Section 3ZA targets unauthorised acts causing, or risking, serious damage to human welfare, the environment, the economy or national security.
SA3#computing-u12-10-q5@2,3: Jo is employed to manage a company's website. After being dismissed, she uses a password she still knows to log in, copies a customer list to sell and deletes the site's files. Apply the Computer Misuse Act 1990. | Her permission ended with her dismissal, so logging in is unauthorised access under section 1. She accessed the system intending to commit a further offence, using or selling the customer data dishonestly, so section 2 applies, whether or not the sale happens. Deleting the files is an unauthorised act that impairs the operation of the computer and the availability of data, so section 3 applies. Section 3ZA is unlikely unless serious damage, for example to the economy, was risked. Copying personal data would also raise data protection issues. | Recognises authorisation has ended ; Section 1 for logging in ; Section 2 for intent to commit further offence ; Section 3 for deleting files ; Considers 3ZA or another relevant point

## UK GDPR and the Data Protection Act 2018
LV: GCSE · Application
S: The UK GDPR and the Data Protection Act 2018 control how organisations collect, use and store personal data, and give people rights over data about them. Anyone who builds systems that hold personal data must design them to follow these rules. These notes are for study, not legal advice.
O: Describe the data protection principles and the lawful bases for processing personal data
O: Describe the rights of data subjects, including the right of access and the right to erasure
O: Apply the law to scenarios involving the collection, storage and sharing of personal data
H: The law and its terms
P: After Brexit the EU's General Data Protection Regulation was kept in UK law as the **UK GDPR**. The **Data Protection Act 2018** (DPA 2018) sits alongside it, filling in UK details and covering areas such as law enforcement and the intelligence services; the Data (Use and Access) Act 2025 amends parts of both, with changes brought in in stages. The **Information Commissioner's Office (ICO)** regulates the law.
- **Personal data**: any information relating to an identified or identifiable living person, such as a name, email address, location data or an online identifier.
- **Special category data** needs extra protection: racial or ethnic origin, political opinions, religious beliefs, trade union membership, genetic and biometric data used for identification, health, and sex life or sexual orientation.
- The **data subject** is the person the data is about; the **controller** decides why and how data is processed; a **processor** handles it on the controller's behalf.
H: The principles
P: Article 5 sets out seven principles. Personal data must be:
- processed **lawfully, fairly and transparently**;
- collected for specified, explicit purposes and not used in incompatible ways (**purpose limitation**);
- adequate, relevant and limited to what is necessary (**data minimisation**);
- **accurate** and kept up to date;
- kept no longer than necessary (**storage limitation**);
- kept secure against unauthorised processing, loss or damage (**integrity and confidentiality**).
P: The seventh, **accountability**, means the controller must be able to show it complies. Processing also needs one of six **lawful bases**: consent, contract, legal obligation, vital interests, public task or legitimate interests.
H: Rights of data subjects
- The right to be informed, usually through a privacy notice, and the **right of access** (a subject access request, normally answered free within one month).
- The rights to **rectification**, **erasure** (the "right to be forgotten", in certain circumstances), restriction of processing, data portability and objection.
- Rights relating to **automated decision-making**, including profiling, that has legal or similarly significant effects.
P: Serious personal data breaches must be reported to the ICO within 72 hours of the organisation becoming aware of them, where they are likely to risk people's rights and freedoms. The higher maximum fine is £17.5 million or 4% of annual worldwide turnover, whichever is greater.
X: A gym's app asks new members for their name, email, date of birth, home address, religion and mother's maiden name, and keeps everything forever. Apply the principles.
> Name, email and date of birth plausibly support the membership contract: lawful basis contract.
> Religion is special category data and has no clear purpose for a gym, breaking data minimisation.
> A mother's maiden name isn't needed either and is a common security question, so storing it adds risk.
> Keeping data forever breaks storage limitation: delete or anonymise it a set time after membership ends.
> The gym must also secure the data, publish a privacy notice and respond to subject access requests within a month.
K: Collect only the personal data you need for a stated purpose and lawful basis, keep it accurate, secure and no longer than necessary, and respect the data subject's rights.
!: Thinking consent is always required to process personal data. Consent is only one of six lawful bases; a lot of processing relies on contract, legal obligation or legitimate interests instead.
EV: established | UK GDPR Article 5 sets out the principles for processing personal data, including data minimisation, storage limitation and accountability.
EV: established | Controllers must report a personal data breach to the ICO within 72 hours of becoming aware of it, unless it is unlikely to result in a risk to people's rights and freedoms.
T: Personal data | Information relating to an identified or identifiable living individual
T: Data controller | The organisation that decides the purposes and means of processing personal data
T: Subject access request | A request by an individual for a copy of the personal data an organisation holds about them
SUM: UK GDPR and the DPA 2018 require personal data to be processed lawfully, fairly, transparently, minimally, accurately, securely and for no longer than needed.
SUM: Data subjects have rights including access, rectification and erasure; the ICO enforces the law and serious breaches must be reported within 72 hours.
SRC: Data Protection Act 2018, c. 12 | legislation | 2018 | https://www.legislation.gov.uk/ukpga/2018/12/contents
SRC: Information Commissioner's Office, UK GDPR guidance and resources: "A guide to the data protection principles" | guidance | 2023 | https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/
Q: What does the data minimisation principle require? | Collecting only the personal data that is adequate, relevant and necessary for the stated purpose.
Q: How long does an organisation normally have to respond to a subject access request? | One month.
M1#computing-u12-11-q1@1: Which organisation regulates data protection law in the UK? | The Information Commissioner's Office | The National Cyber Security Centre | The Crown Prosecution Service | Ofcom | The ICO enforces UK GDPR and the DPA 2018; the NCSC gives cyber security guidance.
M2#computing-u12-11-q2@2: A website keeps former customers' details ten years after they close their accounts, with no reason. Which principle does this break? | Storage limitation | Purpose limitation | Accuracy | Data portability | Data must be kept no longer than necessary for its purpose.
TF1#computing-u12-11-q3@2: Under UK GDPR, an organisation always needs a person's consent before processing their personal data. | false | Consent is one of six lawful bases; others include contract, legal obligation and legitimate interests.
M3#computing-u12-11-q4@3: A school database is hacked and pupils' medical details are stolen. What must the school do about reporting? | Report the breach to the ICO within 72 hours of becoming aware of it | Report it only if the attacker contacts the school | Wait until the police investigation is finished, then decide | Tell the ICO at the next annual data protection review | Health data is special category, so the risk is high; serious breaches go to the ICO within 72 hours, and affected people may need telling too.
SA3#computing-u12-11-q5@2,3: A developer is building a sign-up system for an online shop. Explain how the system should be designed to comply with UK GDPR. | Collect only what the shop needs, such as name, email, delivery address and payment details, applying data minimisation, and state each purpose and lawful basis (contract for orders; consent for marketing emails, with an unticked opt-in box). Provide a clear privacy notice for transparency. Store data securely, with encryption, access controls and hashed passwords (integrity and confidentiality). Let users update their details (accuracy) and request a copy or deletion of their data (rights of access and erasure). Set retention periods and delete inactive accounts (storage limitation). Keep records showing compliance (accountability). | Data minimisation applied ; Lawful basis or consent for marketing ; Transparency or privacy notice ; Security measures ; Supports data subject rights or storage limitation

## Copyright and software licences
LV: GCSE · Application
S: Software, music, images and text are protected by copyright as soon as they are created, and a licence sets out what others may do with them. Knowing the difference between proprietary and open source licences, and what each permits, matters to everyone who writes or reuses code. These notes are for study, not legal advice.
O: Describe how the Copyright, Designs and Patents Act 1988 protects software and other digital works
O: Compare proprietary and open source software and their licences, including permissive and copyleft licences
O: Apply licence conditions to decide how code or content may be reused
H: Copyright
P: In the UK the **Copyright, Designs and Patents Act 1988** (CDPA) gives the creator of an original work exclusive rights to copy it, adapt it, distribute it and communicate it to the public. A **computer program** is protected as a literary work, and copyright is **automatic**: there is no need to register or use the © symbol. It lasts for the author's life plus 70 years; a computer-generated work with no human author is protected for 50 years from when it was made.
- Copyright protects the **expression**, the actual code, not the underlying idea; someone can write their own program that does the same job.
- Infringement includes copying software without permission, sharing it online, and using images or music on a website without a licence. Commercial-scale infringement can be a criminal offence.
- Limited exceptions exist, such as making a back-up copy of a program you lawfully use.
H: Licences
P: A **software licence** is the permission the copyright owner gives. Buying software usually means buying a licence to use it, not ownership of the code.
- **Proprietary** (closed source) software: the source code is kept secret, and the licence, often an end-user licence agreement, limits copying, modification and the number of users. The supplier usually provides support and updates.
- **Open source** software: the source code is published and the licence allows anyone to use, study, change and share it.
- **Permissive** open source licences, such as MIT, allow reuse in almost any way, including in closed-source products, as long as the copyright notice is kept.
- **Copyleft** licences, such as the GNU GPL, require anyone who distributes a modified or combined version to release it under the same licence, with its source code.
- **Creative Commons** licences are used for content such as images and text; for example CC BY allows reuse with credit to the creator.
X: A student's app uses one library under the MIT licence and another under the GPL. She wants to sell the app without publishing her source code. What does she need to check?
> The MIT library: she may include it in a closed-source, paid app, provided she keeps its copyright and licence notice.
> The GPL library: if she distributes an app that includes it, the combined work must be released under the GPL, with source code available to recipients.
> Selling is allowed under the GPL, but keeping her own source closed isn't, if the app is a combined work including the GPL library.
> Options: replace the GPL library with a permissively licensed one or write her own, or accept releasing her app under the GPL.
K: Copyright protects software automatically; a licence decides what others may do. Permissive licences allow almost any reuse with credit, while copyleft licences require derived works to be shared under the same terms.
!: Thinking anything found online is free to use because it is publicly visible. Unless a licence says otherwise, the copyright owner's permission is needed.
EV: established | Under the CDPA 1988, computer programs are protected as literary works, and copyright arises automatically without registration.
EV: established | The GNU General Public Licence is a copyleft licence: distributed modified versions must be licensed under the GPL with source code available.
T: Copyright | The legal right of a creator to control copying, adaptation and distribution of their original work
T: Open source software | Software whose source code is published under a licence allowing it to be used, studied, modified and shared
T: Copyleft | A licence condition requiring derived works to be distributed under the same licence terms
SUM: The CDPA 1988 protects programs as literary works automatically, for life plus 70 years; it protects the code, not the idea.
SUM: Proprietary licences restrict use and hide source code; open source licences publish it, with permissive licences allowing closed reuse and copyleft licences requiring sharing alike.
SRC: Copyright, Designs and Patents Act 1988, c. 48 | legislation | 1988 | https://www.legislation.gov.uk/ukpga/1988/48/contents
SRC: Free Software Foundation, GNU General Public License, version 3 | standard | 2007 | https://www.gnu.org/licenses/gpl-3.0.html
Q: Does a programmer have to register a program to get copyright in the UK? | No: copyright arises automatically when the original work is created.
Q: What is the main difference between a permissive and a copyleft licence? | Permissive licences allow reuse in closed-source products; copyleft licences require derived works to be shared under the same licence.
M1#computing-u12-12-q1@1: Which describes open source software? | Its source code is published and can be modified and shared | It is always sold without any licence attached | Its source code is kept secret by the company | It can only be used for non-commercial purposes | Open source licences publish the code and allow modification and sharing; many permit commercial use.
M2#computing-u12-12-q2@2: A company wants to use a library in its closed-source product without releasing its own code. Which licence is most suitable? | MIT licence | GNU GPL | A licence that requires derived works to be shared alike | No licence, as published code is free to use | MIT is permissive; the GPL is copyleft. Code with no licence can't legally be reused at all.
TF1#computing-u12-12-q3@1: In the UK, copyright protects the idea behind a program, so nobody else may write software that does the same job. | false | Copyright protects the expression (the code), not the idea; anyone may write their own code for the same task.
M3#computing-u12-12-q4@3: A developer copies a function from a GPL-licensed project into a game, then distributes the game. What must she do? | Release the game under the GPL, with its source code available | Only credit the original author in the game's menu | Nothing, because a single function is too short to matter | Pay a fee to the Free Software Foundation | Distributing a work that includes GPL code triggers copyleft: the combined work must be under the GPL with source.
SA3#computing-u12-12-q5@2,3: A start-up must choose between building its accounting product on proprietary or open source software. Compare the two options. | Proprietary software usually comes with professional support, a single responsible supplier and polished documentation, but has licence fees, restrictions on copying and modification, and no access to the source code, so the start-up depends on the supplier for fixes and is locked in. Open source software is usually free to use, its code can be inspected and changed, and a community may fix bugs quickly, but support may be informal and quality varies. The licence type matters: permissive licences let the start-up keep its own code closed, while copyleft licences would require it to share code it distributes. A sensible choice depends on budget, in-house skills and whether the product will be distributed. | Proprietary strengths ; Proprietary drawbacks ; Open source strengths ; Open source drawbacks ; Considers permissive versus copyleft or reaches a justified judgement

## The environmental impact of computing
LV: GCSE · Evaluation
S: Computing uses energy and raw materials at every stage, from mining and manufacture to running data centres and disposing of old devices. It can also help reduce environmental harm, so judging its overall impact means weighing both sides.
O: Describe the environmental costs of manufacturing, using and disposing of digital devices
O: Calculate and interpret the power usage effectiveness of a data centre
O: Evaluate ways to reduce computing's environmental impact, including its benefits to sustainability
H: Costs across the life cycle
- **Raw materials**: devices contain metals such as cobalt, lithium, gold and rare earth elements, whose mining can damage habitats, pollute water and involve unsafe working conditions.
- **Manufacture**: making a smartphone or laptop uses a large share of the energy it will ever use, so its **embodied** carbon is high.
- **Use**: devices, networks and **data centres** use electricity; data centres also need cooling, which can use large amounts of water. The International Energy Agency estimated that data centres used around 1.5% of the world's electricity in 2024, with demand from AI growing fast.
- **Disposal**: **e-waste** contains toxic substances such as lead and mercury. The Global E-waste Monitor 2024 estimated 62 million tonnes of e-waste was produced worldwide in 2022, and under a quarter was documented as properly collected and recycled.
H: Measuring data centre efficiency
P: **Power usage effectiveness (PUE)** compares all the energy a data centre uses with the energy that actually reaches its computing equipment. The rest goes on cooling, lighting and power losses. A PUE of 1.0 would mean no overhead at all.
E: PUE = total facility energy ÷ IT equipment energy :: closer to 1.0 is more efficient
X: A data centre uses 15 GWh a year in total, of which its servers, storage and network use 10 GWh. Find its PUE and the effect of improving it to 1.2.
> PUE = 15 ÷ 10 = 1.5.
> The overhead is 15 − 10 = 5 GWh a year, mostly cooling.
> At PUE 1.2 with the same IT load, the total is 10 × 1.2 = 12 GWh.
> The saving is 15 − 12 = 3 GWh a year; using outside air for cooling or warmer operating temperatures can achieve this.
K: Most of a device's environmental cost comes from making it, so keeping devices longer matters; for data centres, PUE shows how much energy goes on overheads rather than computing.
H: Reducing the impact
- Extend device life: repair, upgrade, refurbish and resell instead of replacing.
- Recycle responsibly: the UK's WEEE Regulations make producers and retailers responsible for the collection and recycling of electrical waste.
- Power data centres with renewable energy, improve cooling and use **virtualisation** so fewer, busier servers do the same work.
- Write efficient software and switch off or sleep idle devices.
P: Computing also brings benefits: smart grids balance renewable supply, sensors cut waste in farming and industry, climate models inform policy and video calls can replace some travel. But efficiency gains can be cancelled out when they make technology cheaper and so more used (the **rebound effect**).
!: Thinking digital products have no environmental cost because they aren't physical. Streaming, cloud storage and AI all run on physical servers and networks that use energy, water and materials.
EV: established | The Global E-waste Monitor 2024 reported 62 million tonnes of e-waste generated in 2022, of which 22.3% was documented as formally collected and recycled.
EV: established | The International Energy Agency estimated data centres used about 415 TWh of electricity in 2024, around 1.5% of global consumption, and projected that this could roughly double by 2030.
T: E-waste | Discarded electrical and electronic equipment
T: Power usage effectiveness | Total data centre energy divided by the energy used by its IT equipment
T: Embodied carbon | The greenhouse gas emissions from extracting materials for, manufacturing and transporting a product
SUM: Computing harms the environment through mining, energy-intensive manufacture, electricity and water use, and e-waste.
SUM: Longer device life, responsible recycling, efficient renewable-powered data centres and efficient software reduce the impact, which must be weighed against computing's environmental benefits.
SRC: Baldé C. P. et al., The Global E-waste Monitor 2024, ITU and UNITAR | primary | 2024 | https://ewastemonitor.info/
SRC: International Energy Agency, Energy and AI | primary | 2025 | https://www.iea.org/reports/energy-and-ai
Q: What does a PUE of 2.0 mean? | The data centre uses twice as much energy in total as its IT equipment uses, so half goes on overheads such as cooling.
Q: Why does keeping a phone for longer reduce its environmental impact? | Much of its impact comes from manufacture, so using it longer spreads that cost and delays a replacement.
M1#computing-u12-13-q1@1: Which is an environmental problem caused by e-waste? | Toxic substances such as lead leaking into soil and water | Faster download speeds in nearby homes | A shortage of software developers | Increased electricity bills for data centres | Discarded electronics contain hazardous materials that pollute if not recycled properly.
M2#computing-u12-13-q2@2: A data centre uses 24 GWh in a year and its IT equipment uses 16 GWh. What is its PUE? | 1.5 | 0.67 | 8 | 40 | PUE is total energy divided by IT energy: 24 ÷ 16 = 1.5, so a third of the energy is overhead.
TF1#computing-u12-13-q3@2: Storing files in the cloud has no environmental impact because nothing physical is used. | false | Cloud data sits on physical servers in data centres that use electricity, cooling water and materials.
M3#computing-u12-13-q4@3: Which action is likely to cut the environmental impact of a school's laptops the most? | Repairing and keeping laptops for several more years | Replacing all laptops with newer, more efficient models every year | Turning screen brightness down on lessons' slides | Buying more laptops so each one is used less | Manufacturing produces most of a laptop's emissions, so extending its life beats replacing it with a slightly more efficient model.
SA3#computing-u12-13-q5@2,3: "Computing does more harm than good to the environment." Evaluate this statement. | Harm: mining for metals damages habitats and communities; manufacture produces a lot of embodied carbon; data centres and networks use a growing share of electricity and water, with AI increasing demand; e-waste is huge and mostly not properly recycled. Good: smart grids help integrate renewable energy, sensors and optimisation cut waste and fuel use, climate models inform policy and remote working can reduce travel. Measures such as longer device life, recycling under the WEEE Regulations, renewable-powered efficient data centres and efficient software reduce the harm, though the rebound effect can cancel gains. The balance depends on how technology is used, so the statement is too simple. | Harms from materials or manufacture ; Harms from energy use or e-waste ; Environmental benefits of computing ; Mitigation measures or rebound effect ; Reaches a justified conclusion

## Ethical issues in computing
LV: A level · Evaluation
S: Computing changes how people work, communicate and are governed, raising questions about privacy, fairness, responsibility and power that the law doesn't fully answer. Ethical frameworks and professional codes help computer scientists weigh the effects of their work on everyone it touches.
O: Describe ethical issues raised by computing, including privacy, surveillance, automation, the digital divide and accountability
O: Apply ethical frameworks and stakeholder analysis to a computing scenario
O: Evaluate the responsibilities of computing professionals, using professional codes of conduct
H: Key issues
- **Privacy and surveillance**: tracking, data collection, facial recognition and monitoring of employees or citizens can protect people but also chill free expression and be misused.
- **Automation and employment**: AI and robotics remove some jobs and create others; the gains and losses fall on different people.
- **The digital divide**: unequal access to devices, connectivity and skills excludes people from services that have moved online.
- **Accountability**: when an autonomous system causes harm, it can be unclear whether the developer, the operator or the owner is responsible.
- **Online harms and free speech**: platforms must balance removing harmful content with freedom of expression; the UK's Online Safety Act 2023 places duties on online services.
- **Misinformation and deepfakes**: generated text, images and video make convincing falsehoods cheap to produce.
H: Thinking it through
P: Ethical frameworks give structure. A **utilitarian** (consequences) view asks which option produces the greatest overall benefit and least harm. A **duty-based** (deontological) view asks whether an action respects rights and rules, such as consent, whatever the outcome. A **virtue** view asks what a responsible professional would do. **Stakeholder analysis** lists everyone affected and how.
X: Evaluate a shopping centre's plan to use live facial recognition to spot known shoplifters.
> Stakeholders: the centre's owners and shops (less theft), shoppers (scanned without choosing), staff, people wrongly flagged, and the police.
> Consequences: theft may fall, but false matches can lead to innocent people being challenged, and error rates may be higher for some ethnic groups.
> Rights: biometric data is special category data under UK GDPR, so a strong justification, safeguards and transparency are needed; shoppers can't meaningfully opt out.
> Precedent: in R (Bridges) v Chief Constable of South Wales Police (2020) the Court of Appeal found a police use of live facial recognition unlawful, citing an insufficient legal framework, a deficient data protection impact assessment and failure to check for bias.
> Judgement: proceed only if it is necessary and proportionate, with an impact assessment, bias testing, clear signage and human review of every match; otherwise less intrusive measures are preferable.
K: Ethical evaluation identifies all stakeholders, weighs consequences against rights and duties, and reaches a justified judgement; legal isn't always the same as ethical.
H: Professional responsibility
P: Professional bodies set codes of conduct. The **BCS**, the Chartered Institute for IT, requires members to act in the **public interest**, with professional competence and integrity, and with duty to their employer or client and to the profession. The **ACM** Code of Ethics asks computing professionals to contribute to society, avoid harm, be honest, be fair and respect privacy. These mean refusing to build systems that are illegal or knowingly unsafe and raising concerns when public safety is at risk.
!: Assuming that if something is legal, it is ethical. Law often lags behind technology, and many harmful practices are lawful; ethics asks what should be done, not only what is allowed.
EV: established | In R (Bridges) v Chief Constable of South Wales Police [2020] EWCA Civ 1058, the Court of Appeal held the force's use of live facial recognition unlawful.
EV: contested | Economists disagree about whether AI and automation will cause lasting net job losses or, as with earlier technologies, mainly change the kinds of jobs available.
T: Digital divide | The gap between people who have access to digital technology and skills and those who don't
T: Stakeholder | Anyone affected by, or with an interest in, a system or decision
T: Utilitarianism | An ethical view judging actions by their consequences, aiming for the greatest overall good
SUM: Computing raises issues of privacy, surveillance, automation, the digital divide, accountability, online harms and misinformation.
SUM: Evaluate with stakeholders and ethical frameworks, weighing consequences against rights; professional codes require acting in the public interest.
SRC: R (Bridges) v Chief Constable of South Wales Police [2020] EWCA Civ 1058 | primary | 2020
SRC: Association for Computing Machinery, ACM Code of Ethics and Professional Conduct | standard | 2018 | https://www.acm.org/code-of-ethics
Q: What is the digital divide? | The gap between people with access to digital technology, connectivity and skills and those without.
Q: How does a duty-based view differ from a utilitarian view? | A duty-based view judges whether actions respect rights and rules; a utilitarian view judges them by their overall consequences.
M1#computing-u12-14-q1@1: Which is an example of the digital divide? | Older people without internet access struggling to book services that are now only online | A company moving all of its servers to a new data centre in another country | Two programmers disagreeing about the coding style to use on a shared project | A popular website running slowly for everyone during its busiest periods | The digital divide is unequal access to technology, connectivity and skills.
M2#computing-u12-14-q2@2: A self-driving car causes an accident. Which ethical issue does this mainly raise? | Accountability: who is responsible for the harm | The digital divide between different drivers | Copyright in the software that runs the car | Data minimisation in the car's stored maps | It is unclear whether the manufacturer, programmer, owner or occupant is to blame.
TF1#computing-u12-14-q3@2: If a use of technology is legal, it must also be ethical. | false | Law often lags behind technology, and some lawful practices still cause harm or treat people unfairly.
M3#computing-u12-14-q4@3: A developer is asked by her employer to hide a known safety flaw from customers. According to professional codes such as the BCS Code of Conduct, what should she do? | Raise the concern, because the public interest comes first | Hide it, because her duty to her employer comes first | Fix it secretly without telling anyone | Leave the company and say nothing | Codes place the public interest and safety above loyalty to an employer and require honesty.
SA3#computing-u12-14-q5@2,3: A council plans to use an algorithm to decide which families receive extra support visits. Evaluate the ethical issues this raises. | Stakeholders include families, social workers, the council and taxpayers. Benefits: support could reach those in need sooner and resources could be used more consistently. Risks: the algorithm may reflect bias in past data, so some groups are flagged unfairly or missed; families may not know data is being used, raising privacy and transparency concerns; and it may be unclear who is accountable for a wrong decision. From a utilitarian view, benefits must outweigh harms; from a duty-based view, families' rights to fairness, privacy and explanation must be respected. Safeguards: impact assessment, bias testing, transparency, human decision-makers and a route to challenge. A justified view is that it could be acceptable only with these safeguards. | Identifies stakeholders ; Benefits ; Bias or privacy risks ; Applies an ethical framework ; Justified judgement with safeguards
`;
