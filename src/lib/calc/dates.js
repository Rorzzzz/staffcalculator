// Date helpers on ISO 'yyyy-mm-dd' strings, done in UTC so time zones and clock changes never shift a day.

const DAY = 86400000;
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function isISO(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const t = Date.parse(s + 'T00:00:00Z');
  return !Number.isNaN(t) && toISO(t) === s;
}
export const toMs = (iso) => Date.parse(iso + 'T00:00:00Z');
export function toISO(ms) {
  const d = new Date(ms);
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
export const addDays = (iso, n) => toISO(toMs(iso) + n * DAY);
export const addWeeks = (iso, n) => addDays(iso, n * 7);
export const daysBetween = (a, b) => Math.round((toMs(b) - toMs(a)) / DAY); // b - a
export const weekday = (iso) => new Date(toMs(iso)).getUTCDay(); // 0 = Sunday

export function addMonths(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const total = y * 12 + (m - 1) + n;
  const ny = Math.floor(total / 12), nm = total % 12;
  const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  return ny + '-' + String(nm + 1).padStart(2, '0') + '-' + String(Math.min(d, last)).padStart(2, '0');
}
export function addYears(iso, n) { return addMonths(iso, n * 12); }

/** Sunday on or before the date (UK statutory pay weeks run Sunday to Saturday). */
export const sundayOnOrBefore = (iso) => addDays(iso, -weekday(iso));

/** Whole years and remaining whole months/days from a to b (b >= a). */
export function fullYearsBetween(a, b) {
  let y = Number(b.slice(0, 4)) - Number(a.slice(0, 4));
  if (addYears(a, y) > b) y -= 1;
  return Math.max(0, y);
}
export function fullMonthsBetween(a, b) {
  const [ay, am] = a.split('-').map(Number);
  const [by, bm] = b.split('-').map(Number);
  let m = (by - ay) * 12 + (bm - am);
  if (addMonths(a, m) > b) m -= 1;
  return Math.max(0, m);
}

export function formatDate(iso, opts = {}) {
  if (!isISO(iso)) return '';
  const d = new Date(toMs(iso));
  const s = d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()].slice(0, opts.short ? 3 : 99) + ' ' + d.getUTCFullYear();
  return opts.weekday ? WEEKDAYS[d.getUTCDay()].slice(0, opts.short ? 3 : 99) + ' ' + s : s;
}
