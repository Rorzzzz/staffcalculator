// Free resources (owner request 14 Dec 2026, after research/competitor-content-types.md):
// a rates page, a 2027 law-changes guide, four templates and the embeddable calculators.
// Same SEO rule as calculators: primary keyword in slug, title, H1, first sentence (sub) and meta.

export const RESOURCES = [
  {
    slug: 'employment-rates', keyword: 'employment rates', kind: 'Rates', name: 'UK employment rates 2026/27 and 2027/28',
    desc: 'Every statutory pay rate and limit, with GOV.UK sources.',
    title: 'UK Employment Rates 2026/27 & 2027/28 – SSP, SMP, NMW',
    h1: 'UK employment rates.',
    sub: 'All the UK employment rates employers need – sick pay, maternity and paternity pay, the minimum wage, redundancy, holiday and working time – for 2026/27 and 2027/28, each linked to GOV.UK.',
    meta: 'UK employment rates 2026/27 and 2027/28: SSP, SMP, SPP, ShPP, Maternity Allowance, minimum wage, redundancy cap, holiday and working time limits – each linked to GOV.UK. Free CSV download.',
    sources: ['employerRates', 'benefitRates2728', 'nmw', 'redundancy'],
    related: ['employment-law-changes-2027', 'ssp-calculator', 'maternity-pay-calculator', 'minimum-wage-calculator'],
  },
  {
    slug: 'employment-law-changes-2027', keyword: 'employment law changes 2027', kind: 'Guide', name: 'Employment law changes 2027',
    desc: 'What changes for employers in 2027, month by month.',
    title: 'Employment Law Changes 2027 UK – What Employers Need to Know',
    h1: 'Employment law changes 2027.',
    sub: 'The employment law changes 2027 brings for UK employers, month by month – from 6-month unfair dismissal rights in January to new pay rates in April – with what to do about each.',
    meta: 'Employment law changes 2027 UK: unfair dismissal after 6 months, new SSP, SMP and minimum wage rates, bereavement leave, fire and rehire, flexible working – dates and what employers should do.',
    sources: ['ermTimeline', 'benefitRates2728', 'nmw', 'dismissStaff'],
    related: ['employment-rates', 'notice-period-calculator', 'ssp-calculator', 'minimum-wage-calculator'],
  },
  {
    slug: 'holiday-request-form', keyword: 'holiday request form', kind: 'Template', name: 'Holiday request form',
    desc: 'Free printable form that counts the working days for you.',
    title: 'Holiday Request Form – Free Printable Template (UK)',
    h1: 'Holiday request form.',
    sub: 'A free holiday request form you can fill in online or print blank. It counts the working days for you, skipping weekends and UK bank holidays.',
    meta: 'Free holiday request form template for UK staff: fill in online and print or save as PDF, or print a blank copy. Counts working days excluding weekends and bank holidays.',
    sources: ['bookingLeave', 'bankHolidays'],
    related: ['annual-leave-calculator', 'working-days-calculator', 'leave-year-end-checklist', 'holiday-entitlement-calculator'],
  },
  {
    slug: 'staff-rota-template', keyword: 'staff rota template', kind: 'Template', name: 'Staff rota template',
    desc: 'Weekly rota that totals hours and flags rest-rule problems.',
    title: 'Staff Rota Template – Free Weekly Rota With Hours (UK)',
    h1: 'Staff rota template.',
    sub: 'A free weekly staff rota template that adds up each person’s hours and flags breaks of the 11-hour rest rule. Print it, save it as a PDF or download it for Excel.',
    meta: 'Free staff rota template: plan a week of shifts, total hours per person, spot 11-hour rest and 48-hour problems, then print or download as a CSV for Excel or Google Sheets.',
    sources: ['restBreaks', 'maxHours'],
    related: ['shift-pattern-calculator', 'rest-break-calculator', 'timesheet-template', 'working-time-calculator'],
  },
  {
    slug: 'timesheet-template', keyword: 'timesheet template', kind: 'Template', name: 'Timesheet template',
    desc: 'Printable weekly timesheet, plus a spreadsheet version.',
    title: 'Timesheet Template – Free Printable Weekly Timesheet (UK)',
    h1: 'Timesheet template.',
    sub: 'A free weekly timesheet template to print or download as a spreadsheet, with start and finish times, breaks, overtime and sign-off – the records employers need for minimum wage and working time checks.',
    meta: 'Free weekly timesheet template: print a blank timesheet or download a CSV for Excel or Google Sheets with start, finish, breaks, totals, overtime and sign-off boxes.',
    sources: ['nmwRecords', 'maxHours'],
    related: ['timesheet-calculator', 'hours-calculator', 'staff-rota-template', 'overtime-calculator'],
  },
  {
    slug: 'leave-year-end-checklist', keyword: 'leave year end checklist', kind: 'Template', name: 'Leave year-end checklist',
    desc: 'What to check before the holiday year ends.',
    title: 'Leave Year End Checklist – Holiday Carry-Over (UK)',
    h1: 'Leave year end checklist.',
    sub: 'A leave year end checklist for UK employers: the holiday balances, carry-over, payroll and record checks to do before the leave year resets – with the rules behind each one.',
    meta: 'Leave year end checklist for UK employers: holiday balances, use-it-or-lose-it warnings, carry-over after sickness or family leave, holiday pay and 6-year records. Free and printable.',
    sources: ['holidayEntitlementRights', 'calculateLeave', 'holidayPay'],
    related: ['annual-leave-calculator', 'holiday-accrual-calculator', 'holiday-request-form', 'bank-holidays-2027'],
  },
  {
    slug: 'embed-a-calculator', keyword: 'embed a calculator', kind: 'For websites', name: 'Embed a calculator on your site',
    desc: 'Put any of our calculators on your website, free.',
    title: 'Embed a Calculator on Your Website – Free UK HR Calculators',
    h1: 'Embed a calculator.',
    sub: 'Embed a calculator from StaffCalculator on your website or intranet for free – holiday, sick pay, maternity pay and more – with figures kept up to date each April.',
    meta: 'Embed a calculator on your website free: any of our UK holiday, pay, sick pay, HR and working time calculators, kept up to date with GOV.UK rates. Copy the code and paste it in.',
    sources: [],
    related: ['employment-rates', 'holiday-entitlement-calculator', 'ssp-calculator', 'maternity-pay-calculator'],
  },
];

export const resourceBySlug = (slug) => RESOURCES.find((r) => r.slug === slug);
