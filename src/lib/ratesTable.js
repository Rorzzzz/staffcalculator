// Builds the UK employment rates table (2026/27 and 2027/28) from src/data/rates.js.
// Used by /employment-rates and /employment-rates.csv so both always match the calculators.
import { rateOn, SRC, HOLIDAY, WORKING_TIME } from '../data/rates.js';

const gbp = (x, dp = 2) => '£' + Number(x).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const NOW = '2026-12-14', NEXT = '2027-04-06', NMW_NEXT = '2027-04-01';
const notYet = 'Not yet published';

/** Value for 2027/28: the new figure if we hold one (with "proposed" flag), otherwise "Not yet published". */
function next(key, pick, fmt) {
  const a = rateOn(key, NOW), b = rateOn(key, key === 'nmw' ? NMW_NEXT : NEXT);
  if (a === b) return { text: notYet, proposed: false };
  return { text: fmt(pick(b)), proposed: !!b.proposed };
}

export function ratesTable() {
  const ssp = rateOn('ssp', NOW), sp = rateOn('statutoryPay', NOW), ma = rateOn('maternityAllowance', NOW);
  const nmw = rateOn('nmw', NOW), red = rateOn('redundancy', NOW);
  const same = (text) => ({ text, proposed: false });
  return [
    {
      id: 'sick-pay', title: 'Statutory Sick Pay (SSP)', calc: '/ssp-calculator', src: SRC.employerRates,
      note: 'Paid from the first day off sick, with no lower earnings limit, since 6 April 2026. New rates start on 6 April.',
      rows: [
        { label: 'Weekly rate', now: gbp(ssp.weekly), next: next('ssp', (r) => r.weekly, gbp) },
        { label: 'If lower: share of average weekly earnings', now: Math.round(ssp.percent * 100) + '%', next: same(Math.round(ssp.percent * 100) + '%') },
        { label: 'Maximum length', now: ssp.maxWeeks + ' weeks', next: same(ssp.maxWeeks + ' weeks') },
        { label: 'Waiting days', now: 'None', next: same('None') },
      ],
    },
    {
      id: 'family-pay', title: 'Maternity, paternity, adoption and shared parental pay', calc: '/maternity-pay-calculator', src: SRC.employerRates,
      note: 'Statutory Maternity Pay changes on the first Sunday in April (5 April 2026, 4 April 2027); the others on 6 April. Statutory Neonatal Care Pay and Parental Bereavement Pay use the same weekly rate and threshold.',
      rows: [
        { label: 'SMP and SAP: first 6 weeks', now: '90% of average weekly earnings', next: same('90% of average weekly earnings') },
        { label: 'SMP and SAP: weeks 7–39 (or 90% if lower)', now: gbp(sp.standard), next: next('statutoryPay', (r) => r.standard, gbp) },
        { label: 'Statutory Paternity Pay, weekly (or 90% if lower)', now: gbp(sp.standard), next: next('statutoryPay', (r) => r.standard, gbp) },
        { label: 'Shared Parental Pay, weekly (or 90% if lower)', now: gbp(sp.standard), next: next('statutoryPay', (r) => r.standard, gbp) },
        { label: 'Earnings threshold (average a week)', now: gbp(sp.lel, 0), next: next('statutoryPay', (r) => r.lel, (v) => gbp(v, 0)) },
      ],
    },
    {
      id: 'maternity-allowance', title: 'Maternity Allowance', calc: '/maternity-allowance-calculator', src: SRC.maPay,
      note: 'Paid by the government, not the employer, for up to 39 weeks.',
      rows: [
        { label: 'Standard rate, weekly (or 90% if lower)', now: gbp(ma.standard), next: next('maternityAllowance', (r) => r.standard, gbp) },
        { label: 'Earnings threshold (a week, in 13 weeks)', now: gbp(ma.threshold, 0), next: next('maternityAllowance', (r) => r.threshold, (v) => gbp(v, 0)) },
        { label: 'Lowest weekly rate', now: gbp(ma.lower, 0), next: next('maternityAllowance', (r) => r.lower, (v) => gbp(v, 0)) },
        { label: 'Class 2 National Insurance (voluntary), weekly', now: gbp(ma.class2Weekly), next: same(notYet) },
      ],
    },
    {
      id: 'minimum-wage', title: 'National Minimum Wage and National Living Wage', calc: '/minimum-wage-calculator', src: SRC.nmw,
      note: 'Hourly rates. New rates start on 1 April. The April 2027 rates are confirmed.',
      rows: [
        { label: '21 and over (National Living Wage)', now: gbp(nmw.bands['21+']), next: next('nmw', (r) => r.bands['21+'], gbp) },
        { label: '18 to 20', now: gbp(nmw.bands['18-20']), next: next('nmw', (r) => r.bands['18-20'], gbp) },
        { label: 'Under 18', now: gbp(nmw.bands['under-18']), next: next('nmw', (r) => r.bands['under-18'], gbp) },
        { label: 'Apprentice', now: gbp(nmw.bands.apprentice), next: next('nmw', (r) => r.bands.apprentice, gbp) },
      ],
    },
    {
      id: 'redundancy', title: 'Statutory redundancy pay', calc: '/redundancy-calculator', src: SRC.redundancy,
      note: 'For redundancies on or after 6 April. The 2027/28 cap is usually published in February or March.',
      rows: [
        { label: 'Maximum week’s pay', now: gbp(red.weekCap, 0), next: next('redundancy', (r) => r.weekCap, (v) => gbp(v, 0)) },
        { label: 'Maximum statutory redundancy pay', now: gbp(red.maxPay, 0), next: next('redundancy', (r) => r.maxPay, (v) => gbp(v, 0)) },
        { label: 'Most years of service counted', now: red.maxYears + ' years', next: same(red.maxYears + ' years') },
        { label: 'Service needed to qualify', now: red.minYears + ' years', next: same(red.minYears + ' years') },
      ],
    },
    {
      id: 'holiday', title: 'Holiday', calc: '/holiday-entitlement-calculator', src: SRC.holidayEntitlement,
      note: 'These limits don’t change each year.',
      rows: [
        { label: 'Statutory paid holiday', now: HOLIDAY.weeks + ' weeks a year', next: same(HOLIDAY.weeks + ' weeks a year') },
        { label: 'Maximum statutory days', now: HOLIDAY.capDays + ' days', next: same(HOLIDAY.capDays + ' days') },
        { label: 'Irregular-hours and part-year accrual', now: (HOLIDAY.irregularRate * 100).toFixed(2) + '% of hours worked', next: same((HOLIDAY.irregularRate * 100).toFixed(2) + '% of hours worked') },
        { label: 'Holiday pay reference period (variable pay)', now: HOLIDAY.referenceWeeks + ' paid weeks', next: same(HOLIDAY.referenceWeeks + ' paid weeks') },
        { label: 'Holiday records must be kept for', now: '6 years', next: same('6 years') },
      ],
    },
    {
      id: 'working-time', title: 'Working time and rest', calc: '/working-time-calculator', src: SRC.maxHours,
      note: 'These limits don’t change each year.',
      rows: [
        { label: 'Maximum average working week', now: WORKING_TIME.weeklyMax + ' hours over ' + WORKING_TIME.referenceWeeks + ' weeks', next: same(WORKING_TIME.weeklyMax + ' hours over ' + WORKING_TIME.referenceWeeks + ' weeks') },
        { label: 'Rest break (shift over ' + WORKING_TIME.breakAfterHours + ' hours)', now: WORKING_TIME.breakMins + ' minutes', next: same(WORKING_TIME.breakMins + ' minutes') },
        { label: 'Daily rest between working days', now: WORKING_TIME.dailyRestHours + ' hours', next: same(WORKING_TIME.dailyRestHours + ' hours') },
        { label: 'Weekly rest', now: WORKING_TIME.weeklyRestHours + ' hours a week or ' + WORKING_TIME.fortnightlyRestHours + ' a fortnight', next: same(WORKING_TIME.weeklyRestHours + ' hours a week or ' + WORKING_TIME.fortnightlyRestHours + ' a fortnight') },
        { label: 'Under-18s: break, daily and weekly limits', now: WORKING_TIME.young.breakMins + ' min over ' + WORKING_TIME.young.breakAfterHours + ' hours; ' + WORKING_TIME.young.maxDay + ' hours a day, ' + WORKING_TIME.young.maxWeek + ' a week', next: same(WORKING_TIME.young.breakMins + ' min over ' + WORKING_TIME.young.breakAfterHours + ' hours; ' + WORKING_TIME.young.maxDay + ' hours a day, ' + WORKING_TIME.young.maxWeek + ' a week') },
        { label: 'Night workers: average limit', now: WORKING_TIME.nightAverage + ' hours in 24', next: same(WORKING_TIME.nightAverage + ' hours in 24') },
      ],
    },
    {
      id: 'time-limits', title: 'Notice, dismissal and tribunal time limits', calc: '/notice-period-calculator', src: SRC.dismissStaff,
      note: 'Tribunal deadline: 6 months for problems on or after 1 October 2026 (3 months before). Unfair dismissal: 6 months’ service for dismissals from 1 January 2027.',
      rows: [
        { label: 'Employer’s minimum notice', now: '1 week per full year (1 week from 1 month), up to 12', next: same('1 week per full year (1 week from 1 month), up to 12') },
        { label: 'Employee’s minimum notice', now: '1 week (after 1 month)', next: same('1 week (after 1 month)') },
        { label: 'Service needed to claim unfair dismissal', now: '2 years (6 months from 1 Jan 2027)', next: same('6 months') },
        { label: 'Time limit for most tribunal claims', now: '6 months', next: same('6 months') },
      ],
    },
  ];
}

export const RATES_YEARS = { now: '2026/27', next: '2027/28' };
