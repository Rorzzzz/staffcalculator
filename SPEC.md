# staffcalculator.co.uk — Project spec (v1, 14 Dec 2026)

UK employer & employee calculators. NO ADS at launch (owner, 14 Dec 2026): grow traffic first; ads later, then a niche rota/leave app.
Research: E:\sites\staffcalc\research\ (findings.md, variants_vol.tsv, serp_idea1.tsv).

## 1. Keyword rules (non-negotiable)
1. **One primary keyword per page**, chosen as the highest-volume exact phrase from Google Keyword Planner (UK, Dec 2026). It goes in: URL slug, `<title>` (start), H1, first sentence, meta description, calculator heading.
2. Secondary keywords = close variants with the same intent (same SERP). They appear in H2s / FAQ questions / body naturally. Never give two pages the same primary or overlapping intent (no cannibalisation).
3. Title pattern: `{Primary Keyword} UK 2026/27 – {benefit} | StaffCalculator` (≤60 chars where possible).
4. Every figure on a page links to the GOV.UK page it comes from ("Source: GOV.UK – …"), plus a "Rates checked: {date}" line. Rates live in ONE file (`src/data/rates.js`) with a source URL beside each value.
5. Each page: calculator above the fold → result → "How it's calculated" (formula) → worked example → rules explained → FAQs (from People Also Ask) → sources → related calculators.

## 2. Keyword → page map (33 pages)
Vol = UK monthly searches (Keyword Planner range). Comp = page-1 competition from our SERP checks (Easier / Medium / Hard / n.c. = not checked).

### Holiday & leave
| # | URL | Primary keyword | Vol | Secondary keywords (same page) | Comp | GOV.UK sources |
|---|---|---|---|---|---|---|
| 1 | /holiday-entitlement-calculator | holiday entitlement calculator | 10K–100K | holiday calculator (10K–100K), holiday allowance calculator (10K–100K), annual leave entitlement calculator, holiday entitlement calculator hours | Hard | gov.uk/holiday-entitlement-rights/entitlement ; /calculate-leave-entitlement |
| 2 | /annual-leave-calculator | annual leave calculator | 10K–100K | annual leave calculator uk (1K–10K, bid £15.53) — intent: leave remaining/booked | Medium | gov.uk/holiday-entitlement-rights/entitlement |
| 3 | /pro-rata-holiday-calculator | pro rata holiday calculator | 1K–10K | pro rata annual leave calculator, pro rata holiday entitlement, holiday entitlement for new starters | Easier | gov.uk/holiday-entitlement-rights/calculate-leave-entitlement |
| 4 | /part-time-holiday-calculator | part time holiday calculator | 100–1K | part time holiday entitlement, part time annual leave calculator | Medium | gov.uk/holiday-entitlement-rights/entitlement |
| 5 | /holiday-pay-calculator | holiday pay calculator | 1K–10K | holiday pay calculator uk, how is holiday pay calculated | Easier | gov.uk/holiday-entitlement-rights/holiday-pay |
| 6 | /irregular-hours-holiday-calculator | irregular hours holiday calculator | 10–100 | 12.07 holiday calculator, zero hours holiday calculator, casual worker holiday pay calculator | Medium | gov.uk/holiday-entitlement-rights/calculate-leave-entitlement ; /holiday-pay |
| 7 | /holiday-accrual-calculator | holiday accrual calculator | 1K–10K | accrued holiday calculator, unused holiday pay calculator, holiday pay on leaving | Hard | gov.uk/holiday-entitlement-rights/calculate-leave-entitlement |
| 8 | /bank-holiday-calculator | bank holiday calculator | 10–100 | bank holiday entitlement calculator, part time bank holidays | Easier | gov.uk/bank-holidays ; /holiday-entitlement-rights/entitlement |
| 9 | /bank-holidays-2027 | bank holidays 2027 | n.m. (very large; check) | bank holidays 2027 uk/england/scotland/northern ireland | Easier (small sites ranking) | gov.uk/bank-holidays |
| 10 | /toil-calculator | toil calculator | 10–100 | time off in lieu calculator | Easier | gov.uk/holiday-entitlement-rights ; acas (secondary) |

### Sickness & family
| # | URL | Primary | Vol | Secondary | Comp | GOV.UK sources |
|---|---|---|---|---|---|---|
| 11 | /ssp-calculator | ssp calculator | 1K–10K | statutory sick pay calculator (1K–10K), sick pay calculator (1K–10K) | Easier | gov.uk/statutory-sick-pay/what-youll-get ; /employers-sick-pay/entitlement |
| 12 | /bradford-factor-calculator | bradford factor calculator | 1K–10K | bradford factor (1K–10K) | Easier | (no GOV.UK rule – cite ACAS/CIPD as explanation) |
| 13 | /maternity-pay-calculator | maternity pay calculator | 1K–10K | statutory maternity pay calculator, smp calculator | Easier | gov.uk/maternity-pay-leave/pay ; /employers-maternity-pay-leave ; /maternity-pay-leave/eligibility |
| 14 | /maternity-leave-calculator | maternity leave calculator | 1K–10K | maternity leave dates calculator | Easier | gov.uk/employers-maternity-pay-leave |
| 15 | /paternity-leave-calculator | paternity leave calculator | 100–1K | paternity pay calculator | Easier | gov.uk/paternity-pay-leave/pay ; /leave |
| 16 | /shared-parental-leave-calculator | shared parental leave calculator | 100–1K (bid £8.48) | shared parental pay calculator | n.c. | gov.uk/shared-parental-leave-and-pay |
| 17 | /adoption-pay-calculator | adoption pay calculator | 10–100 | adoption leave calculator | n.c. | gov.uk/adoption-pay-leave/pay |
| 18 | /maternity-allowance-calculator | maternity allowance calculator | 100–1K | — | n.c. | gov.uk/maternity-allowance/what-youll-get |

### Pay
| # | URL | Primary | Vol | Secondary | Comp | GOV.UK sources |
|---|---|---|---|---|---|---|
| 19 | /hourly-rate-calculator | hourly rate calculator | 10K–100K | salary to hourly calculator (1K–10K), hourly to salary calculator | Easier (thesalarycalculator #1, omni, givver, workmax) | gov.uk/national-minimum-wage-rates (context) |
| 20 | /pro-rata-salary-calculator | pro rata salary calculator | 1K–10K | pro rata calculator (1K–10K), part time salary calculator (1K–10K) | Easier | — (maths); gov.uk/part-time-worker-rights |
| 21 | /overtime-calculator | overtime calculator | 1K–10K | overtime pay calculator, time and a half calculator | Easier | gov.uk/overtime-your-rights |
| 22 | /minimum-wage-calculator | minimum wage calculator | 100–1K (bid £10.59) | national minimum wage calculator, living wage calculator | Easier | gov.uk/national-minimum-wage-rates |
| 23 | /day-rate-calculator | day rate calculator | 1K–10K | day rate to salary calculator | n.c. | — |
| 24 | /redundancy-calculator | redundancy calculator | 10K–100K | redundancy pay calculator (1K–10K), statutory redundancy pay calculator | Hard (gov, MoneyHelper, Citation, CAB, ACAS; redundancycalc.uk #8) | gov.uk/redundancy-your-rights/redundancy-pay ; /calculate-your-redundancy-pay |
| 25 | /notice-period-calculator | notice period calculator | 100–1K | notice period calculator uk | Easier | gov.uk/dismissal/notice-periods-payments ; /handing-in-your-notice |
| 26 | /pay-rise-calculator | pay rise calculator | 1K–10K | pay increase calculator (1K–10K), percentage pay rise calculator | Easier (architecturesocial #1, payrisetakehome, salarymap) | — (maths) |
| 27 | /average-weekly-earnings-calculator | average weekly earnings calculator | 10–100 | AWE for SMP/SSP | n.c. | gov.uk/employers-maternity-pay-leave ; /employers-sick-pay |

### Time & working hours
| # | URL | Primary | Vol | Secondary | Comp | GOV.UK sources |
|---|---|---|---|---|---|---|
| 28 | /hours-calculator | hours calculator | 10K–100K | work hours calculator (10K–100K), time calculator hours | Easier/Medium | gov.uk/rest-breaks-work (break note) |
| 29 | /timesheet-calculator | timesheet calculator | 1K–10K | weekly hours calculator (1K–10K), time card calculator (1K–10K) | Easier | gov.uk/maximum-weekly-working-hours |
| 30 | /working-days-calculator | working days calculator | 1K–10K | working days calculator uk, business days calculator (1K–10K) | Easier | gov.uk/bank-holidays |
| 31 | /shift-pattern-calculator | shift pattern calculator | 100–1K | shift calculator, 4 on 4 off calculator | Easier | gov.uk/night-working-hours ; /rest-breaks-work |
| 32 | /working-time-calculator | working time directive calculator | 10–100 | 48 hour week calculator, average weekly hours calculator | n.c. | gov.uk/maximum-weekly-working-hours |
| 33 | /rest-break-calculator | rest break calculator | 10–100 | break entitlement calculator | n.c. | gov.uk/rest-breaks-work ; /rest-breaks-work/young-workers |

Low-volume pages (6, 8, 10, 17, 27, 32, 33) stay because each is a genuinely different tool and supports the main pages via internal links; they must still meet the full content standard (no thin pages).

## 3. Verified rates (GOV.UK, fetched 13 Dec 2026) → src/data/rates.js
- SSP: £123.25/week or 80% of AWE, whichever lower; from first full day of sickness (no waiting days, no LEL shown); up to 28 weeks; qualifying days. Source: gov.uk/statutory-sick-pay/what-youll-get, gov.uk/employers-sick-pay/entitlement
- SMP/SAP: 90% AWE 6 weeks, then £194.32 or 90% (lower) for 33 weeks. SPP & ShPP: £194.32 or 90% (lower). MA: £194.32 or 90% up to 39 weeks; self-employed £27–£194.32.
- SMP earnings threshold: £129/week (employee page) vs £125 (employer page) — CONFLICT, use £129 with note; recheck in April 2027.
- NMW from 1 Apr 2026: 21+ £12.71; 18–20 £10.85; under 18 £8; apprentice £8. From 1 Apr 2027: £13.21 / £11.27 / £8.31 / £8.31.
- Redundancy (on/after 6 Apr 2026): week pay cap £751; max £22,530; 2 yrs service; 0.5/1/1.5 weeks by age (<22 / 22–40 / 41+); max 20 years.
- Holiday: 5.6 weeks, cap 28 days; irregular-hours/part-year 12.07% of hours worked; holiday pay 52-week reference (back up to 104 weeks); rolled-up only for irregular/part-year; starters 1/12 per month rounded up to ½ day.
- Notice: employer 1 week (1 month–2 yrs), 1 week per year (2–12 yrs), 12 weeks (12+); employee ≥1 week after 1 month.
- Working time: 48h average over 17 weeks; 20-min break >6h; 11h daily rest; 24h weekly/48h fortnightly; under-18: 30 min >4.5h, 12h daily, 48h weekly, max 8h/day 40h/week; night 8h average per 24h.
- Bank holidays E&W/Scotland/NI 2026 and 2027: from gov.uk/bank-holidays (list in rates.js).

## 4. Build
Next.js 14 App Router SSG, Tailwind, Vercel, private repo. Pure calculation functions in src/lib/calc/ with unit tests against GOV.UK examples (e.g. 3 days/week = 16.8 days; 30 irregular hours → 4 hours holiday; 28/12 = 2.33 → 2.5). One registry (src/data/calculators.js) drives pages, metadata, sitemap and internal links. Design: see DESIGN.md.
