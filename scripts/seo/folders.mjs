// What scripts/build-seo.mjs owns: these folders are rewritten whole, and these root files are written by it.
// Shared with scripts/build-sitemap.mjs; scripts/build-site.mjs publishes the same list (tests/seo.test.mjs checks).
export const SEO_FOLDERS = ["tools", "guides", "compare", "glossary", "templates", "topics", "study-plan", "pdf-to-flashcards", "lecture-notes-to-mind-map", "notes-to-cheat-sheet",
  "checklists", "vs", "questions", "exam-traps", "exam-boards", "exam-prep", "subjects", "revision", "library", "changelog", "youtube-to-flashcards", "notes-to-study-chant", "notes-to-flashcards", "powerpoint-to-flashcards", "study-guide-maker", "what-is-a-good-gpa", "how-to-take-notes", "harvard-referencing", "gcse", "a-level", "set-texts", "poems", "reference", "how-to-memorise", "how-to-revise", "ap", "test-prep", "times-tables", "ks2", "worksheets", ".well-known", "terms", "research", "lessons", "features", "verified"];
export const SEO_FILES = ["about.html", "ambassadors.html", "teachers.html", "accessibility.html", "employers.html", "site-map.html", "llms.txt", "llms-full.txt", "feed.xml", "send.html"];
// pages it writes inside sub-site folders (published with the sub-site; listed in the sitemap here)
export const SEO_SUBSITE_FILES = ["investorgradify/tools/index.html", "creategradify/briefs/index.html",
  "postgradify/dissertation/index.html", "postgradify/literature-review/index.html", "lawgradify/sqe/index.html", "nursegradify/nmc-code/index.html", "nursegradify/care-plan/index.html", "nursegradify/abcde-assessment/index.html"];
export const INDEXNOW_KEY = "e0ae881afb2339548688d1f7ff91a66c";
