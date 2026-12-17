// Bench tests: every expected figure here was worked out by hand from the official rule (GOV.UK, HMRC manuals,
// legislation, NHS Employers, Welsh/Scottish Government), NOT copied from the code's output. Edge cases on purpose.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fullYearEntitlement, partTimeHoliday, irregularHoliday, holidayAccrual, bankHolidayShare } from './holiday.js';
import { ssp, bradford } from './sick.js';
import { smp, paternity, maternityLeave, sharedParental, maternityAllowance } from './family.js';
import { redundancy, noticePeriod, minimumWage } from './pay.js';
import { incomeTax, employeeNI, employerNI, studentLoan, taxCodeCheck, emergencyTax, bonusTax } from './tax.js';
import { mileageAllowance, carPercent, companyCar, taxWeek, apprenticeshipLevy, employerCost, pensionContributions, salarySacrifice } from './payroll.js';
import { nhsPay, nhsLeave } from './sector.js';
import { unfairDismissal, guaranteePay, genderPayGap } from './hr.js';
import { carersNoticeDays, neonatal, bereavement, juryPay, termTime } from './leave2.js';
import { restBreaks, workingDays } from './time.js';

const D = '2026-12-01';
const near = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

// ---------- Holiday (gov.uk/holiday-entitlement-rights) ----------
test('bench holiday: 5.6 weeks, capped at 28 days', () => {
  assert.equal(fullYearEntitlement({ daysPerWeek: 5 }).days, 28);
  assert.equal(fullYearEntitlement({ daysPerWeek: 3 }).days, 16.8);   // 3 × 5.6
  assert.equal(fullYearEntitlement({ daysPerWeek: 2.5 }).days, 14);   // 2.5 × 5.6
  const six = fullYearEntitlement({ daysPerWeek: 6 });
  assert.equal(six.days, 28); assert.equal(six.capped, true);         // 33.6 capped to 28
  assert.equal(fullYearEntitlement({ daysPerWeek: 5, hoursPerWeek: 37.5 }).hours, 210); // 37.5 × 5.6
});
test('bench holiday: part-time pro rata of a 33-day full-time allowance', () => {
  assert.equal(partTimeHoliday({ ftDays: 5, ftEntitlement: 33, ptDays: 3 }).days, 19.8); // 33 × 3/5
});
test('bench holiday: irregular hours 12.07%, rounded up only at 0.5 hour or more', () => {
  const a = irregularHoliday({ hours: 30 }); assert.equal(a.exact, 3.62); assert.equal(a.rounded, 4); // GOV.UK example
  assert.equal(irregularHoliday({ hours: 4 }).rounded, 0.48);  // 0.48 < 0.5 → not rounded up
});
test('bench holiday: leaver accrual 28 × 181/365', () => {
  assert.equal(holidayAccrual({ entitlement: 28, yearStart: '2027-01-01', leaveDate: '2027-06-30' }).accrued, 13.88);
});
test('bench holiday: 2027 England & Wales bank holidays (8, all on weekdays)', () => {
  assert.equal(bankHolidayShare({ region: 'england-and-wales', year: 2027, workDays: [1, 2, 3] }).total, 8);
});

// ---------- SSP (gov.uk/statutory-sick-pay; HMRC SPM) ----------
test('bench SSP: lower of £123.25 or 80% of AWE, daily = weekly ÷ qualifying days, totals rounded up', () => {
  const a = ssp({ awe: 500, qualifyingDays: 5, sickDays: 7, date: D });
  assert.equal(a.weekly, 123.25); assert.equal(a.daily, 24.65); assert.equal(a.total, 172.55);
  const low = ssp({ awe: 100, qualifyingDays: 5, sickDays: 5, date: D });
  assert.equal(low.weekly, 80); assert.equal(low.total, 80);           // 80% of £100
  assert.equal(ssp({ awe: 500, qualifyingDays: 3, sickDays: 2, date: D }).total, 82.17); // 123.25×2/3 = 82.1666 → up
  const cap = ssp({ awe: 500, qualifyingDays: 5, sickDays: 10, priorWeeksPaid: 27, date: D });
  assert.equal(cap.paidDays, 5); assert.equal(cap.unpaidDays, 5);       // only 1 week left of 28
  assert.equal(ssp({ awe: 500, qualifyingDays: 5, sickDays: 5, date: '2027-04-06' }).weekly, 127.55); // proposed 2027/28
});
test('bench Bradford factor: S² × D', () => { assert.equal(bradford({ spells: 3, days: 10 }).score, 90); });

// ---------- SMP / paternity / leave (gov.uk/maternity-pay-leave; HMRC SPM120200) ----------
test('bench SMP: 90% for 6 weeks then lower of £194.32 or 90%', () => {
  const a = smp({ awe: 600, date: D });
  assert.equal(a.higher, 540); assert.equal(a.first6, 3240); assert.equal(a.next33, 6412.56); assert.equal(a.total, 9652.56);
  const b = smp({ awe: 128.99, date: D }); assert.equal(b.eligible, false); // below £129 LEL
});
test('bench SMP: LEL is the one at the end of the qualifying week', () => {
  assert.equal(smp({ awe: 131, startDate: '2027-05-02' }).lel, 129);      // QW before April 2027
  assert.equal(smp({ awe: 131, startDate: '2027-09-05' }).eligible, false); // QW after April → £133
  const w = smp({ awe: 131, startDate: '2027-06-20' });                   // QW could be either side
  assert.equal(w.eligible, null); assert.deepEqual(w.lelRange, [129, 133]);
});
test('bench paternity: LEL by qualifying week', () => {
  const a = paternity({ awe: 131, due: '2027-08-01' }); assert.equal(a.qwEnd, '2027-04-24'); assert.equal(a.lel, 133); assert.equal(a.eligible, false);
  const b = paternity({ awe: 131, due: '2027-07-01' }); assert.equal(b.qwEnd, '2027-03-20'); assert.equal(b.lel, 129); assert.equal(b.eligible, true);
});
test('bench maternity leave dates: due Sunday 20 June 2027', () => {
  const m = maternityLeave({ due: '2027-06-20' });
  assert.equal(m.qwStart, '2027-03-07'); assert.equal(m.earliestLeave, '2027-04-04'); // 15 and 11 weeks before EWC
  assert.equal(m.autoStartFrom, '2027-05-23'); assert.equal(m.compulsoryEnd, '2027-07-04');
});
test('bench shared parental: 52 − maternity weeks; 39 − pay weeks', () => {
  const s = sharedParental({ matWeeks: 12, payWeeks: 10, awe: 500, date: D });
  assert.equal(s.splWeeks, 40); assert.equal(s.shppWeeks, 29); assert.equal(s.total, 5635.28);
});
test('bench Maternity Allowance: employed 90% capped; self-employed blend of £194.32 and £27', () => {
  assert.equal(maternityAllowance({ route: 'employed', awe: 300, date: D }).total, 7578.48);
  assert.equal(maternityAllowance({ route: 'self', class2Weeks: 6, date: D }).weekly, 104.22); // (6×194.32 + 7×27)/13
});

// ---------- Pay ----------
test('bench redundancy: ready reckoner, £751 week cap, 20 years max', () => {
  assert.equal(redundancy({ age: 42, years: 2, weeklyPay: 500, date: D }).weeks, 2.5);  // ages 41 (1.5) + 40 (1)
  assert.equal(redundancy({ age: 30, years: 10, weeklyPay: 500, date: D }).weeks, 9);   // 8×1 + 2×0.5
  assert.equal(redundancy({ age: 19, years: 3, weeklyPay: 300, date: D }).pay, 450);   // 3 × 0.5 × 300
  const max = redundancy({ age: 61, years: 25, weeklyPay: 1000, date: D });
  assert.equal(max.weeks, 30); assert.equal(max.pay, 22530);                            // 30 × £751
});
test('bench notice: 1 week per full year up to 12; employee gives 1 week', () => {
  assert.equal(noticePeriod({ start: '2020-01-01', noticeDate: '2026-09-21', by: 'employer' }).endDate, '2026-11-02');
  assert.equal(noticePeriod({ start: '2026-01-01', noticeDate: '2026-09-21', by: 'employee' }).endDate, '2026-09-28');
});
test('bench minimum wage rates', () => {
  assert.equal(minimumWage({ age: 25, date: D }).minRate, 12.71);
  assert.equal(minimumWage({ age: 19, date: D }).minRate, 10.85);
  assert.equal(minimumWage({ age: 17, date: D }).minRate, 8);
  assert.equal(minimumWage({ age: 25, date: '2027-04-01' }).minRate, 13.21);
});

// ---------- Tax and NI 2026/27 ----------
test('bench income tax rUK incl. taper and additional rate', () => {
  assert.equal(incomeTax({ income: 30000, date: D }).tax, 3486);    // 17,430 × 20%
  assert.equal(incomeTax({ income: 50000, date: D }).tax, 7486);
  assert.equal(incomeTax({ income: 110000, date: D }).tax, 33432);  // PA 7,570
  assert.equal(incomeTax({ income: 130000, date: D }).tax, 44703);  // PA 0, 45% over 125,140
});
test('bench income tax Scotland band edges', () => {
  near(incomeTax({ income: 16537, region: 'scot', date: D }).tax, 753.73);
  near(incomeTax({ income: 50000, region: 'scot', date: D }).tax, 8982.05); // 753.73+2597.80+2968.56+6338×42%
  near(incomeTax({ income: 130000, region: 'scot', date: D }).tax, 50034.35);
});
test('bench NI: employee 8%/2%, employer 15% over £5,000', () => {
  assert.equal(employeeNI({ pay: 30000, period: 'year', date: D }).ni, 1394.4);
  assert.equal(employeeNI({ pay: 500, period: 'week', date: D }).ni, 20.64);     // (500−242)×8%
  assert.equal(employeeNI({ pay: 1000, period: 'week', date: D }).ni, 58.66);    // 725×8% + 33×2%
  assert.equal(employeeNI({ pay: 5000, period: 'month', date: D }).ni, 267.5);   // 3141×8% + 811×2%
  assert.equal(employerNI({ pay: 30000, period: 'year', date: D }).ni, 3750);
});
test('bench student loan Plan 2: 9% over £29,385, rounded down', () => {
  assert.equal(studentLoan({ pay: 35000, period: 'year', plan: 'plan2', date: D }).loan, 505);
});
test('bench tax codes: K code 50% cap, emergency month 1', () => {
  assert.equal(taxCodeCheck({ code: 'K500', salary: 30000 }).tax, 7000);
  assert.equal(incomeTax({ income: 20000, code: 'K5000', date: D }).tax, 10000);  // capped at 50% of pay
  assert.equal(emergencyTax({ monthlyPay: 3000, month: 9 }).m1, 390.5);          // (3000 − 1047.50) × 20%
});
test('bench bonus: tax 20%/40% split, NI on the bonus month', () => {
  const b = bonusTax({ salary: 45000, bonus: 10000, date: D });
  assert.equal(b.tax, 2946); assert.equal(b.ni, 226.34);
});

// ---------- Payroll ----------
test('bench mileage: 55p first 10,000 then 25p', () => { assert.equal(mileageAllowance({ miles: 12000, date: D }).approved, 6000); });
test('bench car appropriate percentages 2026/27', () => {
  const p = (co2, fuel = 'petrol', range = null) => carPercent({ co2, fuel, range });
  assert.equal(p(0, 'electric'), 4); assert.equal(p(40, 'petrol', 130), 4); assert.equal(p(40, 'petrol', 20), 16);
  assert.equal(p(51), 17); assert.equal(p(55), 18); assert.equal(p(74), 21); assert.equal(p(79), 21);
  assert.equal(p(80), 22); assert.equal(p(120), 30); assert.equal(p(155), 37); assert.equal(p(200), 37);
  assert.equal(p(120, 'diesel'), 34);
});
test('bench company car with free fuel', () => {
  const c = companyCar({ listPrice: 40000, co2: 120, fuel: 'petrol', salary: 45000, freeFuel: true });
  assert.equal(c.benefit, 12000); assert.equal(c.fuelBenefit, 8760); assert.equal(c.tax, 7250); assert.equal(c.class1A, 3114);
});
test('bench tax week edges incl. week 53', () => {
  assert.equal(taxWeek('2026-04-05').week, 53); assert.equal(taxWeek('2026-04-06').week, 1);
  assert.equal(taxWeek('2026-04-13').week, 2); assert.equal(taxWeek('2027-04-05').week, 53);
});
test('bench levy, employer cost, pension, salary sacrifice', () => {
  assert.equal(apprenticeshipLevy({ payBill: 4000000 }).levy, 5000);
  const e = employerCost({ salary: 30000, employerPensionPercent: 3, date: D });
  assert.equal(e.ni, 3750); assert.equal(e.pension, 712.8);          // 3% of (30,000 − 6,240)
  assert.equal(pensionContributions({ salary: 30000, period: 'year', date: D }).employee, 1188);
  const s = salarySacrifice({ salary: 50000, amount: 5000, date: D });
  assert.equal(s.taxSaved, 1000); assert.equal(s.employerNiSaved, 750);
});

// ---------- NHS (NHS Employers 2026/27; Welsh Government) ----------
test('bench NHS leave: 27/29/33 + 8; Wales one more day at every level', () => {
  assert.equal(nhsLeave({ years: 0 }).totalDays, 35); assert.equal(nhsLeave({ years: 5 }).totalDays, 37);
  assert.equal(nhsLeave({ years: 10 }).totalDays, 41);
  assert.equal(nhsLeave({ years: 0, wales: true }).baseDays, 28); assert.equal(nhsLeave({ years: 10, wales: true }).baseDays, 34);
});
test('bench NHS band 5: inner London HCAS 20% and pension tier', () => {
  const a = nhsPay({ band: '5', step: 0, area: 'inner' });
  assert.equal(a.hcas, Math.round(a.ft * 0.2)); assert.equal(a.pensionRate, 0.098);
  assert.equal(nhsPay({ band: '8a', step: 0 }).otEligible, false);
});

// ---------- HR / leaving ----------
test('bench unfair dismissal: cap 52 weeks’ pay, removed from 1 Jan 2027', () => {
  const base = { age: 40, years: 5, weeklyGross: 800, weeklyNet: 600, weeksLost: 100 };
  const a = unfairDismissal({ ...base, dismissalDate: D });
  assert.equal(a.basic, 3755); assert.equal(a.cap, 41600); assert.equal(a.comp, 41600);   // 5 × £751; 52 × 800
  const b = unfairDismissal({ ...base, dismissalDate: '2027-02-01' });
  assert.equal(b.cap, null); assert.equal(b.comp, 60000);
});
test('bench guarantee pay £41 a day, 5 days', () => { assert.equal(guaranteePay({ dayPay: 100, worklessDays: 7, date: D }).total, 205); });
test('bench gender pay gap', () => {
  const g = genderPayGap({ menMean: 20, womenMean: 18, menMedian: 19, womenMedian: 17 });
  assert.equal(g.meanGap, 10); assert.equal(g.medianGap, 10.5);
});
test('bench leave: carer’s notice, neonatal, bereavement, jury, term-time', () => {
  assert.equal(carersNoticeDays(1), 3); assert.equal(carersNoticeDays(5), 10);   // 2× or 3 days, whichever longer
  assert.equal(neonatal({ daysInCare: 7, awe: 500, date: D }).weeks, 1);
  assert.equal(neonatal({ daysInCare: 90, awe: 500, date: D }).weeks, 12);
  assert.equal(bereavement({ awe: 500, date: D }).pay.total, 388.64);
  assert.equal(juryPay({ days: 12, lostPerDay: 200, hoursAtCourt: 7, date: D }).claim, 909.32); // 10×64.95 + 2×129.91
  assert.equal(termTime({ weeksWorked: 39, hoursPerWeek: 30 }).statHours, 141.22);
});
test('bench working time: breaks only for MORE than 6 hours (4.5 for under-18s)', () => {
  assert.equal(restBreaks({ start: '09:00', end: '15:00' }).breakDue, 0);
  assert.equal(restBreaks({ start: '09:00', end: '15:01' }).breakDue, 20);
  assert.equal(restBreaks({ start: '09:00', end: '13:30', young: true }).breakDue, 0);
  assert.equal(workingDays({ start: '2027-01-01', end: '2027-12-31' }).count, 253); // 261 weekdays − 8
});

// ---------- Older GB limits and Northern Ireland (Increase of Limits Orders 2024, 2025, 2026; NI SR 2026/57) ----------
test('bench redundancy: cap follows the redundancy date and the nation', () => {
  const p = (date, region = 'gb') => redundancy({ age: 61, years: 25, weeklyPay: 1000, date, region });
  assert.equal(p('2026-03-31').pay, 21570);           // £719 × 30
  assert.equal(p('2025-01-15').pay, 21000);           // £700 × 30
  assert.equal(p('2024-01-15').before, true);         // older than the figures we hold
  assert.equal(p('2026-06-01', 'ni').pay, 23490);     // £783 × 30
  assert.equal(p('2026-03-31', 'ni').pay, 22470);     // £749 × 30
});
test('bench unfair dismissal NI: fixed £123,785 cap, no 52-week limit, no 2027 removal', () => {
  const base = { age: 40, years: 5, weeklyGross: 800, weeklyNet: 600, weeksLost: 300, region: 'ni' };
  const a = unfairDismissal({ ...base, dismissalDate: '2027-02-01' });
  assert.equal(a.basic, 3915); assert.equal(a.cap, 123785); assert.equal(a.comp, 123785);   // 5 × £783
  const g = unfairDismissal({ ...base, region: 'gb', dismissalDate: '2025-09-01' });
  assert.equal(g.basic, 3595); assert.equal(g.cap, 41600);                                 // 5 × £719; 52 × 800
});
test('bench guarantee pay by year', () => {
  assert.equal(guaranteePay({ dayPay: 100, worklessDays: 5, date: '2025-09-01' }).total, 195);         // £39 × 5
  assert.equal(guaranteePay({ dayPay: 100, worklessDays: 5, date: '2026-09-01', region: 'ni' }).total, 205);
});
test('bench notice in months: corresponding date, last day of a short month, longer notice wins', () => {
  const p = (o) => noticePeriod({ start: '2025-10-07', noticeDate: '2026-09-21', ...o });
  assert.equal(p({ contractMonths: 1 }).endDate, '2026-10-21');
  assert.equal(noticePeriod({ start: '2025-10-07', noticeDate: '2027-01-31', contractMonths: 1 }).endDate, '2027-02-28');
  const longService = noticePeriod({ start: '2010-01-01', noticeDate: '2026-09-21', contractMonths: 1 });
  assert.equal(longService.contractLonger, false); assert.equal(longService.endDate, '2026-12-14');   // 12 weeks beat 1 month
  assert.equal(noticePeriod({ start: '2010-01-01', noticeDate: '2026-09-21', contractMonths: 3 }).endDate, '2026-12-21');
  assert.equal(p({ contractWeeks: 4 }).endDate, '2026-10-19');
});
