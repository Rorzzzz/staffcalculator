// Hand-worked tests for the sponsor licence and right to work calculators. Expected dates were counted on a
// calendar from the Home Office rules (glossary: working day = not Sat, Sun or UK bank holiday), not from the code.
// Bank holidays used: E&W 25 & 28 Dec 2026, 1 Jan 2027; Scotland adds 30 Nov 2026 and 4 Jan 2027 (for 2 Jan).
import test from 'node:test';
import assert from 'node:assert/strict';
import { sponsorDeadline, unpaidAbsence, skilledWorkerSalary, rightToWorkDates, nthWorkingDay } from './sponsor.js';

test('sponsor deadline: worker change = 10 working days after', () => {
  assert.equal(sponsorDeadline({ event: 'worker', date: '2026-12-07' }).reportBy, '2026-12-21');
  // Over Christmas: skips 25 & 28 Dec and 1 Jan
  assert.equal(sponsorDeadline({ event: 'worker', date: '2026-12-18' }).reportBy, '2027-01-06');
  // Scotland also skips Mon 4 Jan 2027 (substitute for 2 Jan)
  assert.equal(sponsorDeadline({ event: 'worker', date: '2026-12-18', region: 'scotland' }).reportBy, '2027-01-07');
});

test('sponsor deadline: organisation change = 20 working days; St Andrew’s Day in Scotland', () => {
  assert.equal(sponsorDeadline({ event: 'org', date: '2026-11-02' }).reportBy, '2026-11-30');
  assert.equal(sponsorDeadline({ event: 'org', date: '2026-11-02', region: 'scotland' }).reportBy, '2026-12-01');
});

test('sponsor deadline: unauthorised absence – 10 working days after the 10th day', () => {
  const r = sponsorDeadline({ event: 'absence', date: '2026-12-07' });
  assert.equal(r.tenthDay, '2026-12-18');
  assert.equal(r.reportableFrom, '2026-12-21');
  assert.equal(r.reportBy, '2027-01-06');
  // Starting on a Saturday: the first working day of absence is Monday
  assert.equal(nthWorkingDay('2026-12-05', 10), '2026-12-18');
});

test('sponsor deadline: worker not started – 28 days, then 10 working days', () => {
  const r = sponsorDeadline({ event: 'nostart', date: '2026-09-01' });
  assert.equal(r.periodEnds, '2026-09-29');
  assert.equal(r.reportBy, '2026-10-13');
});

test('unpaid absence: limit is 4 × normal working days a week', () => {
  assert.equal(unpaidAbsence({ daysPerWeek: 5, daysTaken: 10 }).limit, 20);
  const three = unpaidAbsence({ daysPerWeek: 3, daysTaken: 13 });
  assert.equal(three.limit, 12); assert.equal(three.over, true);
  const atLimit = unpaidAbsence({ daysPerWeek: 3, daysTaken: 12 });
  assert.equal(atLimit.over, false); assert.equal(atLimit.left, 0);
});

test('unpaid absence: periods in the calendar year, permissible absences left out', () => {
  const r = unpaidAbsence({
    year: 2026, workDays: [1, 2, 3, 4, 5],
    periods: [
      { start: '2026-08-01', end: '2026-08-14', type: 'unpaid' },   // 10 weekdays
      { start: '2026-11-02', end: '2026-11-06', type: 'sick' },     // 5, permissible
      { start: '2026-11-16', end: '2026-11-20', type: 'unpaid' },   // 5
      { start: '2026-12-21', end: '2027-01-08', type: 'reduced' },  // 2026 part: 21–24, 29–31 = 7 (25, 28 Dec bank holidays)
    ],
  });
  assert.equal(r.counted, 22);
  assert.equal(r.excluded, 5);
  assert.equal(r.over, true);
  assert.equal(r.overDate, '2026-12-30');      // the 21st counted day
  assert.equal(r.reportBy, '2027-01-14');      // 10 working days after 30 Dec, skipping 1 Jan
});

test('skilled worker salary: standard option', () => {
  const r = skilledWorkerSalary({ salary: 42000, hours: 37.5, goingRate: 40000 });
  assert.equal(r.general, 41700); assert.equal(r.meets, true);
});

test('skilled worker salary: over 48 hours – Home Office worked example', () => {
  // £15 an hour × 60 hours: only 48 hours count for the general threshold = £37,440 (SW 14.3 example)
  const r = skilledWorkerSalary({ salary: 15 * 60 * 52, hours: 60, goingRate: 30000 });
  assert.equal(r.salaryForGeneral, 37440);
  assert.equal(r.meetsGeneral, false);
  assert.equal(r.goingNeeded, 48000);           // 30,000 × 60 ÷ 37.5, full hours count
  assert.equal(r.meetsGoing, false);
  assert.equal(r.needed, 52125);                // 41,700 × 60 ÷ 48
});

test('skilled worker salary: part time pro-rates the going rate, not the general threshold', () => {
  const r = skilledWorkerSalary({ salary: 40000, hours: 30, goingRate: 45000 });
  assert.equal(r.goingNeeded, 36000);
  assert.equal(r.meetsGoing, true);
  assert.equal(r.meetsGeneral, false);
  assert.equal(r.shortfall, 1700);
});

test('skilled worker salary: new entrant 70%, legacy and health/education', () => {
  const ne = skilledWorkerSalary({ salary: 35000, hours: 37.5, goingRate: 50000, option: 'newEntrant' });
  assert.equal(ne.goingNeeded, 35000); assert.equal(ne.general, 33400); assert.equal(ne.meets, true);
  const leg = skilledWorkerSalary({ salary: 31300, hours: 37.5, goingRate: 30000, legacy: true });
  assert.equal(leg.general, 31300); assert.equal(leg.meets, true);
  const he = skilledWorkerSalary({ salary: 31049, hours: 30, goingRate: 31049, option: 'healthEducation' });
  assert.equal(he.goingNeeded, 31049); assert.equal(he.general, 25000); assert.equal(he.meets, true);
});

test('right to work: follow-up dates', () => {
  assert.equal(rightToWorkDates({ status: 'unlimited' }).none, true);
  const l = rightToWorkDates({ status: 'limited', expiry: '2027-03-31', pending: true });
  assert.equal(l.checkBy, '2027-03-31');
  assert.equal(l.graceEnds, '2027-04-28');
  assert.deepEqual(l.reminders, ['2026-12-31', '2027-02-28']);
  const p = rightToWorkDates({ status: 'pvn', pvnDate: '2026-07-15' });
  assert.equal(p.excuseEnds, '2027-01-15');
  assert.equal(p.checkBy, '2027-01-14');
});

import { rtwTrackerRow } from './sponsor.js';
test('right to work tracker rows', () => {
  const t = '2026-12-17';
  assert.equal(rtwTrackerRow({ status: 'limited', date: '2027-01-10', today: t }).urgency, 'soon');      // 24 days
  assert.equal(rtwTrackerRow({ status: 'limited', date: '2027-03-01', today: t }).urgency, 'upcoming');  // 74 days
  assert.equal(rtwTrackerRow({ status: 'limited', date: '2026-12-01', today: t }).urgency, 'overdue');
  assert.equal(rtwTrackerRow({ status: 'limited', date: '2027-06-30', today: t }).urgency, 'ok');
  const p = rtwTrackerRow({ status: 'pvn', date: '2026-07-15', today: t });
  assert.equal(p.due, '2027-01-14'); assert.equal(p.days, 28);
  assert.equal(rtwTrackerRow({ status: 'left', date: '2026-03-31' }).keepUntil, '2028-03-31');
  assert.equal(rtwTrackerRow({ status: 'unlimited' }).kind, 'none');
});
