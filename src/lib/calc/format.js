// Display + parsing helpers shared by every calculator.

/** Round half away from zero to `dp` places, avoiding float errors like 1.005. */
export function round(x, dp = 2) {
  const f = 10 ** dp;
  return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f;
}
/** Round UP to the next penny (used where statute says "at least", e.g. 90% of earnings). */
export const ceilPenny = (x) => Math.ceil(x * 100 - 1e-7) / 100;
export const roundUpToHalf = (x) => Math.ceil(x * 2 - 1e-9) / 2;

export function money(x, opts = {}) {
  if (x === null || x === undefined || !isFinite(x)) return '–';
  const whole = opts.whole || (opts.auto && Math.abs(x - Math.round(x)) < 0.005);
  return (x < 0 ? '−£' : '£') + Math.abs(x).toLocaleString('en-GB', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
}

export function num(x, dp = 2) {
  if (x === null || x === undefined || !isFinite(x)) return '–';
  return round(x, dp).toLocaleString('en-GB', { maximumFractionDigits: dp });
}

// Display helper from the design handoff: 12.5 -> "12½", 0.5 -> "½", 6.2 -> "6.2"
export function formatAmount(x) {
  const r = Math.round(x * 100) / 100;
  const w = Math.floor(r);
  const f = Math.round((r - w) * 100) / 100;
  if (f === 0) return String(w);
  if (f === 0.5) return (w > 0 ? String(w) : '') + '½';
  return String(r);
}

/** Hours as "7h 30m" (or "7 hrs" when whole). */
export function hm(hours) {
  if (hours === null || !isFinite(hours)) return '–';
  const neg = hours < 0;
  let mins = Math.round(Math.abs(hours) * 60);
  const h = Math.floor(mins / 60); mins -= h * 60;
  return (neg ? '−' : '') + h + 'h' + (mins ? ' ' + String(mins).padStart(2, '0') + 'm' : '');
}

/** Parse what people type: "1,250", "£300", "22.5", "7,5". Returns null for blank/invalid. */
export function parseNum(s, { allowZero = true, allowNegative = false } = {}) {
  if (s === null || s === undefined) return null;
  if (typeof s === 'number') return isFinite(s) ? s : null;
  let t = String(s).trim().replace(/[£\s%]/g, '');
  if (t === '') return null;
  if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.'); // "7,5" -> 7.5
  t = t.replace(/,/g, '');
  if (!/^-?\d*\.?\d+$/.test(t)) return null;
  const n = parseFloat(t);
  if (!isFinite(n)) return null;
  if (!allowNegative && n < 0) return null;
  if (!allowZero && n === 0) return null;
  return n;
}

/** "HH:MM" -> minutes since midnight, or null. */
export function parseTime(s) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim());
  if (!m) return null;
  const h = +m[1], mi = +m[2];
  if (h > 24 || mi > 59 || (h === 24 && mi > 0)) return null;
  return h * 60 + mi;
}
export function minsToTime(m) {
  const x = ((m % 1440) + 1440) % 1440;
  return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
}

export const plural = (n, one, many) => (n === 1 ? one : many || one + 's');
