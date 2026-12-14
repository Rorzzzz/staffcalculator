// Working hours, timesheets, working days, shift patterns, the 48-hour average and rest breaks.
import { WORKING_TIME, HOLIDAY } from '../../data/rates.js';
import { BANK_HOLIDAYS } from '../../data/bankHolidays.js';
import { round, parseTime } from './format.js';
import { addDays, daysBetween, isISO, weekday } from './dates.js';

const needs = (missing) => ({ status: 'needs-input', missing });

/** Minutes worked between two "HH:MM" times, crossing midnight if the end is earlier. */
export function shiftMinutes(start, end, breakMins = 0) {
  const s = parseTime(start), e = parseTime(end);
  if (s === null) return needs('start');
  if (e === null) return needs('end');
  let span = e - s;
  if (span <= 0) span += 1440;
  const brk = Math.max(0, breakMins || 0);
  if (brk >= span) return { status: 'invalid', reason: 'The break is as long as the shift.' };
  return { status: 'ok', span, worked: span - brk, overnight: e <= s, breakMins: brk };
}

/** Hours worked for one shift, plus pay and the statutory rest-break check. */
export function hoursWorked({ start, end, breakMins = 0, rate = null, young = false }) {
  const m = shiftMinutes(start, end, breakMins);
  if (m.status !== 'ok') return m;
  const rules = young ? WORKING_TIME.young : WORKING_TIME;
  const needsBreak = m.worked / 60 > rules.breakAfterHours || m.span / 60 > rules.breakAfterHours;
  return {
    ...m, hours: round(m.worked / 60, 2), pay: rate > 0 ? round(m.worked / 60 * rate, 2) : null,
    breakDue: needsBreak ? rules.breakMins : 0, breakShort: needsBreak && m.breakMins < rules.breakMins,
  };
}

/** A week of timesheet rows: [{start, end, breakMins}] (blank rows skipped). */
export function timesheet({ rows, rate = null, overtimeAfter = null, overtimeMultiplier = 1.5 }) {
  let mins = 0; const days = [];
  for (const r of rows) {
    if (!r.start && !r.end) { days.push(null); continue; }
    const m = shiftMinutes(r.start, r.end, r.breakMins);
    if (m.status !== 'ok') { days.push(m); continue; }
    mins += m.worked; days.push(m);
  }
  const hours = mins / 60;
  if (!days.some((d) => d && d.status === 'ok')) return needs('rows');
  const otHours = overtimeAfter > 0 ? Math.max(0, hours - overtimeAfter) : 0;
  const basicHours = hours - otHours;
  const pay = rate > 0 ? basicHours * rate + otHours * rate * overtimeMultiplier : null;
  return {
    status: 'ok', days, hours: round(hours, 2), minutes: mins, basicHours: round(basicHours, 2), otHours: round(otHours, 2),
    pay: pay === null ? null : round(pay, 2), over48: hours > WORKING_TIME.weeklyMax,
  };
}

/** Bank holiday dates for a region as a Set. */
export const bankHolidaySet = (region) => new Set((BANK_HOLIDAYS[region] || []).map((b) => b.date));

/** Working days between two dates (both included), skipping non-working weekdays and optionally bank holidays. */
export function workingDays({ start, end, workDays = [1, 2, 3, 4, 5], region = 'england-and-wales', skipBankHolidays = true }) {
  if (!isISO(start)) return needs('start');
  if (!isISO(end)) return needs('end');
  if (end < start) return { status: 'invalid', reason: 'The end date is before the start date.' };
  const total = daysBetween(start, end) + 1;
  if (total > 3700) return { status: 'invalid', reason: 'Please choose a range of 10 years or less.' };
  const bh = bankHolidaySet(region);
  const named = new Map((BANK_HOLIDAYS[region] || []).map((b) => [b.date, b.title]));
  let count = 0; const skipped = [];
  for (let i = 0; i < total; i++) {
    const d = addDays(start, i);
    if (!workDays.includes(weekday(d))) continue;
    if (skipBankHolidays && bh.has(d)) { skipped.push({ date: d, title: named.get(d) }); continue; }
    count++;
  }
  const years = new Set(Object.values(BANK_HOLIDAYS).flat().map((b) => b.date.slice(0, 4)));
  const outside = !years.has(start.slice(0, 4)) || !years.has(end.slice(0, 4));
  return { status: 'ok', count, calendarDays: total, skipped, weekends: total - count - skipped.length, outsideBankHolidayData: outside };
}

/** The date N working days after `start` (start not counted). */
export function addWorkingDays({ start, n, workDays = [1, 2, 3, 4, 5], region = 'england-and-wales', skipBankHolidays = true }) {
  if (!isISO(start)) return needs('start');
  if (!(n >= 1 && n <= 2000)) return needs('n');
  const bh = bankHolidaySet(region);
  let d = start, c = 0;
  while (c < n) {
    d = addDays(d, 1);
    if (workDays.includes(weekday(d)) && !(skipBankHolidays && bh.has(d))) c++;
  }
  return { status: 'ok', date: d };
}

export const SHIFT_PATTERNS = {
  '4on4off': { label: '4 on, 4 off', cycle: [1, 1, 1, 1, 0, 0, 0, 0] },
  '3on3off': { label: '3 on, 3 off', cycle: [1, 1, 1, 0, 0, 0] },
  '2on2off': { label: '2 on, 2 off', cycle: [1, 1, 0, 0] },
  '4on3off': { label: '4 on, 3 off', cycle: [1, 1, 1, 1, 0, 0, 0] },
  '5on2off': { label: '5 on, 2 off', cycle: [1, 1, 1, 1, 1, 0, 0] },
  panama: { label: '2-2-3 (Panama)', cycle: [1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0] },
  '6on3off': { label: '6 on, 3 off', cycle: [1, 1, 1, 1, 1, 1, 0, 0, 0] },
};

/** Rotating shift pattern: averages, annual hours, holiday in shifts and a calendar of upcoming days. */
export function shiftPattern({ cycle, start, shiftHours, from = null, days = 28 }) {
  if (!cycle || !cycle.length || !cycle.some(Boolean)) return needs('cycle');
  if (!isISO(start)) return needs('start');
  if (!(shiftHours > 0 && shiftHours <= 24)) return needs('shiftHours');
  const on = cycle.filter(Boolean).length;
  const perWeek = on / cycle.length * 7;
  const view = isISO(from) ? from : start;
  const calendar = [];
  for (let i = 0; i < days; i++) {
    const d = addDays(view, i);
    const idx = ((daysBetween(start, d) % cycle.length) + cycle.length) % cycle.length;
    calendar.push({ date: d, on: !!cycle[idx] });
  }
  const holidayShifts = Math.min(HOLIDAY.weeks * perWeek, HOLIDAY.capDays);
  return {
    status: 'ok', shiftsPerWeek: round(perWeek, 2), hoursPerWeek: round(perWeek * shiftHours, 2),
    shiftsPerYear: round(perWeek * 365 / 7, 1), hoursPerYear: round(perWeek * shiftHours * 365 / 7, 1),
    holidayShifts: round(holidayShifts, 2), holidayHours: round(holidayShifts * shiftHours, 2),
    over48: perWeek * shiftHours > WORKING_TIME.weeklyMax, calendar, cycleDays: cycle.length, onDays: on,
  };
}

/**
 * Average weekly working hours: (A + B) ÷ C. A = hours worked in the reference period,
 * B = hours worked straight after it to make up for absence days (holiday, sickness, family leave),
 * C = weeks in the reference period (normally 17).
 */
export function workingTimeAverage({ hours, makeUp = 0, weeks = WORKING_TIME.referenceWeeks }) {
  if (!(hours >= 0)) return needs('hours');
  if (!(weeks >= 1 && weeks <= WORKING_TIME.maxReferenceWeeks)) return needs('weeks');
  const avg = (hours + (makeUp || 0)) / weeks;
  return {
    status: 'ok', average: round(avg, 2), over: avg > WORKING_TIME.weeklyMax,
    headroom: round(WORKING_TIME.weeklyMax * weeks - hours - (makeUp || 0), 2),
  };
}

/** Rest break, daily rest and earliest next start for a shift. */
export function restBreaks({ start, end, young = false, nextStart = null }) {
  const m = shiftMinutes(start, end, 0);
  if (m.status !== 'ok') return m;
  const rules = young ? WORKING_TIME.young : WORKING_TIME;
  const hours = m.span / 60;
  const breakDue = hours > rules.breakAfterHours ? rules.breakMins : 0;
  const endMins = parseTime(end);
  const earliest = endMins + rules.dailyRestHours * 60;
  const out = {
    status: 'ok', hours: round(hours, 2), breakDue, dailyRest: rules.dailyRestHours, weeklyRest: rules.weeklyRestHours,
    earliestNextMins: earliest, nextDay: earliest >= 1440, overYoungDay: young && hours > WORKING_TIME.young.maxDay,
  };
  if (nextStart) {
    const n = parseTime(nextStart);
    if (n !== null) {
      let gap = n - endMins; // next start = the next time that clock time comes round
      if (gap <= 0) gap += 1440;
      out.gapHours = round(gap / 60, 2);
      out.restOk = gap >= rules.dailyRestHours * 60;
    }
  }
  return out;
}
