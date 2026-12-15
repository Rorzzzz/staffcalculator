import test from 'node:test';
import assert from 'node:assert/strict';
import { nhsScotPay } from './sector.js';
import { rateOn } from '../../data/rates.js';

// PCS(AFC)2026/1 Annex B and SPPA Circular 2026/03 Table 2.
test('NHS Scotland 2026/27 rates and take-home', () => {
  const r = rateOn('nhsScotland', '2026-12-15');
  assert.deepEqual(r.bands['5'].annual, [34544, 36911, 43039]);
  assert.equal(r.bands['9'].annual[1], 133044);
  // Published hourly rate = annual ÷ (36 × 52.143)
  for (const b of Object.values(r.bands)) b.annual.forEach((a, i) => assert.ok(Math.abs(a / (36 * 52.143) - b.hourly[i]) < 0.01));
  const x = nhsScotPay({ band: '5', date: '2026-12-15' });
  assert.equal(x.pensionRate, 0.087);
  assert.equal(x.takeHome.year.tax, 3774.19); // (34,544 − 3,005.33 − 12,570): 3,967 @19% + 12,989 @20% + 2,012.67 @21%
  assert.equal(nhsScotPay({ band: '5', hours: 18, date: '2026-12-15' }).pensionRate, 0.064);
  assert.equal(nhsScotPay({ band: '8a', step: 1, date: '2026-12-15' }).pensionRate, 0.116);
});

// Welsh Government Pay Letter AfC(W) 02/2026 Annex 1.
test('NHS Wales 2026/27 rates and take-home', async () => {
  const { nhsWalesPay } = await import('./sector.js');
  const w = rateOn('nhsWales', '2026-12-15');
  assert.deepEqual(w.bands['5'], [32557, 35114, 39631]);
  assert.equal(w.bands['3'][0], 26813); // corrected entry step
  const x = nhsWalesPay({ band: '5', date: '2026-12-15' });
  assert.equal(x.pensionRate, 0.083);
  assert.equal(x.takeHome.year.tax, 3456.95); // (32,557 − 2,702.23 − 12,570) × 20%
});
