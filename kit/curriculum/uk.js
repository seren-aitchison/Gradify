// The UK curriculum, as Gradify maps it: nations, awarding bodies, qualification types and individual specifications.
// Specifications are never treated as interchangeable: AQA GCSE Biology and WJEC GCSE Biology are different documents
// with different content, so each is its own entry with its own statements and its own mapping.
//
//   NATIONS         England, Wales, Scotland, Northern Ireland
//   BODIES          awarding bodies, with where their specifications are published
//   QUAL_TYPES      GCSE (England 9–1, Wales, Northern Ireland), AS, A level, National 5, Higher, Advanced Higher
//   SPECS           one entry per specification, starting with Biology (the reference implementation)
//
// Every SPECS entry starts `confirmed: false`: its code, version and first teaching are written from general knowledge
// and must be checked against the official document before anything is claimed. `code: null` means not yet known.
// `confirmed: true` means only that the code and version were checked against the awarding body's own document
// (`document`: its URL, SHA-1, version and date, which `engine.mjs fetch` verifies); it says nothing about coverage.
// `statements` says whether the specification's statements are in data/curriculum/specs/ (see docs/curriculum/).
// Nothing in this file is a coverage claim: claims come only from kit/curriculum/coverage.js, after verification.

export const NATIONS = {
  eng: { name: "England", regulator: "Ofqual" },
  wal: { name: "Wales", regulator: "Qualifications Wales" },
  sco: { name: "Scotland", regulator: "SQA (awarding body and accreditation)" },
  ni: { name: "Northern Ireland", regulator: "CCEA Regulation" },
};

export const BODIES = {
  aqa: { name: "AQA", site: "https://www.aqa.org.uk/", nations: ["eng"] },
  pearson: { name: "Pearson Edexcel", site: "https://qualifications.pearson.com/", nations: ["eng"] },
  ocr: { name: "OCR", site: "https://www.ocr.org.uk/", nations: ["eng"] },
  eduqas: { name: "WJEC Eduqas", site: "https://www.eduqas.co.uk/", nations: ["eng"] },
  wjec: { name: "WJEC", site: "https://www.wjec.co.uk/", nations: ["wal"] },
  sqa: { name: "SQA", site: "https://www.sqa.org.uk/", nations: ["sco"] },
  ccea: { name: "CCEA", site: "https://ccea.org.uk/", nations: ["ni"] },
};

export const QUAL_TYPES = {
  gcse: { name: "GCSE", nations: ["eng", "wal", "ni"], note: "Graded 9–1 in England; A*–G in Wales; A*–G with C* in Northern Ireland" },
  "gcse-combined": { name: "GCSE Combined Science", nations: ["eng"], note: "A double award covering biology, chemistry and physics" },
  as: { name: "AS level", nations: ["eng", "wal", "ni"], note: "Decoupled from A level in England; part of the A level in Wales and Northern Ireland" },
  "a-level": { name: "A level", nations: ["eng", "wal", "ni"] },
  nat5: { name: "National 5", nations: ["sco"] },
  higher: { name: "Higher", nations: ["sco"] },
  "adv-higher": { name: "Advanced Higher", nations: ["sco"] },
};

// status: what kind of requirement the specification's statements are (kit/curriculum/requirements, REQ_STATUSES in
// scripts/curriculum/engine.mjs): an awarding body's specification content is "official"; a national curriculum's
// programmes of study would be "statutory". applies: the period the specification is in use, from its first teaching
// to its last (null: no end announced).
const spec = (o) => ({ subject: "biology", confirmed: false, statements: "not-imported", status: "official", ...o });
/** Biology first: every specification a UK biology student might sit. */
export const SPECS = [
  // England, GCSE
  // Confirmed 2026-11-24 against aqa.org.uk: the specification page lists version 1.0 (21 April 2016) and this file,
  // whose SHA-1 matches the one AQA's page publishes for it. Statements imported; mapping proposed, not reviewed.
  spec({ id: "aqa-gcse-biology", body: "aqa", qual: "gcse", title: "AQA GCSE Biology", code: "8461", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.0", source: "https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/specification", checkedOn: "2026-11-24", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://filestore.aqa.org.uk/resources/biology/specifications/AQA-8461-SP-2016.PDF", sha1: "510eb7c76df13be23292df4392de95eb32b0d30f", version: "1.0", versionDate: "2016-04-21", pages: 92, checkedOn: "2026-11-24" } }),
  // Chemistry: added as a registry row only, to show a second subject needs no engine code (Master Plan, M1 test).
  // Checked 2026-11-25 against the PDF on AQA's file host: its cover and footers give "AQA GCSE Chemistry 8462 …
  // Version 1.1 04 October 2019", first teaching 2016, exams from June 2018. AQA's specification page itself wasn't
  // reachable from the engine's environment, so its published SHA-1 hasn't been compared: this one is the file's own.
  spec({ id: "aqa-gcse-chemistry", subject: "chemistry", body: "aqa", qual: "gcse", title: "AQA GCSE Chemistry", code: "8462", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.1", source: "https://filestore.aqa.org.uk/resources/chemistry/specifications/AQA-8462-SP-2016.PDF", checkedOn: "2026-11-25", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://filestore.aqa.org.uk/resources/chemistry/specifications/AQA-8462-SP-2016.PDF", sha1: "9e1579c8cdada254bf7726b794379cf4c1a56036", version: "1.1", versionDate: "2019-10-04", pages: 112, checkedOn: "2026-11-25" } }),
  // Checked 2026-12-07 against the PDF on AQA's file host: "AQA AS and A-level Chemistry 7404 7405 … Version 1.1
  // 1 December 2015". The SHA-1 is the file's own (AQA's page wasn't compared).
  spec({ id: "aqa-a-level-chemistry", subject: "chemistry", body: "aqa", qual: "a-level", title: "AQA A level Chemistry", code: "7405", firstTeaching: 2015, firstExams: 2016,
    confirmed: true, version: "1.1", source: "https://filestore.aqa.org.uk/resources/chemistry/specifications/AQA-7404-7405-SP-2015.PDF", checkedOn: "2026-12-07", statements: "imported", applies: { from: "2015", to: null },
    content: { first: "3.1", stop: "^4\\s+Scheme", split: true, modules: 3 },
    document: { url: "https://filestore.aqa.org.uk/resources/chemistry/specifications/AQA-7404-7405-SP-2015.PDF", sha1: "9bc48d822ce0f2a5b8a6ce62de590a4c06281535", version: "1.1", versionDate: "2015-12-01", pages: 96, checkedOn: "2026-12-07" } }),
  spec({ id: "aqa-a-level-accounting", subject: "finance", body: "aqa", qual: "a-level", title: "AQA A level Accounting", code: "7127", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.1", source: "https://cdn.sanity.io/files/p28bar15/green/4d3d81453c58c69d8a821b30e08e5f87aa76fad9.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/4d3d81453c58c69d8a821b30e08e5f87aa76fad9.pdf", sha1: "4d3d81453c58c69d8a821b30e08e5f87aa76fad9", version: "1.1", versionDate: "2026-10-01", pages: 40, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-art-and-design", subject: "art", body: "aqa", qual: "gcse", title: "AQA GCSE Art and Design", code: "8201", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.2", source: "https://cdn.sanity.io/files/p28bar15/green/86e3fd18dc31114f8fd0bfc77260ca151ca0a421.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/86e3fd18dc31114f8fd0bfc77260ca151ca0a421.pdf", sha1: "86e3fd18dc31114f8fd0bfc77260ca151ca0a421", version: "1.2", versionDate: "2026-02-01", pages: 42, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-art-and-design", subject: "art", body: "aqa", qual: "a-level", title: "AQA A level Art and Design", code: "7201", firstTeaching: 2015, firstExams: 2017,
    confirmed: true, version: "1.3", source: "https://cdn.sanity.io/files/p28bar15/green/80577b7e4e6f566866e5ac421ce9cf8f9b444dff.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2015", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/80577b7e4e6f566866e5ac421ce9cf8f9b444dff.pdf", sha1: "80577b7e4e6f566866e5ac421ce9cf8f9b444dff", version: "1.3", versionDate: "2021-12-03", pages: 36, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-business", subject: "business", body: "aqa", qual: "gcse", title: "AQA GCSE Business", code: "8132", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.0", source: "https://cdn.sanity.io/files/p28bar15/green/85a13a92ddf27ffd158bcc1e1be853fb9076a629.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/85a13a92ddf27ffd158bcc1e1be853fb9076a629.pdf", sha1: "85a13a92ddf27ffd158bcc1e1be853fb9076a629", version: "1.0", versionDate: "2016-08-19", pages: 36, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-computer-science", subject: "computing", body: "aqa", qual: "gcse", title: "AQA GCSE Computer Science", code: "8525", firstTeaching: 2025, firstExams: 2027,
    confirmed: true, version: "1.5", source: "https://cdn.sanity.io/files/p28bar15/green/861a1a089bdede3fba2cfe31f4ec2bdae12f62a9.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2025", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/861a1a089bdede3fba2cfe31f4ec2bdae12f62a9.pdf", sha1: "861a1a089bdede3fba2cfe31f4ec2bdae12f62a9", version: "1.5", versionDate: "2026-11-01", pages: 42, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-design-and-technology", subject: "design", body: "aqa", qual: "gcse", title: "AQA GCSE Design and Technology", code: "8552", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.2", source: "https://cdn.sanity.io/files/p28bar15/green/db64d96d05315e9adcaff43690b58b17be11b5e3.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/db64d96d05315e9adcaff43690b58b17be11b5e3.pdf", sha1: "db64d96d05315e9adcaff43690b58b17be11b5e3", version: "1.2", versionDate: "2022-06-06", pages: 60, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-design-and-technology", subject: "design", body: "aqa", qual: "a-level", title: "AQA A level Design and Technology: Product Design", code: "7552", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.4", source: "https://cdn.sanity.io/files/p28bar15/green/04bdff216c2025e10cdce371578ac885ad55fff7.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/04bdff216c2025e10cdce371578ac885ad55fff7.pdf", sha1: "04bdff216c2025e10cdce371578ac885ad55fff7", version: "1.4", versionDate: "2022-06-27", pages: 76, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-environmental-science", subject: "ecology", body: "aqa", qual: "a-level", title: "AQA A level Environmental Science", code: "7447", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.0", source: "https://cdn.sanity.io/files/p28bar15/green/9ea22c0f93a59e795b3f99c3459b7522e281d647.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/9ea22c0f93a59e795b3f99c3459b7522e281d647.pdf", sha1: "9ea22c0f93a59e795b3f99c3459b7522e281d647", version: "1.0", versionDate: "2017-01-09", pages: 116, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-engineering", subject: "engineering", body: "aqa", qual: "gcse", title: "AQA GCSE Engineering", code: "8852", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.2", source: "https://cdn.sanity.io/files/p28bar15/green/cfadfd77ebf8e86de2db7a72ae48a97f7a123b84.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/cfadfd77ebf8e86de2db7a72ae48a97f7a123b84.pdf", sha1: "cfadfd77ebf8e86de2db7a72ae48a97f7a123b84", version: "1.2", versionDate: "2026-11-01", pages: 50, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-english-literature", subject: "literature", body: "aqa", qual: "gcse", title: "AQA GCSE English Literature", code: "8702", firstTeaching: 2015, firstExams: 2017,
    confirmed: true, version: "1.3", source: "https://cdn.sanity.io/files/p28bar15/green/1d552450a822e04717de340917da5d3b91896f1a.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2015", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/1d552450a822e04717de340917da5d3b91896f1a.pdf", sha1: "1d552450a822e04717de340917da5d3b91896f1a", version: "1.3", versionDate: "2022-09-28", pages: 20, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-history", subject: "history", body: "aqa", qual: "gcse", title: "AQA GCSE History", code: "8145", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.3", source: "https://cdn.sanity.io/files/p28bar15/green/8ce7740f340e7b7014741572fe0c0e1782e664cb.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/8ce7740f340e7b7014741572fe0c0e1782e664cb.pdf", sha1: "8ce7740f340e7b7014741572fe0c0e1782e664cb", version: "1.3", versionDate: "2019-09-24", pages: 44, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-law", subject: "law", body: "aqa", qual: "a-level", title: "AQA A level Law", code: "7162", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.1", source: "https://cdn.sanity.io/files/p28bar15/green/3ae0fa391f950da3efb2d0e9d6acec735d71b3a6.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/3ae0fa391f950da3efb2d0e9d6acec735d71b3a6.pdf", sha1: "3ae0fa391f950da3efb2d0e9d6acec735d71b3a6", version: "1.1", versionDate: "2026-07-01", pages: 32, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-music", subject: "music", body: "aqa", qual: "gcse", title: "AQA GCSE Music", code: "8271", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.1", source: "https://cdn.sanity.io/files/p28bar15/green/66b7e36139df9ef9cd8581504eccfa3ce8516848.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/66b7e36139df9ef9cd8581504eccfa3ce8516848.pdf", sha1: "66b7e36139df9ef9cd8581504eccfa3ce8516848", version: "1.1", versionDate: "2026-10-01", pages: 58, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-psychology", subject: "psychology", body: "aqa", qual: "gcse", title: "AQA GCSE Psychology", code: "8182", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.1", source: "https://cdn.sanity.io/files/p28bar15/green/a1264fbdd0f9ec6d8d1c4d2c0008d32e83fd3f8b.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/a1264fbdd0f9ec6d8d1c4d2c0008d32e83fd3f8b.pdf", sha1: "a1264fbdd0f9ec6d8d1c4d2c0008d32e83fd3f8b", version: "1.1", versionDate: "2021-10-14", pages: 26, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-sociology", subject: "sociology", body: "aqa", qual: "gcse", title: "AQA GCSE Sociology", code: "8192", firstTeaching: 2017, firstExams: 2019,
    confirmed: true, version: "1.2", source: "https://cdn.sanity.io/files/p28bar15/green/9ef1423db0e395700171653eb0f0a38b1ca7ab22.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/9ef1423db0e395700171653eb0f0a38b1ca7ab22.pdf", sha1: "9ef1423db0e395700171653eb0f0a38b1ca7ab22", version: "1.2", versionDate: "2026-06-01", pages: 56, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-physical-education", subject: "sport", body: "aqa", qual: "gcse", title: "AQA GCSE Physical Education", code: "8582", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.7", source: "https://cdn.sanity.io/files/p28bar15/green/9ce46055100bf20ff156b70b5429f3e5d2167fca.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/9ce46055100bf20ff156b70b5429f3e5d2167fca.pdf", sha1: "9ce46055100bf20ff156b70b5429f3e5d2167fca", version: "1.7", versionDate: "2025-11-11", pages: 234, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-physical-education", subject: "sport", body: "aqa", qual: "a-level", title: "AQA A level Physical Education", code: "7582", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.6", source: "https://cdn.sanity.io/files/p28bar15/green/ac0993cafe5952fb8a486440e0ee643fd66c4b7d.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/ac0993cafe5952fb8a486440e0ee643fd66c4b7d.pdf", sha1: "ac0993cafe5952fb8a486440e0ee643fd66c4b7d", version: "1.6", versionDate: "2026-08-01", pages: 128, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-spanish", subject: "spanish", body: "aqa", qual: "gcse", title: "AQA GCSE Spanish", code: "8692", firstTeaching: 2024, firstExams: 2026,
    confirmed: true, version: "1.3", source: "https://cdn.sanity.io/files/p28bar15/green/6214ce31f0fb10cda99ccad8904bee9335ccff07.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2024", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/6214ce31f0fb10cda99ccad8904bee9335ccff07.pdf", sha1: "6214ce31f0fb10cda99ccad8904bee9335ccff07", version: "1.3", versionDate: "2025-09-01", pages: 103, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-spanish", subject: "spanish", body: "aqa", qual: "a-level", title: "AQA A level Spanish", code: "7692", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.2", source: "https://cdn.sanity.io/files/p28bar15/green/c1b8eaf58a50021be17cfb03aabf28dcb808cc41.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/c1b8eaf58a50021be17cfb03aabf28dcb808cc41.pdf", sha1: "c1b8eaf58a50021be17cfb03aabf28dcb808cc41", version: "1.2", versionDate: "2017-07-01", pages: 40, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-food-preparation-and-nutrition", subject: "health", body: "aqa", qual: "gcse", title: "AQA GCSE Food Preparation and Nutrition", code: "8585", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.1", source: "https://cdn.sanity.io/files/p28bar15/green/a4c15e7bbb429c2ed8b5964d97f01ad22cdb61a3.pdf", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://cdn.sanity.io/files/p28bar15/green/a4c15e7bbb429c2ed8b5964d97f01ad22cdb61a3.pdf", sha1: "a4c15e7bbb429c2ed8b5964d97f01ad22cdb61a3", version: "1.1", versionDate: "2019-01-21", pages: 58, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-maths", subject: "maths", body: "aqa", qual: "gcse", title: "AQA GCSE Mathematics", code: "8300", firstTeaching: 2015, firstExams: 2017,
    confirmed: true, version: "1.0", source: "https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-8300-SP-2015.PDF", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2015", to: null },
    document: { url: "https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-8300-SP-2015.PDF", sha1: "04698c10815b90196fae18e4977d9dd8057d7892", version: "1.0", versionDate: "2014-09-12", pages: 44, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-maths", subject: "maths", body: "aqa", qual: "a-level", title: "AQA A level Mathematics", code: "7357", firstTeaching: 2017, firstExams: 2018,
    confirmed: true, version: "1.3", source: "https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7357-SP-2017.PDF", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2017", to: null },
    document: { url: "https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7357-SP-2017.PDF", sha1: "746cb551bd31654dd1297ad272acd3605010a543", version: "1.3", versionDate: "2018-01-31", pages: 50, checkedOn: "2026-12-09" } }),
  // Checked 2026-12-21 against the PDF on AQA's file host: "AS AND A-LEVEL ECONOMICS Specification ... Version 1.3
  // 29 June 2022", for teaching from September 2015, exams from 2016. The SHA-1 is the file's own (AQA's page wasn't
  // compared). The AS (7135) and A-level (7136) subject content are in one document; only the A-level content (section 4)
  // is imported here.
  spec({ id: "aqa-a-level-economics", subject: "economics", body: "aqa", qual: "a-level", title: "AQA A level Economics", code: "7136", firstTeaching: 2015, firstExams: 2016,
    confirmed: true, version: "1.3", source: "https://filestore.aqa.org.uk/resources/economics/specifications/AQA-7135-7136-SP-2015.PDF", checkedOn: "2026-12-21", statements: "imported", applies: { from: "2015", to: null },
    content: { first: "4.1", stop: "^5\\s+Scheme", split: true, modules: 2 },
    document: { url: "https://filestore.aqa.org.uk/resources/economics/specifications/AQA-7135-7136-SP-2015.PDF", sha1: "69c95a7fa0c7e68538e8d8f2c6a584f305a9b633", version: "1.3", versionDate: "2022-06-29", pages: 72, checkedOn: "2026-12-21" } }),
  spec({ id: "aqa-gcse-physics", subject: "physics", body: "aqa", qual: "gcse", title: "AQA GCSE Physics", code: "8463", firstTeaching: 2016, firstExams: 2018,
    confirmed: true, version: "1.1", source: "https://filestore.aqa.org.uk/resources/physics/specifications/AQA-8463-SP-2016.PDF", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2016", to: null },
    document: { url: "https://filestore.aqa.org.uk/resources/physics/specifications/AQA-8463-SP-2016.PDF", sha1: "e96b2cef624c0970b0f90d9678a438580aed0f65", version: "1.1", versionDate: "2019-09-30", pages: 104, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-a-level-physics", subject: "physics", body: "aqa", qual: "a-level", title: "AQA A level Physics", code: "7408", firstTeaching: 2015, firstExams: 2016,
    confirmed: true, version: "1.3", source: "https://filestore.aqa.org.uk/resources/physics/specifications/AQA-7407-7408-SP-2015.PDF", checkedOn: "2026-12-09", statements: "imported", applies: { from: "2015", to: null },
    content: { first: "3.1", stop: "^4\\s+Scheme", split: true },
    document: { url: "https://filestore.aqa.org.uk/resources/physics/specifications/AQA-7407-7408-SP-2015.PDF", sha1: "c84fb691cf808ff97ba17ffce6f458f837016dc9", version: "1.3", versionDate: "2017-06-01", pages: 94, checkedOn: "2026-12-09" } }),
  spec({ id: "aqa-gcse-combined-trilogy", body: "aqa", qual: "gcse-combined", title: "AQA GCSE Combined Science: Trilogy (biology content)", code: "8464", firstTeaching: 2016, part: "biology" }),
  spec({ id: "pearson-gcse-biology", body: "pearson", qual: "gcse", title: "Pearson Edexcel GCSE Biology", code: "1BI0", firstTeaching: 2016 }),
  spec({ id: "pearson-gcse-combined", body: "pearson", qual: "gcse-combined", title: "Pearson Edexcel GCSE Combined Science (biology content)", code: "1SC0", firstTeaching: 2016, part: "biology" }),
  spec({ id: "ocr-gcse-gateway-biology-a", body: "ocr", qual: "gcse", title: "OCR GCSE Gateway Science Biology A", code: "J247", firstTeaching: 2016 }),
  spec({ id: "ocr-gcse-21c-biology-b", body: "ocr", qual: "gcse", title: "OCR GCSE Twenty First Century Science Biology B", code: "J257", firstTeaching: 2016 }),
  spec({ id: "eduqas-gcse-biology", body: "eduqas", qual: "gcse", title: "WJEC Eduqas GCSE Biology", code: null, firstTeaching: 2016 }),
  // England, AS and A level
  // Checked 2026-12-07 against the PDF on AQA's file host: its cover and footers give "AQA AS and A-level Biology …
  // Version 1.5 26 November 2021", one document for AS (7401) and A level (7402), first teaching 2015, exams from June 2016.
  // AQA's specification page wasn't compared for a published SHA-1: this one is the file's own.
  spec({ id: "aqa-a-level-biology", body: "aqa", qual: "a-level", title: "AQA A level Biology", code: "7402", firstTeaching: 2015, firstExams: 2016,
    confirmed: true, version: "1.5", source: "https://filestore.aqa.org.uk/resources/biology/specifications/AQA-7401-7402-SP-2015.PDF", checkedOn: "2026-12-07", statements: "imported", applies: { from: "2015", to: null },
    content: { first: "3.1", stop: "^4\\s+Scheme", split: true },
    document: { url: "https://filestore.aqa.org.uk/resources/biology/specifications/AQA-7401-7402-SP-2015.PDF", sha1: "98cdb01fb651d63df2ab345a2547774092b43bbc", version: "1.5", versionDate: "2021-11-26", pages: 84, checkedOn: "2026-12-07" } }),
  spec({ id: "aqa-as-biology", body: "aqa", qual: "as", title: "AQA AS Biology", code: "7401", firstTeaching: 2015 }),
  spec({ id: "pearson-a-level-biology-a", body: "pearson", qual: "a-level", title: "Pearson Edexcel A level Biology A (Salters-Nuffield)", code: "9BN0", firstTeaching: 2015 }),
  spec({ id: "pearson-a-level-biology-b", body: "pearson", qual: "a-level", title: "Pearson Edexcel A level Biology B", code: "9BI0", firstTeaching: 2015 }),
  spec({ id: "ocr-a-level-biology-a", body: "ocr", qual: "a-level", title: "OCR A level Biology A", code: "H420", firstTeaching: 2015 }),
  spec({ id: "ocr-a-level-biology-b", body: "ocr", qual: "a-level", title: "OCR A level Biology B (Advancing Biology)", code: "H422", firstTeaching: 2015 }),
  spec({ id: "eduqas-a-level-biology", body: "eduqas", qual: "a-level", title: "WJEC Eduqas A level Biology", code: null, firstTeaching: 2015 }),
  // Wales
  spec({ id: "wjec-gcse-biology", body: "wjec", qual: "gcse", title: "WJEC GCSE Biology (Wales)", code: null, firstTeaching: null, note: "Wales is reforming GCSEs: check which specification candidates sit in each year" }),
  spec({ id: "wjec-as-a-level-biology", body: "wjec", qual: "a-level", title: "WJEC AS and A level Biology (Wales)", code: null, firstTeaching: null }),
  // Scotland
  spec({ id: "sqa-n5-biology", body: "sqa", qual: "nat5", title: "SQA National 5 Biology", code: null, firstTeaching: null }),
  spec({ id: "sqa-higher-biology", body: "sqa", qual: "higher", title: "SQA Higher Biology", code: null, firstTeaching: null }),
  spec({ id: "sqa-adv-higher-biology", body: "sqa", qual: "adv-higher", title: "SQA Advanced Higher Biology", code: null, firstTeaching: null }),
  // Northern Ireland
  spec({ id: "ccea-gcse-biology", body: "ccea", qual: "gcse", title: "CCEA GCSE Biology", code: null, firstTeaching: null }),
  spec({ id: "ccea-as-a-level-biology", body: "ccea", qual: "a-level", title: "CCEA AS and A level Biology", code: null, firstTeaching: null }),
];

/** problems with the registry (tests) */
export function checkRegistry(specs = SPECS) {
  const p = [], ids = new Set();
  for (const s of specs) {
    if (ids.has(s.id)) p.push(`${s.id}: duplicate id`); ids.add(s.id);
    const b = BODIES[s.body], q = QUAL_TYPES[s.qual];
    if (!b) p.push(`${s.id}: unknown body ${s.body}`);
    if (!q) p.push(`${s.id}: unknown qualification ${s.qual}`);
    if (b && q && !b.nations.some((n) => q.nations.includes(n))) p.push(`${s.id}: ${b.name} doesn't award ${q.name}`);
    if (s.confirmed && !(s.code && s.version && s.source && s.checkedOn)) p.push(`${s.id}: confirmed needs code, version, the official source URL and the date it was checked`);
    if (s.document && !(/^https:\/\//.test(s.document.url || "") && /^[0-9a-f]{40}$/.test(s.document.sha1 || "") && s.document.version === s.version)) p.push(`${s.id}: document needs an https url, a SHA-1 and the same version as the entry`);
    if (s.statements === "imported" && !s.document && !s.confirmed) p.push(`${s.id}: statements imported from an unconfirmed specification`);
    if (!["not-imported", "imported"].includes(s.statements)) p.push(`${s.id}: statements must be not-imported or imported`);
  }
  return p;
}
export const specsFor = (subject, specs = SPECS) => specs.filter((s) => s.subject === subject);
export const nationsOf = (s) => BODIES[s.body].nations.filter((n) => QUAL_TYPES[s.qual].nations.includes(n));
