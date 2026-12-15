// NHS (Agenda for Change 2026/27, England) and teacher (STPCD 2026) tests against the published tables.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nhsPay, nhsLeave, hcas, teacherPay, teacherResignation } from './sector.js';
import { rateOn } from '../../data/rates.js';

const D = '2026-12-15';

test('NHS HCAS matches the NHS Employers 2026/27 tables', () => {
  const r = rateOn('nhs', D);
  // Inner: band 5 entry £38,488; band 2 (minimum) £31,066; band 9 top (maximum) £138,529
  assert.equal(32073 + hcas(32073, 'inner', r), 38488);
  assert.equal(25272 + hcas(25272, 'inner', r), 31066);
  assert.equal(129783 + hcas(129783, 'inner', r), 138529);
  // Outer: band 6 top £54,254; fringe: band 2 £26,618, band 7 top £58,785
  assert.equal(48117 + hcas(48117, 'outer', r), 54254);
  assert.equal(25272 + hcas(25272, 'fringe', r), 26618);
  assert.equal(56515 + hcas(56515, 'fringe', r), 58785);
});

test('NHS take-home and pension tiers', () => {
  const a = nhsPay({ band: '5', date: D });
  assert.equal(a.gross, 32073);
  assert.equal(a.pensionRate, 0.083);
  assert.equal(a.monthly, 2040.25);
  assert.equal(nhsPay({ band: '5', step: 2, date: D }).pensionRate, 0.098);
  assert.equal(nhsPay({ band: '7', step: 2, date: D }).pensionRate, 0.107);
  assert.equal(nhsPay({ band: '3', step: 1, date: D }).pensionRate, 0.065);
});

test('NHS part-time, unsocial hours and overtime', () => {
  const p = nhsPay({ band: '5', hours: 30, extraHours: 10, date: D });
  assert.equal(p.basic, 25658.4); // 32,073 × 30/37.5
  assert.equal(p.otHours, 2.5); // 7.5 plain, 2.5 at time and a half
  const b8 = nhsPay({ band: '8a', extraHours: 5, date: D });
  assert.equal(b8.otEligible, false);
  const u = nhsPay({ band: '2', unsocialSat: 1, date: D });
  assert.equal(u.unsocial, Math.round(12.92 * 0.41 * (365 / 7) * 100) / 100);
});

test('NHS annual leave', () => {
  assert.equal(nhsLeave({ years: 0 }).totalHours, 262.5);
  assert.equal(nhsLeave({ years: 5 }).totalHours, 277.5);
  assert.equal(nhsLeave({ years: 10 }).totalHours, 307.5);
  assert.equal(nhsLeave({ years: 6, hours: 22.5 }).totalHours, 166.5);
  assert.equal(nhsLeave({ years: 0, wales: true }).baseDays, 28);
  assert.equal(nhsLeave({ years: 0, shift: 11.5 }).totalDays, 22.8);
  assert.equal(nhsLeave({ years: 0, yearStart: '2026-04-01', from: '2026-10-01' }).totalHours, 130.89);
});

test('teacher pay', () => {
  const m1 = teacherPay({ point: 'M1', date: D });
  assert.equal(m1.gross, 34069);
  assert.equal(m1.pensionRate, 0.074);
  assert.equal(m1.monthly, 2169.4);
  assert.equal(m1.dayRate, 174.71);
  assert.equal(teacherPay({ point: 'M1', area: 3, date: D }).gross, 41729);
  assert.equal(teacherPay({ range: 'upper', point: 'U3', area: 3, date: D }).gross, 64684);
  assert.equal(teacherPay({ point: 'M3', fte: 0.6, date: D }).gross, 23040);
  assert.equal(teacherPay({ point: 'M6', payDate: '2027-09-01', date: D }).gross, 48349);
  assert.equal(teacherPay({ point: 'M6', tlr: 3651, date: D }).pensionRate, 0.099);
});

test('teacher resignation dates', () => {
  const a = teacherResignation({ date: '2026-12-15' });
  assert.equal(a.next.deadline, '2027-02-28');
  assert.equal(a.next.leave, '2027-04-30');
  assert.equal(teacherResignation({ date: '2027-11-01' }).next.deadline, '2028-02-29');
  assert.equal(teacherResignation({ date: '2026-10-31' }).next.leave, '2026-12-31');
  const h = teacherResignation({ date: '2027-03-01', role: 'head' });
  assert.equal(h.next.deadline, '2027-04-30');
  assert.equal(h.next.leave, '2027-08-31');
});
