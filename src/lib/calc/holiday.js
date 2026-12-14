// Holiday & leave calculations beyond the pro rata page (that one lives in holidayCalc.js).
// Rules: GOV.UK holiday-entitlement-rights (entitlement, calculate-leave-entitlement, holiday-pay).
import { HOLIDAY } from '../../data/rates.js';
import { BANK_HOLIDAYS } from '../../data/bankHolidays.js';
import { roundIrregular } from './holidayCalc.js';
import { roundUpToHalf, round } from './format.js';
import { addYears, daysBetween, isISO, weekday, fullMonthsBetween } from './dates.js';

const needs = (missing) => ({ status: 'needs-input', missing });

/** Full-year statutory entitlement. daysPerWeek can be fractional (e.g. 2.5), up to 7. */
export function fullYearEntitlement({ daysPerWeek, hoursPerWeek = null }) {
  const d = daysPerWeek;
  if (!(d > 0 && d <= 7)) return needs('daysPerWeek');
  const capped = HOLIDAY.weeks * d > HOLIDAY.capDays;
  const days = Math.min(HOLIDAY.weeks * d, HOLIDAY.capDays);
  const weeks = days / d;
  const hours = hoursPerWeek > 0 ? weeks * hoursPerWeek : null;
  return { status: 'ok', days: round(days, 2), hours: hours === null ? null : round(hours, 2), weeks: round(weeks, 2), capped };
}

/** Part-time share of a full-time contractual entitlement, never below the statutory minimum. */
export function partTimeHoliday({ ftDays = 5, ftEntitlement, ptDays, ptHours = null }) {
  if (!(ftDays > 0 && ftDays <= 7)) return needs('ftDays');
  if (!(ftEntitlement > 0)) return needs('ftEntitlement');
  if (!(ptDays > 0 && ptDays <= 7)) return needs('ptDays');
  const proRata = ftEntitlement * ptDays / ftDays;
  const statutory = Math.min(HOLIDAY.weeks * ptDays, HOLIDAY.capDays);
  const days = Math.max(proRata, statutory);
  const hoursPerDay = ptHours > 0 ? ptHours / ptDays : null;
  return {
    status: 'ok', days: round(days, 2), proRata: round(proRata, 2), statutory: round(statutory, 2),
    topUpToStatutory: proRata < statutory, hours: hoursPerDay ? round(days * hoursPerDay, 2) : null,
    weeks: round(days / ptDays, 2),
  };
}

/**
 * A week's holiday pay, a day's holiday pay and the total for the days taken.
 * method: 'salary' (annual salary, fixed), 'weekly' (fixed weekly pay), 'hourly' (fixed hours × rate),
 *         'average' (variable pay: total pay over up to 52 paid weeks).
 */
export function holidayPay({ method, annualSalary, weeklyPay, hourlyRate, hoursPerWeek, totalPay, paidWeeks, daysPerWeek, daysTaken = null }) {
  let weekPay;
  if (method === 'salary') { if (!(annualSalary > 0)) return needs('annualSalary'); weekPay = annualSalary / 52; }
  else if (method === 'weekly') { if (!(weeklyPay > 0)) return needs('weeklyPay'); weekPay = weeklyPay; }
  else if (method === 'hourly') {
    if (!(hourlyRate > 0)) return needs('hourlyRate');
    if (!(hoursPerWeek > 0)) return needs('hoursPerWeek');
    weekPay = hourlyRate * hoursPerWeek;
  } else if (method === 'average') {
    if (!(totalPay > 0)) return needs('totalPay');
    if (!(paidWeeks > 0 && paidWeeks <= HOLIDAY.referenceWeeks)) return needs('paidWeeks');
    weekPay = totalPay / paidWeeks;
  } else return needs('method');
  if (!(daysPerWeek > 0 && daysPerWeek <= 7)) return needs('daysPerWeek');
  const dayPay = weekPay / daysPerWeek;
  const total = daysTaken > 0 ? dayPay * daysTaken : null;
  const annualDays = Math.min(HOLIDAY.weeks * daysPerWeek, HOLIDAY.capDays);
  return {
    status: 'ok', weekPay: round(weekPay, 2), dayPay: round(dayPay, 2), total: total === null ? null : round(total, 2),
    annualDays: round(annualDays, 2), annualHolidayPay: round(dayPay * annualDays, 2),
  };
}

/** Irregular-hours / part-year accrual: 12.07% of hours worked, plus rolled-up holiday pay if pay is given. */
export function irregularHoliday({ hours, pay = null }) {
  if (!(hours > 0)) return needs('hours');
  const raw = hours * HOLIDAY.irregularRate;
  return {
    status: 'ok', exact: round(raw, 2), raw, rounded: roundIrregular(raw),
    rolledUp: pay > 0 ? round(pay * HOLIDAY.irregularRate, 2) : null,
  };
}

/** Days in the leave year that starts on yearStart. */
export const leaveYearDays = (yearStart) => daysBetween(yearStart, addYears(yearStart, 1));

/**
 * Holiday built up by a leaver and what's owed: (entitlement × share of leave year worked) − leave taken.
 * Share = days from the leave-year start to the leaving date (inclusive) ÷ days in the leave year.
 * Not rounded: GOV.UK's half-day rounding is for starters; we show the exact figure to 2 dp.
 */
export function holidayAccrual({ entitlement, yearStart, leaveDate, taken = 0, dayRate = null }) {
  if (!(entitlement > 0)) return needs('entitlement');
  if (!isISO(yearStart)) return needs('yearStart');
  if (!isISO(leaveDate)) return needs('leaveDate');
  const total = leaveYearDays(yearStart);
  const worked = daysBetween(yearStart, leaveDate) + 1;
  if (worked < 1 || worked > total) return { status: 'invalid', reason: 'The leaving date must fall inside the leave year.' };
  const accrued = entitlement * worked / total;
  const owed = accrued - (taken || 0);
  return {
    status: 'ok', accrued: round(accrued, 2), owed: round(owed, 2), daysWorked: worked, daysInYear: total,
    share: worked / total, pay: dayRate > 0 ? round(owed * dayRate, 2) : null,
  };
}

/**
 * Annual leave balance: entitlement + carried over − taken − booked, plus how much has built up
 * so far under GOV.UK's accrual system (one-twelfth per month started, rounded up to ½ day).
 */
export function annualLeave({ entitlement, carried = 0, taken = 0, booked = 0, yearStart = null, today = null }) {
  if (!(entitlement > 0)) return needs('entitlement');
  const total = entitlement + (carried || 0);
  const remaining = total - (taken || 0) - (booked || 0);
  let accrued = null, monthsStarted = null;
  if (isISO(yearStart) && isISO(today) && today >= yearStart) {
    monthsStarted = Math.min(12, fullMonthsBetween(yearStart, today) + 1);
    accrued = roundUpToHalf(entitlement * monthsStarted / 12) + (carried || 0);
  }
  return {
    status: 'ok', total: round(total, 2), remaining: round(remaining, 2), unbooked: round(total - (taken || 0) - (booked || 0), 2),
    accrued, monthsStarted, availableNow: accrued === null ? null : round(accrued - (taken || 0), 2),
  };
}

/** GOV.UK accrual example: one-twelfth of the year's leave per month, rounded up to the nearest ½ day. */
export const accrualForMonths = (entitlement, months) => roundUpToHalf(entitlement * months / 12);

/**
 * Bank holidays for a part-time worker: how many fall on their working days vs a pro rata share.
 * workDays: weekday numbers (0 = Sunday … 6 = Saturday). Pro rata share is based on a 5-day week.
 */
export function bankHolidayShare({ region, year, workDays }) {
  const list = (BANK_HOLIDAYS[region] || []).filter((b) => b.date.startsWith(String(year)));
  if (!list.length) return needs('year');
  if (!workDays || !workDays.length) return needs('workDays');
  const onDays = list.filter((b) => workDays.includes(weekday(b.date)));
  const proRata = list.length * workDays.length / 5;
  return {
    status: 'ok', total: list.length, list, onWorkDays: onDays.length, onDays,
    proRata: round(proRata, 2), difference: round(proRata - onDays.length, 2),
    statutoryDays: round(Math.min(HOLIDAY.weeks * workDays.length, HOLIDAY.capDays), 2),
  };
}

/** Time off in lieu balance. */
export function toil({ overtimeHours, multiplier = 1, takenHours = 0, hoursPerDay = null }) {
  if (!(overtimeHours >= 0)) return needs('overtimeHours');
  const earned = overtimeHours * multiplier;
  const balance = earned - (takenHours || 0);
  return {
    status: 'ok', earned: round(earned, 2), balance: round(balance, 2),
    days: hoursPerDay > 0 ? round(balance / hoursPerDay, 2) : null,
  };
}
