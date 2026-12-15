// NHS (Agenda for Change, England) and teacher (STPCD, England) pay, NHS annual leave and teacher resignation dates.
// Figures: src/data/rates.js (nhs, teacher, tps). Take-home pay reuses takeHome() from tax.js.
import { rateOn } from '../../data/rates.js';
import { takeHome } from './tax.js';
import { daysBetween } from './dates.js';

const round = (x, dp = 2) => Math.round(x * 10 ** dp) / 10 ** dp;
const needs = (missing) => ({ status: 'needs-input', missing });
const WEEKS = 365 / 7;
const tierRate = (tiers, pay) => (tiers.find(([upper]) => pay <= upper) || tiers[tiers.length - 1])[1];

export const NHS_BANDS = ['1', '2', '3', '4', '5', '6', '7', '8a', '8b', '8c', '8d', '9'];
export const AREAS = ['none', 'fringe', 'outer', 'inner'];

/** HCAS for a full-time basic salary: % of basic, within the minimum and maximum. */
export function hcas(basicFt, area, r) {
  const h = r.hcas[area];
  if (!h) return 0;
  return Math.round(Math.min(h[2], Math.max(h[1], basicFt * h[0])));
}

/**
 * NHS Agenda for Change pay. HCAS and basic are pro rata for part-time hours. Unsocial hours and extra hours are
 * average hours a week. Pensionable: basic + HCAS + unsocial hours + part-time extra hours up to 37.5 (not overtime).
 */
export function nhsPay({ band, step = 0, area = 'none', hours = 37.5, unsocialSat = 0, unsocialSun = 0, extraHours = 0,
  region = 'ruk', code = '', plan = null, pgl = false, pension = true, date = null }) {
  const r = rateOn('nhs', date);
  const b = r.bands[band];
  if (!b) return needs('band');
  if (!(hours > 0 && hours <= 60)) return needs('hours');
  const st = Math.min(step, b.annual.length - 1);
  const ft = b.annual[st];
  const hourly = b.hourly[st];
  const fte = Math.min(hours, r.fullTime) / r.fullTime;
  const basic = ft * fte;
  const hc = hcas(ft, area, r) * fte;
  const [satPct, sunPct] = r.unsocial[band] || r.unsocial.other;
  const unsocial = hourly * (unsocialSat * satPct + unsocialSun * sunPct) * WEEKS;
  const plainRoom = Math.max(0, r.fullTime - hours);
  const plainHours = Math.min(extraHours, plainRoom);
  const otHours = Math.max(0, extraHours - plainRoom);
  const otEligible = r.overtimeBands.includes(band);
  const plainPay = hourly * plainHours * WEEKS;
  const otPay = hourly * otHours * (otEligible ? r.overtime : 1) * WEEKS;
  const gross = basic + hc + unsocial + plainPay + otPay;
  const pensionable = basic + hc + unsocial + plainPay;
  const penRate = pension ? tierRate(r.pension, pensionable) : 0;
  const pensionYear = pensionable * penRate;
  const th = takeHome({ salary: gross, region, code, plan, pgl, date, pension: penRate ? { percent: (pensionYear / gross) * 100, method: 'net', basis: 'total' } : null });
  return {
    status: 'ok', band, step: st, steps: b.annual.length, ft, hourly, fte, basic: round(basic), hcas: round(hc), unsocial: round(unsocial),
    plainPay: round(plainPay), overtime: round(otPay), otEligible, otHours, gross: round(gross), pensionable: round(pensionable),
    pensionRate: penRate, pension: round(pensionYear), takeHome: th, monthly: th.per.net, year: th.year.net, rate: r,
  };
}

/** NHS annual leave in hours (and days of a given shift length). Pro rata by days for part of the leave year. */
/** NHS Scotland Agenda for Change pay: basic pay pro rata to a 36-hour week, Scottish NHS pension tier on actual pay, Scottish income tax. */
export function nhsScotPay({ band, step = 0, hours = null, pension = true, code = '', plan = null, pgl = false, date = null }) {
  const r = rateOn('nhsScotland', date);
  const b = r.bands[band];
  if (!b) return needs('band');
  const h = hours == null ? r.fullTime : hours;
  if (!(h > 0 && h <= 60)) return needs('hours');
  const st = Math.min(step, b.annual.length - 1);
  const ft = b.annual[st];
  const fte = Math.min(h, r.fullTime) / r.fullTime;
  const gross = ft * fte;
  const penRate = pension ? tierRate(r.pension, gross) : 0;
  const th = takeHome({ salary: gross, region: 'scot', code, plan, pgl, date, pension: penRate ? { percent: penRate * 100, method: 'net', basis: 'total' } : null });
  return { status: 'ok', band, step: st, steps: b.annual.length, ft, hourly: b.hourly[st], fte, gross: round(gross), pensionRate: penRate, pension: round(gross * penRate), takeHome: th, monthly: th.per.net, year: th.year.net, rate: r };
}

/** NHS Wales Agenda for Change pay (full time): NHS Pension Scheme tier on actual pay (England and Wales tiers), rUK tax (Welsh rates match). */
export function nhsWalesPay({ band, step = 0, pension = true, code = '', plan = null, pgl = false, date = null }) {
  const r = rateOn('nhsWales', date);
  const a = r.bands[band];
  if (!a) return needs('band');
  const st = Math.min(step, a.length - 1);
  const gross = a[st];
  const penRate = pension ? tierRate(rateOn('nhs', date).pension, gross) : 0;
  const th = takeHome({ salary: gross, region: 'ruk', code, plan, pgl, date, pension: penRate ? { percent: penRate * 100, method: 'net', basis: 'total' } : null });
  return { status: 'ok', band, step: st, steps: a.length, gross, pensionRate: penRate, pension: round(gross * penRate), takeHome: th, monthly: th.per.net, year: th.year.net, rate: r };
}

export function nhsLeave({ years = 0, hours = 37.5, wales = false, shift = 7.5, from = null, to = null, yearStart = null, date = null }) {
  const r = rateOn('nhs', date);
  if (!(hours > 0 && hours <= 60)) return needs('hours');
  const base = [...r.leave].reverse().find(([y]) => years >= y)[1] + (wales ? r.walesExtra : 0);
  const fte = Math.min(hours, r.fullTime) / r.fullTime;
  const leaveHours = base * 7.5 * fte;
  const phHours = r.publicHolidays * 7.5 * fte;
  let part = 1, worked = null, yearDays = null;
  if (yearStart && (from || to)) {
    const ys = yearStart;
    const ye = addYearMinusDay(ys);
    const a = from && from > ys ? from : ys;
    const z = to && to < ye ? to : ye;
    if (z < a) return needs('dates');
    yearDays = daysBetween(ys, ye) + 1;
    worked = daysBetween(a, z) + 1;
    part = worked / yearDays;
  }
  const total = (leaveHours + phHours) * part;
  return {
    status: 'ok', baseDays: base, publicHolidays: r.publicHolidays, fte, leaveHours: round(leaveHours * part), phHours: round(phHours * part),
    totalHours: round(total), totalDays: round(total / (shift || 7.5), 1), part, worked, yearDays, fullYearHours: round(leaveHours + phHours), rate: r,
  };
}

function addYearMinusDay(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCFullYear(d.getUTCFullYear() + 1);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export const TEACHER_AREAS = [['Rest of England', 0], ['London fringe', 1], ['Outer London', 2], ['Inner London', 3]];

/**
 * Teacher pay (England). Salary = pay point × FTE, plus allowances (TLR, SEN – pro rata for part-time).
 * Teachers' Pension tier set by actual annual pensionable pay; contributions through net pay.
 */
export function teacherPay({ range = 'main', point = 'M1', area = 0, fte = 1, custom = null, tlr = 0, sen = 0, region = 'ruk', code = '',
  plan = null, pgl = false, pension = true, payDate = null, date = null }) {
  const r = rateOn('teacher', payDate);
  let ft;
  if (range === 'custom' || range === 'leading') ft = custom;
  else ft = r[range] && r[range][point] ? r[range][point][area] : null;
  if (!(ft > 0)) return needs(range === 'custom' || range === 'leading' ? 'salary' : 'point');
  if (!(fte > 0 && fte <= 1)) return needs('fte');
  const salary = ft * fte;
  const allowances = ((tlr || 0) + (sen || 0)) * fte;
  const gross = salary + allowances;
  const penRate = pension ? tierRate(rateOn('tps', date).tiers, gross) : 0;
  const pensionYear = gross * penRate;
  const th = takeHome({ salary: gross, region, code, plan, pgl, date, pension: penRate ? { percent: penRate * 100, method: 'net', basis: 'total' } : null });
  return {
    status: 'ok', ft, salary: round(salary), allowances: round(allowances), gross: round(gross), pensionRate: penRate, pension: round(pensionYear),
    dayRate: round(ft / r.supplyDays), takeHome: th, monthly: th.per.net, year: th.year.net, label: r.label, rate: r,
  };
}

const lastFeb = (y) => (new Date(Date.UTC(y, 2, 0)).getUTCDate());

/**
 * Teacher resignation dates (Burgundy Book, England and Wales maintained schools). Notice must be received by the
 * deadline to leave on the date shown. Headteachers give an extra month.
 */
export function teacherResignation({ date, role = 'teacher', months = null }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return needs('date');
  const y = Number(date.slice(0, 4));
  const list = [];
  for (const yr of [y - 1, y, y + 1]) {
    const pad = (n) => String(n).padStart(2, '0');
    if (role === 'head') {
      list.push({ deadline: `${yr}-09-30`, leave: `${yr}-12-31`, term: 'autumn' });
      list.push({ deadline: `${yr + 1}-01-31`, leave: `${yr + 1}-04-30`, term: 'spring' });
      list.push({ deadline: `${yr + 1}-04-30`, leave: `${yr + 1}-08-31`, term: 'summer' });
    } else {
      list.push({ deadline: `${yr}-10-31`, leave: `${yr}-12-31`, term: 'autumn' });
      list.push({ deadline: `${yr + 1}-02-${pad(lastFeb(yr + 1))}`, leave: `${yr + 1}-04-30`, term: 'spring' });
      list.push({ deadline: `${yr + 1}-05-31`, leave: `${yr + 1}-08-31`, term: 'summer' });
    }
  }
  const upcoming = list.filter((x) => x.deadline >= date).sort((a, b) => (a.deadline < b.deadline ? -1 : 1)).slice(0, 3)
    .map((x) => ({ ...x, daysLeft: daysBetween(date, x.deadline) }));
  let contract = null;
  if (months > 0) {
    const d = new Date(date + 'T00:00:00Z');
    const end = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, d.getUTCDate()));
    contract = end.toISOString().slice(0, 10);
  }
  return { status: 'ok', next: upcoming[0], upcoming, contract, role };
}
