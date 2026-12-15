# Long-tail keyword plan (15 Dec 2026)

## Method
1. Google UK autocomplete (google.co.uk suggestions, hl=en-GB, gl=uk): 63 topic seeds + 26 question starters, each with a–z expansions = 2,112 lookups → 15,907 suggestions.
2. Filtered to UK, work-related phrases (removed other countries, other meanings, brands, jobs searches) + the 66 phrases suggested by another AI → 12,371 phrases.
3. Google Keyword Planner, UK, Dec 2025 – Nov 2026, 5 batches → **5,891 phrases with search data**:
   100K–1M: 4 · 10K–100K: 53 · 1K–10K: 148 · 100–1K: 739 · 10–100: 4,691.
4. Each phrase assigned to the one page that should own it (rules in order, first match wins) → `longtail-keyword-map.tsv`.
5. Each page's top 25 phrases (100+/mo) checked against the words and headings on the live page → `longtail-gaps.txt`.

Keyword Planner groups close variants (same volume shown for "how much ssp per week" and "how much is ssp per week"), so volumes are per cluster, not additive.

## What the data says
- **The 33 existing pages already own most of the demand.** 5,000+ of the 5,891 phrases map to an existing page. The biggest clusters: SSP (362 phrases), overtime (379), redundancy (281), hourly rate (291), working days (272), hours (263), holiday entitlement (250), minimum wage (214).
- **Most long-tail searches are questions**, not "calculator" searches: "how much ssp per week", "how is redundancy calculated", "how many working days in a year uk", "how long is maternity leave in the uk".
- **Pages mention the words but rarely use the exact question as a heading.** Hourly rate: 0 of its top 25 phrases as an exact heading. Redundancy: 1/25. Working days: 1/25. Maternity leave: 1/25.
- **Real content gaps with big volume:** minimum wage yearly salary / London / Scotland / Wales (10K–100K each), "is redundancy pay taxable" (1K–10K), "how many working days left this year", "notice period meaning" (1K–10K), "bradford factor chart", "how much holiday have I accrued".
- **A few new topics have real demand and a different intent** from any existing page (below).

## The rule that prevents cannibalisation
One search intent = one URL. `longtail-keyword-map.tsv` is the source of truth.
1. A variant of a question an existing page answers goes on **that** page, as a heading or FAQ. Never a new page.
2. A new page only when (a) the cluster has 100+ searches/month and (b) Google's results for it differ from the parent page's results (different intent). Check (b) with a live search before building.
3. A page's title and H1 never contain another page's primary keyword. Mention it in the body and link to it.
4. Year-specific searches go to the year page ("bank holidays 2027"); general ones to the calculator ("how many bank holidays a year uk").
5. Rate lookups ("ssp rate", "minimum wage 2026") belong to the calculator page for that rate. The employment rates page is the summary that links out; it doesn't target individual rate phrases in headings.
6. Monthly: in Search Console, check queries where two of our URLs both get impressions. If one appears, strengthen the owner and point the other at it.

Known overlaps to keep apart:
| Searches | Owner | Not |
|---|---|---|
| "maternity leave for fathers", "maternity leave for men" | paternity-leave-calculator | maternity-leave-calculator |
| "how much is maternity leave pay" | maternity-pay-calculator | maternity-leave-calculator |
| "how many bank holidays in 2026", "...a year uk" | bank-holiday-calculator | bank-holidays-2027 |
| "how many bank holidays in 2027" | bank-holidays-2027 | bank-holiday-calculator |
| "holiday entitlement", "how many days holiday am I entitled to" | holiday-entitlement-calculator | annual-leave-calculator |
| "annual leave calculator/entitlement" | annual-leave-calculator | holiday-entitlement-calculator |
| "hours calculator", "working hours calculator" | hours-calculator | timesheet-calculator |
| "timesheet calculator", "timesheet hours calculator" | timesheet-calculator | hours-calculator |
| "rest period between shifts", "hours between shifts" | rest-break-calculator | shift-pattern-calculator |
| "part time salary calculator" | pro-rata-salary-calculator | hourly-rate-calculator |

## Phase 1 – existing pages (now; no new URLs, so no cannibalisation risk)
Add exact-question headings and FAQs, and fill the content gaps. Only where the page can give a real, sourced answer; skip noise (memes, dress patterns, brand names, crossword clues).

| Page | Add (searches/month) |
|---|---|
| minimum-wage-calculator | Yearly and monthly salary on minimum wage, full time (10K–100K); "Is minimum wage different in London / Scotland / Wales?" – no, one UK rate; London Living Wage is voluntary (10K–100K each); minimum wage 2027 table near the top |
| redundancy-calculator | "How is redundancy pay calculated?" (1K–10K); "Is redundancy pay taxable?" – first £30,000 tax-free (1K–10K); "statutory redundancy rules" summary |
| ssp-calculator | "How much is SSP per week / per day / per month?" as headings (1K–10K); "Am I entitled to SSP?"; "How is SSP calculated?" |
| hourly-rate-calculator | "How to calculate hourly rate from annual salary" (1K–10K, many wordings); "hourly to salary" worked table |
| working-days-calculator | "How many working days in a year UK / in 2026 / in 2027" (10K–100K); "How many working days are left this year?"; "What is a business day?" |
| hours-calculator | "How many hours a week is full time?" (1K–10K); hours and minutes to decimal table |
| maternity-pay-calculator | "How much maternity pay will I get?" heading (10K–100K cluster); "Is maternity pay taxed?" |
| maternity-leave-calculator | "How long is maternity leave in the UK?" (1K–10K); KIT days (100–1K) |
| paternity-leave-calculator | "Paternity leave for fathers in England – how long?" (10K–100K cluster); self-employed paternity pay (1K–10K) |
| holiday-entitlement-calculator | "How many days holiday am I entitled to?" heading (1K–10K); apprentices; Scotland (same rules) |
| holiday-accrual-calculator | "How much holiday have I accrued?"; "How much holiday do you accrue per month?" |
| notice-period-calculator | "What does notice period mean?" (1K–10K); "How much notice does my employer have to give?" |
| bradford-factor-calculator | Score chart / trigger table |
| holiday-pay-calculator | "How much holiday pay am I entitled to?"; holiday pay on overtime |
| part-time-holiday-calculator | "Part time workers' holiday entitlement" heading; bank holidays for part-timers (link to bank holiday page) |
| irregular-hours-holiday-calculator | "Do zero hours workers get holiday pay?" heading; term-time workers |
| rest-break-calculator | "How many hours rest between shifts?" heading |
| pro-rata-salary-calculator | "What does pro rata salary mean?"; "part time salary calculator" in a heading |
| overtime-calculator | "What is time and a half / double time?" |
| bank-holidays-2027 | Scotland / Wales / Northern Ireland 2027 lists as headings; 2027 and 2028 |

## Phase 2 – new long-tail pages (after Phase 1; check intent with a live search first)
| New page | Searches/month | Why it's a separate page |
|---|---|---|
| Employer NI calculator (incl. cost of employing someone) | 9 phrases at 1K–10K, 9 at 100–1K | Different calculation and searcher (employer payroll cost); nothing on the site covers it |
| NHS annual leave calculator (Agenda for Change) | 2 at 1K–10K, 16 at 100–1K | NHS rules differ (27/29/33 days by service, bank holidays in hours); a small competitor ranks on it |
| Payment in lieu of notice (PILON) calculator | 10 at 100–1K | Different question from "how much notice": how much is paid and how it's taxed |
| Teacher notice / resignation dates | 2 at 1K–10K, ~10 at 100–1K | Teachers' resignation deadlines (31 Oct / 28 Feb / 31 May) differ from statutory notice |

## Phase 3 – after Search Console data (Feb–Mar 2027)
Only if Search Console shows our pay pages getting impressions for these:
- Tax-based calculators: take-home pay, bonus tax (1K–10K), salary sacrifice (1K–10K), student loan repayment (10K–100K). They need an income tax/NI engine (with Scotland's bands), so build them as one batch.
- "What changes in April 2027" guide (already planned).
- Bank holidays 2028 page (in 2027, when "2028" searches rise).

Out of scope (employment-rights questions, not calculations): jury duty pay, compassionate leave, "can my employer reduce my pay". Revisit only if the site adds guides.

## How the big keywords get won
Long-tail pages rank first because fewer strong sites compete. The head terms ("holiday entitlement calculator", "statutory sick pay", "minimum wage uk") follow from:
1. Each long-tail heading and new page links up to its main calculator with the head keyword as link text (hub and spoke).
2. Head pages keep the head keyword in slug, title, H1, first sentence and meta (already done).
3. Links from other sites (embeds, outreach). This is the slow part: expect 3–6 months.

## Update – all 82 pages (15 Dec 2026, run 3)
Same method, extended to every page now on the site (66 calculators, NHS pay scales hub, 11 NHS band pages, NHS Scotland and Wales pay scales).
- Phrases: 7,982 with Keyword Planner UK volumes (runs 1–2: all suggestions; run 3: 4,586 new suggestions for NHS bands/nations, teacher pay points and tax codes, of which the 100+/month ones were kept). 7,022 mapped rows in longtail-keyword-map.tsv, one page each. Rules: longtail-classify.cjs (first match wins).
- Gaps per page (top phrases whose words are missing from the page, and the questions people ask): longtail-gaps.txt. 61 of 78 checked pages have at least one uncovered 100+/month phrase.

### New finding: tax codes – no page yet
86 phrases. "tax code", "1257L tax code", "BR tax code" are each 10K–100K/month; 39 more at 1K–10K (K code, 0T, D0, M1/W1 emergency codes, "is my tax code wrong", "tax code checker"). Distinct intent from take-home pay (people want what their code means and whether it's right). Candidate page: /tax-code-calculator (decode any code, allowance, emergency basis, what it does to monthly pay). Our tax engine already parses codes.

### Other findings
- Teacher pay: "teacher pay scale" 10K–100K plus main/upper/leadership/M1–M6/unqualified at 1K–10K – the current teacher pay calculator page needs scale-point headings (or a teacher pay scales hub like the NHS one). Scotland/Wales teacher pay searches exist (1K–10K) but are out of scope (England only).
- NHS: "agenda for change pay rates/bands", "nhs salary banding", "band X nurse salary" (1K–10K) → hub and band pages need "nurse" wording and a "pay rise 2027" line once published.
- Not ours (left unmatched on purpose): IR35, umbrella companies, tronc (contractor/hospitality topics); probation period (1K–10K) mapped to notice period FAQs.
- Northern Ireland (HSC) searches held back until the 2026/27 HSC circular exists.
