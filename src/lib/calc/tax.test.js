// Tests for the tax and payroll calculators (2026/27 rates from GOV.UK 'Rates and thresholds for employers 2026 to 2027').
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTaxCode, incomeTax, employeeNI, employerNI, studentLoan, takeHome, netToGross, bonusTax, emergencyTax } from './tax.js';
import { employerCost, pensionContributions, salarySacrifice, mileageAllowance, apprenticeshipLevy, directEarningsAttachment, taxWeek, carPercent, companyCar } from './payroll.js';

const D = '2026-12-15';

test('tax codes', () => {
  assert.equal(parseTaxCode('1257L').allowance, 12570);
  assert.equal(parseTaxCode('S1257L').prefix, 'S');
  assert.equal(parseTaxCode('K475').kAdd, 4750);
  assert.equal(parseTaxCode('1257L M1').emergency, true);
  assert.equal(parseTaxCode('BR').kind, 'BR');
  assert.equal(parseTaxCode('rubbish'), null);
});

test('income tax: England and Scotland, taper', () => {
  assert.equal(incomeTax({ income: 30000, date: D }).tax, 3486);
  assert.equal(incomeTax({ income: 60000, date: D }).tax, 11432);
  assert.equal(Math.round(incomeTax({ income: 30000, region: 'scot', date: D }).tax * 100) / 100, 3451.07);
  assert.equal(Math.round(incomeTax({ income: 60000, region: 'scot', date: D }).tax * 100) / 100, 13182.05);
  // £120,000: allowance tapered to £2,570
  assert.equal(incomeTax({ income: 120000, date: D }).tax, 39432);
});

test('National Insurance per pay period', () => {
  assert.equal(employeeNI({ pay: 2500, period: 'month', date: D }).ni, 116.16);
  assert.equal(employeeNI({ pay: 600, period: 'week', date: D }).ni, 28.64);
  assert.equal(employeeNI({ pay: 1000, period: 'month', date: D }).ni, 0);
  assert.equal(employeeNI({ pay: 2500, period: 'month', category: 'C', date: D }).ni, 0);
  assert.equal(employerNI({ pay: 2500, period: 'month', date: D }).ni, 312.45);
});

test('student loans round down to the pound', () => {
  const r = studentLoan({ pay: 3000, period: 'month', plan: 'plan2', pgl: true, date: D });
  assert.equal(r.loan, 49);
  assert.equal(r.pgl, 75);
  assert.equal(studentLoan({ pay: 35000 / 12, plan: 'plan5', date: D }).loan, 74);
  assert.equal(studentLoan({ pay: 35000 / 12, plan: 'plan1', date: D }).loan, 60);
});

test('take-home pay and net to gross', () => {
  const t = takeHome({ salary: 35000, pension: { percent: 5, method: 'net', basis: 'qualifying' }, date: D });
  assert.equal(t.per.net, 2297.48);
  assert.equal(t.year.tax, 4198.4);
  assert.equal(takeHome({ salary: 30000, date: D }).year.net, 25120.08);
  assert.equal(netToGross({ net: 2500, date: D }).salary, 36777.52);
  assert.equal(netToGross({ net: 2000, date: D }).salary, 28444.27);
});

test('bonus tax', () => {
  const b = bonusTax({ salary: 45000, bonus: 5000, date: D });
  assert.equal(b.tax, 1000);
  assert.equal(b.ni, 126.34);
  assert.equal(b.keep, 3873.66);
  const t = bonusTax({ salary: 95000, bonus: 10000, date: D });
  assert.equal(t.keep, 4800);
  assert.equal(t.crossesTaper, true);
});

test('emergency tax M1 vs cumulative', () => {
  const e = emergencyTax({ monthlyPay: 2500, month: 7, date: D });
  assert.equal(e.m1, 290.5);
  assert.equal(e.cumulative, 0);
});

test('employer cost, pension, salary sacrifice', () => {
  const c = employerCost({ salary: 30000, date: D });
  assert.equal(c.ni, 3750);
  assert.equal(c.pension, 712.8);
  assert.equal(c.total, 34462.8);
  const p = pensionContributions({ salary: 30000, employeePercent: 5, employerPercent: 3, date: D });
  assert.equal(p.employee, 99);
  assert.equal(p.employer, 59.4);
  const s = salarySacrifice({ salary: 40000, percent: 5, date: D });
  assert.equal(s.taxSaved, 400);
  assert.equal(s.niSaved, 160.08);
  assert.equal(s.costToYou, 1439.92);
});

test('mileage, levy, DEA', () => {
  const m = mileageAllowance({ miles: 12000, paidPerMile: 0.45, date: D });
  assert.equal(m.approved, 6000);
  assert.equal(m.relief, 600);
  assert.equal(m.reliefTax, 120);
  assert.equal(apprenticeshipLevy({ payBill: 5000000, date: D }).levy, 10000);
  assert.equal(apprenticeshipLevy({ payBill: 2500000, date: D }).levy, 0);
  assert.equal(directEarningsAttachment({ net: 1800 }).deduction, 270);
  assert.equal(directEarningsAttachment({ net: 1800, higher: true }).deduction, 540);
  assert.equal(directEarningsAttachment({ net: 900, period: '2week' }).deduction, 135);
  assert.equal(directEarningsAttachment({ net: 400 }).deduction, 0);
});

test('tax weeks', () => {
  const a = taxWeek('2026-04-06');
  assert.equal(a.week, 1); assert.equal(a.month, 1);
  const b = taxWeek('2026-12-15');
  assert.equal(b.week, 37); assert.equal(b.month, 9);
  assert.equal(taxWeek('2027-04-05').week53, true);
  assert.equal(taxWeek('2027-01-05').month, 9);
  assert.equal(taxWeek('2027-01-06').month, 10);
});

test('company car', () => {
  assert.equal(carPercent({ co2: 0, fuel: 'electric' }).pct ?? carPercent({ co2: 0, fuel: 'electric' }), 4);
  const c = companyCar({ listPrice: 40000, co2: 120, salary: 45000, date: D });
  assert.equal(c.pct, 30);
  assert.equal(c.benefit, 12000);
  assert.equal(c.tax, 3746);
  assert.equal(c.class1A, 1800);
  const e = companyCar({ listPrice: 40000, co2: 0, fuel: 'electric', taxRate: 0.2, date: D });
  assert.equal(e.benefit, 1600); assert.equal(e.tax, 320); assert.equal(e.class1A, 240);
});

// HMRC EIM25580: car fuel benefit = £29,200 × appropriate % (2026/27); none for electric.
test('company car free fuel benefit', async () => {
  const { companyCar } = await import('./payroll.js');
  const x = companyCar({ listPrice: 30000, co2: 120, fuel: 'petrol', freeFuel: true, salary: 45000, date: '2026-12-15' });
  assert.equal(x.fuelBenefit, 29200 * x.pct / 100);
  assert.equal(x.tax, 6050); // 5,270 × 20% + 12,490 × 40% on £17,760 of benefit
  assert.equal(companyCar({ listPrice: 40000, co2: 0, fuel: 'electric', freeFuel: true, salary: 45000, date: '2026-12-15' }).fuelBenefit, 0);
});

// GOV.UK 'Tax codes': number × 10 tax-free; BR/0T no allowance; K adds to taxable pay.
test('tax code checker', async () => {
  const { taxCodeCheck } = await import('./tax.js');
  const d = '2026-12-15';
  assert.equal(taxCodeCheck({ code: '1257L', salary: 30000, date: d }).tax, 3486);
  const x = taxCodeCheck({ code: '1100L', salary: 30000, date: d });
  assert.equal(x.taxFree, 11000); assert.equal(x.diff, 314);
  assert.equal(taxCodeCheck({ code: 'BR', salary: 30000, date: d }).tax, 6000);
  assert.equal(taxCodeCheck({ code: 'K475', salary: 30000, date: d }).taxFree, -4750);
  assert.equal(taxCodeCheck({ code: 'S1257L', salary: 30000, date: d }).region, 'scot');
  assert.equal(taxCodeCheck({ code: '1257L M1', date: d }).emergency, true);
  assert.equal(taxCodeCheck({ code: 'hello', date: d }).status, 'needs-input');
});
