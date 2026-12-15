// Tests for the calculators added 15 Dec 2026, against GOV.UK figures and worked examples. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unpaidParental, carersLeave, carersNoticeDays, neonatal, bereavement, kitDays, juryPay, termTime, compressedHours } from './leave2.js';
import { unfairDismissal, pilon, statutoryNoticeWeeks, guaranteePay, backdatedPay, fte, staffTurnover, absenceRate, genderPayGap, quarterSizes, parsePeople } from './hr.js';
import { redundancy } from './pay.js';

// ---------- Leave ----------
test('GOV.UK: parental leave – 10 weeks used with a previous employer leaves 8', () => {
  assert.equal(unpaidParental({ daysPerWeek: 3, usedWeeks: 10 }).remaining, 8);
});
test('GOV.UK: parental leave week = 3 days for a 3-day worker; irregular = days a year ÷ 52', () => {
  assert.equal(unpaidParental({ daysPerWeek: 3 }).weekDays, 3);
  assert.equal(unpaidParental({ daysPerYear: 156 }).weekDays, 3);
});
test('Parental leave: max 4 weeks a year per child; ends at 18th birthday; 21 days notice', () => {
  const r = unpaidParental({ daysPerWeek: 5, takenThisYear: 1, childDob: '2019-05-01', start: '2027-03-01', today: '2026-12-15' });
  assert.equal(r.canTakeNow, 3); assert.equal(r.turns18, '2037-05-01'); assert.equal(r.noticeBy, '2027-02-08');
  assert.equal(unpaidParental({ daysPerWeek: 5, childDob: '2008-01-01', today: '2026-12-15' }).canTakeNow, 0);
});
test('GOV.UK: carer’s leave notice – 3 days for a day, 4 days for 2 days', () => {
  assert.equal(carersNoticeDays(0.5), 3); assert.equal(carersNoticeDays(1), 3); assert.equal(carersNoticeDays(2), 4); assert.equal(carersNoticeDays(2.5), 5);
});
test('GOV.UK: carer’s leave – 3 days for a 3-day worker; irregular = hours ÷ 52 or weeks employed', () => {
  assert.equal(carersLeave({ daysPerWeek: 3 }).days, 3);
  assert.equal(carersLeave({ irregular: true, hours12m: 1040 }).hours, 20);
  assert.equal(carersLeave({ irregular: true, hours12m: 520, weeksEmployed: 26 }).hours, 20);
});
test('GOV.UK: neonatal care – 56 days = 8 weeks; 1 week per 7 full days, max 12', () => {
  assert.equal(neonatal({ daysInCare: 56 }).weeks, 8);
  assert.equal(neonatal({ daysInCare: 6 }).qualifiesLeave, false);
  assert.equal(neonatal({ daysInCare: 200 }).weeks, 12);
});
test('Neonatal care pay: lower of £194.32 or 90%; nothing under £129 or without 26 weeks', () => {
  assert.equal(neonatal({ daysInCare: 23, awe: 400, date: '2026-12-15' }).pay.total, 582.96);
  assert.equal(neonatal({ daysInCare: 56, awe: 180, date: '2026-12-15' }).pay.weekly, 162);
  assert.equal(neonatal({ daysInCare: 14, awe: 120, date: '2026-12-15' }).pay.qualifies, false);
  assert.equal(neonatal({ daysInCare: 14, awe: 500, serviceOk: false, date: '2026-12-15' }).pay.qualifies, false);
  assert.equal(neonatal({ daysInCare: 14, birth: '2026-11-02' }).deadline, '2028-02-21');
});
test('Parental bereavement pay: 2 × £194.32 = £388.64; 90% below the rate; 56-week deadline', () => {
  assert.equal(bereavement({ awe: 600, weeks: 2, date: '2026-12-15' }).pay.total, 388.64);
  assert.equal(bereavement({ awe: 180, weeks: 2, date: '2026-12-15' }).pay.total, 324);
  assert.equal(bereavement({ weeks: 2, death: '2026-12-01' }).deadline, '2027-12-28');
});
test('KIT days: 10 for maternity, 20 SPLIT days; offset against statutory pay', () => {
  assert.equal(kitDays({ days: 12, dayPay: 100 }).over, 2);
  assert.equal(kitDays({ days: 12, dayPay: 100, leave: 'shared' }).over, 0);
  assert.equal(kitDays({ days: 4, dayPay: 150, method: 'offset', statPayWeekly: 194.32, kitDaysThatWeek: 2 }).extra, 211.36);
});
test('GOV.UK jury service limits: £64.95/£32.47 first 10 days, £129.91 from day 11', () => {
  assert.equal(juryPay({ days: 10, hoursAtCourt: 7, lostPerDay: 120, date: '2026-12-15' }).claim, 649.5);
  assert.equal(juryPay({ days: 15, hoursAtCourt: 7, lostPerDay: 150, date: '2026-12-15' }).claim, 1299.05);
  assert.equal(juryPay({ days: 2, hoursAtCourt: 3, lostPerDay: 100, date: '2026-12-15' }).claim, 64.94);
  assert.equal(juryPay({ days: 10, hoursAtCourt: 7, lostPerDay: 120, employerPays: 80, date: '2026-12-15' }).claim, 400);
  assert.equal(juryPay({ days: 2, hoursAtCourt: 11, lostPerDay: 0, date: '2026-12-15' }).food, 24.34);
});
test('Term time: 12.07% holiday for 39 weeks = 4.71 weeks; pro rata salary', () => {
  const r = termTime({ weeksWorked: 39, hoursPerWeek: 32.5, ftHours: 37, ftSalary: 26000 });
  assert.equal(r.statWeeks, 4.71); assert.equal(r.salary.annual, 19143.13);
  assert.equal(termTime({ weeksWorked: 39, hoursPerWeek: 30, holidayWeeks: 4 }).belowStat, true);
});
test('Compressed hours: 37.5h over 4 days = 9.38h a day, 210h holiday (22.4 days)', () => {
  const r = compressedHours({ weeklyHours: 37.5, days: 4 });
  assert.equal(r.dayHours, 9.38); assert.equal(r.statHours, 210); assert.equal(r.statDays, 22.4);
  assert.equal(compressedHours({ weeklyHours: 37.5, days: 9, fortnight: true }).dayHours, 8.33);
});

// ---------- Leaving a job ----------
test('Unfair dismissal basic award uses the redundancy scale (but no 2-year minimum)', () => {
  for (const [age, years, pay] of [[45, 10, 600], [30, 8, 900], [61, 25, 500]]) {
    assert.equal(unfairDismissal({ age, years, weeklyGross: pay, dismissalDate: '2026-12-01' }).basic, redundancy({ age, years, weeklyPay: pay, date: '2026-12-01' }).pay);
  }
  assert.equal(unfairDismissal({ age: 30, years: 1, weeklyGross: 500, dismissalDate: '2026-12-01' }).basic, 500);
});
test('Compensatory award: capped at 52 weeks’ gross pay before 2027, uncapped from 1 January 2027', () => {
  const a = { age: 35, years: 3, weeklyGross: 1500, weeklyNet: 1050, weeksLost: 80 };
  assert.equal(unfairDismissal({ ...a, dismissalDate: '2026-11-01' }).comp, 78000);
  assert.equal(unfairDismissal({ ...a, dismissalDate: '2027-02-01' }).comp, 84000);
  assert.equal(unfairDismissal({ ...a, weeklyGross: 3000, weeklyNet: 2000, dismissalDate: '2026-11-01' }).comp, 123543);
});
test('Compensatory award adjustments: mitigation, Polkey, Acas, then fault', () => {
  const r = unfairDismissal({ age: 52, years: 12, weeklyGross: 900, weeklyNet: 680, weeksLost: 40, newEarnings: 3000, polkey: 0.25, acas: 0.1, dismissalDate: '2026-11-01' });
  assert.equal(r.basic, 13142.5); assert.equal(r.comp, 19965);
});
test('GOV.UK statutory notice: 1 week to 2 years, then 1 week a year to 12', () => {
  assert.equal(statutoryNoticeWeeks(1), 1); assert.equal(statutoryNoticeWeeks(5), 5); assert.equal(statutoryNoticeWeeks(20), 12);
});
test('PILON and HMRC PENP formula (BP × D ÷ P − T); £30,000 for the rest', () => {
  assert.equal(pilon({ basicPay: 600, noticeWeeks: 4 }).amount, 2400);
  assert.equal(pilon({ basicPay: 2500, period: 'month', noticeMonths: 3, workedMonths: 1 }).amount, 5000);
  assert.equal(pilon({ bp: 2500, p: 30, d: 61 }).penp, 5083.33);
  const s = pilon({ bp: 3000, p: 31, d: 61, severance: 40000, statutoryRedundancy: 6000 });
  assert.equal(s.taxFree, 30000); assert.equal(s.taxableOver30k, 10096.77);
});
test('GOV.UK guarantee pay: £41 a day, 5 days = £205; part-time proportional', () => {
  assert.equal(guaranteePay({ dayPay: 96, worklessDays: 5, date: '2026-12-15' }).total, 205);
  assert.equal(guaranteePay({ dayPay: 36, worklessDays: 5, date: '2026-12-15' }).total, 180);
  assert.equal(guaranteePay({ dayPay: 96, worklessDays: 4, daysPerWeek: 3, date: '2026-12-15' }).total, 123);
});
test('Backdated pay: annual, daily and hourly with overtime', () => {
  assert.equal(backdatedPay({ oldPay: 30000, risePercent: 4, months: 3 }).arrears, 300);
  assert.equal(backdatedPay({ oldPay: 28000, newPay: 29400, days: 45 }).arrears, 172.6);
  assert.equal(backdatedPay({ mode: 'hourly', oldPay: 12.21, newPay: 12.71, hours: 300, overtimeHours: 20, overtimeMultiplier: 1.5 }).arrears, 165);
});

// ---------- HR measures ----------
test('FTE: 22.5 of 37.5 = 0.6; team total', () => {
  assert.equal(fte({ hours: 22.5, ftHours: 37.5 }).fte, 0.6);
  assert.equal(fte({ ftHours: 37.5, list: [37.5, 37.5, 30, 22.5, 16, 7.5] }).fte, 4.03);
});
test('Staff turnover: 12 ÷ 100 = 12%; annualised for 6 months', () => {
  assert.equal(staffTurnover({ leavers: 12, start: 95, end: 105 }).rate, 12);
  const r = staffTurnover({ leavers: 5, start: 40, end: 44, months: 6, stayedYear: 34, headcountYearAgo: 40 });
  assert.equal(r.annualised, 23.8); assert.equal(r.stability, 85);
});
test('Absence rate: 340 ÷ 11,500 = 2.96%; cost with on-costs', () => {
  const r = absenceRate({ daysLost: 340, staff: 50, workingDays: 230, dailyPay: 120, onCosts: 0.2 });
  assert.equal(r.rate, 2.96); assert.equal(r.cost, 48960);
});
test('GOV.UK gender pay gap: quarter sizes for 4,445 employees (1,112 / 1,111 / 1,111 / 1,111)', () => {
  assert.deepEqual(quarterSizes(4445), [1112, 1111, 1111, 1111]);
  assert.deepEqual(quarterSizes(6), [2, 1, 2, 1]);
  assert.deepEqual(quarterSizes(7), [2, 2, 2, 1]);
});
test('GOV.UK gender pay gap tie rule: 36 women and 4 men on the same pay split 9:1 and 27:3', () => {
  // 10 of the tied group fall in the lower quarter and the rest above it – each part keeps the 9:1 mix (GOV.UK Acme example).
  const people = [];
  for (let i = 0; i < 10; i++) people.push({ sex: 'F', hourly: 10 });      // lower quarter, below the tie
  for (let i = 0; i < 36; i++) people.push({ sex: 'F', hourly: 12 });
  for (let i = 0; i < 4; i++) people.push({ sex: 'M', hourly: 12 });        // tied group of 40
  for (let i = 0; i < 30; i++) people.push({ sex: 'M', hourly: 20 });       // upper middle + upper
  const r = genderPayGap({ people });
  assert.equal(r.quarters[0].size, 20); assert.equal(r.quarters[0].womenPct, 95);   // 10 + 9 women, 1 man
  assert.equal(r.quarters[1].womenPct, 90);                                          // 27 women, 3 men of 30
});
test('Gender pay gap: mean and median from summary figures and a list', () => {
  const s = genderPayGap({ menMean: 18.4, womenMean: 16.1, menMedian: 16.8, womenMedian: 15.2 });
  assert.equal(s.meanGap, 12.5); assert.equal(s.medianGap, 9.5);
  const { people, bad } = parsePeople('M, 15.20\nM 20 500\nF, 14\nnonsense\nF 12 300');
  assert.equal(people.length, 4); assert.deepEqual(bad, [4]);
});
