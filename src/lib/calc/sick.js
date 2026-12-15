// Statutory Sick Pay and Bradford factor.
import { rateOn } from '../../data/rates.js';
import { round, ceilPenny } from './format.js';

const needs = (missing) => ({ status: 'needs-input', missing });

/**
 * SSP (rules from 6 April 2026): the lower of the weekly rate or 80% of average weekly earnings,
 * paid for each qualifying day off sick from the first full day, for up to 28 weeks.
 * Daily rate = weekly rate ÷ qualifying days in the week.
 */
export function ssp({ awe, qualifyingDays, sickDays, priorWeeksPaid = 0, date = null }) {
  if (!(awe > 0)) return needs('awe');
  if (!(qualifyingDays >= 1 && qualifyingDays <= 7)) return needs('qualifyingDays');
  if (!(sickDays >= 0)) return needs('sickDays');
  const r = rateOn('ssp', date);
  const eighty = round(awe * r.percent, 2);
  const weekly = Math.min(r.weekly, eighty);
  const daily = weekly / qualifyingDays;
  const maxDaysLeft = Math.max(0, (r.maxWeeks - (priorWeeksPaid || 0)) * qualifyingDays);
  const paidDays = Math.min(sickDays, maxDaysLeft);
  return {
    status: 'ok', weekly: round(weekly, 2), eighty, capByRate: r.weekly <= eighty, daily: round(daily, 4),
    paidDays, unpaidDays: sickDays - paidDays, total: ceilPenny(daily * paidDays), // part-week totals rounded up to the penny so SSP is never underpaid
    weeksPaid: round(paidDays / qualifyingDays, 2), maxDaysLeft, rate: r,
  };
}

/** Bradford factor: S² × D (S = separate spells of absence, D = total days absent, usually over 52 weeks). */
export function bradford({ spells, days }) {
  if (!(spells >= 0)) return needs('spells');
  if (!(days >= 0)) return needs('days');
  if (spells === 0 && days > 0) return { status: 'invalid', reason: 'Days off need at least one spell of absence.' };
  if (days < spells) return { status: 'invalid', reason: 'Each spell is at least 1 day, so days must be at least the number of spells.' };
  return { status: 'ok', score: spells * spells * days };
}

/** Example trigger points many employers use (not set in law; each employer sets its own). */
export const BRADFORD_BANDS = [
  { min: 0, label: 'No action', note: 'Below most employers’ first trigger point.' },
  { min: 51, label: 'Informal review', note: 'Often a return-to-work chat or verbal reminder.' },
  { min: 125, label: 'First formal stage', note: 'Often a first written warning under the absence policy.' },
  { min: 400, label: 'Second formal stage', note: 'Often a final written warning.' },
  { min: 650, label: 'Final stage', note: 'Often a hearing that could lead to dismissal.' },
];
export const bradfordBand = (score) => BRADFORD_BANDS.filter((b) => score >= b.min).pop();
