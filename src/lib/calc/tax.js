// Shared PAYE engine (added 15 Dec 2026): income tax (rest of UK and Scotland), tax codes, Class 1 National
// Insurance, student loans and workplace pension methods. Figures from rates.js 'tax' (GOV.UK employer rates 2026/27).
import { rateOn } from '../../data/rates.js';
import { round } from './format.js';

const needs = (missing) => ({ status: 'needs-input', missing });
const pos = (x) => typeof x === 'number' && x > 0;

export const PERIODS = { year: 1, month: 12, '4week': 13, '2week': 26, week: 52 };
/** Published per-period NI thresholds (GOV.UK gives weekly and monthly; others derived from weekly). */
function niThresholds(ni, period) {
  const wk = { lel: 129, pt: 242, uel: 967, st: 96 };
  const mo = { lel: 559, pt: 1048, uel: 4189, st: 417 };
  if (period === 'month') return mo;
  if (period === 'week') return wk;
  if (period === '2week') return { lel: wk.lel * 2, pt: wk.pt * 2, uel: wk.uel * 2, st: wk.st * 2 };
  if (period === '4week') return { lel: wk.lel * 4, pt: wk.pt * 4, uel: wk.uel * 4, st: wk.st * 4 };
  return { lel: ni.lel, pt: ni.pt, uel: ni.uel, st: ni.st };
}

/**
 * Parse a UK tax code. Returns { allowance, kAdd, prefix: '' | 'S' | 'C', kind, emergency }.
 * kind: 'L' (normal allowance), 'K' (negative allowance), 'BR', 'D0', 'D1', 'D2', 'D3', '0T', 'NT'.
 * Allowance is the code number × 10 (the annual tax-free amount HMRC's code represents).
 */
export function parseTaxCode(raw) {
  const s = String(raw || '').toUpperCase().replace(/\s+/g, '');
  if (!s) return null;
  const emergency = /(W1|M1|X)$/.test(s);
  const core = s.replace(/(W1|M1|X)$/, '');
  const m = core.match(/^([SC]?)(K?)(\d*)([LMNT]|BR|D[0-3]|0T|NT)?$/);
  if (!m) return null;
  const [, prefix, k, digits, suffix] = m;
  if (k && digits) return { prefix, kind: 'K', allowance: 0, kAdd: parseInt(digits, 10) * 10, emergency, code: s };
  if (/^(BR|D[0-3]|NT)$/.test(core.slice(prefix.length))) return { prefix, kind: core.slice(prefix.length), allowance: 0, kAdd: 0, emergency, code: s };
  if (core.slice(prefix.length) === '0T') return { prefix, kind: '0T', allowance: 0, kAdd: 0, emergency, code: s };
  if (digits && suffix && /^[LMNT]$/.test(suffix)) return { prefix, kind: 'L', allowance: parseInt(digits, 10) * 10, kAdd: 0, emergency, code: s, suffix };
  return null;
}

/** Personal allowance after the taper: reduced by £1 for every £2 of income over £100,000. */
export function taperedAllowance(income, t) {
  if (income <= t.paTaperFrom) return t.pa;
  return Math.max(0, t.pa - Math.floor((income - t.paTaperFrom) / 2));
}

/** Tax on taxable income through a band list [[cumulative upper, rate], ...]. Returns { tax, rows }. */
export function bandTax(taxable, bands) {
  let prev = 0, tax = 0;
  const rows = [];
  for (const [upper, rate] of bands) {
    if (taxable <= prev) break;
    const amt = Math.min(taxable, upper) - prev;
    if (amt > 0) { tax += amt * rate; rows.push({ rate, amount: round(amt, 2), tax: round(amt * rate, 2) }); }
    prev = upper;
  }
  return { tax, rows };
}

const D_RATE = { ruk: { D0: 0.40, D1: 0.45 }, scot: { D0: 0.21, D1: 0.42, D2: 0.45, D3: 0.48 } };

/**
 * Annual income tax. region: 'ruk' (England, Wales, NI) or 'scot'. code: tax code string (optional – if blank or
 * 1257L, the personal allowance is tapered automatically over £100,000).
 */
export function incomeTax({ income, region = 'ruk', code = '', date = null }) {
  const t = rateOn('tax', date);
  const pc = parseTaxCode(code);
  const reg = pc && pc.prefix === 'S' ? 'scot' : pc && pc.prefix === 'C' ? 'ruk' : region;
  const bands = reg === 'scot' ? t.scot : t.ruk;
  if (!pc || (pc.kind === 'L' && pc.allowance === t.pa)) {
    const allowance = taperedAllowance(income, t);
    const taxable = Math.max(0, income - allowance);
    const b = bandTax(taxable, bands);
    return { tax: round(b.tax, 2), allowance, taxable: round(taxable, 2), rows: b.rows, region: reg, tapered: allowance < t.pa, kind: 'L' };
  }
  if (pc.kind === 'NT') return { tax: 0, allowance: income, taxable: 0, rows: [], region: reg, kind: 'NT' };
  if (pc.kind === 'BR') return { tax: round(income * (reg === 'scot' ? 0.20 : 0.20), 2), allowance: 0, taxable: income, rows: [{ rate: 0.2, amount: income, tax: round(income * 0.2, 2) }], region: reg, kind: 'BR' };
  if (/^D\d$/.test(pc.kind)) {
    const rate = (D_RATE[reg] || {})[pc.kind] ?? 0.4;
    return { tax: round(income * rate, 2), allowance: 0, taxable: income, rows: [{ rate, amount: income, tax: round(income * rate, 2) }], region: reg, kind: pc.kind };
  }
  const allowance = pc.allowance;
  const taxable = Math.max(0, income - allowance + pc.kAdd);
  const b = bandTax(taxable, bands);
  let tax = b.tax;
  // K codes: tax can't be more than 50% of the pay (the regulatory limit).
  if (pc.kind === 'K') tax = Math.min(tax, income * 0.5);
  return { tax: round(tax, 2), allowance, taxable: round(taxable, 2), rows: b.rows, region: reg, kind: pc.kind };
}

/**
 * What a tax code means and what it does to tax on a given salary (GOV.UK 'Tax codes'). Compares with the standard
 * 1257L code for the same nation, assuming steady pay all tax year.
 */
export function taxCodeCheck({ code, salary = null, region = 'ruk', date = null }) {
  const t = rateOn('tax', date);
  const pc = parseTaxCode(code);
  if (!pc) return needs('code');
  const reg = pc.prefix === 'S' ? 'scot' : pc.prefix === 'C' ? 'wales' : region;
  const taxReg = reg === 'scot' ? 'scot' : 'ruk';
  const letter = pc.kind === 'L' ? pc.suffix : pc.kind;
  let taxFree = null;
  if (pc.kind === 'L') taxFree = pc.allowance;
  else if (pc.kind === 'K') taxFree = -pc.kAdd;
  else if (pc.kind === 'NT') taxFree = Infinity;
  else taxFree = 0;
  const out = { status: 'ok', code: pc.code, prefix: pc.prefix, region: reg, kind: pc.kind, letter, emergency: pc.emergency, taxFree, standard: t.pa };
  if (pos(salary)) {
    const mine = incomeTax({ income: salary, region: taxReg, code: pc.code.replace(/(W1|M1|X)$/, ''), date });
    const std = incomeTax({ income: salary, region: taxReg, date });
    Object.assign(out, { salary, tax: mine.tax, monthly: round(mine.tax / 12, 2), weekly: round(mine.tax / 52, 2), standardTax: std.tax, diff: round(mine.tax - std.tax, 2), kCapped: pc.kind === 'K' && mine.tax >= salary * 0.5 - 0.005 });
  }
  return out;
}

/** Employee Class 1 NI for one pay period. category: 'A' (standard), 'B'/'E' (reduced rate), 'C' (over State Pension age), 'H' (apprentice <25), 'M' (<21), 'J' (deferred). */
export function employeeNI({ pay, period = 'month', category = 'A', date = null }) {
  const t = rateOn('tax', date);
  const th = niThresholds(t.ni, period);
  if (category === 'C') return { ni: 0, th };
  const main = category === 'B' || category === 'E' ? t.ni.reduced : category === 'J' ? t.ni.upper : t.ni.main;
  const band1 = Math.max(0, Math.min(pay, th.uel) - th.pt);
  const band2 = Math.max(0, pay - th.uel);
  return { ni: round(band1 * main + band2 * t.ni.upper, 2), band1: round(band1, 2), band2: round(band2, 2), main, th };
}

/** Employer Class 1 NI for one pay period. Under-21s (M), apprentices under 25 (H) and veterans (V): 0% up to the UEL. */
export function employerNI({ pay, period = 'month', category = 'A', date = null }) {
  const t = rateOn('tax', date);
  const th = niThresholds(t.ni, period);
  const relief = category === 'M' || category === 'H' || category === 'V';
  const above = relief ? Math.max(0, pay - th.uel) : Math.max(0, pay - th.st);
  return { ni: round(above * t.ni.employer, 2), above: round(above, 2), th, relief };
}

/** Student and postgraduate loan repayments for one pay period (non-cumulative, on gross pay over the threshold). */
export function studentLoan({ pay, period = 'month', plan = null, pgl = false, date = null }) {
  const t = rateOn('tax', date);
  const n = PERIODS[period] || 12;
  const sl = t.studentLoan;
  let loan = 0, pg = 0;
  if (plan && sl[plan]) loan = Math.floor(Math.max(0, pay - sl[plan] / n) * sl.rate); // HMRC rounds repayments down to the pound
  if (pgl) pg = Math.floor(Math.max(0, pay - sl.pgl / n) * sl.pglRate);
  return { loan, pgl: pg, total: loan + pg, threshold: plan && sl[plan] ? sl[plan] : null };
}

/** Pensionable pay for a period: qualifying earnings (band) or all pay. */
export function pensionablePay({ pay, period = 'month', basis = 'qualifying', date = null }) {
  const t = rateOn('tax', date);
  if (basis !== 'qualifying') return pay;
  const n = PERIODS[period] || 12;
  return Math.max(0, Math.min(pay, t.pension.qeUpper / n) - t.pension.qeLower / n);
}

/**
 * Take-home pay for a regular pay period (annual figures = period × periods a year).
 * pension: { percent, method: 'net' | 'ras' | 'sacrifice', basis: 'qualifying' | 'total', employerPercent }
 * Tax uses the annual figure (as cumulative PAYE does for steady pay); NI and student loans are worked per period.
 */
export function takeHome({ salary, period = 'month', region = 'ruk', code = '', niCategory = 'A', plan = null, pgl = false,
  pension = null, sacrificeOther = 0, benefits = 0, date = null }) {
  if (!pos(salary)) return needs('salary');
  const n = PERIODS[period] || 12;
  const gross = salary / n;
  const pen = pension && pension.percent > 0 ? pension : null;
  const pensionBase = pen ? pensionablePay({ pay: gross, period, basis: pen.basis, date }) : 0;
  const empContrib = pen ? pensionBase * pen.percent / 100 : 0;
  const sacrifice = (pen && pen.method === 'sacrifice' ? empContrib : 0) + (sacrificeOther || 0) / n;
  const payAfterSacrifice = Math.max(0, gross - sacrifice);
  const netPay = pen && pen.method === 'net' ? empContrib : 0;
  const taxablePeriod = payAfterSacrifice - netPay;
  const it = incomeTax({ income: taxablePeriod * n + (benefits || 0), region, code, date });
  const taxP = it.tax / n;
  const ni = employeeNI({ pay: payAfterSacrifice, period, category: niCategory, date });
  const sl = studentLoan({ pay: payAfterSacrifice, period, plan, pgl, date });
  const ras = pen && pen.method === 'ras' ? empContrib * 0.8 : 0; // paid from net pay; provider claims 20% basic-rate relief
  const pensionCost = pen ? (pen.method === 'ras' ? ras : empContrib) : 0;
  const take = gross - sacrifice - netPay - taxP - ni.ni - sl.total - ras;
  const employerPension = pen && pen.employerPercent ? pensionBase * pen.employerPercent / 100 : 0;
  const employerNi = employerNI({ pay: payAfterSacrifice, period, category: niCategory, date });
  const per = { gross, sacrifice, pensionEmployee: pensionCost, pensionInPot: empContrib, tax: taxP, ni: ni.ni, studentLoan: sl.loan, pgl: sl.pgl, net: take, employerNi: employerNi.ni, employerPension };
  const r2 = (o, k) => Object.fromEntries(Object.entries(o).map(([key, v]) => [key, round(v * k, 2)]));
  return {
    status: 'ok', period, periods: n, per: r2(per, 1), year: r2(per, n), tax: it, niDetail: ni, effective: round(((it.tax + ni.ni * n + sl.total * n) / salary) * 100, 1),
    taxableYear: round(taxablePeriod * n + (benefits || 0), 2), rate: rateOn('tax', date),
  };
}

/** Gross salary needed for a target take-home (per period), by bisection on takeHome. */
export function netToGross({ net, period = 'month', ...opts }) {
  if (!pos(net)) return needs('net');
  const n = PERIODS[period] || 12;
  let lo = net * n, hi = net * n * 3 + 20000;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const r = takeHome({ salary: mid, period, ...opts });
    if (r.per.net < net) lo = mid; else hi = mid;
  }
  const salary = Math.round(hi * 100) / 100;
  return { status: 'ok', salary: round(salary, 2), result: takeHome({ salary, period, ...opts }) };
}

/**
 * Tax, NI and student loan on a bonus paid in one month, with a steady salary. Tax: the extra annual tax
 * (cumulative PAYE spreads it this way); NI and loans: the extra in that month (they're worked per period).
 */
export function bonusTax({ salary, bonus, region = 'ruk', code = '', niCategory = 'A', plan = null, pgl = false, pension = null, date = null }) {
  if (!pos(salary)) return needs('salary');
  if (!pos(bonus)) return needs('bonus');
  const base = takeHome({ salary, period: 'month', region, code, niCategory, plan, pgl, pension, date });
  const gross = salary / 12;
  const pen = pension && pension.percent > 0 && pension.onBonus ? pension : null;
  // Pension on the bonus (if the scheme takes it) – simple: percent of the bonus, treated by method.
  const penBonus = pen ? bonus * pen.percent / 100 : 0;
  const sacr = pen && pen.method === 'sacrifice' ? penBonus : 0;
  const netPay = pen && pen.method === 'net' ? penBonus : 0;
  const it0 = base.tax.tax;
  const it1 = incomeTax({ income: base.taxableYear + bonus - sacr - netPay, region, code, date }).tax;
  const monthPay = (base.per.gross - base.per.sacrifice) + bonus - sacr;
  const ni0 = base.per.ni, ni1 = employeeNI({ pay: monthPay, period: 'month', category: niCategory, date }).ni;
  const sl0 = base.per.studentLoan + base.per.pgl;
  const slr = studentLoan({ pay: monthPay, period: 'month', plan, pgl, date });
  const tax = it1 - it0, ni = ni1 - ni0, loans = slr.total - sl0;
  const ras = pen && pen.method === 'ras' ? penBonus * 0.8 : 0;
  const pensionCost = pen ? (pen.method === 'ras' ? ras : penBonus) : 0;
  const keep = bonus - tax - ni - loans - pensionCost;
  const top = incomeTax({ income: base.taxableYear + bonus, region, code, date });
  const marginal = top.rows.length ? top.rows[top.rows.length - 1].rate : 0;
  return { status: 'ok', bonus, tax: round(tax, 2), ni: round(ni, 2), loans: round(loans, 2), pension: round(pensionCost, 2), keep: round(keep, 2), keepPct: round((keep / bonus) * 100, 1),
    marginal, crossesTaper: base.taxableYear <= 100000 && base.taxableYear + bonus > 100000, monthNet: round(base.per.net + keep, 2), base };
}

/** Emergency tax: tax in month m of the tax year on a cumulative code vs on a W1/M1 basis, for a new starter with no earlier pay. */
export function emergencyTax({ monthlyPay, month, region = 'ruk', date = null }) {
  const t = rateOn('tax', date);
  if (!pos(monthlyPay) || !(month >= 1 && month <= 12)) return needs('monthlyPay');
  const bands = region === 'scot' ? t.scot : t.ruk;
  const m1 = bandTax(Math.max(0, monthlyPay - t.pa / 12), bands.map(([u, r]) => [u / 12, r])).tax;
  // Cumulative: free pay to date = allowance × month ÷ 12; pay to date = this month only.
  const cumTaxable = Math.max(0, monthlyPay - (t.pa * month) / 12);
  const cum = bandTax(cumTaxable, bands.map(([u, r]) => [(u * month) / 12, r])).tax;
  return { status: 'ok', m1: round(m1, 2), cumulative: round(cum, 2), overpaid: round(m1 - cum, 2) };
}
