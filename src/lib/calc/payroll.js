// Payroll calculators (added 15 Dec 2026): employer cost, pension contributions, salary sacrifice, mileage allowance,
// apprenticeship levy, direct earnings attachment, tax week and company car benefit. Figures from rates.js.
import { rateOn } from '../../data/rates.js';
import { round } from './format.js';
import { addDays, daysBetween, isISO } from './dates.js';
import { takeHome, employerNI, pensionablePay, incomeTax, PERIODS } from './tax.js';

const needs = (missing) => ({ status: 'needs-input', missing });
const pos = (x) => typeof x === 'number' && x > 0;
const nonneg = (x) => typeof x === 'number' && x >= 0;

/**
 * Cost of employing someone for a year: salary + employer NI + employer pension (+ levy share if the pay bill is over
 * £3m). Employment Allowance (up to £10,500 a year per employer) can be set against employer NI.
 */
export function employerCost({ salary, category = 'A', employerPensionPercent = 3, basis = 'qualifying', employmentAllowance = 0, levy = false, benefits = 0, date = null }) {
  if (!pos(salary)) return needs('salary');
  const t = rateOn('tax', date);
  const ni = employerNI({ pay: salary, period: 'year', category, date }).ni;
  const niBenefits = (benefits || 0) * t.class1A;
  const ea = Math.min(employmentAllowance || 0, t.employmentAllowance, ni + niBenefits);
  const pensionBase = pensionablePay({ pay: salary, period: 'year', basis, date });
  const pension = pensionBase * (employerPensionPercent || 0) / 100;
  const levyCost = levy ? salary * t.levy.rate : 0;
  const total = salary + (benefits || 0) + ni + niBenefits - ea + pension + levyCost;
  return { status: 'ok', salary, ni: round(ni, 2), niBenefits: round(niBenefits, 2), ea: round(ea, 2), pension: round(pension, 2), pensionBase: round(pensionBase, 2), levy: round(levyCost, 2),
    total: round(total, 2), monthly: round(total / 12, 2), onCostPct: round(((total - salary) / salary) * 100, 1), rate: t };
}

/** Workplace pension contributions per period and year, by method, with tax relief. */
export function pensionContributions({ salary, period = 'month', employeePercent = 5, employerPercent = 3, basis = 'qualifying', method = 'net', region = 'ruk', date = null }) {
  if (!pos(salary)) return needs('salary');
  const t = rateOn('tax', date);
  const n = PERIODS[period] || 12;
  const base = pensionablePay({ pay: salary / n, period, basis, date });
  const emp = base * employeePercent / 100;
  const er = base * employerPercent / 100;
  const without = takeHome({ salary, period, region, date });
  const withP = takeHome({ salary, period, region, pension: { percent: employeePercent, method, basis, employerPercent }, date });
  const costToYou = without.per.net - withP.per.net;
  const minOk = basis === 'qualifying' ? employerPercent >= 3 && employeePercent + employerPercent >= 8 : null;
  return { status: 'ok', base: round(base, 2), employee: round(emp, 2), employer: round(er, 2), total: round(emp + er, 2), costToYou: round(costToYou, 2), relief: round(emp - costToYou, 2),
    year: { employee: round(emp * n, 2), employer: round(er * n, 2), total: round((emp + er) * n, 2), costToYou: round(costToYou * n, 2) },
    autoEnrol: salary >= t.pension.trigger, minOk, rate: t };
}

/** Salary sacrifice vs a normal (net pay) pension contribution: what the employee and employer save. */
export function salarySacrifice({ salary, amount = null, percent = null, region = 'ruk', plan = null, nmwCheck = null, date = null }) {
  if (!pos(salary)) return needs('salary');
  const sac = pos(amount) ? amount : pos(percent) ? salary * percent / 100 : null;
  if (!pos(sac)) return needs('amount');
  const t = rateOn('tax', date);
  const before = takeHome({ salary, region, plan, date });
  const after = takeHome({ salary, region, plan, sacrificeOther: sac, date });
  const pct = (sac / salary) * 100;
  const normal = takeHome({ salary, region, plan, pension: { percent: pct, method: 'net', basis: 'total' }, date });
  const erBefore = employerNI({ pay: salary, period: 'year', date }).ni;
  const erAfter = employerNI({ pay: salary - sac, period: 'year', date }).ni;
  const newSalary = salary - sac;
  return { status: 'ok', sacrifice: round(sac, 2), newSalary: round(newSalary, 2), netBefore: before.year.net, netAfter: after.year.net, costToYou: round(before.year.net - after.year.net, 2),
    taxSaved: round(before.year.tax - after.year.tax, 2), niSaved: round(before.year.ni - after.year.ni, 2), loanSaved: round(before.year.studentLoan - after.year.studentLoan, 2),
    normalCost: round(before.year.net - normal.year.net, 2), extraVsNormal: round((before.year.net - normal.year.net) - (before.year.net - after.year.net), 2),
    employerNiSaved: round(erBefore - erAfter, 2), belowNmw: nmwCheck != null && newSalary / 52 / nmwCheck.hours < nmwCheck.rate, rate: t };
}

/** Mileage allowance payments for a year: approved amount (55p first 10,000 car miles, then 25p), and the taxable excess or relief claimable. */
export function mileageAllowance({ miles, vehicle = 'car', paidPerMile = 0, taxRate = 0.2, date = null }) {
  if (!pos(miles)) return needs('miles');
  const m = rateOn('tax', date).mileage;
  let approved;
  if (vehicle === 'car') approved = Math.min(miles, m.carBand) * m.car + Math.max(0, miles - m.carBand) * m.carAfter;
  else approved = miles * (vehicle === 'motorcycle' ? m.motorcycle : m.cycle);
  const paid = miles * (paidPerMile || 0);
  const diff = paid - approved;
  const niFree = vehicle === 'car' ? miles * m.carNi : approved;
  return { status: 'ok', approved: round(approved, 2), paid: round(paid, 2), taxable: round(Math.max(0, diff), 2), relief: round(Math.max(0, -diff), 2), reliefTax: round(Math.max(0, -diff) * taxRate, 2),
    taxOnExcess: round(Math.max(0, diff) * taxRate, 2), niable: round(Math.max(0, paid - niFree), 2), rates: m };
}

/** Apprenticeship Levy: 0.5% of the annual pay bill, less the £15,000 allowance (shared between connected companies). */
export function apprenticeshipLevy({ payBill, allowanceShare = null, months = 12, date = null }) {
  if (!pos(payBill)) return needs('payBill');
  const l = rateOn('tax', date).levy;
  const allowance = allowanceShare != null && allowanceShare >= 0 ? Math.min(allowanceShare, l.allowance) : l.allowance;
  const gross = payBill * l.rate;
  const levy = Math.max(0, gross - allowance * (months / 12));
  return { status: 'ok', gross: round(gross, 2), allowance: round(allowance * (months / 12), 2), levy: round(levy, 2), monthly: round(levy / months, 2), pays: levy > 0, threshold: allowance / l.rate, rate: l };
}

const DEA_BANDS = {
  week: [[100, 0, 0.05], [160, 0.03, 0.06], [220, 0.05, 0.10], [270, 0.07, 0.14], [375, 0.11, 0.22], [520, 0.15, 0.30], [Infinity, 0.20, 0.40]],
  month: [[430, 0, 0.05], [690, 0.03, 0.06], [950, 0.05, 0.10], [1160, 0.07, 0.14], [1615, 0.11, 0.22], [2240, 0.15, 0.30], [Infinity, 0.20, 0.40]],
};
/**
 * Direct Earnings Attachment (DWP). Earnings = pay after tax, Class 1 NI and workplace pension. Paid every 2 or 4 weeks:
 * work out the weekly figure, deduct, multiply back.
 */
export function directEarningsAttachment({ net, period = 'month', higher = false, otherOrders = 0 }) {
  if (!nonneg(net)) return needs('net');
  const factor = period === '2week' ? 2 : period === '4week' ? 4 : 1;
  const table = period === 'month' ? DEA_BANDS.month : DEA_BANDS.week;
  const weekly = net / factor;
  const row = table.find(([upper]) => weekly <= upper + 1e-9);
  const pct = higher ? row[2] : row[1];
  let deduction = round(weekly * pct, 2) * factor;
  const cap = net * 0.4 - (otherOrders || 0);
  const capped = deduction > cap;
  if (capped) deduction = Math.max(0, cap);
  return { status: 'ok', pct, deduction: round(deduction, 2), left: round(net - deduction - (otherOrders || 0), 2), capped, band: row, weekly: round(weekly, 2) };
}

/** Tax week (1–53) and tax month (1–12) for a date. Week 1 = 6–12 April; month 1 = 6 April – 5 May. */
export function taxWeek(date) {
  if (!isISO(date)) return needs('date');
  const y = Number(date.slice(0, 4));
  const startYear = date >= `${y}-04-06` ? y : y - 1;
  const start = `${startYear}-04-06`;
  const day = daysBetween(start, date); // 0-based
  const week = Math.floor(day / 7) + 1;
  const m = Number(date.slice(5, 7)), d = Number(date.slice(8, 10));
  let month = ((m - 4 + 12) % 12) + (d >= 6 ? 1 : 0);
  if (month === 0) month = 12;
  const weekStart = addDays(start, (week - 1) * 7);
  return { status: 'ok', taxYear: `${startYear}/${String(startYear + 1).slice(2)}`, week, month, weekStart, weekEnd: week === 53 ? `${startYear + 1}-04-05` : addDays(weekStart, 6), yearStart: start, yearEnd: `${startYear + 1}-04-05`, week53: week === 53 };
}

/** Company car appropriate percentage for 2026/27 (HMRC 480 Appendix 2). fuel: 'petrol' | 'diesel' (non-RDE2) | 'rde2' | 'electric'. */
export function carPercent({ co2, range = null, fuel = 'petrol' }) {
  if (fuel === 'electric' || co2 === 0) return 4;
  let p;
  if (co2 <= 50) {
    const r = range || 0;
    p = r >= 130 ? 4 : r >= 70 ? 7 : r >= 40 ? 10 : r >= 30 ? 14 : 16;
  } else if (co2 <= 54) p = 17;
  else if (co2 <= 79) p = co2 >= 75 ? 21 : 18 + Math.floor((co2 - 55) / 5);
  else p = Math.min(37, 22 + Math.floor((co2 - 80) / 5));
  if (fuel === 'diesel') p = Math.min(37, p + 4);
  return p;
}

/**
 * Company car benefit in kind: (list price + accessories − capital contribution up to £5,000) × appropriate % ×
 * days available ÷ days in year − payments for private use. Employee tax = benefit × their rate; employer Class 1A 15%.
 */
export function companyCar({ listPrice, co2, range = null, fuel = 'petrol', accessories = 0, capitalContribution = 0, privateUsePayments = 0, daysUnavailable = 0, freeFuel = false, salary = null, region = 'ruk', taxRate = null, date = null }) {
  if (!pos(listPrice)) return needs('listPrice');
  if (!nonneg(co2)) return needs('co2');
  const t = rateOn('tax', date);
  const pct = carPercent({ co2, range, fuel });
  const price = Math.max(0, listPrice + (accessories || 0) - Math.min(5000, capitalContribution || 0));
  const days = 365 - Math.min(365, Math.max(0, daysUnavailable || 0));
  const benefit = Math.max(0, (price * pct) / 100 * (days / 365) - (privateUsePayments || 0));
  // Car fuel benefit (ITEPA s149–150): multiplier × the same appropriate %, reduced for days unavailable. Electricity isn’t fuel.
  const fuelBenefit = freeFuel && fuel !== 'electric' ? (t.fuelMultiplier * pct) / 100 * (days / 365) : 0;
  const total = benefit + fuelBenefit;
  let tax, rateUsed = taxRate;
  if (pos(salary)) {
    tax = incomeTax({ income: salary + total, region, date }).tax - incomeTax({ income: salary, region, date }).tax;
    rateUsed = total > 0 ? tax / total : 0;
  } else tax = total * (taxRate || 0.2);
  const fuelTax = total > 0 ? (tax * fuelBenefit) / total : 0;
  return { status: 'ok', pct, price: round(price, 2), benefit: round(benefit, 2), fuelBenefit: round(fuelBenefit, 2), totalBenefit: round(total, 2), fuelTax: round(fuelTax, 2), tax: round(tax, 2), monthly: round(tax / 12, 2), rate: round(rateUsed || 0.2, 3), class1A: round(total * t.class1A, 2), days };
}
