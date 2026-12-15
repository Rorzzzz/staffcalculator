// Maternity, paternity, shared parental and adoption pay/leave, and Maternity Allowance.
// Rates: data/rates.js (statutoryPay, maternityAllowance). Dates: weeks run Sunday to Saturday.
import { rateOn, smpRateOn } from '../../data/rates.js';
import { round, ceilPenny } from './format.js';
import { addDays, addWeeks, isISO, sundayOnOrBefore } from './dates.js';

const needs = (missing) => ({ status: 'needs-input', missing });
/** 90% of average weekly earnings, rounded up to the next penny so it is never below 90%. */
export const ninety = (awe) => ceilPenny(awe * 0.9);

/** Key dates from the due date: expected week of childbirth (EWC), qualifying week, earliest leave. */
export function birthWeeks(due) {
  const ewc = sundayOnOrBefore(due);
  const qwStart = addWeeks(ewc, -15);
  return {
    ewc, ewcEnd: addDays(ewc, 6), qwStart, qwEnd: addDays(qwStart, 6),
    earliestLeave: addWeeks(ewc, -11), autoStartFrom: addWeeks(ewc, -4),
  };
}

/**
 * Statutory Maternity Pay or Statutory Adoption Pay (same formula):
 * weeks 1–6 at 90% of AWE, weeks 7–39 at the standard rate or 90% if lower.
 * With a start date, each of weeks 7–39 uses the standard rate in force when that week starts
 * (the SMP rate changes on the first Sunday in April).
 */
export function smp({ awe, startDate = null, date = null }) {
  if (!(awe > 0)) return needs('awe');
  const r = rateOn('statutoryPay', isISO(startDate) ? startDate : date);
  const higher = ninety(awe);
  let dates = null, weekRates = null;
  if (isISO(startDate)) {
    dates = {
      start: startDate, week6End: addDays(startDate, 41), week7Start: addDays(startDate, 42),
      payEnd: addDays(startDate, 39 * 7 - 1), leaveEnd: addDays(startDate, 52 * 7 - 1), returnDate: addDays(startDate, 52 * 7),
    };
    weekRates = [];
    for (let w = 6; w < 39; w++) weekRates.push(smpRateOn(addDays(startDate, w * 7)));
  }
  const r7 = weekRates ? weekRates[0] : r;
  const lower = Math.min(r7.standard, higher);
  const first6 = round(higher * 6, 2);
  const next33 = weekRates ? round(weekRates.reduce((a, x) => a + Math.min(x.standard, higher), 0), 2) : round(lower * 33, 2);
  // Where the rate changes part-way: the later rate, the date it starts and how many weeks get it.
  let rateChange = null;
  if (weekRates && weekRates[32].standard !== r7.standard) {
    const i = weekRates.findIndex((x) => x.standard !== r7.standard);
    const nr = weekRates[32];
    rateChange = { from: addDays(startDate, (6 + i) * 7), standard: nr.standard, weekly: Math.min(nr.standard, higher), weeks: 33 - i, proposed: !!nr.proposed };
  }
  // Earnings threshold: the one in force at the end of the qualifying week (HMRC). Without the due date, the
  // qualifying week ends between 15 and 4 weeks before the start, so if April falls in that window both limits apply.
  let lel = r.lel, eligible = awe >= r.lel, lelRange = null;
  if (isISO(startDate)) {
    const a = rateOn('statutoryPay', addWeeks(startDate, -15)).lel, b = rateOn('statutoryPay', addWeeks(startDate, -4)).lel;
    if (a !== b) { const lo = Math.min(a, b), hi = Math.max(a, b); lelRange = [lo, hi]; lel = lo; eligible = awe >= hi ? true : awe < lo ? false : null; }
    else { lel = a; eligible = awe >= a; }
  }
  return {
    status: 'ok', eligible, lel, lelRange, higher, lower, standard: r7.standard,
    first6, next33, total: round(first6 + next33, 2), lowerIsNinety: lower < r7.standard, dates, rateChange,
    proposed: !!(r7.proposed || (rateChange && rateChange.proposed)),
    crossesApril: dates && !rateChange ? crossesNewTaxYear(dates.week7Start, dates.payEnd) : false,
  };
}

/** Do any weeks fall on/after the next 6 April after the start (when new rates usually apply)? */
export function crossesNewTaxYear(from, to) {
  const y = Number(from.slice(0, 4));
  const next = from < y + '-04-06' ? y + '-04-06' : (y + 1) + '-04-06';
  return to >= next ? next : false;
}

/** Maternity leave dates from the due date and (optionally) the chosen start date. */
export function maternityLeave({ due, leaveStart = null }) {
  if (!isISO(due)) return needs('due');
  const w = birthWeeks(due);
  const out = { status: 'ok', ...w, noticeBy: w.qwEnd };
  if (isISO(leaveStart)) {
    out.leaveStart = leaveStart;
    out.tooEarly = leaveStart < w.earliestLeave;
    out.omlEnd = addDays(leaveStart, 26 * 7 - 1);
    out.amlStart = addDays(leaveStart, 26 * 7);
    out.amlEnd = addDays(leaveStart, 52 * 7 - 1);
    out.payEnd = addDays(leaveStart, 39 * 7 - 1);
    out.returnDate = addDays(leaveStart, 52 * 7);
  }
  out.compulsoryEnd = addWeeks(due, 2);
  return out;
}

/** Statutory Paternity Pay and leave: 1 or 2 weeks at the standard rate or 90% of AWE if lower. */
export function paternity({ awe, weeks = 2, daysPerWeek = 5, due = null, date = null }) {
  if (!(awe > 0)) return needs('awe');
  if (!(weeks === 1 || weeks === 2)) return needs('weeks');
  const r = rateOn('statutoryPay', isISO(due) ? due : date);
  const weekly = Math.min(r.standard, ninety(awe));
  const lel = isISO(due) ? rateOn('statutoryPay', birthWeeks(due).qwEnd).lel : r.lel; // threshold at the end of the qualifying week
  const out = {
    status: 'ok', eligible: awe >= lel, lel, weekly, total: round(weekly * weeks, 2),
    leaveDays: weeks * daysPerWeek, lowerIsNinety: weekly < r.standard, proposed: !!r.proposed, standard: r.standard,
  };
  if (isISO(due)) {
    const w = birthWeeks(due);
    Object.assign(out, { qwStart: w.qwStart, qwEnd: w.qwEnd, noticeBy: w.qwEnd, latestEnd: addDays(addWeeks(due, 52), -1) });
  }
  return out;
}

/**
 * Shared Parental Leave and Pay: 52 weeks of leave and 39 weeks of pay, less the maternity/adoption
 * leave and pay already used. The birth mother must take at least 2 weeks of maternity leave.
 */
export function sharedParental({ matWeeks, payWeeks = null, awe = null, partnerWeeks = null, date = null }) {
  if (!(matWeeks >= 2 && matWeeks <= 52)) return needs('matWeeks');
  const used = payWeeks === null ? Math.min(matWeeks, 39) : payWeeks;
  const splWeeks = 52 - matWeeks;
  const shppWeeks = Math.max(0, 39 - used);
  const r = rateOn('statutoryPay', date);
  const weekly = awe > 0 ? Math.min(r.standard, ninety(awe)) : null;
  const paidWeeks = partnerWeeks === null ? shppWeeks : Math.min(partnerWeeks, shppWeeks);
  return {
    status: 'ok', splWeeks, shppWeeks, weekly, eligible: awe > 0 ? awe >= r.lel : null, proposed: !!r.proposed, standard: r.standard,
    total: weekly === null ? null : round(weekly * paidWeeks, 2), paidWeeks,
    unpaidWeeks: partnerWeeks === null ? splWeeks - shppWeeks : Math.max(0, Math.min(partnerWeeks, splWeeks) - shppWeeks),
  };
}

/** Adoption: pay as SMP; leave can start up to 14 days before placement (UK adoptions). */
export function adoption({ awe, placement = null, leaveStart = null }) {
  const pay = smp({ awe, startDate: isISO(leaveStart) ? leaveStart : null });
  if (pay.status !== 'ok') return pay;
  if (isISO(placement)) {
    pay.earliestStart = addDays(placement, -14);
    pay.tooEarly = isISO(leaveStart) ? leaveStart < pay.earliestStart : false;
  }
  return pay;
}

/** Maternity Allowance. route: 'employed' | 'self' | 'spouse'. */
export function maternityAllowance({ route, awe = null, class2Weeks = null, date = null }) {
  const r = rateOn('maternityAllowance', date);
  if (route === 'spouse') return { status: 'ok', weekly: r.lower, weeks: 14, total: round(r.lower * 14, 2), rate: r };
  if (route === 'self') {
    if (!(class2Weeks >= 0)) return needs('class2Weeks');
    // DWP DMG 62540–62541: over the 13-week earnings period, each week with Class 2 paid counts as
    // earnings whose 90% = the standard rate; each week without counts as the MA threshold (£30 → £27).
    const paid = Math.min(13, Math.floor(class2Weeks));
    const weekly = round((paid * r.standard + (13 - paid) * round(r.threshold * 0.9, 2)) / 13, 2);
    return { status: 'ok', weekly, weeks: 39, total: round(weekly * 39, 2), paid, topUpWeeks: 13 - paid, topUpCost: round((13 - paid) * r.class2Weekly, 2), full: paid === 13, rate: r };
  }
  if (route === 'employed') {
    if (!(awe > 0)) return needs('awe');
    const weekly = Math.min(r.standard, round(awe * 0.9, 2));
    return { status: 'ok', eligible: awe >= r.threshold, weekly, weeks: 39, total: round(weekly * 39, 2), lowerIsNinety: weekly < r.standard, rate: r };
  }
  return needs('route');
}
