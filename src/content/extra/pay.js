// Second content round (owner request 14 Dec 2026): only material that isn't already on each page.
// Facts checked on GOV.UK / legislation.gov.uk on 14 Dec 2026; figures worked out with src/lib/calc.
const L = {
  trib: 'https://www.gov.uk/employment-tribunals',
  ec: 'https://www.acas.org.uk/early-conciliation/how-early-conciliation-works',
  limit: 'https://www.legislation.gov.uk/uksi/2014/3322/made',
  nmw: 'https://www.gov.uk/national-minimum-wage',
  complain: 'https://www.gov.uk/pay-and-work-rights',
  dismiss: 'https://www.gov.uk/dismiss-staff',
  dismissal: 'https://www.gov.uk/dismissal',
  staffRed: 'https://www.gov.uk/staff-redundant',
  pt: 'https://www.gov.uk/part-time-worker-rights',
};

export default {
  'hourly-rate-calculator': {
    extra: [
      {
        title: 'Hourly rate pitfalls.',
        items: [
          { h: 'Comparing two job offers with different hours', body: ['The higher salary isn’t always the better rate. £30,000 for 40 hours a week is **£14.42 an hour**; £28,500 for 35 hours is **£15.66 an hour** – more per hour, with 5 hours a week back.'] },
          { h: 'Hourly-paid jobs and holiday', body: ['Employees on an hourly rate still get paid holiday. A £15-an-hour job at 37.5 hours a week pays about the same over a year as a £29,250 salary, because both include 5.6 weeks of paid leave. Self-employed hourly rates don’t – see the [day rate calculator](/day-rate-calculator).'] },
          { h: 'Salary sacrifice and the minimum wage', body: ['Pension or other salary sacrifice reduces the pay that counts for the minimum wage. Someone just above the National Living Wage can be pushed below it by a sacrifice, which isn’t allowed. Check with the [minimum wage calculator](/minimum-wage-calculator).'] },
          { h: 'Paid travel and training time', body: ['If the job includes travel between sites or compulsory training, those hours are working time. Count them in the weekly hours when working out the real hourly rate.'] },
        ],
      },
    ],
  },

  'pro-rata-salary-calculator': {
    extra: [
      {
        title: 'Pro rata salary pitfalls.',
        items: [
          { h: 'Which full-time hours should you use?', body: ['Use the full-time hours for that job at that employer. The same “£30,000 pro rata, 20 hours a week” is worth:', '- **£16,000** if full time is 37.5 hours', '- **£17,142.86** if full time is 35 hours', '- **£15,000** if full time is 40 hours', 'Always ask what the full-time week is before comparing offers.'] },
          { h: 'Extra hours for part-timers', body: ['Part-timers who work extra hours are usually paid at their normal hourly rate until they pass full-time hours, then at any overtime rate. Paying less than the full-time hourly rate for the same work is less favourable treatment. ([GOV.UK – Part-time worker rights](' + L.pt + '))'] },
          { h: 'Pro rata pay rises and bonuses', body: ['Pay rises and percentage bonuses should apply to part-timers in the same way. A flat £1,000 bonus for full-timers is usually £600 for someone on 0.6 FTE, unless there’s a good reason to do it differently.'] },
        ],
      },
    ],
  },

  'overtime-calculator': {
    extra: [
      {
        title: 'Overtime disputes and records.',
        items: [
          { h: 'What if contractual overtime isn’t paid?', body: ['If your contract says overtime is paid and it isn’t, that’s an unlawful deduction from wages. Raise it with your employer, then in writing, and contact Acas before any tribunal claim. ([Acas – Early conciliation](' + L.ec + '))', 'For problems on or after 1 October 2026 the deadline is usually **6 months**, counted from the last underpayment, and a tribunal can only go back **2 years** in England, Wales and Scotland. ([GOV.UK](' + L.trib + '), [regulations](' + L.limit + '))'] },
          { h: 'Keep your own record', body: ['Note the date, start and finish times and who asked you to stay. If there’s a dispute, a record made at the time is strong evidence. Employers must keep minimum wage records for at least 6 years. ([GOV.UK](' + L.nmw + '))'] },
          { h: 'Overtime can raise statutory pay', body: ['Overtime paid in the relevant period counts towards average weekly earnings, so it can increase SSP for low earners and the first 6 weeks of maternity or adoption pay. See the [average weekly earnings calculator](/average-weekly-earnings-calculator).'] },
          { h: 'Can you refuse overtime?', body: ['If overtime is voluntary in your contract, yes. If it’s compulsory, refusing could be treated as misconduct – but you still can’t be made to average more than 48 hours a week unless you’ve opted out.'] },
        ],
      },
    ],
  },

  'minimum-wage-calculator': {
    extra: [
      {
        title: 'Minimum wage traps that catch employers.',
        items: [
          { h: 'Deductions for uniform, tools or training', body: ['Charging for (or making staff buy) uniform, tools or required training can take their pay below the minimum wage for that pay period, even if their hourly rate is above it.'] },
          { h: 'Unpaid time at work', body: ['Unpaid trial shifts, pre-shift briefings, security checks, opening and closing up, and travel between appointments (common in home care) are all working time. Leaving them out can push average pay below the rate.'] },
          { h: 'The apprentice rate after the first year', body: ['The apprentice rate only applies to apprentices under 19 or in their first year. A 22-year-old in their second year must get at least the £12.71 National Living Wage, not £8.'] },
          { h: 'Salaried staff working extra hours', body: ['Check pay against the hours actually worked, not the contracted ones. Someone paid £2,100 a month who regularly works 170 hours a month averages £12.35 an hour – below the National Living Wage – even though the salary looks fine for a 37.5-hour week.'] },
          { h: 'Salary sacrifice', body: ['Pay given up through salary sacrifice doesn’t count towards minimum wage pay. A sacrifice can’t take someone below the rate.'] },
          { h: 'Who to complain to', body: ['Minimum wage complaints go to HMRC. ([GOV.UK – Pay and work rights](' + L.complain + '))'] },
        ],
      },
    ],
  },

  'day-rate-calculator': {
    extra: [
      {
        title: 'Day rate pitfalls for contractors.',
        items: [
          { h: 'How much do gaps between contracts cost?', body: ['At £400 a day, working 230 days a year earns **£92,000**. With 4 weeks more between contracts (210 days) it’s **£84,000** – £8,000 less. Price your day rate on the days you realistically expect to bill, not on 260.'] },
          { h: 'Why umbrella company pay is less than the rate', body: ['Through an umbrella company, the rate agreed with the agency usually has to cover the umbrella’s fee, employer’s National Insurance, the apprenticeship levy and holiday pay before your own tax is taken. Ask for an illustration of take-home pay before you accept.'] },
          { h: 'Half days and long days', body: ['Agree in writing what a day is – for example 7.5 or 8 hours – and how half days and extra hours are charged. Without it, a “day rate” can quietly turn into 10-hour days for the same fee.'] },
          { h: 'Is VAT included?', body: ['If you’re VAT-registered, VAT is charged on top of your day rate. Quote it as “£400 a day plus VAT” so there’s no confusion.'] },
        ],
      },
    ],
  },

  'redundancy-calculator': {
    extra: [
      {
        title: 'Redundancy pay mistakes and disputes.',
        items: [
          { h: 'Getting the length of service wrong', body: ['Continuous employment includes time off sick, maternity and other family leave, and time with a previous employer if the business transferred (TUPE). Leaving these out cuts the years and the pay.'] },
          { h: 'Using pay after tax or from the wrong weeks', body: ['Weekly pay is gross, before tax. If pay varies, it’s the average over the 12 weeks before the notice was given – not the last week or the final payslip.'] },
          { h: 'Treating notice pay as part of redundancy pay', body: ['Redundancy pay, notice pay and untaken holiday are separate amounts. Notice and holiday pay are taxed as normal; statutory redundancy pay up to £30,000 usually isn’t.'] },
          { h: 'What if the selection was unfair?', body: ['From 1 January 2027, most employees can claim unfair dismissal after **6 months’** service instead of 2 years – for example if the selection was unfair or there was no proper consultation. ([GOV.UK – Dismissing staff](' + L.dismiss + '))', 'For dismissals on or after 1 October 2026, the deadline for unfair dismissal claims is usually 6 months. Acas must be contacted first. ([GOV.UK – Dismissal](' + L.dismissal + '))'] },
          { h: 'Telling the government about large redundancies', body: ['If 20 or more redundancies are planned at one site within 90 days, the employer must notify the Redundancy Payments Service on form HR1 before consultation starts. ([GOV.UK – Making staff redundant](' + L.staffRed + '))'] },
        ],
      },
    ],
  },

  'notice-period-calculator': {
    extra: [
      {
        title: 'Notice pay, resignations and dismissals.',
        items: [
          { h: 'Are you paid if you’re off sick during notice?', body: ['If your contract gives the statutory minimum notice (or less than a week more than it), you must get full normal pay for the statutory notice period even while off sick or on holiday – not just sick pay. If your contractual notice is at least a week longer than the statutory minimum, the contract’s sick pay rules apply instead.'] },
          { h: 'Can you take back a resignation?', body: ['Only if your employer agrees. Once clear notice has been given, the employer can hold you to it. Words said in the heat of the moment may not count as a real resignation – the employer should check.'] },
          { h: 'What if you weren’t given notice?', body: ['Dismissing someone without the notice they’re owed (unless it’s gross misconduct) is wrongful dismissal, and you can claim the notice pay. For dismissals on or after 1 October 2026, tribunal deadlines are usually 6 months, and you must contact Acas first. ([GOV.UK – Dismissal](' + L.dismissal + '))'] },
          { h: 'How does the 6-month unfair dismissal change affect probation?', body: ['From 1 January 2027, most employees can claim unfair dismissal after **6 months’** service instead of 2 years. Many probation periods last 3 to 6 months, so decisions about passing probation need to be made carefully and on time. ([GOV.UK – Dismissing staff](' + L.dismiss + '))'] },
        ],
      },
    ],
  },

  'pay-rise-calculator': {
    extra: [
      {
        title: 'Pay rises: tax traps and pay gaps.',
        items: [
          { h: 'Why a rise above £100,000 takes home less', body: ['Between £100,000 and £125,140 the tax-free personal allowance is cut by £1 for every £2 earned. In England, Wales and Northern Ireland that makes the tax on each extra £1 in this band about 60%, plus 2% National Insurance. A rise from £100,000 to £105,000 takes home only about **£1,900** of the £5,000. Paying more into a pension can avoid it.'] },
          { h: 'What happens to supervisors when the minimum wage rises?', body: ['When the National Living Wage goes from £12.71 to £13.21 on 1 April 2027, a supervisor on £13.50 an hour sees their lead over new starters shrink from 79p to **29p** an hour. Employers often raise rates above the minimum at the same time to keep the gap.'] },
          { h: 'Student loans and pension contributions', body: ['A rise also increases pension contributions and, above the repayment threshold, student loan repayments (usually 9% of earnings over it). Together with tax and National Insurance, a basic-rate taxpayer repaying a student loan keeps about 63p of each extra £1 before pension.'] },
        ],
      },
    ],
  },

  'average-weekly-earnings-calculator': {
    extra: [
      {
        title: 'AWE mistakes to avoid.',
        items: [
          { h: 'Using contractual pay instead of pay received', body: ['AWE is based on what was actually paid on the paydays in the relevant period – including overtime, bonuses and back pay paid then – not on the salary in the contract.'] },
          { h: 'Getting the dates of the relevant period wrong', body: ['The period ends with the last payday on or before the Saturday of the qualifying week and goes back at least 8 weeks – with monthly pay that usually means 2 paydays. Starting from the wrong payday can move a bonus in or out.'] },
          { h: 'Including things that aren’t earnings', body: ['Leave out expenses and benefits in kind such as a company car. Statutory pay paid in the period – SSP, SMP – does count.'] },
          { h: 'Dividing monthly pay by 4', body: ['A month isn’t 4 weeks. Average the monthly payments, multiply by 12 and divide by 52. £2,000 a month is £461.54 a week, not £500.'] },
        ],
      },
    ],
  },
};
