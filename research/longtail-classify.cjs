// Assign every phrase (3 Keyword Planner runs) to exactly one StaffCalculator page. First matching rule wins.
const fs = require('fs');
const V = { '100K – 1M': 5, '10K – 100K': 4, '1K – 10K': 3, '100 – 1K': 2, '10 – 100': 1, '0 – 10': 0 };
const rows = new Map();
const add = (k, b, comp) => { k = k.trim().toLowerCase(); if (!k || b < 0) return; const o = rows.get(k); if (!o || b > o.b) rows.set(k, { b, comp: comp || '' }); };
for (const f of ['../lt/all.tsv', '../lt2/all2.tsv']) for (const l of fs.readFileSync(f, 'utf8').replace(/^﻿/, '').trim().split('\n')) { const a = l.split('\t'); add(a[0], V[a[1]] ?? -1, a[4]); }
for (const f of ['hi1.txt', 'hi2.txt']) for (const s of fs.readFileSync(f, 'utf8').trim().split(';')) { const [k, b] = s.split('|'); add(k, +b, ''); }

const B = '(2|3|4|5|6|7|8a|8b|8c|8d|9)';
const R = [
  ['OFF', /pilonidal|ssp (careers|group|plc|form$|ltd|uk ltd|jobs)|minimum wage (cast|show|tv|film|movie|episode)|overtime megan|landlord|tenant|universal credit|how many hours (are|is) in|hours in a (day|week|month|year)|hours until|pregnan(t|cy) (week|symptom)|due date|student finance|council tax|mortgage|\brent\b|benefits? calculator|pension age|state pension|severance pay definition|burger|band (aid|names?|tees?|t shirt|merch|members)|wedding band|resistance band|\bk-?pop|bbc|music|guitar|watch band/],
  ['NI-pending', /\bhsc\b|northern ireland|agenda for change.* ni\b|pay scales? ni\b/],
  ['carers-leave-calculator', /carers? leave/],
  ['nhs-scotland-pay-scales', /^(?=.*(scotland|scottish))(?=.*(nhs|band [0-9]|agenda|nurse|\bafc\b))/],
  ['nhs-wales-pay-scales', /^(?=.*(\bwales\b|welsh))(?=.*(nhs|band [0-9]|agenda|nurse|\bafc\b))/],
  ...['2', '3', '4', '5', '6', '7', '8a', '8b', '8c', '8d', '9'].map((b) => [`nhs-band-${b}-salary`, new RegExp(`\\bband ${b}\\b(?!.*(annual leave|holiday))`)]),
  ['nhs-annual-leave-calculator', /(nhs|agenda for change).*(annual leave|holiday|leave)|(annual leave|holiday).*(nhs|agenda for change)/],
  ['nhs-pay-calculator', /nhs.*(calculator|take home|net pay)|agenda for change.*calculator/],
  ['nhs-pay-scales', /nhs|agenda for change|\bafc\b|nurse salary|nurse pay/],
  ['NEW tax-code', /tax code|1257l?\b|\b0t\b|\bbr\b.*tax|\bd0\b|\bk code/],
  ['teacher-resignation-dates-calculator', /teacher.*(resign|notice|leave by|deadline)|(resign|notice).*teacher/],
  ['teacher-pay-calculator', /teacher|\bm[1-6]\b|upper pay scale|main pay scale|leadership pay|\btlr\b|unqualified/],
  ['NEW tax-code', /emergency tax/],
  ['employer-ni-calculator', /employer('?s)? (ni|nic|national insurance)|employers? national insurance|cost of employ|employer cost|cost to employ|cost of an employee|cost of hiring|employment allowance/],
  ['national-insurance-calculator', /national insurance|\bnic?s?\b calculator|\bni\b (contribution|rate|calculator)/],
  ['student-loan-repayment-calculator', /student loan|postgraduate loan/],
  ['salary-sacrifice-calculator', /salary sacrifice/],
  ['bonus-tax-calculator', /bonus/],
  ['net-to-gross-salary-calculator', /net to gross|gross up|grossing up|gross from net/],
  ['take-home-pay-calculator', /^(?!.*(company car|pro ?rata|part ?time|hourly|per hour)).*(take home|net pay|net salary|income tax|paye|after tax|tax calculator|gross to net|salary calculator)/],
  ['pension-contributions-calculator', /pension contribution|workplace pension|auto ?enrol|qualifying earnings|pension calculator/],
  ['company-car-tax-calculator', /company car|benefit in kind|\bbik\b|p11d|fuel benefit/],
  ['mileage-allowance-calculator', /mileage|45p|amap|working from home allowance/],
  ['apprenticeship-levy-calculator', /apprenticeship levy/],
  ['direct-earnings-attachment-calculator', /earnings attachment|attachment of earnings|\bdea\b/],
  ['tax-week-calculator', /tax week|tax month|payroll calendar|53 week|week 53|tax year week/],
  ['keeping-in-touch-days-calculator', /kit days?|keeping in touch/],
  ['pay-in-lieu-of-notice-calculator', /pilon|in lieu of notice|garden leave/],
  ['unfair-dismissal-compensation-calculator', /unfair dismissal|tribunal|basic award|compensatory award|settlement agreement/],
  ['statutory-guarantee-pay-calculator', /guarantee pay|guarantee payment|lay ?off|short time working/],
  ['backdated-pay-calculator', /backdat|arrears|back pay/],
  ['neonatal-care-leave-calculator', /neonatal/],
  ['parental-bereavement-leave-calculator', /bereavement/],
  ['carers-leave-calculator', /carer/],
  ['jury-service-pay-calculator', /jury/],
  ['shared-parental-leave-calculator', /shared parental|\bspl\b|\bshpp\b/],
  ['unpaid-parental-leave-calculator', /unpaid parental|parental leave(?! pay)/],
  ['term-time-only-salary-calculator', /term time/],
  ['compressed-hours-calculator', /compressed|4 day week|four day week|9 day fortnight/],
  ['bank-holidays-2027', /bank holiday(s)? (in |for )?20(27|28)|20(27|28) bank holiday|public holidays? 2027/],
  ['bank-holiday-calculator', /bank holiday/],
  ['irregular-hours-holiday-calculator', /irregular|zero hours?|casual|12\.07|rolled ?up/],
  ['part-time-holiday-calculator', /part ?time.*(holiday|annual leave|leave)|(holiday|annual leave).*part ?time|4 days a week|3 days a week|2 days a week/],
  ['pro-rata-holiday-calculator', /pro ?rata.*(holiday|leave|annual)|(holiday|leave|annual).*pro ?rata|new starter|starting.*(holiday|leave)|leaver/],
  ['holiday-accrual-calculator', /accru|unused holiday|untaken|leaving.*holiday|holiday.*leaving|owed holiday|holiday owed|carry ?over|carried over/],
  ['holiday-pay-calculator', /holiday pay|pay.*holiday|vacation pay/],
  ['toil-calculator', /toil\b|time off in lieu|lieu/],
  ['annual-leave-calculator', /annual leave/],
  ['holiday-entitlement-calculator', /holiday|days off a year|days leave/],
  ['minimum-wage-calculator', /accommodation offset|piece rate/],
  ['carers-leave-calculator', /carers? leave/],
  ['notice-period-calculator', /probation/],
  ['ssp-calculator', /sick days|sick note|days off work (flu|sick)|\bssp\b|sick pay|sick leave|statutory sick|off sick|sickness/],
  ['absence-rate-calculator', /absence (rate|percentage|cost)|cost of absence|absenteeism/],
  ['bradford-factor-calculator', /bradford|absence/],
  ['staff-turnover-calculator', /turnover|attrition|retention rate/],
  ['gender-pay-gap-calculator', /gender pay|pay gap/],
  ['fte-calculator', /\bfte\b|full ?time equivalent|wte|whole time equivalent/],
  ['maternity-allowance-calculator', /maternity allowance/],
  ['adoption-pay-calculator', /adopt/],
  ['paternity-leave-calculator', /paternity|for fathers|for dads|for men|father/],
  ['maternity-leave-calculator', /maternity leave|mat leave|go on maternity|start maternity/],
  ['maternity-pay-calculator', /maternity|\bsmp\b/],
  ['redundancy-calculator', /redundan|severance/],
  ['notice-period-calculator', /notice/],
  ['minimum-wage-calculator', /minimum wage|living wage|\bnmw\b|\bnlw\b/],
  ['overtime-calculator', /overtime|time and a half|double time|time & a half/],
  ['pay-rise-calculator', /pay rise|pay increase|salary increase|raise/],
  ['day-rate-calculator', /day rate|daily rate/],
  ['average-weekly-earnings-calculator', /average weekly|week'?s pay|weekly earnings/],
  ['pro-rata-salary-calculator', /pro ?rata|part ?time.*(salary|pay|wage)/],
  ['hourly-rate-calculator', /hourly|per hour|salary to|to salary|an hour is|annual salary|yearly salary|wage calculator|salary per/],
  ['working-time-calculator', /48 hour|working time|opt out|weekly hours limit|max(imum)? hours/],
  ['rest-break-calculator', /break|rest period|lunch|11 hours/],
  ['shift-pattern-calculator', /shift|rota|4 on 4 off|continental/],
  ['working-days-calculator', /working days|business days|work days|weekdays/],
  ['timesheet-calculator', /timesheet|time sheet|time card|timecard|clock/],
  ['hours-calculator', /hours/],
];
const out = {};
for (const [k, o] of rows) {
  const hit = R.find(([, re]) => re.test(k));
  const p = hit ? hit[0] : 'UNMATCHED';
  (out[p] = out[p] || []).push([o.b, k, o.comp]);
}
for (const a of Object.values(out)) a.sort((x, y) => y[0] - x[0] || x[1].localeCompare(y[1]));
fs.writeFileSync('classified2.json', JSON.stringify(out));
const lab = ['0–10', '10–100', '100–1K', '1K–10K', '10K–100K', '100K–1M'];
const tsv = ['page\tkeyword\tuk_monthly_searches\tcompetition'];
for (const [p, a] of Object.entries(out)) if (!['OFF', 'UNMATCHED'].includes(p)) for (const [b, k, c] of a) if (b >= 1) tsv.push(`${p}\t${k}\t${lab[b]}\t${c}`);
fs.writeFileSync('map2.tsv', tsv.join('\n') + '\n');
const sum = Object.entries(out).map(([p, a]) => { const c = (b) => a.filter((x) => x[0] === b).length; return [p, a.filter((x) => x[0] >= 1).length, c(5) + c(4), c(3), c(2), c(1)]; })
  .sort((a, b) => b[2] * 1e6 + b[3] * 1e4 + b[4] * 100 + b[5] - (a[2] * 1e6 + a[3] * 1e4 + a[4] * 100 + a[5]));
console.log('phrases', rows.size, '| mapped rows', tsv.length - 1);
console.log('page | with volume | 10K+ | 1K–10K | 100–1K | 10–100');
sum.forEach((s) => console.log(s.join(' | ')));
