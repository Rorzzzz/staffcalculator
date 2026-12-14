# PROGRESS — staffcalculator.co.uk

## 2026-12-14 (session 2) — site built, not committed
Owner decisions this session:
- Stack: **Astro** (not Next.js). Calculator = small Preact island; rest is static HTML. Future rota/leave app = separate site.
- Design: **v2 handoff** (staffcalculator-handoff/: Apple-style, teal, light + dark, system fonts) replaces DESIGN.md v1.
- Built in this main folder; handoff folder kept as reference.
- Flat URLs (/pro-rata-holiday-calculator); category pages at /holiday, /sick-and-family, /pay, /time-and-hours.
- Irregular hours: headline = GOV.UK rounding (nearest hour if part-hour ≥ 0.5, never rounded down), exact figure shown underneath.
- Rates: 2026/27 now; each rate has a start date in src/data/rates.js and switches automatically. NMW April 2027 already in. Titles show tax year in December, calendar year ("2027") from January — needs a rebuild/deploy in January.
- Built all 33 at once (owner chose this over 2 pages first).

Done:
- 33 calculator pages + homepage (live mini calculator, search) + 4 category pages + how-we-check-figures, privacy, contact, 404. `npm run build` → 42 pages.
- `npm test`: 63 tests pass (GOV.UK worked examples, redundancy ready reckoner, £22,530 max, notice example, SPL examples).
- Checked in Chrome: all 33 islands hydrate and respond to input, no console errors; no sideways overflow at 390px on any page; light + dark.
- SEO check: primary keyword in title, H1, first sentence and meta on all 33; titles ≤ ~62 chars; FAQPage + BreadcrumbList JSON-LD; sitemap + robots.
- All 35 GOV.UK/Acas links return 200. Bank holidays 2025–2028 generated from gov.uk/bank-holidays.json.
- Added 14 Dec: result count-up animation (skipped with reduced motion; screen readers get final value only); "Change leave year" on pro rata (any start month, months listed in leave-year order); exact self-employed Maternity Allowance = (weeks of Class 2 paid × standard + rest × £27) ÷ 13, per DWP DMG 62540–62541 (6 weeks → £104.22). 67 tests.
- From the handoff "Not designed yet" list, built: mobile menu, search results (typing / matches / no results), real Copy (clipboard), Share (mobile), print stylesheet.
- Added 14 Dec (after competitor analysis, research/competitor-analysis.md): guide content for all 33 pages in src/content/guides/{holiday,family,pay,time}.js, merged in src/content/index.js. Each page now has a one-line answer under the H2, search-style question headings (about 120), a "… in common situations" guide section and 3–4 extra FAQs. Main text 782–1,297 words (median 952, was 416–700); 8–10 FAQs per page. JSON-LD adds WebPage (dateModified = rates checked date) and WebApplication (free). "Copy link code" button in each Sources box to help earn links. Every new figure computed with src/lib/calc. Checked: build 42 pages, 67 tests pass, keyword check passes on all 33, no overflow at 390px, light + dark.
- Domain age can't be fixed in code: after launch, earn links (link button, outreach to HR/payroll blogs and forums, maybe an embeddable calculator).
- Added 14 Dec (second content round, owner: "no fluff or filler"): src/content/extra/{holiday,family,pay,time}.js – one or two new H2 sections per page (special cases, law changes, mistakes, disputes, new worked examples), rendered by CalcPage.astro after the guide. Main text now 964–1,695 words (median 1,140). Facts checked on GOV.UK 14 Dec 2026: tribunal deadline 6 months for problems from 1 Oct 2026; unfair dismissal after 6 months from 1 Jan 2027; holiday records 6 years from 6 Apr 2026; 2-year back-pay limit (SI 2014/3322); SSP1/SMP1/SAP1 rules; parental, antenatal and flexible working rules. Key finding: April–March leave years have 10 bank holidays in 2026/27 but only 6 in 2027/28 (England and Wales), so "20 days + bank holidays" gives 26 days – below 28. All 23 new links return 200.
- Added 14 Dec (free resources, owner approved the plan in research/competitor-content-types.md): registry src/data/resources.js, template src/components/site/ResourcePage.astro, index /resources (linked from menu, footer, search and a homepage section).
  - /employment-rates (all 2026/27 + 2027/28 figures from rates.js via src/lib/ratesTable.js, Dataset JSON-LD) and /employment-rates.csv.
  - /employment-law-changes-2027 (month by month, from the GOV.UK Employment Rights Act timeline updated 2 Dec 2026).
  - Templates: /holiday-request-form (counts working days, skips bank holidays, shows the GOV.UK minimum notice date, prints filled or blank), /staff-rota-template (weekly grid, hours after breaks, flags 11h rest / 24h weekly rest / 48h; CSV + print; maths in src/lib/calc/rota.js with tests), /timesheet-template (printable + /timesheet-template.csv with live formulas), /leave-year-end-checklist (tickable, printable).
  - Embeds: /embed/<slug> for all 33 (src/layouts/Embed.astro: noindex, canonical to the full page, Powered-by link, ?theme=light|dark, posts its height to the parent); builder at /embed-a-calculator. /embed/ is left out of the sitemap.
  - Proposed 2027/28 rates (GOV.UK, 11 Nov 2026) are now in rates.js with proposed: true: SSP £127.55; SMP/SPP/SAP/ShPP £201.11 (SMP from Sun 4 Apr 2027); LEL £133; MA £201.11. Calculators switch on the start date and say the rate is proposed. 2026/27 threshold confirmed as £129.
  - Checked: build 83 pages, 70 tests pass, keyword check passes on all 33 calculators and 7 resources, no overflow at 390px on every new page, all internal links resolve, new outside links return 200.
- 14 Dec: LIVE at https://www.staffcalculator.co.uk (Vercel, GitHub Rorzzzz/staffcalculator main auto-deploys; Namecheap DNS A @ 216.150.1.1, CNAME www → Vercel; apex and http 308 to www). Search Console domain property verified, sitemap submitted. IndexNow (Bing etc.): key file in public/, run `npm run build && npm run indexnow` after publishing new or changed pages (or `npm run indexnow -- /path`).

## Next
1. Owner: review on localhost (`npm run dev` → http://localhost:4321). Then approve commit.
2. Owner: buy staffcalculator.co.uk; set up hello@staffcalculator.co.uk (used on Contact page).
3. Private GitHub repo → Vercel (static; vercel.json has cleanUrls) → domain DNS → Search Console + sitemap-index.xml.
4. January 2027: redeploy so titles switch to "2027".
5. Feb–Mar 2027: confirm the proposed 2027/28 rates (remove proposed: true), add the 2027/28 redundancy cap and Class 2 rate, update tests. April 2027: move /employment-rates columns on a year.
6. (Done 14 Dec) Homepage mobile category tabs: on phones the "All calculators" section shows one category at a time; all 33 links stay in the HTML for Google; no-JS and desktop show every card.
