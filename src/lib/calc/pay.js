// Pay calculations: hourly/salary conversion, pro rata, overtime, minimum wage, day rate,
// statutory redundancy pay, statutory notice, pay rises and average weekly earnings.
import { rateOn, beforeRates, NOTICE } from '../../data/rates.js';
import { round } from './format.js';
import { addDays, addMonths, daysBetween, fullMonthsBetween, fullYearsBetween, isISO } from './dates.js';

const needs = (missing) => ({ status: 'needs-input', missing });

/** Convert pay between hour/day/week/month/year. */
export function convertPay({ amount, period, hoursPerWeek, daysPerWeek = 5, weeksPerYear = 52 }) {
  if (!(amount > 0)) return needs('amount');
  if (!(hoursPerWeek > 0)) return needs('hoursPerWeek');
  if (!(daysPerWeek > 0 && daysPerWeek <= 7)) return needs('daysPerWeek');
  if (!(weeksPerYear > 0 && weeksPerYear <= 52.18)) return needs('weeksPerYear');
  const perYear = { hour: hoursPerWeek * weeksPerYear, day: daysPerWeek * weeksPerYear, week: weeksPerYear, month: 12, year: 1 }[period];
  if (!perYear) return needs('period');
  const year = amount * perYear;
  return {
    status: 'ok', year: round(year, 2), month: round(year / 12, 2), week: round(year / weeksPerYear, 2),
    day: round(year / weeksPerYear / daysPerWeek, 2), hour: round(year / weeksPerYear / hoursPerWeek, 2),
    hourExact: year / weeksPerYear / hoursPerWeek,
  };
}

/** Pro rata salary: full-time salary × (part-time hours ÷ full-time hours). */
export function proRataSalary({ ftSalary, ftHours, ptHours }) {
  if (!(ftSalary > 0)) return needs('ftSalary');
  if (!(ftHours > 0)) return needs('ftHours');
  if (!(ptHours > 0)) return needs('ptHours');
  const fte = ptHours / ftHours;
  const salary = ftSalary * fte;
  return { status: 'ok', fte: round(fte, 4), salary: round(salary, 2), month: round(salary / 12, 2), week: round(salary / 52, 2), hourly: round(ftSalary / 52 / ftHours, 2) };
}

/** Overtime pay: basic hours at the basic rate plus up to two overtime bands at multipliers. */
export function overtime({ rate, basicHours = 0, bands = [] }) {
  if (!(rate > 0)) return needs('rate');
  const basicPay = rate * (basicHours || 0);
  let otPay = 0, otHours = 0;
  const lines = bands.filter((b) => b.hours > 0).map((b) => {
    const pay = b.hours * rate * b.multiplier; otPay += pay; otHours += b.hours;
    return { ...b, rateEach: round(rate * b.multiplier, 2), pay: round(pay, 2) };
  });
  const totalHours = (basicHours || 0) + otHours;
  return {
    status: 'ok', basicPay: round(basicPay, 2), overtimePay: round(otPay, 2), total: round(basicPay + otPay, 2),
    lines, totalHours, averageHourly: totalHours ? round((basicPay + otPay) / totalHours, 2) : null,
  };
}

/** Minimum wage band for an age/apprenticeship status. */
export function nmwBand(age, apprentice = false, firstYear = false) {
  if (apprentice && (age < 19 || firstYear)) return 'apprentice';
  if (age >= 21) return '21+';
  if (age >= 18) return '18-20';
  return 'under-18';
}

/** Minimum wage check: average hourly pay for the pay reference period vs the legal minimum. */
export function minimumWage({ age, apprentice = false, firstYear = false, date = null, hours = null, pay = null }) {
  if (!(age >= 15 && age < 120)) return needs('age');
  const r = rateOn('nmw', date);
  const band = nmwBand(age, apprentice, firstYear);
  const minRate = r.bands[band];
  const out = { status: 'ok', band, minRate, period: r.label, from: r.from };
  if (hours > 0) {
    out.minPay = round(minRate * hours, 2);
    if (pay !== null && pay >= 0) {
      out.average = round(pay / hours, 2);
      out.shortfall = round(Math.max(0, out.minPay - pay), 2);
      out.ok = pay + 1e-9 >= minRate * hours;
    }
  }
  return out;
}

/** Day rate <-> annual salary. */
export function dayRate({ mode, rate = null, salary = null, daysPerWeek = 5, weeksPerYear = 46, workingDaysPerYear = null }) {
  if (mode === 'toSalary') {
    if (!(rate > 0)) return needs('rate');
    const days = daysPerWeek * weeksPerYear;
    const year = rate * days;
    return { status: 'ok', days, year: round(year, 2), month: round(year / 12, 2), week: round(rate * daysPerWeek, 2) };
  }
  if (mode === 'toDay') {
    if (!(salary > 0)) return needs('salary');
    const days = workingDaysPerYear > 0 ? workingDaysPerYear : 52 * daysPerWeek;
    return { status: 'ok', days, day: round(salary / days, 2) };
  }
  return needs('mode');
}

/** Weeks' pay per year of service by the age the employee was during that year. */
export const redundancyRate = (ageInYear) => (ageInYear >= 41 ? 1.5 : ageInYear >= 22 ? 1 : 0.5);

/**
 * Statutory redundancy pay. Counts back from the redundancy date, up to 20 full years.
 * The year ending at redundancy is counted at age − 1, the one before at age − 2, and so on
 * (matches the GOV.UK ready reckoner).
 */
export function redundancy({ age, years, weeklyPay, date = null, region = 'gb' }) {
  if (!(age >= 16 && age < 100)) return needs('age');
  if (!(years >= 0)) return needs('years');
  if (!(weeklyPay > 0)) return needs('weeklyPay');
  const key = region === 'ni' ? 'redundancyNI' : 'redundancy';
  const r = rateOn(key, date), before = beforeRates(key, date);
  const full = Math.floor(years);
  if (full < r.minYears) return { status: 'ok', eligible: false, weeks: 0, pay: 0, rate: r, region, before };
  if (full > age - 15) return { status: 'invalid', reason: 'Years of service look too high for that age.' };
  const counted = Math.min(full, r.maxYears);
  let weeks = 0;
  const breakdown = { 0.5: 0, 1: 0, 1.5: 0 };
  for (let k = 1; k <= counted; k++) { const w = redundancyRate(age - k); weeks += w; breakdown[w] += 1; }
  const weekUsed = Math.min(weeklyPay, r.weekCap);
  const pay = Math.min(round(weeks * weekUsed, 2), r.maxPay);
  return { status: 'ok', eligible: true, weeks, counted, breakdown, weekUsed, capped: weeklyPay > r.weekCap, pay, rate: r, region, before };
}

/**
 * Statutory minimum notice. Employer: 1 week (1 month–2 years), 1 week per full year (2–12 years),
 * 12 weeks (12+ years). Employee: at least 1 week after 1 month. Contract can give more.
 * Notice runs from the day after it's given: GOV.UK example 21 Sep 2026 + 1 week = 28 Sep 2026.
 */
export function noticePeriod({ start, noticeDate, by = 'employer', contractWeeks = null, contractMonths = null }) {
  if (!isISO(start)) return needs('start');
  if (!isISO(noticeDate)) return needs('noticeDate');
  if (noticeDate < start) return { status: 'invalid', reason: 'The notice date is before the start date.' };
  const years = fullYearsBetween(start, noticeDate);
  const months = fullMonthsBetween(start, noticeDate);
  let statutory;
  if (months < 1) statutory = 0;
  else if (by === 'employee') statutory = NOTICE.employeeMin;
  else if (years < 2) statutory = 1;
  else statutory = Math.min(years, NOTICE.maxEmployerWeeks);
  // Notice ends on the corresponding date: 1 week from Monday 21 Sep = Monday 28 Sep; 1 month from 21 Sep = 21 Oct
  // (31 Jan + 1 month = 28/29 Feb). The longer of the statutory and contract notice applies.
  const statEnd = statutory > 0 ? addDays(noticeDate, statutory * 7) : null;
  let contractEnd = null, contract = null;
  if (contractMonths > 0) { contractEnd = addMonths(noticeDate, contractMonths); contract = { months: contractMonths }; }
  else if (contractWeeks > 0) { contractEnd = addDays(noticeDate, contractWeeks * 7); contract = { weeks: contractWeeks }; }
  const contractLonger = !!contractEnd && (!statEnd || contractEnd > statEnd);
  const endDate = contractLonger ? contractEnd : statEnd;
  const weeks = contractLonger && contract.weeks ? contractWeeks : contractLonger ? null : statutory;
  return {
    status: 'ok', years, months, statutory, weeks, contract, contractLonger, endDate,
    days: endDate ? daysBetween(noticeDate, endDate) : 0,
  };
}

/** Pay rise: from a percentage, a new salary or an amount. */
export function payRise({ current, mode, value }) {
  if (!(current > 0)) return needs('current');
  if (!(value >= 0) || value === null) return needs('value');
  let next;
  if (mode === 'percent') next = current * (1 + value / 100);
  else if (mode === 'new') next = value;
  else if (mode === 'amount') next = current + value;
  else return needs('mode');
  const diff = next - current;
  return {
    status: 'ok', next: round(next, 2), diff: round(diff, 2), percent: round(diff / current * 100, 2),
    perMonth: round(diff / 12, 2), perWeek: round(diff / 52, 2),
  };
}

/**
 * Average weekly earnings over the relevant period (as used for SSP, SMP, SPP, SAP, ShPP).
 * Weekly-paid: total ÷ weeks. Monthly-paid: (total ÷ months) × 12 ÷ 52.
 */
export function averageWeeklyEarnings({ frequency, payments, date = null }) {
  const p = (payments || []).filter((x) => x !== null && x >= 0);
  if (!p.length) return needs('payments');
  const total = p.reduce((a, b) => a + b, 0);
  let awe;
  if (frequency === 'weekly') awe = total / p.length;
  else if (frequency === 'fortnightly') awe = total / (p.length * 2);
  else if (frequency === 'four-weekly') awe = total / (p.length * 4);
  else if (frequency === 'monthly') awe = total / p.length * 12 / 52;
  else return needs('frequency');
  const sp = rateOn('statutoryPay', date);
  const ss = rateOn('ssp', date);
  return {
    status: 'ok', total: round(total, 2), awe: round(awe, 2), lel: sp.lel, meetsLel: awe >= sp.lel,
    sspWeekly: round(Math.min(ss.weekly, round(awe * ss.percent, 2)), 2),
    smpFirst6: round(Math.ceil(awe * 0.9 * 100 - 1e-7) / 100, 2),
  };
}
