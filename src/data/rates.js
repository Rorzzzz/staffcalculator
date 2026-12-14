// StaffCalculator – every statutory figure lives here, with its GOV.UK source.
// Each rate has a `from` date (ISO). rateOn(key, date) picks the entry in force on that date,
// so 2027/28 figures switch on automatically once they are added below.
//
// 2027/28 SSP, SMP/SPP/SAP/ShPP and Maternity Allowance are the PROPOSED rates from GOV.UK's
// "Benefit and pension rates 2027 to 2028" (11 Nov 2026), marked proposed: true.
// TO DO (Feb–Mar 2027): confirm them once the up-rating order is made, add the 2027/28 redundancy
// cap and Class 2 rate, then drop the proposed flags.

export const CHECKED = '14 Dec 2026';
export const CHECKED_ISO = '2026-12-14';

export const SRC = {
  holidayEntitlement: { url: 'https://www.gov.uk/holiday-entitlement-rights/entitlement', name: 'Holiday entitlement' },
  calculateLeave: { url: 'https://www.gov.uk/holiday-entitlement-rights/calculate-leave-entitlement', name: 'Calculate leave entitlement' },
  holidayPay: { url: 'https://www.gov.uk/holiday-entitlement-rights/holiday-pay', name: 'Holiday pay' },
  bankHolidays: { url: 'https://www.gov.uk/bank-holidays', name: 'UK bank holidays' },
  sspEmployee: { url: 'https://www.gov.uk/statutory-sick-pay/what-youll-get', name: 'Statutory Sick Pay: what you’ll get' },
  sspEligibility: { url: 'https://www.gov.uk/statutory-sick-pay/eligibility', name: 'Statutory Sick Pay: eligibility' },
  sspEmployer: { url: 'https://www.gov.uk/employers-sick-pay/entitlement', name: 'Statutory Sick Pay: employer guide' },
  smpEmployee: { url: 'https://www.gov.uk/maternity-pay-leave/pay', name: 'Maternity pay' },
  smpEligibility: { url: 'https://www.gov.uk/maternity-pay-leave/eligibility', name: 'Maternity pay and leave: eligibility' },
  maternityLeave: { url: 'https://www.gov.uk/maternity-pay-leave/leave', name: 'Maternity leave' },
  smpEmployer: { url: 'https://www.gov.uk/employers-maternity-pay-leave/entitlement', name: 'Statutory Maternity Pay: employer guide' },
  smpEmployerEligibility: { url: 'https://www.gov.uk/employers-maternity-pay-leave/eligibility-and-proof-of-pregnancy', name: 'SMP: eligibility and proof of pregnancy' },
  paternityPay: { url: 'https://www.gov.uk/paternity-pay-leave/pay', name: 'Paternity pay' },
  paternityLeave: { url: 'https://www.gov.uk/paternity-pay-leave/leave', name: 'Paternity leave' },
  paternityEligibility: { url: 'https://www.gov.uk/paternity-pay-leave/eligibility', name: 'Paternity pay and leave: eligibility' },
  spl: { url: 'https://www.gov.uk/shared-parental-leave-and-pay', name: 'Shared Parental Leave and Pay' },
  splPay: { url: 'https://www.gov.uk/shared-parental-leave-and-pay/what-youll-get', name: 'Shared Parental Pay: what you’ll get' },
  adoptionPay: { url: 'https://www.gov.uk/adoption-pay-leave/pay', name: 'Adoption pay' },
  adoptionLeave: { url: 'https://www.gov.uk/adoption-pay-leave/leave', name: 'Adoption leave' },
  maDmg: { url: 'https://assets.publishing.service.gov.uk/media/6915b60ebc34c86ce4e6e71b/dmg-ch-62.pdf', name: 'DWP Decision Makers’ Guide ch. 62 (paras 62540–62541): self-employed MA rate' },
  maPay: { url: 'https://www.gov.uk/maternity-allowance/what-youll-get', name: 'Maternity Allowance: what you’ll get' },
  maEligibility: { url: 'https://www.gov.uk/maternity-allowance/eligibility', name: 'Maternity Allowance: eligibility' },
  nmw: { url: 'https://www.gov.uk/national-minimum-wage-rates', name: 'National Minimum Wage rates' },
  redundancy: { url: 'https://www.gov.uk/redundancy-your-rights/redundancy-pay', name: 'Statutory redundancy pay' },
  noticeEmployer: { url: 'https://www.gov.uk/dismissal/notice-periods-payments', name: 'Notice periods and payments' },
  noticeEmployee: { url: 'https://www.gov.uk/handing-in-your-notice/giving-notice', name: 'Handing in your notice' },
  overtime: { url: 'https://www.gov.uk/overtime-your-rights', name: 'Overtime: your rights' },
  partTime: { url: 'https://www.gov.uk/part-time-worker-rights', name: 'Part-time workers’ rights' },
  maxHours: { url: 'https://www.gov.uk/maximum-weekly-working-hours', name: 'Maximum weekly working hours' },
  calcHours: { url: 'https://www.gov.uk/maximum-weekly-working-hours/calculating-your-working-hours', name: 'Calculating your working hours' },
  restBreaks: { url: 'https://www.gov.uk/rest-breaks-work', name: 'Rest breaks at work' },
  youngWorkers: { url: 'https://www.gov.uk/rest-breaks-work/young-workers', name: 'Rest breaks: young workers' },
  nightWork: { url: 'https://www.gov.uk/night-working-hours/hours-and-limits', name: 'Night working hours and limits' },
  benefitRates2728: { url: 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2027-to-2028/proposed-benefit-and-pension-rates-2027-to-2028', name: 'Proposed benefit and pension rates 2027 to 2028' },
  employerRates: { url: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027', name: 'Rates and thresholds for employers 2026 to 2027' },
  ermTimeline: { url: 'https://www.gov.uk/government/publications/implementing-the-plan-to-make-work-pay-and-employment-rights-act/plan-to-make-work-pay-and-employment-rights-act-timeline-update', name: 'Employment Rights Act timeline update' },
  dismissStaff: { url: 'https://www.gov.uk/dismiss-staff', name: 'Dismissing staff' },
  bookingLeave: { url: 'https://www.gov.uk/holiday-entitlement-rights/booking-time-off', name: 'Booking time off' },
  holidayEntitlementRights: { url: 'https://www.gov.uk/holiday-entitlement-rights', name: 'Holiday entitlement: overview and records' },
  nmwRecords: { url: 'https://www.gov.uk/national-minimum-wage/employers-and-the-minimum-wage', name: 'Employers and the minimum wage: keeping records' },
};

export const HOLIDAY = {
  weeks: 5.6, // 5.6 weeks' paid holiday a year
  capDays: 28, // statutory paid holiday is limited to 28 days
  irregularRate: 0.1207, // 12.07% of hours worked in a pay period (leave years from 1 April 2024)
  referenceWeeks: 52, // holiday pay: average of the previous 52 paid weeks
  maxLookbackWeeks: 104,
  carryOverDays: 8, // 28-day worker can carry over up to 8 days
  source: SRC.holidayEntitlement,
};

const RATES = {
  ssp: [
    // From 6 April 2026: paid from the first full day of sickness; no lower earnings limit.
    { from: '2026-04-06', weekly: 123.25, percent: 0.8, maxWeeks: 28, source: SRC.sspEmployee },
    { from: '2027-04-06', weekly: 127.55, percent: 0.8, maxWeeks: 28, proposed: true, source: SRC.benefitRates2728 },
  ],
  statutoryPay: [
    // SMP/SAP weeks 7–39, SPP, ShPP and Maternity Allowance standard rate.
    // lel: earnings threshold (£129 confirmed by GOV.UK's rates tables; one older employer page still says £125).
    // smpFrom: the SMP rate starts on the first Sunday in April; the other rates on 6 April.
    { from: '2026-04-06', smpFrom: '2026-04-05', standard: 194.32, higherPercent: 0.9, lel: 129, source: SRC.smpEmployee },
    { from: '2027-04-06', smpFrom: '2027-04-04', standard: 201.11, higherPercent: 0.9, lel: 133, proposed: true, source: SRC.benefitRates2728 },
  ],
  maternityAllowance: [
    { from: '2026-04-06', standard: 194.32, lower: 27, threshold: 30, class2Weekly: 3.65, source: SRC.maPay },
    // Class 2 for 2027/28 not yet published – 2026/27 figure carried forward.
    { from: '2027-04-06', standard: 201.11, lower: 27, threshold: 30, class2Weekly: 3.65, proposed: true, source: SRC.benefitRates2728 },
  ],
  nmw: [
    { from: '2025-04-01', bands: { '21+': 12.21, '18-20': 10.0, 'under-18': 7.55, apprentice: 7.55 }, label: 'April 2025 to March 2026', source: SRC.nmw },
    { from: '2026-04-01', bands: { '21+': 12.71, '18-20': 10.85, 'under-18': 8.0, apprentice: 8.0 }, label: 'April 2026 to March 2027', source: SRC.nmw },
    { from: '2027-04-01', bands: { '21+': 13.21, '18-20': 11.27, 'under-18': 8.31, apprentice: 8.31 }, label: 'From April 2027', source: SRC.nmw },
  ],
  redundancy: [
    // Made redundant on or after 6 April 2026.
    { from: '2026-04-06', weekCap: 751, maxPay: 22530, maxYears: 20, minYears: 2, source: SRC.redundancy },
  ],
};

/** Entry in force on `date` (ISO yyyy-mm-dd). Earlier dates get the earliest entry we hold. */
export function rateOn(key, date) {
  const list = RATES[key];
  if (!list) throw new Error('Unknown rate ' + key);
  const d = date || todayISO();
  let pick = list[0];
  for (const e of list) if (e.from <= d) pick = e;
  return pick;
}

/** SMP/SAP rate for a pay week starting on `date`: SMP changes on the first Sunday in April. */
export function smpRateOn(date) {
  const list = RATES.statutoryPay;
  let pick = list[0];
  for (const e of list) if ((e.smpFrom || e.from) <= date) pick = e;
  return pick;
}

/** All entries for a rate (e.g. both NMW years for a picker). */
export function rateHistory(key) {
  return RATES[key].slice();
}

/** True if `date` is before the earliest entry we hold (figures may differ). */
export function beforeKnown(key, date) {
  return date < RATES[key][0].from;
}

export function todayISO() {
  const n = new Date();
  return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0');
}

export const WORKING_TIME = {
  weeklyMax: 48, referenceWeeks: 17, maxReferenceWeeks: 52,
  breakMins: 20, breakAfterHours: 6, dailyRestHours: 11, weeklyRestHours: 24, fortnightlyRestHours: 48,
  young: { breakMins: 30, breakAfterHours: 4.5, dailyRestHours: 12, weeklyRestHours: 48, maxDay: 8, maxWeek: 40 },
  nightAverage: 8,
};

export const NOTICE = { employeeMin: 1, maxEmployerWeeks: 12 };
