// One registry drives pages, titles, meta, navigation, search, sitemap and related links.
// Primary keyword (SPEC.md §2) must appear in slug, title, H1, first sentence (sub) and meta description.

export const SITE = {
  name: 'StaffCalculator',
  url: 'https://www.staffcalculator.co.uk',
  email: 'hello@staffcalculator.co.uk',
};

/** Year shown in titles: the tax year in December, the calendar year from January (owner decision 14 Dec 2026). */
export function yearLabel(now = new Date()) {
  const y = now.getFullYear();
  if (now.getMonth() === 11) return `${y}/${String(y + 1).slice(2)}`;
  return String(y);
}
/** Tax year in force, e.g. "2026/27". */
export function taxYearLabel(now = new Date()) {
  const y = now.getFullYear();
  const start = now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() >= 6) ? y : y - 1;
  return `${start}/${String(start + 1).slice(2)}`;
}

export const CATEGORIES = [
  { id: 'holiday', slug: 'holiday', name: 'Holiday & leave', title: 'Holiday and leave calculators', desc: 'Holiday entitlement, pro rata leave, holiday pay, accrual, bank holidays and TOIL.', icon: 'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 1.5v2.5M12 20v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M1.5 12H4M20 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8' },
  { id: 'family', slug: 'sick-and-family', name: 'Sick & family', title: 'Sick pay and family leave calculators', desc: 'Statutory sick pay, Bradford factor, maternity, paternity, shared parental and adoption pay.', icon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z' },
  { id: 'pay', slug: 'pay', name: 'Pay', title: 'Pay calculators', desc: 'Hourly rate, pro rata salary, overtime, minimum wage, redundancy, notice and pay rises.', icon: 'M16 7a4 4 0 0 0-7 2.5V18M6 13h7M6 18h11' },
  { id: 'time', slug: 'time-and-hours', name: 'Time & hours', title: 'Working time and hours calculators', desc: 'Hours worked, timesheets, working days, shift patterns, the 48-hour week and rest breaks.', icon: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' },
];

// keyword: exact primary keyword (lower case). benefit: title tail. name/desc: list + search labels.
export const CALCULATORS = [
  // ---------------- Holiday & leave ----------------
  { slug: 'holiday-entitlement-calculator', cat: 'holiday', keyword: 'holiday entitlement calculator', name: 'Holiday entitlement', desc: 'Statutory leave for any working pattern.', benefit: 'Days or Hours',
    sub: 'Use this holiday entitlement calculator to work out statutory annual leave in days or hours for any regular working pattern.',
    meta: 'Free holiday entitlement calculator for UK staff: statutory 5.6 weeks in days or hours, the 28-day cap, compressed hours and extra leave. Checked against GOV.UK.',
    sources: ['holidayEntitlement', 'calculateLeave'], related: ['pro-rata-holiday-calculator', 'part-time-holiday-calculator', 'holiday-pay-calculator', 'irregular-hours-holiday-calculator'], popular: true },
  { slug: 'annual-leave-calculator', cat: 'holiday', keyword: 'annual leave calculator', name: 'Annual leave', desc: 'Leave left this year after time taken and booked.', benefit: 'Leave Remaining',
    sub: 'Use this annual leave calculator to see how much leave is left this year after days taken and booked, including carry-over.',
    meta: 'Annual leave calculator: days left this leave year after leave taken and booked, carry-over, and leave built up so far. Free, UK statutory rules from GOV.UK.',
    sources: ['holidayEntitlement', 'calculateLeave'], related: ['holiday-entitlement-calculator', 'holiday-accrual-calculator', 'bank-holiday-calculator', 'toil-calculator'] },
  { slug: 'pro-rata-holiday-calculator', cat: 'holiday', keyword: 'pro rata holiday calculator', name: 'Pro rata holiday', desc: 'Starters, leavers and part-year workers.', benefit: 'Starters & Leavers', h1: 'Pro rata holiday calculator.',
    sub: 'Use this pro rata holiday calculator for part-timers, starters, leavers and irregular hours – in days or hours.',
    meta: 'Pro rata holiday calculator for UK starters, leavers and part-timers. Holiday in days or hours, rounded up to the nearest half day as GOV.UK does. Free, no sign-up.',
    sources: ['holidayEntitlement', 'calculateLeave'], related: ['holiday-entitlement-calculator', 'holiday-pay-calculator', 'irregular-hours-holiday-calculator', 'working-days-calculator'] },
  { slug: 'part-time-holiday-calculator', cat: 'holiday', keyword: 'part time holiday calculator', name: 'Part-time holiday', desc: 'Pro rata a full-time allowance for part-timers.', benefit: 'Pro Rata Leave',
    sub: 'Use this part time holiday calculator to give part-time staff the same holiday as full-timers, pro rata, in days or hours.',
    meta: 'Part time holiday calculator: pro rata your full-time holiday allowance (including bank holidays) for part-time staff, never below the 5.6-week legal minimum.',
    sources: ['holidayEntitlement', 'partTime'], related: ['holiday-entitlement-calculator', 'bank-holiday-calculator', 'pro-rata-holiday-calculator', 'pro-rata-salary-calculator'] },
  { slug: 'holiday-pay-calculator', cat: 'holiday', keyword: 'holiday pay calculator', name: 'Holiday pay', desc: 'A week’s and a day’s holiday pay, incl. variable pay.', benefit: 'Week’s Pay Explained',
    sub: 'Use this holiday pay calculator to work out a week’s and a day’s holiday pay for salaried, hourly and variable-pay staff.',
    meta: 'Holiday pay calculator UK: work out a week’s pay for holiday, the daily rate and pay for days taken, including the 52-week average for variable pay. GOV.UK rules.',
    sources: ['holidayPay'], related: ['holiday-entitlement-calculator', 'irregular-hours-holiday-calculator', 'holiday-accrual-calculator', 'average-weekly-earnings-calculator'], popular: true },
  { slug: 'irregular-hours-holiday-calculator', cat: 'holiday', keyword: 'irregular hours holiday calculator', name: 'Irregular hours (12.07%)', desc: 'Accrual for zero-hours and casual staff.', benefit: '12.07% Rule',
    sub: 'Use this irregular hours holiday calculator to work out holiday at 12.07% of hours worked, plus rolled-up holiday pay.',
    meta: 'Irregular hours holiday calculator: 12.07% of hours worked each pay period for zero-hours, casual and part-year staff, with rolled-up holiday pay. GOV.UK rounding.',
    sources: ['calculateLeave', 'holidayPay'], related: ['pro-rata-holiday-calculator', 'holiday-pay-calculator', 'holiday-entitlement-calculator', 'timesheet-calculator'] },
  { slug: 'holiday-accrual-calculator', cat: 'holiday', keyword: 'holiday accrual calculator', name: 'Holiday accrual', desc: 'Holiday built up and owed when someone leaves.', benefit: 'Leavers',
    sub: 'Use this holiday accrual calculator to work out the holiday someone has built up when they leave, and the holiday pay owed.',
    meta: 'Holiday accrual calculator: accrued holiday on leaving, days owed or overtaken, and unused holiday pay. Uses the share of the leave year worked. Free UK tool.',
    sources: ['calculateLeave', 'holidayPay'], related: ['pro-rata-holiday-calculator', 'holiday-pay-calculator', 'notice-period-calculator', 'annual-leave-calculator'] },
  { slug: 'bank-holiday-calculator', cat: 'holiday', keyword: 'bank holiday calculator', name: 'Bank holidays (part-time)', desc: 'Bank holiday entitlement for part-time staff.', benefit: 'Part-Time Staff',
    sub: 'Use this bank holiday calculator to compare the bank holidays that fall on a part-timer’s working days with a fair pro rata share.',
    meta: 'Bank holiday calculator for part-time staff: bank holidays on their working days vs a pro rata share, for England & Wales, Scotland and Northern Ireland.',
    sources: ['bankHolidays', 'holidayEntitlement'], related: ['bank-holidays-2027', 'part-time-holiday-calculator', 'working-days-calculator', 'holiday-entitlement-calculator'] },
  { slug: 'bank-holidays-2027', cat: 'holiday', keyword: 'bank holidays 2027', name: 'Bank holidays 2027', desc: 'Every 2027 date for England, Wales, Scotland and NI.', benefit: 'All UK Dates', titleFixed: 'Bank Holidays 2027 UK – England, Scotland & NI Dates',
    sub: 'Bank holidays 2027 for England and Wales, Scotland and Northern Ireland, with the days of the week and substitute days.',
    meta: 'All UK bank holidays 2027: England and Wales, Scotland and Northern Ireland dates, weekdays and substitute days, from GOV.UK. Plus 2026 for comparison.',
    sources: ['bankHolidays'], related: ['bank-holiday-calculator', 'working-days-calculator', 'holiday-entitlement-calculator', 'annual-leave-calculator'] },
  { slug: 'toil-calculator', cat: 'holiday', keyword: 'toil calculator', name: 'TOIL', desc: 'Time off in lieu earned and left.', benefit: 'Time Off in Lieu',
    sub: 'Use this TOIL calculator to work out time off in lieu earned from extra hours, and the balance left in hours and days.',
    meta: 'TOIL calculator: time off in lieu earned from overtime at straight time or time and a half, minus TOIL taken, in hours and days. Free UK tool.',
    sources: ['overtime', 'maxHours'], related: ['overtime-calculator', 'timesheet-calculator', 'annual-leave-calculator', 'working-time-calculator'] },

  // ---------------- Sick & family ----------------
  { slug: 'ssp-calculator', cat: 'family', keyword: 'ssp calculator', name: 'Statutory sick pay (SSP)', desc: 'SSP at £123.25 a week or 80% of earnings.', benefit: 'Statutory Sick Pay', popular: true,
    sub: 'Use this SSP calculator to work out statutory sick pay from the first day off sick: the weekly rate, daily rate and total due.',
    meta: 'SSP calculator UK: statutory sick pay at £123.25 a week or 80% of average weekly earnings, from day one, by qualifying days. Updated for the April 2026 rules.',
    sources: ['sspEmployee', 'sspEmployer', 'sspEligibility'], related: ['average-weekly-earnings-calculator', 'bradford-factor-calculator', 'maternity-pay-calculator', 'holiday-pay-calculator'] },
  { slug: 'bradford-factor-calculator', cat: 'family', keyword: 'bradford factor calculator', name: 'Bradford factor', desc: 'Absence score from spells and days off.', benefit: 'Absence Score',
    sub: 'Use this Bradford factor calculator to score short-term absence: spells of absence squared, times total days off.',
    meta: 'Bradford factor calculator: S² × D absence score with example trigger points, how employers use it, and the fairness rules to follow. Free, instant.',
    sources: ['sspEligibility'], related: ['ssp-calculator', 'annual-leave-calculator', 'working-days-calculator', 'holiday-entitlement-calculator'] },
  { slug: 'maternity-pay-calculator', cat: 'family', keyword: 'maternity pay calculator', name: 'Maternity pay (SMP)', desc: 'SMP for 39 weeks, with dates.', benefit: 'SMP for 39 Weeks',
    sub: 'Use this maternity pay calculator to work out Statutory Maternity Pay: 90% of earnings for 6 weeks, then £194.32 or 90% for 33 weeks.',
    meta: 'Maternity pay calculator UK: Statutory Maternity Pay week by week – 90% for 6 weeks, then £194.32 or 90% for 33 weeks – with pay dates and eligibility check.',
    sources: ['smpEmployee', 'smpEmployer', 'smpEligibility', 'smpEmployerEligibility'], related: ['maternity-leave-calculator', 'maternity-allowance-calculator', 'shared-parental-leave-calculator', 'average-weekly-earnings-calculator'] },
  { slug: 'maternity-leave-calculator', cat: 'family', keyword: 'maternity leave calculator', name: 'Maternity leave dates', desc: 'Earliest start, qualifying week and return date.', benefit: 'Key Dates',
    sub: 'Use this maternity leave calculator to find the key dates from the due date: qualifying week, earliest start, and when leave and pay end.',
    meta: 'Maternity leave calculator: expected week of childbirth, qualifying week, notice deadline, earliest start, ordinary and additional leave end and return-to-work date.',
    sources: ['maternityLeave', 'smpEmployer', 'smpEligibility'], related: ['maternity-pay-calculator', 'paternity-leave-calculator', 'shared-parental-leave-calculator', 'maternity-allowance-calculator'] },
  { slug: 'paternity-leave-calculator', cat: 'family', keyword: 'paternity leave calculator', name: 'Paternity leave & pay', desc: 'Leave days and statutory paternity pay.', benefit: 'Leave & Pay',
    sub: 'Use this paternity leave calculator to work out paternity leave days, Statutory Paternity Pay and the key dates from the due date.',
    meta: 'Paternity leave calculator UK: 1 or 2 weeks’ leave in working days, Statutory Paternity Pay at £194.32 or 90% of earnings, notice and qualifying week dates.',
    sources: ['paternityLeave', 'paternityPay', 'paternityEligibility'], related: ['shared-parental-leave-calculator', 'maternity-leave-calculator', 'maternity-pay-calculator', 'average-weekly-earnings-calculator'] },
  { slug: 'shared-parental-leave-calculator', cat: 'family', keyword: 'shared parental leave calculator', name: 'Shared parental leave', desc: 'SPL weeks and ShPP left to share.', benefit: 'SPL & ShPP',
    sub: 'Use this shared parental leave calculator to see how many weeks of Shared Parental Leave and Pay are left to share after maternity or adoption leave.',
    meta: 'Shared parental leave calculator: weeks of SPL and ShPP left after maternity or adoption leave, and the weekly Statutory Shared Parental Pay. GOV.UK examples tested.',
    sources: ['spl', 'splPay'], related: ['maternity-pay-calculator', 'paternity-leave-calculator', 'adoption-pay-calculator', 'maternity-leave-calculator'] },
  { slug: 'adoption-pay-calculator', cat: 'family', keyword: 'adoption pay calculator', name: 'Adoption pay', desc: 'Statutory adoption pay and leave dates.', benefit: 'SAP & Leave Dates',
    sub: 'Use this adoption pay calculator to work out Statutory Adoption Pay for 39 weeks and the adoption leave dates from the placement date.',
    meta: 'Adoption pay calculator UK: Statutory Adoption Pay – 90% for 6 weeks then £194.32 or 90% for 33 weeks – plus adoption leave start and end dates.',
    sources: ['adoptionPay', 'adoptionLeave'], related: ['shared-parental-leave-calculator', 'paternity-leave-calculator', 'maternity-pay-calculator', 'average-weekly-earnings-calculator'] },
  { slug: 'maternity-allowance-calculator', cat: 'family', keyword: 'maternity allowance calculator', name: 'Maternity Allowance', desc: 'For those who can’t get SMP, incl. self-employed.', benefit: 'MA Rates',
    sub: 'Use this maternity allowance calculator to estimate Maternity Allowance if you can’t get SMP – employed, self-employed or working in a partner’s business.',
    meta: 'Maternity allowance calculator: £194.32 or 90% of earnings for 39 weeks, self-employed rates from £27, and the £27 14-week route. Eligibility explained.',
    sources: ['maPay', 'maEligibility', 'maDmg'], related: ['maternity-pay-calculator', 'maternity-leave-calculator', 'shared-parental-leave-calculator', 'average-weekly-earnings-calculator'] },

  // ---------------- Pay ----------------
  { slug: 'hourly-rate-calculator', cat: 'pay', keyword: 'hourly rate calculator', name: 'Hourly rate', desc: 'Convert salary to hourly and back.', benefit: 'Salary to Hourly', popular: true,
    sub: 'Use this hourly rate calculator to convert a salary to an hourly rate and back – plus daily, weekly and monthly pay.',
    meta: 'Hourly rate calculator UK: salary to hourly and hourly to salary, with daily, weekly and monthly pay and a minimum wage check. Free and instant.',
    sources: ['nmw'], related: ['pro-rata-salary-calculator', 'day-rate-calculator', 'overtime-calculator', 'minimum-wage-calculator'] },
  { slug: 'pro-rata-salary-calculator', cat: 'pay', keyword: 'pro rata salary calculator', name: 'Pro rata salary', desc: 'Part-time salary from a full-time salary.', benefit: 'Part-Time Pay',
    sub: 'Use this pro rata salary calculator to turn a full-time salary into part-time pay based on the hours worked.',
    meta: 'Pro rata salary calculator: part-time salary from full-time pay and hours, with monthly and weekly pay and FTE. Free UK part-time salary calculator.',
    sources: ['partTime'], related: ['hourly-rate-calculator', 'part-time-holiday-calculator', 'pay-rise-calculator', 'day-rate-calculator'] },
  { slug: 'overtime-calculator', cat: 'pay', keyword: 'overtime calculator', name: 'Overtime', desc: 'Time and a half, double time and more.', benefit: 'Time and a Half',
    sub: 'Use this overtime calculator to work out overtime pay at time and a half, double time or any rate, and your total pay.',
    meta: 'Overtime calculator UK: overtime pay at time and a half, double time or a custom rate, total pay and average hourly rate checked against minimum wage.',
    sources: ['overtime', 'nmw'], related: ['timesheet-calculator', 'hourly-rate-calculator', 'toil-calculator', 'minimum-wage-calculator'] },
  { slug: 'minimum-wage-calculator', cat: 'pay', keyword: 'minimum wage calculator', name: 'Minimum wage', desc: 'Check pay against the minimum wage.', benefit: 'NMW & NLW Check',
    sub: 'Use this minimum wage calculator to check pay against the National Minimum Wage and National Living Wage for any age and pay period.',
    meta: 'Minimum wage calculator: check pay against the National Living Wage (£12.71) and National Minimum Wage by age and apprenticeship, including April 2027 rates.',
    sources: ['nmw'], related: ['hourly-rate-calculator', 'overtime-calculator', 'timesheet-calculator', 'pay-rise-calculator'] },
  { slug: 'day-rate-calculator', cat: 'pay', keyword: 'day rate calculator', name: 'Day rate', desc: 'Day rate to salary and salary to day rate.', benefit: 'Day Rate to Salary',
    sub: 'Use this day rate calculator to convert a contractor day rate to an annual salary, or a salary to a day rate.',
    meta: 'Day rate calculator UK: day rate to salary and salary to day rate, with working days, weeks off and monthly equivalent. Free contractor calculator.',
    sources: ['holidayEntitlement'], related: ['hourly-rate-calculator', 'pro-rata-salary-calculator', 'working-days-calculator', 'pay-rise-calculator'] },
  { slug: 'redundancy-calculator', cat: 'pay', keyword: 'redundancy calculator', name: 'Redundancy pay', desc: 'Statutory redundancy pay by age and service.', benefit: 'Statutory Redundancy Pay',
    sub: 'Use this redundancy calculator to work out statutory redundancy pay from age, years of service and weekly pay, with the £751 weekly cap.',
    meta: 'Redundancy calculator UK: statutory redundancy pay by age, years of service and weekly pay, capped at £751 a week and £22,530. Matches the GOV.UK ready reckoner.',
    sources: ['redundancy'], related: ['notice-period-calculator', 'holiday-accrual-calculator', 'hourly-rate-calculator', 'average-weekly-earnings-calculator'] },
  { slug: 'notice-period-calculator', cat: 'pay', keyword: 'notice period calculator', name: 'Notice period', desc: 'Statutory notice and the last day of work.', benefit: 'End Date',
    sub: 'Use this notice period calculator to work out the statutory minimum notice and the date employment ends.',
    meta: 'Notice period calculator UK: statutory minimum notice for employers and employees, contract notice and the date employment ends. Uses GOV.UK’s own example.',
    sources: ['noticeEmployer', 'noticeEmployee'], related: ['redundancy-calculator', 'holiday-accrual-calculator', 'working-days-calculator', 'pro-rata-holiday-calculator'] },
  { slug: 'pay-rise-calculator', cat: 'pay', keyword: 'pay rise calculator', name: 'Pay rise', desc: 'Percentage pay increase and new salary.', benefit: 'Percentage Increase',
    sub: 'Use this pay rise calculator to work out a new salary from a percentage pay increase, or the percentage from a new salary.',
    meta: 'Pay rise calculator: new salary from a percentage pay increase, or the percentage from a new salary, with the extra per month and per week.',
    sources: ['nmw'], related: ['hourly-rate-calculator', 'pro-rata-salary-calculator', 'minimum-wage-calculator', 'overtime-calculator'] },
  { slug: 'average-weekly-earnings-calculator', cat: 'pay', keyword: 'average weekly earnings calculator', name: 'Average weekly earnings', desc: 'AWE for SSP, SMP and other statutory pay.', benefit: 'SSP & SMP',
    sub: 'Use this average weekly earnings calculator to work out AWE over the relevant period for SSP, SMP, paternity and adoption pay.',
    meta: 'Average weekly earnings calculator: AWE for SSP, SMP, SPP and SAP from weekly or monthly pay in the 8-week relevant period, with the £129 threshold check.',
    sources: ['smpEmployerEligibility', 'sspEmployer'], related: ['ssp-calculator', 'maternity-pay-calculator', 'paternity-leave-calculator', 'holiday-pay-calculator'] },

  // ---------------- Time & hours ----------------
  { slug: 'hours-calculator', cat: 'time', keyword: 'hours calculator', name: 'Hours calculator', desc: 'Hours between two times, minus breaks.', benefit: 'Work Hours', popular: true,
    sub: 'Use this hours calculator to work out the hours worked between two times, minus breaks, including overnight shifts.',
    meta: 'Hours calculator: work hours between a start and finish time minus breaks, overnight shifts, decimal hours and pay, with the 20-minute break rule.',
    sources: ['restBreaks', 'calcHours'], related: ['timesheet-calculator', 'rest-break-calculator', 'overtime-calculator', 'shift-pattern-calculator'] },
  { slug: 'timesheet-calculator', cat: 'time', keyword: 'timesheet calculator', name: 'Timesheet', desc: 'Weekly hours and pay from a timesheet.', benefit: 'Weekly Hours & Pay',
    sub: 'Use this timesheet calculator to add up a week of start and finish times, breaks and overtime into total hours and pay.',
    meta: 'Timesheet calculator: weekly hours from start and finish times minus breaks, overtime after a set number of hours, and total pay. Free time card calculator.',
    sources: ['maxHours', 'restBreaks'], related: ['hours-calculator', 'overtime-calculator', 'working-time-calculator', 'minimum-wage-calculator'] },
  { slug: 'working-days-calculator', cat: 'time', keyword: 'working days calculator', name: 'Working days', desc: 'Working days between dates, minus bank holidays.', benefit: 'Excluding Bank Holidays',
    sub: 'Use this working days calculator to count the working days between two dates, excluding weekends and UK bank holidays.',
    meta: 'Working days calculator UK: business days between two dates excluding weekends and bank holidays for England & Wales, Scotland or NI, or add working days to a date.',
    sources: ['bankHolidays'], related: ['bank-holidays-2027', 'notice-period-calculator', 'annual-leave-calculator', 'bank-holiday-calculator'] },
  { slug: 'shift-pattern-calculator', cat: 'time', keyword: 'shift pattern calculator', name: 'Shift pattern', desc: 'Plan 4-on-4-off and other rotating shifts.', benefit: '4 On 4 Off & More',
    sub: 'Use this shift pattern calculator to plan rotating shifts like 4 on 4 off, see your days on, average weekly hours and holiday in shifts.',
    meta: 'Shift pattern calculator: 4 on 4 off, 2-2-3, 3 on 3 off and custom rotas – calendar of days on, average weekly hours, annual hours and holiday in shifts.',
    sources: ['nightWork', 'restBreaks', 'holidayEntitlement'], related: ['working-time-calculator', 'hours-calculator', 'holiday-entitlement-calculator', 'rest-break-calculator'] },
  { slug: 'working-time-calculator', cat: 'time', keyword: 'working time directive calculator', name: '48-hour week', desc: 'Average weekly hours over 17 weeks.', benefit: '48-Hour Week',
    h1: 'Working time directive calculator.',
    sub: 'Use this working time directive calculator to check average weekly hours against the 48-hour limit over a 17-week reference period.',
    meta: 'Working time directive calculator: average weekly hours over 17 weeks against the 48-hour limit, with holiday and sickness make-up hours. UK rules from GOV.UK.',
    sources: ['maxHours', 'calcHours', 'nightWork'], related: ['timesheet-calculator', 'shift-pattern-calculator', 'rest-break-calculator', 'hours-calculator'] },
  { slug: 'rest-break-calculator', cat: 'time', keyword: 'rest break calculator', name: 'Rest breaks', desc: 'Breaks, daily rest and earliest next shift.', benefit: 'Break Entitlement',
    sub: 'Use this rest break calculator to check break entitlement for a shift, the 11-hour daily rest and the earliest next start time.',
    meta: 'Rest break calculator UK: break entitlement for a shift (20 minutes over 6 hours, 30 minutes over 4.5 hours for under-18s), daily rest and earliest next shift.',
    sources: ['restBreaks', 'youngWorkers'], related: ['hours-calculator', 'working-time-calculator', 'shift-pattern-calculator', 'timesheet-calculator'] },
];

const titleCase = (s) => s.replace(/\b(ssp|toil|uk)\b/gi, (m) => m.toUpperCase()).replace(/(^|\s)([a-z])/g, (m, a, b) => a + b.toUpperCase());

export function calcBySlug(slug) { return CALCULATORS.find((c) => c.slug === slug); }
export function catById(id) { return CATEGORIES.find((c) => c.id === id); }
export function calcsInCat(id) { return CALCULATORS.filter((c) => c.cat === id); }
export const heading = (c) => c.h1 || (c.keyword.charAt(0).toUpperCase() + c.keyword.slice(1)).replace(/\bssp\b/i, 'SSP').replace(/\btoil\b/i, 'TOIL').replace(/\bbradford\b/, 'Bradford') + '.';
export function pageTitle(c, now = new Date()) {
  if (c.titleFixed) return c.titleFixed;
  return `${titleCase(c.keyword)} UK ${yearLabel(now)} – ${c.benefit}`;
}
