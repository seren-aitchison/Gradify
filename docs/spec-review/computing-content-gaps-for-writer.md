# GCSE Computer Science content gaps: brief for the external writer

Found 28 Dec 2026 while mapping AQA GCSE Computer Science 8525. Searched every Computing lesson (titles, objectives and body text for "bitmap", "pixel", "bit pattern", "binary pattern"). Statement wording is AQA's (published specification); this gives codes and a paraphrase.

| Code | Gap (paraphrase) | Nearest lesson and why it doesn't do |
|---|---|---|
| 3.3.6.q | Given a binary pattern for a simple bitmap, draw the resulting image as pixels | u06-09 Bitmap images explains pixels, colour depth and file size, but has no worked decoding of a bit pattern into an image |
| 3.3.6.r | Given a simple bitmap, write down the bit pattern that represents it | Same: no worked example of encoding an image as bits |

**Suggested fix:** add to u06-09, or a short new lesson after it, an objective and worked examples: a small 1-bit grid (such as 8 x 8) read and written both ways, then a 2-bit colour-palette example. A short question set (draw from bits, write bits from a picture) would match how AQA asks it. Once it exists, 3.3.6.q and r can be mapped.

The other open Computer Science rows (3.3.2.k, 3.3.3.l, 3.4.2.d, 3.4.2.g, 3.3.6.a, c, d, f, i, k, m, n, o) are not gaps. Their lessons plausibly teach them, but AQA's exact statement text couldn't be located, so a person should read them.

---

## Added 30 Dec 2026: gaps in security, networking and societal impact

Found while mapping sections 3.4.5, 3.5, 3.6 and 3.8. Each was searched for across every Computing note (titles, objectives and body). "Not taught" means the term doesn't appear in a GCSE-level lesson at all; "passing mention" means it appears only as an example, so a student couldn't answer an exam question on it from the lesson.

| Code | Gap (paraphrase) | Status in the library | Suggested home |
|---|---|---|---|
| 3.6.2.d | Pharming (redirecting users to a fake site) | Not taught | u12-02 Social engineering and phishing: add as an objective with a worked example |
| 3.5.ab | MAC address filtering as a network security method | Not taught (MAC addresses appear only in the switch lesson) | u12-04 Defences, alongside authentication, encryption and firewalls, or u09-03 |
| 3.6.2.f, g, h | Misconfigured access rights, removable media, unpatched or outdated software as vulnerabilities | Passing mention only (WannaCry example in u12-01) | New objective in u12-05 or u12-04: "common weaknesses", with one example each |
| 3.6.1.a | Define cyber security and its purpose | No definition anywhere | Opening objective in u12-01, or a short framing lesson |
| 3.4.5.x | Cloud storage: stored on magnetic or solid-state storage at a remote location, with benefits and drawbacks | One line in u07-08 | New objective in u07-08 Secondary storage |
| 3.8.a, e, f, g | Impact of technology on wider society (privacy, mobile technologies, wireless networking, cloud storage, hacking, cyber security) | Only u12-14 Ethical issues in computing, which is tagged A level | A GCSE-pitched lesson on social, ethical and legal impact with those six areas, or a GCSE tag and rescoping for u12-14 |
| 3.6.2.1.c | The term **blagging** (invented scenario to get a victim to divulge information) | The idea is taught as "pretexting" in u12-02 but the word blagging is absent | Add the term to u12-02 (a one-line edit) |

Each gap comes with AQA's exact statement in the specification; a short question set in AQA's style (describe, give an example, explain when used) would match how it is asked. Once a lesson teaches a point, the matching statement can be mapped.

### Added 30 Dec 2026: 3.6.3 Methods to detect and prevent cyber security threats

AQA lists five measures students must be able to explain. Two are taught (password systems in u12-04; patching, close to automatic updates, in u12-01). Three are not:

| Code | Gap (paraphrase) | Suggested home |
|---|---|---|
| 3.6.3.a | Biometric measures, particularly on mobile devices | u12-04 Defences: add biometrics to the authentication objective |
| 3.6.3.c | CAPTCHA (or similar) | u12-04 or u12-03 (it appears only as a wrong answer in a question about SQL injection) |
| 3.6.3.d | Using email confirmations to confirm a user's identity | u12-04 |
