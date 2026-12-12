import json, time, urllib.request, urllib.parse, string, sys, os
OUT = sys.argv[1]
SEEDS = {
 "gb": {
  "UK primary": ["ks2", "year 6 sats", "times tables", "11 plus", "phonics", "year 4"],
  "UK GCSE": ["gcse", "gcse biology", "gcse chemistry", "gcse physics", "gcse maths", "gcse english", "gcse history", "gcse geography", "gcse combined science"],
  "UK A level": ["a level", "a level biology", "a level chemistry", "a level maths", "a level psychology", "ucas"],
  "UK university": ["dissertation", "harvard referencing", "university", "degree"],
  "UK professional": ["nursing", "sqe", "nmc"],
  "UK any": ["revision", "how to revise", "flashcards", "study"],
 },
 "us": {
  "US K-8": ["4th grade math", "6th grade math", "multiplication", "reading comprehension"],
  "US high school": ["ap", "ap biology", "ap chemistry", "ap calculus", "ap world history", "sat", "act", "algebra"],
  "US college": ["gpa", "college", "citation", "apa", "mcat", "nclex"],
  "US any": ["how to study", "study", "flashcards", "homework help", "calculator"],
 },
}
def suggest(q, gl):
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": "en", "gl": gl, "q": q})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=15) as r: return json.loads(r.read().decode("utf-8", "replace"))[1]
        except Exception as e:
            time.sleep(2 + attempt * 3)
    return []
rows = []
for gl, groups in SEEDS.items():
    for level, seeds in groups.items():
        for seed in seeds:
            for suffix in [""] + [" " + c for c in string.ascii_lowercase]:
                q = seed + suffix
                for rank, s in enumerate(suggest(q, gl)):
                    rows.append({"gl": gl, "level": level, "seed": seed, "q": q, "rank": rank + 1, "s": s})
                time.sleep(0.12)
            print(gl, level, seed, len(rows), flush=True)
json.dump(rows, open(OUT, "w"))
print("done", len(rows))
