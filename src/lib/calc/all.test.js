// Tests against GOV.UK worked examples and published tables. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fullYearEntitlement, partTimeHoliday, holidayPay, irregularHoliday, holidayAccrual, annualLeave, accrualForMonths, bankHolidayShare, toil } from './holiday.js';
import { ssp, bradford, bradfordBand } from './sick.js';
import { smp, maternityLeave, paternity, sharedParental, adoption, maternityAllowance, birthWeeks } from './family.js';
import { convertPay, proRataSalary, overtime, minimumWage, dayRate, redundancy, noticePeriod, payRise, averageWeeklyEarnings } from './pay.js';
import { hoursWorked, timesheet, workingDays, addWorkingDays, shiftPattern, SHIFT_PATTERNS, workingTimeAverage, restBreaks } from './time.js';
import { weekday, addMonths } from './dates.js';
import { parseNum, money } from './format.js';
import { personWeek } from './rota.js';
const round2 = (x) => Math.round(x * 100) / 100;

// ---------- Holiday ----------
test('GOV.UK: 3 days a week = 16.8 days (3 × 5.6)', () => {
  assert.equal(fullYearEntitlement({ daysPerWeek: 3 }).days, 16.8);
});
test('GOV.UK: 6 days a week is limited to 28 days', () => {
  const r = fullYearEntitlement({ daysPerWeek: 6 });
  assert.equal(r.days, 28); assert.equal(r.capped, true);
});
test('5 days, 37.5 hours = 210 hours', () => {
  assert.equal(fullYearEntitlement({ daysPerWeek: 5, hoursPerWeek: 37.5 }).hours, 210);
});
test('GOV.UK: starter accrues 28 ÷ 12 = 2.33, rounded up to 2.5 days', () => {
  assert.equal(accrualForMonths(28, 1), 2.5);
});
test('GOV.UK: after 3 months of a 28-day year = 7 days', () => {
  assert.equal(accrualForMonths(28, 3), 7);
});
test('part-time: 33 days FT (5 days) → 3 days = 19.8; never below statutory', () => {
  const r = partTimeHoliday({ ftDays: 5, ftEntitlement: 33, ptDays: 3, ptHours: 22.5 });
  assert.equal(r.days, 19.8); assert.equal(r.hours, 148.5);
  const low = partTimeHoliday({ ftDays: 5, ftEntitlement: 20, ptDays: 3 });
  assert.equal(low.days, 16.8); assert.equal(low.topUpToStatutory, true);
});
test('holiday pay: £26,000 salary, 5 days → £500 a week, £100 a day', () => {
  const r = holidayPay({ method: 'salary', annualSalary: 26000, daysPerWeek: 5, daysTaken: 3 });
  assert.equal(r.weekPay, 500); assert.equal(r.dayPay, 100); assert.equal(r.total, 300);
});
test('holiday pay: variable pay averaged over paid weeks only', () => {
  const r = holidayPay({ method: 'average', totalPay: 20800, paidWeeks: 52, daysPerWeek: 4 });
  assert.equal(r.weekPay, 400); assert.equal(r.dayPay, 100);
});
test('GOV.UK: 30 irregular hours → 3.621 → 4 hours; rolled-up pay 12.07%', () => {
  const r = irregularHoliday({ hours: 30, pay: 400 });
  assert.equal(r.rounded, 4); assert.equal(r.exact, 3.62); assert.equal(r.rolledUp, 48.28);
});
test('leaver accrual: 28 days, leaves 30 June 2026 (181 of 365 days), 10 taken', () => {
  const r = holidayAccrual({ entitlement: 28, yearStart: '2026-01-01', leaveDate: '2026-06-30', taken: 10, dayRate: 100 });
  assert.equal(r.daysWorked, 181); assert.equal(r.accrued, 13.88); assert.equal(r.owed, 3.88); assert.equal(r.pay, 388.49);
});
test('annual leave balance and accrual to date', () => {
  const r = annualLeave({ entitlement: 28, carried: 2, taken: 5, booked: 3, yearStart: '2027-01-01', today: '2027-03-15' });
  assert.equal(r.total, 30); assert.equal(r.remaining, 22); assert.equal(r.monthsStarted, 3); assert.equal(r.accrued, 9);
});
test('bank holidays 2027 (E&W) for a Mon–Wed worker: 6 fall on their days, pro rata 4.8', () => {
  const r = bankHolidayShare({ region: 'england-and-wales', year: 2027, workDays: [1, 2, 3] });
  assert.equal(r.total, 8); assert.equal(r.onWorkDays, 6); assert.equal(r.proRata, 4.8);
});
test('TOIL at time and a half', () => {
  const r = toil({ overtimeHours: 6, multiplier: 1.5, takenHours: 4, hoursPerDay: 7.5 });
  assert.equal(r.earned, 9); assert.equal(r.balance, 5); assert.equal(r.days, 0.67);
});

// ---------- Sick ----------
test('SSP: high earner gets the £123.25 weekly rate; 2 weeks of 5 QDs = £246.50', () => {
  const r = ssp({ awe: 500, qualifyingDays: 5, sickDays: 10, date: '2026-12-01' });
  assert.equal(r.weekly, 123.25); assert.equal(r.total, 246.5);
});
test('SSP: low earner gets 80% of AWE (£100 → £80)', () => {
  const r = ssp({ awe: 100, qualifyingDays: 5, sickDays: 5, date: D26 });
  assert.equal(r.weekly, 80); assert.equal(r.total, 80);
});
test('SSP stops after 28 weeks', () => {
  const r = ssp({ awe: 500, qualifyingDays: 5, sickDays: 20, priorWeeksPaid: 27, date: D26 });
  assert.equal(r.paidDays, 5); assert.equal(r.unpaidDays, 15);
});
test('Bradford factor: 10 one-day spells = 1000; one 10-day spell = 10', () => {
  assert.equal(bradford({ spells: 10, days: 10 }).score, 1000);
  assert.equal(bradford({ spells: 1, days: 10 }).score, 10);
  assert.equal(bradfordBand(1000).label, 'Final stage');
});

// ---------- Family ----------
// Rate-dependent tests are pinned to a 2026/27 date so they don't change when April 2027 arrives.
const D26 = '2026-12-14';
test('2027/28 proposed rates switch on: SSP £127.55 from 6 April 2027, SMP £201.11 (threshold still £129: qualifying week before April)', () => {
  assert.equal(ssp({ awe: 500, qualifyingDays: 5, sickDays: 5, date: '2027-04-06' }).weekly, 127.55);
  const r = smp({ awe: 600, startDate: '2027-05-02' });
  assert.equal(r.standard, 201.11); assert.equal(r.lel, 129); assert.equal(r.proposed, true); // LEL at end of qualifying week (HMRC SPM120200): QW is before April 2027
  assert.equal(r.total, round2(540 * 6 + 201.11 * 33));
});
test('SMP spanning April 2027: weeks starting from Sunday 4 April 2027 use the new rate', () => {
  // Start Sunday 3 Jan 2027: week 7 starts 14 Feb; weeks starting 4 Apr 2027 onwards (week 14+) get £201.11.
  const r = smp({ awe: 600, startDate: '2027-01-03' });
  assert.equal(r.rateChange.from, '2027-04-04'); assert.equal(r.rateChange.weeks, 26);
  assert.equal(r.total, round2(540 * 6 + 194.32 * 7 + 201.11 * 26));
  assert.equal(r.crossesApril, false);
});
test('GOV.UK SPL example: £300 AWE → SMP £270 for 6 weeks then £194.32', () => {
  const r = smp({ awe: 300, date: D26 });
  assert.equal(r.higher, 270); assert.equal(r.lower, 194.32);
  assert.equal(r.total, 270 * 6 + 6412.56);
});
test('SMP: low earner gets 90% throughout; 90% rounded up to the penny', () => {
  const r = smp({ awe: 150.01, date: D26 });
  assert.equal(r.higher, 135.01); assert.equal(r.lower, 135.01); assert.equal(r.eligible, true);
  assert.equal(smp({ awe: 120, date: D26 }).eligible, false);
});
test('SMP dates: 39 weeks of pay from start', () => {
  const r = smp({ awe: 600, startDate: '2027-05-02' });
  assert.equal(r.dates.week7Start, '2027-06-13'); assert.equal(r.dates.payEnd, '2028-01-29'); assert.equal(r.dates.returnDate, '2028-04-30');
});
test('maternity leave: EWC is the Sunday on/before due date; QW is 15 weeks before', () => {
  const w = birthWeeks('2027-06-16');
  assert.equal(weekday(w.ewc), 0); assert.equal(w.ewc, '2027-06-13');
  assert.equal(w.qwStart, '2027-02-28'); assert.equal(w.earliestLeave, '2027-03-28');
  const m = maternityLeave({ due: '2027-06-16', leaveStart: '2027-06-01' });
  assert.equal(m.omlEnd, '2027-11-29'); assert.equal(m.returnDate, '2028-05-30');
});
test('paternity: 2 weeks at £194.32 for a £400 earner', () => {
  const r = paternity({ awe: 400, weeks: 2, daysPerWeek: 4, date: D26 });
  assert.equal(r.weekly, 194.32); assert.equal(r.total, 388.64); assert.equal(r.leaveDays, 8);
});
test('GOV.UK SPL: 22 weeks maternity → 30 weeks SPL and 17 weeks ShPP', () => {
  const r = sharedParental({ matWeeks: 22 });
  assert.equal(r.splWeeks, 30); assert.equal(r.shppWeeks, 17);
});
test('GOV.UK SPL: 14 weeks maternity → 38 weeks SPL, 25 weeks ShPP', () => {
  const r = sharedParental({ matWeeks: 14, awe: 300, date: D26 });
  assert.equal(r.splWeeks, 38); assert.equal(r.shppWeeks, 25); assert.equal(r.weekly, 194.32);
});
test('adoption: leave can start 14 days before placement', () => {
  const r = adoption({ awe: 500, placement: '2027-03-15', leaveStart: '2027-03-01' });
  assert.equal(r.earliestStart, '2027-03-01'); assert.equal(r.tooEarly, false);
});
test('Maternity Allowance: employed £180 → £162; spouse route £27 × 14', () => {
  assert.equal(maternityAllowance({ route: 'employed', awe: 180, date: D26 }).weekly, 162);
  assert.equal(maternityAllowance({ route: 'employed', awe: 25 }).eligible, false);
  assert.equal(maternityAllowance({ route: 'spouse', date: D26 }).total, 378);
  assert.equal(maternityAllowance({ route: 'self', class2Weeks: 13, date: D26 }).weekly, 194.32);
});
test('MA self-employed, DMG 62540–1: 0 weeks → £27; 6 weeks → £104.22; 20 weeks → £194.32', () => {
  assert.equal(maternityAllowance({ route: 'self', class2Weeks: 0, date: D26 }).weekly, 27);
  const six = maternityAllowance({ route: 'self', class2Weeks: 6, date: D26 });
  assert.equal(six.weekly, 104.22); assert.equal(six.topUpWeeks, 7); assert.equal(six.topUpCost, 25.55);
  assert.equal(maternityAllowance({ route: 'self', class2Weeks: 20, date: D26 }).weekly, 194.32);
});

// ---------- Pay ----------
test('£30,000 at 37.5 hours = £15.38 an hour', () => {
  assert.equal(convertPay({ amount: 30000, period: 'year', hoursPerWeek: 37.5 }).hour, 15.38);
});
test('£12.71 an hour at 40 hours = £26,436.80 a year', () => {
  assert.equal(convertPay({ amount: 12.71, period: 'hour', hoursPerWeek: 40 }).year, 26436.8);
});
test('pro rata salary: £30,000 at 22.5 of 37.5 hours = £18,000', () => {
  assert.equal(proRataSalary({ ftSalary: 30000, ftHours: 37.5, ptHours: 22.5 }).salary, 18000);
});
test('overtime: 40 basic + 5 at 1.5 + 2 at 2 on £14', () => {
  const r = overtime({ rate: 14, basicHours: 40, bands: [{ hours: 5, multiplier: 1.5 }, { hours: 2, multiplier: 2 }] });
  assert.equal(r.basicPay, 560); assert.equal(r.overtimePay, 161); assert.equal(r.total, 721);
});
test('GOV.UK NMW: 21-year-old apprentice in first year = £8; after first year = £12.71', () => {
  assert.equal(minimumWage({ age: 21, apprentice: true, firstYear: true, date: '2026-06-01' }).minRate, 8);
  assert.equal(minimumWage({ age: 21, apprentice: true, firstYear: false, date: '2026-06-01' }).minRate, 12.71);
});
test('NMW switches on 1 April 2027 (£13.21)', () => {
  assert.equal(minimumWage({ age: 30, date: '2027-03-31' }).minRate, 12.71);
  assert.equal(minimumWage({ age: 30, date: '2027-04-01' }).minRate, 13.21);
});
test('NMW shortfall', () => {
  const r = minimumWage({ age: 19, date: '2026-06-01', hours: 100, pay: 1000 });
  assert.equal(r.minPay, 1085); assert.equal(r.shortfall, 85); assert.equal(r.ok, false);
});
test('day rate: £400 × 5 × 46 = £92,000', () => {
  assert.equal(dayRate({ mode: 'toSalary', rate: 400, daysPerWeek: 5, weeksPerYear: 46 }).year, 92000);
});
test('redundancy ready reckoner values', () => {
  const w = (age, years) => redundancy({ age, years, weeklyPay: 500, date: '2026-06-01' }).weeks;
  assert.equal(w(22, 2), 1); assert.equal(w(23, 2), 1.5); assert.equal(w(42, 2), 2.5); assert.equal(w(30, 10), 9);
  assert.equal(redundancy({ age: 30, years: 1, weeklyPay: 500 }).eligible, false);
});
test('redundancy maximum: 61, 25 years, £900/week → 30 weeks × £751 = £22,530', () => {
  const r = redundancy({ age: 61, years: 25, weeklyPay: 900, date: '2026-06-01' });
  assert.equal(r.weeks, 30); assert.equal(r.weekUsed, 751); assert.equal(r.pay, 22530);
});
test('GOV.UK notice example: started 7 Oct 2025, notice 21 Sep 2026 → ends 28 Sep 2026', () => {
  const r = noticePeriod({ start: '2025-10-07', noticeDate: '2026-09-21' });
  assert.equal(r.statutory, 1); assert.equal(r.endDate, '2026-09-28');
});
test('notice: 7 full years = 7 weeks; 15 years = 12 weeks; employee = 1 week', () => {
  assert.equal(noticePeriod({ start: '2019-05-01', noticeDate: '2026-06-01' }).statutory, 7);
  assert.equal(noticePeriod({ start: '2011-05-01', noticeDate: '2026-06-01' }).statutory, 12);
  assert.equal(noticePeriod({ start: '2011-05-01', noticeDate: '2026-06-01', by: 'employee' }).statutory, 1);
  assert.equal(noticePeriod({ start: '2026-05-20', noticeDate: '2026-06-01' }).statutory, 0);
});
test('pay rise: 4% on £30,000', () => {
  const r = payRise({ current: 30000, mode: 'percent', value: 4 });
  assert.equal(r.next, 31200); assert.equal(r.perMonth, 100);
});
test('AWE: two monthly payments of £2,000 → £461.54', () => {
  assert.equal(averageWeeklyEarnings({ frequency: 'monthly', payments: [2000, 2000] }).awe, 461.54);
  assert.equal(averageWeeklyEarnings({ frequency: 'weekly', payments: [100, 120, 110, 130, 100, 120, 110, 130] }).awe, 115);
});

// ---------- Time ----------
test('hours: 22:00 to 06:00 with a 30-minute break = 7.5 hours', () => {
  const r = hoursWorked({ start: '22:00', end: '06:00', breakMins: 30 });
  assert.equal(r.hours, 7.5); assert.equal(r.overnight, true);
});
test('hours: 7-hour shift with a 10-minute break is short of the 20-minute break', () => {
  assert.equal(hoursWorked({ start: '09:00', end: '16:10', breakMins: 10 }).breakShort, true);
});
test('timesheet with overtime after 37.5 hours', () => {
  const rows = Array(5).fill({ start: '08:00', end: '16:30', breakMins: 30 });
  const r = timesheet({ rows, rate: 12, overtimeAfter: 37.5 });
  assert.equal(r.hours, 40); assert.equal(r.otHours, 2.5); assert.equal(r.pay, 12 * 37.5 + 2.5 * 18);
});
test('working days 21 Dec 2026 – 1 Jan 2027 (E&W) = 7 (3 bank holidays)', () => {
  const r = workingDays({ start: '2026-12-21', end: '2027-01-01' });
  assert.equal(r.count, 7); assert.equal(r.skipped.length, 3);
});
test('Scotland has 2 January as a bank holiday (2027 substitute: 4 Jan)', () => {
  const r = workingDays({ start: '2027-01-04', end: '2027-01-04', region: 'scotland' });
  assert.equal(r.count, 0);
});
test('add 5 working days to Thu 24 Dec 2026 (E&W) → Tue 5 Jan 2027 (skips 25, 28 Dec, 1 Jan)', () => {
  assert.equal(addWorkingDays({ start: '2026-12-24', n: 5 }).date, '2027-01-05');
});
test('4 on 4 off, 12-hour shifts = 3.5 shifts, 42 hours a week, 19.6 shifts holiday', () => {
  const r = shiftPattern({ cycle: SHIFT_PATTERNS['4on4off'].cycle, start: '2027-01-04', shiftHours: 12 });
  assert.equal(r.shiftsPerWeek, 3.5); assert.equal(r.hoursPerWeek, 42); assert.equal(r.holidayShifts, 19.6);
  assert.deepEqual(r.calendar.slice(0, 9).map((d) => d.on), [true, true, true, true, false, false, false, false, true]);
});
test('48-hour average: 850 hours over 17 weeks = 50 (over)', () => {
  const r = workingTimeAverage({ hours: 850, weeks: 17 });
  assert.equal(r.average, 50); assert.equal(r.over, true);
});
test('rest: 9–5 needs a 20-minute break; next start no earlier than 04:00', () => {
  const r = restBreaks({ start: '09:00', end: '17:00', nextStart: '06:00' });
  assert.equal(r.breakDue, 20); assert.equal(r.earliestNextMins % 1440, 240); assert.equal(r.restOk, true);
  const y = restBreaks({ start: '09:00', end: '14:00', young: true, nextStart: '01:00' });
  assert.equal(y.breakDue, 30); assert.equal(y.restOk, false);
});

// ---------- Helpers ----------
test('parseNum accepts what people type', () => {
  assert.equal(parseNum('£1,250'), 1250); assert.equal(parseNum('7,5'), 7.5); assert.equal(parseNum(''), null); assert.equal(parseNum('abc'), null);
});
test('money and addMonths', () => {
  assert.equal(money(22530), '£22,530.00'); assert.equal(addMonths('2027-01-31', 1), '2027-02-28');
});

test('staff rota: hours after breaks, 11-hour rest, 24-hour weekly rest and 48-hour flags', () => {
  const E = { s: '', e: '' };
  // 09:00–17:30 = 8.5h span, minus 30-min break (over 6h) = 8h. Close (22:00) then open (07:00) = 9h rest.
  const a = personWeek([{ s: '09:00', e: '17:30' }, { s: '14:00', e: '22:00' }, { s: '07:00', e: '15:00' }, E, E, E, E], 30);
  assert.equal(a.total, 8 + 7.5 + 7.5);
  assert.equal(a.flags.length, 1);
  assert.match(a.flags[0], /Only 9h rest between Tue and Wed/);
  // A 5-hour shift gets no break deducted.
  assert.equal(personWeek([{ s: '10:00', e: '15:00' }, E, E, E, E, E, E], 30).total, 5);
  // Overnight shift: 22:00–06:00 = 8h span, 7.5h after break.
  assert.equal(personWeek([E, E, E, E, { s: '22:00', e: '06:00' }, E, E], 30).total, 7.5);
  // Seven 10-hour days (09:00–19:30 less 30 mins): 70h, no 24h break, over 48.
  const b = personWeek(Array(7).fill({ s: '09:00', e: '19:30' }), 30);
  assert.equal(b.total, 70);
  assert.ok(b.flags.some((f) => /No 24-hour break/.test(f)));
  assert.ok(b.flags.some((f) => /Over 48 hours/.test(f)));
  // Missing finish time is reported, not counted.
  assert.equal(personWeek([{ s: '09:00', e: '' }, E, E, E, E, E, E], 30).bad, true);
});
