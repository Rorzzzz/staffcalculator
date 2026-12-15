// Leave calculators added 15 Dec 2026: unpaid parental, carer's, neonatal care, parental bereavement,
// keeping in touch days, jury service, term-time only and compressed hours. Rules from GOV.UK (see rates.js SRC).
import { rateOn, smpRateOn, HOLIDAY, todayISO } from '../../data/rates.js';
import { round, ceilPenny } from './format.js';
import { addDays, addWeeks, addYears, daysBetween, isISO } from './dates.js';
import { ninety } from './family.js';

const needs = (missing) => ({ status: 'needs-input', missing });
const pos = (x) => typeof x === 'number' && x > 0;
const nonneg = (x) => typeof x === 'number' && x >= 0;

/** Weekly statutory rate (SMP standard rate, also used for neonatal and bereavement pay) and earnings threshold in force on `date`. */
export function statutoryWeekly(awe, date = null) {
  const r = rateOn('statutoryPay', date);
  if (!(awe >= r.lel)) return { qualifies: false, weekly: 0, rate: r };
  const n = ninety(awe);
  return { qualifies: true, weekly: Math.min(r.standard, n), ninety: n, capped: r.standard <= n, rate: r };
}

/**
 * Unpaid parental leave: 18 weeks per child up to their 18th birthday; at most 4 weeks per child per year
 * (unless the employer agrees more); taken in whole weeks unless the child is disabled. A "week" is the
 * time normally worked over 7 days; for irregular weeks, days worked a year ÷ 52. 21 days' notice.
 */
export function unpaidParental({ daysPerWeek = null, daysPerYear = null, usedWeeks = 0, takenThisYear = 0, childDob = null, start = null, today = null }) {
  const weekDays = daysPerYear != null ? (pos(daysPerYear) ? daysPerYear / 52 : null) : daysPerWeek;
  if (!pos(weekDays)) return needs('daysPerWeek');
  if (!nonneg(usedWeeks) || usedWeeks > 18) return { status: 'invalid', reason: 'Weeks already used must be between 0 and 18.' };
  const remaining = 18 - usedWeeks;
  const yearLeft = Math.max(0, 4 - (takenThisYear || 0));
  const now = today || todayISO();
  let turns18 = null, expired = false, yearsLeft = null;
  if (childDob && isISO(childDob)) {
    turns18 = addYears(childDob, 18);
    expired = daysBetween(now, turns18) <= 0;
    yearsLeft = Math.max(0, daysBetween(now, turns18) / 365.25);
  }
  const canTakeNow = expired ? 0 : Math.min(remaining, yearLeft);
  const noticeBy = start && isISO(start) ? addDays(start, -21) : null;
  return {
    status: 'ok', weekDays: round(weekDays, 2), remaining, remainingDays: round(remaining * weekDays, 1),
    yearLeft, canTakeNow, canTakeNowDays: round(canTakeNow * weekDays, 1), turns18, expired,
    yearsLeft: yearsLeft == null ? null : round(yearsLeft, 1), noticeBy,
  };
}

/** Notice for carer's leave: half a day or a day → 3 days; longer → twice the leave, in full days. */
export function carersNoticeDays(requestDays) {
  if (!pos(requestDays)) return null;
  return requestDays <= 1 ? 3 : Math.ceil(requestDays * 2);
}

/**
 * Carer's leave: one week every 12 months (the time they usually work over 7 days), from day one.
 * Irregular hours: total hours in the previous 12 months ÷ 52 (or ÷ weeks employed if under a year).
 */
export function carersLeave({ irregular = false, daysPerWeek = null, hoursPerWeek = null, hours12m = null, weeksEmployed = null, usedDays = 0, usedHours = 0, requestDays = null, start = null }) {
  let days = null, hours = null;
  if (irregular) {
    if (!pos(hours12m)) return needs('hours12m');
    const weeks = pos(weeksEmployed) ? Math.min(52, weeksEmployed) : 52;
    hours = hours12m / weeks;
  } else {
    if (!pos(daysPerWeek) || daysPerWeek > 7) return needs('daysPerWeek');
    days = daysPerWeek;
    if (pos(hoursPerWeek)) hours = hoursPerWeek;
  }
  const notice = carersNoticeDays(requestDays);
  return {
    status: 'ok', days, hours: hours == null ? null : round(hours, 2),
    leftDays: days == null ? null : Math.max(0, round(days - (usedDays || 0), 2)),
    leftHours: hours == null ? null : Math.max(0, round(hours - (usedHours || 0), 2)),
    noticeDays: notice, requestBy: notice && start && isISO(start) ? addDays(start, -notice) : null,
  };
}

/**
 * Neonatal care leave and pay: 1 week for every 7 full, continuous days in neonatal care (care starting within
 * 28 days of birth), up to 12 weeks, taken within 68 weeks of birth. Pay: lower of the standard rate or 90% of AWE,
 * if AWE ≥ the earnings threshold and 26 weeks' service by the qualifying week.
 */
export function neonatal({ daysInCare, awe = null, serviceOk = true, birth = null, usedWeeks = 0, date = null }) {
  if (!nonneg(daysInCare)) return needs('daysInCare');
  const earned = Math.min(12, Math.floor(daysInCare / 7));
  const weeks = Math.max(0, earned - (usedWeeks || 0));
  const qualifiesLeave = daysInCare >= 7;
  let pay = null;
  if (awe != null && awe > 0) {
    const p = statutoryWeekly(awe, date);
    const paid = p.qualifies && serviceOk;
    pay = { ...p, qualifies: paid, reason: !serviceOk ? 'service' : !p.qualifies ? 'earnings' : null, total: paid ? round(p.weekly * weeks, 2) : 0 };
  }
  return { status: 'ok', qualifiesLeave, earned, weeks, deadline: birth && isISO(birth) ? addWeeks(birth, 68) : null, pay, toNextWeek: earned < 12 ? 7 - (daysInCare % 7) : 0 };
}

/**
 * Parental bereavement leave and pay: 2 weeks (together, separately or 1 week) within 56 weeks of the death.
 * Pay: lower of the standard rate or 90% of AWE; needs 26 weeks' service and AWE ≥ the earnings threshold.
 */
export function bereavement({ awe = null, weeks = 2, serviceOk = true, death = null, daysPerWeek = 5, date = null }) {
  if (!(weeks === 1 || weeks === 2)) return needs('weeks');
  let pay = null;
  if (awe != null && awe > 0) {
    const p = statutoryWeekly(awe, date);
    const paid = p.qualifies && serviceOk;
    pay = { ...p, qualifies: paid, reason: !serviceOk ? 'service' : !p.qualifies ? 'earnings' : null, total: paid ? round(p.weekly * weeks, 2) : 0 };
  }
  return { status: 'ok', weeks, days: weeks * (daysPerWeek || 5), deadline: death && isISO(death) ? addWeeks(death, 56) : null, pay };
}

/**
 * Keeping in touch days: up to 10 during maternity or adoption leave (20 "SPLIT" days during shared parental leave).
 * Pay is whatever is agreed. Two common ways: pay the full day's pay on top of statutory pay, or count the statutory
 * pay for that week towards it and pay the difference.
 */
export function kitDays({ days, dayPay, statPayWeekly = null, kitDaysThatWeek = null, leave = 'maternity', usedDays = 0, method = 'top' }) {
  if (!nonneg(days)) return needs('days');
  if (!nonneg(dayPay)) return needs('dayPay');
  const limit = leave === 'shared' ? 20 : 10;
  const allowed = Math.max(0, limit - (usedDays || 0));
  const counted = Math.min(days, allowed);
  const gross = round(counted * dayPay, 2);
  let extra = gross;
  if (method === 'offset' && pos(statPayWeekly)) {
    // Assumes KIT days fall in weeks where statutory pay is paid; offset one week's statutory pay per week containing KIT days.
    const perWeek = pos(kitDaysThatWeek) ? kitDaysThatWeek : Math.max(1, days);
    const weeks = Math.ceil(counted / perWeek);
    extra = 0;
    let left = counted;
    for (let w = 0; w < weeks; w++) { const d = Math.min(perWeek, left); left -= d; extra += Math.max(0, d * dayPay - statPayWeekly); }
    extra = round(extra, 2);
  }
  return { status: 'ok', limit, allowed, counted, over: Math.max(0, days - allowed), gross, extra };
}

/**
 * Jury service (England and Wales): loss of earnings and care costs up to a daily limit that depends on hours at
 * court (more than 4 hours, or 4 or less) and whether it's after the first 10 days; plus food and drink.
 * days: array of { hours } or a count with one hours value.
 */
export function juryPay({ days, hoursAtCourt = 7, lostPerDay, employerPays = 0, date = null, daysList = null }) {
  const r = rateOn('jury', date);
  const list = Array.isArray(daysList) && daysList.length ? daysList : (pos(days) ? Array.from({ length: Math.round(days) }, () => ({ hours: hoursAtCourt })) : null);
  if (!list) return needs('days');
  if (!nonneg(lostPerDay)) return needs('lostPerDay');
  let claim = 0, food = 0, capped = 0;
  const rows = list.map((d, i) => {
    const long = d.hours > 4;
    const limit = i < 10 ? (long ? r.first10Long : r.first10Short) : (long ? r.after10Long : r.after10Short);
    const loss = Math.max(0, lostPerDay - (employerPays || 0));
    const c = Math.min(loss, limit);
    if (loss > limit) capped++;
    claim += c;
    food += d.hours > 10 ? r.foodOver10h : r.foodUpTo10h;
    return { day: i + 1, limit, claim: round(c, 2) };
  });
  const loss = round(list.length * Math.max(0, lostPerDay - (employerPays || 0)), 2);
  return { status: 'ok', days: list.length, claim: round(claim, 2), food: round(food, 2), loss, shortfall: round(loss - claim, 2), capped, rows, rate: r };
}

/**
 * Term-time only: holiday for part-year workers builds up at 12.07% of hours worked (leave years from 1 April 2024),
 * capped at 5.6 weeks. Pay is commonly pro-rated: full-time salary × paid weeks ÷ 52.143 (paid weeks = weeks worked +
 * holiday weeks). Employers may use a contractual holiday figure instead (advanced).
 */
export function termTime({ weeksWorked, hoursPerWeek, ftHours = null, ftSalary = null, holidayWeeks = null, yearWeeks = 52.143 }) {
  if (!pos(weeksWorked) || weeksWorked > 52) return needs('weeksWorked');
  if (!pos(hoursPerWeek)) return needs('hoursPerWeek');
  const accrued = Math.min(HOLIDAY.irregularRate * weeksWorked * hoursPerWeek, HOLIDAY.weeks * hoursPerWeek);
  const statWeeks = accrued / hoursPerWeek;
  const holWeeks = holidayWeeks != null && holidayWeeks >= 0 ? holidayWeeks : statWeeks;
  const belowStat = holidayWeeks != null && holidayWeeks + 1e-9 < statWeeks;
  const paidWeeks = weeksWorked + holWeeks;
  let salary = null;
  if (pos(ftSalary)) {
    const hoursFactor = pos(ftHours) ? hoursPerWeek / ftHours : 1;
    const weeksFactor = paidWeeks / yearWeeks;
    salary = { factor: round(hoursFactor * weeksFactor, 4), weeksFactor: round(weeksFactor, 4), hoursFactor: round(hoursFactor, 4), annual: round(ftSalary * hoursFactor * weeksFactor, 2) };
    salary.monthly = round(salary.annual / 12, 2);
  }
  return { status: 'ok', statHours: round(accrued, 2), statWeeks: round(statWeeks, 2), holWeeks: round(holWeeks, 2), holHours: round(holWeeks * hoursPerWeek, 2), belowStat, paidWeeks: round(paidWeeks, 2), salary };
}

/**
 * Compressed hours: the same weekly (or fortnightly) hours over fewer days. Holiday is fairest in hours:
 * 5.6 weeks × weekly hours (statutory), or a contractual allowance converted to hours.
 */
export function compressedHours({ weeklyHours, days, fortnight = false, contractDays = null, ftDayHours = null, bankHolidaysOnWorkDays = null }) {
  if (!pos(weeklyHours)) return needs('weeklyHours');
  if (!pos(days) || days > (fortnight ? 14 : 7)) return needs('days');
  const weekDaysAvg = fortnight ? days / 2 : days;
  const dayHours = weeklyHours / weekDaysAvg;
  const statHours = HOLIDAY.weeks * weeklyHours;
  const statDays = Math.min(statHours / dayHours, HOLIDAY.capDays);
  let contractHours = null;
  if (pos(contractDays)) contractHours = contractDays * (pos(ftDayHours) ? ftDayHours : weeklyHours / 5);
  const allowance = contractHours != null ? Math.max(contractHours, statHours) : statHours;
  const bhHours = pos(bankHolidaysOnWorkDays) ? bankHolidaysOnWorkDays * dayHours : null;
  return {
    status: 'ok', dayHours: round(dayHours, 2), statHours: round(statHours, 2), statDays: round(statDays, 2),
    contractHours: contractHours == null ? null : round(contractHours, 2), belowStat: contractHours != null && contractHours + 1e-9 < statHours,
    allowance: round(allowance, 2), allowanceDays: round(allowance / dayHours, 2), bhHours: bhHours == null ? null : round(bhHours, 2),
    leftAfterBh: bhHours == null ? null : round(allowance - bhHours, 2), longDayBreak: dayHours > 6,
  };
}

export { smpRateOn, ceilPenny };
