// Leaving a job, pay disputes and HR measures (added 15 Dec 2026): unfair dismissal compensation, payment in lieu of
// notice (PENP), statutory guarantee pay, backdated pay, full-time equivalent, staff turnover, absence rate, gender pay gap.
import { rateOn, beforeRates } from '../../data/rates.js';
import { round } from './format.js';

const needs = (missing) => ({ status: 'needs-input', missing });
const pos = (x) => typeof x === 'number' && x > 0;
const nonneg = (x) => typeof x === 'number' && x >= 0;

/** Weeks of pay per complete year of service by age in that year (same scale as statutory redundancy). */
export function basicAwardWeeks({ age, years }) {
  // Count back from the most recent year: years at age 41+ = 1.5, 22–40 = 1, under 22 = 0.5. Max 20 years.
  let weeks = 0;
  const n = Math.min(20, Math.floor(years));
  for (let i = 0; i < n; i++) {
    const a = age - 1 - i; // age during that year of service
    weeks += a >= 41 ? 1.5 : a >= 22 ? 1 : 0.5;
  }
  return { weeks, yearsCounted: n };
}

/**
 * Unfair dismissal compensation estimate: basic award + compensatory award.
 * Basic award: redundancy scale × gross weekly pay (capped), less any statutory/redundancy pay already received for the
 * same dismissal and any reduction for the employee's conduct.
 * Compensatory award: financial loss (lost net pay, pension, expenses) less earnings from a new job, then Polkey
 * reduction, Acas Code adjustment (±25%), contributory fault, then the cap (lower of 52 weeks' gross pay or the
 * statutory cap) for dismissals before 1 January 2027; uncapped from that date.
 */
export function unfairDismissal({ age, years, weeklyGross, weeklyNet = null, weeksLost = 0, newEarnings = 0, pensionLoss = 0, otherLoss = 0,
  polkey = 0, acas = 0, contributory = 0, basicReduction = 0, redundancyPaid = 0, dismissalDate = null, region = 'gb' }) {
  if (!(age >= 16 && age <= 100)) return needs('age');
  if (!nonneg(years)) return needs('years');
  if (!pos(weeklyGross)) return needs('weeklyGross');
  const key = region === 'ni' ? 'tribunalNI' : 'tribunal';
  const r = rateOn(key, dismissalDate), before = beforeRates(key, dismissalDate);
  const week = Math.min(weeklyGross, r.weekCap);
  const { weeks, yearsCounted } = basicAwardWeeks({ age, years });
  let basic = weeks * week;
  basic = basic * (1 - (basicReduction || 0));
  const basicAfter = Math.max(0, basic - (redundancyPaid || 0));
  const net = pos(weeklyNet) ? weeklyNet : null;
  const loss = (net || 0) * (weeksLost || 0) + (pensionLoss || 0) + (otherLoss || 0);
  const afterMitigation = Math.max(0, loss - (newEarnings || 0));
  const afterPolkey = afterMitigation * (1 - (polkey || 0));
  const afterAcas = afterPolkey * (1 + (acas || 0));
  const afterFault = afterAcas * (1 - (contributory || 0));
  let cap = null;
  if (r.compCap != null) cap = r.compWeeks ? Math.min(r.compCap, r.compWeeks * weeklyGross) : r.compCap; // NI: fixed cap only
  const comp = cap != null ? Math.min(afterFault, cap) : afterFault;
  return {
    status: 'ok', week: round(week, 2), weekCapped: weeklyGross > r.weekCap, basicWeeks: weeks, yearsCounted,
    basic: round(basicAfter, 2), loss: round(loss, 2), afterMitigation: round(afterMitigation, 2), afterPolkey: round(afterPolkey, 2),
    afterAcas: round(afterAcas, 2), afterFault: round(afterFault, 2), cap: cap == null ? null : round(cap, 2), capped: cap != null && afterFault > cap,
    comp: round(comp, 2), total: round(basicAfter + comp, 2), uncapped: r.compCap == null, rate: r, region, before,
  };
}

/** Statutory minimum notice from the employer: 1 week if employed 1 month to 2 years, then 1 week per complete year, max 12. */
export function statutoryNoticeWeeks(years, months = null) {
  if (months != null && months < 1 && years < 1) return 0;
  if (years < 2) return 1;
  return Math.min(12, Math.floor(years));
}

/**
 * Payment in lieu of notice. Basic: weekly or monthly basic pay × notice not worked.
 * Advanced (HMRC PENP, s402D ITEPA): PENP = (BP × D ÷ P) − T. BP = basic pay in the last pay period before notice,
 * P = days in that pay period, D = days of notice not worked, T = any part already taxed as earnings (e.g. a contractual
 * PILON). PENP is taxed as earnings in full; only the rest of a termination payment can use the £30,000 exemption.
 */
export function pilon({ basicPay, period = 'week', noticeWeeks = null, noticeMonths = null, workedWeeks = 0, workedMonths = 0,
  bp = null, p = null, d = null, t = 0, severance = 0, statutoryRedundancy = 0 }) {
  let amount = null, penp = null;
  if (pos(bp) && pos(p) && nonneg(d)) {
    penp = Math.max(0, (bp * d) / p - (t || 0));
    amount = penp;
  } else {
    if (!pos(basicPay)) return needs('basicPay');
    if (period === 'month') {
      if (!pos(noticeMonths)) return needs('noticeMonths');
      amount = basicPay * Math.max(0, noticeMonths - (workedMonths || 0));
    } else {
      if (!pos(noticeWeeks)) return needs('noticeWeeks');
      amount = basicPay * Math.max(0, noticeWeeks - (workedWeeks || 0));
    }
    penp = amount;
  }
  // Other termination payments: PENP comes out of non-contractual severance first; the rest of severance + statutory
  // redundancy pay share the £30,000 exemption.
  const sev = severance || 0;
  const penpFromSeverance = Math.min(penp, sev);
  const restOfSeverance = Math.max(0, sev - penpFromSeverance);
  const exemptPool = restOfSeverance + (statutoryRedundancy || 0);
  const taxFree = Math.min(30000, exemptPool);
  return { status: 'ok', amount: round(amount, 2), penp: round(penp, 2), taxableEarnings: round(penp, 2), exemptPool: round(exemptPool, 2), taxFree: round(taxFree, 2), taxableOver30k: round(Math.max(0, exemptPool - 30000), 2) };
}

/**
 * Statutory guarantee pay for workless days (lay-off or short-time): the lower of a day's normal pay or the daily
 * limit, for up to 5 days in any 3 months — fewer if they normally work fewer days a week. Needs 1 month's service.
 */
export function guaranteePay({ dayPay = null, hoursPerDay = null, hourlyRate = null, worklessDays, daysPerWeek = 5, usedDays = 0, date = null, region = 'gb' }) {
  const key = region === 'ni' ? 'tribunalNI' : 'tribunal';
  const r = rateOn(key, date), before = beforeRates(key, date);
  const day = pos(dayPay) ? dayPay : pos(hoursPerDay) && pos(hourlyRate) ? hoursPerDay * hourlyRate : null;
  if (!pos(day)) return needs('dayPay');
  if (!nonneg(worklessDays)) return needs('worklessDays');
  const maxDays = Math.min(r.guaranteeDays, Math.max(1, Math.round(daysPerWeek || 5)));
  const daysLeft = Math.max(0, maxDays - (usedDays || 0));
  const paidDays = Math.min(worklessDays, daysLeft);
  const perDay = Math.min(day, r.guaranteeDay);
  return { status: 'ok', perDay: round(perDay, 2), capped: day > r.guaranteeDay, maxDays, paidDays, unpaidDays: worklessDays - paidDays, total: round(perDay * paidDays, 2), rate: r, region, before };
}

/**
 * Backdated pay (arrears): the difference between new and old pay for the period between the effective date and the
 * first payday at the new rate. Annual: (new − old) ÷ 12 × months (or ÷ 365 × days). Hourly: (new − old) × hours
 * worked, plus overtime hours × the difference × the overtime multiplier.
 */
export function backdatedPay({ mode = 'annual', oldPay, newPay = null, risePercent = null, months = null, days = null, hours = null, overtimeHours = 0, overtimeMultiplier = 1.5 }) {
  if (!pos(oldPay)) return needs('oldPay');
  const np = pos(newPay) ? newPay : risePercent != null ? oldPay * (1 + risePercent / 100) : null;
  if (!pos(np)) return needs('newPay');
  const diff = np - oldPay;
  let arrears;
  if (mode === 'hourly') {
    if (!nonneg(hours)) return needs('hours');
    arrears = diff * hours + diff * (overtimeHours || 0) * (overtimeMultiplier || 1);
  } else if (pos(days)) {
    arrears = (diff / 365) * days;
  } else {
    if (!pos(months)) return needs('months');
    arrears = (diff / 12) * months;
  }
  return { status: 'ok', newPay: round(np, 2), diff: round(diff, 2), arrears: round(arrears, 2), risePercent: round((diff / oldPay) * 100, 2) };
}

/** Full-time equivalent: contracted hours ÷ full-time hours. Advanced: a list of hours → total FTE and headcount. */
export function fte({ hours = null, ftHours, list = null }) {
  if (!pos(ftHours)) return needs('ftHours');
  if (Array.isArray(list) && list.length) {
    const vals = list.filter((h) => nonneg(h));
    const total = vals.reduce((a, h) => a + h / ftHours, 0);
    return { status: 'ok', headcount: vals.length, fte: round(total, 2), each: vals.map((h) => round(h / ftHours, 2)), average: vals.length ? round(total / vals.length, 2) : 0 };
  }
  if (!nonneg(hours)) return needs('hours');
  return { status: 'ok', fte: round(hours / ftHours, 4), percent: round((hours / ftHours) * 100, 1) };
}

/**
 * Staff turnover: leavers ÷ average headcount × 100 (average = (start + end) ÷ 2, or the average of monthly figures).
 * Annualised: × 12 ÷ months in the period. Stability: staff with a year's service now ÷ headcount a year ago × 100.
 */
export function staffTurnover({ leavers, start, end = null, monthly = null, months = 12, voluntary = null, firstYearLeavers = null, stayedYear = null, headcountYearAgo = null }) {
  if (!nonneg(leavers)) return needs('leavers');
  let avg;
  if (Array.isArray(monthly) && monthly.length) avg = monthly.reduce((a, b) => a + b, 0) / monthly.length;
  else { if (!pos(start)) return needs('start'); avg = pos(end) || end === 0 ? (start + end) / 2 : start; }
  if (!pos(avg)) return needs('start');
  const rate = (leavers / avg) * 100;
  const annual = months > 0 ? (rate * 12) / months : rate;
  return {
    status: 'ok', average: round(avg, 1), rate: round(rate, 1), annualised: round(annual, 1), months,
    voluntaryRate: nonneg(voluntary) ? round((voluntary / avg) * 100, 1) : null,
    involuntaryRate: nonneg(voluntary) ? round(((leavers - voluntary) / avg) * 100, 1) : null,
    firstYearShare: nonneg(firstYearLeavers) && leavers > 0 ? round((firstYearLeavers / leavers) * 100, 1) : null,
    stability: pos(headcountYearAgo) && nonneg(stayedYear) ? round((stayedYear / headcountYearAgo) * 100, 1) : null,
  };
}

/**
 * Absence rate (lost time rate): days lost ÷ days available × 100. Days available = staff × working days in the
 * period (or FTE × days). Frequency rate: spells ÷ staff. Cost: days lost × average daily pay × (1 + on-costs).
 */
export function absenceRate({ daysLost, staff, workingDays = null, daysAvailable = null, spells = null, dailyPay = null, onCosts = 0 }) {
  if (!nonneg(daysLost)) return needs('daysLost');
  const avail = pos(daysAvailable) ? daysAvailable : pos(staff) && pos(workingDays) ? staff * workingDays : null;
  if (!pos(avail)) return needs('staff');
  return {
    status: 'ok', available: round(avail, 1), rate: round((daysLost / avail) * 100, 2),
    perEmployee: pos(staff) ? round(daysLost / staff, 1) : null,
    frequency: pos(staff) && nonneg(spells) ? round(spells / staff, 2) : null,
    cost: pos(dailyPay) ? round(daysLost * dailyPay * (1 + (onCosts || 0)), 2) : null,
  };
}

const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
export function median(a) {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
const gap = (m, w) => (m > 0 ? ((m - w) / m) * 100 : null);

/** Quarter sizes for n employees (GOV.UK: leftovers go to lower, then upper middle, then lower middle). Order: lower, lower middle, upper middle, upper. */
export function quarterSizes(n) {
  const q = Math.floor(n / 4), r = n % 4;
  const s = [q, q, q, q];
  if (r >= 1) s[0]++;
  if (r >= 2) s[2]++;
  if (r >= 3) s[1]++;
  return s;
}

/**
 * Gender pay gap (GOV.UK method). people: [{ sex: 'M'|'F', hourly, bonus? }].
 * Quarters: sort by hourly pay, split into 4 (sizes from quarterSizes), and where employees with the same hourly pay
 * straddle a dividing line, share men and women in proportion across the quarters they fall in.
 */
export function genderPayGap({ people = null, menMean = null, womenMean = null, menMedian = null, womenMedian = null }) {
  if (Array.isArray(people) && people.length) {
    const men = people.filter((p) => p.sex === 'M' && nonneg(p.hourly));
    const women = people.filter((p) => p.sex === 'F' && nonneg(p.hourly));
    if (!men.length || !women.length) return { status: 'invalid', reason: 'Add at least one man and one woman.' };
    const mh = men.map((p) => p.hourly), wh = women.map((p) => p.hourly);
    const out = { status: 'ok', mode: 'list', men: men.length, women: women.length,
      meanGap: round(gap(mean(mh), mean(wh)), 1), medianGap: round(gap(median(mh), median(wh)), 1),
      menMean: round(mean(mh), 2), womenMean: round(mean(wh), 2), menMedian: round(median(mh), 2), womenMedian: round(median(wh), 2) };
    // Quarters (ascending: lower first). Group equal hourly pay so ties are shared proportionally.
    const all = [...men, ...women].sort((a, b) => a.hourly - b.hourly);
    const sizes = quarterSizes(all.length);
    const groups = [];
    for (const p of all) { const g = groups[groups.length - 1]; if (g && g.hourly === p.hourly) { g[p.sex]++; g.n++; } else groups.push({ hourly: p.hourly, M: p.sex === 'M' ? 1 : 0, F: p.sex === 'F' ? 1 : 0, n: 1 }); }
    const q = sizes.map((size) => ({ size, M: 0, F: 0, left: size }));
    let qi = 0;
    for (const g of groups) {
      let rem = g.n;
      while (rem > 1e-9 && qi < 4) {
        const take = Math.min(rem, q[qi].left);
        q[qi].M += (g.M / g.n) * take; q[qi].F += (g.F / g.n) * take; q[qi].left -= take; rem -= take;
        if (q[qi].left <= 1e-9) qi++;
      }
    }
    out.quarters = ['Lower', 'Lower middle', 'Upper middle', 'Upper'].map((label, i) => ({ label, size: q[i].size, menPct: q[i].size ? round((q[i].M / q[i].size) * 100, 1) : 0, womenPct: q[i].size ? round((q[i].F / q[i].size) * 100, 1) : 0 }));
    const mb = men.filter((p) => p.bonus > 0).map((p) => p.bonus), wb = women.filter((p) => p.bonus > 0).map((p) => p.bonus);
    if (people.some((p) => p.bonus != null)) {
      out.bonus = { menPct: round((mb.length / men.length) * 100, 1), womenPct: round((wb.length / women.length) * 100, 1),
        meanGap: mb.length && wb.length ? round(gap(mean(mb), mean(wb)), 1) : null, medianGap: mb.length && wb.length ? round(gap(median(mb), median(wb)), 1) : null };
    }
    return out;
  }
  if (!pos(menMean) || !pos(womenMean)) return needs('menMean');
  return { status: 'ok', mode: 'summary', meanGap: round(gap(menMean, womenMean), 1), medianGap: pos(menMedian) && pos(womenMedian) ? round(gap(menMedian, womenMedian), 1) : null, pence: round((womenMean / menMean) * 100, 0) };
}

/** Parse pasted gender pay gap data: one person per line, "M, 15.20" or "F 14.10 500" (sex, hourly pay, optional bonus). */
export function parsePeople(text) {
  const out = [], bad = [];
  String(text || '').split(/\r?\n/).forEach((line, i) => {
    const t = line.trim(); if (!t) return;
    const m = t.match(/^(m|f|male|female|man|woman|men|women)[\s,;\t]+£?([\d.]+)(?:[\s,;\t]+£?([\d.]+))?$/i);
    if (!m) { bad.push(i + 1); return; }
    out.push({ sex: /^m/i.test(m[1]) ? 'M' : 'F', hourly: parseFloat(m[2]), bonus: m[3] != null ? parseFloat(m[3]) : undefined });
  });
  return { people: out, bad };
}
