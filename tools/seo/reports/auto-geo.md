# auto-geo doctor report (audit only)

- Tool: `shadowresearch/auto-geo` v0.8.4 (open-source CLI)
- Mode: **audit only** (`doctor`). No paid rewrite/fix mode was used.
- Date: 2026-12-06
- Scope: homepage + main tool pages (merge, compress, split, pdf to word)

## Command

```sh
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/merge-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/compress-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/split-pdf
npx -y auto-geo@0.8.4 doctor https://patrampdf.karanchauhan.me/pdf-to-word
```

## Summary

| Page | Score | Key failures |
|---|---:|---|
| `/` (homepage) | 4/8 (moderate) | No H2s, no Article JSON-LD, no FAQPage JSON-LD, no images |
| `/merge-pdf` | 3/8 (weak) | TL;DR too long (80 words, target 40-60), no question-format H2s, no Article JSON-LD, no images, first paragraph too short (4 words) |
| `/compress-pdf` | 3/8 (weak) | Same pattern as merge |
| `/split-pdf` | 3/8 (weak) | Same pattern as merge |
| `/pdf-to-word` | 3/8 (weak) | Same pattern as merge |

Common top fixes suggested by auto-geo across tool pages:
1. Add a 40-60 word TL;DR block immediately after the H1 (labeled "TL;DR").
2. Convert statement-form H2 headings to question form.
3. Emit Schema.org/Article (or richer SoftwareApplication/WebApplication) JSON-LD with headline/author/datePublished/publisher.

Notes:
- The "first paragraph too short" finding is a structural artifact: the first `<p>` on these pages is the "Back to all tools" link (4 words). The actual answer paragraph follows it. A generator/template change could address this (e.g., move the back link or make the lead paragraph the true first content paragraph).
- The "no images" check is expected for these text-first utility pages; adding decorative images solely for GEO would not match the product.
- FAQPage JSON-LD is already present on the tool pages (passes). The homepage currently has no FAQPage JSON-LD.
- The "question-format H2" check flags "How to use…" and "Frequently asked questions" / "Related tools" style headings. This is a trade-off: the headings are clear for users but not phrased as user questions.

## Raw output

### Homepage (`/`)

```
auto-geo doctor -- GEO citation readiness audit

  https://patrampdf.karanchauhan.me/
  49 words

  [OK]    TL;DR present                   Lead text is 49 words, in range
  [FAIL]  Question-format H2 headings     No H2 headings found
  [FAIL]  Article JSON-LD present         No Article JSON-LD block detected
  [FAIL]  FAQPage JSON-LD present         No FAQPage JSON-LD block detected
  [OK]    Entity density                  122.4/1k words (6 entities in 49 words)
  [FAIL]  Image cadence                   0 images for 49 words (target ~1, 1 per 500 words)
  [OK]    Answer-first first paragraph    24-word lede, leads with a declarative answer
  [OK]    No self-link in related guides  No self-links detected in related section

  > Score: 4 / 8 checks pass  — moderate GEO posture
```

### Merge PDF (`/merge-pdf`)

```
auto-geo doctor -- GEO citation readiness audit

  https://patrampdf.karanchauhan.me/merge-pdf
  264 words

  [FAIL]  TL;DR present                   Lead text is 80 words (target 40-60)
  [FAIL]  Question-format H2 headings     0 of 2 are question-format; SOP §3 targets all
  [FAIL]  Article JSON-LD present         No Article JSON-LD block detected
  [OK]    FAQPage JSON-LD present         Schema.org/FAQPage JSON-LD found
  [OK]    Entity density                  75.8/1k words (20 entities in 264 words)
  [FAIL]  Image cadence                   0 images for 264 words (target ~1, 1 per 500 words)
  [FAIL]  Answer-first first paragraph    First paragraph is 4 words (too short — target 20-120)
  [OK]    No self-link in related guides  No self-links detected in related section

  > Score: 3 / 8 checks pass  — weak GEO posture
```

### Compress PDF (`/compress-pdf`)

```
auto-geo doctor -- GEO citation readiness audit

  https://patrampdf.karanchauhan.me/compress-pdf
  253 words

  [FAIL]  TL;DR present                   Lead text is 80 words (target 40-60)
  [FAIL]  Question-format H2 headings     0 of 2 are question-format; SOP §3 targets all
  [FAIL]  Article JSON-LD present         No Article JSON-LD block detected
  [OK]    FAQPage JSON-LD present         Schema.org/FAQPage JSON-LD found
  [OK]    Entity density                  59.3/1k words (15 entities in 253 words)
  [FAIL]  Image cadence                   0 images for 253 words (target ~1, 1 per 500 words)
  [FAIL]  Answer-first first paragraph    First paragraph is 4 words (too short — target 20-120)
  [OK]    No self-link in related guides  No self-links detected in related section

  > Score: 3 / 8 checks pass  — weak GEO posture
```

### Split PDF (`/split-pdf`)

```
auto-geo doctor -- GEO citation readiness audit

  https://patrampdf.karanchauhan.me/split-pdf
  260 words

  [FAIL]  TL;DR present                   Lead text is 80 words (target 40-60)
  [FAIL]  Question-format H2 headings     0 of 2 are question-format; SOP §3 targets all
  [FAIL]  Article JSON-LD present         No Article JSON-LD block detected
  [OK]    FAQPage JSON-LD present         Schema.org/FAQPage JSON-LD found
  [OK]    Entity density                  73.1/1k words (19 entities in 260 words)
  [FAIL]  Image cadence                   0 images for 260 words (target ~1, 1 per 500 words)
  [FAIL]  Answer-first first paragraph    First paragraph is 4 words (too short — target 20-120)
  [OK]    No self-link in related guides  No self-links detected in related section

  > Score: 3 / 8 checks pass  — weak GEO posture
```

### PDF to Word (`/pdf-to-word`)

```
auto-geo doctor -- GEO citation readiness audit

  https://patrampdf.karanchauhan.me/pdf-to-word
  304 words

  [FAIL]  TL;DR present                   Lead text is 80 words (target 40-60)
  [FAIL]  Question-format H2 headings     0 of 2 are question-format; SOP §3 targets all
  [FAIL]  Article JSON-LD present         No Article JSON-LD block detected
  [OK]    FAQPage JSON-LD present         Schema.org/FAQPage JSON-LD found
  [OK]    Entity density                  78.9/1k words (24 entities in 304 words)
  [FAIL]  Image cadence                   0 images for 304 words (target ~1, 1 per 500 words)
  [FAIL]  Answer-first first paragraph    First paragraph is 4 words (too short — target 20-120)
  [OK]    No self-link in related guides  No self-links detected in related section

  > Score: 3 / 8 checks pass  — weak GEO posture
```

## Jina Reader extraction check (r.jina.ai)

Rendered the same 5 pages through `https://r.jina.ai/<url>` and confirmed main content, headings, and FAQ text extract cleanly as markdown.

| Page | Extracted chars | Main content / H1 | "How to use" heading | FAQ heading + Q/A text | Missing |
|---|---:|:---:|:---:|:---:|---|
| `/` (homepage) | 4677 | Yes | n/a (homepage) | n/a | None |
| `/merge-pdf` | 2075 | Yes | Yes | Yes (all 3 FAQ Q+As present) | None |
| `/compress-pdf` | 1923 | Yes | Yes | Yes (all 3 FAQ Q+As present) | None |
| `/split-pdf` | 2033 | Yes | Yes | Yes (all 3 FAQ Q+As present) | None |
| `/pdf-to-word` | 2252 | Yes | Yes | Yes (all 3 FAQ Q+As present) | None |

**Pages with missing content:** none.

Note: this check was run against the live deployed pages (pre-regeneration). After regeneration the same structure is preserved, with expanded FAQs (4–6 per tool page) that will be extractable the same way.
