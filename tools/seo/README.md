# SEO/GEO tooling (Patram PDF)

This folder contains **free, open-source** tooling used for SEO/GEO audits and keyword research.
It is intentionally kept outside the shipped site runtime (the site itself is static HTML/CSS/JS at the repo root).

## Contents

- `reports/auto-geo.md` — auto-geo (shadowresearch/auto-geo) doctor audit output for the homepage + main tool pages.
- `data/autocomplete-keywords.csv` — Google Autocomplete long-tail keywords (from keyword scraper).
- `data/paa-questions.csv` — question-style queries (PAA-style) collected via question-prefix autocomplete.
- `scripts/` — the scripts used to collect the CSV data (free, no API keys).

## Tools used

### 1) ai-robots-txt / ai.robots.txt
Reference list of AI crawler user-agents. Used to compare/decide which AI search bots to explicitly allow.
- Repo: https://github.com/ai-robots-txt/ai.robots.txt
- In this audit: `OAI-SearchBot`, `PerplexityBot`, and `Claude-SearchBot` are on that blocklist but are **explicitly allowed** in `robots.txt` here (they are AI *search/answer* bots, not training crawlers). `Googlebot` and `Bingbot` are also explicitly allowed.

### 2) shadowresearch/auto-geo (doctor only)
GEO citation-readiness audit. **Audit only**; no paid rewrite mode was used.
```sh
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/merge-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/compress-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/split-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/pdf-to-word
```

### 3) jina-ai/reader (r.jina.ai)
Rendered-page extraction check (free endpoint, no key). Confirms main content/headings/FAQ extract as markdown.

### 4) Keyword / question research (free, no API key)
- `scripts/kwscraper/` — vendored from https://github.com/HamzaCutuna/seo-keyword-scraper (MIT). Uses Google Autocomplete.
- `scripts/collect_keywords_fast.py` — collects autocomplete keywords + question-style (PAA-style) queries via question prefixes (`how to`, `can I`, `is it safe to`, ...).
- `scripts/people-also-ask-ref/` — reference clone of https://github.com/sundios/people-also-ask (Selenium/Chrome). Kept for reference; not used in the automated run because it requires a real browser/driver (not portable/headless here).

Re-generate the CSVs:
```sh
python3 tools/seo/scripts/collect_keywords_fast.py
```

### 5) schema-dts (validation)
`validator/` contains a small type-check + runtime JSON-LD validator for the generated tool pages (FAQPage + SoftwareApplication).
```sh
cd tools/seo/validator
npm install
node validate-jsonld.mjs
# optional type check (uses schema-dts types):
npx -p typescript@5.6.3 -p schema-dts@1.1.5 tsc --noEmit -p tsconfig.json
```

## Notes
- No paid API keys. No tool logic/routes/domain changes.
- Site pages are generated; edit `tools/gen-site.mjs` (the generator), then run `node tools/gen-site.mjs`.
