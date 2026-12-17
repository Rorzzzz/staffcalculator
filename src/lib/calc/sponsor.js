// Sponsor licence and right to work dates and checks (Home Office sponsor guidance, Appendix Skilled Worker,
// Employer's guide to right to work checks). Pure functions; dates are ISO yyyy-mm-dd.
import { rateOn } from '../../data/rates.js';
import { round } from './format.js';
import { addDays, addMonths, isISO, weekday } from './dates.js';
import { bankHolidaySet } from './time.js';

const needs = (missing) => ({ status: 'needs-input', missing });

// Glossary: a working day is any day other than a Saturday, Sunday or UK bank holiday.
const isWorkingDay = (d, bh) => { const w = weekday(d); return w !== 0 && w !== 6 && !bh.has(d); };

/** The nth working day counting `start` itself as day 1 if it is a working day. */
export function nthWorkingDay(start, n, region = 'england-and-wales') {
  const bh = bankHolidaySet(region);
  let d = start, c = isWorkingDay(start, bh) ? 1 : 0;
  while (c < n) { d = addDays(d, 1); if (isWorkingDay(d, bh)) c++; }
  return d;
}

/** `n` working days after `date` (the day itself not counted). */
export function workingDaysAfter(date, n, region = 'england-and-wales') {
  const bh = bankHolidaySet(region);
  let d = date, c = 0;
  while (c < n) { d = addDays(d, 1); if (isWorkingDay(d, bh)) c++; }
  return d;
}

export const SPONSOR_EVENTS = {
  worker: { label: 'Change to a worker', days: 10 },
  absence: { label: 'Unauthorised absence', days: 10 },
  nostart: { label: 'Worker has not started', days: 10 },
  org: { label: 'Change to your organisation', days: 20 },
};

/**
 * Report-by date for a sponsor reporting duty.
 * worker: 10 working days after the event (Part 3 C1.15). org: 20 working days after becoming aware of it (C1.13, C2.3).
 * absence: date = first day of unauthorised absence; reportable once it passes 10 consecutive working days,
 *   report no later than 10 working days after the 10th day of absence (C1.19).
 * nostart: date = latest of CoS start date / eVisa valid-from / grant notified; worker should start within 28 days,
 *   report by the end of 10 working days after the 28-day period (Part 2 S3.15–S3.17).
 */
export function sponsorDeadline({ event, date, region = 'england-and-wales' }) {
  const ev = SPONSOR_EVENTS[event];
  if (!ev) return needs('event');
  if (!isISO(date)) return needs('date');
  let trigger = date, extra = {};
  if (event === 'absence') {
    trigger = nthWorkingDay(date, 10, region);
    extra = { tenthDay: trigger, reportableFrom: workingDaysAfter(trigger, 1, region) };
  } else if (event === 'nostart') {
    trigger = addDays(date, 28);
    extra = { periodEnds: trigger };
  }
  return { status: 'ok', event, days: ev.days, trigger, reportBy: workingDaysAfter(trigger, ev.days, region), ...extra };
}

export const ABSENCE_TYPES = {
  unpaid: { label: 'Unpaid leave', counts: true },
  reduced: { label: 'Reduced pay', counts: true },
  sick: { label: 'Sick leave', counts: false },
  family: { label: 'Statutory family leave', counts: false }, // maternity, paternity, parental, shared parental, adoption, neonatal care
  jury: { label: 'Jury service or court witness', counts: false },
  strike: { label: 'Legal industrial action', counts: false },
  crisis: { label: 'Agreed crisis volunteering', counts: false },
};

/**
 * Unpaid / reduced-pay absence against the 4-week limit (Part 2 S4.19–S4.28).
 * Limit = 4 × normal working days a week, in the calendar year (1 Jan–31 Dec).
 * Either give `daysTaken` (simple count) or `periods` [{start, end, type}] with the worker's working weekdays.
 * Permissible absences (sick, statutory family leave, jury service etc.) do not count but should still be reported.
 */
export function unpaidAbsence({ daysPerWeek, daysTaken = null, periods = null, year, workDays = [1, 2, 3, 4, 5], skipBankHolidays = true, region = 'england-and-wales' }) {
  const perWeek = periods ? workDays.length : daysPerWeek;
  if (!(perWeek > 0 && perWeek <= 7)) return needs('daysPerWeek');
  const limit = round(4 * perWeek, 2);
  let counted = 0, excluded = 0, overDate = null;
  const rows = [];
  if (periods) {
    if (!(year >= 2000 && year <= 2100)) return needs('year');
    const bh = skipBankHolidays ? bankHolidaySet(region) : new Set();
    const ys = `${year}-01-01`, ye = `${year}-12-31`;
    const valid = periods.filter((p) => isISO(p.start) && isISO(p.end) && p.end >= p.start && ABSENCE_TYPES[p.type]);
    if (!valid.length) return needs('periods');
    // Walk the days in date order so we can find the day the limit is passed.
    const days = [];
    for (const p of valid) {
      let n = 0;
      const from = p.start < ys ? ys : p.start, to = p.end > ye ? ye : p.end;
      for (let d = from; d <= to; d = addDays(d, 1)) {
        if (!workDays.includes(weekday(d)) || bh.has(d)) continue;
        n++; days.push({ d, counts: ABSENCE_TYPES[p.type].counts });
      }
      rows.push({ ...p, days: n, counts: ABSENCE_TYPES[p.type].counts });
    }
    days.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
    const seen = new Set();
    for (const x of days) {
      if (seen.has(x.d)) continue; // overlapping periods: count a day once
      seen.add(x.d);
      if (x.counts) { counted++; if (counted > limit && !overDate) overDate = x.d; } else excluded++;
    }
  } else {
    if (!(daysTaken >= 0)) return needs('daysTaken');
    counted = daysTaken;
  }
  const over = counted > limit;
  return {
    status: 'ok', limit, perWeek, counted, excluded, left: round(Math.max(0, limit - counted), 2), over,
    overDate, reportBy: overDate ? workingDaysAfter(overDate, 10, region) : null,
    totalWithExcluded: counted + excluded, rows,
  };
}

/**
 * Skilled Worker salary check (Appendix Skilled Worker SW 4.2, table after SW 4.4, SW 14.1–14.4).
 * General threshold: salary for the first 48 hours a week only (SW 14.3), not pro-rated for part time.
 * Going rate: based on 37.5 hours, pro-rated to the weekly hours, × 90/80/70% where the option allows (SW 14.4);
 *   full weekly hours count even above 48. Health/education going rates (Tables 3–5) are pro-rated as stated in
 *   Appendix Skilled Occupations, so the user enters the rate for the worker's hours (prorate = false).
 * legacy: first granted before 4 April 2024 with continuous Skilled Worker permission (application before
 *   4 April 2030), or a Health and Care ASHE salary job – options F to J apply.
 */
export function skilledWorkerSalary({ salary, hours, goingRate, option = 'standard', legacy = false, date = null }) {
  const r = rateOn('skilledWorker', date);
  const o = r.options[option];
  if (!o) return needs('option');
  if (!(salary > 0)) return needs('salary');
  if (!(hours > 0 && hours <= 100)) return needs('hours');
  if (!(goingRate > 0)) return needs('goingRate');
  const general = legacy ? o.legacy : o.general;
  const prorate = option !== 'healthEducation';
  const hourly = salary / (hours * 52);
  const countedHours = Math.min(hours, r.hoursCap);
  const salaryForGeneral = round(hourly * countedHours * 52, 2);
  const goingForHours = prorate ? goingRate * hours / r.baseHours : goingRate;
  const goingNeeded = round(goingForHours * o.pct, 2);
  const meetsGeneral = salaryForGeneral >= general;
  const meetsGoing = salary >= goingNeeded - 1e-9;
  const needed = Math.max(general * hours / countedHours, goingNeeded); // salary at these hours that meets both
  return {
    status: 'ok', option, legacy, general, pct: o.pct, hourly: round(hourly, 2), countedHours, salaryForGeneral,
    goingForHours: round(goingForHours, 2), goingNeeded, meetsGeneral, meetsGoing, meets: meetsGeneral && meetsGoing,
    needed: round(needed, 2), shortfall: round(Math.max(0, needed - salary), 2), capped: hours > r.hoursCap, prorate,
    nmw: rateOn('nmw', date).bands['21+'], rate: r,
  };
}

export const RTW_STATUS = {
  unlimited: 'No time limit',
  limited: 'Time-limited permission',
  pvn: 'Positive Verification Notice',
};

/**
 * Right to work follow-up check dates (Employer's guide to right to work checks, section 4).
 * unlimited: British/Irish, settled status, EU Settlement Scheme status – no follow-up check.
 * limited: re-check on or before the date permission ends; if an in-time application/appeal is pending on that date,
 *   the statutory excuse continues up to 28 calendar days for a PVN or online check.
 * pvn: statutory excuse lasts 6 months from the date on the PVN; follow-up before it expires.
 */
export function rightToWorkDates({ status, expiry, pvnDate, pending = false }) {
  if (status === 'unlimited') return { status: 'ok', type: status, none: true };
  if (status === 'limited') {
    if (!isISO(expiry)) return needs('expiry');
    return {
      status: 'ok', type: status, checkBy: expiry,
      reminders: [addMonths(expiry, -3), addMonths(expiry, -1)],
      graceEnds: pending ? addDays(expiry, 28) : null,
    };
  }
  if (status === 'pvn') {
    if (!isISO(pvnDate)) return needs('pvnDate');
    const ends = addMonths(pvnDate, 6);
    return { status: 'ok', type: status, excuseEnds: ends, checkBy: addDays(ends, -1), reminders: [addMonths(pvnDate, 5)] };
  }
  return needs('status');
}

/**
 * One row of the right to work tracker. status: limited | pvn | unlimited | left.
 * left: copies of checks must be kept for the employment and 2 years after, then securely destroyed.
 * urgency: overdue (date passed), soon (≤ 30 days), upcoming (≤ 90 days), ok, none.
 */
export function rtwTrackerRow({ status, date, pending = false, today }) {
  if (status === 'unlimited') return { status: 'ok', kind: 'none', urgency: 'none' };
  if (status === 'left') {
    if (!isISO(date)) return needs('date');
    return { status: 'ok', kind: 'keep', keepUntil: addMonths(date, 24), urgency: 'none' };
  }
  const r = rightToWorkDates({ status, expiry: date, pvnDate: date, pending });
  if (r.status !== 'ok') return r;
  const due = r.checkBy;
  const days = isISO(today) ? Math.round((Date.parse(due) - Date.parse(today)) / 86400000) : null;
  const urgency = days === null ? 'ok' : days < 0 ? 'overdue' : days <= 30 ? 'soon' : days <= 90 ? 'upcoming' : 'ok';
  return { status: 'ok', kind: 'check', due, days, urgency, graceEnds: r.graceEnds || null, excuseEnds: r.excuseEnds || null, reminder: r.reminders[0] };
}
