# Google Trends relative interest: compare up to 4 terms against a fixed anchor term per geo, 12 months, weekly.
# Returns each term's average interest scaled to the anchor (anchor = 100), so terms from different batches compare.
import json, time, urllib.request, urllib.parse, http.cookiejar, sys
cj = http.cookiejar.CookieJar(); op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
op.addheaders = [("User-Agent", "Mozilla/5.0"), ("Accept-Language", "en-GB,en;q=0.9")]
def get(url):
    for a in range(4):
        try:
            with op.open(url, timeout=25) as r: return r.read().decode("utf-8", "replace")
        except Exception as e:
            code = getattr(e, "code", None); time.sleep(8 * (a + 1) if code == 429 else 3)
    return None
op.open("https://trends.google.com/trends/?geo=GB", timeout=25).read()
def compare(terms, geo, anchor):
    items = [anchor] + terms
    req = {"comparisonItem": [{"keyword": k, "geo": geo, "time": "today 12-m"} for k in items], "category": 0, "property": ""}
    t = get("https://trends.google.com/trends/api/explore?" + urllib.parse.urlencode({"hl": "en-GB", "tz": "0", "req": json.dumps(req)}))
    if not t: return None
    w = [x for x in json.loads(t[t.find("{"):])["widgets"] if x["id"] == "TIMESERIES"][0]
    d = get("https://trends.google.com/trends/api/widgetdata/multiline?" + urllib.parse.urlencode({"hl": "en-GB", "tz": "0", "req": json.dumps(w["request"]), "token": w["token"]}))
    if not d: return None
    tl = json.loads(d[d.find("{"):])["default"]["timelineData"]
    avg = [sum(p["value"][i] for p in tl) / len(tl) for i in range(len(items))]
    peak = [max(range(len(tl)), key=lambda j: tl[j]["value"][i]) for i in range(len(items))]
    base = avg[0] or 1
    return {k: {"rel": round(100 * avg[i] / base, 1), "peak": tl[peak[i]]["formattedTime"]} for i, k in enumerate(items)}
if __name__ == "__main__":
    geo, anchor, out = sys.argv[1], sys.argv[2], sys.argv[3]
    terms = [l.strip() for l in sys.stdin if l.strip()]
    res = {}
    for i in range(0, len(terms), 4):
        r = compare(terms[i:i + 4], geo, anchor)
        if r: res.update({k: v for k, v in r.items() if k != anchor})
        else: print("failed batch", terms[i:i + 4], flush=True)
        time.sleep(4)
    json.dump(res, open(out, "w"), indent=1); print("trends", geo, len(res), "terms")
