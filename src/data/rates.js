// StaffCalculator – every statutory figure lives here, with its GOV.UK source.
// Each rate has a `from` date (ISO). rateOn(key, date) picks the entry in force on that date,
// so 2027/28 figures switch on automatically once they are added below.
//
// 2027/28 SSP, SMP/SPP/SAP/ShPP and Maternity Allowance are the PROPOSED rates from GOV.UK's
// "Benefit and pension rates 2027 to 2028" (11 Nov 2026), marked proposed: true.
// TO DO (Feb–Mar 2027): confirm them once the up-rating order is made, add the 2027/28 redundancy
// cap and Class 2 rate, then drop the proposed flags.

export const CHECKED = '17 Dec 2026';
export const CHECKED_ISO = '2026-12-17';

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
  hmrcSmpConditions: { url: 'https://www.gov.uk/hmrc-internal-manuals/statutory-payments-manual/spm120200', name: 'HMRC Statutory Payments Manual SPM120200: SMP conditions (earnings limit at end of qualifying week)' },
  hmrcSapConditions: { url: 'https://www.gov.uk/hmrc-internal-manuals/statutory-payments-manual/spm130200', name: 'HMRC Statutory Payments Manual SPM130200: SAP conditions (earnings limit at end of matching week)' },
  hmrcSppConditions: { url: 'https://www.gov.uk/hmrc-internal-manuals/statutory-payments-manual/spm140200', name: 'HMRC Statutory Payments Manual SPM140200: SPP conditions (earnings limit at end of qualifying week)' },
  hmrcRounding: { url: 'https://www.gov.uk/hmrc-internal-manuals/statutory-payments-manual/spm180500', name: 'HMRC Statutory Payments Manual SPM180500: fractions of a penny are rounded up' },
  walesNhsLeave: { url: 'https://www.gov.wales/written-statement-pay-enhancements-nhs-staff-2021-22', name: 'Welsh Government: extra annual leave day for all NHS Wales staff (2021-22)' },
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
  taxCodes: { url: 'https://www.gov.uk/tax-codes', name: 'Tax codes: what your tax code means, emergency codes and K codes' },
  employerRates: { url: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027', name: 'Rates and thresholds for employers 2026 to 2027' },
  ermTimeline: { url: 'https://www.gov.uk/government/publications/implementing-the-plan-to-make-work-pay-and-employment-rights-act/plan-to-make-work-pay-and-employment-rights-act-timeline-update', name: 'Employment Rights Act timeline update' },
  dismissStaff: { url: 'https://www.gov.uk/dismiss-staff', name: 'Dismissing staff' },
  bookingLeave: { url: 'https://www.gov.uk/holiday-entitlement-rights/booking-time-off', name: 'Booking time off' },
  holidayEntitlementRights: { url: 'https://www.gov.uk/holiday-entitlement-rights', name: 'Holiday entitlement: overview and records' },
  parentalLeave: { url: 'https://www.gov.uk/parental-leave/entitlement', name: 'Unpaid parental leave: entitlement' },
  carersLeave: { url: 'https://www.gov.uk/carers-leave', name: 'Unpaid carer’s leave' },
  neonatal: { url: 'https://www.gov.uk/neonatal-care-pay-leave', name: 'Neonatal Care Pay and Leave' },
  neonatalEmployer: { url: 'https://www.gov.uk/employers-neonatal-care-pay-leave', name: 'Statutory Neonatal Care Pay and Leave: employer guide' },
  bereavement: { url: 'https://www.gov.uk/parental-bereavement-pay-leave', name: 'Parental Bereavement Leave and Pay' },
  kitDays: { url: 'https://www.gov.uk/employee-rights-when-on-leave', name: 'Employee rights when on leave (keeping in touch days)' },
  jury: { url: 'https://www.gov.uk/jury-service/what-you-can-claim', name: 'Jury service: what you can claim' },
  guaranteePay: { url: 'https://www.gov.uk/lay-offs-short-timeworking/guarantee-pay', name: 'Lay-offs and short-time working: guarantee pay' },
  dismissal: { url: 'https://www.gov.uk/dismissal', name: 'Dismissal: your rights (compensation)' },
  limits2024: { url: 'https://www.legislation.gov.uk/uksi/2024/213/schedule/made', name: 'Employment Rights (Increase of Limits) Order 2024' },
  limits2025: { url: 'https://www.legislation.gov.uk/uksi/2025/348/schedule/made', name: 'Employment Rights (Increase of Limits) Order 2025' },
  limitsNi2026: { url: 'https://www.legislation.gov.uk/nisr/2026/57/schedule/made', name: 'Employment Rights (Increase of Limits) Order (Northern Ireland) 2026' },
  limits2026: { url: 'https://www.legislation.gov.uk/uksi/2026/310/schedule/made', name: 'Employment Rights (Increase of Limits) Order 2026' },
  terminationTax: { url: 'https://www.gov.uk/termination-payments-and-tax-when-you-leave-a-job', name: 'Tax on termination payments' },
  penp: { url: 'https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim13876', name: 'HMRC: post-employment notice pay (PENP)' },
  flexible: { url: 'https://www.gov.uk/flexible-working/types-of-flexible-working', name: 'Types of flexible working' },
  gpg: { url: 'https://www.gov.uk/government/publications/gender-pay-gap-reporting-guidance-for-employers/making-your-calculations', name: 'Gender pay gap reporting: making your calculations' },
  pensions: { url: 'https://www.gov.uk/workplace-pensions/what-you-your-employer-and-the-government-pay', name: 'Workplace pensions: what you, your employer and the government pay' },
  pensionsJoin: { url: 'https://www.gov.uk/workplace-pensions/joining-a-workplace-pension', name: 'Workplace pensions: automatic enrolment' },
  carPercent: { url: 'https://www.gov.uk/guidance/company-car-benefit-the-appropriate-percentage-480-appendix-2', name: 'Company car benefit: the appropriate percentage (480 Appendix 2)' },
  carTax: { url: 'https://www.gov.uk/calculate-tax-on-company-cars', name: 'Calculate tax on employees’ company cars' },
  dea: { url: 'https://www.gov.uk/make-benefit-debt-deductions/calculating-dea', name: 'Direct Earnings Attachment: calculating deductions' },
  studentLoanEmployer: { url: 'https://www.gov.uk/guidance/special-rules-for-student-loans', name: 'Student loan repayment guidance for employers' },
  taxCodes: { url: 'https://www.gov.uk/tax-codes', name: 'Tax codes' },
  emergencyTax: { url: 'https://www.gov.uk/tax-codes/emergency-tax-codes', name: 'Emergency tax codes' },
  incomeTaxRates: { url: 'https://www.gov.uk/income-tax-rates', name: 'Income Tax rates and bands' },
  scottishRates: { url: 'https://www.gov.uk/scottish-income-tax', name: 'Scottish Income Tax' },
  salarySacrifice: { url: 'https://www.gov.uk/guidance/salary-sacrifice-and-the-effects-on-paye', name: 'Salary sacrifice and the effects on PAYE' },
  mileage: { url: 'https://www.gov.uk/expenses-and-benefits-business-travel-mileage/rules-for-tax', name: 'Business travel mileage: rules for tax' },
  levy: { url: 'https://www.gov.uk/guidance/pay-apprenticeship-levy', name: 'Pay Apprenticeship Levy' },
  employmentAllowance: { url: 'https://www.gov.uk/claim-employment-allowance', name: 'Claim Employment Allowance' },
  appendixSkilledWorker: { url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-worker', name: 'Immigration Rules Appendix Skilled Worker (salary rules SW 4 and SW 14)' },
  appendixSkilledOccupations: { url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-occupations', name: 'Immigration Rules Appendix Skilled Occupations (going rates)' },
  sponsorPart2: { url: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-part-2-sponsor-a-worker', name: 'Sponsor guidance Part 2: sponsor a worker (absence and salary rules S3, S4)' },
  sponsorPart3: { url: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-part-3-sponsor-duties-and-compliance', name: 'Sponsor guidance Part 3: sponsor duties and compliance (reporting duties C1)' },
  sponsorGlossary: { url: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-glossary', name: 'Sponsor guidance glossary (definition of working days)' },
  rtwGuide: { url: 'https://www.gov.uk/government/publications/right-to-work-checks-employers-guide', name: 'Employer’s guide to right to work checks (October 2026)' },
  ecs: { url: 'https://www.gov.uk/employee-immigration-employment-status', name: 'Employer Checking Service: check an employee’s immigration status' },
  nmwRecords: { url: 'https://www.gov.uk/national-minimum-wage/employers-and-the-minimum-wage', name: 'Employers and the minimum wage: keeping records' },
  nhsPayScales: { url: 'https://www.nhsemployers.org/articles/pay-scales-202627', name: 'NHS Employers: Pay scales for 2026/27' },
  nhsHandbook: { url: 'https://www.nhsemployers.org/publications/tchandbook', name: 'NHS Terms and Conditions of Service Handbook' },
  nhsPension: { url: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme', name: 'NHS Pensions: Cost of being in the Scheme' },
  nhsScotPay: { url: 'https://www.publications.scot.nhs.uk/files/pcs2026-afc-01.pdf', name: 'Scottish Government PCS(AFC)2026/1: Agenda for Change pay rates 2025-26 and 2026-27' },
  nhsScotPension: { url: 'https://pensions.gov.scot/sites/default/files/2026-03/2026_03_-_NHS_Employee_contribution_tier_bandings_from_1_April_2026.pdf', name: 'SPPA NHS Circular 2026/03: employee contribution tiers from 1 April 2026' },
  nhsWalesPay: { url: 'https://www.nhs.wales/files/pc-resources/afc-w-02-2026-payroll-correction-band-3-pdf/', name: 'Welsh Government Pay Letter AfC(W) 02/2026: Agenda for Change pay scales 2026/27' },
  carFuel: { url: 'https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim25580', name: 'HMRC EIM25580: car fuel benefit multiplier (£29,200 for 2026 to 2027)' },
  nhsCareers: { url: 'https://www.healthcareers.nhs.uk/working-health/working-nhs/nhs-pay-and-benefits/agenda-change-pay-rates', name: 'NHS Health Careers: Agenda for Change pay rates and example roles' },
  stpcd: { url: 'https://assets.publishing.service.gov.uk/media/6ad21656dfa45fcb6753cb0b/School_teachers_pay_and_conditions_document_and_guidance_2026.pdf', name: 'School teachers’ pay and conditions document 2026 (DfE)' },
  tpsTiers: { url: 'https://assets.publishing.service.gov.uk/media/6a451b70e50f952c9b89e2bd/Teachers_Pension_Scheme_E_W_2024_Actuarial_Valuation_Results.pdf', name: 'Teachers’ Pension Scheme 2024 valuation: member contribution rates 2026-27' },
  burgundyBook: { url: 'https://www.local.gov.uk/sites/default/files/documents/download-burgundy-book-pd-853.pdf', name: 'Conditions of service for school teachers in England and Wales (Burgundy Book)' },
  recruitingHead: { url: 'https://assets.publishing.service.gov.uk/media/6628c402b0ace32985a7e516/Recruiting-a-headteacher-v2.pdf', name: 'DfE: Recruiting a headteacher (notice dates)' },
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
  // Skilled Worker salary rules – Appendix Skilled Worker SW 4.2, table after SW 4.4, SW 14 (rules in force from 22 July 2025; checked 17 Dec 2026).
  skilledWorker: [
    { from: '2025-07-22', baseHours: 37.5, hoursCap: 48,
      options: {
        standard: { general: 41700, pct: 1, legacy: 31300 },
        phd: { general: 37500, pct: 0.9, legacy: 28200 },
        stemPhd: { general: 33400, pct: 0.8, legacy: 25000 },
        isl: { general: 33400, pct: 1, legacy: 25000 },
        newEntrant: { general: 33400, pct: 0.7, legacy: 25000 },
        healthEducation: { general: 25000, pct: 1, legacy: 25000 },
      },
      source: SRC.appendixSkilledWorker },
  ],
  nmw: [
    { from: '2025-04-01', bands: { '21+': 12.21, '18-20': 10.0, 'under-18': 7.55, apprentice: 7.55 }, label: 'April 2025 to March 2026', source: SRC.nmw },
    { from: '2026-04-01', bands: { '21+': 12.71, '18-20': 10.85, 'under-18': 8.0, apprentice: 8.0 }, label: 'April 2026 to March 2027', source: SRC.nmw },
    { from: '2027-04-01', bands: { '21+': 13.21, '18-20': 11.27, 'under-18': 8.31, apprentice: 8.31 }, label: 'From April 2027', source: SRC.nmw },
  ],
  // PAYE, NI and payroll figures 2026/27 – GOV.UK 'Rates and thresholds for employers 2026 to 2027' (checked 15 Dec 2026).
  tax: [
    { from: '2026-04-06', label: '2026/27', pa: 12570, paTaperFrom: 100000,
      ruk: [[37700, 0.20], [125140, 0.40], [Infinity, 0.45]],
      scot: [[3967, 0.19], [16956, 0.20], [31092, 0.21], [62430, 0.42], [125140, 0.45], [Infinity, 0.48]],
      ni: { lel: 6708, pt: 12570, uel: 50270, st: 5000, ustUnder21: 50270, main: 0.08, upper: 0.02, reduced: 0.0185, employer: 0.15 },
      employmentAllowance: 10500, levy: { threshold: 3000000, allowance: 15000, rate: 0.005 },
      studentLoan: { plan1: 26900, plan2: 29385, plan4: 33795, plan5: 25000, rate: 0.09, pgl: 21000, pglRate: 0.06 },
      pension: { trigger: 10000, qeLower: 6240, qeUpper: 50270, employerMin: 0.03, totalMin: 0.08 },
      mileage: { car: 0.55, carAfter: 0.25, carBand: 10000, carNi: 0.55, motorcycle: 0.24, cycle: 0.20, passenger: null },
      terminationFree: 30000, class1A: 0.15, fuelMultiplier: 29200, recovery: { standard: 0.92, small: 1.09, smallNi: 45000 }, source: SRC.employerRates },
  ],
  tribunal: [
    { from: '2024-04-06', guaranteeDay: 38, guaranteeDays: 5, weekCap: 700, compCap: 115115, compWeeks: 52, source: SRC.limits2024 },
    { from: '2025-04-06', guaranteeDay: 39, guaranteeDays: 5, weekCap: 719, compCap: 118223, compWeeks: 52, source: SRC.limits2025 },
    // Employment Rights (Increase of Limits) Order 2026, from 6 April 2026. Compensatory award uncapped for dismissals from 1 Jan 2027 (ERA 2025).
    { from: '2026-04-06', guaranteeDay: 41, guaranteeDays: 5, weekCap: 751, compCap: 123543, compWeeks: 52, source: SRC.limits2026 },
    { from: '2027-01-01', guaranteeDay: 41, guaranteeDays: 5, weekCap: 751, compCap: null, compWeeks: null, source: SRC.ermTimeline },
  ],
  jury: [
    // England and Wales. Loss of earnings and care costs, per day; food and drink per day.
    { from: '2026-04-06', first10Long: 64.95, first10Short: 32.47, after10Long: 129.91, after10Short: 64.95, foodUpTo10h: 5.71, foodOver10h: 12.17, source: SRC.jury },
  ],
  nhs: [
    // Agenda for Change (England) from 1 April 2026. Steps: [entry, intermediate, top]; hourly rates as published. HCAS: % of basic, min, max.
    { from: '2026-04-01', label: '2026/27',
      bands: {
        '1': { annual: [25272], hourly: [12.92] }, '2': { annual: [25272], hourly: [12.92] },
        '3': { annual: [25760, 27476], hourly: [13.17, 14.05] }, '4': { annual: [28392, 31157], hourly: [14.52, 15.93] },
        '5': { annual: [32073, 34592, 39043], hourly: [16.40, 17.69, 19.97] }, '6': { annual: [39959, 42170, 48117], hourly: [20.44, 21.57, 24.61] },
        '7': { annual: [49387, 51932, 56515], hourly: [25.26, 26.56, 28.90] }, '8a': { annual: [57528, 60417, 64750], hourly: [29.42, 30.90, 33.11] },
        '8b': { annual: [66582, 70896, 77368], hourly: [34.05, 36.26, 39.57] }, '8c': { annual: [79504, 84346, 91609], hourly: [40.66, 43.14, 46.85] },
        '8d': { annual: [94356, 100140, 108814], hourly: [48.26, 51.21, 55.65] }, '9': { annual: [112782, 119583, 129783], hourly: [57.68, 61.16, 66.37] },
      },
      stepYears: { '3': [2], '4': [3], '5': [2, 2], '6': [2, 3], '7': [2, 3], '8a': [2, 3], '8b': [2, 3], '8c': [2, 3], '8d': [2, 3], '9': [2, 3] },
      hcas: { inner: [0.20, 5794, 8746], outer: [0.15, 4870, 6137], fringe: [0.05, 1346, 2270] },
      unsocial: { '1': [0.47, 0.94], '2': [0.41, 0.83], '3': [0.35, 0.69], other: [0.30, 0.60] }, // [Sat + weekday 8pm–6am, Sunday + public holiday]
      overtime: 1.5, overtimeBH: 2, overtimeBands: ['1', '2', '3', '4', '5', '6', '7'], fullTime: 37.5,
      leave: [[0, 27], [5, 29], [10, 33]], publicHolidays: 8, walesExtra: 1,
      pension: [[13259, 0.052], [28854, 0.065], [35155, 0.083], [52778, 0.098], [67668, 0.107], [Infinity, 0.125]],
      source: SRC.nhsPayScales },
  ],
  nhsScotland: [
    // NHS Scotland Agenda for Change from 1 April 2026 (PCS(AFC)2026/1 Annex B/C). Full time 36 hours. stepYears = years at each point before the next.
    // Pension: SPPA Table 2 (2026/27 pay bands), by actual annual pensionable pay.
    { from: '2026-04-01', label: '2026/27', fullTime: 36,
      bands: {
        '1': { annual: [26557], hourly: [14.15] }, '2': { annual: [26696, 28988], hourly: [14.22, 15.44] },
        '3': { annual: [29103, 31409], hourly: [15.50, 16.73] }, '4': { annual: [31537, 34303], hourly: [16.80, 18.27] },
        '5': { annual: [34544, 36911, 43039], hourly: [18.40, 19.66, 22.93] }, '6': { annual: [43231, 45135, 52679], hourly: [23.03, 24.04, 28.06] },
        '7': { annual: [52845, 54863, 61466], hourly: [28.15, 29.23, 32.74] }, '8a': { annual: [65125, 70303], hourly: [34.69, 37.45] },
        '8b': { annual: [76888, 82251], hourly: [40.96, 43.82] }, '8c': { annual: [90808, 97338], hourly: [48.38, 51.85] },
        '8d': { annual: [107810, 112426], hourly: [57.43, 59.89] }, '9': { annual: [127521, 133044], hourly: [67.93, 70.88] },
      },
      stepYears: { '2': [2], '3': [2], '4': [3], '5': [2, 2], '6': [2, 3], '7': [2, 3], '8a': [5], '8b': [5], '8c': [5], '8d': [5], '9': [5] },
      pension: [[13330.99, 0.057], [28987.99, 0.064], [34302.99, 0.07], [43038.99, 0.087], [45134.99, 0.098], [54862.99, 0.105], [59369.99, 0.112], [83026.99, 0.116], [Infinity, 0.127]],
      source: SRC.nhsScotPay },
  ],
  nhsWales: [
    // NHS Wales Agenda for Change from 1 April 2026: Pay Letter AfC(W) 02/2026 Annex 1 (3.3% uplift, band 3 entry corrected). No hourly rates published.
    // Pension: NHS Pension Scheme (England and Wales), same tiers as rates.nhs.
    { from: '2026-04-01', label: '2026/27',
      bands: { '1': [26300], '2': [26300], '3': [26813, 27890], '4': [28819, 31626], '5': [32557, 35114, 39631], '6': [40559, 42805, 48841], '7': [50129, 52712, 57365],
        '8a': [58379, 61317, 65723], '8b': [67583, 71952, 78530], '8c': [80698, 85611, 92984], '8d': [95773, 101643, 110448], '9': [114475, 121377, 131732] },
      stepYears: { '3': [2], '4': [3], '5': [2, 2], '6': [2, 3], '7': [2, 3], '8a': [2, 3], '8b': [2, 3], '8c': [2, 3], '8d': [2, 3], '9': [2, 3] },
      source: SRC.nhsWalesPay },
  ],
  teacher: [
    // England (STPCD 2026). Advisory points: areas = [rest of England, fringe, outer London, inner London].
    { from: '2026-09-01', label: 'September 2026',
      main: { M1: [34069, 35602, 39196, 41729], M2: [36042, 37647, 41246, 43713], M3: [38400, 39979, 43403, 45787], M4: [40941, 42513, 45673, 47961], M5: [43529, 45070, 48438, 50666], M6: [46940, 48479, 52241, 54131] },
      upper: { U1: [49134, 50625, 54047, 59650], U2: [50956, 52442, 56047, 62581], U3: [52835, 54328, 58120, 64684] },
      unqualified: { U1: [23732, 24909, 27727, 29336], U2: [26075, 27589, 30412, 32018], U3: [28758, 30272, 33094, 34702], U4: [31124, 32636, 35465, 37068], U5: [33811, 35321, 38146, 39747], U6: [36494, 38004, 40831, 42429] },
      leading: { min: [53847, 55332, 58120, 64024], max: [81861, 83347, 86136, 92043] },
      tlr1: [10531, 17819], tlr2: [3651, 8913], tlr3: [727, 3600], sen: [2885, 5690], supplyDays: 195, directedHours: 1265, source: SRC.stpcd },
    { from: '2027-09-01', label: 'September 2027',
      main: { M1: [35092, 36671, 40372, 42981], M2: [37124, 38777, 42484, 45025], M3: [39552, 41179, 44706, 47161], M4: [42170, 43789, 47044, 49400], M5: [44835, 46423, 49892, 52186], M6: [48349, 49934, 53809, 55755] },
      upper: { U1: [50609, 52144, 55669, 61440], U2: [52485, 54016, 57729, 64459], U3: [54421, 55958, 59864, 66625] },
      unqualified: { U1: [24444, 25657, 28559, 30217], U2: [26858, 28417, 31325, 32979], U3: [29621, 31181, 34087, 35744], U4: [32058, 33616, 36529, 38181], U5: [34826, 36381, 39291, 40940], U6: [37589, 39145, 42056, 43702] },
      leading: { min: [55463, 56992, 59864, 65945], max: [84317, 85848, 88721, 94805] },
      tlr1: [10847, 18354], tlr2: [3761, 9181], tlr3: [749, 3708], sen: [2972, 5861], supplyDays: 195, directedHours: 1265, source: SRC.stpcd },
  ],
  tps: [
    // Teachers' Pension Scheme member rates 2026-27, by actual annual pensionable pay.
    { from: '2026-04-01', tiers: [[36198.99, 0.074], [48727.99, 0.089], [57776.99, 0.099], [76572.99, 0.105], [104413.99, 0.116], [Infinity, 0.12]], source: SRC.tpsTiers },
  ],
  // Northern Ireland sets its own limits (Employment Rights (NI) Order 1996). No 52-weeks'-pay cap and no 2027 GB change.
  tribunalNI: [
    { from: '2025-04-06', guaranteeDay: 39, guaranteeDays: 5, weekCap: 749, compCap: 118455, compWeeks: null, source: SRC.limitsNi2026 },
    { from: '2026-04-06', guaranteeDay: 41, guaranteeDays: 5, weekCap: 783, compCap: 123785, compWeeks: null, source: SRC.limitsNi2026 },
  ],
  redundancyNI: [
    { from: '2025-04-06', weekCap: 749, maxPay: 22470, maxYears: 20, minYears: 2, source: SRC.limitsNi2026 },
    { from: '2026-04-06', weekCap: 783, maxPay: 23490, maxYears: 20, minYears: 2, source: SRC.limitsNi2026 },
  ],
  redundancy: [
    { from: '2024-04-06', weekCap: 700, maxPay: 21000, maxYears: 20, minYears: 2, source: SRC.limits2024 },
    { from: '2025-04-06', weekCap: 719, maxPay: 21570, maxYears: 20, minYears: 2, source: SRC.limits2025 },
    // Made redundant on or after 6 April 2026.
    { from: '2026-04-06', weekCap: 751, maxPay: 22530, maxYears: 20, minYears: 2, source: SRC.redundancy },
  ],
};

/** Entry in force on `date` (ISO yyyy-mm-dd). Earlier dates get the earliest entry we hold. */
/** True when the date is earlier than the oldest figures we hold for this rate. */
export function beforeRates(key, date) { return !!date && date < RATES[key][0].from; }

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
