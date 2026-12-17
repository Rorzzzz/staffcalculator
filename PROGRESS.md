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

## 2026-12-15 — 33 more calculators (in progress, not committed)
Owner asked for every calculator that fits the site (research/calculator-candidates.md: 33 new), each with Basic and Advanced modes, then Basic/Advanced on the existing 33, then the long-tail headings work (research/longtail-plan.md).
- Shared: useMode()/ModeSwitch in ui.jsx (choice remembered in localStorage 'sc-mode'); CSS .mode-switch, .pastebox.
- Group 1 DONE (16): carers leave, jury service pay, term time only salary, compressed hours, unpaid parental leave, neonatal care leave, parental bereavement leave, keeping in touch days, unfair dismissal compensation, pay in lieu of notice, statutory guarantee pay, backdated pay, FTE, staff turnover, absence rate, gender pay gap. Maths src/lib/calc/leave2.js + hr.js, tests src/lib/calc/new.test.js (95 pass), content src/content/more-leave.js + more-pay-hr.js, new category 'hr' (/hr-measures). FTE and turnover have no statutory source; CalcPage shows 'Standard HR formula' for them. Build 117 pages; keyword check passes; no overflow at 390/768/1200px; no console errors in either mode.
- Rates added: tribunal limits (2026 order; comp cap removed from 1 Jan 2027), jury service allowances.
- Group 2 DONE (13 tax/payroll: tax.js, payroll.js, taxbits.jsx, content/more-tax.js, tax.test.js – 106 tests pass, build 144 pages, browser-checked at 390px + advanced mode; car fuel benefit left out – 2026/27 multiplier not published) – GOV.UK 2026/27 employer rates checked 15 Dec: PA £12,570; rUK 20/40/45 (37,700 / 125,140); Scotland 19/20/21/42/45/48 (3,967 / 16,956 / 31,092 / 62,430 / 125,140); NI LEL 6,708, PT 12,570, UEL 50,270, ST 5,000, employee 8%/2%, employer 15%; Employment Allowance £10,500; levy 0.5% over £3m (allowance £15,000); student loans Plan 1 26,900, Plan 2 29,385, Plan 4 33,795, Plan 5 25,000 (9%), PGL 21,000 (6%); mileage 55p first 10,000 then 25p (NI 55p all), motorcycle 24p, cycle 20p; auto-enrolment trigger £10,000, qualifying earnings £6,240–£50,270, min 8% (employer 3%); statutory pay recovery 92% / 109% (≤ £45,000 NI).
- Group 3 DONE (4): NHS pay, NHS annual leave, teacher pay, teacher resignation dates (sector.js, content/more-sector.js, sector.test.js). Sources: NHS Employers pay scales 2026/27 (from 1 Apr 2026, England) + TCS Handbook (HCAS, unsocial hours, overtime, leave 27/29/33 + 8); NHSBSA tiers 5.2–12.5% from 1 Apr 2026; STPCD 2026 (dated 14 Oct 2026; Sept 2026 and Sept 2027 ranges); TPS member rates 2026-27 (DfE 2024 valuation report – teacherspensions.co.uk was down); Burgundy Book 4.1/4.2 + DfE Recruiting a headteacher. 112 tests pass, build 152 pages, 66 calculators, browser-checked at 390/1200px + advanced mode.
- Basic/Advanced DONE on 16 of the original calculators (Basic results unchanged – each still matches its page example):
  - New maths in Advanced: SSP (linked spells + company sick pay top-up), holiday pay (52-week average for varying pay + regular overtime/commission), redundancy (enhanced multiplier, uncapped weekly pay, £30k tax-free split), maternity/adoption/paternity/shared parental (employer reclaim 92% or 109% if Class 1 NI ≤ £45,000 – GOV.UK employer rates 2026/27; rates.js tax.recovery).
  - Optional inputs moved to Advanced: holiday entitlement (part days, extra days), hourly rate (days, paid weeks), working time (week by week, reference period, make-up hours), working days (working pattern, skip bank holidays), notice period (contract notice, pay in lieu), part-time holiday (hours), hours (pay, under 18), rest break (next shift), irregular hours (rolled-up pay).
  - Left without modes (already simple, or their page example needs every input): annual leave, holiday accrual, pro rata holiday, overtime, TOIL, day rate, minimum wage, pay rise, pro rata salary, Bradford factor, average weekly earnings, bank holiday, bank holidays 2027, maternity leave, maternity allowance, shift pattern, timesheet.
- NEXT: long-tail keyword mapping across all 66 calculators, then Phase 1 headings and gap-filling.

## Next
1. Owner: review on localhost (`npm run dev` → http://localhost:4321). Then approve commit.
2. Owner: buy staffcalculator.co.uk; set up hello@staffcalculator.co.uk (used on Contact page).
3. Private GitHub repo → Vercel (static; vercel.json has cleanUrls) → domain DNS → Search Console + sitemap-index.xml.
4. January 2027: redeploy so titles switch to "2027".
5. Feb–Mar 2027: confirm the proposed 2027/28 rates (remove proposed: true), add the 2027/28 redundancy cap and Class 2 rate, update tests. April 2027: move /employment-rates columns on a year.
6. (Done 14 Dec) Homepage mobile category tabs: on phones the "All calculators" section shows one category at a time; all 33 links stay in the HTML for Google; no-JS and desktop show every card.

## NHS band pages (15 Dec 2026) – DONE
- Keyword Planner: every band has demand (band 5/6/7 salary 10K–100K; 2/3/4/8a/8b 1K–10K; 8c/8d/9 100–1K), so all 11 get a page.
- /nhs-pay-scales (hub, NhsScales.jsx table, targets "nhs pay scales" / "agenda for change pay scales") + /nhs-band-{2,3,4,5,6,7,8a,8b,8c,8d,9}-salary (NhsPay preset to the band).
- Content generated from rates.js in src/content/nhs-bands.js, so April 2027 rates update all 12 pages. Example roles from NHS Health Careers.
- Band pages are listed:false (not in counts/nav/embed list) but are in the sitemap; hub, band pages and the NHS pay calculator cross-link.
- Cannibalisation rule: band pages = "band X salary/pay" only; hub = pay scales; calculator = "nhs pay calculator".
- Build 165 pages, 112 tests pass, no broken internal links, no overflow at 390px.

## NHS Scotland and Wales pay scales (15 Dec 2026) – DONE
- Volumes (UK): nhs scotland pay scales 1K–10K; Scotland band searches 100–1K; nhs wales pay scales, agenda for change wales, hsc pay scales (NI), band 6 salary NI 100–1K; rest 10–100.
- /nhs-scotland-pay-scales: PCS(AFC)2026/1 Annex B/C (23 Jan 2026), 36-hour week, SPPA tiers Table 2 (Circular 2026/03), Scottish tax. Inflation guarantee: if 2026 CPI averages >2.75% rates rise after Jan 2027 – RECHECK then.
- /nhs-wales-pay-scales: Pay Letter AfC(W) 02/2026 Annex 1 (1 Jun 2026, band 3 entry corrected). No hourly rates (Wales hours not confirmed). NHSBSA tiers, rUK tax.
- Northern Ireland: SKIPPED – no 2026/27 HSC pay circular (3.3% awaits NI Executive budget). Recheck health-ni.gov.uk circulars; add /hsc-pay-scales when published.
- Both listed:false, in sitemap, linked from England hub and band page FAQs. CalcPage "tested against" line now names the real source. 167 pages, 114 tests pass.

## Limits follow-up (15 Dec 2026)
- Company car: free fuel added (multiplier £29,200 2026/27, HMRC EIM25580; rates.tax.fuelMultiplier). 2027/28 £30,200 reported by CIPP – confirm on EIM25580 and add a 2027/28 value in Feb–Mar.
- NHS overtime pension: rule confirmed (NHSBSA: extra hours up to WTE pensionable, overtime above WTE not); FAQ now states it with source.
- TPS tiers confirmed by TP Circular 2026-11. DfE consulted 7 Aug–30 Oct 2026 on rebalanced tiers from April 2027 – watch for final regulations.
- Teacher pay: England only (Wales/Scotland set their own) – check volumes before adding.

## Long-tail run 3 follow-up (15 Dec 2026)
- New tax code calculator (/tax-code-calculator): explains any code (1257L, BR, D0, NT, 0T, K codes, S/C prefixes, W1/M1/X emergency) and compares tax with 1257L.
- Teacher pay: headings now match searches (main pay range M1–M6, upper pay scale U1–U3), new unqualified and leadership pay scale sections, FAQs for M1, M6 and the pay rise.
- NHS: hub heading "Agenda for Change pay rates by band", "When is the next NHS pay rise?", band 5/6/7 nurse salary FAQs.
- Existing pages: minimum wage (full-time yearly salary heading, London FAQ – no higher legal minimum, London Living Wage voluntary); redundancy ("How is redundancy pay calculated?", "Is redundancy pay taxable?" with GOV.UK + HMRC EIM13505 sources); SSP ("How much is SSP per month?"); employer NI ("Who is eligible for Employment Allowance?", from GOV.UK).
- Checks: 116 tests pass, 169 pages build, 0 broken internal links, 0 duplicate headings.
- Remaining per-page gaps: research/longtail-gaps.txt.
- Long-tail fill (all pages): src/content/longtail.js adds about 110 answers to real searches across 60 pages, merged as FAQs (so they appear in FAQ structured data). Highlights: HGV drivers' working time and breaks, Excel NETWORKDAYS, working days in 2026/Aug/Dec, NHS and Burgundy Book teacher maternity pay, P11D deadlines and mandatory payrolling of company cars from 6 April 2027, self-employed NI, auto-enrolment amounts, salary on minimum wage, SSP per day.
- Skipped as off-topic or unverifiable: trade day rates (plumber, electrician), "working days left this year" (would go stale), medicine/meal timings, foreign benefits (SSS, Centrelink), timesheet memes, settlement agreement solicitors/templates.

## 15 Dec 2026 – calculator verification
- Re-checked every calculator's maths against GOV.UK, HMRC manuals, legislation, NHS Employers and the Welsh/Scottish Governments.
- New src/lib/calc/bench.test.js: 34 hand-worked edge cases (expected figures from the official rules, not the code). 150 tests pass.
- Fixes: SSP part-week totals now rounded up to the penny (HMRC); SMP/SAP/SPP earnings threshold now the one in force at the end of the
  qualifying week (HMRC SPM120200) – maternity/adoption show a "could be either" note when April falls in the window; leave-notice text
  corrected to GOV.UK's "+1 day" rule (worker: twice the leave + 1 day; employer refusing: length of leave + 1 day).
- Confirmed correct (no change): NHS Wales +1 day at every service level (28/30/34 + 8); unfair dismissal cap removed from 1 Jan 2027.

## 17 Dec 2026 – review fixes
- Redundancy / unfair dismissal / guarantee pay: limits now follow the date (GB from 6 Apr 2024: £700, 2025: £719, 2026: £751)
  and a "Where you work" choice adds Northern Ireland (£749 → £783 week cap, £123,785 comp cap with no 52-week limit, no 2027 change).
  Sources: Increase of Limits Orders 2024 (SI 2024/213), 2025 (SI 2025/348), NI 2026 (SR 2026/57). Older dates show a note.
- /sitemap.xml now 301s to /sitemap-index.xml; sitemap has lastmod (= CHECKED_ISO).
- Heading full stops drawn by CSS (integrations/heading-dots.mjs) so they're not in the heading text.
- Date fields show "dd/mm/yyyy". Homepage: 8 more most-used links; category counts on phone tabs.
- Not changed: the "second search box" is the header search dialog (hidden until the icon is clicked).

## 17 Dec 2026 – Sponsor licence calculators (new category)
- New category 'Sponsor licence' (/sponsor-licence) with 4 calculators: sponsor reporting deadline, sponsored worker unpaid leave (4-week limit), Skilled Worker salary check, right to work re-check date. Maths in src/lib/calc/sponsor.js, 11 hand-worked tests in sponsor.test.js, content in src/content/sponsor.js.
- Sources: Sponsor guidance Part 2 v10/26 (S3.15–S3.17, S4.19–S4.31), Part 3 v12/26 (C1.13–C1.25, C2.3), glossary v05/26 (working day = not Sat/Sun/UK bank holiday), Appendix Skilled Worker (8 Oct 2026; £41,700 etc., SW 14), Employer's guide to right to work checks (1 Oct 2026).
- Going rates are entered by the user (not stored). Recheck thresholds whenever Appendix Skilled Worker changes; the Home Office updates sponsor guidance several times a year.
- Long-tail check for the sponsor calculators (17 Dec 2026): Google UK autocomplete (2,237 suggestions) + Keyword Planner. Volumes: right to work check 10K–100K; right to work check share code, employer checking service, sponsor licence, sponsor management system 1K–10K; skilled worker salary threshold / minimum salary / going rate, positive verification notice, how long does a right to work check take 100–1K; reporting duties, unpaid leave, PVN how-to, 3C leave, share code validity, part time, extra hours, change of ownership 10–100. Added as headings/FAQs on the matching page. Rule saved: do this for every new calculator.
- Right to work checklist + expiry tracker (/right-to-work-checklist, 17 Dec 2026): first cheap test of the paid app idea (leave + right to work + sponsor). Tracker saves only in the browser (localStorage key sc-rtw-tracker), CSV and .ics calendar downloads. Keyword check: 'right to work checklist' 100–1K; 'tracker' wordings had no measurable volume, so the page targets the checklist. Next: waiting-list sign-up under it around Feb 2027.
