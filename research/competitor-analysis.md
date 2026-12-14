# StaffCalculator vs the 20 top-ranked calculator sites (14 Dec 2026)

## What was compared
- **Rivals:** the 21 sites that appear most often on Google page 1 (google.co.uk) across our 33 keywords (from `serp_idea1.tsv`). For each, the page that ranks for our most important keyword.
  - Architecture Social was dropped because its security check blocks automated visits; whatifhr.co.uk replaced it.
  - calcmymoney.co.uk was added as a pure calculator site.
- **Our pages:** 8 matching calculator pages plus the homepage, taken from the built site (`dist/`).
- **Checks:**
  1. What Google sees in the server HTML: title, headings, word count, FAQs, structured data, GOV.UK links, stated tax year, out-of-date rates.
  2. Page weight: HTML plus every script and stylesheet the HTML loads, compressed.
  3. Live browser timings on the rival sites this browser could open (GOV.UK, CharlieHR, Team Today, Timetastic, Acas).
- **Limits:**
  - Word counts include menus and footers, so the gap is a little smaller than it looks.
  - "Third-party scripts" counts only scripts named in the HTML. Tag managers add more once the page runs: CharlieHR loaded 28 outside services in the browser.
  - Backlinks and domain strength were not measured; that needs a paid SEO tool.
  - Google's PageSpeed service was at its daily limit, so its scores aren't included.

## The data
| Site | Our keywords it ranks for | Best position | Words | Headings (H2) | FAQs | Structured data | GOV.UK links | States 2026/27 | Weight (KB) | 3rd-party scripts | Sells a product |
|---|---|---|---|---|---|---|---|---|---|---|---|
| gov.uk | 37 | 1 | 96* | – | – | Breadcrumb | – | – | 83 | 0 | – |
| charliehr.com | 14 | 2 | 4,513 | 20 | 11 | WebApplication | 0 | – | 277 | 8 (28 live) | Yes |
| citation.co.uk | 14 | 2 | 1,807 | 10 | 3 | FAQ, Breadcrumb | 0 | Yes | 389 | 7 | – |
| team-today.com | 11 | 3 | 2,056 | 17 | 11 | WebApp, FAQ, Breadcrumb | 3 | Yes | 53 | 0 | Yes |
| breathehr.com | 11 | 2 | 4,162 | 17 | 7 | FAQ, Breadcrumb | 1 | **Says 2025/26** | 223 | 3 | Yes |
| timetastic.co.uk | 9 | 3 | 1,675 | 9 | 0 | FAQ, WebApp | 1 | – | 743 | 9 | Yes |
| moorepay.co.uk | 9 | 2 | 1,607 | 7 | 10 | Breadcrumb | 1 | – | 580 | 7 | Yes |
| acas.org.uk | 9 | 2 | 888 | 9 | 0 | – | 1 | Yes | 131 | 0 | Yes |
| timetally.uk | 8 | 1 | 4,950 | 16 | 11 | Breadcrumb | 6 | Yes | 389 | 0 | Yes |
| nhsleavecalculator.co.uk | 7 | 4 | 675 | 5 | 0 | WebApp, FAQ, Breadcrumb | 2 | Yes | 34 | 1 | – |
| bizimply.com | 6 | 7 | 1,337 | 10 | 7 | Breadcrumb | 1 | – | 365 | 0 | Yes |
| sage.com | 6 | 5 | 3,195 | 12 | 9 | Breadcrumb | 4 | – | 132 | 2 | – |
| employerscalculator.co.uk | 5 | 2 | 2,056 | 4 | 9 | WebApp, FAQ, HowTo | 4 | Yes | 479 | 2 | Yes |
| croner.co.uk | 4 | 3 | 6,145 | 3 | 0 | – | 0 | – | 680 | 0 | Yes |
| calculator.net | 3 | 1 | 456 | 1 | 0 | – | 0 | – | 56 | 3 | – |
| calculatorsoup.com | 3 | 2 | 1,028 | 2 | 0 | – | 0 | Yes | 487 | 3 | – |
| thesalarycalculator.co.uk | 3 | 1 | 2,191 | 3 | 1 | – | 2 | – | 720 | 5 | – |
| brighthr.com | 3 | 2 | 582 | 6 | 2 | – | 0 | – | 557 | 0 | Yes |
| omnicalculator.com | 2 | 1 | 2,278 | 12 | 6 | FAQ | 0 | – | 1,468 | 0 | – |
| whatifhr.co.uk | 2 | 6 | 844 | 7 | 11 | WebApp | 1 | Yes | 41 | 0 | Yes |
| calcmymoney.co.uk | 3 | 3 | 0** | 0 | 0 | – | 0 | – | 92 | 0 | – |
| **StaffCalculator (8 pages)** | – | – | **416–700** | **5** | **6–7** | FAQ, Breadcrumb | **3–7** | **Yes** | **~31** | **0** | No |

\* GOV.UK's calculator is a start page; the questions come one at a time on later pages.
\** calcmymoney builds the whole page with JavaScript, so its server HTML has no text.

Rival medians: 1,807 words, 9 H2 headings, 6 FAQs, about 365 KB.

## Where we win
1. **Speed and weight.** About 31 KB a page, against a rival median of about 365 KB. Timetastic weighs 743 KB and Omni 1.5 MB. We load no third-party scripts, while 13 of 21 rivals load 1–9, plus tag-manager extras. On phones this is our clearest advantage, and Google counts speed (Core Web Vitals) when ranking.
2. **Up-to-date and dated.** Every page says "Updated for 2026/27 · Checked against GOV.UK on 13 Dec 2026".
   - Only 8 of 21 rivals mention 2026 at all.
   - Breathe HR's holiday page still says 2025/26.
   - CharlieHR, Timetastic, Moorepay, Sage and Bizimply give no date.
3. **Sources.** Each page links to 3–7 GOV.UK pages. Seven rivals link to none, including CharlieHR and Citation, the top two non-government results.
4. **No sales pitch.** 12 of 21 rivals push demos, trials or newsletters. CharlieHR puts a "Book a demo" panel right next to the result. We have nothing in the way.
5. **The calculator comes first.**
   - On our desktop page the result shows about 460px down and the first control about 520px down, both on the first screen.
   - Timetastic's calculator starts about 1,950px down, under a sales section.
   - CharlieHR's starts about 800px down.
6. **Correctness features most rivals lack:**
   - GOV.UK rounding for irregular hours, with the exact figure shown too.
   - Leave years that start in any month.
   - The exact self-employed Maternity Allowance formula from DWP's guidance.
   - Rates that switch automatically each April.
   - Worked examples taken from GOV.UK.
7. **Range.** 33 calculators in one consistent design. Most rivals have 1–10, and several have one.

## Where we lose
1. **Content depth (the biggest gap we can fix ourselves).** Our pages have about 400–700 words. Pages that rank in the top 3 usually have 1,600–5,000: CharlieHR 4,513, Timetally 4,950, Breathe 4,162, Sage 3,195, Team Today 2,056. Google treats depth as a sign of usefulness on these searches.
2. **Headings that miss searches.** Our 5 headings are generic ("How it's worked out.", "Common questions."). Rivals use 9–20 headings that match what people actually search. Topics they cover that we don't give their own section:
   - How do you calculate holiday pro rata? (as a question heading)
   - Starting part-way through the year / leaving part-way through
   - Working in hours instead of days; part days
   - Compressed hours (full-time hours on 4 days)
   - Term-time and part-year workers
   - "The bank holiday problem" for part-timers
   - Carrying leave over; leave not taken
   - Booking holiday in part days; can an employer choose when leave is taken?
   - Holiday pay: 52-week average, rolled-up pay
3. **Domain strength.** The top rivals are established brands with years of links: GOV.UK, Acas, Sage, Citation, CharlieHR, Breathe. Our domain is brand new with no links. This is the main reason a new site starts lower, and page content alone can't fix it.
4. **Structured data.**
   - 6 rivals mark their calculator up as WebApplication and 7 publish a dateModified. We do neither.
   - Employers Calculator also adds HowTo steps.
5. **Named expertise.** Sage, Breathe and NHS Leave Calculator name an author. We don't name anyone yet. This must be a real person: a name can't be invented.
6. **What we can't beat.** GOV.UK holds position 1 on almost every keyword, and every search checked shows a Google AI Overview. A realistic target is positions 2–5. Pages should open with a clear one-line answer that the AI Overview can quote.

## Scorecard (out of 10)
| | StaffCalculator | Best rival | Typical rival |
|---|---|---|---|
| Speed / page weight | **10** | 9 (Team Today, whatifhr) | 5 |
| Accuracy and freshness of figures | **9** | 8 (Timetally, Team Today) | 6 |
| Sources and trust | 8 | 8 (Timetally) | 4 |
| Calculator usability (first screen, no clutter) | **9** | 8 (Team Today) | 6 |
| Content depth | 4 | **10** (CharlieHR, Timetally) | 7 |
| Headings that match searches | 3 | **9** (Team Today, Breathe) | 7 |
| Structured data | 6 | **9** (Employers Calculator) | 5 |
| Domain strength / backlinks | 1 | **10** (GOV.UK, Sage) | 8 |
| **Overall** | **6.3** | – | **6.0** |

We already beat rivals on everything about the calculators themselves. We lose on content depth, search-matching headings and the age of the domain.

## Recommended fixes, by priority
**Before launch (on the page, so we control it):**
1. **Turn the generic headings into search-matching ones** on all 33 pages. For example: "How to calculate pro rata holiday", "Pro rata holiday rules in the UK", "Pro rata holiday calculator FAQs". Cheap, and it touches every page.
2. **Deepen the 10 highest-traffic pages to about 1,200–1,800 words** of real help. Add a short worked scenario for each gap listed above, not filler. The pages: holiday entitlement, annual leave, pro rata, holiday pay, accrual, SSP, maternity pay, hours, pro rata salary, redundancy.
3. **Open each page with a one-line answer**, e.g. "Full-time staff get 28 days (5.6 weeks) a year, including bank holidays." Google's AI Overview and featured snippets quote lines like this.
4. **Add WebApplication structured data and a dateModified date** to every calculator page.

**After launch:**
5. **Earn links**:
   - An embeddable "holiday calculator" widget that links back to us.
   - Getting listed on HR, payroll and small-business resource pages.
   - Answering questions in HR forums.
   - A short yearly "2027/28 rates" explainer that others can cite.
6. **Name a reviewer**, if there's a real person with HR or payroll experience.
7. **Use Google Search Console** to see which questions bring visitors, then add those as sections and FAQs.

## What was fixed (14 Dec 2026, all 33 pages)
- **Length:** main text now 782–1,297 words per page (median 952), up from 416–700. Still below the rival median of 1,807. More words only where they answer real questions; no filler.
- **Headings:** about 120 headings rewritten as the questions people search (e.g. "How do you calculate holiday pro rata?"). New topics covered: starting or leaving mid-year, hours-based leave, compressed hours, term-time staff, part-timers and bank holidays, carry-over, and similar per page.
- **Quotable answer:** each page opens its explanation with a one-line answer for Google's summaries.
- **FAQs:** 8–10 per page (rival median 6).
- **Labels for Google:** WebPage with dateModified, WebApplication (free calculator), BreadcrumbList, FAQPage on every calculator.
- **Domain age:** can't be fixed in code. Added a "Copy link code" button on every calculator; real fix is links earned after launch.


## Re-ranking after the fixes (14 Dec 2026)
Same 8 calculator pages re-measured from the new build with the same script as the rivals:
- Words 811–1,320 (were 416–700). 6 H2 plus 8–12 question H3 headings. 14–17 question headings/FAQs (were 6–7). 4–11 GOV.UK links.
- Structured data: WebPage (dateModified), WebApplication, BreadcrumbList, FAQPage.
- Weight about 35 KB compressed (was about 31 KB). Still no third-party scripts.

On-page score (average of 8 measures, each 0–10): depth (words ÷ 1,800), headings (H2s ÷ 9), FAQs (÷ 8), structured data types (÷ 3), GOV.UK links (÷ 3), states the current tax year, speed (weight minus third-party scripts), no sales pitch.

| Rank | Site | Score |
|---|---|---|
| 1 | team-today.com | 9.4 |
| **2** | **StaffCalculator (now)** | **9.1** |
| – | StaffCalculator (before the fixes) | 7.9 |
| 3 | timetally.uk | 7.8 |
| 3 | sage.com | 7.8 |
| 3 | employerscalculator.co.uk | 7.8 |
| 6 | nhsleavecalculator.co.uk | 6.9 |
| 7 | whatifhr.co.uk | 6.8 |
| 8 | citation.co.uk | 6.4 |
| 9 | breathehr.com | 6.1 |
| 10 | bizimply.com, omnicalculator.com | 5.6 |
| 12 | charliehr.com | 5.3 |
| 13 | moorepay.co.uk | 5.2 |
| 14 | acas.org.uk | 5.0 |
| 15 | timetastic.co.uk | 4.7 |
| 16 | thesalarycalculator.co.uk | 4.3 |
| 17 | calculatorsoup.com | 3.8 |
| 18 | gov.uk | 3.4 |
| 19 | calculator.net | 3.1 |
| 20 | calcmymoney.co.uk | 2.9 |
| 21 | croner.co.uk | 2.8 |
| 22 | brighthr.com | 2.7 |

This scores the page only. GOV.UK scores low here but holds position 1 on almost every keyword because of domain authority, which this table leaves out. Our weakest measures are now depth (about 1,050 words against 1,800) and H2 count (6 against 9).

Updated scorecard: speed 10, accuracy 9, sources 9, usability 9, content depth 7 (was 4), headings 8 (was 3), structured data 9 (was 6), domain strength 1. **Overall 7.8 (was 6.3; typical rival 6.0).**
