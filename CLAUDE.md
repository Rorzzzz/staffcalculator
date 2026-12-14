# StaffCalculator (staffcalculator.co.uk) — CLAUDE.md
Read this, then SPEC.md, staffcalculator-handoff/HANDOFF.md and PROGRESS.md, at the start of every session.

## What this is
A separate project from PassTheUKTest (G:\Users\Rorz\lifeinuk). Never edit the passtheuktest repo from here.
Free UK employer/employee calculators (holiday, pay, sick pay, family leave, working time). 33 pages planned.
Owner decisions:
- Name/domain: staffcalculator.co.uk (owner buys it; was unregistered 13 Dec 2026). Optional staffcalculator.uk redirect.
- NO ADS at launch (14 Dec 2026) — grow traffic first; ads later; niche rota/leave subscription app after that.
- Build all 33 calculators in one go, each tested against GOV.UK figures before launch.

## Files
- SPEC.md — keyword → page map (exact primary keyword per page, volumes, competition, GOV.UK sources) + verified 2026/27 rates.
- staffcalculator-handoff/ — APPROVED v2 design (HANDOFF.md = tokens, behaviour; design/*.dc.html = mockups). Supersedes DESIGN.md (v1, kept for history).
- research/ — all keyword/SERP/competitor research (findings.md is the summary; volumes_uk.tsv, variants_vol.tsv, serp_idea1.tsv raw).

## Code map
- src/data/rates.js — every statutory figure + GOV.UK source + start date; rateOn(key, date) picks the one in force.
- src/data/bankHolidays.js — generated from gov.uk/bank-holidays.json (2025–2028).
- src/data/calculators.js — registry: slug, keyword, title, meta, sources, related. Drives pages, nav, search, sitemap.
- src/content/*.js — per-page formula, worked example, rules, FAQs.
- src/lib/calc/*.js — pure maths + tests (`npm test`). holidayCalc.js came from the handoff.
- src/components/calc/*.jsx — one Preact island per calculator; ui.jsx = shared controls/result panel.
- src/components/site/CalcPage.astro — page template; src/pages/<slug>.astro — one per calculator.

## Stack (owner decision 14 Dec 2026: Astro, not Next.js)
Astro static site, calculators as small interactive islands (only the calculator box loads JS), Vercel. System fonts only; light + dark themes (v2 design in staffcalculator-handoff/). Private GitHub repo (owner wants ALL repos private).
Why Astro: content-heavy SEO site where speed on phones matters most; the future rota/leave subscription app will be a separate site (can use Next.js then).
- Rates in ONE file src/data/rates.js, each value with its GOV.UK source URL + checked date.
- Pure calculation functions in src/lib/calc/, unit-tested against GOV.UK worked examples.
- One registry (src/data/calculators.js) drives pages, metadata, sitemap, internal links.

## Working rules
- Propose before shipping: owner approves before commit/push/deploy. `npm run build` must pass.
- Every figure links to its GOV.UK source; "Rates checked {date}" on every page; disclaimer "Guidance only – not legal advice".
- Primary keyword in slug, title, H1, first sentence, meta description. No two pages share intent.
- Don't enter passwords/payment details; owner buys the domain and connects Vercel DNS.
