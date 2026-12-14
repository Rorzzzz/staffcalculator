// StaffCalculator – pro rata holiday calculation (UK statutory, 2026/27).
// Pure functions, no UI. Ported from the approved design prototype.
// Rules: 5.6 weeks a year, capped at 28 days; pro rata by whole months of the
// leave year (Jan–Dec unless leaveYearStart is given); part-days rounded UP to the nearest half (never down).
// Irregular-hours / part-year workers (leave years from 1 April 2024):
// 12.07% of hours worked in the pay period.

export const STATUTORY_WEEKS = 5.6;
export const STATUTORY_CAP_DAYS = 28;
export const IRREGULAR_RATE = 0.1207;

/**
 * GOV.UK: "It must be rounded up to the nearest hour if the entitlement is 0.5 of an hour or more."
 * 3.621 -> 4. A part-hour under 0.5 is never rounded down (that would cut statutory leave),
 * so it is kept to 2 decimal places: 3.0175 -> 3.02.
 */
export function roundIrregular(x) {
  const w = Math.floor(x + 1e-9);
  return x - w >= 0.5 - 1e-9 ? w + 1 : Math.round(x * 100) / 100;
}

export const roundUpToHalf = (x) => Math.ceil(x * 2 - 1e-9) / 2;

/**
 * @param {object} input
 * @param {'regular'|'irregular'} input.pattern
 * @param {'days'|'hours'} [input.unit]          regular only
 * @param {1|2|3|4|5|6} [input.daysPerWeek]      regular only
 * @param {number} [input.hoursPerWeek]          regular + unit 'hours'
 * @param {'full'|'join'|'leave'} [input.period] regular only
 * @param {number} [input.monthIndex]            0 = January; join = starts on the 1st, leave = leaves at month end
 * @param {number} [input.leaveYearStart]      month the leave year starts, 0 = January (default)
 * @param {number} [input.alreadyTaken]          leave only, in the same unit
 * @param {number} [input.irregularHours]        irregular only, hours worked this pay period
 * @returns {{status:'ok', value:number, unit:'days'|'hours', capped:boolean, months:number,
 *            fullYear:number, beforeRounding:number, weeksOfWork:number,
 *            fullTimeComparison:number|null, remaining:number|null}
 *          | {status:'needs-input', missing:string}}
 */
export function calculateHoliday(input) {
  if (input.pattern === 'irregular') {
    const h = input.irregularHours;
    if (!(h > 0)) return { status: 'needs-input', missing: 'irregularHours' };
    const exact = Math.round(h * IRREGULAR_RATE * 100) / 100;
    // Owner decision 14 Dec 2026: headline = GOV.UK rounding, exact figure shown underneath.
    const value = roundIrregular(h * IRREGULAR_RATE);
    return { status: 'ok', value, exact, unit: 'hours', capped: false, months: null, fullYear: null,
      beforeRounding: h * IRREGULAR_RATE, weeksOfWork: null, fullTimeComparison: null, remaining: null };
  }

  const d = input.daysPerWeek;
  if (!(d >= 1 && d <= 6)) return { status: 'needs-input', missing: 'daysPerWeek' };
  const period = input.period || 'full';
  if (period !== 'full' && !(input.monthIndex >= 0 && input.monthIndex <= 11)) {
    return { status: 'needs-input', missing: 'monthIndex' };
  }
  const start = input.leaveYearStart >= 0 && input.leaveYearStart <= 11 ? input.leaveYearStart : 0;
  const pos = (input.monthIndex - start + 12) % 12; // 0 = first month of the leave year
  const months = period === 'full' ? 12 : period === 'join' ? 12 - pos : pos + 1;
  const frac = months / 12;
  const weeks = Math.min(STATUTORY_WEEKS, STATUTORY_CAP_DAYS / d); // cap expressed in weeks
  const capped = STATUTORY_WEEKS * d > STATUTORY_CAP_DAYS;

  let unit, fullYear;
  if (input.unit === 'hours') {
    if (!(input.hoursPerWeek > 0)) return { status: 'needs-input', missing: 'hoursPerWeek' };
    unit = 'hours';
    fullYear = weeks * input.hoursPerWeek;
  } else {
    unit = 'days';
    fullYear = Math.min(STATUTORY_WEEKS * d, STATUTORY_CAP_DAYS);
  }
  const beforeRounding = fullYear * frac;
  const value = roundUpToHalf(beforeRounding);
  const remaining = period === 'leave' && input.alreadyTaken >= 0 && input.alreadyTaken !== undefined
    ? Math.round((value - input.alreadyTaken) * 100) / 100 : null;

  return {
    status: 'ok', value, unit, capped, months, fullYear, beforeRounding,
    weeksOfWork: Math.round(weeks * frac * 10) / 10,
    fullTimeComparison: unit === 'days' ? roundUpToHalf(STATUTORY_CAP_DAYS * frac) : null,
    remaining,
  };
}

// Display helper: 12.5 -> "12½", 0.5 -> "½", 6.2 -> "6.2"
export function formatAmount(x) {
  const r = Math.round(x * 100) / 100;
  const w = Math.floor(r);
  const f = Math.round((r - w) * 100) / 100;
  if (f === 0) return String(w);
  if (f === 0.5) return (w > 0 ? String(w) : '') + '½';
  return String(r);
}
