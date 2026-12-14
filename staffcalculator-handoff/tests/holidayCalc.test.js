// Run with: node --test tests/holidayCalc.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateHoliday, formatAmount } from '../src/holidayCalc.js';

const r = (input) => calculateHoliday({ pattern: 'regular', unit: 'days', ...input });

test('GOV.UK-style worked example: 3 days from 1 April = 13 days', () => {
  const out = r({ daysPerWeek: 3, period: 'join', monthIndex: 3 });
  assert.equal(out.value, 13);
  assert.equal(Math.round(out.beforeRounding * 10) / 10, 12.6);
  assert.equal(out.months, 9);
  assert.equal(out.weeksOfWork, 4.2);
  assert.equal(out.fullTimeComparison, 21);
});

test('6 days a week is capped at 28 days', () => {
  const out = r({ daysPerWeek: 6, period: 'full' });
  assert.equal(out.value, 28);
  assert.equal(out.capped, true);
});

test('hours mode: 22.5 hrs over 3 days, full year = 126 hours', () => {
  assert.equal(r({ unit: 'hours', daysPerWeek: 3, hoursPerWeek: 22.5, period: 'full' }).value, 126);
});

test('hours mode applies the 28-day cap for 6-day workers', () => {
  // 48 hrs over 6 days = 8 hrs/day; cap 28 days = 224 hrs
  assert.equal(r({ unit: 'hours', daysPerWeek: 6, hoursPerWeek: 48, period: 'full' }).value, 224);
});

test('leaver at end of June, 3 days: 8½ days; remaining after 5 taken = 3.5', () => {
  const out = r({ daysPerWeek: 3, period: 'leave', monthIndex: 5, alreadyTaken: 5 });
  assert.equal(out.value, 8.5);
  assert.equal(out.remaining, 3.5);
});

test('leaver who took too much shows a negative remaining', () => {
  assert.equal(r({ daysPerWeek: 3, period: 'leave', monthIndex: 5, alreadyTaken: 10 }).remaining, -1.5);
});

test('1 day a week starting 1 December = ½ day', () => {
  assert.equal(r({ daysPerWeek: 1, period: 'join', monthIndex: 11 }).value, 0.5);
});

test('irregular hours: 12.07% of 33 hours = 3.98', () => {
  assert.equal(calculateHoliday({ pattern: 'irregular', irregularHours: 33 }).value, 3.98);
});

test('missing inputs return needs-input, never a number', () => {
  assert.equal(r({ daysPerWeek: 3, period: 'leave' }).status, 'needs-input');
  assert.equal(r({ unit: 'hours', daysPerWeek: 3, period: 'full' }).status, 'needs-input');
  assert.equal(calculateHoliday({ pattern: 'irregular' }).status, 'needs-input');
});

test('formatAmount', () => {
  assert.equal(formatAmount(12.5), '12½');
  assert.equal(formatAmount(0.5), '½');
  assert.equal(formatAmount(6.2), '6.2');
  assert.equal(formatAmount(13), '13');
});
