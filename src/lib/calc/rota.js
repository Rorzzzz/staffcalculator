// Weekly rota checks against the GOV.UK rest and 48-hour rules (used by the staff rota template).
import { WORKING_TIME } from '../../data/rates.js';
import { parseTime, hm } from './format.js';
import { shiftMinutes } from './time.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAILY_REST = WORKING_TIME.dailyRestHours;
const WEEKLY_MAX = WORKING_TIME.weeklyMax;
const BREAK_AFTER = WORKING_TIME.breakAfterHours * 60;

/** Work out hours and rule flags for one person's week. breakMins applies to shifts over 6 hours. */
export function personWeek(cells, breakMins) {
  const shifts = [];
  let bad = false;
  cells.forEach((c, i) => {
    if (!c.s && !c.e) return;
    const r = shiftMinutes(c.s, c.e, 0);
    if (r.status !== 'ok') { bad = true; return; }
    const brk = r.span > BREAK_AFTER ? breakMins : 0;
    const start = i * 1440 + parseTime(c.s);
    shifts.push({ day: i, start, end: start + r.span, worked: Math.max(0, r.span - brk) });
  });
  const flags = [];
  for (let k = 1; k < shifts.length; k++) {
    const gap = shifts[k].start - shifts[k - 1].end;
    if (gap < 0) flags.push(`${DAYS[shifts[k - 1].day]} and ${DAYS[shifts[k].day]} shifts overlap`);
    else if (gap < DAILY_REST * 60) flags.push(`Only ${hm(gap / 60)} rest between ${DAYS[shifts[k - 1].day]} and ${DAYS[shifts[k].day]} (${DAILY_REST}h needed)`);
  }
  if (shifts.length) {
    const gaps = [shifts[0].start];
    for (let k = 1; k < shifts.length; k++) gaps.push(shifts[k].start - shifts[k - 1].end);
    gaps.push(7 * 1440 - shifts[shifts.length - 1].end);
    if (Math.max(...gaps) < WORKING_TIME.weeklyRestHours * 60) flags.push('No 24-hour break this week (allowed only if they get 48 hours off across the fortnight)');
  }
  const total = shifts.reduce((a, x) => a + x.worked, 0) / 60;
  if (total > WEEKLY_MAX) flags.push(`Over ${WEEKLY_MAX} hours this week – fine only if the 17-week average stays at ${WEEKLY_MAX} or less, or they’ve opted out`);
  return { total, shifts: shifts.length, flags, bad };
}

