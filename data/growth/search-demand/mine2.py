import json, time, urllib.request, urllib.parse, string, sys
OUT = sys.argv[1]
SEEDS = {
 "gb": {
  "UK GCSE subjects": ["gcse english literature", "gcse computer science", "gcse religious studies", "gcse spanish", "gcse french", "gcse business", "gcse pe", "gcse psychology", "gcse sociology", "gcse statistics", "gcse further maths"],
  "UK A level subjects": ["a level physics", "a level economics", "a level english literature", "a level history", "a level sociology", "a level computer science", "a level further maths", "a level geography", "a level business"],
  "UK set texts": ["macbeth", "an inspector calls", "a christmas carol", "jekyll and hyde", "romeo and juliet", "blood brothers", "power and conflict", "love and relationships poems"],
  "UK product intent": ["revision app", "flashcard app", "ai flashcard", "notes to flashcards", "pdf to flashcards", "quizlet alternative", "save my exams", "seneca learning", "revision timetable maker", "mind map maker"],
  "UK questions": ["how to revise for", "how to remember", "what is the best way to revise", "how many hours", "when is gcse", "what grade is"],
  "UK uni and pro": ["how to write an essay", "literature review", "nursing student", "medical student", "law student"],
 },
 "us": {
  "US AP subjects": ["ap us history", "ap psychology", "ap english language", "ap english literature", "ap statistics", "ap physics 1", "ap human geography", "ap government", "ap macroeconomics", "ap environmental science"],
  "US grades": ["3rd grade", "5th grade", "7th grade", "8th grade", "9th grade", "high school biology", "high school chemistry", "geometry", "algebra 2", "precalculus"],
  "US product intent": ["ai flashcard maker", "flashcard app", "notes to flashcards", "quizlet", "anki", "study app", "ai study", "ai tutor", "knowt", "study guide maker"],
  "US questions": ["how to study for", "how to memorize", "how to get better grades", "what is a good gpa", "how to pass", "how to take notes"],
  "US college subjects": ["anatomy and physiology", "organic chemistry", "microbiology", "statistics", "biochemistry", "pharmacology"],
 },
}
def suggest(q, gl):
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": "en", "gl": gl, "q": q})
    for a in range(3):
        try:
            with urllib.request.urlopen(url, timeout=15) as r: return json.loads(r.read().decode("utf-8", "replace"))[1]
        except Exception: time.sleep(2 + a * 3)
    return []
rows = []
for gl, groups in SEEDS.items():
    for level, seeds in groups.items():
        for seed in seeds:
            for suffix in [""] + [" " + c for c in string.ascii_lowercase]:
                for rank, s in enumerate(suggest(seed + suffix, gl)): rows.append({"gl": gl, "level": level, "seed": seed, "q": seed + suffix, "rank": rank + 1, "s": s})
                time.sleep(0.1)
            print(gl, level, seed, len(rows), flush=True)
json.dump(rows, open(OUT, "w")); print("done", len(rows))
