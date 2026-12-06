#!/usr/bin/env python3
"""
Fast keyword + question collection for Patram PDF SEO (free, no API keys).

Sources / tools used:
- HamzaCutuna/seo-keyword-scraper (vendored as ./kwscraper): Google autocomplete.
- sundios/people-also-ask (vendored as ./people-also-ask/ for reference): the
  original PAA approach uses Selenium+Chrome; since this environment is headless
  and has no Chrome/driver, we collect question-style queries via Google
  autocomplete question prefixes (how/can/is/what/why/does/which) which is
  free, no-key, and reproducible. The question data is saved as "PAA-style
  questions" alongside the autocomplete keywords.

Outputs:
- ../data/autocomplete-keywords.csv  (seed_query, keyword)
- ../data/paa-questions.csv          (seed_query, question)
"""
from __future__ import annotations
import csv, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from kwscraper.suggest import fetch_with_alpha, fetch_suggestions  # type: ignore

SEEDS = ["merge pdf", "compress pdf", "split pdf", "pdf to word", "jpg to pdf"]
QUESTION_PREFIXES = ["how to", "can i", "is it safe to", "how do i", "what is the best way to", "why does", "can you"]
LANG = "en"
COUNTRY = "US"
SLEEP = 0.25
DATA_DIR = HERE.parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

def main():
    # keywords
    kw_rows = []
    seen = set()
    for seed in SEEDS:
        print(f"[kw] {seed}", flush=True)
        rows = fetch_with_alpha(seed, lang=LANG, country=COUNTRY, sleep_between=SLEEP, sort=False)
        for r in rows:
            k = (r[0].lower(), r[1].lower().strip())
            if k in seen: 
                continue
            seen.add(k)
            kw_rows.append(r)
        time.sleep(SLEEP)
    kw_path = DATA_DIR / "autocomplete-keywords.csv"
    with kw_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["seed_query","keyword"]); w.writerows(kw_rows)
    print(f"keywords: {len(kw_rows)} -> {kw_path}", flush=True)

    # questions (PAA-style via question-prefix autocomplete)
    q_rows = []
    seenq = set()
    for seed in SEEDS:
        print(f"[q] {seed}", flush=True)
        for prefix in QUESTION_PREFIXES:
            q = f"{prefix} {seed}"
            try:
                results = fetch_suggestions(q, seed_query=seed, lang=LANG, country=COUNTRY, timeout=10, retries=2, sleep_after=SLEEP)
            except Exception as e:
                print(f"  warn {q}: {e}", flush=True)
                results = []
            for _seed, kw in results:
                key = (seed.lower(), kw.lower().strip())
                if key in seenq:
                    continue
                low = kw.lower().strip()
                # keep question-shaped or clearly relevant
                if not any(low.startswith(w) for w in ["how","can","is","what","why","does","which","should","do","are","will","where","when"]):
                    continue
                if "pdf" not in low and "jpg" not in low and "jpeg" not in low and "word" not in low:
                    continue
                seenq.add(key)
                q_rows.append((seed, kw.strip()))
            time.sleep(SLEEP)
    q_path = DATA_DIR / "paa-questions.csv"
    with q_path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["seed_query","question"]); w.writerows(q_rows)
    print(f"questions: {len(q_rows)} -> {q_path}", flush=True)

if __name__ == "__main__":
    main()
